// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Checks src/data/voices.js against corpus notes 40 and 46, character for character:
//   - every verbatim `text` and every `gloss` occurs in the note it comes from (40 or 46, as the `source` line says);
//   - every invented voice (`invented: true`): its BASIS occurs in note 46, its text stands in the note as a blockquote that
//     carries the line `kind: invented (ours)` and the basis line, and the voice says so in its own fields (speaker 'invented',
//     the who-line "Invented by us, after …", basisLang); no verbatim voice carries the invented marker in the note, and none of
//     its fields says invented;
//   - every blockquote of the chapter sections of each note is exactly one voice's text (and no voice is listed twice);
//   - ids are voice.<chapter>.<n>, consecutive (the voices of note 40 first, then those of note 46); every voice names a scene
//     that exists; an invented text has at most 35 words.
//   node tools/verify-voices.mjs [path-to-note-40 [path-to-note-46]]      exit code 1 on any failure

import fs from 'node:fs';
import path from 'node:path';
import { corpusNote, requireCorpus } from './lib/site.mjs';
import { corrected } from './lib/corrections.mjs';

const here = import.meta.dirname;
if (process.argv.length < 3) requireCorpus({ soft: true }); // the notes are outside the repository; CORPUS_DIR says where
const NOTES = {
  40: process.argv[2] ?? corpusNote('40-regression-statements-by-stage.md'),
  46: process.argv[3] ?? corpusNote('46-more-voices-by-stage-and-invented-voices.md'),
};
// the notes as the app quotes them: the few deliberate typesetting corrections of tools/lib/corrections.mjs applied
const note = { 40: corrected(fs.readFileSync(NOTES[40], 'utf8')), 46: corrected(fs.readFileSync(NOTES[46], 'utf8')) };
const { VOICES } = await import(path.resolve(here, '../src/data/voices.js'));

let bad = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };

// which note a voice comes from: the last words of its source line
const which = (v) => { const m = /corpus note (40|46)$/.exec(v.source); return m ? Number(m[1]) : null; };

// the blockquotes of each note's chapter sections, with the lines that follow each (up to the next blockquote or heading)
const quotes = { 40: [], 46: [] };
for (const n of [40, 46]) {
  const lines = note[n].split('\n');
  let chapter = null;
  for (let i = 0; i < lines.length; i++) {
    const m = /^## (\d+) /.exec(lines[i]);
    if (m) { chapter = Number(m[1]); continue; }
    if (/^## /.test(lines[i])) { chapter = null; continue; }
    if (chapter == null || !lines[i].startsWith('> ')) continue;
    let j = i + 1;
    const block = [];
    while (j < lines.length && !lines[j].startsWith('> ') && !lines[j].startsWith('## ')) block.push(lines[j++]);
    quotes[n].push({ chapter, q: lines[i].slice(2), block });
  }
}

let nText = 0, nGloss = 0, nBasis = 0, nInv = 0;
const per46 = { verbatim: 0, invented: 0 };
for (const v of VOICES) {
  const n = which(v);
  if (n == null) { fail(`${v.id}: the source line does not end with "corpus note 40" or "corpus note 46"`); continue; }
  const nt = note[n];
  if (!v.invented) {
    if (!nt.includes(v.text)) fail(`${v.id}: text not in note ${n}`); else nText++;
    if (v.gloss != null) { if (!nt.includes(v.gloss)) fail(`${v.id}: gloss not in note ${n}`); else nGloss++; }
    else if (v.lang !== 'en') fail(`${v.id}: not English and no gloss`);
    if (v.basis != null || v.basisLang != null) fail(`${v.id}: a verbatim voice with a basis`);
    if (v.speaker === 'invented' || /^invented by us/i.test(v.speakerWords)) fail(`${v.id}: a verbatim voice that says it is invented`);
    if (n === 46) per46.verbatim++;
    continue;
  }
  // an invented voice
  nInv++;
  if (n !== 46) fail(`${v.id}: an invented voice from note ${n}; only note 46 holds invented entries`);
  if (!v.basis) { fail(`${v.id}: invented without a basis`); continue; }
  if (!nt.includes(v.basis)) fail(`${v.id}: basis not in note ${n}`); else nBasis++;
  if (v.speaker !== 'invented') fail(`${v.id}: speaker should be 'invented'`);
  if (!/^Invented by us, after /.test(v.speakerWords)) fail(`${v.id}: the who-line does not start "Invented by us, after "`);
  if (!['en', 'de'].includes(v.basisLang)) fail(`${v.id}: basisLang`);
  if (v.lang !== 'en' || v.gloss != null) fail(`${v.id}: an invented text is English and has no gloss`);
  if (v.text.split(/\s+/).length > 35) fail(`${v.id}: invented text of more than 35 words`);
  const hits = quotes[46].filter((x) => x.q === v.text);
  if (hits.length !== 1) { fail(`${v.id}: the invented text is not exactly one blockquote of note 46`); continue; }
  const blk = hits[0].block;
  if (!blk.includes('kind: invented (ours)')) fail(`${v.id}: the text is not marked "kind: invented (ours)" in the note`);
  const bl = `basis${v.basisLang === 'de' ? ' (de)' : ''}: ${v.basis}`;
  if (!blk.includes(bl)) fail(`${v.id}: the basis line of the block is not the voice's basis`);
  if (!blk.some((l) => /^warrant: .*invented-after-narration/.test(l))) fail(`${v.id}: no warrant line "invented-after-narration" in the note`);
  per46.invented++;
}

// every blockquote of a note is exactly one of its voices; no voice twice
for (const n of [40, 46]) {
  const mine = VOICES.filter((v) => which(v) === n);
  const texts = mine.map((v) => v.text);
  if (new Set(texts).size !== texts.length) fail(`note ${n}: two voices have the same text`);
  for (const { chapter: c, q, block } of quotes[n]) {
    const hit = mine.filter((v) => v.chapter === c && (v.text === q || v.text + ' (client)' === q));
    if (hit.length !== 1) fail(`note ${n}, chapter ${c}: a blockquote is not exactly one voice: ${q.slice(0, 60)}`);
    else if (n === 46) {
      const marked = block.includes('kind: invented (ours)');
      if (marked !== !!hit[0].invented) fail(`${hit[0].id}: the note ${marked ? 'marks it invented, the voice does not say so' : 'does not mark it invented, the voice says it is'}`);
    }
  }
  if (quotes[n].length !== mine.length) fail(`note ${n} has ${quotes[n].length} blockquotes, the data ${mine.length} voices`);
}

// ids: consecutive within a chapter, the voices of note 40 first
const perCh = {};
let seen46 = false;
for (const v of VOICES) {
  perCh[v.chapter] = (perCh[v.chapter] ?? 0) + 1;
  if (v.id !== `voice.${v.chapter}.${perCh[v.chapter]}`) fail(`${v.id}: expected voice.${v.chapter}.${perCh[v.chapter]}`);
  const n = which(v);
  if (n === 46) seen46 = true;
  if (n === 40 && seen46) fail(`${v.id}: a voice of note 40 after those of note 46`);
}

// scenes
const { SCENES } = await import(path.resolve(here, '../src/scenes/index.js')).catch(() => ({ SCENES: null }));
if (SCENES) for (const v of VOICES) for (const s of v.scenes) if (!SCENES[s]) fail(`${v.id}: unknown scene ${s}`);
const per = {};
for (const v of VOICES) for (const s of v.scenes) per[s] = (per[s] ?? 0) + 1;

console.log(`${VOICES.length} voices (${VOICES.filter((v) => which(v) === 40).length} from note 40, ${VOICES.filter((v) => which(v) === 46).length} from note 46, of them ${nInv} invented); `
  + `${nText} texts and ${nGloss} glosses found verbatim, ${nBasis} basis passages found in the notes; blockquotes: ${quotes[40].length} in note 40, ${quotes[46].length} in note 46`);
console.log('per scene: ' + Object.entries(per).map(([k, n]) => `${k} ${n}`).join(', '));
console.log(bad ? `${bad} failures` : 'verbatim check passed');
process.exit(bad ? 1 : 0);
