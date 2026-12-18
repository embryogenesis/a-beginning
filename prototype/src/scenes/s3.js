// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S3 - The egg's own way (sheet beat 5). Also the resting place of the whole
// chapter ("S0 at rest"): the egg in its cloud, in the tube, carried slowly.
// This is the REFERENCE SCENE: read it before writing another.
//
// World units are micrometres, so a measured size can be drawn at its true
// size and the near rungs can show a scale bar. Where the docs give no size
// (the cloud, the tube's inside) the size here is INVENTED, drawn in the
// invented hand, listed in `invented`, and no scale bar is shown at that rung.
//
// THE EGG ITSELF is drawn by figures-egg.js (its header holds the drawing sheet: every structure, size, setting,
// locator). THE SURROUNDINGS are drawn here: the ovary with the follicle it left and its stigma, the fringed end of the
// tube (fimbriae, ostium), the ampulla with its branching folds, the two kinds of lining cells, the muscle coat. They are
// specific to this tube and are not meant for reuse (chapter 6, "The tube", may lift them).
//
// Drawing sheet of the surroundings (tube frame: um, x along the tube, ovary at the left; nothing here is to scale with
// the egg except where a figure is given):
//   ovary            almond-shaped, "dull gray" (SIN p. 26; note 12 2.7); dimensions: no source         specimen pencil; size on the page ours
//   follicle         just after it let go: collapsed wall, pink, swollen bulge "like a blister" (CAR), pre-ovulatory
//                    "almost 2 cm" (CAR), "25 mm or more" (SAD p. 29), "bis zu 2,5 cm" (MOO); only a part, much smaller, drawn
//                    wall in layers (granulosa inside, theca outside; textbook), "visibly pink and edematous" (LAR)
//   stigma           "an avascular spot" (SAD p. 35, MOO), "nipple-shaped protrusion" (LAR); size: no source
//   rupture          "not explosive"; the egg and its cloud "slowly extruded onto the surface" (LAR)
//   fimbriae         finger-like (CAR); the fimbriated end "closely applied to, and partially covers, the ovary" (WIL);
//                    the folds "continue as the fimbriae" (WIL); seen once in a living woman at surgery (GOR98, note 39 0 item 5);
//                    number, length: no source (note 12 5 item 4)                                          specimen pencil
//   ostium           the opening of the funnel; width: no source
//   ampulla          "widest and longest" (SIN, MOO); fertilisation in its outer third; "complicated series of folds which
//                    subdivide the lumen into fine intercommunicating spaces", "most highly developed at the ampullary end"
//                    (WIL); "high density of prominent longitudinal folds in the upper ampulla", "progressively simpler"
//                    toward the womb (CAR). Fold height, count, branching: no source (note 12 5 item 4)  specimen pencil
//   lining           two kinds of columnar cell, ciliated and secretory; ciliated at the ampullary end, secretory at the
//                    uterine end (WIL); tallest near ovulation (WIL, CAR). Beat frequency and direction: no source
//   muscle coat      "layers of smooth muscle" with peristaltic contractions (CAR); direction, thickness: ours
//   the tube         10-12 cm long, about 1 cm across (MOO); drawn narrower so that the egg can be seen with it
//
// Sources for every drawn figure (setting in brackets):
//   egg (ooplasm) about 110 um .. 106-112 (human, dish)   sheet beat 5, note 29 s6
//   zona 19.5 um thick; egg with zona 135-180 um (human, dish)  sheet beat 5
//   drawn here: ooplasm radius 55 um, zona 19.5 um => outer diameter 157 um with the 4 um space (invented),
//   inside the measured 135-180 range
//   lap: 13.8 um/s (7.0-18.4), a few minutes per lap (mouse, in vivo)  note 22
//   lap circumference 1.7-2.5 mm (note 22's arithmetic): drawn 2.07 mm
//   cloud cells ~16,000 per mature egg (IVF retrieval) - only in the card

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, hashStr, makeRng } from '../draw/rng.js';
import { EGG_R, CLOUD_R } from './figures.js';
import { tr, trn, fmtNum, LANG, midSentence } from '../i18n/i18n.js';
import { textWidth } from '../draw/measure.js';
import { drawEggComplex, ZONA_OUTER_R, ZONA_INNER_R, GAP, PB1_ANGLE, PB2_ANGLE, eggGeometry } from './figures-egg.js';
import {
  T_OPEN, T_OUT, T_GRIP, T_IN, T_HELD, H, T_STRIP_MAX, STAGE_WORDS, stageOf, phase, cl, OV, ovaryX, STIGMA, FOLL, ovarySurface, follicleShapes,
  cloudPath, TRACK, LAP_R, LAP_SPEED, LAP_PERIOD, JUNCTION_X, uOfT, tOfU, words, drawLeaving,
} from './figures-egg-way.js';

void grab;
const TAU = Math.PI * 2;
const LOOP_RATE = 12; // the loop is drawn at no more than twelve times life's pace, so that it can be watched on every clock (ours)

// ---- the tube (shape invented; structure from textbooks, see the sheet above) ---------------------------------
const X0 = -4800, X1 = 9000, DX = 100;
const taperR = (x) => 1 - 0.5 * smoothstep(4000, 9000, x); // narrowing toward the isthmus
const funnel = (x) => 1 + 0.55 * smoothstep(-3300, -4800, x); // widening to the ostium
const hU = (x) => (860 + 120 * Math.sin(x / 520 + 0.7) + 60 * Math.sin(x / 230 + 2)) * taperR(x) * funnel(x);
const hL = (x) => (860 + 120 * Math.sin(x / 470 + 2.1) + 60 * Math.sin(x / 260 + 0.4)) * taperR(x) * funnel(x);
const wallT = (x) => 330 * (1 + 0.3 * smoothstep(4000, 9000, x)) * (1 - 0.5 * smoothstep(-4000, -4800, x));

function basis(x) {
  const [cx, cy] = cl(x), [, y2] = cl(x + 5);
  const m = (y2 - cy) / 5, k = Math.hypot(1, m);
  return { c: [cx, cy], t: [1 / k, m / k], n: [-m / k, 1 / k] }; // n points "down"
}
/** s = -1 upper wall, +1 lower; d = distance into the wall (0 = the lumen's edge) */
function edgePt(x, s, d) {
  const b = basis(x), h = s < 0 ? hU(x) : hL(x);
  return [b.c[0] + s * b.n[0] * (h + d), b.c[1] + s * b.n[1] * (h + d)];
}
const XS = [];
for (let x = X0; x <= X1; x += DX) XS.push(x);
const offsetCurve = (s, f) => XS.map((x) => edgePt(x, s, wallT(x) * f));
const rev = (a) => a.slice().reverse();

const catmull = (pts, sub = 6) => {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < sub; j++) {
      const t = j / sub, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((q) => 0.5 * (2 * p1[q] + (-p0[q] + p2[q]) * t + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * t2 + (-p0[q] + 3 * p1[q] - 3 * p2[q] + p3[q]) * t3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

function buildTube() {
  const rng = makeRng(0x7ab3);
  const edges = { up: offsetCurve(-1, 0), lo: offsetCurve(1, 0) };
  const outer = { up: offsetCurve(-1, 1), lo: offsetCurve(1, 1) };
  const mid1 = { up: offsetCurve(-1, 0.45), lo: offsetCurve(1, 0.45) };
  const mid2 = { up: offsetCurve(-1, 0.75), lo: offsetCurve(1, 0.75) };
  const longi = { up: [0.86, 0.94].map((f) => offsetCurve(-1, f)), lo: [0.86, 0.94].map((f) => offsetCurve(1, f)) };
  const T = {
    upperWall: edges.up.concat(rev(outer.up)),
    lowerWall: edges.lo.concat(rev(outer.lo)),
    muscleUp: mid1.up.concat(rev(outer.up)),
    muscleLo: mid1.lo.concat(rev(outer.lo)),
    lumen: edges.up.concat(rev(edges.lo)).concat(Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10; const a = edges.lo[0], b = edges.up[0]; return [a[0] + (b[0] - a[0]) * t - 520 * Math.sin(Math.PI * t), a[1] + (b[1] - a[1]) * t]; })),
    edges, outer, mid1, mid2, longi,
  };
  // ---- folds: a trunk with side branches, tall at the ovary end, simpler toward the womb ----
  const folds = [];
  const covers = { up: [], lo: [] };
  for (const s of [-1, 1]) {
    let x = -3500 + rng() * 200;
    while (x < 6400) {
      const simp = smoothstep(1500, 8000, x);
      const H = (300 - 130 * simp) * (0.78 + 0.45 * rng());
      const bw = 100 + 60 * rng();
      const lean = (rng() - 0.5) * 0.5 * H;
      const nb = Math.max(1, Math.round(3.2 - 2.2 * simp));
      const b = basis(x), nin = [-s * b.n[0], -s * b.n[1]], t = b.t;
      const base = edgePt(x, s, 0);
      const W = (f) => bw * (1 + 0.35 * Math.pow(1 - f, 6)) * Math.pow(Math.max(0, 1 - Math.pow(f, 2.4)), 0.5);
      const Lp = (f) => [-W(f) + lean * f * f, H * f];
      const fs = [0.3, 0.52, 0.72].slice(0, nb);
      const mine = (sign) => fs.filter((_, i) => (sign < 0 ? i % 2 === 0 : i % 2 === 1));
      const FP = (sign, f) => { const [u, v] = Lp(f); return [sign * (-u + lean * f * f) + (sign > 0 ? 2 * lean * f * f * 0 : 0), v]; };
      void FP;
      const flank = (sign) => {
        const out = [];
        const brs = mine(sign);
        const fl = (f) => [sign * W(f) + lean * f * f, H * f];
        const steps = [];
        for (let f = 0; f <= 0.95; f += 0.1) if (!brs.some((z) => Math.abs(z - f) < 0.056)) steps.push(f);
        for (const q of brs) steps.push(q - 0.05, q, q + 0.05);
        steps.sort((a2, b2) => a2 - b2);
        for (const f of steps) {
          const q = brs.find((z) => Math.abs(z - f) < 1e-9);
          if (brs.some((z) => Math.abs(z - f) < 1e-9) && q !== undefined) continue; // the branch's own point is its tip
          const hit = brs.find((z) => Math.abs(z - 0.05 - f) < 1e-9);
          if (hit !== undefined) {
            const L = H * (0.3 + 0.14 * rng()), dir = [sign * 0.7, 0.714];
            const pv = [-dir[1] * sign, dir[0] * sign]; // across the lobe
            const A = fl(hit - 0.05), Bp = fl(hit + 0.05), C0 = fl(hit);
            const hb = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]) / 2 + 5;
            const at = (k, w) => [C0[0] + dir[0] * L * k + pv[0] * w, C0[1] + dir[1] * L * k + pv[1] * w];
            out.push(A, at(0.5, -hb * 1.25), at(0.92, -hb * 0.95), at(1.12, 0), at(0.92, hb * 0.95), at(0.5, hb * 1.25), Bp);
            continue;
          }
          if (brs.some((z) => Math.abs(z + 0.05 - f) < 1e-9)) continue; // already covered by the branch's end point
          out.push(fl(f));
        }
        return out;
      };
      const local = [...flank(-1), [lean, H], ...flank(1).reverse()];
      const toW = ([u, v]) => [base[0] + t[0] * u + nin[0] * v, base[1] + t[1] * u + nin[1] * v];
      const dense = catmull(local, 5);
      const line = local.map(toW);
      const poly = line.concat([toW([bw, 0]), toW([-bw, 0])]);
      // the dense polyline with outward normals (outward = into the lumen, away from the fold)
      const dl = dense.map((p, i) => {
        const a = dense[Math.max(0, i - 1)], c = dense[Math.min(dense.length - 1, i + 1)];
        let du = c[0] - a[0], dv = c[1] - a[1];
        const L = Math.hypot(du, dv) || 1;
        du /= L; dv /= L;
        const nu = -dv, nv = du; // exterior normal in the local frame
        return { p: toW(p), n: [t[0] * nu + nin[0] * nv, t[1] * nu + nin[1] * nv] };
      });
      folds.push({ x, s, line, poly, dl, bw, H });
      covers[s < 0 ? 'up' : 'lo'].push([x - bw - 14, x + bw + 14]);
      x += 430 + rng() * 190;
    }
  }
  T.folds = folds;
  // ---- the lining cells, in chunks with a bounding box so that only what is on screen is drawn ----
  const chunks = [];
  const ciliatedP = (x) => 0.66 - 0.4 * smoothstep(-2000, 9000, x);
  const pushCell = (list, p, n, x) => list.push({ x: p[0], y: p[1], nx: n[0], ny: n[1], cil: rng() < ciliatedP(x), ph: rng() * TAU, v: 0.85 + rng() * 0.3 });
  const SP = 19;
  const mkChunk = (cells) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const c of cells) { x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); y0 = Math.min(y0, c.y); y1 = Math.max(y1, c.y); }
    return { cells, box: [x0 - 40, y0 - 40, x1 + 40, y1 + 40] };
  };
  for (const s of [-1, 1]) {
    let cells = [];
    for (let x = X0 + 150; x <= X1; x += SP) {
      if (covers[s < 0 ? 'up' : 'lo'].some(([a, b]) => x > a && x < b)) continue;
      const b = basis(x);
      pushCell(cells, edgePt(x, s, 0), [-s * b.n[0], -s * b.n[1]], x);
      if (cells.length >= 30) { chunks.push(mkChunk(cells)); cells = []; }
    }
    if (cells.length) chunks.push(mkChunk(cells));
  }
  for (const f of folds) {
    let cells = [], acc = 0;
    for (let i = 1; i < f.dl.length; i++) {
      const a = f.dl[i - 1], b = f.dl[i];
      acc += Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1]);
      if (acc >= SP) { acc = 0; pushCell(cells, b.p, b.n, f.x); }
    }
    if (cells.length) chunks.push(mkChunk(cells));
  }
  T.chunks = chunks;
  T.bandLines = folds.map((f) => f.dl.map((d) => d.p)).concat([edges.up, edges.lo]);
  // ---- fimbriae ----
  const ovSurf = (y) => ovaryX(y);
  const fim = [];
  for (const s of [-1, 1]) {
    const Sx = X0, Sy = (edgePt(X0, s, 0)[1] + edgePt(X0, s, wallT(X0))[1]) / 2;
    const ends = s < 0 ? [-2000, -1650, -1300, -1000, -750] : [650, 380, 150, -80, -330];
    ends.forEach((ey, j) => {
      const E = [ovSurf(ey) - 60, ey];
      const bow = s * (260 + 90 * j) * (s < 0 ? 1 : 0.7);
      const C = [(Sx + E[0]) / 2 + 150, (Sy + E[1]) / 2 + bow * 0.5];
      const pts = [], N = 16;
      for (let i = 0; i <= N; i++) {
        const tt = i / N, a = (1 - tt) * (1 - tt), bb = 2 * (1 - tt) * tt, c = tt * tt;
        pts.push([a * Sx + bb * C[0] + c * E[0], a * Sy + bb * C[1] + c * E[1]]);
      }
      const w = (tt) => 105 * (1 - tt) + 38 * tt + 16 * Math.sin(tt * Math.PI * 3 + j);
      const Lf = [], Rg = [], ticks = [];
      pts.forEach((p, i) => {
        const a = pts[Math.max(0, i - 1)], c = pts[Math.min(N, i + 1)];
        let dx = c[0] - a[0], dy = c[1] - a[1];
        const L = Math.hypot(dx, dy) || 1;
        dx /= L; dy /= L;
        const ww = w(i / N);
        Lf.push([p[0] - dy * ww, p[1] + dx * ww]);
        Rg.push([p[0] + dy * ww, p[1] - dx * ww]);
        if (i > 1 && i < N) ticks.push([p[0] + dy * ww * s, p[1] - dx * ww * s, -dy * s, dx * s]);
      });
      fim.push({ pts, poly: Lf.concat(rev(Rg)), ticks, s, base: [Sx, Sy] });
    });
  }
  T.fim = fim;
  return T;
}

// ---- the ovary (shape invented; see the sheet) -------------------------------------------------------------------

function buildOvary() {
  const rng = makeRng(0x0a77);
  // stipple of the stroma (invented look)
  const dots = [];
  while (dots.length < 520) {
    const x = -16500 + rng() * 9700, y = OV.cy - 5400 + rng() * 10800;
    if (Math.hypot(x - OV.cx, y - OV.cy) < OV.R - 160 && x < ovaryX(y) - 120) dots.push([x, y, 0.6 + rng() * 0.9]);
  }
  // small follicles near the surface (invented count and size)
  const small = [];
  for (const [y, r, d] of [[-3500, 250, 330], [-2700, 170, 420], [-4400, 210, 380], [1500, 230, 360], [2300, 300, 340], [3300, 180, 410], [900, 150, 520]]) {
    small.push({ x: ovaryX(y) - d - r, y, r });
  }
  return { dots, small };
}

const TUBE = buildTube();
const OVARY = buildOvary();

// ---- helpers -------------------------------------------------------------
const pointInPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
void pointInPoly;

const FLECK_LEVELS = [90, 360, 1440];
const EGG_SKIN_AT = PB1_ANGLE; // the closer rung looks at the skin where the polar body and the spindle are

// ---- the scene -----------------------------------------------------------
const SCENE = {
  id: 's3',
  title: tr("The egg's own way"),
  blurb: tr('The egg leaves the ovary, is taken up by the fringes of the tube and comes to wait in its wide part.'),
  built: true,
  hint: tr('Drag through the water to stir it. Hold anything to ask how we know.'),
  thresholdText: tr('A few sperm reach the cloud. Watch them arrive?'),
  stripRows: 1,
  // the first frame is this ovary, follicle and fringed end close up (chapter 2 ended on the body with them); the camera follows the egg and tightens as it comes to rest, to the framing chapter 4 opens on

  // the id 'real' is the scene's default clock (the address and the acts name it); its words are "The way in"
  clocks: [
    { id: 'real', label: tr('The way in'), rate: 12, sentence: tr('One second here is twelve seconds there. The release, the pick-up and the way into the wide part take under a minute; the times drawn are ours.') },
    { id: 'life', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. The opening of the follicle and the sweep of the fringes can be followed; a lap of the loop takes a few minutes.') },
    { id: 'hours', label: tr('The hours'), rate: 1200, sentence: tr('One second here is twenty minutes there: a day of waiting passes in about a minute. The loop is drawn no faster than at "The way in."') },
  ],
  defaultClock: 'real',

  // span: world units (um) across the shorter side of the view.
  // spanUm: real size of that span, ONLY where the docs measured it (null = no scale bar).
  // The first rung is fitted to the screen every frame (updateRungs): the whole way, ovary to the narrow part.
  rungs: [
    { id: 'way', label: tr('The whole way'), x: -150, y: -150, span: 12500, spanUm: null },
    { id: 'ovary', label: tr("The egg's way"), x: -5700, y: -450, span: 4600, follow: 0.5, spanUm: null },
    { id: 'cloud', label: tr('The cloud'), x: 0, y: 0, span: 1500, follow: 1, spanUm: null },
    { id: 'egg', label: tr('The egg and its shell'), x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
    { id: 'skin', label: tr("The egg's skin"), x: 0, y: 0, span: 70, follow: 1, spanUm: 70 },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.3.cloud-size-unknown', at: 6 },
    { id: 'fact.3.egg-does-not-swim', at: 16 },
    { id: 'fact.3.cloud-circles-in-mice', at: 50 },
    { id: 'fact.3.egg-stays-days', at: 70 },
    { id: 'fact.3.sperm-usually-first', at: 95 },
  ],

  hard: ['hard.pre.unwished', 'hard.pre.ancestral-trauma', 'hard.pre.previous-loss', 'hard.pre.leaving', 'hard.pre.egg-fall', 'hard.con.gelatin'],

  invented: [
    tr("the time each stretch takes on the page: the opening of the follicle and the release (about 2.5 minutes), the pick-up (2.5 minutes), the way through the funnel into the wide part (4 minutes), and that the egg then comes to rest; no source times any of these in a woman (the one timed passage, from a mouse, is 139 seconds from the fringe to the lower wide part)"),
    tr("the egg's way: the line from the opening in the ovary through the fringes, along the middle of the tube to the place where it waits, how it slows on the way (a speed set between the mouse's loop speed and a faster entry), the to-and-fro of its passage (15 seconds, after the mouse's swing of 10-20 seconds), and where in the wide part it waits"),
    tr('the sweep of the fringes over the ovary: how far, how fast (36 seconds a sweep) and which way; their swelling and its pulse (one beat a second); the hairs that hold the cloud and where they hold it'),
    tr("the follicle on the page: its size (a part of it, about 3 mm wide; the books give 2 to 2.5 cm), its swollen and its sunk look, the blister, the opening in the stigma, how wide it draws apart, and that the follicle sinks as the egg leaves"),
    tr('the fluid that leaves with the egg and the sticky strands between the cloud, the opening and the fringes: their look, their spread and how long they last'),
    tr("the egg's lap in a woman: whether it circles at all, its direction, its center and its slow sway"),
    tr("the cloud's size (radius drawn 210 um), density, number of cells drawn (330) and look of its cells and gel; the 44 cells of the innermost ring (their size, shape and number)"),
    tr("the tube's inside: width (drawn narrower than a real tube), the height, number, branching and spacing of the folds, the thickness and direction of the muscle layers, and their drawn shapes; the funnel's width; where the wide part gives way to the narrow one"),
    tr('the lining cells: their size, how many of each kind, and the beat of the hair-like cilia (speed and wave)'),
    tr('the ovary on the page: its size, the small follicles; the number, length and curl of the fringes and the width of the opening of the tube'),
    tr('the fluid in the tube: the specks, and that they have no net direction'),
    tr("the movement of the cloud's cells (a slow shift) and where the egg sits in the cloud"),
    tr('the egg: the width of the space under the shell (4 um), the size and place of the first polar body and of the spindle, the number and layout of the finest fibers, fingers and granules, the grain of the cytoplasm'),
    tr('the clocks: "The way in" (x12) and "The hours" (x1200), the loop drawn no faster than x12 on every clock; the strip, which stretches the first minutes and squeezes the hours so that both can be seen'),
    tr('color of egg, cloud, wall, fluid, ovary; camera path; the five rungs\' framing'),
    tr('the time after which the threshold appears (the egg has reached the wide part)'),
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 31 + 3);
    return {
      t: 0, // world seconds since the moment before the follicle opens (advances by dt x clock rate)
      lp: 0, // seconds the cloud has circled in the wide part (advances by dt x the clock's rate, at most LOOP_RATE)
      life: 0, // wall seconds, for ambient movement that should not speed up
      dragAt: -99, // the wall second until which the clock holds still while the strip is moved
      th0: rng() * 6.28,
      ph: [rng() * 6.28, rng() * 6.28, rng() * 6.28, rng() * 6.28],
      eggOff: { a: rng() * 6.28, b: rng() * 6.28 },
      seed: env.seed >>> 0,
      stirs: [],
      _ticks: null,

      update(dt, e) {
        const hold = this.life < this.dragAt;
        this.life += dt;
        if (!hold) this.t = Math.min(T_STRIP_MAX, this.t + dt * e.clock.rate);
        if (this.t >= T_HELD) { if (!hold) this.lp += dt * Math.min(e.clock.rate, LOOP_RATE); } else this.lp = 0;
        for (const s of this.stirs) s.age += dt;
        this.stirs = this.stirs.filter((s) => s.age < 6);
      },

      /** centre of the lap (a slow sway - invented) */
      center() {
        const L = this.life;
        return [
          42 * Math.sin((2 * Math.PI * L) / 30 + this.ph[0]) + 24 * Math.sin((2 * Math.PI * L) / 48.5 + this.ph[1]),
          30 * Math.sin((2 * Math.PI * L) / 36 + this.ph[2]) + 18 * Math.sin((2 * Math.PI * L) / 58.3 + this.ph[3]),
        ];
      },
      /** the cloud's centre: on the way until it is held, then on the lap */
      cloudAt() {
        if (this.t < T_HELD) return cloudPath(this.t);
        const [cx, cy] = this.center();
        const w = smoothstep(0, 60, this.lp);
        const th = -Math.PI / 2 + (2 * Math.PI * this.lp) / LAP_PERIOD;
        return [cx * w + LAP_R * Math.cos(th), cy * w + LAP_R * Math.sin(th)];
      },
      /** the egg: a little off the cloud's centre, slowly shifting (invented) */
      eggAt() {
        const [x, y] = this.cloudAt();
        const L = this.life;
        return [x + 22 * Math.sin(L * 0.07 + this.eggOff.a), y + 22 * Math.sin(L * 0.052 + this.eggOff.b)];
      },
      focus() {
        const [x, y] = this.eggAt();
        if (env.view.rungIndex === 4) {
          // the closest rung looks at the skin where the polar body and the spindle lie
          return { x: x + Math.cos(EGG_SKIN_AT) * 63, y: y + Math.sin(EGG_SKIN_AT) * 63 };
        }
        return { x, y };
      },
      stirAt(x, y) {
        let dx = 0, dy = 0;
        for (const s of this.stirs) {
          const d2 = ((x - s.x) ** 2 + (y - s.y) ** 2) / (s.r * s.r);
          if (d2 > 9) continue;
          const f = Math.exp(-d2) * Math.max(0, 1 - s.age / 6);
          dx += s.vx * f;
          dy += s.vy * f;
        }
        return [dx, dy];
      },

      // the whole way fitted to the screen: from the ovary's surface to the narrowing, with the labels
      updateRungs(e) {
        const f = e.free, sh = Math.max(1, Math.min(f.w, f.h));
        const sc = Math.min((f.w * 0.94) / 18600, (f.h * 0.9) / 6200);
        const R = SCENE.rungs[0];
        R.span = sh / sc; R.x = -150; R.y = -150;
        // the second rung follows the egg and tightens as it comes to rest, until it is the framing chapter 4 opens on (span 1500, centred on the egg)
        const w = smoothstep(T_IN, T_HELD, this.t), R1 = SCENE.rungs[1];
        R1.span = 4600 + (1500 - 4600) * w; R1.follow = 0.5 + 0.5 * w;
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const T = this.t, ph = phase(T), stage = stageOf(T);
        const [cx, cy] = this.center();
        const [ex, ey] = this.eggAt();
        const [kx, ky] = this.cloudAt();
        const span = v.span;
        const farness = smoothstep(2500, 6000, span); // 1 at the whole-way rung
        const nearness = 1 - smoothstep(250, 700, span); // 1 at the egg rungs
        const skinness = 1 - smoothstep(70, 150, span); // 1 at the skin rung
        const k1 = 1 / Math.max(sc, 1e-3);
        this._ticks = null;

        // visible rectangle in world units, for cheap culling
        const [wa, wb] = e.toWorld(0, 0), [wc, wd] = e.toWorld(e.width, e.height);
        const view = [Math.min(wa, wc) - 80, Math.min(wb, wd) - 80, Math.max(wa, wc) + 80, Math.max(wb, wd) + 80];
        const inView = (b) => !(b[2] < view[0] || b[0] > view[2] || b[3] < view[1] || b[1] > view[3]);

        // the washes of the tube and the ovary run on across the whole screen: nothing of the picture is drawn into the margin of the layer of
        // voices (the column at the left, or the row above the strip) or up into the hint row, so that the voice and the hint stand on clean paper
        g.save();
        if (!e.frontPage && e.regions) {
          const vc = e.regions.voices, col = !!vc && vc.mode === 'col';
          const [qx0, qy0] = e.toWorld(col ? vc.x1 : 0, e.free.y0), [qx1, qy1] = e.toWorld(e.width, vc && !col ? vc.y0 : e.height);
          g.beginPath(); g.rect(Math.min(qx0, qx1), Math.min(qy0, qy1), Math.abs(qx1 - qx0), Math.abs(qy1 - qy0)); g.clip();
        }

        // --- the ovary and the follicle, the tube (walls, lumen, muscle coat, folds, lining), the fringes ---
        this.drawOvary(g, e, view, ph);
        drawLeaving(e, T, this.cloudAt(), null, 'fluid');
        if (farness <= 0.02 && span <= 1400) h.wash(TUBE.lumen, { key: 'lumen', color: PALETTE.blush, washAlpha: 0.16, layers: 2, edge: false });
        if (span > 600) this.drawTube(g, e, view, inView, sc);
        this.drawFimbriae(g, e, view, sc, ph, T);

        // --- the way: a faint line from the opening to the narrow part (ours) ---
        const trackA = smoothstep(1500, 3800, span);
        if (trackA > 0.02) {
          const xe = T >= T_HELD ? 0 : kx;
          const done = TRACK.filter((p) => p[0] <= xe), ahead = TRACK.filter((p) => p[0] >= xe);
          if (done.length > 1) h.stroke(done, { key: 'trk.done', standing: 'invented', tag: false, weight: 1.1, alpha: 0.75 * trackA });
          if (ahead.length > 1) h.stroke(ahead, { key: 'trk.ahead', standing: 'invented', tag: false, weight: 0.8, alpha: 0.4 * trackA });
        }

        // --- the fluid and the sticky strands that leave with the cloud (invented look) ---
        drawLeaving(e, T, [kx, ky], this._ticks, 'strands');

        // --- specks in the fluid, without a clear direction (invented) ---
        this.drawFlecks(g, e);

        // --- the lap, once the cloud is held: pencil, seen in living mice ---
        const lapA = smoothstep(T_HELD - 150, T_HELD + 20, T);
        if (lapA > 0.02) {
          const lap = [];
          const cw = smoothstep(0, 60, this.lp);
          for (let i = 0; i < 28; i++) {
            const a = (i / 28) * 6.2832;
            lap.push([cx * cw + LAP_R * Math.cos(a), cy * cw + LAP_R * Math.sin(a)]);
          }
          h.contour(lap, { key: 'lap', standing: 'animal', tag: false, alpha: (0.9 - 0.4 * nearness) * lapA });
        }

        // --- the cloud and the egg (one figure, figures-egg.js); the egg is metaphase II, first polar body, whole corona ---
        drawEggComplex(e, {
          x: ex, y: ey, cloud: { x: kx, y: ky }, seed: this.seed, life: this.life, stirAt: (x, y) => this.stirAt(x, y),
          key: 's3', tag: nearness > 0.5, spindle: true, pb1: true, granules: 1, corona: 1, processes: 0.55, organelles: 0,
        });

        // --- where the egg is, when it is too small to see: a ring in our own hand ---
        const ringA = smoothstep(2200, 4200, span);
        if (ringA > 0.02) {
          const r = 15 * k1, ring = [];
          for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; ring.push([ex + r * Math.cos(a), ey + r * Math.sin(a)]); }
          h.contour(ring, { key: 'eggring', standing: 'invented', tag: false, weight: 1.8, alpha: ringA });
        }

        // --- a few words, only where they help ---
        const lab = (t, x, y, a, o = {}) => a > 0.05 && h.label(t, x, y, { alpha: a, ...o, key: 'lab' + t });
        const midness = smoothstep(500, 1100, span) * (1 - smoothstep(2500, 4000, span));
        lab(tr('the cloud — size not known'), kx, ky + CLOUD_R * 1.4 + 18, e.frontPage ? 0 : midness, { size: 13, align: 'center' });
        lab(tr('the egg'), ex, ey - ZONA_OUTER_R - 14 * k1, nearness > 0.5 ? 0 : midness * 0.9, { size: 12, align: 'center' });
        this.wayLabels(e, ex, ey, lab, T, stage);
        if (nearness > 0.05) this.nearLabels(e, ex, ey, nearness, skinness, k1);
        g.restore();

        // --- the strip: seconds and hours on one line (our mapping), with the stretches as ticks ---
        if (!e.frontPage) this.drawStrip(e, T, stage);
      },

      drawStrip(e, T, stage) {
        const F = e.free, narrow = F.w < 520;
        e.strip({
          key: 'way', from: 0, to: 1, value: uOfT(T), step: 0.004,
          x0: F.x0 + 56, x1: F.x1 - 56,
          ticks: [
            { at: 0, label: tr('release'), up: false },
            { at: uOfT(T_OUT), label: tr('picked up'), up: true },
            { at: uOfT(T_IN), label: narrow ? tr('funnel') : tr('through the funnel'), up: false },
            { at: uOfT(T_HELD), label: narrow ? tr('held') : tr('held in the wide part'), up: true },
            { at: uOfT(12 * H), label: narrow ? tr('12 h') : tr('12 hours'), up: false },
            { at: uOfT(24 * H), label: narrow ? tr('24 h') : tr('24 hours'), up: true },
            { at: uOfT(T_STRIP_MAX), label: tr('3 days'), up: false },
          ],
          unitLabel: tr('time since the follicle opened'),
          readout: T < T_OPEN ? tr('{stage}: the follicle is still closed', { stage: STAGE_WORDS[0] }) : narrow ? tr('{stage}: {time}', { stage: STAGE_WORDS[stage], time: words(T) }) : tr('{stage}: {time} after the follicle began to open', { stage: STAGE_WORDS[stage], time: words(T) }),
          standing: 'invented', interactive: true,
          onChange: (u, phase) => {
            this.t = Math.max(0, Math.min(T_STRIP_MAX, tOfU(u)));
            if (this.t < T_HELD) this.lp = 0;
            this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life; // the clock holds still while it is moved
          },
        });
      },

      // the ovary: a cut surface, the follicle (taut, then sunk), its stigma and the opening; preserved-specimen hand
      drawOvary(g, e, view, ph) {
        const h = e.hand, sc = e.view.scale;
        if (view[0] > -5300 || sc < 0) return;
        const O = OVARY, S = ovarySurface(ph.blister, ph.gape), F = follicleShapes(ph.collapse);
        g.save();
        g.beginPath();
        S.poly.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
        g.closePath();
        g.fillStyle = PALETTE.mist;
        g.globalAlpha = 0.2;
        g.fill();
        g.clip();
        // the stroma's stipple
        g.fillStyle = PALETTE.graphite;
        g.globalAlpha = 0.2;
        g.beginPath();
        const r0 = 1 / Math.max(sc, 1e-3);
        for (const d of O.dots) { const rr = Math.max(d[2] * 14, 1.1 * r0); g.moveTo(d[0] + rr, d[1]); g.arc(d[0], d[1], rr, 0, TAU); }
        g.fill();
        g.restore();
        // the surface, with the opening at the stigma left open (close up, only the stretch near the view is stroked)
        const cut = (pts) => {
          if (e.view.span > 3000) return pts;
          let i0 = -1, i1 = -1;
          for (let i = 0; i < pts.length; i++) if (pts[i][0] > view[0] - 1500 && pts[i][0] < view[2] + 1500 && pts[i][1] > view[1] - 1500 && pts[i][1] < view[3] + 1500) { if (i0 < 0) i0 = i; i1 = i; }
          return i0 < 0 ? null : pts.slice(Math.max(0, i0 - 1), i1 + 2);
        };
        const stk = (pts, o) => { const q = pts && cut(pts); if (q && q.length > 1) h.stroke(q, o); };
        stk(S.A, { key: 'ovA', standing: 'specimen', tag: false, weight: 1.1 });
        stk(S.B, { key: 'ovB', standing: 'specimen', tag: false, weight: 1.1 });
        stk(S.inner.filter((p) => Math.abs(p[1] - OV.cy) > 700), { key: 'ovI', standing: 'specimen', tag: false, weight: 0.6, alpha: 0.5 });
        // the small follicles near the surface (invented count, size)
        O.small.forEach((f, i) => {
          h.blob(f.x, f.y, f.r, f.r * 0.92, { key: 'sf' + i, standing: 'specimen', tag: false, wash: PALETTE.cream, washAlpha: 0.22, irregular: 0.05, n: 10, weight: 0.8, layers: 1 });
          h.blob(f.x - f.r * 0.1, f.y + f.r * 0.05, f.r * 0.34, f.r * 0.34, { key: 'so' + i, standing: 'specimen', tag: false, wash: PALETTE.apricot, washAlpha: 0.3, irregular: 0.05, n: 8, weight: 0.7, layers: 1 });
        });
        // the follicle: taut and swollen with a blister at the surface before it opens, sunk and folded after (the sinking is ours in pace)
        g.save();
        g.beginPath();
        S.poly.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
        g.closePath();
        g.clip();
        // close up the view lies inside these shapes: flat fills are enough there (the hand's washes of such large shapes are the dearest thing in the scene)
        const close = e.view.span < 1500;
        const flat = (pts, color, a) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fillStyle = color; g.globalAlpha = a; g.fill(); g.globalAlpha = 1; };
        const wash = (pts, key, color, a) => (close ? flat(pts, color, a * 0.8) : h.wash(pts, { key, color, washAlpha: a, layers: 2, edge: false }));
        const near = (pts) => !close || pts.some((p) => p[0] > view[0] - 400 && p[0] < view[2] + 400 && p[1] > view[1] - 400 && p[1] < view[3] + 400);
        wash(F.theca, 'fw3', PALETTE.rose, 0.34);
        wash(F.gran, 'fw2', PALETTE.blush, 0.3);
        // the neck of the follicle up to the surface: the blister before it opens, the channel the cloud goes out by after
        const nk = 1 - 0.65 * ph.collapse;
        const ncx = (FOLL.cx + FOLL.rx + 120 + S.sx) / 2, ncy = OV.cy;
        const nrx = Math.max(260, (S.sx - FOLL.cx - FOLL.rx) / 2 + 160), nry = 330 + 330 * ph.blister;
        h.blob(ncx, ncy, nrx, nry, { key: 'fneck', standing: 'specimen', tag: false, wash: PALETTE.blush, washAlpha: 0.3 * nk, irregular: 0.04, n: 14, weight: 0.8, alpha: 0.7 * nk, layers: 2 });
        wash(F.cavity, 'fw1', '#fbf5e6', 0.65);
        h.blob(ncx, ncy, nrx * 0.72, nry * 0.62, { key: 'fneckin', standing: 'specimen', tag: false, wash: '#fbf5e6', washAlpha: 0.55 * nk, irregular: 0.04, n: 12, weight: 0.5, alpha: 0.35 * nk, layers: 1 });
        if (near(F.theca)) h.contour(F.theca, { key: 'fl3', standing: 'specimen', tag: false, weight: 0.8, alpha: 0.8 });
        if (near(F.gran)) h.contour(F.gran, { key: 'fl2', standing: 'specimen', tag: false, weight: 0.7, alpha: 0.7 });
        if (near(F.cavity)) h.contour(F.cavity, { key: 'fl1', standing: 'specimen', tag: false, weight: 0.9 });
        g.restore();
        // the stigma: a small nipple with its lips, drawn apart as the egg is pushed out
        h.stroke(S.lipU, { key: 'stL', standing: 'specimen', tag: false, weight: 1 });
        h.stroke(S.lipL, { key: 'stR', standing: 'specimen', tag: false, weight: 1 });
      },

      drawTube(g, e, view, inView, sc) {
        const h = e.hand;
        const T = TUBE;
        const rose = PALETTE.rose;
        h.wash(T.lumen, { key: 'lumen', color: PALETTE.blush, washAlpha: 0.16, layers: 2, edge: false });
        h.wash(T.upperWall, { key: 'uw', color: rose, washAlpha: 0.26 });
        h.wash(T.lowerWall, { key: 'lw', color: rose, washAlpha: 0.26 });
        // the wall's outer face (invented outline, dotted), the muscle layers (pencil, preserved sections)
        h.stroke(T.outer.up, { key: 'ue', standing: 'invented' });
        h.stroke(T.outer.lo, { key: 'le', standing: 'invented' });
        const quiet = !!e.frontPage; // behind the title the lining stays a band
        const far = sc < 0.18 || quiet;
        // everything in the tube that does not move or boil (muscle lines, fibres, folds' fill, the lining band, the cells' outlines) is
        // drawn once into a picture of the stretch round the view and laid down each frame; it is redrawn when the view leaves the stretch
        // or the scale steps (the picture depends on the view only through the grid it is cut on, so a seek gives the same pixels)
        this.blitTube(g, e, view, sc, quiet, far);
        T.folds.forEach((f, i) => {
          if (f.x < view[0] - 600 || f.x > view[2] + 600) return;
          h.stroke(f.line, { key: 'fd' + i, standing: 'specimen', tag: false, weight: 0.85, alpha: quiet ? 0.45 : 0.85 });
        });
        if (!far && sc > 0.28) this.drawCilia(g, e, view, inView, sc);
      },

      blitTube(g, e, view, sc, quiet, far) {
        const dpr = e.dpr || 1;
        let q = Math.round(Math.log2(Math.max(sc, 1e-3) * dpr) * 16) / 16;
        let ts = 2 ** q, G = 2 ** Math.round(Math.log2(640 / ts));
        const rect = () => [Math.floor((view[0] - G) / G) * G, Math.floor((view[1] - G) / G) * G, Math.ceil((view[2] + G) / G) * G, Math.ceil((view[3] + G) / G) * G];
        let R = rect();
        while ((R[2] - R[0]) * (R[3] - R[1]) * ts * ts > 6.5e6 && q > -12) { q -= 1 / 16; ts = 2 ** q; G = 2 ** Math.round(Math.log2(640 / ts)); R = rect(); }
        const key = R.join(',') + '|' + q + '|' + (quiet ? 1 : 0) + (far ? 1 : 0);
        const tl = this._tile ?? (this._tile = { cv: document.createElement('canvas'), key: '' });
        if (tl.key !== key) {
          tl.key = key;
          tl.cv.width = Math.max(1, Math.ceil((R[2] - R[0]) * ts));
          tl.cv.height = Math.max(1, Math.ceil((R[3] - R[1]) * ts));
          const tg = tl.cv.getContext('2d');
          tg.setTransform(ts, 0, 0, ts, -R[0] * ts, -R[1] * ts);
          this.plainTube(tg, R, ts / dpr, quiet, far);
        }
        g.drawImage(tl.cv, R[0], R[1], R[2] - R[0], R[3] - R[1]);
      },

      plainTube(g, view, sc, quiet, far) {
        const T = TUBE;
        const kpx = 1 / Math.max(sc, 1e-3);
        g.save();
        g.lineCap = 'round';
        g.strokeStyle = PALETTE.graphite;
        g.lineWidth = 0.8 * kpx;
        g.globalAlpha = 0.5;
        g.beginPath();
        for (const side of ['up', 'lo']) {
          for (const line of [T.mid1[side], T.mid2[side], ...T.longi[side]]) {
            let on = false;
            for (const p of line) {
              if (p[0] < view[0] || p[0] > view[2]) { on = false; continue; }
              if (on) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]);
              on = true;
            }
          }
        }
        g.stroke();
        // cross-cut circular fibres: small ovals along the inner muscle layer, when big enough to see
        if (sc > 0.05) {
          g.fillStyle = PALETTE.graphite;
          g.globalAlpha = 0.24;
          g.beginPath();
          for (const side of ['up', 'lo']) {
            const A = T.mid1[side], B = T.mid2[side];
            for (let i = 0; i < A.length; i += 1) {
              const px = (A[i][0] + B[i][0]) / 2, py = (A[i][1] + B[i][1]) / 2;
              if (px < view[0] || px > view[2] || py < view[1] || py > view[3]) continue;
              const r = Math.max(16, 1.2 * kpx);
              g.moveTo(px + r, py); g.ellipse(px, py, r, r * 0.55, 0, 0, TAU);
            }
          }
          g.fill();
        }
        g.restore();
        // folds: pale wash, the lining as a band or, nearer, as cells
        g.save();
        g.fillStyle = PALETTE.blush;
        g.globalAlpha = 0.34;
        g.beginPath();
        for (const f of T.folds) {
          if (f.x < view[0] - 600 || f.x > view[2] + 600) continue;
          f.poly.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
          g.closePath();
        }
        g.fill();
        // the lining band
        g.strokeStyle = '#c0847a';
        g.lineJoin = 'round';
        g.lineCap = 'round';
        g.lineWidth = far ? Math.max(24, 1.8 * kpx) : 24;
        g.globalAlpha = quiet ? 0.2 : far ? 0.34 : 0.16;
        g.beginPath();
        for (const pl of T.bandLines) {
          const mx = pl[(pl.length / 2) | 0][0];
          if (pl.length < 400 && (mx < view[0] - 700 || mx > view[2] + 700)) continue;
          let on = false;
          for (const p of pl) {
            if (p[0] < view[0] - 200 || p[0] > view[2] + 200) { on = false; continue; }
            if (on) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]);
            on = true;
          }
        }
        g.stroke();
        g.restore();
        if (!far) this.drawCells(g, view, sc);
      },

      // the two kinds of lining cell: outlines and nuclei (drawn into the picture of the tube; built once per chunk as Path2D)
      drawCells(g, view, sc) {
        const kpx = 1 / sc;
        g.save();
        g.lineJoin = 'round';
        g.lineCap = 'round';
        const vis = TUBE.chunks.filter((ch) => !(ch.box[2] < view[0] || ch.box[0] > view[2] || ch.box[3] < view[1] || ch.box[1] > view[3]));
        for (const ch of vis) {
          if (ch.outl) continue;
          const outl = new Path2D(), nucl = new Path2D();
          for (const c of ch.cells) {
            const tx = -c.ny, ty = c.nx;
            const w = (c.cil ? 4.2 : 5) * c.v, hgt = (c.cil ? 25 : 19) * c.v;
            const bx = c.x - tx * w, by = c.y - ty * w, cx2 = c.x + tx * w, cy2 = c.y + ty * w;
            outl.moveTo(bx, by);
            outl.lineTo(bx + c.nx * hgt * 0.9, by + c.ny * hgt * 0.9);
            if (c.cil) outl.lineTo(cx2 + c.nx * hgt * 0.9, cy2 + c.ny * hgt * 0.9);
            else outl.quadraticCurveTo(c.x + c.nx * hgt * 1.25, c.y + c.ny * hgt * 1.25, cx2 + c.nx * hgt * 0.9, cy2 + c.ny * hgt * 0.9);
            outl.lineTo(cx2, cy2);
            outl.closePath();
            const ny = c.cil ? 0.5 : 0.28;
            nucl.moveTo(c.x + c.nx * hgt * ny + 3, c.y + c.ny * hgt * ny);
            nucl.arc(c.x + c.nx * hgt * ny, c.y + c.ny * hgt * ny, 3.4, 0, TAU);
          }
          ch.outl = outl; ch.nucl = nucl;
        }
        g.fillStyle = PALETTE.cream;
        g.globalAlpha = 0.35;
        for (const ch of vis) g.fill(ch.outl);
        g.strokeStyle = PALETTE.graphite;
        g.lineWidth = 0.9 * kpx;
        g.globalAlpha = 0.55;
        for (const ch of vis) g.stroke(ch.outl);
        g.fillStyle = PALETTE.graphite;
        g.globalAlpha = 0.28;
        for (const ch of vis) g.fill(ch.nucl);
        g.restore();
      },

      // the cilia of the ciliated cells: they beat, so they are drawn each frame (speed and wave invented)
      drawCilia(g, e, view, inView, sc) {
        const kpx = 1 / sc, L = this.life;
        g.save();
        g.lineCap = 'round';
        g.strokeStyle = PALETTE.graphite;
        const cil = new Path2D();
        for (const ch of TUBE.chunks) {
          if (!inView(ch.box)) continue;
          for (const c of ch.cells) {
            if (!c.cil) continue;
            const tx = -c.ny, ty = c.nx, hgt = 25 * c.v;
            const ax = c.x + c.nx * hgt * 0.9, ay = c.y + c.ny * hgt * 0.9;
            const base = Math.atan2(c.ny, c.nx);
            for (let q = -1; q <= 1; q += 2) {
              const ang = base + 0.5 * Math.sin(TAU * 0.8 * L - c.ph + q * 0.5) + q * 0.28;
              const sx = ax + tx * q * 2.6, sy = ay + ty * q * 2.6;
              cil.moveTo(sx, sy);
              cil.quadraticCurveTo(sx + Math.cos(ang - 0.25) * 6, sy + Math.sin(ang - 0.25) * 6, sx + Math.cos(ang) * 12, sy + Math.sin(ang) * 12);
            }
          }
        }
        g.lineWidth = 0.8 * kpx;
        g.globalAlpha = 0.5;
        g.stroke(cil);
        g.restore();
      },

      // the fringed end: at rest, then sweeping over the ovary while the cloud is picked up (reach, pace, swelling and its pulse are ours)
      drawFimbriae(g, e, view, sc, ph, T) {
        const h = e.hand;
        if (view[0] > -4000) return;
        const kpx = 1 / Math.max(sc, 1e-3);
        const L = this.life, S = ph.sweep;
        const pulse = 1 + 0.03 * S * Math.sin(TAU * 1.0 * L); // one beat a second (the woman's heartbeat is not timed in the source)
        const ticks = [];
        TUBE.fim.forEach((f, i) => {
          const ang = S * 0.14 * Math.sin((TAU * T) / 36 + i * 0.9) + 0.015 * Math.sin(L * 0.3 + i);
          const c = Math.cos(ang) * pulse, s = Math.sin(ang) * pulse, bx = f.base[0], by = f.base[1];
          const xf = (p) => { const dx = p[0] - bx, dy = p[1] - by; return [bx + dx * c - dy * s, by + dx * s + dy * c]; };
          const poly = f.poly.map(xf), pts = f.pts.map(xf);
          h.contour(poly, { key: 'fim' + i, standing: 'specimen', tag: false, wash: PALETTE.rose, washAlpha: 0.3 + 0.1 * S, weight: 0.85, layers: 2 });
          h.stroke(pts, { key: 'fimc' + i, standing: 'specimen', tag: false, weight: 0.5, alpha: 0.45 });
          for (const t of f.ticks) {
            const p = xf(t), dx = t[2] * c - t[3] * s, dy = t[2] * s + t[3] * c, m = Math.hypot(dx, dy) || 1;
            ticks.push([p[0], p[1], dx / m, dy / m]);
          }
        });
        this._ticks = ticks;
        // the ciliated fringe on the side facing the ovary: short strokes, a rim and not to scale
        g.save();
        g.strokeStyle = PALETTE.graphite;
        g.lineCap = 'round';
        g.lineWidth = 0.8 * kpx;
        g.globalAlpha = 0.5;
        g.beginPath();
        const len = Math.max(46, 5 * kpx);
        for (const t of ticks) {
          const wob = 0.28 * Math.sin(TAU * (0.5 + 0.4 * S) * L + t[0] * 0.01);
          const ca = Math.cos(wob), sa = Math.sin(wob);
          const dx = t[2] * ca - t[3] * sa, dy = t[2] * sa + t[3] * ca;
          g.moveTo(t[0], t[1]);
          g.lineTo(t[0] + dx * len, t[1] + dy * len);
        }
        g.stroke();
        g.restore();
      },

      // the words on the far rungs: the whole way (all the parts), and the ovary and the fringes (the nearer parts)
      wayLabels(e, ex, ey, lab, T, stage) {
        const span = e.view.span, F = e.free;
        const wide = smoothstep(5500, 8000, span);
        const mid = (1 - smoothstep(5200, 8200, span)) * smoothstep(1100, 2600, span);
        if (wide < 0.05 && mid < 0.05) return;
        const portrait = F.w < 520;
        const fit = (text, wx, wy, a, o = {}) => {
          // keep the whole text inside the free area (screen px; the width measured)
          if (a < 0.05) return;
          const size = o.size ?? 13, w = textWidth(text, size);
          const [sx, sy] = e.toScreen(wx, wy);
          if (sx < F.x0 - 30 || sx > F.x1 + 30 || sy < F.y0 - 10 || sy > F.y1 + 10) return; // its place is off the picture
          const cx = Math.min(F.x1 - 6 - w / 2, Math.max(F.x0 + 6 + w / 2, sx));
          const [x2, y2] = e.toWorld(cx, sy);
          lab(text, x2, y2, a, { size, align: 'center', ...o });
        };
        const k1 = 1 / Math.max(e.view.scale, 1e-3);
        fit(tr('the egg'), ex, ey + 24 * k1, wide, { size: 13 });
        if (portrait) {
          fit(tr('the ovary'), -10500, -2700, wide, { size: 13 });
          fit(tr('the wide part'), 1200, -2700, wide, { size: 13 });
          fit(tr('where it waits'), 0, 2500, wide, { size: 12 });
          fit(tr('the narrow part'), 8300, 2500, wide, { size: 12 });
        } else {
          fit(tr('the ovary'), -10500, -2700, wide, { size: 14 });
          fit(tr('the follicle'), FOLL.cx, FOLL.cy + 1900, wide, { size: 12 });
          fit(tr('the fringed end'), -5700, -2750, wide, { size: 12 });
          fit(tr('the funnel'), -4300, 1900, wide, { size: 12 });
          fit(tr('the wide part (ampulla)'), 1200, -2500, wide, { size: 14 });
          fit(tr('where it waits'), 0, 1800, wide, { size: 12 });
          fit(tr('the narrow part (isthmus)'), 8300, 2100, wide, { size: 12 });
          fit(tr('its way: drawn by us'), -1900, 1500, wide * 0.8, { size: 11 });
        }
        // nearer: the ovary and the fringes
        fit(tr('the ovary'), -8800, -2500, mid, { size: 14 });
        fit(T < 120 ? tr('the follicle, a part of it') : tr('the follicle it left'), FOLL.cx, FOLL.cy + 1750, mid, { size: 12 });
        fit(tr('the stigma'), STIGMA[0] + 80, OV.cy - 850, mid, { size: 12 });
        fit(tr('the fringes of the tube'), -5300, -2300, mid, { size: 12 });
        fit(tr('the funnel'), -3800, 1700, mid, { size: 12 });
        fit(portrait ? tr('the wide part') : tr('the wide part, the ampulla'), -1000, -1900, mid, { size: 13 });
      },

      // labels of the structures of the egg, near rungs; screen-size offsets so they never crowd the picture
      nearLabels(e, ex, ey, nearness, skinness, k1) {
        const h = e.hand;
        const P = (a, r) => [ex + Math.cos(a) * r, ey + Math.sin(a) * r];
        const lab = (t, x, y, a, o = {}) => a > 0.05 && h.label(t, x, y, { alpha: a, key: 'nl' + t, ...o });
        const leader = (a, b, al) => a > 0.05 && h.stroke([a, b], { key: 'ld' + a[0].toFixed(0) + b[1].toFixed(0), standing: 'animal', tag: false, weight: 0.6, alpha: al * 0.8, smooth: false });
        const eggRung = nearness * (1 - skinness);
        const F0 = e.free;
        const fit = (text, wx, wy, a, o = {}) => {
          const size = o.size ?? 12, w = textWidth(text, size), al = o.align ?? 'left';
          const [sx, sy] = e.toScreen(wx, wy);
          let l = al === 'right' ? sx - w : al === 'center' ? sx - w / 2 : sx;
          l = Math.min(F0.x1 - 6 - w, Math.max(F0.x0 + 6, l));
          const cx = al === 'right' ? l + w : al === 'center' ? l + w / 2 : l;
          const [x2, y2] = e.toWorld(cx, sy);
          lab(text, x2, y2, a, o);
          return [l, sy];
        };
        if (eggRung > 0.05) {
          fit(tr('the shell (zona)'), ex - ZONA_OUTER_R - 12 * k1, ey + 6 * k1, eggRung, { size: 12, align: 'right' });
          lab(tr('the egg'), ex, ey + 4 * k1, eggRung, { size: 13, align: 'center' });
          const pa = PB1_ANGLE, p0 = P(pa, ZONA_INNER_R - 1), p1 = P(pa, ZONA_OUTER_R + 62);
          fit(tr('first polar body'), p1[0], p1[1], eggRung, { size: 11, align: 'right' });
          leader([p1[0] + 3 * k1, p1[1] - 4 * k1], p0, eggRung);
          const cr = P(-0.75, ZONA_OUTER_R + 17), c1 = [cr[0] + 36 * k1, cr[1] - 22 * k1];
          fit(tr('cells touching the shell (corona)'), c1[0], c1[1], eggRung, { size: 11, align: 'left' });
          leader([c1[0] - 3 * k1, c1[1] + 3 * k1], cr, eggRung);
        }
        if (skinness > 0.05) {
          const S = skinness, F = e.free, A = PB1_ANGLE;
          const portrait = F.w < 520;
          const size = portrait ? 10.5 : 11.5;
          const toW = (sx, sy) => e.toWorld(sx, sy);
          const onScreen = (w) => { const q = e.toScreen(w[0], w[1]); return q[0] > F.x0 + 4 && q[0] < F.x1 - 4 && q[1] > F.y0 + 4 && q[1] < F.y1 - 4; };
          // labels sit at the height of their anchors in two columns (no leader crosses another), spaced 26 px apart
          const list = [
            [tr('the spindle, holding the chromosomes'), P(A, EGG_R - 7.5), 'r'],
            [tr('granules under the skin'), P(A + 0.5, EGG_R - 3), 'r'],
            [tr('the skin, with its tiny fingers (microvilli)'), P(A + 0.34, EGG_R + 1.5), 'r'],
            [tr('the space under the shell'), P(A + 0.62, EGG_R + 2.2), 'r'],
            [tr('the shell, with its fibers'), P(A + 0.95, ZONA_INNER_R + 10), 'r'],
            [tr('first polar body'), P(A, (EGG_R + ZONA_INNER_R) / 2 + 0.3), 'l'],
            [tr('a cell of the corona'), P(A - 0.42, ZONA_OUTER_R + 10), 'l'],
          ];
          for (const side of ['r', 'l']) {
            const items = list.filter((q) => q[2] === side && onScreen(q[1])).map((q) => ({ q, sy: e.toScreen(q[1][0], q[1][1])[1] })).sort((p1, p2) => p1.sy - p2.sy);
            let prev = F.y0 + 6;
            for (const it of items) { it.ly = Math.max(prev + 26, it.sy); prev = it.ly; }
            for (let i = items.length - 1, lim = F.y1 - 14; i >= 0; i--) { items[i].ly = Math.min(items[i].ly, lim); lim = items[i].ly - 26; }
            for (const it of items) {
              const [text, anchor] = it.q;
              const sx = side === 'r' ? F.x1 - 10 : F.x0 + 10;
              const [wx, wy] = toW(sx, it.ly);
              const r = h.label(text, wx, wy, { size, align: side === 'r' ? 'right' : 'left', alpha: S, key: 'sk' + text });
              const [lx, ly] = toW(side === 'r' ? r.x - 4 : r.x + r.w + 4, r.y + r.h * 0.5);
              h.stroke([[lx, ly], anchor], { key: 'skl' + text, standing: 'animal', tag: false, weight: 0.5, alpha: 0.55 * S, smooth: false });
            }
          }
        }
      },

      drawFlecks(g, e) {
        const v = e.view;
        const sc = v.scale;
        const halfW = e.width / 2 / sc + 80, halfH = e.height / 2 / sc + 80;
        g.save();
        g.fillStyle = PALETTE.graphite;
        const L = this.life;
        FLECK_LEVELS.forEach((c, lv) => {
          const n = v.span / c;
          const w = smoothstep(1.4, 3, n) * (1 - smoothstep(9, 20, n));
          if (w < 0.03) return;
          const i0 = Math.floor((v.x - halfW) / c) - 1, i1 = Math.ceil((v.x + halfW) / c) + 1;
          const j0 = Math.floor((v.y - halfH) / c) - 1, j1 = Math.ceil((v.y + halfH) / c) + 1;
          const pts = [[], []];
          for (let i = i0; i <= i1; i++) {
            for (let j = j0; j <= j1; j++) {
              const hh = hashStr(lv + ':' + i + ':' + j + ':' + e.seed);
              for (let q = 0; q < 2; q++) {
                const s1 = ((hh >>> (q * 8)) & 255) / 255, s2 = ((hh >>> (q * 8 + 3)) & 255) / 255, s3 = ((hh >>> (q * 5 + 11)) & 255) / 255, s4 = ((hh >>> (q * 7 + 1)) & 255) / 255;
                const wx = 0.03 + s3 * 0.05, wy = 0.03 + s4 * 0.05;
                let x = (i + s1) * c + 0.12 * c * Math.sin(L * wx + s2 * 6.28);
                let y = (j + s2) * c + 0.12 * c * Math.cos(L * wy + s1 * 6.28);
                const [sx, sy] = this.stirAt(x, y);
                x += sx; y += sy;
                pts[q].push(x, y);
              }
            }
          }
          const r = (1.15 + lv * 0.2) / sc;
          pts.forEach((arr, q) => {
            g.globalAlpha = w * (q ? 0.55 : 0.8);
            g.beginPath();
            for (let k = 0; k < arr.length; k += 2) { g.moveTo(arr[k] + r, arr[k + 1]); g.arc(arr[k], arr[k + 1], r, 0, 6.2832); }
            g.fill();
          });
        });
        g.restore();
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const [cx, cy] = this.center();
        const [ex, ey] = this.eggAt();
        const [kx, ky] = this.cloudAt();
        const geo = eggGeometry({ pb2: 0 });
        const at = (a, r) => [ex + Math.cos(a) * r, ey + Math.sin(a) * r];
        const [px1, py1] = at(PB1_ANGLE, (geo.pb1Pos[0] ** 2 + geo.pb1Pos[1] ** 2) ** 0.5);
        const [sx, sy] = [ex + geo.spindleSite[0], ey + geo.spindleSite[1]];
        const P = phase(this.t), stage = stageOf(this.t), S0 = ovarySurface(P.blister, P.gape), F0 = follicleShapes(P.collapse);
        const foldPolys = TUBE.folds.map((f) => f.poly);
        const liningPaths = TUBE.folds.map((f) => f.dl.filter((_, i) => i % 5 === 0).map((d) => d.p)).concat([TUBE.edges.up.filter((_, i) => i % 2 === 0), TUBE.edges.lo.filter((_, i) => i % 2 === 0)]);
        return [
          {
            id: 'ovary', label: tr('The ovary'), standing: 'specimen',
            shape: { type: 'poly', polys: [S0.poly] },
            what: tr('The surface of the ovary, cut open, on the side where the egg left.'),
            setting: tr('preserved human ovaries as described in textbooks; no measurement in this picture'),
            how: tr('Textbooks call the ovary almond-shaped and dull gray; none gives its size. Its size on the page, the small follicles near the surface and the grain of the tissue are ours. Nothing here is traced from a photograph.'),
            source: 'corpus note 12 §2.7', // i18n-skip
          },
          {
            id: 'tube', label: tr("The tube's wall"), standing: 'invented',
            shape: { type: 'poly', polys: [TUBE.upperWall, TUBE.lowerWall] },
            what: tr("The wall of the tube. This view is a resting place; not a moment in the story."),
            setting: tr('nothing here is measured'),
            how: tr("Nothing of the inside of a woman's tube has been drawn from measurement: the width, the height, number and layout of the folds, the wall and its movement are invented. Textbooks give the whole tube as 10–12 cm long and about 1 cm across; here it is drawn narrower so that the egg can be seen with it."),
            source: 'corpus note 12 §2.6', // i18n-skip
          },
          {
            id: 'muscle', label: tr('The muscle coat'), standing: 'specimen',
            shape: { type: 'poly', polys: [TUBE.muscleUp, TUBE.muscleLo] },
            what: tr('The layers of smooth muscle in the tube wall. Waves of squeeze run along them and shuffle what is inside.'),
            setting: tr('preserved human tubes, as described in textbooks; contractions around ovulation described, not filmed here'),
            how: tr('Textbooks say layers of smooth muscle run throughout the tube and make it contract in waves; around ovulation the contractions divide the tube into short compartments that churn the egg and sperm over a day or two. In a living mouse the cloud was swung to and fro every 10 to 20 seconds by these squeezes, and it made no forward progress without the beating hairs; whether it is so in a woman nobody knows. How many layers, in which direction and how thick is not given in what we read; the layers drawn are ours.'),
            source: 'corpus note 12 §2.6; corpus note 25', // i18n-skip
          },
          {
            id: 'follicle', label: stage === 0 && P.collapse < 0.5 ? tr('The follicle, about to let go') : tr('The follicle it left'), standing: 'specimen',
            shape: { type: 'poly', polys: [F0.theca] },
            what: tr('The follicle that holds the egg: a bag of fluid with a wall in layers, bulging at the surface of the ovary. When the egg has left, it sinks and folds.'),
            setting: tr('preserved human ovaries as described in textbooks; one living woman seen at an operation (cited)'),
            how: tr('Textbooks describe the follicle just before ovulation as pink, swollen and bulging like a blister; its width is given as almost 2 cm (Carlson), 25 mm or more (Sadler) or up to 2.5 cm (Moore). Only a part of it is drawn here, and much smaller, about 3 mm wide. The wall is drawn in its layers (cells that line the fluid inside, a vessel-rich layer, a tougher layer outside). That it sinks and folds once the egg has gone, and how fast, is ours.'),
            source: 'corpus note 12 §2.7', // i18n-skip
          },
          {
            id: 'stigma', label: tr('The stigma'), standing: 'specimen',
            shape: { type: 'circle', x: S0.sx + 20, y: STIGMA[1], r: 150 + 120 * P.gape },
            what: tr('The small spot at the top of the bulge where the follicle opens.'),
            setting: tr('preserved human ovaries as described in textbooks'),
            how: tr('Textbooks call it a spot without blood vessels, and a nipple-shaped protrusion. No source we read gives its size or says how wide it opens; the size and the lips drawn apart here are ours.'),
            source: 'corpus note 12 §2.7', // i18n-skip
          },
          {
            id: 'fimbriae', label: tr('The fringed end of the tube'), standing: 'specimen',
            shape: { type: 'poly', polys: TUBE.fim.map((f) => f.poly) },
            what: tr('The finger-like fringes at the open end of the tube, lying against the ovary, and the opening between them.'),
            setting: tr('preserved human tubes as described in textbooks; seen once in a living woman at an operation (cited)'),
            how: tr('The tube ends in a funnel with finger-like fringes; the fringed end lies close against the ovary and partly covers it. In the one living woman seen, swollen fringes pulsing with the heartbeat swept the sticky cloud slowly off the ovary. The number and length of the fringes, how far and how fast they sweep here, and the short strokes along their edge (hairs, drawn larger than true size) are ours.'),
            source: 'corpus note 12 §2.6, §2.7; corpus note 39 §0 item 5', // i18n-skip
          },
          ...(stage === 0 ? [{
            id: 'release', label: tr('The egg leaving the follicle'), standing: 'animal', standingWords: tr('Textbooks; not filmed in a woman'),
            shape: { type: 'circle', x: S0.sx - 300, y: OV.cy, r: 720 },
            what: tr('The egg and its cloud leaving the follicle with some of its fluid, pushed slowly out through the stigma onto the surface of the ovary.'),
            setting: tr('textbook descriptions; nobody has filmed the opening of a follicle in a woman'),
            how: tr('The follicle opens without a burst: textbooks say its rupture "is not explosive" and that the egg with its cloud is "slowly extruded onto the surface of the ovary"; within minutes the cloud comes away. The egg and some of the cloud float free in the fluid shortly before, and the fluid pushes them out. How many minutes it takes, how much fluid comes, and the look of the fluid and of the sticky strands are not known; the pace and the look drawn here are ours.'),
            source: 'corpus note 12 §2.7, §3 row 7', // i18n-skip
          }] : []),
          ...(stage === 1 ? [{
            id: 'pickup', label: tr('The pick-up by the fringes'), standing: 'woman', standingWords: tr('Seen once, in one woman'),
            shape: { type: 'circle', x: kx, y: ky, r: CLOUD_R * 1.5 },
            what: tr('The fringes sweep over the ovary and take the sticky cloud up with their beating hairs, toward the opening of the tube.'),
            setting: tr('one living woman at an operation (abstract only); the mechanism from hamsters, in a dish'),
            how: tr('In the one woman watched, the fringes were swollen and pulsed with her heartbeat; they swept the cloud slowly off the ovary and the beating hairs carried it in. No time was given. In hamsters the cloud has to stick to the tips of the hairs: the hairs alone cannot move something so big, and the cloud glides over the funnel at 50 to 60 micrometers a second until it reaches the opening. How long it takes in a woman is not known; the sweep, its pace and the strands drawn here are ours.'),
            source: 'corpus note 39 §0 item 5; corpus note 56; corpus note 12 §2.7', // i18n-skip
          }] : []),
          {
            id: 'funnel', label: tr('The funnel and its opening'), standing: 'specimen',
            shape: { type: 'circle', x: -4350, y: cl(-4350)[1], r: 900 },
            what: tr('The mouth of the tube: a funnel that narrows from the fringes into the wide part. The cloud goes in here.'),
            setting: tr('preserved human tubes as described in textbooks'),
            how: tr('Textbooks name the funnel (infundibulum) with its finger-like fringes, then the wide part. Its width and length are not given; they are ours. What carries the cloud through it in a woman has not been seen: in a mouse the beating hairs did, with the muscle waves only shuffling it to and fro.'),
            source: 'corpus note 12 §2.6; corpus note 22 §2c', // i18n-skip
          },
          {
            id: 'way', label: tr('The way the egg takes'), standing: 'invented',
            shape: { type: 'paths', paths: [TRACK], r: 150 },
            what: tr('The line drawn from the ovary, through the fringes and the funnel, along the wide part to where the egg waits, and on to the narrow part.'),
            setting: tr('nothing here is measured; the order of the places is from textbooks'),
            how: tr('Textbooks give the order: from the ovary into the funnel, through the wide part, where the egg is met, and later on into the narrow part and the womb. The line, its slowing down, and the minutes given to each stretch are ours: nobody has timed the egg\'s way in a woman. In a mouse one egg took 139 seconds (34 to 222) from the fringe to the lower wide part; one textbook says 25 minutes for a woman and gives no source.'),
            source: 'corpus note 12 §2.6, §3 row 8; corpus note 22 §2c', // i18n-skip
          },
          {
            id: 'ampulla', label: tr('The wide part (ampulla)'), standing: 'specimen',
            shape: { type: 'rect', x0: -3300, x1: 5600, y0: -1900, y1: 1900 },
            what: tr('The widest and longest part of the tube. The egg waits here, and the sperm meet it in its outer part.'),
            setting: tr('preserved human tubes as described in textbooks; eggs recovered from women at operations (abstract only)'),
            how: tr('Textbooks: the widest and longest part, with the most folds, where the egg is met (the outer third). Eggs that were not fertilized and were recovered from 23 women stayed about 72 hours in the wide part and reached the womb about 80 hours after release. In mice the cloud is held in the wide part behind a narrowing that opens over hours. Where exactly in the wide part a woman\'s egg waits is not known; the place drawn is ours.'),
            source: 'corpus note 12 §2.6; corpus note 29 §7; corpus note 22 §2a', // i18n-skip
          },
          {
            id: 'junction', label: tr('Where the wide part gives way to the narrow part'), standing: 'invented',
            shape: { type: 'rect', x0: JUNCTION_X - 700, x1: 9100, y0: -1700, y1: 1700 },
            what: tr('Further on, the tube narrows into its narrow part (the isthmus). The egg is not here yet.'),
            setting: tr('textbooks; in mice the cloud and the early embryos are held back at a narrowing'),
            how: tr('Textbooks: the wide part, then the narrow part, then the stretch through the wall of the womb. The folds of the lining are fewer and simpler toward the womb. The narrow part is mostly drawn faint, and where exactly the one gives way to the other is ours. In mice the cloud is held at a narrowing for hours; nothing like it has been seen in a woman.'),
            source: 'corpus note 12 §2.6; corpus note 22 §2a', // i18n-skip
          },
          {
            id: 'fluid', label: tr('The fluid, and the specks in it'), standing: 'invented',
            shape: { type: 'circle', x: cx, y: cy, r: 800 },
            what: tr('The fluid in the tube, and the specks drifting in it.'),
            setting: tr('no measurement in a woman'),
            how: tr('Which way the fluid runs in a woman is not known. In the one living mouse tube filmed with ink it ran toward the ovary while the cloud moved against it. The specks here drift without a clear direction on purpose, and you can stir them.'),
            source: 'corpus note 22 §3, §5c', // i18n-skip
          },
          {
            id: 'folds', label: tr('The folds of the ampulla'), standing: 'specimen',
            shape: { type: 'poly', polys: foldPolys },
            what: tr('The branching folds of the lining in the widest part of the tube. They turn the space into a maze of narrow channels.'),
            setting: tr('preserved human tubes as described in textbooks'),
            how: tr('Textbooks: a high density of prominent folds in the upper ampulla, getting simpler toward the womb, subdividing the space into fine channels that connect. Fold height, number, branching and spacing are not given anywhere we read; the ones drawn are ours.'),
            source: 'corpus note 12 §2.6, §5 item 4', // i18n-skip
          },
          {
            id: 'lining', label: tr('The cells that line the tube'), standing: 'specimen',
            shape: { type: 'paths', paths: liningPaths, r: 34 },
            what: tr('The two kinds of cell in the lining: tall cells with hair-like cilia, and cells that make fluid.'),
            setting: tr('preserved human tubes as described in textbooks; the cilia beating is not filmed in a woman'),
            how: tr('Textbooks: the lining holds ciliated cells, which help carry the egg, and secretory cells, which make a fluid; ciliated cells are commoner at the ovary end and secretory ones toward the womb, and the cells are tallest around ovulation. In pieces of human tube kept in a dish the hairs beat 16 to 19 times a second by one method and about 5 by another; the beat in a living woman has not been measured. The size and number of the cells and the speed and direction of the hairs drawn are ours, and they beat slowly on purpose.'),
            source: 'corpus note 12 §2.6; corpus note 22; corpus note 29 §8', // i18n-skip
          },
          {
            id: 'lap', label: tr('The loop the cloud is carried round'), standing: 'animal', standingWords: tr('Seen in living mice'),
            shape: { type: 'ring', x: cx, y: cy, r0: LAP_R - 26, r1: LAP_R + 26 },
            what: tr('The path of the cloud round the upper part of the tube.'),
            setting: tr('living mice, naturally ovulated, no sperm present'),
            how: tr('In living mice the cloud circles on fixed paths, a lap every few minutes (speed about 13.8 micrometers a second, range 7.0–18.4; a lap of 1.7–2.5 mm by our arithmetic). In a woman nobody has seen what it does. The direction reported: none; the direction drawn here is invented. Another mouse study saw a single cloud pass to the site of fertilization in about two minutes.'),
            source: 'corpus note 22 §2a, §3', // i18n-skip
          },
          {
            id: 'cloud', label: tr('The cloud of cells'), standing: 'invented',
            shape: { type: 'circle', x: kx, y: ky, r: CLOUD_R * 1.1 },
            what: tr('The cloud of cumulus cells the egg is released in, held in a sticky gel.'),
            setting: tr('no measurement in a woman; a cell count from IVF retrieval'),
            how: tr('How large the cloud is in a woman is not known. The two figures in print differ tenfold — about 3 mm or 0.3–0.5 mm — and neither is a measurement. The one count held is about 16,000 cells per mature egg, counted after retrieval for IVF; its diameter has never been measured. Its size, density and look here are invented, so its edge is drawn soft, without a rim, and no scale is shown. The cells have their nuclei drawn; far out they are dotted because nothing about them is known.'),
            source: 'corpus note 29 §6, §11; corpus note 39 §6', // i18n-skip
          },
          {
            id: 'corona', label: tr('The cells touching the shell (corona)'), standing: 'animal', standingWords: tr('Textbook drawing'),
            shape: { type: 'ring', x: ex, y: ey, r0: ZONA_OUTER_R + 1, r1: ZONA_OUTER_R + 20 },
            what: tr('The innermost ring of cloud cells, standing against the shell like the petals of a flower. Fine threads from them reach through the shell to the egg.'),
            setting: tr('textbook drawing; a scanning-electron picture of a fixed rat follicle and a light-microscope picture of a human egg with its corona; not seen in a woman'),
            how: tr('Textbooks name the innermost cells the corona radiata and show their fine threads crossing the shell to the egg’s skin while it is in the follicle; whether the threads are still there after ovulation is not stated. How thick the corona is, in micrometers, is not given in what we read. The ring of 44 cells, their size and their shape are ours.'),
            source: 'corpus note 12 §2.7, §5 item 6; corpus note 39 §6', // i18n-skip
          },
          {
            id: 'zona', label: tr('The shell (zona pellucida)'), standing: 'dish',
            shape: { type: 'ring', x: ex, y: ey, r0: EGG_R - 4, r1: ZONA_OUTER_R + 4 },
            what: tr('The clear shell around the egg, drawn with its two faces and a faint grain of fibers running across it.'),
            setting: tr('human eggs in a dish (ICSI)'),
            how: tr('Measured in human eggs in a dish: the egg with its shell is 135–180 micrometers across (33 eggs, 24 women); the shell itself 19.5 ± 2.2 micrometers thick, range 11–25 (an abstract and a review table). In polarized light it shows three layers, about 9.8, 3.7 and 6.1 micrometers from inside out (cited). Textbooks call it translucent, and one early atlas calls it radially striated; scanning pictures of fixed shells show fine filaments and a spongy outer face. The fibers drawn are ours in number and place.'),
            source: 'corpus note 29 §6; corpus note 39 §6; corpus note 12 §2.9', // i18n-skip
          },
          {
            id: 'egg', label: tr('The egg'), standing: 'dish',
            shape: { type: 'circle', x: ex, y: ey, r: EGG_R },
            what: tr('The egg itself (its cytoplasm), inside its shell, with a faint grain.'),
            setting: tr('human eggs in a dish (ICSI)'),
            how: tr('Measured in human eggs in a dish: about 106–112 micrometers across (112 falling to 106 over 17–20 hours after ICSI; 50 eggs; abstract only). The consensus description: uniform, translucent cytoplasm free of inclusion. The grain drawn is ours. Nothing is drawn turning: no spin of the egg on its own axis has been seen in any living tube.'),
            source: 'corpus note 29 §6; corpus note 20 §3c', // i18n-skip
          },
          {
            id: 'space', label: tr('The space under the shell'), standing: 'invented',
            shape: { type: 'ring', x: ex, y: ey, r0: EGG_R + 1.2, r1: ZONA_INNER_R - 0.3 },
            what: tr('The narrow clear gap between the egg’s skin and the shell.'),
            setting: tr('textbook; its width is not given in any source we read'),
            how: tr('At ovulation the space is there and distinct (textbook). How wide it is, in micrometers, is nowhere stated; 4 micrometers is drawn so that the skin and the shell can be told apart.'),
            source: 'corpus note 12 §2.8; corpus note 07 §2b', // i18n-skip
          },
          {
            id: 'villi', label: tr("The egg's skin and its fine fingers"), standing: 'specimen',
            shape: { type: 'ring', x: ex, y: ey, r0: EGG_R - 0.5, r1: EGG_R + 3.2 },
            what: tr('The egg’s own skin (the oolemma), covered all over with tiny finger-like folds (microvilli).'),
            setting: tr('electron microscopy of fixed human eggs'),
            how: tr('In fixed human eggs the skin is evenly covered with fingers 1–3 micrometers long, also over the place where the chromosomes lie; the bare patch over the spindle that textbook drawings of other animals show is not found in human eggs. How many there are is not given; about 140 round the edge are drawn, ours in place and lean.'),
            source: 'corpus note 39 §6; corpus note 12 §2.8', // i18n-skip
          },
          {
            id: 'granules', label: tr('The granules under the skin'), standing: 'specimen',
            shape: { type: 'ring', x: ex, y: ey, r0: EGG_R - 5.8, r1: EGG_R - 0.4 },
            what: tr('A layer of tiny granules just under the skin. After a sperm joins, they empty into the space under the shell.'),
            setting: tr('electron microscopy of fixed human eggs'),
            how: tr('Fixed human eggs hold thousands of granules about 0.3 micrometers across, in a layer or up to three layers just under the skin. Here they are drawn larger than true size so that they can be seen, and about 300 of them; the number and the clumping are ours.'),
            source: 'corpus note 39 §7; corpus note 12 §2.8', // i18n-skip
          },
          {
            id: 'pb1', label: tr('The first polar body'), standing: 'invented',
            shape: { type: 'circle', x: px1, y: py1, r: 7 },
            what: tr('A tiny cell the egg gave off when it divided before ovulation. It lies in the space under the shell.'),
            setting: tr('textbook; seen in living human eggs in a dish, but no size is given'),
            how: tr('The first polar body “lies between the zona pellucida and the cell membrane,” in the space under the shell (textbook). It took almost none of the egg’s cytoplasm. Its size is given nowhere we read; the size, the flattening and the place are ours.'),
            source: 'corpus note 12 §2.8', // i18n-skip
          },
          {
            id: 'spindle', label: tr('The spindle with the chromosomes'), standing: 'animal', standingWords: tr('Textbook drawing'),
            shape: { type: 'circle', x: sx, y: sy, r: 9 },
            what: tr('The egg is waiting half way through its last division: its chromosomes sit on a small barrel of fibers near the skin, close to the polar body.'),
            setting: tr('textbook drawing and fluorescence picture of an egg at this stage; the way it moves to the edge is from mice'),
            how: tr('At ovulation the egg is stopped in the middle of its second division (metaphase II); the spindle lies off-center, near the skin, and no nucleus is to be seen. It is carried there by threads of the egg’s skeleton (mouse). Its size and the count of chromosome bars drawn (9) are ours, and the textbook drawing is not a human photograph.'),
            source: 'corpus note 12 §2.8', // i18n-skip
          },
        ];
      },

      state() { return { wt: this.t, lp: this.lp }; }, // 't' is the address's own key: the scene's world seconds are 'wt'
      restore(s) {
        put(this, { t: s.wt, lp: s.lp }, { t: [0, T_STRIP_MAX], lp: [0, 1e9] });
        if (this.t < T_HELD) this.lp = 0;
        this.stirs = [];
        this.dragAt = -99;
      },

      voiceMoment() { return this.t < T_IN ? 'leaving' : 'tube'; },

      describe(e) {
        const r = e.view.rungIndex, T = this.t, st = stageOf(T);
        const rate = e.clock.rate;
        const lc = midSentence;
        const speed = rate > 1 ? ' ' + tr('The clock is set to {label}: {sentence}', { label: lc(e.clock.label), sentence: lc(e.clock.sentence) }) : '';
        const stage = [
          tr('The follicle, a bag of fluid with a pink wall, bulges at the surface of the ovary; at its tip the small spot, the stigma, draws open and the egg in its cloud is pushed slowly out with some of the fluid. It is not an explosion. The follicle sinks as it empties.'),
          tr('The fringed end of the tube lies on the ovary and its finger-like fringes sweep over the surface. The sticky cloud, with the egg inside, is held by their beating hairs and taken toward the opening of the funnel. In one woman this was seen once; the pace here is drawn by us.'),
          tr('The cloud has gone into the funnel and is carried along the middle of the wide tube, slowing as it goes, with a slow to-and-fro as the wall squeezes. Nobody has seen this in a woman; the way is drawn by us.'),
          tr('The cloud has come to the place where it waits in the wide part and is carried round a loop in pencil, slowly. The egg is not swimming; it is being carried. That loop has been seen in living mice, and nobody has seen it in a woman. An egg that is not fertilized stays in this part of the tube for about three days.'),
        ][st];
        const base = [
          tr('The whole way: on the left the ovary with its follicle and the fringed end of the tube lying against it; to the right the funnel, the wide tube with its folds, and at the far right where it narrows. A faint line is the way the egg takes, drawn by us, and a ring marks where the egg is now. {stage} The strip below marks release, pick-up, the way through the funnel, the wait, and 12 hours, 24 hours and three days.', { stage }),
          tr('The ovary, the follicle and the fringed end of the tube, with the egg and its cloud. {stage}', { stage }),
          tr('The egg in its soft cloud of small cells, followed as it goes. {stage} Specks drift in the fluid without a clear direction. You can drag through the water to stir it.', { stage }),
          tr("The egg, measured in human eggs in a dish: its body about 106 to 112 micrometers across, inside a clear shell, the zona, about 20 micrometers thick, with a faint grain of fibers. A ring of cloud cells stands against the shell like petals. A tiny polar body lies in the space under the shell. A scale bar shows 50 micrometers, and the view is being carried along with the egg."),
          tr("The egg's skin, close up: the clear shell with its faint fibers, the narrow space under it with the first polar body in it, the skin covered with tiny finger-like folds, a layer of granules just beneath it and, near the polar body, the spindle on which the egg's chromosomes wait. Ring of cloud cells at the top of the picture."),
        ][r];
        return base + speed;
      },

      done(e) {
        return this.t >= T_HELD + 30 || e.t >= 120;
      },

      onDrag(p) {
        if (p.phase === 'start' || p.phase === 'end') return;
        const cap = 90;
        let vx = p.dx * 1.6, vy = p.dy * 1.6;
        const m = Math.hypot(vx, vy);
        if (m > cap) { vx = (vx / m) * cap; vy = (vy / m) * cap; }
        if (m < 0.01) return;
        this.stirs.push({ x: p.x, y: p.y, vx, vy, r: 40 / Math.max(p.scale, 1e-3) + 40, age: 0 });
        if (this.stirs.length > 40) this.stirs.shift();
      },
    };
  },
};
export default SCENE;
void GAP; void PB2_ANGLE; void T_OPEN; void T_GRIP; void LAP_SPEED; void JUNCTION_X; void stageOf;
