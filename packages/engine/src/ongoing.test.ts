import { describe, expect, it } from 'vitest';
import { apply, computeStats, unsupportedReason } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import type { Card } from '@cinecards/cards';
import type { Action, Catalog, GameState } from './types.ts';

/** Story 15.6: delayed and repeated effects, watchers, new triggers, limits, conditional passives, `also` rules. */

type Ab = Card['abilities'][number];
const ab = (kind: string, effects: unknown[], more: object = {}) => ({ name: kind, kind, text: '', power: { icon: 'bolt', count: 1 }, effects, ...more }) as unknown as Ab;
const sp = (id: string, effects: unknown[]) => ({ ...spell(id, 0), abilities: [ab('active', effects)] }) as Card;
const ch = (id: string, hp: number, atk: number, ...abilities: Ab[]) => char(id, 1, hp, atk, { abilities });
function ok(catalog: Catalog, state: GameState, action: Action) {
  const r = apply(catalog, state, action);
  if (!r.ok) throw new Error(r.error.code);
  return r;
}
const play = (c: Catalog, s: GameState, id: string) => ok(c, s, { type: 'playCard', player: 0, iid: put(s, id, 0, 'hand') }).state;
/** Both players end their turn: back to player 0. */
const round = (c: Catalog, s: GameState) => ok(c, ok(c, s, { type: 'endTurn', player: 0 }).state, { type: 'endTurn', player: 1 }).state;
const hit = (c: Catalog, s: GameState, attacker: string, iid: string, player: 0 | 1 = 0) => ok(c, s, { type: 'attack', player, attacker, target: { kind: 'card', iid } }).state;
const deck = Array.from({ length: 24 }, (_, i) => char(`f${i}`, 1, 50, 10));
const base = [ch('a', 100, 30), ch('b', 300, 20), ch('d', 300, 0)];
const start = (cards: Card[]) => {
  const x = setup([...cards, ...base, ...deck]);
  x.state.players[0].turnNumber = 3;
  x.state.players[1].turnNumber = 3;
  x.state.players[0].coins = 9;
  return x;
};

describe('15.6 schedule', () => {
  it('resolves at the start of the N-th next turn, then repeats', () => {
    const { catalog, state } = start([sp('late', [{ op: 'schedule', in: 2, effects: [{ op: 'damage', target: 'allEnemies', amount: 50 }] }]), sp('rep', [{ op: 'schedule', times: 2, effects: [{ op: 'damage', target: 'allEnemies', amount: 10 }] }])]);
    const foe = put(state, 'b', 1, 'characters', 0);
    let s = play(catalog, play(catalog, state, 'late'), 'rep');
    const seen = [s.instances[foe]!.damage];
    for (let i = 0; i < 4; i++) seen.push((s = round(catalog, s)).instances[foe]!.damage);
    expect(seen).toEqual([0, 10, 70, 70, 70]);
    expect(s.ongoing).toBeUndefined();
  });

  it('is cancelled when its source must stay on the table and left; keeps its chosen cards while they stay', () => {
    const bomb = ch('bomb', 100, 10, ab('onPlay', [{ op: 'schedule', in: 1, while: 'onBoard', effects: [{ op: 'destroy', target: 'allEnemies' }] }]));
    const { catalog, state } = start([bomb, sp('mark', [{ op: 'schedule', target: 'chosenEnemy', times: 9, effects: [{ op: 'modify', target: 'previous', atk: -10 }] }]), sp('kill', [{ op: 'destroy', target: 'all', filter: { ids: ['bomb'] } }])]);
    const foe = put(state, 'b', 1, 'characters', 0);
    const other = put(state, 'a', 1, 'characters', 1);
    let s = play(catalog, state, 'bomb');
    s = play(catalog, s, 'kill');
    s = play(catalog, s, 'mark');
    s = ok(catalog, s, { type: 'chooseTargets', player: 0, targets: [[foe]] }).state;
    s = round(catalog, round(catalog, s));
    expect(computeStats(catalog, s, foe).atk).toBe(0);
    expect(computeStats(catalog, s, other).atk).toBe(30);
    s.instances[foe]!.damage = 300;
    s = round(catalog, s);
    s = round(catalog, s);
    expect(s.players[1].graveyard).toContain(foe);
    expect(s.ongoing).toBeUndefined();
  });

  it('asks for targets when it resolves, not when it is set', () => {
    const { catalog, state } = start([sp('later', [{ op: 'schedule', effects: [{ op: 'damage', target: 'chosenEnemy', amount: 40 }] }])]);
    const foe = put(state, 'b', 1, 'characters', 0);
    let s = play(catalog, state, 'later');
    expect(s.pending).toBeNull();
    s = round(catalog, s);
    expect(s.pending).toMatchObject({ kind: 'targets', player: 0, requests: [{ options: [foe] }] });
    s = ok(catalog, s, { type: 'chooseTargets', player: 0, targets: [[foe]] }).state;
    expect(s.instances[foe]!.damage).toBe(40);
  });
});

describe('15.6 watch', () => {
  it('the first enemy attack of each turn costs PV, for N opposing turns', () => {
    const { catalog, state } = start([sp('sphinx', [{ op: 'watch', on: 'onEnemyAttack', who: 'opponent', turns: 3, perTurn: 1, effects: [{ op: 'damage', target: 'event', amount: 50 }] }])]);
    const mine = put(state, 'd', 0, 'characters', 0);
    const foe = put(state, 'b', 1, 'characters', 0);
    const foe2 = put(state, 'a', 1, 'characters', 1);
    let s = play(catalog, state, 'sphinx');
    s = ok(catalog, s, { type: 'endTurn', player: 0 }).state;
    s = hit(catalog, s, foe, mine, 1);
    s = hit(catalog, s, foe2, mine, 1);
    expect([s.instances[foe]!.damage, s.instances[foe2]!.damage]).toEqual([50, 0]);
    for (let i = 0; i < 3; i++) s = ok(catalog, ok(catalog, s, { type: 'endTurn', player: 1 }).state, { type: 'endTurn', player: 0 }).state;
    s = hit(catalog, s, foe, mine, 1);
    expect(s.instances[foe]!.damage).toBe(50);
  });

  it('a dead enemy card goes to my hand', () => {
    const { catalog, state } = start([sp('grab', [{ op: 'watch', on: 'onEnemyDeath', turns: 2, times: 1, effects: [{ op: 'take', target: 'event' }] }]), sp('boom', [{ op: 'destroy', target: 'allEnemies' }])]);
    const foe = put(state, 'b', 1, 'characters', 0);
    const foe2 = put(state, 'a', 1, 'characters', 1);
    const s = play(catalog, play(catalog, state, 'grab'), 'boom');
    expect(s.players[0].hand).toContain(foe);
    expect(s.players[1].graveyard).toEqual([foe2]);
    expect(s.instances[foe]!.owner).toBe(0);
  });
});

describe('15.6 triggers and limits', () => {
  it('afterAttack comes after the strike; onDamaged reads the amount; onAllyDeath counts allies only', () => {
    const brute = ch('brute', 400, 40, ab('afterAttack', [{ op: 'modify', target: 'self', atk: 20 }]), ab('onDamaged', [{ op: 'modify', target: 'self', hp: { eventPct: 50 } }]), ab('onAllyDeath', [{ op: 'modify', target: 'self', atk: 100 }]));
    const { catalog, state } = start([brute, sp('boom', [{ op: 'destroy', target: 'all', filter: { ids: ['a', 'b'] } }])]);
    const me = put(state, 'brute', 0, 'characters', 0);
    put(state, 'a', 0, 'characters', 1);
    const foe = put(state, 'b', 1, 'characters', 0);
    let s = hit(catalog, state, me, foe);
    expect(s.instances[foe]!.damage).toBe(40);
    expect(computeStats(catalog, s, me)).toMatchObject({ atk: 60, hp: 390 }); // -20 riposte, +10
    s = play(catalog, s, 'boom');
    expect(computeStats(catalog, s, me).atk).toBe(160);
  });

  it('every, limit and when restrict a triggered ability', () => {
    const cook = ch('cook', 300, 10, ab('startOfTurn', [{ op: 'every', turns: 3 }, { op: 'heal', target: 'allAllies', amount: 60 }]));
    const saint = ch('saint', 300, 10, ab('onAttack', [{ op: 'limit', times: 1 }, { op: 'when', cond: { onBoard: ['b'] } }, { op: 'destroy', target: 'defender' }]));
    const { catalog, state } = start([cook, saint]);
    const c = put(state, 'cook', 0, 'characters', 0);
    const sa = put(state, 'saint', 0, 'characters', 1);
    state.instances[c]!.playedOnTurn = 3;
    state.instances[c]!.damage = 200;
    const d = put(state, 'd', 1, 'characters', 0);
    let s = hit(catalog, state, sa, d);
    expect(s.players[1].characters).toContain(d); // b is not there: neither used nor counted
    const b = put(s, 'b', 1, 'characters', 1);
    s = round(catalog, s);
    s = hit(catalog, s, sa, d);
    expect(s.players[1].graveyard).toContain(d);
    s = round(catalog, s);
    s = hit(catalog, s, sa, b);
    expect(s.players[1].characters).toContain(b);
    expect(s.instances[c]!.damage).toBe(200);
    s = round(catalog, s);
    expect(s.instances[c]!.damage).toBe(140);
  });
});

describe('15.6 conditional passives and `also`', () => {
  it('multiAttack `if`, attackBonusVs `every`, percent aura from a graveyard', () => {
    const gen = ch('gen', 200, 10, ab('passive', [{ op: 'multiAttack', count: 2, if: { selfHpBelow: 130 } }]));
    const karl = ch('karl', 200, 40, ab('passive', [{ op: 'aura', who: 'self', atkPct: 100, if: { inGraveyard: ['a'] } }]), ab('passive', [{ op: 'attackBonusVs', multiplier: 2, every: 3 }]));
    const { catalog, state } = start([gen, karl]);
    const g = put(state, 'gen', 0, 'characters', 0);
    const k = put(state, 'karl', 0, 'characters', 1);
    const foe = put(state, 'd', 1, 'characters', 0);
    state.instances[k]!.playedOnTurn = 1; // turn 4 is its third
    let s = hit(catalog, state, g, foe);
    expect(() => hit(catalog, s, g, foe)).toThrow('NO_ATTACK_LEFT');
    s.instances[g]!.damage = 100;
    s = hit(catalog, s, g, foe);
    s = hit(catalog, s, k, foe);
    expect(s.instances[foe]!.damage).toBe(60);
    const dead = put(s, 'a', 0, 'hand');
    s.players[0].hand = s.players[0].hand.filter((x) => x !== dead);
    s.players[0].graveyard.push(dead);
    expect(computeStats(catalog, s, k).atk).toBe(80);
    s = round(catalog, s);
    s = hit(catalog, s, k, foe);
    expect(s.instances[foe]!.damage).toBe(60 + 160);
  });

  it('one printed ability can carry a passive and a trigger', () => {
    const dumas = ch('dumas', 200, 10, ab('passive', [{ op: 'haste' }], { also: [{ kind: 'onPlay', effects: [{ op: 'damage', target: 'allEnemies', amount: 30 }] }] }));
    const { catalog, state } = start([dumas]);
    expect(unsupportedReason(dumas)).toBeNull();
    const foe = put(state, 'b', 1, 'characters', 0);
    let s = play(catalog, state, 'dumas');
    expect(s.instances[foe]!.damage).toBe(30);
    s = hit(catalog, s, s.players[0].characters[0]!, foe);
    expect(s.instances[foe]!.damage).toBe(40);
    expect(unsupportedReason({ ...dumas, abilities: [ab('passive', [{ op: 'haste' }], { also: [{ kind: 'onPlay', effects: [{ op: 'unsupported' }] }] })] })).toMatch(/unsupported/);
  });
});

describe('15.6 computed draws', () => {
  it("draws a computed number of cards from the opponent's own pile", () => {
    const { catalog, state } = start([sp('mine', [{ op: 'draw', who: 'opponentPile', count: { n: 1, per: { who: 'enemies' } } }])]);
    state.mode = 'randomSplit';
    state.players[1].deck = state.sharedDeck.splice(0, 5);
    put(state, 'a', 1, 'characters', 0);
    put(state, 'b', 1, 'characters', 1);
    const s = play(catalog, state, 'mine');
    expect(s.players[0].hand).toHaveLength(state.players[0].hand.length + 1); // the spell left, two cards came
    expect(s.players[1].deck).toHaveLength(3);
  });
});

describe('15.6 previous count', () => {
  it('counts the cards the previous effect took, even when the bonus goes to the card itself', () => {
    const kev = ch('kev', 100, 10, ab('onPlay', [{ op: 'destroy', target: 'allAllies', filter: { notIds: ['kev'] } }, { op: 'modify', target: 'self', atk: { previous: 80 }, hp: { previous: 80 } }]));
    const { catalog, state } = start([kev]);
    put(state, 'a', 0, 'characters', 0);
    put(state, 'b', 0, 'characters', 1);
    const s = play(catalog, state, 'kev');
    const me = s.players[0].characters.find((x) => x && s.instances[x]!.cardId === 'kev')!;
    expect(computeStats(catalog, s, me)).toMatchObject({ atk: 170, hp: 260 });
  });
});

describe('15.6 protections', () => {
  it('spell immunity protects against the delayed effect of a spell', () => {
    const { catalog, state } = start([sp('late', [{ op: 'schedule', effects: [{ op: 'damage', target: 'allEnemies', amount: 50 }] }])]);
    const foe = put(state, 'b', 1, 'characters', 0);
    const safe = put(state, 'd', 1, 'characters', 1);
    state.instances[safe]!.statuses.push({ kind: 'spellImmune', source: 'x' });
    const s = round(catalog, play(catalog, state, 'late'));
    expect([s.instances[foe]!.damage, s.instances[safe]!.damage]).toEqual([50, 0]);
  });
});
