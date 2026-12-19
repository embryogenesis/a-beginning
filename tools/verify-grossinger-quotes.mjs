// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks that every quotation in the factoids that cite note 41 (Grossinger 2000 and the writers he quotes) occurs
// character for character in the corpus note (whitespace normalised across line breaks only).
//   node tools/verify-grossinger-quotes.mjs [path-to-note-41]
import fs from 'node:fs';
import path from 'node:path';
import { FACTOIDS } from '../src/data/factoids.js';
import { corpusNote, requireCorpus } from './lib/site.mjs';
if (!process.argv[2]) requireCorpus({ soft: true });
const note = process.argv[2] ?? corpusNote('41-grossinger-embryogenesis.md');
const norm = (s) => s.replace(/\s+/g, ' ');
const text = norm(fs.readFileSync(note, 'utf8'));
let bad = 0, n = 0;
for (const f of FACTOIDS) {
  if (!/corpus note 41/.test(f.source ?? '')) continue;
  for (const k of ['display', 'how']) {
    for (const m of (f[k] ?? '').matchAll(/"([^"]{12,})"/g)) {
      n++;
      const q = norm(m[1]).replace(/[.,]$/, '');
      if (!text.includes(q)) { bad++; console.log(`NOT FOUND  ${f.id}.${k}: ${q}`); }
    }
  }
}
console.log(`${n} quotations checked, ${bad} not found`);
process.exit(bad ? 1 : 0);
