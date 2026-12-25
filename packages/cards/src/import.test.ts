import type { Card } from './schema.ts';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { importSet, NO_COST_TEXT, slug, tidy, type RawCard, type RawFile, type SetConfig, type SetCorrections, type SetEncoding } from './import.ts';
import { parseSet } from './parse.ts';

const config: SetConfig = { id: 'die-hard', prefix: 'dh', title: 'Die Hard', year: 1988, family: 'Die Hard', sources: ['die-hard'] };

const raw = (over: Partial<RawCard>): RawCard => ({
  file: 'x.jpg',
  name: 'Hans Gruber',
  cost: 9,
  hp: 400,
  atk: 120,
  element: 'bolt',
  family: 'boss',
  border: 'orange',
  footer: 'Carte légendaire',
  note: null,
  abilities: [{ name: 'Yippee-ki-yay', icons: 2, subtitle: null, text: 'Inflige 50 dégâts à "Karl".' }],
  flavor: null,
  uncertain: [],
  ...over,
});
const file = (...cards: RawCard[]): RawFile => ({ folder: 'Die Hard', cards });

describe('import of Root’s paper cards (story 9.1)', () => {
  it('makes ids from the set prefix and the name, without accents, and keeps them unique', () => {
    expect(slug("L'Œil de Sauron (transformé)")).toBe('l-oeil-de-sauron-transforme');
    const { set } = importSet(config, [file(raw({}), raw({ name: 'Hans Gruber' }), raw({ name: 'Théo a.k.a le hacker' }))]);
    expect(set.cards.map((c) => c.id)).toEqual(['dh-hans-gruber', 'dh-hans-gruber-2', 'dh-theo']);
    expect(set.cards[2]!.name).toBe('Théo a.k.a le hacker');
  });

  it('turns straight quotes into French quotes and joins subtitle and text', () => {
    expect(tidy('Si "Charlie"  n’est pas tué')).toBe("Si « Charlie » n'est pas tué");
    const { set } = importSet(config, [file(raw({ abilities: [{ name: 'A', icons: 1, subtitle: 'Vous avez la charge', text: '+70 ATQ.' }] }))]);
    expect(set.cards[0]!.abilities[0]!.text).toBe('Vous avez la charge. +70 ATQ.');
  });

  it('produces a valid set whose untranslated abilities keep the card out of the decks', () => {
    const res = importSet(config, [file(raw({}))]);
    expect(() => parseSet(res.set)).not.toThrow();
    const card = res.set.cards[0]!;
    expect(card).toMatchObject({ rarity: 'legendary', category: 'character', role: 'boss', cost: 9, hp: 400, atk: 120, element: 'bolt', image: null });
    expect(card.abilities[0]).toMatchObject({ kind: 'passive', power: { icon: 'bolt', count: 2 }, effects: [{ op: 'unsupported' }] });
    expect(res.untranslated).toEqual([{ card: 'dh-hans-gruber', name: 'Hans Gruber', file: 'x.jpg', ability: 'Yippee-ki-yay', message: 'Inflige 50 dégâts à « Karl ».' }]);
  });

  it('reads the category from the family box and the rarity from the footer, the border, then the cost', () => {
    const cards = importSet(config, [
      file(
        raw({ name: 'A', family: 'sort', hp: null, atk: null, border: 'red', footer: 'Carte sort', cost: 6 }),
        raw({ name: 'B', family: 'terrain', hp: null, atk: null, border: 'green', footer: 'Carte terrain', cost: null }),
        raw({ name: 'C', family: 'commune', border: 'purple', footer: 'Carte épic' }),
        raw({ name: 'D', family: 'piège', hp: null, atk: null, border: 'red', footer: null, cost: 9 }),
        raw({ name: 'E', family: 'équipement', hp: null, atk: null, border: 'blue', footer: null }),
      ),
    ]).set.cards;
    expect(cards.map((c) => [c.category, c.rarity, c.role])).toEqual([
      ['spell', 'epic', 'sort'],
      ['terrain', 'common', 'terrain'],
      ['character', 'epic', 'commune'],
      ['spell', 'legendary', 'piège'],
      ['equipment', 'rare', 'équipement'],
    ]);
  });

  it('a bold line with no rules text is flavour, and a rule printed above the abilities becomes one', () => {
    const res = importSet(config, [file(raw({ note: 'Se joue face cachée.', abilities: [{ name: 'Tu veux me passer les menottes ?', icons: 0, subtitle: null, text: null }] }))]);
    const [rule, line] = res.set.cards[0]!.abilities;
    expect(rule).toMatchObject({ name: 'Règle de la carte', kind: 'passive', text: 'Se joue face cachée.' });
    expect(line).toMatchObject({ kind: 'flavor', power: { count: 1 } });
    expect(line!.effects).toBeUndefined();
    expect(res.untranslated.map((n) => n.ability)).toEqual(['Règle de la carte']);
  });

  it('a character or spell with no printed cost stays out of the decks; a terrain with none is free', () => {
    const res = importSet(config, [file(raw({ name: 'A', cost: null, abilities: [] }), raw({ name: 'B', cost: null, family: 'terrain', hp: null, atk: null, abilities: [] }))]);
    expect(res.set.cards[0]!.abilities.map((a) => a.text)).toEqual([NO_COST_TEXT]);
    expect(res.set.cards[1]!.abilities).toEqual([]);
    expect(res.untranslated.map((n) => n.card)).toEqual(['dh-a']);
  });

  it('reports what it had to guess: missing stats, unknown icon, stats on a spell', () => {
    const res = importSet(config, [
      file(raw({ name: 'A', atk: null }), raw({ name: 'B', hp: null }), raw({ name: 'C', element: 'green skull' }), raw({ name: 'D', family: 'sort', atk: null })),
    ]);
    expect(() => parseSet(res.set)).not.toThrow();
    expect(res.set.cards.map((c) => [c.hp, c.atk, c.element])).toEqual([[400, 0, 'bolt'], [0, 120, 'bolt'], [400, 120, undefined], [null, null, 'bolt']]);
    expect(res.problems.map((p) => p.card)).toEqual(['dh-a', 'dh-b', 'dh-c', 'dh-d']);
  });

  it('applies the encodings: effects, stats, aliases; and lists encodings that match no card', () => {
    const res = importSet(config, [file(raw({ hp: null, atk: null, family: 'squad', uncertain: ['PV printed "70+70"'] }))], {
      cards: {
        'dh-hans-gruber': { hp: [70, 70], atk: [40, 40], bodies: 2, aliases: ['Hans'], checked: true, abilities: [{ kind: 'onPlay', text: "À l'arrivée : piochez 1 carte.", effects: [{ op: 'draw', count: 1 }] }] },
        'dh-nobody': {},
      },
    });
    expect(() => parseSet(res.set)).not.toThrow();
    expect(res.set.cards[0]).toMatchObject({ hp: [70, 70], atk: [40, 40], bodies: 2, aliases: ['Hans'], category: 'character' });
    expect(res.set.cards[0]!.abilities[0]).toMatchObject({ name: 'Yippee-ki-yay', kind: 'onPlay', effects: [{ op: 'draw', count: 1 }] });
    expect(res.untranslated).toEqual([]);
    expect(res.translated.map((n) => n.message)).toEqual(['À l\'arrivée : piochez 1 carte. → onPlay [{"op":"draw","count":1}]']);
    expect(res.problems).toEqual([]);
    expect(res.uncertain).toEqual([]);
    expect(res.orphans).toEqual(['dh-nobody']);
  });

  it('applies the spelling fixes, keeps the printed name as an alias and lists the fixes that match nothing', () => {
    const cards = [file(raw({ name: 'Le traitre', flavor: 'Ca va', abilities: [{ name: 'Aller !', icons: 1, subtitle: null, text: 'Vise "Karl" qui perds 10 PV.' }] }))];
    const fixes = { 'dh-le-traitre': { 'Le traitre': 'Le traître', 'Ca va': 'Ça va', 'Aller !': 'Allez !', 'Vise « Karl » qui perds 10 PV.': 'Vise « Karl » qui perd 10 PV.', absent: 'x' }, 'dh-nobody': {} };
    const res = importSet(config, cards, undefined, fixes);
    expect(res.set.cards[0]).toMatchObject({ id: 'dh-le-traitre', name: 'Le traître', aliases: ['Le traitre'], flavor: 'Ça va', abilities: [{ name: 'Allez !', text: 'Vise « Karl » qui perd 10 PV.' }] });
    expect(res.unusedCorrections).toEqual(['dh-le-traitre: absent', 'dh-nobody: (no such card)']);
  });
});

describe("Root's 420 cards (content/import)", () => {
  const dir = (p: string) => fileURLToPath(new URL(`../../../content/${p}`, import.meta.url));
  const json = <T>(p: string) => JSON.parse(readFileSync(dir(p), 'utf8')) as T;
  const configs = json<{ sets: SetConfig[] }>('import/sets.json').sets;
  const results = configs.map((c) =>
    importSet(
      c,
      c.sources.map((s) => json<RawFile>(`import/root/${s}.json`)),
      existsSync(dir(`import/encodings/${c.id}.json`)) ? json<SetEncoding>(`import/encodings/${c.id}.json`) : undefined,
      existsSync(dir(`import/corrections/${c.id}.json`)) ? json<SetCorrections>(`import/corrections/${c.id}.json`) : undefined,
      json<Record<string, string[]>>('tags.json'),
    ),
  );

  it('every transcription file belongs to one set, with its own id prefix', () => {
    const sources = configs.flatMap((c) => c.sources.map((s) => `${s}.json`)).sort();
    expect(sources).toEqual(readdirSync(dir('import/root')).filter((f) => f.endsWith('.json')).sort());
    expect(new Set(configs.map((c) => c.prefix)).size).toBe(configs.length);
    for (const c of configs) expect(['mx', 'hg', 'hs', 'wc'], c.id).not.toContain(c.prefix);
  });

  it('imports 420 valid cards, and no encoding or spelling fix is left without its card', () => {
    for (const r of results) expect(() => parseSet(r.set, r.set.id)).not.toThrow();
    expect(results.reduce((n, r) => n + r.set.cards.length, 0)).toBe(420);
    expect(results.flatMap((r) => r.orphans)).toEqual([]);
    expect(results.flatMap((r) => r.unusedCorrections)).toEqual([]);
  });

  it('every card named in content/tags.json exists and carries its words, in the original sets too (story 15.9)', () => {
    const tags = json<Record<string, string[]>>('tags.json');
    const cards = new Map([...results.flatMap((r) => r.set.cards), ...['matrix', 'holy-grail', 'hot-shots', 'white-chicks'].flatMap((id) => json<{ cards: Card[] }>(`sets/${id}.json`).cards)].map((c) => [c.id, c]));
    for (const [tag, ids] of Object.entries(tags)) for (const id of ids) expect(cards.get(id)?.tags, `${tag}: ${id}`).toContain(tag);
  });

  it('content/sets holds exactly what the import produces (run `pnpm import:cards` after changing content/import)', () => {
    for (const r of results) expect(json(`sets/${r.set.id}.json`), r.set.id).toEqual(JSON.parse(JSON.stringify(r.set)));
  });

  it('every imported card has its illustration, cut from its scan, of at most 60 KB (story 9.2, `pnpm import:art`)', () => {
    for (const r of results) {
      expect(Object.keys(r.scans).sort(), r.set.id).toEqual(r.set.cards.map((c) => c.id).sort());
      for (const c of r.set.cards) {
        const art = dir(`art/${r.set.id}/${c.id}.webp`);
        expect(existsSync(art), art).toBe(true);
        expect(statSync(art).size, art).toBeLessThanOrEqual(60 * 1024);
      }
    }
  });
});
