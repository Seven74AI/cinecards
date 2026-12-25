import { describe, expect, it } from 'vitest';
import { apply, computeStats } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import type { Card } from '@cinecards/cards';
import type { Action, Catalog, GameState } from './types.ts';

/** Stories 15.3 / 15.4: computed amounts, stat scaling, and filters on rarity, category, cost and current state. */

const ab = (kind: string, effects: unknown[], name = 'a') => ({ name, kind, text: '', power: { icon: 'bolt', count: 1 }, effects }) as unknown as Card['abilities'][number];
const sp = (id: string, effects: unknown[]) => ({ ...spell(id, 0), abilities: [ab('active', effects)] }) as Card;
function ok(catalog: Catalog, state: GameState, action: Action) {
  const r = apply(catalog, state, action);
  if (!r.ok) throw new Error(r.error.code);
  return r;
}
const play = (catalog: Catalog, state: GameState, cardId: string) => ok(catalog, state, { type: 'playCard', player: 0, iid: put(state, cardId, 0, 'hand') });
const st = (catalog: Catalog, s: GameState, iid: string) => {
  const x = computeStats(catalog, s, iid);
  return [x.atk, x.hp];
};
const base = [char('a', 1, 100, 30), char('b', 1, 200, 50, { rarity: 'rare' } as Partial<Card>), char('c', 1, 60, 20, { role: 'flic' }), char('d', 1, 80, 40), char('e', 1, 120, 60)];

describe('15.3 computed amounts', () => {
  it('an amount "per card": +20 ATK / +10 PV for each other ally, damage per enemy, cards drawn per card in a zone', () => {
    const gus = char('gus', 1, 100, 10, { abilities: [ab('onPlay', [{ op: 'modify', target: 'self', atk: { n: 20, per: { who: 'otherAllies' } }, hp: { n: 10, per: { who: 'otherAllies' } } }])] });
    const { catalog, state } = setup([gus, sp('zap', [{ op: 'damage', target: 'chosenEnemy', amount: { n: 30, per: { who: 'enemies' } } }]), sp('cards', [{ op: 'draw', count: { n: 1, per: { zone: 'enemyHand' } } }]), ...base]);
    put(state, 'a', 0, 'characters', 0);
    put(state, 'b', 0, 'characters', 1);
    const foe = put(state, 'd', 1, 'characters', 0);
    put(state, 'e', 1, 'characters', 1);
    put(state, 'c', 1, 'hand');
    state.players[0].coins = 5;
    const r = play(catalog, state, 'gus');
    expect(st(catalog, r.state, r.state.players[0].characters[2]!)).toEqual([50, 120]);
    const r2 = ok(catalog, r.state, { type: 'playCard', player: 0, iid: put(r.state, 'zap', 0, 'hand'), targets: [{ kind: 'card', iid: foe }] });
    expect(r2.state.instances[foe]!.damage).toBe(60);
    const r3 = play(catalog, r2.state, 'cards');
    expect(r3.state.players[0].hand).toHaveLength(1);
  });

  it('a die result used as a number, and a percentage of a stat', () => {
    const { catalog, state } = setup([sp('dice', [{ op: 'dice', branches: [{ min: 1, max: 6, effects: [{ op: 'modify', target: 'allAllies', atk: { roll: 10 } }] }] }]), sp('hit', [{ op: 'damage', target: 'chosenEnemy', amount: { pct: 200, stat: 'atk', of: 'self' } }]), char('boss', 1, 100, 40, { abilities: [ab('onPlay', [{ op: 'damage', target: 'allEnemies', amount: { pct: 50, stat: 'hp', of: 'target' } }])] }), ...base]);
    const a = put(state, 'a', 0, 'characters', 0);
    const foe = put(state, 'b', 1, 'characters', 0);
    state.players[0].coins = 5;
    const r = play(catalog, state, 'dice');
    const roll = (r.events.find((e) => e.type === 'diceRolled') as { value: number }).value;
    expect(st(catalog, r.state, a)[0]).toBe(30 + roll * 10);
    const r2 = play(catalog, r.state, 'boss');
    expect(r2.state.instances[foe]!.damage).toBe(100); // half of its 200 PV
  });
});

describe('15.3 stats scaled, set, swapped, drained, copied', () => {
  it('scale doubles and halves current stats, rounded down to tens', () => {
    const { catalog, state } = setup([sp('x2', [{ op: 'scale', target: 'allAllies', atkPct: 100, hpPct: 100 }]), sp('half', [{ op: 'scale', target: 'allEnemies', atkPct: -50, hpPct: -50 }]), ...base]);
    const a = put(state, 'a', 0, 'characters');
    const foe = put(state, 'b', 1, 'characters');
    state.instances[a]!.damage = 40; // 60 PV left
    state.instances[foe]!.damage = 50; // 150 PV left, 50 ATK
    const r = play(catalog, state, 'x2');
    expect(st(catalog, r.state, a)).toEqual([60, 120]);
    const r2 = play(catalog, r.state, 'half');
    expect(st(catalog, r2.state, foe)).toEqual([30, 80]); // 50 → -20, 150 → -70 (rounded down)
  });

  it('setStats, swapStats and drain', () => {
    const thief = char('thief', 1, 100, 10, { abilities: [ab('onPlay', [{ op: 'drain', target: 'allEnemies', atk: 30, hp: 20 }])] });
    const { catalog, state } = setup([sp('set', [{ op: 'setStats', target: 'chosenEnemy', atk: 100, hp: 200 }]), sp('swap', [{ op: 'swapStats', target: 'all' }]), thief, ...base]);
    const mine = put(state, 'a', 0, 'characters'); // 30 / 100
    const foe = put(state, 'b', 1, 'characters', 0); // 50 / 200
    const weak = put(state, 'c', 1, 'characters', 1); // 20 / 60
    state.instances[foe]!.damage = 150;
    state.players[0].coins = 5;
    const r = ok(catalog, state, { type: 'playCard', player: 0, iid: put(state, 'set', 0, 'hand'), targets: [{ kind: 'card', iid: foe }] });
    expect(st(catalog, r.state, foe)).toEqual([100, 200]);
    const r2 = play(catalog, r.state, 'swap');
    expect(st(catalog, r2.state, foe)).toEqual([200, 100]);
    expect(st(catalog, r2.state, mine)).toEqual([100, 30]);
    expect(st(catalog, r2.state, weak)).toEqual([60, 20]);
    const r3 = play(catalog, r2.state, 'thief');
    const t = r3.state.players[0].characters[1]!;
    // foe: -30 / -20 ; weak: -30 / -20 → dies at 0 PV; the thief gains what was taken
    expect(st(catalog, r3.state, foe)).toEqual([170, 80]);
    expect(r3.state.players[1].graveyard).toContain(weak);
    expect(st(catalog, r3.state, t)).toEqual([70, 140]);
  });

  it('copyStats from a target, ATK only', () => {
    const copy = char('copy', 1, 100, 10, { abilities: [ab('onPlay', [{ op: 'copyStats', target: 'chosenEnemy', from: 'target', only: 'atk', filter: { wounded: true } }])] });
    const { catalog, state } = setup([copy, ...base]);
    const healthy = put(state, 'b', 1, 'characters', 0);
    const hurt = put(state, 'e', 1, 'characters', 1);
    state.instances[hurt]!.damage = 10;
    state.players[0].coins = 5;
    const r = play(catalog, state, 'copy');
    expect(r.state.pending).toMatchObject({ kind: 'targets', requests: [{ options: [hurt] }] });
    expect(healthy).toBeTruthy();
    const r2 = ok(catalog, r.state, { type: 'chooseTargets', player: 0, targets: [[hurt]] });
    expect(st(catalog, r2.state, r2.state.players[0].characters[0]!)).toEqual([60, 100]);
  });

  it('attackBonusVs with a multiplier doubles the strike against the listed cards only', () => {
    const brute = char('brute', 1, 300, 40, { abilities: [ab('passive', [{ op: 'attackBonusVs', multiplier: 2, filter: { ids: ['a'] } }])] });
    const { catalog, state } = setup([brute, ...base]);
    const b = put(state, 'brute', 0, 'characters', 0);
    const a = put(state, 'a', 1, 'characters', 0);
    const d = put(state, 'd', 1, 'characters', 1);
    state.players[0].turnNumber = 2;
    const r = ok(catalog, state, { type: 'attack', player: 0, attacker: b, target: { kind: 'card', iid: a } });
    expect(r.state.instances[a]!.damage).toBe(80);
    r.state.instances[b]!.attacksUsed = 0;
    const r2 = ok(catalog, r.state, { type: 'attack', player: 0, attacker: b, target: { kind: 'card', iid: d } });
    expect(r2.state.instances[d]!.damage).toBe(40);
  });
});

describe('15.4 filters', () => {
  it('rarity, role list, category, cost and current PV select the cards an effect touches', () => {
    const { catalog, state } = setup([
      sp('rares', [{ op: 'modify', target: 'all', filter: { rarity: 'rare' }, atk: 100 }]),
      sp('weak', [{ op: 'destroy', target: 'all', filter: { maxHp: 70 } }]),
      sp('notFlic', [{ op: 'damage', target: 'allEnemies', filter: { role: ['guerrier'], notIds: ['d'] }, amount: 10 }]),
      { ...spell('terr', 0, 'terrain'), abilities: [ab('passive', [{ op: 'aura', who: 'allies', atk: 10, filter: { maxHp: 100 } }])] } as Card,
      sp('noTerrain', [{ op: 'destroy', target: 'chosenCard', filter: { category: 'terrain' } }]),
      ...base,
    ]);
    const a = put(state, 'a', 0, 'characters', 0); // 100 PV
    const b = put(state, 'b', 1, 'characters', 0); // rare
    const c = put(state, 'c', 1, 'characters', 1); // flic, 60 PV
    const d = put(state, 'd', 1, 'characters', 2);
    const e = put(state, 'e', 1, 'characters', 3);
    state.players[0].coins = 5;
    let r = play(catalog, state, 'rares');
    expect(st(catalog, r.state, b)[0]).toBe(150);
    expect(st(catalog, r.state, a)[0]).toBe(30);
    r = play(catalog, r.state, 'notFlic');
    expect([b, c, d, e].map((x) => r.state.instances[x]!.damage)).toEqual([10, 0, 0, 10]);
    r = play(catalog, r.state, 'weak');
    expect(r.state.players[1].graveyard).toEqual([c]);
    r = play(catalog, r.state, 'terr');
    expect(st(catalog, r.state, a)[0]).toBe(40); // the aura reads PV without auras: no loop
    r = play(catalog, r.state, 'noTerrain');
    expect(r.state.pending).toMatchObject({ kind: 'targets', requests: [{ options: [r.state.players[0].terrains[0]] }] });
  });
});

describe('15.4 strongest / weakest, conditions, ally-wide attack bonuses', () => {
  it('strongest / weakest targets, by ATK or PV, with rank', () => {
    const { catalog, state } = setup([
      sp('top', [{ op: 'damage', target: 'strongestEnemy', amount: 10 }]),
      sp('second', [{ op: 'damage', target: 'strongestEnemy', rank: 2, amount: 20 }]),
      sp('low', [{ op: 'damage', target: 'weakest', by: 'hp', amount: 30 }]),
      ...base,
    ]);
    const mine = put(state, 'c', 0, 'characters', 0); // 20 / 60: weakest PV of the table
    const b = put(state, 'b', 1, 'characters', 0); // 50
    const e = put(state, 'e', 1, 'characters', 1); // 60
    let r = play(catalog, state, 'top');
    r = play(catalog, r.state, 'second');
    r = play(catalog, r.state, 'low');
    expect([e, b, mine].map((x) => r.state.instances[x]!.damage)).toEqual([10, 20, 30]);
  });

  it('`if` runs its effects or its else from the table, a graveyard or a count', () => {
    const fx = (cond: unknown) => sp(`if${JSON.stringify(cond).length}${Math.random()}`.slice(0, 12), [{ op: 'if', cond, effects: [{ op: 'modify', target: 'allAllies', atk: 100 }], else: [{ op: 'modify', target: 'allAllies', atk: 10 }] }]);
    const cards = [fx({ enemyOnBoard: ['b'] }), fx({ allOnBoard: ['a', 'e'] }), fx({ inGraveyard: ['d'] }), fx({ count: { who: 'enemies', min: 2 } })];
    const { catalog, state } = setup([...cards, ...base]);
    const a = put(state, 'a', 0, 'characters', 0);
    put(state, 'b', 1, 'characters', 0);
    const dead = put(state, 'd', 1, 'hand');
    state.players[1].hand = [];
    state.players[1].graveyard.push(dead);
    state.players[0].coins = 9;
    let r = play(catalog, state, cards[0]!.id); // b is there: +100
    r = play(catalog, r.state, cards[1]!.id); // e is missing: +10
    r = play(catalog, r.state, cards[2]!.id); // d is dead: +100
    r = play(catalog, r.state, cards[3]!.id); // one enemy only: +10
    expect(st(catalog, r.state, a)[0]).toBe(30 + 220);
  });

  it('attackBonusVs for all allies, on one attack in two, and under a PV threshold', () => {
    const chief = char('chief', 1, 200, 10, { abilities: [ab('passive', [{ op: 'attackBonusVs', who: 'allies', multiplier: 2, filter: { rarity: 'rare' } }])] });
    const old = char('old', 1, 200, 40, { abilities: [ab('passive', [{ op: 'attackBonusVs', multiplier: 2, alternate: true }, { op: 'attackBonusVs', atk: 100, if: { selfHpBelowPct: 50 } }])] });
    const { catalog, state } = setup([chief, old, ...base, char('wall', 1, 900, 0)]);
    put(state, 'chief', 0, 'characters', 0);
    const a = put(state, 'a', 0, 'characters', 1);
    const o = put(state, 'old', 0, 'characters', 2);
    const rare = put(state, 'b', 1, 'characters', 0);
    const wall = put(state, 'wall', 1, 'characters', 1);
    state.players[0].turnNumber = 2;
    let r = ok(catalog, state, { type: 'attack', player: 0, attacker: a, target: { kind: 'card', iid: rare } });
    expect(r.state.instances[rare]!.damage).toBe(60);
    const hit = (s: GameState) => {
      s.instances[o]!.attacksUsed = 0;
      const before = s.instances[wall]!.damage;
      const n = ok(catalog, s, { type: 'attack', player: 0, attacker: o, target: { kind: 'card', iid: wall } });
      return [n.state, n.state.instances[wall]!.damage - before] as const;
    };
    const [s1, d1] = hit(r.state);
    const [s2, d2] = hit(s1);
    s2.instances[o]!.damage = 150;
    const [, d3] = hit(s2);
    expect([d1, d2, d3]).toEqual([40, 80, 140]);
  });
});
