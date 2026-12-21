// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The messages of the page and their translations. See src/i18n/i18n.js for how the page uses them and README, "Languages".
//
//   node tools/i18n.mjs extract              writes tools/i18n/messages.json: every English message, by group, with where it is used
//   node tools/i18n.mjs check [lang ...]     (writes nothing) per language: missing, stale (no longer in the English), and broken ({x} placeholders,
//                                            plural forms); exit 1 on a broken one, or with --strict on a missing one;
//                                            (#n) after a group: n translations whose numbers differ from the English
//                                            (--nums lists them: a changed figure, or a translation set against the wrong message)
//   node tools/i18n.mjs todo <lang> <group> [i/n]  the messages of a group (or its i-th of n parts) still to translate, with
//                                            their context, as JSON on stdout
//   node tools/i18n.mjs build [--check]      tools/i18n/<lang>/<group>.json -> src/i18n/<lang>/<group>.js and src/i18n/<lang>/index.js
//                                            (only messages the English still has); --check writes nothing and exits 1 if a generated
//                                            file differs from what build would write (or is missing, or is extra)
//   node tools/i18n.mjs untranslated [file]  string literals that look like words a viewer reads but are not wrapped; judge each
//                                            (a line with "i18n-skip" in a comment is left out)
//
// Translations live in tools/i18n/<lang>/*.json (any file name; <group>.json, or <group>.<k>.json written in batches): {"English message": "translation", ...}; a count is
// {"{n} day|{n} days": {"one": "...", "few": "...", "many": "...", "other": "..."}}; a context is "[ctx] English".

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { SCENE_IDS } from './lib/site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const TR_DIR = path.join(ROOT, 'tools/i18n');
const MSG_FILE = path.join(TR_DIR, 'messages.json');

const DEV = ['hands.js', 'figuresheet.js'];
const CALLS = Object.assign(Object.create(null), { tr: 1, trx: 2, trn: 3, N_: 1 });

function groupOf(rel) {
  const b = path.basename(rel, '.js');
  if (rel.startsWith('src/scenes/')) {
    if (SCENE_IDS.includes(b)) return b;
    // a scene split into parts (c12-plan.js, c12-cards.js …) keeps its scene's group, so its words load with the scene
    const part = /^([cs]\d+)-/.exec(b);
    if (part && SCENE_IDS.includes(part[1])) return part[1];
    if (DEV.includes(path.basename(rel))) return 'dev';
    if (['index.js', 'state.js'].includes(path.basename(rel))) return 'shell';
    return 'figures';
  }
  return 'shell';
}
const GROUP_ORDER = ['shell', 'figures', ...SCENE_IDS, 'factoids', 'hard', 'forces', 'meditation', 'reflection', 'voices', 'dev'];
// loaded with the page (the rest with what needs them: a scene's group with the scene, voices and Reflection when first shown); START_GROUPS in src/i18n/i18n.js
const EAGER_GROUPS = ['shell', 'figures', ...(await import(pathToFileURL(path.join(SRC, 'i18n/data-fields.js')).href)).DATA.filter((d) => !d.lazy).map((d) => d.group)];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    // src/i18n: its own messages (data.js, picker.js) count; the compiled catalogs below it and the machinery in i18n.js do not
    const inI18n = path.dirname(p) === path.join(SRC, 'i18n');
    if (e.isDirectory()) { if (!inI18n) walk(p, out); } else if (e.name.endsWith('.js') && !(inI18n && e.name === 'i18n.js')) out.push(p);
  }
  return out;
}

/** Tokens of a JS source: strings (with their line and literal), identifiers and punctuation; comments skipped. */
function lex(src) {
  const toks = [];
  let i = 0, line = 1;
  const n = src.length;
  let lastSig = '';
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { const s = i; while (i < n && src[i] !== '\n') i++; toks.push({ type: 'comment', v: src.slice(s, i), line }); continue; }
    if (c === '/' && src[i + 1] === '*') { i += 2; while (i < n && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') line++; i++; } i += 2; continue; }
    if (c === '"' || c === "'" || c === '`') {
      const q = c, start = line, s0 = i; let dyn = false; i++;
      while (i < n && src[i] !== q) {
        if (src[i] === '\\') { i += 2; continue; }
        if (q === '`' && src[i] === '$' && src[i + 1] === '{') {
          dyn = true; let depth = 0; i += 2;
          while (i < n && !(src[i] === '}' && depth === 0)) { if (src[i] === '{') depth++; if (src[i] === '}') depth--; if (src[i] === '\n') line++; i++; }
          i++; continue;
        }
        if (src[i] === '\n') line++;
        i++;
      }
      i++;
      const lit = src.slice(s0, i);
      let v = null;
      if (!dyn) { try { v = q === '`' ? lit.slice(1, -1).replace(/\\`/g, '`').replace(/\\\\/g, '\\') : JSON.parse(q === "'" ? '"' + lit.slice(1, -1).replace(/\\'/g, "'").replace(/"/g, '\\"') + '"' : lit); } catch { v = null; } }
      toks.push({ type: 'str', v, dyn, line: start, lit }); lastSig = 'str'; continue;
    }
    // a regex literal: skip it (after an operator or a bracket, a "/" starts one)
    if (c === '/' && /^$|[=(,:;!&|?{[+\-*%<>~^]$|return$/.test(lastSig)) {
      i++; let cls = false;
      while (i < n && src[i] !== '\n' && (src[i] !== '/' || cls)) { if (src[i] === '\\') i++; else if (src[i] === '[') cls = true; else if (src[i] === ']') cls = false; i++; }
      i++; while (/[a-z]/i.test(src[i] ?? '')) i++;
      lastSig = 'regex'; continue;
    }
    if (/[A-Za-z_$]/.test(c)) { const s = i; while (i < n && /[\w$]/.test(src[i])) i++; const v = src.slice(s, i); toks.push({ type: 'id', v, line }); lastSig = v === 'return' ? 'return' : 'id'; continue; }
    if (/[0-9]/.test(c)) { while (i < n && /[\w.]/.test(src[i])) i++; lastSig = 'num'; continue; }
    toks.push({ type: 'p', v: c, line }); lastSig = c; i++;
  }
  return toks;
}

/** The messages a JS file asks for, and the calls whose arguments are not literal. */
function scanJs(file) {
  const src = fs.readFileSync(file, 'utf8');
  const lines = src.split('\n');
  const toks = lex(src).filter((t) => t.type !== 'comment');
  const msgs = [], dynamic = [];
  for (let k = 0; k < toks.length; k++) {
    const t = toks[k];
    if (t.type !== 'id' || !(t.v in CALLS) || toks[k + 1]?.v !== '(') continue;
    if (toks[k - 1]?.v === '.' || toks[k - 1]?.v === 'function') continue;
    const args = [];
    let j = k + 2;
    while (args.length < CALLS[t.v]) {
      const a = toks[j];
      if (t.v === 'trn' && args.length === 0) { // trn(n, one, other): skip the count expression
        let depth = 0;
        while (j < toks.length && !(depth === 0 && toks[j].v === ',')) { if ('([{'.includes(toks[j].v)) depth++; if (')]}'.includes(toks[j].v)) depth--; j++; }
        j++; args.push(null); continue;
      }
      if (!a || a.type !== 'str' || a.v == null) { args.push(undefined); break; }
      args.push(a.v); j++;
      if (toks[j]?.v === ',') j++;
    }
    if (args.includes(undefined)) {
      const ln = lines[t.line - 1] ?? '';
      if (!/i18n-ok/.test(ln)) dynamic.push({ line: t.line, code: ln.trim().slice(0, 160) });
      continue;
    }
    let key, kind = 'text';
    if (t.v === 'trx') key = `[${args[0]}] ${args[1]}`;
    else if (t.v === 'trn') { key = `${args[1]}|${args[2]}`; kind = 'plural'; } else key = args[0];
    if (typeof key !== "string" || !key.trim()) { if (process.env.DBG) console.error("odd call", file, t.line, t.v); continue; }
    msgs.push({ key, kind, line: t.line, code: (lines[t.line - 1] ?? '').trim().slice(0, 200) });
  }
  return { msgs, dynamic };
}

function scanHtml(file) {
  const src = fs.readFileSync(file, 'utf8');
  const msgs = [];
  const lineOf = (idx) => src.slice(0, idx).split('\n').length;
  for (const m of src.matchAll(/<(\w+)([^>]*)\bdata-i18n\b(?!-)([^>]*)>([^<]*)</g)) msgs.push({ key: m[4].trim(), kind: 'text', line: lineOf(m.index), code: m[0].slice(0, 200) });
  for (const m of src.matchAll(/<\w+[^>]*data-i18n-attr="([^"]+)"[^>]*>/g)) {
    for (const a of m[1].split(/\s+/)) { const v = new RegExp(`\\s${a}="([^"]*)"`).exec(m[0]); if (v && v[1].trim()) msgs.push({ key: v[1], kind: 'text', line: lineOf(m.index), code: m[0].slice(0, 200) }); }
  }
  return msgs;
}

let MSGS = null; // the messages of the last extract, when it was not written to disk
async function extract({ quiet = false, write = true } = {}) {
  const groups = Object.fromEntries(GROUP_ORDER.map((g) => [g, {}]));
  const uses = new Map(); // key -> { in: Set of groups, entry }
  const add = (group, key, info) => {
    const u = uses.get(key) ?? { in: new Set(), e: { kind: info.kind, where: [] } };
    uses.set(key, u);
    u.in.add(group);
    if (info.where && u.e.where.length < 4) u.e.where.push(info.where);
    for (const k of ['lang', 'gloss', 'note']) if (info[k] && !u.e[k]) u.e[k] = info[k];
  };
  // Which group a message goes to decides when its translation is loaded (src/i18n/i18n.js): the EAGER groups with the page,
  // a scene's group with the scene. A message an eager group uses goes to the first such group; one used by a single scene to
  // that scene; one used by two scenes (a shared figure's word) to 'figures', so that each scene finds it whichever comes first.
  const place = () => {
    for (const [key, u] of uses) {
      const eager = GROUP_ORDER.filter((g) => u.in.has(g) && EAGER_GROUPS.includes(g));
      const lazy = [...u.in].filter((g) => !EAGER_GROUPS.includes(g) && g !== 'dev');
      const g = eager[0] ?? (lazy.length > 1 ? 'figures' : lazy[0] ?? 'dev');
      groups[g][key] = u.e;
    }
  };
  const files = walk(SRC).map((f) => path.relative(ROOT, f)).sort((a, b) => GROUP_ORDER.indexOf(groupOf(a)) - GROUP_ORDER.indexOf(groupOf(b)) || a.localeCompare(b));
  const dynamic = [];
  for (const f of ['index.html']) for (const m of scanHtml(path.join(ROOT, f))) add('shell', m.key, { kind: m.kind, where: `${f}:${m.line}  ${m.code}` });
  for (const rel of files) {
    const { msgs, dynamic: d } = scanJs(path.join(ROOT, rel));
    for (const m of msgs) add(groupOf(rel), m.key, { kind: m.kind, where: `${rel}:${m.line}  ${m.code}` });
    for (const x of d) dynamic.push(`${rel}:${x.line}  ${x.code}`);
  }
  const { DATA, strings } = await import(pathToFileURL(path.join(SRC, 'i18n/data-fields.js')).href);
  for (const d of DATA) {
    const m = await d.load();
    d.walk(m, (obj, key, kind, info) => {
      for (const s of strings(obj[key])) add(d.group, s, { kind, where: `${info.id} ${key}`, lang: kind === 'quote' ? info.lang : undefined, gloss: info.gloss, note: info.who ? `words of: ${info.who}` : info.invented ? 'a sentence invented by us, first person, marked as invented' : undefined });
    });
  }
  place();
  for (const g of Object.keys(groups)) if (!Object.keys(groups[g]).length) delete groups[g];
  MSGS = write ? null : groups;
  if (write) {
    fs.mkdirSync(TR_DIR, { recursive: true });
    fs.writeFileSync(MSG_FILE, JSON.stringify(groups, null, 1) + '\n');
  }
  if (!quiet) {
    for (const [g, m] of Object.entries(groups)) console.log(g.padEnd(12), String(Object.keys(m).length).padStart(5), 'messages', String(Object.keys(m).reduce((a, k) => a + k.length, 0)).padStart(8), 'chars');
    if (dynamic.length) { console.log(`\n${dynamic.length} calls without literal arguments (not extractable; mark a deliberate one with // i18n-ok):`); for (const d of dynamic) console.log('  ' + d); }
  }
  return groups;
}

const loadMsgs = () => MSGS ?? JSON.parse(fs.readFileSync(MSG_FILE, 'utf8'));
const langs = () => fs.existsSync(TR_DIR) ? fs.readdirSync(TR_DIR).filter((d) => d !== 'glossary' && !d.startsWith('.') && fs.statSync(path.join(TR_DIR, d)).isDirectory()) : [];
function loadTr(lang) {
  const dir = path.join(TR_DIR, lang), out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    try { Object.assign(out, JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))); } catch (e) { console.error(`${lang}/${f}: not valid JSON: ${e.message}`); process.exitCode = 1; }
  }
  return out;
}
const needed = (lang, e) => !(e.kind === 'quote' && e.lang === lang) && !(lang === 'de' && e.lang === 'de');
const holes = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
const PLURAL_CATS = (lang) => new Intl.PluralRules(lang).resolvedOptions().pluralCategories;

function problems(lang, key, val, e) {
  const out = [];
  const srcHoles = e.kind === 'plural' ? holes(key.split('|')[1]) : holes(key);
  if (e.kind === 'plural') {
    if (typeof val !== 'object' || val === null) return ['a count needs an object of plural forms'];
    for (const c of PLURAL_CATS(lang)) if (!(c in val)) out.push(`plural form "${c}" missing`);
    for (const [c, s] of Object.entries(val)) if (holes(s).replace('n', '') && holes(s) !== srcHoles && holes(s) !== srcHoles.replace(/(^|,)n(,|$)/, '$1').replace(/^,|,$/g, '')) out.push(`form ${c}: placeholders {${holes(s)}} differ from {${srcHoles}}`);
    return out;
  }
  if (typeof val !== 'string') return ['not a string'];
  if (!val.trim()) return ['empty'];
  if (holes(val) !== srcHoles) out.push(`placeholders {${holes(val)}} differ from {${srcHoles}}`);
  return out;
}

/** The numbers of a text as digit strings, separators removed ("200,000" and "200 000" -> "200000", "2.4" and "2,4" -> "24"). */
const NUM_RE = /\d+(?:[.,\u00a0\u202f ]\d{3})*(?:[.,]\d+)?/g;
const numbers = (s) => (String(s).match(NUM_RE) ?? []).map((x) => x.replace(/\D/g, '').replace(/^0+(?=\d)/, '')).sort().join(' ');
/** A translation whose numbers differ from the English: a changed figure, or a translation set against the wrong message. */
function numberDrift(key, val, e) {
  if (e.kind === 'plural' || typeof val !== 'string') return null;
  const a = numbers(key), b = numbers(val);
  return a === b ? null : `numbers [${a}] vs [${b}]`;
}

function check(list, strict) {
  // the chapter pages (0-before/ … reflection/) are copies of index.html: stale copies lack the data-i18n marks and the picker,
  // and show the static words in English whatever the language (node tools/gen-pages.mjs writes them anew)
  try { execFileSync(process.execPath, [path.join(ROOT, 'tools/gen-pages.mjs'), '--check'], { stdio: 'pipe' }); }
  catch { console.log('STALE PAGES: the chapter pages differ from index.html; run node tools/gen-pages.mjs'); }
  const msgs = loadMsgs();
  let bad = 0, missingAll = 0;
  for (const lang of list.length ? list : langs()) {
    const tr = loadTr(lang);
    const all = new Map();
    for (const [g, m] of Object.entries(msgs)) for (const [k, e] of Object.entries(m)) all.set(k, { ...e, group: g });
    const rows = {};
    for (const [k, e] of all) {
      if (e.group === 'dev' || !needed(lang, e)) continue;
      const r = (rows[e.group] ??= { total: 0, done: 0 });
      r.total++;
      if (k in tr) {
        r.done++;
        for (const p of problems(lang, k, tr[k], e)) { bad++; console.log(`  ${lang} BROKEN [${e.group}] ${JSON.stringify(k).slice(0, 90)}: ${p}`); }
        const d = numberDrift(k, tr[k], e);
        if (d) { r.nums = (r.nums ?? 0) + 1; if (process.argv.includes('--nums')) console.log(`  ${lang} NUMBERS [${e.group}] ${JSON.stringify(k).slice(0, 80)} -> ${JSON.stringify(tr[k]).slice(0, 80)}: ${d}`); }
      }
    }
    const stale = Object.keys(tr).filter((k) => !all.has(k));
    let line = `${lang}:`;
    for (const [g, r] of Object.entries(rows)) { line += ` ${g} ${r.done}/${r.total}${r.nums ? ` (#${r.nums})` : ''}`; missingAll += r.total - r.done; }
    console.log(line + (stale.length ? `  stale ${stale.length}` : ''));
    if (stale.length && process.argv.includes('--stale')) for (const s of stale) console.log(`  stale: ${JSON.stringify(s).slice(0, 120)}`);
  }
  if (bad || (strict && missingAll)) process.exitCode = 1;
}

function todo(lang, group, part) {
  const msgs = loadMsgs();
  const tr = loadTr(lang);
  const out = [];
  let entries = Object.entries(msgs[group] ?? {});
  if (part) { // "2/3": the second third of the group, counted over all its messages (stable while translations are added)
    const [i, n] = part.split('/').map(Number);
    const size = Math.ceil(entries.length / n);
    entries = entries.slice((i - 1) * size, i * size);
  }
  for (const [k, e] of entries) {
    if (!needed(lang, e) || k in tr) continue;
    const o = { id: k, kind: e.kind };
    if (e.kind === 'plural') o.forms = PLURAL_CATS(lang);
    if (e.lang) o.lang = e.lang;
    if (e.gloss) o.gloss = e.gloss;
    if (e.note) o.note = e.note;
    o.where = e.where;
    out.push(o);
  }
  process.stdout.write(JSON.stringify(out, null, 1) + '\n');
}

function build(check = false) {
  const msgs = loadMsgs();
  const keyGroup = new Map();
  for (const [g, m] of Object.entries(msgs)) for (const k of Object.keys(m)) keyGroup.set(k, g);
  const stale = [];
  for (const lang of langs()) {
    const tr = loadTr(lang);
    const byGroup = {};
    for (const [k, v] of Object.entries(tr)) { const g = keyGroup.get(k); if (g && g !== 'dev') (byGroup[g] ??= {})[k] = v; }
    const outDir = path.join(SRC, 'i18n', lang);
    const head = `// SPDX-License-Identifier: AGPL-3.0-or-later\n// Generated by tools/i18n.mjs build from tools/i18n/${lang}/; do not edit.\n`;
    const names = Object.keys(byGroup).sort((a, b) => GROUP_ORDER.indexOf(a) - GROUP_ORDER.indexOf(b));
    const files = new Map(names.map((g) => [`${g}.js`, `${head}export default ${JSON.stringify(byGroup[g], null, 0)};\n`]));
    // one loader per group: src/i18n/i18n.js loads the groups it needs (START_GROUPS with the page, a scene's own with the scene)
    files.set('index.js', `${head}export const GROUPS = {\n${names.map((g) => `  ${JSON.stringify(g)}: () => import('./${g}.js'),`).join('\n')}\n};\n`);
    if (check) {
      const have = fs.existsSync(outDir) ? fs.readdirSync(outDir) : [];
      for (const [f, text] of files) if (!have.includes(f) || fs.readFileSync(path.join(outDir, f), 'utf8') !== text) stale.push(`src/i18n/${lang}/${f}`);
      for (const f of have) if (!files.has(f)) stale.push(`src/i18n/${lang}/${f} (extra)`);
      continue;
    }
    fs.rmSync(outDir, { recursive: true, force: true });
    fs.mkdirSync(outDir, { recursive: true });
    for (const [f, text] of files) fs.writeFileSync(path.join(outDir, f), text);
    console.log(`${lang}: ${names.length} groups, ${Object.values(byGroup).reduce((a, m) => a + Object.keys(m).length, 0)} messages`);
  }
  if (check) {
    if (stale.length) { console.error('generated translations differ from tools/i18n (run: node tools/i18n.mjs build):\n  ' + stale.join('\n  ')); process.exitCode = 1; }
    else console.log('i18n build: generated files are current');
  }
}

/** String literals in a file that read like words for a viewer and are not inside tr()/trx()/trn()/N_(). */
function untranslated(files) {
  const list = files.length ? files.map((f) => path.resolve(f)) : walk(SRC).filter((f) => !DEV.includes(path.basename(f)));
  let count = 0;
  for (const file of list) {
    const src = fs.readFileSync(file, 'utf8');
    const lines = src.split('\n');
    const toks = lex(src).filter((t) => t.type !== 'comment');
    const inCall = new Set();
    for (let k = 0; k < toks.length; k++) {
      if (toks[k].type === 'id' && toks[k].v in CALLS && toks[k + 1]?.v === '(') {
        let depth = 0, j = k + 1;
        for (; j < toks.length; j++) { if (toks[j].v === '(') depth++; if (toks[j].v === ')') { depth--; if (!depth) break; } if (depth === 1 && toks[j].type === 'str') inCall.add(j); }
      }
    }
    toks.forEach((t, k) => {
      if (t.type !== 'str' || inCall.has(k)) return;
      const s = t.v ?? t.lit;
      if (!/[A-Za-z]{2,}[^\n]*\s[^\n]*[A-Za-z]{2,}/.test(s) && !/^[A-Z][a-z]{2,}$/.test(s)) return;
      if (toks[k - 1]?.v === 'from' || toks[k - 1]?.v === 'import') return;
      if (/\b(serif|cursive|monospace)\b|^(rgba?|hsla?)\(|^[\d.]+px |^#[0-9a-f]{3,8}$|^(bold|italic|normal) \d|^\d+px /i.test(s)) return; // colours, fonts
      const ln = lines[t.line - 1] ?? '';
      if (/i18n-skip/.test(ln)) return;
      count++;
      console.log(`${path.relative(ROOT, file)}:${t.line}  ${JSON.stringify(s).slice(0, 110)}`);
    });
  }
  console.log(`${count} literals`);
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'extract') await extract();
else if (cmd === 'check') { await extract({ quiet: true, write: false }); check(rest.filter((a) => !a.startsWith('--')), rest.includes('--strict')); }
else if (cmd === 'todo') { await extract({ quiet: true }); todo(rest[0], rest[1], rest[2]); }
else if (cmd === 'build') { const chk = rest.includes('--check'); await extract({ quiet: true, write: !chk }); build(chk); }
else if (cmd === 'untranslated') untranslated(rest);
else { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(2, 17).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exitCode = 2; }
