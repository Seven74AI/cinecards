import type { Card } from '@cinecards/cards';
import { MIN_FILM_CARDS } from '@cinecards/engine';
import { filmList, plural, type FilmEntry } from '../decks/filters.ts';
import { CATALOG, PLAYABLE, SET_TITLES } from './catalog.ts';

/** Story 9.3: the films of a game. `null` everywhere means "all of them". */
const CARDS: Card[] = PLAYABLE.map((id) => CATALOG.get(id)!);

/** Every film with playable cards, by title. */
export const FILMS: FilmEntry[] = filmList(CARDS, SET_TITLES).sort((a, b) => a.title.localeCompare(b.title, 'fr'));

/** Films whose title contains `query`, by title. */
export const searchFilms = (query: string): FilmEntry[] => filmList(CARDS, SET_TITLES, query).sort((a, b) => a.title.localeCompare(b.title, 'fr'));

/** Number of cards of a choice; an empty choice counts every card. */
export const filmCards = (sets: readonly string[]): number => FILMS.reduce((n, f) => n + (!sets.length || sets.includes(f.set) ? f.count : 0), 0);

export const enoughCards = (sets: readonly string[]): boolean => filmCards(sets) >= MIN_FILM_CARDS;

/** Known films only; null when nothing is chosen, everything is, or the choice is too small to play with. */
export function normalizeFilms(sets: unknown): string[] | null {
  if (!Array.isArray(sets)) return null;
  const known = FILMS.filter((f) => sets.includes(f.set)).map((f) => f.set);
  return known.length && known.length < FILMS.length && enoughCards(known) ? known : null;
}

/** "tous (39) · 468 cartes" or "3 films · 67 cartes". */
export const filmsLabel = (sets: string[] | null): string =>
  `${sets ? plural(sets.length, 'film') : `tous (${FILMS.length})`} · ${plural(filmCards(sets ?? []), 'carte')}`;

const KEY = 'cinecards.films';

/** The last choice made on this device; storage may be blocked. */
export function lastFilms(): string[] | null {
  try {
    return normalizeFilms(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return null;
  }
}

export function rememberFilms(sets: string[] | null) {
  try {
    if (sets) localStorage.setItem(KEY, JSON.stringify(sets));
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode: not remembered */
  }
}
