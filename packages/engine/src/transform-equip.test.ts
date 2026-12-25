import { describe, expect, it } from 'vitest';
import type { Card } from '@cinecards/cards';
import { apply, canAttack, computeStats, liveCard, playableCardIds } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import { ALL } from './scenario.ts';
import type { Action, Catalog, GameState, PlayerId } from './types.ts';

/** Story 15.10: transformed cards, tokens, fusion, worn equipment, cards tied to another. */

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


const eq = (id: string, ...abilities: Card['abilities']): Card => ({ ...sp(id, { op: 'none' }), category: 'equipment', role: 'équipement', abilities });
const chars = (s: GameState, p: PlayerId) => s.players[p].characters.filter((x): x is string => !!x).map((x) => s.instances[x]!.cardId);

describe('15.10 transformations', () => {
  const beast = () => ({ ...ch('beast', 500, 90, pas({ op: 'transformOf', ids: ['a'] })), cost: null }) as Card;
  it('is laid for free on its first form, even on a full table, and needs it', () => {
    const { catalog, state } = start(beast());
    const iid = put(state, 'beast', 0, 'hand');
    expect(code(catalog, state, { type: 'playCard', player: 0, iid })).toBe('NEEDS_FORM');
    const a = put(state, 'a', 0, 'characters', 2);
    state.players[0].characters.forEach((x, i) => x ?? put(state, `f${i}`, 0, 'characters', i));
    state.players[0].coins = 0;
    const s = ok(catalog, state, { type: 'playCard', player: 0, iid });
    expect([s.players[0].characters[2], s.players[0].graveyard.includes(a)]).toEqual([iid, true]);
  });

  it('a card can turn into another one, made for the occasion, which leaves no trace when it dies', () => {
    const mask = ch('mask', 100, 10, pas({ op: 'tokenOnly' }), ab('onDeath', { op: 'summonFrom', ids: ['a'], zones: ['anyGraveyard'] }));
    const { catalog, state } = start(mask, sp('loki', { op: 'transform', target: 'allAllies', filter: { ids: ['a'] }, into: 'mask' }), sp('kill', { op: 'destroy', target: 'chosenAlly' }));
    put(state, 'a', 0, 'characters', 0);
    expect(playableCardIds(catalog)).not.toContain('mask');
    let s = play(catalog, state, 'loki');
    expect(chars(s, 0)).toEqual(['mask']);
    const iid = s.players[0].characters[0]!;
    s = pick(catalog, play(catalog, s, 'kill'), [iid]);
    expect(chars(s, 0)).toEqual(['a']);
    expect(s.players[0].graveyard).not.toContain(iid);
  });

  it('fuses two cards: stats added, abilities together', () => {
    const { catalog, state } = start(ch('wall', 200, 10, pas({ op: 'taunt' })), sp('mix', { op: 'fuse', target: 'chosenAlly', count: 2, exactly: true }));
    const a = put(state, 'a', 0, 'characters', 0);
    const w = put(state, 'wall', 0, 'characters', 1);
    const before = computeStats(catalog, state, a);
    const s = pick(catalog, play(catalog, state, 'mix'), [a, w]);
    expect(computeStats(catalog, s, a)).toMatchObject({ hp: before.hp + 200, atk: before.atk + 10 });
    expect([chars(s, 0), liveCard(catalog, s.instances[a]!)!.abilities.some((x) => x.kind === 'passive')]).toEqual([['a'], true]);
  });
});

describe('15.10 worn equipment', () => {
  const sword = () => eq('sword', { ...ab('onPlay', { op: 'equip', target: 'chosenAlly', exactly: true, atk: 40, abilities: [0] }), also: [{ kind: 'passive', effects: [{ op: 'cannotAttack' }] }] } as Card['abilities'][number]);
  it('gives its bonus and rule to its bearer, and leaves with it', () => {
    const { catalog, state } = start(sword(), sp('kill', { op: 'destroy', target: 'chosenAlly' }));
    const a = put(state, 'a', 0, 'characters', 0);
    let s = pick(catalog, play(catalog, state, 'sword'), [a]);
    const iid = s.players[0].spells.find((x) => x)!;
    expect(computeStats(catalog, s, a).atk).toBe(computeStats(catalog, state, a).atk + 40);
    expect(canAttack(catalog, s, a)?.code).toBe('CANNOT_ATTACK');
    s = pick(catalog, play(catalog, s, 'kill'), [a]);
    expect([s.players[0].spells.includes(iid), s.players[0].graveyard.includes(iid)]).toEqual([false, true]);
  });

  it('takes everything back when it is destroyed, and is lost without a bearer', () => {
    const { catalog, state } = start(sword(), sp('rust', { op: 'destroy', target: 'allBoard', filter: { category: 'equipment' } }));
    expect(play(catalog, structuredClone(state), 'sword').players[0].spells.some((x) => x)).toBe(false);
    const a = put(state, 'a', 0, 'characters', 0);
    let s = pick(catalog, play(catalog, state, 'sword'), [a]);
    s = play(catalog, s, 'rust');
    expect([computeStats(catalog, s, a).atk, canAttack(catalog, s, a)]).toEqual([computeStats(catalog, state, a).atk, null]);
  });
});

describe('15.10 cards tied to another', () => {
  it('a passenger dies with its car', () => {
    const { catalog, state } = start(ch('car', 200, 0, ab('onPlay', { op: 'link', target: 'chosenAlly' })), sp('kill', { op: 'destroy', target: 'chosenAlly' }));
    const a = put(state, 'a', 0, 'characters', 0);
    let s = pick(catalog, play(catalog, state, 'car'), [a]);
    s = pick(catalog, play(catalog, s, 'kill'), [s.players[0].characters.find((x) => x && x !== a)!]);
    expect(chars(s, 0)).toEqual([]);
  });

  it('haunts the table at half strength, then goes for good', () => {
    const { catalog, state } = start(ch('ghost', 200, 60, pas({ op: 'surviveDeath', times: 1, statsPct: -50, turns: 1 })), sp('hit', { op: 'damage', target: 'chosenAlly', amount: 999 }));
    const x = put(state, 'ghost', 0, 'characters', 0);
    let s = pick(catalog, play(catalog, state, 'hit'), [x]);
    expect(computeStats(catalog, s, x)).toMatchObject({ hp: 100, atk: 30 });
    s = end(catalog, end(catalog, s));
    expect(s.players[0].graveyard).toContain(x);
  });

  it('each attack costs coins', () => {
    const { catalog, state } = start(ch('toll', 200, 0, pas({ op: 'attackTax', amount: 2 })));
    const a = put(state, 'a', 0, 'characters', 0);
    const t = put(state, 'toll', 1, 'characters', 0);
    state.players[0].coins = 3;
    expect(ok(catalog, structuredClone(state), at(a, t)).players[0].coins).toBe(1);
    state.players[0].coins = 1;
    expect(code(catalog, state, at(a, t))).toBe('NOT_ENOUGH_COINS');
  });

  it('an ATK cap holds while its card is there', () => {
    const { catalog, state } = start(ch('fear', 200, 0, pas({ op: 'atkCap', max: 25 })));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 0, 'characters', 1);
    put(state, 'fear', 1, 'characters', 0);
    expect([computeStats(catalog, state, a).atk, computeStats(catalog, state, b).atk]).toEqual([25, 20]);
  });
});
