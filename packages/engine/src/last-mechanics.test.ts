import { describe, expect, it } from 'vitest';
import type { Card } from '@cinecards/cards';
import { apply, canAttack, computeStats } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import { ALL } from './scenario.ts';
import type { Action, Catalog, GameState, PlayerId } from './types.ts';

/** Story 15.12: the last mechanics (free plays, counted auras, switched-off terrains, stolen boosts, whole-table effects). */

type Ab = Card['abilities'][number];
const ab = (kind: string, ...effects: unknown[]) => ({ name: kind, kind, text: '', power: { icon: 'bolt', count: 1 }, effects }) as unknown as Ab;
const pas = (...effects: unknown[]) => ab('passive', ...effects);
const sp = (id: string, ...effects: unknown[]) => ({ ...spell(id, 0), abilities: [ab('active', ...effects)] }) as Card;
const ch = (id: string, hp: number, atk: number, ...abilities: Ab[]) => char(id, 1, hp, atk, { abilities });
const base = [ch('a', 500, 30), ch('b', 500, 20), ch('d', 500, 40), ch('e', 500, 0), ...Array.from({ length: 24 }, (_, i) => char(`f${i}`, 1, 50, 10))];
function start(...cards: Card[]) {
  const x = setup([...cards, ...base]);
  for (const p of x.state.players) Object.assign(p, { turnNumber: 3, coins: 9 });
  return x;
}
function ok(c: Catalog, s: GameState, a: Action) {
  const r = apply(c, s, a);
  if (!r.ok) throw new Error(r.error.code);
  return r.state;
}
const code = (c: Catalog, s: GameState, a: Action) => ((r) => (r.ok ? 'ok' : r.error.code))(apply(c, s, a));
const at = (attacker: string, iid: string, player: PlayerId = 0): Action => ({ type: 'attack', player, attacker, target: { kind: 'card', iid } });
const face = (attacker: string, player: PlayerId = 0): Action => ({ type: 'attack', player, attacker, target: { kind: 'player', player: player === 0 ? 1 : 0 } });
const play = (c: Catalog, s: GameState, id: string, player: PlayerId = 0) => ok(c, s, { type: 'playCard', player, iid: put(s, id, player, 'hand') });
const end = (c: Catalog, s: GameState) => ok(c, s, { type: 'endTurn', player: s.active });
const pick = (c: Catalog, s: GameState, ...targets: string[][]) => ok(c, s, { type: 'chooseTargets', player: s.active, targets });
const dmg = (s: GameState, iid: string) => s.instances[iid]!.damage;


const atk = (c: Catalog, s: GameState, iid: string) => computeStats(c, s, iid).atk;
const mine = (s: GameState, p: PlayerId = 0) => s.players[p].characters.filter((x): x is string => !!x);
const costly = (id: string) => ({ ...ch(id, 100, 30), cost: 9 }) as Card;

describe('15.12 free plays', () => {
  it('any number of cards, each of them once: a card that comes back is paid', () => {
    const { catalog, state } = start(sp('party', { op: 'playFree', maxCost: 99 }), costly('big'));
    let s = play(catalog, state, 'party');
    s.players[0].coins = 0;
    const iid = put(s, 'big', 0, 'hand');
    s = ok(catalog, s, { type: 'playCard', player: 0, iid });
    s = structuredClone(s);
    s.players[0].characters = s.players[0].characters.map((x) => (x === iid ? null : x));
    s.players[0].hand.push(iid);
    expect(code(catalog, s, { type: 'playCard', player: 0, iid })).toBe('NOT_ENOUGH_COINS');
  });

  it('`count` stops after that many, `keepHand` never empties the hand', () => {
    const { catalog, state } = start(sp('one', { op: 'playFree', maxCost: 99, count: 1 }), sp('keep', { op: 'playFree', maxCost: 99, keepHand: 1 }), costly('x1'), costly('x2'));
    const run = (id: string) => {
      const s = play(catalog, state, id);
      s.players[0].hand = [];
      s.players[0].coins = 0;
      return { s, a: put(s, 'x1', 0, 'hand'), b: put(s, 'x2', 0, 'hand') };
    };
    for (const id of ['one', 'keep']) {
      const { s, a, b } = run(id);
      const next = ok(catalog, s, { type: 'playCard', player: 0, iid: a });
      expect(code(catalog, next, { type: 'playCard', player: 0, iid: b })).toBe('NOT_ENOUGH_COINS');
    }
  });
});

describe('15.12 lasting effects', () => {
  it('an aura counted per card follows the table', () => {
    const { catalog, state } = start(ch('fan', 100, 10, pas({ op: 'aura', who: 'self', atk: 10, per: { who: 'all', filter: { ids: ['a', 'b'] } } })));
    const f = put(state, 'fan', 0, 'characters', 0);
    put(state, 'a', 0, 'characters', 1);
    expect(atk(catalog, state, f)).toBe(20);
    put(state, 'b', 1, 'characters', 0);
    expect(atk(catalog, state, f)).toBe(30);
  });

  it('terrains and family effects of the other side are switched off, or turned around', () => {
    const land = { ...spell('land', 0), category: 'terrain', abilities: [pas({ op: 'aura', who: 'allies', filter: { set: 't' }, atk: 50 })] } as unknown as Card;
    const { catalog, state } = start(land, ch('eye', 500, 0, pas({ op: 'muteTerrains' })), ch('zorg', 500, 0, pas({ op: 'familyAuras', mode: 'invert' })));
    const set = catalog.get('b')!.set;
    (catalog.get('land')!.abilities[0]!.effects![0] as unknown as { filter: { set: string } }).filter.set = set;
    const b = put(state, 'b', 1, 'characters', 0);
    const base = atk(catalog, state, b);
    const l = put(state, 'land', 1, 'hand');
    state.players[1].hand = state.players[1].hand.filter((x) => x !== l);
    state.players[1].terrains[0] = l;
    expect(atk(catalog, state, b)).toBe(base + 50);
    const eye = structuredClone(state);
    put(eye, 'eye', 0, 'characters', 0);
    expect(atk(catalog, eye, b)).toBe(base);
    put(state, 'zorg', 0, 'characters', 0);
    expect(atk(catalog, state, b)).toBe(Math.max(0, base - 50));
  });

  it('a thief takes the first card its opponent helps, and only that one', () => {
    const { catalog, state } = start(ch('thief', 100, 10, pas({ op: 'stealBoost' })), sp('up', { op: 'modify', target: 'allAllies', atk: 50 }));
    put(state, 'thief', 1, 'characters', 0);
    const a = put(state, 'a', 0, 'characters', 0);
    const c = put(state, 'b', 0, 'characters', 1);
    const s = play(catalog, state, 'up');
    expect(mine(s, 1)).toContain(a);
    expect(mine(s)).toContain(c);
    expect(atk(catalog, s, a)).toBe(atk(catalog, state, a));
    expect(atk(catalog, s, c)).toBe(atk(catalog, state, c) + 50);
  });

  it('a sealed card gets neither healing nor bonuses; a vulnerable one takes double', () => {
    const { catalog, state } = start(sp('up', { op: 'modify', target: 'allAllies', atk: 50 }, { op: 'heal', target: 'allAllies', amount: 50 }), sp('hit', { op: 'damage', target: 'allEnemies', amount: 20 }));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    state.instances[a]!.statuses.push({ kind: 'sealed', source: 'x' });
    state.instances[a]!.damage = 10;
    state.instances[b]!.statuses.push({ kind: 'vulnerable', source: 'x' });
    let s = play(catalog, state, 'up');
    expect([atk(catalog, s, a), dmg(s, a)]).toEqual([atk(catalog, state, a), 10]);
    s = play(catalog, s, 'hit');
    expect(dmg(s, b)).toBe(40);
  });

  it('coins under guard cannot be taken', () => {
    const { catalog, state } = start(sp('safe', { op: 'protectCoins' }), sp('rob', { op: 'stealCoins', amount: 3 }));
    const s = end(catalog, play(catalog, state, 'safe'));
    const before = s.players[0].coins;
    expect(play(catalog, s, 'rob', 1).players[0].coins).toBe(before);
  });
});

describe('15.12 whole-table effects', () => {
  it('balance brings the other side down to my number of cards', () => {
    const { catalog, state } = start(sp('order', { op: 'balance' }), ch('c1', 50, 10), ch('c2', 50, 10));
    put(state, 'a', 0, 'characters', 0);
    ['b', 'c1', 'c2'].forEach((id, k) => put(state, id, 1, 'characters', k));
    expect(mine(play(catalog, state, 'order'), 1)).toHaveLength(1);
  });

  it('reshuffleTable keeps the numbers and loses no card', () => {
    const { catalog, state } = start(sp('mix', { op: 'reshuffleTable' }), ch('c1', 50, 10));
    put(state, 'a', 0, 'characters', 0);
    ['b', 'c1'].forEach((id, k) => put(state, id, 1, 'characters', k));
    const hands = state.players.map((p) => p.hand.length);
    const s = play(catalog, state, 'mix');
    expect([mine(s).length, mine(s, 1).length]).toEqual([1, 2]);
    expect(s.players.map((p) => p.hand.length)).toEqual(hands);
    const all = s.players.flatMap((p) => [...p.hand, ...p.characters, ...p.graveyard, ...p.deck]).filter(Boolean);
    expect(new Set(all).size).toBe(all.length);
  });

  it('explode takes the target and all its side', () => {
    const { catalog, state } = start(sp('boom', { op: 'explode', target: 'strongestEnemy' }), ch('c1', 50, 10));
    const a = put(state, 'a', 0, 'characters', 0);
    ['b', 'c1'].forEach((id, k) => put(state, id, 1, 'characters', k));
    const s = play(catalog, state, 'boom');
    expect([mine(s), mine(s, 1)]).toEqual([[a], []]);
  });

  it('the pot collects what cards cost', () => {
    const { catalog, state } = start(sp('pot', { op: 'pot', open: true }), sp('win', { op: 'coinBonus', amount: { pot: 1 } }), costly('big'));
    let s = play(catalog, state, 'pot');
    s.players[0].coins = 9;
    s = play(catalog, s, 'big');
    expect([s.pot, s.players[0].coins]).toEqual([9, 0]);
    expect(play(catalog, s, 'win').players[0].coins).toBe(9);
  });
});

describe('15.12 the real cards that chain several steps', () => {
  const real = (...ids: string[]) => ids.map((id) => ({ ...ALL.get(id)!, cost: ALL.get(id)!.category === 'character' ? 1 : 0 }) as Card);
  const answer = (c: Catalog, s: GameState, ...iids: string[]) => ok(c, s, { type: 'choose', player: 0, picks: iids });

  it('Hans Gruber adds up the ATK of the 2 cards chosen', () => {
    const { catalog, state } = start(...real('dh-hans-gruber'));
    const a = put(state, 'a', 0, 'characters', 0);
    const d = put(state, 'd', 1, 'characters', 0);
    const hans = put(state, 'dh-hans-gruber', 0, 'hand');
    const s = pick(catalog, ok(catalog, state, { type: 'playCard', player: 0, iid: hans }), [a, d]);
    expect(atk(catalog, s, hans)).toBe(70);
  });

  it("Roy O'Bannon copies the stats of a card of the graveyard", () => {
    const { catalog, state } = start(...real('sk-roy-o-bannon'));
    state.players[0].hand = [];
    const d = put(state, 'd', 0, 'hand');
    state.players[0].hand = [];
    state.players[0].graveyard.push(d);
    const roy = put(state, 'sk-roy-o-bannon', 0, 'hand');
    let s = ok(catalog, state, { type: 'playCard', player: 0, iid: roy });
    expect(s.pending).toMatchObject({ kind: 'pick', options: [d] });
    s = answer(catalog, s, d);
    const now = computeStats(catalog, s, roy);
    expect([now.atk, now.maxHp]).toEqual([40, 500]);
  });

  it('Miporol doubles a card, which then blows up its own side', () => {
    const { catalog, state } = start(...real('el-miporol'));
    const a = put(state, 'a', 0, 'characters', 0);
    ['b', 'd'].forEach((id, k) => put(state, id, 1, 'characters', k));
    const b = state.players[1].characters[0]!;
    const iid = put(state, 'el-miporol', 0, 'hand');
    let s = ok(catalog, state, { type: 'playCard', player: 0, iid, targets: [{ kind: 'card', iid: b }] });
    expect(atk(catalog, s, b)).toBe(40);
    s = end(catalog, end(catalog, s));
    expect([mine(s), mine(s, 1)]).toEqual([[a], []]);
  });

  it('Petite chialeuse sends the cheap enemy cards to my graveyard', () => {
    const { catalog, state } = start(...real('hk-petite-chialeuse'));
    const b = put(state, 'b', 1, 'characters', 0);
    const s = play(catalog, state, 'hk-petite-chialeuse');
    expect(s.players[0].graveyard).toContain(b);
    expect(mine(s, 1)).toEqual([]);
  });

  it('Le libraire chelou removes a card of the table and one of the hand', () => {
    const { catalog, state } = start(...real('hf-sort-le-libraire-chelou'));
    const b = put(state, 'b', 1, 'characters', 0);
    const d = put(state, 'd', 1, 'hand');
    const s = answer(catalog, play(catalog, state, 'hf-sort-le-libraire-chelou'), b, d);
    expect(mine(s, 1)).toEqual([]);
    expect(s.players[1].hand).not.toContain(d);
    expect(s.players[1].graveyard).toEqual(expect.arrayContaining([b, d]));
  });

  it('Le culte des Thugs: 2 commons for a rare', () => {
    const { catalog, state } = start(...real('ij-le-culte-des-thugs'), { ...ch('rare', 77, 7), rarity: 'rare' } as Card);
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 0, 'characters', 1);
    const iid = put(state, 'ij-le-culte-des-thugs', 0, 'hand');
    const s = ok(catalog, state, { type: 'playCard', player: 0, iid, targets: [a, b].map((x) => ({ kind: 'card' as const, iid: x })) });
    expect(mine(s).map((x) => s.instances[x]!.cardId)).toEqual(['rare']);
  });
});
