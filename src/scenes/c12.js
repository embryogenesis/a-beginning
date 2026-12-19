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
// chapter 12, lines 891-1004; notes = prenatal-psychology-corpus/notes/NN):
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

// This file keeps the scene object (state, time, the picture, layers, actions). Beside it: c12-geom.js (frames, canal path, womb walls, bones
// clearance), c12-plan.js (the one line, steps, key poses, readouts), c12-panels.js (words, plans, strip), c12-cards.js (cards, description).

import { tr } from '../i18n/i18n.js';
import { clockFree, grab, holdFor, holdKey, holdReset, put, reachedBit, reachedFrom } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { TAU, clamp, clamp01, lerp, pointInPoly, smoothstep } from '../draw/geom.js';
import { createHand } from '../draw/hand.js';
import { textWidth } from '../draw/measure.js';
import { hardIdsForChapter } from '../data/hard.js';
import { childGeom, drawChild, drawPelvisSide, pelvisGeom } from './figures-birth.js';
import { drawCord, drawMembranes, drawPlacentaSection, placentaSectionGeom } from './body.js';
import { C13, C13F, LEAN_P, MAT, MONS, PL_Y0, PL_Y1, SAC_GAP, SAC_IN, SEAT, S_OUT, THIGH_DN, THIGH_UP, UCX, W13, WALL_T, WU, backWallX, bandW, clearOfBone, interp, keys, lean, lerp2, offs, pathAt, resample, rotv, sOfPoint, sOfY, toM, toW, unlean, wombOpen, wombRing, wombWalls, wrapA } from './c12-geom.js';
import { BORN, CM_A0, CM_H, EXT_B, EXT_Q, HOURS_RATE, KEYS, LAT, LAT_LEN, LAT_MAX, LEG_FOLD, RUP_T0, SEGS, STOPS, STOP_LIST, SUB, T_FULL, U_END, WAVE_LEN, X_ADM, X_FULL, bump, keyAt, openingCm, phaseOf, qOf, qsOfX, readTwo, readoutsAll, subOf, tOfX, uOf, waveAt, xOfQs, xOfT, xOfU } from './c12-plan.js';
import { PANELS } from './c12-panels.js';
import { CARDS } from './c12-cards.js';

const SCENE = {
  _dbg: { KEYS, uOf, qOf, SUB, STOPS, STOP_LIST, X_ADM, X_FULL, U_END, xOfT, xOfQs, xOfU, tOfX, pathAt, offs, toW, toM, lean, wombOpen: (sq, inset) => wombOpen(sq, inset), WALL_T, readoutsAll },
  id: 'c12',
  chapter: 12,
  title: tr('Birth'),
  blurb: tr('onset, opening, descent and turning, emergence'),
  built: true,
  stripRows: (W) => (readTwo(W) ? 90 / 74 : 1), // rows the shell keeps under the picture for this scene's time strip (DEVELOPMENT.md, "The regions"); a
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
      ...PANELS,
      ...CARDS,
      e: env,
      sceneRungs: SCENE.rungs, // read by fitRungs (c12-panels.js)
      x: x0, // 0..1 along the one line, from the first wave to the child born
      life: 0,
      dragAt: -99,
      manual: -1, // seconds into a wave begun by the button
      reached: x0 >= 0.9995,
      panelIx: 0, // on a phone: which small plan is shown

      // ------------------------------------------------------------ time
      // the line runs at the clock's rate: before admission at the drawing's own seconds (ours), then the hours from admission, then the
      // second stage in its median 1.1 hours
      update(dt, e) {
        this.life += dt;
        if (this.manual >= 0) { this.manual += dt * 8; if (this.manual > WAVE_LEN) this.manual = -1; }
        if (clockFree(this) && this.x < 1) {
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
        const off = 28, wall = wombWalls(G.sq, 0).front.map((p) => this.shr(p, G));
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
      // (the labels are kept as pictures by the shell's hand, src/draw/hand.js; what is kept here are the layers)
      lcache() { return this._lc || (this._lc = { t: new Map(), frame: 0, boil: -1 }); },
      lbegin(e) {
        const lc = this.lcache();
        lc.frame++;
        if (lc.boil !== e.boil) { // the boil moved on: the pictures of the boils before are not wanted again
          lc.boil = e.boil;
          for (const T of lc.t.values()) T.ck = T.ck.map((k, i) => (T.cb[i] < e.boil ? '' : k));
        }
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
          if (T.seen !== full) { T.seen = full; fn(e, g); return; }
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
      // ahead of the boil: one layer of the next boil's picture, from what this frame laid down (the labels' pictures are made ahead by the shell's hand)
      lahead(e) {
        if (e.still || e.reduced || this.noTile || !this._lc) return;
        const lc = this._lc, nb = e.boil + 1;
        for (const T of lc.t.values()) {
          if (T.used !== lc.frame || !T.job || T.ck.includes(T.job.base + '|' + nb)) continue;
          const j = T.job;
          this.lbuild(e, T, j.base, nb, j.R, j.m, j.fn, j.scale, 1 - T.last);
          break;
        }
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
        this.layer(e, g, 'soft', G.W + '|' + G.born, RA, (eX) => {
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
            const hs = e.hand;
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
        const hit = (r, q) => r[0] < q[2] + 5 && r[2] > q[0] - 5 && r[1] < q[3] + 3 && r[3] > q[1] - 3;
        const onForm = (r) => forms.some((P) => [[r[0], r[1]], [r[2], r[1]], [r[0], r[3]], [r[2], r[3]], [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2]].some(([x, y]) => pointInPoly(P, x, y)));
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
        const ci = C.cord[Math.round(C.cord.length * 0.6)];
        const out = G.born > 0.5; // the child born: the words say what is out and what is still inside
        {
          call(out ? tr('the child, born') : tr('the child'), -70, -50, C.B.shoulder[0], C.B.shoulder[1], 'right', 'kid');
          call(tr('pubic bone'), -80, 36, symC[0] - 4, symC[1], 'right', 'pub');
          call(tr('sacrum'), 70, -26, PGm.sacPost[0] + 2, PGm.sacPost[1], 'left', 'sac');
          call(tr('tailbone (coccyx)'), 56, 40, PGm.tip[0] + 5, PGm.tip[1] + 3, 'left', 'cocc');
          call(tr('lumbar spine'), 90, -50, PGm.l4c[0] + 10, PGm.l4c[1] - 30, 'left', 'lum');
          if (wide) { const wallF = wombWalls(G.sq, 0).front.map(shr)[6]; call(tr('the womb'), -90, -30, wallF[0], wallF[1], 'right', 'womb'); }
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
        const hw = h;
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
          holdKey(this);
        }
      },
      onDrag(p, e) {
        holdFor(this, p.phase);
        if (p.phase === 'end') return;
        if (p.phase === 'start') return;
        const dpx = p.dx * p.scale;
        this.x = clamp(this.x + dpx / (0.8 * e.width), 0, 1);
        if (this.x >= 0.9995) { this.x = 1; this.reached = true; }
      },

      // the address keeps the place on the line (x); older addresses that kept the page (stage) with its hours (T) or its place along
      // the second stage (q) open the same place
      state() { return { ...grab(this, ['x', 'manual', 'panelIx']), r: reachedBit(this) }; },
      restore(s) {
        put(this, s, { x: [0, 1], panelIx: [0, 1e6] });
        if (!Number.isFinite(s.x)) {
          if (s.stage === 2 && Number.isFinite(s.q)) this.x = xOfQs(clamp01(s.q));
          else if (Number.isFinite(s.T)) this.x = xOfT(clamp(s.T, 0, T_FULL));
        }
        this.manual = Number.isFinite(s.manual) && s.manual >= 0 && s.manual <= WAVE_LEN ? s.manual : -1;
        holdReset(this);
        this.reached = reachedFrom(s, this.x >= 0.9995);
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
