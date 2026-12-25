import { describe, expect, it } from 'vitest';
import { apply } from './index.ts';
import { char, put, setup, spell } from './test-utils.ts';
import type { Card } from '@cinecards/cards';
import type { Action, Catalog, GameState } from './types.ts';

/** Story 15.2: effects on hands, piles and graveyards. */

const ab = (kind: string, effects: unknown[], name = 'a') => ({ name, kind, text: '', power: { icon: 'bolt', count: 1 }, effects }) as unknown as Card['abilities'][number];
const sp = (id: string, effects: unknown[]) => ({ ...spell(id, 0), abilities: [ab('active', effects)] }) as Card;
function ok(catalog: Catalog, state: GameState, action: Action) {
  const r = apply(catalog, state, action);
  if (!r.ok) throw new Error(r.error.code);
  return r;
}
const fill = Array.from({ length: 12 }, (_, i) => char(`f${i}`, 1, 50, 10));
const iidOf = (s: GameState, cardId: string) => Object.values(s.instances).find((i) => i.cardId === cardId)!.iid;
/** Moves a card from the shared pile to a graveyard. */
function bury(s: GameState, cardId: string, player: 0 | 1) {
  const iid = iidOf(s, cardId);
  s.sharedDeck = s.sharedDeck.filter((x) => x !== iid);
  s.instances[iid]!.owner = player;
  s.players[player].graveyard.push(iid);
  return iid;
}
const play = (catalog: Catalog, state: GameState, cardId: string) => ok(catalog, state, { type: 'playCard', player: 0, iid: put(state, cardId, 0, 'hand') });

describe('15.2 hands', () => {
  it('stealFromHand takes random cards from the opponent hand, and stops when it is empty', () => {
    const { catalog, state } = setup([sp('steal', [{ op: 'stealFromHand', count: 3 }]), ...fill]);
    const a = put(state, 'f0', 1, 'hand');
    const b = put(state, 'f1', 1, 'hand');
    const r = play(catalog, state, 'steal');
    expect(r.state.players[1].hand).toEqual([]);
    expect([...r.state.players[0].hand].sort()).toEqual([a, b].sort());
    expect(r.state.instances[a]!.owner).toBe(0);
    expect(r.events.filter((e) => e.type === 'cardTaken')).toHaveLength(2);
  });

  it('lookAtHand shows the opponent hand; the picked card comes to my hand, the rest stays', () => {
    const { catalog, state } = setup([sp('look', [{ op: 'lookAtHand', pick: 1 }]), ...fill]);
    const a = put(state, 'f0', 1, 'hand');
    const b = put(state, 'f1', 1, 'hand');
    const r = play(catalog, state, 'look');
    expect(r.state.pending).toMatchObject({ kind: 'pick', player: 0, options: [a, b], count: 1, min: 0, from: 'enemyHand' });
    const r2 = ok(catalog, r.state, { type: 'choose', player: 0, picks: [b] });
    expect(r2.state.players[0].hand).toEqual([b]);
    expect(r2.state.players[1].hand).toEqual([a]);
    expect(r2.events).toContainEqual({ type: 'cardTaken', player: 0, from: 1, iid: b, zone: 'hand' });
  });

  it('lookAtHand without `pick` only shows: the prompt closes with no card taken', () => {
    const { catalog, state } = setup([sp('look', [{ op: 'lookAtHand' }]), ...fill]);
    const a = put(state, 'f0', 1, 'hand');
    const r = play(catalog, state, 'look');
    expect(r.state.pending).toMatchObject({ kind: 'pick', count: 0, options: [a] });
    expect(apply(catalog, r.state, { type: 'choose', player: 0, picks: [a] }).ok).toBe(false);
    const r2 = ok(catalog, r.state, { type: 'choose', player: 0, picks: [] });
    expect(r2.state.pending).toBeNull();
    expect(r2.state.players[1].hand).toEqual([a]);
  });

  it('swapHands exchanges the two hands and their owners', () => {
    const { catalog, state } = setup([sp('swap', [{ op: 'swapHands' }]), ...fill]);
    const mine = put(state, 'f0', 0, 'hand');
    const theirs = put(state, 'f1', 1, 'hand');
    const r = play(catalog, state, 'swap');
    expect(r.state.players[0].hand).toEqual([theirs]);
    expect(r.state.players[1].hand).toEqual([mine]);
    expect(r.state.instances[mine]!.owner).toBe(1);
  });

  it('draw with overLimit goes past the 10-card hand', () => {
    const { catalog, state } = setup([sp('jerry', [{ op: 'draw', count: 3, overLimit: true }]), sp('plain', [{ op: 'draw', count: 1 }]), ...fill, ...Array.from({ length: 8 }, (_, i) => char(`g${i}`, 1, 50, 10))]);
    for (let i = 0; i < 10; i++) put(state, `f${i}`, 0, 'hand');
    const r = play(catalog, state, 'jerry');
    expect(r.state.players[0].hand).toHaveLength(13);
    const r2 = play(catalog, r.state, 'plain');
    expect(r2.state.players[0].hand).toHaveLength(13);
    expect(r2.events.some((e) => e.type === 'cardBurned')).toBe(true);
  });
});

describe('15.2 piles', () => {
  it('swapDecks exchanges own piles, and does nothing with the shared pile', () => {
    const { catalog, state } = setup([sp('swap', [{ op: 'swapDecks' }]), ...fill]);
    const before = [...state.sharedDeck];
    const r = play(catalog, state, 'swap');
    expect(r.state.sharedDeck).toEqual(before.filter((x) => x !== iidOf(state, 'swap')));
    expect(r.events.some((e) => e.type === 'decksSwapped')).toBe(false);

    const s2 = setup([sp('swap', [{ op: 'swapDecks' }]), ...fill]).state;
    s2.mode = 'constructed';
    const hand = put(s2, 'swap', 0, 'hand');
    s2.players[0].deck = [iidOf(s2, 'f0')];
    s2.players[1].deck = [iidOf(s2, 'f1'), iidOf(s2, 'f2')];
    const r2 = ok(catalog, s2, { type: 'playCard', player: 0, iid: hand });
    expect(r2.state.players[0].deck).toEqual([iidOf(s2, 'f1'), iidOf(s2, 'f2')]);
    expect(r2.state.instances[iidOf(s2, 'f1')]!.owner).toBe(0);
    expect(r2.state.players[1].deck).toEqual([iidOf(s2, 'f0')]);
  });

  it('giveTop hands the top card of my pile to the opponent', () => {
    const { catalog, state } = setup([sp('give', [{ op: 'giveTop' }]), ...fill]);
    const hand = put(state, 'give', 0, 'hand');
    const top = state.sharedDeck[0]!;
    const r = ok(catalog, state, { type: 'playCard', player: 0, iid: hand });
    expect(r.state.players[1].hand).toEqual([top]);
    expect(r.state.instances[top]!.owner).toBe(1);
    expect(r.events).toContainEqual({ type: 'cardTaken', player: 1, from: 0, iid: top, zone: 'deck' });
  });

  it('playTop puts the top card into play for free: a character lands with its arrival effect, a spell resolves', () => {
    const arriving = char('arriving', 9, 80, 20, { abilities: [ab('onPlay', [{ op: 'draw', count: 1 }])] });
    const { catalog, state } = setup([sp('top', [{ op: 'playTop' }]), arriving, sp('boom', [{ op: 'damage', target: 'allEnemies', amount: 30 }]), ...fill]);
    const foe = put(state, 'f0', 1, 'characters');
    state.sharedDeck = [iidOf(state, 'arriving'), ...state.sharedDeck.filter((x) => x !== iidOf(state, 'arriving'))];
    state.players[0].coins = 0;
    const r = play(catalog, state, 'top');
    expect(r.state.players[0].characters[0]).toBe(iidOf(state, 'arriving'));
    expect(r.state.players[0].hand).toHaveLength(1); // its onPlay drew a card
    expect(r.events).toContainEqual(expect.objectContaining({ type: 'cardPlayed', cardId: 'arriving', cost: 0 }));

    const s2 = r.state;
    s2.sharedDeck = [iidOf(s2, 'boom'), ...s2.sharedDeck.filter((x) => x !== iidOf(s2, 'boom'))];
    const again = iidOf(s2, 'top');
    s2.players[0].graveyard = s2.players[0].graveyard.filter((x) => x !== again);
    s2.players[0].hand.push(again);
    const r2 = ok(catalog, s2, { type: 'playCard', player: 0, iid: again });
    expect(r2.state.instances[foe]!.damage).toBe(30);
    expect(r2.state.players[0].graveyard).toContain(iidOf(s2, 'boom'));
  });

  it('playTop with `character` skips to the first character of the pile; with a full table the card goes to my hand', () => {
    const { catalog, state } = setup([sp('top', [{ op: 'playTop', character: true }]), sp('other', [{ op: 'none' }]), ...fill]);
    const first = iidOf(state, 'f3');
    state.sharedDeck = [iidOf(state, 'other'), first, ...state.sharedDeck.filter((x) => x !== iidOf(state, 'other') && x !== first)];
    const r = play(catalog, state, 'top');
    expect(r.state.players[0].characters[0]).toBe(first);
    expect(r.state.sharedDeck[0]).toBe(iidOf(state, 'other'));

    const full = setup([sp('top', [{ op: 'playTop', character: true }]), ...fill]).state;
    for (let i = 0; i < 10; i++) put(full, `f${i}`, 0, 'characters', i);
    const next = full.sharedDeck.find((x) => full.instances[x]!.cardId.startsWith('f'))!;
    const r2 = ok(catalog, full, { type: 'playCard', player: 0, iid: put(full, 'top', 0, 'hand') });
    expect(r2.state.players[0].hand).toEqual([next]);
  });
});

describe('15.2 named cards and graveyards', () => {
  it('fetch brings a named card to my hand from the allowed zones only', () => {
    const cards = [sp('fetch', [{ op: 'fetch', ids: ['f0', 'f1', 'f2', 'f3'], zones: ['deck', 'anyGraveyard', 'enemyHand'] }]), ...fill];
    const { catalog, state } = setup(cards);
    const inPile = iidOf(state, 'f0');
    const buried = bury(state, 'f1', 1);
    const held = put(state, 'f2', 1, 'hand');
    const onTable = put(state, 'f3', 1, 'characters');
    const r = play(catalog, state, 'fetch');
    expect([...r.state.players[0].hand].sort()).toEqual([inPile, buried, held].sort());
    expect(r.state.sharedDeck).not.toContain(inPile);
    expect(r.state.players[1].characters[0]).toBe(onTable); // "enemyBoard" was not listed
    expect(r.state.instances[buried]!.owner).toBe(0);
  });

  it('revive brings the last buried characters back on my table, without their arrival effects', () => {
    const loud = char('loud', 3, 60, 20, { abilities: [ab('onPlay', [{ op: 'draw', count: 2 }])] });
    const { catalog, state } = setup([sp('rev', [{ op: 'revive', count: 2 }]), loud, sp('old', [{ op: 'none' }]), ...fill]);
    const first = bury(state, 'f0', 0);
    const l = bury(state, 'loud', 0);
    bury(state, 'old', 0); // a spell is never put on the table
    state.instances[l]!.damage = 40;
    const r = play(catalog, state, 'rev');
    expect(r.state.players[0].characters.filter(Boolean).sort()).toEqual([first, l].sort());
    expect(r.state.instances[l]!.damage).toBe(0);
    expect(r.state.players[0].hand).toEqual([]);
    expect(r.events.filter((e) => e.type === 'summoned')).toHaveLength(2);
  });

  it('revive with a filter, from both graveyards, to my hand', () => {
    const big = char('big', 8, 300, 90);
    const { catalog, state } = setup([sp('rev', [{ op: 'revive', count: 2, from: 'anyGraveyard', to: 'hand', filter: { minCost: 8 } }]), big, char('big2', 9, 300, 90), ...fill]);
    const a = bury(state, 'big', 1);
    const b = bury(state, 'big2', 0);
    bury(state, 'f0', 0);
    const r = play(catalog, state, 'rev');
    expect([...r.state.players[0].hand].sort()).toEqual([a, b].sort());
    expect(r.state.players[0].graveyard.map((x) => r.state.instances[x]!.cardId)).toEqual(['f0', 'rev']);
  });

  it('revive with `order: "chosen"` asks which card; the choice lands on the table', () => {
    const { catalog, state } = setup([sp('rev', [{ op: 'revive', order: 'chosen', from: 'anyGraveyard' }]), ...fill]);
    const mine = bury(state, 'f0', 0);
    const theirs = bury(state, 'f1', 1);
    const r = play(catalog, state, 'rev');
    expect(r.state.pending).toMatchObject({ kind: 'pick', count: 1, options: [theirs, mine], to: 'board' });
    const r2 = ok(catalog, r.state, { type: 'choose', player: 0, picks: [theirs] });
    expect(r2.state.players[0].characters[0]).toBe(theirs);
    expect(r2.state.instances[theirs]!.owner).toBe(0);
    expect(r2.state.players[1].graveyard).toEqual([]);
    expect(r2.state.players[0].graveyard).toContain(mine);
  });
});

describe('15.2 draws', () => {
  it('draw with `fill` tops the hand up to 10; lockDraw makes the opponent skip the next start-of-turn draw only', () => {
    const { catalog, state } = setup([sp('fill', [{ op: 'draw', fill: true }]), sp('lock', [{ op: 'lockDraw' }]), ...fill, ...Array.from({ length: 20 }, (_, i) => char(`g${i}`, 1, 50, 10))]);
    put(state, 'f0', 0, 'hand');
    const r = play(catalog, state, 'fill');
    expect(r.state.players[0].hand).toHaveLength(10);
    const r2 = play(catalog, r.state, 'lock');
    const r3 = ok(catalog, r2.state, { type: 'endTurn', player: 0 });
    expect(r3.state.active).toBe(1);
    expect(r3.state.players[1].hand).toHaveLength(0);
    const r4 = ok(catalog, ok(catalog, r3.state, { type: 'endTurn', player: 1 }).state, { type: 'endTurn', player: 0 });
    expect(r4.state.players[1].hand).toHaveLength(1);
  });
});
