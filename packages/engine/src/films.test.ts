import { describe, expect, it } from 'vitest';
import { createGame, filmCardIds, knownFilms, playableCardIds } from './index.ts';
import { ALL } from './scenario.ts';

/** Story 9.3: a duel with the cards of some films only. */
describe('9.3 films of the deck', () => {
  const sizes = new Map<string, number>();
  for (const id of playableCardIds(ALL)) sizes.set(ALL.get(id)!.set, (sizes.get(ALL.get(id)!.set) ?? 0) + 1);
  const big = [...sizes].sort((a, b) => b[1] - a[1]).map(([s]) => s);

  it.each(['shared', 'randomSplit'] as const)('%s: the deck holds the cards of the chosen films and no other', (mode) => {
    const films = big.slice(0, 2);
    const cardIds = filmCardIds(ALL, films)!;
    const { state } = createGame(ALL, { seed: 4, mode, cardIds });
    const used = Object.values(state.instances).map((i) => i.cardId);
    expect(new Set(used.map((id) => ALL.get(id)!.set))).toEqual(new Set(films));
    expect(used.length).toBe(films.reduce((n, s) => n + sizes.get(s)!, 0));
  });

  it('refuses an empty, unknown or too small choice', () => {
    for (const films of [undefined, [], ['nope'], [big.at(-1)], 'die-hard', [{}]]) expect(filmCardIds(ALL, films)).toBeNull();
  });

  it('keeps the known films, once each', () => {
    expect(knownFilms(ALL, [big[0], 'nope', big[0], 3])).toEqual([big[0]]);
    expect(knownFilms(ALL, 'x')).toEqual([]);
  });
});
