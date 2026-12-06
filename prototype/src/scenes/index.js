// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The registry of scenes and chapters. A scene author replaces only their own
// file (c0.js, s1.js .. s7.js, c6.js .. c13.js); nothing here changes.
// ORDER is the journey: c0, s1 .. s7, c6 .. c13. CHAPTERS says which scenes
// make up each chapter (chapters 1-5 are the first chapter's seven scenes).

import c0 from './c0.js';
import s1 from './s1.js';
import s2 from './s2.js';
import s3 from './s3.js';
import s4 from './s4.js';
import s5 from './s5.js';
import s6 from './s6.js';
import s7 from './s7.js';
import c6 from './c6.js';
import c7 from './c7.js';
import c8 from './c8.js';
import c9 from './c9.js';
import c10 from './c10.js';
import c11 from './c11.js';
import c12 from './c12.js';
import c13 from './c13.js';
import hands from './hands.js';
import figuresheet from './figuresheet.js';

export const ORDER = [c0, s1, s2, s3, s4, s5, s6, s7, c6, c7, c8, c9, c10, c11, c12, c13];
export const SCENES = Object.fromEntries([...ORDER, hands, figuresheet].map((s) => [s.id, s]));
export const getScene = (id) => SCENES[id];
export const nextScene = (id) => ORDER[ORDER.findIndex((s) => s.id === id) + 1] ?? null;
export const prevScene = (id) => ORDER[ORDER.findIndex((s) => s.id === id) - 1] ?? null;

/**
 * The chapters of the journey (titles from the chapter table). `short` is the name on the ribbon; `slug` is the chapter's
 * name in the address (`/3-the-egg/`): the short name in lower case with hyphens. `tools/gen-pages.mjs` reads it too.
 * Chapters 1-5 are the first chapter's scenes s1-s7: ch.1 = s1, ch.2 = s2, ch.3 = s3, ch.4 = s4 and s5, ch.5 = s6 and s7.
 */
export const CHAPTERS = [
  { n: 0, short: 'Before', slug: 'before', title: 'Before', scenes: ['c0'] },
  { n: 1, short: 'Parents', slug: 'parents', title: 'The meeting of the parents', scenes: ['s1'] },
  { n: 2, short: 'Carried', slug: 'carried', title: 'Being carried', scenes: ['s2'] },
  { n: 3, short: 'The egg', slug: 'the-egg', title: 'The egg’s own way', scenes: ['s3'] },
  { n: 4, short: 'Meeting', slug: 'meeting', title: 'Meeting', scenes: ['s4', 's5'] },
  { n: 5, short: 'First day', slug: 'first-day', title: 'Fusion and the first day', scenes: ['s6', 's7'] },
  { n: 6, short: 'The tube', slug: 'the-tube', title: 'Down the tube', scenes: ['c6'] },
  { n: 7, short: 'Hatching', slug: 'hatching', title: 'Hatching and implantation', scenes: ['c7'] },
  { n: 8, short: 'First form', slug: 'first-form', title: 'The first form', scenes: ['c8'] },
  { n: 9, short: 'Found', slug: 'found', title: 'Being found', scenes: ['c9'] },
  { n: 10, short: 'A body', slug: 'a-body', title: 'Becoming a body', scenes: ['c10'] },
  { n: 11, short: 'Womb', slug: 'womb', title: 'In the womb', scenes: ['c11'] },
  { n: 12, short: 'Birth', slug: 'birth', title: 'Birth', scenes: ['c12'] },
  { n: 13, short: 'Arrival', slug: 'arrival', title: 'Arrival', scenes: ['c13'] },
];
for (const c of CHAPTERS) for (const id of c.scenes) { const s = SCENES[id]; if (s && s.chapter == null) s.chapter = c.n; }
export const chapterOf = (id) => CHAPTERS.find((c) => c.scenes.includes(id)) ?? null;
/** A chapter counts as built when any of its scenes is. */
export const chapterBuilt = (c) => c.scenes.some((id) => SCENES[id] && SCENES[id].built);

/**
 * The page after the journey: "Reflection", a chapter without a number (what schools of prenatal psychology say can repeat later in
 * life, by stage). It is not a scene: the shell shows it as HTML (src/shell/reflection.js). `id` is what the ribbon and goScene take;
 * `slug` is its directory in the address (`/reflection/`), which `tools/gen-pages.mjs` writes.
 */
export const REFLECTION_PAGE = { id: 'reflection', slug: 'reflection' };
