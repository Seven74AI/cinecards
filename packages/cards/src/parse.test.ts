import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { CardDataError, parseSet } from './parse.ts';
import { loadSetsFromDir } from './node.ts';

const CONTENT = fileURLToPath(new URL('../../../content/sets', import.meta.url));

describe('card data', () => {
  it('loads the 51 MVP cards with unique ids', () => {
    const { sets, catalog } = loadSetsFromDir(CONTENT);
    const mvp = ['holy-grail', 'hot-shots', 'matrix', 'white-chicks'];
    expect(sets.map((s) => s.id)).toEqual(expect.arrayContaining(mvp));
    expect([...catalog.values()].filter((c) => mvp.includes(c.set))).toHaveLength(51);
    expect(catalog.size).toBe(sets.reduce((n, s) => n + s.cards.length, 0));
  });

  it('accepts multi-body characters (Sentinelles)', () => {
    const { catalog } = loadSetsFromDir(CONTENT);
    expect(catalog.get('mx-sentinels')?.hp).toEqual([100, 100, 100]);
  });

  it('gives every card, of every category, a rarity from common to legendary (story 11.7)', () => {
    const { catalog } = loadSetsFromDir(CONTENT);
    const rarities = new Set([...catalog.values()].map((c) => c.rarity));
    expect([...rarities].sort()).toEqual(['common', 'epic', 'legendary', 'rare']);
    for (const cat of ['spell', 'equipment', 'terrain'] as const) expect([...catalog.values()].some((c) => c.category === cat)).toBe(true);
  });

  it('refuses the old "spell" / "terrain" rarity values', () => {
    const old = { id: 'x', title: 'X', year: 2000, family: 'X', cards: [{ id: 'xx-old', set: 'x', name: 'Old', rarity: 'spell', category: 'spell', role: 'sort', cost: 1, hp: null, atk: null, abilities: [], image: null }] };
    expect(() => parseSet(old, 'old.json')).toThrow(CardDataError);
  });

  it('names the file, card and field of an invalid card', () => {
    const bad = { id: 'x', title: 'X', year: 2000, family: 'X', cards: [{ id: 'xx-bad', set: 'x', name: 'Bad', rarity: 'mythic', category: 'character', role: 'guerrier', cost: 1, hp: 10, atk: 10, abilities: [], image: null }] };
    try {
      parseSet(bad, 'bad.json');
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(CardDataError);
      const err = e as CardDataError;
      expect(err.file).toBe('bad.json');
      expect(err.issues[0]).toMatchObject({ card: 'xx-bad', path: 'rarity' });
    }
  });
});
