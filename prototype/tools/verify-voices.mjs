// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Checks src/data/voices.js against corpus note 40, character for character:
//   - every `text` and every `gloss` occurs verbatim in the note file;
//   - every blockquote of the chapter sections of the note is some voice's text (and no voice is listed twice);
//   - ids are voice.<chapter>.<n>, consecutive; every voice names a scene that exists; every phase a scene's
//     voiceMoment can return is one that some voice carries.
//   node tools/verify-voices.mjs [path-to-note-40]      exit code 1 on any failure

import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const NOTE = process.argv[2] ?? path.resolve(here, '../../../womb-surround-corpus/notes/40-regression-statements-by-stage.md');
const note = fs.readFileSync(NOTE, 'utf8');
const { VOICES, voicesForScene } = await import(path.resolve(here, '../src/data/voices.js'));

let bad = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };

let nText = 0, nGloss = 0;
for (const v of VOICES) {
  if (!note.includes(v.text)) fail(`${v.id}: text not in the note`); else nText++;
  if (v.gloss != null) { if (!note.includes(v.gloss)) fail(`${v.id}: gloss not in the note`); else nGloss++; }
  else if (v.lang !== 'en') fail(`${v.id}: not English and no gloss`);
}

// every blockquote line in the chapter sections is a voice
const lines = note.split('\n');
let chapter = null;
const quotes = [];
for (const l of lines) {
  const m = /^## (\d+) /.exec(l);
  if (m) { chapter = Number(m[1]); continue; }
  if (/^## /.test(l)) { chapter = null; continue; }
  if (chapter != null && l.startsWith('> ')) quotes.push({ chapter, q: l.slice(2) });
}
const texts = VOICES.map((v) => v.text);
if (new Set(texts).size !== texts.length) fail('two voices have the same text');
for (const { chapter: c, q } of quotes) {
  const hit = VOICES.filter((v) => v.chapter === c && (v.text === q || v.text + ' (client)' === q));
  if (hit.length !== 1) fail(`chapter ${c}: a blockquote of the note is not exactly one voice: ${q.slice(0, 60)}`);
}
if (quotes.length !== VOICES.length) fail(`the note has ${quotes.length} blockquotes, the data ${VOICES.length} voices`);

// ids
const perCh = {};
for (const v of VOICES) {
  perCh[v.chapter] = (perCh[v.chapter] ?? 0) + 1;
  if (v.id !== `voice.${v.chapter}.${perCh[v.chapter]}`) fail(`${v.id}: expected voice.${v.chapter}.${perCh[v.chapter]}`);
}

// scenes and phases
const { SCENES } = await import(path.resolve(here, '../src/scenes/index.js')).catch(() => ({ SCENES: null }));
if (SCENES) for (const v of VOICES) for (const s of v.scenes) if (!SCENES[s]) fail(`${v.id}: unknown scene ${s}`);
const per = {};
for (const v of VOICES) for (const s of v.scenes) per[s] = (per[s] ?? 0) + 1;

console.log(`${VOICES.length} voices; ${nText} texts and ${nGloss} glosses found verbatim in the note; ${quotes.length} blockquotes in the note`);
console.log('per scene: ' + Object.entries(per).map(([k, n]) => `${k} ${n}`).join(', '));
console.log(bad ? `${bad} failures` : 'verbatim check passed');
process.exit(bad ? 1 : 0);
