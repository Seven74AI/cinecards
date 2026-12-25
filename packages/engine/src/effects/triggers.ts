import type { Ability, Card } from '@cinecards/cards';
import type { OngoingEffect, PlayerId, QueuedAbility, Target, TriggerKind } from '../types.ts';
import { board, cardMatches, cardOf, cycleActive, holds, inst, isSilenced, onBoard, rulesOf, muted, turnKey, type Eff, type G } from '../ctx.ts';
import { checkWinner, processDeaths, toGraveyard } from './core.ts';
import { activeAbilities, runEffects } from './run.ts';
import { resolveTargets, targetRequests, type EffectCtx } from './targets.ts';
import { finishEndTurn } from '../turn/turn.ts';
import { offerReaction } from '../play/reactions.ts';

/**
 * Event registry (story 11.4, architecture P1 "Triggers"): every ability kind the engine knows, with the
 * engine event that wakes it. A new trigger is added here (and fired from its event) without touching cards.
 * `label` is the player-facing name (journal, glossary); `fires` says who can trigger it.
 */
export const TRIGGERS: Record<TriggerKind, { label: string; fires: 'player' | 'event' }> = {
  attack: { label: 'Attaque spéciale', fires: 'player' },
  active: { label: 'Active', fires: 'player' },
  choice: { label: 'Au choix', fires: 'player' },
  onPlay: { label: 'À l’arrivée', fires: 'event' },
  onAllyPlayed: { label: 'Quand vous posez une carte', fires: 'event' },
  onEnemyPlayed: { label: 'Quand l’adversaire pose une carte', fires: 'event' },
  onDeath: { label: 'À la mort', fires: 'event' },
  startOfTurn: { label: 'Début de votre tour', fires: 'event' },
  endOfTurn: { label: 'Fin de votre tour', fires: 'event' },
  onAttack: { label: 'Quand il attaque', fires: 'event' },
  onAttacked: { label: 'Quand il est attaqué', fires: 'event' },
  onKill: { label: 'Quand il détruit une carte', fires: 'event' },
  onAllyDeath: { label: 'Quand une de vos cartes meurt', fires: 'event' },
  onEnemyDeath: { label: 'Quand une carte adverse meurt', fires: 'event' },
  onDamaged: { label: 'Quand il subit des dégâts', fires: 'event' },
  afterAttack: { label: 'Après chaque attaque', fires: 'event' },
  onAllyAttack: { label: 'Quand une autre de vos cartes attaque', fires: 'event' },
  onEnemyAttack: { label: 'Quand une carte adverse attaque', fires: 'event' },
  onDraw: { label: 'Quand vous piochez', fires: 'event' },
  onBodyDeath: { label: 'Quand l’un d’eux meurt', fires: 'event' },
  onRevived: { label: 'Quand une carte est ressuscitée', fires: 'event' },
  beforeEnemyAttack: { label: 'Quand l’adversaire va attaquer', fires: 'event' },
  reaction: { label: 'Réaction', fires: 'player' },
};

/** Ability kinds that are not triggers but are still valid on a card. */
export const OTHER_KINDS = ['passive', 'flavor'] as const;
export const isKnownKind = (kind: string): boolean => kind in TRIGGERS || (OTHER_KINDS as readonly string[]).includes(kind);

/** Engine events that can wake abilities. */
export type TriggerEvent =
  | { type: 'played'; iid: string; player: PlayerId; option?: number; targets?: Target[] }
  | { type: 'died'; iid: string; owner: PlayerId; silenced?: boolean; lastTarget?: string; killer?: string; card?: Card }
  | { type: 'drew'; iid: string; player: PlayerId }
  | { type: 'revived'; iid: string; by: string }
  | { type: 'bodyDied'; iid: string; player: PlayerId }
  | { type: 'damaged'; iid: string; player: PlayerId; amount: number; by?: string }
  | { type: 'attacked'; attacker: string; player: PlayerId; defender?: string }
  | { type: 'turnStarted'; player: PlayerId }
  | { type: 'turnEnding'; player: PlayerId }
  | { type: 'killed'; attacker: string; player: PlayerId; victim?: string };

export const queueOf = (g: G): QueuedAbility[] => (g.s.queue ??= []);

/** Effects to run when a card enters play: onPlay abilities, plus active/choice abilities of spells & equipment. */
export function entryEffects(abilities: Ability[], category: string, option: number | undefined): { ability: Ability; index: number; kind: string; effects: Eff[]; extra: boolean }[] {
  const out: { ability: Ability; index: number; kind: string; effects: Eff[]; extra: boolean }[] = [];
  const isSpell = category === 'spell' || category === 'equipment';
  const choices = abilities.map((a, i) => ({ a, i })).filter(({ a }) => a.kind === 'choice');
  abilities.forEach((ability, index) => {
    for (const r of rulesOf(ability)) if (r.kind === 'onPlay' || (isSpell && r.kind === 'active')) out.push({ ability, index, kind: r.kind, effects: r.effects, extra: r.extra });
  });
  if (isSpell && choices.length > 0) {
    const chosen = choices[Math.min(option ?? 0, choices.length - 1)]!;
    out.push({ ability: chosen.a, index: chosen.i, kind: 'choice', effects: (chosen.a.effects ?? []) as Eff[], extra: false });
  }
  return out;
}

const isTrap = (effects: Eff[]): boolean => effects.some((e) => e.op === 'trap');

/** A face-down card turns over (story 15.11): its arrival effects, held back until now, are queued. */
export function reveal(g: G, iid: string): void {
  const i = inst(g, iid);
  if (!i.faceDown) return;
  delete i.faceDown;
  g.ev.push({ type: 'cardRevealed', player: i.owner, iid, cardId: i.cardId });
  const card = cardOf(g, iid);
  for (const { index, kind, effects, extra } of entryEffects(card.abilities, card.category, undefined)) queueOf(g).push({ source: iid, ability: index, player: i.owner, trigger: kind as TriggerKind, ...(card.category === 'character' ? {} : { fromSpell: true }), ...(extra ? { effects } : {}) });
}

/** A trap has done its work: a spell leaves its slot for the graveyard, unless it stays (`keep`). */
function spent(g: G, iid: string, effects: Eff[]): void {
  const t = effects.find((e) => e.op === 'trap');
  if (t && !t.keep && onBoard(g, iid)?.kind === 'spells') toGraveyard(g, iid);
}

/** The defender's traps that wait for an attack resolve before the strike (story 15.11). */
export function springTraps(g: G, player: PlayerId, attacker: string): void {
  for (const b of board(g)) {
    if (b.player === player || !onBoard(g, b.iid)) continue;
    for (const { index, effects } of subscribed(g, b.iid, 'beforeEnemyAttack', attacker)) {
      reveal(g, b.iid);
      const ab = cardOf(g, b.iid).abilities[index]!;
      g.ev.push({ type: 'abilityUsed', iid: b.iid, ability: index, name: ab.name, player: b.player, trigger: 'beforeEnemyAttack' });
      runEffects(g, effects, { source: b.iid, player: b.player, targets: [], fromSpell: true, label: ab.name, attacker });
      spent(g, b.iid, effects);
    }
  }
}

interface Rule {
  index: number;
  effects: Eff[];
  extra: boolean;
}

/** Rules of a board card subscribed to `kind` (none while it is silenced); `event`: the card the filter reads. */
function subscribed(g: G, iid: string, kind: TriggerKind, event?: string): Rule[] {
  if (isSilenced(g, iid)) return [];
  const out: Rule[] = [];
  cardOf(g, iid).abilities.forEach((ab, index) => {
    for (const r of rulesOf(ab)) {
      if (r.kind !== kind) continue;
      // a trap works while face down, or as its marker says; anything else once the card is face up (story 15.11)
      const t = r.effects.find((e) => e.op === 'trap');
      const down = !!inst(g, iid).faceDown;
      if (muted(g, iid)) continue;
      if (t ? t.when !== 'any' && down === (t.when === 'open') : down) continue;
      if (event && r.filter && !cardMatches(cardOf(g, event), r.filter as Eff['filter'], cardOf(g, iid))) continue;
      out.push({ index, effects: r.effects, extra: r.extra });
    }
  });
  return out;
}

/** Limits of a triggered ability (story 15.6): `every` (one turn in N), `limit` (N times, in all or per turn), `when`. */
function allowed(g: G, iid: string, index: number, player: PlayerId, effects: Eff[]): boolean {
  for (const e of effects) {
    if (e.op === 'every' && !cycleActive(g, iid, e.turns ?? 2)) return false;
    if (e.op === 'when' && !holds(g, e.cond, player, iid)) return false;
    if (e.op === 'limit') {
      const f = inst(g, iid).fired?.[index];
      if (f && (e.per !== 'turn' || f.turn === turnKey(g)) && f.n >= (e.times ?? 1)) return false;
    }
  }
  return true;
}

/** Counts a resolution of an ability that has a `limit`. */
function countFired(g: G, iid: string, index: number, effects: Eff[]): void {
  const lim = effects.find((e) => e.op === 'limit');
  if (!lim) return;
  const i = inst(g, iid);
  const f = i.fired?.[index];
  const turn = turnKey(g);
  i.fired = { ...(i.fired ?? {}), [index]: { n: (f && (lim.per !== 'turn' || f.turn === turn) ? f.n : 0) + 1, turn } };
}

type EventInfo = Pick<QueuedAbility, 'event' | 'defender' | 'amount'>;

/** Queues every ability woken by an engine event, in board order. They resolve on the next `drain`. */
export function emit(g: G, ev: TriggerEvent): void {
  const q = queueOf(g);
  const push = (iid: string, player: PlayerId, kind: TriggerKind, info: EventInfo = {}) => {
    for (const r of subscribed(g, iid, kind, info.event)) if (kind !== 'onEnemyPlayed' || !isTrap(r.effects)) q.push({ source: iid, ability: r.index, player, trigger: kind, ...info, ...(r.extra ? { effects: r.effects } : {}) });
  };
  switch (ev.type) {
    case 'played': {
      const card = cardOf(g, ev.iid);
      const fromSpell = card.category === 'spell' || card.category === 'equipment';
      // the traps of the other player answer before the card does anything (story 15.11)
      for (const b of board(g)) if (b.player !== ev.player) for (const r of subscribed(g, b.iid, 'onEnemyPlayed', ev.iid)) if (isTrap(r.effects)) q.push({ source: b.iid, ability: r.index, player: b.player, trigger: 'onEnemyPlayed', event: ev.iid, ...(r.extra ? { effects: r.effects } : {}) });
      for (const { index, kind, effects, extra } of inst(g, ev.iid).faceDown ? [] : entryEffects(card.abilities, card.category, ev.option)) {
        q.push({
          source: ev.iid,
          ability: index,
          player: ev.player,
          trigger: kind as TriggerKind,
          ...(ev.option !== undefined ? { option: ev.option } : {}),
          ...(ev.targets?.length ? { targets: [...ev.targets] } : {}),
          ...(fromSpell ? { fromSpell } : {}),
          ...(extra ? { effects } : {}),
        });
      }
      for (const b of board(g)) if (b.iid !== ev.iid) push(b.iid, b.player, b.player === ev.player ? 'onAllyPlayed' : 'onEnemyPlayed', { event: ev.iid });
      wakeWatchers(g, (p) => (p === ev.player ? 'onAllyPlayed' : 'onEnemyPlayed'), { event: ev.iid });
      return;
    }
    case 'died':
      if (!ev.silenced)
        (ev.card ?? cardOf(g, ev.iid)).abilities.forEach((ab, index) => {
          // an ability it had got from another card is no longer on it: its effects travel with the queue (story 15.9)
          const own = index < (g.catalog.get(inst(g, ev.iid).cardId)?.abilities.length ?? 0);
          for (const r of rulesOf(ab)) if (r.kind === 'onDeath') q.push({ source: ev.iid, ability: own ? index : 0, player: ev.owner, trigger: 'onDeath', ...(ev.lastTarget ? { defender: ev.lastTarget } : {}), ...(ev.killer ? { event: ev.killer } : {}), ...(r.extra || !own ? { effects: r.effects } : {}) });
        });
      for (const b of board(g)) push(b.iid, b.player, b.player === ev.owner ? 'onAllyDeath' : 'onEnemyDeath', { event: ev.iid });
      wakeWatchers(g, (p) => (p === ev.owner ? 'onAllyDeath' : 'onEnemyDeath'), { event: ev.iid });
      return;
    case 'turnStarted':
    case 'turnEnding': {
      const kind: TriggerKind = ev.type === 'turnStarted' ? 'startOfTurn' : 'endOfTurn';
      for (const b of board(g)) if (b.player === ev.player) push(b.iid, b.player, kind);
      if (ev.type === 'turnStarted') tickOngoing(g, ev.player);
      return;
    }
    case 'drew':
      for (const b of board(g)) if (b.player === ev.player) push(b.iid, b.player, 'onDraw', { event: ev.iid });
      wakeWatchers(g, (p) => (p === ev.player ? 'onDraw' : null), { event: ev.iid });
      return;
    case 'revived':
      for (const b of board(g)) if (b.iid !== ev.iid) for (const r of subscribed(g, b.iid, 'onRevived', ev.by)) q.push({ source: b.iid, ability: r.index, player: b.player, trigger: 'onRevived', event: ev.iid, ...(r.extra ? { effects: r.effects } : {}) });
      return;
    case 'bodyDied':
      push(ev.iid, ev.player, 'onBodyDeath');
      return;
    case 'killed':
      push(ev.attacker, ev.player, 'onKill', ev.victim ? { event: ev.victim } : {});
      return;
    case 'damaged':
      push(ev.iid, ev.player, 'onDamaged', { amount: ev.amount, ...(ev.by ? { event: ev.by } : {}) });
      return;
    case 'attacked': {
      const info = { event: ev.attacker, ...(ev.defender ? { defender: ev.defender } : {}) };
      if (onBoard(g, ev.attacker)) push(ev.attacker, ev.player, 'afterAttack', info);
      for (const b of board(g)) if (b.iid !== ev.attacker) push(b.iid, b.player, b.player === ev.player ? 'onAllyAttack' : 'onEnemyAttack', info);
      wakeWatchers(g, (p) => (p === ev.player ? 'onAllyAttack' : 'onEnemyAttack'), info);
      return;
    }
  }
}

// --- scheduled and watching effects (story 15.6)

/** Cards of an ongoing effect that never left the table since it was set. */
const stillThere = (g: G, list: { iid: string; since: number }[]) => list.filter((t) => !!onBoard(g, t.iid) && inst(g, t.iid).playedOnTurn === t.since).map((t) => t.iid);
/** `while: "onBoard"`: its source stayed on the table and still has its effects. */
const sourceHolds = (g: G, o: OngoingEffect) => o.since === undefined || (stillThere(g, [{ iid: o.source, since: o.since }]).length > 0 && !isSilenced(g, o.source));

function queueOngoing(g: G, o: OngoingEffect, trigger: TriggerKind, info: EventInfo = {}): void {
  queueOf(g).push({ source: o.source, ability: o.ability, player: o.player, trigger, effects: o.effects, detached: true, ...(o.fromSpell ? { fromSpell: true } : {}), ...(o.targets ? { last: stillThere(g, o.targets) } : {}), ...info });
}

/** A turn of `player` starts: scheduled effects count down and resolve, watching effects expire. */
function tickOngoing(g: G, player: PlayerId): void {
  if (!g.s.ongoing?.length) return;
  g.s.ongoing = g.s.ongoing.filter((o) => {
    if (!sourceHolds(g, o)) return false;
    // a scheduled effect about chosen cards ends when they are all gone; a watching one may be waiting for their death
    if (o.on === undefined && o.targets && !stillThere(g, o.targets).length) return false;
    if (o.clock !== player) return true;
    if (o.on !== undefined) {
      if (o.turns === undefined) return true;
      o.turns -= 1;
      return o.turns > 0;
    }
    o.wait = (o.wait ?? 1) - 1;
    if (o.wait > 0) return true;
    queueOngoing(g, o, 'startOfTurn');
    o.times = (o.times ?? 1) - 1;
    o.wait = o.every ?? 1;
    return o.times > 0;
  });
  if (!g.s.ongoing.length) delete g.s.ongoing;
}

/** An event happened: `kindFor` names it from each player's side. */
function wakeWatchers(g: G, kindFor: (p: PlayerId) => TriggerKind | null, info: EventInfo & { event: string }): void {
  if (!g.s.ongoing?.length) return;
  const turn = turnKey(g);
  g.s.ongoing = g.s.ongoing.filter((o) => {
    if (o.on === undefined || kindFor(o.player) !== o.on) return true;
    if (!sourceHolds(g, o)) return false;
    if (info.event === o.source && o.on === 'onAllyPlayed') return true; // not for the card that set it
    if (o.targets && !o.targets.some((t) => t.iid === info.event)) return true;
    // a watched card that left the table and came back is a new one (a death is seen after it left)
    if (o.targets && o.on !== 'onAllyDeath' && o.on !== 'onEnemyDeath' && !stillThere(g, o.targets).includes(info.event)) return false;
    if (o.filter && !cardMatches(cardOf(g, info.event), o.filter as Eff['filter'], cardOf(g, o.source))) return true;
    const n = o.firedOn?.turn === turn ? o.firedOn.n : 0;
    if (o.perTurn !== undefined && n >= o.perTurn) return true;
    o.firedOn = { turn, n: n + 1 };
    queueOngoing(g, o, o.on, info);
    if (o.left !== undefined) o.left -= 1;
    return o.left === undefined || o.left > 0;
  });
  if (!g.s.ongoing.length) delete g.s.ongoing;
}

/** Queues an ability the player just used (active, attack ability, choice of a character). */
export function enqueueUse(g: G, item: QueuedAbility): void {
  queueOf(g).push(item);
}

/**
 * Attack-time triggers (onAttack, onAttacked) resolve on the spot, inside the strike, so they can cancel it.
 * They take no chosen targets.
 */
export function fireNow(g: G, iid: string, kind: 'onAttack' | 'onAttacked', ctx: EffectCtx): void {
  for (const { index, effects } of subscribed(g, iid, kind)) {
    if (!allowed(g, iid, index, ctx.player, effects)) continue;
    countFired(g, iid, index, effects);
    const ab = cardOf(g, iid).abilities[index]!;
    g.ev.push({ type: 'abilityUsed', iid, ability: index, name: ab.name, player: ctx.player, trigger: kind });
    ctx.label = ab.name;
    runEffects(g, effects, ctx);
    if (ctx.cancelAttack) return;
  }
}

/** "l'un de ses effets, au choix" (story 15.9): the abilities still working on the one card a `loseEffects` with `choose` is about. */
function effectChoice(g: G, item: QueuedAbility, effects: Eff[]): string[] {
  const e = effects.find((x) => x.op === 'loseEffects' && x.choose);
  if (!e) return [];
  const [t] = resolveTargets(g, e, { ...ctxBase(item), targets: [], label: '' });
  return t ? activeAbilities(g, t).map((k) => cardOf(g, t).abilities[k]!.name) : [];
}

const needsOption = (effects: Eff[]): number => {
  for (const e of effects) if (e.op === 'chooseOne' && Array.isArray(e.options)) return e.options.length;
  return 0;
};

const labelsOf = (effects: Eff[]): { labels?: string[] } => {
  const labels = effects.find((e) => e.op === 'chooseOne')?.labels;
  return Array.isArray(labels) ? { labels: labels.map(String) } : {};
};

/** Is the queued ability still meaningful? Board triggers need their card on the table and not silenced. */
function stillValid(g: G, item: QueuedAbility): boolean {
  if (!g.s.instances[item.source]) return false;
  if (item.detached) return true;
  if (['onPlay', 'onDeath', 'active', 'choice', 'attack'].includes(item.trigger)) return true;
  return !!onBoard(g, item.source) && !isSilenced(g, item.source);
}

const ctxBase = (item: QueuedAbility) => ({ player: item.player, source: item.source, fromSpell: !!item.fromSpell, ...(item.option !== undefined ? { option: item.option } : {}) });

/** What a queued ability runs: its own effects, or those it was queued with (story 15.6). */
const effectsOf = (g: G, item: QueuedAbility): Eff[] => (item.effects ?? cardOf(g, item.source).abilities[item.ability]?.effects ?? []) as Eff[];
const PLAYER_KINDS: TriggerKind[] = ['active', 'attack', 'choice', 'reaction'];

/** Chosen-target requests of a queued ability, in resolution order (empty options included, so indexes line up). */
export function requestsOf(g: G, item: QueuedAbility) {
  return targetRequests(g, effectsOf(g, item), ctxBase(item));
}

/** Resolves the head of the queue, or asks its controller to choose first. */
function step(g: G): void {
  const q = queueOf(g);
  const item = q[0]!;
  const ab = cardOf(g, item.source).abilities[item.ability];
  // an ability lost or replaced since it was queued no longer resolves (story 15.9)
  if (!ab || (!item.effects && ab.kind !== item.trigger) || !stillValid(g, item)) {
    q.shift();
    return;
  }
  const effects = effectsOf(g, item);
  const limited = !item.detached && !PLAYER_KINDS.includes(item.trigger);
  if (limited && !allowed(g, item.source, item.ability, item.player, effects)) {
    q.shift();
    return;
  }
  // "racheter": not offered when its player cannot pay for the card of the event (story 15.7)
  if (item.event && effects.some((e) => e.op === 'when' && e.canPayEvent) && g.s.players[item.player].coins < (cardOf(g, item.event).cost ?? 0)) {
    q.shift();
    return;
  }
  // a trap already sprung by an earlier card has nothing left to do (story 15.11)
  const trap = effects.find((e) => e.op === 'trap');
  if (trap && !item.detached && trap.when !== 'any' && !!inst(g, item.source).faceDown === (trap.when === 'open')) {
    q.shift();
    return;
  }
  const declared = !!item.targets?.length;
  const names = effectChoice(g, item, effects);
  const choices = names.length > 1 ? names.length : needsOption(effects);
  // « votre adversaire choisit » (story 15.9)
  const chooser = effects.some((e) => e.op === 'chooseOne' && e.who === 'opponent') ? ((1 - item.player) as PlayerId) : item.player;
  if (!declared && item.option === undefined && choices > 0) {
    g.s.pending = { kind: 'option', player: chooser, source: item.source, ability: item.ability, label: ab.name, trigger: item.trigger, choices, ...(names.length > 1 ? { labels: names } : labelsOf(effects)) };
    g.ev.push({ type: 'targetsOffered', player: chooser, iid: item.source, name: ab.name, trigger: item.trigger });
    return;
  }
  if (!declared && !item.picks) {
    const requests = requestsOf(g, item).map((r) => ({ spec: r.spec, count: Math.min(r.count, r.options.length), min: Math.min(r.min, r.options.length), options: r.options }));
    if (requests.some((r) => r.options.length > 0)) {
      g.s.pending = { kind: 'targets', player: item.player, source: item.source, ability: item.ability, label: ab.name, trigger: item.trigger, requests };
      g.ev.push({ type: 'targetsOffered', player: item.player, iid: item.source, name: ab.name, trigger: item.trigger });
      return;
    }
  }
  q.shift();
  if (!item.detached) reveal(g, item.source);
  g.ev.push({ type: 'abilityUsed', iid: item.source, ability: item.ability, name: ab.name, player: item.player, trigger: item.trigger });
  if (limited) countFired(g, item.source, item.ability, effects);
  const ctx: EffectCtx = {
    ...ctxBase(item),
    targets: [...(item.targets ?? [])],
    label: ab.name,
    ...(item.last ? { last: [...item.last] } : {}),
    ...(item.event ? { event: item.event } : {}),
    ...(item.defender ? { defender: item.defender } : {}),
    ...(item.amount !== undefined ? { amount: item.amount } : {}),
  };
  if (item.picks) {
    const picks = new Map<Eff, string[][]>();
    requestsOf(g, item).forEach((r, i) => {
      const list = picks.get(r.eff) ?? [];
      list.push(item.picks![i] ?? []);
      picks.set(r.eff, list);
    });
    ctx.picks = picks;
  }
  runEffects(g, effects, ctx);
  if (trap) spent(g, item.source, effects);
}

/**
 * Resolves queued abilities until one needs a decision or the queue is empty, then finishes a pending
 * end of turn. Deaths and the winner are checked after each ability.
 */
export function drain(g: G): void {
  for (let guard = 0; guard < 500; guard++) {
    if (g.s.phase === 'finished') {
      g.s.queue = [];
      g.s.endingTurn = false;
      return;
    }
    if (g.s.pending) return;
    if (queueOf(g).length) {
      step(g);
      processDeaths(g);
      checkWinner(g);
      continue;
    }
    if (g.s.endingTurn) {
      g.s.endingTurn = false;
      finishEndTurn(g);
      continue;
    }
    return;
  }
  g.s.queue = []; // safety net against a trigger loop
}

/**
 * Ends an action: deaths, winner, queued triggers, then (if `offer`) a reaction window for the
 * defender when the active player's action is fully resolved and the turn did not pass.
 */
export function settle(g: G, offer: boolean): void {
  const turn = `${g.s.active}:${g.s.players[g.s.active].turnNumber}`;
  processDeaths(g);
  checkWinner(g);
  drain(g);
  if (!offer || g.s.pending || queueOf(g).length) return;
  if (`${g.s.active}:${g.s.players[g.s.active].turnNumber}` !== turn) return;
  offerReaction(g, g.s.active);
}
