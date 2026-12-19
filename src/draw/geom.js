// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Small pure helpers for the figure files: constants, interpolation and easing, the three seeded-by-formula hashes, polygon helpers
// (ellipse, centroid, corner cutting, point-in-polygon) and hex colour mixing. No DOM, no state, no clock. Each function is the one
// formula the figure files used to carry as local copies; call sites keep their local names (`const sstep = smoothstep`).

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export const lerp = (a, b, t) => a + (b - a) * t;
/** x held to [a, b]; with one argument, to [0, 1]. */
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const clamp01 = (x) => Math.max(0, Math.min(1, x));

/** Smooth 0..1 step between the edges a and b (x clamped). */
export const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** x*x*(3-2x) WITHOUT clamping: outside 0..1 it leaves 0..1 (not the same as smoothstep). */
export const smooth01 = (x) => x * x * (3 - 2 * x);

// Three different hash formulas (kept apart on purpose: each gives its own picture). All give [0,1).
/** fract(sin(n*127.1+311.7)*43758.5453) */
export const hashSin = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** fract(sin(k*12.9898+s*78.233)*43758.5453) */
export const hashSin2 = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

/** n points of an ellipse (centre cx,cy, radii rx,ry), optionally turned by rot (radians). */
export function ellipsePoly(cx, cy, rx, ry, n = 72, rot = 0) {
  const out = [];
  if (!rot) {
    for (let i = 0; i < n; i++) { const t = (i / n) * TAU; out.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); }
    return out;
  }
  const c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < n; i++) { const t = (i / n) * TAU, x = Math.cos(t) * rx, y = Math.sin(t) * ry; out.push([cx + x * c - y * s, cy + x * s + y * c]); }
  return out;
}

/** Area centroid of a closed polygon: {c:[x,y], area}; a flat polygon gives the mean of its points and area 0. */
export function polyCentroid(p) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++) {
    const q = p[i], r = p[(i + 1) % p.length];
    const f = q[0] * r[1] - r[0] * q[1];
    a += f; cx += (q[0] + r[0]) * f; cy += (q[1] + r[1]) * f;
  }
  if (Math.abs(a) < 1e-6) { const m = p.length || 1; return { c: [p.reduce((s, q) => s + q[0], 0) / m, p.reduce((s, q) => s + q[1], 0) / m], area: 0 }; }
  return { c: [cx / (3 * a), cy / (3 * a)], area: Math.abs(a / 2) };
}

/** Corner-cutting (Chaikin) on a closed polygon: rounds the sharp corners, `it` rounds of it. */
export function chaikin(p, it = 2) {
  let q = p;
  for (let k = 0; k < it; k++) {
    const r = [];
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length];
      r.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    q = r;
  }
  return q;
}

/** Even-odd test: is (x, y) inside the polygon poly = [[x,y], ...]? */
export const pointInPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

const hex3 = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
/** Mix of two '#rrggbb' colours; t held to 0..1. */
export function mixHex(a, b, t) {
  const A = hex3(a), B = hex3(b);
  const m = A.map((v, i) => Math.round(lerp(v, B[i], clamp(t, 0, 1))));
  return '#' + m.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Catmull-Rom point between p1 and p2 (p0 and p3 the neighbours) at t in 0..1, as [x, y]. */
export function catmullPoint(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
}
/**
 * Catmull-Rom curve through the points of P (open; the end points repeat as their own neighbours): `per` samples per span, the first
 * of each span included, the last point of P NOT included (callers push it, as a copy or as the same array, as they always did).
 */
export function catmull(P, per) {
  const n = P.length, out = [];
  const get = (i) => P[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < per; k++) out.push(catmullPoint(p0, p1, p2, p3, k / per));
  }
  return out;
}
