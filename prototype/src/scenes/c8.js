// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 8 - The first form (weeks 2-4 from fertilisation on the 1987 ages, to week 5 on the 2010 ages).
//
// One mark on the shared strip moves through Carnegie stages 6 to 13 of preserved specimens. Three drawings
// answer it at once, all of the same child:
//   A  the whole child cut lengthways: the outer shell with its villi, the lining round it, the amnion, the
//      yolk sac, the stalk that becomes the cord, and the flat disc that folds into a curved body
//   B  the disc seen from the back (streak, rod, groove, somites, limb buds, the heart)
//   C  the disc cut across (three layers, the groove closing into a tube, the sides rolling under)
// The stage drawings are pencil (preserved specimens, redrawn from textbook descriptions). Between two stages
// the drawing is dotted: the movement between specimens is drawn by us. Nothing here is a film of a living
// embryo; no living embryo has been seen before about day 42.
//
// Figures and locators (note = womb-surround-corpus/notes/N; "journey sheet" = docs/research/
// journey-fact-sheet-chapters-0-and-6-13.md):
//   Carnegie stages 6-13, ages 1987 vs 2010 (days from fertilisation), greatest length 1987 range / 2010 mean:
//     CS6 13 | 16-18? | 0.2 | 0.3     CS7 16 | 18-21? | 0.4 | 0.6     CS8 18+-1 | 21-25 | 1-1.5 | 1.1
//     CS9 20+-1 | 25-27 | 1.5-2.5 | 1.4     CS10 22+-1 | 28-30? | 1.5-3 | 2.1     CS11 24+-1 | 28-30 | 2.5-4.5 | 3.2
//     CS12 26+-1 | 29-31 | 3-5 | 3.9     CS13 28 | 30-33 | 4-6 | 4.9 (mm)      journey sheet ch. 8 table; note 18 s3k; note 36 s2
//   streak: 0.04 mm in a 0.25 mm disc (specimen 7801); at most about half the disc's length, max about 0.7 mm
//     (stage 8)                                          journey sheet ch. 8; note 18 s3 stage 7, s4.8
//   neural groove first seen at stage 8; somites: stage 9 1-3 pairs, 10 4-12, 11 13-20, 12 21-29, 13 30 or more
//     (the middle of each range is drawn)                note 18 s3k; note 36 s2
//   stage 9 "shaped like the sole of a shoe"; closed circulation not yet present    note 18 s3 stage 9
//   neuropores: head end closes at stage 11 (day 24, 1987), tail end at stage 12 (day 26)   note 36 s2
//   folding from day 22-23 (1987), tight C with four arches and four limb buds at stage 13   note 36 top, s2
//   whole child: 1.0-2.7 mm at 13-17 days after ovulation (specimens 8672, 8360, 7801, 7802, 8602); chorion about
//     10 mm at stage 8 and about 25 mm at 4 weeks (1987 ages, 86 specimens)    TIMELINE ch. 8; note 31 s2a; note 18 s3
//   secondary yolk sac 0.1-0.3 mm at 13 days (fixed); about 3 mm at week 5 from the last period, median 3.7 mm at
//     week 6 (ultrasound, 20,272 IVF-dated pregnancies); sac median 19 mm at week 6, CRL 3.5 mm   note 31 s2a, s3a, s3b
//   amniotic cavity 0.05-0.23 mm at 13 days (fixed); no later measured size held   note 31 s2a
//   trophoblast thickness 0.07-0.485 mm at 13 days, 0.16-0.83 at 16-17 days (fixed)   note 31 s2a
//   first blood outside the embryo (yolk sac, stalk): day 13 (England), 17 (Larsen) or "3 weeks" (Sadler)   note 13 s6; note 18 s4.9
//   first beats on ultrasound: window 20-35 days after fertilisation (8 studies, mostly IVF-dated, 1990s), rate at
//     onset 65 to about 130 a minute, a pulsing tube; none before day 34 from the last period in one series
//     (0/65), all by day 37 (Britten 1994, abstract); specimen belief: begins at the start of stage 10
//     (22+-1 d on 1987 ages, 28-30? on 2010 ages)         note 29 s10, s11, s13; note 18 s3 stage 10
//   band: first maternal plasma at day 9 (fixed); no arterial openings into the spaces round the villi in presomite
//     embryos; her blood flows freely among the villi from about weeks 10-12 from the last period   note 18 s3 stage 8, s4.3; note 31 s3d
//   screen time 8 min for about 21 days: about 3,800 to 1                     TIMELINE ch. 8; journey sheet ch. 8
//
// THE OPENING (this pass): stage 6 is split as in O'Rahilly and Mueller 1987 (note 18 s3 stage 6): 6a (about 13 days; chorion 1-3 mm, cavity 0.6-2.2, disc 0.15-0.22; "axial
//   features are not evident ... in all embryos of stage 6a") and 6b (the primitive streak; chorion 2-4.5 mm, cavity 1.3-4.5, disc 0.15-0.5; the streak under a quarter of the
//   disc's length in the first 6b specimens). The strip stops at 6a (s = 6) and 6b (s = 6.4). The chapter OPENS on chapter 7's last frame (day 13: specimens 8672 and 8360,
//   the third of that day, 7801, is 6b and is drawn from 6b on), turned over: the same structures at the same sizes (the day tables of c7: figures-hatching.js childGeom, read
//   only; the rows are in figures-first-form.js), the lining above and the womb's cavity below, then eased within about a tenth of a stage into the layout of the rest of the chapter.
//   Row                    size / place at the opening (6a)                                                         locator
//   outer sac (chorion)    1.25 x 1.04 mm (8672 1.14 x 1.08; 8360 1.466 x 1.0; drawn between them, as c7 KL, KH)       note 18 s2d, s3 stage 6; note 31 s2a
//                          6b: 2.6 x 1.9 mm (7801: 1.4 x 1.9 x 2.6), stage 7: 2.5 (kept; ORM87 gives 4-9 mm as the range of stage 7)   note 18 s2d, s3 stages 6, 7
//   chorionic cavity       0.875 x 0.75 mm (8672 0.80 x 0.79; 8360 1.0 x 0.66), middle 61 um toward the lumen; 6b: 1.3 x 1.1 (7801)   note 18 s2d, s3 stage 6; c7 childGeom
//   wall (the mass)        thin wall 85 um at the pole toward the lumen, 188 um at the sides, 207 um deep; spaces (some with blood) mostly deep   note 18 s4.3; c7
//   villi                  five first villi, 58 um, in the thin wall at the pole toward the lumen (8672; note 31 s3d); clumps at the sides and deep (ORM87: shell more
//                          developed at the sides and deep: the notes' figure, 8672, is kept, as in c7); from 6.1 they come out and spread round the shell, all round by
//                          stage 7 (7802, 16 d: "branching villi over whole surface", 0.5-1 mm); secondary from stage 7 (day 16, LAR), tertiary by day 21   note 18 s3 stages 6, 7; note 31 s3d; note 13 s6
//   disc                   0.20 mm, two layers (upper 38 um, lower 12 um), thickness 58 um (8672 0.070, 8360 0.055); NO streak in 6a; 6b: streak 0.16 of the disc, at the
//                          caudal end (7801: 0.04 mm in 0.25), a few mesoderm cells; node from 6.8                  note 18 s3 stage 6
//   amnion                 cleft 190 um wide, 55 um thick, above the disc (8672 0.07 x 0.23; 8360 0.072 x 0.176)       note 18 s2d; c7 childGeom
//   secondary yolk sac     0.20 wide x 0.125 thick under the disc (8672 0.11 x 0.20; 8360 0.13 x 0.22); 7801 0.24 x 0.24, so round from 6b; the first yolk sac's three vesicles   note 18 s2d, s3 stage 6
//   blood islands          four on the yolk sac wall at the very end of day 13 (6734, Peters: 13-14 d); the rest from 6b             note 18 s3 stage 6; note 13 s6
//   stalk                  connecting stalk 64 um wide, 62 um high, at the tail end of the disc, acute angle, open toward the tail (first at 13 d)   note 18 s3 stage 6; c7
//   clot / scab            92 um half width, 30 um high over the entry at the pole toward the lumen; 7801 a large tab (drawn 1.4 times as large at 6b); gone by stage 8   note 18 s2d, s3 stage 8
//   lining                 its surface crosses the sac 140 um from the pole toward the lumen (a dome: 8330, 8360; 7802 at 16 d); widened glands, one full of blood at the
//                          base (8360); the surface healed over by stage 8 (Hertig 1968)                       note 18 s2d, s3 stages 6-8
//   ages shown             1987: day 13 (6b: 7801 13 to 13 1/2); 2010: day 16 to 18? (both halves of stage 6)                              note 18 s3k
//
// ADDED from Grossinger 2000 via corpus note 41 (drawing A, self-contained: heartSwing(), germPlaces(), drawHeartField(),
//   drawGermCells()): the heart field in front of the head end, then carried under it (note 36 s3b: Moore, Sadler, Carlson;
//   Grossinger pp. 189, 535); germ cells in the yolk-sac wall near the stalk's root, then crawling into the body
//   (corpus note 12 s2.7, Larsen: before week 4, gonads weeks 4-6; Grossinger pp. 118, 504-505). Stories: fact.8.heart-in-front,
//   .tide, .mouth-opens, .pouch-for-the-cord. Cards: `heartfield`, `germ`, and the changed text of `heart`.
//
// ADDED (this version): src/scenes/figures-form.js holds the drawing sheet (what is there and where, stage by stage, with locators) and
// four new drawings: the structures on the disc from the back, the cut across (through the streak, then the middle of the body),
// the body from the side (new closer rung; stage 12 outline traced from the NIH 3D surface model, CC BY 4.0) and the inside of the
// lengthways cut with three kinds of villi, extraembryonic mesoderm and blood islands. Proportions of stages 8-10 (aspect, places of
// somites, heart tubes, closed stretch of the tube) checked against the 3D Atlas of Human Embryology (de Bakker et al. 2016).
//
// THIRD PASS (this version): the camera of every closer rung is fitted to the drawing's own bounds at the stage shown (updateRungs) and to
// `env.free`, so that the larger side of the drawing is 0.82 of the free area's shorter side, centred, for every stage, on a phone as on a wide screen; what
// is shown follows the target rung at once (no eased state: reduced motion, still pictures, permalinks and `?rung=` show the same framing from the first
// frame); labels are placed in screen space beside the drawing, collision-checked, with leaders, short forms on a phone; the side view uses the outline
// and the places of the next chapter (figures-body.js: traced from the NIH surface models of stages 12 and 14) from stage 11 on, head up, the belly and cord to
// the left; the cut across is drawn as tissues. Limb buds: in O'Rahilly and Mueller 1987, text of stage 12 (extracted file lines 11143-11148), the first
// sign of the upper limb bud in the more advanced specimens is a condensation centred opposite somites 8-10; stage 13 summary (lines 12581-12585): definite ridges.
//
// INVENTED (listed in `invented`): shapes between stages, the stage drawings' exact outline, the sizes of sac,
// yolk sac, amnion, shell thickness and stalk between and beyond the measured ones, the lining's look, the
// villi's number and form, the cross-section's widths, the path of cells through the streak, the heart's drawn
// tempo (90 a minute, inside 65-130) and when it starts to show, the even steps of the clocks, the zoom.

import { grab, put } from './state.js';
import { tr, fmtNum, midSentence } from '../i18n/i18n.js';
import { textWidth, wrapText } from '../draw/measure.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep as ss } from '../draw/rng.js';
import { drawDorsalDetail, drawSection, sectionGeom, sectionPlaces, drawSide, sideLayout, sideBase, sideBackAt, drawInnerA, drawVillusAt } from './figures-form.js';
import { D13, drawRingSpaces, drawClotA, drawGlandsA, drawCavityBits, drawDiscLayers } from './figures-first-form.js';
import { CREDIT as NIH_CREDIT, bodyAt } from './figures-body.js';
import { placeForces } from '../draw/forces.js';
import { bodyPlacers } from './forces-body.js';

const TAU = Math.PI * 2;
const unit2 = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, t) => a + (b - a) * t;
const S_MIN = 6, S_MAX = 13;

// ---- the stages (index = stage - 6) ---------------------------------------------------------------------
const D87 = [13, 16, 18, 20, 22, 24, 26, 28];
const D10 = [[16, 18], [18, 21], [21, 25], [25, 27], [28, 30], [28, 30], [29, 31], [30, 33]];
const D10_Q = [true, true, false, false, true, false, false, false]; // the authors' question marks
const D87_PM = [false, false, true, true, true, true, true, false]; // "plus or minus one day"
const LEN87 = [[0.2, 0.2], [0.4, 0.4], [1, 1.5], [1.5, 2.5], [1.5, 3], [2.5, 4.5], [3, 5], [4, 6]];
const LEN10 = [0.3, 0.6, 1.1, 1.4, 2.1, 3.2, 3.9, 4.9];
const SOMITES = [0, 0, 0, 2, 8, 16, 25, 32];
const SOMITE_RANGE = [tr('none'), tr('none'), tr('none'), tr('1 to 3 pairs'), tr('4 to 12 pairs'), tr('13 to 20 pairs'), tr('21 to 29 pairs'), tr('30 or more pairs')];
// the whole child's outer shell and the yolk sac, mm; null = no measured value (drawn by us in between)
// stage 6 is split (6a at s = 6, 6b at s = 6.4); SAC[0] is the 6a value, the 6b value is in sacAt()
const SAC = [1.25, 2.5, 10, null, null, null, null, 25];
const YOLK = [0.2, 0.2, null, null, null, null, null, 3.7];
// the drawing's parameters per stage (our outlines, from the textbook words)
const ASPECT = [0.8, 0.76, 0.52, 0.4, 0.28, 0.28, 0.27, 0.26]; // stages 7-10 checked on 3D reconstructions (note in figures-form.js)
const HEADB = [0.0, 0.1, 0.3, 0.25, 0.2, 0.2, 0.18, 0.18];
const WAIST = [0, 0, 0.1, 0.2, 0.12, 0.06, 0, 0];
const STREAK = [0.16, 0.45, 0.5, 0.3, 0.15, 0.05, 0, 0]; // the value of stage 6 is that of 6b (7801: 0.04 mm in a disc of 0.25); 6a has none (streakAt)
const ROD = [0, 0.1, 0.3, 0.4, 0.45, 0.5, 0.5, 0.5];
const FOLDW = [0, 0, 0.34, 0.44, 0.4, 0.34, 0.3, 0.28];
const GROOVE_TOP = [0.12, 0.12, 0.12, 0.1, 0.08, 0.06, 0.05, 0.05];
const GROOVE_END = [0.6, 0.6, 0.6, 0.68, 0.78, 0.84, 0.88, 0.9];
const CLOSE0 = [0.5, 0.5, 0.5, 0.5, 0.47, 0.12, 0.05, 0.03];
const CLOSE1 = [0.5, 0.5, 0.5, 0.5, 0.56, 0.86, 0.98, 1.05];
const STAGE_WORDS = [
  tr('a flat oval disc of two layers; as at the end of the last chapter'),
  tr('the streak has lengthened and a rod begins to grow forward'),
  tr('pear-shaped; the first groove of the nervous system'),
  tr('shaped like the sole of a shoe; the first somites'),
  tr('the folds close in the middle; the body begins to fold'),
  tr('the head end of the tube closes; the body bends'),
  tr('the tail end closes; the arm buds appear'),
  tr('a tight curve with four limb buds, 4 to 6 mm long'),
];

// the second half of stage 6 (6b): the first streak
const WORDS_6B = tr('a short streak at the tail end of the disc');
const wordsOf = (s, i) => (i === 0 && subOf(s) === 'b' ? WORDS_6B : STAGE_WORDS[i]);

const idxOf = (s) => Math.max(0, Math.min(7, s - S_MIN));
function V(arr, s) {
  const x = idxOf(s), i = Math.min(6, Math.floor(x));
  return lerp(arr[i], arr[i + 1], x - i);
}
/** Interpolates in the logarithm; null entries are filled by the log-interpolation between known neighbours. */
function fillLog(arr) {
  const out = arr.slice();
  for (let i = 0; i < out.length; i++) {
    if (out[i] != null) continue;
    let a = i - 1; while (out[a] == null) a--;
    let b = i + 1; while (arr[b] == null) b++;
    out[i] = Math.exp(lerp(Math.log(arr[a] ?? out[a]), Math.log(arr[b]), (i - a) / (b - a)));
  }
  return out;
}
const SAC_F = fillLog(SAC);
const YOLK_F = fillLog(YOLK);
function LV(arr, s) {
  const x = idxOf(s), i = Math.min(6, Math.floor(x));
  return Math.exp(lerp(Math.log(arr[i]), Math.log(arr[i + 1]), x - i));
}
/** 1 when the mark rests on one of `stages`, falling to 0 between them: pencil where a specimen stands, dotted between. */
const prox = (s, stages) => Math.max(...stages.map((k) => 1 - ss(0.1, 0.32, Math.abs(s - k))));
// Stage 6 is drawn in two halves (O'Rahilly and Mueller 1987: 6a, no axial feature described; 6b, the primitive streak): the marks of the strip stand at
// s = 6 (6a) and s = 6.4 (6b); the pencil rests on both. Chapter 7's last frame (day 13) is 6a.
const S6B = 6.4;
const ALL = [6, S6B, 7, 8, 9, 10, 11, 12, 13];
/** 'a' for the first half of stage 6, 'b' for the second (s about 6.2 is the middle between the two marks). */
const subOf = (s) => (s < 6.2 ? 'a' : 'b');
/** The stage a mark at s counts as, and whether it rests on a specimen mark (6a, 6b and the whole stages). */
const STOPS = [6, S6B, 7, 8, 9, 10, 11, 12, 13];
const STOP_NAME = ['6a', '6b', '7', '8', '9', '10', '11', '12', '13'];
const stopNear = (s) => STOPS.some((q) => Math.abs(s - q) < (q === 6 || q === S6B ? 0.15 : 0.2));
/** What the mark at s says in words: the stage name ('6a', '6b', '7'...), whether it rests on a specimen mark, and the two names it lies between. */
function whereIs(s) {
  let j = 0; for (let q = 0; q < STOPS.length - 1; q++) if (s >= STOPS[q + 1] - 1e-9) j = q + 1;
  const near = stopNear(s), nj = Math.abs(s - STOPS[j]) <= Math.abs(s - STOPS[Math.min(STOPS.length - 1, j + 1)]) ? j : Math.min(STOPS.length - 1, j + 1);
  return { near, name: STOP_NAME[nj], lo: STOP_NAME[j], hi: STOP_NAME[Math.min(STOPS.length - 1, j + 1)] };
}
/** The primitive streak, as a share of the disc's length: none in 6a, a short one at the caudal end from 6b (7801: 0.04 mm of 0.25 = 0.16; the first 6b specimens under a
 *  quarter), then the table of the stages (stage 7: about half). */
const streakAt = (s) => (s < S6B ? STREAK[0] * ss(6.12, S6B, s) : s < 7 ? lerp(STREAK[0], STREAK[1], (s - S6B) / (7 - S6B)) : V(STREAK, s));
/** The outer sac's long side in mm: 6a the two specimens chapter 7 ends on (8672, 8360: drawn at 1.25), 6b the first 6b specimen (7801: 2.6), then stage 7's 2.5 (7802, 8602), then the table. */
const sacAt = (s) => (s < S6B ? Math.exp(lerp(Math.log(SAC[0]), Math.log(2.6), ss(6, S6B, s))) : s < 7 ? lerp(2.6, SAC[1], ss(S6B, 7, s)) : LV(SAC_F, s));
/** Short side over long side of the sac: 6a 1.04 / 1.25 (8672, 8360), 6b 1.9 / 2.6 (7801), round from stage 7 (as the rest of the chapter draws it). */
const sacRatio = (s) => (s < S6B ? lerp(1.04 / 1.25, 1.9 / 2.6, ss(6, S6B, s)) : lerp(1.9 / 2.6, 1, ss(S6B, 7, s)));
/** Weight of chapter 7's last picture, turned over (1 at the first frame), easing into the layout of the rest of the chapter. */
const openW = (s) => 1 - ss(6.02, 6.2, s);
/** The disc's thickness over its length: 6a 58/200 (8672, 8360: 0.055-0.07 mm), 6b 0.04/0.22 (7801), stage 7 on as before. */
const thickAt = (s) => (s < S6B ? lerp(D13.plateTh / D13.dw, 0.04 / 0.22, ss(6, S6B, s)) : lerp(0.04 / 0.22, 0.15, ss(S6B, 7, s)));
/** How far the surface of the lining has closed over the child's dome: open until stage 7 (7802, 16 d: a dome with a clot), closed by stage 8 (Hertig 1968). */
const coverAt = (s) => ss(7.2, 8, s);

const penAll = (s) => prox(s, ALL);

// age scales: the mark's day on each scheme (middle of the 2010 range), and the inverse
const D10MID = D10.map(([a, b]) => (a + b) / 2);
const dayOn = (arr, s) => V(arr, s);
function stageOfDay(arr, day) {
  if (day <= arr[0]) return S_MIN;
  for (let i = 0; i < 7; i++) if (day <= arr[i + 1]) return S_MIN + i + (day - arr[i]) / (arr[i + 1] - arr[i] || 1);
  return S_MAX + 1;
}
const WIN87 = stageOfDay(D87, 20); // first heartbeat window starts at day 20 from fertilisation
const WIN10 = stageOfDay(D10MID, 20);

// ---- drawing helpers -----------------------------------------------------------------------------------
function ink(h, kind, key, pts, w, o = {}) {
  const f = kind === 'c' ? h.contour : h.stroke;
  const base = { tag: false };
  if (o.weight != null) base.weight = o.weight;
  if (o.smooth === false) base.smooth = false;
  const a = o.alpha ?? 1;
  if (w > 0.03 && a > 0.02) f.call(h, pts, { ...base, key: key + '.p', standing: 'specimen', alpha: a * w });
  if (w < 0.97 && a > 0.02) f.call(h, pts, { ...base, key: key + '.d', standing: 'invented', alpha: a * (1 - w) });
}
function dyed(h, key, pts, color, a, layers = 2) {
  if (a < 0.015) return;
  h.wash(pts, { key: key + '.w', color, washAlpha: a, layers, edge: false });
}
function ellipsePts(cx, cy, rx, ry, n = 22, rot = 0) {
  const out = [], c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < n; i++) {
    const t = (i / n) * TAU, x = Math.cos(t) * rx, y = Math.sin(t) * ry;
    out.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return out;
}
const niceMm = (maxMm, target) => {
  let best = null;
  for (const m of [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10]) if (m <= maxMm && (best == null || Math.abs(m - target) < Math.abs(best - target))) best = m;
  return best ?? 0.05;
};
const lenWord = (lo, hi) => (lo === hi ? tr('{n} mm', { n: fmtNum(lo) }) : tr('{lo} to {hi} mm', { lo: fmtNum(lo), hi: fmtNum(hi) }));
const mmText = (m) => tr('{n} mm', { n: fmtNum(m) });

// ---- the heart's swing and the germ cells (added from Grossinger 2000 via corpus note 41; self-contained) -----------
// The heart's first tissue lies in front of the head end, beyond the edge of the flat disc (textbooks: corpus note 36 s3b),
// and is carried under the head into the chest as the head fold grows. Where it lies at the stage drawings (the rest
// is the same shape moving between them) is the textbooks'; the path between stages is ours. `cl` is the body's
// centre line from tail (index 0) to head (last), `nrm(i)` its dorsal normal, `th(t)` the body's thickness.
function heartSwing(cl, nrm, th, Lw, chest, s) {
  const N = cl.length - 1;
  const tip = cl[N], pv = cl[Math.max(0, N - 3)];
  const tl = Math.hypot(tip[0] - pv[0], tip[1] - pv[1]) || 1;
  const to = [(tip[0] - pv[0]) / tl, (tip[1] - pv[1]) / tl];
  const nn = nrm(N), t1 = th(1);
  const front = [tip[0] + to[0] * Lw * 0.075 - nn[0] * t1 * 0.1, tip[1] + to[1] * Lw * 0.075 - nn[1] * t1 * 0.1];
  const ctrl = [tip[0] + to[0] * Lw * 0.02 - nn[0] * t1 * 1.05, tip[1] + to[1] * Lw * 0.02 - nn[1] * t1 * 1.05];
  const u = ss(10.0, 12.6, s);
  const w0 = (1 - u) * (1 - u), w1 = 2 * (1 - u) * u, w2 = u * u;
  return { u, front, pos: [w0 * front[0] + w1 * ctrl[0] + w2 * chest[0], w0 * front[1] + w1 * ctrl[1] + w2 * chest[1]] };
}
/** Where the first germ cells sit on the yolk sac's wall: five places on the arc towards the stalk's root (textbook place; the count is ours). */
const GERM_ANGLES = [-72, -58, -44, -30, -16];
function germPlaces(G) {
  const rx = G.yx, ry = G.yr;
  return GERM_ANGLES.map((a) => { const t = (a * Math.PI) / 180; return [G.yc[0] + Math.cos(t) * rx, G.yc[1] + Math.sin(t) * ry]; });
}

// ---- layout ----------------------------------------------------------------------------------------------
const LAY_P = { portrait: true, A: { x: -22, y: 0, R: 100 }, B: { x: 0, y: 560, L: 190 }, C: { x: 0, y: 1100, W: 220 }, D: { x: 0, y: 1640, L: 190 }, mid: { x: 0, y: 0 }, reserve: 0 };
// the whole child (A) has the most room; the disc from the back (B) and its section (C) stand smaller beside it
// one large drawing (the whole child) and two small views in the margin; each closer rung is about one drawing
const LAY_L = { portrait: false, A: { x: -110, y: 0, R: 215 }, B: { x: 330, y: -130, L: 150 }, C: { x: 330, y: 115, W: 150 }, D: { x: 70, y: 700, L: 300 }, mid: { x: 20, y: 0 }, reserve: 0 };
function layout(e) { return e.width < e.height * 0.9 ? LAY_P : LAY_L; }

// ---- the camera and the labels (screen space) --------------------------------------------------------------------------
const FILL = 0.82; // a closer rung's drawing takes this share of the free area's limiting side
const boxOf = (pts) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } return [x0, y0, x1, y1]; };
/** Where the camera must stand so that `box` (world: x0, y0, x1, y1) sits in the middle of the free area and its larger side is FILL of the free area's shorter side. */
function fitBox(e, box, fill = FILL) {
  const f = e.free, bw = Math.max(1e-6, box[2] - box[0]), bh = Math.max(1e-6, box[3] - box[1]);
  const sc = (fill * Math.min(f.w, f.h)) / Math.max(bw, bh); // the larger side of the box takes FILL of the shorter side of the free area
  return { x: (box[0] + box[2]) / 2, y: (box[1] + box[3]) / 2, span: Math.min(f.w, f.h) / sc };
}
// short forms for the phone (the long form stays in the cards)
const SHORT = {
  eye: tr('eye'), ear: tr('ear'), brain: tr('brain'), heart: tr('heart'), arch: tr('arches'), som: tr('somites'), tube: tr('neural tube'), arm: tr('arm bud'), leg: tr('leg bud'), gut: tr('gut'),
  yolk: tr('yolk sac'), cord: tr('cord'), lin: tr('lining'), wcav: tr('womb cavity'), rnp: tr('head opening'), cnp: tr('tail opening'), liver: tr('liver'), tail: tr('tail bud'), epi: tr('upper layer'), mid: tr('middle layer'), hyp: tr('lower layer'),
  streak: tr('streak groove'), int: tr('middle strip'), coel: tr('body cavity'), ao: tr('aortae'), amn: tr('amnion'), skin: tr('skin'), rod: tr('rod'), crest: tr('neural crest'),
};
const SPANS = {
  all: 575, side: 400, body: 340, plan: 300, section: 270, // wide screens
  whole: 290, bodyP: 200, planP: 260, sectionP: 240, sideP: 360, // phones
};
const RUNGS_LAND = [
  { id: 'all', label: tr('All three drawings'), x: 0, y: 0, span: 575, follow: 1, spanUm: null },
  { id: 'body', label: tr('The body inside its sac'), x: 0, y: 0, span: 340, follow: 1, spanUm: null },
  { id: 'plan', label: tr('The disc, from the back'), x: 0, y: 0, span: 300, follow: 1, spanUm: null },
  { id: 'section', label: tr('The disc, cut across'), x: 0, y: 0, span: 270, follow: 1, spanUm: null },
  { id: 'side', label: tr('The body, from the side'), x: 0, y: 0, span: 400, follow: 1, spanUm: null },
];
const RUNGS_PORT = [
  { id: 'whole', label: tr('The whole child, cut lengthways'), x: 0, y: 0, span: 290, follow: 1, spanUm: null },
  { id: 'body', label: tr('The body inside its sac'), x: 0, y: 0, span: 200, follow: 1, spanUm: null },
  { id: 'plan', label: tr('The disc, from the back'), x: 0, y: 0, span: 260, follow: 1, spanUm: null },
  { id: 'section', label: tr('The disc, cut across'), x: 0, y: 0, span: 240, follow: 1, spanUm: null },
  { id: 'side', label: tr('The body, from the side'), x: 0, y: 0, span: 360, follow: 1, spanUm: null },
];
const PANEL_RUNGS = { A: ['all', 'whole', 'body'], B: ['all', 'plan'], C: ['all', 'section'], D: ['side'] };


// ---- the scene -------------------------------------------------------------------------------------------
const scene = {
  id: 'c8',
  chapter: 8,
  title: tr('The first form'),
  blurb: tr('disc, streak, midline, heart, folding, cord'),
  built: true,
  stripRows: (w) => (w < 700 ? 1.45 : 1.5), // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: tr('Drag along the strip and the flat disc folds into a body. Hold anything to ask how we know.'),
  thresholdText: tr('A curved body a few millimeters long, with a cord, inside its sac. Next: the first people to find out.'),

  clocks: [
    { id: 'weeks', label: tr('The weeks'), rate: 3800, sentence: tr('One second here is a little over an hour there. The three weeks pass in about eight minutes. The stages are drawn in equal steps; in the specimens they are not equal in length.') },
    { id: 'days', label: tr('The days'), rate: 14400, sentence: tr('One second here is four hours there. The three weeks pass in about two minutes. The stages are drawn in equal steps.') },
    { id: 'beat', label: tr('A heartbeat'), rate: 1, sentence: tr('One second here is one second there. The stage hardly moves; the small beat runs at about ninety a minute.') },
  ],
  defaultClock: 'weeks',

  rungs: RUNGS_LAND,
  defaultRung: 0,

  factoids: [
    { id: 'fact.all.preserved-specimens', at: 25 },
    { id: 'fact.8.heart-in-front', at: 90 },
    { id: 'fact.8.first-blood-outside', at: 150 },
    { id: 'fact.8.heartbeat-window', at: 250 },
    { id: 'fact.8.tide', at: 300 },
    { id: 'fact.8.mouth-opens', at: 340 },
    { id: 'fact.8.pouch-for-the-cord', at: 380 },
    { id: 'fact.band.her-blood-comes-late', at: 410 },
  ],

  hard: [],

  invented: [
    tr('the opening, chapter 7\'s last picture turned over: how far the little dome stands out of the lining (140 micrometers, chapter 7\'s figure), the surface line of the lining, the number and place of the widened glands, the number and shape of the spaces in the shell\'s wall and which hold blood, the number of the clumps and first villi and their form, the vesicles and strands in the cavity, the size of the clot at the second half of stage 6, and the ease from that picture into the layout of the rest of the chapter'),
    tr('the spread of the villi from the end toward the cavity round the whole shell between stage 6 and stage 7, the growth of the shell from 1.25 to 2.6 mm between the two halves of stage 6, the closing of the lining\'s surface over the dome between stages 7 and 8, and where the mark of 6b stands on the strip'),
    tr('the movement between one specimen stage and the next (growth of the streak, the groove closing, the folding): drawn by us, dotted; nobody has filmed it'),
    tr('the outline at each stage: redrawn by us from the textbook words ("the sole of a shoe," "a tight C"), not traced from any one specimen'),
    tr('the size of the outer shell at stages 9 to 12, of the yolk sac between the measured sizes, of the amnion after the first two stages, and the thickness of the shell'),
    tr('how the mother\'s lining looks round the sac, the number and form of the villi, and the width and path of the stalk'),
    tr('the cut across the middle: its widths and thicknesses are only a sketch; the cells\' path through the streak is a dotted guess'),
    tr('the heart\'s small beat: its tempo (ninety a minute, inside the 65 to about 130 measured), its form, and that it shows from stage 10 on'),
    tr('the zoom (the picture draws back only part of the way as the child grows; the bars tell the true size), and the even steps of the clocks'),
    tr('the heart\'s first tissue in front of the head (stages 8 to 9) and its swing under the head into the chest (stages 10 to 12): where it lies at the stage drawings is the textbooks\', its look and the path between them are ours'),
    tr('the cut across: every width and thickness, the number and shape of the cells, the size of the amnion and of the yolk sac beside the body, the path of the neural crest and of the cells through the streak, and where the cut is taken (through the streak at stages 6 and 7, through the middle of the body later); the tissues drawn at stages 9, 11 and between are interpolated between the keys at 6/7, 8, 10 and 12'),
    tr('the living form in the side view: from stage 11 on the outline is the traced one of the next chapter, unchanged (where the surface model had the cut edges of the membranes, the outline keeps small dents that are not part of a living body); the whole amnion bag, the full round yolk sac, the cord running on to the shell; posture in life (the C of stages 12 and 13 may be partly an effect of fixing; no source gives the living posture)'),
    tr('the drawing from the side: the plate of stages 8 to 10 (flat, its head and tail curling toward the belly) and its blend into the traced outline between stages 10 and 11; stage 13 is our blend of the traced outlines of stages 12 and 14; the yolk sac (drawn smaller beside the body than measured: 3.7 mm on scans against 4.9 mm for the body, to keep the picture on the page), the stalk and cord, the blood islands, the brain\'s outline, the gut'),
    tr('the feature positions on the side view (from stage 11 on those of the next chapter: eye, ear, mouth, heart, liver, limb buds, cord, read by eye from the shaded models) and on the picture from the back (arches, ear, eye, limb buds, heart tubes) are read from the models and the textbook words; their sizes and look are ours; the somites are drawn evenly spaced behind the ear, their count is the middle of the range of each stage'),
    tr('the three kinds of villi: their number, form and length; the pale lining of the shell; the number and place of the blood islands'),
    tr('the inside of the lengthways cut (neural tube, rod, gut, aortae, allantois): the lines are ours; their places along the body are the textbooks\' and the 3D reconstructions\''),
    tr('the cells that may become eggs or sperm: a few dots on the yolk sac\'s wall from stage 9 and the first two setting off along a dotted path at the end (the place is the textbooks\'; the count, the look and the path are ours)'),
  ],

  create(env) {
    if (layout(env).portrait) scene.rungs = RUNGS_PORT;
    else scene.rungs = RUNGS_LAND;
    return {
      e: env,
      fade: { A: 1, B: 1, C: 1, D: 0 },
      s: S_MIN, // the mark, in stages 6..13
      life: 0, // wall seconds for the heart's small beat
      dragAt: -99,
      reached: false,

      update(dt, e) {
        this.life += dt;
        for (const k of ['A', 'B', 'C', 'D']) this.fade[k] = this.snap(e) ? this.target(e, k) : this.fade[k] + (this.target(e, k) - this.fade[k]) * Math.min(1, dt * 6);
        if (this.life - this.dragAt > 0.5) this.s = Math.min(S_MAX, this.s + dt * e.clock.rate * 3.858e-6);
        if (this.s >= S_MAX - 0.005) this.reached = true;
      },

      // ---------------------------------------------------------------- which drawing the rung shows, and where the camera stands
      // The target rung decides at once what is shown; the panels cross-fade only while the camera is gliding. With reduced motion, with a
      // still picture, once the camera has settled (a permalink, `?rung=`, a seek) the drawing is that of the rung from the first frame.
      rungId(e) { return scene.rungs[e.view.rungIndex]?.id; },
      snap(e) { return !!(e.reduced || e.still || e.view.settled); },
      target(e, k) { return PANEL_RUNGS[k].includes(this.rungId(e)) ? 1 : 0; },
      alpha(e, k) { return this.snap(e) ? this.target(e, k) : this.fade[k]; },
      updateRungs(e) {
        const Ly = layout(e), s = this.s, R = scene.rungs;
        const put = (id, b) => { const r = R.find((q) => q.id === id); if (r) { r.x = b.x; r.y = b.y; r.span = b.span; r.follow = 0; } };
        if (Ly.portrait) put('whole', { x: Ly.A.x, y: Ly.A.y, span: 290 });
        else put('all', { x: Ly.mid.x, y: Ly.mid.y, span: 575 });
        const id = this.rungId(e);
        // only the rung being shown is fitted (the others are fitted when they are asked for)
        if (id === 'body') put('body', fitBox(e, this.boxBody(e)));
        else if (id === 'plan') put('plan', fitBox(e, this.boxPlan(e)));
        else if (id === 'section') put('section', fitBox(e, this.boxSection(e)));
        else if (id === 'side') put('side', fitBox(e, this.boxSide(e)));
      },
      // how much of the free area the drawing of the current rung takes (for the checks): limiting share, height and width shares, offset of the middle
      fillInfo(e) {
        const id = this.rungId(e), f = e.free, sc = e.view.scale;
        const box = id === 'body' ? this.boxBody(e) : id === 'plan' ? this.boxPlan(e) : id === 'section' ? this.boxSection(e) : id === 'side' ? this.boxSide(e) : null;
        if (!box) return { id };
        const bw = (box[2] - box[0]) * sc, bh = (box[3] - box[1]) * sc, c = e.toScreen((box[0] + box[2]) / 2, (box[1] + box[3]) / 2);
        const r = (v) => Math.round(v * 1000) / 1000;
        return { id, fill: r(Math.max(bw / f.w, bh / f.h)), h: r(bh / f.h), w: r(bw / f.w), shorter: r(Math.max(bw, bh) / Math.min(f.w, f.h)), dx: Math.round(c[0] - f.cx), dy: Math.round(c[1] - f.cy), free: [Math.round(f.w), Math.round(f.h)] };
      },
      boxBody(e) {
        const G = this.geomA(e, this.s), A = layout(e).A, pts = [];
        const ext = G.f * 0.7 * Math.PI;
        for (let i = 0; i <= 16; i++) { const t = lerp(Math.PI - ext, TAU + ext, i / 16); pts.push([A.x + G.cen[0] + Math.cos(t) * G.arx, A.y + G.acy + Math.sin(t) * G.ary]); }
        G.outline.forEach((q) => pts.push([A.x + q[0], A.y + q[1]]));
        if (G.yr > 0.8) pts.push([A.x + G.yc[0] - G.yx, A.y + G.yc[1] - G.yr], [A.x + G.yc[0] + G.yx, A.y + G.yc[1] + G.yr]);
        const bx = boxOf(pts), size = Math.max(bx[2] - bx[0], bx[3] - bx[1]);
        const reach = (q) => Math.max(bx[0] - q[0], q[0] - bx[2], bx[1] - q[1], q[1] - bx[3], 0);
        const st = G.stalk.map((q) => [A.x + q[0], A.y + q[1]]);
        for (const q of st) if (reach(q) <= 0.2 * size) pts.push(q);
        const b2 = boxOf(pts), pad = 0.03 * Math.max(b2[2] - b2[0], b2[3] - b2[1]);
        const bb = [b2[0] - pad, b2[1] - pad, b2[2] + pad, b2[3] + pad];
        // at the opening the whole sac is in the picture, as in chapter 7's last frame; the camera comes in to the disc as the disc is told apart (6a to 6b)
        const w = 1 - ss(6.15, 6.7, this.s);
        if (w < 0.001) return bb;
        const eb = [A.x - G.rx * 1.08, A.y - G.ry * 1.08, A.x + G.rx * 1.08, A.y + G.ry * 1.08 + D13.clotPh * G.kk * 1.5];
        return [lerp(bb[0], eb[0], w), lerp(bb[1], eb[1], w), lerp(bb[2], eb[2], w), lerp(bb[3], eb[3], w)];
      },
      boxPlan(e) {
        const Ly = layout(e), B = Ly.B, L = B.L, k = L / 270, s = this.s, halfW = this.outlineB(L, s);
        let xm = 0; for (let i = 0; i <= 20; i++) xm = Math.max(xm, halfW(i / 20));
        const xr = Math.max(xm, halfW(0.5) + 12 * k + 4);
        let y1 = B.y + L / 2 + 10 * k, y0 = B.y - L / 2 - 10 * k, x1 = xr;
        const stalkA = 1 - ss(11.2, 12.6, s); if (stalkA > 0.02) y1 = Math.max(y1, B.y + L / 2 + 36 * k * stalkA);
        const yk = 1 - ss(10.0, 11.4, s);
        if (yk > 0.03) { y1 = Math.max(y1, B.y + L * 0.12 + L * 0.5 * yk); x1 = Math.max(x1, lerp(L * 0.5, (halfW(0.5) * 1.55 + 22 * k) * 0.88, ss(6.15, 6.6, s)) * yk); }
        return [B.x - x1, y0, B.x + x1, y1];
      },
      boxSection(e) {
        const Ly = layout(e), C = Ly.C, U = C.W / 2, g = sectionGeom(this.s, Ly.portrait);
        return [C.x + g.box[0] * U, C.y + g.box[1] * U, C.x + g.box[2] * U, C.y + g.box[3] * U];
      },
      yolkRatio(s) { return LV(YOLK_F, s) / LV(LEN10, s); },
      boxSide(e) {
        const D = layout(e).D, lay = sideLayout(this.s, this.yolkRatio(this.s)), L = D.L;
        return [D.x + lay.box[0] * L, D.y + lay.box[1] * L, D.x + lay.box[2] * L, D.y + lay.box[3] * L];
      },

      // ---------------------------------------------------------------- geometry shared by draw and elements
      geomA(e, s) {
        const key = s + (layout(e).portrait ? 'p' : 'l');
        if (this._gk === key) return this._gv;
        this._gv = this.geomA0(e, s); this._gk = key;
        return this._gv;
      },
      geomA0(e, s) {
        const L0 = layout(e).A;
        const sacMm = sacAt(s);
        const R = L0.R * Math.pow(sacMm / 25, 0.16);
        const u = R / (sacMm / 2); // world units per mm in this drawing (along the sac's long side)
        const kk = u / 1000; // world units per micrometre
        const m = openW(s); // 1: chapter 7's last picture, turned over; 0: the layout of the rest of the chapter
        const ry = R * sacRatio(s); // the sac is an oval at stage 6 (1.25 x 1.04 mm; 6b 2.6 x 1.9), round from stage 7
        const twReg = Math.max(2.5, Math.min(0.2 * R, V([0.28, 0.4, 0.38, 0.34, 0.3, 0.25, 0.2, 0.15], s) * u)); // the shell's thickness as before
        // the cavity inside the shell: 6a 0.875 x 0.75 mm (c7 childGeom), 6b 1.3 x 1.1 (7801), then the shell's thickness as before; its middle lies a little toward the pole at
        // the lumen (here: down) at 6a, as in chapter 7
        const inx = s < S6B ? R * lerp(D13.ac / D13.a, 0.5, ss(6, S6B, s)) : lerp(R * 0.5, R - twReg, ss(S6B, 7, s));
        const iny = s < S6B ? ry * lerp(D13.bc / D13.b, 1.1 / 1.9, ss(6, S6B, s)) : lerp(ry * 1.1 / 1.9, R - twReg, ss(S6B, 7, s));
        const icy = D13.cy * kk * (1 - ss(6.1, 6.6, s));
        const Lw = LV(LEN10, s) * u;
        const f = ss(8.5, 13, s);
        const kap = (f * 1.15 * Math.PI) / Lw;
        const arc = (a) => (Math.abs(kap) < 1e-6 ? [-a, 0] : [-Math.sin(kap * a) / kap, (1 - Math.cos(kap * a)) / kap]);
        const N = 28, raw = [];
        for (let i = 0; i <= N; i++) raw.push(arc(-Lw / 2 + (i / N) * Lw));
        const xs = raw.map((p) => p[0]), ys = raw.map((p) => p[1]);
        const tx = lerp(-0.12 * R, 0, m), ty = lerp(-0.1 * R, D13.plateY * kk, m); // where the disc's middle lies
        const ox = tx - (Math.min(...xs) + Math.max(...xs)) / 2;
        const oy = ty - (Math.min(...ys) + Math.max(...ys)) / 2 - f * 0.0;
        const cl = raw.map((p) => [p[0] + ox, p[1] + oy]);
        // thickness: a thin plate, then a body
        const tk = lerp(thickAt(s), 0.32, f);
        const th = (t) => { // t in 0..1 from tail to head
          const prof = Math.pow(Math.max(0.0001, 1 - Math.pow(2 * t - 1, 2)), 0.4);
          const head = 1 + 0.45 * f * ss(0.45, 1, t);
          return Math.max(Lw * tk * prof * head, 3 * prof);
        };
        const nrm = (i) => {
          const a = cl[Math.max(0, i - 1)], b = cl[Math.min(N, i + 1)];
          const tx2 = b[0] - a[0], ty2 = b[1] - a[1], l = Math.hypot(tx2, ty2) || 1;
          return [-ty2 / l, tx2 / l];
        };
        const dors = [], vent = [];
        for (let i = 0; i <= N; i++) {
          const n = nrm(i), t = th(i / N);
          dors.push([cl[i][0] + n[0] * t * 0.55, cl[i][1] + n[1] * t * 0.55]);
          vent.push([cl[i][0] - n[0] * t * 0.45, cl[i][1] - n[1] * t * 0.45]);
        }
        const outline = dors.concat(vent.slice().reverse());
        const mid = Math.round(N * 0.5);
        const nm = nrm(mid);
        const belly = [cl[mid][0] - nm[0] * th(0.5) * 0.45, cl[mid][1] - nm[1] * th(0.5) * 0.45];
        // yolk sac, below the belly, on a stalk that narrows as the body folds: 6a the second yolk sac of chapter 7 (0.20 wide x 0.125 thick), then round
        const yrR = (LV(YOLK_F, s) * u) / 2;
        const gap = f * (0.1 * Lw + yrR * 0.5);
        const ycR = [belly[0], belly[1] + yrR * 0.85 + gap];
        const yr = lerp(yrR, (D13.yh / 2) * kk, m), yx = lerp(yrR * 1.2, (D13.yw / 2) * kk, m);
        const yc = [lerp(ycR[0], belly[0], m), lerp(ycR[1], D13.yc * kk, m)];
        // the stalk to the shell wall: 6a a short column at the tail end of the disc, from the cavity's wall to the disc's end (c7: 64 um wide, 62 um high); later from the
        // tail's belly side to the wall, up and to the right
        const ia = Math.round(N * lerp(0.1, 0.34, f));
        const nt = nrm(ia);
        const p0R = [cl[ia][0] - nt[0] * th(ia / N) * 0.4, cl[ia][1] - nt[1] * th(ia / N) * 0.4];
        const pa = -0.55;
        const wallR = [Math.cos(pa) * (R - 1), Math.sin(pa) * (ry - 1)];
        const ctrlR = [lerp(p0R[0], wallR[0], 0.5) - 0.05 * R, lerp(p0R[1], wallR[1], 0.5) + 0.12 * R];
        const sx0 = (D13.u1 + D13.ws / 2) * kk;
        const wallO = [sx0, icy - iny * Math.sqrt(Math.max(0, 1 - (sx0 / inx) * (sx0 / inx)))];
        const p0O = [sx0, wallO[1] + D13.hgt * kk];
        const ctrlO = [(p0O[0] + wallO[0]) / 2, (p0O[1] + wallO[1]) / 2];
        const p0 = [lerp(p0R[0], p0O[0], m), lerp(p0R[1], p0O[1], m)];
        const wall = [lerp(wallR[0], wallO[0], m), lerp(wallR[1], wallO[1], m)];
        const ctrl = [lerp(ctrlR[0], ctrlO[0], m), lerp(ctrlR[1], ctrlO[1], m)];
        const sw = lerp(Math.max(3, R * lerp(0.05, 0.034, f)), D13.ws * kk, m);
        const stalk = [];
        for (let i = 0; i <= 12; i++) {
          const t = i / 12, x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * ctrl[0] + t * t * wall[0], y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * ctrl[1] + t * t * wall[1];
          stalk.push([x, y]);
        }
        const heartI = Math.round(N * 0.72);
        const nh = nrm(heartI);
        const chest = [cl[heartI][0] - nh[0] * th(heartI / N) * 0.28, cl[heartI][1] - nh[1] * th(heartI / N) * 0.28];
        const hs = heartSwing(cl, nrm, th, Lw, chest, s);
        const heart = hs.pos;
        // the amnion: a cleft over the disc (6a: 190 um wide, 55 um thick, c7), then a bag round the curved body
        const cen = [(Math.min(...cl.map((p) => p[0])) + Math.max(...cl.map((p) => p[0]))) / 2, (Math.min(...cl.map((p) => p[1])) + Math.max(...cl.map((p) => p[1]))) / 2];
        const arx = lerp(Lw * lerp(0.62, 0.72, f), (D13.aw / 2) * kk, m), ary = lerp(Lw * lerp(0.17, 0.62, f), D13.am * kk + 0.55 * Lw * tk, m);
        const acy = cen[1] - Lw * lerp(0.0, 0.02, f);
        return { L0, R, rx: R, ry, inx, iny, icy, kk, m, u, Lw, f, cl, outline, dors, vent, belly, yr, yx, yc, stalk, sw, p0, wall, heart, heartFront: hs.front, heartU: hs.u, heartR: Lw * 0.045, cen, arx, ary, acy, mmPer: 1 / u };
      },

      // ---------------------------------------------------------------- draw
      draw(g, e) {
        const h = e.hand, s = this.s, Ly = layout(e);
        const pw = penAll(s);
        // only what the rung shows is drawn (a view that has faded out costs nothing); labels are collected, then placed in screen space
        const labels = [];
        const F = { A: this.alpha(e, 'A'), B: this.alpha(e, 'B'), C: this.alpha(e, 'C'), D: this.alpha(e, 'D') };
        // a closer rung's picture ends where the free area ends (the shell and the villi run off the page above the strip, not through it)
        const rid = this.rungId(e), clip = rid !== 'all' && rid !== 'whole';
        if (clip) {
          const a = e.toWorld(0, e.free.y0), b = e.toWorld(e.width, e.free.y1);
          g.save(); g.beginPath(); g.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.clip();
        }
        if (F.A > 0.05) this.drawA(g, e, h, s, Ly, pw, F.A, labels);
        if (F.B > 0.05) this.drawB(g, e, h, s, Ly, pw, F.B, labels);
        if (F.C > 0.05) this.drawC(g, e, h, s, Ly, pw, F.C, labels);
        if (F.D > 0.05) this.drawD(g, e, h, s, Ly, pw, F.D, labels);
        if (clip) g.restore();
        this.placeLabels(e, labels, Math.max(F.A, F.B, F.C, F.D));
        this.drawStripBlock(g, e, h, s, Ly);
      },

      // Labels in screen pixels: each stays inside the free area, none overlaps another label, the title or the scale bar, and a thin leader
      // runs from the label to the thing it names. On a phone the short forms are used and the least important ones are left out (the cards keep them).
      placeLabels(e, items, fade) {
        const id = this.rungId(e);
        if (!items.length && id === 'all') return;
        const f = e.free, compact = e.width < 560, size = compact ? 10.5 : 12.5, pad = 3;
        const placed = [];
        const frame = this.frameInfo(e);
        e.screen((g) => {
          const hh = e.hand;
          const wOf = (t) => textWidth(t, size);
          // the title (top left) and the scale bar (bottom left) of a closer rung, drawn here so that they stay in the free area
          if (frame) {
            // the title: a second line where it would run past the free area (a longer language on a phone)
            const ts = compact ? 12 : 14, tl = wrapText(frame.title, f.w - 28, ts);
            tl.forEach((t, j) => hh.label(t, f.x0 + 14, f.y0 + 14 + j * (ts + 4), { key: 'fr.title' + (j ? j : ''), size: ts, align: 'left', alpha: 0.95 * fade }));
            const tw = Math.max(...tl.map((t) => textWidth(t, ts)));
            placed.push([f.x0 + 14 - pad, f.y0 + 14 - ts - pad, f.x0 + 14 + tw + pad, f.y0 + 14 + (tl.length - 1) * (ts + 4) + 6 + pad]);
            if (frame.bar) {
              const { px, text } = frame.bar, bx = f.x0 + 16, by = f.y1 - 14;
              hh.stroke([[bx, by], [bx + px / 2, by], [bx + px, by]], { key: 'fr.bar', standing: 'specimen', weight: 1.3, tag: false, smooth: false, alpha: fade });
              hh.stroke([[bx, by - 4], [bx, by + 4]], { key: 'fr.barl', standing: 'specimen', weight: 1, tag: false, smooth: false, alpha: fade });
              hh.stroke([[bx + px, by - 4], [bx + px, by + 4]], { key: 'fr.barr', standing: 'specimen', weight: 1, tag: false, smooth: false, alpha: fade });
              hh.label(text, bx + px + 8, by + 4, { key: 'fr.barlab', size: 12, align: 'left', alpha: 0.9 * fade });
              placed.push([bx - pad, by - 8, bx + px + 12 + wOf(text) + pad, by + 8]);
            }
          }
          const list = items.filter((q) => q.alpha > 0.3).map((q) => ({ ...q, text: compact ? (SHORT[q.id] ?? q.text) : q.text, sp: e.toScreen(q.ax, q.ay) }));
          list.sort((a, b) => (a.id.startsWith('in.') ? 1 : 0) - (b.id.startsWith('in.') ? 1 : 0)); // the main names first
          const keep = compact ? list.slice(0, 8) : list;
          const widths = keep.map((q) => wOf(q.text));
          const order = keep.map((q, i) => i).sort((a, b) => keep[a].sp[1] - keep[b].sp[1]);
          const hit = (r) => placed.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
          // the drawing's own box on the screen: labels go beside it, never on it
          const wb = this.rungBox(e), kb = wb ? [e.toScreen(wb[0], wb[1]), e.toScreen(wb[2], wb[3])] : null;
          const KB = kb ? [kb[0][0] - 8, kb[0][1] - 8, kb[1][0] + 8, kb[1][1] + 8] : null;
          for (const i of order) {
            const q = keep[i], w = widths[i], [sx, sy] = q.sp;
            if (sx < f.x0 - 20 || sx > f.x1 + 20 || sy < f.y0 - 20 || sy > f.y1 + 20) continue;
            let best = null;
            const sides = q.side === 'r' ? [1, -1] : [-1, 1];
            search: for (const sg of sides) for (const col of [0, 1, 2]) for (const dy of [0, -14, 14, -28, 28, -42, 42, -58, 58, -76, 76, -96, 96, -120, 120, -150, 150]) {
              const x0 = KB ? (sg > 0 ? KB[2] + 4 + col * 64 : KB[0] - 4 - w - col * 64) : (sg > 0 ? sx + 10 + col * 60 : sx - 10 - w - col * 60), y0 = sy + dy - size * 0.8;
              const r = [x0 - pad, y0 - pad, x0 + w + pad, y0 + size + pad + 2];
              if (r[0] < f.x0 + 2 || r[2] > f.x1 - 2 || r[1] < f.y0 + 2 || r[3] > f.y1 - 2) continue;
              if (hit(r)) continue;
              best = { r, x: sg > 0 ? x0 : x0 + w, align: sg > 0 ? 'left' : 'right', y: sy + dy + 4, sg };
              break search;
            }
            if (!best && KB) {
              // no room at the sides (a phone): above or below the drawing, over the anchor
              search2: for (const up of [true, false]) for (let k = 0; k < 6; k++) {
                const y0 = up ? KB[1] - 2 - (k + 1) * (size + 7) : KB[3] + 2 + k * (size + 7), x0 = Math.max(f.x0 + 4, Math.min(f.x1 - w - 4, sx - w / 2));
                const r = [x0 - pad, y0 - pad, x0 + w + pad, y0 + size + pad + 2];
                if (r[0] < f.x0 + 2 || r[2] > f.x1 - 2 || r[1] < f.y0 + 2 || r[3] > f.y1 - 2 || hit(r)) continue;
                best = { r, x: x0, align: 'left', y: y0 + size * 0.8, sg: 1, vert: up ? -1 : 1 };
                break search2;
              }
            }
            if (!best) continue;
            placed.push(best.r);
            hh.label(q.text, best.x, best.y, { key: 'lab.' + q.id, size, align: best.align, alpha: 0.92 * q.alpha * fade });
            const ex = best.vert ? (best.r[0] + best.r[2]) / 2 : best.sg > 0 ? best.r[0] + pad - 2 : best.r[2] - pad + 2, ey = best.vert ? (best.vert < 0 ? best.r[3] - 2 : best.r[1] + 2) : best.y - size * 0.3;
            hh.stroke([[ex, ey], [(ex + sx) / 2, (ey + sy) / 2], [sx, sy]], { key: 'lab.ld.' + q.id, standing: 'invented', alpha: 0.5 * q.alpha * fade, weight: 0.7, tag: false, smooth: false });
          }
        });
      },
      // the world box of what the current rung draws (null on the overview)
      rungBox(e) {
        const id = this.rungId(e);
        return id === 'body' ? this.boxBody(e) : id === 'plan' ? this.boxPlan(e) : id === 'section' ? this.boxSection(e) : id === 'side' ? this.boxSide(e) : null;
      },
      // the title and the scale bar of the closer rungs (screen pixels), or null on the overview
      frameInfo(e) {
        const id = this.rungId(e), s = this.s;
        if (id === 'all') return null;
        const sc = e.view.scale, Ly = layout(e);
        let title, wu, mmL = LV(LEN10, s);
        if (id === 'plan') { title = s > 10.2 ? tr('The disc, from the back, drawn unrolled') : tr('The disc, seen from the back'); wu = Ly.B.L / mmL; }
        else if (id === 'section') { title = s < 6.2 ? tr('Cut across the disc: two layers (a sketch)') : s < 7.8 ? tr('Cut across the disc, through the streak (a sketch)') : s < 9 ? tr('Cut across the middle of the disc (a sketch)') : tr('Cut across the middle of the body (a sketch)'); wu = null; }
        else if (id === 'side') { title = s < 8.5 ? tr('The disc, from the side (still flat)') : tr('The body, from the side (head up, the cord to the left)'); wu = Ly.D.L / mmL; }
        else { title = tr('The body inside its sac, cut lengthways'); wu = this.geomA(e, s).u; }
        if (id === 'whole') title = tr('The whole child, cut lengthways');
        if ((id === 'body' || id === 'whole') && s < 6.7) title = tr('The child of the last chapter, turned over');
        let bar = null;
        if (wu) {
          const mm = niceMm(80 / (wu * sc), 50 / (wu * sc));
          bar = { px: mm * wu * sc, text: mmText(mm) };
        }
        return { title, bar };
      },

      // ---- A: the whole child, cut lengthways
      drawA(g, e, h, s, Ly, pw, va, labels) {
        const G = this.geomA(e, s), { R, u, rx, ry, inx, iny, icy, kk } = G, A = Ly.A;
        const P = ([x, y]) => [A.x + x, A.y + y];
        const PS = (pts) => pts.map(P);
        const sacPen = prox(s, [6, S6B, 7, 8, 13]);
        const yolkPen = prox(s, [6, S6B, 7, 13]);
        const amnPen = prox(s, [6, S6B, 7]);
        const cover = coverAt(s);
        // the lining of the womb: at the opening (13 days) the surface of it crosses the sac 140 um from its pole toward the lumen: the child stands out as a little dome
        // under a clot (chapter 7's last picture, turned over: the lining is above, the womb's cavity below); by stage 8 the surface has closed over it
        const surfY = A.y + ry - D13.topDome * kk, clipY = lerp(surfY, A.y + 4 * R, cover);
        const lined = cover < 0.995;
        if (lined) { g.save(); g.beginPath(); g.rect(A.x - 4 * R, A.y - 4 * R, 8 * R, clipY - (A.y - 4 * R)); g.clip(); }
        // the lining: a pale wash, ours
        h.blob(A.x + 0.02 * R, A.y + 0.1 * R, R * 1.24, Math.max(ry, R * 0.9) * 1.22, { key: 'A.lin', standing: 'invented', wash: PALETTE.rose, washAlpha: 0.17, irregular: 0.05, n: 16, tag: false, alpha: 0.6, weight: 0.8 });
        // the lining of the womb round the shell: spaces filled with the mother's blood (lacunae) between the villi, one path (ours in number)
        g.save(); g.beginPath();
        const ryR = ry / R;
        for (let i = 0; i < 70; i++) {
          const an = (i / 70) * TAU + 0.07 * Math.sin(i), rr = R * (1.12 + 0.16 * (((i * 0.618) % 1))), lr = R * (0.018 + 0.02 * (((i * 0.37) % 1)));
          g.moveTo(A.x + Math.cos(an) * rr + lr, A.y + Math.sin(an) * rr * ryR); g.ellipse(A.x + Math.cos(an) * rr, A.y + Math.sin(an) * rr * ryR, lr * 1.4, lr, an, 0, TAU);
        }
        g.globalAlpha = 0.3; g.fillStyle = PALETTE.brick; g.fill(); g.globalAlpha = 0.35; g.strokeStyle = PALETTE.graphite; g.lineWidth = 0.5; g.stroke(); g.restore();
        // the glands of the lining, widened (13 days; one full of blood at the base of the child, 8360): ours in number and place
        drawGlandsA(h, { A, R, rx, ry, alpha: 1 - ss(7.2, 8.2, s) });
        if (lined) g.restore();
        if (cover < 0.995) {
          // the surface of the lining, a thin line across, broken where the dome stands out
          const sy = clipY, dy = (sy - A.y) / ry, hx = Math.abs(dy) < 1 ? rx * Math.sqrt(1 - dy * dy) : 0, ex = 2.2 * R;
          const al = 0.8 * (1 - cover);
          if (al > 0.03) {
            h.stroke([[A.x - ex, sy], [A.x - (ex + hx) / 2, sy], [A.x - hx, sy]], { key: 'A.surfL', standing: 'invented', alpha: al, weight: 1, tag: false, smooth: false });
            h.stroke([[A.x + hx, sy], [A.x + (ex + hx) / 2, sy], [A.x + ex, sy]], { key: 'A.surfR', standing: 'invented', alpha: al, weight: 1, tag: false, smooth: false });
          }
        }
        // the clot over the entry, at the pole toward the lumen (13 days: 7801 a large tab; 7802 at 16 days still a dome with a clot)
        drawClotA(h, g, { x: A.x, y: A.y + ry, k: kk, alpha: 1 - ss(7.3, 8.1, s), scale: lerp(1, 1.4, ss(6, S6B, s)) });
        // the shell: a ring of tissue, the outer wall; an oval at stage 6, with the cavity inside it a little toward the pole at the lumen (c7)
        const outer = ellipsePts(A.x, A.y, rx, ry, 28), inner = ellipsePts(A.x, A.y + icy, inx, iny, 28);
        dyed(h, 'A.shell', outer.concat([outer[0]]).concat(inner.slice().reverse()).concat([inner[0]]), PALETTE.clay, 0.2, 1);
        ink(h, 'c', 'A.sac', outer, sacPen, { weight: 1.2 });
        ink(h, 'c', 'A.sacin', inner, sacPen, { weight: 0.8, alpha: 0.7 });
        dyed(h, 'A.fluid', inner, PALETTE.blush, 0.1, 1);
        // the spaces in the borderless mass (13 days on; more on the deep side), some with blood: they run out by stage 7
        const spA = 1 - ss(6.8, 7.4, s);
        if (spA > 0.02) {
          const areaMm = (rx * ry - inx * iny) / (u * u), ratio = areaMm / (D13.a * D13.b / 1e6 - D13.ac * D13.bc / 1e6);
          drawRingSpaces(g, { A, rxo: rx, ryo: ry, inx, iny, icy, k: kk, n: Math.min(100, Math.round(44 * Math.sqrt(Math.max(0.3, ratio)))), alpha: spA * 0.9 });
        }
        // villi: primary (columns of cells with a cover), secondary (a core of mesoderm), tertiary (with small vessels); number and length ours.
        // At 13 days (6a) the first five stand in the thin wall at the pole toward the lumen (here: below) and clumps of the cell layer push into the mass at the sides and
        // deep (8672; chapter 7's last picture); from there they come out and spread round the shell, all round by stage 7 (7802, 16 days: villi over the whole surface)
        const nV = Math.round(lerp(22, 44, ss(6, 13, s)));
        const vl = R * lerp(0.07, 0.13, ss(6.5, 13, s));
        const fr = (i) => (i * 0.6180339) % 1;
        const POLE = Math.PI / 2, normOf = (t) => { const nx = Math.cos(t) / rx, ny = Math.sin(t) / ry, l = Math.hypot(nx, ny) || 1; return [nx / l, ny / l]; };
        for (let i = 0; i < nV; i++) {
          const a = (i / nV) * TAU + 0.11;
          let d = Math.abs(((a - POLE) % TAU + TAU) % TAU); if (d > Math.PI) d = TAU - d;
          const pole = d <= 0.78, clump = !pole && i % 3 === 0;
          const arr = pole ? 6.1 : 6.15 + 0.7 * (d / Math.PI), q = ss(arr, arr + 0.25, s);
          const vis = pole || clump ? 1 : ss(0, 0.3, q);
          if (vis < 0.02) continue;
          const kind = s < 7 + 0.25 * fr(i) ? 1 : s < 8.6 + 0.8 * fr(i + 3) ? 2 : 3;
          const ia = [A.x + inx * Math.cos(a), A.y + icy + iny * Math.sin(a)], oa = [A.x + rx * Math.cos(a), A.y + ry * Math.sin(a)];
          const thick = Math.hypot(oa[0] - ia[0], oa[1] - ia[1]);
          const young = pole ? Math.min(D13.villiLen * kk, 0.9 * thick) : Math.min(thick * (0.55 + 0.4 * fr(i + 7)), 200 * kk * (0.6 + 0.4 * fr(i + 7))); // a clump: up to about 0.2 mm (c7)
          const len = lerp(young, vl * (0.75 + 0.25 * Math.sin(i * 2.3)), q), base = [lerp(ia[0], oa[0], q), lerp(ia[1], oa[1], q)], nr = normOf(a);
          drawVillusAt(h, 'A.v' + i, base[0], base[1], nr[0], nr[1], len, kind, vis, (pole || clump) && q < 0.5 ? 0.9 : 0.3, q < 0.35 ? PALETTE.cream : undefined);
        }
        // the extraembryonic mesoderm lines the shell's inside (a pale wash) and a few strands cross the chorionic cavity to the stalk
        h.wash(inner.map((q) => [A.x + (q[0] - A.x) * 0.97, A.y + icy + (q[1] - A.y - icy) * 0.97]), { key: 'A.exm', color: PALETTE.cream, washAlpha: 0.18, layers: 1, edge: false });
        // the vesicles the first yolk sac left in the cavity and a few filmy strands (13 days)
        drawCavityBits(h, g, { A, inx, iny, icy, k: kk, alpha: 1 - ss(6.5, 7.1, s) });
        // the stalk, becoming the cord
        const sw = G.sw;
        const left = [], right = [];
        G.stalk.forEach((p, i) => {
          const q = G.stalk[Math.min(G.stalk.length - 1, i + 1)], p0 = G.stalk[Math.max(0, i - 1)];
          const tx = q[0] - p0[0], ty = q[1] - p0[1], l = Math.hypot(tx, ty) || 1;
          left.push([p[0] - (ty / l) * sw * 0.5, p[1] + (tx / l) * sw * 0.5]);
          right.push([p[0] + (ty / l) * sw * 0.5, p[1] - (tx / l) * sw * 0.5]);
        });
        const stalkPts = PS(left.concat(right.slice().reverse()));
        dyed(h, 'A.stalk', stalkPts, PALETTE.clay, 0.3);
        ink(h, 'c', 'A.stalk', stalkPts, G.m > 0.5 ? sacPen : 0, { weight: 0.9 }); // pencil at 13 days (first seen then); later dotted: its width and path are ours
        // the yolk sac and its stalk
        if (G.yr > 0.8) {
          const yc = P(G.yc);
          const ypts = ellipsePts(yc[0], yc[1], G.yx, G.yr, 20);
          dyed(h, 'A.yolk', ypts, PALETTE.ochre, 0.4);
          ink(h, 'c', 'A.yolk', ypts, yolkPen, { weight: 1 });
          if (G.f > 0.1) {
            const b = P(G.belly), wdt = lerp(G.yx, Math.max(2, G.yr * 0.25), G.f);
            const ys = [[b[0] - wdt * 0.5, b[1]], [yc[0] - wdt * 0.5, yc[1] - G.yr * 0.9], [yc[0] + wdt * 0.5, yc[1] - G.yr * 0.9], [b[0] + wdt * 0.5, b[1]]];
            h.stroke(ys.slice(0, 2), { key: 'A.ysl', standing: 'invented', alpha: 0.8, tag: false, smooth: false, weight: 0.9 });
            h.stroke(ys.slice(2).reverse(), { key: 'A.ysr', standing: 'invented', alpha: 0.8, tag: false, smooth: false, weight: 0.9 });
          }
        }
        // blood islands on the yolk sac's wall (specimens: day 13 England, 17 Larsen, 'three weeks' Sadler; the count is ours). At the opening four, at the very end of the
        // day, where chapter 7 has them (turned over); the rest come with 6b
        if (G.yr > 0.8) {
          const yc2 = P(G.yc), reg = [0.47, 0.83, 1.19, 1.55, 1.91, 2.27, 2.63, 2.99, 3.83], opn = [0.47, 0.83, 1.19, 1.55, 1.91, 2.2, 2.76, 3.2, 3.83];
          for (let i = 0; i < 9; i++) {
            const al = i < 5 ? ss(6.2, 6.6, s) : i < 8 ? 1 : G.m;
            if (al < 0.02) continue;
            const t = lerp(reg[i], opn[i], G.m);
            h.blob(yc2[0] + Math.cos(t) * G.yx, yc2[1] + Math.sin(t) * G.yr, Math.max(0.9, G.yr * 0.06), Math.max(0.9, G.yr * 0.06), { key: 'A.bi' + i, standing: G.m > 0.5 ? 'specimen' : 'invented', wash: PALETTE.brick, washAlpha: 0.6 * al, alpha: 0.9 * al, tag: false, n: 6 });
          }
        }
        // the amnion
        const ext = G.f * 0.7 * Math.PI;
        const am = [];
        for (let i = 0; i <= 32; i++) {
          const t = lerp(Math.PI - ext, TAU + ext, i / 32);
          am.push([A.x + G.cen[0] + Math.cos(t) * G.arx, A.y + G.acy + Math.sin(t) * G.ary]);
        }
        dyed(h, 'A.amn', G.f > 0.7 ? am.concat([am[0]]) : am.concat([[am[am.length - 1][0], A.y + G.acy], [am[0][0], A.y + G.acy]]), PALETTE.mist, 0.18);
        ink(h, 's', 'A.amn', am, amnPen, { weight: 0.9 });
        // the embryo
        const op = PS(G.outline);
        dyed(h, 'A.emb', op, PALETTE.apricot, 0.42);
        ink(h, 'c', 'A.emb', op, pw, { weight: 1.6 });
        // the disc's two layers (stage 6: the upper toward the amnion, the lower toward the yolk sac), until the middle layer comes through the streak
        drawDiscLayers(h, { A, G, alpha: 1 - ss(6.45, 6.95, s), standing: pw > 0.5 ? 'specimen' : 'invented' });
        // the heart, when it shows
        const hv = ss(9.4, 9.9, s);
        if (hv > 0.02) {
          const pulse = this.pulse();
          const hp = P(G.heart), hr = G.heartR * (1 + 0.28 * pulse);
          h.blob(hp[0], hp[1], hr, hr * 0.8, { key: 'A.heart', standing: 'invented', wash: PALETTE.brick, washAlpha: 0.5, alpha: hv, tag: false, n: 10, irregular: 0.04 });
        }
        drawInnerA(h, { A, G, s, pw, va, pulse: this.pulse(), zoomed: this.rungId(e) === 'body' || this.rungId(e) === 'whole', labels });
        this.drawHeartField(h, G, P, s);
        this.drawGermCells(h, e, G, P, s, Ly, va);
        // labels: on the overview they sit outside the shell by hand; on the closer rungs they are placed in screen space (placeLabels)
        const rid = this.rungId(e), closer = rid === 'body' || rid === 'whole';
        const emb = P(G.cen), yc = P(G.yc), sm = P(G.stalk[7]);
        if (closer) {
          const amTop = [A.x + G.cen[0], A.y + G.acy - G.ary];
          const sit = (id, text, pt, al, side = 'r') => labels.push({ id, text, ax: pt[0], ay: pt[1], alpha: al, side });
          sit('amn', tr('amnion'), [A.x + G.cen[0] + G.arx * 0.92, A.y + G.acy - G.ary * 0.35], 0.9, 'r');
          sit('cc', tr('chorionic cavity'), [amTop[0] - G.arx * 0.3, amTop[1] - G.ary * 0.25], 0.9, 'l');
          sit('emb', s < 8.5 ? tr('the disc') : tr('the body'), P(G.cl[Math.round(G.cl.length * 0.5)]), 0.9, 'l');
          if (G.yr > 0.8) sit('yolk', tr('yolk sac'), [yc[0] + G.yx, yc[1]], 0.9, 'r');
          sit('cord', s > 11.6 ? tr('the cord') : tr('the stalk, then the cord'), sm, 0.9, 'r');
          // the opening: the lining above, the womb's cavity below the little dome (the picture of the last chapter, turned over)
          const lA = 0.85 * (1 - cover);
          if (lA > 0.05) {
            sit('lin', tr('the lining of the womb'), [A.x - rx * 0.55, A.y - ry * 1.08], lA, 'l');
            sit('wcav', tr('the womb\'s cavity'), [A.x - rx * 0.12, A.y + ry + D13.clotPh * kk * 1.6], lA, 'l');
          }
          if (s > 9.9 && G.yr > 0.8) sit('germ', tr('future egg or sperm cells'), germPlaces(G).map(P)[2], ss(9.9, 10.6, s) * 0.85, 'r');
        } else {
          const lb = (txt, x, y, k, al = 0.9, al2 = 'left') => h.label(txt, x, y, { key: 'A.l.' + k, size: Ly.portrait ? 11 : 12, align: al2, alpha: al * va });
          // a label under the shell that may meet the free area's left edge or the small drawings on the right: broken into lines that
          // fit between (`room`, screen px), the later lines below
          const lbw = (txt, x, y, k, al, al2, room) => {
            const sc = e.view.scale, ls = wrapText(txt, Math.max(80, room), 12);
            ls.forEach((t, j) => lb(t, x, y + (j * 15) / sc, j ? k + j : k, al, al2));
            if (y > A.y + R) under = Math.max(under, (ls.length - 1) * 15 / sc); // the title below moves down by the added lines
          };
          let under = 0;
          const sxA = (x) => e.toScreen(x, 0)[0];
          const cLeft = sxA(Ly.C.x) - textWidth(tr('cut across the disc'), 11.5) / 2 - 10, fLeft = e.free.x0 + 6;
          const lead = (k, from, to) => h.stroke([from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], to], { key: 'A.ld.' + k, standing: 'invented', alpha: 0.5 * va, weight: 0.7, tag: false, smooth: false });
          const YY = (t) => A.y + t * R;
          const lx = A.x + R * (Ly.portrait ? 1.2 : 1.3);
          // the lining lies above and the womb's cavity below while the dome stands out (stage 6, 7); all round it from stage 8
          if (cover < 0.5) {
            if (!Ly.portrait) { lb(tr('the lining of the womb'), A.x - R * 0.05, A.y - R * 1.14, 'lin', 0.75, 'right'); lbw(tr('the child\'s shell and villi'), A.x - R * 1.32, A.y + ry * 0.74, 'sac', 0.9, 'right', sxA(A.x - R * 1.32) - fLeft); lb(tr('the womb\'s cavity'), A.x, A.y + ry + D13.clotPh * kk * 2.6 + 12, 'wcav', 0.75, 'center'); }
          } else if (!Ly.portrait) { 
            // the two side by side under the shell: where the right one would reach the small drawings, both move left (as far as the
            // left one has room), and only then does the right one take a second line
            const tLin = tr('the lining of the womb'), tSac = tr('the child\'s shell and villi');
            const over = Math.max(0, textWidth(tSac, 12) - (cLeft - sxA(A.x + R * 0.2))), give = Math.max(0, sxA(A.x + R * 0.1) - fLeft - textWidth(tLin, 12));
            const dx = Math.min(over, give) / e.view.scale;
            lbw(tLin, A.x + R * 0.1 - dx, A.y + R * 1.24, 'lin', 0.75, 'right', sxA(A.x + R * 0.1 - dx) - fLeft); lbw(tSac, A.x + R * 0.2 - dx, A.y + R * 1.24, 'sac', 0.9, 'left', cLeft - sxA(A.x + R * 0.2 - dx));
          }
          lb(tr('amnion'), lx, YY(-0.34), 'amn', 0.85, 'left');
          lb(Ly.portrait ? tr('cavity') : tr('chorionic cavity'), lx, YY(-0.72), 'cc', 0.85, 'left');
          lead('cc', [lx - 4, YY(-0.72) - 4], [A.x + inx * 0.55, A.y + icy - iny * 0.55]);
          lead('amn', [lx - 4, YY(-0.34) - 4], [emb[0] + G.arx, emb[1] - G.ary * 0.15]);
          lb(s < 8.5 ? tr('the disc') : tr('the body'), lx, YY(0.02), 'emb', 0.85, 'left');
          lead('emb', [lx - 4, YY(0.02) - 4], [A.x + G.cl[0][0] + 2, A.y + G.cl[0][1]]);
          if (G.yr > 0.8) { lb(tr('yolk sac'), lx, YY(0.38), 'yolk', 0.85, 'left'); lead('yolk', [lx - 4, YY(0.38) - 4], [yc[0] + G.yx, yc[1]]); }
          const slx = A.x + R * 0.5, sly = A.y - R * 1.2;
          lb(s > 11.6 ? tr('the cord') : tr('the stalk, then the cord'), slx, sly, 'stalk', 0.85, 'left');
          lead('stalk', [slx + 4, sly + 6], sm);
          if (!Ly.portrait) h.label(s < 6.7 ? tr('The child of the last chapter, turned over') : tr('The whole child, cut lengthways'), A.x, A.y + Ly.A.R + 84 + under, { key: 'A.title', size: 14, align: 'center', alpha: 0.95 * va });
          // the bar: a true measure on the preserved specimens
          const maxMm = 70 / u, mm = niceMm(maxMm, 40 / u);
          const bx = A.x + G.cen[0] - R * 0.3, by = A.y + Math.max(G.yc[1] + G.yr * 1.4, G.cen[1] + G.Lw * 0.5) + 22;
          h.stroke([[bx, by], [bx + (mm * u) / 2, by], [bx + mm * u, by]], { key: 'A.bar', standing: 'specimen', weight: 1.3, tag: false, smooth: false });
          h.stroke([[bx, by - 4], [bx, by + 4]], { key: 'A.barl', standing: 'specimen', weight: 1, tag: false, smooth: false });
          h.stroke([[bx + mm * u, by - 4], [bx + mm * u, by + 4]], { key: 'A.barr', standing: 'specimen', weight: 1, tag: false, smooth: false });
          h.label(mmText(mm), bx + mm * u + 8, by + 4, { key: 'A.barlab', size: 12, align: 'left', alpha: 0.9 });
        }
      },

      // the heart's first tissue, in front of the head, before it is a tube (stages 8 to 9): pencil at the stage drawings,
      // dotted between; where it lies is the textbooks', how it looks is ours
      drawHeartField(h, G, P, s) {
        const a = ss(8.2, 8.7, s) * (1 - ss(9.4, 9.9, s));
        if (a < 0.02) return;
        const c = P(G.heartFront), r = Math.max(G.Lw * 0.08, 3.2);
        const pts = ellipsePts(c[0], c[1], r * 0.7, r * 1.25, 16);
        dyed(h, 'A.hfld', pts, PALETTE.brick, 0.55 * a, 2);
        ink(h, 'c', 'A.hfld', pts, prox(s, [8, 9]), { weight: 0.9, alpha: a });
      },

      // the cells that may become eggs or sperm: first on the wall of the yolk sac near the stalk's root (stage 9 on), then,
      // at the end of the chapter, the first of them setting off along a dotted path into the body. The place on the wall is
      // textbook (Larsen); how many are drawn, their look and the path are ours, all dotted.
      drawGermCells(h, e, G, P, s, Ly, va) {
        const a = ss(9.0, 9.8, s);
        if (a < 0.02 || G.yr < 0.8) return;
        const pl = germPlaces(G).map(P);
        const r = Math.max(1.3, Math.min(3.2, G.yr * 0.07));
        const t = ss(12.0, 13.0, s);
        const home = P(G.vent[Math.min(G.vent.length - 1, 3)]);
        const from = pl[0];
        const mid = [(from[0] + home[0]) / 2 - G.yr * 0.5, (from[1] + home[1]) / 2];
        const path = [from, mid, home];
        if (t > 0.03) h.stroke(path, { key: 'A.germpath', standing: 'invented', alpha: 0.7 * t, weight: 0.8, tag: false });
        const at = (u) => { // a point u along the path (quadratic)
          const w0 = (1 - u) * (1 - u), w1 = 2 * (1 - u) * u, w2 = u * u;
          return [w0 * path[0][0] + w1 * path[1][0] + w2 * path[2][0], w0 * path[0][1] + w1 * path[1][1] + w2 * path[2][1]];
        };
        pl.forEach((p, i) => {
          const q = i < 2 ? at(t * (0.85 - 0.3 * i)) : p;
          h.blob(q[0], q[1], r, r, { key: 'A.germ' + i, standing: 'invented', wash: PALETTE.plum, washAlpha: 0.7, alpha: a, tag: false, n: 6, irregular: 0.05, weight: 0.8 });
        });
      },

      pulse() {
        const ph = (this.life * 1.5) % 1; // 90 a minute (ours)
        return Math.max(0, Math.sin(Math.PI * Math.min(1, ph / 0.42)));
      },

      // ---- B: the disc from the back
      outlineB(L, s) {
        const a = V(ASPECT, s), b = V(HEADB, s), wz = V(WAIST, s), hb = 0.3 * ss(9.5, 12.5, s);
        const halfW = (v) => {
          let w = ((a * L) / 2) * Math.pow(Math.max(0, 1 - Math.pow(2 * clamp01(v) - 1, 2)), 0.5) * (1 + b * (1 - 2 * v));
          w *= 1 - wz * Math.exp(-Math.pow((v - 0.55) / 0.13, 2));
          w *= 1 + hb * Math.exp(-Math.pow((v - 0.14) / 0.11, 2));
          return w;
        };
        return halfW;
      },
      drawB(g, e, h, s, Ly, pw, vb, labels) {
        const B = Ly.B, L = B.L, k = L / 270;
        const thumb = !Ly.portrait && this.rungId(e) === 'all';
        const halfW = this.outlineB(L, s);
        const Y = (v) => B.y - L / 2 + v * L;
        const N = 40, left = [], right = [];
        for (let i = 0; i <= N; i++) { const v = i / N; left.push([B.x - halfW(v), Y(v)]); right.push([B.x + halfW(v), Y(v)]); }
        const outline = left.concat(right.slice(1, -1).reverse());
        // the amnion's edge round the disc and the stalk below it (both ours in size)
        // the yolk sac beneath the disc (seen past its edge) and the cut edge of the amnion round it, as the textbook dorsal views show
        const yk = 1 - ss(10.0, 11.4, s);
        if (yk > 0.03) {
          const yp = ellipsePts(B.x, B.y + L * 0.12, lerp(L * 0.5, (halfW(0.5) * 1.55 + 22 * k) * 0.88, ss(6.15, 6.6, s)), L * 0.5 * yk, 30); // 6a: the second yolk sac, 0.2 mm across (8672, 8360)
          dyed(h, 'B.yolk', yp, PALETTE.ochre, 0.3 * yk * vb, 1);
          ink(h, 'c', 'B.yolk', yp, prox(s, [6, 7]), { weight: 0.9, alpha: 0.8 * yk * vb });
        }
        const amn = ellipsePts(B.x, B.y, halfW(0.5) + 12 * k + 4, L / 2 + 10 * k, 30);
        dyed(h, 'B.amnw', amn, PALETTE.mist, 0.12 * vb, 1);
        ink(h, 's', 'B.amn', amn.concat([amn[0]]), prox(s, [6, 7]), { weight: 0.9, alpha: 0.75 * vb });
        const stalkA = 1 - ss(11.2, 12.6, s);
        if (stalkA > 0.02) {
          h.stroke([[B.x - 5 * k, Y(1) - 2 * k], [B.x - 6 * k, Y(1) + 36 * k]], { key: 'B.st1', standing: 'invented', alpha: 0.7 * stalkA, weight: 0.9, tag: false, smooth: false });
          h.stroke([[B.x + 5 * k, Y(1) - 2 * k], [B.x + 6 * k, Y(1) + 36 * k]], { key: 'B.st2', standing: 'invented', alpha: 0.7 * stalkA, weight: 0.9, tag: false, smooth: false });
        }
        dyed(h, 'B.disc', outline, PALETTE.apricot, 0.42);
        ink(h, 'c', 'B.disc', outline, pw, { weight: 1.2 });
        // cells of the upper layer, hinted: small ovals in rows, one path (cheap); denser and smaller before the plate forms
        if (!thumb) {
          g.save();
          g.beginPath();
          const cr = Math.max(0.9, 1.5 * k), dyc = cr * 3.1;
          for (let v = 0.03; v < 0.97; v += dyc / L) {
            const w = halfW(v) * 0.9, row = Math.round(v * L / dyc);
            for (let x = -w + (row % 2) * cr * 1.5; x < w; x += cr * 3) { g.moveTo(B.x + x + cr, Y(v)); g.ellipse(B.x + x, Y(v), cr, cr * 1.3, 0, 0, TAU); }
          }
          g.strokeStyle = PALETTE.graphite; g.globalAlpha = (0.16 + 0.1 * pw) * vb * (1 - 0.6 * ss(9, 11, s)); g.lineWidth = 0.35;
          g.stroke(); g.restore();
        }
        // neural groove and folds
        const gA = ss(7.5, 8.3, s);
        const vTop = V(GROOVE_TOP, s), vEnd = V(GROOVE_END, s), fwF = V(FOLDW, s);
        const c0 = V(CLOSE0, s), c1 = V(CLOSE1, s);
        const closed = (v) => (s < 9.7 ? 0 : ss(c0 - 0.07, c0 + 0.02, v) * (1 - ss(c1 - 0.02, c1 + 0.07, v)));
        const fw = (v) => fwF * halfW(v) * (1 - closed(v)) * (1 + 0.38 * Math.exp(-Math.pow((v - 0.14) / 0.1, 2)) * (1 - ss(10.4, 11.4, s)));
        if (gA > 0.02) {
          const fl = [], fr = [];
          for (let i = 0; i <= 26; i++) {
            const v = lerp(vTop, vEnd, i / 26);
            const w = Math.max(0.8 * k, fw(v));
            fl.push([B.x - w, Y(v)]); fr.push([B.x + w, Y(v)]);
          }
          dyed(h, 'B.plate', fl.concat(fr.slice().reverse()), PALETTE.sage, 0.3 * gA);
          ink(h, 's', 'B.fl', fl, pw, { alpha: gA, weight: 1 });
          ink(h, 's', 'B.fr', fr, pw, { alpha: gA, weight: 1 });
        }
        // the streak, the node and the rod
        const sf = streakAt(s);
        const vS0 = 0.9, vS1 = 0.9 - sf;
        if (sf > 0.01) {
          const ptsS = [[B.x, Y(vS0)], [B.x, Y((vS0 + vS1) / 2)], [B.x, Y(vS1)]];
          h.stroke(ptsS, { key: 'B.streak.p', standing: 'specimen', alpha: pw, weight: 2.6, tag: false, smooth: false });
          if (pw < 0.97) h.stroke(ptsS, { key: 'B.streak.d', standing: 'invented', alpha: 1 - pw, weight: 2.6, tag: false, smooth: false });
          if (s > 6.8) h.blob(B.x, Y(vS1), 3.2 * k + 0.6, 3.2 * k + 0.6, { key: 'B.node', standing: 'specimen', wash: '#fffaf0', washAlpha: 0.9, tag: false, n: 8, alpha: ss(6.8, 7.4, s) });
        }
        const rl = V(ROD, s);
        if (rl > 0.01) {
          const vR = vS1 - rl * 0.5;
          ink(h, 's', 'B.rod', [[B.x, Y(vS1) - 3 * k], [B.x, Y((vS1 + vR) / 2)], [B.x, Y(Math.max(0.1, vR))]], pw, { weight: 1.6, alpha: ss(6.6, 7.2, s) });
        }
        // somites
        const nS = Math.round(V(SOMITES, s));
        const sr = Math.max(0.9, 1.9 * k);
        const stand = pw > 0.5 ? 'specimen' : 'invented';
        const sv0 = lerp(0.46, 0.33, ss(9, 11, s)), sdv = lerp(0.03, 0.018, ss(10, 13, s)); // placing measured on 3D reconstructions (CS9, CS10)
        for (let i = 0; i < nS; i++) {
          const v = Math.min(0.9, sv0 + i * sdv);
          const x = Math.max(fw(v), 1.5 * k) + 5 * k;
          [-1, 1].forEach((sg) => h.blob(B.x + sg * x, Y(v), sr, sr * 0.8, { key: `B.som${i}.${sg}`, standing: stand, wash: PALETTE.ochre, washAlpha: 0.5, tag: false, n: 6, irregular: 0.03, weight: 0.8 }));
        }
        // limb buds
        [[0.4, ss(11.6, 12.4, s)], [0.78, ss(12.5, 13, s)]].forEach(([v, al], j) => {
          if (al < 0.03) return;
          [-1, 1].forEach((sg) => {
            const bud = ellipsePts(B.x + sg * (halfW(v) + 5 * k), Y(v), 8 * k, 5 * k, 12, sg * 0.3);
            ink(h, 'c', `B.bud${j}.${sg}`, bud, pw, { alpha: al, weight: 1 });
            dyed(h, `B.bud${j}.${sg}`, bud, PALETTE.apricot, 0.4 * al, 1);
          });
        });
        // everything else on and under the disc (figures-form.js)
        if (!thumb) drawDorsalDetail(h, { B, k, halfW, Y, s, pw, vb, fw, vTop, vEnd, pulse: this.pulse(), ctx: g, L });
        const hv = ss(9.4, 9.9, s);
        if (thumb) {
          h.label(tr('the disc, from the back'), B.x, B.y + L / 2 + 22, { key: 'B.tt', size: 11.5, align: 'center', alpha: 0.9 });
          return;
        }
        // labels (placed in screen space by placeLabels): the structures of this stage, each with an anchor on the drawing
        const add = (id, text, v, dx, al, side) => { if (al > 0.3) labels.push({ id: 'B.' + id, text, ax: B.x + dx, ay: Y(v), alpha: al * 0.95, side }); };
        add('streak', s < 8.6 ? tr('the streak') : tr('the streak, shortening'), Math.min(0.88, (vS0 + vS1) / 2), 0, sf > 0.01 ? (1 - ss(9.2, 9.8, s)) : 0, 'r');
        add('groove', tr('neural groove'), 0.4, 0, ss(7.9, 8.6, s) * (1 - ss(10.2, 10.8, s)), 'r');
        add('tube', tr('neural tube'), 0.29, 0, ss(10.4, 11, s), 'r');
        add('som', tr('somites'), Math.min(0.9, sv0 + Math.max(0, nS - 1) * sdv * 0.5) + 0.02, halfW(0.5) * 0.35, ss(9.1, 9.6, s), 'r');
        add('node', tr('the node'), 0.9 - lerp(0.5, 0.15, ss(6, 9, s)), 0, ss(6.8, 7.3, s) * (1 - ss(8.8, 9.4, s)), 'l');
        add('pre', tr('prechordal plate'), 0.17, 0, ss(7.2, 7.8, s) * (1 - ss(9.0, 9.5, s)), 'l');
        add('clo', tr('cloacal membrane'), 0.945, 0, ss(7.2, 7.8, s) * (1 - ss(9.6, 10.2, s)), 'l');
        add('hf', tr('head fold'), 0.065, -halfW(0.1) * 0.5, ss(9.2, 9.8, s), 'l');
        add('eye', s < 11.4 ? tr('optic groove') : tr('eye vesicle'), 0.115, -halfW(0.12) * 0.7, ss(10.1, 10.6, s), 'l');
        add('ear', s < 10.9 ? tr('ear placode') : s < 12.3 ? tr('ear pit') : tr('ear vesicle'), 0.2, -halfW(0.2) * 0.8, ss(9.6, 10.1, s), 'l');
        add('arch', s < 10.9 ? tr('arch 1') : s < 11.9 ? tr('arches 1, 2') : s < 12.9 ? tr('arches 1 to 3') : tr('arches 1 to 4'), 0.145, halfW(0.145) * 0.8, ss(10.1, 10.6, s), 'r');
        add('rnp', tr('head-end opening'), 0.0, 0, ss(9.8, 10.3, s) * (1 - ss(10.9, 11.5, s)), 'l');
        add('cnp', tr('tail-end opening'), 0.97, 0, ss(9.8, 10.3, s) * (1 - ss(11.9, 12.5, s)), 'l');
        add('heart', tr('the heart'), lerp(0.3, 0.2, ss(9.4, 12, s)), 0, hv, 'r');
        add('buds', tr('limb buds'), 0.4, halfW(0.4) + 6 * k, ss(11.8, 12.4, s), 'r');
      },

      // ---- C: the disc cut across (a sketch: the widths are ours)
      drawC(g, e, h, s, Ly, pw, vc, labels) {
        const C = Ly.C, U = C.W / 2;
        const thumb = !Ly.portrait && this.rungId(e) === 'all';
        drawSection(h, { C, U, s, pw, vc, ctx: g, thumb, labels, narrow: Ly.portrait, px: Math.max(0.2, 1 / e.view.scale) });
        if (thumb) { const bx = sectionGeom(s, false).box; h.label(tr('cut across the disc'), C.x, C.y + bx[3] * U + 20, { key: 'C.tt', size: 11.5, align: 'center', alpha: 0.9 * vc }); }
      },

      // ---- D: the body from the side (stages 6 to 13), head up, the cord to the left, as chapter 10 draws it; from stage 11 on the outline is the
      // traced one of figures-body.js (NIH surface models), before that a plate of our own
      drawD(g, e, h, s, Ly, pw, vd, labels) {
        const D = Ly.D, k = Math.round(s), nS = Math.round(V(SOMITES, s));
        const R = drawSide(h, { x: D.x, y: D.y, L: D.L, s, pw, vd, pulse: this.pulse(), nS, yr: this.yolkRatio(s), labels });
        if (nS > 3 && R) {
          const q = R.somAt(Math.max(0, Math.floor(nS * 0.5)));
          labels.push({ id: 'som', text: Math.abs(s - k) < 0.2 ? tr('somites: {r}', { r: SOMITE_RANGE[k - S_MIN] }) : tr('somites'), ax: q[0], ay: q[1], alpha: 0.95, side: 'r' });
        }
      },

      // ---- the strip, the ages and the heartbeat window
      stripGeom(e) {
        const Ly = layout(e), fr = e.free;
        const wide = e.width >= 900;
        const y = e.regions.strip.y1 - 28; // the shell's strip rows (two) lie under the picture
        const x0 = wide ? fr.x0 + 44 : fr.x0 + 22;
        const x1 = wide ? fr.x0 + Math.round(fr.w * 0.58) : fr.x1 - 22;
        return { wide, y, x0, x1 };
      },
      stageNear() { return Math.round(this.s); },
      drawStripBlock(g, e, h, s, Ly) {
        const SG = this.stripGeom(e);
        const T = [];
        for (let i = 6; i <= 13; i++) { T.push({ at: i, label: i === 6 ? '6a' : String(i), up: false }); if (i === 6) T.push({ at: S6B, label: '6b', up: false }); }
        const hold = (v, ph) => {
          this.s = Math.max(S_MIN, Math.min(S_MAX, v));
          this.dragAt = ph === 'end' ? this.life - 0.5 : ph === 'key' ? this.life + 1.5 : this.life;
          if (this.s >= S_MAX - 0.005) this.reached = true;
        };
        const L = e.strip({
          key: 'stages', from: S_MIN, to: S_MAX, value: s, step: 0.25, x0: SG.x0, x1: SG.x1, y: SG.y,
          ticks: T, unitLabel: tr('stage'), readout: ' ', standing: 'specimen', onChange: hold,
        });
        e.screen((g2, fr) => {
          const hh = e.hand;
          const X = (v) => SG.x0 + ((SG.x1 - SG.x0) * (v - S_MIN)) / (S_MAX - S_MIN);
          // the heartbeat window: two bars, one for each way of counting the ages
          const bars = [[tr('2010 ages'), '2010', WIN10, SG.y - 16], [tr('1987 ages'), '1987', WIN87, SG.y - 29]];
          bars.forEach(([lab, labShort, st, yy], i) => {
            const xa = X(Math.max(S_MIN, st)), xb = SG.x1 + 12;
            hh.stroke([[xa, yy], [(xa + xb) / 2, yy], [xb, yy]], { key: 'win' + i, standing: 'specimen', weight: 3, alpha: 0.85, tag: false, smooth: false });
            hh.stroke([[xa, yy - 4], [xa, yy + 4]], { key: 'winl' + i, standing: 'specimen', weight: 1, alpha: 0.85, tag: false, smooth: false });
            hh.label(SG.wide ? lab : labShort, xa - 8, yy + 4, { key: 'winlab' + i, size: 10.5, align: 'right', alpha: 0.75 });
          });
          hh.stroke([[SG.x1 + 12, SG.y - 29], [SG.x1 + 24, SG.y - 29]], { key: 'winmore1', standing: 'invented', weight: 2, alpha: 0.7, tag: false, smooth: false });
          hh.stroke([[SG.x1 + 12, SG.y - 16], [SG.x1 + 24, SG.y - 16]], { key: 'winmore2', standing: 'invented', weight: 2, alpha: 0.7, tag: false, smooth: false });
          // the bars' words: on one line left of the ages (wide) or across the screen; where longer, more lines upward
          const wl = wrapText(SG.wide ? tr('bars: first heartbeat seen on ultrasound, somewhere between day 20 and day 35') : tr('bars: first heartbeat on ultrasound, day 20 to 35'), (SG.wide ? SG.x1 + 48 : fr.x1 - 6) - SG.x0, 11);
          wl.forEach((t, j) => hh.label(t, SG.x0, SG.y - 46 - (wl.length - 1 - j) * 14, { key: j ? 'wintxt' + j : 'wintxt', size: 11, align: 'left', alpha: 0.85 }));
          // the ages in words
          const k = Math.round(s);
          const wh = whereIs(s), near = wh.near;
          const i = k - S_MIN;
          const b6 = i === 0 && subOf(s) === 'b';
          const d87 = D87[i];
          const a87 = b6 ? tr('day {d} (7801: 13 to 13\u00bd)', { d: d87 }) : D87_PM[i] ? tr('day {d}, give or take one', { d: d87 }) : tr('day {d}', { d: d87 });
          const a87c = D87_PM[i] && !b6 ? tr('day {d} \u00b11', { d: d87 }) : tr('day {d}', { d: d87 });
          const a10 = D10_Q[i] ? tr('day {a} to {b}?', { a: D10[i][0], b: D10[i][1] }) : tr('day {a} to {b}', { a: D10[i][0], b: D10[i][1] });
          const dayAbout87 = fmtNum(Number(dayOn(D87, s).toFixed(0))), dayAbout10 = fmtNum(Number(dayOn(D10MID, s).toFixed(0)));
          const l1 = near ? tr('Stage {name}: {words}', { name: wh.name, words: wordsOf(s, i) }) : tr('Between stage {lo} and {hi}: the shape in between is drawn by us', { lo: wh.lo, hi: wh.hi });
          const l2 = near ? tr('1987 ages: {a}', { a: a87 }) : tr('1987 ages: day {d}, about', { d: dayAbout87 });
          const l3 = near ? tr('2010 ages: {a}', { a: a10 }) : tr('2010 ages: day {d}, about', { d: dayAbout10 });
          const l4 = tr('days from fertilization, on preserved specimens');
          if (SG.wide) {
            const tx = SG.x1 + 56, room = Math.max(140, fr.x1 - tx - 10);
            // (55 characters: where the old cut at 56, less the last word, broke every English stage line)
            // the stage in words, measured: two lines as in English, a third (the block moved up) where a language needs it
            // the block keeps its foot (the last small line at SG.y + 24) and grows upward by the lines a language adds
            const l1s = wrapText(l1, room, 13, { chars: 55 }), l4s = wrapText(l4, room, 11);
            const ty2 = SG.y - 50 - (l4s.length - 1) * 14, ty = ty2 - Math.max(0, l1s.length - 2) * 17;
            l1s.forEach((t, j) => hh.label(t, tx, ty + j * 17, { key: j ? 'age1' + 'bcdef'[j - 1] : 'age1', size: 13, align: 'left', alpha: 0.95 }));
            hh.label(l2, tx, ty2 + 38, { key: 'age2', size: 13, align: 'left', alpha: 0.95 });
            hh.label(l3, tx, ty2 + 56, { key: 'age3', size: 13, align: 'left', alpha: 0.95 });
            l4s.forEach((t, j) => hh.label(t, tx, ty2 + 74 + j * 14, { key: j ? 'age4' + j : 'age4', size: 11, align: 'left', alpha: 0.7 }));

          } else {
            // two lines on one width (the screen's); a longer language takes more, the block grows upward
            const room = fr.x1 - SG.x0 - 6;
            const p1 = wrapText(near ? tr('Stage {name}: {words}', { name: wh.name, words: wordsOf(s, i).split(';')[0] }) : tr('Between stage {lo} and {hi}', { lo: wh.lo, hi: wh.hi }), room, 12.5);
            const p2 = wrapText(near ? tr('1987: {a}  ·  2010: {b}', { a: a87c, b: a10 }) : tr('1987: day {a}  ·  2010: day {b}, about', { a: dayAbout87, b: dayAbout10 }), room, 12);
            const ty = SG.y - 80 - (p1.length + p2.length - 2) * 17 - (wl.length - 1) * 14;
            p1.forEach((t, j) => hh.label(t, SG.x0, ty + j * 17, { key: j ? 'age1' + 'bcdef'[j - 1] : 'age1', size: 12.5, align: 'left', alpha: 0.95 }));
            p2.forEach((t, j) => hh.label(t, SG.x0, ty + (p1.length + j) * 17, { key: j ? 'age2' + 'bcdef'[j - 1] : 'age2', size: 12, align: 'left', alpha: 0.95 }));
          }
        });
      },

      // ---------------------------------------------------------------- the rest
      focus() { const r = scene.rungs[this.e.view.rungIndex]; return { x: r?.x ?? 0, y: r?.y ?? 0 }; },

      elements(e) {
        const Ly = layout(e), s = this.s, A = Ly.A, B = Ly.B, C = Ly.C;
        const GA = this.geomA(e, s);
        const k = Math.round(s), i = k - S_MIN;
        const b6 = i === 0 && subOf(s) === 'b', a6 = i === 0 && !b6;
        const cover = coverAt(s);
        const out = [];
        const SPEC = tr('preserved specimens, stage by stage');
        const age87 = b6 ? tr('1987 table day {d} (the first 6b specimen, 7801: 13 to 13 and a half)', { d: D87[i] }) : tr('1987 table day {d}', { d: D87[i] });
        const age10 = D10_Q[i] ? tr('2010 table day {a} to {b} (question mark in the source)', { a: D10[i][0], b: D10[i][1] }) : tr('2010 table day {a} to {b}', { a: D10[i][0], b: D10[i][1] });
        const AGES = tr('Ages from fertilization: {a87}, {a10}.', { a87: age87, a10: age10 });
        out.push({
          id: 'lining', label: tr('The lining of the womb'), standing: 'invented',
          shape: { type: 'circle', x: A.x, y: A.y + 0.12 * GA.R, r: GA.R * 1.32 },
          what: cover < 0.5 ? tr('The mother\'s own tissue round the sac. At the start of this chapter its surface runs across the sac and the child stands out of it as a little dome, with a clot over the place where it went in; by stage 8 the surface has closed over it. It is not part of the child.') : tr('The mother\'s own tissue round the sac. By now the whole child lies buried in it. It is not part of the child.'),
          standingWords: tr('Measured on preserved specimens, which shrink in fixing; the outline is redrawn by us'),
          setting: tr('its look here is drawn by us'),
          how: tr('Specimens show the child buried in the lining by about day 12. At 13 days the three specimens (8672, 8360, 7801) stand as a dome above the lining round them, with a clot or scab over the place of entry; the glands of the lining are widened, one at the base of 8360 full of blood; at 16 days one specimen (7802) is still a dome with a clot, and by stage 8 the surface has healed over it (Hertig 1968). The lining is 3 to 12 mm thick at the site. The picture opens on chapter 7\'s last frame turned over, the lining above and the womb\'s cavity below; how far the dome stands out (140 micrometers), the number and place of the glands, the wash and its edge are ours.'),
          source: 'corpus note 31 §2, §11', // i18n-skip: citation
        });
        const sacO = ellipsePts(A.x, A.y, GA.rx * 1.15, GA.ry * 1.15, 28), sacI = ellipsePts(A.x, A.y, GA.rx - 6, GA.ry - 6, 28).reverse();
        const sacRing = sacO.concat([sacO[0]], sacI, [sacI[sacI.length - 1], sacO[0]]);
        out.push({
          id: 'sac', label: tr('The outer shell and its villi'), standing: 'specimen',
          shape: { type: 'poly', pts: sacRing },
          what: s < 7 ? tr('The child\'s outer shell, the chorion, an oval at this age, a thick spongy wall round a wide cavity. Its first small fingers, the villi, stand at the end toward the womb\'s cavity; over the next days they come out round the whole shell. It grew from the fertilized egg: it is part of the child, as are the sac, the amnion, the yolk sac and the cord.') : tr('The child\'s outer shell, the chorion, with small fingers, the villi, all round it. It grew from the fertilized egg: it is part of the child, as are the sac, the amnion, the yolk sac and the cord.'),
          standingWords: tr('Measured on preserved specimens, which shrink in fixing; the outline is redrawn by us'),
          setting: tr('preserved specimens; at six weeks from the last period also living women'),
          how: (s < 7 ? tr('At 13 days the shell measured 1.14 by 1.08 mm in one specimen (8672) and 1.47 by 1.0 mm in another (8360, stage 6a); the picture opens at about 1.25 by 1.04 mm, between the two, as chapter 7 ends. The third specimen of 13 days (7801, the second half of stage 6) measured 1.4 by 1.9 by 2.6 mm; O\'Rahilly and Müller give 1 to 3 mm for 6a and 2 to 4.5 mm for 6b. The shell is drawn at 2.6 mm at 6b and at 2.5 mm at stage 7 (7802, 8602; the same book gives 4 to 9 mm as the range of stage 7: the picture keeps the specimens\' figure). ') : '') + tr('In living women, scanned after IVF, the sac measured a median 19 mm at the sixth week from the last period (20,272 pregnancies; the inner edge of the shell). On preserved specimens the whole child measured 1.0 to 2.7 mm across at 13 to 17 days after ovulation (five specimens), the shell about 10 mm at stage 8 (86 specimens) and about 25 mm at four weeks, on the 1987 ages. Preserved specimens shrink in fixing (Hertig: as much as 50 percent in some; about 25 percent for reconstructions); no source gives the amount for these sizes, so the living sizes before week 6 are not measured and probably larger. The sizes at stages 9 to 12 and between the stages are drawn by us, dotted; so are the number and the form of the villi. The picture draws back only part of the way as the child grows: the bar tells the real size.'),
          source: 'corpus note 31 §2a, §3a, §3d; corpus note 18 §3', // i18n-skip: citation
        });
        out.push({
          id: 'amnion', label: tr('The amnion'), standing: 'invented',
          shape: { type: 'circle', x: A.x + GA.cen[0], y: A.y + GA.acy, r: Math.max(GA.arx, GA.ary) },
          what: tr('The thin bag that holds the body in fluid. First a flat cleft above the disc; as the body folds it is drawn round it.'),
          setting: tr('measured only at the first two stages; after that drawn by us'),
          how: tr('At 13 days the cavity of the amnion measured 0.05 to 0.23 mm across in the specimens (a flat cleft 0.048 to 0.072 mm thick); at the opening it is 0.19 wide and 0.055 thick, as chapter 7 draws it. No later size is held in the sources read, so its size here is ours, and dotted.'),
          source: 'corpus note 31 §2a', // i18n-skip: citation
        });
        out.push({
          id: 'yolk', label: tr('The yolk sac'), standing: 'specimen',
          shape: { type: 'circle', x: A.x + GA.yc[0], y: A.y + GA.yc[1], r: Math.max(8, GA.yr * 1.4) },
          what: tr('A small sac under the disc. It lies in the space of the shell on a thin stalk and never touches the shell wall. Blood first forms on it and in the stalk, outside the body itself.'),
          standingWords: tr('Measured on preserved specimens, which shrink in fixing; the outline is redrawn by us'),
          setting: tr('preserved specimens; living women by scan from the fifth week from the last period'),
          how: tr('In living women the yolk sac measured about 3 mm at the fifth week from the last period and a median 3.7 mm at the sixth (scans of 20,272 women, IVF-dated). On preserved specimens the small second yolk sac measured 0.1 to 0.3 mm at 13 days (fixed, so smaller than in life by an amount no source gives). The books date the first blood to day 13, day 17 or "three weeks." At the opening it is chapter 7\'s: 0.20 wide and 0.125 thick (8672: 0.11 by 0.20, double-walled; 8360: 0.13 by 0.22); 7801, the second half of stage 6, had 0.24 by 0.24, so it is drawn round from there on. Three small vesicles that the first yolk sac left lie in the cavity. Sizes between these are drawn by us, as a full, round sac.'),
          source: 'corpus note 31 §2a, §3a, §3b; corpus note 13 §6', // i18n-skip: citation
        });
        out.push({
          id: 'stalk', label: s > 11.6 ? tr('The cord') : tr('The stalk that becomes the cord'), standing: 'invented',
          shape: { type: 'poly', pts: GA.stalk.map(([x, y]) => [A.x + x + 3, A.y + y + 3]).concat(GA.stalk.slice().reverse().map(([x, y]) => [A.x + x - 3, A.y + y - 3])) },
          what: s < 7 ? tr('The band of tissue that ties the disc to the outer shell, first seen at 13 days. As the body folds, it becomes the cord. At first it is a short column at the tail end of the disc; its first blood vessels come by the end of stage 6.') : tr('The band of tissue that ties the disc to the outer shell. As the body folds, it becomes the cord. Its first blood vessels are in it.'),
          setting: tr('its width and path are drawn by us'),
          how: tr('That the stalk becomes the cord is textbook. At 13 days it makes an acute angle with the disc, open toward the tail; chapter 7 draws it 64 micrometers wide and 62 high, and the picture opens on that. How wide it is and how it runs at the later stages was not measured in the sources read.'),
          source: 'corpus note 31 §6b; corpus note 36 §2', // i18n-skip: citation
        });
        out.push({
          id: 'embryo', label: s < 8.5 ? tr('The disc') : tr('The body'), standing: 'specimen',
          shape: { type: 'poly', pts: GA.outline.map(([x, y]) => [A.x + x, A.y + y]) },
          what: s < 6.2 ? tr('The flat disc: the part that becomes the body, two layers thick, the upper layer (toward the amnion) thicker than the lower (toward the yolk sac). It is a fifth of a millimeter long. It has no streak yet.') : s < 8.5 ? tr('The flat disc: the part that becomes the body. It is a fraction of a millimeter long.') : tr('The body, now folding. Its ends bend toward the belly side and the sides roll under, until it is a curve a few millimeters long.'),
          standingWords: tr('Measured on preserved specimens, which shrink in fixing; the outline is redrawn by us'),
          setting: SPEC,
          how: (a6 ? tr('At 13 days two specimens measured 0.203 by 0.070 mm and 0.188 by 0.055 (8672, 8360); in no embryo of the first half of stage 6 has an axial feature been described (O\'Rahilly and Müller 1987). ') : b6 ? tr('The streak shows first in the second half of stage 6: under a quarter of the disc\'s length in the first specimens, 0.04 mm in a disc of 0.25 mm in one (7801, 13 to 13 and a half days). ') : '') + tr('Greatest length, {len87} on the 1987 table and {len10} on the 2010 table (407 embryos). {ages} The outline is redrawn by us from the textbook words. Between two stages it is dotted: the folding as a movement has never been seen. Preserved embryos shrink (by how much at these stages no source gives; Hertig: as much as 50 percent in some specimens) and bend: the curve of stages 12 and 13 is partly an effect of preserving, and nobody has seen it in a living embryo. The lengths are specimen lengths; the living length is not measured before the scans of about the sixth week (crown-rump length, median 3.5 mm).', { len87: lenWord(LEN87[i][0], LEN87[i][1]), len10: lenWord(LEN10[i], LEN10[i]), ages: AGES }),
          source: 'corpus note 18 §3, §3k; corpus note 36 §2', // i18n-skip: citation
        });
        if (s > 9.5) {
          out.push({
            id: 'heart', label: tr('The heart'), standing: 'invented',
            shape: { type: 'circle', x: A.x + GA.heart[0], y: A.y + GA.heart[1], r: Math.max(10, GA.heartR * 2.2) },
            what: GA.heartU < 0.5
              ? tr('A tube that begins to pulse, lying in front of the head, beyond the edge of the flat embryo. As the head grows forward and folds under, it is carried down into the chest. At first it squeezes blood back and forth; one-way flow comes later. The small beat here is drawn by us.')
              : tr('A tube that begins to pulse. It began in front of the head and the folding has carried it down into the chest. At first it is a tube that squeezes, not a heart with four chambers. The small beat here is drawn by us.'),
            setting: tr('ultrasound in living women for the window; preserved specimens for the stage'),
            how: tr('On scans of dated pregnancies, mostly IVF, first beats were seen somewhere between day 20 and day 35 after fertilization (eight studies, 1990s), at 65 to about 130 a minute. In preserved specimens the beat is believed to begin at the start of stage 10. Nobody has watched a human heart start, and no one has seen blood begin to flow. The beat drawn here, at ninety a minute, and its look are ours. That the heart begins in front of the head, and is carried under it by the folding, is the textbooks\' account from preserved specimens (Moore, Sadler, Carlson); the swing between the stages is drawn by us, dotted.'),
            source: 'corpus note 29 §10, §11, §13; corpus note 18 §3 stage 10; corpus note 36 §3b; retold in Grossinger 2000, p. 535; corpus note 41', // i18n-skip: citation
          });
        }
        if (s > 8.3 && s < 9.9) {
          const c = GA.heartFront;
          out.push({
            id: 'heartfield', label: tr('The heart\'s first tissue'), standing: 'specimen',
            shape: { type: 'circle', x: A.x + c[0], y: A.y + c[1], r: Math.max(10, GA.Lw * 0.12) },
            what: tr('The first tissue of the heart. It lies in front of the head, beyond the edge of the flat embryo, not inside the body plan. It is not yet a tube.'),
            standingWords: tr('Measured on preserved specimens, which shrink in fixing; its look is drawn by us'),
            setting: tr('preserved specimens, as the textbooks describe them'),
            how: tr('Textbooks (Moore and Sadler: the heart field lies in front of the head end; Carlson: the first heart tissue turns through 180 degrees as the head folds), read from preserved specimens. Where it lies is theirs; how it looks is drawn by us. In one writer\'s words the tissue and its cavity "billow, flutter, and fold in prologue to a great organ" (Grossinger 2000, p. 189): his image, not a description of a film.'),
            source: 'corpus note 36 §3b; retold in Grossinger 2000, pp. 189, 535; corpus note 41', // i18n-skip: citation
          });
        }
        if (s > 9.5) {
          const gp = germPlaces(GA)[2];
          out.push({
            id: 'germ', label: tr('Cells that may become eggs or sperm'), standing: 'invented',
            shape: { type: 'circle', x: A.x + gp[0], y: A.y + gp[1], r: Math.max(10, GA.yr * 0.6) },
            what: tr('The first cells of the next generation: the cells that may one day become this child\'s own eggs or sperm. They appear first outside the body, in the wall of the yolk sac near where the cord will grow, and from the fourth week on crawl into the body to where ovaries or testes will form. A few dots stand for them; how many there are is not drawn.'),
            standingWords: tr('Textbooks, from preserved specimens; the number, the look and the path are drawn by us'),
            setting: tr('preserved specimens, as the textbooks describe them; no image of them in a human embryo is held'),
            how: tr('Embryology textbooks (Larsen): germ cells are in the yolk-sac wall before week 4 after fertilization and reach the gonads between weeks 4 and 6. The place on the wall is the textbooks\'; how many are drawn, their size and look, and the dotted path into the body are ours.'),
            source: 'corpus note 12 §2.7 (Larsen); retold in Grossinger 2000, pp. 118, 504–505; corpus note 41', // i18n-skip: citation
          });
        }
        // plan
        out.push({
          id: 'plan', label: tr('The disc, seen from the back'), standing: 'specimen',
          shape: { type: 'rect', x0: B.x - B.L * 0.45, y0: B.y - B.L * 0.5, x1: B.x + B.L * 0.45, y1: B.y + B.L * 0.5 },
          what: tr('The disc seen from the back: first a flat oval of two layers, then with a short line at one end, then a pear, a shoe sole, and a body with beads along its back.'),
          setting: SPEC,
          how: tr('{words}. {ages} Somites at this stage: {somites}; the picture draws the middle of the range. There is no streak in the first half of stage 6. The streak is at most about half the disc\'s length (14 specimens); in one specimen of the second half of stage 6 it was 0.04 mm long in a disc of 0.25 mm. Cells slip through the streak and spread between the two first layers, making three. A rod grows forward from its end. The neural groove was first seen at stage 8. The head end of the tube closes at stage 11 and the tail end at stage 12 (1987 ages, days 24 and 26). The width to length of the disc (about 1 to 0.5 at stage 8, 1 to 0.4 at stage 9) and where the somites, heart tubes and the closed stretch of the tube lie along it were checked against 3D reconstructions of preserved specimens (de Bakker and colleagues, Amsterdam UMC). Discs of preserved specimens are often curved or flattened by fixing (the hollow along the back at stages 9 and 10 is partly an effect of the yolk sac collapsing as the specimen dried); the picture draws them flat and full, which is our own doing.', { words: wordsOf(s, i)[0].toUpperCase() + wordsOf(s, i).slice(1), ages: AGES, somites: SOMITE_RANGE[i] }),
          source: 'corpus note 18 §3, §3k, §4.8; corpus note 36 §2; 3D Atlas of Human Embryology (de Bakker et al. 2016, Science 354:aag0053; CC BY-NC-ND 4.0)', // i18n-skip: citation
        });
        // section
        out.push({
          id: 'section', label: tr('The disc, cut across'), standing: 'invented',
          shape: { type: 'rect', x0: C.x + sectionGeom(s, Ly.portrait).box[0] * C.W / 2, y0: C.y + sectionGeom(s, Ly.portrait).box[1] * C.W / 2, x1: C.x + sectionGeom(s, Ly.portrait).box[2] * C.W / 2, y1: C.y + sectionGeom(s, Ly.portrait).box[3] * C.W / 2 },
          what: tr('The disc as if sliced across the middle. Three layers; the groove along the back deepens and closes into a tube; the sides roll under and the belly closes, leaving a narrow stalk to the yolk sac.'),
          setting: tr('a sketch of what textbooks describe'),
          how: tr('The textbooks describe these changes from preserved specimens, from about day 22 or 23 on the 1987 ages. In the first half of stage 6 the cut is through the two layers; then through the streak (a few cells of the middle layer, later three layers, the middle one spreading out from the streak); later it is through the middle of the body: the neural plate, the groove and the tube, the rod under it, the somites, the small block of kidney tissue, the body cavity between the sheets of the side plate, the two aortae and the gut, open below and then closed except for a narrow neck to the yolk sac. The widths and thicknesses here are only a sketch of ours and are not measured (the disc is drawn thicker than it is, so that the layers can be seen). The cells\' path through the streak is a dotted guess; the cell outlines are drawn by us.'),
          source: 'corpus note 36 §2, §3; corpus note 13 §5', // i18n-skip: citation
        });
        // the side view
        const Dd = Ly.D, Ls = Dd.L, SB = sideBase(s), lay = sideLayout(s, this.yolkRatio(s));
        out.push({
          id: 'sideview', label: tr('The body, from the side'), standing: 'specimen',
          shape: { type: 'rect', x0: Dd.x + lay.box[0] * Ls, y0: Dd.y + lay.box[1] * Ls, x1: Dd.x + lay.box[2] * Ls, y1: Dd.y + lay.box[3] * Ls },
          what: tr('The body seen from its side, the head up, the back to the right and the belly and the cord to the left. Flat at first, then the head and tail curl toward the belly and the belly narrows to the stalk of the yolk sac, until the body is a tight C with arches, a heart bulge and the first limb buds. It is drawn in the same way as the first picture of the next chapter.'),
          standingWords: s > 10.9 ? tr('Outline traced from a 3D surface model of a preserved specimen; the inner detail drawn after written descriptions') : s > 10 ? tr('Drawn after written descriptions of preserved specimens; from here it moves toward a traced outline') : tr('Drawn after written descriptions of preserved specimens, not traced'),
          setting: tr('preserved specimens'),
          how: tr('From stage 11 on the outline is the one the next chapter uses: traced from 3D surface models of preserved Carnegie embryos (stage 12 for stages 11 and 12, stage 14 for stage 14; stage 13 is our blend of the two), seen from the side, simplified and turned so that the head is up and the belly to the left. Before that, from stage 8 to 10, the outline is our own: a flat plate whose head and tail ends curl toward the belly, drawn from the textbook words. The drawing shows the body as it would be in life: the models have cut edges of the membranes where the belly is open, and we have drawn the belly full, the amnion as a whole bag, the yolk sac full and round, and the cord running on to the shell. What was changed is our own doing, not measured. Preserved embryos shrink and curl; how much is not known for these stages, and the posture in life is not known. Where the eye, ear, mouth, heart, liver, limb buds and cord lie is read from the shaded models, to about a fiftieth of the length; the inner detail (brain, tube, arches, heart, gut, somites) is drawn after textbooks. No living embryo of this age has been seen. The yolk sac and the stalk are drawn by us.'),
          source: NIH_CREDIT + ' See corpus note 36 §2, §3.',
        });
        // ---- the structures added in this version: each is held with a card (positions follow the current rung)
        const rid = scene.rungs[e.view.rungIndex]?.id;
        const Bv = (v) => B.y - B.L / 2 + v * B.L;
        const dxy = (q) => [Dd.x + q[0] * Ls, Dd.y + q[1] * Ls];
        const side = (key) => {
          const lm = SB.lm;
          if (key === 'back') return dxy(sideBackAt(s, 0.62, 0.05));
          if (key === 'headtop') return dxy(SB.outline[0]);
          if (key === 'arm') return dxy([(lm.arm[0] + lm.arm[2]) / 2, (lm.arm[1] + lm.arm[3]) / 2]);
          return dxy(lm[key]);
        };
        const here = (key, v) => (rid === 'side' ? side(key) : [B.x, Bv(v)]);
        const at2 = (pt, r) => ({ type: 'circle', x: pt[0], y: pt[1], r });
        const NOTE = tr('Drawn after written descriptions of preserved specimens and after textbook drawings, not traced from a specimen; proportions approximate; ages as the source counts them.');
        const POS = tr('Where it lies along the body at stages 9 and 10 was checked against 3D reconstructions of preserved specimens (de Bakker and colleagues, 3D Atlas of Human Embryology, Amsterdam UMC).');
        const add = (id, label, standing, pt, r, what, how, source, setting = SPEC) => out.push({ id, label, standing, shape: at2(pt, r), what, setting, how, source });
        if (s > 6.7 && s < 9.6) add('node', tr('The node'), 'specimen', [B.x, Bv(0.9 - lerp(0.5, 0.15, ss(6, 9, s)))], 16, tr('A small knot of cells at the head end of the streak: the pit where the rod of the back begins to grow forward. Seen from above it is an opaque white spot.'), tr('The node measured 0.02 to 0.1 mm in nearly all embryos of stage 7 and 0.03 to 0.06 mm at stage 8. {note}', { note: NOTE }), 'corpus note 18 §3 stages 7, 8; corpus note 36 §2'); // i18n-skip: citation
        if (s > 7.1 && s < 9.6) add('prechordal', tr('The prechordal plate'), 'specimen', [B.x, Bv(Math.min(0.2, lerp(0.74, 0.2, ss(6.9, 8.6, s))))], 16, tr('A small thickening of the lower layer at the head end of the rod, in front of it. It lies where the mouth will be.'), tr('0.03 to 0.3 mm at its largest, at stage 8. At stage 9 it turns from lying along the body to a right angle with the head fold. {note}', { note: NOTE }), 'corpus note 18 §3 stages 8, 9; corpus note 13 §3'); // i18n-skip: citation
        if (s > 6.9 && s < 10.6) add('rod', tr('The rod under the groove (notochordal process, then plate)'), 'specimen', [B.x, Bv(0.5)], 18, tr('A rod of cells growing forward from the node under the middle of the disc, lengthening until it lies under the whole groove. It is the first stiff line of the back; later it becomes a round rod under the tube.'), tr('The process measured 0.03 to about 0.3 mm at stage 7 and 0.01 to 0.8 mm at stage 8; the plate about 0.66 mm in one specimen of stage 9. It is drawn dashed because it lies under the surface. {note} {pos}', { note: NOTE, pos: POS }), 'corpus note 18 §3 stages 7 to 9; corpus note 36 §3a; 3D Atlas of Human Embryology (de Bakker et al. 2016, Science 354:aag0053; CC BY-NC-ND 4.0)'); // i18n-skip: citation
        if (s > 6.9 && s < 10.2) add('cloacal', tr('The cloacal membrane'), 'specimen', [B.x, Bv(0.945)], 12, tr('A small patch at the tail end where the upper and lower layers stay joined with nothing between. Much later the openings of the gut and the water passage form here.'), tr('0.03 to 0.085 mm at stage 7 and 0.02 to 0.185 mm at stage 8. {note}', { note: NOTE }), 'corpus note 18 §3 stages 7, 8'); // i18n-skip: citation
        if (s > 7.6 && s < 9.5) add('neurenteric', tr('The passage from the amnion to the yolk sac'), 'specimen', [B.x, Bv(0.9 - lerp(0.4, 0.15, ss(6, 9, s)))], 12, tr('For a short time a narrow passage runs from the node through the disc, joining the amniotic cavity above to the yolk sac below. It closes again.'), tr('The passage is hollow in some specimens of stage 8 and 9 and partly open or shut in others. {note}', { note: NOTE }), 'corpus note 18 §3 stages 8, 9; corpus note 13 §3; Rulle et al. 2018, Cells Tissues Organs (CC BY 4.0)'); // i18n-skip: citation
        if (s > 9.2) add('headfold', tr('The head fold'), 'specimen', [B.x, Bv(0.06)], 18, tr('The head end lifts off the yolk sac and curls under, so that the front of the brain comes to lie over the heart. In the picture from the back it is a curved rim above the brain.'), tr('Rostral and caudal ends begin to rise at stage 9; folding of the head and the sides starts on day 22 and of the tail on day 23 (1987 table). {note}', { note: NOTE }), 'corpus note 18 §3 stage 9; corpus note 36 §3a'); // i18n-skip: citation
        if (s > 8.0 && s < 10.2) add('heartplate', tr('The first tissue of the heart, seen through'), 'specimen', [B.x, Bv(s < 9.3 ? 0.08 : 0.28)], 18, s < 9.3 ? tr('A horseshoe of tissue in front of the head end of the disc, with the first spaces of the body cavity in it. The heart will form here.') : tr('Two thin tubes, one on each side, running along the front of the body. They are about to meet and fuse into one tube.'), tr('The horseshoe is described from about day 18 and the paired tubes at stage 9 ("a heart may be said to be present"); no closed circulation yet. At stage 9 in one specimen the tubes lay between 0.55 and 0.82 of the body\'s length counted from the tail.{pos}', { pos: POS }), 'corpus note 36 §3b; corpus note 18 §3 stage 9; 3D Atlas of Human Embryology (de Bakker et al. 2016; CC BY-NC-ND 4.0)'); // i18n-skip: citation
        if (s > 9.5) add('somitesB', tr('The somites'), 'specimen', here('back', 0.5), 20, tr('The beads along the back, in pairs: blocks that will become the vertebrae, the muscles of the back and part of the skin. A new pair forms about every few hours from the head end backward.'), tr('1 to 3 pairs at stage 9, 4 to 12 at 10, 13 to 20 at 11, 21 to 29 at 12, 30 or more at 13; the picture draws the middle of each range. At stage 10 one specimen had them lying between 0.33 and 0.61 of the body\'s length from the tail.{pos}', { pos: POS }), 'corpus note 18 §3k; corpus note 36 §2, §3a; 3D Atlas of Human Embryology (de Bakker et al. 2016; CC BY-NC-ND 4.0)'); // i18n-skip: citation
        if (s > 9.7 && s < 12.7) add('neuropores', s < 11.7 ? tr('The two openings of the neural tube') : tr('The opening at the tail end'), 'specimen', rid === 'side' ? side(s < 11.7 ? 'headtop' : 'rump') : [B.x, Bv(s < 11.7 ? 0.0 : 0.97)], 16, s < 11.7 ? tr('The tube closes first in the middle and zips toward both ends, leaving a small opening at the head end and one at the tail end. The head end closes first, then the tail end.') : tr('Only the opening at the tail end is left; it closes within about two days.'), tr('Closure begins in the middle at stage 10 (one specimen: the closed stretch lay between 0.46 and 0.53 of the length). The head-end opening closes at stage 11 (day 24 on the 1987 table; day 25 in Sadler), the tail-end one at stage 12 (day 26; day 28 in Sadler and Moore). Moore adds that closure starts from five places, not one. {note} {pos}', { note: NOTE, pos: POS }), 'corpus note 36 §2, §3a, §4; corpus note 18 §3 stage 10; 3D Atlas of Human Embryology (de Bakker et al. 2016; CC BY-NC-ND 4.0)'); // i18n-skip: citation
        if (s > 10.0) add('arches', tr('The pharyngeal arches'), 'specimen', here('arch', 0.15), 22, tr('Ridges on the side of the head and neck, one behind another, which build the jaw, the throat and the face. The first appears at stage 10; there are four by stage 13.'), tr('Arch 1 from stage 10, arches 1 and 2 at 11, three at 12, four at 13 (1987 table); the books differ on when each appears (Larsen has arches 3 and 4 a stage earlier; Moore, one arch fewer at the end). {note}', { note: NOTE }), 'corpus note 36 §2, §3g'); // i18n-skip: citation
        if (s > 9.6) add('ear', s < 10.9 ? tr('The ear placode') : s < 12.3 ? tr('The ear pit') : tr('The ear vesicle'), 'specimen', here('ear', 0.2), 14, s < 10.9 ? tr('A thickened patch of skin beside the hindbrain: the first sign of the inner ear.') : s < 12.3 ? tr('The thickened patch has sunk into a pit.') : tr('The pit has closed into a small ball under the skin. It will become the inner ear.'), tr('Placode late in week 3 to about day 22; pit by day 24 to 25 (stage 11); vesicle at stages 12 and 13. {note}', { note: NOTE }), 'corpus note 36 §3f'); // i18n-skip: citation
        if (s > 10.1) add('eye', s < 11.4 ? tr('The optic groove') : s < 12.4 ? tr('The eye vesicle') : tr('The eye cup and lens plate'), 'specimen', rid === 'side' ? side('eye') : [B.x, Bv(0.115)], 14, s < 11.4 ? tr('A shallow groove on each side of the forebrain: the first sign of the eyes.') : s < 12.4 ? tr('The grooves have swollen into balls that touch the skin; the skin over them thickens.') : tr('The ball dents inwards into a cup, and the skin over it thickens into the plate that will make the lens.'), tr('Groove at stage 10 (day 22), vesicle by day 24 (stage 11), cup and lens plate about day 28 (stage 13). {note}', { note: NOTE }), 'corpus note 36 §3e'); // i18n-skip: citation
        if (s > 11.9) add('limbbuds', s > 12.8 ? tr('The arm and leg buds') : tr('The arm bud'), 'specimen', rid === 'side' ? side('arm') : [B.x, Bv(0.4)], 16, s > 12.8 ? tr('Four small swellings on the sides of the body: the arms first, the legs just after.') : tr('A flat, long swelling on the side wall of the body, behind the heart: the first sign of an arm.'), tr('Upper limb bud at stage 12, lower at 13 (1987 table); Larsen places the upper bud at day 24, a stage earlier, and Carlson says limbs are still absent at the end of week 4. In O\'Rahilly and Müller\'s text for stage 12 there is either no upper limb bud or, in the most advanced specimens, a condensation, the beginning of the bud, centered opposite somites 8 to 10; at stage 13 the upper buds are definite ridges and the lower ones begin. Here the buds are placed where the traced outline has them. {note}', { note: NOTE }), 'corpus note 36 §2, §4; O\'Rahilly and Müller 1987, stage 12 text and stage 13 summary'); // i18n-skip: citation
        if (s > 6.9) add('allantois', tr('The allantois'), 'specimen', rid === 'side' ? side('cord') : [B.x, Bv(1.04)], 14, tr('A tiny blind pocket that grows from the tail end of the gut into the stalk. In humans it stays very small; its blood vessels grow along it and make the first vessels of the cord.'), tr('Seen with reasonable certainty first in one specimen of stage 7; 0.14 to 0.65 mm long at stage 8. At stage 10 one specimen had it at the tail end, in the last tenth of the length. {note} {pos}', { note: NOTE, pos: POS }), 'corpus note 18 §3 stages 7, 8; 3D Atlas of Human Embryology (de Bakker et al. 2016; CC BY-NC-ND 4.0)'); // i18n-skip: citation
        // the section's tissues (held at the rung of the section)
        if (rid === 'section') {
          const SP = sectionPlaces(s, Ly.portrait), U = C.W / 2, at3 = (q) => [C.x + q[0] * U, C.y + q[1] * U];
          const SKETCH = tr('Described in textbooks from preserved specimens; the shape, the thickness and the cells drawn here are our sketch.');
          const tis = (id, label, q, r, what, how, show = true) => { if (show) out.push({ id, label, standing: 'invented', standingWords: SKETCH.replace(/\.$/, ''), shape: at2(at3(q), r * U), what, setting: tr('preserved specimens, as the textbooks describe them'), how: tr('{how} {note}', { how, note: NOTE }), source: 'corpus note 36 §2, §3; corpus note 13 §5; Larsen 6e ch. 3-4; Sadler (Langman) ch. 5-6' }); }; // i18n-skip: citation
          tis('c.skin', tr('The skin (surface ectoderm)'), SP.skin, 0.2, tr('The outer layer of the body: a thin layer of flat cells over the back and the sides. It closes over the nerve tube once the tube has sunk beneath it.'), tr('The upper layer of the flat disc splits into the part that makes the nervous system and the part that stays outside as skin. Described in the textbooks from stage 8 on; no thickness is drawn from a measurement.'), s > 8.2);
          tis('c.neural', s < 9.6 ? tr('The neural plate') : s < 10.8 ? tr('The groove closing') : tr('The neural tube'), SP.neural, 0.22, s < 9.6 ? tr('A thick plate of tall cells along the back, in the middle line: the first sign of the brain and the spinal cord.') : s < 10.8 ? tr('The edges of the plate rise as folds and meet; the groove between them closes into a tube from the middle outward.') : tr('The groove has closed into a tube of tall cells with a small canal. It has sunk beneath the skin. It will become the spinal cord (and, at the head end, the brain).'), tr('First seen as a groove at stage 8; the folds meet from stage 10; the tube is closed in the middle at stage 10 and at both ends by stage 12 (corpus note 36 §2). The cells are drawn as tall, thin ovals; their number is ours.'), s > 8.2);
          tis('c.crest', tr('The neural crest'), SP.crest, 0.14, tr('A few cells at the tips of the folds that leave the tube as it closes and travel through the body. They make nerve cells, pigment cells and parts of the face.'), tr('Described in the textbooks from stage 9 or 10 on. Their number and path here are ours.'), s > 9.4);
          tis('c.rod', s < 8.8 ? tr('The rod (notochordal plate)') : tr('The rod (notochord)'), SP.rod, 0.14, tr('The stiff line of the back, under the nerve plate. First a plate in the roof of the gut, then a round rod.'), tr('The rod grows forward from the node; the plate lies in the roof of the yolk sac side at stage 8 and the rod is round and separate by stage 10 (corpus note 18 §3 stages 7 to 10).'), s > 8.2);
          tis('c.somite', s < 10 ? tr('The somite (a block of the middle layer)') : tr('The somite'), SP.som, SP.sr + 0.04, tr('A block of the middle layer beside the tube. It later makes the vertebrae, the muscles of the back and part of the skin. A cavity shows in it at stages 10 and 11; at stage 12 it splits.'), tr('Somites appear from stage 9 (1 to 3 pairs); at stage 13 there are 30 or more pairs (O\'Rahilly and Müller 1987).'), s > 8.9);
          tis('c.middle', tr('The middle strip'), SP.mid, 0.12, tr('A small strip of the middle layer between the somite and the side plate: the first sign of the kidney.'), tr('Described in the textbooks as the intermediate mesoderm.'), s > 9.2);
          tis('c.coelom', tr('The body cavity and the side plate'), SP.coel, 0.2, tr('The side plate splits into two layers with a space between them: the body cavity. One layer lines the body wall, the other covers the gut. In the head region the space around the heart is the same cavity.'), tr('Described from stage 9 on; the two layers come together to close the belly by stage 12.'), s > 8.6);
          tis('c.aortae', tr('The paired aortae'), SP.aorta, 0.1, tr('The first two large vessels, one on each side under the somites, carrying blood from the heart to the body.'), tr('Described from stage 9; they fuse into one later. Their size here is ours.'), s > 9.0);
          tis('c.gut', s < 9.8 ? tr('The lower layer, becoming the gut') : tr('The gut and its neck to the yolk sac'), SP.gut, 0.2, s < 9.8 ? tr('The lower layer lies flat on top of the yolk sac.') : tr('The lower layer rolls up from the sides into a tube. It stays joined to the yolk sac by a neck that narrows to the yolk stalk.'), tr('The belly closes as the sides roll under, stages 10 to 12 (corpus note 36 §2).'), s > 8.3);
          tis('c.amnion', tr('The amnion'), SP.amnion, 0.2, tr('The thin bag of fluid round the body. It starts at the edge of the body and arches over the back; as the body rolls under, it follows the sides down toward the cord.'), tr('Measured only at the first two stages (corpus note 31 §2a); its size here is ours.'));
          tis('c.yolkwall', tr('The wall of the yolk sac'), SP.yolk, 0.2, tr('The wall of the yolk sac with small clusters of cells, the blood islands, in it. The first blood forms here.'), tr('First blood outside the body: day 13 (England), 17 (Larsen) or three weeks (Sadler); the number and place of the islands drawn is ours (corpus note 13 §6).'));
        }
        // the whole-child drawing: periphery
        {
          const R = GA.R;
          const early = s < 7;
          const vAt = early ? [A.x, A.y + GA.ry * 0.9] : [A.x + R * 0.74, A.y - R * 0.72], vR = early ? Math.max(14, GA.rx * 0.45) : Math.max(14, R * 0.2);
          add('villi', early ? (s < 6.2 ? tr('The first villi') : tr('The villi, spreading')) : tr('The villi'), 'specimen', vAt, vR, s < 6.2 ? tr('The first villi: short columns of the child\'s cell layer with a core of loose cells, five of them in the thin wall at the end toward the womb\'s cavity, and a few clumps in the thick wall at the sides and above, not yet through it. They begin to branch almost at once.') : s < 6.9 ? tr('The villi come out of the wall and spread from the end toward the womb\'s cavity round the shell. They are small fingers, not yet branched much.') : s < 7.4 ? tr('Small fingers all round the outer shell: cores of cells with a thin cover, now with the first branches.') : s < 8.9 ? tr('The fingers have grown cores of loose tissue from the middle layer, and branch.') : tr('The fingers now have small blood vessels in their cores; they give the shell a furry look. Her blood has not yet reached them.'), tr('Villi are a finding of 13 days: in one specimen (8672) they stand at the end of the shell away from the lining, and one with 85 villi of 0.1 to 0.2 millimeter is of about 13 days; in 7801 (second half of stage 6) they are up to about 0.25 millimeter. O\'Rahilly and Müller, though, write that the shell is more developed at the sides and deep, and the two accounts differ; the picture follows 8672, as chapter 7 does, and so keeps the first villi at the end toward the womb\'s cavity. By 16 days (7802) the villi cover the whole surface, 0.5 to 1 mm long (one specimen: 942 villi of 0.3 to 1 mm); the picture has them all round by stage 7. Villi in three kinds: the first (columns of cells with a cover) from day 11 to 14; the second (a core of the middle layer) from day 16 (Larsen; O\'Rahilly and Müller already speak of mesoblastic cores at stage 6); the third (with small vessels) by day 21, at the end of week 3. Their number and form are drawn by us.'), 'corpus note 13 §6; corpus note 18 §3 stages 6, 7; corpus note 31 §2a, §3d'); // i18n-skip: citation
          add('chorioncavity', tr('The cavity inside the shell (chorionic cavity)'), 'specimen', early ? [A.x - GA.inx * 0.45, A.y + GA.icy - GA.iny * 0.55] : [A.x - R * 0.3, A.y - R * 0.5], Math.max(14, R * 0.25), tr('The wide space between the shell and the sac that holds the child. It is filled with fluid and crossed only by the stalk. In the beginning it grows very fast; the amnion and the yolk sac hang in it.'), tr('The cavity measured 0.6 to 4.5 mm at stage 6 (0.6 to 2.2 in the first half, 1.3 to 4.5 in the second: 8672 0.8 by 0.79, 8360 1.0 by 0.66, 7801 1.3 by 1.1), 1.5 to 8 mm at stage 7, 3 to 10 mm at stage 8 (28 specimens); an enormous expansion starts at the end of the stage before. The disc hangs in it by the stalk alone. The extraembryonic middle layer lines its wall (a pale wash here), and a few strands and three small vesicles of the first yolk sac lie in it at 13 days.'), 'corpus note 18 §3 stages 6 to 8; corpus note 13 §6'); // i18n-skip: citation
          if (s > 9.6) add('guttube', tr('The gut tube'), 'specimen', [A.x + GA.cl[Math.round(GA.cl.length * 0.5)][0], A.y + GA.cl[Math.round(GA.cl.length * 0.5)][1]], 12, tr('The lower layer rolls up into a tube along the inside of the body: a blind pouch toward the head (foregut), a blind pouch toward the tail (hindgut) and a middle part still open to the yolk sac, which narrows to a stalk as the belly closes.'), tr('Foregut a recess of the yolk sac at stage 9; one specimen had it lying between 0.67 and 0.94 of the length at stage 10. {note} {pos}', { note: NOTE, pos: POS }), 'corpus note 18 §3 stage 9; corpus note 36 §3a; 3D Atlas of Human Embryology (de Bakker et al. 2016; CC BY-NC-ND 4.0)'); // i18n-skip: citation
          if (s > 9.8) add('neuraltube', tr('The neural tube'), 'specimen', [A.x + GA.cl[Math.round(GA.cl.length * 0.5)][0], A.y + GA.cl[Math.round(GA.cl.length * 0.5)][1] - GA.Lw * 0.1], 12, tr('The groove along the back has closed into a tube, first in the middle. It will become the brain and the spinal cord. Its two ends stay open for two or three more stages.'), tr('See the openings at stages 10 to 12. {note} {pos}', { note: NOTE, pos: POS }), 'corpus note 36 §3a; corpus note 18 §3 stage 10; 3D Atlas of Human Embryology (de Bakker et al. 2016; CC BY-NC-ND 4.0)'); // i18n-skip: citation
          if (cover < 0.9) {
            add('clot', tr('The clot over the entry'), 'specimen', [A.x, A.y + GA.ry + D13.clotPh * GA.kk * 0.6], Math.max(10, D13.clotHw * GA.kk * 1.2), tr('A small clot of the mother\'s blood over the place where the child went in, at the end toward the womb\'s cavity. The surface of the lining has not yet healed over it.'), tr('At 13 days one specimen (7801) carried a large tab of clotted maternal blood on its surface, a scab or "Schlusscoagulum" at the pole away from the lining; 8360 was a smooth dome. From 11 days specimens show a clot over a defect not yet healed. At 16 days one specimen (7802) was still a dome with a blood clot; by stage 8 the opening has healed over. Chapter 7 draws it 0.18 mm wide and 0.03 high; the picture opens on that and draws it a little larger at 6b.'), 'corpus note 18 §2d, §3 stages 5c, 6, 7, 8'); // i18n-skip: citation
            add('glands', tr('The widened glands of the lining'), 'invented', [A.x + R * 0.42, A.y - GA.ry - R * 0.2], Math.max(10, R * 0.15), tr('Some of the glands of the lining round the child are widened and full of secretion, and one of them, below the child, is full of blood. They feed the child before her blood reaches it.'), tr('The specimens of 13 days show distended glands (7801); at the base of 8360 there was a gland filled with blood that had leaked from the spaces of the shell; in the lining at stage 6 the glands are actively secreting. How many are drawn, and where, is ours.'), 'corpus note 18 §2d, §3 stage 6', tr('preserved specimens (the glands are described; the number and place drawn are ours)')); // i18n-skip: citation
          }
          add('bloodislands', tr('Blood islands on the yolk sac'), 'invented', [A.x + GA.yc[0] - GA.yr * 0.8, A.y + GA.yc[1] + GA.yr * 0.6], Math.max(10, GA.yr * 0.4), tr('Small clusters of cells in the wall of the yolk sac. The cells in the middle become blood cells; the cells round them become the walls of the first vessels. The same clusters appear in the stalk and the shell.'), tr('The books date the first blood islands differently: day 13 (England), day 17 (Larsen), "three weeks" (Sadler), 18 days (Carlson). Chapter 7 ends with four of them, at the very end of day 13, and the picture opens with those four; the rest come in the second half of stage 6. How many are drawn, and where, is ours.'), 'corpus note 36 §3c; corpus note 13 §6; corpus note 18 §3 stages 6, 9'); // i18n-skip: citation
        }
        // the strip
        const SG = this.stripGeom(e), v = e.view;
        const tl = [[SG.x0 - 14, SG.y - 54], [SG.x1 + 30, SG.y + 26]].map(([sx, sy]) => [v.x + (sx - v.cx) / v.scale, v.y + (sy - v.cy) / v.scale]);
        out.push({
          id: 'strip', label: tr('The stages and the two ways of counting the days'), standing: 'specimen',
          shape: { type: 'rect', x0: tl[0][0], y0: tl[0][1], x1: tl[1][0], y1: tl[1][1] },
          what: tr('Eight stages of preserved embryos, 6 to 13 (stage 6 in two halves, 6a and 6b), and under them the heartbeat window. The same stage is a few days older on the 2010 ages than on the 1987 ones.'),
          standingWords: tr('Measured on preserved specimens, which shrink in fixing; the outline is redrawn by us'),
          setting: SPEC,
          how: tr('In 2010 the ages of stages 6 to 10 were raised by 3 to 8 days, using the lengths of scanned embryos; the authors themselves write that where stages 5 to 7 fit into weeks 2 and 3 "is unclear at the present time." Both counts are shown. The window for the first heartbeat is in days from fertilization (day 20 to 35); where it lies on the stage line depends on which table is used, so it is drawn twice, and it runs on past stage 13.'),
          source: 'corpus note 18 §3k; corpus note 29 §10, §11', // i18n-skip: citation
        });
        return out;
      },

      state() { return { ...grab(this, ['s']), r: this.reached ? 1 : 0 }; },
      restore(s) { put(this, s, { s: [S_MIN, S_MAX] }); this.dragAt = -99; this.reached = !!(s.r | 0) || this.s >= S_MAX - 0.005; },

      // ---------------------------------------------------------------- the layer of forces (experimental; README, "The layer of forces")
      // The arrows of src/data/forces.js that belong to the rung shown and to the stage on the strip, placed on the drawing's own places (the same
      // variables draw uses), so that they move with the drawing. World units; the shell draws them.
      forces(e) {
        const id = this.rungId(e), s = this.s, Ly = layout(e), P = {};
        let F = 0;
        if (id === 'plan') {
          F = this.alpha(e, 'B');
          const B = Ly.B, L = B.L, k = L / 270, halfW = this.outlineB(L, s), Y = (v) => B.y - L / 2 + v * L, hw = (v, f) => halfW(v) * f;
          // A14 (stage 6): the dome grows headward on each side of the midline (growth arrows, bar at their tails); the edges hold back (a converging pair at each margin)
          P['force.A14'] = () => [-1, 1].flatMap((sg) => [
            { kind: 'GP', from: [B.x + sg * hw(0.6, 0.42), Y(0.62)], to: [B.x + sg * hw(0.36, 0.4), Y(0.3)] },
            { kind: 'RES', from: [B.x + sg * hw(0.4, 0.93), Y(0.38)], to: [B.x + sg * hw(0.72, 0.93), Y(0.72)] },
          ]);
          // A15 (stage 6, thin: the node and rod are not drawn here): the top layer rolls in and tailward at the node (a curved arrow down the midline from its
          // middle, toward the tail)
          P['force.A15'] = () => [{ kind: 'BEND', from: [B.x, Y(0.5)], via: [[B.x + 5 * k, Y(0.6)]], to: [B.x, Y(0.74)] }];
          // A18 (stage 6, thin, no direction): the corrosion field in the pit's floor, a short line across the midline at the tail end
          P['force.A18'] = () => { const v = 0.93, w = hw(v, 0.32); return [{ kind: 'CORR', from: [B.x - w, Y(v)], to: [B.x + w, Y(v)] }]; };
          // A19 (stages 8 to 10): the borders of the groove roll in toward the midline (a curved arrow on each side)
          P['force.A19'] = () => {
            const vTop = V(GROOVE_TOP, s), vEnd = V(GROOVE_END, s), fwF = V(FOLDW, s), v = lerp(vTop, vEnd, 0.4), w = Math.max(fwF * halfW(v), 3 * k);
            return [-1, 1].map((sg) => ({ kind: 'BEND', from: [B.x + sg * (w + 13 * k), Y(v)], via: [[B.x + sg * (w * 0.7 + 6 * k), Y(v) - 7 * k]], to: [B.x + sg * Math.max(1.5 * k, w * 0.15), Y(v)] }));
          };
          // A24 (stages 11 and 12): the short branches of the aortae hold the skin down between the somites, at the tail end of the row (converging pairs beside the tube)
          P['force.A24'] = () => { const v = 0.6; return [-1, 1].map((sg) => ({ kind: 'RES', from: [B.x + sg * hw(v, 0.3), Y(v) - 11 * k], to: [B.x + sg * hw(v, 0.3), Y(v) + 11 * k] })); };
          // H04 (Höppner; stages 7 to 8): the stream inside the disc, from the tail end toward the head end, fanning out; it divides into a left and a right stream
          // as the rod forms (four arrows from one place at the tail end; their starts part toward the two sides as the stage goes on)
          P['force.H04'] = () => {
            const u = ss(7.0, 8.0, s), y0 = Y(0.86), y1 = Y(0.34), fx = [-0.55, -0.18, 0.18, 0.55];
            return fx.map((f) => ({ kind: 'FLOW', from: [B.x + Math.sign(f) * u * hw(0.86, 0.13), y0], to: [B.x + f * hw(0.34, 0.8), y1] }));
          };
        } else if (id === 'section') {
          F = this.alpha(e, 'C');
          const C = Ly.C, U = C.W / 2, pl = sectionPlaces(s, Ly.portrait), G = pl.G, X = (x, y) => [C.x + x * U, C.y + y * U];
          // A16 (stage 8): the slow rod holds back the surface layer over it (a pair across the middle, in the layer)
          P['force.A16'] = () => [{ kind: 'RES', from: X(-0.4, pl.neural[1] - 0.01), to: X(0.4, pl.neural[1] - 0.01) }];
          // A19 (stages 9 and 10): the borders of the groove roll in toward the midline (a curved arrow over the groove from each side)
          P['force.A19.c8s'] = () => [-1, 1].map((sg) => ({ kind: 'BEND', from: X(sg * 0.5, pl.neural[1] - 0.1), via: [X(sg * 0.3, pl.neural[1] - 0.2)], to: X(sg * 0.06, pl.neural[1] - 0.1) }));
          // A20 (stage 9): nutrients along the side tissue toward the disc, from the chorionic cavity (a flow from outside the side plate to the body cavity)
          P['force.A20'] = () => [-1, 1].map((sg) => ({ kind: 'FLOW', from: X(sg * G.Hw * 1.28, pl.coel[1] * 0.9 - 0.1), to: X(sg * (pl.coel[0] + 0.1), pl.coel[1] - 0.04) }));
          // A38 (stages 11 and 12, thin): the amniotic fluid draws the lateral body wall toward the midline (a curved arrow from each side wall, beside the somites)
          P['force.A38'] = () => [-1, 1].map((sg) => ({ kind: 'BEND', from: X(sg * (pl.som[0] + 0.4), pl.som[1] + 0.2), via: [X(sg * (pl.som[0] + 0.3), pl.som[1] + 0.16)], to: X(sg * (pl.som[0] + 0.16), pl.som[1] + 0.2) }));
          // A21 (stage 10): fluid pressure in the body cavities (free arrowheads outward from each cavity)
          P['force.A21'] = () => [-1, 1].flatMap((sg) => [-0.9, 0, 0.9].map((a) => ({ kind: 'FP', from: X(sg * (pl.coel[0] + Math.cos(a) * 0.04), pl.coel[1] + Math.sin(a) * 0.04), to: X(sg * (pl.coel[0] + Math.cos(a) * 0.14), pl.coel[1] + Math.sin(a) * 0.14) })));
          // A24 (stages 11 and 12): the somite's covering holds it in (a pair above and below each somite)
          P['force.A24.c8s'] = () => [-1, 1].map((sg) => ({ kind: 'RES', from: X(sg * pl.som[0], pl.som[1] - pl.sr - 0.12), to: X(sg * pl.som[0], pl.som[1] + pl.sr + 0.12) }));
        } else if (id === 'body' || id === 'whole') {
          F = this.alpha(e, 'A');
          const A = Ly.A;
          // A12 (stages 6 to 8): flow from the outer wall along the connecting stalk to the disc
          P['force.A12.c8'] = () => {
            const G = this.geomA(e, s), st = G.stalk.slice().reverse().map((q) => [A.x + q[0], A.y + q[1]]);
            return [{ kind: 'FLOW', from: st[0], via: st.slice(1, -1), to: st[st.length - 1] }];
          };
          // H05 (Höppner; stages 7): the S-fold: the tail end pressed down toward the yolk sac, the head end rising into the amnion (the disc is drawn flat here)
          P['force.H05'] = () => {
            const G = this.geomA(e, s), N = G.cl.length - 1, ti = Math.round(N * 0.14), hi = Math.round(N * 0.86), len = G.Lw * 0.14;
            const dn = (i, sg) => { const c = G.cl[i], o = sg > 0 ? G.vent[i] : G.dors[i], d = unit2(c, o), q = [A.x + o[0] + d[0] * G.Lw * 0.03, A.y + o[1] + d[1] * G.Lw * 0.03]; return { kind: 'BEND', from: [A.x + c[0], A.y + c[1]], via: [[(A.x + c[0] + q[0]) / 2 + d[1] * len * 0.06, (A.y + c[1] + q[1]) / 2 - d[0] * len * 0.06]], to: [q[0] + d[0] * len, q[1] + d[1] * len] }; };
            return [dn(ti, 1), dn(hi, -1)];
          };
          // A50 (stages 10 to 12, no direction): a line along the body stalk, the length of the drawn stalk
          P['force.A50'] = () => {
            const G = this.geomA(e, s), st = G.stalk.map((q) => [A.x + q[0], A.y + q[1]]);
            return [{ kind: 'FLOW', from: st[1], via: st.slice(2, -2), to: st[st.length - 2] }];
          };
          // A13 (stages 6 to 8): matter through the yolk sac's wall, a short arrow across it from outside to in, on the sac's lower right
          P['force.A13'] = () => {
            const G = this.geomA(e, s), c = [A.x + G.yc[0], A.y + G.yc[1]], a = 0.55, d = [Math.cos(a), Math.sin(a)];
            return [{ kind: 'FLOW', from: [c[0] + d[0] * G.yx * 1.25, c[1] + d[1] * G.yr * 1.5], to: [c[0] + d[0] * G.yx * 0.65, c[1] + d[1] * G.yr * 0.78] }];
          };
        } else if (id === 'side') {
          F = this.alpha(e, 'D');
          const D = Ly.D, Bf = bodyAt(Math.max(11, Math.min(13, s)), null, 1), b = sideBase(s);
          const cx = Bf.outline[0][0] - b.outline[0][0], cy = Bf.outline[0][1] - b.outline[0][1]; // the side view's centring (chord units)
          const W = (p) => [D.x + (p[0] - cx) * D.L, D.y + (p[1] - cy) * D.L];
          const bp = bodyPlacers(Bf, W);
          P['force.A25.c8'] = bp.A25; P['force.A39.c8'] = bp.A39; P['force.H08'] = bp.H08;
        }
        if (F < 0.05) return [];
        // A15 and A18 (stage 6) speak of the place of the streak and its node: they come with the streak, not before it
        const withStreak = ss(6.15, 6.4, s);
        return placeForces('c8', id, s, P).map((it) => ({ ...it, alpha: it.alpha * F * (it.id === 'force.A15' || it.id === 'force.A18' ? withStreak : 1) })).filter((it) => it.alpha > 0.02);
      },

      describe(e) {
        const s = this.s, k = Math.round(s);
        let t;
        if (s < 6.2) t = tr('The same child as at the end of the last chapter, turned over: the lining of the womb is above, its cavity below. The whole child is an oval a little over a millimeter long, in the lining, standing out of it as a small dome under a clot, with its first villi at the end toward the cavity. Inside it a flat disc of two layers a fifth of a millimeter long, with a cleft of the amnion above it and a small yolk sac below. There is no streak yet.');
        else if (s < 7.5) t = tr('Drawings of the same child, in pencil, because they come from preserved specimens. The whole child lies in the mother\'s lining, a dome with a clot, an oval of a millimeter or two, and the villi spread from the end toward the cavity round the shell. Inside it a flat disc a fraction of a millimeter long, with a short line, the streak, at its tail end. Cells slip through the streak and spread between the two layers, making three.');
        else if (s < 9) t = tr('The streak has lengthened and now shortens. A rod grows forward from its end, and a groove, the first sign of the nervous system, forms along the back. The disc is pear-shaped. In the section the three layers lie flat.');
        else if (s < 10.9) t = tr('The disc has the first somites, beads along its back. The groove closes into a tube, from the middle outward, and the heart, a small tube, begins to show. The body starts to bend; the amnion is drawn round it and the yolk sac hangs below.');
        else t = tr('The body is a curve a few millimeters long. The sides have rolled under, so that the belly is closed and the yolk sac hangs on a thin stalk. The stalk to the shell wall is the cord. Arm buds, then leg buds, show at the sides.');
        const clk = e.clock.id !== 'weeks' ? tr('The clock is set to {clock}.', { clock: midSentence(e.clock.label) }) : '';
        const near = Math.abs(s - k) < 0.2 ? tr('Stage {k}.', { k }) : tr('Between two stages: the shape is drawn by us.');
        return [t, near, clk].filter(Boolean).join(' ');
      },

      done() { return this.reached; },

      // ---------------------------------------------------------------- what the viewer can do
      age() {
        const s = this.s;
        const mid = (dayOn(D87, s) + dayOn(D10MID, s)) / 2;
        return { days: Math.round(mid), uncertain: true };
      },

      size() {
        const s = this.s, k = Math.round(s), i = k - S_MIN;
        const n = (m) => (m === m ? m : null);
        let whole = null, label = null, how = null, living = false, spec6 = null;
        const a6 = k === 6 && subOf(s) === 'a', b6 = k === 6 && !a6;
        if (a6) { whole = [1.0, 1.47]; label = tr('1.0 to 1.5 mm'); spec6 = tr('two of the three specimens of 13 days (8672, 8360; the third, 7801, is larger: 1.4 by 1.9 by 2.6 mm), counted in days after ovulation (longest side)'); }
        else if (b6) { whole = 2.6; label = tr('2.6 mm (1.4 by 1.9 by 2.6)'); spec6 = tr('the first specimen of the second half of stage 6 (7801, 13 to 13 and a half days after ovulation; the others of this half measured 2.3 and 3.6 mm)'); }
        else if (k <= 7) { whole = [1.0, 2.7]; label = tr('1.0 to 2.7 mm'); how = tr('whole child 13 to 17 days after ovulation'); }
        else if (k === 8) { whole = 10; label = tr('about 10 mm'); how = tr('the outer shell at stage 8'); }
        else if (k === 13) { whole = 19; label = tr('about 19 mm in living women (median, sixth week from the last period); about 25 mm on preserved specimens'); how = tr('the sac measured by ultrasound in living women, the 25 mm on fixed specimens at four weeks (1987 ages)'); living = true; }
        if (whole == null) return null;
        const lo = LEN87[i][0], hi = LEN87[i][1];
        const word = lenWord(lo, hi);
        return {
          wholeMm: whole, wholeLabel: label,
          innerMm: a6 ? [0.188, 0.203] : lo === hi ? lo : [lo, hi], innerLabel: a6 ? tr('0.19 to 0.20 mm (8672, 8360)') : b6 ? tr('{word} (7801: 0.25 mm; the second half of stage 6 ranges 0.15 to 0.5 mm)', { word }) : tr('{word} (mean {n} mm on the 2010 table)', { word, n: fmtNum(LEN10[i]) }),
          innerName: k < 8 ? tr('the disc inside') : tr('the embryo'),
          setting: spec6 ? tr('preserved specimens (fixed, so smaller than in life), {spec}', { spec: spec6 }) : living ? tr('{how}; the embryo\'s length below is from preserved specimens (living women: crown-rump length median 3.5 mm at the sixth week)', { how }) : tr('preserved specimens, stage {k}; {how}; fixed specimens shrink, by how much at this age no source gives, so the living size is not measured here', { k, how }),
          source: 'corpus note 31 §2a, §3a, §3b; corpus note 18 §3, §3k', // i18n-skip: citation
          standing: living ? 'woman' : 'specimen', standingWords: living ? tr('Whole child: measured in living women by ultrasound. Embryo: measured on preserved specimens, which shrink in fixing') : tr('Measured on preserved specimens, which shrink in fixing'),
        };
      },

      band() {
        const s = this.s;
        if (s < 8.6) return { text: tr('The child lives on the lining\'s secretions and the mother\'s plasma. No artery of hers opens into the spaces round the villi yet.'), standing: 'specimen' };
        return { text: tr('Secretions and plasma still feed the villi, and the yolk sac may help. Her blood flows freely among them only from about weeks 10 to 12 from the last period.'), standing: 'specimen' };
      },

      actions() {
        return [
          { id: 'earlier', label: tr('Earlier stage'), disabled: this.s <= S_MIN + 0.01 },
          { id: 'later', label: tr('Later stage'), disabled: this.s >= S_MAX - 0.01 },
        ];
      },
      onAction(id) {
        const s = this.s;
        // the marks of the strip: 6a, 6b, 7 ... 13
        const nextUp = STOPS.find((q) => q > s + 0.05) ?? S_MAX, nextDown = [...STOPS].reverse().find((q) => q < s - 0.05) ?? S_MIN;
        this.s = id === 'later' ? Math.min(S_MAX, nextUp) : Math.max(S_MIN, nextDown);
        this.dragAt = this.life + 1.5;
        if (this.s >= S_MAX - 0.005) this.reached = true;
      },

      onDrag(p, e) {
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        if (p.phase === 'start') return;
        const dpx = p.dx * p.scale;
        this.s = Math.max(S_MIN, Math.min(S_MAX, this.s + dpx * ((S_MAX - S_MIN) / (0.8 * e.width))));
        if (this.s >= S_MAX - 0.005) this.reached = true;
      },
    };
  },
};
export default scene;
