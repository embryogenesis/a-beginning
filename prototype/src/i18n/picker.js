// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The language picker: a plain <select> of the languages by their own names, so that it works with a keyboard, a screen
// reader and a phone's own picker. One is placed on every screen (the arrival, the dialog before the journey, the top bar,
// the centring page, the About box); each slot is an element with the class "lang-slot".

import { LOCALES, LANG, setLang, tr } from './i18n.js';

let n = 0;
export function langPicker() {
  const id = `lang-${++n}`;
  const wrap = document.createElement('span');
  wrap.className = 'lang-picker';
  const label = document.createElement('label');
  label.htmlFor = id;
  label.className = 'lang-glyph';
  label.title = tr('Language');
  label.textContent = '文A';
  label.setAttribute('aria-hidden', 'true');
  const sel = document.createElement('select');
  sel.id = id;
  sel.setAttribute('aria-label', LANG === 'en' ? 'Language' : `${tr('Language')} (Language)`);
  for (const l of LOCALES) {
    const o = document.createElement('option');
    o.value = l.code;
    o.lang = l.code;
    o.textContent = l.name;
    if (l.code === LANG) o.selected = true;
    sel.append(o);
  }
  sel.addEventListener('change', () => setLang(sel.value));
  // the frame's keys (space = pause, arrows = scrub) must not act while the picker has the focus
  sel.addEventListener('keydown', (e) => e.stopPropagation());
  // the short form (a narrow top bar): the glyph and the code, with the select laid invisibly over them
  const code = document.createElement('span');
  code.className = 'lang-code';
  code.setAttribute('aria-hidden', 'true');
  code.textContent = LANG.split('-')[0].toUpperCase();
  wrap.append(label, code, sel);
  return wrap;
}

/** Fills every empty .lang-slot under root with a picker. */
export function mountLangPickers(root = document) {
  for (const slot of root.querySelectorAll('.lang-slot')) if (!slot.firstChild) slot.append(langPicker());
}
