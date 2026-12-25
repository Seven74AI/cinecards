import { describe, expect, it } from 'vitest';
import type { Card } from '@cinecards/cards';
import { apply, attackTargets, canAttack, playBlocked } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import { ALL } from './scenario.ts';
import type { Action, Catalog, GameState, PlayerId } from './types.ts';

/** Story 15.8: taunt, out of reach, guard, sleep, healing rules, locks, extra turns and the players' own PV. */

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

describe('15.8 who may be attacked', () => {
  it('taunt: only the taunting card can be attacked, and the refusal names it; silence lifts it', () => {
    const { catalog, state } = start(ch('taunt', 500, 0, pas({ op: 'taunt' })));
    const a = put(state, 'a', 0, 'characters', 0);
    const t = put(state, 'taunt', 1, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 1);
    expect(apply(catalog, state, at(a, b))).toMatchObject({ ok: false, error: { code: 'TAUNTED', params: { name: 'taunt' } } });
    expect(attackTargets(catalog, state, a)).toEqual([{ kind: 'card', iid: t }]);
    state.instances[t]!.statuses.push({ kind: 'silence', source: 'x' });
    expect(attackTargets(catalog, state, a)).toHaveLength(2);
  });

  it('a card out of reach is neither attacked nor chosen, and does not protect its player', () => {
    const { catalog, state } = start(ch('ghost', 500, 0, pas({ op: 'untouchable', firstTurns: 1 })), sp('zap', { op: 'damage', target: 'chosenEnemy', amount: 50 }));
    const a = put(state, 'a', 0, 'characters', 0);
    const ghost = put(state, 'ghost', 1, 'characters', 0, 3);
    expect(code(catalog, state, at(a, ghost))).toBe('UNTOUCHABLE');
    expect(dmg(play(catalog, structuredClone(state), 'zap'), ghost)).toBe(0);
    expect(ok(catalog, state, face(a)).players[1].hp).toBe(670);
    state.players[1].turnNumber = 5; // two of its turns later
    expect(code(catalog, state, at(a, ghost))).toBe('ok');
    expect(code(catalog, state, face(a))).toBe('TARGET_PROTECTED');
  });

  it('protects two cards from attacks for two enemy turns, but not from effects', () => {
    const { catalog, state } = start(sp('sing', { op: 'status', target: 'chosenAlly', count: 2, status: 'untouchable', attackOnly: true, turns: 3 }), sp('zap', { op: 'damage', target: 'chosenEnemy', amount: 50 }));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    let s = pick(catalog, play(catalog, state, 'sing'), [a]);
    const seen: string[] = [];
    for (let i = 0; i < 3; i++) {
      s = end(catalog, s);
      seen.push(code(catalog, s, at(b, a, 1)));
      if (i === 0) expect(dmg(pick(catalog, play(catalog, structuredClone(s), 'zap', 1), [a]), a)).toBe(50);
      s = end(catalog, s);
    }
    expect(seen).toEqual(['UNTOUCHABLE', 'UNTOUCHABLE', 'ok']);
  });

  it('a guard takes the first hit of the turn, and converts it into its player’s PV', () => {
    const { catalog, state } = start(ch('rock', 500, 0, pas({ op: 'guard' }, { op: 'convertDamage' })));
    const a = put(state, 'a', 0, 'characters', 0);
    const d = put(state, 'd', 0, 'characters', 1);
    const e = put(state, 'e', 1, 'characters', 0);
    const rock = put(state, 'rock', 1, 'characters', 1);
    state.players[1].hp = 600;
    let s = ok(catalog, state, at(a, e));
    expect([dmg(s, e), dmg(s, rock), s.players[1].hp]).toEqual([0, 0, 630]);
    s = ok(catalog, s, at(d, e));
    expect(dmg(s, e)).toBe(40);
  });

  it('refuses to attack alone when the card says so', () => {
    const { catalog, state } = start(ch('shy', 500, 10, pas({ op: 'cannotAttack', if: { count: { who: 'otherAllies', max: 0 } } })));
    const shy = put(state, 'shy', 0, 'characters', 0);
    expect(canAttack(catalog, state, shy)?.code).toBe('CANNOT_ATTACK');
    put(state, 'a', 0, 'characters', 1);
    expect(canAttack(catalog, state, shy)).toBeNull();
  });
});

describe('15.8 strikes', () => {
  it('steals the PV dealt, hits the player too, or hits the ATK', () => {
    const { catalog, state } = start(ch('leech', 500, 50, pas({ op: 'lifesteal' })), ch('ram', 500, 50, pas({ op: 'splash', who: 'player' })), ch('thief', 500, 30));
    const leech = put(state, 'leech', 0, 'characters', 0);
    const ram = put(state, 'ram', 0, 'characters', 1);
    const thief = put(state, 'thief', 0, 'characters', 2);
    const d = put(state, 'd', 1, 'characters', 0);
    state.instances[leech]!.damage = 200;
    state.instances[thief]!.statuses.push({ kind: 'hitsAtk', source: 'x' });
    expect(dmg(ok(catalog, state, at(leech, d)), leech)).toBe(190); // 200 − 50 stolen + 40 dealt back
    expect(ok(catalog, state, at(ram, d)).players[1].hp).toBe(650);
    const s = ok(catalog, state, at(thief, d));
    expect([dmg(s, d), s.instances[d]!.modifiers[0]!.atk]).toEqual([0, -30]);
  });
});

describe('15.8 sleep', () => {
  it('a sleeping card does not attack; damage wakes it, poison does not', () => {
    const { catalog, state } = start(sp('gas', { op: 'status', target: 'allEnemies', status: 'asleep', turns: 3 }, { op: 'status', target: 'allEnemies', status: 'poison', amount: 50 }));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    let s = end(catalog, play(catalog, state, 'gas'));
    expect(dmg(s, b)).toBe(50);
    expect(canAttack(catalog, s, b)?.code).toBe('ASLEEP');
    s = end(catalog, s);
    s = end(catalog, ok(catalog, s, at(a, b)));
    expect(canAttack(catalog, s, b)).toBeNull();
  });
});

describe('15.8 healing rules', () => {
  it('healing hurts for N turns and may kill, or is blocked on one side only', () => {
    const cards = [sp('rot', { op: 'healRule', mode: 'invert', turns: 2 }), sp('ban', { op: 'healRule', mode: 'none', who: 'enemies', turns: 1 }), sp('cure', { op: 'heal', target: 'all', amount: 50 })];
    const x = start(...cards);
    const a = put(x.state, 'a', 0, 'characters', 0);
    const b = put(x.state, 'b', 1, 'characters', 0);
    x.state.instances[a]!.damage = 100;
    x.state.instances[b]!.damage = 460;
    let s = play(x.catalog, structuredClone(x.state), 'rot');
    const cured = play(x.catalog, structuredClone(s), 'cure');
    expect(dmg(cured, a)).toBe(150);
    expect(cured.players[1].graveyard).toContain(b);
    for (let i = 0; i < 4; i++) s = end(x.catalog, s);
    expect(dmg(play(x.catalog, s, 'cure'), a)).toBe(50);
    const banned = play(x.catalog, play(x.catalog, x.state, 'ban'), 'cure');
    expect([dmg(banned, a), dmg(banned, b)]).toEqual([50, 460]);
  });
});

describe('15.8 locks and turns', () => {
  it('locks spells, characters over a limit, or the whole next turn', () => {
    const { catalog, state } = start(ch('prince', 500, 0, pas({ op: 'lockPlay', categories: ['spell'] })), sp('fridge', { op: 'limitBoard', max: 1, turns: 1 }), sp('chores', { op: 'lockPlay', turns: 1 }, { op: 'lockActions', turns: 1 }), sp('cure', { op: 'heal', target: 'all', amount: 50 }));
    const b = put(state, 'b', 1, 'characters', 0);
    const cure = put(state, 'cure', 1, 'hand');
    const d = put(state, 'd', 1, 'hand');
    const withPrince = structuredClone(state);
    put(withPrince, 'prince', 0, 'characters', 0);
    let s = end(catalog, withPrince);
    expect([playBlocked(catalog, s, 1, cure)?.code, playBlocked(catalog, s, 1, d)]).toEqual(['PLAY_LOCKED', null]);
    s = end(catalog, play(catalog, structuredClone(state), 'fridge'));
    expect(code(catalog, s, { type: 'playCard', player: 1, iid: d })).toBe('BOARD_LIMIT');
    s = end(catalog, play(catalog, state, 'chores'));
    expect([playBlocked(catalog, s, 1, d)?.code, canAttack(catalog, s, b)?.code]).toEqual(['PLAY_LOCKED', 'ACTIONS_LOCKED']);
    s = end(catalog, end(catalog, s));
    expect([s.active, playBlocked(catalog, s, 1, d), canAttack(catalog, s, b)]).toEqual([1, null, null]);
  });

  it('plays a whole turn again', () => {
    const { catalog, state } = start(sp('snail', { op: 'extraTurn' }));
    let s = end(catalog, play(catalog, state, 'snail'));
    expect([s.active, s.players[0].turnNumber]).toEqual([0, 4]);
    s = end(catalog, s);
    expect(s.active).toBe(1);
  });
});

describe('15.8 players’ PV', () => {
  it('heals up to the starting total, hurts, and lets cards strike their own player', () => {
    const { catalog, state } = start(sp('cake', { op: 'healPlayer', amount: 200 }), sp('shot', { op: 'damagePlayer', amount: 70 }), sp('traitor', { op: 'hitOwnPlayer', target: 'highestAtkEnemy' }), sp('end', { op: 'damagePlayer', amount: 700 }));
    put(state, 'b', 1, 'characters', 0);
    put(state, 'd', 1, 'characters', 1);
    state.players[0].hp = 600;
    let s = play(catalog, state, 'cake');
    expect(s.players[0].hp).toBe(700);
    s = play(catalog, play(catalog, s, 'shot'), 'traitor');
    expect(s.players[1].hp).toBe(590);
    expect(play(catalog, s, 'end').winner).toBe(0);
  });

  it('50 PV for the first enemy attack of each of the next 3 turns', () => {
    const { catalog, state } = start(sp('sphinx', { op: 'watch', on: 'onEnemyAttack', perTurn: 1, turns: 3, effects: [{ op: 'healPlayer', amount: 50 }] }));
    const e = put(state, 'e', 0, 'characters', 0);
    const [b, d] = [put(state, 'b', 1, 'characters', 0), put(state, 'd', 1, 'characters', 1)];
    state.players[0].hp = 100;
    let s = play(catalog, state, 'sphinx');
    const seen: number[] = [];
    for (let i = 0; i < 4; i++) {
      s = end(catalog, s);
      for (const x of [b, d]) s = ok(catalog, s, at(x, e, 1));
      seen.push(s.players[0].hp);
      s = end(catalog, s);
    }
    expect(seen).toEqual([150, 200, 250, 250]);
  });
});

describe('15.8 real cards', () => {
  const real = (...ids: string[]) => {
    const x = setup([...ids.map((id) => ALL.get(id)!), ...base, char('mb-princesse-daisy', 1, 500, 0)]); // Daisy herself is not playable yet
    for (const p of x.state.players) Object.assign(p, { turnNumber: 3, coins: 20 });
    return x;
  };
  const choose = (c: Catalog, s: GameState, option: number) => ok(c, s, { type: 'chooseOption', player: s.active, option });

  it('Le collier de Daisy: +50 PV and 1 coin a turn, five times as much on Daisy, the reverse on an enemy', () => {
    const { catalog, state } = real('mb-le-collier-de-daisy');
    const daisy = put(state, 'mb-princesse-daisy', 0, 'characters', 0);
    const a = put(state, 'a', 0, 'characters', 1);
    const b = put(state, 'b', 1, 'characters', 0);
    const s = play(catalog, state, 'mb-le-collier-de-daisy');
    const gained = (option: number, iid: string) => {
      const after = end(catalog, end(catalog, pick(catalog, choose(catalog, structuredClone(s), option), [iid])));
      return after.instances[iid]!.modifiers.reduce((n, m) => n + m.hp, 0);
    };
    expect([gained(0, a), gained(1, daisy)]).toEqual([50, 250]);
    const bad = end(catalog, end(catalog, pick(catalog, choose(catalog, s, 2), [b])));
    expect([dmg(bad, b), bad.players[1].nextIncome?.lose]).toEqual([50, 1]);
  });

  it('Le Néant empties both hands and the table, except Mork', () => {
    const { catalog, state } = real('hf-le-neant', 'hf-mork');
    const mork = put(state, 'hf-mork', 1, 'characters', 0);
    put(state, 'a', 0, 'characters', 0);
    put(state, 'b', 1, 'characters', 1);
    put(state, 'd', 1, 'hand');
    const s = play(catalog, state, 'hf-le-neant');
    expect(s.players.map((p) => [...p.characters.filter(Boolean), ...p.hand])).toEqual([[], [mork]]);
  });

  it('La malédiction de Tirasline destroys the enemy table 7 turns later, insensible cards included', () => {
    const { catalog, state } = real('wi-malediction-de-tirasline');
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    state.instances[b]!.statuses.push({ kind: 'insensible', source: 'x' });
    let s = play(catalog, state, 'wi-malediction-de-tirasline');
    const alive: boolean[] = [];
    for (let i = 0; i < 7; i++) {
      s = end(catalog, end(catalog, s));
      alive.push(s.players[1].characters.includes(b));
    }
    expect(alive).toEqual([true, true, true, true, true, true, false]);
    expect(s.players[0].characters).toContain(a);
  });

  it('Pâte Folle doubles the coins next turn with 8 or more; Prince Morgan sells draws for two turns', () => {
    const { catalog, state } = real('sm-pate-folle', 'im-prince-morgan');
    Object.assign(state.players[0], { turnNumber: 9, coins: 9 });
    let s = play(catalog, state, 'sm-pate-folle');
    s = end(catalog, end(catalog, s));
    expect(s.players[0].coins).toBe(20);
    const prince = put(s, 'im-prince-morgan', 0, 'characters', 3, s.players[0].turnNumber);
    const buy: Action = { type: 'useAbility', player: 0, iid: prince, ability: 0 };
    const seen: string[] = [];
    for (let i = 0; i < 3; i++) {
      seen.push(code(catalog, s, buy));
      if (seen[i] === 'ok') s = ok(catalog, s, buy);
      expect(code(catalog, s, buy)).toBe('ABILITY_USED');
      s = end(catalog, end(catalog, s));
    }
    expect(seen).toEqual(['ok', 'ok', 'ABILITY_USED']);
  });
});
