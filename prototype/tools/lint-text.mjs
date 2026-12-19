// Scans string literals (comments excluded) in src/**/*.js and index.html for
// phrases that must not reach a viewer. Usage: node tools/lint-text.mjs [--all]
// Prints file:line hits; exit code 1 if any. Internal ids (e.g. element ids,
// data keys) are not viewer text but also show up here; judge each hit.
import fs from 'node:fs';
import path from 'node:path';

const EXTRA = process.env.EXTRA ? [new RegExp(process.env.EXTRA, 'i')] : [];
const PATTERNS = [
  ...EXTRA,
  /SAFETY-AND-ETHICS|DECISIONS|FACTOIDS|DIFFICULT-EXPERIENCES|MOMENTS\.md|TIMELINE|README|LITERATURE-REVIEW/i,
  /storyboard|scene sheet|sheet beat|sheet §|fact sheet|\bsheet\b|docs\//i,
  /named in words|must be invented|must not be shown|not to be replaced|weakest-thing|is to be found|figures held|no frequency held|\(mine\)|decision \d|this build|\bbrief\b|honest placeholder|first draft/i,
  /`|\*\*/,
  /\bnote \d+|\bnotes \d+|§/, // locators: allowed only after "corpus note"
];
const LOCATOR_OK = /corpus notes? \d/;

function strings(src) {
  const out = [];
  let i = 0, line = 1;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { i += 2; while (i < n && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') line++; i++; } i += 2; continue; }
    if (c === '"' || c === "'" || c === '`') {
      const q = c, start = line; let s = ''; i++;
      while (i < n && src[i] !== q) {
        if (src[i] === '\\') { s += src[i] + src[i + 1]; i += 2; continue; }
        if (src[i] === '\n') line++;
        s += src[i++];
      }
      i++; out.push({ line: start, s }); continue;
    }
    i++;
  }
  return out;
}

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
}

let hits = 0;
function check(where, s, pi0 = null) {
  for (const [pi, p] of PATTERNS.entries()) {
    if (!p.test(s)) continue;
    if (pi === EXTRA.length + 4 && !/\bnotes? \d+|§/.test(s.replace(/corpus notes?[^;]*/g, ''))) continue;
    hits++;
    console.log(`${where}  [${pi}] ${s.slice(0, 160).replace(/\n/g, ' ')}`);
    return;
  }
}
// data modules: only the fields the shell renders (see ui.js)
const { FACTOIDS } = await import(path.resolve(import.meta.dirname, '../src/data/factoids.js'));
const { HARD } = await import(path.resolve(import.meta.dirname, '../src/data/hard.js'));
for (const f of FACTOIDS) for (const k of ['story', 'display', 'how', 'source', 'notKnown']) if (f[k] && (k !== 'story' || f.corrects)) check(`${f.id}.${k}`, f[k]);
for (const h of HARD) for (const k of ['name', 'what', 'source']) if (h[k]) check(`${h.id}.${k}`, h[k]);
const { VOICES } = await import(path.resolve(import.meta.dirname, '../src/data/voices.js'));
// the statements themselves (text, gloss) are quotations and are never edited; the words around them are ours
for (const v of VOICES) for (const k of ['moment', 'speakerWords', 'setting', 'assignedBy', 'who', 'source']) if (v[k]) check(`${v.id}.${k}`, v[k]);

// the layer of forces (experimental): the words around his quotations (the quotations themselves are never edited)
const { FORCES } = await import(path.resolve(import.meta.dirname, '../src/data/forces.js'));
for (const f of FORCES) for (const k of ['name', 'says', 'today', 'source']) if (f[k]) check(`${f.id}.${k}`, f[k]);

// the chapter "Reflection": the words around the quotations (the quotations and their glosses are never edited)
const { REFLECTION } = await import(path.resolve(import.meta.dirname, '../src/data/reflection.js'));
for (const k of ['title']) check(`reflection.${k}`, REFLECTION[k]);
for (const k of ['intro', 'howToRead', 'closing', 'sources']) REFLECTION[k].forEach((t, i) => check(`reflection.${k}[${i}]`, t));
const needLint = (where, n) => { for (const k of ['text', 'who', 'source']) check(`${where}.${k}`, n[k]); };
REFLECTION.needs.forEach((n, i) => needLint(`reflection.needs[${i}]`, n));
for (const s of REFLECTION.sections) {
  s.needs.forEach((n, i) => needLint(`reflection.${s.id}.needs[${i}]`, n));
  for (const k of ['title', 'lead']) check(`reflection.${s.id}.${k}`, s[k]);
  s.items.forEach((it, i) => { for (const k of ['text', 'who', 'source', 'research']) if (it[k]) check(`reflection.${s.id}[${i}].${k}`, it[k]); });
}

const root = path.resolve(import.meta.dirname, '..');
// src/data is checked above by field; src/i18n/<lang>/ is generated translation and src/i18n/data-fields.js names the data groups: neither is viewer text
for (const f of [...walk(path.join(root, 'src')).filter((x) => x.endsWith('.js') && !/src\/data\//.test(x) && !/src\/i18n\/([^/]+\/|data-fields\.js$)/.test(x)),path.join(root, 'index.html')]) {
  const src = fs.readFileSync(f, 'utf8');
  let list;
  if (f.endsWith('.html')) list = src.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, '')).split('\n').map((s, k) => ({ line: k + 1, s: s.replace(/<[^>]*>/g, ' ').trim() })).filter((x) => x.s);
  else list = strings(src);
  for (const { line, s } of list) {
    if (/appendChild\(/.test(s) && s.length > 100) continue; // a regex literal the tokenizer reads as a string
    if (/^\.\.?\//.test(s)) continue; // import path
    if (/scenes\/(hands|figuresheet)\.js$/.test(f)) continue; // developer test pages, not in the journey
    check(`${path.relative(root, f)}:${line}`, s);
  }
}
console.log(hits + ' hits');
process.exit(hits ? 1 : 0);
