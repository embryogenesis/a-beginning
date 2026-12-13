// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Pretty permalinks: the path is the chapter, the anchor is what the viewer set by hand.
//   /4-meeting/#part=2&t=41&clock=hours&zoom=1&voices=1&forces=0
// The site root is found from document.baseURI, so the page works at any sub-path, and a chapter directory made by
// tools/gen-pages.mjs (which adds <base href="../">) finds the same root. Every URL written here is absolute: a <base>
// changes how relative URLs and a bare "#..." resolve.

import { CHAPTERS, REFLECTION_PAGE } from '../scenes/index.js';

/** Keys the shell owns in the anchor; a scene's own state keys must not use them. */
export const ANCHOR_KEYS = ['part', 't', 'clock', 'zoom', 'voices', 'forces', 'age'];

/** The site root as a URL (the directory of the page, or the <base>). Taken once, before the first pushState: without a
 *  <base>, document.baseURI follows the address, and the root would move with it. */
const ROOT = new URL('./', document.baseURI);
export const siteRoot = () => ROOT;

/** The path of a chapter below the root: "3-the-egg/". */
export const chapterPath = (c) => `${c.n}-${c.slug}/`;

/** The chapter the page address names (a chapter path below the root, with or without index.html), or null. */
export function chapterAtLocation(loc = location) {
  const root = siteRoot().pathname;
  if (!loc.pathname.startsWith(root)) return null;
  const rest = loc.pathname.slice(root.length).replace(/index\.html$/, '');
  const m = /^(\d+)-[a-z0-9-]+\/?$/.exec(rest);
  return m ? CHAPTERS.find((c) => c.n === Number(m[1])) ?? null : null;
}

/** The page "Reflection" (no number): /reflection/, or /reflection/#s-12-2 for one of its sections. */
export function reflectionAtLocation(loc = location) {
  const root = siteRoot().pathname;
  if (!loc.pathname.startsWith(root)) return false;
  const rest = loc.pathname.slice(root.length).replace(/index\.html$/, '');
  return rest === REFLECTION_PAGE.slug + '/' || rest === REFLECTION_PAGE.slug;
}
/** The absolute address of the page, at a section (its id, as it stands in the anchor) or at the top. */
export function reflectionAddress(sectionId, search = '') {
  const u = new URL(REFLECTION_PAGE.slug + '/', siteRoot());
  u.search = search;
  u.hash = sectionId || '';
  return u.href;
}
/** The section a hash names ("#s-12-2" -> "s-12-2"), or null. */
export const sectionOfHash = (hash = location.hash) => { const h = String(hash).replace(/^#/, ''); return /^s-[a-z0-9-]+$/.test(h) ? h : null; };

/** "#a=1&b=x" -> {a: '1', b: 'x'} */
export function parseAnchor(hash = location.hash) {
  const out = {};
  for (const [k, v] of new URLSearchParams(String(hash).replace(/^#/, ''))) out[k] = v;
  return out;
}

/** [['t', 41], ['clock', 'hours']] -> "t=41&clock=hours" (no leading "#") */
export const formatAnchor = (pairs) => pairs.map(([k, v]) => `${k}=${encodeURIComponent(String(v)).replace(/%3A/gi, ':')}`).join('&');

/** The absolute address of a chapter with an anchor and the query that is kept (developer flags). */
export function addressOf(chapter, pairs, search = '') {
  const u = new URL(chapterPath(chapter), siteRoot());
  u.search = search;
  u.hash = pairs.length ? formatAnchor(pairs) : '';
  return u.href;
}

/** The query as it is kept in a pretty address: the developer flags stay; the old form's own keys and the one-shot openers (card, panel) do not. */
export function keptSearch(search = location.search) {
  const q = new URLSearchParams(search);
  for (const k of ['scene', 't', 'clock', 'rung', 'layer', 'forces', 'voice', 'card', 'panel']) q.delete(k);
  const s = q.toString();
  return s ? '?' + s : '';
}

/** A number for the address: six significant digits, no trailing zeros. */
export const num = (x) => Number(Number(x).toPrecision(6));
