// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Checks src/data/reflection.js against corpus note 48 (later-life patterns by stage):
//   - every non-empty `quote` occurs in the note character for character (whitespace normalised);
//   - every non-empty `quoteGloss` of a German quotation occurs in the note too;
//   - every item's `note48` id (H01 ...) is an entry of the note ("**H48** —" at the start of a line);
//   - the shape: a German quotation has its gloss, every item names who says it and its source.
// A quotation that is not found is reported, never changed.
//   node tools/verify-reflection.mjs [path-to-note-48]      exit code 1 on any failure

import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const NOTE = process.argv[2] ?? path.resolve(here, '../../../womb-surround-corpus/notes/48-later-life-patterns-by-stage.md');
const note = fs.readFileSync(NOTE, 'utf8');
const { REFLECTION } = await import(path.resolve(here, '../src/data/reflection.js'));

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const flat = norm(note);
// the entries of the note: a line that begins "**H48** —"
const ids = new Set([...note.matchAll(/^\*\*(H\d{2,3})\*\*/gm)].map((m) => m[1]));

let bad = 0, nq = 0, ng = 0, ni = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
for (const s of REFLECTION.sections) {
  for (const [k, it] of s.items.entries()) {
    const where = `${s.id}[${k}] ${it.note48}`;
    ni++;
    if (!ids.has(it.note48)) fail(`${where}: the note has no entry ${it.note48}`);
    if (!it.who) fail(`${where}: no who`);
    if (!it.source) fail(`${where}: no source`);
    if (it.quote) {
      nq++;
      if (!flat.includes(norm(it.quote))) fail(`${where}: quotation not in the note: ${it.quote.slice(0, 90)}`);
      if (it.quoteLang === 'de') {
        if (!it.quoteGloss) fail(`${where}: German quotation without its gloss`);
        else { ng++; if (!flat.includes(norm(it.quoteGloss))) fail(`${where}: gloss not in the note: ${it.quoteGloss.slice(0, 90)}`); }
      }
    }
  }
}
console.log(`${ni} items, ${nq} quotations, ${ng} glosses checked against note 48; ${bad} failures`);
process.exit(bad ? 1 : 0);
