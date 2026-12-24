// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The procedural hand. Shapes drawn as if by a hand, in seven manners, one per
// STANDING (see DEVELOPMENT.md "Rules", point 3). The manner IS the standing:
//
//   woman     firm ink, closed, with wash
//   dish      the same ink, with "in a dish" written small beside it
//   animal    pencil, lighter, open at the ends, the species written beside it
//   specimen  the same pencil, with "preserved specimens" written beside it
//   invented  dotted pencil
//   unseen    white paper, thin outline, the words "nobody has seen this"
//   lineage   crayon, a second visibly different hand, in its own colour (PALETTE.layer)
//
// Two ways to use it.
//   1. Bound (what scenes use): `env.hand.contour(pts, {standing, key, wash})`.
//      The shell makes the bound hand; it knows the context, the view scale,
//      the seed and the boil index. Give each shape a stable `key` so that
//      its wobble does not jump when other shapes appear or vanish.
//   2. Plain functions with an explicit seeded random source:
//      `drawContour(ctx, rng, pts, opts)` etc. (used by the test sheet and
//      the legend samples).
//
// Rules the code keeps:
//   - Wobble amplitude and line weight are in SCREEN pixels. `opts.scale` is
//     CSS pixels per world unit; lengths are divided by it, so the line
//     keeps its weight when the view zooms.
//   - Deterministic: same rng sequence -> same picture. The bound hand seeds
//     each shape from (seed, key, boil index); the boil index changes a few
//     times per breath, never per frame, and is fixed under reduced motion
//     or still=1.
//   - Points are [x, y] arrays in world units (whatever the scene uses).
//   - Colour is never decided here, except the ink and the pencil. Washes,
//     and the crayon colour, come from the scene's palette (paper.js).

import { PALETTE } from './paper.js';
import { rngForCore } from './rng.js';
import { tr, LANG } from '../i18n/i18n.js';
import { LOCALE_BY_CODE } from '../i18n/locales.js';
import { textWidth } from './measure.js';

export const STANDINGS = ['woman', 'dish', 'animal', 'specimen', 'invented', 'unseen', 'lineage'];

/** Plain-words names and line manners, for legends and cards. */
export const STANDING_INFO = {
  woman: { name: tr('Measured in women'), manner: tr('firm ink, closed, with wash') },
  dish: { name: tr('Measured in human cells in a dish'), manner: tr('the same ink, with "in a dish" beside it') },
  animal: { name: tr('Seen in animals, a textbook value without a stated basis, or inferred'), manner: tr('pencil, lighter, open ends, species beside it') },
  specimen: { name: tr('Measured on preserved specimens, which shrink in fixing'), manner: tr('the same pencil, with "preserved specimens" beside it') },
  invented: { name: tr('Made up for this piece: our tempo, path, color, number'), manner: tr('dotted pencil') },
  unseen: { name: tr('Nobody has seen this'), manner: tr('white paper, a thin outline, and the words') },
  lineage: { name: tr("A school's reading, or what adults said in sessions"), manner: tr('crayon, in a second hand and its own color (ultramarine)') },
};

const INK = PALETTE.ink;
const PENCIL = PALETTE.graphite;
// Japanese and Chinese have no italic: their own book faces, upright (the generic serif picks them where these are missing)
const SERIF_CJK = { ja: '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK JP", serif', 'zh-Hans': '"Songti SC", "STSong", "Noto Serif CJK SC", "SimSun", serif' };
const FONT = SERIF_CJK[LANG] ? `{S}px ${SERIF_CJK[LANG]}` : 'italic {S}px Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif'; // i18n-skip
/** The font of label() ('{S}' stands for the size in px), for measuring its words (src/draw/measure.js). */
export const LABEL_FONT = FONT;

// ---------------------------------------------------------------- geometry

function spline(pts, closed, sub = 8) {
  const n = pts.length;
  if (n < 3) return pts.map((p) => [p[0], p[1]]);
  const get = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const out = [];
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < sub; k++) {
      const t = k / sub, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  if (!closed) out.push([pts[n - 1][0], pts[n - 1][1]]);
  return out;
}

/** Resample a polyline to even spacing. Returns {P, L} (L = length, world). */
function resample(dense, closed, ds) {
  const n = dense.length;
  const cum = [0];
  const m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const a = dense[i], b = dense[(i + 1) % n];
    cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const L = cum[cum.length - 1];
  if (L < 1e-9) return { P: [dense[0].slice(), dense[0].slice()], L: 0 };
  const cnt = Math.max(closed ? 8 : 2, Math.round(L / ds));
  const P = [];
  let seg = 0;
  const last = closed ? cnt : cnt + 1;
  for (let j = 0; j < last; j++) {
    const s = (j * L) / cnt;
    while (seg < cum.length - 2 && cum[seg + 1] < s) seg++;
    const a = dense[seg], b = dense[(seg + 1) % n];
    const span = cum[seg + 1] - cum[seg] || 1;
    const t = (s - cum[seg]) / span;
    P.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return { P, L };
}

function normals(P, closed) {
  const n = P.length;
  return P.map((_, i) => {
    const a = closed ? P[(i - 1 + n) % n] : P[Math.max(0, i - 1)];
    const b = closed ? P[(i + 1) % n] : P[Math.min(n - 1, i + 1)];
    const tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    return [-ty / l, tx / l];
  });
}

function makeNoise(rng, n, periodic) {
  const len = periodic ? n : n + 2;
  const v = Array.from({ length: len }, () => rng() * 2 - 1);
  return (u) => {
    const i = Math.floor(u), f = u - i, s = f * f * (3 - 2 * f);
    const a = v[((i % len) + len) % len], b = v[(((i + 1) % len) + len) % len];
    return a + (b - a) * s;
  };
}

/**
 * Prepare a path: smooth it, resample, and wobble it by `amp` screen pixels.
 * `wl` is the wobble wavelength in screen pixels. For closed paths the noise
 * is periodic, so the contour closes without a seam. `over` (0..1) lets a
 * closed path run on past its start so that the pen overlaps its beginning.
 */
function prepare(rng, pts, closed, o) {
  const k = 1 / o.scale; // px -> world
  const dense = o.smooth === false ? pts : spline(pts, closed, 8);
  let { P, L } = resample(dense, closed, Math.max(3, o.ds ?? 5) * k);
  const N = normals(P, closed);
  const Lpx = L / k;
  const n1 = closed ? Math.max(3, Math.round(Lpx / o.wl)) : Math.max(1, Lpx / o.wl);
  const nz1 = makeNoise(rng, closed ? n1 : Math.ceil(n1) + 1, closed);
  const nz2 = makeNoise(rng, closed ? n1 * 3 : Math.ceil(n1 * 3) + 1, closed);
  const count = P.length;
  const over = closed ? Math.min(0.12, o.over ?? 0) : 0;
  const extra = Math.round(count * over);
  const Q = [], M = [], S = [];
  const total = count + extra;
  for (let i = 0; i < total; i++) {
    const idx = i % count;
    const u = i / count; // closed: wraps seamlessly
    const d = (nz1(u * n1) * 0.7 + nz2(u * n1 * 3) * 0.35) * o.amp * k;
    const drift = closed && i >= count ? ((i - count) / Math.max(1, extra)) * 1.3 * k * o.amp : 0;
    const p = P[idx], nm = N[idx];
    Q.push([p[0] + nm[0] * (d + drift), p[1] + nm[1] * (d + drift)]);
    M.push(nm);
    S.push((i / (closed ? count : count - 1)) * Lpx);
  }
  return { Q, N: M, S, Lpx, closed, count, nzW: makeNoise(rng, Math.max(2, Math.ceil(Lpx / 40) + 2), false) };
}

// ----------------------------------------------------------------- culling

// The canvas corners in world units: the inverse of the 2D transform applied by hand (a singular matrix gives NaN/Infinity, which
// compares false everywhere, so offscreen() says "draw", as DOMMatrix.inverse() did). One shared result object: read it at once.
const VIS = { x0: 0, x1: 0, y0: 0, y1: 0 };
function visibleRect(ctx) {
  const m = ctx.getTransform();
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const det = m.a * m.d - m.b * m.c;
  const ia = m.d / det, ib = -m.b / det, ic = -m.c / det, id = m.a / det;
  const ie = (m.c * m.f - m.d * m.e) / det, jf = (m.b * m.e - m.a * m.f) / det;
  const x1 = ia * W + ie, x2 = ic * H + ie, x3 = ia * W + ic * H + ie;
  const y1 = ib * W + jf, y2 = id * H + jf, y3 = ib * W + id * H + jf;
  VIS.x0 = Math.min(ie, x1, x2, x3); VIS.x1 = Math.max(ie, x1, x2, x3);
  VIS.y0 = Math.min(jf, y1, y2, y3); VIS.y1 = Math.max(jf, y1, y2, y3);
  return VIS;
}

function bbox(pts) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
  return { x0, y0, x1, y1 };
}

/** True if the box (plus a margin in px) is entirely off the canvas. */
export function offscreen(ctx, box, scale = 1, marginPx = 12) {
  const v = visibleRect(ctx);
  const m = marginPx / scale;
  return box.x1 < v.x0 - m || box.x0 > v.x1 + m || box.y1 < v.y0 - m || box.y0 > v.y1 + m;
}

// ---------------------------------------------------------------- the pens

const optsOf = (o = {}) => ({ standing: 'invented', scale: 1, alpha: 1, weight: 1, ...o });

function inkRibbon(ctx, Q, N, S, Lpx, k, base, wob, color, alpha, taper = true) {
  const W = Q.map((_, i) => {
    const w = base * (0.88 + 0.34 * ((wob(S[i] / 40) + 1) / 2));
    const t = taper ? Math.min(1, 0.35 + (Math.min(S[i], Lpx - S[i]) / 14) * 0.65) : 1;
    return 0.5 * w * t * k;
  });
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < Q.length; i++) {
    const x = Q[i][0] + N[i][0] * W[i], y = Q[i][1] + N[i][1] * W[i];
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  for (let i = Q.length - 1; i >= 0; i--) ctx.lineTo(Q[i][0] - N[i][0] * W[i], Q[i][1] - N[i][1] * W[i]);
  ctx.closePath();
  ctx.globalAlpha = alpha;
  ctx.fill();
}

function inkLine(ctx, rng, pts, closed, o) {
  const k = 1 / o.scale;
  const p = prepare(rng, pts, closed, { ...o, amp: 1.15, wl: 75, over: 0.05 });
  ctx.save();
  // soft bleed under the line, then the firm line
  inkRibbon(ctx, p.Q, p.N, p.S, p.Lpx, k, 3.6 * o.weight, p.nzW, INK, 0.08 * o.alpha);
  inkRibbon(ctx, p.Q, p.N, p.S, p.Lpx, k, 2.35 * o.weight, p.nzW, INK, 0.93 * o.alpha);
  // a thin second pass a hair off, as a pen retraces
  const q = prepare(rng, pts, closed, { ...o, amp: 1.6, wl: 55, over: 0.02 });
  inkRibbon(ctx, q.Q, q.N, q.S, q.Lpx, k, 0.8 * o.weight, q.nzW, INK, 0.35 * o.alpha);
  ctx.restore();
}

function pencilPass(ctx, rng, Q, S, Lpx, k, width, alpha, color) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const M = 4;
  for (let i = 0; i + 1 < Q.length; i += M) {
    const press = 0.55 + 0.45 * Math.abs(Math.sin(S[i] / 37 + width));
    const edge = Math.min(1, 0.25 + Math.min(S[i], Lpx - S[i]) / 18);
    ctx.globalAlpha = alpha * press * edge * (0.75 + rng() * 0.25);
    ctx.lineWidth = width * (0.7 + 0.5 * press) * k;
    ctx.beginPath();
    ctx.moveTo(Q[i][0], Q[i][1]);
    for (let j = 1; j <= M && i + j < Q.length; j++) ctx.lineTo(Q[i + j][0], Q[i + j][1]);
    ctx.stroke();
  }
}

function pencilLine(ctx, rng, pts, closed, o) {
  const k = 1 / o.scale;
  // a closed outline is cut open: a gap of about 8% somewhere
  let path = pts;
  let cl = closed;
  if (closed) {
    const dense = spline(pts, true, 8);
    const n = dense.length, gap = Math.round(n * 0.08), start = Math.floor((o.gapAt ?? rng()) * n);
    path = [];
    for (let i = 0; i < n - gap; i++) path.push(dense[(start + i) % n]);
    cl = false;
  }
  const p = prepare(rng, path, cl, { ...o, amp: 1.5, wl: 60, smooth: closed ? false : o.smooth });
  const q = prepare(rng, path, cl, { ...o, amp: 1.9, wl: 38, smooth: closed ? false : o.smooth });
  ctx.save();
  pencilPass(ctx, rng, p.Q, p.S, p.Lpx, k, 1.5 * o.weight, 0.78 * o.alpha, PENCIL);
  pencilPass(ctx, rng, q.Q, q.S, q.Lpx, k, 0.9 * o.weight, 0.36 * o.alpha, PENCIL);
  ctx.restore();
}

function dottedLine(ctx, rng, pts, closed, o) {
  const k = 1 / o.scale;
  const p = prepare(rng, pts, closed, { ...o, amp: 1.0, wl: 50, ds: 4 });
  ctx.save();
  ctx.fillStyle = PENCIL;
  const buckets = [[], [], []]; // flat: x, y, radius, x, y, radius, ...
  let s = 0, next = 0;
  const gap = 6.5;
  for (let i = 0; i < p.Q.length; i++) {
    if (i > 0) s += Math.hypot(p.Q[i][0] - p.Q[i - 1][0], p.Q[i][1] - p.Q[i - 1][1]) / k;
    if (s >= next) {
      next = s + gap * (0.8 + rng() * 0.45);
      const jit = 0.7 * k;
      const b = buckets[Math.floor(rng() * 3)]; // the rng calls stay in this order: bucket, x, y, size
      b.push(p.Q[i][0] + (rng() - 0.5) * jit, p.Q[i][1] + (rng() - 0.5) * jit, (0.85 + rng() * 0.55) * 1.0 * o.weight * k);
    }
  }
  [0.5, 0.68, 0.85].forEach((a, b) => {
    ctx.globalAlpha = a * o.alpha;
    ctx.beginPath();
    const d = buckets[b];
    for (let j = 0; j < d.length; j += 3) { ctx.moveTo(d[j] + d[j + 2], d[j + 1]); ctx.arc(d[j], d[j + 1], d[j + 2], 0, 6.2832); }
    ctx.fill();
  });
  ctx.restore();
}

/** 'unseen': white paper with a thin outline: a closed shape filled and outlined, an open stroke a white ribbon with two thin edges. */
function unseenLine(ctx, rng, pts, closed, o) {
  const p = prepare(rng, pts, closed, { ...o, amp: 0.7, wl: 80, ds: 6 });
  if (closed) {
    ctx.beginPath();
    p.Q.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.closePath();
    ctx.globalAlpha = 0.97 * o.alpha;
    ctx.fillStyle = '#fffdf7';
    ctx.fill();
    ctx.globalAlpha = o.alpha;
    ctx.lineWidth = 1 / o.scale;
    ctx.strokeStyle = '#a89f92';
    ctx.stroke();
    return;
  }
  const k = 1 / o.scale;
  const side = (s) => {
    ctx.beginPath();
    p.Q.forEach((q, i) => {
      const x = q[0] + p.N[i][0] * s * 3.6 * k, y = q[1] + p.N[i][1] * s * 3.6 * k;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
  };
  ctx.globalAlpha = 0.97 * o.alpha;
  ctx.strokeStyle = '#fffdf7';
  ctx.lineWidth = 7 * k;
  ctx.lineCap = 'butt';
  ctx.beginPath();
  p.Q.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
  ctx.stroke();
  ctx.globalAlpha = o.alpha;
  ctx.strokeStyle = '#a89f92';
  ctx.lineWidth = 1 * k;
  side(1); ctx.stroke();
  side(-1); ctx.stroke();
}

function crayonLine(ctx, rng, pts, closed, o) {
  const k = 1 / o.scale;
  const color = o.crayon || PALETTE.layer;
  const w = 5.4 * o.weight;
  const buckets = [[], [], []]; // flat: x, y, size, x, y, size, ...
  for (let pass = 0; pass < 2; pass++) {
    const p = prepare(rng, pts, closed, { ...o, amp: 2.3, wl: 46, ds: 1.3, over: 0.04 });
    for (let i = 0; i < p.Q.length; i++) {
      const taper = Math.min(1, 0.4 + Math.min(p.S[i], p.Lpx - p.S[i]) / 20);
      for (let j = 0; j < 6; j++) {
        const off = (rng() - 0.5) * w * taper;
        const sz = (1.6 + rng() * 1.8) * k;
        buckets[Math.floor(rng() * 3)].push(p.Q[i][0] + p.N[i][0] * off * k, p.Q[i][1] + p.N[i][1] * off * k, sz); // off, sz, then the bucket
      }
    }
  }
  ctx.save();
  ctx.fillStyle = color;
  [0.42, 0.62, 0.82].forEach((a, b) => {
    ctx.globalAlpha = a * o.alpha;
    ctx.beginPath();
    const d = buckets[b];
    for (let j = 0; j < d.length; j += 3) ctx.rect(d[j], d[j + 1], d[j + 2], d[j + 2] * 0.9);
    ctx.fill();
  });
  ctx.restore();
}

function crayonHatch(ctx, rng, pts, o, color, alpha) {
  const k = 1 / o.scale;
  const dense = spline(pts, true, 6);
  const v = visibleRect(ctx);
  const bb = bbox(dense);
  const x0 = Math.max(bb.x0, v.x0), x1 = Math.min(bb.x1, v.x1), y0 = Math.max(bb.y0, v.y0), y1 = Math.min(bb.y1, v.y1);
  if (x1 <= x0 || y1 <= y0) return;
  ctx.save();
  ctx.beginPath();
  dense.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  ctx.clip();
  const gap = 7 * k, w = x1 - x0, h = y1 - y0;
  const n = Math.min(90, Math.ceil((w + h) / gap));
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha * 0.4;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const c = i * gap - h; // diagonal offset
    const ax = x0 + c, ay = y1, bx = x0 + c + h, by = y0;
    const len = Math.hypot(bx - ax, by - ay);
    const steps = Math.min(400, Math.ceil(len / (1.7 * k)));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      ctx.rect(ax + (bx - ax) * t + (rng() - 0.5) * 1.6 * k, ay + (by - ay) * t + (rng() - 0.5) * 1.6 * k, 1.7 * k, 1.7 * k);
    }
  }
  ctx.fill();
  ctx.restore();
}

/** The pen of each standing (a new standing gets its line here); `invented` and any other: dotted pencil. */
const PEN = { woman: inkLine, dish: inkLine, animal: pencilLine, specimen: pencilLine, lineage: crayonLine, unseen: unseenLine };
const penFor = (standing) => PEN[standing] ?? dottedLine;

// ------------------------------------------------------------------- washes

/**
 * A watercolour-like wash inside a closed path: several translucent fills,
 * each slightly offset and wobbled, the last a touch beyond the edge, and
 * the colour pooling darker just inside the edge.
 */
export function drawWash(ctx, rng, pts, opts = {}) {
  const o = optsOf(opts);
  const k = 1 / o.scale;
  const color = o.color || PALETTE.apricot;
  const a = (o.washAlpha ?? 0.2) * o.alpha;
  const layers = o.layers ?? 3;
  ctx.save();
  let first = null;
  for (let l = 0; l < layers; l++) {
    const grow = (l === layers - 1 ? 2.2 : l * 0.4) * k;
    const p = prepare(rng, pts, true, { ...o, amp: 2.4 + l * 0.9, wl: 90, ds: 7 });
    const ox = (rng() - 0.5) * 3 * k, oy = (rng() - 0.5) * 3 * k;
    ctx.beginPath();
    p.Q.forEach((q, i) => {
      const x = q[0] + p.N[i][0] * grow + ox, y = q[1] + p.N[i][1] * grow + oy;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.closePath();
    ctx.globalAlpha = a * (l === layers - 1 ? 0.55 : 1);
    ctx.fillStyle = color;
    ctx.fill();
    if (l === 0) first = p;
  }
  if (o.edge !== false && first) {
    // pigment pooling at the edge: clip to the first shape, stroke it wide
    ctx.beginPath();
    first.Q.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha = a * 0.9;
    ctx.strokeStyle = color;
    ctx.lineWidth = 7 * k;
    ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------- labels

// the width of one character at one size, measured once: drawLabel set a font and measured every character of every label in every frame.
// Dropped when a font finishes loading (a width measured before it would be the fallback's); `fontGen` also tells the label memo
// of the hand that its pictures were written in the old font.
const CHAR_W = new Map();
let fontGen = 0;
if (typeof document !== 'undefined' && document.fonts?.addEventListener) {
  document.fonts.addEventListener('loadingdone', () => { CHAR_W.clear(); fontGen++; });
}

/**
 * Small handwritten-looking text, always the same size on screen.
 * (x, y) are in the current (world) coordinates; opts: size (px, default
 * 14), align ('left'|'center'|'right'), color, alpha, angle (radians),
 * scale (needed to recover the device pixel ratio), clamp (true: an unrotated label is moved sideways to stay 6 px
 * inside the canvas; used for the standing tags, whose length depends on the language).
 * Returns {x, y, w, h} in CSS pixels, for placing neighbours.
 */
export function drawLabel(ctx, rng, text, x, y, opts = {}) {
  const o = optsOf(opts);
  const m = ctx.getTransform();
  const dpr = Math.hypot(m.a, m.b) / o.scale;
  let px = (m.a * x + m.c * y + m.e) / dpr;
  const py = (m.b * x + m.d * y + m.f) / dpr;
  const size = o.size ?? 14;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = FONT.replace('{S}', size);
  ctx.textBaseline = 'alphabetic';
  const chars = [...text];
  if (CHAR_W.size > 6000) CHAR_W.clear();
  const widths = chars.map((c) => {
    const k = size + '|' + c;
    let w = CHAR_W.get(k);
    if (w === undefined) { w = ctx.measureText(c).width; CHAR_W.set(k, w); }
    return w;
  });
  const total = widths.reduce((a, b) => a + b, 0);
  const align = o.align ?? 'left';
  let cx = align === 'center' ? -total / 2 : align === 'right' ? -total : 0;
  if (o.clamp && !o.angle) {
    const W = ctx.canvas.width / dpr, left = px + cx;
    if (left + total > W - 6) px -= left + total - (W - 6);
    if (px + cx < 6) px += 6 - (px + cx);
  }
  ctx.translate(px, py);
  ctx.rotate((o.angle ?? 0) + (rng() - 0.5) * 0.03);
  const color = o.color ?? '#4a4239';
  if (o.halo !== false) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = PALETTE.paper;
    ctx.globalAlpha = 0.7 * o.alpha;
    ctx.lineWidth = 3.5;
    ctx.strokeText(text, cx, 0);
  }
  ctx.fillStyle = color;
  chars.forEach((c, i) => {
    ctx.save();
    ctx.translate(cx, (rng() - 0.5) * 0.9);
    ctx.rotate((rng() - 0.5) * 0.045);
    ctx.globalAlpha = o.alpha * (0.82 + rng() * 0.16);
    ctx.font = FONT.replace('{S}', size * (0.97 + rng() * 0.06));
    ctx.fillText(c, 0, 0);
    ctx.restore();
    cx += widths[i];
  });
  ctx.restore();
  const left = align === 'center' ? px - total / 2 : align === 'right' ? px - total : px;
  return { x: left, y: py - size, w: total, h: size * 1.3 };
}

// --------------------------------------------------------- standings & tags

// a scene passes `species` and `note` already in the viewer's language
const TAG = {
  dish: () => tr('in a dish'),
  unseen: () => tr('nobody has seen this'),
  animal: (o) => o.note ?? (o.species ? tr('seen in {species}', { species: o.species }) : tr('seen in animals')),
  specimen: (o) => o.note ?? tr('preserved specimens'),
};

function tagText(o) {
  if (o.tag === false) return null;
  if (o.tag && typeof o.tag === 'string') return o.tag;
  const f = TAG[o.standing];
  return f ? f(o) : null;
}

function tagFits(ctx, box, o) {
  if (o.tag === true || typeof o.tag === 'string') return true;
  const w = (box.x1 - box.x0) * o.scale, h = (box.y1 - box.y0) * o.scale;
  return Math.max(w, h) >= 44;
}

function putTag(ctx, rng, text, anchor, normal, o) {
  const align = Math.abs(normal[0]) < 0.5 ? 'center' : normal[0] > 0 ? 'left' : 'right';
  const off = 8 / o.scale;
  const tx = anchor[0] + normal[0] * off, ty = anchor[1] + normal[1] * off;
  drawLabel(ctx, rng, text, tx, ty + (normal[1] > 0.5 ? 12 : normal[1] < -0.5 ? -2 : 4) / o.scale, {
    scale: o.scale, size: o.tagSize ?? 12, align: o.tagAlign ?? align,
    alpha: o.alpha, color: o.standing === 'unseen' ? '#7d756a' : '#4a4239', clamp: true,
  });
}

// ------------------------------------------------------- crayon handwriting

/** The font stack of the crayon hand (handwriting faces the system has, then the generic cursive). */
// A language whose script those faces lack puts its own handwriting faces first (src/i18n/locales.js).
export const CRAYON_FONT = (LOCALE_BY_CODE[LANG]?.crayon ? LOCALE_BY_CODE[LANG].crayon.replace(/,\s*cursive$/, '') + ', ' : '') + '"Bradley Hand", "Segoe Print", "Chalkboard SE", "Marker Felt", "Comic Neue", "Comic Sans MS", cursive'; // i18n-skip

/**
 * Handwriting in crayon: `lines` (strings) written glyph by glyph, each a little off its line and its angle, then worn
 * with specks of the paper showing through. Returns a canvas of w x h CSS px at `dpr` (the caller draws it with
 * drawImage and keeps it while the text and the size stay). Deterministic: the same rng sequence, the same picture.
 * o: size (px), lh (line height, px), w, h, dpr, color.
 */
export function crayonTextCanvas(rng, lines, o) {
  const dpr = o.dpr ?? 1;
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(o.w * dpr));
  c.height = Math.max(1, Math.ceil(o.h * dpr));
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  g.font = `${o.size}px ${CRAYON_FONT}`;
  g.textBaseline = 'alphabetic';
  g.lineJoin = 'round';
  g.fillStyle = o.color;
  g.strokeStyle = o.color;
  g.lineWidth = Math.max(0.6, o.size * 0.05);
  lines.forEach((ln, i) => {
    let x = 0;
    const drift = (rng() - 0.5) * 1.6;
    for (const ch of ln) {
      const wd = g.measureText(ch).width;
      g.save();
      g.translate(x, o.size * 0.95 + i * o.lh + drift + (rng() - 0.5) * o.size * 0.07);
      g.rotate((rng() - 0.5) * 0.06);
      g.globalAlpha = 0.74 + rng() * 0.22;
      g.fillText(ch, 0, 0);
      g.globalAlpha = 0.45 * (0.6 + rng() * 0.4);
      g.strokeText(ch, rng() * 0.5, rng() * 0.4);
      g.restore();
      x += wd;
    }
  });
  // wax: the paper shows through in specks
  g.globalCompositeOperation = 'destination-out';
  const n = Math.floor((o.w * o.h) / 7);
  for (let i = 0; i < n; i++) {
    g.globalAlpha = 0.2 + rng() * 0.55;
    g.fillRect(rng() * o.w, rng() * o.h, 0.5 + rng() * 1.3, 0.5 + rng() * 1.2);
  }
  return c;
}

let wordsCtx = null;
const WORDS = new Map(); // one memo for every scene: key -> {cv, w, h}; the oldest goes when it is full
const WORDS_MAX = 120;
/**
 * The school's words in crayon, written once per (tag, key, text, size, dpr) and kept (a memo; draw stays a function of the
 * state). `env` supplies seed and dpr; `tag` names the scene (it seeds the hand, as the scenes' own memos did: 'c12', 'c13'), `key`
 * the place of the words. Returns {cv, w, h}: draw cv at w x h CSS px.
 */
export function crayonWords(env, tag, key, text, size) {
  const dpr = env.dpr || 1, k = tag + '|' + key + '|' + text + '|' + size + '|' + dpr + '|' + env.seed;
  let c = WORDS.get(k);
  if (!c) {
    if (WORDS.size >= WORDS_MAX) WORDS.delete(WORDS.keys().next().value);
    wordsCtx ??= document.createElement('canvas').getContext('2d');
    wordsCtx.font = `${size}px ${CRAYON_FONT}`;
    const o = { size, lh: size * 1.25, w: Math.ceil(wordsCtx.measureText(text).width) + 6, h: Math.ceil(size * 1.5), dpr, color: PALETTE.layer };
    c = { cv: crayonTextCanvas(rngForCore(env.seed, tag, key), [text], o), w: o.w, h: o.h };
    WORDS.set(k, c);
  }
  return c;
}

// ----------------------------------------------------------------- contours

// which end of the shape a tag goes to (tagSide) and the way it is nudged out
const SIDE_KEY = { right: (p) => p[0], left: (p) => -p[0], top: (p) => -p[1], bottom: (p) => p[1] };
const SIDE_NORMAL = { right: [1, -0.2], left: [-1, -0.2], top: [0, -1], bottom: [0, 1] };

/**
 * A closed contour through `pts` (a smooth loop), in the manner of
 * opts.standing, with an optional wash (opts.wash = true, or a colour).
 * Other opts: scale, alpha, weight, tag (false | string | true), tagSide
 * ('right' default | 'left' | 'top' | 'bottom'), note, species, crayon (colour), color / washAlpha (wash).
 */
export function drawContour(ctx, rng, pts, opts = {}) {
  const o = optsOf(opts);
  const box = bbox(pts);
  if (offscreen(ctx, box, o.scale, 24)) return;
  const wc = typeof o.wash === 'string' ? o.wash : o.color;
  const st = o.standing;
  ctx.save();
  if (o.wash && st !== 'unseen') {
    if (st === 'lineage') crayonHatch(ctx, rng, pts, o, wc || PALETTE.brick, o.alpha);
    else drawWash(ctx, rng, pts, { ...o, color: wc || PALETTE.apricot, washAlpha: (o.washAlpha ?? 0.2) * (st === 'invented' ? 0.6 : st === 'animal' || st === 'specimen' ? 0.75 : 1) });
  }
  penFor(st)(ctx, rng, pts, true, o);
  ctx.restore();
  const text = tagText(o);
  if (text && tagFits(ctx, box, o)) {
    if (st === 'unseen') {
      const w = (box.x1 - box.x0) * o.scale;
      const cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2;
      if (w > 130) drawLabel(ctx, rng, text, cx, cy + 4 / o.scale, { scale: o.scale, size: 12, align: 'center', alpha: o.alpha, color: '#7d756a', halo: false });
      else putTag(ctx, rng, text, [box.x1, cy], [1, 0], o);
    } else {
      // the extreme point of the shape on the chosen side (default right), nudged outward
      const side = o.tagSide ?? 'right';
      const key = SIDE_KEY[side], nrm = SIDE_NORMAL[side];
      let best = pts[0];
      for (const p of pts) if (key(p) > key(best)) best = p;
      putTag(ctx, rng, text, best, nrm, o);
    }
  }
}

/** A wobbly ellipse: pts from a seeded irregular radius, then drawn as drawContour. */
export function blobPoints(shapeRng, cx, cy, rx, ry, irregular = 0.07, n = 14) {
  const pts = [];
  const p2 = shapeRng() * 6.28, p3 = shapeRng() * 6.28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.2832;
    // low harmonics dominate, so the outline is a lumpy oval, not a polygon
    const f = 1 + irregular * (0.8 * Math.sin(a * 2 + p2) + 0.5 * Math.sin(a * 3 + p3) + 0.3 * (shapeRng() - 0.5));
    pts.push([cx + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f]);
  }
  return pts;
}

/**
 * An open stroke along a polyline or curve (`pts` smoothed through its
 * points unless opts.smooth === false). Standing manners as for contours;
 * `unseen` is a white ribbon with two thin edges.
 */
export function drawStroke(ctx, rng, pts, opts = {}) {
  const o = optsOf(opts);
  const box = bbox(pts);
  if (offscreen(ctx, box, o.scale, 24)) return;
  const st = o.standing;
  ctx.save();
  penFor(st)(ctx, rng, pts, false, o);
  ctx.restore();
  const text = tagText(o);
  if (text && (o.tag === true || typeof o.tag === 'string' || Math.max(box.x1 - box.x0, box.y1 - box.y0) * o.scale > 80)) {
    const mid = pts[Math.floor(pts.length / 2)];
    putTag(ctx, rng, text, mid, [0.4, -1], { ...o, tagAlign: o.tagAlign ?? 'center' });
  }
}

/** A single small mark (a fleck, a speck) in the manner of the standing (dot or short pencil tick). */
export function drawMark(ctx, rng, x, y, opts = {}) {
  const o = optsOf(opts);
  const k = 1 / o.scale;
  const r = (o.size ?? 1.2) * k;
  ctx.save();
  ctx.fillStyle = o.color ?? PENCIL;
  ctx.globalAlpha = (0.45 + rng() * 0.4) * o.alpha;
  ctx.beginPath();
  ctx.arc(x, y, r * (0.8 + rng() * 0.5), 0, 6.2832);
  ctx.fill();
  ctx.restore();
}

/**
 * The ring left by a tap, in screen pixels (call with the identity
 * transform scaled by dpr; opts.scale = 1). `age` runs 0..1; the ring
 * widens and fades. Two pencil circles, open at the ends.
 */
/** A hold under way: a pencil arc round the finger that closes as the hold nears its end (`p` 0..1). */
export function drawHoldRing(ctx, rng, x, y, p, opts = {}) {
  const r = 30, a0 = -Math.PI / 2, n = Math.max(2, Math.ceil(24 * p));
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * p * 2 * Math.PI; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  ctx.save();
  pencilLine(ctx, rng, pts, false, optsOf({ ...opts, scale: 1, weight: 1.4, alpha: 0.75 * (opts.alpha ?? 1), smooth: false }));
  ctx.restore();
}

export function drawTapRing(ctx, rng, x, y, age, opts = {}) {
  const e = 1 - (1 - age) * (1 - age);
  const alpha = Math.pow(1 - age, 1.3) * 0.9;
  for (const [r0, r1, w] of [[9, 36, 1], [5, 22, 0.7]]) {
    const r = r0 + (r1 - r0) * e;
    const pts = [];
    const a0 = rng() * 6.28;
    for (let i = 0; i <= 18; i++) {
      const a = a0 + (i / 18) * 5.6;
      pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
    }
    ctx.save();
    pencilLine(ctx, rng, pts, false, optsOf({ ...opts, scale: 1, weight: w * 1.2, alpha: alpha * (opts.alpha ?? 1), smooth: false }));
    ctx.restore();
  }
}

// ----------------------------------------------------------- the bound hand

/**
 * What env.hand is. `state()` returns {seed, boil, scale} at call time
 * (scale = CSS px per world unit, so it follows the zoom). The shell calls
 * `begin()` at the start of every frame, and `ahead(env)` after the scene's draw.
 *
 * `opts.memo` (the shell's hand only): labels are kept as pictures. The hand writes a label glyph by glyph, which is what
 * costs in a chapter with many words. It re-seeds its lines only when the boil index changes, so a label that stands at
 * the same place from one frame to the next is the same picture in each of them. Such a label is drawn once into a small
 * picture of its own (device pixels, the very place it has on the canvas) and laid down again while its key stands. The key
 * holds everything the label draws from: text, size, align, alpha, color, halo, the label's key, seed, boil, the device scale
 * and the place in device pixels, so a resize, a zoom, a stage step or a new language gives a new key and never a stale
 * picture. A label seen for the first time is drawn directly (a word that moves every frame never pays for a picture; at
 * most 12 pictures are built in a frame, the rest are drawn directly once more); the next boil's pictures are made ahead,
 * a few a frame (`ahead`). Not memoised, drawn directly: no `key`, `angle`, `scale` or `clamp` in the options, a
 * transform that rotates or skews, or `hand.memo === false` (the switch for comparisons; `?nomemo=1` in the address).
 * Tile hands (a label drawn once into a tile of a scene's layer) stay off.
 */
export function createHand(ctx, state, opts = {}) {
  let auto = 0;
  const M = opts.memo ? { ls: new Map(), seen: new Set(), fl: [], boil: -1, pi: 0, built: 0, gen: fontGen } : null;
  const MEMO_BUILDS = 12, MEMO_AHEAD = 6, MEMO_PICTURES = 700, MEMO_SEEN = 900;
  const rngOf = (key, tag = '') => {
    const s = state();
    return rngForCore(s.seed, key ?? 'auto' + auto++, tag, s.boil);
  };
  // the gap in a pencil outline sits at a fixed place per shape (not re-rolled by the boil); only a closed pencil outline
  // (contour/blob of an animal or specimen) reads it, so only they pay for the second generator
  const withScale = (o, gap = false) => ({ scale: state().scale, gapAt: gap && o.key ? rngForCore(state().seed, o.key, 'gap')() : undefined, ...o });
  const pencilled = (o) => o.standing === 'animal' || o.standing === 'specimen';
  const direct = (text, x, y, o) => drawLabel(ctx, rngOf(o.key, 'label'), text, x, y, withScale(o));
  const labelKey = (s, boil, seed) => { const o = s.o; return [s.text, o.size, o.align, o.alpha, o.color, o.halo, o.key, seed, boil, s.D, s.X, s.Y].join('\u0001'); };
  /** The picture of a label for `boil`, made and kept. s: {text, o, X, Y, D} (X, Y the place in device pixels). */
  function labelPicture(s, boil, seed, key) {
    const { text, o, X, Y, D } = s, size = o.size ?? 14, al = o.align ?? 'left';
    const tw = Math.ceil(Math.max(text.length * size * 0.8, textWidth(text, size) * 1.1) + 30), th = Math.ceil(size * 2.4 + 12);
    const ax = al === 'center' ? Math.floor(tw / 2) : al === 'right' ? tw - 15 : 15, ay = Math.ceil(size * 1.5) + 4;
    const ox = Math.floor(X) - Math.ceil(ax * D), oy = Math.floor(Y) - Math.ceil(ay * D);
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(tw * D); cv.height = Math.ceil(th * D);
    const tg = cv.getContext('2d');
    tg.setTransform(D, 0, 0, D, -ox, -oy);
    const r = drawLabel(tg, rngForCore(seed, o.key, 'label', boil), text, X / D, Y / D, { ...o, scale: 1 });
    const c = { cv, ox, oy, w: r.w, boil, nextOK: -1 };
    M.ls.set(key, c);
    return c;
  }
  function memoLabel(text, x, y, o) {
    if (!o || !o.key || !text || o.scale !== undefined || o.angle || o.clamp) return direct(text, x, y, o ?? {});
    const m = ctx.getTransform();
    if (m.b !== 0 || m.c !== 0 || m.a !== m.d) return direct(text, x, y, o);
    const st = state(), D = m.a / st.scale;
    const s = { text, o, X: m.a * x + m.e, Y: m.d * y + m.f, D };
    const key = labelKey(s, st.boil, st.seed);
    let c = M.ls.get(key);
    if (!c) {
      if (!M.seen.has(key) || M.built >= MEMO_BUILDS) { M.seen.add(key); return direct(text, x, y, o); }
      c = labelPicture(s, st.boil, st.seed, key); M.built++;
    }
    s.c = c; M.fl.push(s);
    // globalAlpha 1: a direct label sets its own alpha and ignores the one standing; the picture must not take it
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(c.cv, c.ox, c.oy); ctx.restore();
    const px = s.X / D, py = s.Y / D, size = o.size ?? 14, al = o.align ?? 'left';
    return { x: al === 'center' ? px - c.w / 2 : al === 'right' ? px - c.w : px, y: py - size, w: c.w, h: size * 1.3 };
  }
  const hand = {
    ctx,
    memo: !!M,
    /** For tools/golden.mjs --memo: pictures kept, and labels the last frame drew from a picture. */
    memoStats: () => (M ? { kept: M.ls.size, fromPictures: M.fl.length } : null),
    begin() {
      auto = 0;
      if (!M) return;
      const b = state().boil;
      M.fl.length = 0; M.built = 0;
      if (M.gen !== fontGen) { M.gen = fontGen; M.ls.clear(); M.seen.clear(); }
      if (M.boil !== b) { M.boil = b; for (const [k, c] of M.ls) if (c.boil < b) M.ls.delete(k); }
      if (M.ls.size > MEMO_PICTURES) M.ls.clear();
      if (M.seen.size > MEMO_SEEN) M.seen.clear();
    },
    /** After the scene's draw: a few pictures of the NEXT boil's labels (those of this frame, in turn), so the boil step finds them made. */
    ahead(env) {
      if (!M || !hand.memo || env.still || env.reduced || env.paused) return;
      const st = state(), nb = st.boil + 1;
      let n = 0;
      for (let k = 0; k < M.fl.length && n < MEMO_AHEAD; k++) {
        const s = M.fl[(M.pi + k) % M.fl.length];
        if (s.c.nextOK === nb) continue;
        s.c.nextOK = nb;
        const key = labelKey(s, nb, st.seed);
        if (!M.ls.has(key)) { labelPicture(s, nb, st.seed, key); n++; }
      }
      M.pi = (M.pi + MEMO_AHEAD) % Math.max(1, M.fl.length);
    },
    contour(pts, o = {}) { drawContour(ctx, rngOf(o.key), pts, withScale(o, pencilled(o))); },
    blob(cx, cy, rx, ry, o = {}) {
      const shape = rngForCore(state().seed, o.key ?? 'blob' + auto, 'shape');
      drawContour(ctx, rngOf(o.key), blobPoints(shape, cx, cy, rx, ry, o.irregular, o.n), withScale(o, pencilled(o)));
    },
    stroke(pts, o = {}) { drawStroke(ctx, rngOf(o.key), pts, withScale(o)); },
    wash(pts, o = {}) { drawWash(ctx, rngOf(o.key, 'wash'), pts, withScale(o)); },
    label(text, x, y, o) { return M && hand.memo ? memoLabel(text, x, y, o) : direct(text, x, y, o ?? {}); },
    mark(x, y, o = {}) { drawMark(ctx, rngOf(o.key, 'mark'), x, y, withScale(o)); },
    tapRing(sx, sy, age, o = {}) { drawTapRing(ctx, rngOf(o.key, 'ring'), sx, sy, age, o); },
    blobPoints(cx, cy, rx, ry, o = {}) {
      return blobPoints(rngForCore(state().seed, o.key ?? 'blob', 'shape'), cx, cy, rx, ry, o.irregular, o.n);
    },
    /** Is this box (world units) wholly off screen? Use it to skip work. */
    offscreen(box, marginPx) { return offscreen(ctx, box, state().scale, marginPx); },
  };
  return hand;
}
