// SPDX-License-Identifier: AGPL-3.0-or-later
//
// FIGURES OF THE FIRST TWO WEEKS, IN DETAIL - for chapters 6 (days 1-5) and 7 (days 5-13). Own module of those two
// scenes; figures2.js (the plain conceptus used by other scenes) is not touched. Everything is drawn from written
// descriptions and measured sizes, as a flat section through the middle; nothing is traced from a specimen picture.
//
//   import { drawEarlyConceptus, implantGeometry, drawImplanted, drawEpithelium, ... } from './figures-early.js';
//
// Locators: "note NN" = womb-surround-corpus/notes/NN; ORM87 = O'Rahilly & Muller, Developmental Stages in Human
// Embryos 1987 (pdf page / printed page as note 18 gives them); HRA = Hertig, Rock & Adams 1956 (specimen numbers are
// the Carnegie numbers); "fact sheet" = docs/research/journey-fact-sheet-chapters-0-and-6-13.md.
// Ages: days after ovulation / fertilisation as the sources count (the notes treat them as one, within about a day);
// the dish hours are hours after the injection. 1987 ages, as note 18 gives them.
//
// ======================================================================= DRAWING SHEET
// PART A - cleavage to hatching (the dish picture of c6, the film beside the body in c7). Standing: `dish` (human
// embryos filmed in a dish; counts and times from the films), the section and the cell shapes are ours.
//
//  whole size   egg with shell 135-180 um; living blastocyst on day 5 155-158 um (378, donor eggs): the whole child
//               stays inside one shell, outer radius ZONA_R = 74.5 um                          note 29 s6, s9; fact sheet 267
//  shell        thickness 19.5 +- 2.2 um on the mature egg, 15.2 um on day 3 in one study (contested)   note 29 s11 (PEL04)
//               proportion on living human eggs: thickness / outer diameter, median 0.110 (quartiles 0.101-0.116, 66
//               masks, human oocytes during maturation and just after fertilisation) -> 16.4 um on 149 um. Measured here
//               from the mask images of Letort et al. 2022 (Zenodo 10.5281/zenodo.7152850, CC BY 4.0) with
//               tools/acts/c6-zona-ratio.py; only this ratio is used, no outline or image is shipped. Inner radius 58.1 um.
//  perivitelline (subzonal) space  "accentuated"; the polar bodies lie in it   ORM87 stage 2 (pdf 26-30); specimens 8698, 8794
//  polar bodies two, from the 2-cell specimen 8698 on ("two polar bodies"); 8794 (day 4) two; 8452 (day 5) two  note 18 s2d, s3
//  2 cells      8698, in the tube, 1.5-2.5 d: two cells, "upper smaller" (drawn a little unequal), fresh 178.5 um, fixed
//               122 x 88                                                                         note 18 s2d table
//  3 cells      about an hour in the dish medians (t2 -> t3 11.5 h, t3 -> t4 1.0 h)              c6 header; note 20 s2b
//  4 cells      39.3 h; 5 cells 12.0 h later; 8 cells 56.8 h; (6 and 7: between, interpolated)   note 20 s2b
//  8-12 cells   8904, in the uterine cavity, 3 d, 12 cells: "one large central blastomere presumably embryonic, 11
//               smaller peripheral", spherical in a clear shell, fresh 172.8 um                  note 18 s2d (HRA)
//  compaction   begins "at the 12- to 14-cell stage over 6 to 10 hours", at least one cell already inside; inner cells
//               "do not return to an outer location"; complete at 93.8 h (80.6-110.3)            note 38 s10 (DOM23); note 20 s2b
//               cells flatten against each other, outlines melt; hence the cells here: rounded with gaps, then pressed
//  cavity       first light-microscope cavity from "coalescing intercellular spaces at about 32 cells", eccentric (8794:
//               58 cells, 53 trophoblastic, 5 inner, cavity 43 x 15 x 42 um, "just forming", fixed; whole 101 x 73 fixed)
//                                                                                                note 18 s3 stage 3; s2d
//  blastocyst   8663: 107 cells, 99 trophoblastic (69 mural, 30 polar), 8 inner (epiblast, hypoblast, one presumed
//               germ cell), cavity 54 x 56 x 71 um, ICM 36 x 40 x 27, wall 8-18 um, "pebbly" wall, no shell, fresh 153 x 115
//               (fixed 91 x 83); proportions used: ICM about 0.4 of the whole's diameter, cavity 0.65-0.78  note 18 s2d, s3
//               dish day 5: 58 cells, 38 trophectoderm, 20 inner (day 6: 40 / 42)               note 38 s10 (HAR89)
//               polar trophectoderm over the inner mass thicker; mural thin                      ORM87 stage 3 (dorsoventrality)
//  expansion    the cavity expands and the shell is stretched thin; shell may be present or absent in stage 3  ORM87 stage 3
//  hatching     in a dish: day 5 still hatching, hatched with an empty shell by day 6; through a crack, narrowing where it
//               passes (hour-glass); one film 7 h 25 min; not seen in a woman                  note 38 s9; note 29 s9; note 20 s7b
//
// PART B - the implanted conceptus, days 7 to 13, a section across the middle, the embryonic pole toward the wall
// (the picture's wall is below), the lumen above. Standing: `specimen` (written descriptions of the preserved
// specimens of Hertig and Rock and the Carnegie collection, not traced); `invented` where no source.
//  sizes        overall, cavity, trophoblast, disc, amniotic cavity, exocoelom: table in note 18 s2d / note 31 s2a
//               (mm; fixed; one specimen per row; three dimensions where given). Ratios cavity / overall computed from
//               those rows: long side .66 (7 d) .55 (8) .43 (9) .47 (11) .58 (12) .70 (13); thickness .30 .44 .40 .47 .65 .70
//  7 d  (5a)    8225, 8020: solid trophoblast disc at the implantation pole, thickest 0.086-0.090, "dark syncytium at the
//               centre of the implantation pole", thin unchanged wall at the abembryonic pole exposed to the lumen; cavity
//               collapsed, flat; disc 0.078-0.092 wide, 0.036-0.044 thick; tiny amniotic cleft (0.054-0.06 wide, 0.003-0.006
//               thick); no exocoelom; surface epithelium eroded, stroma barely entered                     note 18 s2d, s3 stage 5a
//  8 d  (5a)    8155: nearly complete nidation, solid but "festooned" trophoblast; disc dorsally concave, 0.05 x 0.03;
//               amniotic primordium, cavity but no amnioblasts; a few mesoblasts in the cavity; surface "inconspicuous,
//               slightly raised"; interstitial, abembryonic pole nearly flush with the epithelium         note 18 s2d, s3
//  9 d  (5b)    8215, 8171, 8004: lacunae in the syncytium, mostly coalesced, in continuity at several points with dilated
//               sinusoids (an empty maternal blood space in 8171), few blood cells ("an ooze"), plasma; cytotrophoblast
//               clumps project into the syncytium; amniotic cavity smaller than the vesicle, almost closed; primary
//               umbilical vesicle (exocoelom 0.023-0.043) first seen; predecidual reaction, conceptus imperfectly covered by
//               epithelium, lymphocytes round 8171                                                       note 18 s3 stage 5b
//  10 d         no human specimen                                                                          note 18 s2d; note 38 s12
//  11 d (5c)    7699: chorion 0.713 x 1.026, cavity 0.336 x 0.48, trophoblast 0.064-0.153, amniotic 0.099 wide, exocoelom
//               0.168 x 0.246, "coagulum from the surface defect communicates with lacunar blood"; epithelium proliferating
//               to repair the defect; primordia of villi; disc 0.14                                      note 18 s2d
//  12 d (5c)    7700: exocoelom at maximum (0.41 x 0.47) inside a cavity 0.55 x 0.50; filmy trabeculae of extraembryonic
//               mesoblast; lacunar blood a discontinuous red circle about 1 mm across; syncytium about 3/4 of the shell,
//               "spongy", labyrinthine lacunae; cytotrophoblastic columns and mesoblastic crests; coagulum over a defect
//               not fully healed (7950, 8558); disc 0.165-0.22 wide, 0.045-0.08 thick; condensed mesoblast on one side
//               (8330); the hypoblast and the primary vesicle ("exocoelomic membrane")                   note 18 s2d, s3 5c
//  13 d (6a)    8672 (1.08 x 1.14, cavity 0.79 x 0.80, disc 0.203 x 0.07), 8360 (1.0 x 1.47, "smooth dome-shaped
//               elevation", secondary vesicle single-layered 0.13 x 0.22), 7801: small double-layered secondary yolk sac
//               0.11-0.24 below the disc; remnants of the exocoelomic membrane (cysts) in the chorionic cavity; villi at the
//               abembryonic pole; blood-filled gland at the base; "Schlusscoagulum" at the abembryonic pole; connecting stalk
//               joins the amnion/disc end to the chorion; first blood vessels in the mesoblast         note 18 s2d, s3 stage 6; note 31 s2a
//  disputed     origin of the amnion (delamination from the cytotrophoblast, Hertig; opening inside the epiblast, Luckett,
//               Enders; in a dish the second), of the extraembryonic mesoblast, and of the primary yolk sac membrane; the
//               change from primary to secondary yolk sac ("blows up", pinches off, dehisces)             note 18 s3 "Disputed"; note 20 s6e
//  cells        in a dish (to day 13): epiblast and hypoblast separate day 7-8 (about 20 and 50 cells); pro-amniotic cavity
//               day 8-9; syncytium with lacunae from day 8, without any maternal vessel; amnion and bilaminar disc day 10-11;
//               yolk-sac cavity lined by hypoblast day 11; lacunae and cytotrophoblast columns from 12 d; amniotic and
//               yolk-sac cavities beside the disc, extraembryonic mesoderm over the yolk sac at 14 d   note 20 s6c, s7c
//  lining       the glands are straight, parallel, unbranched tubes in the upper (shed) layer, a horizontal net at the base;
//               glands "reach the myometrium"; pinopodes 5-10 um; surface epithelium columnar; capillaries dilated, nearly
//               empty at 7-8 d; spiral arteries: no number, size or spacing in the sources; decidual reaction begins in stage 5
//               (predecidual cells round, enlarged; uterine NK cells gather round arteries, glands and the conceptus);
//               decidua 3-12 mm at the site at stage 6; closing plug / operculum (Verschlusspfropf)    note 38 s2b, s2c, s4; note 18 s3
//
// Public-domain plates looked at: none (no web access used; written descriptions and figure legends only).
//
// WHAT WE MADE UP (kept in step with the `invented` arrays of c6 and c7): the number of drawn cells at each moment and
// the arrangement in the section (equal-spread points, cut as a Voronoi mosaic), the look of a nucleus, the exact
// outline of every cell; the way compaction is drawn; the thinning of the shell and how much; the cavity forming from
// small spaces (the sources say "coalescing spaces"); the size of the ICM and cavity from one fixed specimen; the number,
// place and shape of the lacunae, cells of the epiblast and hypoblast, mesoblast web, villi and cysts; the shape of
// the conceptus between specimens; where the connecting stalk sits; the plug; the decidual cells, vessels and glands.

import { tr } from '../i18n/i18n.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { ZONA_R } from './figures.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const hash = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

export const ZONA_OUT = ZONA_R; // 74.5 um (egg 55 + shell 19.5 in figures.js)
export const ZONA_TH = 0.11 * 2 * ZONA_R; // 16.4 um: Letort ratio on this outer diameter
export const ZONA_IN = ZONA_OUT - ZONA_TH; // 58.1 um
const GAP = 2.5; // the perivitelline space while the cells cleave

// ------------------------------------------------------------------ small geometry
function discPoly(cx, cy, r, n = 36, a0 = 0) {
  const p = [];
  for (let i = 0; i < n; i++) { const a = a0 + (i / n) * TAU; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return p;
}
// keep the side of the line n.p <= c
function clipHalf(poly, nx, ny, c) {
  const out = [];
  const m = poly.length;
  for (let i = 0; i < m; i++) {
    const a = poly[i], b = poly[(i + 1) % m];
    const da = nx * a[0] + ny * a[1] - c, db = nx * b[0] + ny * b[1] - c;
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}
// Sutherland-Hodgman against a convex clip polygon (counter-clockwise or clockwise, either)
function clipConvex(subject, clip) {
  let area = 0;
  for (let i = 0; i < clip.length; i++) { const a = clip[i], b = clip[(i + 1) % clip.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const sgn = area >= 0 ? 1 : -1;
  let out = subject;
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i], b = clip[(i + 1) % clip.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    // inside = left of the edge for ccw (cross >= 0)
    const nx = ey * sgn, ny = -ex * sgn; // outward normal
    out = clipHalf(out, nx, ny, nx * a[0] + ny * a[1]);
  }
  return out;
}
// Voronoi mosaic of `seeds` inside the convex polygon `region`, every shared edge pulled back by gap/2
function voronoi(seeds, region, gap = 0) {
  return seeds.map((s, i) => {
    let poly = region;
    for (let j = 0; j < seeds.length && poly.length; j++) {
      if (j === i) continue;
      const nx = seeds[j][0] - s[0], ny = seeds[j][1] - s[1];
      const len = Math.hypot(nx, ny) || 1;
      const c = nx * (s[0] + seeds[j][0]) / 2 + ny * (s[1] + seeds[j][1]) / 2 - (gap / 2) * len;
      poly = clipHalf(poly, nx, ny, c);
    }
    return poly;
  });
}
function polyCentroid(p) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++) {
    const q = p[i], r = p[(i + 1) % p.length];
    const f = q[0] * r[1] - r[0] * q[1];
    a += f; cx += (q[0] + r[0]) * f; cy += (q[1] + r[1]) * f;
  }
  if (Math.abs(a) < 1e-6) { const m = p.length || 1; return { c: [p.reduce((s, q) => s + q[0], 0) / m, p.reduce((s, q) => s + q[1], 0) / m], area: 0 }; }
  return { c: [cx / (3 * a), cy / (3 * a)], area: Math.abs(a / 2) };
}
// corner-cutting (Chaikin) on a closed polygon: rounds the sharp corners of a mosaic cell, keeps its gaps
function chaikin(p, it = 2) {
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
const rotP = (p, c, s, x, y) => [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c];

// farthest-point seeds inside a convex polygon, then two Lloyd steps (deterministic)
function spreadSeeds(region, n) {
  const xs = region.map((p) => p[0]), ys = region.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const cand = [];
  const step = Math.max(1.5, Math.max(x1 - x0, y1 - y0) / 28);
  for (let x = x0; x <= x1; x += step) for (let y = y0; y <= y1; y += step) {
    // inside test by clipping a point: use winding via cross products
    let inside = true, area = 0;
    for (let i = 0; i < region.length; i++) { const a = region[i], b = region[(i + 1) % region.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const sg = area >= 0 ? 1 : -1;
    for (let i = 0; i < region.length && inside; i++) {
      const a = region[i], b = region[(i + 1) % region.length];
      if (((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) * sg < 0) inside = false;
    }
    if (inside) cand.push([x, y]);
  }
  if (!cand.length) return [polyCentroid(region).c];
  const cen = polyCentroid(region).c;
  let first = cand[0], bd = Infinity;
  for (const c of cand) { const d = Math.hypot(c[0] - cen[0], c[1] - cen[1]); if (d < bd) { bd = d; first = c; } }
  const seeds = [first];
  while (seeds.length < n && seeds.length < cand.length) {
    let best = null, bm = -1;
    for (const c of cand) {
      let m = Infinity;
      for (const s of seeds) m = Math.min(m, Math.hypot(c[0] - s[0], c[1] - s[1]));
      if (m > bm) { bm = m; best = c; }
    }
    seeds.push(best);
  }
  let cur = seeds;
  for (let it = 0; it < 2; it++) {
    const cells = voronoi(cur, region, 0);
    cur = cells.map((cell, i) => (cell.length > 2 ? polyCentroid(cell).c : cur[i]));
  }
  return cur;
}

// ------------------------------------------------------------------ micro marks (one path each, not the hand)
const markColor = (standing) => (standing === 'dish' || standing === 'woman' ? PALETTE.ink : PALETTE.graphite);
function nucleus(g, x, y, rx, ry, ang, st, a = 1, fill = PALETTE.clay) {
  g.save();
  g.beginPath(); g.ellipse(x, y, rx, ry, ang, 0, TAU);
  g.globalAlpha = 0.34 * a; g.fillStyle = fill; g.fill();
  g.globalAlpha = 0.5 * a; g.lineWidth = Math.max(0.5 / (g.__sc || 1), 0.4); g.strokeStyle = markColor(st); g.stroke();
  g.restore();
}

// many nuclei in one go (one fill, one stroke): [[x, y, rx, ry, angle], ...]
function nuclei(g, list, st, a = 1, fill = PALETTE.clay) {
  if (!list.length) return;
  g.save();
  g.beginPath();
  for (const n of list) { g.moveTo(n[0] + n[2] * Math.cos(n[4] || 0), n[1] + n[2] * Math.sin(n[4] || 0)); g.ellipse(n[0], n[1], n[2], n[3], n[4] || 0, 0, TAU); }
  g.globalAlpha = 0.34 * a; g.fillStyle = fill; g.fill();
  g.globalAlpha = 0.5 * a; g.lineWidth = Math.max(0.5 / (g.__sc || 1), 0.4); g.strokeStyle = markColor(st); g.stroke();
  g.restore();
}

// ================================================================== PART A: cleavage to hatching
const seedCache = new Map();
// seed points of n cells in a disc of radius R (the section), unrotated; n_in cells inside, the others in a ring
function cleavageSeeds(n, R) {
  const k = n + '|' + R.toFixed(1);
  if (seedCache.has(k)) return seedCache.get(k);
  const nIn = n <= 4 ? 0 : n <= 11 ? 1 : n <= 15 ? 2 : 3;
  const nRing = n - nIn;
  const rho = n === 2 ? 0.5 * R : nIn ? 0.66 * R : n === 3 ? 0.56 * R : n === 4 ? 0.5 * R : 0.62 * R;
  const pts = [];
  for (let i = 0; i < nRing; i++) {
    const a = (i / nRing) * TAU + (n === 3 ? Math.PI / 2 : 0);
    const j = n <= 4 ? 0 : 1;
    pts.push([Math.cos(a) * rho * (1 + 0.07 * j * (hash(i, n) - 0.5)), Math.sin(a) * rho * (1 + 0.07 * j * (hash(i, n + 9) - 0.5))]);
  }
  if (n === 2) { pts[0][0] += 3; pts[1][0] += 3; } // "upper smaller": the furrow lies a little off
  for (let i = 0; i < nIn; i++) {
    const a = (i / Math.max(nIn, 1)) * TAU + 0.6;
    const r = nIn === 1 ? 0 : 0.17 * R * (nIn === 2 ? 1 : 1.3);
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  seedCache.set(k, pts);
  return pts;
}

const iseed = (R, n) => spreadSeeds(discPoly(0, 0, R, 24), n);
const icmCache = new Map();
// the inner cell mass: a disc of radius rI whose centre is dI from the middle toward the pole (pole = +x here)
function icmCells(Rin, rI, dI, n, gap) {
  const k = [Rin, rI, dI, n, gap].map((v) => v.toFixed(1)).join('|');
  if (icmCache.has(k)) return icmCache.get(k);
  const region = clipConvex(discPoly(0, 0, Rin, 40), discPoly(dI, 0, rI, 40));
  const seeds = spreadSeeds(region, n);
  const cells = voronoi(seeds, region, gap);
  const out = { region, cells };
  if (icmCache.size > 80) icmCache.clear();
  icmCache.set(k, out);
  return out;
}

/**
 * drawEarlyConceptus(env, o): the egg, the cleaving cells, the compacting morula, the cavity forming, the blastocyst
 * (outer cells with nuclei, the inner cell mass, thinning shell) and the hatching one, in one drawing that goes
 * through them by numbers.
 *   x, y        centre, micrometres
 *   cells       1..16: the cell count of a cleaving egg (1 = the egg)
 *   compact     0..1: how far the cells have pressed together
 *   cavity      0 (none) .. 1 (the full blastocyst); between: the cavity forming from small spaces, off to one side
 *   expand      0..1: the blastocyst expanding and the shell thinning (with cavity = 1)
 *   hatch       0..1 -> the shell opens and the blastocyst comes out (as figures2: 0 = cracked, 1 = nearly out)
 *   hatchAngle  radians, where the shell opens; icmAngle where the inner mass lies; rot turns the cell pattern
 *   standing    'dish' (default) | 'invented' | 'unseen' ... the hand of the cells and shell
 *   labels      {main, fine}: alphas 0..1 of the plain-words labels with leader lines (screen size, always the same)
 *   key, tag, washAlpha   as figures2
 * Returns the points a scene may point at (all centre-relative; shell and polar bodies in world units).
 */
export function drawEarlyConceptus(env, o = {}) {
  const h = env.hand, g = h.ctx;
  const sc = env.view.scale || 1;
  g.__sc = sc;
  const { x, y } = o;
  const key = (n) => (o.key ?? 'ec') + '.' + n;
  const st = o.standing ?? 'dish';
  const wa = o.washAlpha ?? 1;
  const rot = o.rot ?? 0.35;
  const cavity = o.cavity ?? 0;
  const ex = clamp01(o.expand ?? 0);
  const hatching = o.hatch != null;
  const ha = o.hatchAngle ?? -0.6;
  const mk = markColor(st);
  const out = { cells: [], nuclei: [], polar: [], te: [], icm: null, cavity: null };

  // ---- the shell: thick ring; it thins as the blastocyst expands (how much is ours)
  const zin = hatching ? ZONA_IN + 3 : ZONA_IN + 7 * ex * smoothstep(0, 1, cavity);
  const zoutR = ZONA_OUT;
  const noShell = o.shell === false; // the child out of its shell (c7, the body's free days)
  if (noShell) {
    // no shell
  } else if (!hatching) {
    h.blob(x, y, zoutR, zoutR, { key: key('zona'), standing: st, wash: PALETTE.cream, washAlpha: 0.3 * wa, irregular: 0.012, n: 20, tag: o.tag, tagSize: 12 });
    h.blob(x, y, zin, zin, { key: key('zin'), standing: st, wash: '#fbf5e6', washAlpha: 0.6 * wa, edge: false, irregular: 0.008, n: 18, tag: false });
    // the shell's fibres: short radial ticks, one path
    g.save(); g.beginPath();
    for (let i = 0; i < 64; i++) { const a = (i / 64) * TAU + hash(i, 3) * 0.05, r0 = zin + 1.2, r1 = zoutR - 1.2 - hash(i, 5) * 3; g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); }
    g.globalAlpha = 0.16; g.lineWidth = 0.7 / sc; g.strokeStyle = mk; g.stroke(); g.restore();
  } else {
    const open = lerp(0.32, 0.75, clamp01(o.hatch));
    const N = 22, pts = [];
    const zi = zoutR - ZONA_TH * 0.75;
    for (let i = 0; i <= N; i++) { const a = ha + open + (i / N) * (TAU - 2 * open); pts.push([x + Math.cos(a) * zoutR, y + Math.sin(a) * zoutR]); }
    for (let i = N; i >= 0; i--) { const a = ha + open + (i / N) * (TAU - 2 * open); pts.push([x + Math.cos(a) * zi, y + Math.sin(a) * zi]); }
    h.contour(pts, { key: key('zonaC'), standing: st, wash: PALETTE.cream, washAlpha: 0.3 * wa, tag: o.tag, tagSide: 'left', tagSize: 12 });
  }

  const polar = (rc) => {
    if (noShell) return;
    // the two polar bodies in the space between the cells and the shell (from the 2-cell stage on)
    const a = rot + 2.2;
    [-1, 1].forEach((s, i) => {
      const aa = a + s * 0.1, rr = rc + 4.2 + (i ? 0.6 : 0);
      const px = x + Math.cos(aa) * rr, py = y + Math.sin(aa) * rr;
      const pts = [];
      for (let j = 0; j < 12; j++) { const t = (j / 12) * TAU; pts.push(rotP([Math.cos(t) * 3.6, Math.sin(t) * 2.7], Math.cos(aa + Math.PI / 2), Math.sin(aa + Math.PI / 2), px, py)); }
      h.contour(pts, { key: key('pb' + i), standing: st, wash: PALETTE.apricot, washAlpha: 0.38 * wa, tag: false, weight: 0.8 });
      out.polar.push([px, py]);
    });
  };

  if (cavity <= 0) {
    // ----------------------------------------------------------- cleaving, compacting
    const n = Math.max(1, Math.round(o.cells ?? 2));
    const Rc = ZONA_IN - GAP;
    const comp = clamp01(o.compact ?? (n >= 8 ? 0.3 : 0));
    if (n === 1) {
      h.blob(x, y, Rc, Rc, { key: key('egg'), standing: st, wash: PALETTE.apricot, washAlpha: 0.34 * wa, irregular: 0.012, n: 18, tag: false });
      g.save(); g.beginPath();
      for (let i = 0; i < 70; i++) { const a = hash(i, 1) * TAU, r = Math.sqrt(hash(i, 2)) * (Rc - 4); g.moveTo(x + Math.cos(a) * r + 0.7, y + Math.sin(a) * r); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 0.7, 0, TAU); }
      g.globalAlpha = 0.28; g.fillStyle = mk; g.fill(); g.restore();
      polar(Rc);
      out.cells.push({ c: [x, y], r: Rc });
    } else {
      const seeds = cleavageSeeds(n, Rc);
      const region = discPoly(0, 0, Rc, 44);
      const gapC = lerp(n <= 4 ? 4.2 : n <= 7 ? 3.0 : 2.6, 0.7, comp);
      const polys = voronoi(seeds, region, gapC);
      const cs = Math.cos(rot), sn = Math.sin(rot);
      polys.forEach((poly, i) => {
        if (poly.length < 3) return;
        const P0 = poly.map((p) => rotP(p, cs, sn, x, y));
        const { c, area } = polyCentroid(P0);
        const P = comp > 0.75 ? P0 : chaikin(P0, comp > 0.3 ? 1 : 2);
        // the cell pulls into a rounded shape: corners of the mosaic are rounded by the hand's spline
        h.contour(P, { key: key('c' + n + '_' + i), standing: st, wash: PALETTE.apricot, washAlpha: (0.3 + 0.08 * comp) * wa, tag: false, weight: lerp(1, 0.75, comp), alpha: lerp(1, 0.78, comp) });
        const rn = clamp01(Math.sqrt(area / Math.PI) / 40) * 0.0 + Math.min(11, Math.max(4, Math.sqrt(area / Math.PI) * 0.34));
        nucleus(g, c[0], c[1], rn, rn * 0.92, 0, st, wa);
        g.save(); g.beginPath(); g.arc(c[0] + rn * 0.25, c[1] - rn * 0.2, Math.max(0.9, rn * 0.2), 0, TAU); g.globalAlpha = 0.55; g.fillStyle = mk; g.fill(); g.restore();
        out.cells.push({ c, r: Math.sqrt(area / Math.PI) });
        out.nuclei.push([c[0], c[1], rn]);
      });
      if (n >= 3) polar(Rc);
      else polar(Rc);
    }
    out.R = Rc;
    drawEarlyLabels(env, o, out, { x, y, st, n, cavity: 0 });
    return out;
  }

  // ------------------------------------------------------------- cavity forming, blastocyst, hatching
  const f = clamp01(cavity);
  const EL = o.ellipse; // {a, b}: a flattened blastocyst lying on a wall
  const Rb = EL ? Math.sqrt(EL.a * EL.b) : hatching ? lerp(ZONA_IN - 1.2, ZONA_IN + 4.5, 0.6) : lerp(ZONA_IN - 1.5, zin - 0.8, ex);
  const bulge = hatching ? clamp01(o.hatch) : 0;
  const rAt = (a) => (EL ? (EL.a * EL.b) / Math.hypot(EL.b * Math.cos(a), EL.a * Math.sin(a)) : Rb);
  const sig = 0.62;
  const NO = 64;
  const outer = [];
  for (let i = 0; i < NO; i++) {
    const a = (i / NO) * TAU;
    const d = Math.atan2(Math.sin(a - ha), Math.cos(a - ha));
    const bl = bulge * (Rb * 0.95) * Math.exp(-(d * d) / (2 * sig * sig));
    const wst = bulge * 0.16 * Rb * Math.exp(-((Math.abs(d) - 0.62) * (Math.abs(d) - 0.62)) / 0.03);
    outer.push([x + Math.cos(a) * (rAt(a) + bl - wst), y + Math.sin(a) * (rAt(a) + bl - wst)]);
  }
  const pole = o.icmAngle ?? (hatching ? ha + Math.PI : rot - 0.4);
  const wallBase = lerp(11, 7, ex) * lerp(1.15, 1, f); // flatter as it expands (ours)
  // wall thickness: thicker over the inner cell mass (polar trophectoderm), thin elsewhere
  const wallAt = (a) => { const d = Math.atan2(Math.sin(a - pole), Math.cos(a - pole)); return wallBase * (1 + 0.5 * Math.exp(-(d * d) / (2 * 0.45 * 0.45))) * (1 - 0.15 * f * 0); };
  const inner = outer.map((p, i) => {
    const a = (i / NO) * TAU;
    const dx = p[0] - x, dy = p[1] - y, r = Math.hypot(dx, dy) || 1;
    const t = wallAt(a);
    return [x + (dx / r) * (r - t), y + (dy / r) * (r - t)];
  });
  // radius of the inside at the pole: the inner cell mass is sized and set against it
  const kp = Math.round((((pole % TAU) + TAU) % TAU) / TAU * NO) % NO;
  const Rin = Math.hypot(inner[kp][0] - x, inner[kp][1] - y);
  // outer cells: outline, the fluid, the cell boundaries and the flat nuclei
  h.contour(outer, { key: key('bl'), standing: st, wash: PALETTE.apricot, washAlpha: 0.2 * wa, tag: false, weight: 1 });
  h.contour(inner, { key: key('cav'), standing: st, wash: '#fbf5e6', washAlpha: 0.72 * wa, tag: false, weight: 0.8, alpha: 0.9 });
  const NT = 22;
  g.save();
  g.beginPath();
  const teN = [];
  for (let i = 0; i < NT; i++) {
    const k0 = Math.round(((i + hash(i, 4) * 0.2) / NT) * NO) % NO;
    const a = outer[k0], b = inner[k0];
    g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
    const k1 = Math.round(((i + 0.55) / NT) * NO) % NO, k2 = (k1 + 1) % NO;
    const p = [(outer[k1][0] + inner[k1][0]) / 2, (outer[k1][1] + inner[k1][1]) / 2];
    const q = [(outer[k2][0] + inner[k2][0]) / 2, (outer[k2][1] + inner[k2][1]) / 2];
    teN.push({ p, ang: Math.atan2(q[1] - p[1], q[0] - p[0]), t: Math.hypot(outer[k1][0] - inner[k1][0], outer[k1][1] - inner[k1][1]) });
  }
  g.globalAlpha = 0.5; g.lineWidth = 0.8 / sc; g.strokeStyle = mk; g.stroke();
  g.restore();
  nuclei(g, teN.map((c) => [c.p[0], c.p[1], Math.min(7, 5.2 + c.t * 0.12), Math.max(1.6, c.t * 0.28), c.ang]), st, wa);
  for (const c of teN) out.te.push(c.p);

  // the inner cell mass: a cap against the wall at the pole; at the start of the cavity it fills most of the inside
  const rI = lerp(1.18 * Rin, 0.41 * Rb, smoothstep(0, 1, f));
  const dI = lerp(0.1 * Rin, Rin - 0.5 * rI * 1.0, smoothstep(0, 1, f));
  const nI = 8;
  const icm = icmCells(Rin, rI, dI, nI, 1.6);
  const pc = Math.cos(pole), ps = Math.sin(pole);
  icm.cells.forEach((poly, i) => {
    if (poly.length < 3) return;
    const P0 = poly.map((p) => rotP(p, pc, ps, x, y));
    const { c, area } = polyCentroid(P0);
    const P = chaikin(P0, 2);
    h.contour(P, { key: key('icm' + i), standing: st, wash: PALETTE.clay, washAlpha: 0.36 * wa, tag: false, weight: 0.8, alpha: 0.95 });
    const rn = Math.min(7, Math.max(3.2, Math.sqrt(area / Math.PI) * 0.36));
    nucleus(g, c[0], c[1], rn, rn * 0.9, 0, st, wa, PALETTE.clay);
    out.nuclei.push([c[0], c[1], rn]);
  });
  // the small spaces that run together into the cavity (while it forms)
  if (f < 0.55) {
    const sp = 1 - f / 0.55;
    g.save();
    for (let i = 0; i < 5; i++) {
      const a = pole + Math.PI * (0.55 + 0.9 * hash(i, 11)), r = Rin * (0.25 + 0.5 * hash(i, 12));
      const cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r;
      g.beginPath(); g.ellipse(cx, cy, 2.2 + 3.5 * (1 - sp * 0.7), 2 + 2.8 * (1 - sp * 0.7), hash(i, 13) * 3, 0, TAU);
      g.globalAlpha = 0.85 * sp; g.fillStyle = '#fbf5e6'; g.fill();
      g.globalAlpha = 0.5 * sp; g.lineWidth = 0.7 / sc; g.strokeStyle = mk; g.stroke();
    }
    g.restore();
  }
  const icmC = rotP([dI * 0.92, 0], pc, ps, x, y);
  out.icm = { c: icmC, r: rI * 0.6 };
  out.cavity = { c: rotP([-Rin * 0.28, 0], pc, ps, x, y), r: Rin * 0.45 };
  out.R = Rb;
  out.pole = pole;
  if (!hatching && f >= 0.5) polar(Rb);
  drawEarlyLabels(env, o, out, { x, y, st, n: 0, cavity: f, hatching, pole, Rb });
  return out;
}

// plain-words labels with a leader line, always the same size on the screen; two columns (left and right of the shell),
// each anchor goes to the nearer column
function drawEarlyLabels(env, o, out, c) {
  const L = o.labels;
  if (!L || (L.main ?? 0) < 0.02) return;
  const h = env.hand, g = h.ctx, sc = env.view.scale || 1;
  const inv = (px) => px / sc;
  const main = L.main ?? 0, fine = L.fine ?? 0, sh = !!L.short;
  const { x, y } = c;
  const T = (long, short) => (sh ? short : long);
  const items = [];
  const rA = (a, r) => [x + Math.cos(a) * r, y + Math.sin(a) * r];
  items.push({ t: T(tr('the shell (zona)'), tr('shell')), p: rA(Math.PI * 0.2, ZONA_OUT - ZONA_TH / 2), a: main });
  if (c.cavity <= 0) {
    if (c.n >= 2) items.push({ t: T(tr('a cell'), tr('a cell')), p: out.cells[0].c, a: main });
    else items.push({ t: T(tr('the egg: one cell'), tr('the egg')), p: [x + 6, y - 14], a: main });
    if (out.polar.length) items.push({ t: T(tr('polar bodies'), tr('polar bodies')), p: out.polar[0], a: fine });
    if (out.nuclei.length) items.push({ t: T(tr('a nucleus'), tr('nucleus')), p: [out.nuclei[0][0], out.nuclei[0][1]], a: fine });
    if (c.n >= 8) items.push({ t: T(tr('an inner cell'), tr('inner cell')), p: out.cells[out.cells.length - 1].c, a: fine });
  } else {
    if (out.te.length) items.push({ t: T(tr('outer cells (the future placenta)'), tr('outer cells')), p: out.te[Math.round(out.te.length * 0.3)], a: main });
    if (out.icm) items.push({ t: T(tr('inner cell mass (the future body)'), tr('inner cells')), p: out.icm.c, a: main });
    items.push({ t: T(c.cavity < 0.95 ? tr('the cavity, forming') : tr('the cavity (fluid)'), tr('cavity')), p: out.cavity.c, a: main });
    if (out.polar.length) items.push({ t: T(tr('polar bodies'), tr('polar bodies')), p: out.polar[0], a: fine });
  }
  const rows = { '-1': 0, 1: 0 };
  g.save();
  for (const it of items) {
    const al = it.a;
    if (al < 0.02) continue;
    const side = it.p[0] < x - 4 ? -1 : 1;
    const row = rows[side]++;
    const lx = x + side * (ZONA_OUT + inv(sh ? 6 : 14));
    const ly = y + (side > 0 ? 0.9 + row : -1.0 + row) * inv(24);
    g.beginPath(); g.moveTo(it.p[0], it.p[1]); g.lineTo(lx - side * inv(3), ly - inv(4));
    g.globalAlpha = 0.5 * al; g.lineWidth = 0.9 / sc; g.strokeStyle = PALETTE.graphite; g.stroke();
    h.label(it.t, lx, ly, { key: 'el.' + it.t, size: sh ? 10 : 11, align: side > 0 ? 'left' : 'right', alpha: 0.9 * al });
  }
  g.restore();
}

// ================================================================== PART B: the implanted conceptus, days 7 to 13
const ease = (x) => x * x * (3 - 2 * x);
function keyed(D, K) {
  if (D <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) {
    if (D <= K[i][0]) { const a = K[i - 1], b = K[i]; return lerp(a[1], b[1], ease((D - a[0]) / (b[0] - a[0]))); }
  }
  return K[K.length - 1][1];
}
// every table: [day, value]; the line between two days is ours (eased); the values come from the specimens (header)
const T_RX = [[6, 0.83], [7, 0.66], [8, 0.55], [9, 0.43], [11, 0.47], [12, 0.58], [13, 0.7]]; // cavity / overall, long side
const T_RY = [[6, 0.83], [7, 0.55], [8, 0.55], [9, 0.45], [11, 0.5], [12, 0.65], [13, 0.7]]; // cavity / overall, thickness (7 and 8 d: the specimens' collapsed cavities, .30 and .44, are drawn open at .55: fixed specimens, living form ours)
const T_TW = [[6, 9], [7, 5], [8, 5], [9, 25], [11, 64], [12, 50], [13, 90]]; // wall at the abembryonic (lumen) pole, um
const T_AM = [[7, 6], [8, 20], [9, 18], [11, 24], [12, 25], [13, 55]]; // amniotic cavity thickness, um
const T_AW = [[7, 57], [8, 40], [9, 50], [11, 99], [12, 150], [13, 190]]; // amniotic cavity width
const T_DW = [[7, 100], [9, 100], [11, 170], [12, 190], [13, 220]]; // disc width
const T_DT = [[7, 40], [12, 45], [13, 50]]; // disc thickness
const T_YW = [[9, 70], [9.4, 75], [10, 130], [11, 250], [12, 440], [12.4, 380], [13, 200]]; // primary, then secondary yolk sac
const T_YH = [[9, 30], [9.4, 32], [10, 60], [11, 130], [12, 240], [12.4, 200], [13, 120]];

/**
 * implantGeometry(D, a, b): everything about the inside of the conceptus at day D, in micrometres, relative to the
 * centre of the outer ellipse (a, b are its semi-axes, which the scene sets from the specimens' overall sizes; y points
 * down, into the wall). Returns the cavity ellipse (cx 0, cy `cyc`, ac, bc), the layers and parts.
 */
export function implantGeometry(D, a, b) {
  const rx = keyed(D, T_RX), ry = keyed(D, T_RY), tw = keyed(D, T_TW);
  const ac = a * rx, bc = Math.min(b * ry, b - tw * 0.5);
  const cyc = -b + tw + bc; // the cavity sits toward the lumen: thin wall above, thick below
  const ct = Math.min(11, Math.max(3, (b - bc - tw) * 0.5 + 2)); // the single layer of cytotrophoblast
  const dw = keyed(D, T_DW), Td = keyed(D, T_DT);
  const am = keyed(D, T_AM), aw = keyed(D, T_AW);
  const lift = smoothstep(11.3, 13, D) * 45; // the disc hangs away from the wall on its stalk (ours)
  const epi = 0.66 * Td, hy = Math.max(5, 0.2 * Td);
  const wallY = (u) => cyc + bc * Math.sqrt(Math.max(0, 1 - (u / ac) * (u / ac)));
  const botY = (u) => wallY(u) - lift; // the floor on which the disc stack is built
  const stack = 0.8 + am + epi + hy; // from the floor to the top of the hypoblast at u = 0
  const hasYolk = D >= 9;
  const yw = hasYolk ? keyed(D, T_YW) : 0, yh = hasYolk ? keyed(D, T_YH) : 0;
  const yc = botY(0) - stack - yh / 2 + 2;
  return { D, a, b, ac, bc, cyc, tw, ct, dw, Td, am, aw, lift, epi, hy, wallY, botY, stack, yw, yh, yc, secondary: D >= 12.6, midA: ac + ct, midB: bc + ct };
}

const ellPts = (cx, cy, rx, ry, n = 40, a0 = 0) => {
  const p = [];
  for (let i = 0; i < n; i++) { const t = a0 + (i / n) * TAU; p.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); }
  return p;
};
// polygon between two curves y = lo(u) and y = hi(u) over u in [u0, u1]
function band(u0, u1, lo, hi, n = 16) {
  const up = [], dn = [];
  for (let i = 0; i <= n; i++) { const u = lerp(u0, u1, i / n); up.push([u, hi(u)]); dn.push([u, lo(u)]); }
  return up.concat(dn.reverse());
}
const lensProfile = (u, half, p = 0.6) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u) / half, 3)), p);


// ---- irregular spaces as cached paths (local coordinates of the child) -------------------------------------------
function blobPath(path, cx, cy, r, seed, elong, ang) {
  const n = 10, ph = hash(seed, 7) * TAU;
  const pts = [];
  for (let j = 0; j < n; j++) {
    const t = (j / n) * TAU;
    const f = (0.62 + 0.75 * hash(seed * 13 + j, 9)) * (1 + 0.15 * Math.sin(t * 2 + ph));
    const x = Math.cos(t) * r * f * elong, y = Math.sin(t) * r * f;
    pts.push([cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)]);
  }
  // closed smooth curve through midpoints
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  path.moveTo(m0[0], m0[1]);
  for (let j = 0; j < n; j++) { const m = mid(pts[j], pts[(j + 1) % n]); path.quadraticCurveTo(pts[j][0], pts[j][1], m[0], m[1]); }
  path.closePath();
}
const spaceCache = new Map();
function cached(map, key, make) {
  let v = map.get(key);
  if (!v) { if (map.size > 40) map.clear(); v = make(); map.set(key, v); }
  return v;
}
// lacunae: irregular, many sizes, joined into a network, most at the deep side and the embryonic pole
function lacunaeFor(D, a, b, G, bandPt, bandThick) {
  return cached(spaceCache, `L${Math.round(D * 10)}|${Math.round(a)}|${Math.round(b)}`, () => {
    const N = Math.round(lerp(10, 120, smoothstep(8.6, 12.2, D)));
    const grow = 0.75 + 0.6 * smoothstep(9, 12.2, D);
    const items = [];
    for (let i = 0; i < N * 6 && items.length < N; i++) {
      const t = hash(i, 41) * TAU;
      const wdeep = Math.pow(0.5 + 0.5 * Math.sin(t), 1.4);
      if (hash(i, 43) > 0.28 + 0.72 * wdeep) continue;
      const bt = bandThick(t);
      if (bt < 20) continue;
      const rho = 0.15 + 0.7 * hash(i, 42);
      const [x, y] = bandPt(t, rho);
      const r = Math.min(bt * 0.2, bt * (0.035 + 0.1 * Math.pow(hash(i, 44), 1.8)) * grow);
      const tang = Math.atan2(Math.cos(t) * G.midB, -Math.sin(t) * G.midA); // along the band
      items.push({ x, y, r, i, tang, el: 1 + 1.1 * hash(i, 45), red: hash(i, 46) < 0.58 && Math.sin(t) > -0.35 });
    }
    const pale = new Path2D(), red = new Path2D(), chan = new Path2D(), chanRed = new Path2D();
    const wch = [];
    for (const L of items) { blobPath(L.red ? red : pale, L.x, L.y, L.r, L.i, L.el, L.tang); }
    if (D >= 10.2) {
      for (const L of items) {
        let best = null, bd = 1e9;
        for (const M of items) { if (M === L) continue; const d = Math.hypot(M.x - L.x, M.y - L.y); if (d < bd) { bd = d; best = M; } }
        if (best && bd < (L.r + best.r) * (1.8 + 0.8 * smoothstep(10.5, 12.5, D))) {
          const p = (L.red && best.red) ? chanRed : chan;
          p.moveTo(L.x, L.y); p.lineTo(best.x, best.y);
          wch.push(Math.min(L.r, best.r) * 0.7);
        }
      }
    }
    return { pale, red, chan, chanRed, items, chW: wch.length ? wch.reduce((s, v) => s + v, 0) / wch.length : 3 };
  });
}
// extraembryonic mesoblast: a pale loose ground, spaces opening and running together, stellate cells
function mesoFor(D, G) {
  return cached(spaceCache, `M${Math.round(D * 10)}|${Math.round(G.ac)}|${Math.round(G.bc)}`, () => {
    const holes = new Path2D(), chan = new Path2D(), cells = new Path2D(), proc = new Path2D();
    const hs = [];
    const nh = Math.round(lerp(0, 34, smoothstep(9.2, 12.2, D)));
    const rs = lerp(5, 26, smoothstep(9.4, 12.4, D)) * (1 + 1.6 * smoothstep(12.2, 13, D));
    for (let i = 0; i < nh * 3 && hs.length < nh; i++) {
      const r = Math.sqrt(hash(i, 121)) * 0.92, t = hash(i, 122) * TAU;
      const x = Math.cos(t) * r * G.ac, y = G.cyc + Math.sin(t) * r * G.bc;
      const rad = rs * (0.4 + 1.1 * hash(i, 123) ** 1.5);
      hs.push({ x, y, r: rad, i });
      blobPath(holes, x, y, rad, i + 500, 1 + 0.9 * hash(i, 124), hash(i, 125) * Math.PI);
    }
    if (D >= 10.8) for (const L of hs) {
      let best = null, bd = 1e9;
      for (const M of hs) { if (M === L) continue; const d = Math.hypot(M.x - L.x, M.y - L.y); if (d < bd) { bd = d; best = M; } }
      if (best && bd < (L.r + best.r) * 2.2) { chan.moveTo(L.x, L.y); chan.lineTo(best.x, best.y); }
    }
    let nc = D < 9 ? 8 : 120;
    for (let i = 0; i < nc * 3 && nc > 0; i++) {
      const r = Math.sqrt(hash(i, 131)) * 0.96, t = hash(i, 132) * TAU;
      const x = Math.cos(t) * r * G.ac, y = G.cyc + Math.sin(t) * r * G.bc;
      if (D >= 9 && hs.some((H) => Math.hypot(H.x - x, H.y - y) < H.r * 1.25)) continue;
      cells.moveTo(x + 2, y); cells.arc(x, y, 2, 0, TAU);
      const np = 4 + Math.floor(hash(i, 133) * 3);
      for (let j = 0; j < np; j++) {
        const an = (j / np) * TAU + hash(i, 134 + j), len = 5 + 6 * hash(i, 140 + j);
        proc.moveTo(x, y);
        proc.quadraticCurveTo(x + Math.cos(an + 0.5) * len * 0.6, y + Math.sin(an + 0.5) * len * 0.6, x + Math.cos(an) * len, y + Math.sin(an) * len);
      }
      if (--nc <= 0 && D >= 9) break;
    }
    return { holes, chan, cells, proc, chW: rs * 0.5 };
  });
}

const blood0 = (a) => (a > 0.05 ? `rgb(${Math.round(245 - 38 * a)},${Math.round(220 - 84 * a)},${Math.round(205 - 90 * a)})` : '#f5dccd');
const webCache = { pts: null, edges: null };
function webPoints() {
  if (webCache.pts) return webCache;
  const pts = [];
  for (let i = 0; i < 260; i++) {
    const r = Math.sqrt(hash(i, 21)) * 0.96, t = hash(i, 22) * TAU;
    pts.push([r * Math.cos(t), r * Math.sin(t)]);
  }
  const edges = [];
  for (let i = 0; i < pts.length; i++) {
    const near = pts.map((q, j) => [j, Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])]).filter((e) => e[0] !== i && e[1] < 0.26).sort((p, q) => p[1] - q[1]).slice(0, 3);
    for (const [j] of near) if (j > i || !edges.some((e) => e[0] === j && e[1] === i)) edges.push([i, j]);
  }
  webCache.pts = pts; webCache.edges = edges;
  return webCache;
}

/**
 * drawImplanted(env, {cx, cy, a, b, D, A, key, tag, standing}): the conceptus from day 7 to 13, in the pencil of the
 * preserved specimens: the syncytium with its nuclei and spaces (lacunae, plasma and then blood), the single layer of
 * cytotrophoblast with its clumps and columns, the extraembryonic mesoblast as a web, the disc of epiblast and hypoblast
 * with the amniotic cavity under it, the primary yolk sac and the secondary one, the cysts, the connecting stalk and the
 * first villi. (cx, cy) are in the current coordinates (the scene's site); A is the fade. Returns nothing.
 */
export function drawImplanted(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale || 1;
  g.__sc = sc;
  const { D, a, b } = o;
  const A = o.A ?? 1;
  const st = o.standing ?? 'specimen';
  const mk = markColor(st);
  const G = implantGeometry(D, a, b);
  const k = (n) => (o.key ?? 'im') + '.' + n;
  const px = 1 / sc;
  g.save();
  g.translate(o.cx, o.cy);
  // ---- the ground, so that the lining does not show through
  g.save(); g.globalAlpha = 0.96 * A; g.fillStyle = PALETTE.paper; g.beginPath(); g.ellipse(0, 0, a * 0.96, b * 0.96, 0, 0, TAU); g.fill(); g.restore();

  // ---- the syncytium: outer ragged edge ("festooned"), a darker wash, many nuclei
  const fest = D < 9.5 ? 0.05 : 0.025;
  const outer = [];
  const NOUT = 56;
  for (let i = 0; i < NOUT; i++) {
    const t = (i / NOUT) * TAU;
    const f = 1 + fest * (0.8 * Math.sin(t * 5 + 1.3) + 0.5 * Math.sin(t * 9 + 0.4) + 0.4 * (hash(i, 31) - 0.5));
    outer.push([Math.cos(t) * a * f, Math.sin(t) * b * f]);
  }
  h.contour(outer, { key: k('outer'), standing: st, wash: PALETTE.clay, washAlpha: 0.3 * A, alpha: A, tag: o.tag ?? false, tagSide: 'left', weight: 1, layers: 1, edge: false });
  const mid = ellPts(0, G.cyc, G.midA, G.midB, 44);
  const cav = ellPts(0, G.cyc, G.ac, G.bc, 44);
  const bandPt = (t, r) => { // a point in the syncytium: t angle, r 0 = inner edge, 1 = outer edge
    const mx = Math.cos(t) * G.midA, my = G.cyc + Math.sin(t) * G.midB;
    const ox = Math.cos(t) * a, oy = Math.sin(t) * b;
    return [lerp(mx, ox, r), lerp(my, oy, r)];
  };
  const bandThick = (t) => { const p = bandPt(t, 0), q = bandPt(t, 1); return Math.hypot(p[0] - q[0], p[1] - q[1]); };

  // the lacunae (from day 8.4): irregular spaces in the syncytium that widen and run together; plasma first, then
  // the mother's blood in a broken ring, most of it at the deep side (all seeded; cached per tenth of a day)
  const lacA = smoothstep(8.4, 9.3, D);
  const bloodA = smoothstep(10.6, 11.4, D);
  const LC = lacA > 0.02 ? lacunaeFor(D, a, b, G, bandPt, bandThick) : null;
  if (LC) {
    g.save();
    g.lineJoin = 'round';
    const wch = Math.max(2, LC.chW);
    // outlines first (a little wider), then the fill over them, so that only the outer edge of the joined network shows
    g.globalAlpha = 0.7 * lacA * A; g.strokeStyle = PALETTE.graphite; g.lineWidth = 1.5 * px;
    g.stroke(LC.pale); g.stroke(LC.red);
    g.lineWidth = wch + 1.5 * px; g.stroke(LC.chan); g.stroke(LC.chanRed);
    g.globalAlpha = 0.95 * lacA * A; g.fillStyle = '#f5dccd'; g.strokeStyle = '#f5dccd';
    g.fill(LC.pale); g.lineWidth = wch; g.stroke(LC.chan);
    g.fillStyle = blood0(bloodA); g.strokeStyle = blood0(bloodA);
    g.fill(LC.red); g.stroke(LC.chanRed);
    g.restore();
  }
  // syncytial nuclei: scattered through the continuous mass between the spaces
  g.save();
  g.beginPath();
  for (let i = 0; i < 150; i++) {
    const t = hash(i, 51) * TAU, r = 0.1 + 0.8 * hash(i, 52);
    const [sx, sy] = bandPt(t, r);
    if (bandThick(t) < 10) continue;
    if (LC && LC.items.some((L) => Math.hypot(sx - L.x, sy - L.y) < L.r * 1.5)) continue;
    g.moveTo(sx + 2.1, sy); g.ellipse(sx, sy, 2.4, 1.8, hash(i, 53) * 3, 0, TAU);
  }
  g.globalAlpha = 0.6 * A; g.fillStyle = PALETTE.plum; g.fill();
  g.restore();


  // ---- the cytotrophoblast: one layer of pale cells inside the syncytium, with clumps and columns from day 9
  h.contour(mid, { key: k('mid'), standing: st, wash: PALETTE.cream, washAlpha: 0.4 * A, alpha: 0.9 * A, tag: false, weight: 0.7, layers: 1, edge: false });
  const clumpA = smoothstep(8.8, 9.6, D);
  const colA = smoothstep(11, 12.2, D);
  if (clumpA > 0.02) {
    const NC = D < 11 ? 4 : D < 12 ? 6 : 7;
    for (let i = 0; i < NC; i++) {
      const t = ((i + 0.5 + (hash(i, 61) - 0.5) * 0.9) / NC) * TAU;
      const bt = bandThick(t);
      if (bt < 30) continue;
      const len = bt * lerp(0.3, 0.55 + 0.4 * hash(i, 62), colA) + (Math.sin(t) < -0.3 ? 20 * villiAt(D) : 0);
      const w = lerp(7, 9 + 7 * hash(i, 63), colA);
      const bend = (hash(i, 64) - 0.5) * 0.5;
      const base = bandPt(t, 0), tip = bandPt(t + bend, len / bt);
      const mid2 = bandPt(t + bend * 0.5, len / bt * 0.5);
      const dx = tip[0] - base[0], dy = tip[1] - base[1], l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l, ny = dx / l;
      const pts = [[base[0] - nx * w * 0.6, base[1] - ny * w * 0.6], [mid2[0] - nx * w * 0.35, mid2[1] - ny * w * 0.35], [tip[0] - nx * w * 0.5, tip[1] - ny * w * 0.5], [tip[0] + dx * 0.06, tip[1] + dy * 0.06], [tip[0] + nx * w * 0.55, tip[1] + ny * w * 0.55], [mid2[0] + nx * w * 0.5, mid2[1] + ny * w * 0.5], [base[0] + nx * w * 0.6, base[1] + ny * w * 0.6]];
      h.contour(pts, { key: k('col' + i), standing: st, wash: PALETTE.cream, washAlpha: 0.7 * clumpA * A, alpha: 0.9 * clumpA * A, tag: false, weight: 0.7, layers: 1, edge: false });
    }
  }
  // the fluid inside, then the cavity's edge
  g.save(); g.globalAlpha = 0.94 * A; g.fillStyle = '#fbf5e6'; g.beginPath(); g.ellipse(0, G.cyc, G.ac, G.bc, 0, 0, TAU); g.fill(); g.restore();
  h.contour(cav, { key: k('cav'), standing: st, alpha: 0.9 * A, tag: false, weight: 0.8 });
  // cytotrophoblast: cell boundaries and nuclei in the layer between the two edges
  g.save();
  g.beginPath();
  const nct = Math.max(24, Math.round((TAU * (G.ac + G.bc) * 0.5) / Math.max(10, G.ct * 1.5)));
  const nucs = [];
  for (let i = 0; i < nct; i++) {
    const t = ((i + 0.3 * hash(i, 71)) / nct) * TAU;
    const p0 = [Math.cos(t) * G.ac, G.cyc + Math.sin(t) * G.bc], p1 = [Math.cos(t) * G.midA, G.cyc + Math.sin(t) * G.midB];
    g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]);
    const t2 = ((i + 0.65) / nct) * TAU;
    nucs.push([(Math.cos(t2) * (G.ac + G.ct * 0.5)), G.cyc + Math.sin(t2) * (G.bc + G.ct * 0.5), t2]);
  }
  g.globalAlpha = 0.4 * A; g.lineWidth = 0.7 * px; g.strokeStyle = mk; g.stroke();
  g.restore();
  nuclei(g, nucs.map((n) => [n[0], n[1], 3.2, Math.min(3.2, G.ct * 0.3), n[2] + Math.PI / 2]), st, A * 0.9, PALETTE.apricot);

  // ---- the extraembryonic mesoblast: a pale loose tissue with stellate cells, spaces opening in it and running
  // together into the chorionic cavity; thinning to a lining at day 12-13 (note 18 s3 stage 5: a few mesoblasts at 8 d,
  // a reticulum from 9 d, "filmy trabeculae" at 12 d)
  const groundA = smoothstep(8.8, 10, D) * (1 - 0.9 * smoothstep(12, 13, D));
  const webFade = 1 - 0.55 * smoothstep(12, 13, D);
  if (D >= 8.2) {
    const M = mesoFor(D, G);
    g.save();
    g.beginPath(); g.ellipse(0, G.cyc, G.ac - 1, G.bc - 1, 0, 0, TAU); g.clip();
    if (groundA > 0.02) { g.globalAlpha = 0.5 * groundA * A; g.fillStyle = '#f0dfbf'; g.beginPath(); g.ellipse(0, G.cyc, G.ac, G.bc, 0, 0, TAU); g.fill(); }
    if (D >= 9.2) {
      if (sc > 0.35) { g.globalAlpha = 0.5 * groundA * A; g.strokeStyle = PALETTE.graphite; g.lineWidth = 1.2 * px; g.stroke(M.holes); }
      g.globalAlpha = 0.97 * A; g.fillStyle = '#fbf5e6'; g.fill(M.holes); g.strokeStyle = '#fbf5e6'; g.lineWidth = M.chW; g.stroke(M.chan);
    }
    g.globalAlpha = 0.6 * A * webFade; g.fillStyle = mk; g.fill(M.cells);
    g.globalAlpha = 0.4 * A * webFade; g.strokeStyle = mk; g.lineWidth = 0.7 * px; g.stroke(M.proc);
    g.restore();
    // the floor under the disc and the first yolk sac are opaque, so the tissue lies round them, not through them
    g.save(); g.globalAlpha = 0.97 * A; g.fillStyle = '#fbf5e6';
    g.beginPath();
    const hw0 = G.dw / 2 + 12;
    g.moveTo(-hw0, G.botY(-hw0) + 1);
    for (let i = 0; i <= 12; i++) { const u = lerp(-hw0, hw0, i / 12); g.lineTo(u, G.botY(u) - G.stack - 5); }
    g.lineTo(hw0, G.botY(hw0) + 1); g.closePath(); g.fill();
    if (G.yw > 8) { g.beginPath(); g.ellipse(0, G.yc, G.yw / 2 + 2, G.yh / 2 + 2, 0, 0, TAU); g.fill(); }
    g.restore();
  }
  // the lining of mesoblast on the inside of the chorion (from day 11.5), thin line
  const linA = smoothstep(11.5, 13, D);
  if (linA > 0.02) {
    h.contour(ellPts(0, G.cyc, G.ac - 3.2, G.bc - 3.2, 40), { key: k('lin'), standing: st, alpha: 0.5 * linA * A, tag: false, weight: 0.6 });
  }

  // ---- the cysts of the broken primary sac (day 12.4 on), the yolk sac
  const cystA = smoothstep(12.2, 12.9, D);
  if (cystA > 0.02) {
    [[-0.5, -0.5, 17], [0.12, -0.7, 12], [0.55, -0.45, 9]].forEach(([fx, fy, r], i) => {
      h.blob(fx * G.ac, G.cyc + fy * G.bc, r, r * 0.9, { key: k('cyst' + i), standing: st, wash: PALETTE.ochre, washAlpha: 0.2 * cystA * A, alpha: 0.85 * cystA * A, tag: false, n: 9, irregular: 0.05, weight: 0.8 });
    });
  }
  if (G.yw > 8) {
    const ya = smoothstep(8.8, 9.4, D);
    const ypts = [];
    const N = 40;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * TAU;
      // flatter below, on the disc: the sac sits on the hypoblast
      const fl = Math.sin(t) > 0 ? 0.85 : 1;
      ypts.push([Math.cos(t) * G.yw / 2, G.yc + Math.sin(t) * (G.yh / 2) * fl + (Math.sin(t) > 0 ? (G.yh / 2) * (1 - fl) : 0)]);
    }
    h.contour(ypts, { key: k('yolk'), standing: st, wash: PALETTE.ochre, washAlpha: 0.2 * ya * A, alpha: 0.9 * ya * A, tag: false, weight: 0.9 });
    // flat lining cells
    g.save(); g.beginPath();
    const ny = Math.max(6, Math.round((TAU * (G.yw + G.yh) / 4) / 20));
    for (let i = 0; i < ny; i++) { const t = ((i + 0.5) / ny) * TAU; const x = Math.cos(t) * (G.yw / 2 - 2.2), y = G.yc + Math.sin(t) * (G.yh / 2 - 2.2); g.moveTo(x + 3.5, y); g.ellipse(x, y, 3.5, 1.2, t + Math.PI / 2, 0, TAU); }
    g.globalAlpha = 0.45 * ya * A; g.fillStyle = mk; g.fill(); g.restore();
  }

  // ---- the connecting stalk (from day 11.3): mesoblast joining the amnion's edge to the chorion; the disc hangs
  const stA = smoothstep(11.3, 12.4, D);
  if (stA > 0.02) {
    const u1 = G.aw * 0.5 * 0.9, ws = 64;
    const top = (u) => G.botY(u) - 0.8, wal = (u) => G.wallY(u);
    const sp = band(u1, u1 + ws, top, wal, 8);
    // wal is the lower edge in y-down terms: swap so the polygon is wall (large y) and roof (small y)
    h.contour(sp.map(([u, y]) => [u, y]), { key: k('stalk'), standing: st, wash: PALETTE.ochre, washAlpha: 0.28 * stA * A, alpha: 0.85 * stA * A, tag: false, weight: 0.8 });
    g.save(); g.beginPath();
    for (let i = 0; i < 18; i++) { const u = u1 + 6 + hash(i, 91) * (ws - 12), y0 = G.botY(u), y1 = G.wallY(u); const y = lerp(y0, y1, 0.15 + 0.7 * hash(i, 92)); g.moveTo(u + 1.7, y); g.arc(u, y, 1.7, 0, TAU); }
    g.globalAlpha = 0.5 * stA * A; g.fillStyle = mk; g.fill(); g.restore();
    // two filmy strands on the other side
    if (G.lift > 8) {
      g.save(); g.beginPath();
      for (const s of [-0.82, -0.55]) { const u = G.aw * 0.5 * s * 1.0; g.moveTo(u, G.botY(u) - 0.8); g.lineTo(u + (s < -0.7 ? -10 : 6), G.wallY(u + (s < -0.7 ? -10 : 6))); }
      g.globalAlpha = 0.4 * stA * A; g.lineWidth = 0.8 * px; g.strokeStyle = mk; g.stroke(); g.restore();
    }
  }

  // ---- the disc stack: the amniotic cavity on the floor, the epiblast, the hypoblast
  const dw = G.dw, Td = G.Td;
  const half = dw / 2;
  const floor0 = (u) => G.botY(u) - 0.8;
  const amH = (u) => (G.am > 0 && Math.abs(u) < G.aw / 2 ? G.am * lensProfile(u, G.aw / 2, 0.7) : 0);
  const amnA = smoothstep(6.8, 7.4, D);
  if (amnA > 0.02) {
    const amnBand = band(-G.aw / 2, G.aw / 2, (u) => floor0(u), (u) => floor0(u) - Math.max(2.2, amH(u)), 18);
    h.contour(amnBand, { key: k('amn'), standing: st, wash: '#fbf5e6', washAlpha: 0.75 * amnA * A, alpha: 0.9 * amnA * A, tag: false, weight: 0.75 });
    // the roof of squamous cells: flat nuclei along the floor of the cleft (from the day the cleft has cells)
    const rA = smoothstep(8.3, 9.2, D);
    if (rA > 0.02) {
      g.save(); g.beginPath();
      const nr = Math.max(3, Math.round(G.aw / 15));
      for (let i = 0; i < nr; i++) { const u = lerp(-G.aw / 2 + 6, G.aw / 2 - 6, (i + 0.5) / nr), y = floor0(u) + 1.2; g.moveTo(u + 3.2, y); g.ellipse(u, y, 3.2, 1.1, 0, 0, TAU); }
      g.globalAlpha = 0.5 * rA * amnA * A; g.fillStyle = mk; g.fill(); g.restore();
    }
  }
  const epiTop = (u) => floor0(u) - amH(u) - G.epi * lensProfile(u, half, 0.55);
  const epiBot = (u) => floor0(u) - amH(u);
  const epiBand = band(-half, half, epiBot, epiTop, 22);
  h.contour(epiBand, { key: k('epi'), standing: st, wash: PALETTE.clay, washAlpha: 0.5 * A, alpha: A, tag: false, weight: 0.9 });
  const hypTop = (u) => epiTop(u) - G.hy * lensProfile(u, half + 8, 0.5) - 0.8;
  const hypBand = band(-half - 8, half + 8, (u) => epiTop(u) - 0.8, hypTop, 22);
  h.contour(hypBand, { key: k('hyp'), standing: st, wash: PALETTE.sage, washAlpha: 0.42 * A, alpha: 0.9 * A, tag: false, weight: 0.75 });
  // cells: columnar epiblast (boundaries and nuclei), flat hypoblast
  g.save();
  g.beginPath();
  const ne = Math.max(5, Math.round(dw / 10));
  for (let i = 1; i < ne; i++) { const u = lerp(-half, half, i / ne); g.moveTo(u, epiBot(u)); g.lineTo(u, epiTop(u)); }
  g.globalAlpha = 0.4 * A; g.lineWidth = 0.7 * px; g.strokeStyle = mk; g.stroke();
  g.restore();
  { const L = []; for (let i = 0; i < ne; i++) { const u = lerp(-half, half, (i + 0.5) / ne); L.push([u, (epiBot(u) + epiTop(u)) / 2, 3.2, Math.max(1.4, (epiBot(u) - epiTop(u)) * 0.3), 0]); } nuclei(g, L, st, A * 0.9, PALETTE.plum); }
  const nh = Math.max(4, Math.round(dw / 15));
  g.save(); g.beginPath();
  for (let i = 0; i < nh; i++) { const u = lerp(-half, half, (i + 0.5) / nh), y = (epiTop(u) + hypTop(u)) / 2; g.moveTo(u + 4.2, y); g.ellipse(u, y, 4.2, 1.3, 0, 0, TAU); }
  g.globalAlpha = 0.5 * A; g.fillStyle = mk; g.fill(); g.restore();
  g.restore();
}

// the closing plug over the entry (fibrin, then the clot that communicates with the lacunar blood), on the top of the child
export function drawPlug(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale || 1;
  const { D, A } = o;
  const pa = smoothstep(7.6, 8.2, D) * (o.A ?? 1);
  if (pa < 0.02) return;
  const hw = keyed(D, [[8, 55], [10, 60], [12, 75], [13, 85]]), ph = keyed(D, [[8, 12], [10, 12], [12, 20], [13, 26]]);
  const x = o.x, y = o.y; // the top of the child
  const pts = [[x - hw, y + 3], [x - hw * 0.6, y - ph * 0.8], [x - hw * 0.15, y - ph], [x + hw * 0.4, y - ph * 0.9], [x + hw, y + 3], [x + hw * 0.5, y + ph * 0.4], [x - hw * 0.5, y + ph * 0.4]];
  const blood = smoothstep(10.6, 11.6, D);
  h.contour(pts, { key: 'plug.c', standing: o.standing ?? 'specimen', wash: blood > 0.3 ? PALETTE.brick : PALETTE.ochre, washAlpha: (0.2 + 0.2 * blood) * pa, alpha: pa, tag: false, weight: 0.9 });
  g.save(); g.beginPath();
  for (let i = 0; i < 14; i++) { const u = lerp(-hw * 0.8, hw * 0.8, (i + 0.5) / 14); g.moveTo(x + u, y + ph * 0.3); g.lineTo(x + u * 0.8 + (hash(i, 7) - 0.5) * 8, y - ph * 0.7); }
  g.globalAlpha = 0.35 * pa; g.lineWidth = 0.8 / sc; g.strokeStyle = markColor(o.standing ?? 'specimen'); g.stroke(); g.restore();
  // the surface cells creeping over it from both sides, never quite closing (day 9 on)
  const grow = smoothstep(9, 12.6, D) * 0.62;
  if (grow > 0.02) for (const sg of [-1, 1]) h.stroke([[x + sg * hw * 1.05, y + 2], [x + sg * hw * (1.05 - 0.9 * grow), y - ph * (0.5 + 0.2 * grow)]], { key: 'plug.e' + sg, standing: 'invented', alpha: 0.8 * pa, tag: false, weight: 1.1 });
  void A;
}

// the first villi: columns of cytotrophoblast pushing out through the syncytium into the lacunae, beginning at the lumen pole
export function villiAt(D) { return smoothstep(12.2, 13, D); }

// ================================================================== the lining around the child
export const EPI_W = 26; // width of a surface cell, um (ours; the sources say columnar)
export const EPI_H = 34;

/**
 * The surface layer of the lining along the line y = 0 (site coordinates), as columnar cells with a small dome each
 * (the "pinopodes", 5-10 um domes: note 38 s2c), boundaries and nuclei; gaps where a gland opens and where the child
 * (or its plug) lies. o: {x0, x1, gaps: [{x, w}], A, standing}. One path each, not the hand.
 */
export function drawEpithelium(env, o) {
  const g = env.hand.ctx, sc = env.view.scale || 1;
  const A = o.A ?? 1;
  if (A < 0.02) return;
  const px = 1 / sc;
  const i0 = Math.floor(o.x0 / EPI_W), i1 = Math.ceil(o.x1 / EPI_W);
  if (i1 - i0 > 400) return;
  const inGap = (x) => (o.gaps ?? []).some((q) => Math.abs(x - q.x) < q.w);
  g.save();
  g.setLineDash(sc > 0.1 ? [2.4 * px, 2.4 * px] : []);
  g.beginPath();
  const nuc = [];
  for (let i = i0; i < i1; i++) {
    const xc = (i + 0.5) * EPI_W, xl = i * EPI_W + 1.3, xr = (i + 1) * EPI_W - 1.3;
    if (inGap(xc)) continue;
    const dome = 3 + 2.5 * hash(i, 17);
    g.moveTo(xl, EPI_H); g.lineTo(xl, 0); g.quadraticCurveTo(xc, -dome * 2, xr, 0); g.lineTo(xr, EPI_H);
    nuc.push([xc, EPI_H * 0.62 + (hash(i, 18) - 0.5) * 4]);
  }
  g.globalAlpha = 0.6 * A; g.lineWidth = 0.9 * px; g.strokeStyle = PALETTE.graphite; g.stroke();
  g.setLineDash([]);
  g.beginPath();
  for (const [x, y] of nuc) { g.moveTo(x + 3.2, y); g.ellipse(x, y, 3.2, 6, 0, 0, TAU); }
  g.globalAlpha = 0.32 * A; g.fillStyle = PALETTE.clay; g.fill();
  // small widened capillaries just under the cells
  g.beginPath();
  for (let i = i0; i < i1; i += 5) { const x = (i + 2.5) * EPI_W; if (inGap(x)) continue; const r = 9 + 5 * hash(i, 19); g.moveTo(x - r, EPI_H + 16); g.bezierCurveTo(x - r, EPI_H + 4, x + r, EPI_H + 4, x + r, EPI_H + 16); }
  g.globalAlpha = 0.5 * A; g.lineWidth = 1.2 * px; g.strokeStyle = PALETTE.brick; g.stroke();
  g.restore();
}

const deciCache = [];
function deciCells() {
  if (deciCache.length) return deciCache;
  for (let i = 0; i < 90; i++) deciCache.push([hash(i, 101) * TAU, hash(i, 102), 8 + 5 * hash(i, 103)]);
  return deciCache;
}

/**
 * The decidual reaction round the site (from day 8): oedema (a faint wash), then round pale stromal cells with a clear
 * rim, spreading outward day by day (note 18 s2e: first seen in a 7-day specimen, "predecidual" at 9, spreading;
 * note 38 s4). Places and numbers are ours. o: {cx, cy, a, b, D, A}.
 */
export function drawDecidua(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale || 1;
  const { cx, cy, a, b, D } = o;
  const A = o.A ?? 1;
  const reach = lerp(40, 240, smoothstep(7.6, 12.5, D));
  const da = smoothstep(7.4, 8.6, D) * A;
  if (da < 0.02) return;
  g.save(); g.beginPath(); g.rect(-6000, 0, 12000, 6000); g.clip();
  // oedema
  h.blob(cx, cy + 12, a + reach * 0.55, b + reach * 0.6, { key: 'dec.w', standing: 'invented', wash: PALETTE.rose, washAlpha: 0.2 * da, alpha: 0.4 * da, tag: false, irregular: 0.05, n: 14, layers: 1, edge: false });
  g.beginPath();
  const cells = deciCells();
  const n = Math.round(90 * smoothstep(8.0, 11.5, D));
  for (let i = 0; i < n; i++) {
    const [t, r, rad] = cells[i];
    const rr = (1 + 0.15 + r * (reach / Math.min(a, b))) ;
    const x = cx + Math.cos(t) * (a + 4 + r * reach), y = cy + 12 + Math.sin(t) * (b + 4 + r * reach);
    void rr;
    if (y < 8) continue;
    g.moveTo(x + rad, y); g.arc(x, y, rad, 0, TAU);
    g.moveTo(x + rad * 0.3, y); g.arc(x, y, rad * 0.3, 0, TAU);
  }
  g.globalAlpha = 0.55 * da; g.lineWidth = 0.8 / sc; g.strokeStyle = PALETTE.graphite; g.setLineDash(sc > 0.1 ? [2 / sc, 2.4 / sc] : []); g.stroke();
  g.restore();
}

/**
 * A dilated vessel of the lining (a sinus) running under the child at a little distance, with branches to the spaces
 * of the outer layer from day 9 (note 18 s3 stage 5b: "in continuity at several points with dilated sinusoids";
 * capillaries dilated and nearly empty at 7-8 d). Shape and place are ours. o: {cx, cy, a, b, D, A}.
 */
export function drawVessels(env, o) {
  const h = env.hand, g = h.ctx;
  const { cx, cy, a, b, D } = o;
  const A = o.A ?? 1;
  if (D < 7) return;
  const va = smoothstep(7, 7.8, D) * A;
  const blood = smoothstep(9.2, 11, D);
  const gap = 55 + 20 * smoothstep(9, 12, D);
  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const ang = Math.PI * lerp(0.1, 0.9, i / 14);
    pts.push([cx - Math.cos(ang) * (a + gap), cy + 12 + Math.sin(ang) * (b + gap)]);
  }
  // a long tail to each side
  const y0 = pts[0][1], y1 = pts[pts.length - 1][1];
  pts.unshift([pts[0][0] - 300, y0 + 30], [pts[0][0] - 700, y0 + 10]);
  pts.push([pts[pts.length - 1][0] + 300, y1 + 30], [pts[pts.length - 1][0] + 700, y1 + 10]);
  const tube = (P, w) => { // two edges and the lumen between them
    const L = [], R = [];
    for (let i = 0; i < P.length; i++) {
      const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(P.length - 1, i + 1)];
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
      L.push([P[i][0] - (dy / l) * w, P[i][1] + (dx / l) * w]); R.push([P[i][0] + (dy / l) * w, P[i][1] - (dx / l) * w]);
    }
    return { L, R };
  };
  const tb = tube(pts, 9);
  h.wash(tb.L.concat(tb.R.slice().reverse()), { key: 'ves.w', color: blood > 0.05 ? PALETTE.brick : PALETTE.blush, washAlpha: (0.1 + 0.1 * blood) * va, layers: 1, edge: false });
  h.stroke(tb.L, { key: 'ves.l', standing: 'invented', alpha: 0.8 * va, weight: 1.1, tag: false });
  h.stroke(tb.R, { key: 'ves.r', standing: 'invented', alpha: 0.8 * va, weight: 1.1, tag: false });
  // branches to the spaces in the outer layer (from day 9)
  const ba = smoothstep(8.8, 9.6, D) * A;
  if (ba > 0.02) for (const t of [Math.PI * 0.28, Math.PI * 0.5, Math.PI * 0.74]) {
    const x0 = cx + Math.cos(t) * (a + gap * 0.98), y0 = cy + 12 + Math.sin(t) * (b + gap * 0.98);
    const x1 = cx + Math.cos(t) * a * 0.99, y1 = cy + Math.sin(t) * b * 0.99;
    h.stroke([[x0, y0], [lerp(x0, x1, 0.5), lerp(y0, y1, 0.5)], [x1, y1]], { key: 'ves.br' + t.toFixed(2), standing: 'invented', alpha: 0.8 * ba, weight: 1.5, tag: false });
  }
  void g;
}

/**
 * Spiral arteries: coiled tubes with a wall, rising from the base of the lining to a little tuft of capillaries under
 * the surface cells (note 38: no number, size or spacing is given, so place, coil, count and width are ours).
 * o: {xs: [x...], y0 (top), y1 (base), A}.
 */
export function drawSpiralArteries(env, o) {
  const h = env.hand;
  const A = o.A ?? 1;
  if (A < 0.02) return;
  for (const x of o.xs) {
    const pts = [];
    const n = 36;
    const sgn = o.y1 > o.y0 ? 1 : -1;
    for (let i = 0; i <= n; i++) {
      const t = i / n; // 0 at the base
      const y = lerp(o.y1, o.y0, t);
      const amp = lerp(26, 60, 1 - Math.abs(2 * t - 1)) * (1 - 0.5 * t * t);
      pts.push([x + Math.sin(t * 15 + x * 0.01) * amp, y]);
    }
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, w = lerp(11, 6, i / pts.length);
      L.push([pts[i][0] - (dy / l) * w, pts[i][1] + (dx / l) * w]); R.push([pts[i][0] + (dy / l) * w, pts[i][1] - (dx / l) * w]);
    }
    h.wash(L.concat(R.slice().reverse()), { key: 'spw' + Math.round(x), color: PALETTE.brick, washAlpha: 0.16 * A, layers: 1, edge: false });
    h.stroke(L, { key: 'spl' + Math.round(x), standing: 'invented', alpha: 0.8 * A, weight: 1.1, tag: false });
    h.stroke(R, { key: 'spr' + Math.round(x), standing: 'invented', alpha: 0.8 * A, weight: 1.1, tag: false });
    // the tuft under the surface
    const top = pts[pts.length - 1];
    for (let j = -1; j <= 1; j++) h.stroke([top, [top[0] + j * 26, top[1] + sgn * -22], [top[0] + j * 58, top[1] + sgn * -34 + 0], [top[0] + j * 70, top[1] + sgn * 0]], { key: 'spt' + Math.round(x) + j, standing: 'invented', alpha: 0.65 * A, weight: 0.9, tag: false });
  }
}

/** The cells of the stroma: small round nuclei scattered in the lining (seeded, one path). o: {x0, x1, y0, y1, A} in site coordinates. */
export function drawStroma(env, o) {
  const g = env.hand.ctx, sc = env.view.scale || 1;
  const A = o.A ?? 1;
  if (A < 0.02 || sc < 0.12) return;
  const G = 34;
  const i0 = Math.floor(o.x0 / G), i1 = Math.ceil(o.x1 / G), j0 = Math.floor(o.y0 / G), j1 = Math.ceil(o.y1 / G);
  if ((i1 - i0) * (j1 - j0) > 2500) return;
  g.save(); g.beginPath();
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    if (hash(i * 7 + j, 201) > 0.55) continue;
    const x = (i + hash(i * 11 + j, 202)) * G, y = (j + hash(i * 13 + j, 203)) * G;
    const r = 2 + 1.6 * hash(i + j * 5, 204);
    g.moveTo(x + r, y); g.ellipse(x, y, r, r * 0.75, hash(i * 3 + j, 205) * 3, 0, TAU);
  }
  g.globalAlpha = 0.3 * A; g.fillStyle = PALETTE.clay; g.fill();
  g.globalAlpha = 0.25 * A; g.lineWidth = 0.7 / sc; g.strokeStyle = PALETTE.graphite; g.stroke();
  g.restore();
}

/** One gland: a coiled tube with a pale lumen, a lining and secretion dots. o: {x, y0, y1, ph, A}. site coordinates. */
export function drawGland(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale || 1;
  const A = o.A ?? 1;
  const w = sc > 0.1 ? 17 : 0;
  const mk = (dx) => { const p = []; for (let i = 0; i <= 14; i++) { const y = lerp(o.y0, o.y1, i / 14); p.push([o.x + dx + Math.sin(y / 190 + o.ph) * 26, y]); } return p; };
  if (!w) { h.stroke(mk(0), { key: 'gl' + Math.round(o.x), standing: 'invented', alpha: 0.5 * A, weight: 0.8, tag: false }); return; }
  const Lp = mk(-w), Rp = mk(w);
  g.save();
  g.beginPath(); Lp.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); for (let i = Rp.length - 1; i >= 0; i--) g.lineTo(Rp[i][0], Rp[i][1]); g.closePath();
  g.globalAlpha = 0.55 * A; g.fillStyle = '#f2dfc9'; g.fill();
  // secretion in the lumen
  if (sc > 0.2) {
  g.beginPath();
  for (let i = 1; i < 14; i++) { const c = mk(0)[i]; for (let k2 = 0; k2 < 2; k2++) { const dx = (hash(i * 2 + k2 + o.ph * 10, 211) - 0.5) * 12, dy = (hash(i + k2, 212) - 0.5) * 30; g.moveTo(c[0] + dx + 2.2, c[1] + dy); g.arc(c[0] + dx, c[1] + dy, 2.2, 0, TAU); } }
  g.globalAlpha = 0.5 * A; g.fillStyle = PALETTE.apricot; g.fill();
  // the lining cells: small ticks across the wall
  g.beginPath();
  for (let i = 0; i <= 42; i++) { const t = i / 42, y = lerp(o.y0, o.y1, t), xc = o.x + Math.sin(y / 190 + o.ph) * 26; g.moveTo(xc - w, y); g.lineTo(xc - w + 5, y); g.moveTo(xc + w, y); g.lineTo(xc + w - 5, y); }
  g.globalAlpha = 0.4 * A; g.lineWidth = 0.8 / sc; g.strokeStyle = PALETTE.graphite; g.stroke();
  }
  g.restore();
  h.stroke(Lp, { key: 'gla' + Math.round(o.x), standing: 'invented', alpha: 0.7 * A, weight: 0.8, tag: false });
  h.stroke(Rp, { key: 'glb' + Math.round(o.x), standing: 'invented', alpha: 0.7 * A, weight: 0.8, tag: false });
}

/** Draw the staged early figure small, in a place where the shell is much larger than the picture allows (k < 1). */
export function drawEarlyScaled(env, o) {
  const v = env.view, g = env.hand.ctx, k = o.k;
  g.save(); g.translate(o.x, o.y); g.scale(k, k);
  const s0 = v.scale; v.scale = s0 * k;
  try { drawEarlyConceptus(env, { ...o, x: 0, y: 0, key: o.key ?? 'es' }); } finally { v.scale = s0; }
  g.restore();
}
