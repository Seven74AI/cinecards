#!/usr/bin/env node
/**
 * Story 9.1: builds the card sets of Root's paper cards.
 *
 *   node --experimental-transform-types --no-warnings scripts/import-cards.mjs      (or `pnpm import:cards`)
 *
 * Reads   content/import/sets.json            which transcription files make which set
 *         content/import/root/*.json          the scans, transcribed as printed
 *         content/import/encodings/<set>.json effects, fixed stats and aliases added by hand (optional)
 *         content/tags.json                  words such as « flic » or « féminin » → card ids
 *         content/import/corrections/<set>.json spelling fixes, printed text → corrected text (optional)
 * Writes  content/sets/<set>.json             one valid set per entry of sets.json
 *         content/import/rapport-import.md    what is playable, what is left to encode, what to check on the scans
 * `--check` writes nothing and fails if a file on disk differs from what the import produces.
 * `--only <set> [<set>…]` writes only these sets and leaves the report alone (several people encoding at once).
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCatalog, importSet, parseSet } from '../packages/cards/src/index.ts';
import { unsupportedReason } from '../packages/engine/src/index.ts';
import { resolveReference } from '../apps/client/src/game/richtext.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const IMPORT = join(ROOT, 'content/import');
const SETS = join(ROOT, 'content/sets');
const check = process.argv.includes('--check');
const onlyAt = process.argv.indexOf('--only');
const only = onlyAt < 0 ? null : new Set(process.argv.slice(onlyAt + 1).filter((a) => !a.startsWith('--')));
const json = (path) => JSON.parse(readFileSync(path, 'utf8'));

const { sets: configs } = json(join(IMPORT, 'sets.json'));
const tags = json(join(ROOT, 'content/tags.json')); // word used by the texts → cards it names (story 15.9)
const encodings = new Map();
const outputs = new Map();
const results = [];
const seenSources = new Set();
for (const config of configs) {
  const raws = config.sources.map((s) => json(join(IMPORT, 'root', `${s}.json`)));
  config.sources.forEach((s) => seenSources.add(`${s}.json`));
  const encPath = join(IMPORT, 'encodings', `${config.id}.json`);
  const encoding = existsSync(encPath) ? json(encPath) : undefined;
  encodings.set(config.id, encoding ?? { cards: {} });
  const fixPath = join(IMPORT, 'corrections', `${config.id}.json`);
  const result = importSet(config, raws, encoding, existsSync(fixPath) ? json(fixPath) : undefined, tags);
  if (result.unusedCorrections.length) throw new Error(`corrections/${config.id}.json: text not found on the card\n  ${result.unusedCorrections.join('\n  ')}`);
  parseSet(result.set, `${config.id}.json`); // throws with the list of schema issues
  outputs.set(join(SETS, `${config.id}.json`), JSON.stringify(result.set, null, 2) + '\n');
  results.push(result);
}
const forgotten = readdirSync(join(IMPORT, 'root')).filter((f) => f.endsWith('.json') && !seenSources.has(f));
if (forgotten.length) throw new Error(`Transcription files not listed in sets.json: ${forgotten.join(', ')}`);

// ids must stay unique across every set of the game, imported or not
const imported = new Set(configs.map((c) => `${c.id}.json`));
const catalog = buildCatalog([
  ...readdirSync(SETS).filter((f) => f.endsWith('.json') && !imported.has(f)).map((f) => ({ file: f, set: parseSet(json(join(SETS, f)), f) })),
  ...results.map((r) => ({ file: `${r.set.id}.json`, set: r.set })),
]);

const total = (pick) => results.reduce((n, r) => n + pick(r), 0);
const playable = (r) => r.set.cards.filter((c) => unsupportedReason(c) === null).length;
const md = [];
md.push('# Import des cartes de Root — rapport', '');
md.push('Fichier produit par `pnpm import:cards` (story 9.1). Ne pas le modifier à la main.', '');
md.push(`**${total((r) => r.set.cards.length)} cartes** dans ${results.length} sets ; **${total(playable)} jouables** ; ` +
  `${total((r) => r.untranslated.length)} capacités à traduire ; ${total((r) => r.problems.length)} valeurs à préciser ; ` +
  `${total((r) => r.uncertain.length)} lectures à vérifier sur les cartes.`, '');
md.push('| Set | Cartes | Jouables | Capacités à traduire | À préciser | À vérifier |', '|---|---|---|---|---|---|');
for (const r of results) md.push(`| ${r.set.title} (\`${r.set.id}\`) | ${r.set.cards.length} | ${playable(r)} | ${r.untranslated.length} | ${r.problems.length} | ${r.uncertain.length} |`);
const cell = (s) => String(s).replace(/\|/g, '\\|');
const section = (title, intro, pick, row) => {
  md.push('', `## ${title}`, '', intro);
  for (const r of results) {
    const notes = pick(r);
    if (!notes.length) continue;
    md.push('', `### ${r.set.title}`, '');
    for (const n of notes) md.push(row(n));
  }
};
section('Valeurs à préciser', "Ce que l'import n'a pas pu lire comme une valeur de jeu (PV multiples, ATQ absente, icône inconnue…). À corriger dans `content/import/encodings/<set>.json`.",
  (r) => r.problems, (n) => `- **${cell(n.name)}** (\`${n.card}\`, ${cell(n.file)}) : ${cell(n.message)}`);
section('Lectures à vérifier sur les cartes', 'Doutes notés pendant la transcription des images (en anglais, tels que notés).',
  (r) => r.uncertain, (n) => `- **${cell(n.name)}** (\`${n.card}\`, ${cell(n.file)}) : ${cell(n.message)}`);
section('Capacités à traduire', "Capacités dont l'effet n'est pas encore décrit pour le moteur : la carte reste hors des decks tant qu'il en reste une.",
  (r) => r.untranslated, (n) => `- **${cell(n.name)}** (\`${n.card}\`) — « ${cell(n.ability)} » : ${cell(n.message)}`);
// Quoted names (story 13.1 / 9.1): which card each « name » opens, which are declared not to be a card, which are left.
const quotes = { alias: [], none: [], open: [] };
for (const r of results) {
  const enc = encodings.get(r.set.id);
  const notACard = new Set(enc.notACard ?? []);
  for (const q of notACard) quotes.none.push(`- ${r.set.title} : « ${cell(q)} »`);
  for (const [id, c] of Object.entries(enc.cards ?? {})) if (c.aliases?.length) quotes.alias.push(`- **${cell(catalog.get(id)?.name ?? id)}** (\`${id}\`) : ${c.aliases.map((a) => `« ${cell(a)} »`).join(', ')}`);
  for (const c of r.set.cards)
    for (const a of c.abilities)
      for (const m of a.text.matchAll(/«\s*([^»]+?)\s*»/g))
        if (!notACard.has(m[1]) && !resolveReference(m[1], catalog)) quotes.open.push(`- **${cell(c.name)}** (\`${c.id}\`) cite « ${cell(m[1])} »`);
}
md.push('', '## Noms cités entre guillemets', '', "Un nom cité ouvre la carte qui porte ce nom ou cet alias. À confirmer ou corriger par Root.");
md.push('', '### Alias ajoutés (autre nom sous lequel une carte est citée)', '', ...(quotes.alias.length ? quotes.alias : ['Aucun.']));
md.push('', "### Citations qui ne sont pas une carte (monde, rôle, réplique, carte qui n'existe pas)", '', ...(quotes.none.length ? quotes.none : ['Aucune.']));
md.push('', '### Citations sans carte trouvée, à décider', '', ...(quotes.open.length ? quotes.open : ['Aucune.']));
section('Capacités traduites', "Capacités dont l'effet est décrit pour le moteur : texte de Root → déclencheur et effets. Une carte est jouable quand toutes ses capacités sont traduites.",
  (r) => r.translated, (n) => `- **${cell(n.name)}** (\`${n.card}\`) — « ${cell(n.ability)} » : ${cell(n.message)}`);
const orphans = results.flatMap((r) => r.orphans.map((id) => `${r.set.id}: ${id}`));
if (orphans.length) md.push('', '## Encodages sans carte', '', ...orphans.map((o) => `- \`${o}\``));
outputs.set(join(IMPORT, 'rapport-import.md'), md.join('\n') + '\n');

let stale = 0;
for (const [path, content] of outputs) {
  if (only && !only.has(path.split('/').pop().replace(/\.json$/, ''))) continue;
  const same = existsSync(path) && readFileSync(path, 'utf8') === content;
  if (same) continue;
  stale++;
  if (check) console.error(`out of date: ${path.slice(ROOT.length)}`);
  else writeFileSync(path, content);
}
console.log(`${total((r) => r.set.cards.length)} cards in ${results.length} sets, ${total(playable)} playable, ${total((r) => r.untranslated.length)} abilities to encode` +
  (check ? `, ${stale} file(s) out of date` : `, ${stale} file(s) written`));
if (check && stale) process.exit(1);
