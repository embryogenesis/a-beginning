// SPDX-License-Identifier: AGPL-3.0-or-later
//
// C12 - Birth (chapter 12). ONE unhurried course of a vaginal birth, head first, drawn as an anatomy plate in the
// manner of S1: a cut down the middle of the mother's lower body (womb, cervix, pelvis, floor of the pelvis), no faces
// of hers, no skin surface, with the child, its sac, cord and placenta inside. No intervention and no distress are
// drawn; those are named in words under "What can be hard here". The course is never called normal or right.
//
// WORLD UNITS are MILLIMETRES; x to her back (right of the picture), y down (her feet). Her front is on the left.
//
// ONE LINE (the strip, x 0..1): one course from the first wave to the child born, no pages. Its stretches, in order:
//   the first wave -> admission (x 0 .. X_ADM): NOT MEASURED. Nothing held gives a duration from the first wave: the US records
//     count from admission ("onset of labour is not a time point in this analysis", the curves anchored at full dilatation; note 24
//     s2b, s2d); the older textbook mean of 12 h for the whole first stage of first labours, counted from "regular painful contractions
//     < 10 min apart" (Moore, older data; note 07 s2f; fact sheet l.925 "refuted as a norm by Zhang") is shown only in words, never set
//     against 8.4 h. Drawn dotted and broken on the line, no hour on it; its few waves, far apart and short, are ours (spacing 470 to
//     250 s, length 40 to 62 s, inside the textbook's "< 10 min apart" only by our choice); the cervix at the first wave (1.2 cm) is ours.
//   admission at 2-2.5 cm -> 10 cm (X_ADM .. X_FULL): hours from admission, linear on the line; the opening by the hour follows the
//     medians at which first labours admitted at 2-2.5 cm reached each centimetre (CM_H; note 24 s2d, Table 3); 8.4 h to 10 cm.
//   the second stage (X_FULL .. 1): the school's four steps and, in the fourth, five moments; the whole drawn in the median 1.1 h with
//     an epidural (note 24 s2c); how it divides is ours ("No paper has a measured time sequence").
//   How much of the line each stretch gets (6 %, 34 %, 60 %) is ours: the second stage is drawn far wider than its time.
// Clocks: one wave; the hours; quickly. Before admission the line runs at a pace of ours under every clock.
//
// FIGURES (every number on screen, with its locator; "fact sheet" = docs/research/journey-fact-sheet-chapters-0-and-6-13.md
// chapter 12, lines 891-1004; notes = womb-surround-corpus/notes/NN):
//   calculated date 280 days from the first day of the last period (convention)            fact sheet l.911; note 30 s2
//   length of pregnancy: median 268 d from ovulation (middle half 262-275; 247-284, 37 days; n 125)    l.912; note 30 s3a
//     -> age(): about 268 days (ovulation and fertilisation differ by up to a day, so "about")
//   born on the date 5 % (one Australian district, 18,708, abstract only); ~66 % within 7 days         l.914; note 30 s4
//   spontaneous labours by week, England 2019-20, registry: <=31 wk 2.4; 32-36+6 5.3; 37 5.1; 38 12.1; 39 25.4;
//     40 32.5; 41 16.2; >=42 0.9 (policy-truncated)                                                    l.915; note 30 s4 row 3.4
//   who starts labour: lung signal in mice; human = hypothesis                                         l.920; note 30 s7b
//   first stage, first labours, from admission at 2-2.5 cm to 10 cm: median 8.4 h (95th 20.0); US records, spontaneous
//     onset and normal outcome, epidural 84 %, oxytocin 47 %, n 4,247                                  l.921; note 24 s2d
//   cm by cm (n 25,624): 4-5 1.3 h (95th 6.4); 5-6 0.8 (3.2); 6-7 0.6 (2.2); 7-8 0.5; 8-9 0.5; 9-10 0.5 (1.8);
//     medians "must not be summed"                                                                     l.922; note 24 s2c
//   cumulative, admitted at 2-2.5 cm (n 4,247), hours to reach 3/4/5/6/7/8/9/10 cm: 0.9, 3.2, 5.0, 6.0, 6.6, 7.1, 7.6, 8.4
//     (medians; 95th 7.1 ... 20.0) -> CM_H, the opening drawn by the hour and the cm marks on the line  note 24 s2d (Table 3)
//   first stage from regular painful contractions: mean 12 h first labours (older data, not a norm)    l.925; note 07 s2f
//   active labour often did not start until 6 cm or later                                              l.923; note 24 s2e
//   second stage, first babies: median 1.1 h (95th 3.6) with epidural, 0.6 h (2.8) without            l.924; note 24 s2c
//   waves, active phase: every 2-4 min, 60-90 s, 30-50 mmHg above a resting tone of ~8-14; pushing 80-150
//     (intrauterine catheter, via search summaries: cited, unchecked)                                  l.926; note 07 s2f
//   one wave about 69 s (abstract only)                                                                TIMELINE "rhythms"; note 32 s7
//   head moulding: front-to-back shortening 1.83-15.16 mm (median 11.64), MRI, 7 women, second stage, lying, epidural
//                                                                                                      l.928; note 21 s2b-c
//   brain "sugar loaf" in all 7; coronal overlap direction contested; moulding persisted at birth in 2 of 7
//                                                                                                      l.929-931; note 21 s2c, s2e; note 24 s3b
//   rotation: 6 of 7 rotated to face their placentas; all LOA at the upper level except one OP; OA at the lower level
//                                                                                                      l.932; note 24 s3b, s5c
//   the two sides at the start (step 1): back of the head to her left 98 / right 66 / midline 1 of 165 (SHE14, India) and
//     116 / 75 / 5 of 196 (WIA19, Ghana); transabdominal ultrasound, first stage (>= 3 cm; admitted >= 4 cm); sums by side ours;
//     pooled 214 / 141 of 361 -> "about 6 in 10", "about 4 in 10" and the bars (SIDE_*)                  note 59 s2
//     the school: "left birth lie" / "right birth lie" after Emerson (S-F2 L2243); "50-55 percent" for the left (S-F2 L2365, Oxorn
//     1986 cited, not held) only in the card; the turn from either side to her front, mirror ways, its length by front/side/back,
//     not by side (S-F2 L2553 left only; Agustoni 14.2 L1266 45 degrees from LOA; the mirror is ours)   note 59 s3
//     kept out (for the Reflection page): Sills's later-life patterns on the "birth lie side" (S-F2 L2461-2545, L2813)
//   descent 23.07-53.79 mm, angle of progression 17.6-48.5 deg (second stage, MRI, 7)                  l.933; note 21 s2a
//   pelvis: no lateral widening, front-back +0.78-0.80 cm, "a rigid ring"; floor "compressed and inverted into a
//     concave shape"; coccyx direction contested                                                       l.934, l.1000; note 24 s5d-e
//   the one filmed extension (open MRI, 37 5/7 wk, 2585 g): started once the occiput touched the lower margin of the
//     pubic symphysis, then ran with descent; birth itself not imaged                                  l.935; note 28 s2c
//   "No paper has a measured time sequence" of the movements                                           l.936; note 24 s6d; note 28 s3
//   head: circumference P50 342 mm, biparietal 96 mm at 40 wk (ultrasound, 1,362 women)                 l.944; note 23 s2e
//     (the 120 mm front-to-back drawn is MY arithmetic from the circumference as an ellipse: invented)
//   obstetric conjugate 12 +-1.1 (units inferred cm) -> the inlet drawn about 12 cm                    l.946; note 24 s4
//   placenta at term 15-25 cm across, ~3 cm thick, 500-600 g (textbook consensus); cord median 57.5-62 cm (5th-95th
//     about 40-85 cm; Norway 797,096 cords); one coil every ~5 cm, mostly left (delivered cords)       l.811, l.800; note 23 s3; note 31 s6c
//   amniotic fluid at term: median 450 mL (250-953), 17 women at elective caesarean                    l.799; note 23 s7
//   membranes at term: chorion 188 um, amnion 44 um (cited); fused to one line in all 325 women at 37-42 wk  note 31 s5, s3c
//   when the sac breaks: intact to full opening 40 %, before regular pains 31 %, only to 4-7 cm 29 % (1,001 term births,
//     1930s, abstract excerpt, secondary); before 4 cm 24.4 % (447 first labours, Korea, abstract only); ruptured in 6 of
//     7 at the second-stage MRI, one intact sac at full opening; no incidence of birth in the caul found
//                                                                                                      note 31 s5; note 21 s1; note 24 s3b
//     -> drawn breaking between 8.05 h and full opening (RUP_T0; the moment is ours, the card says it varies widely)
//   fluid made by the child: urine 700-900 mL/day at term (cited, review)                              note 31 s7
//   newborn foot length: not in the notes (note 23 s2: "no foot length") -> the foot, 72 mm, is ours
//   skin between her blood and the child's about 3 um; her blood among the villi at mm per second or less (modelled
//     on preserved tissue)                                                                             l.812, l.1122; note 21 s4c-d
//   placenta delivered ~15 min in 90 % / ~30 min (textbook) - NOT drawn here (chapter 13)
// THE SCHOOL'S FOUR STEPS (the marks on the line of the head's way, in the crayon hand; corpus note 44): a division of
//   birth into four stages by William Emerson and Franklyn Sills, further worked out by Ray Castellino; Sills, Foundations
//   in Craniosacral Biodynamics 2, ch. 4 "Stages of the Birth Process" (L2319, L2325 of the extract; no printed page in the
//   extract). Names and the head's place in each are the school's (reported); nothing in them is measured. What is
//   drawn for each step is only what the cardinal movements and the MRI papers carry:
//     1 entering the pelvis: upper level, LOA in 6 of 7 (one OP), 7 women at full opening, supine, epidural    note 24 s5c (MAR26 Table 3)
//     2 down and turning: all six recorded heads OA at the lower level, no angles, no timing                  note 24 s5c, s6d
//     3 under the pubic bone: flexion not measured; extension from occiput-at-symphysis, then with descent,
//       one filmed birth (37 5/7 wk), birth itself not imaged                                                 note 28 s2c
//     4 head out, then body: restitution, shoulders and body not imaged (drawn from the textbook order; the
//       head's turn back and the shoulders' turn in the small plan are drawn by us)                           note 24 s6d; note 28 s2c, s3
//   The readings of each step (what the school says it imprints) are shown only with the layer of voices on, as a
//   school's reading (note 44 s4); the pelvic shapes and their supposed correlates are not shown.
// THE FOUR STEPS AS PASSAGES (third pass): each step has its title on the line, in the words over it and in the column (crayon), with
//   the school's own name and whose it is (note 44 s1c: Sills, Foundations 2, ch. 4 L2325 ff. "Stage One: Pelvic Inlet Dynamics" ...
//   "Stage Four: Head Birth, Restitution, Body Birth, and Bonding"; Castellino RC-95 L1304-1312 "pelvic inlet dynamics", "pelvic outlet
//   dynamics"; Emerson's own text of the stages is not held, note 44 s1a), and its reading in ONE sentence: note 44 s5 "Proposed wording
//   for the journey", lineage column, used as written. "What midwives and doctors call it": note 44 s3 (the cardinal movements).
//   Quoted in the cards: Sills "fully engaged in the birth canal" (S-F2 L2393 via note 44 s1c), "mainly of the head, not the body"
//   (S-F2 L2553 via note 44 s1c); Menzam-Sills as before (note 44 s4).
// THE MOMENTS OF THE FOURTH STEP (SUB): head out / turning back / the shoulders / the body / legs and feet. The chapter ends there, the
//   child born and lying clear of her, the cord running back into her; the way onto her chest is not shown (chapter 13 opens with the
//   child on her chest: an accepted cut). Order held in
//   the library: Sills, Foundations 2 (cranio/sills-foundations-vol2-sentient-embryo.txt) L2807 head born = stage four begins, L2809
//   "Restitution occurs next", L2813 "First, the baby's anterior shoulder must be born" (right shoulder anterior in a left lie), L2815
//   "Next, the other shoulder is birthed" (the posterior shoulder at the coccyx and perineal floor "now it must move anterior"), L2817
//   "Finally, the infant's body comes out"; England, Life Before Birth (morph/lifebeforebirth.txt L13586-13587), fig. 256e "The head
//   rotates to a natural position relative to its shoulders (restitution)", 256f "External rotation of the head" (captions only);
//   Agustoni, Craniosacral Therapy for Children, 14.2 (cranio/daniel agustoni ... L1266): the neck turns 45 degrees to the left in
//   line with the anterior shoulder, which comes out under the symphysis, "Further spiral twisting movements deliver the rest of the
//   trunk and pelvis". NOT held in any text: the trunk's sideways bend round the pubic joint (searched "lateral flexion", "posterior
//   shoulder", "trunk born"), how legs and feet come out: drawn as ours (LAT, LEG_FOLD).
//   Asynclitism: not drawn; the texts held say the head ends stage one "synclitic" (S-F2 L2393; Agustoni 14.2) and measure no tilt.
// CLOCK of the second stage: at every clock it takes the median 1.1 h of first labours with an epidural (note 24 s2c), at "the hours"
//   about 57 s; the split among steps and moments is ours ("No paper has a measured time sequence", note 24 s6d, note 28 s3).
// TAIL BONE: moved back by up to 1.3 x COCCYX_GIVE (10.4 mm in the scan's frame) while the head passes the outlet, inside the measured
//   0.48-1.35 cm (note 24 s5d); the head, and the rest of the child pressed in where needed, keep clear of the drawn bone (tools/acts/c12-fit.mjs).
// BONES AND CHILD (second pass): the bones are traced from one CT pelvis (NIH 3D 3DPX-014841, CC BY-NC-SA 4.0), the child is drawn from proportion;
//   both in src/scenes/figures-birth.js, whose header holds the drawing sheet. The womb's height is the median symphysis-to-fundus 38 cm (note 37).
// INVENTED (dotted, listed in `invented`): every outline of the body; the cervix as a shape; the cervix at the first wave; the
//   pace of the head's descent and turning, the order and the pace of every station; the head's size front to back; the child's
//   body below the neck; the cord's course; the placenta's place; the angles in the small plan; the spacing of the waves; the
//   proportions of the line and the pace before admission.

// Added from Grossinger 2000 via corpus note 41: one lineage story, fact.12.upledger-first-treatment (Upledger quoted; craniosacral reading).

import { tr, trn, fmtNum } from '../i18n/i18n.js';
import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, rngFor } from '../draw/rng.js';
import { crayonTextCanvas, CRAYON_FONT, createHand, drawLabel } from '../draw/hand.js';
import { textWidth, wrapText, joinLines, thinLabels } from '../draw/measure.js';
import { hardIdsForChapter } from '../data/hard.js';
import { drawPelvisSide, drawChild, childGeom, drawCanal, ringRel, pelvisGeom, giveShift, COCCYX_GIVE, BONE_K } from './figures-birth.js';
import { drawCord, drawPlacentaSection, placentaSectionGeom, drawMembranes } from './body.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const clamp01 = (x) => clamp(x, 0, 1);
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- times
const T_FULL = 8.4; // h, median from admission at 2-2.5 cm to full opening (first labours)
const HOURS_RATE = 70;
const RUP_T0 = 8.05; // h: the sac opens from here to full opening, at about 9.5 to 10 cm of the drawn opening (ours: the moment varies widely)
const WAVE_EVERY = 180; // s, inside "every 2-4 min" (invented spacing)
const WAVE_LEN = 70; // s, "60-90 s", "about 69 s"
const S2_H = 1.1; // h, the second stage drawn in the median of first labours with an epidural (note 24 s2c); how it divides among the steps is ours
// the opening by the hour: the medians at which first labours admitted at 2-2.5 cm reached each centimetre (note 24 s2d, Table 3)
const CM_H = [[0, 2.25], [0.9, 3], [3.2, 4], [5.0, 5], [6.0, 6], [6.6, 7], [7.1, 8], [7.6, 9], [8.4, 10]];
const CM_A0 = 1.2; // the cervix drawn at the first wave (ours: not measured)
// THE ONE LINE (x 0..1): where admission and full opening stand on it (ours: the proportions are a drawing decision)
const X_ADM = 0.06, X_FULL = 0.4;
// before admission: a few waves, far apart and short at first (ours), in seconds of the drawing; the stretch ends one spacing of the
// opening after the last of them, so that the waves of the opening begin at admission
const EARLY = (() => { const w = []; let t = 40; for (let i = 0; i < 6; i++) { w.push([t, lerp(40, 62, i / 5), lerp(0.55, 0.9, i / 5)]); t += lerp(470, 250, i / 5); } return { w, secs: t }; })();
// the three stretches as seconds of the drawing (before admission: ours) or of the world (from admission)
const SEGS = [[0, X_ADM, EARLY.secs], [X_ADM, X_FULL, T_FULL * 3600], [X_FULL, 1, S2_H * 3600]];
const tOfX = (x) => T_FULL * clamp01((x - X_ADM) / (X_FULL - X_ADM)); // hours from admission
const xOfT = (T) => X_ADM + (X_FULL - X_ADM) * clamp01(T / T_FULL);
const qsOfX = (x) => clamp01((x - X_FULL) / (1 - X_FULL)); // 0..1 along the second stage
const xOfQs = (q) => X_FULL + (1 - X_FULL) * clamp01(q);

// ---------------------------------------------------------------- the frame of the picture
// The geometry is built in a frame of the bones (the "model": mm, x to her back, y toward her feet as the CT pelvis stands in
// figures-birth.js). It is drawn turned and mirrored into the frame of chapter 13's picture (her front to the right, her head up to
// the left, her trunk 22 degrees off the level, her knees up), so that she is the same woman in both chapters. Her pose and where she
// lies are ours; chapter 13's numbers are copied here. The way of the child from between her thighs onto her chest is not drawn.
const RHO = (26 * Math.PI) / 180; // the turn from the bones' frame into hers (ours)
const I_M = [-66, 22]; // the opening of the vagina in the bones' frame (ours)
const I_W = [243, 172]; // where chapter 13 has the cord leave the line of her lap
const cRo = Math.cos(RHO), sRo = Math.sin(RHO);
const toW = (p) => { const x = p[0] - I_M[0], y = p[1] - I_M[1]; return [I_W[0] - (x * cRo - y * sRo), I_W[1] + (x * sRo + y * cRo)]; };
const toM = (q) => { const x = I_W[0] - q[0], y = q[1] - I_W[1]; return [I_M[0] + x * cRo + y * sRo, I_M[1] - x * sRo + y * cRo]; };
const MAT = [-cRo, sRo, sRo, cRo, I_W[0] + I_M[0] * cRo - I_M[1] * sRo, I_W[1] - I_M[0] * sRo - I_M[1] * cRo]; // toW as a canvas transform (a, b, c, d, e, f)
// chapter 13's picture (copied from it): her axes, the line of her front and back, her head, the bed
const C13 = {
  PSI: (22 * Math.PI) / 180, O: [-330, -40],
  FRONT: [[-60, 44], [0, 58], [60, 80], [112, 116], [172, 150], [226, 120], [282, 90], [340, 92], [400, 108], [460, 96], [520, 66], [580, 36], [650, 12]],
  BACKL: [[-60, -60], [0, -80], [80, -102], [200, -97], [320, -80], [440, -82], [520, -108], [580, -100], [650, -60]],
  HEAD: [[-95, -5], [-90, -58], [-62, -100], [-20, -120], [28, -116], [66, -88], [86, -52], [94, -26], [96, -12], [118, 8], [100, 18], [102, 34], [88, 60], [64, 88], [30, 102], [-8, 94], [-40, 70], [-70, 40], [-90, 20]],
};
const W13 = (u, v) => [C13.O[0] + u * Math.cos(C13.PSI) + v * Math.sin(C13.PSI), C13.O[1] + u * Math.sin(C13.PSI) - v * Math.cos(C13.PSI)];

// ---------------------------------------------------------------- the womb's lean
// The womb leans back from the line of the canal's top toward her spine, as it does in a woman lying half back (ours): every point of
// the womb, and the canal's line above the brim, are turned about its lower end by this angle.
const LEAN_A = (12 * Math.PI) / 180, LEAN_P = [4, -60];
const lean = (p) => { const a = LEAN_A * smoothstep(0, 70, LEAN_P[1] - p[1]); if (a <= 0) return p; const x = p[0] - LEAN_P[0], y = p[1] - LEAN_P[1]; return [LEAN_P[0] + x * Math.cos(a) - y * Math.sin(a), LEAN_P[1] + x * Math.sin(a) + y * Math.cos(a)]; };
const unlean = (p) => { let q = p; for (let i = 0; i < 4; i++) { const r = lean(q); q = [q[0] + p[0] - r[0], q[1] + p[1] - r[1]]; } return q; };

// ---------------------------------------------------------------- the path of the birth canal (mm, the bones' frame)
// Through the middle of the bony canal at each level, measured on the traced bones: the middle of the top (promontory to the top of
// the pubic joint, 7,-82), the middle of the mid-pelvis (the lower pubic joint to the sacrum's hollow at its fourth segment), then
// bending forward round the pubic joint, under the arch, to the opening of the vagina in front of the tailbone. Past the opening the
// line says where the child goes once out: toward her feet, onto the bed (ours).
const NODES = [
  [-12, -480], [-18, -430], [-30, -350], [-35, -280], [-28, -210], [-12, -150], [2, -112], [8, -82],
  [10, -55], [6, -26], [-10, -4], [-28, 10], [-48, 18],
  [-66, 22], ...[[290, 200], [350, 214], [430, 218], [530, 218], [650, 218]].map(toM),
].map(lean);
const NODE_BRIM = 8; // the node at the brim's lower side: the old s constants count from here (s = 415 there)
const DS = 4;
const PX = [], PY = [];
(function build() {
  const n = NODES.length;
  const get = (i) => NODES[clamp(i, 0, n - 1)];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < 24; k++) {
      const t = k / 24, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      PX.push(f(p0[0], p1[0], p2[0], p3[0]));
      PY.push(f(p0[1], p1[1], p2[1], p3[1]));
    }
  }
  PX.push(NODES[n - 1][0]); PY.push(NODES[n - 1][1]);
  // resample at even arc steps
  const cum = [0];
  for (let i = 1; i < PX.length; i++) cum.push(cum[i - 1] + Math.hypot(PX[i] - PX[i - 1], PY[i] - PY[i - 1]));
  const tot = cum[cum.length - 1];
  const X = [], Y = [];
  let j = 0;
  for (let s = 0; s <= tot; s += DS) {
    while (j < cum.length - 2 && cum[j + 1] < s) j++;
    const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    X.push(lerp(PX[j], PX[j + 1], f)); Y.push(lerp(PY[j], PY[j + 1], f));
  }
  PX.length = 0; PY.length = 0;
  X.forEach((x, i) => { PX.push(x); PY.push(Y[i]); });
})();
const S_MAX0 = (PX.length - 1) * DS;
const SOFF = (() => { let L = 0; for (let i = 1; i < PX.length; i++) { if (Math.hypot(PX[i] - NODES[NODE_BRIM][0], PY[i] - NODES[NODE_BRIM][1]) < 2.5 && i * DS > 100) { L = i * DS; break; } } return L - 415; })();
const S_MAX = S_MAX0 - SOFF;
function pathAt(s0) {
  const s = s0 + SOFF;
  const S_MAX = S_MAX0;
  const f = (v) => {
    const u = clamp(v, 0, S_MAX) / DS, i = Math.min(PX.length - 2, Math.floor(u)), t = u - i;
    return [lerp(PX[i], PX[i + 1], t), lerp(PY[i], PY[i + 1], t)];
  };
  const q = clamp(s, 0, S_MAX);
  const [x, y] = f(q);
  const a = f(q - 3), b = f(q + 3);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const ext = s > S_MAX ? s - S_MAX : s < 0 ? s : 0;
  return { x: x + Math.cos(ang) * ext, y: y + Math.sin(ang) * ext, a: ang };
}
const offs = (s, k) => { const p = pathAt(s); return [p.x - Math.sin(p.a) * k, p.y + Math.cos(p.a) * k]; }; // k > 0: to her front (left)
const sOfY = (y) => { for (let i = 0; i < PY.length; i++) if (PY[i] >= y && PX[i] < 60) return i * DS - SOFF; return S_MAX; };
const S_OUT = 536; // the opening of the vagina (the introitus): about 4 cm of soft canal past the bony outlet (ours)

// ---------------------------------------------------------------- pieces of shape
function bandW(pts, hws) {
  const n = pts.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const hw = Array.isArray(hws) ? hws[i] : hws;
    L.push([pts[i][0] - ty * hw, pts[i][1] + tx * hw]);
    R.push([pts[i][0] + ty * hw, pts[i][1] - tx * hw]);
  }
  return [...L, ...R.reverse()];
}
const ellipse = (cx, cy, rx, ry, n = 28, rot = 0) => {
  const o = [], c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < n; i++) { const t = (i / n) * TAU, x = Math.cos(t) * rx, y = Math.sin(t) * ry; o.push([cx + x * c - y * s, cy + x * s + y * c]); }
  return o;
};
const interp = (tab, v) => {
  if (v <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (v <= tab[i][0]) { const t = (v - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]); return lerp(tab[i - 1][1], tab[i][1], t); }
  return tab[tab.length - 1][1];
};
const keys = (tab, v) => { // smooth between keys
  if (v <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (v <= tab[i][0]) { const t = smoothstep(tab[i - 1][0], tab[i][0], v); return lerp(tab[i - 1][1], tab[i][1], t); }
  return tab[tab.length - 1][1];
};

// the womb's wall: half widths by height (invented)
// the womb's height is drawn at the median symphysis-to-fundus height of 38 cm (tape over the belly, 40 weeks; 3rd-97th 34-42; note 37, INTERGROWTH-21st)
// and its width at about 27 cm outer (ours): the fundus top is where the tape along her drawn belly, from the top of the pubic joint, is 380 mm
const WOMB_TOP = -418;
const WU = [[-418, 0], [-405, 30], [-380, 68], [-345, 96], [-290, 112], [-220, 114], [-165, 102], [-120, 84], [-85, 66], [-55, 60]]; // half widths by height (ours): wide above, narrower low where it lies in front of the lowest lumbar bones
const LEAN = [[-480, -12], [-430, -18], [-350, -30], [-280, -35], [-210, -28], [-150, -12], [-100, 0], [-55, 5]];
const UCX = (y) => interp(LEAN, y); // centre line of the womb
function wombWalls(sq, inset = 0) {
  const front = [], back = [];
  for (let y = WOMB_TOP + 3; y <= -55; y += 24) {
    const w = (interp(WU, y) - inset * (interp(WU, y) > 8 ? 1 : 0)) * sq, c = UCX(y);
    front.push([c - w * 0.97, y]); back.push([c + w * 1.03, y]);
  }
  front.push([UCX(-55) - (62 - inset) * sq * 0.97, -55]); back.push([UCX(-55) + (62 - inset) * sq * 1.03, -55]);
  return { front: front.map(lean), back: back.map(lean) };
}
const wombPoly = (sq, inset = 0) => { const { front, back } = wombWalls(sq, inset); return [...front, ...back.reverse()]; };
// HER BODY (ours; no outline of a labouring body exists as data), in the bones' frame. Near the pelvis it wraps the traced bones
// (the skin a little in front of the pubic joint, behind the sacrum, the buttock resting on the bed, the thigh with the knee up);
// higher up it runs into the line chapter 13 draws for her.
const c13M = (tab, sgn) => tab.map(([u, v]) => toM(W13(u, v)));
const C13F = c13M(C13.FRONT), C13B = c13M(C13.BACKL);
const H13 = toM(W13(590, 0)), K13 = toM([W13(590, 0)[0] + 430 * Math.cos(C13.PSI), W13(590, 0)[1] - 430 * Math.sin(C13.PSI)]);
// the perineum and the buttock, from the back of the opening round to the small of her back (ours)
const SEAT = [[-56, 30], [-34, 44], [-8, 50], [14, 58], [30, 74], [52, 84], [86, 76], [118, 52], [138, 16], [150, -30], [166, -84], [190, -126], [222, -156], [294, -206], [378, -292], [416, -366], [441, -424]];
// in front: the mons over the pubic joint up to the lower belly (below the womb), then the belly over the womb (built at draw time)
const MONS = [[-62, 18], [-84, -2], [-100, -34], [-104, -64], [-102, -92]];
// the thigh, knee up toward chapter 13's knee: its upper line from the groin, its under line from below the seat
const THIGH_UP = [[-102, -60], [-170, -50], [-260, -34], [-360, -12], [K13[0] - 10, K13[1] - 40]];
const THIGH_DN = [[-40, 70], [-120, 96], [-230, 118], [-350, 128], [K13[0] - 6, K13[1] + 46]];
const WALL_T = 12; // the womb's wall drawn this thick (ours); the cavity lies inside it
const SAC_IN = 2.4; // the sac's double line drawn this far inside the wall's inner line (ours)
const SAC_GAP = 2.4; // the two layers drawn this far apart: far thicker than the membranes, about 0.2 mm in all (ours)
const backWallX = (y, sq, inset) => { const w = (interp(WU, y) - inset * (interp(WU, y) > 8 ? 1 : 0)) * sq; return UCX(y) + w * 1.03; };
// the open outline of a wall: from the front of the cervix, up round the top, down the back
const wombOpen = (sq, inset = 0) => { const { front, back } = wombWalls(sq, inset); return [...front.slice().reverse(), ...back]; };
// the wall as a ring (outer outline, inner outline), for a wash
const wombRing = (sq) => { const o = wombWalls(sq, 0), i = wombWalls(sq, WALL_T); return [...o.front, ...i.front.slice().reverse(), ...i.back, ...o.back.slice().reverse()]; };

// the child's cross-section, going back from the vertex (r = mm behind the vertex): half widths
const PROF = [[-2, 0], [0, 0], [12, 34], [30, 52], [50, 58], [70, 55], [92, 40], [104, 22], [118, 17], [135, 30], [155, 46], [200, 47], [270, 44], [310, 38], [335, 22], [346, 0]];
const prof = (r) => (r <= 0 ? 0 : interp(PROF, r));

const HEAD_RX = 60, HEAD_RY = 47;
// the head seen from the side, in its own frame: +Y toward the crown, +X toward the face; chin tucked (invented)
const HEAD_OUT = [[-58, -4], [-55, 20], [-42, 38], [-20, 47], [6, 48], [28, 42], [46, 28], [56, 8], [58, -10], [67, -22], [59, -29], [60, -38], [55, -48], [44, -57], [26, -55], [8, -52], [-8, -50], [-30, -38], [-50, -22]];
const rotv = (a, x, y) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];

// ---------------------------------------------------------------- the placenta (posterior wall)
const PL_Y0 = -340, PL_Y1 = -125; // where it lies along the back wall (ours)

// ---------------------------------------------------------------- the labour as a state
const stageTexts = [
  null,
  tr('First stage: the womb tightens in waves and the cervix opens.'),
  tr('Second stage: the head goes down, turns and is born, then the body.'),
];

// ---------------------------------------------------------------- the school's four steps (corpus note 44)
// Where each step begins on the line (PH_Q, the viewer's strip, 0..1) and the station the drawing takes there (PH_U, what the
// drawing was built on before the marks: 0..1 along the course). Both are ours: the pace of the steps is not timed anywhere.
const PH_Q = [0, 0.18, 0.38, 0.56, 1]; // the fourth step, the head out and the whole body after it, gets the most room on the line (ours)
const U_END = 0.965; // the drawing's last station: the child born, lying clear of her
const PH_U = [0, 0.2, 0.5, 0.76, U_END]; // where the drawing's keys put the same four beginnings, and the end
function uOf(q) {
  const x = clamp01(q);
  for (let i = 1; i < PH_Q.length; i++) if (x <= PH_Q[i]) return lerp(PH_U[i - 1], PH_U[i], (x - PH_Q[i - 1]) / (PH_Q[i] - PH_Q[i - 1]));
  return U_END;
}
function qOf(u) { // the inverse: a station of the drawing -> the viewer's line
  const x = clamp01(u);
  for (let i = 1; i < PH_U.length; i++) if (x <= PH_U[i]) return lerp(PH_Q[i - 1], PH_Q[i], (x - PH_U[i - 1]) / (PH_U[i] - PH_U[i - 1]));
  return 1;
}
// The moments of the fourth step (stations of the drawing): where each begins (u0) and where a step of "Later" lands (at), so that each
// landing is a clear picture. The order is the one Sills gives for his fourth stage (head born, restitution, the front shoulder, the
// other, the body) and the one midwives and doctors teach (restitution, outward turn); how legs and feet come out is ours. The last
// moment lands at the end of the line: the child born.
const SUB = [
  { id: 'head', name: tr('Head out'), low: tr('head out'), tick: tr('head out'), u0: 0.76, at: 0.78 },
  { id: 'turn', name: tr('Turning back'), low: tr('turning back'), tick: tr('turning'), u0: 0.79, at: 0.85 },
  { id: 'shoulders', name: tr('The shoulders'), low: tr('the shoulders'), tick: tr('shoulders'), u0: 0.855, at: 0.89 },
  { id: 'body', name: tr('The body'), low: tr('the body'), tick: tr('body'), u0: 0.905, at: 0.925 },
  { id: 'feet', name: tr('Legs and feet'), low: tr('legs and feet'), tick: tr('feet'), u0: 0.935, at: U_END },
];
const subOf = (u) => { let k = -1; for (let i = 0; i < SUB.length; i++) if (u >= SUB[i].u0 - 1e-9) k = i; return k; };
const xOfU = (u) => xOfQs(qOf(u)); // a station of the drawing -> the one line
// the stops of "Earlier" and "Later" on the one line, in order: the first wave, admission, the opening at 4 and 6 cm (the medians of
// Table 3), the waters breaking (ours), full opening = the beginning of the school's first step, the beginnings of steps 2 and 3, the
// moments of step 4 (the last: the child born, the end of the line)
const STOP_LIST = [
  { x: 0, id: 'first', name: tr('the first wave') },
  { x: X_ADM, id: 'adm', name: tr('admission, 2 to 2.5 cm') },
  { x: xOfT(3.2), id: 'cm4', name: tr('4 cm') },
  { x: xOfT(6.0), id: 'cm6', name: tr('6 cm') },
  { x: xOfT(8.2), id: 'waters', name: tr('the waters breaking') },
  { x: X_FULL, id: 'full', name: tr('full opening; step 1') },
  { x: xOfQs(PH_Q[1]), id: 'step2', name: tr('step 2') },
  { x: xOfQs(PH_Q[2]), id: 'step3', name: tr('step 3') },
  ...SUB.map((s) => ({ x: s.at >= U_END ? 1 : xOfU(s.at), id: s.id, name: s.low })),
];
const STOPS = STOP_LIST.map((s) => s.x);
// The key poses of the child on the head's way (q: a station of the drawing, 0..U_END). Columns: q; the middle of the head along the
// canal's line (s, mm) and to her front of it (mm); flexion (deg, + chin to the chest); the head's turn about its long axis and the
// shoulders' (deg, 0: the face toward her back, - toward her right side); the limbs' folding (1 folded); moulding 0..1; the tail
// bone's give 0..1. The places are fitted to the traced canal so that the head never meets bone
// (tools/acts/c12-fit.mjs); the turns follow the textbook order and the MRI ends (LOA at the top, OA at the bottom); all between is ours.
const KEYS = [
  [0.00, 352, 14, 14, -45, -45, 1, 0, 0],
  [0.20, 372, 10, 26, -45, -45, 1, 0.2, 0.1],
  [0.35, 405, 3, 28, -22, -45, 1, 0.5, 0.4],
  [0.50, 420, 3, 32, 0, -45, 1, 0.8, 0.7],
  [0.62, 432, 2, 34, 0, -45, 1, 1, 1.3],
  [0.66, 446, 10, 30, 0, -45, 1, 1, 1.3],
  [0.665, 447.6, 10.3, 30, 0, -45, 1, 1, 1.3],
  [0.67, 447, 11, 38, 0, -45, 1, 1, 1.3],
  [0.675, 450.4, 11.7, 26, 0, -45, 1, 1, 1.3],
  [0.68, 448, 12, 38, 0, -45, 1, 1, 1.3],
  [0.6825, 458, 8.8, 22.8, 0, -45, 1, 1, 1.3],
  [0.685, 476, 5.5, 23.5, 0, -45, 1, 1, 1.3],
  [0.69, 492, 2, 33, 0, -45, 1, 1, 1.3],
  [0.695, 496, -3.5, 42.5, 0, -45, 1, 1, 1.3],
  [0.7, 496, 0, 44, 0, -45, 1, 1, 1.3],
  [0.705, 508.9, -1.4, 34.8, 0, -45, 1, 1, 1.3],
  [0.7075, 514, -12.9, 6.5, 0, -45, 1, 1, 1.3],
  [0.71, 513.6, -12.5, -5.8, 0, -45, 1, 1, 1.3],
  [0.715, 514, -8, -20, 0, -45, 1, 1, 1.3],
  [0.72, 513.5, -8.5, -22.6, 0, -45, 1, 1, 1.3],
  [0.725, 512.5, -9.5, -27.4, 0, -45, 1, 1, 1.2],
  [0.73, 512, -10, -30, 0, -45, 1, 1, 1.2],
  [0.735, 513.2, -10.7, -30, 0, -45, 1, 1, 1.2],
  [0.76, 528, -20, -30, 0, -45, 1, 1, 0.6],
  // the fourth step (the order: Sills's fourth stage, and as midwives and doctors teach it; every place and angle here is ours):
  // the head, born face down toward her back, comes off the stretch of its extension and hangs from the neck
  [0.78, 540, 0, -10, 0, -45, 1, 1, 0.5],
  [0.80, 542, 2, -6, 0, -45, 1, 1, 0.5],
  // turning back: the head turns back to the side it lay at the top of the pelvis, in line with the shoulders, which are still slanted
  // inside (restitution); then on, with the shoulders, as they turn front to back in the outlet (the outward turn)
  [0.825, 544, 2, -4, -45, -45, 1, 1, 0.5],
  [0.85, 548, 2, -2, -90, -90, 1, 1, 0.5],
  // the front shoulder comes under the pubic arch, then the back shoulder over the perineum, the body bending up round the pubic joint
  [0.875, 588, -2, 0, -90, -90, 0.95, 1, 0.6],
  [0.905, 640, 0, 4, -90, -90, 0.85, 1, 0.4],
  // the body follows, the hips, the legs, the feet last; the child lies out of her, still joined by the cord
  [0.935, 780, 0, 6, -90, -90, 0.7, 1, 0.1],
  [0.958, 975, 0, 6, -90, -90, 0.6, 1, 0],
  [0.965, 975, 0, 6, -90, -90, 0.6, 1, 0],
];
// the born part bends up round the pubic joint as the back shoulder comes over the perineum and the body follows (0 none, 1 the most):
// ours (the bend is in none of the texts held)
const LAT = [[0, 0], [0.878, 0], [0.905, 1], [0.93, 0.75], [0.958, 0.15]];
const LAT_MAX = (30 * Math.PI) / 180, LAT_LEN = 170; // the most it turns, and over how far beyond the opening (ours)
// the legs' folding by q (1 folded as in the womb, 0 stretched): they stay folded until the hips are born, then stretch as they come out;
// ours.
const LEG_FOLD = [[0, 1], [0.937, 1], [0.958, 0.14]];
const BORN = [[0, 0], [0.925, 0], [0.952, 1]];
const EXT_Q = [0.7, 0.71], EXT_B = [-25, 0.2]; // and on the way drawn in toward the arch, so that the face passes clear of the tail bone (ours) // the stations between which the head tips back about the arch (ours) // the body out of her (womb drawn smaller, the cord out of the opening)
function keyAt(q) {
  const K = KEYS;
  if (q <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (q <= K[i][0]) { const t = smoothstep(K[i - 1][0], K[i][0], q); return K[i].slice(1).map((v, j) => lerp(K[i - 1][j + 1], v, t)); }
  return K[K.length - 1].slice(1);
}
function resample(P, n) {
  const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = cum[cum.length - 1], out = []; let j = 0;
  for (let k = 0; k < n; k++) { const d = (L * k) / (n - 1); while (j < P.length - 2 && cum[j + 1] < d) j++; const f = (d - cum[j]) / (cum[j + 1] - cum[j] || 1); out.push([lerp(P[j][0], P[j + 1][0], f), lerp(P[j][1], P[j + 1][1], f)]); }
  return out;
}
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const lerp2 = (A, B, t) => [lerp(A[0], B[0], t), lerp(A[1], B[1], t)];
// THE SOFT BODY NEVER OVER THE CUT BONE (ours): where the outline of the trunk would cross the sacrum with the tail bone or the pubic
// joint as they are drawn, that part of the trunk is pressed in toward its middle (the shoulders fold in, chest and belly give), BONE_GAP
// mm clear of the bone, the dent eased into its neighbours. The bones and the head's place are not touched (tools/acts/c12-fit.mjs).
const BONE_GAP = 1.2;
const fitMemo = new Map();
const inPolyM = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const segDM = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1, t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l, 0, 1); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const boxOf = (P, m = 0) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of P) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } return [x0 - m, x1 + m, y0 - m, y1 + m]; };
function clearOfBone(B, G, key) {
  const k = key + '|' + G.give.toFixed(3);
  if (fitMemo.has(k)) return fitMemo.get(k);
  const P = pelvisGeom(), mv = giveShift(G.give), g0 = BONE_GAP;
  const bones = [mv ? mv.sac : P.sag.sac, P.sag.sym].map((Q) => ({ Q, b: boxOf(Q, g0 + 1), S: Q.map((q, i) => { const r = Q[(i + 1) % Q.length]; return [q, r, Math.min(q[0], r[0]) - g0, Math.max(q[0], r[0]) + g0, Math.min(q[1], r[1]) - g0, Math.max(q[1], r[1]) + g0]; }) }));
  const T = B.trunk, n = T.length / 2, tb = boxOf([...T, ...B.armN.poly, ...B.armF.poly, ...B.legN.poly, ...B.legF.poly, ...B.legN.shank.poly, ...B.legF.shank.poly, ...B.legN.foot, ...B.legF.foot]);
  const near = bones.filter(({ b }) => b[0] < tb[1] && b[1] > tb[0] && b[2] < tb[3] && b[3] > tb[2]);
  let out = B;
  if (near.length) {
    // the rows of the trunk (back and belly point of each), three between each two of the drawing's rows
    const D = [], V = [];
    for (let i = 0; i < n; i++) for (let s = 0; s < (i < n - 1 ? 3 : 1); s++) { const f = s / 3, j = Math.min(n - 1, i + 1); D.push(lerp2(T[i], T[j], f)); V.push(lerp2(T[2 * n - 1 - i], T[2 * n - 1 - j], f)); }
    const m = D.length, M = D.map((d, j) => lerp2(d, V[j], 0.5));
    // the furthest u from the middle c toward p up to which the line is clear of the bone (marched, then halved)
    const firstHit = (c, p) => { if (hits(c)) return 1; let lo = 0; for (let u = 0.025; u <= 1.0001; u += 0.025) { if (hits(lerp2(c, p, u))) { let hi = u; for (let it = 0; it < 8; it++) { const v = (lo + hi) / 2; if (hits(lerp2(c, p, v))) hi = v; else lo = v; } return lo; } lo = u; } return 1; };
    const hits = (p) => near.some(({ Q, b, S }) => p[0] > b[0] && p[0] < b[1] && p[1] > b[2] && p[1] < b[3] && (S.some((z) => p[0] > z[2] && p[0] < z[3] && p[1] > z[4] && p[1] < z[5] && segDM(p, z[0], z[1]) < g0) || inPolyM(p[0], p[1], Q)));
    // how far out along its row each side may reach (1: as drawn), found by halving
    // (where the row's middle itself lies on the bone, as where the body bends round the pubic joint, the row is pressed toward its
    // other side instead)
    for (let j = 0; j < m; j++) if (hits(M[j])) { const hD = hits(D[j]), hV = hits(V[j]); if (hD && !hV) M[j] = V[j]; else if (hV && !hD) M[j] = D[j]; }
    const reach = (S) => S.map((p, j) => (hits(p) ? firstHit(M[j], p) : 1));
    const ease = (t) => t.map((_, j) => { let v = 1; for (let k = 0; k < m; k++) v = Math.min(v, t[k] + 0.06 * Math.abs(j - k)); return v; });
    let tD = ease(reach(D)), tV = ease(reach(V));
    // a corner of the bone may still reach in between two rows: press those rows further
    for (let pass = 0; pass < 10; pass++) {
      const poly = [...D.map((p, j) => lerp2(M[j], p, tD[j])), ...V.map((p, j) => lerp2(M[j], p, tV[j])).reverse()];
      let moved = false;
      for (const { Q } of near) for (const q of Q) {
        if (!inPolyM(q[0], q[1], poly)) continue;
        let bj = 0, bd = 1e9; for (let j = 0; j < m; j++) { const dd = segDM(q, D[j], V[j]); if (dd < bd) { bd = dd; bj = j; } }
        const toD = Math.hypot(q[0] - D[bj][0], q[1] - D[bj][1]) < Math.hypot(q[0] - V[bj][0], q[1] - V[bj][1]);
        const S = toD ? D : V, t = toD ? tD : tV, L = Math.hypot(S[bj][0] - M[bj][0], S[bj][1] - M[bj][1]) || 1;
        const along = ((q[0] - M[bj][0]) * (S[bj][0] - M[bj][0]) + (q[1] - M[bj][1]) * (S[bj][1] - M[bj][1])) / L;
        const tn = Math.min((along - BONE_GAP - 1.5) / L, t[bj] - 0.06); // to the bone's corner, or at least a step in (a corner between two rows)
        for (const j of [bj - 1, bj, bj + 1]) if (j >= 0 && j < m) t[j] = Math.max(0, Math.min(t[j], tn));
        moved = true;
      }
      if (!moved) break;
      tD = ease(tD); tV = ease(tV);
    }
    tD = tD.map((u, j) => (hits(lerp2(M[j], D[j], u)) ? Math.min(u, firstHit(M[j], D[j])) : u)); tV = tV.map((u, j) => (hits(lerp2(M[j], V[j], u)) ? Math.min(u, firstHit(M[j], V[j])) : u));
    const trunk = [...D.map((p, j) => lerp2(M[j], p, tD[j])), ...V.map((p, j) => lerp2(M[j], p, tV[j])).reverse()];
    // the limbs and feet: each point that would lie on the bone is drawn in toward the spine (the shoulder folds in, the limb lies
    // closer to the body), the dent eased along the outline; a line drawn on a foot (toes, arch) goes with its nearest point
    const spine = []; for (let r = 92; r <= 346; r += 6) spine.push(B.pt(r));
    const centre = (p) => { let best = spine[0], bd = 1e18; for (const q of spine) { const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; best = q; } } return best; };
    const press = (A) => {
      const bx = boxOf(A); if (!near.some(({ b }) => b[0] < bx[1] && b[1] > bx[0] && b[2] < bx[3] && b[3] > bx[2])) return null;
      const Cn = A.map(centre), N = A.length;
      for (let j = 0; j < N; j++) if (hits(Cn[j])) { const c0 = Cn[j]; let best = null, bd = 1e18; for (const q of trunk) if (!hits(q)) { const d = (q[0] - c0[0]) ** 2 + (q[1] - c0[1]) ** 2 + (q[0] - A[j][0]) ** 2 + (q[1] - A[j][1]) ** 2; if (d < bd) { bd = d; best = q; } } if (best) Cn[j] = best; }
      let t = A.map((p, j) => (hits(p) ? firstHit(Cn[j], p) : 1));
      const easeC = (tt) => tt.map((_, j) => { let v = 1; for (let k = 0; k < N; k++) { const dj = Math.min(Math.abs(j - k), N - Math.abs(j - k)); v = Math.min(v, tt[k] + 0.12 * dj); } return v; });
      t = easeC(t);
      for (let pass = 0; pass < 4; pass++) {
        const poly = A.map((p, j) => lerp2(Cn[j], p, t[j]));
        let moved = false;
        for (const { Q } of near) for (const q of Q) {
          if (!inPolyM(q[0], q[1], poly)) continue;
          let bj = 0, bd = 1e9; poly.forEach((p, j) => { const dd = Math.hypot(p[0] - q[0], p[1] - q[1]); if (dd < bd) { bd = dd; bj = j; } });
          for (const j of [bj - 2, bj - 1, bj, bj + 1, bj + 2]) { const jj = (j + N) % N; t[jj] = Math.max(0, t[jj] - 0.25); }
          moved = true;
        }
        if (!moved) break;
        t = easeC(t);
      }
      t = t.map((u, j) => (hits(lerp2(Cn[j], A[j], u)) ? Math.min(u, firstHit(Cn[j], A[j])) : u)); // eased onto the bone: back to its first clear stretch
      return A.map((p, j) => lerp2(Cn[j], p, t[j]));
    };
    const limb = (L) => { const P2 = press(L.poly); return P2 ? { ...L, poly: P2, path: P2 } : L; };
    const leg = (L) => {
      const T2 = limb(L), S2 = press(L.shank.poly), F2 = press(L.foot);
      const follow = (pts) => pts.map((p) => { let bj = 0, bd = 1e18; L.foot.forEach((q, j) => { const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; bj = j; } }); return [p[0] + F2[bj][0] - L.foot[bj][0], p[1] + F2[bj][1] - L.foot[bj][1]]; });
      return { ...T2, shank: S2 ? { poly: S2, path: S2 } : L.shank, foot: F2 || L.foot, toes: F2 ? L.toes.map(follow) : L.toes, arch: F2 ? follow(L.arch) : L.arch };
    };
    const armN = limb(B.armN), armF = limb(B.armF), legN = leg(B.legN), legF = leg(B.legF);
    out = { ...B, trunk, trunkPoly: trunk, armN, armF, legN, legF, polys: { legN: legN.poly, armN: armN.poly, shankN: legN.shank.poly, footN: legN.foot, footF: legF.foot } };
  }
  if (fitMemo.size > 8) fitMemo.clear();
  fitMemo.set(k, out);
  return out;
}
// the point of the canal's line nearest p, searched near s0
function sOfPoint(p, s0) {
  let best = s0, bd = 1e18;
  for (let s = s0 - 160; s <= s0 + 160; s += 4) { const q = pathAt(s), d = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (d < bd) { bd = d; best = s; } }
  for (let s = best - 4; s <= best + 4; s += 0.5) { const q = pathAt(s), d = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (d < bd) { bd = d; best = s; } }
  return best;
}
const phaseOf = (q) => (q < PH_Q[1] ? 0 : q < PH_Q[2] ? 1 : q < PH_Q[3] ? 2 : 3);
const PHASES = [
  {
    n: 1, name: tr('Entering the pelvis'), own: tr('Sills: Pelvic Inlet Dynamics'),
    ownLong: tr('Sills names it “Stage One: Pelvic Inlet Dynamics”; Castellino writes of “pelvic inlet dynamics.”'),
    mid: tr('engagement, descent and flexion of the head'),
    mech: tr('The head comes down into the top of the bony pelvis, a little slanted. In six of seven women scanned at full opening, the back of the head lay toward her front and her left at this level.'),
    child: tr('Head down and curled, the chin on the chest, the child’s head comes down into the top of the pelvis and past the promontory, the back of the head toward her left front; by the end, Sills writes, it is “fully engaged in the birth canal.” In a wave it is pressed a little lower, then eases back; that small movement is drawn by us.'),
    her: tr('The waves come every two to four minutes and last 60 to 90 seconds; the cervix is fully open, 10 cm; the waters have broken, in this picture near full opening, in others earlier or not at all.'),
    reading: tr('Some teachers of birth work, after Emerson and Sills, call this inlet dynamics and read it as a time of pressure with no way out yet (Menzam-Sills, after Grof).'),
    readingLong: tr('Menzam-Sills, retelling the four stages of Emerson, Sills and Castellino, calls this one inlet dynamics. She writes that babies “exert effort, pushing with their little feet, with no sense of progress or relief,” a “no exit” stage named by Grof, and that a baby may instead feel “building excitement and a sense of something starting to happen.”'),
  },
  {
    n: 2, name: tr('Down and turning'), own: tr('Sills: Mid-Pelvis Dynamics'),
    ownLong: tr('Sills names it “Stage Two: Mid-Pelvis Dynamics,” also “rotational descent.”'),
    mid: tr('descent and internal rotation'),
    mech: tr('The head goes lower, through the middle of the pelvis, and turns until the back of it is toward her front. Of the six heads recorded at the lowest level, all had turned that way; nobody has timed the turn.'),
    child: tr('The head goes lower and turns until the back of it is toward her front, the face toward her sacrum; the shoulders stay slanted behind it (Sills: the rotation is “mainly of the head, not the body”). The skull bones slide over each other at their seams and the head shortens from front to back.'),
    her: tr('The cervix is fully open and she pushes with the waves. The bony pelvis did not widen sideways in the women scanned: it stayed a rigid ring.'),
    reading: tr('The same school calls this rotational descent and reads it as a time of finding a direction (Menzam-Sills; Terry).'),
    readingLong: tr('The same school calls this mid-pelvis dynamics, or rotational descent. Menzam-Sills writes that it may leave “feeling stuck, ambivalence,” trouble in choosing or committing, and “directional confusion”; Terry reads it as a time of choosing; Appleton, after Emerson, names trust and orientation.'),
  },
  {
    n: 3, name: tr('Under the pubic bone'), own: tr('Sills: Pelvic Outlet Dynamics'),
    ownLong: tr('Sills names it “Stage Three: Pelvic Outlet Dynamics”; Castellino writes of “pelvic outlet dynamics.”'),
    mid: tr('extension of the head; crowning'),
    mech: tr('The floor of the pelvis stretches into a funnel. In the textbook order the head bends forward, then tips back as it passes under the pubic arch and is born; in the one birth filmed in an MRI, tipping back began when the back of the head touched the lower edge of the pubic bone.'),
    child: tr('With the chin still on the chest the back of the head comes under the pubic arch; then the head tips back, and crown, forehead, face and chin come out over the perineum. In the one birth filmed by MRI the tipping back began when the back of the head touched the lower edge of the pubic joint.'),
    her: tr('The floor of the pelvis is pressed into a funnel; the tailbone moves back (by 0.78 cm on average in seven women scanned); the opening stretches round the head.'),
    reading: tr('The school calls this outlet dynamics and reads it as effort toward finishing and of coming into view (Menzam-Sills; Appleton, after Emerson).'),
    readingLong: tr('The school calls this outlet dynamics. Menzam-Sills writes that a pattern from here may be “feeling stuck or having difficulty progressing when approaching goals or completing projects”; Appleton, after Emerson, names exhaustion and being seen.'),
  },
  {
    n: 4, name: tr('Head out, then body'), own: tr('Sills: Head Birth, Restitution, Body Birth'),
    ownLong: tr('Sills names it “Stage Four: Head Birth, Restitution, Body Birth, and Bonding.”'),
    mid: tr('restitution, external rotation and expulsion'),
    mech: tr('The head turns back toward the side it first lay, the shoulders turn to fit and are born one after the other, and the body follows. The cord and the placenta come next, in the following chapter.'),
    child: tr('The head is born and hangs; it turns back to the side it first lay, in line with the shoulders (restitution), then on as they turn front to back inside her; the front shoulder comes under the pubic arch, then the back one over the perineum; the body, the legs and the feet follow, and the child lies born, out of her, the cord still joined.'),
    her: tr('The womb draws in as the child leaves; the rest of the waters come with the body; the placenta and the sac stay inside for now.'),
    reading: tr('The school counts the head’s birth as the start of its fourth stage and reads it as the first meeting with the world, welcome or not (Menzam-Sills).'),
    readingLong: tr('The school counts the head’s birth as the start of its fourth stage, called restitution, head and body birth. Menzam-Sills writes that at its end the baby is “caught” and hopefully welcomed, which begins bonding; that is a school’s picture of a first meeting, not a finding.'),
  },
];
// the moments of the fourth step, in words (what the child does; the order Sills's and the one taught; places and angles ours)
const SUB_WORDS = {
  head: tr('The head is born, the face toward her back, and hangs from the neck; the shoulders are still inside her, slanted.'),
  turn: tr('The head turns back to the side it first lay, in line with the shoulders (restitution), then on with them as they turn front to back inside her (the outward turn).'),
  shoulders: tr('The front shoulder comes under the pubic arch, then the back shoulder over the perineum, the body bending up round the pubic joint.'),
  body: tr('The chest, the belly with the cord and the hips follow; the rest of the waters come with them.'),
  feet: tr('The legs come out folded and stretch, the feet last: the child is born, wholly out of her, lying clear of her between her thighs, the cord running back into her to the placenta.'),
};
// THE TWO SIDES AT THE START (step 1; corpus note 59): the back of the head toward her left (drawn) or toward her right (a faint outline
// in the small plan). The shares are of women in the first stage, by ultrasound across the belly, two studies: SHE14 (India) 98 left,
// 66 right, 1 on the midline of 165; WIA19 (Ghana) 116 left, 75 right, 5 on the midline of 196 (the sums by side are ours). The bars
// beside the plan are drawn to the two taken together, 214 and 141 of 361 (ours: the pooling; the bars' look).
const SIDE_N = 361, SIDE_L = 214 / SIDE_N, SIDE_R = 141 / SIDE_N;
const SIDE_ROWS = [[tr('left'), SIDE_L, tr('about 6 in 10'), tr('6 in 10')], [tr('right'), SIDE_R, tr('about 4 in 10'), tr('4 in 10')]];
const SIDE_WORDS = { // for describe(): step 1 and step 2
  0: tr(' The head can come in two ways: with the back of it toward her left, as drawn, or toward her right, shown faint in the small plan from below. In two studies by ultrasound in the first stage of labor, 165 and 196 women, about 6 in 10 had it toward her left and about 4 in 10 toward her right; the seven women scanned by MRI at full opening are a different kind of evidence. The school calls the two a left and a right birth lie.'),
  1: tr(' From her left the back of the head turns forward to her front; from her right it would turn the mirror way. How far it turns depends on where it starts, toward her front, side or back, not on the side.'),
};
const DIVISION = tr('A division of birth into four stages by William Emerson and Franklyn Sills, further worked out by Ray Castellino; obstetrics divides by the opening of the cervix and names the head’s movements.');

const openingCm = (T) => interp(CM_H, T); // the medians of Table 3, joined by straight lines (between them: ours)
// a wave of length len (s) at tau seconds into it
const bumpL = (tau, len) => (tau <= 0 || tau >= len ? 0 : Math.pow(Math.sin((Math.PI * tau) / len), 2));
// the waves at a place x of the line: before admission the few early ones (ours: far apart, short, weaker), from admission one every
// three minutes (ours, inside the two to four the sources give for the active phase), counted from admission
function waveAt(x) {
  if (x < X_ADM) { const s = (EARLY.secs * x) / X_ADM; let m = 0; for (const [t0, len, a] of EARLY.w) m = Math.max(m, a * bumpL(s - t0, len)); return m; }
  const s = x < X_FULL ? tOfX(x) * 3600 : T_FULL * 3600 + qsOfX(x) * S2_H * 3600;
  return bumpL(s % WAVE_EVERY, WAVE_LEN);
}
const bump = (tau) => (tau <= 0 || tau >= WAVE_LEN ? 0 : Math.pow(Math.sin((Math.PI * tau) / WAVE_LEN), 2));

// the words over the line (the strip's readout): where one is, in plain words; the hours only where they are measured, never on the
// first stretch
function readoutOf(G, nr) {
  if (G.pre) return nr ? tr('Before admission: the first waves; how long, not measured.') : tr('Before admission: the first waves. How long this stretch lasts is not measured; the hours are counted from admission, at about 2 cm.');
  const hrs1 = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
  if (!G.full) { const hrs = fmtNum(G.T, hrs1), cm = Math.floor(G.cm + 1e-6); return nr ? tr('The opening: {hrs} h from admission, about {cm} cm', { hrs, cm }) : tr('First stage, the opening: {hrs} hours from admission, about {cm} cm  ·  half of first labors were fully open by 8.4 hours (US records)', { hrs, cm }); }
  const ph = PHASES[G.ph], m = G.ph === 3 && G.sub >= 0 ? SUB[G.sub].low : '';
  if (G.end) return nr ? tr('Born. The second stage: 1.1 h (median).') : tr('Born. The second stage took a median of 1.1 hours with an epidural, 0.6 without (US records); its steps are not timed.');
  if (G.qs < 0.03) return nr ? tr('Fully open, 10 cm. Second stage, 1 {name}. Not timed.', { name: ph.name }) : tr('Fully open, 10 cm: the second stage begins, step 1 of the school’s four, {name}  ·  {own}  ·  nobody has timed these steps', { name: ph.name, own: ph.own });
  if (nr) return m ? tr('Second stage, {n} {name}: {m}. Not timed.', { n: ph.n, name: ph.name, m }) : tr('Second stage, {n} {name}. Not timed.', { n: ph.n, name: ph.name });
  return m ? tr('Second stage, step {n} of the school’s four, {name}: {m}  ·  {own}  ·  nobody has timed these steps', { n: ph.n, name: ph.name, m, own: ph.own }) : tr('Second stage, step {n} of the school’s four, {name}  ·  {own}  ·  nobody has timed these steps', { n: ph.n, name: ph.name, own: ph.own });
}
// every readout the line can show at this width (the hours and centimetres at their widest), for the room they need
function readoutsAll(nr) {
  const G0 = { pre: false, full: true, end: false, qs: 0.5, sub: -1 };
  return [readoutOf({ pre: true }, nr), readoutOf({ full: false, T: 8.4, cm: 10 }, nr), readoutOf({ ...G0, end: true }, nr),
    readoutOf({ ...G0, qs: 0, ph: 0 }, nr), ...PHASES.map((p, ph) => readoutOf({ ...G0, ph }, nr)),
    ...SUB.map((m, sub) => readoutOf({ ...G0, ph: 3, sub }, nr))];
}
// the readout broken to the room from the line's left end to the screen's edge
const READ_ROOM = (W, nr) => W - (nr ? 40 : 60);
const readLines = (text, W, nr) => wrapText(text, READ_ROOM(W, nr), 12);
// does any readout at this screen width need a second line? (then the strip's row is 16 px taller and the line 16 px lower)
const readTwo = (() => { const m = new Map(); return (W) => { const nr = W < 600; if (!m.has(W)) m.set(W, readoutsAll(nr).some((t) => readLines(t, W, nr).length > 1)); return m.get(W); }; })();

const SCENE = {
  _dbg: { KEYS, uOf, qOf, SUB, STOPS, STOP_LIST, X_ADM, X_FULL, U_END, xOfT, xOfQs, xOfU, tOfX, pathAt, offs, toW, toM, lean, wombOpen: (sq, inset) => wombOpen(sq, inset), WALL_T, readoutsAll },
  id: 'c12',
  chapter: 12,
  title: tr('Birth'),
  blurb: tr('onset, opening, descent and turning, emergence'),
  built: true,
  stripRows: (W) => (readTwo(W) ? 90 / 74 : 1), // rows the shell keeps under the picture for this scene's time strip (README, "The regions"); a
  // little more where a readout takes two lines
  hint: tr('One birth, from the first wave to the child born. Move along the line, or hold anything to see how it is known.'),
  thresholdText: tr('The child is born. The cord still joins it to the placenta inside her. Go on, to the first hour.'),

  clocks: [
    { id: 'wave', label: tr('One wave'), rate: 8, sentence: tr('One second here is eight seconds there: a wave of about 70 seconds takes about nine. Before admission the pace is ours.') },
    { id: 'hours', label: tr('The hours'), rate: HOURS_RATE, sentence: tr('One second here is about a minute there: the opening (8.4 hours) takes about seven minutes, the second stage (1.1 hours) one. Before admission the pace is ours.') },
    { id: 'quick', label: tr('Quickly'), rate: 300, sentence: tr('One second here is five minutes there: the opening takes under two minutes, the second stage thirteen seconds. Before admission the pace is ours.') },
  ],
  defaultClock: 'hours',

  rungs: [
    { id: 'body', label: tr('Her body'), x: -110, y: -18, span: 1155, spanUm: null },
    { id: 'pelvis', label: tr('The pelvis, the spine and the head'), x: 60, y: -35, span: 420, spanUm: null },
    { id: 'cord', label: tr('The cord and the placenta'), x: 20, y: -205, span: 560, spanUm: null },
    { id: 'canal', label: tr('Along the canal'), x: 60, y: -35, span: 420, spanUm: null },
  ],
  defaultRung: 0,

  // seconds since the chapter began (at "The hours", running): before admission (0-31 s), at admission, then the second stage (from
  // about 463 s: its school's steps, the pelvis, the turning, the skull)
  factoids: [
    { id: 'fact.12.due-date-is-a-middle', at: 4 },
    { id: 'fact.12.what-starts-labour', at: 14 },
    { id: 'fact.12.labour-length', at: 34 },
    { id: 'fact.12.four-steps-of-the-school', at: 465 },
    { id: 'fact.12.rigid-pelvis', at: 470 },
    { id: 'fact.12.turning-not-timed', at: 476 },
    { id: 'fact.12.skull-bones-slide', at: 481 },
    { id: 'fact.12.upledger-first-treatment', at: 488 },
  ],

  hard: hardIdsForChapter(12),

  invented: [
    tr('every outline of her soft body: the belly wall, the womb and its wall, the cervix, the vagina, the floor of the pelvis, the perineum, the buttock, the thigh with the knee up, her head and neck (no shape of a laboring body exists as data); higher up her outline is the one chapter 13 draws, copied so that she is the same woman'),
    tr('the bones: traced from the CT of one adult woman, bone only, then enlarged by about an eighth (120/107) so that the front-to-back width at the top is the mean of 401 women scanned late in pregnancy (12 cm) instead of her own 10.7 cm, at which the measured term head would not pass in the drawing; her side-to-side widths become larger than the mean; how the bones stand against the womb is ours'),
    tr('the mother’s position: half sitting up, her trunk 22 degrees off the level and her knees up, as chapter 13 draws her; the picture is seen from her right side, as there; the MRI women lay on their backs; the line through the canal, its bend and the opening about 4 cm past the bony outlet are ours, set through the middle of the traced canal at each level'),
    tr('the tail bone giving way: drawn moved back by up to about 1 cm while the head passes the outlet (inside the measured gain of the distance from the lower pubic joint to the tail bone, 0.78 cm on average, 0.48 to 1.35; the same paper’s second figure, 0.80 cm to the promontory, cannot be right as printed), with a dotted line where it rests; its direction and cause are unsettled in the paper itself, and when it moves is ours'),
    tr('the whole child, side view: one jointed figure drawn in pencil by us (nothing traced), folded as a term child is taught to lie, its head turned and bent at every moment; where the head lies in the canal at each moment, and how it turns about the pubic arch as it tips back, is fitted by us so that it keeps clear of the bone, with the tailbone moved back; where the trunk, the shoulders or a limb would cross the drawn bone they are drawn pressed in toward the body (soft parts give, bone does not)'),
    tr('the fourth step after the head: where the head hangs once born, the angles of its turning back and of the outward turn, how far the body bends up round the pubic joint as the back shoulder comes (this bend is in none of the texts held), how the hips, legs and feet come out, and how the child lies once out of her, between her thighs; only the order of head, turning back, front shoulder, back shoulder and body is from the texts (Sills; the order taught to midwives and doctors)'),
    tr('the child’s answer to a wave: the head pressed about 3 mm lower and the chin a few degrees further to the chest, easing back after it; no source held says what the child’s body does in a wave'),
    tr('the seams and soft spots of the skull (their places, the doubled line for overlap) and the view from below: the bone at three levels is traced, the planes of the three levels and the opening drawn at the lower two are ours; the head’s oval and its angles'),
    tr('the womb’s size and shape: the height is the median symphysis-to-fundus 38 cm measured over the belly (the span is 34 to 42), the width and the lean forward above the brim are ours; no source says how far the fundus drops as the child descends, so it does not'),
    tr('the cervix drawn as a shape, how it thins, and how open it is at the first wave (drawn about 1 cm, a little narrower than on admission: not measured); from admission the opening follows the times by which half of first labors had reached each centimeter, joined by straight lines; one woman’s opening is not that smooth'),
    tr('the line from the first wave to the child born: how much of it each stretch gets is ours (before admission about a twentieth, the opening a third, the second stage the rest, far wider than its time so that its steps can be seen); the stretch before admission has no measured length and passes at a pace of ours'),
    tr('the pace of the head’s way and of every one of its moments (no study has timed them): the whole second stage is drawn in the median time of first labors with an epidural, 1.1 hours (about a minute at “The hours”), and how it divides among the steps and moments is ours'),
    tr('the head: the sizes are measured (342 mm round, 96 mm across, 116 mm front to back at 40 weeks, ultrasound); its face, ear, seams and soft spots are drawn from textbook anatomy; the turned and bent views of it are ours'),
    tr('the other side in step 1: the faint outline of a head with the back of it toward her right, its angle (the mirror of the one drawn) and its place; the small bars of the two shares, drawn to two studies taken together (the figures are measured, the pooling and the bars’ look are ours)'),
    tr('the small plan from below: the angles of the head (only the labels, the left occiput front at the upper level and the occiput straight to the front at the lower, are measured); after the head’s birth, its turning back, the bar of the shoulders turning and passing the outlet front shoulder first, and the oval of the trunk (nobody has scanned that part)'),
    tr('the four steps of the head’s way: where each begins on the line, how long each takes on the screen (the fourth has the most room, for the body’s birth), the five moments marked in the fourth, the stops of “Earlier step” and “Later step,” and the dotted lines across the canal at the top, middle and bottom of the pelvis (the division and its names are a school’s; the way it is drawn here is ours)'),
    tr('the cord’s course and slack, its length as drawn, the coils; where the placenta sits'),
    tr('the sac: its double line drawn many times thicker than the membranes are (about a fifth of a millimeter), its course along the wall and over the placenta, the bulge of the forewaters and its size as the cervix opens, the pale wash of the waters'),
    tr('the moment the waters break, drawn near full opening (in the sources it varies widely, and some children are born in the unbroken sac), how the sac tears, how the waters drain and how the torn rim lies on the child and is left behind as it passes'),
    tr('the legs: the angles of hip, knee and ankle in every pose (folded in the womb, stretched as they come out of her), how far they turn out, and when they stretch; the shank, the foot (about a seventh of the body length, 72 mm) and the foot’s shape; no source held gives a newborn’s foot length'),
    tr('the waves: before admission a few, far apart, short and weaker, then one every three minutes from admission on (inside the two to four the sources give for the active phase, shown through the whole first stage and the second), and how far the womb tightens in each'),
    tr('the lumbar bones above the fourth: copies of her traced fourth lumbar bone stepped up a curve of our making, and the discs between all of them drawn as the space between the bones (the scan shows no discs)'),
    tr('the womb after the birth: it is drawn smaller as the child leaves; how far and how fast are ours'),
    tr('the speeds of the three clocks; the molding drawn as a smooth change reaching its median at the end of the descent'),
  ],

  create(env) {
    // the address may open a place on the line: "c12=0.55" (the line, 0..1); older addresses "1:T" (hours from admission) and "2:q"
    // (along the second stage) open the same place
    const params = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('c12') : null;
    let x0 = 0;
    if (params) { const [a, b] = params.split(':'); x0 = b == null ? clamp01(+a || 0) : a === '2' ? xOfQs(+b || 0) : xOfT(+b || 0); }
    return {
      e: env,
      x: x0, // 0..1 along the one line, from the first wave to the child born
      life: 0,
      dragAt: -99,
      manual: -1, // seconds into a wave begun by the button
      reached: x0 >= 0.9995,
      panelIx: 0, // on a phone: which small plan is shown
      cc: new Map(), // the crayon words, written once per text and size (a memo, not state)
      mctx: null,

      // ------------------------------------------------------------ time
      // the line runs at the clock's rate: before admission at the drawing's own seconds (ours), then the hours from admission, then the
      // second stage in its median 1.1 hours
      update(dt, e) {
        this.life += dt;
        if (this.manual >= 0) { this.manual += dt * 8; if (this.manual > WAVE_LEN) this.manual = -1; }
        if (this.life - this.dragAt > 0.5 && this.x < 1) {
          let x = this.x, left = dt * e.clock.rate;
          for (const [a, b, secs] of SEGS) {
            if (left <= 0 || x >= b) continue;
            const need = ((b - x) / (b - a)) * secs;
            if (left >= need) { x = b; left -= need; } else { x += (left / secs) * (b - a); left = 0; }
          }
          this.x = Math.min(1, x);
        }
        if (this.x >= 0.9995) { this.x = 1; this.reached = true; }
      },

      wave() {
        const m = this.manual >= 0 ? bump(this.manual) : 0;
        return Math.max(waveAt(this.x), m);
      },

      // ------------------------------------------------------------ the state of the picture
      // ov: {x} (a place on the line), or the older {stage: 2, q} (q along the second stage); no wave then
      G(ov) {
        const x = ov ? (Number.isFinite(ov.x) ? ov.x : ov.stage === 2 ? xOfQs(ov.q) : xOfT(ov.T || 0)) : this.x;
        const pre = x < X_ADM, full = x >= X_FULL;
        const T = pre ? 0 : tOfX(x), qs = full ? qsOfX(x) : 0, q = full ? uOf(qs) : 0; // qs: along the second stage; q: the station drawn
        const W = ov ? 0 : this.wave();
        const cm = pre ? lerp(CM_A0, CM_H[0][1], smoothstep(0, X_ADM, x)) : full ? 10 : openingCm(T);
        const tauT = clamp01(T / T_FULL);
        // the key poses of the child (KEYS): in the first stage the head sinks onto the top of the pelvis; in the second, the keys by q
        const k = full ? keyAt(q) : keyAt(0).map((v, i) => (i === 0 ? lerp(338, KEYS[0][1], smoothstep(0, T_FULL, T)) : v));
        const [sC, dC, flexD, turnD, shD, fold, mold, give] = k;
        const D2R = Math.PI / 180;
        const funnel = full ? smoothstep(0.42, 0.68, q) * (1 - smoothstep(0.93, 0.97, q)) : 0; // the floor stays stretched until the body is through
        const sq = 1 - 0.04 * W;
        const born = full ? keys(BORN, q) : 0; // the body is out
        const legFold = full ? keys(LEG_FOLD, q) : 1;
        const lat = full ? keys(LAT, q) : 0;
        const rup = full ? 1 : clamp01((T - RUP_T0) / (T_FULL - RUP_T0)); // the sac opening and the waters going, near full opening (ours)
        // in a wave the head is pressed a little down and the chin a little further to the chest, and both ease back after it (ours: no source
        // held says what the child's body does in a wave); once the head is out it no longer is
        const wIn = W * (1 - smoothstep(0.74, 0.76, full ? q : 0));
        // the shoulders folded in toward the middle while they are in the bony canal (ours: soft parts give; the bone does not)
        const shK = full ? 1 - 0.55 * smoothstep(0.24, 0.32, q) * (1 - smoothstep(0.87, 0.91, q)) : 1;
        return { shK, x, pre, stage: full ? 2 : 1, T, q, qs, ph: full ? phaseOf(qs) : -1, sub: full ? subOf(q) : -1, W, full, cm, tauT, sC: sC + 3 * wIn, dC, mold, funnel, sq, head: turnD * D2R, shoulders: shD * D2R, flex: (flexD + 3 * wIn) * D2R, fold, legFold, lat, rup, give, born, end: full && q >= U_END - 1e-4 };
      },

      // the child, the canal, the cord: all in one place for draw and elements
      geom(G) {
        const { sC, dC, mold, sq } = G;
        // the head: its middle on the canal's line (sC, dC to her front), its crown axis along the line turned by the flexion
        const headAt = (s, d, fl) => { const P = pathAt(s), C0 = offs(s, d), aH = P.a - fl, uh = [Math.cos(aH), Math.sin(aH)], wh = [uh[1], -uh[0]], cth = Math.cos(G.head); return { aH, Jc: [C0[0] - 50 * uh[0] - 20 * cth * wh[0], C0[1] - 50 * uh[1] - 20 * cth * wh[1]] }; };
        let { aH, Jc } = headAt(sC, dC, G.flex);
        // the head tipping back under the pubic arch (EXT_Q): it turns about the arch's lower edge, the way the one filmed birth shows it
        // beginning (ours: the rotation between the two keys; it keeps the face off the tail bone)
        if (G.full && G.q > EXT_Q[0] && G.q < EXT_Q[1]) {
          const D2R = Math.PI / 180, ka = keyAt(EXT_Q[0]), kb = keyAt(EXT_Q[1]), A = headAt(ka[0], ka[1], ka[2] * D2R), Bk = headAt(kb[0], kb[1], kb[2] * D2R);
          const pv = pelvisGeom().arch, t = smoothstep(EXT_Q[0], EXT_Q[1], G.q);
          const pol = (J) => [Math.hypot(J[0] - pv[0], J[1] - pv[1]), Math.atan2(J[1] - pv[1], J[0] - pv[0])];
          const [ra, ta] = pol(A.Jc), [rb, tb] = pol(Bk.Jc), bp = Math.sin(Math.PI * t), r = lerp(ra, rb, t) + EXT_B[0] * bp, th = ta + wrapA(tb - ta) * t + EXT_B[1] * bp;
          Jc = [pv[0] + r * Math.cos(th), pv[1] + r * Math.sin(th)];
          aH = A.aH + wrapA(Bk.aH - A.aH) * t;
        }
        // the born part bends up round the pubic joint (G.lat): every point beyond the opening turns about the lower edge of the pubic
        // joint toward her front, the more the further out it lies (ours)
        const PO = pathAt(S_OUT), tO = [Math.cos(PO.a), Math.sin(PO.a)], piv = pelvisGeom().arch;
        const bendA = (p) => G.lat * LAT_MAX * smoothstep(-10, LAT_LEN, (p[0] - PO.x) * tO[0] + (p[1] - PO.y) * tO[1]);
        const bend = (p) => { const th = bendA(p); if (th <= 1e-6) return p; const r = rotv(th, p[0] - piv[0], p[1] - piv[1]); return [piv[0] + r[0], piv[1] + r[1]]; };
        // the body behind it follows the canal from the neck (r = 106 from the crown) back up toward the womb
        const sJ = sOfPoint(Jc, sC - 40);
        const offJ = offs(sJ, 0), dJ = [Jc[0] - offJ[0], Jc[1] - offJ[1]];
        const ptCanal = (r) => {
          if (r <= 106) { const t = pathAt(sJ); return bend([Jc[0] + Math.cos(t.a) * (106 - r), Jc[1] + Math.sin(t.a) * (106 - r)]); }
          const u = clamp01((r - 106) / 240), fade = 1 - smoothstep(0, 0.35, u);
          const sr = sJ - (r - 106) * 0.86, inBone = smoothstep(340, 380, sr) * (1 - smoothstep(540, 580, sr)); // inside the bony canal the body keeps to its middle
          const base = offs(sr, (14 * Math.sin(Math.PI * u) * smoothstep(0.2, 0.55, u)) * (1 - G.born) * (1 - inBone) + 4 * u * (1 - inBone) + 4 * inBone * (1 - G.born));
          return bend([base[0] + dJ[0] * fade, base[1] + dJ[1] * fade]);
        };
        const J = bend(Jc), a = aH + bendA(Jc), turn = G.head, body = G.shoulders;
        const ckey = [sC.toFixed(1), dC.toFixed(1), G.flex.toFixed(3), turn.toFixed(3), body.toFixed(3), G.fold.toFixed(3), G.legFold.toFixed(3), mold.toFixed(3), G.born.toFixed(3), G.lat.toFixed(3), G.shK.toFixed(3)].join('|');
        const B0 = childGeom({ pt: ptCanal, head: { J, a }, turn, body, fold: G.fold, legFold: G.legFold, mold, shoulders: G.shK, key: ckey });
        const B = G.full ? clearOfBone(B0, G, ckey) : B0;
        // the placenta on the back wall of the womb: a lens, its inner face towards the child
        const plWall = [];
        for (let y = PL_Y0; y <= PL_Y1 + 0.1; y += 14) plWall.push(this.shr(lean([backWallX(y, sq, WALL_T), y]), G));
        const plSpec = { wall: plWall, centre: this.shr(lean([UCX(-230) - 40, -230]), G), thickness: 30, cordAt: 0.5, key: 'pla' };
        const PG = placentaSectionGeom(plSpec);
        // the canal (the cervix opened into one tube with the womb, then the vagina): its walls lie on the child, a little outside it
        const sTop = lerp(430, 392, smoothstep(8, 10, G.cm));
        const ss = [];
        for (let s = sTop; s <= S_OUT + 1; s += 8) ss.push(s);
        if (ss[ss.length - 1] < S_OUT) ss.push(S_OUT);
        const wallAt = this.canalWalls(B, G);
        const inner = ss.map((s) => wallAt(s, 0));
        const outer = ss.map((s) => wallAt(s, 12));
        const canal = [...outer.map((o) => o.l), ...outer.map((o) => o.r).reverse()];
        // the cord: belly to the placenta, out of the opening and back up the canal beside the child while any of it is inside
        const belly = B.belly;
        const route = [belly];
        const out = G.born > 0.5 || sC > S_OUT + 120;
        if (out) { route.push(lerp2(belly, offs(S_OUT + 30, 0), 0.5)); route.push(offs(S_OUT + 10, -6)); }
        for (const s of [500, 470, 440, 405]) if (s < sC - 80 || out) route.push(wallAt(s, -2).r);
        const ins = PG.insertion;
        route.push(lean([lerp(ins[0], 60, 0.5), -130])); route.push(lean([lerp(ins[0], 100, 0.4), -185])); route.push(ins);
        const cord = this.cordCurve(route);
        const sac = this.sacGeom(G, B, PG);
        return { B, PG, plSpec, canal, inner, ss, cord, belly, ins, sac };
      },

      // the sac: the membranes (amnion and chorion, fused, one thin double line) lining the womb's wall and the placenta's face; below the
      // head the forewaters bulge into the opening cervix until the sac opens near full opening; then its torn rim lies on the child at
      // the cervix while the child passes, and after the birth the membranes stay inside with the placenta. Every shape here is ours.
      sacGeom(G, B, PG) {
        const W = G.full ? 0 : G.W;
        const k = [G.stage, G.cm.toFixed(2), G.rup.toFixed(3), G.sq.toFixed(4), W.toFixed(3), G.born.toFixed(3), G.sC.toFixed(1), G.dC.toFixed(1), G.flex.toFixed(3), G.head.toFixed(3), G.lat.toFixed(3)].join('|');
        if (this._sacKey === k) return this._sac;
        const shr = (p) => this.shr(p, G);
        // along the wall, just inside its inner line, and over the placenta's inner face (2.4 mm off it)
        const base = wombOpen(G.sq, WALL_T + SAC_IN).map(shr);
        const nF = Math.ceil(base.length / 2);
        const near = (P, from) => { let bi = from, bd = 1e18; for (let i = from; i < base.length; i++) { const d = (base[i][0] - P[0]) ** 2 + (base[i][1] - P[1]) ** 2; if (d < bd) { bd = d; bi = i; } } return bi; };
        const plFace = PG.inner.map((p, i) => [p[0] + PG.norms[i][0] * SAC_IN, p[1] + PG.norms[i][1] * SAC_IN]);
        const iA = near(plFace[0], nF - 1), iB = Math.max(iA + 1, near(plFace[plFace.length - 1], iA + 1));
        const wall = [...base.slice(0, iA), ...plFace, ...base.slice(iB + 1)];
        const F0 = wall[0], B0 = wall[wall.length - 1]; // the lowest points of the sac on the wall: in front and behind
        // the child's outline here (to keep the sac off it)
        const polys = G.born > 0.5 ? [] : [B.head, B.trunk];
        const inside = (x, y) => polys.some((P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; });
        // ---- intact: across the cervix, between the lips' inner ends, the forewaters bulge below the head (their depth grows as it opens)
        const e1 = G.tauT, d = G.cm * 10 * 0.5, Lc = lerp(30, 6, e1), P0 = pathAt(392 + 6 * e1 + 3 * W), n = [-Math.sin(P0.a), Math.cos(P0.a)], t = [Math.cos(P0.a), Math.sin(P0.a)];
        const o = (kk, l) => [P0.x + n[0] * kk + t[0] * l, P0.y + n[1] * kk + t[1] * l];
        const head = B.head.map((p) => [(p[0] - P0.x) * n[0] + (p[1] - P0.y) * n[1], (p[0] - P0.x) * t[0] + (p[1] - P0.y) * t[1]]); // (across, along) at the cervix
        const lowAt = (kk) => { let m = -1e9; for (const [a, b] of head) if (Math.abs(a - kk) < 6) m = Math.max(m, b); return m; };
        const depth = lerp(3, 13, smoothstep(3, 9.5, G.cm)); // ours
        const wB = Math.max(d + 4, 12), fore = [];
        const fl = [], loc = (P) => [(P[0] - P0.x) * n[0] + (P[1] - P0.y) * n[1], (P[0] - P0.x) * t[0] + (P[1] - P0.y) * t[1]], lF = loc(F0), lB = loc(B0);
        const rimAt = (kk) => lerp(lB[1], lF[1], clamp01((kk - lB[0]) / (lF[0] - lB[0] || 1))); // the line between the sac's two lowest points on the wall
        for (let i = 0; i <= 12; i++) { const u = 1 - i / 6, kk = u * wB; fl.push([kk, Math.max(Lc * 0.5, lowAt(kk) + 2.5, rimAt(kk) - 2), depth * Math.pow(Math.max(0, 1 - u * u), 0.7)]); }
        for (let pass = 0; pass < 3; pass++) for (let i = 1; i < 12; i++) fl[i][1] = Math.max(fl[i][1], (fl[i - 1][1] + fl[i][1] * 2 + fl[i + 1][1]) / 4); // a smooth floor under the head
        for (const [kk, b0, dp] of fl) fore.push(o(kk, b0 + dp));
        const tipF = o(d + 4, Lc * 0.5), tipB = o(-(d + 4), Lc * 0.5);
        const closeF = [F0, lerp2(F0, tipF, 0.5), ...fore.slice(0, 7)]; // from the front wall to the bulge's lowest point
        const closeB = [B0, lerp2(B0, tipB, 0.5), ...fore.slice(6).reverse()]; // from the back wall to it
        // ---- opened: the torn rim lies on the child at the cervix (pushed off its outline), or hangs inside once the child is out
        const rimOf = (P) => {
          // to the nearest point of the child's outline (2 mm off it) if it is close, else hanging a little into the womb
          let best = null, bd = 60 * 60;
          for (const Q of polys) for (const q of Q) { const dd = (q[0] - P[0]) ** 2 + (q[1] - P[1]) ** 2; if (dd < bd) { bd = dd; best = q; } }
          let end;
          if (best) { const m = Math.sqrt(bd) || 1; end = [best[0] + ((P[0] - best[0]) / m) * 2, best[1] + ((P[1] - best[1]) / m) * 2]; }
          else { const c = offs(sOfY(P[1]) + 10, 0), dx = c[0] - P[0], dy = c[1] - P[1], m = Math.hypot(dx, dy) || 1; end = [P[0] + (dx / m) * 14, P[1] + (dy / m) * 14 + 6]; }
          const pts = [];
          for (let jj = 0; jj <= 9; jj++) pts.push(lerp2(P, end, jj / 9));
          return pts;
        };
        const rF = rimOf(F0), rB = rimOf(B0);
        const tear = smoothstep(0, 0.35, G.rup), drain = smoothstep(0.2, 1, G.rup);
        const mix = (A, Bp) => { const a = resample(A, 14), b = resample(Bp, 14); return a.map((p, i) => lerp2(p, b[i], tear)); };
        const lowF = tear > 0 ? mix(closeF, rF) : closeF, lowB = tear > 0 ? mix(closeB, rB) : closeB;
        const loop = [...wall, lerp2(B0, tipB, 0.5), ...fore.slice().reverse(), lerp2(F0, tipF, 0.5)];
        const open = [...lowF.slice().reverse(), ...wall.slice(1, -1), ...lowB];
        // never across the cut bones: a point that falls on the sacrum, the lowest lumbar bones or the pubic joint is moved toward the
        // canal's middle until it is clear of them by 2 mm
        const PGm = pelvisGeom(), bones = [PGm.sag.sac, PGm.sag.l4, PGm.sag.sym, PGm.sag.sacB];
        const inB = (x, y) => bones.some((P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; });
        const clear = (p) => {
          if (!inB(p[0], p[1])) return p;
          const c = offs(sOfY(p[1]), 0), dx = c[0] - p[0], dy = c[1] - p[1], m = Math.hypot(dx, dy) || 1;
          let q = p; for (let g = 0; g < 40 && inB(q[0], q[1]); g++) q = [q[0] + (dx / m) * 1.5, q[1] + (dy / m) * 1.5];
          return [q[0] + (dx / m) * 2, q[1] + (dy / m) * 2];
        };
        const line = (tear > 0.02 ? open : loop).map(clear), fluid = line;
        // the waters leaving: a thin pale wash down the canal while they drain
        const lead = head.reduce((m, p) => Math.max(m, p[1]), -1e9), sLead = 392 + 6 * e1 + 3 * W + lead;
        const trickA = G.full ? 0 : Math.sin(Math.PI * clamp01((G.rup - 0.2) / 0.8));
        const trick = trickA > 0.02 ? bandW([...Array(14).keys()].map((i) => offs(lerp(sLead + 4, S_OUT + 8, i / 13), 0)), 2.4) : null;
        this._sac = { line, closed: tear <= 0.02, fluid, fluidA: 1 - drain, tear, drain, trick, trickA, fore: tear <= 0.02 ? fore : null, foreMid: fore[6], frontPt: wall[Math.round(nF * 0.55)], fluidPt: (() => { const p = wall[Math.round(nF * 0.35)], q = wall[Math.round(nF * 0.35) + 1], dx = q[0] - p[0], dy = q[1] - p[1], m = Math.hypot(dx, dy) || 1; return [p[0] - (dy / m) * 10, p[1] + (dx / m) * 10]; })(), rim: [rF, rB] };
        this._sacKey = k;
        return this._sac;
      },

      // the walls of the soft canal at s: they lie on the child where it is (the child's outline across the line), else closed (ours)
      canalWalls(B, G) {
        const polys = [B.head, B.trunk];
        return (s, extra) => {
          const P = pathAt(s), n = [-Math.sin(P.a), Math.cos(P.a)];
          let lo = 0, hi = 0;
          for (const poly of polys) for (let i = 0; i < poly.length; i++) {
            const A = poly[i], Bq = poly[(i + 1) % poly.length];
            const ta = (A[0] - P.x) * Math.cos(P.a) + (A[1] - P.y) * Math.sin(P.a), tb = (Bq[0] - P.x) * Math.cos(P.a) + (Bq[1] - P.y) * Math.sin(P.a);
            if ((ta <= 0) === (tb <= 0)) continue;
            const f = ta / (ta - tb), X = [lerp(A[0], Bq[0], f), lerp(A[1], Bq[1], f)], d = (X[0] - P.x) * n[0] + (X[1] - P.y) * n[1];
            lo = Math.min(lo, d); hi = Math.max(hi, d);
          }
          const rest = 7 + 3 * G.cm / 10;
          const l = Math.max(hi + 2, rest) + extra, r = Math.min(lo - 2, -rest) - extra;
          return { l: [P.x + n[0] * l, P.y + n[1] * l], r: [P.x + n[0] * r, P.y + n[1] * r] };
        };
      },

      // a long cord: the route plus slack where the route is short of the cord's length (invented; 58 cm is the median)
      cordCurve(route) {
        const L = 580;
        const pts = [];
        for (let i = 0; i < route.length - 1; i++) {
          const [a, b] = [route[i], route[i + 1]];
          const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14));
          for (let k = 0; k < n; k++) pts.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]);
        }
        pts.push(route[route.length - 1]);
        let len = 0;
        for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        const lam = 190;
        const A = clamp((lam / Math.PI) * Math.sqrt(Math.max(0, L / Math.max(len, 1) - 1)), 0, 38);
        const out = [];
        let d = 0;
        for (let i = 0; i < pts.length; i++) {
          if (i) d += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
          const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
          let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
          const env2 = Math.sin(Math.PI * clamp01(d / Math.max(len, 1))) ** 0.5;
          const k = A * env2 * Math.sin((TAU * d) / lam);
          let cx2 = pts[i][0] - ty * k; const cy2 = pts[i][1] + tx * k;
          const um = unlean([cx2, cy2]);
          if (um[1] > -430 && um[1] < -60 && cx2 > -150) { const w = interp(WU, um[1]); um[0] = clamp(um[0], UCX(um[1]) - w * 0.97 + 16, UCX(um[1]) + w * 1.03 - 16); const lm = lean(um); out.push([lm[0], lm[1], d]); }
          else out.push([cx2, cy2, d]);
        }
        return out;
      },

      // ------------------------------------------------------------ draw
      // her outline at this moment (bones' frame): the front from the opening over the belly to her neck, the seat and back, the thigh
      body(G) {
        const key = G.born.toFixed(3) + '|' + G.sq.toFixed(3);
        if (this._bodyKey === key) return this._body;
        const off = 28, wall = wombWalls(G.sq, 0).front.map((p) => this.shr(p, G)), N = 26;
        // the belly over the womb: the womb's front wall, 28 mm out (the wall of her belly), from below the womb to over its top
        const belly = [];
        for (let i = wall.length - 1; i >= 1; i--) { const a = wall[i], b = wall[i - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; belly.push([a[0] - ((b[1] - a[1]) / d) * off, a[1] + ((b[0] - a[0]) / d) * off]); }
        const top = wombWalls(G.sq, 0).back.map((p) => this.shr(p, G)).slice(0, 3).map(([x, y]) => [x + 10, y - off]);
        // (once the child is out the belly follows the womb as it draws in)
        const front = resample([...MONS, ...belly.filter((p) => p[1] < -100), ...top, C13F[3], C13F[2], C13F[1], C13F[0]], 60);
        // the perineum bulges round the head as it comes (pushed out of the head's outline; ours)
        const seat = SEAT.map((p) => p.slice());
        this._body = { front, seat };
        this._bodyKey = key;
        return this._body;
      },
      // the womb shrinks once the child is out (how far: ours)
      shr(p, G) { const f = 1 - 0.38 * (G.born || 0); return f === 1 ? p : [LEAN_P[0] + (p[0] - LEAN_P[0]) * f, LEAN_P[1] + (p[1] - LEAN_P[1]) * f]; },

      // ------------------------------------------------------------ cached layers (a memo of pictures, not state)
      // The hand re-seeds its lines only when the boil index changes (a few times per breath), so a layer that does not move between two
      // frames is the same picture in each of them. A layer is drawn once into an offscreen picture of its own (device pixels, the
      // transform the frame has) and laid down again while its key stands: the key holds everything the layer draws from, the boil
      // index, the seed, the canvas's pixel ratio and the transform, so that a resize, a zoom, a switch of the layer of voices or a
      // restored state gives a new key and never a stale picture. A key seen for the first time is drawn directly (a state that moves
      // every frame never pays for a picture); the next boil's picture is made ahead, one a frame, so that no frame carries them all.
      lcache() { return this._lc || (this._lc = { t: new Map(), ls: new Map(), seen: new Set(), fl: [], boil: -1, pi: 0, frame: 0 }); },
      lbegin(e) {
        const lc = this.lcache();
        lc.fl.length = 0; lc.frame++;
        if (lc.boil !== e.boil) { // the boil moved on: the pictures of the boils before are not wanted again
          lc.boil = e.boil;
          for (const [k, c] of lc.ls) if (c.boil < e.boil) lc.ls.delete(k);
          for (const T of lc.t.values()) T.ck = T.ck.map((k, i) => (T.cb[i] < e.boil ? '' : k));
        }
        if (lc.ls.size > 700) lc.ls.clear();
      },
      // a device-pixel box of the canvas for a box in css px, or null when nothing of it lies on the canvas
      devRect(e, g, x0, y0, x1, y1) {
        const d = e.dpr || 1, cw = g.canvas.width, ch = g.canvas.height;
        const a = Math.max(0, Math.floor(x0 * d)), b = Math.max(0, Math.floor(y0 * d)), c = Math.min(cw, Math.ceil(x1 * d)), f = Math.min(ch, Math.ceil(y1 * d));
        return c - a < 1 || f - b < 1 ? null : { x: a, y: b, w: c - a, h: f - b };
      },
      // fn(eX, gX) draws the layer; eX.hand is the hand of the picture (scale: the view's for a layer in the world, 1 for one in the screen)
      layer(e, g, name, key, R, fn, scale) {
        if (!R) return;
        if (this.noTile) { fn(e, g); return; } // (set from tools/acts/c12-prof.mjs, to compare the pictures with direct drawing)
        const lc = this.lcache(), m = g.getTransform();
        const base = [name, key, m.a, m.b, m.c, m.d, m.e, m.f, R.x, R.y, R.w, R.h, e.seed, e.dpr].join('|');
        let T = lc.t.get(name);
        if (!T) lc.t.set(name, T = { cv: [null, null], hd: [null, null], ck: ['', ''], cb: [-1, -1], last: 0, seen: '', bs: { boil: 0, scale: 1 }, job: null, used: 0 });
        const full = base + '|' + e.boil;
        let i = T.ck.indexOf(full);
        if (i < 0) {
          if (T.seen !== full) { T.seen = full; const eD = Object.create(e); eD.hand = this.chand(e, scale === 1 ? 'screen' : 'world'); fn(eD, g); return; }
          i = this.lbuild(e, T, base, e.boil, R, m, fn, scale, 1 - T.last);
        }
        T.last = i; T.used = lc.frame; T.job = { base, R, m, fn, scale };
        g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(T.cv[i], R.x, R.y); g.restore();
      },
      lbuild(e, T, base, boil, R, m, fn, scale, slot) {
        const cv = T.cv[slot] || (T.cv[slot] = document.createElement('canvas'));
        if (cv.width !== R.w || cv.height !== R.h) { cv.width = R.w; cv.height = R.h; }
        const tg = cv.getContext('2d');
        tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, R.w, R.h);
        tg.setTransform(m.a, m.b, m.c, m.d, m.e - R.x, m.f - R.y);
        T.bs.boil = boil; T.bs.scale = scale;
        const hd = T.hd[slot] || (T.hd[slot] = createHand(tg, () => ({ seed: e.seed, boil: T.bs.boil, scale: T.bs.scale })));
        hd.begin();
        const eT = Object.create(e); eT.hand = hd;
        fn(eT, tg);
        T.ck[slot] = base + '|' + boil; T.cb[slot] = boil;
        return slot;
      },
      // a label in the hand of the shell, kept as a small picture of its own (the same pixels: it is drawn by the same function with
      // the same seed, set at the same place in device pixels). mode 'screen': the hand at scale 1; 'world': at the view's scale.
      chand(e, mode) {
        const base = e.hand, p = Object.create(base);
        p.label = (text, x, y, o) => this.clabel(e, base, mode, text, x, y, o);
        return p;
      },
      lkey(e, s, boil) { const o = s.o; return [s.mode, s.text, o.size, o.align, o.alpha, o.color, o.angle, o.halo, o.key, e.seed, boil, s.D, s.X, s.Y].join('\u0001'); },
      clabel(e, base, mode, text, x, y, o) {
        if (this.noTile || !o || !o.key || !text) return base.label(text, x, y, o);
        const lc = this.lcache(), g = base.ctx, m = g.getTransform();
        const scale = mode === 'screen' ? 1 : e.view.scale;
        const s = { mode, text, o, X: m.a * x + m.c * y + m.e, Y: m.b * x + m.d * y + m.f, D: Math.hypot(m.a, m.b) / scale, scale };
        const key = this.lkey(e, s, e.boil);
        let c = lc.ls.get(key);
        if (!c) {
          if (!lc.seen.has(key)) { if (lc.seen.size > 900) lc.seen.clear(); lc.seen.add(key); return base.label(text, x, y, o); }
          c = this.llabel(e, s, e.boil, key);
        }
        s.c = c; lc.fl.push(s);
        g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c.cv, c.ox, c.oy); g.restore();
        const px = s.X / s.D, py = s.Y / s.D, size = o.size ?? 14, al = o.align ?? 'left';
        return { x: al === 'center' ? px - c.w / 2 : al === 'right' ? px - c.w : px, y: py - size, w: c.w, h: size * 1.3 };
      },
      llabel(e, s, boil, key) {
        const { text, o, X, Y, D } = s, size = o.size ?? 14, al = o.align ?? 'left';
        const tw = Math.ceil(Math.max(text.length * size * 0.8, textWidth(text, size) * 1.1) + 30), th = Math.ceil(size * 2.4 + 12);
        const ax = al === 'center' ? Math.floor(tw / 2) : al === 'right' ? tw - 15 : 15, ay = Math.ceil(size * 1.5) + 4;
        const ox = Math.floor(X) - Math.ceil(ax * D), oy = Math.floor(Y) - Math.ceil(ay * D);
        const cv = document.createElement('canvas');
        cv.width = Math.ceil(tw * D); cv.height = Math.ceil(th * D);
        const tg = cv.getContext('2d');
        tg.setTransform(D, 0, 0, D, -ox, -oy);
        const r = drawLabel(tg, rngFor(e.seed, o.key, 'label', boil), text, X / D, Y / D, { ...o, scale: 1 });
        const c = { cv, ox, oy, w: r.w, boil, nextOK: -1 };
        this.lcache().ls.set(key, c);
        return c;
      },
      // ahead of the boil: one layer and a few labels of the next boil's picture, from what this frame laid down
      lahead(e) {
        if (e.still || e.reduced || this.noTile || !this._lc) return;
        const lc = this._lc, nb = e.boil + 1;
        for (const T of lc.t.values()) {
          if (T.used !== lc.frame || !T.job || T.ck.includes(T.job.base + '|' + nb)) continue;
          const j = T.job;
          this.lbuild(e, T, j.base, nb, j.R, j.m, j.fn, j.scale, 1 - T.last);
          break;
        }
        let n = 0;
        for (let k = 0; k < lc.fl.length && n < 6; k++) {
          const s = lc.fl[(lc.pi + k) % lc.fl.length];
          if (s.c.nextOK === nb) continue;
          s.c.nextOK = nb;
          const key = this.lkey(e, s, nb);
          if (!lc.ls.has(key)) { this.llabel(e, s, nb, key); n++; }
        }
        lc.pi = (lc.pi + 6) % Math.max(1, lc.fl.length);
      },

      draw(g, e) {
        this.lbegin(e);
        try { this.drawNow(g, e); } finally { this.lahead(e); }
      },

      drawNow(g, e) {
        const h = e.hand, v = e.view, sc = Math.max(v.scale, 1e-3);
        const G = this.G();
        const C = this.geom(G);
        const W = G.W;
        const inv = (n) => n / sc;
        const st = 'invented';
        const Lo0 = this.layout(e.free), An = this._areaNow || Lo0.area, A0 = { x0: Math.max(e.free.x0, An.x0), x1: Math.min(e.free.x1, An.x1), y0: An.y0, y1: Math.min(e.free.y1 - 2, An.y1) };
        const wl = e.toWorld(A0.x0, A0.y0), wr = e.toWorld(A0.x1, A0.y1);
        // the picture's own area (left of the column of plans, above the strip): nothing runs under the bars or the plans
        g.save();
        g.beginPath();
        g.rect(Math.min(wl[0], wr[0]), Math.min(wl[1], wr[1]), Math.abs(wr[0] - wl[0]), Math.abs(wr[1] - wl[1]));
        g.clip();
        // along the canal the large page covers the plate with paper: the plate is not drawn under it (it would only cost frames)
        if (e.view.rungIndex === 3) {
          g.restore();
          e.screen((gg, free) => this.drawOverlay(gg, free, e, G));
          this.drawStrip(e, G);
          return;
        }
        // everything below is drawn in the bones' frame, turned and mirrored into hers
        g.save();
        g.transform(...MAT);
        const eM = Object.create(e);
        eM.toScreen = (x, y) => { const w = toW([x, y]); return e.toScreen(w[0], w[1]); };
        eM.toWorld = (sx, sy) => toM(e.toWorld(sx, sy));
        const near = smoothstep(1.0, 1.9, sc);
        const PGm = pelvisGeom();
        const shr = (p) => this.shr(p, G);

        // ---------- her body, the womb's wall, the placenta's section (one layer: they change with a wave and with the birth only), then her
        // bones from the side, cut down the middle (another: they change with the tail bone's give and the zoom only) ----------
        const RA = this.devRect(e, g, A0.x0, A0.y0, A0.x1, A0.y1);
        this.layer(e, g, 'soft', G.W + '|' + G.born, RA, (eX, gX) => {
          const hX = eX.hand, BD = this.body(G), skin = { standing: st, tag: false, weight: 1.1 };
          hX.wash([...BD.front, ...BD.seat.slice().reverse()], { key: 'her-w', color: PALETTE.apricot, washAlpha: 0.2, layers: 1, edge: false });
          hX.wash([...THIGH_UP, ...THIGH_DN.slice().reverse()], { key: 'th-w', color: PALETTE.apricot, washAlpha: 0.1, layers: 1, edge: false });
          hX.stroke(BD.front, { key: 'fr', ...skin, alpha: 0.7 });
          hX.stroke(BD.seat, { key: 'bk', ...skin, alpha: 0.7 });
          hX.stroke(THIGH_UP, { key: 'thu', ...skin, alpha: 0.6 });
          hX.stroke(THIGH_DN, { key: 'thd', ...skin, alpha: 0.5 });
          const hh = this.herHead();
          hX.stroke(hh.head.concat([hh.head[0]]), { key: 'hhd', ...skin, alpha: 0.6 });
          hX.stroke(hh.nf, { key: 'hnf', ...skin, alpha: 0.55 }); hX.stroke(hh.nb, { key: 'hnb', ...skin, alpha: 0.55 });
          // the womb: its wall (one pale wash, two thin lines), shrinking once the child is out
          const ring = wombRing(G.sq).map(shr), open = wombOpen(G.sq).map(shr), openIn = wombOpen(G.sq, WALL_T).map(shr);
          hX.wash(ring, { key: 'ut-w', color: PALETTE.rose, washAlpha: 0.16 + 0.1 * W, layers: 1, edge: false });
          hX.stroke(open, { key: 'ut', standing: st, tag: false, alpha: 0.9, weight: 0.8 });
          hX.stroke(openIn, { key: 'ut-i', standing: st, tag: false, alpha: 0.5, weight: 0.6 });
          drawPlacentaSection(eX, C.plSpec);
        }, v.scale);
        this.layer(e, g, 'bones', '' + near, RA, (eX) => drawPelvisSide(eX, G.give, 1, { near, part: 'fixed' }), v.scale);
        this.layer(e, g, 'sacrum', G.give + '|' + near, RA, (eX) => drawPelvisSide(eX, G.give, 1, { near, part: 'moving' }), v.scale);

        // ---------- the sac (the child's own tissue, in the middle plane, so in front of the hip bone beyond the cut): the waters as a very
        // pale clear wash, the membranes as one thin double line ----------
        const SG = C.sac;
        if (SG.fluidA > 0.01) h.wash(SG.fluid, { key: 'aq-w', color: PALETTE.mist, washAlpha: 0.22 * SG.fluidA, layers: 1, edge: false });
        drawMembranes(e, SG.line, { key: 'mem', standing: 'animal', closed: SG.closed, alpha: 0.8, weight: 0.55, gap: SAC_GAP, washAlpha: 0.12, color: PALETTE.mist });

        // ---------- the soft canal: the cervix (first stage: thick, then thinning; second: drawn back over the head), the vagina, the floor ----------
        h.wash(C.canal, { key: 'can-w', color: PALETTE.rose, washAlpha: 0.12, layers: 1, edge: false });
        if (SG.trick) h.wash(SG.trick, { key: 'aq-t', color: PALETTE.mist, washAlpha: 0.35 * SG.trickA, layers: 1, edge: false }); // the waters leaving, quietly
        h.stroke(C.inner.map((o) => o.l), { key: 'canl', standing: st, alpha: 0.8, weight: 0.8, tag: false });
        h.stroke(C.inner.map((o) => o.r), { key: 'canr', standing: st, alpha: 0.8, weight: 0.8, tag: false });
        // the floor of the pelvis: from behind the pubic joint and from the tail bone to the canal's walls, a hammock pressed into a funnel
        const F = G.funnel;
        const sF = lerp(470, 500, F);
        const iF = C.ss.reduce((bi, s, i) => (Math.abs(s - sF) < Math.abs(C.ss[bi] - sF) ? i : bi), 0);
        const fa = C.inner[iF].l, fb = C.inner[iF].r;
        const archP = PGm.arch, tipP = PGm.tip;
        const fl = (A, Bq, sag) => [A, [lerp(A[0], Bq[0], 0.5) + sag[0], lerp(A[1], Bq[1], 0.5) + sag[1]], Bq];
        h.contour(bandW(fl(archP, fa, [-2, 6 + 8 * F]), 4), { key: 'floorA', standing: st, tag: false, alpha: 0.7, weight: 0.7, wash: PALETTE.clay, washAlpha: 0.25, layers: 1 });
        h.contour(bandW(fl(tipP, fb, [-4, 8 + 10 * F]), 5), { key: 'floorB', standing: st, tag: false, alpha: 0.7, weight: 0.7, wash: PALETTE.clay, washAlpha: 0.25, layers: 1 });
        // the cervix lips (first stage)
        const lipA = G.full ? 0 : 1 - smoothstep(9.2, 10, G.cm);
        if (lipA > 0.02) {
          const e1 = G.tauT, d = G.cm * 10 * 0.5, Lc = lerp(30, 6, e1), P0 = pathAt(392 + 6 * e1 + 3 * W), n = [-Math.sin(P0.a), Math.cos(P0.a)], t = [Math.cos(P0.a), Math.sin(P0.a)];
          for (const sg of [-1, 1]) {
            const o = (k, l) => [P0.x + n[0] * sg * k + t[0] * l, P0.y + n[1] * sg * k + t[1] * l];
            h.contour(bandW([o(d + 34, -Lc * 0.8 - 10), o(d + 8, -Lc * 0.5), o(d + 4, Lc * 0.5)], Lc * 0.11 + 3.5), { key: 'lip' + sg, standing: st, tag: false, wash: PALETTE.clay, washAlpha: 0.25, alpha: lipA, weight: 0.8, layers: 1 });
          }
        }

        // ---------- the cord (one line from the navel to the placenta) and the child ----------
        drawCord(e, C.cord, { key: 'cord', width: 4.5, pitch: 40, weight: 0.8 });
        drawChild(e, C.B, { key: 'kid', weight: 0.95, small: sc < 0.9, near: smoothstep(1.1, 2.2, sc) });

        // ---------- the white page: what starts labour ----------
        const onset = !G.full ? 1 - smoothstep(1.2, 3, G.T) : 0;
        const onP = lean([-232, -318]);
        if (onset > 0.02) {
          h.blob(onP[0], onP[1], 78, 40, { key: 'onset', standing: 'unseen', tag: false, alpha: onset, irregular: 0.1 });
          const sp = eM.toScreen(onP[0], onP[1]);
          e.screen(() => {
            const hs = this.chand(e, 'screen');
            hs.label(tr('what starts it,'), sp[0], sp[1] - 3, { key: 'on1', size: 12, align: 'center', alpha: onset * 0.85, color: '#6c645a' });
            hs.label(tr('in women: not known'), sp[0], sp[1] + 12, { key: 'on2', size: 12, align: 'center', alpha: onset * 0.85, color: '#6c645a' });
          });
        }
        g.restore();

        // ---------- a few words, each on a thin leader; set in screen pixels, never over another word, a form, the title or the bars ----------
        const placed = [];
        placed.push(...Lo0.rects); // the words and the small plans take room: no label over them
        const toS = (poly) => poly.map((p) => eM.toScreen(p[0], p[1]));
        const forms = [C.B.head, C.B.trunk, C.B.legN.poly, C.B.armN.poly, C.B.legF.poly, C.B.armF.poly, C.B.legN.shank.poly, C.B.legF.shank.poly, C.B.legN.foot, C.B.legF.foot, PGm.sag.sac, PGm.sag.sym].map(toS);
        const inPoly = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
        const hit = (r, q) => r[0] < q[2] + 5 && r[2] > q[0] - 5 && r[1] < q[3] + 3 && r[3] > q[1] - 3;
        const onForm = (r) => forms.some((P) => [[r[0], r[1]], [r[2], r[1]], [r[0], r[3]], [r[2], r[3]], [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2]].some(([x, y]) => inPoly(x, y, P)));
        const labels = [];
        // dx, align as if her front were on the left (the bones' frame); flipped here because the picture is mirrored
        const call = (text, dx0, dy, px, py, align0, key) => {
          const dx = -dx0, align = align0 === 'left' ? 'right' : 'left';
          const s0 = eM.toScreen(px, py);
          if (!Number.isFinite(s0[0]) || !Number.isFinite(s0[1])) return; // a point of the body not defined at this moment: no word
          if (s0[0] < A0.x0 + 6 || s0[0] > A0.x1 - 6 || s0[1] < A0.y0 + 40 || s0[1] > A0.y1 - 6) return;
          const wd = Math.max(text.length * 6.4, textWidth(text, 13)) + 10, sx = align === 'left' ? 1 : -1;
          for (const [ex, nud] of [[0, 0], [0, 18], [0, -18], [0, 36], [0, -36], [50, 0], [50, 24], [50, -24], [100, 0], [-40, 30], [-40, -30]]) {
            let lx = s0[0] + dx + sx * ex, ly = s0[1] + dy + nud;
            lx = align === 'left' ? clamp(lx, A0.x0 + 4, A0.x1 - 4 - wd) : clamp(lx, A0.x0 + 4 + wd, A0.x1 - 4);
            ly = clamp(ly, A0.y0 + 40, A0.y1 - 10);
            const r = align === 'left' ? [lx - 2, ly - 13, lx + wd, ly + 5] : [lx - wd, ly - 13, lx + 2, ly + 5];
            if (placed.some((q) => hit(r, q)) || onForm(r)) continue;
            placed.push(r);
            labels.push({ text, lx, ly, s0, align, key });
            return;
          }
        };
        const mid = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        const wide = e.free.w >= 600, far = e.view.rungIndex === 0;
        const symC = mid(PGm.symTop, PGm.arch);
        const PLm = C.PG.inner[Math.round(C.PG.inner.length * 0.3)];
        let ci = C.cord[Math.round(C.cord.length * 0.6)];
        const wallF = wombWalls(G.sq, 0).front.map(shr)[6];
        const out = G.born > 0.5; // the child born: the words say what is out and what is still inside
        {
          call(out ? tr('the child, born') : tr('the child'), -70, -50, C.B.shoulder[0], C.B.shoulder[1], 'right', 'kid');
          call(tr('pubic bone'), -80, 36, symC[0] - 4, symC[1], 'right', 'pub');
          call(tr('sacrum'), 70, -26, PGm.sacPost[0] + 2, PGm.sacPost[1], 'left', 'sac');
          call(tr('tailbone (coccyx)'), 56, 40, PGm.tip[0] + 5, PGm.tip[1] + 3, 'left', 'cocc');
          call(tr('lumbar spine'), 90, -50, PGm.l4c[0] + 10, PGm.l4c[1] - 30, 'left', 'lum');
          if (wide) call(tr('the womb'), -90, -30, wallF[0], wallF[1], 'right', 'womb');
          call(out ? tr('the placenta, still inside') : tr('the placenta'), 60, 0, PLm[0] + 6, PLm[1], 'left', 'pla');
          call(tr('the cord'), -80, 20, ci[0], ci[1], 'right', 'cord');
          if (wide && !far) call(tr('hip bone (ilium)'), -80, -34, PGm.hip.out[0][0] + 6, PGm.hip.out[0][1] + 2, 'right', 'hip');
          if (wide && !far) call(tr('floor of the pelvis'), 60, 50, C.inner[iF].r[0] + 8, C.inner[iF].r[1] + 10, 'left', 'floor');
          if (wide && (G.q < 0.8 || !G.full)) call(tr('the birth canal'), -90, 50, offs(S_OUT - 30, 6)[0], offs(S_OUT - 30, 6)[1], 'right', 'canal');
          if (!G.full && lipA > 0.3) call(tr('the cervix'), -90, -36, pathAt(392).x - 30, pathAt(392).y, 'right', 'cerv');
          const SGl = C.sac;
          call(out ? tr('the sac, still inside') : SGl.tear > 0.02 ? tr('the sac (membranes), opened') : tr('the sac (membranes)'), -80, -40, SGl.frontPt[0], SGl.frontPt[1], 'right', 'sacm');
          if (SGl.fluidA > 0.5) call(tr('the waters'), 70, -40, SGl.fluidPt[0], SGl.fluidPt[1], 'left', 'aq');
          if (!G.full && SGl.fore && G.cm > 4.5 && !far) call(tr('the forewaters'), 70, 46, SGl.foreMid[0], SGl.foreMid[1], 'left', 'fore');
          if (!G.full && SGl.tear > 0.02 && SGl.drain < 1 && !far) call(tr('the waters breaking'), 70, 46, SGl.rim[1][4][0], SGl.rim[1][4][1], 'left', 'brk');
          if (wide && !far) call(tr('perineum'), -60, 50, SEAT[2][0], SEAT[2][1], 'right', 'per');
        }
        // the plane of the step the head is in: the top, the middle, the bottom of the pelvis (one thin dotted line)
        let plane = null;
        if (G.full && G.q < 0.93) {
          const planes = [[PGm.prom, PGm.symTop], [PGm.sacMid, PGm.spine], [PGm.tip, PGm.arch]];
          if (G.ph < 3) plane = planes[G.ph];
          if (wide) {
            const m0 = mid(...planes[G.ph < 3 ? G.ph : 2]);
            if (G.ph === 0) call(tr('the top of the pelvis'), -90, -60, m0[0], m0[1], 'right', 'p1');
            else if (G.ph === 1) call(tr('mid-pelvis'), 90, 60, m0[0], m0[1], 'left', 'p2');
            else if (G.ph === 2) call(tr('the pubic arch'), -90, -36, PGm.arch[0], PGm.arch[1], 'right', 'p3');
            else if (G.sub === 1) call(tr('the shoulders, turning inside'), -80, -40, C.B.shoulder[0], C.B.shoulder[1], 'right', 'p4');
            else if (G.sub === 2) { // the two shoulders, the one nearer the pubic joint is the front one
              const sA = C.B.at(150, 46), sB = C.B.at(150, -46), dA = Math.hypot(sA[0] - PGm.arch[0], sA[1] - PGm.arch[1]), dB = Math.hypot(sB[0] - PGm.arch[0], sB[1] - PGm.arch[1]);
              const [fS, bS] = dA < dB ? [sA, sB] : [sB, sA];
              call(tr('front shoulder'), -80, -40, fS[0], fS[1], 'right', 'p4');
              call(tr('back shoulder'), 70, 40, bS[0], bS[1], 'left', 'p5');
            }
          }
        }
        if (plane) { g.save(); g.transform(...MAT); h.stroke(plane, { key: 'plane' + G.ph, standing: st, alpha: 0.6, weight: 0.9, tag: false, smooth: false }); g.restore(); }
        const hw = this.chand(e, 'world');
        for (const L of labels) {
          const wp = e.toWorld(L.lx + (L.align === 'left' ? -3 : 3), L.ly - 4), wa = e.toWorld(L.s0[0], L.s0[1]);
          h.stroke([wp, wa], { key: 'ld.' + L.key, standing: st, alpha: 0.5, weight: 0.6, tag: false, smooth: false });
          const wt = e.toWorld(L.lx, L.ly);
          hw.label(L.text, wt[0], wt[1], { key: 'w.' + L.key, size: 13, align: L.align, alpha: 0.9 });
        }
        g.restore();

        // ---------- the screen overlays ----------
        e.screen((gg, free) => this.drawOverlay(gg, free, e, G));

        // ---------- the strip ----------
        this.drawStrip(e, G);
      },

      // her head and neck, as chapter 13 draws them (a line, no face), in the bones' frame
      herHead() {
        if (this._hh) return this._hh;
        const hc = [C13.O[0] - 62, C13.O[1] - 168];
        const HW = (p) => [hc[0] + p[0], hc[1] + p[1]];
        const head = C13.HEAD.map((p) => toM(HW(p)));
        const nf = [HW([40, 80]), HW([60, 130]), W13(-40, 30)].map(toM), nb = [HW([-50, 78]), HW([-50, 140]), W13(-40, -50)].map(toM);
        this._hh = { head, nf, nb };
        return this._hh;
      },

      drawOverlay(gg, free, e, G) {
        const Lo = this.layout(free);
        const P = Lo.panels, N = Lo.narrow;
        const box = (x0, y0, x1, y1) => this.devRect(e, gg, x0, y0, x1, y1);
        // --- the small plans: insets in a free corner of the picture, beside it, or (on a phone) one at a time; each a layer of its own
        // (they hold still while the state they are drawn from holds still)
        for (const p of P) {
          const R = box(p.x - 24, p.y - 24, p.x + p.w + 24, p.y + p.h + 24), pk = [p.id, p.x, p.y, p.w, p.h, p.kind, N].join('|');
          if (p.id === 'chart') { const A = 1 - smoothstep(2.2, 4.2, G.T); this.layer(e, gg, 'chart', pk + '|' + A, R, (eX) => this.drawChart(eX.hand, p.x, p.y, A, N), 1); }
          else if (p.id === 'plan') { const PS = this.planState(G); this.layer(e, gg, 'plan', pk + '|' + G.full + '|' + G.ph + '|' + JSON.stringify(PS), R, (eX) => this.drawPlan(eX.hand, p, G, N, eX), 1); }
          else if (p.id === 'ruler') this.layer(e, gg, 'ruler', pk, R, (eX) => this.drawRuler(eX.hand, p.x, p.y, N, p.w), 1);
          else if (p.id === 'gauge') this.layer(e, gg, 'gauge', pk + '|' + G.W, R, (eX) => this.drawGauge(eX.hand, p.x, p.y, G, N), 1);
        }
        if (e.view.rungIndex === 3) {
          const a = Lo.area, R = box(a.x0 - 24, a.y0 - 24, a.x1 + 24, a.y1 + 24);
          this.layer(e, gg, 'page', [Lo.id, G.full, G.ph, JSON.stringify(this.planState(G))].join('|'), R, (eX, g2) => this.drawCanalPage(g2, eX, Lo, G, P), 1);
        }
        const tx = Lo.mode === 's' ? [Lo.col.x - 24, free.y0, free.x1, free.y1] : [free.x0, free.y0, free.x1, Lo.area.y0 + 8];
        this.layer(e, gg, 'texts', [Lo.id, G.full, G.ph].join('|'), box(...tx), (eX, g2) => this.drawTexts(g2, eX, Lo, G), 1);
      },

      // lines of a text no wider than w px at this size, in the plain hand or the crayon; English keeps its old measure of `chars`
      // characters a line (src/draw/measure.js)
      wrapWords(text, w, size, chars, hand) { return wrapText(text, w, size, { chars, hand }); },

      // ------------------------------------------------------------ the school's four steps: marks, words, places
      // where the block with the name of the step stands, and (layer of voices on) where its reading stands; in screen px
      phaseLayout(e, free, Lo) { return Lo.blk ? { blk: Lo.blk, read: Lo.read } : null; },

      measure(text, size) {
        if (!this.mctx) this.mctx = document.createElement('canvas').getContext('2d');
        this.mctx.font = `${size}px ${CRAYON_FONT}`; // i18n-skip
        return this.mctx.measureText(text).width;
      },
      // handwriting in crayon, written once per (text, size) and kept: draw stays a function of the state
      crayonImg(e, key, text, size) {
        const dpr = e.dpr || 1;
        const k = key + '|' + text + '|' + size + '|' + dpr;
        let c = this.cc.get(k);
        if (!c) {
          if (this.cc.size > 80) this.cc.clear();
          const o = { size, lh: size * 1.25, w: Math.ceil(this.measure(text, size)) + 6, h: Math.ceil(size * 1.5), dpr, color: PALETTE.layer };
          c = { cv: crayonTextCanvas(rngFor(e.seed, 'c12', key), [text], o), w: o.w, h: o.h };
          this.cc.set(k, c);
        }
        return c;
      },
      crayonAt(g, e, key, text, x, y, size, alpha, align) {
        const c = this.crayonImg(e, key, text, size);
        const x0 = align === 'center' ? x - c.w / 2 : align === 'right' ? x - c.w : x;
        g.save();
        g.globalAlpha = alpha;
        g.drawImage(c.cv, x0, y, c.w, c.h);
        g.restore();
        return { x: x0, y, w: c.w, h: c.h };
      },
      // the words of this moment, where the layout put them: the school's step (crayon), what happens now (plain), the reading (crayon)
      drawTexts(g, e, Lo, G) {
        const h = e.hand, T = Lo.text;
        if (T.title && T.title.plain) { // the first stage: its own title, in the plain hand
          const t = T.title;
          (t.lines || [t.name]).forEach((ln, i) => h.label(ln, t.x, t.y + t.size - 1 + i * t.lh, { key: i ? 'b0.' + i : 'b0', size: t.size, alpha: 0.95 }));
        } else if (T.title) {
          const t = T.title;
          if (t.small0) this.crayonAt(g, e, 'b1', t.small0.text, t.small0.x, t.small0.y, t.small0.size, 0.9, 'left');
          const nm = this.crayonAt(g, e, 'b2.' + t.n + '.' + t.size, t.name, t.x, t.y, t.size, 1, 'left');
          h.stroke([[t.x + 2, t.y + nm.h + 1], [t.x + nm.w * 0.9, t.y + nm.h + 2.5]], { key: 'b3', standing: 'lineage', weight: 0.3, alpha: 0.8, tag: false, smooth: false });
          if (t.own) this.crayonAt(g, e, 'b4.' + t.n + Lo.mode, t.own.text, t.own.x, t.own.y, t.own.size, 0.9, 'left');
          if (t.now) h.label(t.now.text, t.now.x, t.now.y, { key: 'b5', size: t.now.size, alpha: 0.85 });
        }
        T.cap.lines.forEach((ln, i) => h.label(ln, T.cap.x, T.cap.y + i * T.cap.lh, { key: 'cap' + (G.full ? 2 : 1) + '.' + i, size: T.cap.size, alpha: 0.9 }));
        const r = Lo.read;
        if (r) r.lines.forEach((ln, i) => this.crayonAt(g, e, 'rd' + G.ph + '.' + i + Lo.mode, ln, r.x, r.y + i * r.lh, r.size, 0.95, 'left'));
      },
      // the four steps on the line (in the second stage's part of it): a crayon tick at each beginning, the names between where all of
      // them fit, else the numbers alone, the current one larger (always the numbers on a phone)
      drawPhaseStrip(e, G, L, nr) {
        e.screen((g) => {
          const h = e.hand, cur = G.ph, X = (i) => L.xOf(xOfQs(PH_Q[i]));
          for (let i = 0; i < 5; i++) {
            const x = X(i);
            h.stroke([[x, L.y - 9], [x + 1.5, L.y + 9]], { key: 'pm' + i, standing: 'lineage', weight: 0.6, alpha: i === cur || i === cur + 1 ? 0.95 : 0.55, tag: false, smooth: false });
          }
          const fk = nr + '|' + Math.round(L.x0) + '|' + Math.round(L.x1);
          if (this._fitsK !== fk) { this._fitsK = fk; this._fits = !nr && [0, 1, 2, 3].every((i) => this.measure((i + 1) + '  ' + PHASES[i].name, 13) + 10 < X(i + 1) - X(i)); } // all names, or all numbers
          const fits = this._fits;
          for (let i = 0; i < 4; i++) {
            const xa = X(i), xb = X(i + 1);
            const on = i === cur;
            const long = (i + 1) + '  ' + PHASES[i].name;
            const t = fits ? long : String(i + 1);
            const w = this.crayonAt(g, e, 'pn' + i + (fits ? 'l' : 's'), t, (xa + xb) / 2, L.y + (nr && on ? 6 : 8), fits ? 13 : on ? 19 : 14, on ? 1 : 0.6, 'center');
            if (on && fits) h.stroke([[w.x + 1, L.y + 8 + w.h - 1], [w.x + w.w - 2, L.y + 8 + w.h - 0.5]], { key: 'pu' + i, standing: 'lineage', weight: 0.25, alpha: 0.8, tag: false, smooth: false });
          }
        });
      },

      // WHERE THINGS STAND (screen px); the plate, her body with the child, is the largest thing in the picture's area. Three ways:
      //   side   (a wide screen, rungs "Her body" and "The cord" in the opening and in the first three steps, where the plate is tall):
      //          the plate at the left as tall as the area, a column at its right with the step's name, the small plans, the line of
      //          what happens now and (layer of voices on) the school's reading;
      //   top    (a wide screen otherwise, where the plate is wide): the step's name, what happens now and the reading in a band over the
      //          whole width, the ruler at the band's right end, the small plan as an inset in the corner of the plate that lies furthest
      //          from the child's way and the bones;
      //   narrow (a phone): the step's name and one line of what happens over the plate, one small plan at a time as an inset in such a
      //          corner; the rest is in the cards.
      layout(free) {
        const G = this.G(), e = this.e;
        const voices = !!(e.regions && e.regions.voices), rung = e.view ? e.view.rungIndex : 0;
        const narrow = free.w < 600;
        const cap = this.caption(G), sub = G.full && G.ph === 3 && G.sub >= 0 ? SUB[G.sub] : null;
        const onPage = rung === 3;
        const mode = narrow ? 'n' : (rung === 0 || rung === 2) && !(G.full && G.ph === 3) ? 's' : 't';
        const want = onPage ? (narrow ? ['gauge'] : G.full ? ['ruler'] : []) : G.full ? (G.q >= 0.94 ? (narrow ? ['ruler'] : ['ruler', 'gauge']) : ['plan', 'ruler', 'gauge']) : G.T < 4.2 ? ['chart', 'gauge'] : ['gauge'];
        const fitK = this._fitKey || '';
        const key = [free.x0, free.y0, free.x1, free.y1, mode, G.stage, G.pre, G.ph, G.sub, cap, voices, rung, this.panelIx, want.join(), e.width, e.height, fitK].join('|');
        if (this._loKey === key) return this._lo;
        const ph = G.full ? PHASES[G.ph] : null;
        const ch = (n) => Math.ceil(n * 1.5); // the height of a crayon line of this size
        let Lo;
        if (mode === 's') {
          const cw = Math.min(300, Math.max(270, Math.round(free.w * 0.36))), cx = free.x1 - 8 - cw;
          const area = { x0: free.x0 + 8, x1: cx - 14, y0: free.y0 + 4, y1: free.y1 - 4 };
          const y0 = free.y0 + 8, avail = free.y1 - 4 - y0;
          let title = null, blk = null, y = y0;
          if (G.full) {
            title = { n: ph.n, name: ph.name, x: cx, y: y0 + 17, size: 21, small0: { text: tr('step {n} of the school’s four', { n: ph.n }), x: cx, y: y0, size: 12 }, own: { text: ph.own, x: cx, y: y0 + 21 + ch(21), size: 12.5 }, now: sub ? { text: tr('now: {name}', { name: sub.low }), x: cx + 2, y: y0 + 21 + ch(21) + ch(12.5) + 10, size: 12.5 } : null };
            blk = { x: cx, y: y0, w: cw, h: 80 };
            y = y0 + 92;
          } else { // the first stage: its own title, in the plain hand
            const name = this.openTitle(G), tl = this.wrapWords(name, cw, 19), more = (tl.length - 1) * 23; // (a long title takes a second line)
            title = { plain: true, name, lines: tl, lh: 23, x: cx, y: y0, size: 19 };
            blk = { x: cx, y: y0, w: cw, h: 28 + more };
            y = y0 + 38 + more;
          }
          const compact = avail - (y - y0) < 395;
          const H = compact ? { chart: 128, plan: 176, ruler: 62, gauge: 50 } : { chart: 132, plan: 190, ruler: 72, gauge: 58 };
          if (cw < 300) H.plan = 170; // a narrower column: the plan drawn smaller (kind 'side')
          H.ruler += this.rulerLines(cw).extra; // (a heading that takes two lines)
          const room = avail - (y - y0) - (G.full ? 72 + (voices ? 72 : 0) : 60);
          const w2 = want.slice(), sum = () => w2.reduce((a, id) => a + H[id] + (compact ? 6 : 16), 0);
          for (const id of ['gauge', 'ruler']) if (sum() > room && w2.length > 1 && w2.includes(id)) w2.splice(w2.indexOf(id), 1);
          let lines = this.wrapWords(cap, cw, 14, Math.floor(cw / 7.9)), csz = 14, clh = 17;
          const rLines = voices && G.full ? this.wrapWords(ph.reading, cw, 12.5, Math.floor(cw / 6), 'crayon') : null;
          // (words longer than the room kept for them, as in a longer language: the gauge, then the ruler give way)
          // (and if they still do not fit, what happens now is written a size smaller, 13 px)
          const words = () => 16 + (lines.length - 1) * clh + (rLines ? 4 + rLines.length * 17 : 0);
          for (const id of ['gauge', 'ruler']) if (sum() + words() > avail - (y - y0) && w2.length > 1 && w2.includes(id)) w2.splice(w2.indexOf(id), 1);
          if (sum() + words() > avail - (y - y0)) { csz = 13; clh = 16; lines = this.wrapWords(cap, cw, csz, Math.floor(cw / 7.3)); }
          const panels = [];
          for (const id of w2) { panels.push({ id, x: cx, y, w: cw, h: H[id], kind: cw < 300 ? 'side' : compact ? 'compact' : 'full' }); y += H[id] + (compact ? 6 : 16); }
          const cy = y + (panels.length ? (compact ? 12 : 4) : 10); // (compact: clear of the gauge's words, which reach the foot of its box)
          const capT = { lines, x: cx, y: cy, size: csz, lh: clh, w: cw };
          const read = rLines ? { x: cx, y: cy + lines.length * clh + 4, w: cw, lines: rLines, size: 12.5, lh: 17 } : null;
          Lo = { area, panels, blk, read, text: { title, cap: capT }, col: { x: cx, y: y0, w: cw, avail } };
        } else {
          // the band over the plate (top) or over the picture (narrow)
          const hx = free.x0 + 8, rulerOn = mode === 't' && want.includes('ruler'), rw = 280;
          // (in the opening the band is as narrow as it will be beside the ruler of the second stage, so that its height carries over)
          const hw = free.x1 - 8 - hx - (rulerOn || (mode === 't' && !G.full) ? rw + 16 : 0);
          const bandOf = (Gx) => {
            const phx = Gx.full ? PHASES[Gx.ph] : null, subx = Gx.full && Gx.ph === 3 && Gx.sub >= 0 ? SUB[Gx.sub] : null, capx = this.caption(Gx);
            let y = free.y0 + (narrow ? 2 : 4), title = null, blk = null;
            if (Gx.full) {
              const size = narrow ? 17 : 19, nmW = this.measure(phx.name, size) + 6;
              const ownT = narrow ? null : tr('step {n} of the school’s four  ·  {own}', { n: phx.n, own: phx.own }), ownW = ownT ? this.measure(ownT, 12) + 6 : 0;
              const same = ownT && nmW + 16 + ownW <= hw;
              title = { n: phx.n, name: phx.name, x: hx, y, size, small0: null, own: ownT ? { text: ownT, x: same ? hx + nmW + 16 : hx, y: same ? y + 8 : y + ch(size) + 4, size: 12 } : null, now: null };
              const th = ch(size) + (ownT && !same ? ch(12) + 4 : 0) + 4;
              blk = { x: hx, y, w: same ? nmW + 16 + ownW : Math.max(nmW, ownW), h: th };
              y += th;
            } else { // the first stage: its own title, in the plain hand
              const size = narrow ? 16 : 19, name = this.openTitle(Gx), tl = this.wrapWords(name, hw, size), lh = Math.round(size * 1.2);
              title = { plain: true, name, lines: tl, lh, x: hx, y, size };
              const th = ch(size) + 4 + (tl.length - 1) * lh;
              blk = { x: hx, y, w: Math.max(...tl.map((t) => Math.max(t.length * size * 0.5, textWidth(t, size)))) + 8, h: th };
              y += th;
            }
            let lines, size, lh;
            if (narrow) { const txt = subx ? tr('now: {name}. {cap}', { name: subx.low, cap: capx }) : capx; let all = this.wrapWords(txt, hw, 11.5, Math.floor(hw / 6.1)); if (all.length > 2) all = this.wrapWords(txt, hw - textWidth(' …', 11.5), 11.5, Math.floor(hw / 6.1)); lines = all.slice(0, 2); if (all.length > 2) lines[1] += ' …'; size = 11.5; lh = 14; } // the rest in the card
            else { lines = this.wrapWords(subx ? tr('{name}. {cap}', { name: subx.name, cap: capx }) : capx, hw, 13.5, Math.floor(hw / 6.9)); size = 13.5; lh = 17; }
            const capT = { lines, x: hx, y: y + size - 2, size, lh, w: hw };
            y += lines.length * lh + 2;
            let read = null;
            if (voices && Gx.full) {
              read = narrow ? { x: hx, y: y + 1, w: hw, lines: this.wrapWords(tr('a school’s reading of this step: hold the name'), hw, 11, 0, 'crayon'), size: 11, lh: 14 } : { x: hx, y: y + 2, w: hw, lines: this.wrapWords(phx.reading, hw, 12.5, Math.floor(hw / 6.1), 'crayon'), size: 12.5, lh: 16 };
              y += read.lines.length * read.lh + 4;
            }
            return { title, blk, capT, read, y };
          };
          const Bd = bandOf(G);
          // through the opening the band keeps the room the first step will need, so that the plate does not move where the two stages meet
          const yEnd = G.full ? Bd.y : Math.max(Bd.y, bandOf(this.G({ x: X_FULL })).y);
          const rx = mode === 't' ? this.rulerLines(rw).extra : 0; // (the ruler's heading in two lines)
          const top = Math.max(yEnd - free.y0 + 4, rulerOn || (mode === 't' && !G.full) ? 72 + rx : 0);
          const area = narrow ? { x0: free.x0 + 4, x1: free.x1 - 4, y0: free.y0 + top, y1: free.y1 - 4 } : { x0: free.x0 + 8, x1: free.x1 - 8, y0: free.y0 + top, y1: free.y1 - 4 };
          const panels = [];
          if (rulerOn) panels.push({ id: 'ruler', x: free.x1 - 8 - rw, y: free.y0 + 6, w: rw, h: 62 + rx, kind: 'full' });
          // the insets: the plan (or the chart) and the gauge, stacked in the freest corner of the plate
          const ins = narrow ? (want.length ? [want[this.panelIx % want.length]] : []) : want.filter((id) => id !== 'ruler' && (id !== 'gauge' || want.length === 1 || !G.full));
          const dims = narrow ? { chart: [150, 78], plan: [200, 84], ruler: [200, 74], gauge: [190, 52] } : { chart: [250, 128], plan: [262, 152], gauge: [230, 52] };
          if (ins.length) {
            const wI = Math.max(...ins.map((id) => dims[id][0])), hI = ins.reduce((a, id) => a + dims[id][1] + 6, -6);
            let c = this.freeCorner(area, wI, hI, G, rung, mode);
            if (narrow && c.kid > 0) { c = { x: area.x0 + 4, y: area.y0 + 2 }; area.y0 += hI + 6; } // no free corner on a phone: the plan over the picture
            let yy = c.y;
            for (const id of ins) { panels.push({ id, x: c.x, y: yy, w: dims[id][0], h: dims[id][1], kind: narrow ? 'narrow' : 'inset' }); yy += dims[id][1] + 6; }
          }
          Lo = { area, panels, blk: Bd.blk, read: Bd.read, text: { title: Bd.title, cap: Bd.capT }, col: { x: area.x1, y: area.y0, w: 0, avail: 0 } };
        }
        Lo.narrow = narrow; Lo.mode = mode;
        // what words and plans cover: the labels on the plate keep off it
        const T = Lo.text, R = [];
        if (Lo.blk) R.push([Lo.blk.x - 6, Lo.blk.y - 4, Lo.blk.x + Lo.blk.w + 4, Lo.blk.y + Lo.blk.h + 4]);
        if (T.cap.lines.length) R.push([T.cap.x - 6, T.cap.y - T.cap.size - 2, T.cap.x + Math.min(T.cap.w, Math.max(...T.cap.lines.map((l) => Math.max(l.length * T.cap.size * 0.52, textWidth(l, T.cap.size))))) + 6, T.cap.y + (T.cap.lines.length - 1) * T.cap.lh + 6]);
        if (Lo.read) R.push([Lo.read.x - 6, Lo.read.y - 2, Lo.read.x + Lo.read.w, Lo.read.y + Lo.read.lines.length * Lo.read.lh + 4]);
        for (const p of Lo.panels) R.push([p.x - 6, p.y - 4, p.x + p.w + 4, p.y + p.h + 4]);
        Lo.rects = R;
        Lo.id = this._loN = (this._loN || 0) + 1;
        this._loKey = key; this._lo = Lo;
        return Lo;
      },

      // the plans of this moment and their places: [{id, x, y, w, h, kind}] in screen px (see layout)
      panels(Lo) { return Lo.panels; },

      // the corner of the plate's area (a box w x h) that lies furthest from the child, the way it goes in this step and the bones; chosen
      // once per step and moment (and rung and screen), so that an inset never jumps while the course runs
      freeCorner(A, w, h, G, rung, mode) {
        const k = [A.x0, A.y0, A.x1, A.y1, w, h, G.stage, G.pre ? 1 : 0, G.ph, G.sub, rung, mode, G.full ? 0 : Math.floor(G.T / 2.5)].map((v) => (typeof v === 'number' ? Math.round(v) : v)).join('|');
        this._corners = this._corners || new Map();
        if (this._corners.has(k)) return this._corners.get(k);
        const f = this._fit && this._fit[rung];
        const m = 6, C = [{ x: A.x0 + m, y: A.y1 - m - h }, { x: A.x0 + m, y: A.y0 + m }, { x: A.x1 - m - w, y: A.y1 - m - h }, { x: A.x1 - m - w, y: A.y0 + m }];
        if (!f || !G.full) return C[0]; // in the first stage the corner in front of her lower belly is free
        const toS = (p) => { const q = toW(p); return [f.acx + (q[0] - f.bx) * f.sc, f.acy + (q[1] - f.by) * f.sc]; };
        // what must stay in view, as weighted points on the screen: the child over the whole of this step or moment (its beginning,
        // middle and end; the head most), the way ahead of the head, and the cut bones
        const span = !G.full ? [0, 0] : G.ph < 3 ? [PH_Q[G.ph], PH_Q[G.ph + 1]] : [qOf(SUB[Math.max(0, G.sub)].u0), qOf(G.sub + 1 < SUB.length ? SUB[G.sub + 1].u0 : U_END)];
        const pts = [];
        const add = (P, wt) => { for (const p of P) pts.push([...toS(p), wt]); };
        for (const t of [0, 0.5, 1]) {
          const Gk = G.full ? this.G({ x: xOfQs(lerp(span[0], span[1], t)) }) : G, B = this.geom(Gk).B;
          add(B.head, 4); add(B.trunk, 2); add([...B.legN.poly, ...B.legF.poly, ...B.legN.foot, ...B.armN.poly], 1);
          if (G.full && Gk.q < 0.958) { const way = []; for (let ds = 0; ds <= 160; ds += 8) way.push(offs(Gk.sC + ds, 0)); add(way, 4); }
        }
        const PGm = pelvisGeom();
        add([...PGm.sag.sac, ...PGm.sag.sym], 0.5);
        let best = C[0], bs = 1e18;
        C.forEach((c, i) => {
          let kid = 0, sc = i * 0.01;
          for (const [x, y, wt] of pts) if (x > c.x - 4 && x < c.x + w + 4 && y > c.y - 4 && y < c.y + h + 4) { sc += wt; if (wt > 1) kid += wt; }
          if (sc < bs) { bs = sc; best = { ...c, kid }; }
        });
        if (this._corners.size > 60) this._corners.clear();
        this._corners.set(k, best);
        return best;
      },

      // the picture's rungs, fitted to the area the shell leaves: each rung shows a box of her picture (world mm, chapter 13's frame)
      updateRungs(e) { this.fitRungs(e); },
      wbox(pts) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of pts) { const w = toW(p); x0 = Math.min(x0, w[0]); x1 = Math.max(x1, w[0]); y0 = Math.min(y0, w[1]); y1 = Math.max(y1, w[1]); } return [x0, x1, y0, y1]; },
      fitRungs(e) {
        const f = e.free;
        if (!f || !f.w) return;
        if (!this._boxes) {
          const P = pelvisGeom(), Cb = this.geom(this.G({ x: 1 }));
          const womb = wombPoly(1), pel = [...P.hip.out, ...P.sag.sac, ...P.sag.sym, ...P.up[3].body];
          this._boxes = {
            body: this.wbox([...womb, ...pel, ...SEAT.slice(0, 9), ...MONS, [-140, -40]]).map((v, i) => v + [-20, 20, -20, 20][i]),
            pelvis: this.wbox(pel).map((v, i) => v + [-14, 14, -10, 16][i]),
            head: (() => { const Ch = this.geom(this.G({ x: xOfU(0.78) })); return this.wbox([...pel, ...Ch.B.head, ...Ch.B.trunk]).map((v, i) => v + [-16, 16, -16, 16][i]); })(),
            born: this.wbox([...pel, ...Cb.B.head, ...Cb.B.trunk, ...Cb.B.legN.poly, ...Cb.B.legF.poly, ...Cb.B.legN.shank.poly, ...Cb.B.legF.shank.poly, ...Cb.B.legN.foot, ...Cb.B.legF.foot]).map((v, i) => v + [-16, 16, -16, 16][i]),
            cord: this.wbox([...womb.filter((p) => p[1] < -60), ...P.hip.out]).map((v, i) => v + [-10, 10, -10, 10][i]),
          };
          // the last picture: the child born and her lower body round it, the womb drawn in, the cord between
          this._boxes.end = this.wbox([...pel, ...womb.map((p) => this.shr(p, { born: 1 })), ...MONS, ...SEAT.slice(0, 9), ...Cb.B.head, ...Cb.B.trunk, ...Cb.B.legN.foot, ...Cb.B.legF.foot]).map((v, i) => v + [-20, 20, -20, 20][i]);
        }
        const BX = this._boxes;
        const q = this.x >= X_FULL ? uOf(qsOfX(this.x)) : 0;
        const kBorn = smoothstep(0.74, 0.93, q);
        const mix = (A1, B1, t) => A1.map((v, i) => lerp(v, B1[i], t));
        // the closer rung follows the head: the pelvis while it is in the bones (the whole opening and the first steps), then the pelvis
        // and the born child
        const r1 = mix(mix(mix(BX.pelvis, BX.head, smoothstep(0.64, 0.76, q)), BX.born, smoothstep(0.85, 0.94, q)), BX.end, smoothstep(0.945, U_END, q)); // and, as the feet come out, wide enough for her too
        const r0 = mix(mix(BX.body, [Math.min(BX.body[0], BX.born[0]), Math.max(BX.body[1], BX.born[1]), BX.body[2], Math.max(BX.body[3], BX.born[3])], kBorn), BX.end, smoothstep(0.945, U_END, q));
        const boxes = [r0, r1, BX.cord, BX.pelvis];
        let A = this.layout(f).area;
        // a very short free area (a phone with a card open, a long title in a longer language) can leave the plate no height at
        // all: then the plate takes the whole free area rather than a negative one (which made the view NaN)
        if (!(A.x1 - A.x0 > 20 && A.y1 - A.y0 > 20)) A = { x0: f.x0, x1: f.x1, y0: f.y0, y1: f.y1 };
        const aw = A.x1 - A.x0, ah = A.y1 - A.y0;
        this._areaNow = A;
        const vcx = e.view.cx ?? f.cx, vcy = e.view.cy ?? f.cy, fit = [];
        boxes.forEach(([x0, x1, y0, y1], i) => {
          const sc = Math.min(aw / (x1 - x0), ah / (y1 - y0));
          const r = SCENE.rungs[i];
          r.span = Math.min(f.w, f.h) / sc;
          const acx = (A.x0 + A.x1) / 2, acy = (A.y0 + A.y1) / 2;
          r.x = (x0 + x1) / 2 - (acx - vcx) / sc;
          r.y = (y0 + y1) / 2 - (acy - vcy) / sc;
          fit.push({ bx: (x0 + x1) / 2, by: (y0 + y1) / 2, sc, acx, acy });
        });
        this._fit = fit; this._fitKey = '1';
      },

      // the title of the first stage (plain hand; the school's steps belong to the second)
      openTitle(G) { return G.pre ? tr('Labor begins: the first waves') : tr('First stage: the opening'); },

      caption(G) {
        if (G.pre) return G.x < X_ADM * 0.5 ? tr('The first waves, far apart and short at first (drawn by us). Nobody knows what starts labor in women.') : tr('The waves come closer. How long this lasts before admission is not measured; the hours are counted from admission.');
        if (!G.full) {
          const n = Math.floor(G.cm + 1e-6), at = CM_H.find((r) => r[1] === n);
          if (G.T < 0.05) return tr('On admission: the opening 2 to 2.5 cm (measured). From here the hours are counted.');
          if (G.T >= T_FULL - 0.01) return tr('Fully open, 10 cm. In the US records half of first labors had gotten here 8.4 hours after admission, one in twenty only after 20. The sac has opened.');
          if (G.rup > 0) return tr('The sac opens and the waters drain away. It is drawn near full opening; when it happens varies widely.');
          if (n < 3 || !at) return tr('The opening, about 2 to 3 cm. Its shape is drawn by us.');
          {
            const hrs = fmtNum(at[0], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
            return n === 6 ? tr('About {n} cm: half of first labors had reached {n} cm {hrs} hours after admission (US records). The shape is drawn by us. Active labor often began only here or later.', { n, hrs })
              : tr('About {n} cm: half of first labors had reached {n} cm {hrs} hours after admission (US records). The shape is drawn by us.', { n, hrs });
          }
        }
        const q = G.q;
        if (q < 0.1) return tr('The head at the top of the pelvis, chin on the chest, the back of it toward her left front.');
        if (q < 0.2) return tr('It comes down past the promontory, the back of the head still toward her left front.');
        if (q < 0.4) return tr('Going down, the head turns; the back of it comes round toward her front.');
        if (q < 0.5) return tr('Low in the pelvis: the back of the head to her front, the face to her sacrum; the shoulders still slanted.');
        if (q < 0.66) return tr('The floor of the pelvis stretches into a funnel; the tailbone gives way.');
        if (q < 0.7) return tr('The back of the head reaches the lower edge of the pubic joint; the head begins to tip back.');
        if (q < 0.76) return tr('Under the pubic arch the head tips back: crown, forehead, face, chin come out.');
        if (G.end) return tr('Born: the child lies out of her, whole, the cord running back into her to the placenta. The placenta and the sac are still inside.');
        return ({
          head: tr('The head is born, face toward her back; the shoulders are still inside.'),
          turn: tr('The head turns back to the side it first lay, then on with the shoulders as they turn inside.'),
          shoulders: tr('The front shoulder comes under the pubic arch, then the back one over the perineum.'),
          body: tr('The body follows, bending up round the pubic joint; the cord comes with the belly.'),
          feet: tr('The hips, the legs, the feet last: the child is born, out of her, the cord running back into her.'),
        })[SUB[Math.max(0, G.sub)].id];
      },

      drawChart(h, x0, y, A, narrow) {
        const data = [['≤31', 2.4], ['32–36', 5.3], ['37', 5.1], ['38', 12.1], ['39', 25.4], ['40', 32.5], ['41', 16.2], ['42+', 0.9]];
        const bw = narrow ? 10 : 24, H = narrow ? 40 : 52;
        const mx = 32.5;
        if (narrow) {
          h.label(tr('Weeks in which labor'), x0, y + 9, { key: 'ch0', size: 10, alpha: 0.85 * A });
          h.label(tr('began by itself, England'), x0, y + 20, { key: 'ch1', size: 10, alpha: 0.85 * A });
        } else {
          h.label(tr('Weeks in which labor began by itself'), x0, y + 10, { key: 'ch0', size: 12, alpha: 0.85 * A });
          h.label(tr('England 2019–20, registry'), x0, y + 23, { key: 'ch1', size: 11, alpha: 0.7 * A });
        }
        const base = y + (narrow ? 38 : 62) + H;
        data.forEach(([lab, val], i) => {
          const x = x0 + i * (bw + (narrow ? 2 : 3)), hh = (val / mx) * H;
          h.contour([[x, base], [x + bw, base], [x + bw, base - hh], [x, base - hh]], { key: 'bar' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.5, alpha: A, weight: 0.9 });
          if (!narrow || i >= 2) h.label(lab, x + bw / 2, base + 12, { key: 'bl' + i, size: narrow ? 8.5 : 9.5, align: 'center', alpha: 0.75 * A });
        });
        const xd = x0 + 5 * (bw + (narrow ? 2 : 3));
        h.stroke([[xd, base - H - 8], [xd, base + 3]], { key: 'due', standing: 'woman', alpha: 0.8 * A, weight: 1, smooth: false });
        h.label(narrow ? tr('due date') : tr('the calculated date'), xd + 3, base - H - 5, { key: 'duel', size: narrow ? 9.5 : 10.5, alpha: 0.85 * A });
        h.label(tr('(40 weeks, 0 days)'), xd + 2, base - H - 0.1, { key: 'dued', size: 9.5, alpha: 0.0 });
      },

      // the state of the view along the canal at this moment (all angles ours; the two measured ones are named on the card)
      planState(G) {
        const q = G.q, lv = 2 * smoothstep(0.02, 0.62, q);
        const born = q > 0.76;
        // after the head: the head (below the outlet, lighter), the shoulders turning in the outlet and passing it, the front one first
        // (Sills: the front shoulder, then the other), then the trunk's oval, then nothing: the child is out. The angles are ours.
        const front = 1 - smoothstep(0.862, 0.88, q), back = 1 - smoothstep(0.888, 0.905, q);
        return {
          lv, ang: -G.head, born, sub: G.sub,
          o: born ? { shoulders: -G.shoulders, shA: smoothstep(0.76, 0.8, q) * back, shEnds: [front, back], born: smoothstep(0.85, 0.9, q), headA: lerp(1, 0.7, smoothstep(0.76, 0.79, q)) * (1 - smoothstep(0.9, 0.93, q)), body: Math.sin(Math.PI * clamp01((q - 0.885) / 0.06)), mold: G.mold }
            : { mold: G.mold, shoulders: q > 0.5 ? -G.shoulders : null, shA: 0.5 * smoothstep(0.5, 0.6, q) },
        };
      },
      planLines(G, PS) {
        const lv = PS.lv;
        const lvName = lv < 0.7 ? tr('top of the pelvis') : lv < 1.5 ? tr('mid-pelvis') : tr('bottom of the pelvis');
        const tail = [tr('nobody has scanned this:'), tr('order taught; angles ours')];
        if (!G.full) return [tr('the head above the top'), tr('of the pelvis, the back'), tr('of it to her left front,'), tr('as in six of seven women'), tr('scanned at full opening;'), tr('angles drawn by us')];
        if (G.ph === 0 && this.e && this.e.free && this.e.free.w < 600) return this.sideLines('phone'); // step 1 on a phone: the two sides in words
        if (PS.born) return ({
          head: [tr('the head is out,'), tr('the face toward her back;'), tr('the shoulders, slanted,'), tr('still in the outlet'), ...tail],
          turn: [tr('turning back: the back'), tr('of the head to her left,'), tr('then the shoulders turn'), tr('front to back'), ...tail],
          shoulders: [tr('the front shoulder under'), tr('the pubic arch, then'), tr('the back one over'), tr('the perineum'), ...tail],
          body: [tr('the body follows'), tr('through the outlet,'), tr('the shoulders’ line'), tr('front to back'), ...tail],
          feet: [tr('the child is out;'), tr('the cord runs back'), tr('up the canal'), '', ...tail],
        })[SUB[Math.max(0, PS.sub)].id];
        return [tr('{level}:', { level: lvName }), tr('back of the head'), lv < 1.2 ? tr('to the front, her left') : tr('to the front'), tr('seven women, seen'), tr('from below; angles'), tr('drawn by us')];
      },
      drawPlan(h, p, G, narrow, e) {
        // the pelvis seen from below (from her feet), front up, her left on the right: the bone at the level the head is at (traced from one CT),
        // the head turning (angles are drawn by us). Sizes by the panel's kind: in the column (full, compact), an inset on the plate, a phone
        const x0 = p.x, y = p.y, kind = p.kind;
        const S = { narrow: [0.46, 46, 44, 52, 9.5, 11], compact: [0.92, 98, 82, 100, 10, 14], full: [1.05, 108, 92, 100, 10, 14], inset: [0.62, 70, 70, 74, 9.5, 12], side: [0.74, 80, 76, 84, 9.5, 13] }[kind] || [0.92, 98, 82, 100, 10, 14];
        const [k, dx, dy, dt, sz, lh] = S;
        const cx = x0 + dx, cy = y + dy;
        const PS = this.planState(G);
        if (kind === 'inset') { const g = h.ctx; g.save(); g.globalAlpha = 0.9; g.fillStyle = PALETTE.paper; g.fillRect(x0 - 4, y - 4, p.w + 8, p.h + 8); g.restore(); } // the inset lies on a sheet of its own
        const sides = G.full && G.ph === 0; // step 1: the other side drawn faint, the two shares beside
        drawCanal(e, cx, cy, k, PS.lv, PS.ang, { ...PS.o, ghost: sides ? { ang: -PS.ang, alpha: 0.8 } : null });
        const l = this.planLines(G, PS);
        const tx = cx + dt, top = narrow ? y - 4 : y + 6;
        if (!narrow) {
          const fh = kind === 'inset' || kind === 'side' ? p.h - 14 : kind === 'compact' ? 176 : 190;
          h.label(tr('front'), cx, y + 6, { key: 'pl-f', size: 9.5, align: 'center', alpha: 0.65 });
          h.label(tr('back (sacrum)'), cx, y + fh - 2, { key: 'pl-b', size: 9.5, align: 'center', alpha: 0.65 });
          h.label(tr('seen from her feet; her left on the right'), x0, y + fh + 10, { key: 'pl-s', size: 9, alpha: 0.6 });
        }
        if (sides && !narrow) { // four lines, the two bars, four smaller lines
          const L0 = this.sideLines('plan'), rw = x0 + p.w - tx, L = { a: this.fitLines(L0.a, rw, sz), b: this.fitLines(L0.b, rw, sz - 0.5) };
          let yy = top + 14;
          L.a.forEach((t, i) => { h.label(t, tx, yy, { key: 'pl-n' + i, size: sz, alpha: 0.9 }); yy += lh; });
          yy = this.sideBars(h, tx, yy, sz, x0 + p.w - tx, lh, 'pl');
          L.b.forEach((t, i) => { h.label(t, tx, yy, { key: 'pl-m' + i, size: sz - 0.5, alpha: 0.7 }); yy += lh; });
          return;
        }
        const rw = x0 + p.w - tx + (narrow ? 20 : 10), la = this.fitLines(l.slice(0, 4), rw, sz), lb = this.fitLines(l.slice(4), rw, sz - 0.5), n4 = la.length;
        [...la, ...lb].forEach((t, i) => h.label(t, tx, top + 14 + i * (narrow ? 11 : lh), { key: 'pl-n' + i, size: i >= n4 ? sz - 0.5 : sz, alpha: i >= n4 ? 0.7 : 0.9 }));
      },
      // lines written to be read one under the other: as they are where each fits in w px, else joined and broken again by width
      fitLines(lines, w, size) {
        if (lines.every((t) => textWidth(t, size) <= w)) return lines;
        return this.wrapWords(joinLines(lines), w, size);
      },
      // the words of the two sides (step 1): 'plan' (the small plan: a before the bars, b after), 'phone' (the plan on a phone, no bars),
      // 'page' (the page along the canal), 'pagePhone'
      sideLines(where) {
        return ({
          plan: { a: [tr('back of the head to'), tr('her left (drawn) or'), tr('to her right (faint);'), tr('in labor, about:')], b: [tr('ultrasound, 361 women'), tr('in two studies; by MRI'), tr('left in 6 of 7 women;'), tr('angles drawn by us')] },
          phone: [tr('back of the head to her'), tr('left (drawn) or right'), tr('(faint); in labor about'), tr('6 and 4 in 10 women'), tr('(ultrasound, 361);'), tr('MRI: left in 6 of 7')],
          page: { a: [tr('At the top of the pelvis the back of the head lies'), tr('toward her left, as drawn, or toward her right,'), tr('drawn faint. In labor, by ultrasound:')], b: [tr('two studies, 165 and 196 women, first stage'), tr('by MRI at full opening, another kind of evidence:'), tr('to her left in 6 of 7 women, none to her right'), tr('the angles are drawn by us')] },
          pagePhone: [tr('Back of the head to her left (drawn) or right (faint):'), tr('about 6 and 4 in 10 in labor (ultrasound, 361 women)')],
        })[where];
      },
      // the two shares as small bars (sourced figures, drawn; the look is ours): a word, the bar, its words; returns the next line's y
      sideBars(h, x, y, sz, room, lh, kp) {
        const longW = room >= 150, word = Math.max(Math.round(sz * 3.1), ...SIDE_ROWS.map((r) => Math.ceil(textWidth(r[0], sz)) + 5));
        const after = Math.max(longW ? sz * 6.4 : sz * 3.5, ...SIDE_ROWS.map((r) => textWidth(longW ? r[2] : r[3], sz) + sz * 0.45));
        const Lb = clamp(room - word - after - 10, 16, 130);
        SIDE_ROWS.forEach(([w, f, t, ts], i) => {
          const yy = y + i * (lh + 1), bx = x + word, bh = Math.max(5, sz * 0.62);
          h.label(w, x, yy, { key: kp + '-sw' + i, size: sz, alpha: 0.85 });
          h.contour([[bx, yy - bh - 1], [bx + f * Lb, yy - bh - 1], [bx + f * Lb, yy - 1], [bx, yy - 1]], { key: kp + '-sb' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.55, alpha: 0.9, weight: 0.8 });
          h.label(longW ? t : ts, bx + f * Lb + 3 + sz * 0.45, yy, { key: kp + '-st' + i, size: sz, alpha: 0.85 });
        });
        return y + 2 * (lh + 1) + 2;
      },

      // the large page of the view along the canal (the rung "Along the canal"): it covers the plate with paper and draws the bone big
      drawCanalPage(g, e, Lo, G, P) {
        const h = e.hand, narrow = Lo.narrow, last = P[P.length - 1] || { y: Lo.area.y0 - 4, h: 0 };
        const A = narrow && last.y < Lo.area.y0 + 60 ? { x0: Lo.area.x0, x1: Lo.area.x1, y0: last.y + last.h + 4, y1: Lo.area.y1 } : narrow ? { ...Lo.area, y1: last.y > Lo.area.y0 ? last.y - 4 : Lo.area.y1 } : Lo.area, aw = A.x1 - A.x0, ah = A.y1 - A.y0;
        g.save(); g.globalAlpha = 0.97; g.fillStyle = PALETTE.paper; g.fillRect(A.x0 - 6, A.y0 - 2, aw + 12, ah + 4); g.restore();
        const PS = this.planState(G);
        // a slim area (the layer of voices on): the drawing above, the words under it, so that nothing runs into the column of plans
        const slim = !narrow && aw < 600;
        const k = slim ? Math.min((aw * 0.66) / 215, (ah * 0.5) / 190) / BONE_K : Math.min((narrow ? aw * 0.74 : aw * 0.5) / 215, narrow ? (ah - 96) / 196 : ah * 0.74 / 190) / BONE_K;
        const cx = narrow || slim ? (A.x0 + A.x1) / 2 : A.x0 + aw * 0.36, cy = slim ? A.y0 + 30 + 104 * k * BONE_K : narrow ? A.y0 + 74 + 100 * k * BONE_K : A.y0 + ah * 0.5;
        const sides = G.full && G.ph === 0; // step 1: the other side drawn faint, the two shares in words and bars
        const HC = drawCanal(e, cx, cy, k, PS.lv, PS.ang, { ...PS.o, alpha: 1, ghost: sides ? { ang: -PS.ang, alpha: 0.75 } : null });
        const sz = narrow ? 11 : 13;
        if (sides && !narrow) { // a word at the back of each head: the one drawn, the other side
          const tagO = (p, text, key, al) => { const d = Math.hypot(p[0] - cx, p[1] - cy) || 1, ux = (p[0] - cx) / d, uy = (p[1] - cy) / d; h.label(text, p[0] + ux * 10, p[1] + uy * 10 + 4, { key, size: sz - 2, align: ux > 0 ? 'left' : 'right', alpha: al }); };
          if (HC.occ) tagO(HC.occ, tr('back of the head'), 'cp-o1', 0.85);
          if (HC.gOcc) tagO(HC.gOcc, tr('or here (faint)'), 'cp-o2', 0.7);
        }
        h.label(tr('front (pubic bone)'), cx, cy - 100 * k * BONE_K - 8, { key: 'cp-f', size: sz, align: 'center', alpha: 0.8 });
        h.label(tr('back (sacrum, tailbone)'), cx, cy + 82 * k * BONE_K + 14, { key: 'cp-b', size: sz, align: 'center', alpha: 0.8 });
        h.label(tr('her right'), cx - 108 * k * BONE_K - 6, cy - 4, { key: 'cp-r', size: sz - 1, align: 'right', alpha: 0.7 });
        h.label(tr('her left'), cx + 108 * k * BONE_K + 6, cy - 4, { key: 'cp-l', size: sz - 1, align: 'left', alpha: 0.7 });
        // the bony points of this level, each named where the traced bone has it (plain word first)
        const at = (lv, u, v) => { const r = ringRel(lv, u, v); return [cx + r[0] * k, cy + r[1] * k]; }; // ringRel is already enlarged
        const tagp = (text, p, dx, dy, key, align) => {
          h.stroke([[p[0], p[1]], [p[0] + dx + (align === 'left' ? -3 : align === 'right' ? 3 : 0), p[1] + dy - 12]], { key: 'cp-ld' + key, standing: 'invented', tag: false, alpha: 0.5, weight: 0.6, smooth: false });
          h.label(text, p[0] + dx, p[1] + dy, { key: 'cp-t' + key, size: sz - 1, align, alpha: 0.85 });
        };
        if (!narrow) {
          if (PS.lv > 0.7 && PS.lv < 1.3) { tagp(tr('ischial spine'), at(1, 58, -23), 70, -26, 'a', 'left'); tagp(tr('ischial spine'), at(1, -57, -26), -70, -26, 'b', 'right'); }
          else if (PS.lv >= 1.7) { tagp(tr('sitting bone'), at(2, 83, -15), 8, 54, 'a', 'center'); tagp(tr('sitting bone'), at(2, -81, -18), -8, 54, 'b', 'center'); tagp(tr('pubic arch'), at(2, 0, -73), -96, -26, 'c', 'right'); }
          else if (PS.lv < 0.3) { if (sides) tagp(tr('promontory'), at(0, 0, 28), -80, 30, 'a', 'right'); else tagp(tr('promontory'), at(0, 0, 28), 80, 24, 'a', 'left'); } // (step 1: to the other side, clear of the words of the two sides)
        }
        const lines = this.planLines(G, PS);
        const tx = narrow ? A.x0 + 10 : slim ? A.x0 + 12 : cx + 108 * k * BONE_K + 40, ty = narrow ? A.y0 + 30 : slim ? cy + 82 * k * BONE_K + 58 : A.y0 + ah * 0.14;
        h.label(tr('Looking up the canal, from her feet.'), tx, narrow ? ty - 17 : ty - 22, { key: 'cp-t', size: sz, alpha: 0.85 });
        if (sides) { // step 1: the two sides, the shares (bars), how each is known; the school's names in its own hand
          if (narrow) { this.sideLines('pagePhone').forEach((t, i) => h.label(t, tx, ty + i * 13, { key: 'cp-n' + i, size: 10.5, alpha: 0.85 })); return; }
          const L = this.sideLines('page'), s1 = slim ? 12.5 : 13, lh1 = slim ? 17 : 19, room = slim ? A.x1 - tx - 8 : Math.min(A.x1 - tx - 8, 360);
          let yy = ty;
          L.a.forEach((t, i) => { h.label(t, tx, yy, { key: 'cp-n' + i, size: s1, alpha: 0.9 }); yy += lh1; });
          yy = this.sideBars(h, tx, yy + 2, s1, room, lh1, 'cp');
          L.b.forEach((t, i) => { h.label(t, tx, yy, { key: 'cp-m' + i, size: s1 - 1.5, alpha: 0.72 }); yy += lh1 - 2; });
          this.crayonAt(g, e, 'cp-lie', tr('Emerson and Sills call them a left and a right birth lie'), tx, yy + 2, slim ? 12 : 13, 0.9, 'left');
          return;
        }
        if (slim) lines.forEach((t, i) => h.label(t, tx, ty + i * 17, { key: 'cp-n' + i, size: i >= 4 ? 11 : 12.5, alpha: i >= 4 ? 0.7 : 0.9 }));
        else if (!narrow) lines.forEach((t, i) => h.label(t, tx, ty + i * 19, { key: 'cp-n' + i, size: i >= 4 ? 11.5 : 13, alpha: i >= 4 ? 0.7 : 0.9 }));
        else this.wrapWords(joinLines(lines.slice(0, 4)), A.x1 - tx - 4, 10.5, 54).slice(0, 2).forEach((t, i) => h.label(t, tx, ty + i * 13, { key: 'cp-n' + i, size: 10.5, alpha: 0.85 }));
      },

      // the ruler's heading and its sub-line, broken to the panel's width (w; they may use the 8 px of margin beyond it); extra: the height
      // the second lines add
      rulerLines(w) {
        const t = this.wrapWords(tr('How long the second stage took, first babies'), w + 8, 12), s = this.wrapWords(tr('US records; a bar to the middle, a line to the 95th percentile'), w + 8, 10);
        return { t, s, extra: (t.length - 1) * 13 + (s.length - 1) * 11 };
      },
      drawRuler(h, x0, y, narrow, w) {
        const sc = narrow ? 24 : 40; // px per hour
        const rows = [[tr('no epidural'), 0.6, 2.8], [tr('with epidural'), 1.1, 3.6]];
        if (narrow) {
          h.label(tr('Second stage, first babies'), x0, y + 9, { key: 'ru0', size: 10, alpha: 0.85 });
          rows.forEach(([name, med, p95], i) => {
            const yy = y + 28 + i * 26;
            h.label(tr('{name} {med} h, {p95} h', { name, med: fmtNum(med), p95: fmtNum(p95) }), x0, yy - 3, { key: 'rn' + i, size: 9.5, alpha: 0.85 });
            h.contour([[x0, yy], [x0 + med * sc, yy], [x0 + med * sc, yy + 8], [x0, yy + 8]], { key: 'rb' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.5, weight: 0.9 });
            h.stroke([[x0 + med * sc, yy + 4], [x0 + p95 * sc, yy + 4]], { key: 'rl' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
            h.stroke([[x0 + p95 * sc, yy], [x0 + p95 * sc, yy + 8]], { key: 'rt' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
          });
          return;
        }
        const RL = this.rulerLines(w), dt = (RL.t.length - 1) * 13;
        RL.t.forEach((t, i) => h.label(t, x0, y + 10 + i * 13, { key: i ? 'ru0.' + i : 'ru0', size: 12, alpha: 0.85 }));
        RL.s.forEach((t, i) => h.label(t, x0, y + 23 + dt + i * 11, { key: i ? 'ru1.' + i : 'ru1', size: 10, alpha: 0.7 }));
        rows.forEach(([name, med, p95], i) => {
          const yy = y + 34 + RL.extra + i * 18;
          h.contour([[x0, yy], [x0 + med * sc, yy], [x0 + med * sc, yy + 9], [x0, yy + 9]], { key: 'rb' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.5, weight: 0.9 });
          h.stroke([[x0 + med * sc, yy + 4.5], [x0 + p95 * sc, yy + 4.5]], { key: 'rl' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
          h.stroke([[x0 + p95 * sc, yy], [x0 + p95 * sc, yy + 9]], { key: 'rt' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
          h.label(tr('{name}: {med} h, {p95} h', { name, med: fmtNum(med), p95: fmtNum(p95) }), x0 + p95 * sc + 8, yy + 9, { key: 'rn' + i, size: 10.5, alpha: 0.85 });
        });
      },

      drawGauge(h, x0, y, G, narrow) {
        // pressure in the womb in a wave, on a line: the two cited ranges as boxes (the marker's place is drawn by us)
        const Wg = narrow ? 150 : 210;
        const X = (mm) => x0 + 4 + (mm / 64) * Wg;
        const yb = y + 26;
        h.label(tr('pressure in the womb, mmHg'), x0, y + 9, { key: 'gg4', size: narrow ? 9.5 : 10.5, alpha: 0.8 });
        h.stroke([[X(0), yb + 5], [X(64), yb + 5]], { key: 'gg0', standing: 'animal', alpha: 0.7, weight: 1, smooth: false, tag: false });
        h.contour([[X(8), yb], [X(14), yb], [X(14), yb + 10], [X(8), yb + 10]], { key: 'gg1', standing: 'animal', tag: false, wash: PALETTE.mist, washAlpha: 0.5, alpha: 0.8, weight: 0.8 });
        h.contour([[X(38), yb], [X(64), yb], [X(64), yb + 10], [X(38), yb + 10]], { key: 'gg2', standing: 'animal', tag: false, wash: PALETTE.rose, washAlpha: 0.4, alpha: 0.8, weight: 0.8 });
        const val = 11 + G.W * 40;
        h.blob(X(val), yb + 5, 4.5, 4.5, { key: 'gg3', standing: 'invented', tag: false, wash: PALETTE.apricot, washAlpha: 0.9, n: 8 });
        h.label(tr('resting 8–14'), X(11), yb + 24, { key: 'gg5', size: narrow ? 9 : 10, align: 'center', alpha: 0.75 });
        h.label(tr('a wave: 30–50 more'), X(51), yb + 24, { key: 'gg6', size: narrow ? 9 : 10, align: 'center', alpha: 0.75 });
      },

      // ONE LINE from the first wave to the child born: before admission dotted and broken (not measured, no hour on it), the opening by
      // the hours from admission with the centimetres of Table 3, the waters, full opening, then the school's four steps and the moments
      // of the fourth (crayon marks and names, drawPhaseStrip)
      drawStrip(e, G) {
        const nr = e.free.w < 600;
        const R = e.regions.strip;
        const two = readTwo(e.width); // (the row is 16 px taller: stripRows)
        const common = { x0: R.x0 + (nr ? 40 : 60), x1: R.x1 - (nr ? 30 : 110), y: R.line + (two ? 16 : 0) };
        const ticks = [
          { at: 0, label: '', up: true },
          { at: X_ADM, label: '', up: true },
          { at: xOfT(3.2), label: nr ? '' : tr('4 cm'), up: true },
          { at: xOfT(6.0), label: nr ? '' : tr('6 cm'), up: true },
          { at: xOfT(8.2), label: nr ? '' : tr('waters break'), up: false },
          { at: X_FULL, label: nr ? tr('fully open') : tr('fully open, 10 cm'), up: true },
          ...SUB.map((m) => ({ at: m.at >= U_END ? 1 : xOfU(m.at), label: nr ? '' : m.tick, up: true })),
        ];
        // the words over the line make room for each other (measured, at least 6 px apart): "first wave" moves left as far as the margin
        // allows, then "admitted" right; a tick's word that still runs into the one before is dropped (never "fully open" or the last)
        const xAt = (u) => common.x0 + (common.x1 - common.x0) * u, GAP = 6;
        const xa = xAt(0), xb = xAt(X_ADM), w0 = textWidth(tr('first wave'), 11), w1 = nr ? 0 : textWidth(tr('admitted, 2–2.5 cm'), 11);
        const fwX = xa - 4 + w0 + GAP <= xb + 4 || nr ? xa - 4 : Math.max(R.x0 + 4, xb + 4 - GAP - w0);
        const admX = Math.max(xb + 4, fwX + w0 + GAP);
        const up = ticks.filter((t) => t.up).map((t, i, A) => ({ t, x: xAt(t.at), label: t.label, keep: t.at === X_FULL || i === A.length - 1 }));
        thinLabels(up, 11, { gap: GAP, left: nr ? fwX + w0 : admX + w1 }).forEach((u) => { u.t.label = u.label; });
        const readL = readLines(this.readout(G, nr), e.width, nr);
        // (the shell draws the strip with env.hand, read when it draws: for this call the hand is one that keeps its words as pictures)
        const hand0 = e.hand;
        let L;
        e.hand = this.chand(e, 'screen');
        try {
          L = e.strip({
            key: 'line', from: 0, to: 1, value: this.x, step: 0.01, ...common, ticks,
            unitLabel: tr('from the first wave to the child born'),
            readout: this.readout(G, nr), readoutLines: readL.length > 1 ? readL : null,
            standing: 'woman',
            onChange: (x, phase) => { this.x = clamp(x, 0, 1); this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life; if (this.x >= 0.9995) { this.x = 1; this.reached = true; } },
          });
        } finally { e.hand = hand0; }
        // the stretch before admission: the firm line covered with paper and drawn again dotted, broken in the middle, with its words
        e.screen((g) => {
          const h = this.chand(e, 'screen'), xa = L.xOf(0), xb = L.xOf(X_ADM), y = L.y;
          g.save(); g.fillStyle = PALETTE.paper; g.fillRect(xa - 3, y - 3.5, xb - xa + 2, 7); g.restore();
          const xm = (xa + xb) / 2;
          h.stroke([[xa, y], [xm - 5, y]], { key: 'pre.a', standing: 'invented', alpha: 0.75, weight: 0.9, tag: false, smooth: false });
          h.stroke([[xm + 5, y], [xb, y]], { key: 'pre.b', standing: 'invented', alpha: 0.75, weight: 0.9, tag: false, smooth: false });
          for (const d of [-4, 3]) h.stroke([[xm + d - 2, y + 5], [xm + d + 2, y - 5]], { key: 'pre.br' + d, standing: 'invented', alpha: 0.8, weight: 0.8, tag: false, smooth: false });
          for (const x of [xa, xb]) h.stroke([[x, y - 5], [x, y + 5]], { key: 'pre.t' + (x === xa ? 0 : 1), standing: 'woman', alpha: 0.7, weight: 0.8, tag: false, smooth: false });
          if (this.x < X_ADM) h.blob(L.xOf(this.x), y, 5, 5, { key: 'pre.now', standing: 'woman', wash: PALETTE.apricot, washAlpha: 0.7, tag: false, n: 8 });
          h.label(tr('first wave'), fwX, y - 11, { key: 'pre.l0', size: 11, align: 'left', alpha: 0.75 });
          if (!nr) h.label(tr('admitted, 2–2.5 cm'), admX, y - 11, { key: 'pre.l1', size: 11, align: 'left', alpha: 0.75 });
          h.label(tr('not measured'), xm, y + 20, { key: 'pre.l2', size: nr ? 9.5 : 10.5, align: 'center', alpha: 0.75 });
        });
        this.drawPhaseStrip(e, G, L, nr);
      },

      // the words over the line: where one is, in plain words; the hours only where they are measured, never on the first stretch
      readout(G, nr) { return readoutOf(G, nr); },

      // ------------------------------------------------------------ the band
      band() {
        return {
          text: tr('The cord still joins the child to the placenta. Her blood moves among its branches at millimeters a second or less, a skin about 3 micrometers thick between hers and the child’s (modeled on preserved tissue).'),
          standing: 'animal',
        };
      },

      // ------------------------------------------------------------ the buttons and the drag
      actions() {
        return [
          { id: 'earlier', label: tr('Earlier step'), disabled: this.x <= 0.0005 },
          { id: 'later', label: tr('Later step'), disabled: this.x >= 0.9995 },
          { id: 'wave', label: tr('One wave now'), disabled: this.manual >= 0 || this.x >= xOfU(0.76) }, // until the head is born
          ...(this.e.free && this.e.free.w < 600 ? [{ id: 'panel', label: tr('Another note') }] : []),
        ];
      },
      onAction(id) {
        if (id === 'wave') this.manual = 0;
        else if (id === 'panel') this.panelIx++;
        else if (id === 'later' || id === 'earlier') { // from stop to stop along the whole line (STOP_LIST)
          if (id === 'later') { const n = STOPS.find((x) => x > this.x + 1e-4); this.x = n ?? 1; }
          else { const n = STOPS.filter((x) => x < this.x - 1e-4); this.x = n.length ? n[n.length - 1] : 0; }
          if (this.x >= 0.9995) { this.x = 1; this.reached = true; }
          this.dragAt = this.life + 1.5;
        }
      },
      onDrag(p, e) {
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        if (p.phase === 'start') return;
        const dpx = p.dx * p.scale;
        this.x = clamp(this.x + dpx / (0.8 * e.width), 0, 1);
        if (this.x >= 0.9995) { this.x = 1; this.reached = true; }
      },

      // ------------------------------------------------------------ cards
      elements(e) {
        const G = this.G(), C = this.geom(G);
        const PGm = pelvisGeom();
        const els = [];
        const sh = (pts) => ({ type: 'poly', pts: pts.map(toW) });
        const mp = (polys) => ({ type: 'poly', polys: polys.map((P) => P.map(toW)) });
        const shr = (p) => this.shr(p, G);
        const wave = G.W > 0.15;
        const tl = (sx, sy) => { const p = e.toWorld(sx, sy); return { x: p[0], y: p[1] }; };

        const lipA = G.full ? 0 : 1 - smoothstep(9.2, 10, G.cm);
        if (!G.full && G.T < 3) {
          els.push({
            id: 'onset', label: tr('What starts labor'), standing: 'unseen',
            shape: (() => { const c = toW(lean([-232, -318])); return { type: 'circle', x: c[0], y: c[1], r: 42 }; })(),
            what: tr('Nobody knows what starts labor in women.'),
            setting: tr('mice (the signal), women (only ideas)'),
            how: tr('In mice a signal from the maturing lungs starts it. In women that is one idea beside others, such as the placenta or the aging of the membranes. A woman’s pregnancies do tend to last alike, and a share of the length seems to come from the child. No source claims the trigger in women is known.'),
            source: 'corpus note 30 §3b, §3c, §7b',
          });
        }
        els.push(
          {
            id: 'womb', label: wave ? tr('The womb, in a wave') : tr('The womb'), standing: 'invented',
            shape: sh(wombPoly(G.sq).map(shr)),
            what: wave ? tr('A wave is passing: the wall of the womb tightens and the pressure inside rises.') : tr('The womb at term, cut down the middle, holding the child, its fluid and the placenta. In labor its wall tightens in waves. Its height is drawn at the symphysis-to-fundus height of 38 cm (the middle of women at 40 weeks), measured over the belly; it leans forward above the brim, in front of her spine. No source says how far the fundus drops as the child goes down, so it is not drawn dropping.'),
            setting: tr('the outline is drawn by us; fundal height measured over the belly (4,239 women, 8 countries; the 3rd to 97th range is 34 to 42 cm); the waves are measured in women with a pressure catheter (cited, unchecked)'),
            how: tr('In the active phase a wave comes every 2 to 4 minutes, lasts 60 to 90 seconds and raises the pressure by 30 to 50 mmHg above a resting level of about 8 to 14; with pushing it reaches 80 to 150. These figures reach us second-hand and are not checked. One abstract gives about 69 seconds for a wave. The height of the marker in the gauge and the spacing drawn (one every three minutes) are ours. What the child’s own body does in a wave is not drawn: no figure for it is shown here.'),
            source: 'corpus note 07 §2f; corpus note 32 §7; corpus note 37 (INTERGROWTH-21st fundal height)',
          },
          {
            id: 'sac', label: G.rup > 0.02 ? tr('The sac (membranes), opened') : tr('The sac (membranes)'), standing: 'animal',
            shape: sh(bandW(C.sac.line, 6)),
            what: tr('The sac that holds the child and its waters: two thin layers, the amnion inside and the chorion outside, grown together into one, lining the wall of the womb and covering the face of the placenta, where the cord leaves from inside it. It grows from the fertilized egg, as the child, the cord and the placenta do: it is the child’s own tissue.') + (G.born > 0.5 ? ' ' + tr('After the birth it stays inside, still joined at the rim of the placenta, and is born with it in the next chapter.') : G.rup > 0.02 ? ' ' + tr('It has opened over the cervix; the torn rim lies against the child as it passes, and the rest stays lining the womb.') : tr('')),
            setting: tr('thicknesses: term membranes in mechanical studies (cited in a modeling paper); the two layers seen as one line on ultrasound in women at 37 to 42 weeks; the drawn line is ours'),
            how: tr('The chorion is about 188 micrometers thick and the amnion about 44; the thin amnion is the strong one (these figures are cited second-hand). On ultrasound of 325 women the two layers had grown into a single line in every one at 37 to 42 weeks. The double line here is drawn many times thicker than the real sac, about a fifth of a millimeter, so that it can be seen; its course is ours. Its area at term has not been measured.'),
            source: 'corpus note 31 §5, §3c; corpus note 13 (amnion and chorion)',
          },
          {
            id: 'placenta', label: tr('The placenta'), standing: 'invented',
            shape: sh(C.PG.outline),
            what: tr('The child’s organ of exchange, lying against the wall of the womb. It is still in place in this picture.'),
            setting: tr('term; textbook sizes; the place is drawn by us'),
            how: tr('At term it is 15 to 25 cm across, about 3 cm thick and weighs 500 to 600 g (a textbook value without a stated basis). Where it lies on the wall is not given here; the side shown is our choice. Its birth belongs to the next chapter.'),
            source: 'corpus note 07 §2f',
          },
          {
            id: 'cord', label: tr('The cord'), standing: 'invented',
            shape: sh(bandW(C.cord.map(([x, y]) => [x, y]), 9)),
            what: tr('The cord joins the child’s belly to the placenta. It runs through the birth canal beside the child and stays joined until the next chapter.'),
            setting: tr('lengths: 797,096 cords measured after birth (Norway); coils: delivered cords'),
            how: tr('At 40 weeks the median length is 57.5 to 62 cm; the middle 90 percent run from about 40 to 85 cm. About one coil every 5 cm, most often twisted to the left. The path and slack drawn here are ours.'),
            source: 'corpus note 23 §3; corpus note 31 §6c',
          },
          {
            id: 'child', label: tr('The child’s body'), standing: 'animal',
            shape: mp([C.B.trunk, C.B.polys.legN, C.B.polys.armN, C.B.polys.shankN, C.B.polys.footN]),
            what: G.born > 0.5 ? tr('The child, born: wholly out of her, lying clear of her between her thighs, the cord from its navel still running back into her to the placenta. The legs, folded inside, stretch as they come out.') : tr('The child, drawn the way a term child is taught to lie: back bowed to her front, chin on the chest, a hand on the chest, thighs drawn up with the knees bent, the cord from the navel. Its head turns about the long axis as it comes down, the shoulders staying slanted behind it, so that the head is seen first from behind and the side, then in profile with the face toward her back; once born, the head turns back and on with the shoulders, and the face is seen whole.'),
            setting: tr('taught from examination and models, and measured on newborns; filmed from inside only once, by MRI (37 5/7 weeks, the birth itself not imaged); this figure is drawn by us in pencil, not traced from that film'),
            how: tr('Sizes: head 342 mm round, 96 mm across, 125 mm from crown to chin; thigh bone 73 mm and upper arm bone 64 mm at 40 weeks (the shafts only); belly 363 mm round; about 50 cm from head to heel. The lower leg, forearm, hand and foot take the rest of the length, and the angle of every joint is ours, as is the way the body follows the head. Only one birth has been filmed from inside, and that stopped before the head was out.'),
            source: 'corpus note 23 §2e and tables 9-10; corpus note 37; corpus note 24 §6d; corpus note 28 §3',
          },
          {
            id: 'head', label: tr('The child’s head'), standing: 'animal',
            shape: sh(C.B.head),
            what: G.mold > 0.2 ? tr('The head, shortened a little from front to back, seen from the side, the seams between the skull bones doubled where they ride over each other.') : tr('The head, seen from the side, with the seams between the skull bones and the two soft spots (fontanelles): the diamond at the front of the crown, the small triangle at the back.'),
            setting: tr('MRI of the second stage in 7 women, lying down, under epidural; ultrasound sizes at 40 weeks (1,362 women)'),
            how: tr('The skull bones slide over each other at their seams; the head shortened from front to back by 1.8 to 15.2 mm (median 11.6), and the brain took a loaf shape. Which bone lies over which at the front seam is not settled. At birth the molding was still there in 2 of the 7. Circumference at 40 weeks: 342 mm; across, 96 mm (median). The drawn length front to back (about 12 cm), the face and the ear are ours. In six of the seven the child turned to face the placenta. The places of the seams and soft spots follow textbook anatomy of a newborn skull and were not measured here.'),
            source: 'corpus note 21 §2a–§2e; corpus note 24 §3b; corpus note 23 §2e',
          },
          {
            id: 'pelvis', label: tr('The hip bone and the pubic joint'), standing: 'specimen',
            shape: mp([PGm.hip.out, PGm.sag.sym]),
            what: tr('One hip bone seen from the middle: the wing of the ilium with its crest above, the sharp ischial spine, the sitting bone below, the hole between the pubic and sitting bones, and the pubic bone in front, where the two meet in the joint (cut here down the middle). The line along the inside is the brim.'),
            setting: tr('traced from the CT of one adult woman, bone only (no cartilage, no flesh), enlarged by about an eighth; the brim line and the places of the spine and the sitting bone are read by eye from the same scan'),
            how: tr('The outline is hers, drawn about an eighth larger than she is. From the promontory to the back of the top of the pubic joint she measures 10.7 cm; the mean in 401 women scanned at 36 to 38 weeks is 12 cm (plus or minus 1.1), and in 75 women in China 12.3. A term head is about 9.6 cm across and 11.6 cm front to back (ultrasound at 40 weeks); drawn in profile it would not pass her canal at her own size, so the bones are enlarged to the mean front-to-back width, and her side-to-side widths become larger than the mean. Even so the head fills the canal, with a few millimeters to spare and a touch at the tailbone. In seven women scanned in the second stage the bony pelvis did not widen sideways: it behaved as a rigid ring. Her pose here is our choice; the scanned women lay flat.'),

            source: 'NIH 3D Print Exchange 3DPX-014841, Pelvis Bone Set, Female (Mateo, Brenan, Granite; USUHS), CC BY-NC-SA 4.0, traced with tools/trace-birth-outlines.py; corpus note 24 §4, §5d; corpus note 37 §7 (pelvic diameters); corpus note 23 §2e, note 27 §7 (the head)',
          },
          {
            id: 'sacrum', label: tr('The sacrum and the tailbone'), standing: 'specimen',
            shape: mp([PGm.sag.sac, PGm.sag.sacB]),
            what: tr('The sacrum is five bones fused into one, curved hollow to the front, with the promontory at its top where the lowest lumbar bone meets it. Cut down the middle, its front wall and the thin back wall enclose the canal for the nerves; the tailbone (coccyx) hangs from its end. Short strokes mark the cut bone.'),
            setting: tr('traced from the same CT of one adult woman, bone only; its small nodding and the tailbone giving way are taught; measured in seven women by MRI in the second stage, lying down, under epidural'),
            how: tr('In those seven women the distance from the lower pubic joint to the tailbone grew by 0.78 cm (spread 0.41; range 0.48 to 1.35) and the distance from the tailbone to the promontory by 0.80 cm (spread 0.30), though the second figure cannot be right as printed. The paper says the tailbone was pushed backward, and also that it swings forward relative to the sacrum: which, and why, is not settled. While the head passes the outlet the lower sacrum and the tailbone are drawn moved back, by up to about 1 cm, inside the measured range; the dotted line is where they rest. When and which way they move is ours. This tailbone is short; tailbones vary a great deal.'),
            source: 'corpus note 24 §5d–§5e; NIH 3D 3DPX-014841, traced',
          },
          {
            id: 'spine', label: tr('The lumbar spine'), standing: 'specimen',
            shape: mp([PGm.sag.l4, PGm.sag.l4sp, PGm.sag.l4sp2, PGm.sag.l5sp, ...PGm.up.map((u) => u.body), ...PGm.discs]),
            what: tr('The five lumbar bones, cut down the middle: each body in front, its arch and spine behind, and the discs between them. The fifth sits on the sacrum and the fourth above it are hers, traced; the three above are copies of her fourth, stepped up a gentle curve because she is half sitting up.'),
            setting: tr('the same CT, bone only; the discs are drawn by us as the space between the bones; the copies above the fourth and the curve of the spine are ours'),
            how: tr('Lying back tips the pelvis against the spine; how far her back curves in labor is not measured here. The scene’s tilt is ours.'),
            source: 'NIH 3D 3DPX-014841, traced; corpus note 24 §5',
          },
          {
            id: 'her', label: tr('Her body'), standing: 'invented',
            shape: sh([...this.body(G).front, ...this.body(G).seat.slice().reverse()]),
            what: tr('The mother, half sitting up with her knees raised, seen from her right side and cut down the middle below the ribs: the wall of her belly over the womb, the pubic mound, the opening of the vagina, the perineum, the buttock on the bed, the lower back, the thigh.'),
            setting: tr('drawn by us; no outline of a laboring woman exists as data'),
            how: tr('Her pose and her outline are ours. Above the pelvis her outline is the one the next chapter draws. The scanned women lay on their backs.'),
            source: 'corpus note 24 §5; corpus note 37',
          },
          {
            id: 'floor', label: tr('The floor of the pelvis'), standing: 'invented',
            shape: sh(bandW([PGm.arch, C.inner[Math.round(C.inner.length * 0.7)].l, C.inner[Math.round(C.inner.length * 0.7)].r, PGm.tip], 10)),
            what: G.funnel > 0.4 ? tr('The floor, now a funnel.') : tr('The floor of the pelvis, a hammock under the head. As the head comes down it is pressed into a funnel.'),
            setting: tr('MRI in 7 women, lying down, under epidural'),
            how: tr('The floor was compressed and turned into a concave shape. How far and when is not timed. Its drawn form is ours.'),
            source: 'corpus note 24 §5d–§5e',
          },
        );
        const SGc = C.sac;
        if (SGc.fluidA > 0.3) els.push({
          id: 'waters', label: SGc.fore && G.cm > 4.5 ? tr('The waters and the forewaters') : tr('The waters'), standing: 'woman',
          shape: mp([ellipse(SGc.fluidPt[0], SGc.fluidPt[1], 14, 14, 12).map((p) => p), ...(SGc.fore ? [bandW(SGc.fore, 7)] : [])]),
          what: tr('The fluid round the child inside the sac, drawn as a very pale wash.') + (SGc.fore ? ' ' + tr('Below the head the sac and a little of the fluid, the forewaters, bulge into the opening cervix.') : ''),
          setting: tr('the amount: women at an elective cesarean at term; where it comes from: a review of studies in women and sheep'),
          how: tr('At term it is a median of 450 mL (250 to 953; 17 women). Near term most of it comes from the child, as urine, about 700 to 900 mL a day, and the child swallows some of it back, so it is renewed roughly once a day. The shape of the bulge below the head and how much it bulges as the cervix opens are ours.'),
          source: 'corpus note 23 §7; corpus note 31 §7',
        });
        if (lipA > 0.3) {
          const d = G.cm * 10, yl = lerp(-30, -14, G.tauT);
          els.push({
            id: 'cervix', label: tr('The cervix'), standing: 'invented',
            shape: (() => { const P0 = pathAt(395), n = [-Math.sin(P0.a), Math.cos(P0.a)], dd = d / 2 + 14; return sh([[P0.x + n[0] * (dd + 30), P0.y + n[1] * (dd + 30) - 26], [P0.x + n[0] * (dd + 30), P0.y + n[1] * (dd + 30) + 16], [P0.x - n[0] * (dd + 30), P0.y - n[1] * (dd + 30) + 16], [P0.x - n[0] * (dd + 30), P0.y - n[1] * (dd + 30) - 26]]); })(),
            what: tr('The neck of the womb, which thins and opens in the first stage.'),
            setting: tr('first labors, US records; the shape is ours'),
            how: tr('From admission at 2 to 2.5 cm to full opening (10 cm) took a median of 8.4 hours (95th percentile 20; 4,247 labors with spontaneous onset and a good outcome; 84 percent had an epidural and 47 percent oxytocin). Step by step the medians were 4 to 5 cm 1.3 h, 5 to 6 0.8, 6 to 7 0.6, then 0.5 h each to 10; these medians must not be added up. Active labor often began only at 6 cm or later. How the cervix looks as it opens is not measured; the shape and the pace between the two ends are ours.'),
            source: 'corpus note 24 §2c–§2e',
          });
        }
        if (G.full || G.T > 6) els.push({
          id: 'breaking', label: tr('The waters breaking'), standing: 'woman',
          shape: mp([bandW(SGc.rim[0], 7), bandW(SGc.rim[1], 7), ...(SGc.trick ? [SGc.trick] : []), ...(SGc.fore ? [bandW(SGc.fore, 7)] : [])]),
          what: G.rup > 0.02 ? tr('The sac opens over the cervix and the waters drain away quietly. It is drawn here near full opening, as the course pictured implies; when it happens varies widely, and in some births the sac stays whole until the child is out.') : tr('The sac is still whole. In this picture it opens near full opening; when it happens varies widely.'),
          setting: tr('1,001 uncomplicated births at term in the 1930s, before the sac was commonly opened by hand (an abstract quoted second-hand); 447 first labors in Korea (abstract only); 7 women scanned by MRI in the second stage'),
          how: tr('In the old series the sac stayed whole until full opening in 40 percent, broke before regular pains in 31 percent, and lasted only to 4 to 7 cm in 29 percent (some of those opened by hand). In the Korean labors it broke before 4 cm in about a quarter. Of the seven women scanned in the second stage, six had broken waters; in the seventh the whole sac was seen at full opening, bulging down toward the perineum. Before labor a zone of the sac over the cervix is weaker than the rest. No source read gives how often a child is born in the unbroken sac. The moment drawn, the tear and the way the fluid leaves are ours.'),
          source: 'corpus note 31 §5; corpus note 21 §1; corpus note 24 §3b',
        });
        // the small plan (an inset or, along the canal, the large page): the whole line
        {
          const pp = this.panels(this.layout(e.free), G).find((q) => q.id === 'plan');
          const a = tl(pp ? pp.x : -99, pp ? pp.y : -99), b = tl(pp ? pp.x + pp.w : -99, pp ? pp.y + pp.h : -99);
          const planCard = {
            id: 'plan', label: tr('The head from below'), standing: 'invented',
            what: tr('The pelvis seen from below, from her feet, front up, at the level the head has reached (the top, the middle, the bottom), with the head turning: slanted at the top, straight to the front at the bottom. Its crown with the two soft spots shows where the face is: toward the brow end, the front soft spot (diamond); toward the back of the head, the small one (triangle).') + (G.full ? '' : ' ' + tr('In the first stage the head lies above the top of the pelvis and sinks onto it.')),
            setting: tr('bone traced from the CT of one adult woman (a slab at each level, bone only); the head’s places from MRI of the second stage in 7 women, lying down, under epidural'),
            how: tr('At the upper level every child but one lay with the back of the head to the front and her left; at the lower level the back of the head was straight to the front. Six of seven had turned to face their placentas. Textbooks show a fixed series of turns; no study has timed them, and nobody has scanned the head turning back and the shoulders turning after it is born. The angles drawn are ours. At the middle and the bottom the bones do not close round the opening: the line round it is drawn by us, closing the gap the ligaments close in life; the three levels have their own planes, which are ours too. The sac is not drawn in this view.'),
            source: 'corpus note 24 §3b, §5c, §6d; NIH 3D 3DPX-014841 (CC BY-NC-SA 4.0), traced',
          };
          // step 1: the two sides the head can enter with (corpus note 59), the card of the plan says how each is known
          const sideCard = G.full && G.ph === 0 ? {
            label: tr('The head from below: two sides'), standing: 'woman',
            what: tr('The top of the pelvis seen from below, from her feet, front up. The head comes in with the back of it toward her left, as drawn in this chapter, or toward her right, drawn faint: the same way in, the other way round. Both are common; neither is called the right one here.'),
            setting: tr('ultrasound across the belly in women already in the first stage of labor, two hospitals (165 women in India, 196 in Ghana); MRI of 7 women at full opening, lying down, under epidural; bone traced from the CT of one adult woman'),
            how: tr('In the first stage, ultrasound found the back of the head toward her left in 98 of 165 women and in 116 of 196 (about 59 in 100 in each study), toward her right in 66 of 165 and 75 of 196 (38 to 40 in 100), the rest straight to her front or her back. The papers count each position; the sums by side and the bars, drawn to the two studies taken together (214 and 141 of 361), are ours. The scans of seven women at full opening are another kind of evidence, a later moment and too few for a share: six had the back of the head toward her left front, one toward her back, none toward her right. What midwives and doctors write: LOA, LOT, LOP for the back of the head toward her left (to the front, the side, the back), ROA, ROT, ROP toward her right. The school names the two a left and a right birth lie, after Emerson, by the side of the child’s head that lies against her spine; Sills writes that some form of the left one “is seen in 50–55 percent of births,” citing a textbook of 1986 that is not held here. From either side the back of the head then turns to her front: from her left one way, from her right the mirror way. How far it turns depends on whether it starts toward her front, her side or her back; no source held says one side turns further than the other. Not known from these sources: the side before admission, and the side of each at the birth. The faint outline’s angle and place are ours.'),
            source: 'corpus note 59 (Shetty et al. 2014; Wiafe et al. 2019; Sills, Foundations in Craniosacral Biodynamics 2, ch. 4 and 5; Agustoni 14.2); corpus note 24 §5c; corpus note 44 §1c, §3',
          } : null;
          if (pp) els.push({ ...planCard, ...(sideCard || {}), shape: { type: 'rect', x0: a.x, y0: a.y, x1: b.x, y1: b.y } });
          if (!pp && this.e.view.rungIndex === 3) {
            const Ar = this.layout(e.free).area, u = tl(Ar.x0, Ar.y0 + 20), w = tl(Ar.x1, Ar.y1);
            els.push({ ...planCard, ...(sideCard || {}), id: 'plan-big', shape: { type: 'rect', x0: u.x, y0: u.y, x1: w.x, y1: w.y } });
          }
        }
        // the one line: its stretches and how each is known; the stretch before admission has a card of its own
        const LoP = this.layout(e.free), PL = this.phaseLayout(e, e.free, LoP);
        const Rs = e.regions.strip, nr = e.free.w < 600;
        const sx0 = Rs.x0 + (nr ? 40 : 60), sx1 = Rs.x1 - (nr ? 30 : 110), sX = (x) => lerp(sx0, sx1, x);
        const box = (x, y, w, hh) => { const a = tl(x, y), b = tl(x + w, y + hh); return { type: 'rect', x0: a.x, y0: a.y, x1: b.x, y1: b.y }; };
        els.push({
          id: 'line', label: tr('The line, from the first wave to the child born'), standing: 'woman',
          shape: box(sX(X_ADM), Rs.line - 24, sx1 - sX(X_ADM), 34),
          what: tr('One line for the whole birth: the first waves, the opening from admission to full opening, the waters breaking, then the second stage in the four steps a school of birth work names, and the moments of the last, to the child born.'),
          setting: tr('US hospital records of first labors that began by themselves and ended well (the hours); a school’s division (the steps); the moments in the order taught to midwives and doctors'),
          how: tr('How much of the line each stretch gets is ours. From admission at 2 to 2.5 cm to full opening the records give a median of 8.4 hours (one in twenty took more than 20), and the times by which half had reached each centimeter: 3.2 hours for 4 cm, 6.0 for 6 cm, 7.1 for 8 cm; between those marks the line is straight. The second stage took a median of 1.1 hours with an epidural and 0.6 without; on the line it is drawn far wider than its time so that its steps can be seen, and how it divides among the steps and moments is ours: no study has a measured time sequence of the movements. The waters are drawn breaking near full opening; when they break varies widely.'),
          source: 'corpus note 24 §2c, §2d, §6d; corpus note 28 §3; corpus note 31 §5; corpus note 44',
        });
        els.push({
          id: 'before-admission', label: tr('From the first wave to admission'), standing: 'woman',
          shape: box(sX(0) - 4, Rs.line - 24, sX(X_ADM) - sX(0) + 8, 48),
          what: tr('From the first wave to admission at about 2 cm: not measured. The line is drawn dotted and broken here, and no hour is written on it.'),
          setting: tr('the US records count from admission; no study held times labor from its first wave'),
          how: tr('The hours here are counted from admission at 2 to 2.5 cm, as the records count them: when labor began is rarely observed, and the curves in those records were counted back from full opening. An older textbook gives a mean of 12 hours for the whole first stage of first labors, counted from regular painful waves less than ten minutes apart; it comes from older data and is no longer held as a norm, and it cannot be set against the 8.4 hours, which start at admission and come from other women. The few waves drawn here, far apart, short and weaker at first, how open the cervix is at the first wave, and how long this stretch takes on the screen are ours.'),
          source: 'corpus note 24 §2b, §2d; corpus note 07 §2f',
        });
        // the school's four steps: the marks on the line, the name beside the picture, and (layer on) the reading
        const cardS = (ph) => ({
          standing: 'lineage', standingWords: tr('A school’s division of birth into four steps, shown as theirs'),
          what: (ph ? tr('Step {n} of the school’s four, “{name}.” {reading} {own} What midwives and doctors call the head’s movements here: {mid}.', { n: ph.n, name: ph.name, reading: ph.reading, own: ph.ownLong, mid: ph.mid }) : tr('The school’s four steps, marked on the line of the second stage: 1 Entering the pelvis, 2 Down and turning, 3 Under the pubic bone, 4 Head out, then body.')),
          setting: tr('a teaching division by where the head is in the pelvis, devised by Emerson and Sills (in Sills’s own account), retold by his students; Emerson’s own text of it is not held; the readings are drawn from adults’ sessions, nothing in them is measured'),
          how: DIVISION + ' ' + tr('Its first stage begins with the first contractions, so it also covers the opening; it is marked here from full opening, where the head’s way is drawn step by step. Its fourth runs on past the placenta, into bonding. The marks on the line and the pace of the steps are ours: no study has timed these steps. This is one course, the one most often described; there are others, and the school itself describes them.'),
          source: 'corpus note 44 (sections 1c, 3, 4 and 5); Sills, Foundations in Craniosacral Biodynamics 2, ch. 4 and 5',
        });
        els.push({ id: 'phases', label: tr('The school’s four steps'), ...cardS(G.full ? PHASES[G.ph] : null), shape: box(sX(X_FULL), Rs.line + 6, sx1 - sX(X_FULL), 24) });
        if (G.full) {
          const pr = this.panels(LoP, G).find((q) => q.id === 'ruler');
          const c = tl(pr ? pr.x : -99, pr ? pr.y : -99), d = tl(pr ? pr.x + pr.w : -99, pr ? pr.y + pr.h : -99);
          if (pr) els.push({
            id: 'ruler', label: tr('How long the second stage took'), standing: 'woman',
            shape: { type: 'rect', x0: c.x, y0: c.y, x1: d.x, y1: d.y },
            what: tr('In first labors the second stage took a median of 0.6 hours without an epidural and 1.1 hours with one.'),
            setting: tr('US hospital records, first babies, spontaneous onset and a good outcome; 25,624 first births in all'),
            how: tr('The 95th percentile was 2.8 hours without and 3.6 hours with an epidural. The second stage on the line is drawn in the median with an epidural, 1.1 hours: about a minute at “The hours.” How it divides among the steps is ours.'),
            source: 'corpus note 24 §2c',
          });
          const ph = PHASES[G.ph];
          els.push({ id: 'phase-now', label: tr('Step {n}: {name}', { n: ph.n, name: ph.name }), ...cardS(ph), shape: box(PL.blk.x, PL.blk.y, PL.blk.w, PL.blk.h) });
          // what happens in this step: the child, her body; how each is known
          const CT = LoP.text.cap, capW = Math.min(CT.w, Math.max(60, ...CT.lines.map((l) => Math.max(l.length * CT.size * 0.52, textWidth(l, CT.size)))));
          const sub = G.ph === 3 && G.sub >= 0 ? SUB[G.sub] : null;
          els.push({
            id: 'now', label: sub ? tr('Now: {name}', { name: sub.low }) : tr('What happens in step {n}', { n: ph.n }), standing: 'animal',
            shape: box(CT.x, CT.y - CT.size, capW, Math.max(1, CT.lines.length) * CT.lh + 4),
            what: tr('The child. {child} Her body. {her}', { child: sub ? SUB_WORDS[sub.id] : ph.child, her: ph.her }),
            setting: tr('the order of the movements: Sills’s account of the four stages and the textbook order midwives and doctors are taught, from examination and models; seen from inside only in snapshots (MRI of seven women in the second stage, lying down, under epidural) and in one filmed birth (MRI, 37 5/7 weeks, stopped before the head was out)'),
            how: ({
              0: tr('Measured: at the top of the pelvis the back of the head lay toward her left front in six of seven women scanned at full opening, in one toward her back. Not measured: how the head comes down into the pelvis; Sills writes that it ends “fully engaged in the birth canal.” Whether the head tilts to pass the promontory is not drawn: no text held measures it. The movement in a wave is ours. The head can also come in with the back of it toward her right: in two studies by ultrasound in the first stage of labor, about 6 in 10 women had it toward her left and about 4 in 10 toward her right (165 and 196 women). That is a different kind of evidence from the seven scanned at full opening; the course drawn is the left one, the other side is shown faint in the small plan.'),
              1: tr('Measured: all six heads recorded at the lowest level had the back of the head to her front; six of seven children turned to face the placenta; the head shortened front to back by 1.8 to 15.2 mm (median 11.6). Not measured: when and how fast it turns. That the shoulders stay slanted is Sills’s account and Zamurut’s, not a measurement. From her left, as drawn, the back of the head turns forward to her front; from her right it turns the mirror way. How far depends on where it starts, toward her front, her side or her back (from her left front an eighth of a turn, in a craniosacral textbook), not on the side: no source held says one side turns further.'),
              2: tr('Measured: the floor of the pelvis pressed into a funnel and the tailbone moved back (by 0.78 cm on average, 0.48 to 1.35) in seven women; in one filmed birth the head began to tip back when the back of it touched the lower edge of the pubic joint. Not imaged: the head’s birth itself. The tailbone is drawn moved back by 1.04 cm here while the head passes, inside the measured range; its direction is ours.'),
              3: tr('Not imaged by anyone: the head turning back, the shoulders and the body. The order is Sills’s (the head born, its turning back, the front shoulder, the other, the body) and the order taught to midwives and doctors (turning back and the outward turn: both named in an embryology atlas’s figure of the birth, and as the cardinal movements). That the body bends up round the pubic joint, how the legs and feet come out and how the child lies once born are ours: no text held describes them.'),
            })[G.ph] + ' ' + tr('This is one course, head first with the back of the head to her front; others are common, and none is called the right one here.'),
            source: 'corpus note 44 sections 1c and 3; corpus note 24 sections 3b, 5c-5e, 6d; corpus note 59 (the two sides); corpus note 28 section 2c; corpus note 21 section 2; Sills, Foundations in Craniosacral Biodynamics 2, ch. 5 (stage four); England, Life Before Birth, fig. 256; Agustoni, Craniosacral Therapy for Children, 14.2',
          });
          if (PL.read) {
            els.push({
              id: 'phase-reading', label: tr('A school’s reading of this step'), standing: 'lineage', standingWords: tr('A school’s reading, not a finding about the child'),
              shape: box(PL.read.x, PL.read.y, PL.read.w, PL.read.lines.length * PL.read.lh),
              what: ph.readingLong,
              setting: tr('adults’ sessions and therapists’ work; nothing in it is measured'),
              how: tr('Nothing in it was measured by the authors who give it, and no study held here links a step of birth to anything later in a life. Sills himself writes of possibilities: “It doesn’t have to come out this way.” It says nothing about any one person’s birth, and nothing in it is a fault of the mother.'),
              source: 'corpus note 44; corpus note 04; corpus note 10',
            });
          }
        }
        if (!G.full && G.T < 4.5) {
          const pc = this.panels(this.layout(e.free), G).find((q) => q.id === 'chart');
          const a = tl(pc ? pc.x : -99, pc ? pc.y : -99), b = tl(pc ? pc.x + pc.w : -99, pc ? pc.y + pc.h : -99);
          if (pc) els.push({
            id: 'chart', label: tr('The week labor began'), standing: 'woman',
            shape: { type: 'rect', x0: a.x, y0: a.y, x1: b.x, y1: b.y },
            what: tr('The due date is a calculation, 280 days from the first day of the last period. About one labor in twenty that begins by itself begins on that day.'),
            setting: tr('England 2019 to 2020, spontaneous labors (registry); the share on the day: one Australian district'),
            how: tr('By week: 37 weeks 5.1 percent, 38 12.1, 39 25.4, 40 32.5, 41 16.2, 42 and over 0.9 (care changes after 41 weeks, so that last figure is cut short); before 32 weeks 2.4, 32 to 36 weeks 5.3. In 18,708 women in one district, 5 percent began on the date and about two thirds within a week of it (abstract only). Where ovulation was known, healthy pregnancies ended anywhere across 37 days.'),
            source: 'corpus note 30 §3a, §4',
          });
        }
        return els;
      },

      // the address keeps the place on the line (x); older addresses that kept the page (stage) with its hours (T) or its place along
      // the second stage (q) open the same place
      state() { return { ...grab(this, ['x', 'manual', 'panelIx']), r: this.reached ? 1 : 0 }; },
      restore(s) {
        put(this, s, { x: [0, 1], panelIx: [0, 1e6] });
        if (!Number.isFinite(s.x)) {
          if (s.stage === 2 && Number.isFinite(s.q)) this.x = xOfQs(clamp01(s.q));
          else if (Number.isFinite(s.T)) this.x = xOfT(clamp(s.T, 0, T_FULL));
        }
        this.manual = Number.isFinite(s.manual) && s.manual >= 0 && s.manual <= WAVE_LEN ? s.manual : -1;
        this.dragAt = -99;
        this.reached = !!(s.r | 0) || this.x >= 0.9995;
      },

      describe(e) {
        const G = this.G();
        const lead = tr('One birth, head first, drawn as a cut down the middle of her lower body, on one line from the first wave to the child born.') + ' ';
        const course = tr('The whole course: the first waves, before admission, a stretch nobody has measured; the opening of the cervix, from 2 to 2.5 cm on admission to 10 cm, which took half of first labors 8.4 hours or less in the US records, the sac opening near its end; then the second stage, in the four steps a school of birth work names: entering the pelvis, where the head comes into the top of the pelvis, the back of it toward her left front; down and turning, until the back of the head is toward her front; under the pubic bone, where the head tips back and is born over the perineum; head out, then body: the head turns back, the front shoulder comes under the pubic arch, the back one over the perineum, then the body, the legs and the feet. The order of the movements is taught; their places and pace are drawn by us. The chapter ends with the child born, the cord still joining it to the placenta inside her.');
        let now;
        if (G.pre) now = tr('Now: labor begins with its first waves, far apart and short. The child lies head down and folded inside its sac and its waters, with the placenta and the cord. A small white patch above stands for what starts labor: not known in women.');
        else if (!G.full) {
          if (G.rup <= 0) now = tr('Now: the first stage. The womb tightens in waves and the cervix thins and opens; the head sinks a little; below it the sac bulges into the opening (the forewaters).');
          else if (G.T < T_FULL - 0.01) now = tr('Now: near full opening the sac opens over the cervix and the waters drain away quietly. When this happens varies widely; in some births the sac stays whole until the child is out.');
          else now = tr('Now: the cervix is fully open and the sac has opened. The head lies low, the womb and the vagina one tube.');
        } else if (G.end) now = tr('Now the child is born: wholly out of her, lying clear of her between her thighs, the cord from its navel running back into her to the placenta. The placenta and the membranes of the sac are still inside.');
        else if (G.ph === 3 && G.sub >= 0) now = tr('Now, in the fourth of the school’s steps: {words}', { words: SUB_WORDS[SUB[G.sub].id] });
        else { const ph = PHASES[G.ph]; now = tr('Now, in step {n} of the school’s four, {name}: {mech}', { n: ph.n, name: ph.name, mech: ph.mech }) + (SIDE_WORDS[G.ph] || ''); }
        return lead + now + ' ' + course;
      },

      done() { return this.reached; },

      // for the layer of voices: onset and the first stage of the opening, then the head's way, then its emergence
      voiceMoment() {
        if (this.x < X_FULL) return this.x < xOfT(1.5) ? 'onset' : 'opening';
        return uOf(qsOfX(this.x)) < 0.8 ? 'canal' : 'emergence';
      },

      age() { return { days: 268, uncertain: true }; },
    };
  },
};

export default SCENE;
