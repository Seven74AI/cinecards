import type { Catalog } from './types.ts';
import { playableCardIds } from './support.ts';

/** Fewer cards than this and the piles run out before a duel ends (story 9.3, GDD [ASSUMPTION]). */
export const MIN_FILM_CARDS = 40;

/** The playable cards of the chosen films (story 9.3), or null when the choice is empty, unknown or too small to play with. */
export function filmCardIds(catalog: Catalog, films: unknown): string[] | null {
  if (!Array.isArray(films) || !films.length) return null;
  const chosen = new Set(films);
  const ids = playableCardIds(catalog).filter((id) => chosen.has(catalog.get(id)!.set));
  return ids.length >= MIN_FILM_CARDS ? ids : null;
}

/** The known films of a choice, in a stable order and without repeats. */
export function knownFilms(catalog: Catalog, films: unknown): string[] {
  if (!Array.isArray(films)) return [];
  const known = new Set([...catalog.values()].map((c) => c.set));
  return [...known].filter((set) => films.includes(set)).sort();
}
