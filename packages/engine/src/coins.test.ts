import { describe, expect, it } from 'vitest';
import { apply, costToPlay } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import type { Card } from '@cinecards/cards';
import type { Action, Catalog, GameState } from './types.ts';

/** Story 15.5: coins taken, income changed, caps raised, costs changed, abilities that cost coins. */

const ab = (kind: string, effects: unknown[], name = 'a') => ({ name, kind, text: '', power: { icon: 'bolt', count: 1 }, effects }) as unknown as Card['abilities'][number];
const sp = (id: string, effects: unknown[], cost = 0) => ({ ...spell(id, cost), abilities: [ab('active', effects)] }) as Card;
function ok(catalog: Catalog, state: GameState, action: Action) {
  const r = apply(catalog, state, action);
  if (!r.ok) throw new Error(r.error.code);
  return r;
}
const play = (catalog: Catalog, state: GameState, cardId: string) => ok(catalog, state, { type: 'playCard', player: 0, iid: put(state, cardId, 0, 'hand') });
const deck = Array.from({ length: 12 }, (_, i) => char(`f${i}`, 1, 50, 10));

describe('15.5 coins', () => {
  it('stealCoins takes what the opponent has; setCoins lowers a stock', () => {
    const { catalog, state } = setup([sp('steal', [{ op: 'stealCoins', amount: 5 }]), sp('one', [{ op: 'setCoins', amount: 1 }]), ...deck]);
    state.players[0].coins = 8;
    state.players[1].coins = 3;
    const r = play(catalog, state, 'steal');
    expect([r.state.players[0].coins, r.state.players[1].coins]).toEqual([11, 0]);
    expect(r.events).toContainEqual({ type: 'coinsLost', player: 1, amount: 3, to: 0 });
    r.state.players[1].coins = 7;
    const r2 = play(catalog, r.state, 'one');
    expect(r2.state.players[1].coins).toBe(1);
    // the stolen surplus over the cap of 10 is lost at the end of the turn
    expect(ok(catalog, r2.state, { type: 'endTurn', player: 0 }).state.players[0].coins).toBe(10);
  });

  it('nextIncome: extra coins, a ceiling, and coins handed over at the start of the next turn', () => {
    const { catalog, state } = setup([sp('plus', [{ op: 'nextIncome', add: 3 }]), sp('max', [{ op: 'nextIncome', who: 'opponent', max: 5 }, { op: 'nextIncome', who: 'opponent', give: 2 }]), ...deck]);
    state.players[0].coins = 4;
    state.players[1].coins = 9;
    state.players[0].turnNumber = 5;
    state.players[1].turnNumber = 5;
    let r = play(catalog, state, 'plus');
    r = play(catalog, r.state, 'max');
    r = ok(catalog, r.state, { type: 'endTurn', player: 0 });
    // 9 + 6 income capped at 10, then ceiling 5, then 2 handed over
    expect([r.state.players[1].coins, r.state.players[0].coins]).toEqual([3, 6]);
    r = ok(catalog, r.state, { type: 'endTurn', player: 1 });
    expect(r.state.players[0].coins).toBe(13); // 6 + 6 capped at 10, + 3 for this turn
  });

  it('raiseCap raises a stock cap for good or for some turns', () => {
    const { catalog, state } = setup([sp('cap', [{ op: 'raiseCap', amount: 2, who: 'both' }]), sp('temp', [{ op: 'raiseCap', amount: 5, turns: 1 }]), ...deck]);
    state.players[0].turnNumber = 8;
    state.players[1].turnNumber = 8;
    state.players[0].coins = 10;
    let r = play(catalog, state, 'cap');
    r = play(catalog, r.state, 'temp');
    expect([r.state.players[0].coinCap, r.state.players[1].coinCap]).toEqual([17, 12]);
    r = ok(catalog, ok(catalog, r.state, { type: 'endTurn', player: 0 }).state, { type: 'endTurn', player: 1 });
    expect([r.state.players[0].coins, r.state.players[0].coinCap]).toEqual([12, 12]);
  });
});

describe('15.5 costs', () => {
  it('costMod on the table, costChange for a turn, discountNext, free cards under a cost', () => {
    const zorg = char('zorg', 1, 100, 10, { abilities: [ab('passive', [{ op: 'costMod', who: 'enemies', multiplier: 3 }])] });
    const { catalog, state } = setup([zorg, sp('dear', [{ op: 'costChange', add: 2 }]), sp('cheap', [{ op: 'discountNext', amount: 2 }]), sp('free', [{ op: 'playFree', maxCost: 3 }]), char('three', 3, 50, 10), char('five', 5, 50, 10), ...deck]);
    const three = put(state, 'three', 0, 'hand');
    const five = put(state, 'five', 0, 'hand');
    const theirs = put(state, 'five', 1, 'hand');
    put(state, 'zorg', 0, 'characters', 0);
    state.players[0].coins = 10;
    expect(costToPlay(catalog, state, 1, theirs)).toBe(15);
    let r = play(catalog, state, 'dear');
    expect(costToPlay(catalog, r.state, 1, theirs)).toBe(17);
    r = play(catalog, r.state, 'cheap');
    expect([costToPlay(catalog, r.state, 0, three), costToPlay(catalog, r.state, 0, five)]).toEqual([1, 3]);
    r = ok(catalog, r.state, { type: 'playCard', player: 0, iid: five });
    expect(r.state.players[0].coins).toBe(7);
    expect(costToPlay(catalog, r.state, 0, three)).toBe(3); // the discount was for one card
    r = play(catalog, r.state, 'free');
    expect(costToPlay(catalog, r.state, 0, three)).toBe(0);
    r = ok(catalog, ok(catalog, r.state, { type: 'endTurn', player: 0 }).state, { type: 'endTurn', player: 1 });
    expect(costToPlay(catalog, r.state, 0, three)).toBe(3);
    expect(costToPlay(catalog, r.state, 1, theirs)).toBe(15); // the +2 lasted one of their turns
  });

  it('an ability with a `cost` marker is refused without the coins and paid when used', () => {
    const yo = char('yo', 1, 100, 10, { abilities: [ab('active', [{ op: 'cost', coins: 6 }, { op: 'damage', target: 'allEnemies', amount: 50 }])] });
    const { catalog, state } = setup([yo, ...deck]);
    const y = put(state, 'yo', 0, 'characters', 0);
    const foe = put(state, 'f0', 1, 'characters', 0);
    state.players[0].coins = 5;
    expect(apply(catalog, state, { type: 'useAbility', player: 0, iid: y, ability: 0 })).toMatchObject({ ok: false, error: { code: 'NOT_ENOUGH_COINS' } });
    state.players[0].coins = 8;
    const r = ok(catalog, state, { type: 'useAbility', player: 0, iid: y, ability: 0 });
    expect(r.state.players[0].coins).toBe(2);
    expect(r.state.players[1].graveyard).toContain(foe);
  });
});
