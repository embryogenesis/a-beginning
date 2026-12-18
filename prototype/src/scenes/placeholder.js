// SPDX-License-Identifier: AGPL-3.0-or-later
//
// An honest placeholder for a chapter or scene that is not built yet. A scene
// file such as c6.js starts out as `export default makePlaceholder({...})`;
// its author replaces the whole file with a real scene (see README, "Writing
// a scene"). Nothing else needs to change.
//
// Options: id, title, blurb, chapter (0-13; the hard entries and factoids of
// that chapter are listed from src/data), hard (ids; default: every entry of
// the chapter), states (optional: [{id, label, age, size, band}] - a
// placeholder may show real values of its chapter, one per button, to prove
// the shell's age, size and band displays; nothing else is claimed).

import { PALETTE } from '../draw/paper.js';
import { hardIdsForChapter } from '../data/hard.js';
import { tr } from '../i18n/i18n.js';

export function makePlaceholder({ id, title, blurb, chapter = null, hard = null, states = null, last = false }) {
  const label = chapter == null ? title : tr('Chapter {n} · {title}', { n: chapter, title });
  return {
    id,
    title,
    chapter,
    blurb: blurb ?? title,
    built: false,
    hint: tr('Not built yet. The ribbon above goes to the other chapters.'),
    clocks: [{ id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('Nothing moves here yet.') }],
    defaultClock: 'real',
    rungs: [{ id: 'only', label: tr('The page'), x: 0, y: 0, span: 1000, spanUm: null }],
    defaultRung: 0,
    factoids: [],
    hard: hard ?? (chapter == null ? [] : hardIdsForChapter(chapter)),
    invented: [tr('everything on this page: it is a placeholder, not a drawing of anything')],
    thresholdText: last
      ? tr('This is as far as the journey goes for now. This chapter is not built yet.')
      : tr('This chapter is not built yet. You can go on to the next one.'),
    create() {
      let cur = states ? states[0].id : null;
      const state = () => (states ? states.find((s) => s.id === cur) : null);
      return {
        t: 0,
        update(dt, env) { this.t += dt * env.clock.rate; },
        draw(g, env) {
          const h = env.hand;
          h.blob(0, 0, 330, 250, { key: 'ph', standing: 'invented', wash: PALETTE.cream, washAlpha: 0.18, irregular: 0.05, tag: false });
          h.label(tr('This chapter is not built yet.'), 0, -10, { size: 22, align: 'center', key: 'a' });
          h.label(label, 0, 34, { size: 15, align: 'center', key: 'b' });
        },
        elements() {
          return [{
            id: 'placeholder', label: tr('A placeholder'), standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: 300 },
            what: tr('The place where {label} will be.', { label }),
            setting: tr('not built'),
            how: tr('Nothing is drawn here yet, and nothing on this page is a claim about the body. The line is dotted because the page itself is made up.'),
            source: tr('our own drawing; no source'),
          }];
        },
        describe() {
          const s = state();
          return s
            ? tr('{label} has not been built yet. The page is empty apart from a dotted outline and these words. The values shown at the edge of the page are real ones for {state}. You can use the ribbon to go to another chapter, or rest to return to the egg.', { label, state: s.label.toLowerCase() })
            : tr('{label} has not been built yet. The page is empty apart from a dotted outline and these words. You can use the ribbon to go to another chapter, or rest to return to the egg.', { label });
        },
        done() { return this.t >= 2; },
        actions() { return states ? states.map((s) => ({ id: s.id, label: s.label, pressed: s.id === cur })) : []; },
        onAction(aid) { if (states && states.some((s) => s.id === aid)) cur = aid; },
        age() { return state()?.age ?? null; },
        size() { return state()?.size ?? null; },
        band() { return state()?.band ?? null; },
      };
    },
  };
}
