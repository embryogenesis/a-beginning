// SPDX-License-Identifier: AGPL-3.0-or-later
//
// SHARED FIGURES, SECOND SET - for the chapters after the first day: the conceptus of days 1-6, the whole child
// (sac, amnion, embryo or fetus, yolk sac, cord, placenta) and a side-view silhouette of the embryo or fetus.
// Like figures.js these are drawn the same way in every scene; scene authors import them and do not edit this
// file. All are flat, schematic and quiet: recognisable, not anatomical.
//
//   import { drawConceptus, drawWholeChild, drawFetusSide, CONCEPTUS_STAGES } from './figures2.js';
//
// Each takes `env` first and is called inside draw(g, env). World units: drawConceptus uses micrometres (um,
// like figures.js); drawWholeChild takes millimetres and a `unit` (world units per mm) so that the scene decides
// its framing; drawFetusSide takes a length in world units.
//
// THE HAND (README, "Standing is carried by the line"). What these figures show is measured only in its sizes
// and counts; the form is schematic. So:
//   - drawConceptus: the shell and the cells are the 'dish' hand (human embryos filmed in a dish, counts and
//     timing from time-lapse); the cavity and the inner cell mass, whose size and place are not measured, are
//     'invented' (dotted). Cells are drawn as equal sectors: the sectors are our geometry.
//   - drawWholeChild and drawFetusSide: the outline is OUR drawing, so the default is `standing: 'invented'`
//     (dotted). The sizes a scene passes in are its own claim; if it has measured sizes in women it may say so with
//     `standing: 'woman'` (or 'animal' for preserved specimens), and a scene that does so keeps the words of that
//     claim (what is measured, in whom) in its cards. A size that is not passed is not drawn: nothing here
//     supplies a figure of its own.
//
// Locators: "note NN" = womb-surround-corpus/notes/NN; "fact sheet" = docs/research/journey-fact-sheet-chapters-0-and-6-13.md.

import { PALETTE } from '../draw/paper.js';
import { EGG_R, ZONA_T, ZONA_R, drawEgg } from './figures.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ the conceptus, days 1-6
/** The stages drawConceptus knows, in order. */
export const CONCEPTUS_STAGES = ['egg', 'cells2', 'cells4', 'cells8', 'morula', 'blastocyst', 'hatching'];

/**
 * Sizes: the whole child stays inside the shell, about 0.15 mm across with the shell (fact sheet section 2,
 * "days 0-6 are a true plateau"; egg 135-180 um with shell, note 29 s6; ~155-158 um living at day 5, note 29 s9).
 * So every stage here fills the same circle of EGG_R and shell ZONA_T from figures.js; that is the one
 * measured size. Where the shell opens (`hatching`) the blastocyst leaves it, which has been filmed only in a
 * dish (note 20 s10; note 18 s5): that is why `hatching` is drawn as it is, not as what happens in a body.
 */

// a closed annular sector as a polyline (for the cells); r0 = 0 gives a wedge
function sector(cx, cy, r0, r1, a0, a1, gap = 2) {
  const pts = [];
  const mid = (a0 + a1) / 2;
  const ox = Math.cos(mid) * gap * 0.5, oy = Math.sin(mid) * gap * 0.5; // each cell steps away a little: the boundary is a gap
  const da1 = gap / Math.max(r1, 1) * 0.5;
  const n = Math.max(3, Math.round((a1 - a0) / 0.35));
  for (let i = 0; i <= n; i++) {
    const a = lerp(a0 + da1, a1 - da1, i / n);
    pts.push([cx + ox + Math.cos(a) * r1, cy + oy + Math.sin(a) * r1]);
  }
  if (r0 <= 0.5) {
    pts.push([cx + ox * 2.2, cy + oy * 2.2]);
  } else {
    const da0 = gap / r0 * 0.5;
    for (let i = n; i >= 0; i--) {
      const a = lerp(a0 + da0, a1 - da0, i / n);
      pts.push([cx + ox + Math.cos(a) * r0, cy + oy + Math.sin(a) * r0]);
    }
  }
  return pts;
}

/**
 * drawConceptus(env, { x, y, stage, key, tag, rot, hatch, hatchAngle, icmAngle, washAlpha })
 *   x, y        centre (world um)
 *   stage       one of CONCEPTUS_STAGES: 'egg' (drawEgg), 'cells2', 'cells4', 'cells8', 'morula',
 *               'blastocyst' (a ring of flat outer cells round a cavity, with the inner cell mass at one pole),
 *               'hatching' (the same, leaving a broken shell)
 *   key         prefix for stable wobble seeds (default 'cn')
 *   tag         passed to the shell ('in a dish' is written when it is big enough; false suppresses)
 *   rot         radians: turns the cell pattern (and the blastocyst's pole); default 0.4
 *   hatch       0..1, only for 'hatching': how far the blastocyst has come out (0 = shell cracked, 1 = nearly out)
 *   hatchAngle  radians, where the shell opens (default -0.6)
 *   washAlpha   multiplier for all washes
 * Hand: see the top of the file. The cell counts are those of the stage; their arrangement is a schematic
 * section, equal sectors, and the compaction of the morula is not drawn as a change of outline.
 */
export function drawConceptus(env, o = {}) {
  const h = env.hand;
  const { x, y } = o;
  const stage = o.stage ?? 'cells2';
  const k = (n) => (o.key ?? 'cn') + '.' + n;
  const wa = o.washAlpha ?? 1;
  const rot = o.rot ?? 0.4;
  const R = EGG_R;
  const cell = (pts, key, extra = {}) => h.contour(pts, { key: k(key), standing: 'dish', wash: PALETTE.apricot, washAlpha: 0.32 * wa, tag: false, weight: 1, ...extra });

  if (stage === 'egg') { drawEgg(env, { x, y, key: o.key ?? 'cn', tag: o.tag }); return; }

  // the shell (a closed ring for every stage except the hatching one)
  const hatching = stage === 'hatching';
  const ha = o.hatchAngle ?? -0.6;
  if (!hatching) {
    h.blob(x, y, ZONA_R, ZONA_R, { key: k('zona'), standing: 'dish', wash: PALETTE.cream, washAlpha: 0.3 * wa, irregular: 0.012, n: 18, tag: o.tag, tagSize: 12 });
    // the inside of the shell is paper, so the cells lie on a clear ground
    h.blob(x, y, R + 1, R + 1, { key: k('lumen'), standing: 'dish', wash: '#fbf5e6', washAlpha: 0.5 * wa, edge: false, irregular: 0.01, n: 16, tag: false });
  } else {
    // a shell with a gap: a C-shaped ring. The opening widens as the blastocyst comes out (invented pace).
    const open = lerp(0.32, 0.75, clamp01(o.hatch ?? 0.4));
    const pts = [];
    const N = 18;
    for (let i = 0; i <= N; i++) { const a = ha + open + (i / N) * (TAU - 2 * open); pts.push([x + Math.cos(a) * ZONA_R, y + Math.sin(a) * ZONA_R]); }
    for (let i = N; i >= 0; i--) { const a = ha + open + (i / N) * (TAU - 2 * open); pts.push([x + Math.cos(a) * (ZONA_R - ZONA_T), y + Math.sin(a) * (ZONA_R - ZONA_T)]); }
    h.contour(pts, { key: k('zonaC'), standing: 'dish', wash: PALETTE.cream, washAlpha: 0.3 * wa, tag: o.tag, tagSize: 12 });
  }

  if (stage === 'cells2') {
    // two halves of the round egg, each an ellipse (as S7 cuts it): a = R/2 along the axis, b = R across
    const cs = Math.cos(rot), sn = Math.sin(rot);
    [-1, 1].forEach((sg, i) => {
      const pts = [];
      for (let j = 0; j < 22; j++) {
        const t = (j / 22) * TAU;
        const u = sg * (R / 2 + 0.6) + (R / 2 - 1.2) * Math.cos(t), v = (R - 1) * Math.sin(t);
        pts.push([x + u * cs - v * sn, y + u * sn + v * cs]);
      }
      cell(pts, 'c2' + i);
    });
  } else if (stage === 'cells4') {
    for (let i = 0; i < 4; i++) cell(sector(x, y, 0, R, rot + (i * TAU) / 4, rot + ((i + 1) * TAU) / 4, 3), 'c4' + i);
  } else if (stage === 'cells8') {
    // six round the edge, two in the middle (a schematic section of eight)
    for (let i = 0; i < 6; i++) cell(sector(x, y, R * 0.5, R, rot + (i * TAU) / 6, rot + ((i + 1) * TAU) / 6, 3), 'c8o' + i);
    for (let i = 0; i < 2; i++) cell(sector(x, y, 0, R * 0.5 - 1.5, rot + (i * TAU) / 2, rot + ((i + 1) * TAU) / 2, 3), 'c8i' + i);
  } else if (stage === 'morula') {
    for (let i = 0; i < 10; i++) cell(sector(x, y, R * 0.58, R, rot + (i * TAU) / 10, rot + ((i + 1) * TAU) / 10, 2.2), 'mo' + i, { washAlpha: 0.3 * wa });
    for (let i = 0; i < 4; i++) cell(sector(x, y, 0, R * 0.58 - 1.5, rot + (i * TAU) / 4, rot + ((i + 1) * TAU) / 4, 2.2), 'mi' + i, { washAlpha: 0.36 * wa });
  } else {
    // blastocyst (and its hatching): outer cells in a thin ring round a cavity, the inner cell mass at one pole.
    // The cavity's size and the cell mass's size and place are not measured here: dotted.
    const out = hatching ? clamp01(o.hatch ?? 0.4) : 0;
    const pts = [];
    const N = 40;
    const sig = 0.62;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      let d = Math.atan2(Math.sin(a - ha), Math.cos(a - ha)); // angle from the opening
      const bulge = out * (R * 0.95) * Math.exp(-(d * d) / (2 * sig * sig));
      const waist = out * 0.16 * R * Math.exp(-((Math.abs(d) - 0.62) * (Math.abs(d) - 0.62)) / 0.03); // the narrowing where it passes the gap
      pts.push([x + Math.cos(a) * (R - 1 + bulge - waist), y + Math.sin(a) * (R - 1 + bulge - waist)]);
    }
    const trophWash = { wash: PALETTE.apricot, washAlpha: 0.16 * wa };
    h.contour(pts, { key: k('bl'), standing: 'dish', ...trophWash, tag: false, weight: 1 });
    // the flat outer cells: short boundaries across the wall
    const wall = 7;
    for (let i = 0; i < N; i += 2) {
      const a = (i / N) * TAU;
      const p = pts[i];
      const cx = (p[0] - x), cy = (p[1] - y);
      const r = Math.hypot(cx, cy);
      const q = [x + (cx / r) * (r - wall), y + (cy / r) * (r - wall)];
      h.stroke([p, q], { key: k('tb' + i), standing: 'dish', alpha: 0.7, weight: 0.7, tag: false, smooth: false });
      void a;
    }
    const inner = pts.map(([px, py]) => { const cx = px - x, cy = py - y, r = Math.hypot(cx, cy); return [x + (cx / r) * (r - wall), y + (cy / r) * (r - wall)]; });
    h.contour(inner, { key: k('cav'), standing: 'invented', wash: '#fbf5e6', washAlpha: 0.7 * wa, tag: false, weight: 0.8, alpha: 0.9 });
    // the inner cell mass, against the wall at the pole (opposite the opening when hatching)
    const pole = (o.icmAngle ?? (hatching ? ha + Math.PI : rot - 0.4));
    const icx = x + Math.cos(pole) * (R - wall - 11), icy = y + Math.sin(pole) * (R - wall - 11);
    const icm = h.blobPoints(icx, icy, 17, 12, { key: k('icmshape'), irregular: 0.09, n: 12 });
    const ca = Math.cos(pole + Math.PI / 2), sa = Math.sin(pole + Math.PI / 2);
    const icmPts = icm.map(([px, py]) => { const dx = px - icx, dy = py - icy; return [icx + dx * 1, icy + dy * 1]; });
    h.contour(icmPts, { key: k('icm'), standing: 'invented', wash: PALETTE.clay, washAlpha: 0.4 * wa, tag: false, weight: 0.9 });
    [[-6, 2], [0, -3], [6, 2]].forEach(([u, v], i) => h.blob(icx + u * ca + v * Math.cos(pole), icy + u * sa + v * Math.sin(pole), 4.2, 4.2, { key: k('ic' + i), standing: 'invented', tag: false, irregular: 0.1, n: 8, alpha: 0.7, weight: 0.7 }));
  }
}

// ----------------------------------------------------------- the side-view embryo or fetus
/**
 * A flat side-view silhouette of an embryo or fetus; the SHAPE IS INVENTED unless the caller says otherwise.
 * drawFetusSide(env, { x, y, length, headFrac, curl, limbs, angle, key, standing, wash, washAlpha, eye, tail, flip })
 *   x, y       centre of the figure (world units)
 *   length     crown-rump length in world units (the caller converts a measured length)
 *   headFrac   0..1, the head's share of that length (default 0.4: INVENTED; pass a measured proportion if you have one)
 *   curl       0..1, how far the body is bent toward the belly (1 = a tight C as in the 4th-5th week, 0.2 = a
 *              loosely bent fetus); INVENTED
 *   limbs      false | 'buds' | 'arms' | 'full' (default false); INVENTED sizes
 *   angle      radians, turns the whole figure (default 0 = head to the left, belly down)
 *   flip       true mirrors it left-right
 *   standing   default 'invented' (see the top of the file)
 *   eye        a small dot for the eye (default false)
 *   tail       a short tail at the rump (default false; embryos of the 5th-6th week have one, textbook)
 * Returns {belly, head, rump}: the points [x, y] where a cord or a yolk-sac stalk may attach, the crown, the rump.
 */
export function drawFetusSide(env, o = {}) {
  const h = env.hand;
  const L = o.length ?? 100;
  const hf = clamp01(o.headFrac ?? 0.4);
  const curl = clamp01(o.curl ?? 0.6);
  const st = o.standing ?? 'invented';
  const k = (n) => (o.key ?? 'fs') + '.' + n;
  const sgn = o.flip ? -1 : 1;
  const wash = o.wash ?? PALETTE.apricot;
  const wa = o.washAlpha ?? 0.34;
  // centreline from the rump (s = 0) to the crown (s = 1): the heading turns by curl * 3.4 rad along its length
  const N = 40, THETA = 3.4;
  const cl = [];
  let px = 0, py = 0;
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    cl.push([px, py]);
    const th = Math.PI - curl * THETA * (s + 0.5 / N) + 0.35 * curl;
    px += Math.cos(th) * (L / N);
    py += Math.sin(th) * (L / N);
  }
  // centre the figure on the middle of its bounding box
  const xs = cl.map((p) => p[0]), ys = cl.map((p) => p[1]);
  const mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
  const ca = Math.cos(o.angle ?? 0), sa = Math.sin(o.angle ?? 0);
  const T = ([u, v]) => { const a = (u - mx) * sgn, b = v - my; return [o.x + a * ca - b * sa, o.y + a * sa + b * ca]; };
  // width of the body along s (full width, in units of L); the head is an ellipse over the last hf of the length
  const hs = 1 - hf;
  const width = (s) => {
    const neckW = 0.14 * L;
    if (s >= hs) {
      const t = (s - hs) / hf; // 0..1 across the head
      const headW = 1.05 * hf * L;
      return Math.max(neckW * (1 - t), headW * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.5) / 0.51, 2))));
    }
    const t = s / hs;
    const sm = Math.max(0, Math.min(1, (t - 0.5) / 0.5));
    return L * (0.06 + 0.17 * Math.sin(Math.min(1, t * 1.2) * Math.PI / 2)) * (1 - 0.38 * sm * sm * (3 - 2 * sm)) ;
  };
  const dorsal = [], ventral = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const a = cl[Math.max(0, i - 1)], b = cl[Math.min(N, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l; ty /= l;
    // the normal pointing away from the bend's centre is the back (dorsal); the belly lies on the inside of the curl
    const nx = -ty, ny = tx;
    const w = width(s);
    dorsal.push([cl[i][0] + nx * w * 0.56, cl[i][1] + ny * w * 0.56]);
    ventral.push([cl[i][0] - nx * w * 0.44, cl[i][1] - ny * w * 0.44]);
  }
  const outline = dorsal.concat(ventral.reverse()).map(T);
  // the tail, then the body, then the limbs
  if (o.tail) {
    const tailPts = [cl[0], [cl[0][0] + (cl[1][0] - cl[0][0]) * -4, cl[0][1] + (cl[1][1] - cl[0][1]) * -4]].map(T);
    h.stroke([tailPts[0], tailPts[1]], { key: k('tail'), standing: st, tag: false, weight: 1.3, smooth: false });
  }
  const bodyOpts = { standing: st, wash, washAlpha: wa, tag: false, weight: 1 };
  const limbPts = (s, len, wid, bend) => {
    const i = Math.round(s * N);
    const a = cl[Math.max(0, i - 1)], b = cl[Math.min(N, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l; ty /= l;
    const nx = ty, ny = -tx; // toward the belly
    const bx = cl[i][0] + nx * width(s) * 0.3, by = cl[i][1] + ny * width(s) * 0.3;
    const dx = nx * Math.cos(bend) - ny * Math.sin(bend) - tx * 0.0, dy = nx * Math.sin(bend) + ny * Math.cos(bend);
    const pts = [];
    for (let j = 0; j < 12; j++) {
      const t = (j / 12) * TAU;
      const u = len / 2 + (len / 2) * Math.cos(t), v = (wid / 2) * Math.sin(t);
      pts.push(T([bx + dx * u - dy * v, by + dy * u + dx * v]));
    }
    return pts;
  };
  const lk = o.limbs;
  if (lk) {
    const f = lk === 'buds' ? 0.07 : lk === 'arms' ? 0.17 : 0.24;
    h.contour(limbPts(hs - 0.1, f * L * 1.05, f * L * 0.42, 0.3), { key: k('arm'), ...bodyOpts, alpha: 0.95 });
    h.contour(limbPts(0.14, f * L * (lk === 'full' ? 1.3 : 1.05), f * L * 0.46, -0.25), { key: k('leg'), ...bodyOpts, alpha: 0.95 });
  }
  h.contour(outline, { key: k('body'), ...bodyOpts });
  if (o.eye) {
    const i = Math.round((1 - hf * 0.42) * N);
    const a = cl[Math.max(0, i - 1)], b = cl[Math.min(N, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l; ty /= l;
    const e = T([cl[i][0] + ty * width(i / N) * 0.12, cl[i][1] - tx * width(i / N) * 0.12]);
    h.blob(e[0], e[1], Math.max(1.4, L * 0.012), Math.max(1.4, L * 0.012), { key: k('eye'), standing: st, wash: PALETTE.graphite, washAlpha: 0.7, tag: false, n: 8, irregular: 0.05, weight: 0.8 });
  }
  const mid = Math.round(N * hs * 0.5);
  return { belly: T([cl[mid][0] + 0, cl[mid][1] + 0]), head: T(cl[N]), rump: T(cl[0]) };
}

// ------------------------------------------------------------------- the whole child
/**
 * A parametric section through the whole child: the chorionic sac (the outer shell, with its villi), the
 * amnion round the embryo or fetus, the yolk sac on its stalk, the cord, the placenta as a thick disc in the
 * sac wall. "The child includes its periphery" (README, rule 6): this is how chapters 7-13 draw that periphery
 * in one visual language.
 * drawWholeChild(env, { x, y, unit, sacMm, amnionMm, embryoMm, yolkMm, placentaMm, placentaThickMm, cordMm,
 *                       villi, placentaAngle, curl, headFrac, limbs, tail, eye, standing, key })
 *   x, y          centre of the sac (world units)
 *   unit          world units per millimetre (the scene's framing); default 1
 *   all sizes     millimetres, MEASURED BY THE SCENE; a part whose size is not passed is not drawn
 *     sacMm        outer diameter of the chorionic sac (weeks 6-10 from the last period: median 19 -> 46.5 mm,
 *                  living, IVF-dated, note 31 s3a)
 *     amnionMm     diameter of the amnion round the embryo (no measured value held in the notes read: pass one only
 *                  with its own source, or draw it as invented via `amnionInvented`)
 *     embryoMm     crown-rump length of the embryo or fetus (3.5 -> 34.5 mm at weeks 6-10, note 31 s3a)
 *     yolkMm       diameter of the yolk sac (about 3 mm at week 5 -> nearly 6 mm at week 10, note 31 s3a, s3b)
 *     placentaMm   greatest extent of the placenta disc (about 200 mm at term in the living woman, MRI, note 31 s4c)
 *     placentaThickMm  thickness of the disc (about 30 mm at term, textbook, note 07 s2f)
 *     cordMm       cord length (57.5-62 cm median at 40 weeks, note 23 s3)
 *   villi         'all' (the villi round the whole sac: the early chorion, before about week 8-10 from the last
 *                 period) or 'disc' (only at the placenta; the rest of the chorion is smooth) or false; default 'all'
 *                 when no placenta size is given, else 'disc'
 *   placentaAngle radians on the sac wall where the disc and the cord go (default -1.15: up and to the right)
 *   curl, headFrac, limbs, tail, eye   passed to drawFetusSide (shape invented)
 *   amnionInvented  true when amnionMm is a figure of the scene's own; the amnion is then drawn dotted
 *   standing      'invented' by default (see the top of the file); applies to every outline
 * Returns {sac: {x, y, r}, placenta: [x, y] | null, embryo: {...}}.
 */
export function drawWholeChild(env, o = {}) {
  const h = env.hand;
  const u = o.unit ?? 1;
  const st = o.standing ?? 'invented';
  const k = (n) => (o.key ?? 'wc') + '.' + n;
  const cx = o.x, cy = o.y;
  const pa = o.placentaAngle ?? -1.15;
  const R = o.sacMm != null ? (o.sacMm * u) / 2 : null;
  // where the placenta sits: on the sac wall; with no sac size given, on an unseen circle (nothing is drawn at it) just large enough to hold the plate and the fetus
  const Rw = R ?? (o.placentaMm ? Math.max(o.placentaMm * u * 0.8, (o.embryoMm ?? 0) * u) : null);
  const villi = o.villi ?? (o.placentaMm ? 'disc' : 'all');
  const out = { sac: R ? { x: cx, y: cy, r: R } : null, placenta: null, embryo: null };
  // the sac: a faint wash, the wall, the villi
  if (R) {
    h.blob(cx, cy, R, R, { key: k('sac'), standing: st, wash: PALETTE.blush, washAlpha: 0.14, irregular: 0.02, n: 22, tag: false });
    if (villi) {
      const n = Math.max(18, Math.min(60, Math.round(R * Math.max(env.view.scale, 0.2) * 0.5)));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + 0.07;
        if (villi === 'disc') { const d = Math.atan2(Math.sin(a - pa), Math.cos(a - pa)); const half = o.placentaMm ? Math.asin(Math.min(1, (o.placentaMm * u) / 2 / Math.max(R, 1e-6))) : 0; if (Math.abs(d) > half) continue; }
        const l = R * 0.07;
        h.stroke([[cx + Math.cos(a) * R, cy + Math.sin(a) * R], [cx + Math.cos(a) * (R + l), cy + Math.sin(a) * (R + l)]], { key: k('v' + i), standing: st, alpha: 0.65, weight: 0.8, tag: false, smooth: false });
      }
    }
  }
  // the placenta: a thick plate on the wall, a lens between two arcs
  if (o.placentaMm && Rw) {
    const half = Math.asin(Math.min(0.98, (o.placentaMm * u) / 2 / Rw));
    const T = (o.placentaThickMm ?? 0) * u;
    if (T > 0) {
      const outer = [], inner = [];
      const N = 14;
      for (let i = 0; i <= N; i++) {
        const t = -1 + (2 * i) / N;
        const a = pa + t * half;
        const bulge = Math.sqrt(Math.max(0, 1 - t * t));
        outer.push([cx + Math.cos(a) * (Rw + T * bulge * 0.35), cy + Math.sin(a) * (Rw + T * bulge * 0.35)]);
        inner.push([cx + Math.cos(a) * (Rw - T * bulge * 0.65), cy + Math.sin(a) * (Rw - T * bulge * 0.65)]);
      }
      h.contour(outer.concat(inner.reverse()), { key: k('placenta'), standing: st, wash: PALETTE.rose, washAlpha: 0.34, tag: false, weight: 1.1 });
      out.placenta = [cx + Math.cos(pa) * (Rw - T * 0.65), cy + Math.sin(pa) * (Rw - T * 0.65)];
    } else {
      out.placenta = [cx + Math.cos(pa) * Rw, cy + Math.sin(pa) * Rw];
    }
  } else if (Rw) {
    out.placenta = [cx + Math.cos(pa) * Rw, cy + Math.sin(pa) * Rw];
  }
  // the amnion, round the embryo or fetus (a little off the centre, away from the placenta)
  const away = pa + Math.PI;
  const ar = o.amnionMm != null ? (o.amnionMm * u) / 2 : null;
  const ex = cx + (R && ar ? Math.cos(away) * Math.max(0, (R - ar) * 0.4) : 0), ey = cy + (R && ar ? Math.sin(away) * Math.max(0, (R - ar) * 0.4) : 0);
  if (ar) h.blob(ex, ey, ar, ar, { key: k('amnion'), standing: o.amnionInvented ? 'invented' : st, wash: PALETTE.mist, washAlpha: 0.16, irregular: 0.02, n: 20, tag: false, weight: 0.9 });
  // the embryo or fetus
  let belly = null;
  if (o.embryoMm != null) {
    const e = drawFetusSide(env, {
      x: ex, y: ey, length: o.embryoMm * u, key: k('e'), standing: st,
      curl: o.curl ?? 0.7, headFrac: o.headFrac ?? 0.4, limbs: o.limbs ?? false, tail: o.tail, eye: o.eye, angle: o.angle ?? 0.5 + away * 0, flip: o.flip,
    });
    out.embryo = { ...e, x: ex, y: ey };
    belly = e.belly;
  }
  // the yolk sac: outside the amnion, on a stalk to the belly; never touching the sac wall
  if (o.yolkMm != null && belly) {
    const yr = (o.yolkMm * u) / 2;
    const d = (ar ?? yr * 3) + yr * 1.4;
    const ya = pa + Math.PI * 0.62; // on the side, away from the cord
    const yx = ex + Math.cos(ya) * d, yy = ey + Math.sin(ya) * d;
    h.stroke([belly, [(belly[0] + yx) / 2 + (yy - belly[1]) * 0.1, (belly[1] + yy) / 2 - (yx - belly[0]) * 0.1], [yx, yy]], { key: k('ystalk'), standing: st, alpha: 0.85, weight: 0.9, tag: false });
    h.blob(yx, yy, yr, yr, { key: k('yolk'), standing: st, wash: PALETTE.ochre, washAlpha: 0.4, irregular: 0.04, n: 12, tag: false });
  }
  // the cord: two close lines from the belly to the placenta (or the sac wall), as long as drawn
  if (belly && out.placenta) {
    const [bx, by] = belly, [tx, ty] = out.placenta;
    const dist = Math.hypot(tx - bx, ty - by);
    const want = o.cordMm != null ? o.cordMm * u : dist;
    const slack = Math.max(0, want - dist); // a longer cord than the distance lies in loose curves
    const amp = Math.min(slack * 0.16, dist * 0.7);
    const nx = -(ty - by) / (dist || 1), ny = (tx - bx) / (dist || 1);
    const cw = Math.max(1.6, (o.cordMm ? o.cordMm * u * 0.012 : dist * 0.04)); // width: INVENTED unless the caller draws it otherwise
    const n = 18, A = [], B = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const s = amp * Math.sin(t * Math.PI * (1 + Math.min(2, slack / Math.max(dist, 1))));
      const px = lerp(bx, tx, t) + nx * s, py = lerp(by, ty, t) + ny * s;
      A.push([px + nx * cw * 0.5, py + ny * cw * 0.5]);
      B.push([px - nx * cw * 0.5, py - ny * cw * 0.5]);
    }
    h.contour(A.concat(B.reverse()), { key: k('cord'), standing: st, wash: PALETTE.clay, washAlpha: 0.3, tag: false, weight: 0.9 });
  }
  return out;
}
