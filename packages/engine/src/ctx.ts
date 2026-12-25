import type { Ability, Card } from '@cinecards/cards';
import type { Catalog, CardInstance, GameEvent, GameState, Modifier, PlayerId, PlayerState, SlotKind, Status } from './types.ts';
import { computeStats, roundDamage, type ComputedStats } from './state/compute-stats.ts';
import { SLOT_KINDS } from './state/helpers.ts';

/** Mutable working context for one action: catalog, the cloned state, emitted events. */
export interface G {
  catalog: Catalog;
  s: GameState;
  ev: GameEvent[];
  chain: number;
  chainStopped: boolean;
  /** Abilities already fired in the current chain ("iid:index"), for the anti-loop guard. */
  fired: Set<string>;
}

export type Eff = { op: string; [key: string]: any };

export const newG = (catalog: Catalog, s: GameState, ev: GameEvent[] = []): G => ({ catalog, s, ev, chain: 0, chainStopped: false, fired: new Set() });

export const inst = (g: G, iid: string): CardInstance => {
  const i = g.s.instances[iid];
  if (!i) throw new Error(`unknown instance ${iid}`);
  return i;
};
/**
 * A card as it is now: abilities it lost are kept in place without effect, abilities it got from other cards come
 * after its own (story 15.9). The same object as the catalog's when nothing changed.
 */
export function liveCard(catalog: Catalog, i: CardInstance): Card | undefined {
  const c = catalog.get(i.cardId);
  if (!c || (!i.lost?.length && !i.gained?.length)) return c;
  const all = [...c.abilities, ...(i.gained ?? []).flatMap((x) => catalog.get(x.cardId)?.abilities[x.ability] ?? [])];
  return { ...c, abilities: all.map((ab, k) => (i.lost?.includes(k) ? { ...ab, kind: 'flavor', effects: undefined, also: undefined } : ab)) };
}
export const cardOf = (g: G, iid: string): Card => {
  const c = liveCard(g.catalog, inst(g, iid));
  if (!c) throw new Error(`unknown card for ${iid}`);
  return c;
};

export interface BoardEntry {
  iid: string;
  player: PlayerId;
  kind: SlotKind;
  slot: number;
}

export function board(g: G): BoardEntry[] {
  const out: BoardEntry[] = [];
  for (const player of [0, 1] as PlayerId[]) {
    for (const kind of SLOT_KINDS) {
      g.s.players[player][kind].forEach((iid, slot) => {
        if (iid) out.push({ iid, player, kind, slot });
      });
    }
  }
  return out;
}
export const onBoard = (g: G, iid: string): BoardEntry | undefined => board(g).find((b) => b.iid === iid);
export const characters = (g: G, player?: PlayerId): BoardEntry[] => board(g).filter((b) => b.kind === 'characters' && (player === undefined || b.player === player));

export const hasStatus = (g: G, iid: string, kind: Status['kind']): boolean => inst(g, iid).statuses.some((s) => s.kind === kind);
export const isSilenced = (g: G, iid: string): boolean => hasStatus(g, iid, 'silence') && !immuneTo(g, iid, 'silence');

/** Effects of a card's passive abilities with a given op (empty when silenced). */
export function passives(g: G, iid: string, op: string): (Eff & { _ability: Ability; _index: number })[] {
  if (isSilencedRaw(g, iid) || inst(g, iid).faceDown || muted(g, iid)) return [];
  const card = cardOf(g, iid);
  const out: (Eff & { _ability: Ability; _index: number })[] = [];
  card.abilities.forEach((ab, index) => {
    for (const part of rulesOf(ab)) {
      if (part.kind !== 'passive') continue;
      for (const e of part.effects) if (e.op === op) out.push({ ...e, _ability: ab, _index: index });
    }
  });
  return out;
}

/** Is this terrain switched off by a card of the other side? (`muteTerrains`, story 15.12) */
export function muted(g: G, iid: string): boolean {
  if (g.catalog.get(inst(g, iid).cardId)?.category !== 'terrain') return false;
  const me = onBoard(g, iid)?.player;
  return me !== undefined && characters(g).some((b) => b.player !== me && passives(g, b.iid, 'muteTerrains').length > 0);
}

/** The rules of a printed ability: its own, then those of `also` (story 15.6). */
export function rulesOf(ab: Ability): { kind: string; filter?: Ability['filter']; effects: Eff[]; extra: boolean }[] {
  const own = { kind: ab.kind, filter: ab.filter, effects: (ab.effects ?? []) as Eff[], extra: false };
  return ab.also?.length ? [own, ...ab.also.map((r) => ({ kind: r.kind, filter: r.filter, effects: r.effects as Eff[], extra: true }))] : [own];
}

/** The forms a transformed card is laid on (`transformOf`, story 15.10), or null for any other card. */
export function formsOf(card: Card): string[] | null {
  for (const ab of card.abilities) for (const e of (ab.effects ?? []) as Eff[]) if (e.op === 'transformOf') return e.ids as string[];
  return null;
}
/** A card that only another card can bring (`token`): in no pile, and gone when it leaves the table (story 15.10). */
export const isToken = (card: Card): boolean => card.abilities.some((ab) => ((ab.effects ?? []) as Eff[]).some((e) => e.op === 'tokenOnly'));

/** Does a card carry this op as printed? */
export const hasOp = (card: Card, op: string): boolean => card.abilities.some((ab) => ((ab.effects ?? []) as Eff[]).some((e) => e.op === op));

/** Is this card laid face down when it is played? (`faceDown` passive, story 15.11) */
export const laidFaceDown = (card: Card): boolean => hasOp(card, 'faceDown');
export const turnKey = (g: G): string => `${g.s.active}:${g.s.players[g.s.active].turnNumber}`;

/** Is a conditional passive on now? `every: N` = one of its controller's turns in N; `if` = a condition (see `holds`). */
export function isLive(g: G, e: Eff, iid: string): boolean {
  if (e.every !== undefined && !cycleActive(g, iid, e.every)) return false;
  // the first N turns after the one it arrived on (story 15.7)
  if (e.firstTurns !== undefined && g.s.players[inst(g, iid).owner].turnNumber - inst(g, iid).playedOnTurn > e.firstTurns) return false;
  return !e.if || holds(g, e.if, inst(g, iid).owner, iid);
}
/** Out of the opponent's reach (story 15.8): it cannot be attacked, nor chosen by an effect unless the status says so. */
export function untouchable(g: G, iid: string, by: 'attack' | 'target'): boolean {
  return inst(g, iid).statuses.some((s) => s.kind === 'untouchable' && (by === 'attack' || !s.attackOnly)) || passives(g, iid, 'untouchable').some((e) => isLive(g, e, iid));
}
/** The characters of `player` that may be attacked, and those of them that must be attacked first (`taunt`, story 15.8). */
export function attackable(g: G, player: PlayerId): { all: BoardEntry[]; taunting: BoardEntry[] } {
  const all = characters(g, player).filter((b) => !untouchable(g, b.iid, 'attack'));
  return { all, taunting: all.filter((b) => passives(g, b.iid, 'taunt').some((e) => isLive(g, e, b.iid))) };
}
/** Are this player's attacks and abilities blocked this turn? (story 15.8) */
export const actionsLocked = (g: G, player: PlayerId): boolean => (g.s.players[player].noActionUntil ?? 0) >= g.s.players[player].turnNumber;

// silence check without recursion through immuneTo -> passives
function isSilencedRaw(g: G, iid: string): boolean {
  if (!inst(g, iid).statuses.some((s) => s.kind === 'silence')) return false;
  const card = cardOf(g, iid);
  return !card.abilities.some((ab) => ab.kind === 'passive' && (ab.effects ?? []).some((e: any) => e.op === 'immuneTo' && (e.kinds as string[]).includes('silence')));
}
export function immuneTo(g: G, iid: string, kind: string): boolean {
  const card = cardOf(g, iid);
  return card.abilities.some((ab) => ab.kind === 'passive' && (ab.effects ?? []).some((e: any) => e.op === 'immuneTo' && (e.kinds as string[]).includes(kind)));
}

/** Does `target` match an aura/filter relative to the source owner? */
export function matches(g: G, srcOwner: PlayerId, srcIid: string, target: BoardEntry, who: string, filter?: Eff['filter']): boolean {
  if (who === 'self' && target.iid !== srcIid) return false;
  if (who === 'allies' && target.player !== srcOwner) return false;
  if (who === 'otherAllies' && (target.player !== srcOwner || target.iid === srcIid)) return false;
  if (who === 'enemies' && target.player === srcOwner) return false;
  // `untouched`: this source has not changed its stats yet ("ne peut s'appliquer 2x sur la même carte")
  if (filter?.untouched && inst(g, target.iid).modifiers.some((m) => m.source === srcIid)) return false;
  if (filter) {
    if (!cardMatches(cardOf(g, target.iid), filter, g.s.instances[srcIid] ? cardOf(g, srcIid) : undefined)) return false;
    // filters on the card's current state (stories 15.3 / 15.4); inside an aura they read the stats without auras
    if (filter.wounded !== undefined || filter.maxHp !== undefined || filter.minHp !== undefined || filter.maxAtk !== undefined || filter.minAtk !== undefined) {
      if (target.kind !== 'characters') return false;
      const st = inAura ? computeStats(g.catalog, g.s, target.iid) : stats(g, target.iid);
      if (filter.wounded !== undefined && (st.hp < st.maxHp) !== filter.wounded) return false;
      if (filter.maxHp !== undefined && st.hp > filter.maxHp) return false;
      if (filter.minHp !== undefined && st.hp < filter.minHp) return false;
      if (filter.maxAtk !== undefined && st.atk > filter.maxAtk) return false;
      if (filter.minAtk !== undefined && st.atk < filter.minAtk) return false;
    }
  }
  return true;
}

/**
 * A condition read when an effect resolves (`if` op, `attackBonusVs.if`; story 15.4). All given keys must hold.
 * `allyOnBoard` / `enemyOnBoard` / `onBoard`: one of these card ids is on that table (any zone);
 * `allOnBoard`: every listed id is on a table; `inGraveyard`: one of the ids is in a graveyard;
 * `selfHpBelow` (PV) / `selfHpBelowPct` (% of max PV): the source's remaining PV is under it;
 * `inHand`: one of the ids is in a hand; `anywhere`: on a table, in a hand or in a graveyard;
 * `playerHpBelow`: the controller's own PV; `minCoins`: the controller's coins; `not`: the reverse of a condition;
 * `count`: `{ who, filter, min, max }` number of matching characters on the table.
 */
export function holds(g: G, cond: Eff | undefined, player: PlayerId, source: string): boolean {
  if (!cond) return true;
  const here = (ids: unknown, side?: PlayerId) => listOf(ids).some((id) => board(g).some((b) => (side === undefined || b.player === side) && g.s.instances[b.iid]!.cardId === id));
  const foe = (1 - player) as PlayerId;
  if (cond.allyOnBoard && !here(cond.allyOnBoard, player)) return false;
  if (cond.enemyOnBoard && !here(cond.enemyOnBoard, foe)) return false;
  if (cond.onBoard && !here(cond.onBoard)) return false;
  if (cond.allOnBoard && !listOf(cond.allOnBoard).every((id) => here(id))) return false;
  if (cond.inGraveyard && !listOf(cond.inGraveyard).some((id) => g.s.players.some((p) => p.graveyard.some((iid) => g.s.instances[iid]!.cardId === id)))) return false;
  if (cond.selfHpBelow !== undefined || cond.selfHpBelowPct !== undefined) {
    if (!onBoard(g, source)) return false;
    const st = inAura ? computeStats(g.catalog, g.s, source) : stats(g, source);
    if (cond.selfHpBelow !== undefined && st.hp >= cond.selfHpBelow) return false;
    if (cond.selfHpBelowPct !== undefined && st.hp * 100 >= st.maxHp * cond.selfHpBelowPct) return false;
  }
  const inHand = (ids: unknown) => listOf(ids).some((id) => g.s.players.some((p) => p.hand.some((iid) => g.s.instances[iid]?.cardId === id)));
  if (cond.inHand && !inHand(cond.inHand)) return false;
  // "sur le terrain, dans une main ou déjà mort"
  if (cond.anywhere && !here(cond.anywhere) && !inHand(cond.anywhere) && !holds(g, { op: 'if', inGraveyard: cond.anywhere }, player, source)) return false;
  // it was sent to, or taken by, the other side (story 15.9)
  if (cond.lent !== undefined && !!g.s.instances[source]?.control !== cond.lent) return false;
  // an equipment that found its bearer (story 15.10)
  if (cond.worn !== undefined && !!g.s.instances[source]?.wornBy !== cond.worn) return false;
  // story 15.12: turns since its last attack; the die it keeps; terrains on the controller's table
  if (cond.quiet !== undefined && inst(g, source).lastAttackTurn !== undefined && g.s.players[player].turnNumber - inst(g, source).lastAttackTurn! < cond.quiet) return false;
  if (cond.rolled && !((inst(g, source).rolled ?? 0) >= cond.rolled[0] && (inst(g, source).rolled ?? 0) <= cond.rolled[1])) return false;
  if (cond.terrains && g.s.players[player].terrains.filter((t) => t && (cond.terrains.ids as string[]).includes(inst(g, t).cardId)).length < (cond.terrains.min ?? 1)) return false;
  if (cond.playerHpBelow !== undefined && g.s.players[player].hp >= cond.playerHpBelow) return false;
  if (cond.minCoins !== undefined && g.s.players[player].coins < cond.minCoins) return false;
  if (cond.not && holds(g, cond.not, player, source)) return false;
  if (cond.count) {
    const n = characters(g).filter((b) => matches(g, player, source, b, cond.count.who ?? 'all', cond.count.filter)).length;
    if (n < (cond.count.min ?? 0) || n > (cond.count.max ?? Infinity)) return false;
  }
  return true;
}

let inAura = false;
const listOf = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : [v as string]);

/**
 * Does a card, as printed, match the static part of a filter? `source` is the card that carries the effect
 * (for `element: "same"`). Used for cards anywhere (table, graveyard, pile); `matches` adds the current-state keys.
 */
export function cardMatches(card: Card, f: Eff['filter'], source?: Card): boolean {
  if (!f) return true;
  if (f.set && !listOf(f.set).includes(card.set)) return false;
  if (f.ids && !(f.ids as string[]).includes(card.id)) return false;
  if (f.notIds && (f.notIds as string[]).includes(card.id)) return false;
  if (f.role && !listOf(f.role).some((r) => card.role.includes(r))) return false;
  // words Root's texts use without printing them on the cards: « flic », « féminin »… (story 15.9)
  if (f.tag && !listOf(f.tag).some((t) => card.tags?.includes(t))) return false;
  if (f.notTag && listOf(f.notTag).some((t) => card.tags?.includes(t))) return false;
  if (f.rarity && !listOf(f.rarity).includes(card.rarity)) return false;
  if (f.notRarity && listOf(f.notRarity).includes(card.rarity)) return false;
  if (f.category && !listOf(f.category).includes(card.category)) return false;
  if (f.element && !listOf(f.element === 'same' ? source?.element ?? '' : f.element).includes(card.element ?? '')) return false;
  if (f.printedHp !== undefined && (Array.isArray(card.hp) ? card.hp.reduce((a, b) => a + b, 0) : card.hp ?? 0) < f.printedHp) return false;
  if (f.printedHpMax !== undefined && (Array.isArray(card.hp) ? card.hp.reduce((a, b) => a + b, 0) : card.hp ?? Infinity) > f.printedHpMax) return false;
  if (f.hasEffects && !card.abilities.some((ab) => ab.kind !== 'flavor')) return false;
  if (f.minCost !== undefined && (card.cost ?? 0) < f.minCost) return false;
  if (f.maxCost !== undefined && (card.cost ?? 0) > f.maxCost) return false;
  return true;
}

export const cardOnBoard = (g: G, player: PlayerId, cardId: string): boolean => board(g).some((b) => b.player === player && inst(g, b.iid).cardId === cardId);

/** Aura modifiers that currently apply to a character (recomputed, never stored). */
export function auraModifiers(g: G, iid: string): Modifier[] {
  const target = onBoard(g, iid);
  if (!target || target.kind !== 'characters') return [];
  const out: Modifier[] = [];
  for (const src of board(g)) {
    for (const a of passives(g, src.iid, 'aura')) {
      inAura = true;
      const hit = matches(g, src.player, src.iid, target, a.who ?? 'allies', a.filter);
      inAura = false;
      if (!hit) continue;
      // the effects a card gives to a family, switched off or turned around by the other side (story 15.12)
      const family = a.filter?.set || a.filter?.role ? characters(g).filter((b) => b.player !== src.player).flatMap((b) => passives(g, b.iid, 'familyAuras')) : [];
      if (family.some((e) => e.mode !== 'invert')) continue;
      const cond = a.if as Eff | undefined;
      if (cond?.allyOnBoard && !cardOnBoard(g, src.player, cond.allyOnBoard)) continue;
      if (cond?.enemyOnBoard && !cardOnBoard(g, (1 - src.player) as PlayerId, cond.enemyOnBoard)) continue;
      if (cond?.selfHpBelow !== undefined) {
        const base = computeStats(g.catalog, g.s, iid);
        if (base.hp >= cond.selfHpBelow) continue;
      }
      // the other conditions (story 15.6) and "un tour sur N", read without auras so that auras never loop
      const { allyOnBoard: _a, enemyOnBoard: _e, selfHpBelow: _h, ...rest } = (cond ?? {}) as Record<string, unknown>;
      inAura = true;
      const on = isLive(g, { op: 'aura', every: a.every, ...(Object.keys(rest).length ? { if: rest } : {}) } as Eff, src.iid);
      inAura = false;
      if (!on) continue;
      // `atkPct` / `hpPct`: a share of the card's stats without auras (100 = doubled while the aura is on)
      // `per`: that much for each matching character, counted at all times (story 15.12)
      inAura = true;
      const times = (a.per ? characters(g).filter((b) => matches(g, src.player, src.iid, b, a.per.who ?? 'all', a.per.filter)).length : 1) * (family.length ? -1 : 1);
      inAura = false;
      if (!times) continue;
      const base = a.atkPct || a.hpPct ? computeStats(g.catalog, g.s, iid) : null;
      const share = (v: number, pct: number) => Math.sign(pct) * roundDamage((v * Math.abs(pct)) / 100);
      out.push({ source: src.iid, label: a._ability.name, atk: times * (a.atk ?? 0) + (base ? share(base.atk, a.atkPct ?? 0) : 0), hp: times * (a.hp ?? 0) + (base ? share(base.maxHp, a.hpPct ?? 0) : 0) });
    }
  }
  // "elles ne peuvent dépasser les 90 d'ATQ" (story 15.10): the lowest cap set by the other side, read last
  const caps = board(g).filter((b) => b.player !== target.player).flatMap((b) => passives(g, b.iid, 'atkCap').map((e) => ({ e, src: b.iid })));
  const cap = caps.sort((x, y) => x.e.max - y.e.max)[0];
  if (cap) {
    const { atk } = computeStats(g.catalog, g.s, iid, out);
    if (atk > cap.e.max) out.push({ source: cap.src, label: cap.e._ability.name, atk: cap.e.max - atk, hp: 0 });
  }
  return out;
}

export const stats = (g: G, iid: string): ComputedStats => computeStats(g.catalog, g.s, iid, auraModifiers(g, iid));

/** "Every N turns" (architecture P4): active on the N-th owner turn after play, then every N. */
export function cycleActive(g: G, iid: string, every: number): boolean {
  return turnsUntilCycle(g, iid, every) === 0;
}

/** 0 when the cycle is active this turn; otherwise owner turns left before it activates. */
export function turnsUntilCycle(g: G, iid: string, every: number): number {
  const i = inst(g, iid);
  if (i.playedOnTurn <= 0) return every;
  const elapsed = g.s.players[i.owner].turnNumber - i.playedOnTurn;
  if (elapsed <= 0) return every;
  const r = elapsed % every;
  return r === 0 ? 0 : every - r;
}

export function coinCap(g: G, player: PlayerId): number {
  let cap = 10;
  for (const b of board(g)) if (b.player === player) for (const e of passives(g, b.iid, 'coinCap')) cap += e.amount ?? 0;
  const p = g.s.players[player];
  for (const c of p.capBonus ?? []) if (c.until === undefined || p.turnNumber <= c.until) cap += c.amount;
  return cap;
}

/**
 * What a card in hand costs its player now (story 15.5): printed cost, then the `costMod` passives on the table
 * (`who`: "allies" = the cards of the carrier's player, "enemies" = the opponent's), the player's timed changes,
 * the discount on the next card, and free plays. Multipliers first, then additions; never below 0.
 */
/** Is a card of this printed cost free this turn? (`playFree` with `maxCost`; `count` and `keepHand`: story 15.12) Each card is free once: one that comes back to the hand would loop for ever. */
export const freeNow = (p: PlayerState, iid: string, printed: number): boolean => !!p.freeUnder && !p.freeUnder.used?.includes(iid) && p.freeUnder.turn === p.turnNumber && printed <= p.freeUnder.maxCost && p.freeUnder.left !== 0 && p.hand.length > (p.freeUnder.keep ?? 0);

export function playCost(g: G, player: PlayerId, iid: string): number {
  const p = g.s.players[player];
  const card = cardOf(g, iid);
  const printed = card.cost ?? 0;
  if (p.freePlay) return 0;
  if (freeNow(p, iid, printed)) return 0;
  let mult = (inst(g, iid).replay?.costPct ?? 100) / 100;
  let add = 0;
  for (const b of board(g)) {
    for (const e of passives(g, b.iid, 'costMod')) {
      if (((e.who ?? 'enemies') === 'allies') !== (b.player === player)) continue;
      if (!cardMatches(card, e.filter, cardOf(g, b.iid)) || !isLive(g, e, b.iid)) continue;
      mult *= e.multiplier ?? 1;
      add += e.add ?? 0;
    }
  }
  for (const m of p.costMods ?? []) {
    if (p.turnNumber > m.until) continue;
    mult *= m.multiplier ?? 1;
    add += m.add ?? 0;
  }
  return Math.max(0, Math.ceil(printed * mult) + add - (p.discountNext ?? 0));
}
