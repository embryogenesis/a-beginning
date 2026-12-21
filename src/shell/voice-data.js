// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The voices (src/data/voices.js), loaded once the page is up rather than with it: the front page does not show them, and
// they are the largest piece of data with their translations. Until they are in, a scene has no voices (an empty list); the
// shell loads them before it enters a scene (app.js, whenLoaded), so a viewer never sees a scene without them.

import { loadData } from '../i18n/data.js';

let mod = null;
let pending = null;
/** The voices of a scene ([] until loaded). */
export const voicesForScene = (id) => (mod ? mod.voicesForScene(id) : []);
/** Voices by id ({} until loaded). */
export let VOICE_BY_ID = {};
/** The scenes with few voices, and what to say there ({} until loaded). */
export let VOICE_THIN = {};
/** Loads the voices with their words in the viewer's language; a second call returns the same promise. */
export function loadVoices() {
  return (pending ??= loadData('voices').then((m) => { mod = m; VOICE_BY_ID = m.VOICE_BY_ID; VOICE_THIN = m.VOICE_THIN; return m; },
    (e) => { pending = null; throw e; }));
}
