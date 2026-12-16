// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Figures for the OPENING of chapter 8 "The first form": stage 6 (about 13 days, 1987 ages), the child that chapter 7 ends on, turned over.
// Own module of chapter 8 (c8.js is its only importer). It reads chapter 7's day tables (childGeom of figures-hatching.js: read-only, nothing there is
// changed) so that the sizes at the first frame are the sizes of chapter 7's last frame, and draws the parts that chapter 8's lengthways cut did not yet have:
// the spaces in the borderless outer mass, the clot over the entry, the widened glands of the lining, the vesicles and strands in the chorionic cavity, the two
// layers of the disc. Everything is in the world units of chapter 8's drawing A (set by `k`, world units per micrometre).
//
// TURNED OVER. Chapter 7 draws the lining below and the womb's cavity above, the disc deep (toward the lining) with its amniotic cleft under it. Chapter 8 draws
// the whole child cut lengthways in the textbook's order, the amnion above the disc and the yolk sac below. The turn is a flip about the horizontal axis:
// every height y of chapter 7 becomes -y here, every position along the width stays (the stalk stays at the right, the tail end). Nothing is added.
//
// ======================================================================= DRAWING SHEET, STAGE 6a (the opening; day 13, 1987 ages; locators as figures-hatching.js)
// Specimens 8672 (chorion 1.14 x 1.08 mm; cavity 0.80 x 0.79; disc 0.203 x 0.070; second yolk sac 0.11 x 0.20, double-walled) and 8360 (1.466 x 1.0; cavity
// 1.0 x 0.66; disc 0.188 x 0.055; yolk sac 0.13 x 0.22, single-walled; blood-filled gland at the base); 6a in ORM87: chorion 1-3 mm, cavity 0.6-2.2, disc 0.15-0.22,
// "axial features are not evident ... in all embryos of stage 6" (note 18 s3 stage 6). Chapter 7 draws 1.25 x 1.04 mm (between the two) and chapter 8 opens on it.
//   outer sac   1.25 x 1.04 mm (half sides 625 x 520 um)                     note 18 s2d, s3 stage 6; c7 KL, KH
//   cavity      0.875 x 0.75 mm, its middle 61 um toward the womb's cavity (here: down); thin wall there 85 um, the sides 188 um, the deep side 207 um   c7 childGeom
//   spaces      in the borderless mass, more on the deep side (here: above), some with blood; their number and shape ours                                note 18 s4.3; c7 paintBand
//   clumps      of the cell layer, pushing into the mass at the sides and deep (here: above); the first villi stand in the thin wall toward the lumen
//               (here: below), five, 58 um long (8672: villi at the abembryonic pole; note 31 s3d; ORM87 says the shell is more developed at the sides and deep:
//               the picture follows 8672, as chapter 7 does)                      note 18 s3 stage 6; note 31 s3d; c7 card `villi`
//   disc        0.20 mm long, two layers (upper 38 um, lower 12 um), under the amniotic cleft (190 um wide, 55 um thick) that lies between it and the wall,
//               hanging 40 um clear of the wall on its stalk; NO streak (6a)      note 18 s2d, s3 stage 6; c7 childGeom
//   yolk sac    the second, 0.20 wide x 0.125 thick, under the disc; three small vesicles of the first one lie in the cavity; four blood islands at the very
//               end of the day (6734, Peters: 13-14 d; ours: a few)              note 18 s3 stage 6; c7
//   stalk       64 um wide, 62 um high, at the tail end of the disc (acute angle, open toward the tail)                note 18 s3 stage 6; c7
//   clot        92 um half width, 30 um high, over the entry at the pole toward the lumen (7801: a large tab of clotted maternal blood)   note 18 s2d; c7 drawClot
//   lining      the surface runs across the sac 140 um from its pole toward the lumen: the child stands out as a little dome (c7 KTOP, 8330 and 8360 are
//               "elevated above the surrounding endometrium"); glands widened, one full of blood at the base (8360)   note 18 s2d, s3 stage 6
// 6b (7801: chorion 2.6 x 1.9 x 1.4 mm, cavity 1.3 x 1.1 x 0.8, disc 0.253, streak 0.04 mm, villi up to 0.25 mm, 13 to 13.5 d; the other first 6b specimens:
// 7762 chorion 2.3 x 2.2 x 2, 8819 3.6 x 3 x 1.9) and on to stage 7 (7802, 16 d: dome with clot, "branching villi over the whole surface", 0.5-1 mm):
// the sac grows to 2.6 mm at 6b (chapter 8's stage 7 value, 2.5, stands), the villi spread from the pole round the sac so that they stand all round by stage 7,
// the surface closes over the dome by stage 8 ("decidua capsularis healed over", Hertig 1968; note 18 s3 stage 8). The ease between is ours (dotted).

import { PALETTE } from '../draw/paper.js';
import { smoothstep as ss } from '../draw/rng.js';
import { childGeom } from './figures-hatching.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const hash = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

const G = childGeom(13, 625, 520); // chapter 7's last frame, micrometres, y down (into the lining)
/** Chapter 7's day 13 in micrometres, already turned over (heights negated; widths as they were). */
export const D13 = {
  a: 625, b: 520, // outer half sides
  ac: G.ac, bc: G.bc, cy: -G.cyc, // the cavity's half sides and the height of its middle
  tw: G.tw, dw: G.dw, am: G.am, aw: G.aw, lift: G.lift,
  floorY: -(G.botY(0) - 0.8), // the wall above the disc's cleft (the cavity floor of chapter 7, hanging 40 um)
  plateY: -((G.botY(0) - 0.8 - G.am) + (G.botY(0) - 0.8 - G.am - G.epi - G.hy - 0.8)) / 2, // middle of the two layers
  plateTh: G.epi + G.hy, // thickness of the two layers
  epiFrac: G.epi / (G.epi + G.hy),
  yw: G.yw, yh: G.yh, yc: -G.yc,
  u1: G.u1, ws: G.ws, hgt: G.hgt,
  ct: G.ct,
  clotHw: 92, clotPh: 30, // chapter 7's clot at 13 days
  topDome: 140, // how far the pole toward the lumen stands out of the surface (c7 KTOP at 13)
  villiLen: 58, // the first villi, um
  vesicles: [[-0.5, -0.5, 17], [0.12, -0.7, 12], [0.55, -0.45, 9]], // fx, fy (of the cavity's half sides, chapter 7's up), radius
  islands: [0.78, 0.98, 1.12, 1.3], // the four blood islands: angle on the yolk sac / pi, chapter 7's orientation
};

// ---- a closed irregular space as a Path2D (ten points, smooth through the midpoints): the spaces and vesicles
function blobPath(path, cx, cy, r, seed, elong, ang) {
  const n = 10, ph = hash(seed, 7) * TAU, pts = [];
  for (let j = 0; j < n; j++) {
    const t = (j / n) * TAU, f = (0.62 + 0.75 * hash(seed * 13 + j, 9)) * (1 + 0.15 * Math.sin(t * 2 + ph));
    const x = Math.cos(t) * r * f * elong, y = Math.sin(t) * r * f;
    pts.push([cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)]);
  }
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], m0 = mid(pts[n - 1], pts[0]);
  path.moveTo(m0[0], m0[1]);
  for (let j = 0; j < n; j++) { const m = mid(pts[j], pts[(j + 1) % n]); path.quadraticCurveTo(pts[j][0], pts[j][1], m[0], m[1]); }
  path.closePath();
}
const BLOOD = '#cf8873', PALE = '#f5dccd';

/** The shell's wall as chapter 7 and the textbooks show it at 13 days: the thick borderless mass with its spaces (pale, some with blood), more of them on the
 *  deep side (here the top). o: {A, rxo, ryo (outer half sides), inx, iny, icy (cavity: half sides and the height of its middle), k, n, alpha}. */
export function drawRingSpaces(g, o) {
  const { A, rxo, ryo, inx, iny, icy, k, alpha } = o;
  if (alpha < 0.02) return;
  const inner = (t) => [A.x + inx * Math.cos(t), A.y + icy + iny * Math.sin(t)];
  const outer = (t) => [A.x + rxo * Math.cos(t), A.y + ryo * Math.sin(t)];
  const items = [];
  const grow = 1.35;
  for (let i = 0; i < 700 && items.length < o.n; i++) {
    const t = hash(i, 41) * TAU, wdeep = Math.pow(0.5 - 0.5 * Math.sin(t), 1.4);
    if (hash(i, 43) > 0.28 + 0.72 * wdeep) continue;
    const a = inner(t), b = outer(t), th = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (th < 20 * k) continue;
    const r = 0.15 + 0.7 * hash(i, 42);
    items.push({ x: lerp(a[0], b[0], r), y: lerp(a[1], b[1], r), r: Math.min(th * 0.2, th * (0.035 + 0.1 * Math.pow(hash(i, 44), 1.8)) * grow), i, tang: Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, el: 1 + 1.1 * hash(i, 45), red: hash(i, 46) < 0.58 && Math.sin(t) < 0.35 });
  }
  const pale = new Path2D(), red = new Path2D();
  for (const L of items) blobPath(L.red ? red : pale, L.x, L.y, L.r, L.i, L.el, L.tang);
  g.save(); g.lineJoin = 'round';
  g.globalAlpha = 0.7 * alpha; g.strokeStyle = PALETTE.graphite; g.lineWidth = 0.7;
  g.stroke(pale); g.stroke(red);
  g.globalAlpha = 0.95 * alpha; g.fillStyle = PALE; g.fill(pale);
  g.fillStyle = BLOOD; g.fill(red);
  g.restore();
}

/** The clot over the entry, at the pole toward the lumen (here: the bottom of the sac). o: {x, y (the sac's edge there), k, alpha, scale}. Chapter 7's drawClot, turned. */
export function drawClotA(h, g, o) {
  const { x, y, k, alpha } = o;
  if (alpha < 0.02) return;
  const hw = D13.clotHw * k * (o.scale ?? 1), ph = D13.clotPh * k * (o.scale ?? 1), e = 3 * k;
  const pts = [[x - hw, y], [x - hw * 0.6, y + e + ph * 0.8], [x - hw * 0.15, y + e + ph], [x + hw * 0.4, y + e + ph * 0.9], [x + hw, y], [x + hw * 0.5, y + e - ph * 0.4], [x - hw * 0.5, y + e - ph * 0.4]];
  h.contour(pts, { key: 'A.o.clot', standing: 'specimen', wash: PALETTE.brick, washAlpha: 0.4 * alpha, alpha, tag: false, weight: 0.9 });
  g.save(); g.beginPath();
  for (let i = 0; i < 14; i++) { const u = lerp(-hw * 0.8, hw * 0.8, (i + 0.5) / 14); g.moveTo(x + u, y + e - ph * 0.3); g.lineTo(x + u * 0.8 + (hash(i, 7) - 0.5) * 8 * k, y + e + ph * 0.7); }
  g.globalAlpha = 0.35 * alpha; g.lineWidth = 0.6; g.strokeStyle = PALETTE.graphite; g.stroke(); g.restore();
}

/** The lining's widened glands (ours in number and place; the blood-filled one at the base is 8360's, at the deep side: here the top). o: {A, R, ry, alpha}. */
export function drawGlandsA(h, o) {
  const { A, R, alpha } = o;
  if (alpha < 0.02) return;
  const one = (key, cx, cy, rx, ry, rot, blood) => {
    const pts = []; for (let i = 0; i < 18; i++) { const t = (i / 18) * TAU, x = Math.cos(t) * rx, y = Math.sin(t) * ry; pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); }
    h.contour(pts, { key, standing: 'invented', wash: blood ? PALETTE.brick : PALETTE.cream, washAlpha: (blood ? 0.5 : 0.7) * alpha, alpha: 0.85 * alpha, tag: false, weight: 0.8, layers: 1 });
  };
  one('A.o.gl0', A.x + R * 0.42, A.y - o.ry - R * 0.2, R * 0.13, R * 0.07, 0.25, true); // blood-filled, at the base
  one('A.o.gl1', A.x - o.rx - R * 0.17, A.y - R * 0.3, R * 0.05, R * 0.16, 0.1, false);
  one('A.o.gl2', A.x + o.rx + R * 0.2, A.y - R * 0.12, R * 0.05, R * 0.15, -0.1, false);
  one('A.o.gl3', A.x - o.rx - R * 0.2, A.y + R * 0.3, R * 0.045, R * 0.12, 0.12, false);
}

/** The vesicles left by the first yolk sac and a few filmy strands in the chorionic cavity (13 days; turned over). o: {A, inx, iny, icy, k, alpha}. */
export function drawCavityBits(h, g, o) {
  const { A, inx, iny, icy, k, alpha } = o;
  if (alpha < 0.02) return;
  D13.vesicles.forEach(([fx, fy, r], i) => {
    h.blob(A.x + fx * inx, A.y + icy - fy * iny, r * k, r * 0.9 * k, { key: 'A.o.cyst' + i, standing: 'specimen', wash: PALETTE.ochre, washAlpha: 0.2 * alpha, alpha: 0.85 * alpha, tag: false, n: 9, irregular: 0.05, weight: 0.8 });
  });
  g.save(); g.beginPath();
  for (let i = 0; i < 4; i++) {
    const t = hash(i, 151) * TAU, r0 = 0.5 + 0.2 * hash(i, 152), x0 = Math.cos(t) * inx * r0, y0 = icy + Math.sin(t) * iny * r0;
    const t2 = t + (hash(i, 153) - 0.5) * 0.4, x1 = Math.cos(t2) * inx * 0.97, y1 = icy + Math.sin(t2) * iny * 0.97;
    g.moveTo(A.x + x0, A.y + y0); g.quadraticCurveTo(A.x + (x0 + x1) / 2 + (hash(i, 154) - 0.5) * 30 * k, A.y + (y0 + y1) / 2 + (hash(i, 155) - 0.5) * 30 * k, A.x + x1, A.y + y1);
  }
  g.globalAlpha = 0.3 * alpha; g.lineWidth = 0.6; g.strokeStyle = PALETTE.graphite; g.stroke(); g.restore();
}

/** The disc's two layers (the upper, thicker one toward the amnion; the lower one toward the yolk sac): a wash on each and the line between them. o: {A, G (geomA), alpha, standing}. */
export function drawDiscLayers(h, o) {
  const { A, G, alpha } = o;
  if (alpha < 0.02) return;
  const N = G.dors.length - 1, up = [], lo = [], split = [];
  for (let i = 0; i <= N; i++) {
    const d = G.dors[i], v = G.vent[i];
    up.push([A.x + d[0], A.y + d[1]]); lo.push([A.x + v[0], A.y + v[1]]);
    split.push([A.x + lerp(d[0], v[0], D13.epiFrac), A.y + lerp(d[1], v[1], D13.epiFrac)]);
  }
  h.wash(up.concat(split.slice().reverse()), { key: 'A.o.epi', color: PALETTE.clay, washAlpha: 0.38 * alpha, layers: 1, edge: false });
  h.wash(split.concat(lo.slice().reverse()), { key: 'A.o.hyp', color: PALETTE.sage, washAlpha: 0.42 * alpha, layers: 1, edge: false });
  h.stroke(split, { key: 'A.o.split', standing: o.standing ?? 'specimen', alpha: 0.7 * alpha, weight: 0.7, tag: false, smooth: false });
}
