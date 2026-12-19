// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Keeping a word inside the free area of the picture (e.free, screen px), its width measured. The scenes name parts of a plate in
// world coordinates; on a narrow screen a word anchored at its part would run off the edge, so its anchor is moved. Two rules, as
// the scenes always had them (each helper is the formula the scenes carried as local copies):
//   mostlyOn   a word that is mostly on the picture is pulled in; one that is mostly off stays where it is
//   inside     the word is always pulled in (the caller has judged that it belongs on the picture)
// Both take the anchor as a screen x and say where the anchor goes; the caller turns it into world coordinates as before.
// The alpha gates and the hand keys of the labels stay with the scenes (their thresholds and key prefixes differ).

import { textWidth } from '../draw/measure.js';

const offOf = (align, w) => (align === 'right' ? w : align === 'center' ? w / 2 : 0);

/**
 * mostlyOn(e, text, sx, {size, align, margin = 4, wideStays}) -> {x, kept}: the anchor's screen x, and whether it is still sx's own
 * place (kept: the caller may then use the world position it started from). `wideStays`: a word wider than the free area stays too.
 */
export function mostlyOn(e, text, sx, { size = 14, align, margin = 4, wideStays = false } = {}) {
  const F = e.free, w = textWidth(text, size), off = offOf(align, w);
  const l0 = sx - off, seen = Math.min(F.x1, l0 + w) - Math.max(F.x0, l0);
  const l = seen < w / 2 || (wideStays && w > F.x1 - F.x0 - 8) ? l0 : Math.min(F.x1 - margin - w, Math.max(F.x0 + margin, l0));
  return { x: l + off, kept: l === l0 };
}

/** inside(e, text, sx, {size, align, margin = 6}) -> {x, l}: the anchor's screen x with the whole word inside the free area; l is its left edge. */
export function inside(e, text, sx, { size = 12, align = 'left', margin = 6 } = {}) {
  const F = e.free, w = textWidth(text, size);
  let l = align === 'right' ? sx - w : align === 'center' ? sx - w / 2 : sx;
  l = Math.min(F.x1 - margin - w, Math.max(F.x0 + margin, l));
  return { x: align === 'right' ? l + w : align === 'center' ? l + w / 2 : l, l };
}
