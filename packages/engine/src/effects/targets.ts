import { randomInt } from '../rng.ts';
import type { PlayerId, Target } from '../types.ts';
import { board, cardMatches, cardOf, onBoard, characters, hasStatus, immuneTo, inst, matches, stats, untouchable, type BoardEntry, type Eff, type G } from '../ctx.ts';

/** Who controls an effect, and what the player chose when declaring it. */
export interface EffectCtx {
  source: string; // instance id of the card producing the effect
  player: PlayerId; // controller
  targets: Target[]; // chosen targets, consumed in order
  fromSpell: boolean;
  label: string;
  option?: number;
  /** Targets resolved by the previous effect (spec 'previous'). */
  last?: string[];
  /** Attack-time context for onAttacked / onAttack hooks. */
  attacker?: string;
  defender?: string;
  cancelAttack?: boolean;
  /** The card and the amount of the event that woke the ability (story 15.6). */
  event?: string;
  amount?: number;
  /** The card set aside by `mark` (story 15.7): `of: "marked"`, `model: "marked"`. */
  marked?: string;
  /** How many cards the previous effect selected (`{ previous: n }`). */
  previousCount?: number;
  /** Those cards (story 15.12): `{ pct, stat, of: "previous" }`. */
  previousList?: string[];
  /** The last die rolled in this ability (story 15.3), for amounts written `{ roll: n }`. */
  roll?: number;
  /** Targets chosen at trigger time, per effect (story 11.4); consumed one list per resolution. */
  picks?: Map<Eff, string[][]>;
}

/** Target specs that need the player to choose (used by the UI and by the engine to validate). */
export const CHOSEN_SPECS = ['chosen', 'chosenAlly', 'chosenEnemy', 'chosenCard', 'chosenEnemyCard', 'chosenAllyCard', 'chosenEnemyOrSelfAlly'] as const;

/** Can an effect from `ctx` affect this board card? (immunity, insensibility, spell immunity) */
export function affectable(g: G, ctx: Pick<EffectCtx, 'player' | 'fromSpell'>, entry: BoardEntry): boolean {
  if (entry.player === ctx.player) return true;
  if (hasStatus(g, entry.iid, 'immune') || hasStatus(g, entry.iid, 'insensible')) return false;
  if (ctx.fromSpell && (hasStatus(g, entry.iid, 'spellImmune') || immuneTo(g, entry.iid, 'spells'))) return false;
  return true;
}

/** Legal options for a target spec, before choosing. */
export function candidates(g: G, spec: string, ctx: Pick<EffectCtx, 'player' | 'source' | 'fromSpell'>, filter?: Eff['filter']): BoardEntry[] {
  const pool = spec === 'chosenCard' || spec === 'chosenEnemyCard' || spec === 'chosenAllyCard' ? board(g) : characters(g);
  const who =
    spec === 'chosenAlly' || spec === 'allAllies' || spec === 'chosenAllyCard' || spec === 'randomAlly' || spec === 'strongestAlly' || spec === 'weakestAlly'
      ? 'allies'
      : spec === 'otherAllies'
        ? 'otherAllies'
        : spec === 'chosenEnemy' || spec === 'allEnemies' || spec === 'randomEnemy' || spec === 'highestAtkEnemy' || spec === 'chosenEnemyCard' || spec === 'strongestEnemy' || spec === 'weakestEnemy'
          ? 'enemies'
          : 'any';
  const picks = spec.startsWith('chosen');
  return pool.filter((b) => matches(g, ctx.player, ctx.source, b, who, filter) && affectable(g, ctx, b) && !(picks && b.player !== ctx.player && untouchable(g, b.iid, 'target')));
}

/** Resolves a target spec into instance ids, consuming chosen targets from the context. */
export function resolveTargets(g: G, e: Eff, ctx: EffectCtx, key: Eff = e): string[] {
  if (e.target === 'previous') return (ctx.last ?? []).filter((iid) => g.s.instances[iid]);
  const out = resolveFresh(g, e, ctx, key);
  ctx.last = out;
  return out;
}

function resolveFresh(g: G, e: Eff, ctx: EffectCtx, key: Eff): string[] {
  const spec: string = e.target ?? 'self';
  const count: number = e.count ?? 1;
  if (spec === 'self') return [ctx.source];
  // the card of the event: the one played, dead, attacking… (story 15.6); it may be in a graveyard (`take`)
  if (spec === 'event') {
    const iid = ctx.event;
    // only `take` reaches a card that has left the table
    if (!iid || !g.s.instances[iid] || (e.op !== 'take' && !onBoard(g, iid)) || !cardMatches(cardOf(g, iid), e.filter, cardOf(g, ctx.source))) return [];
    return [iid];
  }
  // the character that wears the source, or the equipment with these ids; the card set aside by `mark` (story 15.10)
  if (spec === 'bearer' || spec === 'marked') {
    const iid = spec === 'marked' ? ctx.marked : e.ids ? board(g).map((b) => inst(g, b.iid)).find((i) => (e.ids as string[]).includes(i.cardId) && i.wornBy)?.wornBy : inst(g, ctx.source).wornBy;
    const loc = iid ? onBoard(g, iid) : undefined;
    return loc && matches(g, ctx.player, ctx.source, loc, 'all', e.filter) ? [loc.iid] : [];
  }
  // the cards with these ids, wherever they lie face up or in a hand (story 15.9)
  if (spec === 'named') return g.s.players.flatMap((p) => [...p.hand, ...p.graveyard, ...p.characters, ...p.terrains, ...p.spells]).filter((iid): iid is string => !!iid && (e.ids as string[]).includes(g.s.instances[iid]!.cardId));
  // the other card of the fight; an effect `filter` restricts it (story 15.4: "si la cible a 70 PV ou moins")
  if (spec === 'attacker' || spec === 'defender') {
    const iid = spec === 'attacker' ? ctx.attacker : ctx.defender;
    const loc = iid ? board(g).find((b) => b.iid === iid) : undefined;
    if (!iid) return [];
    if (e.filter && (!loc || !matches(g, ctx.player, ctx.source, loc, 'all', e.filter))) return [];
    return [iid];
  }
  const pool = candidates(g, spec, ctx, e.filter);
  if (spec === 'all' || spec === 'allAllies' || spec === 'allEnemies' || spec === 'otherAllies') return pool.map((b) => b.iid);
  // every card of the table(s), terrains and equipment included; `force`: no protection holds (story 15.8)
  if (spec === 'allBoard' || spec === 'allEnemyBoard') return board(g).filter((b) => (e.force || affectable(g, ctx, b)) && matches(g, ctx.player, ctx.source, b, spec === 'allBoard' ? 'all' : 'enemies', e.filter)).map((b) => b.iid);
  if (spec === 'randomEnemy' || spec === 'randomAlly' || spec === 'random') return pool.length ? [pool[randomInt(g.s, pool.length)]!.iid] : [];
  // "la carte la plus forte / la plus faible" (story 15.4): by current ATK, or by remaining PV with `by: "hp"`;
  // `count` takes the N first, `rank: 2` starts at the second; ties keep table order
  const m = /^(strongest|weakest)(Enemy|Ally)?$/.exec(spec);
  if (m) {
    const val = (iid: string) => stats(g, iid)[e.by === 'hp' ? 'hp' : 'atk'];
    const sorted = [...pool].sort((a, b) => (m[1] === 'strongest' ? val(b.iid) - val(a.iid) : val(a.iid) - val(b.iid)));
    const from = Math.max(0, (e.rank ?? 1) - 1);
    return sorted.slice(from, from + count).map((b) => b.iid);
  }
  if (spec === 'highestAtkEnemy') {
    const sorted = [...pool].sort((a, b) => stats(g, b.iid).atk - stats(g, a.iid).atk);
    return sorted[0] ? [sorted[0].iid] : [];
  }
  // the last character of each side of the table (story 15.7: "les 2 cartes à l'extrémité droite")
  if (spec === 'rightmost') return ([0, 1] as PlayerId[]).flatMap((p) => pool.filter((b) => b.player === p).sort((a, b) => b.slot - a.slot).slice(0, 1).map((b) => b.iid));
  const legal = new Set(pool.map((b) => b.iid));
  // chosen at trigger time: one list per request, kept if still legal
  const group = ctx.picks?.get(key)?.shift();
  if (group) return [...new Set(group)].filter((iid) => legal.has(iid)).slice(0, count);
  // targets declared with the action (older clients, tests): the legal ones, in order. Never filled at random (story 11.5).
  const picked: string[] = [];
  while (picked.length < count && ctx.targets.length > 0) {
    const t = ctx.targets.shift()!;
    if (t.kind === 'card' && legal.has(t.iid) && !picked.includes(t.iid)) picked.push(t.iid);
  }
  return picked;
}

/** The card a summonFrom effect would bring, or undefined. */
export function findSummon(g: G, e: Eff, me: PlayerId) {
  const zones: string[] = e.zones ?? ['hand', 'graveyard'];
  const foe: PlayerId = me === 0 ? 1 : 0;
  return Object.values(g.s.instances).find((i) => {
    if (!(e.ids as string[]).includes(i.cardId)) return false;
    const where = board(g).find((b) => b.iid === i.iid);
    if (where) return zones.includes('enemyBoard') && where.player === foe && where.kind === 'characters';
    return ([0, 1] as PlayerId[]).some((p) => {
      const pl = g.s.players[p];
      const mine = p === me;
      return (pl.hand.includes(i.iid) && (zones.includes('anyHand') || (mine && zones.includes('hand')))) ||
        (pl.graveyard.includes(i.iid) && (zones.includes('anyGraveyard') || (mine && zones.includes('graveyard'))));
    });
  });
}

/** "Choose N" means up to N (story 11.5); `exactly: true` or an explicit `min` raises the floor. */
export const minOf = (e: Eff, count: number): number => Math.min(count, typeof e.min === 'number' ? e.min : e.exactly === true ? count : 0);

export interface ChosenRequest {
  spec: string;
  count: number;
  /** Fewest picks allowed. */
  min: number;
  options: string[];
  /** The effect that consumes this request (internal: matches picks to effects). */
  eff: Eff;
}

/**
 * All chosen-target requests of an effect list, in resolution order (UI prompts, bots). Dice branches are
 * all listed (the roll happens after the choice); for chooseOne only the chosen option; a summonFrom's
 * fallback only when nothing can be summoned.
 */
export function targetRequests(g: G, effects: Eff[], ctx: Pick<EffectCtx, 'player' | 'source' | 'fromSpell' | 'option'>): ChosenRequest[] {
  const out: ChosenRequest[] = [];
  const req = (spec: string, e: Eff, count: number) =>
    out.push({ spec, count, min: minOf(e, count), options: candidates(g, spec, ctx, e.filter).map((b) => b.iid), eff: e });
  const walk = (list: Eff[]) => {
    for (const e of list) {
      if (e.op === 'swapSides') {
        req('chosenAlly', e, e.count ?? 1);
        req('chosenEnemy', e, e.count ?? 1);
        continue;
      }
      if (e.op === 'duel') {
        req('chosenAlly', e, 1);
        req('chosenEnemy', e, 1);
        continue;
      }
      if (e.target && (CHOSEN_SPECS as readonly string[]).includes(e.target)) req(e.target, e, e.count ?? 1);
      // scheduled / watched effects ask when they resolve, not now (story 15.6)
      if (e.op === 'schedule' || e.op === 'watch' || e.op === 'pickCards') continue;
      if (Array.isArray(e.effects)) walk(e.effects);
      if (Array.isArray(e.branches)) for (const br of e.branches) walk(br.effects ?? []);
      if (e.op === 'chooseOne' && Array.isArray(e.options) && ctx.option !== undefined) walk(e.options[Math.min(ctx.option, e.options.length - 1)] ?? []);
      if (Array.isArray(e.else) && (e.op !== 'summonFrom' || !findSummon(g, e, ctx.player))) walk(e.else);
    }
  };
  walk(effects);
  return out;
}

export const ownerOf = (g: G, iid: string): PlayerId => inst(g, iid).owner;
export const nameOf = (g: G, iid: string): string => cardOf(g, iid).name;
