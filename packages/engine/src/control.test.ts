import { describe, expect, it } from 'vitest';
import type { Card } from '@cinecards/cards';
import { apply, canAttack, liveCard } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import { ALL } from './scenario.ts';
import type { Action, Catalog, GameState, PlayerId } from './types.ts';

/** Story 15.9: cards that change sides, borrowed and lost abilities, choices of the opponent. */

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

const choose = (c: Catalog, s: GameState, player: PlayerId, ...picks: string[]) => ok(c, s, { type: 'choose', player, picks });
const option = (c: Catalog, s: GameState, player: PlayerId, n: number) => ok(c, s, { type: 'chooseOption', player, option: n });
const side = (s: GameState, iid: string) => s.players.findIndex((p) => p.characters.includes(iid));

describe('15.9 control', () => {
  it('a borrowed card attacks at once and goes home at the end of the turn, wounds included', () => {
    const { catalog, state } = start(sp('grab', { op: 'control', target: 'chosenEnemy', turns: 1 }));
    const a = put(state, 'a', 1, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 1);
    state.instances[a]!.damage = 60;
    let s = pick(catalog, play(catalog, state, 'grab'), [a]);
    expect(side(s, a)).toBe(0);
    s = ok(catalog, s, at(a, b));
    expect(dmg(s, b)).toBe(30);
    s = end(catalog, s);
    expect([side(s, a), dmg(s, a), s.instances[a]!.control]).toEqual([1, 80, undefined]);
    expect(canAttack(catalog, s, a)).toBeNull();
  });

  it('a borrowed card that dies or is sent back goes to its own player', () => {
    const { catalog, state } = start(sp('grab', { op: 'control', target: 'chosenEnemy', turns: 2 }), sp('kill', { op: 'destroy', target: 'chosenAlly' }), sp('back', { op: 'returnToHand', target: 'chosenAlly' }));
    const a = put(state, 'a', 1, 'characters', 0);
    const s = pick(catalog, play(catalog, state, 'grab'), [a]);
    expect(pick(catalog, play(catalog, structuredClone(s), 'kill'), [a]).players[1].graveyard).toContain(a);
    expect(pick(catalog, play(catalog, structuredClone(s), 'back'), [a]).players[1].hand).toContain(a);
  });

  it('for good, it stays and waits a turn; nothing happens without room', () => {
    const { catalog, state } = start(sp('grab', { op: 'control', target: 'allEnemies' }));
    const size = state.players[0].characters.length;
    const mine = Array.from({ length: size - 1 }, (_, i) => put(state, `f${i}`, 0, 'characters', i));
    const [a, b] = [put(state, 'a', 1, 'characters', 0), put(state, 'b', 1, 'characters', 1)];
    const s = play(catalog, state, 'grab');
    expect([side(s, a), side(s, b), mine.length]).toEqual([0, 1, size - 1]);
    expect(canAttack(catalog, s, a)?.code).toBe('SUMMONING_SICK');
    expect(side(end(catalog, end(catalog, s)), a)).toBe(0);
  });

  it('a dying card takes the one that killed it', () => {
    const { catalog, state } = start(ch('rat', 10, 0, ab('onDeath', { op: 'control', target: 'event' })));
    const a = put(state, 'a', 0, 'characters', 0);
    const rat = put(state, 'rat', 1, 'characters', 0);
    expect(side(ok(catalog, state, at(a, rat)), a)).toBe(1);
  });

  it('two cards trade places', () => {
    const { catalog, state } = start(sp('trade', { op: 'swapSides' }));
    const a = put(state, 'a', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 2);
    const s = pick(catalog, play(catalog, state, 'trade'), [a], [b]);
    expect([s.players[1].characters[2], s.players[0].characters[0]]).toEqual([a, b]);
  });

  it('a card sent to the other side comes back when it is hurt', () => {
    const spy = { ...ch('spy', 500, 0, ab('onPlay', { op: 'sendOver' })) };
    spy.abilities.push({ ...ab('onDamaged', { op: 'when', cond: { lent: true } }, { op: 'goHome' }) }, pas({ op: 'cannotAttack', if: { lent: true } }));
    const { catalog, state } = start(spy);
    const a = put(state, 'a', 0, 'characters', 0);
    let s = play(catalog, state, 'spy');
    const iid = s.players[1].characters.find((x) => x)!;
    expect(canAttack(catalog, s, iid)?.code).toBe('CANNOT_ATTACK');
    s = ok(catalog, s, at(a, iid));
    expect(side(s, iid)).toBe(0);
  });
});

describe('15.9 abilities lost, copied and given', () => {
  const boss = () => ch('boss', 400, 50, { ...ab('onPlay', { op: 'draw', count: 2 }), name: 'Pioche' }, { ...pas({ op: 'taunt' }), name: 'Provoque' });
  it('copies abilities: arrival effects resolve now, passives work, and all is forgotten off the table', () => {
    const { catalog, state } = start(boss(), ch('mime', 300, 10, ab('onPlay', { op: 'copyEffects', target: 'chosenEnemy' })), sp('kill', { op: 'destroy', target: 'chosenAlly' }));
    const t = put(state, 'boss', 1, 'characters', 0);
    const hand = state.players[0].hand.length;
    let s = pick(catalog, play(catalog, state, 'mime'), [t]);
    const mime = s.players[0].characters.find((x) => x)!;
    expect(s.players[0].hand.length).toBe(hand + 2);
    expect(liveCard(catalog, s.instances[mime]!)!.abilities.map((x) => x.name)).toEqual(['onPlay', 'Pioche', 'Provoque']);
    s = pick(catalog, play(catalog, s, 'kill'), [mime]);
    expect(s.instances[mime]!.gained).toBeUndefined();
  });

  it('loses the ability I choose, by name, or all of them', () => {
    const { catalog, state } = start(boss(), sp('one', { op: 'loseEffects', target: 'all', filter: { ids: ['boss'] }, choose: true }), sp('every', { op: 'loseEffects', target: 'allEnemies' }));
    const t = put(state, 'boss', 1, 'characters', 0);
    let s = play(catalog, structuredClone(state), 'one');
    expect(s.pending).toMatchObject({ kind: 'option', labels: ['Pioche', 'Provoque'] });
    s = option(catalog, s, 0, 1);
    expect(liveCard(catalog, s.instances[t]!)!.abilities.map((x) => x.kind)).toEqual(['onPlay', 'flavor']);
    expect(play(catalog, state, 'every').instances[t]!.lost).toEqual([0, 1]);
  });

  it('gives one of its own abilities to another card', () => {
    const { catalog, state } = start(ch('host', 300, 10, ab('onPlay', { op: 'giveEffect', target: 'chosenEnemy', ability: 1 }), pas({ op: 'cannotAttack' })));
    const b = put(state, 'b', 1, 'characters', 0);
    const s = end(catalog, pick(catalog, play(catalog, state, 'host'), [b]));
    expect(canAttack(catalog, s, b)?.code).toBe('CANNOT_ATTACK');
  });

  it('a guard sends a big hit back once', () => {
    const { catalog, state } = start(ch('brute', 500, 100), ch('pal', 300, 0, pas({ op: 'guard', once: true, reflectAbove: 80 })));
    const x = put(state, 'brute', 0, 'characters', 0);
    const b = put(state, 'b', 1, 'characters', 0);
    const pal = put(state, 'pal', 1, 'characters', 1);
    const s = ok(catalog, state, at(x, b));
    expect([dmg(s, x), dmg(s, b), dmg(s, pal)]).toEqual([100, 0, 0]);
    expect(dmg(ok(catalog, end(catalog, end(catalog, s)), at(x, b)), b)).toBe(100);
  });
});

describe('15.9 the opponent chooses', () => {
  it('gives up a card of its choice, then the rest of the ability goes on', () => {
    const { catalog, state } = start(sp('tax', { op: 'pickCards', who: 'opponent', count: 1, exactly: true }, { op: 'discardCards', target: 'previous' }, { op: 'coinBonus', amount: 3 }));
    const [x, y] = [put(state, 'a', 1, 'hand'), put(state, 'b', 1, 'hand')];
    let s = play(catalog, state, 'tax');
    expect(s.pending).toMatchObject({ kind: 'pick', player: 1, from: 'hand' });
    expect(code(catalog, s, { type: 'choose', player: 0, picks: [x] })).toBe('PENDING_DECISION');
    const coins = s.players[0].coins;
    s = choose(catalog, s, 1, y);
    expect([s.players[1].graveyard.includes(y), s.players[1].hand.includes(x), s.players[0].coins]).toEqual([true, true, coins + 3]);
  });

  it('accepts a trade (one card each) or refuses', () => {
    const { catalog, state } = start(ch('dealer', 100, 0, ab('onPlay', { op: 'chooseOne', who: 'opponent', labels: ['oui', 'non'], options: [[{ op: 'pickCards', count: 1, exactly: true }, { op: 'give', target: 'previous' }, { op: 'pickCards', who: 'opponent', count: 1, exactly: true, except: 'previous' }, { op: 'take', target: 'previous' }], [{ op: 'coinBonus', amount: 1 }]] })));
    const mine = put(state, 'a', 0, 'hand');
    const theirs = put(state, 'b', 1, 'hand');
    let s = play(catalog, state, 'dealer');
    expect(s.pending?.player).toBe(1);
    expect(option(catalog, s, 1, 1).players[0].coins).toBe(s.players[0].coins + 1);
    s = choose(catalog, option(catalog, s, 1, 0), 0, mine);
    expect(s.pending).toMatchObject({ player: 1 });
    expect((s.pending as { options: string[] }).options).not.toContain(mine);
    s = choose(catalog, s, 1, theirs);
    expect([s.players[0].hand.includes(theirs), s.players[1].hand.includes(mine)]).toEqual([true, true]);
  });
});
