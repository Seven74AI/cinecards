import { describe, expect, it } from 'vitest';
import type { Card } from '@cinecards/cards';
import { apply, computeStats, costToPlay } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import type { Action, Catalog, GameState } from './types.ts';

/** Story 15.7: dodges, misses, splash, draws and body deaths as triggers, looking at and ordering piles, cards that come back. */

type Ab = Card['abilities'][number];
const ab = (kind: string, effects: unknown[], more: object = {}) => ({ name: kind, kind, text: '', power: { icon: 'bolt', count: 1 }, effects, ...more }) as unknown as Ab;
const sp = (id: string, ...effects: unknown[]) => ({ ...spell(id, 0), abilities: [ab('active', effects)] }) as Card;
const ch = (id: string, hp: number | number[], atk: number | number[], ...abilities: Ab[]) => char(id, 4, hp, atk, { abilities, ...(Array.isArray(hp) ? { bodies: hp.length } : {}) });
function ok(c: Catalog, s: GameState, a: Action) {
  const r = apply(c, s, a);
  if (!r.ok) throw new Error(r.error.code);
  return r;
}
const play = (c: Catalog, s: GameState, id: string) => ok(c, s, { type: 'playCard', player: 0, iid: put(s, id, 0, 'hand') }).state;
const round = (c: Catalog, s: GameState) => ok(c, ok(c, s, { type: 'endTurn', player: 0 }).state, { type: 'endTurn', player: 1 }).state;
const hit = (c: Catalog, s: GameState, attacker: string, iid: string) => ok(c, s, { type: 'attack', player: 0, attacker, target: { kind: 'card', iid } }).state;
const again = (s: GameState, iid: string) => ((s.instances[iid]!.attacksUsed = 0), s);
const deck = Array.from({ length: 24 }, (_, i) => char(`f${i}`, 1, 50, 10));
const base = [ch('a', 500, 30), ch('b', 500, 20), ch('d', 500, 0), ch('e', 500, 0)];
function start(...cards: Card[]) {
  const x = setup([...cards, ...base, ...deck]);
  for (const p of x.state.players) Object.assign(p, { turnNumber: 3, coins: 9 });
  return x;
}
const dmg = (s: GameState, iid: string) => s.instances[iid]!.damage;

describe('15.7 combat', () => {
  it('dodges one attack in two, and a dodge status is used up', () => {
    const { catalog, state } = start(ch('ghost', 500, 10, ab('passive', [{ op: 'dodge', oneIn: 2 }])));
    const a = put(state, 'a', 0, 'characters', 0);
    const ghost = put(state, 'ghost', 1, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 1);
    state.instances[b]!.statuses.push({ kind: 'dodge', times: 1, source: 'x' });
    let s = state;
    const seen: number[] = [];
    for (let i = 0; i < 4; i++) seen.push(dmg((s = hit(catalog, again(s, a), a, ghost)), ghost));
    expect(seen).toEqual([30, 30, 60, 60]);
    s = hit(catalog, again(s, a), a, b);
    expect(dmg(s, b)).toBe(0);
    expect(dmg(hit(catalog, again(s, a), a, b), b)).toBe(30);
  });

  it('misses one attack in two; ignoring the target’s effects beats a dodge', () => {
    const { catalog, state } = start(ch('clumsy', 500, 40, ab('passive', [{ op: 'miss', oneIn: 2 }])), ch('hero', 500, 40, ab('passive', [{ op: 'ignoreEffects' }])), ch('ghost', 500, 0, ab('passive', [{ op: 'dodge', oneIn: 1 }])));
    const clumsy = put(state, 'clumsy', 0, 'characters', 0);
    const hero = put(state, 'hero', 0, 'characters', 1);
    const d = put(state, 'd', 1, 'characters', 0);
    const ghost = put(state, 'ghost', 1, 'characters', 1);
    let s = hit(catalog, state, clumsy, d);
    s = hit(catalog, again(s, clumsy), clumsy, d);
    expect(dmg(s, d)).toBe(40);
    expect(dmg(hit(catalog, s, hero, ghost), ghost)).toBe(40);
  });

  it('halves only what is dealt back to it, and splashes on the nearest or on all the others', () => {
    const { catalog, state } = start(ch('half', 500, 40, ab('passive', [{ op: 'damageTaken', who: 'self', when: 'attacking', multiplier: 0.5 }, { op: 'splash', who: 'nearest', pct: 50 }])), ch('all', 500, 40, ab('passive', [{ op: 'splash', who: 'others' }])), ch('big', 500, 100));
    const half = put(state, 'half', 0, 'characters', 0);
    const all = put(state, 'all', 0, 'characters', 1);
    const big = put(state, 'big', 1, 'characters', 0);
    const d = put(state, 'd', 1, 'characters', 1);
    const e = put(state, 'e', 1, 'characters', 3);
    let s = hit(catalog, state, half, big);
    expect([dmg(s, half), dmg(s, big), dmg(s, d), dmg(s, e)]).toEqual([50, 40, 20, 0]);
    s = hit(catalog, s, all, d);
    expect([dmg(s, big), dmg(s, d), dmg(s, e)]).toEqual([80, 60, 40]);
    s = ok(catalog, s, { type: 'endTurn', player: 0 }).state;
    s = ok(catalog, s, { type: 'attack', player: 1, attacker: big, target: { kind: 'card', iid: half } }).state;
    expect(dmg(s, half)).toBe(150);
  });

  it('takes its last target along, one turn later', () => {
    const { catalog, state } = start(ch('hunter', 10, 70, ab('onDeath', [{ op: 'schedule', target: 'defender', in: 1, effects: [{ op: 'damage', target: 'previous', amount: { pct: 100, stat: 'atk', of: 'self' } }] }])));
    const hunter = put(state, 'hunter', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    let s = hit(catalog, state, hunter, b);
    expect(s.players[0].graveyard).toContain(hunter);
    expect(dmg(s, b)).toBe(70);
    s = round(catalog, s);
    expect(dmg(s, b)).toBe(140);
  });

  it('another card dies in its place, until it is alone', () => {
    const { catalog, state } = start(ch('ellis', 20, 10, ab('passive', [{ op: 'surviveDeath', sacrifice: true, times: 99, hp: 10 }])));
    const ellis = put(state, 'ellis', 0, 'characters', 0);
    const d = put(state, 'd', 0, 'characters', 1);
    const b = put(state, 'b', 1, 'characters', 0);
    let s = hit(catalog, state, ellis, b);
    expect(s.players[0].graveyard).toEqual([d]);
    expect(computeStats(catalog, s, ellis).hp).toBe(10);
    s = hit(catalog, again(s, ellis), ellis, b);
    expect(s.players[0].graveyard).toContain(ellis);
  });
});

describe('15.7 bodies', () => {
  const hydra = ch('hydra', [50, 50], [10, 10], ab('onBodyDeath', [{ op: 'modify', target: 'self', atk: 10, hp: 10 }, { op: 'schedule', in: 2, while: 'onBoard', effects: [{ op: 'regrow' }] }]));
  it('wakes once per dead body; neither healing nor a bonus revives it, regrow does', () => {
    const { catalog, state } = start(hydra, sp('burn', { op: 'damage', target: 'all', amount: 60 }), sp('cure', { op: 'heal', target: 'allAllies', amount: 200 }));
    const h = put(state, 'hydra', 0, 'characters', 0);
    let s = play(catalog, state, 'burn');
    expect(computeStats(catalog, s, h).bodies!.map((b) => [b.hp, b.alive])).toEqual([[0, false], [60, true]]);
    s = play(catalog, s, 'cure');
    expect(computeStats(catalog, s, h).bodies![0]!.alive).toBe(false);
    s = round(catalog, round(catalog, s));
    expect(computeStats(catalog, s, h).bodies!.map((b) => b.hp)).toEqual([60, 60]);
  });
});

describe('15.7 piles, draws and coins', () => {
  it('puts the top cards back in the chosen order', () => {
    const { catalog, state } = start(sp('sort', { op: 'reorder', look: 3 }));
    const s = play(catalog, state, 'sort');
    const top = s.sharedDeck.slice(0, 3);
    const rest = s.sharedDeck.slice(3);
    expect(s.pending).toMatchObject({ kind: 'pick', count: 3, min: 3, to: 'top' });
    expect(apply(catalog, s, { type: 'choose', player: 0, picks: top.slice(0, 2) }).ok).toBe(false);
    const want = [top[2]!, top[0]!, top[1]!];
    const r = ok(catalog, s, { type: 'choose', player: 0, picks: want }).state;
    expect(r.sharedDeck).toEqual([...want, ...rest]);
    expect(r.pending).toBeNull();
  });

  it('keeps one of the opponent’s next cards and buries the others, or only looks', () => {
    const { catalog, state } = start(sp('dig', { op: 'lookAndPick', who: 'opponentPile', look: 3, pick: 1, rest: 'graveyard' }), sp('peek', { op: 'lookAndPick', who: 'opponentPile', look: 1, pick: 0 }));
    let s = play(catalog, state, 'dig');
    const [x, y, z] = s.sharedDeck as [string, string, string];
    s = ok(catalog, s, { type: 'choose', player: 0, picks: [y] }).state;
    expect(s.players[0].hand).toEqual([y]);
    expect(s.players[0].graveyard).toEqual(expect.arrayContaining([x, z]));
    s = play(catalog, s, 'peek');
    const before = [...s.sharedDeck];
    expect(s.pending).toMatchObject({ kind: 'pick', count: 0, options: [before[0]] });
    expect(ok(catalog, s, { type: 'choose', player: 0, picks: [] }).state.sharedDeck).toEqual(before);
  });

  it('pays for each card drawn during the next 3 turns, not the 4th', () => {
    const { catalog, state } = start(sp('bets', { op: 'watch', on: 'onDraw', turns: 4, effects: [{ op: 'coinBonus', amount: 1, keep: true }] }));
    let s = play(catalog, state, 'bets');
    const paid: number[] = [];
    for (let i = 0; i < 4; i++) {
      const r = ok(catalog, ok(catalog, s, { type: 'endTurn', player: 0 }).state, { type: 'endTurn', player: 1 });
      s = r.state;
      paid.push(r.events.filter((e) => e.type === 'coinBonus').length);
    }
    expect(paid).toEqual([1, 1, 1, 0]);
  });

  it('earns the cost of the card it kills; the coins stay within the cap', () => {
    const { catalog, state } = start(ch('squad', 100, 50, ab('onKill', [{ op: 'coinBonus', amount: { eventCost: 1 }, keep: true }])), ch('prey', 10, 0));
    state.players[0].coins = 3;
    const squad = put(state, 'squad', 0, 'characters', 0);
    const prey = put(state, 'prey', 1, 'characters', 0);
    let s = hit(catalog, state, squad, prey);
    expect(s.players[0].coins).toBe(7);
    s = ok(catalog, s, { type: 'endTurn', player: 0 }).state;
    expect(s.players[0].coins).toBe(7);
  });

  it('buys back a dead card at its price, and is not offered when too poor', () => {
    const rich = ch('rich', 100, 0, ab('onPlay', [{ op: 'watch', on: 'onAllyDeath', turns: 3, effects: [{ op: 'when', canPayEvent: true }, { op: 'chooseOne', labels: ['Racheter', 'Non'], options: [[{ op: 'pay', amount: { eventCost: 1 }, effects: [{ op: 'take', target: 'event', to: 'board' }] }], [{ op: 'none' }]] }] }]));
    const { catalog, state } = start(rich, ch('weak', 10, 10), ch('weak2', 10, 10));
    const [w, w2] = [put(state, 'weak', 0, 'characters', 0), put(state, 'weak2', 0, 'characters', 1)];
    const b = put(state, 'b', 1, 'characters', 0);
    let s = hit(catalog, play(catalog, state, 'rich'), w, b);
    expect(s.pending).toMatchObject({ kind: 'option', player: 0, labels: ['Racheter', 'Non'] });
    s = ok(catalog, s, { type: 'chooseOption', player: 0, option: 0 }).state;
    expect(s.players[0].characters).toContain(w);
    expect(s.players[0].coins).toBe(1);
    s = hit(catalog, s, w2, b);
    expect(s.pending).toBeNull();
    expect(s.players[0].graveyard).toContain(w2);
  });
});

describe('15.7 coming back and copying', () => {
  it('comes back at half price, or with half its stats, once', () => {
    const { catalog, state } = start(ch('boss', 150, 70, ab('active', [{ op: 'returnToHand', target: 'self', costPct: 50 }])), ch('alan', 10, 60, ab('onDeath', [{ op: 'returnToHand', target: 'self', statsPct: -50 }])));
    const boss = put(state, 'boss', 0, 'characters', 0);
    const alan = put(state, 'alan', 0, 'characters', 1);
    const b = put(state, 'b', 1, 'characters', 0);
    let s = ok(catalog, state, { type: 'useAbility', player: 0, iid: boss, ability: 0 }).state;
    expect(costToPlay(catalog, s, 0, boss)).toBe(2);
    s = ok(catalog, s, { type: 'playCard', player: 0, iid: boss }).state;
    expect(s.players[0].coins).toBe(7);
    expect(s.instances[boss]!.replay).toBeUndefined();
    s = hit(catalog, s, alan, b);
    expect(s.players[0].hand).toContain(alan);
    s = ok(catalog, s, { type: 'playCard', player: 0, iid: alan }).state;
    expect(computeStats(catalog, s, alan).atk).toBe(30);
  });

  it('gives the strongest the stats of the weakest, and makes two cards fight', () => {
    const { catalog, state } = start(sp('peck', { op: 'copyStats', target: 'strongestEnemy', model: 'weakest' }), sp('ring', { op: 'fight', target: 'rightmost' }), ch('top', 300, 90), ch('low', 60, 10));
    const low = put(state, 'low', 0, 'characters', 0);
    const top = put(state, 'top', 1, 'characters', 2);
    const b = put(state, 'b', 1, 'characters', 0);
    let s = play(catalog, state, 'ring');
    expect([s.players[0].graveyard.includes(low), dmg(s, top), dmg(s, b)]).toEqual([true, 10, 0]);
    put(s, 'low', 0, 'characters', 0);
    s.players[0].graveyard = s.players[0].graveyard.filter((x) => x !== low);
    s = play(catalog, s, 'peck');
    expect(computeStats(catalog, s, top)).toMatchObject({ atk: 10, hp: 60 });
  });

  it('never takes a card below the floor, and an effect bound to its source ends with it', () => {
    const { catalog, state } = start(sp('rot', { op: 'damage', target: 'allEnemies', amount: 60, floor: 50 }), ch('dragon', 100, 0, ab('onPlay', [{ op: 'status', target: 'allAllies', status: 'dodge', oneIn: 3, while: 'onBoard' }])), sp('kill', { op: 'destroy', target: 'allAllies', filter: { ids: ['dragon'] } }), ch('frail', 90, 0), ch('tiny', 30, 0));
    const frail = put(state, 'frail', 1, 'characters', 0);
    const tiny = put(state, 'tiny', 1, 'characters', 1);
    const a = put(state, 'a', 0, 'characters', 0);
    let s = play(catalog, state, 'rot');
    expect([dmg(s, frail), dmg(s, tiny)]).toEqual([40, 0]);
    s = play(catalog, s, 'dragon');
    expect(s.instances[a]!.statuses.map((x) => x.kind)).toEqual(['dodge']);
    expect(play(catalog, s, 'kill').instances[a]!.statuses).toEqual([]);
  });
});
