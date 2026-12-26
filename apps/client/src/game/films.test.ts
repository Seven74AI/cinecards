import { describe, expect, it } from 'vitest';
import { PLAYABLE } from './catalog.ts';
import { enoughCards, filmCards, FILMS, filmsLabel, normalizeFilms, searchFilms } from './films.ts';

describe('film choice (story 9.3)', () => {
  it('lists every film by title and counts every playable card', () => {
    expect(FILMS.map((f) => f.title)).toEqual(FILMS.map((f) => f.title).sort((a, b) => a.localeCompare(b, 'fr')));
    expect(filmCards([])).toBe(PLAYABLE.length);
  });
  it('searches without accents or capitals', () => {
    expect(searchFilms('ASTERIX').map((f) => f.set)).toEqual(['asterix']);
  });
  it('refuses a choice too small to play with', () => {
    const small = [...FILMS].sort((a, b) => a.count - b.count)[0]!.set;
    expect(enoughCards([small])).toBe(false);
    expect(normalizeFilms([small])).toBeNull();
  });
  it('drops unknown films; an empty or complete choice means all of them', () => {
    expect(normalizeFilms(['die-hard', 'casper', 'nope'])).toEqual(['casper', 'die-hard']);
    expect(normalizeFilms([])).toBeNull();
    expect(normalizeFilms('die-hard')).toBeNull();
    expect(normalizeFilms(FILMS.map((f) => f.set))).toBeNull();
  });
  it('writes the line of the home screen', () => {
    expect(filmsLabel(null)).toBe(`tous (${FILMS.length}) · ${PLAYABLE.length} cartes`);
    expect(filmsLabel(['casper', 'die-hard'])).toBe(`2 films · ${filmCards(['casper', 'die-hard'])} cartes`);
  });
});
