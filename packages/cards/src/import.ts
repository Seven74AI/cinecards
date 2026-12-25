import type { Ability, Card, CardSet, Category, Effect, PowerIcon, Rarity, TriggerFilter } from './schema.ts';

/**
 * Import of Root's paper cards (story 9.1). Pure functions: transcription + set description + encodings → card set.
 *
 * - `content/import/root/*.json` holds the transcription of the scans, exactly as printed (`RawFile`).
 * - `content/import/sets.json` says which transcription files make which set (`SetConfig`).
 * - `content/import/encodings/<set>.json` holds what a person adds on top: effects, fixed stats, aliases (`SetEncoding`).
 * - `content/import/corrections/<set>.json` holds the spelling fixes, printed text → corrected text (`SetCorrections`).
 * The CLI (`scripts/import-cards.mjs`) reads them, calls `importSet` and writes `content/sets/<set>.json`.
 */

export interface RawAbility {
  name: string | null;
  icons: number;
  subtitle: string | null;
  text: string | null;
}

export interface RawCard {
  file: string;
  name: string;
  cost: number | null;
  hp: number | null;
  atk: number | null;
  element: string | null;
  family: string | null;
  border: string | null;
  footer: string | null;
  note: string | null;
  abilities: RawAbility[];
  flavor: string | null;
  uncertain: string[];
}

export interface RawFile {
  folder: string;
  cards: RawCard[];
}

export interface SetConfig {
  id: string;
  /** Two letters, start of every card id of the set ("dh" → "dh-hans-gruber"). */
  prefix: string;
  title: string;
  year: number;
  family: string;
  /** Transcription files (without ".json"), in order. */
  sources: string[];
}

/** What an encoder may set on an ability; anything left out keeps the imported value. */
export interface AbilityEncoding {
  name?: string;
  kind?: string;
  text?: string;
  filter?: TriggerFilter;
  effects?: Effect[];
  /** Other rules of the same printed ability, each with its own trigger. */
  also?: Ability['also'];
}

/** What an encoder may set on a card. `abilities[i]` encodes the i-th printed ability of the transcription (`null` = leave as imported). */
export interface CardEncoding {
  name?: string;
  aliases?: string[];
  rarity?: Rarity;
  category?: Category;
  role?: string;
  cost?: number | null;
  hp?: Card['hp'];
  atk?: Card['atk'];
  element?: PowerIcon;
  bodies?: number;
  choice?: 'exclusive';
  flavor?: string;
  abilities?: (AbilityEncoding | null)[];
  /** Encodes the rule printed above the abilities (the transcription's `note`), shown as « Règle de la carte ». */
  note?: AbilityEncoding;
  /** Encodes the generated rule of a card with no cost (see NO_COST_TEXT), e.g. `{ "kind": "flavor" }` once another card summons it. */
  arrival?: AbilityEncoding;
  /** Abilities to add after the printed ones (a rule the scan prints as flavour, for instance). */
  extra?: Ability[];
  /** Readings checked against the scan by a person: silences the transcriber's doubts in the report. */
  checked?: boolean;
}

export interface SetEncoding {
  /** Quoted texts of this set's cards that name no card (a world, a role, a movie line): not linked, not reported. */
  notACard?: string[];
  cards: Record<string, CardEncoding>;
}

/**
 * Spelling fixes of a set: card id → printed text (after `tidy`) → corrected text. Applies to the card's name, role,
 * ability names, rules texts and flavour, on an exact match, so the transcription stays as printed and each fix can be reviewed.
 */
export type SetCorrections = Record<string, Record<string, string>>;

export interface ImportNote {
  card: string;
  name: string;
  file: string;
  ability?: string;
  message: string;
}

export interface ImportResult {
  set: CardSet;
  /** Abilities with a rules text and no encoded effects: the card stays out of the decks until they are encoded. */
  untranslated: ImportNote[];
  /** Data the importer had to guess or could not map (missing stat, unknown icon…). */
  problems: ImportNote[];
  /** Doubts raised by the transcriber, to check against the scan. */
  uncertain: ImportNote[];
  /** Encodings that name a card id the set does not have. */
  orphans: string[];
  /** Spelling fixes whose printed text is nowhere on the card (or whose card does not exist): "card id: text". */
  unusedCorrections: string[];
  /** Abilities that got their effects from the encoding file, for review. */
  translated: ImportNote[];
  /** Card id → the scan it was transcribed from ("Willow/Airk.jpg"), for the illustration tool (story 9.2). */
  scans: Record<string, string>;
}

export const UNTRANSLATED_NOTE = 'À traduire';
export const NO_COST_TEXT = "Carte sans coût : elle ne se joue pas depuis la main, une autre carte la fait arriver.";

const ELEMENTS: Record<string, PowerIcon> = {
  bolt: 'bolt',
  star: 'star',
  fist: 'fist',
  eye: 'eye',
  leaf: 'leaf',
  'red flame': 'flame',
  flame: 'flame',
  'blue drop': 'drop',
  drop: 'drop',
};

const RARITY_BY_BORDER: Record<string, Rarity> = { orange: 'legendary', purple: 'epic', blue: 'rare', grey: 'common', gray: 'common' };

export function slug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Typography only: French quotes around quoted names, real apostrophes kept straight, single spaces. */
export function tidy(text: string): string {
  return text
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/"\s*([^"]+?)\s*"/g, '« $1 »')
    .replace(/\s+/g, ' ')
    .trim();
}

function rarityOf(raw: RawCard): Rarity {
  const footer = (raw.footer ?? '').toLowerCase();
  if (/l[ée]gendaire/.test(footer)) return 'legendary';
  if (/[ée]pi(c|que)/.test(footer)) return 'epic';
  if (/rare/.test(footer)) return 'rare';
  if (/commune/.test(footer)) return 'common';
  const byBorder = RARITY_BY_BORDER[(raw.border ?? '').toLowerCase()];
  if (byBorder) return byBorder;
  // spells, terrains, transformed cards: no rarity printed; the GDD's cost curve decides (commune 1-3, rare 4-5, épique 6-8, légendaire 9+)
  const cost = raw.cost ?? 0;
  return cost >= 9 ? 'legendary' : cost >= 6 ? 'epic' : cost >= 4 ? 'rare' : 'common';
}

function categoryOf(raw: RawCard): Category {
  const family = (raw.family ?? '').toLowerCase();
  if (/^sorts?$|pi[èe]ge|fusion/.test(family)) return 'spell';
  if (/^terrains?$/.test(family)) return 'terrain';
  if (/[ée]quipement/.test(family)) return 'equipment';
  return family || raw.hp !== null || raw.atk !== null ? 'character' : 'spell';
}

function abilityOf(raw: RawAbility, icon: PowerIcon, category: Category): Ability {
  const body = [raw.subtitle, raw.text]
    .filter((t): t is string => !!t && t.trim().length > 0)
    .map((t) => tidy(t))
    .map((t, i, all) => (i < all.length - 1 && !/[.!?:…]$/.test(t) ? `${t}.` : t))
    .join(' ');
  const base = {
    name: raw.name ? tidy(raw.name) : '—',
    power: { icon, count: Math.min(4, Math.max(1, Math.round(raw.icons) || 1)) },
  };
  if (!body) return { ...base, kind: 'flavor', text: 'Réplique seule (aucun effet de jeu).' };
  return {
    ...base,
    kind: category === 'spell' ? 'active' : 'passive',
    text: body,
    effects: [{ op: 'unsupported', note: UNTRANSLATED_NOTE }],
  };
}

const isUntranslated = (a: Ability) => a.kind !== 'flavor' && (!a.effects?.length || a.effects.some((e) => e.op === 'unsupported'));

/** The words of `tags` (word → card ids) that apply to a card. */
export const tagsOf = (tags: Record<string, string[]>, id: string): string[] => Object.keys(tags).filter((t) => tags[t]!.includes(id));

/** Builds one set from its transcription files. `raws` are the files named by `config.sources`, in that order. */
export function importSet(config: SetConfig, raws: RawFile[], encoding: SetEncoding = { cards: {} }, corrections: SetCorrections = {}, tags: Record<string, string[]> = {}): ImportResult {
  const result: ImportResult = {
    set: { id: config.id, title: config.title, year: config.year, family: config.family, source: 'Import des cartes papier de Root (content/import)', cards: [] },
    untranslated: [],
    problems: [],
    uncertain: [],
    orphans: [],
    unusedCorrections: [],
    translated: [],
    scans: {},
  };
  const used = new Set<string>();
  for (const { folder, raw } of raws.flatMap((f) => f.cards.map((raw) => ({ folder: f.folder, raw })))) {
    // "Benny a.k.a vieux taco" → "rr-benny": the nickname stays in the name, not in the id
    const base = `${config.prefix}-${slug(raw.name.split(/\s+\(?\s*a\.?k\.?a\b/i)[0]!) || 'carte'}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    result.scans[id] = `${folder}/${raw.file}`;
    const enc = encoding.cards[id] ?? {};
    const note = (message: string, ability?: string): ImportNote => ({ card: id, name: raw.name, file: raw.file, ...(ability ? { ability } : {}), message });

    const category = enc.category ?? categoryOf(raw);
    const element = enc.element ?? (raw.element ? ELEMENTS[raw.element.toLowerCase()] : undefined);
    if (!element) result.problems.push(note(raw.element ? `icône d'élément inconnue : « ${raw.element} »` : "pas d'icône d'élément"));

    let hp: Card['hp'] = null;
    let atk: Card['atk'] = null;
    if (category === 'character') {
      hp = enc.hp !== undefined ? enc.hp : raw.hp;
      atk = enc.atk !== undefined ? enc.atk : raw.atk;
      if (hp === null) {
        result.problems.push(note('personnage sans PV lisibles : PV mis à 0, à préciser'));
        hp = 0;
      }
      if (atk === null) {
        // no crossed swords printed: the character does not attack
        result.problems.push(note("personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)"));
        atk = 0;
      }
    } else if (raw.hp !== null || raw.atk !== null) {
      result.problems.push(note(`carte « ${raw.family} » avec PV ${raw.hp ?? '–'} / ATQ ${raw.atk ?? '–'} imprimés : valeurs ignorées`));
    }

    const merge = (current: Ability, over: AbilityEncoding | null | undefined): Ability => {
      if (!over) return current;
      const merged = { ...current, ...over };
      if (merged.kind === 'flavor') delete merged.effects;
      return merged;
    };
    const rule = (text: string): Ability => ({
      name: 'Règle de la carte',
      power: { icon: element ?? 'star', count: 1 },
      kind: 'passive',
      text,
      effects: [{ op: 'unsupported', note: UNTRANSLATED_NOTE }],
    });
    const abilities: Ability[] = [];
    const cost = enc.cost !== undefined ? enc.cost : raw.cost;
    // "-" in the coin of a character or a spell: the card is not played from a hand (transformed form, token).
    // The GDD only gives a cost of 0 to terrains, so the card stays out of the decks until its arrival is encoded.
    if (cost === null && category !== 'terrain') abilities.push(merge(rule(NO_COST_TEXT), enc.arrival));
    if (raw.note?.trim()) abilities.push(merge(rule(tidy(raw.note)), enc.note));
    raw.abilities.forEach((a, i) => abilities.push(merge(abilityOf(a, element ?? 'star', category), enc.abilities?.[i])));
    if ((enc.abilities?.length ?? 0) > raw.abilities.length) result.problems.push(note(`encodage de ${enc.abilities!.length} capacités, la carte en a ${raw.abilities.length}`));
    for (const extra of enc.extra ?? []) abilities.push({ ...extra });

    const card: Card = {
      id,
      set: config.id,
      name: enc.name ?? tidy(raw.name),
      ...(enc.aliases?.length ? { aliases: enc.aliases } : {}),
      ...(tagsOf(tags, id).length ? { tags: tagsOf(tags, id) } : {}),
      rarity: enc.rarity ?? rarityOf(raw),
      category,
      role: enc.role ?? (raw.family ? tidy(raw.family).toLowerCase() : category === 'character' ? 'guerrier' : 'sort'),
      cost,
      hp,
      atk,
      ...(element ? { element } : {}),
      abilities,
      ...(enc.flavor !== undefined ? (enc.flavor ? { flavor: enc.flavor } : {}) : raw.flavor?.trim() ? { flavor: tidy(raw.flavor) } : {}),
      image: null,
      ...(enc.choice ? { choice: enc.choice } : {}),
      ...(enc.bodies ? { bodies: enc.bodies } : {}),
    };
    const unused = new Set(Object.keys(corrections[id] ?? {}));
    const fix = (text: string): string => {
      unused.delete(text);
      return corrections[id]?.[text] ?? text;
    };
    const printedName = card.name;
    card.name = fix(printedName);
    // the other cards may still quote the name as printed
    if (card.name !== printedName) card.aliases = [...new Set([...(card.aliases ?? []), printedName])];
    card.role = fix(card.role);
    if (card.flavor) card.flavor = fix(card.flavor);
    for (const a of abilities) {
      a.name = fix(a.name);
      a.text = fix(a.text);
    }
    for (const text of unused) result.unusedCorrections.push(`${id}: ${text}`);
    result.set.cards.push(card);

    for (const a of abilities) {
      if (isUntranslated(a)) result.untranslated.push(note(a.text, a.name));
      else if (a.kind !== 'flavor') result.translated.push(note(`${a.text} → ${a.kind} ${JSON.stringify(a.effects)}`, a.name));
    }
    if (!enc.checked) for (const u of raw.uncertain ?? []) result.uncertain.push(note(u));
  }
  for (const id of Object.keys(corrections)) if (!used.has(id)) result.unusedCorrections.push(`${id}: (no such card)`);
  result.orphans = Object.keys(encoding.cards).filter((id) => !used.has(id));
  return result;
}
