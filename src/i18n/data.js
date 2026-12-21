// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Puts the translations of the data modules in place (the fields src/i18n/data-fields.js lists). Called once by
// src/main.js after the catalog is loaded and before the shell starts, so every module that reads the data reads it in
// the viewer's language. For a quotation the original stays in its field; see quoteView().

import { DATA, strings } from './data-fields.js';
import { LANG, tr, hasTr, langName, loadGroups } from './i18n.js';

const localized = new Set(); // the groups whose words are in (a module namespace takes no marks of its own)

/** Puts the viewer's language into the data the page needs at once (the groups not marked lazy). */
export async function localizeData() {
  await Promise.all(DATA.filter((d) => !d.lazy).map((d) => localizeGroup(d)));
}

const loaded = new Map();
/** A lazy data module (voices, Reflection), with its words in the viewer's language; loaded once. */
export function loadData(group) {
  const d = DATA.find((x) => x.group === group);
  if (!loaded.has(group)) loaded.set(group, loadGroups([group]).then(() => localizeGroup(d)).catch((e) => { loaded.delete(group); throw e; }));
  return loaded.get(group);
}

async function localizeGroup(d) {
  const m = await d.load();
  if (LANG === 'en' || localized.has(d.group)) return m;
  localized.add(d.group);
  {
    d.walk(m, (obj, key, kind) => {
      const v = obj[key];
      if (kind === 'text') {
        obj[key] = Array.isArray(v) ? v.map((s) => (typeof s === 'string' ? tr(s) : s)) : tr(v); // i18n-ok: data fields, extracted from data-fields.js
      } else if (kind === 'quote') {
        const tl = (s) => (hasTr(s) ? tr(s) : null); // i18n-ok: quote fields, extracted from data-fields.js
        obj[key + 'Tr'] = Array.isArray(v) ? v.map(tl) : tl(v);
      }
    });
  }
  return m;
}

/**
 * How a quotation is shown in the viewer's language (decision 11: in the user's language; where that is a translation it
 * is marked as one and the original is one step away).
 *   text      what to show first
 *   original  the words as the source has them
 *   lang      the language of the original
 *   note      null when the text is the original; else the words that mark it ("translated from German")
 * `tr` is the translation put beside the field by localizeData (or null); `gloss` the English gloss of the corpus note.
 */
export function quoteView(original, lang = 'en', tr_ = null, gloss = null) {
  const L = lang || 'en';
  if (L === LANG) return { text: original, original, lang: L, note: null };
  const shown = tr_ ?? (LANG === 'en' ? gloss : null);
  if (shown) return { text: shown, original, lang: L, note: tr('translated from {language}', { language: langName(L) }) };
  // no translation into this language: the English gloss if there is one, else the original
  if (gloss) return { text: gloss, original, lang: L, note: tr('translated from {language} into English', { language: langName(L) }) };
  return { text: original, original, lang: L, note: null };
}

export { strings };
