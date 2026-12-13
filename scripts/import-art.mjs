#!/usr/bin/env node
/**
 * Story 9.2: cuts the illustration out of each scan of Root's paper cards.
 *
 *   pnpm import:art <folder of scans> [<folder>…] [--force]
 *
 * A scan folder holds one sub-folder per film, as Root sent them ("Willow/Airk.jpg"). The scans all share one
 * 900 × 900 template, so the picture is the same rectangle on every card.
 * Reads   content/import/sets.json + root/*.json   which scan belongs to which card
 * Writes  content/art/<set>/<card id>.webp         480 px wide, at most 60 KB (the client links it by its name)
 * A card whose scan is not found keeps the emblem of its set. Existing pictures are kept unless `--force`.
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { importSet } from '../packages/cards/src/index.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const IMPORT = join(ROOT, 'content/import');
const ART = join(ROOT, 'content/art');
/** The picture frame of the card template, as fractions of the scan (measured on the 900 px scans). */
const FRAME = { left: 185 / 900, top: 95 / 900, width: 536 / 900, height: 311 / 900 };
const WIDTH = 480;
const MAX_BYTES = 60 * 1024;

const force = process.argv.includes('--force');
const folders = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (folders.length === 0) {
  console.error('Usage: pnpm import:art <folder of scans> [<folder>…] [--force]');
  process.exit(1);
}
const json = (path) => JSON.parse(readFileSync(path, 'utf8'));

let written = 0;
let kept = 0;
const missing = [];
for (const config of json(join(IMPORT, 'sets.json')).sets) {
  const { scans } = importSet(config, config.sources.map((s) => json(join(IMPORT, 'root', `${s}.json`))));
  for (const [id, scan] of Object.entries(scans)) {
    const out = join(ART, config.id, `${id}.webp`);
    if (existsSync(out) && !force) { kept++; continue; }
    const source = folders.map((f) => join(f, scan)).find((p) => existsSync(p));
    if (!source) { missing.push(`${id}  (${scan})`); continue; }
    const { width, height } = await sharp(source).metadata();
    const picture = sharp(source)
      .extract({ left: Math.round(FRAME.left * width), top: Math.round(FRAME.top * height), width: Math.round(FRAME.width * width), height: Math.round(FRAME.height * height) })
      .resize({ width: WIDTH });
    let data;
    for (let quality = 80; quality >= 30; quality -= 10) {
      data = await picture.clone().webp({ quality }).toBuffer();
      if (data.length <= MAX_BYTES) break;
    }
    if (data.length > MAX_BYTES) throw new Error(`${scan}: still ${data.length} bytes at the lowest quality`);
    mkdirSync(join(ART, config.id), { recursive: true });
    writeFileSync(out, data);
    written++;
  }
}
console.log(`${written} picture(s) written, ${kept} kept, ${missing.length} scan(s) not found`);
for (const m of missing) console.log(`  no scan: ${m}`);
