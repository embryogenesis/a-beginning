// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Words on the canvas, measured in the font they are drawn in: how wide a label is, and a text broken into lines that
// fit a width. Lines break where breakPieces() allows (between words; for Japanese and Chinese, between their words).
//
//   textWidth(text, size, hand)           width in CSS px; hand 'label' (label(), the default) or 'crayon'
//   wrapText(text, width, size, o)        lines no wider than `width`; o.hand as above; o.chars: in English also at most
//                                         this many characters a line (the measure the scenes were laid out with, so that
//                                         English breaks where it always did; other languages break by width alone)
//   joinLines(lines)                      lines written to be read one under the other, joined into one text again (a space
//                                         between them, none between two Japanese or Chinese characters), to be broken anew
//   thinLabels(items, size, o)            words along a line (a strip's ticks) that would touch: the later one left out

import { LANG, breakPieces } from '../i18n/i18n.js';
import { LABEL_FONT, CRAYON_FONT } from './hand.js';

let mctx = null, lastFont = '';
const fontOf = (size, hand) => (hand === 'crayon' ? `${size}px ${CRAYON_FONT}` : LABEL_FONT.replace('{S}', size));
// Memos, bounded (cleared at the cap): the same words are measured and wrapped in every frame. The fonts are system fonts (no
// FontFace is loaded anywhere in src/), so a width does not change once measured; should a web font ever load, the memos are dropped when it is done.
const WIDTHS = new Map(), WRAPS = new Map();
const WIDTHS_MAX = 4000, WRAPS_MAX = 1500;
if (typeof document !== 'undefined' && document.fonts?.addEventListener) {
  document.fonts.addEventListener('loadingdone', () => { WIDTHS.clear(); WRAPS.clear(); lastFont = ''; });
}

/** The width of `text` in CSS px at `size`, in the plain hand ('label') or the crayon. */
export function textWidth(text, size, hand = 'label') {
  const s = String(text), k = hand + '|' + size + '|' + s;
  let w = WIDTHS.get(k);
  if (w === undefined) {
    if (!mctx) mctx = document.createElement('canvas').getContext('2d');
    const f = fontOf(size, hand);
    if (f !== lastFont) { mctx.font = f; lastFont = f; }
    w = mctx.measureText(s).width;
    if (WIDTHS.size >= WIDTHS_MAX) WIDTHS.clear();
    WIDTHS.set(k, w);
  }
  return w;
}

/** `text` broken into lines no wider than `width` px (a single word wider than that stands alone on its line). */
export function wrapText(text, width, size, o = {}) {
  const hand = o.hand ?? 'label', chars = LANG === 'en' && o.chars ? o.chars : Infinity;
  const s = String(text), k = hand + '|' + size + '|' + width + '|' + chars + '|' + LANG + '|' + s;
  const hit = WRAPS.get(k);
  if (hit) return hit.slice(); // a copy: callers may keep or change their lines
  const lines = [];
  let cur = '';
  for (const p of breakPieces(s)) {
    const t = cur + p;
    if (cur.trim() && (t.trim().length > chars || textWidth(t.trimEnd(), size, hand) > width)) { lines.push(cur.trimEnd()); cur = p.trimStart(); }
    else cur = t;
  }
  if (cur.trim()) lines.push(cur.trim());
  if (WRAPS.size >= WRAPS_MAX) WRAPS.clear();
  WRAPS.set(k, lines.slice());
  return lines;
}

const WIDE = /[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/u;
/** Lines joined into one text: a space between two lines, none where either side is a Japanese or Chinese character. */
export function joinLines(lines) {
  return lines.map((t) => String(t).trim()).filter(Boolean).reduce((a, t) => (!a ? t : a + (WIDE.test(a.slice(-1)) || WIDE.test(t[0]) ? '' : ' ') + t), '');
}

/**
 * Words side by side along a line (the ticks of a strip), each centred on its x ({x, label, keep}): a word that would come
 * closer than `gap` px to the one before it is left out (its label set to ''), unless it is marked keep, when the one before
 * gives way (if that one may). o.left: where the room starts (the right end of a word already standing there). Returns items.
 */
export function thinLabels(items, size, o = {}) {
  const gap = o.gap ?? 6;
  let prev = { r: o.left ?? -Infinity, keep: true };
  for (const t of items) {
    if (!t.label) continue;
    const w = textWidth(t.label, size);
    if (t.x - w / 2 >= prev.r + gap) prev = { r: t.x + w / 2, keep: !!t.keep, t };
    else if (t.keep && !prev.keep) { prev.t.label = ''; prev = { r: t.x + w / 2, keep: true, t }; }
    else if (!t.keep) t.label = '';
  }
  return items;
}
