// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Checks src/data/reflection.js against corpus note 48 (later-life patterns by stage) and note 49 (Sills, Being and Becoming):
//   - every non-empty `quote` occurs in the note character for character (whitespace normalised);
//   - every non-empty `quoteGloss` of a German quotation occurs in the note too;
//   - every item's `note48` id (H01 ...) is an entry of note 48 ("**H48** —" at the start of a line); every item's or need's
//     `note49` id (S01 ...) is an entry of note 49 the same way, and its quotation is checked against note 49;
//   - the shape: a German quotation has its gloss, every item names who says it and its source.
// A quotation that is not found is reported, never changed.
//   node tools/verify-reflection.mjs [path-to-note-48 [path-to-note-49]]      exit code 1 on any failure

import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const NOTE = process.argv[2] ?? path.resolve(here, '../../../womb-surround-corpus/notes/48-later-life-patterns-by-stage.md');
const NOTE49 = process.argv[3] ?? path.resolve(here, '../../../womb-surround-corpus/notes/49-sills-being-and-becoming.md');
const note = fs.readFileSync(NOTE, 'utf8');
const note49 = fs.readFileSync(NOTE49, 'utf8');
const { REFLECTION } = await import(path.resolve(here, '../src/data/reflection.js'));

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const flat = norm(note);
// the entries of the note: a line that begins "**H48** —"
const ids = new Set([...note.matchAll(/^\*\*(H\d{2,3})\*\*/gm)].map((m) => m[1]));
const flat49 = norm(note49);
const ids49 = new Set([...note49.matchAll(/^\*\*(S\d{2,3})\*\*/gm)].map((m) => m[1]));

let bad = 0, nq = 0, ng = 0, ni = 0, nq49 = 0, nn = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
const check = (where, it, id, fl, idset, label) => {
  if (!idset.has(id)) fail(`${where}: ${label} has no entry ${id}`);
  if (!it.who) fail(`${where}: no who`);
  if (!it.source) fail(`${where}: no source`);
  if (it.quote) {
    if (label === 'note 49') nq49++; else nq++;
    if (!fl.includes(norm(it.quote))) fail(`${where}: quotation not in ${label}: ${it.quote.slice(0, 90)}`);
    if (it.quoteLang === 'de') {
      if (!it.quoteGloss) fail(`${where}: German quotation without its gloss`);
      else { ng++; if (!fl.includes(norm(it.quoteGloss))) fail(`${where}: gloss not in ${label}: ${it.quoteGloss.slice(0, 90)}`); }
    }
  }
};
const one = (where, it) => {
  if (it.note48 && it.note49) return fail(`${where}: both note48 and note49`);
  if (it.note49) check(where, it, it.note49, flat49, ids49, 'note 49');
  else if (it.note48) check(where, it, it.note48, flat, ids, 'note 48');
  else fail(`${where}: neither note48 nor note49`);
};
REFLECTION.needs.forEach((n, k) => { nn++; if (!n.note49) fail(`needs[${k}]: a need names its entry in note 49`); one(`needs[${k}] ${n.note49}`, n); });
for (const s of REFLECTION.sections) {
  s.needs.forEach((n, k) => { nn++; if (!n.note49) fail(`${s.id}.needs[${k}]: a need names its entry in note 49`); one(`${s.id}.needs[${k}] ${n.note49}`, n); });
  for (const [k, it] of s.items.entries()) {
    ni++;
    one(`${s.id}[${k}] ${it.note48 ?? it.note49}`, it);
  }
}
console.log(`${ni} items and ${nn} needs; ${nq} quotations against note 48, ${nq49} against note 49, ${ng} glosses; ${bad} failures`);
process.exit(bad ? 1 : 0);
