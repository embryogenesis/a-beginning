// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Checks src/data/reflection.js against corpus note 48 (later-life patterns by stage), note 49 (Sills, Being and Becoming), note 50 (Harms), note 51 (Ruppert, Frühes Trauma), note 52 (Kafkalides, The Knowledge of the Womb; ids K01 ..., marked like note 51's, its English quotations held to the letter) and notes 60 to 66 (read December 2026; always from the corpus directory):
//   - every non-empty `quote` occurs in the note character for character (whitespace normalised);
//   - every non-empty `quoteGloss` of a German quotation occurs in the note too;
//   - every item's `note48` id (H01 ...) is an entry of note 48 ("**H48** —" at the start of a line); every item's or need's
//     `note49` id (S01 ...) is an entry of note 49 the same way, and its quotation is checked against note 49; every item's or need's
//     `note50` id (T01 ...; several may be joined with ", ") is an entry of note 50 the same way, its German quotation checked against note 50 (its gloss is our translation and is not held to the note's wording);
//   - every item's or need's `note51` id (R01 ...) is an entry of note 51 ("**R01 —" at the start of a line), its German quotation checked against note 51 (its gloss is our translation and is not held to the note's wording);
//   - every item's or need's `note60` ... `note66` id (C1 ...) is the number of a candidate in that note's section "Candidates for
//     A Beginning" ("13. **" or "**18. " at the start of a line), its quotation checked against the whole note (a German one's gloss is ours);
//   - the shape: a German quotation has its gloss, every item names who says it and its source.
// A quotation that is not found is reported, never changed.
//   node tools/verify-reflection.mjs [path-to-note-48 [path-to-note-49 [path-to-note-50 [path-to-note-51 [path-to-note-52]]]]]      exit code 1 on any failure

import fs from 'node:fs';
import path from 'node:path';
import { corpusNote, requireCorpus } from './lib/site.mjs';
import { corrected } from './lib/corrections.mjs';

const here = import.meta.dirname;
if (process.argv.length < 3) requireCorpus({ soft: true }); // the notes are outside the repository; CORPUS_DIR says where
const NOTE = process.argv[2] ?? corpusNote('48-later-life-patterns-by-stage.md');
const NOTE49 = process.argv[3] ?? corpusNote('49-sills-being-and-becoming.md');
const note = corrected(fs.readFileSync(NOTE, 'utf8')); // with the deliberate corrections of tools/lib/corrections.mjs
const NOTE50 = process.argv[4] ?? corpusNote('50-harms-emotional-first-aid-and-baby-therapy.md');
const NOTE51 = process.argv[5] ?? corpusNote('51-ruppert-fruehes-trauma.md');
const NOTE52 = process.argv[6] ?? corpusNote('52-kafkalides-knowledge-of-the-womb.md');
const note52 = fs.readFileSync(NOTE52, 'utf8');
const note49 = fs.readFileSync(NOTE49, 'utf8');
const note50 = fs.readFileSync(NOTE50, 'utf8');
const note51 = fs.readFileSync(NOTE51, 'utf8');
const { REFLECTION } = await import(path.resolve(here, '../src/data/reflection.js'));

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const flat = norm(note);
// the entries of the note: a line that begins "**H48** —"
const ids = new Set([...note.matchAll(/^\*\*(H\d{2,3})\*\*/gm)].map((m) => m[1]));
const flat49 = norm(note49);
const ids49 = new Set([...note49.matchAll(/^\*\*(S\d{2,3})\*\*/gm)].map((m) => m[1]));
const flat50 = norm(note50);
const ids50 = new Set([...note50.matchAll(/^\*\*(T\d{2,3})\*\*/gm)].map((m) => m[1]));
const flat51 = norm(note51);
// note 51 marks its entries "**R01 — Title.**" at the start of a line
const ids51 = new Set([...note51.matchAll(/^\*\*(R\d{2,3}) —/gm)].map((m) => m[1]));

const flat52 = norm(note52);
const ids52 = new Set([...note52.matchAll(/^\*\*(K\d{2,3}) —/gm)].map((m) => m[1]));

// notes 60-66: no entry ids; a line names the number of its candidate ("C10") in the note's "Candidates for A Beginning"
const LATER = {
  note60: '60-ijpppm-full-texts-part-1.md', note61: '61-ijpppm-full-texts-part-2.md', note62: '62-ijpppm-full-texts-part-3.md',
  note63: '63-video-transcripts-appleton-kalef-sills-films.md', note64: '64-grof-further-titles.md', note65: '65-adzema-some-graf.md', note66: '66-verny-carman-leboyer-magli-atlas.md',
};
const later = {};
for (const [key, file] of Object.entries(LATER)) {
  const text = fs.readFileSync(corpusNote(file), 'utf8');
  const cand = text.slice(text.indexOf('## Candidates for A Beginning'));
  later[key] = { flat: norm(text), ids: new Set([...cand.matchAll(/^(?:\*\*)?(\d{1,2})\. /gm)].map((m) => 'C' + m[1])), label: 'note ' + key.slice(4), n: 0 };
}

let nq52 = 0;
let bad = 0, nq = 0, ng = 0, ni = 0, nq49 = 0, nq50 = 0, nq51 = 0, nn = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
const check = (where, it, id, fl, idset, label) => {
  for (const one of id.split(', ')) if (!idset.has(one)) fail(`${where}: ${label} has no entry ${one}`);
  if (!it.who) fail(`${where}: no who`);
  if (!it.source) fail(`${where}: no source`);
  if (it.quote) {
    if (label === 'note 49') nq49++; else if (label === 'note 50') nq50++; else if (label === 'note 51') nq51++; else if (label === 'note 52') nq52++; else if (label === 'note 48') nq++; else later['note' + label.slice(5)].n++;
    if (!fl.includes(norm(it.quote))) fail(`${where}: quotation not in ${label}: ${it.quote.slice(0, 90)}`);
    if (it.quoteLang === 'de') {
      if (!it.quoteGloss) fail(`${where}: German quotation without its gloss`);
      // The gloss is our translation, not the source's words. Note 48 holds the very gloss shown; note 50 and note 51 hold a working
      // gloss per entry, and the one shown may be a shortened or tidied form of it, so there only the German is held to the letter.
      else { ng++; if (label !== 'note 50' && label !== 'note 51' && !label.startsWith('note 6') && !fl.includes(norm(it.quoteGloss))) fail(`${where}: gloss not in ${label}: ${it.quoteGloss.slice(0, 90)}`); }
    }
  }
};
const one = (where, it) => {
  const lk = Object.keys(LATER).filter((k) => it[k]);
  if ([it.note48, it.note49, it.note50, it.note51, it.note52, ...lk.map((k) => it[k])].filter(Boolean).length > 1) return fail(`${where}: more than one corpus note named`);
  if (lk.length) check(where, it, it[lk[0]], later[lk[0]].flat, later[lk[0]].ids, later[lk[0]].label);
  else if (it.note52) check(where, it, it.note52, flat52, ids52, 'note 52');
  else if (it.note51) check(where, it, it.note51, flat51, ids51, 'note 51');
  else if (it.note50) check(where, it, it.note50, flat50, ids50, 'note 50');
  else if (it.note49) check(where, it, it.note49, flat49, ids49, 'note 49');
  else if (it.note48) check(where, it, it.note48, flat, ids, 'note 48');
  else fail(`${where}: none of note48, note49, note50, note51, note52`);
};
REFLECTION.needs.forEach((n, k) => { nn++; if (!n.note49 && !n.note50 && !n.note51 && !n.note52 && !Object.keys(LATER).some((k) => n[k])) fail(`needs[${k}]: a need names its entry in note 49, 50, 51 or 52`); one(`needs[${k}] ${n.note49 ?? n.note50 ?? n.note51 ?? n.note52 ?? Object.keys(LATER).map((k) => n[k] && `${k} ${n[k]}`).find(Boolean)}`, n); });
for (const s of REFLECTION.sections) {
  s.needs.forEach((n, k) => { nn++; if (!n.note49 && !n.note50 && !n.note51 && !n.note52 && !Object.keys(LATER).some((k) => n[k])) fail(`${s.id}.needs[${k}]: a need names its entry in note 49, 50, 51 or 52`); one(`${s.id}.needs[${k}] ${n.note49 ?? n.note50 ?? n.note51 ?? n.note52 ?? Object.keys(LATER).map((k) => n[k] && `${k} ${n[k]}`).find(Boolean)}`, n); });
  for (const [k, it] of s.items.entries()) {
    ni++;
    one(`${s.id}[${k}] ${it.note48 ?? it.note49 ?? it.note50 ?? it.note51 ?? it.note52 ?? Object.keys(LATER).map((k) => it[k] && `${k} ${it[k]}`).find(Boolean)}`, it);
  }
}
console.log(`${ni} items and ${nn} needs; ${nq} quotations against note 48, ${nq49} against note 49, ${nq50} against note 50, ${nq51} against note 51, ${nq52} against note 52, ${Object.values(later).map((l) => `${l.n} against ${l.label}`).join(', ')}, ${ng} glosses; ${bad} failures`);
process.exit(bad ? 1 : 0);
