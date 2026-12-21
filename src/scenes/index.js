// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The registry of scenes and chapters. ORDER is the journey: c0, s1 .. s7, c6 .. c13 (all sixteen are built; each is its own file,
// c0.js, s1.js .. s7.js, c6.js .. c13.js). hands.js and figuresheet.js are the two developer sheets: they are in SCENES (reachable by
// `?scene=hands`, `?scene=figures`) but not in ORDER. A new scene is imported here and added to ORDER and to its chapter in CHAPTERS.
// CHAPTERS says which scenes make up each chapter (chapters 1-5 are the first chapter's seven scenes).

import { tr, trx, loadGroups } from '../i18n/i18n.js';

// What the page knows about every scene before its code is loaded: its id and its name (the ribbon names the scenes of a
// chapter with two). The code of a scene, with the figures it draws and its words in the viewer's language, is loaded the
// first time the scene is entered (loadScene), so that the page comes up with the one scene it shows. The name here must be
// the module's own `title`: loadScene says so in the console when they differ.
const META = [
  ['c0', tr('Before'), () => import('./c0.js')],
  ['s1', tr("The parents' meeting"), () => import('./s1.js')],
  ['s2', tr('Carried, then waiting'), () => import('./s2.js')],
  ['s3', tr("The egg's own way"), () => import('./s3.js')],
  ['s4', tr('A few arrive'), () => import('./s4.js')],
  ['s5', tr('Through the shell'), () => import('./s5.js')],
  ['s6', tr('The touch, the joining, the first pulse, the closing'), () => import('./s6.js')],
  ['s7', tr('The first day, and rest'), () => import('./s7.js')],
  ['c6', tr('Down the tube'), () => import('./c6.js')],
  ['c7', tr('Hatching and implantation'), () => import('./c7.js')],
  ['c8', tr('The first form'), () => import('./c8.js')],
  ['c9', tr('Being found'), () => import('./c9.js')],
  ['c10', tr('Becoming a body'), () => import('./c10.js')],
  ['c11', tr('In the womb'), () => import('./c11.js')],
  ['c12', tr('Birth'), () => import('./c12.js')],
  ['c13', tr('Arrival'), () => import('./c13.js')],
  ['hands', 'The seven hands', () => import('./hands.js'), 'dev'], // i18n-skip: developer sheet
  ['figures', 'The shared figures', () => import('./figuresheet.js'), 'dev'], // i18n-skip: developer sheet
].map(([id, title, load, group]) => ({ id, title, built: true, load, group: group ?? id }));
const META_BY_ID = Object.fromEntries(META.map((m) => [m.id, m]));

/** The journey, as what is known before loading: [{id, title, built}]. */
export const ORDER = META.filter((m) => m.group !== 'dev');
/** The scenes loaded so far, by id. */
export const SCENES = {};
/** A scene that is loaded (else null: loadScene first). */
export const getScene = (id) => SCENES[id] ?? null;
/** What is known of a scene before it is loaded (id, title, built), or null for an unknown id. */
export const sceneInfo = (id) => SCENES[id] ?? META_BY_ID[id] ?? null;
export const isScene = (id) => id in META_BY_ID;
export const nextScene = (id) => ORDER[ORDER.findIndex((s) => s.id === id) + 1] ?? null;

const pending = {};
/**
 * Loads a scene (its words in the viewer's language first, so that the module's words are translated while it is evaluated)
 * and returns it; a second call returns the same promise. Rejects for an unknown id.
 */
export function loadScene(id) {
  if (SCENES[id]) return Promise.resolve(SCENES[id]);
  const m = META_BY_ID[id];
  if (!m) return Promise.reject(new Error('unknown scene ' + id));
  return (pending[id] ??= (async () => {
    await loadGroups([m.group]);
    const scene = (await m.load()).default;
    if (scene.id !== id) throw new Error(`scene module ${id} says it is ${scene.id}`);
    if (scene.title !== m.title) console.error(`scene ${id}: the name in scenes/index.js (${m.title}) differs from the module's (${scene.title})`);
    const ch = CHAPTERS.find((c) => c.scenes.includes(id));
    if (ch && scene.chapter == null) scene.chapter = ch.n;
    SCENES[id] = scene;
    return scene;
  })().catch((e) => { delete pending[id]; throw e; }));
}
/** Every scene (the checks, which walk through all of them without waiting). */
export const loadAllScenes = () => Promise.all(META.map((m) => loadScene(m.id)));

/**
 * The chapters of the journey (titles from the chapter table). `short` is the name on the ribbon; `slug` is the chapter's
 * name in the address (`/3-the-egg/`): the short name in lower case with hyphens. `tools/gen-pages.mjs` reads it too.
 * Chapters 1-5 are the first chapter's scenes s1-s7: ch.1 = s1, ch.2 = s2, ch.3 = s3, ch.4 = s4 and s5, ch.5 = s6 and s7.
 */
export const CHAPTERS = [
  { n: 0, short: trx('chapter', 'Before'), slug: 'before', title: trx('chapter', 'Before'), scenes: ['c0'] },
  { n: 1, short: trx('chapter', 'Parents'), slug: 'parents', title: trx('chapter', 'The meeting of the parents'), scenes: ['s1'] },
  { n: 2, short: trx('chapter', 'Carried'), slug: 'carried', title: trx('chapter', 'Being carried'), scenes: ['s2'] },
  { n: 3, short: trx('chapter', 'The egg'), slug: 'the-egg', title: trx('chapter', 'The egg’s own way'), scenes: ['s3'] },
  { n: 4, short: trx('chapter', 'Meeting'), slug: 'meeting', title: trx('chapter', 'Meeting'), scenes: ['s4', 's5'] },
  { n: 5, short: trx('chapter', 'First day'), slug: 'first-day', title: trx('chapter', 'Fusion and the first day'), scenes: ['s6', 's7'] },
  { n: 6, short: trx('chapter', 'The tube'), slug: 'the-tube', title: trx('chapter', 'Down the tube'), scenes: ['c6'] },
  { n: 7, short: trx('chapter', 'Hatching'), slug: 'hatching', title: trx('chapter', 'Hatching and implantation'), scenes: ['c7'] },
  { n: 8, short: trx('chapter', 'First form'), slug: 'first-form', title: trx('chapter', 'The first form'), scenes: ['c8'] },
  { n: 9, short: trx('chapter', 'Found'), slug: 'found', title: trx('chapter', 'Being found'), scenes: ['c9'] },
  { n: 10, short: trx('chapter', 'A body'), slug: 'a-body', title: trx('chapter', 'Becoming a body'), scenes: ['c10'] },
  { n: 11, short: trx('chapter', 'Womb'), slug: 'womb', title: trx('chapter', 'In the womb'), scenes: ['c11'] },
  { n: 12, short: trx('chapter', 'Birth'), slug: 'birth', title: trx('chapter', 'Birth'), scenes: ['c12'] },
  { n: 13, short: trx('chapter', 'Arrival'), slug: 'arrival', title: trx('chapter', 'Arrival'), scenes: ['c13'] },
];
export const chapterOf = (id) => CHAPTERS.find((c) => c.scenes.includes(id)) ?? null;
/** A chapter counts as built when any of its scenes is. */
export const chapterBuilt = (c) => c.scenes.some((id) => sceneInfo(id)?.built);

/**
 * The page after the journey: "Reflection", a chapter without a number (what schools of prenatal psychology say can repeat later in
 * life, by stage). It is not a scene: the shell shows it as HTML (src/shell/reflection.js). `id` is what the ribbon and goScene take;
 * `slug` is its directory in the address (`/reflection/`), which `tools/gen-pages.mjs` writes.
 */
export const REFLECTION_PAGE = { id: 'reflection', slug: 'reflection' };
