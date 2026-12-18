// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The languages of the interface. English is the source: every message id is the English text itself (see src/i18n/i18n.js).
// `name` is the language's own name (an autonym), shown as it is in every interface language, so that a viewer who cannot
// read the current one still finds their own. `match` lists the browser tags (lower case, prefix match) that pick it.
// `crayon` is the handwriting stack for the voices' crayon hand where the default Latin faces lack the script.

export const SOURCE_LANG = 'en';

export const LOCALES = [
  { code: 'en', name: 'English', match: ['en'] },
  { code: 'de', name: 'Deutsch', match: ['de'] },
  { code: 'es', name: 'Español', match: ['es'] },
  { code: 'fr', name: 'Français', match: ['fr'] },
  { code: 'it', name: 'Italiano', match: ['it'] },
  { code: 'pt', name: 'Português', match: ['pt'] },
  { code: 'nl', name: 'Nederlands', match: ['nl'] },
  { code: 'pl', name: 'Polski', match: ['pl'] },
  { code: 'ru', name: 'Русский', match: ['ru'], crayon: '"Comic Sans MS", "Segoe Print", cursive' },
  { code: 'ja', name: '日本語', match: ['ja'], crayon: '"Klee", "Klee One", "Hiragino Maru Gothic ProN", "Yu Gothic", cursive', cjk: true },
  { code: 'zh-Hans', name: '简体中文', match: ['zh'], crayon: '"Kaiti SC", "STKaiti", "KaiTi", "Hannotate SC", cursive', cjk: true },
];

export const LOCALE_BY_CODE = Object.fromEntries(LOCALES.map((l) => [l.code, l]));

/** The best locale for a list of browser language tags ("de-AT", "zh-TW" ...), or null. */
export function matchLocale(tags) {
  for (const raw of tags || []) {
    const tag = String(raw).toLowerCase();
    const exact = LOCALES.find((l) => l.code.toLowerCase() === tag);
    if (exact) return exact.code;
    const pre = LOCALES.find((l) => l.match.some((m) => tag === m || tag.startsWith(m + '-')));
    if (pre) return pre.code;
  }
  return null;
}
