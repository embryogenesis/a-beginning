// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The layer of voices, the parts that are not the shell's wiring: which voices come in which order, and how a
// statement is set in the margin (wrapped, and in the largest handwriting that still fits). The statements are in
// src/data/voices.js; the crayon handwriting itself is in src/draw/hand.js (crayonTextCanvas).

import { voicesForScene } from '../data/voices.js';
import { CRAYON_FONT } from '../draw/hand.js';
import { LANG, breakPieces } from '../i18n/i18n.js';
import { quoteView } from '../i18n/data.js';

/**
 * How a statement is shown in the viewer's language (src/i18n/data.js, quoteView): the original when it is in that language,
 * else a translation marked as one (`note`), with the original one step away. An invented voice is our own sentence,
 * translated like any of our words, and never marked as a translation.
 */
export const voiceQuote = (v) => (v.invented ? { text: v.text, original: v.text, lang: LANG, note: null } : quoteView(v.text, v.lang, v.textTr, v.gloss));

/** The words that are shown for a statement. */
export const shownText = (v) => voiceQuote(v).text;

/**
 * The scene's voices in the order the viewer steps through them. With a phase (a key the scene's voiceMoment returned)
 * the voices placed at that moment come first, in the note's order; then the rest of the scene's voices, in the note's
 * order. Nothing is sorted by how strong it is: the note's order mixes pleasant and painful as the sources do.
 */
export function orderVoices(sceneId, phase) {
  const all = voicesForScene(sceneId);
  if (!phase) return all;
  return [...all.filter((v) => v.phase === phase), ...all.filter((v) => v.phase !== phase)];
}

/** Does the scene have any voice placed at this phase? */
export const hasPhase = (sceneId, phase) => voicesForScene(sceneId).some((v) => v.phase === phase);

let measureCtx = null;
function measurer() {
  if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
  return measureCtx;
}

/** Wrap `text` to `width` px at `size` px in the crayon font. The first `cutLines` lines are `cut` px shorter (they pass a corner that is taken). */
export function wrapVoice(text, size, width, cut = 0, cutLines = 0) {
  const g = measurer();
  g.font = `${size}px ${CRAYON_FONT}`;
  const lines = [];
  let cur = '';
  // pieces keep their trailing space; Japanese and Chinese break between words found by Intl.Segmenter
  for (const p of breakPieces(text)) {
    const t = cur + p;
    if (g.measureText(t.trimEnd()).width <= (lines.length < cutLines ? width - cut : width) || !cur.trim()) cur = t;
    else { lines.push(cur.trimEnd()); cur = p.trimStart(); }
  }
  if (cur.trim()) lines.push(cur.trimEnd());
  return lines;
}

/**
 * The largest size from `sizes` at which the statement fits the box; if even the smallest does not, the lines that fit,
 * with "…" at the end of the last. Returns {size, lh, lines, cut}.
 */
export function fitText(text, w, h, sizes, lead = 1.3, notch = null) {
  // notch {w, h}: the top right corner of the box is taken (the small cross that closes the voices); the lines beside it are shorter,
  // the lines below it run the full width
  const cutLines = (lh) => (notch ? Math.ceil(notch.h / lh) : 0);
  const t = text.replace(/\s+/g, ' ').trim();
  let last = null;
  for (const size of sizes) {
    const lh = Math.round(size * lead);
    const lines = wrapVoice(t, size, w - 4, notch ? notch.w : 0, cutLines(lh));
    last = { size, lh, lines, cut: false };
    if (lines.length * lh <= h + 2) return last;
  }
  const fit = Math.max(1, Math.floor((h + 2) / last.lh));
  const lines = last.lines.slice(0, fit);
  let tail = lines[lines.length - 1] ?? '';
  const g = measurer();
  g.font = `${last.size}px ${CRAYON_FONT}`;
  const tw = w - 4 - (notch && lines.length - 1 < cutLines(last.lh) ? notch.w : 0);
  while (tail.length > 1 && g.measureText(tail + '…').width > tw) tail = tail.slice(0, -1);
  lines[lines.length - 1] = tail.trimEnd().replace(/[,;:.\s]+$/, '') + '…';
  return { ...last, lines, cut: true };
}

/** Sizes tried, largest first: a column on a wide screen, a row above the strip on a phone. */
export const SIZES = { col: [26, 23, 21, 19, 17.5, 16, 15, 14], row: [17, 16, 15, 14.5] };
