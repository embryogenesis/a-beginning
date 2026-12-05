// SPDX-License-Identifier: AGPL-3.0-or-later
//
// What the shell says quietly beside a scene, when the scene supplies it:
//   age(env)  -> {days} | {weeks}, uncertain?   since fertilisation; shown in both conventions
//   size(env) -> {wholeMm, innerMm?, wholeLabel?, innerLabel?, innerName?, setting, source, standing?, standingWords?}
//   band(env) -> {text, standing}               one line: what reaches the child now
// A scene that gives nothing shows nothing. Sizes are of the whole child (placenta, sac,
// membranes and cord included) unless the scene's words say "the embryo" or "the fetus".

import { drawStroke, drawLabel } from '../draw/hand.js';
import { rngFor } from '../draw/rng.js';

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/** days (a number) as words: "5 days", "3 weeks", "3 weeks 5 days". */
export function spanWords(days, wholeWeeks = false) {
  const d = Math.round(days);
  if (d < 14) return plural(d, 'day');
  const w = Math.floor(d / 7), r = d % 7;
  if (wholeWeeks || r === 0) return plural(w, 'week');
  return `${plural(w, 'week')} ${plural(r, 'day')}`;
}

/**
 * Both ways of counting. `age` is {days} or {weeks} since fertilisation; the pregnancy count from the last
 * period is two weeks more (a 28-day cycle with ovulation on day 14; it can be off by days for one woman).
 * Returns {pf, ga} as words, e.g. {pf: 'about 7 days since conception', ga: 'about 3 weeks since the last period'}.
 */
export function ageWords(age) {
  if (!age) return null;
  const weeksGiven = age.weeks != null && age.days == null;
  const d = weeksGiven ? age.weeks * 7 : age.days;
  if (!Number.isFinite(d)) return null;
  const ab = age.uncertain ? 'about ' : '';
  const pf = d <= 0 ? (age.uncertain ? 'about the day of conception' : 'the day of conception') : `${ab}${spanWords(d, weeksGiven)} since conception`;
  const ga = `${ab}${spanWords(d + 14, weeksGiven)} since the last period`;
  return { pf, ga };
}

/** A length in millimetres as words. */
export function fmtMm(mm) {
  if (mm < 1) return `${Number(mm.toPrecision(2))} mm`;
  if (mm < 100) return `${Number(mm.toPrecision(3))} mm`;
  if (mm < 1000) return `${Number((mm / 10).toPrecision(3))} cm`;
  return `${Number((mm / 1000).toPrecision(3))} m`;
}
const lenOf = (v, label) => label ?? (Array.isArray(v) ? `${fmtMm(v[0])} to ${fmtMm(v[1])}` : fmtMm(v));

/** The size as plain words: [first line, second line or null, setting]. */
export function sizeWords(sz) {
  if (!sz || sz.wholeMm == null) return null;
  const a = `The whole child: ${lenOf(sz.wholeMm, sz.wholeLabel)}`;
  const b = sz.innerMm != null || sz.innerLabel ? `${sz.innerName ? sz.innerName[0].toUpperCase() + sz.innerName.slice(1) : 'The embryo or fetus'}: ${lenOf(sz.innerMm, sz.innerLabel)}` : null;
  return [a, b, sz.setting ?? ''];
}

// --------------------------------------------------------------- the strip
const LO = 0.1, HI = 1000; // mm: 0.1 mm to 1 m, four decades
const logPos = (mm, x0, x1) => x0 + ((Math.log10(Math.max(LO, Math.min(HI, mm))) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO))) * (x1 - x0);

/** A small canvas: the log scale from 0.1 mm to 1 m, true in proportion, with the whole child's mark (and the inner one's). */
export function sizeStrip(sz, w = 216, h = 34) {
  const c = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  c.style.width = w + 'px'; c.style.height = h + 'px';
  c.setAttribute('aria-hidden', 'true');
  const g = c.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const rng = rngFor(11, 'sizestrip');
  const x0 = 8, x1 = w - 8, y = 11;
  const st = sz.standing ?? 'woman';
  drawStroke(g, rng, [[x0, y], [(x0 + x1) / 2, y], [x1, y]], { standing: 'dish', scale: 1, tag: false, smooth: false, weight: 0.8 });
  [[0.1, '0.1 mm'], [1, '1 mm'], [10, '1 cm'], [100, '10 cm'], [1000, '1 m']].forEach(([mm, lab], i, a) => {
    const x = logPos(mm, x0, x1);
    drawStroke(g, rng, [[x, y - 3], [x, y + 3]], { standing: 'dish', scale: 1, tag: false, smooth: false, weight: 0.8 });
    drawLabel(g, rng, lab, x, y + 17, { scale: 1, size: 10, align: i === 0 ? 'left' : i === a.length - 1 ? 'right' : 'center', alpha: 0.8, halo: false });
  });
  const mark = (v, r, wash, key) => {
    const lo = Array.isArray(v) ? v[0] : v, hi = Array.isArray(v) ? v[1] : v;
    const xa = logPos(lo, x0, x1), xb = logPos(hi, x0, x1);
    if (xb - xa > 1.5) drawStroke(g, rng, [[xa, y], [(xa + xb) / 2, y], [xb, y]], { standing: st, scale: 1, tag: false, smooth: false, weight: wash ? 3.2 : 2.2, key });
    const cx = (xa + xb) / 2;
    g.save();
    g.beginPath();
    g.arc(cx, y, r, 0, 6.2832);
    if (wash) { g.fillStyle = 'rgba(42,33,25,0.78)'; g.fill(); } else { g.lineWidth = 1.3; g.strokeStyle = '#2a2119'; g.stroke(); }
    g.restore();
  };
  if (sz.innerMm != null) mark(sz.innerMm, 2.4, false, 'in');
  mark(sz.wholeMm, 3.6, true, 'wh');
  return c;
}

// -------------------------------------------------------------- the band
/** How many lines the band's text takes at this width, and the size of its type. */
export function bandLines(text, W) {
  const size = W < 600 ? 12.5 : 14;
  const maxChars = Math.max(20, Math.floor(Math.min(W - 24, 760) / (size * 0.5)));
  const lines = [];
  let cur = '';
  for (const wd of String(text).split(/\s+/)) {
    if ((cur + ' ' + wd).trim().length > maxChars) { lines.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim();
  }
  if (cur) lines.push(cur);
  return { size, lines: lines.slice(0, 6) };
}

/**
 * Draw the band in its own row (`row` = {x0, x1, y0, y1}, CSS px, identity transform): the lines of words
 * sit at the bottom of the row, under them a stroke in the hand of the band's standing.
 */
export function drawBand(ctx, seed, band, row, W) {
  if (!band || !band.text) return;
  const rng = rngFor(seed, 'band');
  const { size, lines } = bandLines(band.text, W);
  const cx = (row.x0 + row.x1) / 2;
  const nl = lines.length;
  const half = Math.min(row.x1 - row.x0 - 12, 760) / 2;
  const yl = row.y1 - 6;
  const yLast = yl - 7;
  lines.forEach((ln, i) => drawLabel(ctx, rng, ln, cx, yLast - (nl - 1 - i) * (size + 5), { scale: 1, size, align: 'center', alpha: 0.95, halo: true }));
  drawStroke(ctx, rng, [[cx - half, yl], [cx, yl], [cx + half, yl]], { standing: band.standing ?? 'woman', scale: 1, tag: false, smooth: false, weight: 0.9, alpha: 0.9 });
}
