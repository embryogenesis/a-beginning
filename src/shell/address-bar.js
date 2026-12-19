// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Writing the address bar (DEVELOPMENT.md, "The address bar"). Pretty form: /<n>-<slug>/ is the chapter; the anchor holds what the
// viewer set by hand (part, t, clock, zoom, voices, age, and the scene's own state once the viewer has touched it). Defaults
// are left out. Entering a scene pushes a history entry, changes within a scene replace it (at most about once a second while
// running; at once on pause, on the end of a drag or scrub, on a clock, zoom or layer change). The old query form
// (?scene=...) is never rewritten. Reading an address (Back, an edited anchor) stays in the shell: it opens scenes.

import { ANCHOR_KEYS, addressOf, num, reflectionAddress } from './address.js';
import { chapterOf } from '../scenes/index.js';

/**
 * `S` the shell state, `A` the address state ({pretty, ready, busy, last, at, search}), `view` the camera,
 * `hasForces()` whether the scene on show has arrows. Returns {flush, push, writeReflection, reflUrl, setParam}.
 */
export function createAddressBar({ S, A, view, hasForces }) {
  function anchorPairs() {
    const sc = S.scene, ch = chapterOf(sc.id);
    const pairs = [];
    const part = ch.scenes.indexOf(sc.id);
    if (part > 0) pairs.push(['part', part + 1]);
    if (S.t >= 0.05) pairs.push(['t', Math.round(S.t * 100) / 100]);
    if (S.clockId !== sc.defaultClock) pairs.push(['clock', S.clockId]);
    // a scene that opens by itself on another rung: the default rung is written once the opening has happened
    if (view.rungIndex !== sc.defaultRung || (sc.opening && S.openingDone)) pairs.push(['zoom', view.rungIndex]);
    if (S.layerSet) pairs.push(['voices', S.layer ? 1 : 0]); // only once set by hand, in both states; no pair = the device's default
    if (S.forcesSet && hasForces()) pairs.push(['forces', S.forces ? 1 : 0]); // only once set by hand, in both states; no pair = on
    if (S.conv === 'ga') pairs.push(['age', 'ga']);
    if (S.touched && S.inst.state) {
      let st = {};
      try { st = S.inst.state() || {}; } catch (e) { console.error(e); }
      for (const [k, v] of Object.entries(st)) {
        if (ANCHOR_KEYS.includes(k)) continue;
        if (typeof v === 'number' && Number.isFinite(v)) pairs.push([k, num(v)]);
        else if (typeof v === 'string' && v !== '') pairs.push([k, v]);
        else if (typeof v === 'boolean') pairs.push([k, v ? 1 : 0]);
      }
    }
    return pairs;
  }
  function currentAddress() {
    const ch = chapterOf(S.scene.id);
    return ch ? addressOf(ch, anchorPairs(), A.search) : null;
  }
  const canWrite = () => A.pretty && A.ready && !A.busy && S.mode === 'scene' && S.scene && S.inst;

  /** The one write: stamp the time, skip an address that is already the current one, else replace or push the entry. */
  function write(url, push) {
    A.at = performance.now();
    if (!url || url === location.href) return;
    if (push) history.pushState(null, '', url); else history.replaceState(null, '', url);
    A.last = location.href;
  }
  /** A change within the scene: the same history entry gets the new anchor. push = the viewer goes to a scene: a new entry. */
  function writeAddress(push) {
    if (!canWrite()) return;
    try { write(currentAddress(), push); } catch (e) { /* the address bar is a convenience */ }
  }

  /** The address of the page "Reflection" at a section (or the top). */
  const reflUrl = (id) => {
    if (A.pretty) return reflectionAddress(id, A.search);
    const u = new URL(location.href);
    u.hash = id || '';
    return u.href;
  };
  /** Write the address of the page at a section (or the top). push = the viewer arrives; otherwise the entry's anchor is replaced. */
  function writeReflection(id, push = false) {
    if (!A.ready || A.busy || S.mode !== 'reflection') return;
    try { write(reflUrl(id), push); } catch (e) { /* the address bar is a convenience */ }
  }

  /** ?layer= or ?forces= in the old query form, written once the viewer has set it (the pretty form carries it in the anchor). */
  function setParam(key, value) {
    if (A.pretty) return;
    try {
      const u = new URL(location.href);
      u.searchParams.set(key, value);
      history.replaceState(null, '', u.href);
    } catch (e) { /* the address bar is a convenience */ }
  }

  return { flush: () => writeAddress(false), push: () => writeAddress(true), writeReflection, reflUrl, setParam };
}
