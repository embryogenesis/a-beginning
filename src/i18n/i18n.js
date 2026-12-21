// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The words in the viewer's language.
//
// Message ids are the English text itself (gettext style), so the English stays readable where it is used and a change to it
// shows up at once as a missing translation (`node tools/i18n.mjs check`) instead of a silently stale one.
//
//   tr('A few arrive')                              a message
//   tr('{n} have reached the shell', { n })         with values: {name} is replaced; translators move it freely
//   trn(n, '{n} day', '{n} days')                   a count: plural forms chosen by Intl.PluralRules (Polish and Russian
//                                                   have more than two; a translation gives {one, few, many, other})
//   trx('chapter', 'Before')                        the same English needing different words elsewhere: a context
//
// Only literal strings can be found by the extractor: never pass a variable to tr() except for data fields that
// src/i18n/data.js lists. The catalog of a language is loaded before any other module of the app (src/main.js), so tr()
// may be called while a module is evaluated. A change of language reloads the page (see setLang): nothing has to redraw
// its words.

import { LOCALES, LOCALE_BY_CODE, SOURCE_LANG, matchLocale } from './locales.js';
import { DATA } from './data-fields.js';

export { LOCALES };
export let LANG = SOURCE_LANG;
let CAT = new Map();

const STORE = 'a-beginning.lang';
const fill = (s, vars) => (vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s);

/** A message in the viewer's language. */
export function tr(src, vars) {
  const v = CAT.get(src);
  return fill(typeof v === 'string' ? v : src, vars);
}

/** A message with a context, for the same English used in two senses. The catalog key is "[ctx] text". */
export function trx(ctx, src, vars) {
  const v = CAT.get(`[${ctx}] ${src}`);
  return fill(typeof v === 'string' ? v : src, vars);
}

let pluralRules = null;
/** A count. `one` and `other` are the English forms; {n} is the number, formatted for the language. */
export function trn(n, one, other, vars) {
  const v = CAT.get(`${one}|${other}`);
  const all = { n: fmtNum(n), ...vars };
  if (v && typeof v === 'object') {
    pluralRules ??= new Intl.PluralRules(LANG);
    return fill(v[pluralRules.select(n)] ?? v.other ?? other, all);
  }
  return fill(n === 1 ? one : other, all);
}

/**
 * A label set inside a sentence ("The clock is set to {label}"): English lowers the whole label, as the English text was
 * written; German keeps its capitals (nouns); Japanese and Chinese have no case; the other languages lower the first letter.
 */
export function midSentence(s) {
  s = String(s);
  if (LANG === 'en') return s.toLowerCase();
  if (LANG === 'de' || isCJK()) return s;
  return s.charAt(0).toLocaleLowerCase(LANG) + s.slice(1);
}

/** Words written to sit mid-sentence ("translated from German") standing on their own, as a sentence: the first letter raised. */
export function sentenceStart(s) {
  s = String(s);
  return s.charAt(0).toLocaleUpperCase(LANG) + s.slice(1);
}

/** Marks an English string for the extractor without translating it (for tables built before the words are needed). */
export const N_ = (s) => s;

/** A number in the language's own form (decimal comma etc.). */
const numFmts = new Map(); // one formatter per option set, for the current language (reset by loadLang)
export function fmtNum(x, opts) {
  if (typeof x !== 'number') return String(x);
  const k = opts ? JSON.stringify(opts) : '';
  let f = numFmts.get(k);
  if (!f) numFmts.set(k, (f = new Intl.NumberFormat(LANG, { maximumFractionDigits: 6, useGrouping: false, ...opts })));
  return f.format(x);
}

/** True when a message has a translation in the current language (English: always). */
export const hasTr = (src) => LANG === SOURCE_LANG || typeof CAT.get(src) === 'string';

/** The name of a language in the viewer's language ("German", "Deutsch", "德语"). */
let displayNames = null;
export function langName(code) {
  try { return (displayNames ??= new Intl.DisplayNames([LANG], { type: 'language' })).of(code) ?? code; } catch { return code; }
}

/** True for languages written without spaces between words: wrap them by Intl.Segmenter, not at spaces. */
export const isCJK = () => !!LOCALE_BY_CODE[LANG]?.cjk;

/**
 * The pieces at which a line may be broken: words with their following space for spaced scripts; for Japanese and Chinese,
 * the segments Intl.Segmenter finds, with punctuation kept on the piece before it. Joining the pieces gives the text back.
 */
let segmenter = null; // one per language (reset by loadLang)
export function breakPieces(text) {
  if (!isCJK() || typeof Intl.Segmenter !== 'function') return String(text).split(/(?<=\s)/);
  const out = [];
  segmenter ??= new Intl.Segmenter(LANG, { granularity: 'word' });
  for (const { segment } of segmenter.segment(String(text))) {
    if (out.length && /^[\s、。，．・：；！？）」』】〕%％,.:;!?)\]]+$/u.test(segment)) out[out.length - 1] += segment;
    else out.push(segment);
  }
  return out;
}

/** The language the page opens in: ?lang= in the address, else the viewer's last choice on this device, else the browser's. */
export function detectLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && LOCALE_BY_CODE[q]) return { code: q, chosen: true };
  let stored = null;
  try { stored = localStorage.getItem(STORE); } catch { /* storage blocked: fine */ }
  if (stored && LOCALE_BY_CODE[stored]) return { code: stored, chosen: true };
  return { code: matchLocale(navigator.languages?.length ? navigator.languages : [navigator.language]) ?? SOURCE_LANG, chosen: false };
}

// The catalog comes in groups (tools/i18n.mjs): these load with the page; each scene's own group loads with the scene
// (loadGroups, called by loadScene in src/scenes/index.js before the scene's module is evaluated).
export const START_GROUPS = ['shell', 'figures', ...DATA.filter((d) => !d.lazy).map((d) => d.group)]; // with the data the page needs at once (the cards, hard things, forces, the meditation)
let GROUP_LOADERS = null;
const groupsIn = new Map(); // group -> promise of its messages merged into CAT

/** Loads the catalog of a language (the start groups). Missing messages fall back to English. */
export async function loadLang(code) {
  let lang = LOCALE_BY_CODE[code] ? code : SOURCE_LANG;
  const cat = new Map();
  GROUP_LOADERS = null; groupsIn.clear();
  if (lang !== SOURCE_LANG) {
    try {
      const { GROUPS } = await import(`./${lang}/index.js`);
      const parts = await Promise.all(START_GROUPS.filter((g) => GROUPS[g]).map((g) => GROUPS[g]()));
      for (const part of parts) for (const [k, v] of Object.entries(part.default)) cat.set(k, v);
      GROUP_LOADERS = GROUPS;
      for (const g of START_GROUPS) groupsIn.set(g, Promise.resolve());
    } catch (e) {
      // LANG is set only once the catalog is in: a failed import leaves English, not English words under a CJK font stack
      console.warn(`No catalog for ${lang}; showing English.`, e);
      lang = SOURCE_LANG;
    }
  }
  LANG = lang;
  CAT = cat;
  pluralRules = null; numFmts.clear(); displayNames = null; segmenter = null;
  document.documentElement.lang = LANG;
  document.documentElement.dir = 'ltr';
  translateDom(document);
  return LANG;
}

/** Loads more groups of the current language's catalog (a scene's words); nothing to do in English. Resolves when they are in. */
export function loadGroups(names) {
  if (!GROUP_LOADERS) return Promise.resolve();
  const L = GROUP_LOADERS;
  return Promise.all(names.filter((g) => L[g]).map((g) => {
    if (!groupsIn.has(g)) {
      groupsIn.set(g, L[g]().then((m) => { if (GROUP_LOADERS === L) for (const [k, v] of Object.entries(m.default)) CAT.set(k, v); })
        .catch((e) => { groupsIn.delete(g); console.warn(`The ${g} words in ${LANG} did not load; showing English.`, e); }));
    }
    return groupsIn.get(g);
  }));
}

/**
 * Static words in the HTML: an element with data-i18n gets its own text translated; data-i18n-attr="aria-label title"
 * translates those attributes. The English in the HTML is the message id.
 */
export function translateDom(root) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    el.dataset.i18nSrc ??= el.textContent.trim();
    el.textContent = tr(el.dataset.i18nSrc);
  }
  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    for (const a of el.dataset.i18nAttr.split(/\s+/).filter(Boolean)) {
      const key = 'i18nSrc' + a.replace(/(^|-)([a-z])/g, (m, d, c) => c.toUpperCase());
      el.dataset[key] ??= el.getAttribute(a) ?? '';
      el.setAttribute(a, tr(el.dataset[key]));
    }
  }
}

let beforeSwitch = null;
/** The shell registers what has to be written into the address before the page reloads in another language; the function
 *  returns {dialogPending: true} while the dialog before the journey has not been passed. */
export const onBeforeLangSwitch = (fn) => { beforeSwitch = fn; };

/**
 * The viewer chose a language: it is kept on this device and written into the address (?lang=, so that a link carries it,
 * as decision 11/13 asks), and the page reloads in place, at the same chapter, moment and layers, without the dialog
 * "Before you begin" again.
 */
export function setLang(code) {
  if (!LOCALE_BY_CODE[code] || code === LANG) return;
  try { localStorage.setItem(STORE, code); } catch { /* the address still carries it */ }
  let r = null;
  try { r = beforeSwitch?.(); } catch (e) { console.warn(e); }
  // the dialog is skipped on the reload only when the viewer had already gone past it
  if (!r?.dialogPending) try { sessionStorage.setItem('a-beginning.no-dialog-once', '1'); } catch { /* the dialog shows again: harmless */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', code);
  location.replace(u.href);
}

/** True once, on the load after a change of language: the dialog before the journey is not shown again. */
export function consumeLangSwitch() {
  try {
    if (sessionStorage.getItem('a-beginning.no-dialog-once') !== '1') return false;
    sessionStorage.removeItem('a-beginning.no-dialog-once');
    return true;
  } catch { return false; }
}
