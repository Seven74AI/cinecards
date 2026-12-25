import { describe, expect, it } from 'vitest';
import type { Card } from '@cinecards/cards';
import { apply, canAttack, computeStats, HIDDEN_CARDS, hideFaceDown, hideFaceDownEvents, playableCardIds } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import { ALL } from './scenario.ts';
import type { Action, Catalog, GameState, PlayerId } from './types.ts';

/** Story 15.11: cards laid face down, traps and counter-spells, and what the other player may see of them. */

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


const trap = (id: string, kind: string, filter: object | undefined, ...effects: object[]) =>
  ({ ...spell(id, 0), abilities: [pas({ op: 'faceDown' }), { ...ab(kind, { op: 'trap' }, ...effects), ...(filter ? { filter } : {}) }] }) as Card;
const spellsOf = (s: GameState, p: PlayerId) => s.players[p].spells.filter(Boolean).length;
const SPELL = { category: 'spell' };
/** Player 0 lays `id`, then it is player 1's turn. */
const lay = (c: Catalog, s: GameState, id: string) => ({ ...end(c, play(c, s, id)) });

describe('15.11 traps', () => {
  it('counters the next spell before it does anything, once', () => {
    const { catalog, state } = start(trap('no', 'onEnemyPlayed', SPELL, { op: 'counterPlay' }), sp('rich', { op: 'coinBonus', amount: 5 }));
    let s = lay(catalog, state, 'no');
    const coins = s.players[1].coins;
    s = play(catalog, s, 'b', 1);
    expect(spellsOf(s, 0)).toBe(1); // a character does not wake it
    s.players[1].coins = coins;
    const iid = put(s, 'rich', 1, 'hand');
    s = ok(catalog, s, { type: 'playCard', player: 1, iid });
    expect([s.players[1].coins, s.players[1].graveyard.includes(iid), spellsOf(s, 0)]).toEqual([coins, true, 0]);
    s = play(catalog, s, 'rich', 1);
    expect(s.players[1].coins).toBe(coins + 5);
  });

  it('sends a card back to the hand, or to my graveyard', () => {
    const { catalog, state } = start(trap('back', 'onEnemyPlayed', undefined, { op: 'counterPlay', to: 'hand' }), trap('eat', 'onEnemyPlayed', undefined, { op: 'counterPlay', to: 'enemyGraveyard' }));
    let s = lay(catalog, structuredClone(state), 'back');
    let iid = put(s, 'b', 1, 'hand');
    s = ok(catalog, s, { type: 'playCard', player: 1, iid });
    expect(s.players[1].hand).toContain(iid);
    s = lay(catalog, state, 'eat');
    iid = put(s, 'b', 1, 'hand');
    s = ok(catalog, s, { type: 'playCard', player: 1, iid });
    expect(s.players[0].graveyard).toContain(iid);
  });

  it('turns a spell to my advantage', () => {
    const { catalog, state } = start(trap('mine', 'onEnemyPlayed', SPELL, { op: 'hijack' }), sp('hurt', { op: 'damage', target: 'allEnemies', amount: 50 }));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    const s = play(catalog, lay(catalog, state, 'mine'), 'hurt', 1);
    expect([dmg(s, a), dmg(s, b)]).toEqual([0, 50]);
  });

  it('a two-step trap stays, face up, for its second effect', () => {
    const two = trap('two', 'onEnemyPlayed', SPELL, { op: 'counterPlay' });
    two.abilities[1]!.effects![0] = { op: 'trap', keep: true } as never;
    two.abilities.push({ ...ab('onEnemyPlayed', { op: 'trap', when: 'open' }, { op: 'hijack' }), filter: SPELL } as Ab);
    const { catalog, state } = start(two, sp('rich', { op: 'coinBonus', amount: 5 }));
    let s = lay(catalog, state, 'two');
    const mine = s.players[0].coins;
    const theirs = s.players[1].coins;
    s = play(catalog, s, 'rich', 1);
    expect([spellsOf(s, 0), s.players[1].coins]).toEqual([1, theirs]);
    s = play(catalog, s, 'rich', 1);
    expect([spellsOf(s, 0), s.players[0].coins, s.players[1].coins]).toEqual([0, mine + 5, theirs]);
  });

  it('an attack trap turns the damage of the turn into PV', () => {
    const { catalog, state } = start(trap('rev', 'beforeEnemyAttack', undefined, { op: 'invertDamage' }));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    const before = computeStats(catalog, state, a).hp;
    let s = lay(catalog, state, 'rev');
    s = ok(catalog, s, at(b, a, 1));
    expect([computeStats(catalog, s, a).hp, dmg(s, b), spellsOf(s, 0)]).toEqual([before + 20, 30, 0]);
  });
});

describe('15.11 characters laid face down', () => {
  const sneak = () => ch('sneak', 200, 30, pas({ op: 'faceDown' }), pas({ op: 'taunt' }), ab('onPlay', { op: 'coinBonus', amount: 2 }));
  it('does nothing until it shows itself: its arrival effects wait', () => {
    const { catalog, state } = start(sneak());
    const b = put(state, 'b', 1, 'characters', 0);
    const coins = state.players[0].coins;
    let s = play(catalog, state, 'sneak');
    const x = s.players[0].characters.find((c) => c)!;
    expect([s.instances[x]!.faceDown, s.players[0].coins]).toEqual([true, coins - 1]);
    s = ok(catalog, end(catalog, s), at(b, x, 1));
    expect(s.instances[x]!.faceDown).toBeUndefined();
    expect(s.players[0].coins).toBe(coins + 1);
  });

  it('the other player only sees a stand-in, in the state and in the events', () => {
    const { catalog, state } = start(sneak());
    const iid = put(state, 'sneak', 0, 'hand');
    const r = apply(catalog, state, { type: 'playCard', player: 0, iid });
    if (!r.ok) throw new Error();
    expect(hideFaceDown(r.state, 0)).toBe(r.state);
    const seen = JSON.stringify([hideFaceDown(r.state, 1).instances[iid], hideFaceDownEvents(r.events, 1)]);
    expect(seen).toContain('hidden-character');
    expect(seen).not.toContain('sneak');
    expect(playableCardIds(new Map(HIDDEN_CARDS.map((c) => [c.id, c])))).toEqual([]);
  });
});
