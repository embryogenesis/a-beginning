// SPDX-License-Identifier: AGPL-3.0-or-later
//
// OWNER: shared by s3-s7 (importers: s3, s4, s5, s6, s7, figures-egg-firstday)
// THE EGG AND WHAT IT WEARS - one description and one drawing, shared by s3 (the egg in its cloud in the tube), s4/s5
// (the meeting, the way through the shell) and s6/s7 (the touch, the first day). Scene authors import from here, set
// parameters for the moment they tell and do not redraw. Nothing here reads a clock or Math.random: the geometry is
// built once from fixed seeds (cached) and the motion is a function of `life` (wall seconds the scene passes in).
//
//   import { drawEgg, drawCumulus, drawEggComplex, eggGeometry, ... } from './figures-egg.js';
//
// Locators: "sheet" = docs/research/first-chapter-scene-sheet.md; "note NN" = prenatal-psychology-corpus/notes/NN;
// LAR/CAR/SAD/MOO/SIN/WIL = the textbooks of note 12 (Larsen, Carlson, Sadler, Moore, Singh, Williams).
//
// ---------------------------------------------------------------------------------------------------------------------
// DRAWING SHEET (egg frame: centre = ooplasm centre, micrometres, x right, y down, angle 0 = +x, clockwise on screen)
//
//  structure                       where / size (as drawn)                              how it is known (setting)            standing / hand
//  ooplasm (the egg proper)        r = 55 um (106-112 um across)                        dish, living, 50 eggs (PAY97, note 29 s6, abstract)   dish, ink + apricot wash
//  oolemma (the egg's skin)        the ooplasm's edge; outline wobbles +-0.8 um (ours)  shape: ours                          dish ink
//  microvilli                      1-3 um long (cited), evenly over the WHOLE surface   fixed human eggs, EM (SAN92 abstract,  specimen pencil; the count (about 140
//                                  also over the spindle: NO bare patch in human eggs   TRE21; note 39 s6) - the bare patch     drawn), spacing, lean are invented
//                                  (the textbook bare patch is a rodent finding)        is NOT drawn
//  perivitelline space             4 um (INVENTED: "a few um", no source; note 07 2b,   present at ovulation, "distinct"        unmarked paper between two inked faces;
//                                  note 12 2.8). Widens round a polar body (ours)       (SIN, textbook)                       the width is in the scene's `invented`
//  zona pellucida                  19.5 +- 2.2 um thick (range 11-25; 135-180 um across dish, living, PolScope, 33 eggs (PRI26,    dish ink, outer face + inner face (2 inked
//                                  with it); inner face at r = 59, outer at 78.5 um     PEL04; note 29 s6)                    outlines); wash cream
//  zona fibres                     radial striation; filaments 0.1-0.4 um, 10-14 nm;   textbook "radiarly striated" (GUR 1907);   specimen pencil (faint), count/layout ours
//                                  outer face spongy, inner face tighter                SEM of fixed zona (FAM92/FAM06 cited)
//  zona layers (optional)          inner 9.8 / middle 3.7 / outer 6.1 um (+-2.1/0.9/1.7) polarised light, living (PEL04, DEL25     dotted arcs (cited only; `zonaLayers`)
//                                                                                       table, note 29 s6)
//  first polar body                lies in the space, over the spindle; drawn 5 um      textbook (SAD p. 29; note 12 2.8);     invented (dotted): size and place
//                                  radius, a little flattened; size: no source          size: no source
//  second polar body               same place, a little further round (invented)        timing: 2.5 h cIVF / 3.4-3.5 h ICSI    invented (dotted)
//                                                                                       (MIO24, BAY; note 29, sheet beat 13)
//  meiotic spindle (MII)           eccentric, under the first polar body, tangent to    textbook (LAR Fig 1.12B, fluorescence; animal pencil
//                                  the cortex; drawn 14 x 7 um (INVENTED), 9 chromosome CAR Fig 2.7 is mouse). Size, count: none
//                                  bars (count invented)
//  cortical granules               a layer of about 0.3 um dots 1-5 um under the skin,  0.286 +- 0.098 um, FIB-SEM, fixed human   specimen pencil dots; drawn >= 1.6 px
//                                  1-3 discontinuous layers; thousands, 300 drawn       eggs (TRE21, PAL14; SAT85 layers, note 39 s7) across so they show; number invented
//  cytoplasm grain, organelles     ~560 faint dots, clusters, a few larger drops;       "uniform, translucent cytoplasm" (consensus invented (dotted look): all of it
//                                  `organelles` 0 spread .. 1 centred (as at the        description; note 29 s6). Centring: invented
//                                  pronuclear stage)
//  corona radiata                  one ring of cells touching the zona, set radially,   textbook (CAR Fig 1.11 SEM rat, MOO Abb   animal pencil; number (44), size 15 x 8 um
//                                  44 drawn, 15 x 8 um (INVENTED); thickness in um:     2.5). Thickness: "no source" (note 12 s5)  and look are invented
//                                  no source
//  transzonal processes            thin processes from corona cells through the zona    follicle-cell processes cross the zona     specimen pencil (SEM, fixed; LAR Fig 1.7B)
//                                  to the oolemma; 22 drawn                             "until just before ovulation" (LAR, SAD,
//                                                                                       MOO); what is left in the tube: not stated
//  cumulus                         cells in a sticky matrix; radius 210 um drawn        COUNT only: ~16,000 per mature egg (LOU14,   animal pencil near, invented dotted far;
//                                  (INVENTED: diameter never measured; 3 mm / 0.3-0.5   IVF retrieval, note 39 s6). "Expands several- everything about size, number drawn (330),
//                                  mm in print, neither measured). 330 cells of 11-21   fold in hours" (sheet beat 5); persists to    look is invented
//                                  um drawn (INVENTED)                                  the pronuclear stage (MOT95)
//  pronuclei (s7)                  radii are the scene's (s7 owns PN_R_*); nucleoli     dish, living, ICSI (COT18, CAV21, note 39)  dish ink; nucleoli count/place invented
//
// Everything marked INVENTED belongs in the scene's `invented` list in plain words.
//
// ---------------------------------------------------------------------------------------------------------------------
// API
//
//   drawEgg(env, o)            the egg: zona (2 faces, fibres), space, oolemma, microvilli, granules, grain, spindle, polar
//                              bodies, corona, processes, pronuclei. Returns {lod, px} (zona outer radius in screen px).
//     o.x, o.y                 centre, world units
//     o.unit                   world units per um (default 1: world = um, as s3-s7)
//     o.key                    prefix for the hand's wobble seeds (give each egg on screen its own)
//     o.alpha                  0..1 for everything (default 1); o.washAlpha multiplies the washes
//     o.standing               'dish' (default) | 'unseen' (white outlines only: the egg in a woman's tube, s7). Nothing else.
//     o.lod                    0 outline, 1 body, 2 full detail; default from the size on screen (zona radius < 14 px, < 70 px)
//     o.tag                    true | false | undefined: the hand's "in a dish" beside the zona
//                              (the space under the zona is GAP = 4 um, invented, the same in every scene: it is not a parameter)
//     o.zonaTint               {color, amount 0..1} tint of the zona wash (the colour is invented), as figures.js
//     o.zonaChange             0..1  the zona after fertilisation: faint ochre, inner fibres thicker (stiffens over hours; see s6)
//     o.zonaLayers             true: the three polarised-light layers as dotted arcs (default false)
//     o.processes              0..1  transzonal processes (1 = reach the oolemma, 0 = withdrawn). default 0.55
//     o.corona                 0..1  fraction of the 44 corona cells present (default 1; 0 = none). Loses cells in a seeded order
//     o.loosen                 0..1  corona/cumulus loosening: corona cells drift out, spread, fade (invented look; docs: expands
//                              several-fold over hours and lasts to the pronuclear stage)
//     o.pb1                    true (default) | false | {angle, r}  first polar body (invented size). angle default PB1_ANGLE 2.3
//     o.pb2                    0..1  second polar body: 0 none, 1 full size at PB2_ANGLE (default 0). Fractions grow it from the cortex
//     o.spindle                false (none) | true (metaphase II) | number 0..1: 0 metaphase, .15-.5 anaphase (spindle turns
//                              radial, chromatids part), .5-.8 telophase (outer set goes into the second polar body), >.8 gone
//     o.granules               0..1 how many cortical granules are in place (default 1). 0 hides them
//     o.release                0..1 granule release (granules move to the skin and empty into the space, in a wave starting
//                              at o.releaseFrom, default -PI/2+0.12 = the top, where s5/s6 put the sperm). 1 = all emptied
//     o.microvilli             true (default) | false
//     o.organelles             0..1 centring of the grain/organelles (0 even, 1 gathered toward the middle)
//     o.pn                     null | {f:{x,y,r}, m:{x,y,r}, nucleoli 0..1, align 0..1}  pronuclei in um, egg frame, r in um
//                              (female PN near the polar bodies, male PN from the sperm site); nucleoli: 5 and 6 (invented),
//                              align = nucleoli gather toward the interface (52 % of eggs, CAV21)
//   drawCumulus(env, o)        the cloud: matrix washes, fibrils, cells (nuclei); draw BEFORE the egg.
//     o.x, o.y                 centre of the cloud;  o.egg {x, y}: where the egg is (cells keep out of corona and zona)
//     o.seed                   any number: same seed, same cells (cached); o.life wall seconds; o.loosen 0..1;
//     o.stirAt                 (x, y) => [dx, dy]; o.unit; o.key; o.alpha
//   drawEggComplex(env, o)     drawCumulus then drawEgg; o carries both sets (o.cloud = {x, y} defaults to the egg's)
//   drawSpindle(env, o)        one barrel spindle with chromosome bars: o.x o.y o.angle o.len o.wid o.phase 0..1 (0 metaphase,
//                              .5 anaphase end), o.key, o.standing (default 'animal'), o.alpha. Reuse it for the first mitosis.
//   eggGeometry(o)             {oolemma(a), zonaInner(a), zonaOuter(a), point(a, depth), pb1Pos, pb2Pos, ...} in um, egg frame;
//                              use it to put a sperm head, a slit, the fusion site at the right radius.
//   oolemmaPts(o)  world-unit polygon (72 points) for clipping and cutting (furrow); zonaInnerPts / zonaOuterPts the same for the shell, used only here
//
// Constants exported: EGG_R 55, GAP 4, ZONA_INNER_R 59, ZONA_OUTER_R 78.5, PB1_ANGLE 2.3, PB2_ANGLE 2.58.
// Used only in this file: CORONA_N 44, CUMULUS_R 210, MICROVILLUS_UM [1, 3], GRANULE_UM 0.3.
//
// Standing conventions (DEVELOPMENT.md rule 3): the egg, zona and oolemma are the dish hand (ink). Fine structure known from
// fixed specimens (microvilli, granules, zona fibres, transzonal processes) is graphite pencil, thin. Anything with an
// invented size or count (polar bodies, spindle, grain, cumulus sizes) is dotted or sits in `invented`. The egg in a
// woman's tube (unseen) is white outline only: pass standing:'unseen'.
//
// Palette: zona wash cream (#f3e2bd) .30; ooplasm apricot (#e8b789) .34; space '#fbf5e6'; cumulus washes apricot/cream.
// Sizes at the s3 egg rung (span 300 um, ~2 px per um): ooplasm 220 px across, zona ring 40 px, villi 2-6 px.

import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng, hashStr } from '../draw/rng.js';
import { EGG_R, ZONA_T, PERIVITELLINE_GAP, CLOUD_R } from './figures.js';
import { TAU, clamp, lerp } from '../draw/geom.js';


export { EGG_R };
export const GAP = PERIVITELLINE_GAP; // 4 um, INVENTED
export const ZONA_INNER_R = EGG_R + GAP;
export const ZONA_OUTER_R = EGG_R + GAP + ZONA_T;
export const PB1_ANGLE = 2.3;
export const PB2_ANGLE = 2.58;
const CORONA_N = 44; // drawn, INVENTED
const CUMULUS_R = CLOUD_R; // 210, INVENTED
const MICROVILLUS_UM = [1, 3]; // cited, fixed human eggs (SAN92)
const GRANULE_UM = 0.3; // 0.286 +- 0.098 (TRE21)
const PB_R = 5; // INVENTED
const SPINDLE_LEN = 14, SPINDLE_WID = 7; // INVENTED um
const SPERM_SITE = -Math.PI / 2 + 0.1235; // where s5 ends and s6 begins

const angDist = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
const bump = (a, c, amp, w) => { const d = angDist(a, c); return amp * Math.exp(-(d * d) / (2 * w * w)); };

// ---- shape of the egg (um, egg frame) -------------------------------------------------------------------------
const oolR = (a) => EGG_R * (1 + 0.015 * (0.8 * Math.sin(2 * a + 0.7) + 0.5 * Math.sin(3 * a + 2.1)));
const ziR = (a, pb2) => ZONA_INNER_R + 0.35 * Math.sin(5 * a + 1) + bump(a, PB1_ANGLE, 3.2, 0.11) + pb2 * bump(a, PB2_ANGLE, 2.8, 0.1);
const zoR = (a, pb2) => ZONA_OUTER_R * (1 + 0.012 * (0.8 * Math.sin(2 * a + 1.9) + 0.5 * Math.sin(3 * a + 0.4))) + 0.9 * (bump(a, PB1_ANGLE, 3.2, 0.11) + pb2 * bump(a, PB2_ANGLE, 2.8, 0.1));

const N_SHAPE = 72;
const SHAPES = {};
function shapes(pb2on) {
  const key = pb2on ? 1 : 0;
  if (SHAPES[key]) return SHAPES[key];
  const mk = (fn) => Array.from({ length: N_SHAPE }, (_, i) => { const a = (i / N_SHAPE) * TAU, r = fn(a); return [Math.cos(a) * r, Math.sin(a) * r]; });
  return (SHAPES[key] = { oo: mk(oolR), zi: mk((a) => ziR(a, key)), zo: mk((a) => zoR(a, key)) });
}

/** Radii and anchor points in um, egg frame (angle in radians, depth in um inward from the oolemma, negative = outward). */
export function eggGeometry(o = {}) {
  const pb2 = (o.pb2 ?? 0) > 0.01 ? 1 : 0;
  const pb1a = (typeof o.pb1 === 'object' && o.pb1?.angle) || PB1_ANGLE;
  return {
    oolemma: oolR,
    zonaInner: (a) => ziR(a, pb2),
    zonaOuter: (a) => zoR(a, pb2),
    point: (a, depth = 0) => { const r = oolR(a) - depth; return [Math.cos(a) * r, Math.sin(a) * r]; },
    pb1Pos: pbPos(pb1a, PB_R),
    pb2Pos: pbPos(PB2_ANGLE, PB_R),
    spindleSite: [Math.cos(pb1a) * (EGG_R - 6.5), Math.sin(pb1a) * (EGG_R - 6.5)],
  };
}
function pbPos(a, r) { const mid = (oolR(a) + ziR(a, 1)) / 2 + 0.2; return [Math.cos(a) * mid, Math.sin(a) * mid, r]; }

const place = (pts, x, y, u) => pts.map((p) => [x + p[0] * u, y + p[1] * u]);
export const oolemmaPts = (o = {}) => place(shapes((o.pb2 ?? 0) > 0.01).oo, o.x ?? 0, o.y ?? 0, o.unit ?? 1);
const zonaInnerPts = (o = {}) => place(shapes((o.pb2 ?? 0) > 0.01).zi, o.x ?? 0, o.y ?? 0, o.unit ?? 1);
const zonaOuterPts = (o = {}) => place(shapes((o.pb2 ?? 0) > 0.01).zo, o.x ?? 0, o.y ?? 0, o.unit ?? 1);

// ---- cached fine structure ---------------------------------------------------------------------------------------
let FINE = null;
function fine() {
  if (FINE) return FINE;
  const rng = makeRng(0x5eed1e6);
  // zona fibres: radial, a little bent; the outer third spongier (looser, shorter)
  const fibres = [];
  for (let i = 0; i < 380; i++) {
    const a = (i / 380) * TAU + (rng() - 0.5) * 0.012;
    const f0 = rng() * 0.12, f1 = 0.88 + rng() * 0.12;
    fibres.push({ a, f0, f1, bend: (rng() - 0.5) * 0.02, w: 0.6 + rng() * 0.5 });
  }
  const sponge = [];
  for (let i = 0; i < 110; i++) sponge.push({ a: rng() * TAU, f: 0.66 + rng() * 0.32, s: 0.8 + rng() * 1.6, ph: rng() * TAU });
  // microvilli: about 140 over the whole surface, 1-3 um, leaning a little (invented)
  const villi = [];
  const NV = Math.round((TAU * EGG_R) / 2.4);
  for (let i = 0; i < NV; i++) villi.push({ a: (i / NV) * TAU + (rng() - 0.5) * 0.03, len: MICROVILLUS_UM[0] + (MICROVILLUS_UM[1] - MICROVILLUS_UM[0]) * Math.pow(rng(), 0.9), lean: (rng() - 0.5) * 2.2, curl: (rng() - 0.5) * 1.6 });
  // cortical granules: clumped, 1-3 discontinuous layers 1-5 um under the skin
  const grains = [];
  const clumps = Array.from({ length: 34 }, () => rng() * TAU);
  for (let i = 0; i < 300; i++) {
    const c = clumps[Math.floor(rng() * clumps.length)];
    const a = rng() < 0.75 ? c + rng.gauss() * 0.11 : rng() * TAU;
    grains.push({ a, depth: 1.0 + rng() * 4.0, delay: rng() * 0.12, order: rng(), s: 0.8 + rng() * 0.5 });
  }
  // organelles: dispersed set and a centred set (invented)
  const org = [];
  for (let i = 0; i < 560; i++) {
    let a, r, tries = 0;
    do { a = rng() * TAU; r = (EGG_R - 7) * Math.sqrt(rng()) * (rng() < 0.55 ? 1 : 0.9); tries++; }
    while (tries < 8 && angDist(a, PB1_ANGLE) < 0.45 && r > EGG_R - 22);
    const big = i < 14;
    const cr = (rng() < 0.5 ? 0.35 : 0.62) + 0.1 * rng(); // centred radius factor
    const cl = Math.floor(rng() * 6); // a few loose clusters in the centred state
    org.push({ a, r, ca: a * 0.2 + cl * 1.05 + rng.gauss() * 0.5, cr: cr * (EGG_R - 7) * Math.sqrt(rng()) * 0.8, big, s: big ? 1.3 + rng() * 0.9 : 0.45 + rng() * 0.45, ph: rng() });
  }
  // corona: 44 cells set radially, a seeded order in which they are lost
  const corona = [];
  for (let i = 0; i < CORONA_N; i++) {
    corona.push({ a: (i / CORONA_N) * TAU + (rng() - 0.5) * 0.045, len: 13 + rng() * 4, wid: 7.2 + rng() * 2.4, lose: rng(), irr: Array.from({ length: 9 }, () => 1 + (rng() - 0.5) * 0.22), proc: i % 2 === 0, ph: rng() * TAU, tilt: (rng() - 0.5) * 0.25 });
  }
  // nucleoli (pronuclei), unit disc coordinates
  const nucl = Array.from({ length: 7 }, () => { const a = rng() * TAU, r = Math.sqrt(rng()) * 0.5; return [Math.cos(a) * r, Math.sin(a) * r, 0.9 + rng() * 0.5]; });
  FINE = { fibres, sponge, villi, grains, org, corona, nucl };
  return FINE;
}

// ---- small drawing helpers -----------------------------------------------------------------------------------------
const smoothClosed = (g, pts) => {
  const n = pts.length;
  g.moveTo((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2);
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n], q = pts[(i + 1) % n];
    g.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  g.closePath();
};
/** a rotated, slightly irregular ellipse as a polygon (the hand smooths it) */
function cellPts(cx, cy, rx, ry, rot, irr) {
  const n = irr.length, c = Math.cos(rot), s = Math.sin(rot);
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, u = Math.cos(a) * rx * irr[i], v = Math.sin(a) * ry * irr[i];
    out.push([cx + u * c - v * s, cy + u * s + v * c]);
  }
  return out;
}

// ---- the egg -------------------------------------------------------------------------------------------------------
export function drawEgg(env, o = {}) {
  const h = env.hand, g = h.ctx, sc = env.view.scale;
  const x = o.x ?? 0, y = o.y ?? 0, U = o.unit ?? 1;
  const k = (n) => (o.key ? o.key + '.' + n : n);
  const A = o.alpha ?? 1, wa = o.washAlpha ?? 1;
  const px = ZONA_OUTER_R * U * sc;
  const lod = o.lod ?? (px < 14 ? 0 : px < 70 ? 1 : 2);
  const pb2v = clamp(o.pb2 ?? 0, 0, 1);
  const unseen = o.standing === 'unseen';
  const sh = shapes(pb2v > 0.01);
  const F = fine();
  const kpx = 1 / sc; // one screen px in world units
  const P = (a, r) => [x + Math.cos(a) * r * U, y + Math.sin(a) * r * U]; // polar um -> world
  const zoP = place(sh.zo, x, y, U), ziP = place(sh.zi, x, y, U), ooP = place(sh.oo, x, y, U);
  if (h.offscreen({ x0: x - 90 * U, x1: x + 90 * U, y0: y - 90 * U, y1: y + 90 * U }, 20)) return { lod, px };

  // --- unseen: white paper outlines only (nobody has seen an egg in a woman's tube) ---
  if (unseen) {
    h.contour(zoP, { key: k('zona'), standing: 'unseen', tag: false, alpha: A });
    h.contour(ooP, { key: k('egg'), standing: 'unseen', tag: false, alpha: A });
    const coronaN = Math.round(CORONA_N * clamp(o.corona ?? 0, 0, 1));
    if (coronaN > 0 && lod > 0) coronaCells(h, x, y, U, F, o, k, coronaN, 'unseen', A);
    return { lod, px };
  }

  // --- the zona: outer face (ink, wash), the paper-light space, inner face ---
  const tint = o.zonaTint;
  const ch = clamp(o.zonaChange ?? 0, 0, 1);
  const zonaColor = tint ? tint.color : ch > 0 ? mix(PALETTE.cream, PALETTE.ochre, 0.4 * ch) : PALETTE.cream;
  const zonaAlpha = (0.3 + (tint ? 0.3 * (tint.amount ?? 1) : 0) + 0.12 * ch) * wa;
  h.contour(zoP, { key: k('zona'), standing: 'dish', wash: zonaColor, washAlpha: zonaAlpha, alpha: A, tag: o.tag, tagSize: 12 });
  g.save();
  g.globalAlpha = 0.85 * A;
  g.fillStyle = '#fbf5e6';
  g.beginPath();
  smoothClosed(g, ziP);
  g.fill();
  g.restore();
  if (lod >= 1) h.contour(ziP, { key: k('zi'), standing: 'dish', weight: 0.7, alpha: 0.9 * A, tag: false });
  h.contour(ooP, { key: k('egg'), standing: 'dish', wash: PALETTE.apricot, washAlpha: 0.34 * wa, alpha: A, tag: false, weight: 1 });
  if (lod === 0) return { lod, px };

  // --- first polar body in the (locally wider) space; the second beside it ---
  const pb1 = o.pb1 === undefined ? true : o.pb1;
  const pbGeo = (ang, r) => { const [ux, uy] = pbPos(ang, r); return { cx: x + ux * U, cy: y + uy * U, a: ang }; };
  if (pb1) {
    const a1 = typeof pb1 === 'object' && pb1.angle ? pb1.angle : PB1_ANGLE, r1 = (typeof pb1 === 'object' && pb1.r ? pb1.r : PB_R) * U;
    const p = pbGeo(a1, PB_R);
    h.contour(cellPts(p.cx, p.cy, r1 * 1.06, r1 * 0.74, a1 + Math.PI / 2, [1, 1.05, 0.96, 1.04, 1, 0.95, 1.05, 0.98]), { key: k('pb1'), standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.4 * wa, alpha: A, tag: false, weight: 1.1 });
    g.save(); g.fillStyle = PALETTE.ink; g.globalAlpha = 0.55 * A; g.beginPath(); g.arc(p.cx + Math.cos(a1) * 0.4 * U, p.cy + Math.sin(a1) * 0.4 * U, Math.max(0.9 * U, 1.4 / sc), 0, TAU); g.fill(); g.restore();
  }
  const pb2Pos = pbGeo(PB2_ANGLE, PB_R);
  if (pb2v > 0.02) {
    const r2 = PB_R * 0.9 * U * pb2v;
    const p = pb2Pos;
    h.contour(cellPts(p.cx, p.cy, r2 * 1.04, r2 * 0.78, PB2_ANGLE + Math.PI / 2, [1, 1.04, 0.97, 1.05, 1, 0.96, 1.04, 0.98]), { key: k('pb2'), standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.4 * wa, alpha: A, tag: false, weight: 1.1 });
  }

  // --- corona (cells set radially) and the processes ---
  const coronaFrac = clamp(o.corona ?? 1, 0, 1);
  if (coronaFrac > 0 && lod >= 1) coronaCells(h, x, y, U, F, o, k, Math.round(CORONA_N * coronaFrac), 'animal', A);

  if (lod < 2) return { lod, px };

  // ---------------- full detail (screen radius of the zona >= 70 px) ----------------
  g.save();
  g.lineCap = 'round';
  g.lineJoin = 'round';

  // zona fibres: faint radial striation, spongy outside, tighter inside; one path
  {
    const dens = 1 + 0.5 * ch;
    g.strokeStyle = PALETTE.graphite;
    g.lineWidth = 0.65 * kpx;
    g.globalAlpha = (0.13 + 0.1 * ch) * A;
    g.beginPath();
    for (let i = 0; i < F.fibres.length; i += ch > 0.5 ? 1 : 1) {
      const f = F.fibres[i];
      const ri = ziR(f.a, pb2v > 0.01 ? 1 : 0), ro = zoR(f.a, pb2v > 0.01 ? 1 : 0);
      const r0 = ri + 0.3 + (ro - ri) * f.f0 * 0.5, r1 = ri + (ro - ri) * f.f1 - 0.3;
      const [ax, ay] = P(f.a, r0), [bx, by] = P(f.a + f.bend, r1), [cx, cy] = P(f.a + f.bend * 0.2 + 0.004, (r0 + r1) / 2);
      g.moveTo(ax, ay);
      g.quadraticCurveTo(cx, cy, bx, by);
    }
    g.stroke();
    // spongy outer part: small wavy tufts
    g.globalAlpha = 0.17 * A * dens;
    g.beginPath();
    for (const s of F.sponge) {
      const ri = ziR(s.a, pb2v > 0.01 ? 1 : 0), ro = zoR(s.a, pb2v > 0.01 ? 1 : 0);
      const r = ri + (ro - ri) * s.f;
      const [ax, ay] = P(s.a, r), [bx, by] = P(s.a + 0.012 * s.s * Math.sin(s.ph), r + 1.6 * s.s), [cx, cy] = P(s.a - 0.01 * s.s, r + 0.6);
      g.moveTo(ax, ay);
      g.quadraticCurveTo(cx, cy, bx, by);
    }
    g.stroke();
    if (o.zonaLayers) {
      g.setLineDash([2.2 * kpx, 3 * kpx]);
      g.globalAlpha = 0.5 * A;
      g.lineWidth = 0.9 * kpx;
      for (const f of [9.8 / ZONA_T, (9.8 + 3.7) / ZONA_T]) {
        g.beginPath();
        for (let i = 0; i <= 72; i++) {
          const a = (i / 72) * TAU;
          const ri = ziR(a, pb2v > 0.01 ? 1 : 0), ro = zoR(a, pb2v > 0.01 ? 1 : 0);
          const [qx, qy] = P(a, ri + (ro - ri) * f);
          i ? g.lineTo(qx, qy) : g.moveTo(qx, qy);
        }
        g.stroke();
      }
      g.setLineDash([]);
    }
    if (ch > 0.05) {
      // the inner face grows firmer (fused filaments); a thicker pencil line
      g.globalAlpha = 0.45 * ch * A;
      g.lineWidth = 1.6 * kpx;
      g.beginPath();
      ziP.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      g.closePath();
      g.stroke();
    }
  }

  // transzonal processes: from the corona's inner end through the zona toward the oolemma (pencil, fixed material)
  const procA = clamp(o.processes ?? 0.55, 0, 1);
  if (procA > 0.02 && coronaFrac > 0) {
    const lo = clamp(o.loosen ?? 0, 0, 1);
    const nShow = Math.round(CORONA_N * coronaFrac);
    g.strokeStyle = PALETTE.graphite;
    g.globalAlpha = 0.42 * A * (1 - 0.6 * lo);
    g.lineWidth = 0.75 * kpx;
    g.beginPath();
    let dots = [];
    F.corona.forEach((c) => {
      if (!c.proc || Math.round(c.lose * CORONA_N) >= nShow) return;
      const sway = 0.012 * Math.sin(c.ph + (o.life ?? 0) * 0.4);
      const ri = ziR(c.a, pb2v > 0.01 ? 1 : 0), ro = zoR(c.a, pb2v > 0.01 ? 1 : 0);
      const reach = oolR(c.a) + (ro - oolR(c.a) + 0.5) * (1 - procA);
      const [ax, ay] = P(c.a, ro + 1.2), [bx, by] = P(c.a + sway, (ri + ro) / 2), [ex, ey] = P(c.a + sway * 1.5, reach + 0.3);
      g.moveTo(ax, ay);
      g.quadraticCurveTo(bx, by, ex, ey);
      dots.push([ex, ey]);
    });
    g.stroke();
    g.fillStyle = PALETTE.graphite;
    g.beginPath();
    for (const d of dots) { g.moveTo(d[0] + 1.1 * kpx, d[1]); g.arc(d[0], d[1], 1.1 * kpx, 0, TAU); }
    g.fill();
  }

  // microvilli: whole surface, 1-3 um, pencil (fixed material)
  if (o.microvilli !== false) {
    g.strokeStyle = PALETTE.graphite;
    g.globalAlpha = 0.68 * A;
    g.lineWidth = Math.max(0.7 * kpx, 0.28 * U);
    g.beginPath();
    for (const v of F.villi) {
      const r0 = oolR(v.a);
      const len = Math.min(v.len, ziR(v.a, pb2v > 0.01 ? 1 : 0) - r0 - 0.9);
      const [ax, ay] = P(v.a, r0 - 0.15), [mx, my] = P(v.a + v.lean * 0.004 * len, r0 + len * 0.55), [tx, ty] = P(v.a + (v.lean + v.curl) * 0.007 * len, r0 + len);
      g.moveTo(ax, ay);
      g.quadraticCurveTo(mx, my, tx, ty);
    }
    g.stroke();
  }

  // cytoplasm: grain and organelles (invented look; dotted-light), centring 0..1
  {
    const cen = clamp(o.organelles ?? 0, 0, 1);
    const rr = (v) => v * kpx;
    g.fillStyle = PALETTE.graphite;
    for (let pass = 0; pass < 2; pass++) {
      g.globalAlpha = (pass ? 0.34 : 0.2) * A;
      g.beginPath();
      for (const q of F.org) {
        if (q.big !== (pass === 1)) continue;
        const a = lerp(q.a, q.ca, cen), r = lerp(q.r, q.cr, cen);
        const [qx, qy] = P(a, r);
        const rad = Math.max(q.s * 0.5 * U, rr(0.55));
        g.moveTo(qx + rad, qy);
        g.arc(qx, qy, rad, 0, TAU);
      }
      g.fill();
    }
  }

  // cortical granules under the skin, and their release into the space
  const gr = clamp(o.granules ?? 1, 0, 1);
  if (gr > 0.01) {
    const rel = clamp(o.release ?? 0, 0, 1), from = o.releaseFrom ?? SPERM_SITE;
    const rad = Math.max(0.5 * GRANULE_UM * U, 0.8 * kpx);
    g.fillStyle = PALETTE.graphite;
    g.globalAlpha = 0.72 * A;
    g.beginPath();
    const out = [];
    for (const q of F.grains) {
      if (q.order > gr) continue;
      const del = 0.6 * (angDist(q.a, from) / Math.PI) + q.delay;
      const p = clamp((rel * 1.7 - del) / 0.6, 0, 1);
      const r0 = oolR(q.a);
      if (p <= 0) {
        const [qx, qy] = P(q.a, r0 - q.depth);
        g.moveTo(qx + rad * q.s, qy); g.arc(qx, qy, rad * q.s, 0, TAU);
      } else if (p < 1) {
        if (p < 0.5) {
          const [qx, qy] = P(q.a, r0 - q.depth * (1 - 2 * p));
          g.moveTo(qx + rad * q.s, qy); g.arc(qx, qy, rad * q.s, 0, TAU);
        } else {
          const t = (p - 0.5) * 2;
          const [qx, qy] = P(q.a + 0.004 * Math.sin(q.depth * 9), r0 + t * (ziR(q.a, pb2v > 0.01 ? 1 : 0) - r0) * 0.85);
          out.push([qx, qy, rad * q.s * (1 + 1.2 * t), 1 - t]);
        }
      }
    }
    g.fill();
    if (out.length) {
      g.fillStyle = PALETTE.ochre;
      for (const d of out) { g.globalAlpha = 0.55 * d[3] * A; g.beginPath(); g.arc(d[0], d[1], d[2], 0, TAU); g.fill(); }
    }
  }
  g.restore();

  // spindle (pencil: textbook / mouse; size and chromosome count invented), then pronuclei
  if (o.spindle !== false && o.spindle !== undefined && o.spindle !== null) {
    const p = o.spindle === true ? 0 : clamp(o.spindle, 0, 1);
    if (p < 0.82) {
      const a0 = typeof pb1 === 'object' && pb1.angle ? pb1.angle : PB1_ANGLE;
      const rot = smoothstep(0.1, 0.5, p);
      const tangent = a0 + Math.PI / 2, radial = a0; // radial = pole toward the cortex
      const ang = tangent + (radial - tangent) * rot;
      const depth = lerp(EGG_R - 7.5, EGG_R - 9.5, rot);
      const [sx, sy] = P(a0, depth);
      drawSpindle(env, { x: sx, y: sy, angle: ang, len: SPINDLE_LEN * U, wid: SPINDLE_WID * U * (1 - 0.15 * rot), phase: p * 2, key: k('sp'), alpha: A * (1 - smoothstep(0.55, 0.8, p)), outerTo: p > 0.5 ? pb2Pos : null });
    } else if (p >= 0.82) {
      // what is left: the inner set of chromosomes as a small tight cluster at the cortex (the female nucleus forms here)
      const a0 = typeof pb1 === 'object' && pb1.angle ? pb1.angle : PB1_ANGLE;
      const [sx, sy] = P(a0, EGG_R - 10);
      g.save();
      g.fillStyle = PALETTE.ink;
      g.globalAlpha = 0.7 * A;
      g.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * 2.1; g.moveTo(sx + Math.cos(a) * 1.3 * U + 0.8 * kpx, sy + Math.sin(a) * 1.3 * U); g.arc(sx + Math.cos(a) * 1.3 * U, sy + Math.sin(a) * 1.3 * U, Math.max(0.55 * U, 1.1 * kpx), 0, TAU); }
      g.fill();
      g.restore();
    }
  }
  if (o.pn) drawPronuclei(env, o, { x, y, U, k, A, wa, F });
  return { lod, px };
}

const mix = (a, b, t) => {
  const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

function coronaCells(h, x, y, U, F, o, k, nShow, standing, A) {
  const lo = clamp(o.loosen ?? 0, 0, 1), life = o.life ?? 0;
  const pb2 = (o.pb2 ?? 0) > 0.01 ? 1 : 0;
  const g = h.ctx;
  const isU = standing === 'unseen';
  const nuc = [];
  F.corona.forEach((c, i) => {
    if (Math.round(c.lose * CORONA_N) >= nShow) return;
    const out = lo * (6 + 8 * c.lose) + 1.0;
    const wob = lo * 3 * Math.sin(life * 0.2 + c.ph);
    const a = c.a + (lo * 0.02 * Math.sin(life * 0.13 + c.ph)) / 1;
    const r = zoR(a, pb2) + c.len / 2 + out + wob * 0.4;
    const cx = x + Math.cos(a) * r * U, cy = y + Math.sin(a) * r * U;
    const pts = cellPts(cx, cy, (c.len / 2) * U, (c.wid / 2) * U * (1 - 0.15 * lo), a + c.tilt * (1 + lo), c.irr);
    if (h.offscreen({ x0: cx - 12 * U, x1: cx + 12 * U, y0: cy - 12 * U, y1: cy + 12 * U }, 6)) return;
    h.contour(pts, { key: k('cc' + i), standing, wash: isU ? false : PALETTE.cream, washAlpha: 0.34, alpha: A * (1 - 0.35 * lo), tag: false, weight: 0.9, layers: 1 });
    if (!isU) nuc.push([cx - Math.cos(a) * 1.2 * U, cy - Math.sin(a) * 1.2 * U, a, 2.6 * U * (1 - 0.1 * lo), 1.7 * U]);
  });
  if (nuc.length) {
    g.save();
    g.fillStyle = PALETTE.graphite;
    g.globalAlpha = 0.3 * A * (1 - 0.35 * lo);
    g.beginPath();
    for (const n of nuc) { g.moveTo(n[0] + n[3], n[1]); g.ellipse(n[0], n[1], n[3], n[4], n[2], 0, TAU); }
    g.fill();
    g.restore();
  }
}

function drawPronuclei(env, o, { x, y, U, k, A, wa, F }) {
  const h = env.hand, g = h.ctx, kpx = 1 / env.view.scale;
  const pn = o.pn;
  const list = [['f', pn.f, 5], ['m', pn.m, 6]];
  const iface = pn.f && pn.m ? [(pn.f.x + pn.m.x) / 2, (pn.f.y + pn.m.y) / 2] : null;
  for (const [id, d, n] of list) {
    if (!d) continue;
    const cx = x + d.x * U, cy = y + d.y * U, r = d.r * U;
    h.blob(cx, cy, r, r * 0.97, { key: k('pn' + id), standing: 'dish', wash: PALETTE.cream, washAlpha: 0.45 * wa, irregular: 0.03, n: 12, tag: false, alpha: A * (d.alpha ?? 1) });
    const nu = clamp(pn.nucleoli ?? 0, 0, 1);
    if (nu > 0.02) {
      g.save();
      g.fillStyle = PALETTE.graphite;
      g.globalAlpha = 0.72 * nu * A * (d.alpha ?? 1);
      g.beginPath();
      const al = clamp(pn.align ?? 0, 0, 1);
      for (let i = 0; i < n; i++) {
        const q = F.nucl[i];
        let ux = cx + q[0] * r * 1.2, uy = cy + q[1] * r * 1.2;
        if (iface && al > 0) {
          const tx = x + iface[0] * U - cx, ty = y + iface[1] * U - cy;
          const L = Math.hypot(tx, ty) || 1;
          const tgx = cx + (tx / L) * r * 0.62 + q[1] * r * 0.5, tgy = cy + (ty / L) * r * 0.62 - q[0] * r * 0.5;
          ux = lerp(ux, tgx, al); uy = lerp(uy, tgy, al);
        }
        const rad = Math.max(q[2] * 0.5 * U * 1.6, 1.1 * kpx);
        g.moveTo(ux + rad, uy);
        g.arc(ux, uy, rad, 0, TAU);
      }
      g.fill();
      g.restore();
    }
  }
}

// ---- spindle --------------------------------------------------------------------------------------------------------
/** phase 0 = metaphase (plate), 0..1 anaphase (sets part), outerTo = [x, y, r] in world units toward which the outer set goes (second polar body) */
export function drawSpindle(env, o = {}) {
  const h = env.hand, g = h.ctx, kpx = 1 / env.view.scale;
  const A = o.alpha ?? 1;
  if (A < 0.02) return;
  const L = (o.len ?? 14) / 2, W = (o.wid ?? 7) / 2;
  const ca = Math.cos(o.angle ?? 0), sa = Math.sin(o.angle ?? 0);
  const X = (u, v) => [o.x + u * ca - v * sa, o.y + u * sa + v * ca];
  const pts = [];
  for (let i = 0; i <= 10; i++) { const t = -1 + i / 5; pts.push(X(t * L, W * Math.pow(Math.max(0, 1 - t * t), 0.62))); }
  for (let i = 9; i >= 1; i--) { const t = -1 + i / 5; pts.push(X(t * L, -W * Math.pow(Math.max(0, 1 - t * t), 0.62))); }
  // drop duplicate points at the poles
  const poly = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1e-6);
  h.contour(poly, { key: o.key ? o.key + '.o' : undefined, standing: o.standing ?? 'animal', wash: PALETTE.mist, washAlpha: 0.22, alpha: A, tag: false, weight: 0.8, layers: 1 });
  g.save();
  g.lineCap = 'round';
  // a few fibres, pole to pole
  g.strokeStyle = PALETTE.graphite;
  g.globalAlpha = 0.3 * A;
  g.lineWidth = 0.6 * kpx;
  g.beginPath();
  for (const f of [-0.55, -0.25, 0, 0.25, 0.55]) {
    const [ax, ay] = X(-L * 0.97, 0), [bx, by] = X(L * 0.97, 0), [mx, my] = X(0, f * W * 1.5);
    g.moveTo(ax, ay);
    g.quadraticCurveTo(mx, my, bx, by);
  }
  g.stroke();
  // chromosomes: 9 short bars in a plate; in anaphase two sets parting along the axis
  const ph = clamp(o.phase ?? 0, 0, 1);
  const sep = smoothstep(0.1, 0.9, ph) * L * 0.78;
  const sc_ = o.len ? o.len / 14 : 1;
  const barLen = 1.3 * sc_;
  g.strokeStyle = PALETTE.ink;
  g.lineWidth = Math.max(1.3 * kpx, 0.3 * sc_);
  g.globalAlpha = 0.82 * A;
  g.beginPath();
  const sets = ph > 0.08 ? [-1, 1] : [0];
  for (const s of sets) {
    for (let i = 0; i < 9; i++) {
      const v = ((i - 4) / 4) * W * 0.62;
      const jit = ((i * 7) % 5 - 2) * 0.12 * sc_;
      let [bx, by] = X(s * sep + jit, v);
      if (s > 0 && o.outerTo && ph > 0.8) { bx = lerp(bx, o.outerTo[0], (ph - 0.8) * 4); by = lerp(by, o.outerTo[1], (ph - 0.8) * 4); }
      // each chromosome a short bar along the spindle axis
      g.moveTo(bx - ca * barLen * 0.5, by - sa * barLen * 0.5);
      g.lineTo(bx + ca * barLen * 0.5, by + sa * barLen * 0.5);
    }
  }
  g.stroke();
  g.restore();
}

// ---- cumulus ---------------------------------------------------------------------------------------------------------
const CUMULI = new Map();
function cumulus(seed, n = 330) {
  const key = seed + ':' + n;
  if (CUMULI.has(key)) return CUMULI.get(key);
  const rng = makeRng(hashStr('cumulus:' + key));
  const cells = [];
  let tries = 0;
  const rMin = ZONA_OUTER_R + 24;
  while (cells.length < n && tries++ < 6000) {
    const r = rMin + (CUMULUS_R * 1.08 - rMin) * Math.sqrt(rng());
    const a = rng() * TAU;
    const rad = 5.5 + Math.pow(rng(), 1.6) * 5;
    const cx = Math.cos(a) * r, cy = Math.sin(a) * r;
    if (cells.some((c) => Math.hypot(c.x - cx, c.y - cy) < (c.rad + rad) * (rng() < 0.2 ? 0.7 : 0.95))) continue;
    cells.push({
      x: cx, y: cy, rad, r, asp: 0.68 + rng() * 0.32, rot: rng() * TAU, tone: 0.1 + rng() * 0.2,
      irr: Array.from({ length: 8 }, () => 1 + (rng() - 0.5) * 0.24), nx: (rng() - 0.5) * 0.5, ny: (rng() - 0.5) * 0.5,
      ax: 1.5 + rng() * 2.5, ay: 1.5 + rng() * 2.5, wx: 0.05 + rng() * 0.09, wy: 0.05 + rng() * 0.09, px: rng() * TAU, py: rng() * TAU,
    });
  }
  // matrix fibrils: faint curved strands (invented), radial-ish with a sideways drift
  const fibrils = [];
  for (let i = 0; i < 90; i++) {
    const a = rng() * TAU, r0 = rMin - 8 + rng() * 60, len = 40 + rng() * 90;
    fibrils.push({ a, r0, len, bend: (rng() - 0.5) * 0.5, gel: rng() });
  }
  const out = { cells, fibrils };
  CUMULI.set(key, out);
  return out;
}

export function drawCumulus(env, o = {}) {
  const h = env.hand, g = h.ctx, sc = env.view.scale;
  const U = o.unit ?? 1;
  const kx = o.x ?? 0, ky = o.y ?? 0;
  const egg = o.egg ?? { x: kx, y: ky };
  const L = o.life ?? 0;
  const lo = clamp(o.loosen ?? 0, 0, 1);
  const A = o.alpha ?? 1;
  const kk = (n) => (o.key ? o.key + '.' + n : n);
  const grow = 1 + 0.8 * lo, thin = 1 - 0.5 * lo;
  const C = cumulus(o.seed ?? 1);
  // matrix: no rim, a few washes, each fainter and wider
  [[0.62, 0.11], [0.84, 0.08], [1.04, 0.06], [1.24, 0.04]].forEach(([f, a], i) => {
    const R = CUMULUS_R * U * f * grow;
    const pts = h.blobPoints(kx, ky, R, R * 0.96, { key: kk('gelshape' + i), irregular: 0.1, n: 12 });
    h.wash(pts, { key: kk('gelwash' + i), color: i < 2 ? PALETTE.apricot : PALETTE.cream, washAlpha: a * thin, layers: 2, edge: false, alpha: A });
  });
  const cellPx = 14 * U * sc;
  const cellA = smoothstep(2.2, 6, cellPx);
  if (cellA <= 0.02) return;
  const kpx = 1 / sc;
  g.save();
  g.lineJoin = 'round';
  // fibrils of the matrix
  if (cellPx > 3) {
    g.strokeStyle = PALETTE.graphite;
    g.globalAlpha = 0.1 * A * cellA * thin;
    g.lineWidth = 0.7 * kpx;
    g.beginPath();
    for (const f of C.fibrils) {
      const r0 = f.r0 * grow * U, r1 = (f.r0 + f.len) * grow * U;
      const ax = kx + Math.cos(f.a) * r0, ay = ky + Math.sin(f.a) * r0;
      const bx = kx + Math.cos(f.a + f.bend * 0.3) * r1, by = ky + Math.sin(f.a + f.bend * 0.3) * r1;
      const mx = kx + Math.cos(f.a + f.bend) * (r0 + r1) / 2, my = ky + Math.sin(f.a + f.bend) * (r0 + r1) / 2;
      g.moveTo(ax, ay);
      g.quadraticCurveTo(mx, my, bx, by);
    }
    g.stroke();
  }
  // cells: near ones solid pencil, far ones dotted (invented); a few canvas operations per alpha level
  const eggMin = (ZONA_OUTER_R + 18) * U;
  const wob = 1 + 2 * lo;
  const lim = CUMULUS_R * 0.74 * (1 - 0.3 * lo);
  const [wx0, wy0] = env.toWorld(0, 0), [wx1, wy1] = env.toWorld(env.width, env.height);
  const vx0 = Math.min(wx0, wx1) - 16 * kpx, vx1 = Math.max(wx0, wx1) + 16 * kpx, vy0 = Math.min(wy0, wy1) - 16 * kpx, vy1 = Math.max(wy0, wy1) + 16 * kpx;
  const buckets = [[[], [], [], []], [[], [], [], []]]; // [inner solid, outer dotted][alpha level]
  for (let i = 0; i < C.cells.length; i++) {
    const c = C.cells[i];
    let X = kx + (c.x * grow + c.ax * wob * Math.sin(L * c.wx + c.px)) * U;
    let Y = ky + (c.y * grow + c.ay * wob * Math.sin(L * c.wy + c.py)) * U;
    if (o.stirAt) { const [sx, sy] = o.stirAt(X, Y); X += sx * 0.35; Y += sy * 0.35; }
    // keep clear of the egg's zona and corona (the egg may sit off the cloud's centre)
    const dx = X - egg.x, dy = Y - egg.y, d = Math.hypot(dx, dy);
    const need = eggMin + c.rad * U * 0.9;
    if (d < need) { const f = need / Math.max(d, 1e-3); X = egg.x + dx * f; Y = egg.y + dy * f; }
    const rr = c.rad * U;
    if (X + rr < vx0 || X - rr > vx1 || Y + rr < vy0 || Y - rr > vy1) continue;
    const edge = smoothstep(CUMULUS_R * 0.72, CUMULUS_R * 1.1, c.r);
    const a = cellA * (1 - 0.85 * edge) * (1 - 0.4 * lo);
    const lv = Math.min(3, Math.max(0, Math.ceil(a * 4) - 1));
    buckets[c.r < lim ? 0 : 1][lv].push({ c, X, Y });
  }
  for (let b = 0; b < 2; b++) {
    for (let lv = 0; lv < 4; lv++) {
      const lst = buckets[b][lv];
      if (!lst.length) continue;
      const a = (lv + 1) / 4;
      g.beginPath();
      for (const e of lst) {
        const c = e.c;
        smoothClosed(g, cellPts(e.X, e.Y, c.rad * U, c.rad * c.asp * U, c.rot, c.irr));
      }
      g.fillStyle = PALETTE.cream;
      g.globalAlpha = 0.26 * A * a;
      g.fill();
      g.strokeStyle = PALETTE.graphite;
      g.lineWidth = (b ? 1 : 1.15) * kpx;
      g.globalAlpha = (b ? 0.5 : 0.62) * A * a;
      g.setLineDash(b ? [1.2 * kpx, 2.6 * kpx] : []);
      g.stroke();
      g.setLineDash([]);
      if (cellPx > 7) {
        g.beginPath();
        for (const e of lst) {
          const c = e.c;
          const nx = e.X + c.nx * c.rad * U, ny = e.Y + c.ny * c.rad * U, r = c.rad * 0.42 * U;
          g.moveTo(nx + r, ny);
          g.ellipse(nx, ny, r, r * 0.8, c.rot, 0, TAU);
        }
        g.fillStyle = PALETTE.graphite;
        g.globalAlpha = (b ? 0.1 : 0.2) * A * a * (1 - 0.3 * lo);
        g.fill();
      }
    }
  }
  g.restore();
}

export function drawEggComplex(env, o = {}) {
  drawCumulus(env, { x: o.cloud?.x ?? o.x, y: o.cloud?.y ?? o.y, egg: { x: o.x, y: o.y }, seed: o.seed, life: o.life, loosen: o.loosen, stirAt: o.stirAt, unit: o.unit, key: o.key ? o.key + '.cu' : undefined, alpha: o.alpha });
  return drawEgg(env, o);
}
