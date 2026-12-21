// SPDX-License-Identifier: AGPL-3.0-or-later
//
// OWNER: c0 (importers: c0)
// figures-before.js - the drawing of chapter 0 (c0.js): one picture, nested, around a point that never moves.
// The egg stands at the world's origin (0, 0) for the whole chapter. What changes is what surrounds it: the body of the mother's
// mother with her womb and the daughter growing in it from week 4; at birth the mother's mother moves aside, and the daughter, out of
// her, turns round the egg, lies, sits, stands, grows and ages; the father beside her once she is grown; and, closer in, the pelvis
// with the ovary, the ovary as a night sky of egg cells, the one egg. Every rung is the same drawing seen from nearer: sizes are in
// world units, the egg's own size aside (see eggRadius). After her birth nothing of the daughter is drawn inside her mother.
//
// DRAWING SHEET
//   SOURCED (the scene file carries the locators; nothing here adds a number to the screen)
//     the counts the sky follows: egg cells in both ovaries by age, 600,000 at birth ... under 2,000 at menopause   c0.js SERIES (Wallace & Kelsey 2010; corpus note 53 s7)
//     the fetal-ovary sequence (germ cells arrive, multiply to millions, stop in the first division, wrapped)        c0.js header (Larsen, Carlson, Sadler, Moore; note 12 s2.7)
//     first period (median about 12 to 13) and menopause (about 51): when the moon begins and ends                  c0.js header (note 53 s4, s5)
//     eggs released, a few hundred in all, one in each cycle: the spark that leaves with each passage of the moon   c0.js header (Carlson, Moore, Singh, Sadler; note 53 s3)
//   OURS (every one is in the scene's `invented` list)
//     every body outline and its proportions: the share of the head in the height, the height at each age, the daughter's
//       postures (curled head down, lying, sitting, standing) and when one gives way to the next, the hair and its greying, the
//       changes of the outline toward 51, how the belly of the mother's mother grows, the daughter's size in the womb (early on
//       drawn larger than true), the pelvis, womb, tubes and ovary shapes and where they lie (common anatomy knowledge, not in our notes)
//     the size of the ovary against the body, the egg drawn larger than its place in the body, the points of light
//       (one stands for about a thousand egg cells; the densest sky before birth stands for "millions"), their places and look
//     the moon, its path and its pace: one cycle drawn as 28 days; a soft pulse instead of a passage when the clock is fast
//     the dark tone of the sky, all other colour, the father's place and look
//
// Everything is drawn in the `invented` hand (dotted pencil): no body or ovary here is measured. No Math.random, no clock reads:
// the same state gives the same pixels.

import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { TAU, clamp, lerp, ellipsePoly, mixHex } from '../draw/geom.js';

/** Piecewise-linear table: xs ascending, ys the values; held at both ends. */
export function tab(xs, ys, x) {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1]));
  return ys[ys.length - 1];
}

export const H0 = 600; // the adult figure's height in world units
const SKY = { in: '#443f5d', out: '#5a5575' }; // the sky's deep, quiet tone (a dusk, not black)
const SKY_MAX = 900; // points drawn for the densest sky ("millions" before birth)
const PER_POINT = 1000; // egg cells that one point stands for (ours)
const NSKY = 1000;

// ------------------------------------------------------------------------------------------------ growth
// height as a share of the adult's, by age in years (ours, common anatomy knowledge)
const HX = [0, 1, 2, 4, 6, 10, 13, 16, 18, 35, 51];
const HY = [0.34, 0.46, 0.53, 0.62, 0.70, 0.84, 0.94, 0.99, 1, 1, 0.985];
// body parameters at the ages AX (shares of the height; ours)
const AX = [0, 2, 6, 13, 18, 35, 51];
const PAR = {
  hs: [0.25, 0.20, 0.165, 0.14, 0.13, 0.13, 0.132], // head, crown to chin
  crotch: [0.57, 0.54, 0.52, 0.5, 0.49, 0.49, 0.495],
  sh: [0.14, 0.12, 0.11, 0.102, 0.1, 0.1, 0.1], // half width at the shoulder
  ch: [0.115, 0.095, 0.085, 0.082, 0.08, 0.083, 0.094],
  ws: [0.12, 0.088, 0.072, 0.064, 0.06, 0.067, 0.088],
  hp: [0.10, 0.088, 0.082, 0.092, 0.1, 0.105, 0.115],
  lt: [1.25, 1.12, 1.03, 1, 1, 1.03, 1.1], // thickness of the legs
  arm: [0.27, 0.29, 0.31, 0.32, 0.32, 0.32, 0.32],
  at: [1.3, 1.15, 1.05, 1, 1, 1.05, 1.2], // thickness of the arms
};
export const W_START = 4, W_BIRTH = 38, WEEKS_YEAR = 52.18; // weeks since the daughter's own fertilisation; birth drawn at 38
/** The week before birth for an age in years (negative before birth). */
export const weekOf = (Y) => clamp(W_BIRTH + Math.min(0, Y) * WEEKS_YEAR, W_START, W_BIRTH);
// the daughter's size in the womb, as a share of the newborn's (ours; in the first weeks far larger than true, so that she can be seen)
const unborn = (W) => tab([4, 6, 8, 12, 20, 28, 38], [0.34, 0.38, 0.44, 0.56, 0.74, 0.88, 1], W);

/** What the figure around the egg is at age `Y` in years; negative before her birth. */
export function growth(Y) {
  const y = Math.max(Y, 0);
  const hgt = H0 * tab(HX, HY, y) * (Y < 0 ? unborn(weekOf(Y)) : 1);
  const p = {};
  for (const k of Object.keys(PAR)) p[k] = tab(AX, PAR[k], y);
  const sOv = p.crotch - 0.055; // the ovary a little above the crotch line
  const ox = hgt * (0.04 + 0.03 * smoothstep(0, 13, y)); // the ovary's distance from the midline
  const ov = 0.032 * hgt; // the ovary's half width
  return { hgt, p, sOv, ox, ov, E: 0.09 * ov };
}

/** Radius of the egg in world units: its own size when you are near, never smaller than `px` pixels (ours) when you are far. */
export const eggRadius = (E, scale, px = 8) => Math.max(E, px / Math.max(scale, 1e-3));

// ------------------------------------------------------------------------------------------------ outlines
const turn = (pts, a) => {
  if (!a) return pts;
  const c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y]) => [x * c - y * s, x * s + y * c]);
};
const ellipsePts = (cx, cy, rx, ry, n = 18) => ellipsePoly(cx, cy, rx, ry, n);
const extent = (pts) => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { x0, y0, x1, y1 };
};
/** A band round a centreline: points [x, y] and a half width for each; closed outline. */
function ribbon(c, w) {
  const L = [], R = [];
  for (let i = 0; i < c.length; i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    L.push([c[i][0] - ty * w[i], c[i][1] + tx * w[i]]); R.push([c[i][0] + ty * w[i], c[i][1] - tx * w[i]]);
  }
  return L.concat(R.reverse());
}

/**
 * A standing figure seen from the front, in world units, the ovary (or the testes' height) at the origin: `sRef` is the share of the height from the crown
 * where the origin lies, `mx` where the midline stands. Returns {trunk, arms: [R, L], head, feetY}. The legs stand apart, the arms hang clear of the trunk.
 */
function standingFigure(p, hgt, sRef, mx) {
  const T = p.crotch - p.hs, L = 1 - p.crotch;
  const chS = p.hs + 0.2 * T, wsS = p.hs + 0.55 * T, hpS = p.hs + 0.86 * T;
  const nk = 0.3 * p.hs, lt = p.lt, hp = p.hp;
  const kS = p.crotch + 0.47 * L, cS = p.crotch + 0.62 * L, aS = p.crotch + 0.93 * L;
  const xK = 0.52 * hp, xC = 0.55 * hp, xA = 0.58 * hp, xF = 0.65 * hp;
  const htK = 0.04 * lt, htC = 0.046 * lt, htA = 0.026 * Math.sqrt(lt), htF = 0.03;
  const outer = [
    [p.hs * 0.97, nk], [p.hs + 0.03, nk * 1.15], [p.hs + 0.052, p.sh * 0.72], [p.hs + 0.075, p.sh * 0.97], [p.hs + 0.12, p.ch * 1.1],
    [chS, p.ch], [wsS, p.ws], [hpS, hp], [p.crotch - 0.02, hp * 0.98],
    [p.crotch + 0.04 * L, hp * 0.96], [p.crotch + 0.2 * L, hp * 0.86], [kS, xK + htK], [cS, xC + htC], [aS, xA + htA], [0.985, xF + htF], [1, xF + htF * 1.15],
  ];
  const inner = [[1, xF - htF], [aS, xA - htA], [cS, xC - htC], [kS, xK - htK], [p.crotch + 0.2 * L, hp * 0.1], [p.crotch, 0]];
  const W = (list, sg) => list.map(([s, w]) => [mx + sg * w * hgt, (s - sRef) * hgt]);
  const trunk = [...W(outer, 1), ...W(inner, 1), ...W(inner, -1).reverse(), ...W(outer, -1).reverse()];
  const shS = p.hs + 0.075;
  const arm = (sg) => {
    const cx = [p.sh * 0.94, p.sh + 0.032, p.sh + 0.036], cs = [shS + 0.01, shS + 0.01 + 0.5 * p.arm, shS + p.arm];
    const c = cx.map((x, i) => [mx + sg * x * hgt, (cs[i] - sRef) * hgt]);
    c.push([mx + sg * (cx[2] + 0.002) * hgt, (cs[2] + 0.025 - sRef) * hgt]);
    return ribbon(c, [0.028 * p.at * hgt, 0.024 * p.at * hgt, 0.018 * p.at * hgt, 0.011 * hgt]);
  };
  const head = { cx: mx, cy: (p.hs / 2 - sRef) * hgt, rx: 0.4 * p.hs * hgt, ry: 0.5 * p.hs * hgt };
  return { trunk, arms: [arm(1), arm(-1)], head, feetY: (1 - sRef) * hgt };
}
const groundLine = (h, cx, y, half, key, a) => h.stroke([[cx - half, y], [cx, y + 1], [cx + half, y]], { standing: 'invented', tag: false, key, alpha: 0.5 * a, weight: 1, smooth: false });

const hairTone = (Y) => mixHex('#8f6d4e', '#c3beb6', smoothstep(34, 51, Y)); // brown, greying toward 51 (ours)

/** Hair round a head seen from the front: a band over the crown that falls to `len` head heights below the crown. */
function hairFront(h, hd, len, tone, a, key) {
  const { cx, cy, rx, ry } = hd, out = [], inn = [], low = cy - ry + 2 * ry * len;
  for (let i = 0; i <= 12; i++) {
    const t = Math.PI + (i / 12) * Math.PI;
    out.push([cx + Math.cos(t) * rx * 1.2, cy - ry * 0.05 + Math.sin(t) * ry * 1.08]);
    inn.push([cx + Math.cos(t) * rx * 0.86, cy - ry * 0.1 + Math.sin(t) * ry * 0.66]);
  }
  const pts = [[cx - rx * 1.16, low], ...out, [cx + rx * 1.16, low], [cx + rx * 0.84, low - ry * 0.04], ...inn.reverse(), [cx - rx * 0.84, low - ry * 0.04]];
  h.contour(pts, { standing: 'invented', tag: false, key, wash: tone, washAlpha: 0.5, alpha: a, weight: 0.8 });
}

/** The daughter standing, seen from the front, around the ovary at the origin. */
export function drawGrowing(e, Y, o = {}) {
  const h = e.hand, G = growth(Y), { p, hgt, sOv, ox } = G, a = o.alpha ?? 1;
  const F = standingFigure(p, hgt, sOv, ox), st = { standing: 'invented', tag: false };
  const head = ellipsePts(F.head.cx, F.head.cy, F.head.rx, F.head.ry);
  h.contour(F.trunk, { ...st, key: 'b.dS', wash: PALETTE.blush, washAlpha: 0.22, alpha: a });
  h.contour(head, { ...st, key: 'h.dS', wash: PALETTE.blush, washAlpha: 0.22, alpha: a });
  hairFront(h, F.head, tab([1, 4, 10, 35, 51], [0.55, 0.85, 1.12, 1.05, 0.86], Y), hairTone(Y), a, 'hr.dS');
  F.arms.forEach((r, i) => h.contour(r, { ...st, key: 'a.dS' + i, wash: PALETTE.blush, washAlpha: 0.16, alpha: 0.85 * a, weight: 0.9 }));
  groundLine(h, ox, F.feetY + 3, 0.2 * hgt + 20, 'gl.d', a);
  return { box: extent(F.trunk.concat(head, ...F.arms)) };
}

// ------------------------------------------------------------------------------------------------ the daughter from the side
// One jointed child, from week 4 to about two years, so that nothing jumps: the same body curls, turns round the egg, lies, sits, stands.
// Pose (degrees): phi the way the head points (90 down, 0 right, -90 up), c the curl of the back 0..1, hf / kf the bend of hip and knee,
// af / ef the lift of the arm and the bend of the elbow. All ours.
const POSES = [ // [time, phi, c, hf, kf, af, ef]; time: -1 in the womb .. 0 born (the birth stretch), then years
  [-1, 90, 0.72, 126, 134, 34, 128],
  [-0.62, 90, 0.72, 126, 134, 34, 128],
  [0, 2, 0.62, 108, 108, 55, 95],
  [0.45, 0, 0.34, 92, 82, 62, 60],
  [0.95, -86, 0.22, 96, 22, 42, 48],
  [1.2, -88, 0.18, 95, 22, 38, 45],
  [1.7, -90, 0.06, 4, 8, 8, 18],
  [9, -90, 0.04, 0, 2, 4, 12],
];
function poseAt(t) {
  if (t <= POSES[0][0]) return POSES[0].slice(1);
  for (let i = 1; i < POSES.length; i++) if (t <= POSES[i][0]) {
    const A = POSES[i - 1], B = POSES[i], q = smoothstep(A[0], B[0], t);
    return A.slice(1).map((v, k) => lerp(v, B[k + 1], q));
  }
  return POSES[POSES.length - 1].slice(1);
}

/** The daughter from the side, as outlines only (nothing drawn); `B` 0..1 is the stretch of the line at birth. The ovary (the egg) is at the origin. */
function childSide(Y, B) {
  const G = growth(Y), H = G.hgt, p = G.p, W = weekOf(Y), RAD = Math.PI / 180;
  const [phi, c, hf, kf, af, ef] = poseAt(Y > 0 ? Y : B - 1);
  const limb = Y < 0 ? tab([4, 6, 8, 12, 20], [0.12, 0.3, 0.55, 0.85, 1], W) : 1; // limbs bud and lengthen (the pace is ours)
  const big = Y < 0 ? tab([4, 8, 12, 20, 38], [1.35, 1.5, 1.35, 1.15, 1], W) : 1; // the head's larger share early on
  const ca = Math.cos(phi * RAD), sa = Math.sin(phi * RAD);
  const w = (x, b) => [x * ca * H + b * sa * H, x * sa * H - b * ca * H]; // x along the head's direction, b toward the belly
  // the back's line, from the origin up to the neck and down to the rump
  const L = p.crotch - p.hs - 0.055, up = [[0, 0]], N = 8;
  const bend = (s) => c * (-0.4 + 1.95 * s);
  for (let i = 1; i <= N; i++) { const t = bend((i - 0.5) / N), q = up[i - 1]; up.push([q[0] + (Math.cos(t) * L) / N, q[1] + (Math.sin(t) * L) / N]); }
  const rump = [-0.075 * Math.cos(bend(0)), 0.02 + 0.075 * Math.sin(-bend(0)) * -1 - 0.012];
  const thick = tab([0, 2], [1, 0.92], Math.max(0, Y));
  const line = [rump, up[0], up[2], up[4], up[6], up[8]].map(([x, b]) => w(x, b));
  const trunk = ribbon(line, [0.05, 0.078, 0.082, 0.082, 0.072, 0.036].map((v) => v * H * thick));
  const tn = bend(1) * 0.9 + c * 0.25, hr = p.hs * 0.5 * big;
  const hc = w(up[N][0] + Math.cos(tn) * hr * 0.98, up[N][1] + Math.sin(tn) * hr * 0.98 + 0.012);
  const head = turn(ellipsePts(0, 0, hr * H * 1.02, hr * H * 0.88), Math.atan2(sa * Math.cos(tn) - ca * Math.sin(tn), ca * Math.cos(tn) + sa * Math.sin(tn))).map(([x, y]) => [x + hc[0], y + hc[1]]);
  // limbs: an angle measured from "away from the head" toward the belly
  const dir = (g) => [-Math.cos(g * RAD), Math.sin(g * RAD)];
  const go = (q, g, l) => { const d = dir(g); return [q[0] + d[0] * l, q[1] + d[1] * l]; };
  const leg = (1 - p.crotch) * limb, hip = [-0.05, 0.005], knee = go(hip, hf, leg * 0.5), ank = go(knee, hf - kf, leg * 0.45);
  const toe = go(ank, hf - kf + 78, 0.1 * limb), heel = go(ank, hf - kf - 100, 0.018 * limb);
  const sh = [up[6][0] + 0.01, up[6][1]], elb = go(sh, af, 0.15 * limb), wr = go(elb, af + ef, 0.125 * limb), hnd = go(wr, af + ef, 0.04 * limb);
  const rb = (pts, ws) => ribbon(pts.map((q) => w(q[0], q[1])), ws.map((v) => v * H * (0.45 + 0.55 * limb)));
  const limbs = {
    th: rb([hip, knee], [0.058, 0.038]), sh: rb([knee, ank], [0.037, 0.022]), ft: rb([heel, toe], [0.022, 0.013]),
    ua: rb([sh, elb], [0.03, 0.024]), fa: rb([elb, wr, hnd], [0.024, 0.017, 0.013]),
  };
  return { trunk, head, limbs, box: extent(trunk.concat(head, [w(...knee), w(...ank), w(...toe), w(...heel)])) };
}

/** The daughter from the side; `B` 0..1 is the stretch of the line at birth. The ovary (the egg) is at the origin. */
export function drawChildSide(e, Y, B, o = {}) {
  const h = e.hand, a = o.alpha ?? 1, { trunk, head, limbs: L, box } = childSide(Y, B);
  const st = { standing: 'invented', tag: false, wash: PALETTE.blush }, deep = o.deep ?? 0; // deep: a little more colour in the womb
  const wa = 0.24 + 0.3 * deep, lw = lerp(1, 0.5, deep), la = a * lerp(1, 0.75, deep); // small in the womb: lighter lines for the limbs, so that head and back read first
  h.contour(trunk, { ...st, key: 'cs.t', washAlpha: wa, alpha: a });
  h.contour(L.th, { ...st, key: 'cs.th', washAlpha: wa * 0.8, alpha: la, weight: 1 * lw });
  h.contour(L.sh, { ...st, key: 'cs.sh', washAlpha: wa * 0.8, alpha: la, weight: 1 * lw });
  h.contour(L.ft, { ...st, key: 'cs.ft', washAlpha: wa * 0.8, alpha: la, weight: 0.9 * lw });
  h.contour(L.ua, { ...st, key: 'cs.ua', washAlpha: wa * 0.8, alpha: la, weight: 0.9 * lw });
  h.contour(L.fa, { ...st, key: 'cs.fa', washAlpha: wa * 0.8, alpha: la, weight: 0.9 * lw });
  h.contour(head, { ...st, key: 'cs.h', washAlpha: wa, alpha: a });
  const gl = smoothstep(-0.12, 0, Y > 0 ? 0 : B - 1) * (o.ground ?? 1);
  if (gl > 0.01) groundLine(h, (box.x0 + box.x1) / 2, box.y1 + 5, 0.5 * (box.x1 - box.x0) + 22, 'gl.c', a * gl);
  return { box };
}

// ------------------------------------------------------------------------------------------------ the mother's mother
// seen from the side, facing left: [share of the height from the crown, x as a share of the height (front is negative)]
// the front of her trunk before the pregnancy shows and at its end; the rest of the outline does not change
const FRONT = [[0.125, -0.02, -0.02], [0.17, -0.035, -0.035], [0.22, -0.07, -0.072], [0.27, -0.094, -0.104], [0.31, -0.07, -0.1], [0.35, -0.056, -0.138], [0.39, -0.056, -0.182], [0.43, -0.062, -0.198], [0.47, -0.068, -0.178], [0.505, -0.07, -0.122], [0.54, -0.068, -0.08]];
const LEGB = [[0.6, -0.062], [0.66, -0.05], [0.71, -0.045], [0.8, -0.043], [0.9, -0.028], [0.965, -0.035], [0.985, -0.1], [1, -0.118], [1, 0.032],
  [0.97, 0.04], [0.9, 0.03], [0.8, 0.056], [0.71, 0.036], [0.63, 0.066], [0.56, 0.1], [0.5, 0.092], [0.44, 0.052], [0.39, 0.04], [0.33, 0.05], [0.26, 0.07], [0.2, 0.056], [0.15, 0.03], [0.125, 0.03]];
const belly = (W) => tab([4, 10, 16, 24, 32, 38], [0, 0.04, 0.2, 0.52, 0.84, 1], W);
const wombSize = (W) => [tab([4, 8, 12, 20, 28, 38], [24, 28, 33, 43, 50, 56], W), tab([4, 8, 12, 20, 28, 38], [27, 31, 37, 49, 58, 66], W)];
/** Where the womb's centre lies against the daughter's ovary (the origin), and the body round it, at week `W`. */
function seat(W) {
  const k = unborn(W), b = belly(W);
  const wx = 22 * k, wy = 36 * k; // the womb's centre: the daughter lies head down, so most of her is below the origin
  const s0 = lerp(0.455, 0.402, b), x0 = lerp(-0.005, -0.068, b);
  return { wx, wy, at: (s, x) => [(x - x0) * H0 + wx, (s - s0) * H0 + wy] };
}
/** The extent of the mother's mother above and below the origin at week `W`. */
export const pregnantReach = (W) => { const { at } = seat(W); return [at(0, 0)[1], at(1, 0)[1]]; };
export const ASIDE = 0.43 * H0; // how far to the right she has moved when the daughter is born
const WALL = 0.07, BELLY_WALL = 12; // room between the daughter and the womb's wall (a share of its radii); between the womb and the skin of the belly
/**
 * The womb at age `Y`: centred on the daughter as she lies there, never smaller than the table says, and always large enough
 * to hold her whole, limbs and head included, with a little room to the wall. In world units, before the mother's mother moves aside.
 */
function wombAt(Y) {
  const [r0, h0] = wombSize(weekOf(Y)), { trunk, head, limbs, box } = childSide(Y, 0); // as she lies there, before the stretch of the birth
  const x = (box.x0 + box.x1) / 2, y = (box.y0 + box.y1) / 2;
  let k = 0;
  for (const [px, py] of trunk.concat(head, ...Object.values(limbs))) k = Math.max(k, Math.hypot((px - x) / r0, (py - y) / h0));
  const f = Math.max(1, k * (1 + WALL));
  return { x, y, rx: r0 * f, ry: h0 * f };
}
/** The front of the belly at height `y` pushed out so that it covers the womb `u` (an ellipse) with the belly's wall in front of it. */
const coverFront = (x, y, u) => {
  const rx = u.rx + BELLY_WALL, ry = u.ry + BELLY_WALL, t = (y - u.y) / ry;
  return Math.abs(t) >= 1 ? x : Math.min(x, u.x - rx * Math.sqrt(1 - t * t));
};

/** The mother's mother, and her womb. `B` 0..1: she moves aside, the womb empties and fades and her belly goes back; the daughter stays at the origin. */
export function drawPregnant(e, Y, B, o = {}) {
  const h = e.hand, a = o.alpha ?? 1, st = { standing: 'invented', tag: false }, W = weekOf(Y);
  const mv = smoothstep(0, 0.8, B), b = belly(W) * (1 - 0.8 * mv), S = seat(W), dx0 = ASIDE * mv;
  let dx = dx0; // grows by the push to her back, below
  const at = (s, x) => { const q = S.at(s, x); return [q[0] + dx, q[1]]; };
  // the womb, and the front of her trunk round it: the table's front, pushed out wherever the womb would reach past it (sampled finely, so that
  // the drawn curve follows the womb and does not cut across it); the push goes as the womb empties
  const full = 1 - smoothstep(0.1, 0.6, B), wa = a * full, u = wombAt(Y);
  // her back stays behind the womb: where the womb would reach through it, she stands that much further back (her place round the egg is free)
  const back = LEGB.filter(([, x]) => x > 0).sort((p, q) => p[0] - q[0]), backX = (y) => {
    const s0 = S.at(0, 0)[1], sy = (y - s0) / H0;
    let i = 1; while (i < back.length - 1 && back[i][0] < sy) i++;
    const A = back[i - 1], C = back[i], q = clamp((sy - A[0]) / (C[0] - A[0]), 0, 1);
    return S.at(0, lerp(A[1], C[1], q))[0];
  };
  let push = 0;
  for (let t = 0; t < 48; t++) { const g = (t / 48) * TAU, y = u.y + (u.ry + BELLY_WALL) * Math.sin(g); push = Math.max(push, u.x + (u.rx + BELLY_WALL) * Math.cos(g) - backX(y)); }
  dx = dx0 + push;
  const fs = (s) => { let i = 1; while (i < FRONT.length - 1 && FRONT[i][0] < s) i++; const A = FRONT[i - 1], C = FRONT[i], q = clamp((s - A[0]) / (C[0] - A[0]), 0, 1); return lerp(lerp(A[1], A[2], b), lerp(C[1], C[2], b), q); };
  const front = [];
  for (let s = FRONT[0][0]; s < FRONT[FRONT.length - 1][0] + 1e-9; s += 0.01) {
    const q = at(s, fs(s));
    front.push([lerp(q[0], coverFront(q[0], q[1], { ...u, x: u.x + dx0 }), full), q[1]]);
  }
  const body = front.concat(LEGB.map(([s, x]) => at(s, x)));
  const [hx, hy] = at(0.062, -0.008), head = ellipsePts(hx, hy, 0.046 * H0, 0.06 * H0);
  const hair = [[0.05, -0.048], [0.012, -0.034], [-0.006, 0], [0.008, 0.036], [0.045, 0.052], [0.075, 0.07], [0.105, 0.066], [0.118, 0.04], [0.09, 0.022], [0.055, 0.008], [0.032, -0.02]].map(([s, x]) => at(s, x));
  h.contour(body, { ...st, key: 'b.g', wash: PALETTE.rose, washAlpha: 0.2, alpha: a });
  h.contour(head, { ...st, key: 'h.g', wash: PALETTE.rose, washAlpha: 0.2, alpha: a });
  h.contour(hair, { ...st, key: 'hr.g', wash: '#8f6d4e', washAlpha: 0.5, alpha: a, weight: 0.8 });
  const arm = ribbon([at(0.2, 0.012), at(0.32, 0.035), at(0.39, lerp(0.0, -0.03, b)), at(0.43, lerp(-0.04, -0.13, b))], [0.026, 0.022, 0.018, 0.013].map((v) => v * H0));
  h.contour(arm, { ...st, key: 'a.g', wash: PALETTE.rose, washAlpha: 0.14, alpha: 0.7 * a * (1 - smoothstep(0, 0.3, B)), weight: 0.8 });
  if (wa > 0.01) h.blob(u.x + dx0, u.y, u.rx, u.ry, { key: 'ut', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.34, irregular: 0.03, n: 14, tag: false, alpha: wa });
  const gy = at(1, 0)[1];
  groundLine(h, at(0, -0.03)[0], gy + 3, 0.2 * H0, 'gl.g', a);
  return { box: extent(body.concat(head)), groundY: gy, name: at(0.16, 0.06), womb: { x: u.x + dx0, y: u.y, rx: u.rx, ry: u.ry } };
}

/** The father: a quiet outline with the place where sperm are made, feet on the line `groundY`. */
export function drawFather(e, o = {}) {
  const h = e.hand, a = o.alpha ?? 1, mx = o.x, hgt = H0 * 1.06;
  const p = { hs: 0.13, crotch: 0.5, sh: 0.135, ch: 0.115, ws: 0.1, hp: 0.095, lt: 1.05, arm: 0.33, at: 1.15 };
  const sRef = 1 - o.groundY / hgt;
  const F = standingFigure(p, hgt, sRef, mx);
  const st = { standing: 'invented', tag: false };
  h.contour(F.trunk, { ...st, key: 'b.f', wash: PALETTE.mist, washAlpha: 0.26, alpha: a });
  h.contour(ellipsePts(F.head.cx, F.head.cy, F.head.rx, F.head.ry), { ...st, key: 'h.f', wash: PALETTE.mist, washAlpha: 0.26, alpha: a });
  hairFront(h, F.head, 0.36, hairTone(o.Y ?? 25), a, 'hr.f');
  F.arms.forEach((r, i) => h.contour(r, { ...st, key: 'a.f' + i, wash: PALETTE.mist, washAlpha: 0.18, alpha: 0.85 * a, weight: 0.9 }));
  groundLine(h, mx, o.groundY + 3, 0.2 * hgt + 20, 'gl.f', a);
  const ty = (0.53 - sRef) * hgt; // where sperm are made
  h.blob(mx, ty, 14, 14, { ...st, key: 'ovp', n: 9, weight: 1, alpha: a });
  return { box: extent(F.trunk), testis: [mx, ty] };
}

// ------------------------------------------------------------------------------------------------ inside the body (levels of detail)
/** The pelvis, the womb, the tubes and the other ovary of the growing daughter. `a` is how much of it shows (0..1). */
export function drawPelvis(e, Y, a) {
  if (a < 0.02) return;
  const h = e.hand, G = growth(Y), { hgt, ox, ov } = G;
  const st = { standing: 'invented', tag: false, alpha: a };
  const P = (list) => list.map(([x, y]) => [ox + x * hgt, y * hgt]), k = 'S';
  h.contour(P([[-0.13, -0.075], [-0.16, -0.03], [-0.125, 0.035], [-0.07, 0.09], [-0.03, 0.105], [0.03, 0.105], [0.07, 0.09], [0.125, 0.035], [0.16, -0.03], [0.13, -0.075], [0.07, -0.06], [0.03, -0.035], [-0.03, -0.035], [-0.07, -0.06]]),
    { ...st, key: 'pv' + k, wash: PALETTE.cream, washAlpha: 0.22, weight: 0.9, alpha: 0.8 * a });
  h.contour(P([[-0.03, -0.02], [0, -0.038], [0.03, -0.02], [0.027, 0.015], [0.014, 0.055], [0, 0.068], [-0.014, 0.055], [-0.027, 0.015]]),
    { ...st, key: 'ut2' + k, wash: PALETTE.apricot, washAlpha: 0.3, weight: 1 });
  const u = ox / hgt, ovr = ov / hgt;
  h.stroke(P([[0.028, -0.024], [0.028 + (u - 0.028) * 0.5, -0.054], [u * 0.88, -0.044], [u * 0.97, -0.014]]), { ...st, key: 'tb1' + k, weight: 0.9, alpha: 0.8 * a });
  h.stroke(P([[-0.028, -0.024], [-(0.028 + (u - 0.028) * 0.5), -0.054], [-u * 0.88, -0.044], [-u + ovr * 0.9, -0.016]]), { ...st, key: 'tb0' + k, weight: 0.9, alpha: 0.8 * a });
  h.blob(2 * ox, 0, ov * 0.85, ov * 0.6, { ...st, key: 'ov2' + k, wash: PALETTE.rose, washAlpha: 0.16, n: 10, weight: 0.9, alpha: 0.8 * a });
}

// ------------------------------------------------------------------------------------------------ the night sky
/** Points of light in a unit disc, evenly scattered (dart throwing from a seeded generator), in the order they are used. */
export function makeSky(rng) {
  const r = 0.03, cell = r;
  const grid = new Map();
  const pts = new Float32Array(NSKY * 4); // u, v, brightness class 0..2, a size jitter
  let m = 0, tries = 0;
  const key = (i, j) => i * 1000 + j;
  while (m < NSKY && tries++ < 90000) {
    const a = rng() * TAU, d = Math.sqrt(rng()), u = Math.cos(a) * d, v = Math.sin(a) * d;
    const ci = Math.floor((u + 1) / cell), cj = Math.floor((v + 1) / cell);
    let ok = true;
    for (let di = -1; di <= 1 && ok; di++) for (let dj = -1; dj <= 1 && ok; dj++) {
      const list = grid.get(key(ci + di, cj + dj));
      if (list) for (const k of list) if (Math.hypot(pts[k * 4] - u, pts[k * 4 + 1] - v) < r) { ok = false; break; }
    }
    if (!ok) continue;
    pts[m * 4] = u; pts[m * 4 + 1] = v; pts[m * 4 + 2] = Math.floor(rng() * 3); pts[m * 4 + 3] = rng();
    const kk = key(ci, cj);
    if (grid.has(kk)) grid.get(kk).push(m); else grid.set(kk, [m]);
    m++;
  }
  const byClass = [[], [], []]; // the ranks of each brightness class, ascending, so that a frame visits only the lit ones
  for (let i = 0; i < m; i++) byClass[pts[i * 4 + 2]].push(i);
  return { pts, n: m, byClass };
}

/** How many points are lit: the drawn quantity that follows the counts (one point ~ a thousand egg cells; before birth, the densest sky). */
export function skyCount(Y, series) {
  // before birth: a few while the first cells arrive, a great many by month 5, then down to the count at birth
  if (Y < 0) {
    const W = weekOf(Y);
    if (W <= 20) return Math.exp(tab([4, 6, 20], [Math.log(3), Math.log(12), Math.log(SKY_MAX)], W));
    return tab([20, W_BIRTH], [SKY_MAX, series[0][1] / PER_POINT], W);
  }
  for (let i = 1; i < series.length; i++) {
    if (Y <= series[i][0]) {
      const [t0, c0] = series[i - 1], [t1, c1] = series[i];
      return Math.exp(lerp(Math.log(c0), Math.log(c1), (Y - t0) / (t1 - t0))) / PER_POINT;
    }
  }
  return series[series.length - 1][1] / PER_POINT;
}

/**
 * The ovary as a night sky. S = {rx, ry (world), N (points lit, fractional), wrapA, moon: {mode: 'pass'|'pulse'|null, p, a, breath}, spark}.
 * The window is a dark wash; the points are plain dots of constant size on screen, so a few hundred stand for the counts. The egg is drawn
 * by the caller, on top.
 * SIDE CHANNEL: besides drawing, it writes four values back into S, which the caller (c0.js, the hit-test and the window's ring) reads
 * after the call: S.rxD, S.ryD (the window's radii as drawn, in world units, after the margin cap; set every call), S.rimHand (0..1, how far
 * the hand's dotted rim has taken over from the clean one; set every call) and S.moonAt = [x, y, r] (the moon's disc in world units; set
 * ONLY while the moon is drawn, so it can be stale: the caller must check S.moon.a before using it, as c0.js does with `a > 0.05`).
 * Drawing the same S twice gives the same values (they depend only on S, the view and the size).
 */
export function drawSky(g, e, sky, S) {
  const sc = Math.max(e.view.scale, 1e-3), px = 1 / sc;
  const rxW = S.rx, ryW = S.ry; // the ovary's size in the world
  // near, the window never grows past the picture: it keeps a margin of paper (S.capPx, a share of the picture's short side)
  const k = Math.min(1, S.capPx / (rxW * sc));
  const rx = rxW * k, ry = ryW * k;
  S.rxD = rx; S.ryD = ry;
  const winPx = rx * sc;
  // the window: a deep quiet wash with a soft edge; the dotted outline of the hand goes over it
  const wa = S.alpha ?? 1;
  g.save();
  const grd = g.createRadialGradient(0, 0, 0, 0, 0, rx * 1.05);
  grd.addColorStop(0, SKY.in); grd.addColorStop(0.75, SKY.in); grd.addColorStop(1, SKY.out);
  g.fillStyle = grd;
  g.globalAlpha = 0.92 * wa;
  g.beginPath();
  const n = 48;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, f = 1 + 0.03 * Math.sin(a * 2 + 0.7) + 0.02 * Math.sin(a * 3 + 2.1);
    const x = Math.cos(a) * rx * f, y = Math.sin(a) * ry * f;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.closePath();
  g.fill();
  g.restore();
  S.rimHand = smoothstep(26, 46, winPx); // the hand's dotted rim takes over from a clean one as the window grows
  if (S.rimHand < 0.98) {
    g.save(); g.strokeStyle = '#2d2a42'; g.globalAlpha = (1 - S.rimHand) * wa * 0.9; g.lineWidth = 1.4 * px;
    g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU); g.stroke(); g.restore();
  }
  // the points, only when the window is big enough to read them
  const lit = smoothstep(18, 46, winPx) * wa;
  if (lit > 0.02 && S.N > 0.01) {
    const N = S.N, ps = clamp(sc / 12, 1, 1.9);
    const full = Math.floor(N), kmax = Math.min(sky.n, Math.ceil(N));
    const R = [0.8 * ps, 1.1 * ps, 1.5 * ps], AL = [0.5, 0.75, 1];
    const X = (i) => sky.pts[i * 4] * rx * 0.93, Yv = (i) => sky.pts[i * 4 + 1] * ry * 0.93;
    // the points keep the window's own density at every rung: they are placed in the window as drawn (no cap to an inner disc)
    g.save();
    g.fillStyle = '#f6e7bf';
    for (let c = 0; c < 3; c++) {
      g.globalAlpha = AL[c] * lit;
      g.beginPath();
      const rr = R[c] * px, list = sky.byClass[c];
      for (let j = 0; j < list.length; j++) {
        const i = list[j];
        if (i >= full) break;
        const x = X(i), y = Yv(i);
        if (c < 2) g.rect(x - rr, y - rr, 2 * rr, 2 * rr); else { g.moveTo(x + rr, y); g.arc(x, y, rr, 0, TAU); }
      }
      g.fill();
    }
    if (kmax > full) { // the last one, fading
      const i = full, f = N - full, x = X(i), y = Yv(i);
      g.globalAlpha = AL[sky.pts[i * 4 + 2]] * lit * f;
      g.beginPath(); g.arc(x, y, R[sky.pts[i * 4 + 2]] * px, 0, TAU); g.fill();
    }
    // each wrapped in a layer of cells: a faint halo round every point
    if (S.wrapA > 0.02) {
      g.fillStyle = '#e6b8b0';
      g.globalAlpha = 0.16 * S.wrapA * lit;
      g.beginPath();
      const rr = 2.6 * ps * px;
      for (let i = 0; i < full && i < sky.n; i++) { const x = X(i), y = Yv(i); g.rect(x - rr, y - rr, 2 * rr, 2 * rr); }
      g.fill();
    }
    g.restore();
  }
  // the moon, once a cycle (slow clock) or as a soft pulse (fast clock)
  const mo = S.moon;
  if (mo && mo.mode && mo.a > 0.02 && winPx > 40) {
    const r = clamp(0.085 * rx, 9 * px, 40 * px);
    let mx, my, al = mo.a;
    if (mo.mode === 'pass') {
      const q = clamp(mo.p / 0.85, 0, 1);
      mx = rx * (-0.85 + 1.7 * q); my = -ry * (0.5 + 0.22 * Math.sin(Math.PI * q));
      al *= smoothstep(0, 0.07, q) * (1 - smoothstep(0.93, 1, q)) * (mo.p <= 0.85 ? 1 : 0);
    } else { mx = rx * 0.5; my = -ry * 0.62; al *= 0.35 + 0.65 * mo.breath; }
    if (al > 0.02) {
      const gl = g.createRadialGradient(mx, my, 0, mx, my, r * 3.4);
      gl.addColorStop(0, 'rgba(246,230,184,0.55)'); gl.addColorStop(1, 'rgba(246,230,184,0)');
      g.save();
      g.globalAlpha = al * wa;
      g.fillStyle = gl;
      g.beginPath(); g.arc(mx, my, r * 3.4, 0, TAU); g.fill();
      g.fillStyle = '#f6e6b8';
      g.beginPath(); g.arc(mx, my, r, 0, TAU); g.fill();
      g.fillStyle = SKY.in; // the crescent: a darker disc takes a bite
      g.globalAlpha = al * wa * 0.96;
      g.beginPath(); g.arc(mx + r * 0.42, my - r * 0.18, r * 0.88, 0, TAU); g.fill();
      g.restore();
      S.moonAt = [mx, my, r];
      // one light leaves the sky with each passage (one egg released in each cycle)
      if (mo.mode === 'pass' && mo.p > 0.5 && mo.p < 0.88) {
        const t = (mo.p - 0.5) / 0.38;
        const sx = rx * (-0.85 + 1.7 * (0.5 / 0.85)) + rx * 0.12 * t, sy = -ry * 0.1 - ry * 1.05 * t;
        g.save();
        g.globalAlpha = (1 - smoothstep(0.55, 1, t)) * wa;
        const sg = g.createRadialGradient(sx, sy, 0, sx, sy, 9 * px);
        sg.addColorStop(0, 'rgba(255,244,214,0.9)'); sg.addColorStop(1, 'rgba(255,244,214,0)');
        g.fillStyle = sg; g.beginPath(); g.arc(sx, sy, 9 * px, 0, TAU); g.fill();
        g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(sx, sy, 2.6 * px, 0, TAU); g.fill();
        g.restore();
      }
    }
  }
}

// ------------------------------------------------------------------------------------------------ the egg
/**
 * The egg at the origin: a lit dot far away, the cell with its thread and its layer of cells near. rE from eggRadius; `detail` 0..1 by size on screen;
 * stopA / wrapA: the stopped division and the layer round it (the fetal ovary's sequence).
 */
export function drawEgg(g, e, rE, stopA, wrapA, glowA = 1) {
  const h = e.hand, sc = Math.max(e.view.scale, 1e-3);
  const detail = smoothstep(46, 104, rE * sc);
  const gl = g.createRadialGradient(0, 0, 0, 0, 0, rE * 2.9);
  gl.addColorStop(0, 'rgba(255,226,170,0.75)'); gl.addColorStop(0.45, 'rgba(240,190,130,0.28)'); gl.addColorStop(1, 'rgba(232,183,137,0)');
  g.save();
  g.globalAlpha = glowA * (1 - 0.55 * detail);
  g.fillStyle = gl;
  g.beginPath(); g.arc(0, 0, rE * 2.9, 0, TAU); g.fill();
  g.restore();
  if (detail > 0.02 && wrapA > 0.02) { // the layer of cells round the egg
    const K = 11, R = rE * 1.3;
    for (let i = 0; i < K; i++) {
      const a = (i / K) * TAU + 0.2;
      h.blob(Math.cos(a) * R, Math.sin(a) * R, rE * 0.34, rE * 0.22, { key: 'wc' + i, standing: 'invented', wash: PALETTE.blush, washAlpha: 0.38, alpha: wrapA * detail, irregular: 0.08, n: 10, tag: false, weight: 0.9 });
    }
  }
  const crisp = 1 - smoothstep(24, 44, rE * sc); // far: a clean small disc; near: the hand's cell
  if (crisp > 0.02) {
    const cg = g.createRadialGradient(-rE * 0.25, -rE * 0.25, 0, 0, 0, rE);
    cg.addColorStop(0, '#fff1cf'); cg.addColorStop(1, '#e8a96c');
    g.save(); g.globalAlpha = crisp; g.fillStyle = cg; g.beginPath(); g.arc(0, 0, rE, 0, TAU); g.fill();
    g.strokeStyle = '#5b4a3a'; g.lineWidth = 1.2 / sc; g.stroke(); g.restore();
  }
  if (crisp < 0.98) {
    h.blob(0, 0, rE, rE, { key: 'egg', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.85, tag: false, n: 12, weight: 1.8, alpha: 1 - crisp });
    h.blob(0, 0, rE * 1.8, rE * 1.8, { key: 'egg.o', standing: 'invented', tag: false, n: 14, weight: 0.8, alpha: 0.5 * (1 - 0.5 * detail) * (1 - crisp) });
  }
  if (detail > 0.02 && stopA > 0.02) { // the stopped division: the nucleus with its thread
    h.blob(0, 0, rE * 0.42, rE * 0.42, { key: 'egg.n', standing: 'invented', wash: PALETTE.cream, washAlpha: 0.5, tag: false, n: 9, weight: 1, alpha: detail * stopA });
    g.save();
    g.strokeStyle = PALETTE.graphite;
    g.globalAlpha = 0.7 * stopA * detail;
    g.lineWidth = 1.3 / sc;
    g.lineCap = 'round';
    const r = rE * 0.62;
    for (let k = -1; k <= 1; k++) {
      g.beginPath();
      g.moveTo(-r, k * rE * 0.13);
      g.lineTo(r, k * rE * 0.13 - rE * 0.07);
      g.stroke();
    }
    g.restore();
  }
}
