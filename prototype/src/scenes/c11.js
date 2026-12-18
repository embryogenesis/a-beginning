// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 11, In the womb (weeks 10 to 40 from the last period; weeks 8 to 38 since conception).
//
// One scene. The child grows from a body of about 35 mm in a sac of about 46 mm, with room to spare, to a child at
// term that fills the room. The strip runs along the weeks; one clock lets them pass in ten minutes. Three rungs: her
// body around, the room with the child, the child's hand and face. The child lives through the weeks (figures-womb.js:
// the movements each stretch of weeks has in the sources, the skin, hair and vernix that come, the turn head down), and
// the play is contact from outside: a finger laid on the front of her belly (drag, or the button), a voice (her own, or
// one from outside), a light on her belly (from 33 weeks), and a day that runs past (the hours of her meals, evening
// and night). The child answers the way it was measured to answer, from the week it was measured, and does not before.
//
// What is measured is drawn in firm ink (a bracket for a length); every body is dotted: no week-by-week body surface
// exists (the traced outlines of chapter 10 stop at week 8 since fertilisation), so the outline, the posture, the look of
// skin and hair, and how each movement looks are ours. The movements' weeks and rates are the sources'.
// The child itself is one jointed figure (figures-womb.js: childRig, drawChild): a skeleton of joints (head on its pivot, a bowed spine,
// shoulder, elbow, wrist, hip, knee, ankle) with shaped outlines round it, a head in profile that changes between week 10 and term, hands with
// four fingers and a thumb, feet with heel, sole and toes. Its sizes are the measured ones where a table holds them: crown-rump (the line below),
// head circumference, abdominal circumference, thigh and upper-arm bone from 14 weeks (note 23 s2e, tables 7 to 10, 1,362 women); every outline,
// angle and the whole face are drawn by us from proportion. The hand is the dotted one because the posture of every moment is ours.
//
// HER BODY (figures-womb.js, "HER BODY": herPlan, herBody, herBones). She stands, seen from the side, her front to the right; the picture of her runs from the neck
// to the thighs and fades at both ends. The height of the top of her womb above the pubic bone, by tape along the belly (16.0 cm at 16 weeks ... 38.0 at 40; note 37,
// PAP16; the table FUNDAL_NODES below), is MEASURED, and the belly is drawn to it: at every week from 16 the belly line from the top of the pubic bone to the skin over
// the top of the womb is that long (herPlan solves the room's height, its lower pole standing in the pelvic inlet; the weeks between the measured ones are a straight line of ours; the tape is
// drawn along the belly, in firm ink at the measured weeks). Textbook (Moore): the womb grows out of the pelvis in the first trimester, stands at the navel at 20
// weeks (the belly line passes the navel there) and in the epigastrium at 28-30; the viscera are pushed aside, the front muscles stretched. Cited from abstracts
// (note 37 s5, s6): the womb's back lies against the spine, the trunk's centre of mass moves in front of the hips and the lumbar spine compensates, the ribcage
// changes shape and not volume, the breasts grow. Ours: the line of her body, the curve of her back and how it deepens, her lean, the tilt of her pelvis, the lean of
// the womb, the ribs, the navel mark. Her pelvis, sacrum, fifth and fourth lumbar bones are the TRACED bones of chapter 12 (figures-birth.js: pelvisGeom, toScene,
// BONE_K; one CT, bone only), turned upright and drawn faint BEHIND the womb (hidden where it covers them); the bones above them are copies of the fourth lumbar bone (ours). The belly wall at the
// place the hand strokes is drawn in layers: womb wall 0.65 cm (294 women), muscle 0.48 cm, skin 0.20 cm (model inputs), the fat the rest of 3.3 cm. NOT drawn, because
// the notes hold nothing: where the womb stands before 16 weeks, the bowel, stomach and bladder, any lowering of the womb before labour ("lightening"), the navel
// flattening. THE ROOM (second pass; it was 405 by 300 mm inside at term, larger than chapter 12's womb for the same child): from 16 weeks its height is what the tape gives (the
// lower pole in the pelvic inlet, as chapter 12's womb has it against the same bones; its top where the belly line is the tape's length), its width a ratio of that height that is
// ours (0.85 to 30 weeks, 0.62 at 40: chapter 12's womb is 228 wide for 363 high outside). Inside: 171 by 145 mm at 20 weeks (it was 232 by 186), 278 by 236 at 30 (332 by 247),
// 366 by 227 at 40 (405 by 300); outside 380 by 241 at 40 against chapter 12's 363 by 228 (the belly line differs). The room is no longer larger than the child's reach in every
// pose (the child is the sourced thing, the room's size between the tape heights is ours): where a limb or the head reaches the water's edge the wall gives there (ours).
//
// AGE: the strip counts weeks since the last period (GA); almost every figure below is counted so. The shell's age
// block also gives weeks since conception (GA - 2, by the shell's rule). Where a source counts from fertilisation
// (the textbook length table, Moore, Sadler, Larsen) the weeks are moved two weeks on; this is said in the card.
//
// Figures and locators (docs = fact sheet chapter 11, lines 738-890, and band 1102-1172; TIMELINE chapter table row
// 11, "The child's periphery", "The rhythms under the journey", "What reaches the child from outside"; note 54 = the
// fact base of this redraw, its section A movement, B interaction, C body and surround, 5 week table, 6 moments, 7 corrections):
//   sac at week 10: 46.5 mm (P5 37 - P95 57.5), embryo 34.5 mm (29.0 - 41.2), yolk sac 5.3 mm; 30,416 IVF-dated
//     pregnancies, ultrasound ............................................ note 31 s3a (Ouyang 2020, Table 3)
//   yolk sac "peak of nearly 6 mm at 10 weeks ... just over 4 mm by 12 weeks" (a review citing Jauniaux 1991, cited) ... note 31 s3b; note 55 s B1, B2, E
//     the sac's end, as note 55 gives it (weeks from the last period, scans of living women unless said): morphological signs of degeneration "after 9 weeks" in 10 sacs from
//     terminations, size falling after 10 weeks (JAU91, BUR25) or after 11 (STA96), "disappearance after 12 weeks" (STA96), "sometimes persist even to the 13th week" (TAN12b), 25 of
//     282 women still with a sac of 5.6 mm or more at 12 to 13 weeks and 6 days (TAN12b); JAU91, STA96, TAN12b read from the summary only. Drawn: 5.3 mm at week 10 (the median of
//     799 IVF pregnancies, OUY), a little over 4 mm (4.2) at 12, present to the end of week 12 and gone at week 13 (one choice; the sources run from 12 to 13+6). The remnant is
//     pear-shaped about 5 mm at week 10 in a textbook photograph (MOO), so it is drawn pear-shaped. The vitelline circulation "regresses by about 10 weeks" (DEG21), the free vein seen
//     "even at 9-10 weeks" (JIN22, unpublished): the vein's short tail from chapter 10 fades over the week after 10 (ours). Lies in the chorionic cavity between chorion and amnion at
//     week 10 (MOO), never touching the chorion (BUR25, CIN17).  The amnion and chorion meet around weeks 14-16 (below): after the sac has gone.
//   amnion and chorion fuse about 14-16 wk; 28 % apart at 16 wk (91/325); all fused at 37-42 wk .. note 31 s3c (Lin 2025)
//   crown-rump by four-week bins (fertilisation age, textbook; shown +2 weeks): 9-12 wk 5-8 cm, 13-16 9-14, 17-20 15-19,
//     21-24 20-23, 25-28 24-27, 29-32 28-30, 33-36 31-34, 37-38 35-36 cm ... note 07 s2e (Sadler Table 8.1)
//   between the bins the line is ours (through the middle of each bin) ....... invented
//   head circumference P50 14 wk 100 mm, 20 wk 173, 28 wk 264, 32 wk 296, 36 wk 321, 40 wk 342 (1,362 women);
//     the drawn head is that circumference / pi, mine; before 14 wk half the crown-rump (textbook) .. note 23 s2e; note 07 s2e;
//     head about half of the crown-heel length at 11 wk, head and belly equal in circumference at about 38 wk (textbook, +2) ... note 54 C (MOO)
//   estimated weight P50 14 wk 90 g ... 40 wk 3,617 g (formula weight, not weighed); weighed at 40 wk 3,336 / 3,519 g .. note 23 s2e-f
//   water (modelled from 12 studies, 705): 8 wk 12 mL, 12 wk 59, 16 wk 180, 20 wk 373, 24 wk 591, 28 wk 773, 33 wk 873,
//     36 wk 837, 40 wk 670; at term 450 mL (17 women, caesarean) ....... note 27 s8; note 23 s7
//   water turnover: textbook "replaced every 3 hours"; swallowing turns over 60-70 % of the water's protein a day (cited);
//     urine into the water from 11-14 wk (textbook, +2); urine 12.3 mL/h at 25 wk, 14.4 at 30, 56.1 at 35, 90.7 at 40
//     (120 women, 3D ultrasound, abstract), about 2.2 L a day on that rate, not reconciled with 670 mL held ... note 54 C (SAD, PIO10, MAG14)
//   placenta: volume 200 cm3 at 16 wk, 1,000 cm3 at term; greatest extent 110 mm at 16 wk, 200 mm at term; thickness
//     (MRI) 42 -> 58 mm; (ultrasound, pooled) 12 wk 13.2 ... 40 wk 39.9 mm; 169 women, 261 scans ... note 31 s4c (Andescavage 2021; Alizadeh 2026)
//   the weeks between 16 and term: a straight line between the two measured ones (ours) ... invented
//   placenta "migration": a low placenta persisted to delivery in 12 % (15-19 wk) ... 73 % (32-35); only in women with a low
//     placenta, not a move of the whole organ (714 pregnancies, abstract) ..... note 54 C (DAS02); not drawn
//   cord at birth, median by week of birth: 28 wk 40.5-42.1 cm, 32 wk 46.3-49.0, 36 wk 51.9-55.5, 40 wk 57.5-62.1
//     (797,096 births, Norway) ............................................ note 23 s3 (addendum)
//   cord 17-21 wk "probably extrapolated": not used ......................... note 23 s3
//   Wharton's jelly area 16.3 mm2 at 13 wk ... 131.3 at 32, stable to 40 (2,189 pregnancies, ultrasound); coiling 0.21 a cm,
//     left twist 7 : 1 (delivered cords) ..................................... note 54 C (BAR11, STR94, PAT10)
//   the maternal blood among the villi: from about 10-12 wk, continuous Doppler flow from 11.7 wk, oxygen < 20 -> > 50 mmHg
//     between 8 and 12 wk (abstracts) .................................... note 31 s3d; TIMELINE band paragraph
//   belly wall in the last months, skin to the inside of the womb: skin 0.20 cm, fat 1.0-2.5, muscle 0.48, womb wall 0.60,
//     total 2.28-3.76 cm (model inputs from the literature) ..................... note 34 s11 (ISA25 Table 3), note 54 s7; drawn at the stroke place, the fat the rest of 3.3 cm
//   the womb's own wall: 0.64 cm at 20 wk, 0.67 at 25, 0.69 at 30, "approximately constant" (294 women, ultrasound model);
//     its volume 1.459 L at 20 wk, 2.637 at 25, 4.189 at 30 ................... note 37 (SOK10 Table 2); note 54 C
//   fundal height (tape, pubic bone to the top of the womb): 16.0 cm at 16 wk, 20.0 at 20, 24.0 at 24, 27.5 at 28, 31.5 at 32,
//     35.0 at 36, 38.0 at 40 (4,239 women, 8 countries) ........................ note 37 (PAP16 Table 2); note 54 C; her belly is drawn to these (HER BODY, above)
//   Braxton Hicks tightenings at home from 20 wk: none in 73 % of hours, fewer than 4 an hour in 96 %; 95th centile 1.3 an
//     hour (21-24 wk) to 4.9 (38-40 wk); two thirds at night from 24 wk (abstracts) .. note 54 C (MOO94, RAI23)
//   touch: arm 6.26 vs 3.28 a minute, head 5.32 vs 2.78, mouth 1.27 vs 0.34 (first minute; 23 fetuses, 21-33 wk,
//     Dundee, one laboratory); third trimester arms crossed 0.00 vs 0.41; self-touch 0.74 vs 0.26 a minute in the third vs
//     second trimester; from the third trimester the child touches the wall longer and itself less while she strokes
//     (28 fetuses, abstract) ................................................ note 34 s2 (rows 1.1-1.5, 1.9); note 54 B
//   hand-to-face first seen at 10+0 (earliest of 11), "rather common and clearly visible from 12 weeks", all subtypes from 13
//     (25 fetuses, 4D, abstract); breathing 10+2, jaw opening 10+4, yawn first seen 11+3 (one yawn each in the earliest children; none
//     before 15 wk in another study), sucking and swallowing 12+4 (not every child before 15-16; consistent from 18-20); all 16
//     patterns present by 15 wk (11 fetuses) ................................ note 27 s2b; note 54 A, s7
//   startle about 42 an hour at 9 wk, about 30 at 10, about 14 from 14 to 19 wk (medians read off a figure, 12 fetuses); startle
//     and general movement: "no special relationship" in the count, "often induce" in a review ........ contested; note 54 A
//   general movement 12.5 % of the time at 10 wk, 11.5-15.5 to 19, 9 % at 21, 7 % at 29, 4 % at 37 (12 fetuses) ... note 54 A (DV85, DV88)
//   hiccups about 100 an hour at 11-17 wk, up to 20 % of the time, a jerk every 1-3 s, longest bout 6 min 16 s; one study of 50
//     found them in 22 % of children, at most 2 in 10 minutes (contested) ................ note 54 A
//   changes of position: a peak at 13-15 wk, up to about 20 an hour (read off a figure), a whole turn in as little as 2 s;
//     somersaults at 20; rarer after 20-22 ........................................ note 54 A (DV82, PIO10)
//   feet on the wall from 14-15 wk; a crouched push of 6-10 s and a sudden release; from 22-25 one or both feet almost always on the
//     wall ......................................................................... note 54 A; note 14 s2, s6
//   sitting with the hands on the knees at 16-20 wk; supine to 13 wk; back arched at 14-16 ...... note 54 C (PIO10)
//   cord grasped when it strikes the palm from 24-25 wk (4-6 s); squeezed in MRI at 27 wk ........ note 54 A (PIO10, EIN21)
//   the mouth opens before the hand arrives: the share rises about 8 % a week from 24 to 36 wk (15 fetuses, abstract) .. note 54 A (REI14)
//   thumb in the mouth 1-2 s; sustained thumb-sucking "not frequent"; coordinated suck 30-40 wk, integrated bursts 34-36 ... note 54 A (PIO10)
//   breathing: 2 % of the time at 10 wk to 6 % at 19; rises in the 2nd and 3rd hour after meals at 30-31 wk (20 women, 24 h,
//     abstract); at 38-39 wk the troughs before meals were not there and breathing is least between 19 h and 24 h ... note 54 A (DV85, PAT80)
//   movement near term: peak between 21 h and 01 h at 38-39 wk, longest absence 75 min (31 women, 24 h, abstract); rest up to
//     45 min at term (cited) ................................................... note 54 A (PAT82, DVF06)
//   states: four, recognised at 38 and 40 wk, before 36 wk the coincidences judged chance; shares 24-30 %, about 65 %, about 3 %,
//     9-16 % (cited); every 90 min (14 low-risk fetuses, abstract) ..................... note 54 A (NIJ82, EIN21)
//   eyelids: cannot open before 23-24 wk then briefly; blinking 23-26 (cited); textbook: begin to open GA 27-28 (+2); draw closed to 26 ... note 54 A, s7
//   light on the belly: more head movement, eye movement stays raised after, 94 fetuses at 33-36 wk (a 650 nm source); the
//     face-like pattern at 26, 31, 37 wk is contested ......................... note 54 B (DON20, RON25)
//   mother's live voice at 36 wk: movement falls within about 8 s in the 40 children whose mothers had been awake and talking; in
//     the 29 whose mothers had rested silently, heart rate rose 5.8 a minute and movement spiked (69 fetuses) ... note 54 B (VOE13)
//   tone responses from 19 wk (500 Hz first), 96 % to 250 and 500 Hz by 27 wk, all at 33-35 wk (loudspeaker on the belly,
//     abstract); blink to a buzzer on the belly from 16 wk (cited) ........... note 54 B (HES94, GER00)
//   skin, hair, vernix, fat, nails: textbook, weeks moved +2 ................................. note 54 C (MOO, SAD, LAR)
//   head down: breech 24.4 % at 28 wk, 3.7 % at 37 (4,024 patients, ultrasound, abstract); no share found before 28 ... note 54 A (HIL90)
//   child's heart: 174 a minute at 10 wk, 170 -> 155 from 10 to 14 wk (abstract), no value held for 14-20 wk,
//     about 141 before 28 wk, about 136 at term ........................... note 32 s2 (TIMELINE "rhythms")
//   mother's heart at rest 79 -> 87 a minute from 10 to 40 wk (pooled) ...... note 32 s3 (TIMELINE "rhythms")
//   sound: background about 65 dBA, mostly below 100 Hz, in labour (8 women); her voice about 5 dB louder, others lose 2-3 dB ... note 32 s8; note 27 s5; note 34 s3
//   twins: contact through the membranes from 9-13 wk; about a third of movements by 20-25 wk (30 pairs) ... note 14 s4
//     (the scene draws no twin: they are a card only)

// Added from Grossinger 2000 via corpus note 41 (stories only, nothing drawn; no genitals are drawn on the shared body): fact.11.eyes-closed
// (closing checked, reopening textbook), fact.11.one-set-two-ways (checked in substance), fact.11.white-coat and fact.11.testes-travel (textbook
// retellings, unchecked), fact.11.placenta-sibling (lineage: Redgrove quoted).

import { grab, put } from './state.js';
import { tr, trn, fmtNum } from '../i18n/i18n.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { textWidth, thinLabels } from '../draw/measure.js';
import { hardIdsForChapter } from '../data/hard.js';
import { drawCord, cordRoute, drawPlacentaSection, placentaSectionGeom, drawMembranes } from './body.js';
import { pearPts } from './figures-cord.js';
import { programme, ev, plateau, skinLook, childRig, drawChild, poseFromOld, footFlat, fitInside, childPoints, growthAt, stateOf, STATE_CYCLE_S, herPlan, herBody, herBones, HER_WALL, HER_LAYERS } from './figures-womb.js';

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const W0 = 10, W1 = 40; // weeks since the last period
const HER_Y0 = -412, HER_Y1 = 318; // the part of her standing frame the far rung shows (mm): the neck to the upper thigh
const WEEK_S = 604800;

function interp(nodes, w) {
  if (w <= nodes[0][0]) return nodes[0][1];
  for (let i = 1; i < nodes.length; i++) {
    if (w <= nodes[i][0]) { const [a, va] = nodes[i - 1], [b, vb] = nodes[i]; return lerp(va, vb, (w - a) / (b - a)); }
  }
  return nodes[nodes.length - 1][1];
}

// crown to rump, mm: week 10 median (measured), then through the middle of each textbook bin (ours between)
const CRL_NODES = [[10.5, 34.5], [12.5, 65], [16.5, 115], [20.5, 170], [24.5, 215], [28.5, 255], [32.5, 290], [36.5, 325], [40, 355]];
const CRL_BINS = [[11, 14, 50, 80], [15, 18, 90, 140], [19, 22, 150, 190], [23, 26, 200, 230], [27, 30, 240, 270], [31, 34, 280, 300], [35, 38, 310, 340], [39, 41, 350, 360]];
const HC_NODES = [[14, 100], [20, 173], [28, 264], [32, 296], [36, 321], [40, 342]];
const WEIGHT_NODES = [[14, 90], [20, 330], [24, 665], [28, 1189], [32, 1901], [36, 2745], [40, 3617]];
const FLUID_NODES = [[8, 12], [12, 59], [16, 180], [20, 373], [24, 591], [28, 773], [33, 873], [36, 837], [40, 670]];
const THICK_NODES = [[10, 10], [12, 13.2], [16, 18.1], [20, 20.9], [24, 25.0], [28, 29.0], [32, 33.1], [36, 36.0], [40, 39.9]]; // mm, ultrasound pooled; before 12 wk ours
const CORD_NODES = [[28, 413], [32, 476.5], [36, 537], [40, 598]]; // mm, medians at birth
const ROOM_NODES = [[10, 2.7], [13, 2.0], [16, 1.6], [20, 1.42], [24, 1.32], [30, 1.24], [36, 1.18], [40, 1.14]]; // room height / crown-rump: OURS
const WALL_NODES = [[20, 6.4], [25, 6.7], [30, 6.9]]; // the womb's own wall, mm (294 women at term, ultrasound model; held beyond 30 wk: "approximately constant")
const FUNDAL_NODES = [[16, 160], [20, 200], [24, 240], [28, 275], [32, 315], [36, 350], [40, 380]]; // fundal height, mm, tape
// the room (the child's room): from 16 weeks its half height is what the tape gives (herPlan solves it: the room's lower pole stands in the pelvic inlet, its top is where the
// belly line from the pubic bone is the tape's length), its width is the height times a ratio of ours; before 16 weeks the sac's room is the old line (the crown-rump length times
// a ratio, ours) drawn in the scale of the room of 16 weeks. Where it lies in her and the line of her body round it are figures-womb.js (herPlan, herBody).
const WIDTH_RATIO = [[10, 0.85], [30, 0.85], [36, 0.68], [40, 0.62]]; // width / height of the room: OURS (chapter 12's womb at 40 weeks: 228 / 363 outer)
const roomDims = (w) => { const H = interp(CRL_NODES, w) * interp(ROOM_NODES, w), ratio = interp(WIDTH_RATIO, w); return { a: H / 2, b: (H * ratio) / 2, ratio }; };
const HER = herPlan(roomDims, FUNDAL_NODES);

const crlOf = (w) => interp(CRL_NODES, w);
const headD = (w) => (w < 14 ? 0.5 * crlOf(w) : interp(HC_NODES, w) / Math.PI);
const placentaExt = (w) => (w >= 16 ? lerp(110, 200, (w - 16) / 24) : lerp(40, 110, (w - 10) / 6));
const wallOf = (w) => interp(WALL_NODES, w);

const childBpm = (w) => (w < 10.5 ? 174 : w < 14 ? lerp(170, 155, (w - 10) / 4) : w < 20 ? null : w < 28 ? 141 : lerp(141, 136, (w - 28) / 12));
const motherBpm = (w) => lerp(79, 87, (w - 10) / 30);

const pulseOf = (ph, wd = 0.12) => { const f = ph - Math.floor(ph); return f < wd ? Math.pow(Math.sin((Math.PI * f) / wd), 2) : 0; };
const beat = (ph) => Math.pow(Math.max(0, Math.cos(TAU * (ph - Math.floor(ph)))), 10);

function ellipsePts(cx, cy, rx, ry, n = 48, a0 = 0, a1 = TAU) {
  const out = [];
  for (let i = 0; i <= n; i++) { const t = lerp(a0, a1, i / n); out.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); }
  return out;
}
// the same with local pushes outwards (the child's feet against the wall): bulges = [{th, amp, sig}] by the ellipse's own angle
function ringPts(cx, cy, rx, ry, n, bulges) {
  if (!bulges || !bulges.length) return ellipsePts(cx, cy, rx, ry, n);
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * TAU;
    let off = 0;
    for (const b of bulges) { let d = Math.atan2(Math.sin(t - b.th), Math.cos(t - b.th)); off += b.amp * Math.exp(-(d * d) / (b.sig * b.sig)); }
    out.push([cx + (rx + off) * Math.cos(t), cy + (ry + off) * Math.sin(t)]);
  }
  return out;
}
const shiftY = (pts, dy) => pts.map((p) => [p[0], p[1] + dy]);

// ---------------------------------------------------------------- the words of the weeks (the repertoire card)
// Each stretch of weeks: what the child does in the sources, and what the picture does differently. Weeks from the last period.
const REPERTOIRE = [
  [10, 12, tr('It startles about 30 times an hour at 10 weeks, one every two minutes (the middle value, read off a figure), and moves its whole body for about an eighth of the time (12.5%). It hiccups in bouts, breathes in bouts from 10 weeks 2 days, stretches now and then, and puts a hand to its face (first seen at 10 weeks 0 days in the earliest of 11 children; not yet common), rubbing the temple and forehead. The legs begin to move at 10 to 11 weeks. It lies on its back, the limbs floating, and touches the wall little.')],
  [12, 14, tr('From 12 weeks the hand at the face is “rather common and clearly visible” (12 children scanned weekly); from 13 every kind of hand-to-head movement is seen. The jaw opens, about 30 times an hour. All 12 children breathe in bouts from 13 weeks. Turning over comes to its peak at 13 to 15 weeks, up to about 20 changes of position an hour, a whole turn in as little as 2 seconds. Hiccups run about 100 an hour. The first yawn was seen at 11 weeks 3 days in one child; another study saw none before 15 weeks.')],
  [14, 16, tr('The feet are on the wall from 14 to 15 weeks: stepping, cycling, and a crouched push of 6 to 10 seconds that ends in a sudden release (a “locust” jump at 16 weeks). The back is arched. The palm and the back of the hand both touch the face. The first lanugo shows at about 14 weeks. The face is “impassively blank” before 14 to 16 weeks; from 15 to 16 the corners of the lips are now and then drawn up for a second or two. Startles come about 14 times an hour.')],
  [16, 20, tr('It sits with its hands on its knees and holds its head up (16 to 20 weeks), presses its fists on its eyes (16 to 18), and touches the wall and the placenta, which it hardly did before 16 to 18. Somersaults at 20 weeks. Sucking and swallowing are steady from 18 to 20. The lip-corner pull is more regular at 18 to 20, mostly at rest. Breathing fills about 6% of the time at 19 weeks. The sources describe hiccup bouts up to 17 weeks, and none is drawn after that. She first feels it move at about 18 to 20 weeks.')],
  [20, 24, tr('By 22 to 25 weeks it can no longer lie on its back, and one or both feet are almost always against the wall; complete turns are rarer after 20 to 22 weeks. The tongue licks its hands from 20 weeks and the cord and placenta from 23 to 25; the hands touch each other on purpose only after 23. Lanugo is abundant and head hair and brows can be seen at 22 weeks (textbook, two weeks added). Startles are not counted after 20 weeks, so none is drawn. A stroked belly brings more arm, head and mouth movement in the study of 21 to 33 weeks (pooled).')],
  [24, 28, tr('From 24 to 25 weeks it grasps the cord when it strikes the palm, for 4 to 6 seconds; at 27 weeks one MRI showed it squeezing the cord. From 24 to 36 weeks the mouth opens before the hand arrives, more often with each week. A yawn at about 25 weeks is the full one: the mouth wide, the brows raised, 8 to 10 seconds, all other movement stopping. The lids cannot open before 23 to 24 weeks, then only briefly; they are drawn closed to about 26. The skin is wrinkled and dark pink to red, vessels showing.')],
  [28, 33, tr('Clusters of rapid eye movements come from about 30 weeks. Her meals now show in its breathing: more in the second and third hour after she eats (30 to 31 weeks, 20 women). Coordinated sucking and swallowing are seen from 30 weeks, still immature at 32 to 34. General movement is about 7% of the time at 29 weeks. Between 28 and 37 weeks the share of children lying breech falls from 24.4% to 3.7%. Fingernails by 26 and toenails by 28 weeks; the skin turns pink and smooth and the limbs round (32 to 36).')],
  [33, 37, tr('A light on the belly brings more head movement, and the eyes keep moving after it goes (94 children, 33 to 36 weeks). Sucking and swallowing are joined in bursts at 34 to 36 weeks. States of rest and waking are just forming; wakefulness is not seen before 36 weeks. At 36 weeks her live voice stills the child within about 8 seconds if she had been talking, and startles it if she had been resting in silence (69 children). Fat is about 8% of the weight at 32 to 36 weeks.')],
  [37, 40.01, tr('Four states are seen at 38 and 40 weeks and come round about every 90 minutes: quiet sleep (24 to 30% of the time), active sleep (about 65%), quiet awake (about 3%), active awake (9 to 16%; the shares are cited from a review). The most movement is between 21 h and 01 h at 38 to 39 weeks; the longest rest near term was 45 minutes in a review and the longest absence of movement 75 minutes in one study of 24 hours. General movement is about 4% of the time at 37 weeks. Breathing is least in the evening and rises between 4 h and 7 h. The movements are smaller, because there is less room, and stronger.')],
];
const repertoireWords = (w) => (REPERTOIRE.find((r) => w >= r[0] && w < r[1]) ?? REPERTOIRE[REPERTOIRE.length - 1])[2];

const DAY_S = 48; // seconds for the hours of a day to pass
const MEALS = [[8, tr('breakfast')], [13, tr('lunch')], [19, tr('dinner')]]; // the hours of her meals are ours
const STATE_NAME = { qs: tr('quiet sleep'), as: tr('active sleep'), qa: tr('quiet awake'), aa: tr('active awake') }; // by the state's id (figures-womb.js)
const hhmm = (h) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`; // i18n-skip: digits

const scene = {
  id: 'c11',
  chapter: 11,
  title: tr('In the womb'),
  blurb: tr('movement, touch, hearing, growth and crowding (weeks 10 to 40 from the last period)'),
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: tr('Let the weeks pass, or drag a finger down the front of her belly.'),
  thresholdText: tr('The child is at term. The way on goes through birth.'),

  clocks: [
    { id: 'weeks', label: tr('Months'), rate: (30 * WEEK_S) / 600, sentence: tr('One second here is about eight and a half hours there. The thirty weeks pass in ten minutes. The small beating marks keep their own time.') },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. The weeks hardly move; the beats and the answers run at their measured pace.') },
  ],
  defaultClock: 'weeks',

  rungs: [
    { id: 'body', label: tr('Her body around'), x: 0, y: -60, span: 900, spanUm: null },
    { id: 'room', label: tr('The room and the child'), x: 0, y: 0, span: 140, spanUm: null },
    { id: 'face', label: tr('The child’s hand and face'), x: 0, y: 0, span: 50, follow: 1, spanUm: null },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.11.never-quiet', at: 40 },
    { id: 'fact.11.eyes-closed', at: 75 },
    { id: 'fact.11.two-sacs', at: 110 },
    { id: 'fact.11.her-voice-loudest', at: 170 },
    { id: 'fact.11.one-set-two-ways', at: 200 },
    { id: 'fact.11.a-hand-on-the-belly', at: 235 },
    { id: 'fact.11.room-runs-out', at: 290 },
    { id: 'fact.11.white-coat', at: 330 },
    { id: 'fact.11.testes-travel', at: 380 },
    { id: 'fact.11.fluid-renewed', at: 430 },
    { id: 'fact.11.placenta-sibling', at: 470 },
  ],

  hard: hardIdsForChapter(11),

  invented: [
    tr('the child’s outline: one jointed figure drawn from proportion (the lengths are measured where a table holds them, from 14 weeks the head, belly, thigh bone and upper-arm bone; before 14 weeks the line for the belly, thigh and arm, and the head’s share between the textbook half at 10 weeks and the table at 14, are ours); the length of spine and head together (the crown-rump line with 4% for the curve of a child lying neutral), the shape of the trunk (the rows of chapter 12’s term child, scaled by the belly), the shin, forearm, hand and foot lengths against the bones, the thickness of every limb, its posture, how it drifts and turns: no body surface exists for any week'),
    tr('the face, week by week: the profile drawn at 10 weeks and at term and everything between (a high forehead and small face early, the nose, lips and chin growing out, the ear low and small and then rising to its place), where the eye, brows, lashes, nose and mouth lie, the closed lids as a bulge, the open mouth, the tongue, the hand with its four fingers and thumb and the foot with its toes, and the angle every joint bends to (each joint bends one way only)'),
    tr('every pose and every movement as a movement: which week brings which movement is from the sources, how it looks is ours (the angles, the speed inside a movement, which hand, which way it turns)'),
    tr('how often the rare movements come: startles (measured about every two minutes, drawn every 25 to 75 seconds), changes of position (up to about one in three minutes, drawn every 20 seconds or so at the peak), hiccup bouts, stretches, yawns (drawn every 97 seconds), cord grasps and kicks; the shares of time (general movement, breathing, the four states) are kept as measured, in real time'),
    tr('where in the week each thing begins and ends when the sources only give a first sighting or a range, and the movements after 20 weeks where the studies stop (the arm, head and mouth rates before 21 weeks are ours)'),
    tr('the turn head down at about 26 to 29 weeks (the sources give the share of children lying breech, not the week at which one child turns), and head down at term'),
    tr('the look of the skin: its color and thinness week by week, the vessels, the wrinkles, where the vernix lies, the lanugo and head hair as pencil strokes, brows, lashes, nails, the ear, and the fatness of the limbs'),
    tr('the room: the size of the womb week by week (only the child, the water, the placenta and the cord are measured; the height from 16 weeks follows the tape with the lower pole where we put it, the width is a ratio of the height, 0.85 to 30 weeks and 0.62 at 40 as chapter 12 draws it; a room of this section would hold about twice the volume the sources give for child, water and placenta together, 1.0 liter at 20 weeks, 3.0 at 30 and 5.3 at 40 counting 1 g as 1 mL, and the womb is not an ellipsoid), the womb wall drawn about 6.5 mm thick, how the wall gives where a limb reaches the water’s edge, and the sac growing out to meet the wall at about 16 weeks'),
    tr('where the womb lies in her: how far its long axis leans forward over the pubic bone (12 degrees at 10 weeks, 31 at 20, 36 at 28 and 33 at 40, the last being chapter 12’s), where its lower pole lies (in the pelvic inlet, 38 mm behind the top of the pubic bone and level with it, from 16 weeks, as chapter 12’s womb lies against the same bones; its height then follows from the tape: it is the height at which the belly line from the pubic bone to the top of the womb has the length the tape gives), where the womb stands before 16 weeks (no figure was found; it grows out of the pelvis in the first three months, as a textbook says), and the way the wall and her belly give where a foot presses'),
    tr('the tightenings of the womb: how often and how long (the sources give a rate for the busiest hours; most hours have none)'),
    tr('the shape of the sac and the inner sac before they fuse, the small ticks of the villi; the yolk sac: its place between the two sacs (the inner sac is drawn dented where it lies), that it is pear-shaped from week 10 (a textbook photograph; the scan papers call a healthy sac round), that its size falls in a straight line from 5.3 mm at 10 weeks to 4.2 at 12, the short tail of the vein that fades over the week after 10, and that it is gone at 13 weeks (the sources run from after 12 to 13 weeks and 6 days)'),
    tr('the line of her body in every week (a slim woman of about 1.6 m, from the neck to the thighs, seen from the side as she stands; no outline of a pregnant body is held), her posture (that the back curves deeper, that she leans back, that the pelvis tips and the lower ribs open are in the sources; how far is ours), her breast, her lower ribs, the navel as a place, the place of her heart and throat; the belly wall drawn 3.3 cm thick from the skin to the water (the middle of 2.3–3.8 cm, a modeled range), the skin, the muscle and the womb’s wall as given and the fat (about 2 cm) as what is left; the weeks between the measured heights of the womb (a straight line)'),
    tr('her bones: the pelvis and the two lowest bones of the lumbar spine are traced (the same ones chapter 12 draws, from one adult woman) and are set upright by us; the bones above them are copies of the fourth lumbar bone, turned and stepped up by us; the ribs are our line'),
    tr('the placenta’s place on the back wall, its size before 16 weeks, the straight line between its two measured sizes (16 weeks and term), and its thickness before 12 weeks'),
    tr('the cord’s course, thickness and twist (a turn every 5 cm is the delivered cord’s; how it looks is ours), and its length before 28 weeks'),
    tr('the child’s hand, face, eye and mouth, and every movement as a movement: first dates and rates exist for some, not how they look; the wide yawn, the lip corners drawn up, the eye opening for a moment'),
    tr('the tempo of the hand to the face (a cycle of 34 seconds), the sucking, and the arm, head and mouth movements at the measured rates before 21 weeks, where no rate is held'),
    tr('the finger, how far the belly gives under it, the rings of a voice, their speed and fading, and the beam of light and how far it reaches'),
    tr('how often the child answers a sound before 27 weeks (one time in three from 19 weeks) and from 27 weeks (every time); the answer drawn is the one measured to a low tone, except for her live voice at 36 weeks'),
    tr('the hours of the day and of her meals (breakfast at 8, lunch at 13, dinner at 19), and the speed of the day (48 seconds for 24 hours)'),
    tr('the order of the four states in their 60-second round (the shares are cited; the order and the round are ours)'),
    tr('the speed of the months: ten minutes for thirty weeks'),
  ],

  create(env) {
    const inst = {
      w: W0 + 2 / 7, // opens where chapter 10 ends: day 58 after fertilisation is week 10 and 2 days from the last period
      life: 0,
      dragAt: -99,
      reached: false,
      touchAmt: 0,
      touchY: 0,
      touching: false,
      stroking: false,
      arm: 0.0, head: 0.35, mouth: 0.65, // phases of the three movement streams
      hc: 0, hm: 0.4, // heart phases
      voice: null,
      presses: 0,
      lightT0: -99, // the second (scene time) a light on her belly was switched on
      dayOn: false, dayH: 6, // a day passing: the hour (0 to 24)
      _gk: null, _g: null, _reach: { arm: 0, elbow: 0 },

      update(dt, e) {
        this.life += dt;
        if (this.dayOn) {
          this.dayH += (dt * 24) / DAY_S;
          if (this.dayH >= 30) { this.dayOn = false; this.dayH = 6; } // one day (from 6 h to 6 h the next morning), then the weeks go on
        }
        if (!this.dayOn && this.life - this.dragAt > 0.5) this.w = Math.min(W1, this.w + (dt * e.clock.rate) / WEEK_S);
        if (this.w >= W1 - 0.01) this.reached = true;
        // touch: rises quickly, falls away over about a second and a half
        const on = this.touching || this.stroking;
        this.touchAmt = on ? Math.min(1, this.touchAmt + dt * 3) : Math.max(0, this.touchAmt - dt * 0.7);
        if (this.stroking && !this.touching) this.touchY = this.strokeY(e);
        // answered from 21 weeks on (pooled 21-33; nothing is held beyond 33, the same rates are kept)
        const g = this.touchAmt > 0.3 && this.w >= 21 ? this.touchAmt : 0;
        this.arm += (dt * lerp(3.28, 6.26, g)) / 60;
        this.head += (dt * lerp(2.78, 5.32, g)) / 60;
        this.mouth += (dt * lerp(0.34, 1.27, g)) / 60;
        const cb = childBpm(this.w);
        this.hc += (dt * (cb ?? 140)) / 60;
        this.hm += (dt * motherBpm(this.w)) / 60;
        if (this.voice && this.life - this.voice.t0 > 17) this.voice = null;
        this.updateRungs(e);
      },

      strokeY(e) {
        const G = this.geo(e);
        return clamp(G.cy + G.hy * 0.5 * Math.sin(this.life * 1.1), G.yHi, G.yLo);
      },

      lightAmt() {
        const t = this.life - this.lightT0;
        return t >= 0 && t < 14 ? plateau(t / 14, 0.1, 0.9) : 0;
      },
      afterLight() {
        const t = this.life - this.lightT0;
        return t >= 12 && t < 30 ? 1 - smoothstep(14, 30, t) : 0;
      },
      // her live voice at 36 weeks: after talking, movement falls within about 8 s; the answer fades by 16 s
      calm() {
        const v = this.voice;
        if (!v || v.mode !== 'talk') return 1;
        const tau = this.life - v.t0 - v.arrive;
        return tau < 0 ? 1 : 1 - 0.85 * smoothstep(0, 8, tau) * (1 - smoothstep(8, 16, tau));
      },

      // ---- the geometry of this moment: one place, used by draw, elements, focus and the camera
      geo(e) {
        const key = [this.life, this.w, this.touchAmt, this.touchY, this.arm, this.head, this.mouth, this.voice ? this.voice.t0 : 0, this.lightT0, this.dayOn ? this.dayH : -1, e.reduced ? 1 : 0].join('|');
        if (this._gk === key) return this._g;
        const G = this.computeGeo(e);
        this._gk = key; this._g = G;
        return G;
      },

      computeGeo(e) {
        const w = this.w, L0 = this.life, Lp = e.reduced ? 7.3 : L0;
        const crl = crlOf(w);
        const rr = interp(ROOM_NODES, w); // how roomy the child's life is (the movement programme's own measure, as before; not the drawn size)
        const wt = wallOf(w);
        // a tightening of the womb now and then (from 20 weeks)
        const bh = w >= 20 ? plateau(ev(Lp, 90, 14, 201, 0.6).u, 0.3, 0.7) : 0;
        const sq = 1 - 0.035 * bh;
        const HL = HER.at(w); // where the room lies in her: its size, its centre and the lean of its long axis (herPlan)
        const a = HL.a0 * sq, b = HL.b0 * sq, H = 2 * a;
        const cx = HL.C[0], cy = HL.C[1], tilt = HL.th, ct = Math.cos(tilt), st = Math.sin(tilt);
        const toW = (p) => [cx + p[0] * ct - p[1] * st, cy + p[0] * st + p[1] * ct]; // the room's own frame (x across, y along) to the page
        const toL = (p) => { const x = p[0] - cx, y = p[1] - cy; return [x * ct + y * st, -x * st + y * ct]; };
        const her = herBody(w, HER, a, b);
        const hy = Math.sqrt((a * ct) ** 2 + (b * st) ** 2) + wt; // half the room's height on the page
        const s = smoothstep(10, 16, w); // the sac grows out to the wall
        const sacRx = lerp(23.25, b, s), sacRy = lerp(23.25, a, s);
        const sox = (b - sacRx) * 0.6 * Math.sin(L0 * 0.06 + 0.4), soy = (a - sacRy) * 0.6 * Math.sin(L0 * 0.045 + 1.7);
        const fuse = smoothstep(12, 16, w);
        const amRx = sacRx * lerp(0.9, 1, fuse), amRy = sacRy * lerp(0.9, 1, fuse);
        const hd = headD(w);
        const thick = interp(THICK_NODES, w);
        const wall = 33; // skin to the water, in all: the womb's own wall is wt of it
        const slackX = Math.max(0, amRx - 0.3 * crl - thick * 0.5), slackY = Math.max(0, amRy - 0.52 * crl);
        const free = clamp((rr - 1.08) / 1.62, 0, 1);
        const look = skinLook(w);
        // ---- what the child does now (figures-womb.js)
        const headP = pulseOf(this.head), armP = pulseOf(this.arm), mouthP = pulseOf(this.mouth);
        const vr = this.voiceResp();
        const light = this.lightAmt(), afterLight = this.afterLight();
        const M = programme(w, Lp, { free, day: this.dayOn ? { h: this.dayH } : null, armP, headP, mouthP, voice: vr, touch: this.touchAmt, light, afterLight, calm: this.calm() });
        const armAmt = M.armAmt;
        // ---- the jointed child (figures-womb.js): one rig, rebuilt as the feet and the hands are placed
        const pose = poseFromOld(M.pose, M);
        const fig = {
          crl, k: 1, fat: look.fat, limbFat: 1, jaw: clamp(Math.max(M.jaw, M.mouthTouch * 0.5), 0, 1), purse: M.purse, swell: M.swell, jolt: M.hiccup,
          curls: { N: M.curl, F: M.curl }, thumb: { N: M.thumbOut, F: M.thumbOut }, spread: { N: M.spread, F: M.spread },
        };
        const B0 = childRig(w, poseFromOld(M.pose, {}), { ...fig, x: 0, y: 0, angle: 0, reach: [], jaw: 0, purse: 0, swell: 0, jolt: 0 });
        const chord0 = Math.atan2(B0.crown[1] - B0.rump[1], B0.crown[0] - B0.rump[0]);
        // the line from rump to crown: head up at 10 weeks (as chapter 10 ends), then lying on its back across the room, head to the left, face up (to 13 weeks: supine),
        // sitting head up from about 16 to 20 weeks, head up and leaning as the room closes (22-25 weeks), then the turn head down
        // between about 26 and 29 weeks (one pictured course; no source says at which week an individual child turns)
        const tgt = w < 20 ? lerp(lerp(-1.4, -2.95, smoothstep(10.3, 12.8, w)), -1.45, smoothstep(13.8, 17, w)) : w < 25.5 ? lerp(-1.45, -0.9, smoothstep(20, 25, w)) : lerp(-0.9, Math.PI / 2, smoothstep(25.8, 29.6, w));
        const angle = tgt - chord0 + free * smoothstep(10, 12.5, w) * (0.5 * Math.sin(L0 * 0.09) + 0.25 * Math.sin(L0 * 0.23 + 1)) + 0.015 * Math.sin(L0 * 0.5) + M.turn + M.flip;
        const fx0 = sox + 0.1 * b * smoothstep(16, 34, w) + 0.45 * slackX * Math.sin(L0 * 0.07 + 0.5), fy0 = soy + 0.4 * slackY * Math.sin(L0 * 0.05 + 2);
        const opts = { ...fig, x: fx0, y: fy0, angle, reach: [], footTheta: null };
        // the reaches that need no place from the room: the hands on the knees (16-20 weeks), the hand to the face
        const baseReach = [];
        if (M.sit > 0.02) { baseReach.push({ hand: 'N', to: 'knee', k: 0.92 * M.sit, contact: 'palm', curl: 0.3 }); baseReach.push({ hand: 'F', to: 'kneeF', k: 0.9 * M.sit, contact: 'palm', curl: 0.3 }); }
        const hfk = 0.95 * M.handToFace * (1 - armAmt) * (1 - M.wallTouch);
        if (hfk > 0.01) baseReach.push({ hand: 'N', to: M.faceReach.to, k: Math.min(1, hfk), contact: M.faceReach.contact, curl: M.faceReach.curl, thumb: M.faceReach.thumb });
        opts.reach = baseReach;
        let B = childRig(w, pose, opts);
        const ell = { cx: sox, cy: soy, rx: amRx - 1.5, ry: amRy - 1.5 };
        // the feet on the wall: the farther foot's sole lies flat on the wall and the child shifts so that it touches
        let contact = null;
        if (M.brace > 0.01) {
          let best = null, br = 0;
          for (const sd of ['N', 'F']) { const p = B.pieces['leg' + sd].sole; const r = Math.hypot((p[0] - ell.cx) / ell.rx, (p[1] - ell.cy) / ell.ry); if (r > br) { br = r; best = sd; } }
          const k = M.brace, away = 0.55 * M.release;
          for (let it = 0; it < 2; it++) {
            const p = B.pieces['leg' + best].sole;
            const dx = p[0] - ell.cx, dy = p[1] - ell.cy, r = Math.hypot(dx / ell.rx, dy / ell.ry);
            const q = [ell.cx + dx / r, ell.cy + dy / r];
            const nl = Math.hypot(q[0] - ell.cx, (q[1] - ell.cy) * (ell.rx / ell.ry) ** 2 * 0 + (q[1] - ell.cy)) || 1;
            const nx = (q[0] - ell.cx) / (ell.rx * ell.rx), ny = (q[1] - ell.cy) / (ell.ry * ell.ry), nn = Math.hypot(nx, ny) || 1;
            const n = [nx / nn, ny / nn];
            void nl;
            opts.footTheta = { N: null, F: null };
            opts.footTheta[best] = [footFlat(B, best, n), clamp(k * 1.2, 0, 1) * (1 - away)];
            opts.x += (q[0] - p[0]) * (k - away); opts.y += (q[1] - p[1]) * (k - away);
            B = childRig(w, pose, opts);
            contact = q;
          }
        }
        // keep all of it inside the water
        { const [dx, dy] = fitInside(B, ell, 0); if (Math.abs(dx) + Math.abs(dy) > 0.01) { opts.x += dx; opts.y += dy; B = childRig(w, pose, opts); } }
        const E = placentaExt(w);
        const thc = Math.PI + 0.35;
        const P = (th, off = 0) => {
          const ex = Math.cos(th), ey = Math.sin(th);
          const nx = ex / sacRx, ny = ey / sacRy, nl = Math.hypot(nx, ny);
          return [sox + sacRx * ex + (nx / nl) * off, soy + sacRy * ey + (ny / nl) * off];
        };
        let lo = 0.02, hi = 1.4;
        for (let k = 0; k < 20; k++) {
          const m = (lo + hi) / 2, p0 = P(thc - m), p1 = P(thc + m);
          if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) < E) lo = m; else hi = m;
        }
        const dth = (lo + hi) / 2;
        const G = { w, crl, rr, H, a, b, W: 2 * b, s, sacRx, sacRy, sox, soy, fuse, amRx, amRy, hd, thick, wall, wt, cx, cy, tilt, toW, toL, her, hy, yHi: cy - 0.9 * hy, yLo: Math.min(cy + 0.9 * hy, 178), bh, free, look, M, B, bodyOpts: opts, fx: opts.x, fy: opts.y, headP, armP, mouthP, armAmt, thc, dth, E, P, angle, light, afterLight, contact, bulges: [], skinBulge: null };
        // reach: to the cord (24-36 weeks) or to the wall under her hand (from 26 weeks)
        let reachW = 0, target = null;
        if (M.grasp > 0.02) {
          const route = this.cordRouteOf(G);
          const hit = route.find((p) => p[2] >= 0.16 * crl) ?? route[route.length - 1];
          target = [hit[0], hit[1]]; reachW = M.grasp; G.grasped = target; G.graspD = hit[2];
        } else if (M.wallTouch > 0.05) {
          const y = clamp(toL([her.fx(this.touchY), this.touchY])[1], soy - amRy * 0.8, soy + amRy * 0.8);
          const dy = (y - soy) / amRy;
          target = [sox + amRx * Math.sqrt(Math.max(0.02, 1 - dy * dy)) - 2, y]; reachW = M.wallTouch; G.touchedWall = target;
        }
        if (target) {
          const grasp = M.grasp > 0.02;
          opts.reach = baseReach.map((r) => (r.hand === 'N' ? { ...r, k: r.k * (1 - reachW) } : r)).concat([{ hand: 'N', to: target, k: reachW, contact: 'palm', curl: grasp ? 0.88 : 0.12, thumb: grasp ? 0.2 : 0.6, handDir: grasp ? undefined : (G.touchedWall ? Math.PI / 2 : undefined) }]);
          B = childRig(w, pose, opts);
          G.B = B;
        }
        // where the wall gives: a foot pressing it, a kick; her belly shows the late ones
        if (contact && w >= 14) {
          const amp = 0.6 * (0.5 * M.push + 1.8 * M.kick) * (0.35 + 0.65 * smoothstep(14, 30, w)) * Math.min(5, 0.014 * crl + 1);
          if (amp > 0.05) {
            const th = Math.atan2((contact[1] - soy) / amRy, (contact[0] - sox) / amRx);
            G.bulges.push({ th, amp, sig: 0.3 });
            if (w >= 24 && contact[0] > sox) G.skinBulge = { y: toW(contact)[1], amp: amp * 1.2 };
          }
        }
        // where a limb or the head presses on the water's edge (the room is tighter than the child's reach in some poses): the wall gives there, a little (ours), as it does for a foot
        {
          const over = [];
          for (const p of childPoints(G.B)) {
            const ux = (p[0] - sox) / amRx, uy = (p[1] - soy) / amRy, r = Math.hypot(ux, uy);
            if (r > 1.01) over.push({ th: Math.atan2(uy, ux), amp: (r - 1) * Math.min(amRx, amRy) });
          }
          over.sort((x, y) => y.amp - x.amp);
          const used = [];
          for (const o of over) {
            if (used.some((u) => Math.abs(Math.atan2(Math.sin(u - o.th), Math.cos(u - o.th))) < 0.5) || used.length >= 3) continue;
            used.push(o.th);
            G.bulges.push({ th: o.th, amp: Math.min(0.85 * o.amp, 16), sig: 0.3 });
          }
        }
        return G;
      },

      voiceResp() {
        const v = this.voice;
        if (!v || !v.resp) return 0;
        const tau = this.life - v.t0 - v.arrive;
        if (v.mode === 'talk') return 0;
        return tau >= 0 && tau < 1.5 ? Math.pow(Math.sin((Math.PI * tau) / 1.5), 2) * (v.mode === 'silent' ? 1.25 : 1) : 0;
      },

      // the front of her belly at height y (the page's y): her body's line, and the bulge where a foot presses it (a kick, from 24 weeks)
      skinX(y, G) {
        let x = G.her.fx(y);
        if (G.skinBulge) x += G.skinBulge.amp * Math.exp(-Math.pow((y - G.skinBulge.y) / 30, 2));
        return x;
      },

      updateRungs(e) {
        const f = e.free;
        if (!f || !f.w) return;
        const G = this.geo(e);
        const reserve = 0, topR = 0; // the shell keeps the strip, the band and the age line out of the free area
        const short = Math.min(f.w, f.h);
        const availH = f.h - reserve - topR;
        // rung 1: the room fits the free area (above the strip)
        // until the sac has grown out to the wall (about 16 weeks) the rung frames the sac and its place on the wall, not the whole womb:
        // the child (a whole child: sac, membranes, placenta) is what the picture is of
        const X = this.rulerX(G);
        const hNeed = lerp(2 * (Math.max(G.sacRy, G.sacRx * 0.9) + 5) * 1.04, 2 * G.hy * 1.04, G.s);
        const sc1 = Math.min((availH - 24) / hNeed, (f.w - (f.w < 600 ? 56 : 150)) / (2 * X));
        scene.rungs[1].span = short / sc1;
        scene.rungs[1].x = G.cx;
        scene.rungs[1].y = (reserve - topR) / 2 / sc1 + G.cy;
        // rung 0: she fills the free area's height, her neck at the top edge and her upper thigh at the bottom (HER_Y0 to HER_Y1 of her standing frame; she fades at both ends),
        // and a little further right as the belly grows
        const sc0 = Math.min((availH - 4) / (HER_Y1 - HER_Y0), (f.w - 20) / 520);
        scene.rungs[0].span = short / sc0;
        scene.rungs[0].x = lerp(20, 95, smoothstep(10, 40, G.w)) - (f.w < 600 ? 70 / sc0 : 0); // on the phone she stands further right, clear of the legend lines
        scene.rungs[0].y = (HER_Y0 + HER_Y1) / 2 + (reserve - topR) / 2 / sc0;
        // rung 2: the head
        scene.rungs[2].span = Math.max(26, G.hd * 3.1);
      },

      // the camera of the closest rung rests on the head, and leans toward the hand while it is at the face
      focus() {
        const G = this.geo(this.e ?? env);
        const hand = G.B.armJ.N[3], hk = 0.42 * clamp(G.M.handToFace * 1.1, 0, 1) * (1 - G.M.wallTouch);
        const p = G.toW([lerp(G.B.headC[0], hand[0], hk), lerp(G.B.headC[1], hand[1], hk)]);
        return { x: p[0], y: p[1] };
      },

      // where the ruler of the crown-to-rump length stands, from the room's centre to the left: beside the room (or the sac while it is small), and
      // from 14 weeks always clear of her back
      rulerX(G) {
        const hw = Math.sqrt((G.a * Math.sin(G.tilt)) ** 2 + (G.b * Math.cos(G.tilt)) ** 2) + G.wt;
        const old = hw + (G.w >= 16 ? G.thick + 34 : 14);
        let X = lerp(G.sacRx + 20, old + 34, G.s);
        if (G.w >= 14) {
          let bk = 1e9;
          for (let y = G.cy - G.crl / 2; y <= G.cy + G.crl / 2; y += 20) bk = Math.min(bk, G.her.bx(y));
          X = Math.max(X, G.cx - (bk - 36));
        }
        return X;
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const G = this.geo(e);
        const faceA = smoothstep(60, 130, G.hd * e.view.scale);

        this.drawMother(g, e, G);
        this.drawBones(g, e, G); // her bones lie behind the womb
        // the room and what lies in it are drawn in the room's own frame: its centre, its long axis leaning forward by the lean of the womb in her
        const inRoom = (fn) => { g.save(); g.translate(G.cx, G.cy); g.rotate(G.tilt); fn(); g.restore(); };
        inRoom(() => this.drawRoom(e, G));
        inRoom(() => {
          this.drawPlacenta(g, e, G, faceA);
          this.drawCord(e, G);
          this.drawChild(e, G, faceA);
        });
        this.drawWallKey(e, G);
        this.drawRuler(e, G, faceA);
        this.drawLight(e, G);
        this.drawVoice(e, G);
        this.drawFinger(g, e, G);
        this.drawLegend(e, G);
        this.drawStrip(e, G);
      },

      // her: the line of her body (dotted: it is ours), her bones faint under it, the tape along her belly (measured: firm ink), her heart
      drawMother(g, e, G) {
        const h = e.hand, R = G.her;
        const bodyA = smoothstep(450, 800, e.view.span);
        const A = smoothstep(0.95, 1.2, e.view.span / (2 * G.hy)); // her tape: in the pictures that show the room, not in the one on the child's face
        const v0 = e.toWorld(0, 0), v1 = e.toWorld(e.width, e.height);
        const vx0 = Math.min(v0[0], v1[0]) - 20, vx1 = Math.max(v0[0], v1[0]) + 20, vy0 = Math.min(v0[1], v1[1]) - 20, vy1 = Math.max(v0[1], v1[1]) + 20;
        const front = R.front.map((p) => [this.skinDented(p[1], G), p[1]]);
        let fMax = -1e9, fMin = 1e9, bMin = 1e9;
        for (const p of front) { if (p[0] > fMax) fMax = p[0]; if (p[0] < fMin) fMin = p[0]; }
        for (const p of R.back) if (p[0] < bMin) bMin = p[0];
        const yOk = vy1 > -448 && vy0 < 340;
        // her body: a wash, then the two lines
        if (bodyA > 0.02) {
          // the wash thins out at the neck and at the thighs, where she goes on beyond the picture
          const cuts = [-460, -390, -362, 284, 306, 352], vals = [0.3, 0.65, 1, 0.65, 0.3];
          for (let k = 0; k < vals.length; k++) {
            const sel = (arr) => arr.filter((p) => p[1] >= cuts[k] && p[1] <= cuts[k + 1] + 8);
            const fs = sel(front), bs = sel(R.back);
            if (fs.length > 1 && bs.length > 1) h.wash(bs.concat(fs.slice().reverse()), { key: 'm.wash' + k, color: PALETTE.blush, washAlpha: 0.26 * bodyA * vals[k], layers: 2, edge: false });
          }
        }
        // her outline is a clear dotted contour like the other dotted bodies of the piece (the child's own lines still come first); at the close rungs only what is in the picture is drawn;
        // the neck and the thighs fade at the edges of the picture, where she goes on
        const FADE_I = (y) => (y < -390 ? 0 : y < -362 ? 1 : y > 306 ? 4 : y > 284 ? 3 : 2);
        const line = (all, key, alpha) => {
          const pts = all.filter((p) => p[1] > vy0 - 24 && p[1] < vy1 + 24); // only what the picture shows
          if (pts.length < 2) return;
          let run = [pts[0]], cur = FADE_I(pts[0][1]);
          const flush = () => { if (run.length > 1) h.stroke(run, { key: `${key}${cur}`, standing: 'invented', alpha: alpha * [0.35, 0.68, 1, 0.68, 0.35][cur], weight: 1.15, tag: false }); };
          for (let i = 1; i < pts.length; i++) {
            const f = FADE_I(pts[i][1]);
            run.push(pts[i]);
            if (f !== cur) { flush(); run = [pts[i]]; cur = f; }
          }
          flush();
        };
        if (yOk && vx0 < bMin + 260 && vx1 > bMin - 20) line(R.back, 'm.back', 0.95);
        if (yOk && vx1 > fMin && vx0 < fMax + 20) line(front, 'm.front', 1);
        // the navel: a small mark in the line of the belly (a place only; nothing is said of how it changes)
        if (yOk && R.navel[1] > vy0 && R.navel[1] < vy1) {
          const [nx, ny] = [this.skinDented(R.navel[1], G), R.navel[1]];
          h.stroke([[nx + 1, ny - 5], [nx - 5, ny], [nx + 1, ny + 5]], { key: 'm.navel', standing: 'invented', alpha: 0.5, weight: 0.8, tag: false });
        }
        // the tape: from the top of the pubic bone along the belly to the top of the womb, in firm ink where a week was measured (16, 20, 24, 28, 32, 36, 40), pencil between
        if (R.tape && A > 0.05 && yOk) {
          const near = FUNDAL_NODES.some((n) => Math.abs(n[0] - G.w) < 0.5), st = near ? 'woman' : 'animal';
          const pts = R.tape.pts, off = 14, out = [];
          for (let i = 0; i < pts.length; i += 2) {
            const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
            let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
            out.push([pts[i][0] - ty * off, pts[i][1] + tx * off]);
          }
          const e0 = out[0], e1 = out[out.length - 1], pe = pts[pts.length - 1], ps = pts[0];
          h.stroke(out, { key: 'tp.l', standing: st, alpha: 0.9 * A, weight: 1.1, tag: false });
          h.stroke([[ps[0] + 3, ps[1]], [e0[0] + 5, e0[1]]], { key: 'tp.a', standing: st, alpha: 0.9 * A, weight: 1.1, tag: false, smooth: false });
          h.stroke([[pe[0] + 3, pe[1]], [e1[0] + 5, e1[1]]], { key: 'tp.b', standing: st, alpha: 0.9 * A, weight: 1.1, tag: false, smooth: false });
          h.label(tr('{n} cm', { n: fmtNum(Number((interp(FUNDAL_NODES, G.w) / 10).toFixed(0))) }), e1[0] + 12, e1[1] - 2, { key: 'tp.lab', size: 12, align: 'left', alpha: 0.9 * A });
        }
        // her heart (a quiet ring that beats), behind the breastbone
        const hb = e.reduced ? 0.3 : beat(this.hm);
        h.blob(36, -268, 7 + 5 * hb, 7 + 5 * hb, { key: 'm.heart', standing: 'invented', wash: PALETTE.brick, washAlpha: 0.25 + 0.2 * hb, tag: false, n: 10, irregular: 0.05, alpha: 0.9 });
      },

      // her bones, faint and quiet: the pelvis (the hip bone's outline, the pubic bone in front, the sacrum behind), the lowest bones of the spine as plain outlines and the lower ribs.
      // They are drawn BEHIND the womb (before it) and hidden where the womb covers them (clipped by its outer line), in one faint line weight; nothing bony lies over the child.
      // Traced from one CT and set upright: the pelvis and the fourth and fifth lumbar bones (specimen, pencil); the copies above them and the ribs are ours (dotted).
      drawBones(g, e, G) {
        const bodyA = smoothstep(450, 800, e.view.span);
        if (bodyA < 0.15) return;
        const h = e.hand, R = G.her, B = herBones(G.w), A = 0.4 * bodyA, WT = 0.8;
        g.save();
        g.beginPath();
        g.rect(-3000, -3000, 6000, 6000);
        g.ellipse(G.cx, G.cy, G.b + G.wt + 1.5, G.a + G.wt + 1.5, G.tilt, 0, TAU);
        g.clip('evenodd');
        const line = (pts, key, st, a = A) => h.contour(pts, { key, standing: st, tag: false, alpha: a, weight: WT });
        line(B.hip, 'b.hip', 'specimen', 0.75 * A);
        line(B.sac, 'b.sac', 'specimen');
        line(B.sym, 'b.sym', 'specimen');
        line(B.l5sp, 'b.l5sp', 'specimen');
        B.bodies.forEach((v) => line(v.body, 'b.v' + v.name, v.name === 'L4' ? 'specimen' : 'invented'));
        // the lower ribs, from the spine round her side to the front (ours)
        R.ribs.forEach((pts, i) => h.stroke(pts, { key: 'm.rib' + i, standing: 'invented', alpha: A, weight: WT, tag: false }));
        // the underside of the breast, where the belly passes in front of it
        const bs = R.breast.filter((p) => R.fx(p[1]) > p[0] + 5);
        if (bs.length > 3) h.stroke(bs, { key: 'm.breast', standing: 'invented', alpha: A, weight: WT, tag: false });
        g.restore();
      },

      skinDented(y, G) {
        let x = this.skinX(y, G);
        if (this.touchAmt > 0.02) {
          const dent = this.touchAmt * 12;
          x -= dent * Math.exp(-Math.pow((y - this.touchY) / 45, 2));
        }
        return x;
      },

      drawRoom(e, G) {
        const h = e.hand;
        // the womb wall: a band (its own thickness, about 6.5 mm: the rest of the belly wall is skin, fat and muscle) and the inner line
        const outer = ringPts(0, 0, G.b + G.wt, G.a + G.wt, 56, G.bulges), inner = ringPts(0, 0, G.b, G.a, 56, G.bulges).reverse();
        const tight = G.bh;
        h.wash(outer.concat(inner), { key: 'r.band', color: PALETTE.rose, washAlpha: 0.12 + 0.1 * tight, layers: 2, edge: false });
        h.stroke(ringPts(0, 0, G.b + G.wt, G.a + G.wt, 56, G.bulges), { key: 'r.out', standing: 'invented', alpha: 0.34, weight: 0.9, tag: false });
        h.wash(ellipsePts(0, 0, G.b, G.a, 56), { key: 'r.in', color: PALETTE.cream, washAlpha: 0.1, layers: 1, edge: false });
        h.stroke(ringPts(0, 0, G.b, G.a, 56, G.bulges), { key: 'r.wall', standing: 'invented', alpha: 0.5, weight: 0.9, tag: false });
        // the water, inside the inner sac: the clearest ground on the page, so that the child lies on it
        h.wash(ellipsePts(G.sox, G.soy, G.amRx, G.amRy, 48), { key: 'r.water', color: PALETTE.mist, washAlpha: 0.24, layers: 3, edge: false });
        // the membranes that line the water (the amnion and the chorion, lying together once they have fused)
        if (G.fuse > 0.5) drawMembranes(e, ellipsePts(G.sox, G.soy, G.amRx, G.amRy, 56).slice(0, 56), { key: 'r.mem', closed: true, alpha: Math.min(1, (G.fuse - 0.5) * 3), weight: 1.1 });
        if (G.s < 0.97) {
          // the outer sac (the child's own outer shell) with its villi
          h.stroke(ellipsePts(G.sox, G.soy, G.sacRx, G.sacRy, 48), { key: 'r.chorion', standing: 'invented', alpha: 0.95, weight: 1.3, tag: false });
          const vA = 1 - smoothstep(10, 14, G.w);
          if (vA > 0.03) {
            for (let i = 0; i < 26; i++) {
              const th = (i / 26) * TAU + 0.1;
              if (Math.abs(Math.atan2(Math.sin(th - G.thc), Math.cos(th - G.thc))) < G.dth) continue;
              const p0 = G.P(th, 0), p1 = G.P(th, 3.6);
              h.stroke([p0, p1], { key: 'r.vil' + i, standing: 'invented', alpha: 0.7 * vA, weight: 0.8, tag: false, smooth: false });
            }
          }
        }
        // the yolk sac (corpus note 55): 5.3 mm at week 10, 4.2 mm ("just over 4") at 12, free between the two sacs, pear-shaped; present to the end of week 12, gone at 13
        const Y = this.yolkOf(G);
        if (G.fuse < 0.92) {
          let am = ellipsePts(G.sox, G.soy, G.amRx, G.amRy, 48);
          if (Y) { // the inner sac is dented inward where the yolk sac lies, so that the yolk sac is outside it and keeps clear of the outer sac
            const Rc = Y.yr + 0.25;
            am = am.map((p) => {
              const wx = p[0] - Y.V[0], wy = p[1] - Y.V[1];
              if (wx * wx + wy * wy >= Rc * Rc) return p;
              const wn = wx * Y.n[0] + wy * Y.n[1], sq = Math.sqrt(Math.max(0, wn * wn - (wx * wx + wy * wy - Rc * Rc))), t = -wn + sq;
              return [p[0] + Y.n[0] * t, p[1] + Y.n[1] * t];
            });
          }
          h.stroke(am, { key: 'r.amnion', standing: 'invented', alpha: 0.9 * (1 - G.fuse), weight: 1.2, tag: false });
        }
        if (Y) {
          h.contour(pearPts(Y.V, Y.yr, Math.atan2(Y.n[1], Y.n[0]), 1), { key: 'r.yolk', standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.4, alpha: Y.yA, tag: false });
          if (Y.tailA > 0.03) { // the short tail of the vein that was left at the sac at the end of chapter 10, pointing to the child
            const a0 = [Y.V[0] + Y.n[0] * Y.yr, Y.V[1] + Y.n[1] * Y.yr];
            h.stroke([a0, [a0[0] + Y.n[0] * 1.2, a0[1] + Y.n[1] * 1.2]], { key: 'r.yolkt', standing: 'invented', alpha: 0.85 * Y.tailA * Y.yA, weight: 0.9, tag: false, smooth: false });
          }
        }
      },

      // her belly wall at the place the hand strokes (the front of the belly when no hand is on it), at the rungs close enough to see it: from the water outwards the
      // womb's own wall (0.65 cm), the muscle (0.48 cm), the fat (the rest of 3.3 cm: about 2 cm) and the skin (0.20 cm); drawn in those proportions
      drawWallKey(e, G) {
        const sc = e.view.scale, kA = smoothstep(0.95, 1.2, e.view.span / (2 * G.hy)) * (1 - smoothstep(640, 720, e.view.span));
        if (kA < 0.03 || G.s < 0.97) return;
        const h = e.hand, narrow = e.free && e.free.w < 600;
        let t0 = 0.1;
        if (this.touchAmt > 0.05) {
          const y = clamp(this.touchY, G.yHi, G.yLo), L = G.toL([this.skinX(y, G), y]);
          t0 = clamp(Math.atan2(L[1] / (G.a + G.wall), L[0] / (G.b + G.wall)), -0.9, 0.9);
        }
        const P = (off, t) => G.toW([(G.b + off) * Math.cos(t), (G.a + off) * Math.sin(t)]);
        const arc = (off, key) => h.stroke(ellipsePts(0, 0, G.b + off, G.a + off, 14, t0 - 0.5, t0 + 0.5).map(G.toW), { key, standing: 'invented', alpha: 0.5 * kA, weight: 0.8, tag: false });
        arc(G.wt + HER_LAYERS.muscle, 'r.mus');
        arc(G.wall - HER_LAYERS.skin, 'r.fat');
        // the womb's wall is measured: a firm bracket across it; the whole wall is a model's middle value: pencil
        const tick = (p, q, key, st) => h.stroke([p, q], { key, standing: st, alpha: 0.9 * kA, weight: 1.1, tag: false, smooth: false });
        const bracket = (o0, o1, t, key, st) => {
          const a = P(o0, t), b = P(o1, t), dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * 3.5, ny = dx / d * 3.5;
          tick(a, b, key + 'm', st); tick([a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny], key + 'a', st); tick([b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], key + 'b', st);
        };
        bracket(0, G.wt, t0 - 0.2, 'r.bw', 'woman');
        bracket(0, G.wall, t0 + 0.2, 'r.bt', 'animal');
        // the words, at the right of the skin, level with what they name
        const S = P(G.wall, t0), px = 1 / sc, x = S[0] + (narrow ? 14 : 24) * px;
        const rows = [
          [G.wall - HER_LAYERS.skin / 2, narrow ? tr('skin') : tr('skin 0.2 cm')],
          [(G.wt + HER_LAYERS.muscle + G.wall - HER_LAYERS.skin) / 2, narrow ? tr('fat') : tr('fat, about 2 cm')],
          [G.wt + HER_LAYERS.muscle / 2, narrow ? tr('muscle') : tr('muscle 0.5 cm')],
          [G.wt / 2, narrow ? tr('womb wall') : tr('womb wall 0.65 cm')],
        ];
        const tA = kA * (1 - smoothstep(0.05, 0.5, this.touchAmt)); // the words give way to the finger
        if (tA > 0.03) rows.forEach(([off, text], i) => {
          const q = P(off, t0), y = S[1] + (i - 1.5) * 15 * px;
          h.stroke([q, [x - 4 * px, y]], { key: 'r.ld' + i, standing: 'invented', alpha: 0.4 * tA, weight: 0.7, tag: false, smooth: false });
          h.label(text, x, y + 3 * px, { key: 'r.lb' + i, size: 11, align: 'left', alpha: 0.85 * tA });
        });
        if (tA > 0.03) h.label(narrow ? tr('about 3.3 cm') : tr('all together, about 3.3 cm'), x, S[1] + (1.5 * 15 + 3 + 13) * px, { key: 'r.lt', size: 11, align: 'left', alpha: 0.85 * tA });
      },

      // where the yolk sac lies: on the outer sac's inner side at a fixed angle, 0.5 mm clear of it, and its size by the week; null once it is gone
      yolkOf(G) {
        const yA = 1 - smoothstep(12, 13, G.w);
        if (yA < 0.03) return null;
        const yr = interp([[10, 2.65], [12, 2.1]], G.w), ya = 0.4;
        const P = [G.sox + G.sacRx * Math.cos(ya), G.soy + G.sacRy * Math.sin(ya)];
        const dx = G.sox - P[0], dy = G.soy - P[1], dl = Math.hypot(dx, dy) || 1, n = [dx / dl, dy / dl];
        return { V: [P[0] + n[0] * (yr + 0.5), P[1] + n[1] * (yr + 0.5)], yr, n, yA, tailA: 1 - smoothstep(10.3, 11, G.w) };
      },

      // the placenta in section: a lens on the sac wall, thickest in the middle, the cord set into its inner face
      placentaSpec(G) {
        const T = G.thick;
        const wall = [];
        const N = 16;
        for (let i = 0; i <= N; i++) wall.push(G.P(G.thc - G.dth + (2 * G.dth * i) / N, T * 0.3));
        return { wall, centre: [G.sox, G.soy], thickness: T, cordAt: 0.5, key: 'p' };
      },

      placentaPoly(G) {
        return placentaSectionGeom(this.placentaSpec(G)).outline;
      },

      drawPlacenta(g, e, G, faceA) {
        const h = e.hand;
        drawPlacentaSection(e, this.placentaSpec(G));
        // a bracket in firm ink for the measured greatest extent (from 16 weeks)
        if (G.w >= 16 && faceA < 0.9) {
          const p0 = G.P(G.thc - G.dth, G.thick * 0.35 + 22), p1 = G.P(G.thc + G.dth, G.thick * 0.35 + 22);
          const measured = Math.abs(G.w - 16) < 0.5 || G.w >= 39.4;
          const dx = p1[0] - p0[0], dy = p1[1] - p0[1], d = Math.hypot(dx, dy) || 1;
          const nx = -dy / d * 5, ny = dx / d * 5;
          const st = measured ? 'woman' : 'animal';
          const A = 1 - faceA;
          h.stroke([p0, p1], { key: 'p.br', standing: st, alpha: 0.9 * A, weight: 1.1, tag: false, smooth: false });
          h.stroke([[p0[0] - nx, p0[1] - ny], [p0[0] + nx, p0[1] + ny]], { key: 'p.b0', standing: st, alpha: 0.9 * A, weight: 1.1, tag: false, smooth: false });
          h.stroke([[p1[0] - nx, p1[1] - ny], [p1[0] + nx, p1[1] + ny]], { key: 'p.b1', standing: st, alpha: 0.9 * A, weight: 1.1, tag: false, smooth: false });
          const lp = this.placentaLabelAt(G, p0, p1);
          g.save(); g.translate(lp.x, lp.y); g.rotate(-G.tilt); // the words stand upright on the page
          h.label(tr('{n} cm', { n: fmtNum(Math.round(G.E / 10)) }), 0, 0, { key: 'p.lab', size: 12, align: lp.align, alpha: 0.9 * A });
          g.restore();
        }
      },

      // where the length of the placenta is written (the room's frame): left of the middle of its bracket; where that would lie on the legend lines (top left of the picture,
      // the middle rung on a phone) it slides down the bracket until it is clear of them
      placentaLabelAt(G, p0, p1) {
        const mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2], e = this.e;
        const at = (dy) => ({ x: mid[0] - 22 - 0.35 * dy, y: mid[1] + dy, align: 'right' });
        if (!(e && e.free && e.toScreen)) return at(0);
        const f = e.free, narrow = f.w < 600, lr = this.legendRows(G), rows = lr.length + (this.dayOn ? 1 : 0);
        const rx0 = f.x0 + 18 - 8, rx1 = f.x0 + 18 + 14 + Math.max(narrow ? 175 : 230, ...lr.map((r) => textWidth(r.t, 12))), ry0 = f.y0 + (narrow ? 40 : 26) - 12, ry1 = f.y0 + (narrow ? 40 : 26) + (rows - 1) * 22 + 8;
        for (let dy = 0; dy <= 60; dy += 12) {
          const lp = at(dy), q = e.toScreen(...G.toW([lp.x, lp.y]));
          if (!(q[0] > rx0 && q[0] - 40 < rx1 && q[1] + 4 > ry0 && q[1] - 12 < ry1)) return lp;
        }
        return at(60);
      },

      cordLen(G) {
        return G.w >= 28 ? interp(CORD_NODES, G.w) : lerp(G.crl * 0.9, CORD_NODES[0][1], smoothstep(10, 28, G.w));
      },

      // the cord: from the child's belly to the middle of the placenta's inner face, as long as the cord is (loose, lazy loops)
      cordRouteOf(G) {
        const pg = placentaSectionGeom(this.placentaSpec(G));
        const inside = (q) => { // keep the loops inside the water
          const rx = G.amRx - 5, ry = G.amRy - 5;
          const dx = (q[0] - G.sox) / rx, dy = (q[1] - G.soy) / ry, d = Math.hypot(dx, dy);
          return d > 1 ? [G.sox + (dx / d) * rx, G.soy + (dy / d) * ry] : q;
        };
        return cordRoute(G.B.belly, pg.insertion, { dirA: G.B.bellyN, dirB: pg.inward, length: this.cordLen(G), maxR: clamp(Math.min(G.b, G.a) * 0.42, 6, 60), clampFn: inside, phase: 0.5 + 0.25 * Math.sin(this.life * 0.1), side: 1 });
      },

      drawCord(e, G) {
        const h = e.hand;
        const route = this.cordRouteOf(G);
        this._cord = route;
        const cw = 1.6 + 5.5 * smoothstep(10, 36, G.w);
        // a coil about every 5 cm in a delivered cord (0.2 to the centimetre); drawn as a gentle twist
        drawCord(e, route, { key: 'c', width: cw * 2, pitch: 50 });
      },

      drawChild(e, G, faceA) {
        const h = e.hand;
        // the jointed child (figures-womb.js): its sizes are the measured ones where the sheet says so, its outline, posture and movements are ours
        const cb = this.childRate(G);
        const o = { key: 'fet', heart: cb != null ? { hb: e.reduced ? 0.3 : beat(this.hc) } : null };
        if (G.grasped && G.M.grasp > 0.25) {
          const cw = 1.6 + 5.5 * smoothstep(10, 36, G.w), route = this._cord ?? [];
          const seg = route.filter((p) => Math.abs(p[2] - G.graspD) < G.B.d.hand * 1.1);
          if (seg.length > 3) o.cord = { route: seg, width: cw * 2, pitch: 50 };
        }
        drawChild(e, G.B, G.look, G.M, o);
      },

      // the crown-to-rump length as a straight ruler beside the room, upright on the page (firm ink at week 10, pencil for the textbook table)
      drawRuler(e, G, faceA) {
        const h = e.hand;
        if (faceA >= 0.9) return;
        const A = 1 - faceA;
        const x = G.cx - this.rulerX(G), y0 = G.cy - G.crl / 2, y1 = G.cy + G.crl / 2;
        const st = G.w < 11 ? 'woman' : 'animal';
        h.stroke([[x, y0], [x, G.cy], [x, y1]], { key: 'f.ruler', standing: st, alpha: 0.85 * A, weight: 1, tag: false, smooth: false });
        h.stroke([[x - 4, y0], [x + 4, y0]], { key: 'f.r0', standing: st, alpha: 0.85 * A, weight: 1, tag: false, smooth: false });
        h.stroke([[x - 4, y1], [x + 4, y1]], { key: 'f.r1', standing: st, alpha: 0.85 * A, weight: 1, tag: false, smooth: false });
        const nar = e.free && (e.free.w < 600 || e.toScreen(x, G.cy)[0] - e.free.x0 < 110); // when the ruler is near the edge of the picture the words stand inside it
        h.label(this.crlWords(G.w), nar ? x + 8 : x - 8, G.cy, { key: 'f.rl', size: 12, align: nar ? 'left' : 'right', alpha: 0.9 * A });
      },

      // her heart does not set the child's: the child's rate, with the 5.8 a minute that followed her live voice after silence (36 weeks)
      childRate(G) {
        const cb = childBpm(G.w);
        if (cb == null) return null;
        const v = this.voice;
        if (v && v.mode === 'silent') { const tau = this.life - v.t0 - v.arrive; if (tau > 0) return cb + 5.8 * smoothstep(0, 2, tau) * (1 - smoothstep(9, 16, tau)); }
        return cb;
      },

      crlWords(w) {
        if (w < 11) return tr('3.5 cm');
        const b = CRL_BINS.find((x) => w >= x[0] && w < x[1] + 1) ?? CRL_BINS[CRL_BINS.length - 1];
        return tr('{a} to {b} cm', { a: fmtNum(b[2] / 10), b: fmtNum(b[3] / 10) });
      },

      // a light held against the belly: red passes furthest (a 650 nm source in the studies); the beam is drawn, its reach is ours
      drawLight(e, G) {
        if (G.light < 0.02) return;
        const h = e.hand;
        const cw = G.toW([G.fx, G.fy]), y = cw[1];
        const xs = this.skinX(y, G);
        const xo = xs + 90, xi = Math.max(G.toW([G.B.bounds.x, G.B.bounds.y])[0] - G.B.bounds.r * 0.2, xs - G.wall - G.b * 0.6);
        const A = G.light;
        const cone = [[xo, y - 20], [xs, y - 15], [xs - G.wall, y - 20], [xi, y - 38], [xi, y + 38], [xs - G.wall, y + 20], [xs, y + 15], [xo, y + 20]];
        h.wash(cone, { key: 'lt.out', color: PALETTE.brick, washAlpha: 0.16 * A, layers: 2, edge: false });
        h.wash([[xs - G.wall, y - 20], [xi, y - 38], [xi, y + 38], [xs - G.wall, y + 20]], { key: 'lt.in', color: PALETTE.clay, washAlpha: 0.1 * A, layers: 2, edge: false });
        for (let i = -2; i <= 2; i++) h.stroke([[xo, y + i * 7], [xs, y + i * 6]], { key: 'lt.r' + i, standing: 'invented', alpha: 0.55 * A, weight: 0.8, tag: false, smooth: false });
        h.contour([[xo, y - 22], [xo + 46, y - 26], [xo + 46, y + 26], [xo, y + 22]], { key: 'lt.torch', standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.35, alpha: A, tag: false, weight: 1 });
      },

      drawFinger(g, e, G) {
        if (this.touchAmt < 0.03) return;
        const h = e.hand;
        const y = clamp(this.touchY, G.yHi, G.yLo);
        const x = this.skinDented(y, G);
        const pad = 11;
        const A = Math.min(1, this.touchAmt * 1.5);
        // the finger comes in along the normal of her belly there (the line leans over the top of the womb and under it)
        const sl = (this.skinX(y + 6, G) - this.skinX(y - 6, G)) / 12, ang = clamp(Math.atan2(-sl, 1), -0.8, 0.8);
        // fingertip: a rounded end against the skin, a short shaft going outwards
        g.save(); g.translate(x, y); g.rotate(ang);
        const tip = ellipsePts(pad * 0.7, 0, pad, pad, 16, Math.PI / 2, Math.PI * 1.5);
        h.contour(tip.concat([[80, -pad * 1.05], [80, pad * 1.05]]), { key: 'fi.tip', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.3, alpha: A, tag: false, weight: 1 });
        g.restore();
      },

      // the rings of a voice: hers travels down inside her body; another one comes from outside through the belly
      drawVoice(e, G) {
        const v = this.voice;
        if (!v) return;
        const h = e.hand;
        const tau = this.life - v.t0;
        const speed = 210; // mm per second on the page (ours)
        const her = v.kind === 'her';
        const C = her ? [0, -440] : [560, -40];
        for (let i = 0; i < 4; i++) {
          const r = (tau - i * 0.45) * speed;
          if (r < 8 || r > 760) continue;
          const fade = 1 - smoothstep(4.5, 6.5, tau - i * 0.45);
          // split the ring into short arcs, softer where it passes through the belly wall
          const a0 = her ? 0.15 * Math.PI : Math.PI - 0.55, a1 = her ? 0.85 * Math.PI : Math.PI + 0.55;
          const M = 22;
          for (let k = 0; k < M; k++) {
            const t0 = lerp(a0, a1, k / M), t1 = lerp(a0, a1, (k + 1) / M);
            const pts = [[C[0] + r * Math.cos(t0), C[1] + r * Math.sin(t0)], [C[0] + r * Math.cos((t0 + t1) / 2), C[1] + r * Math.sin((t0 + t1) / 2)], [C[0] + r * Math.cos(t1), C[1] + r * Math.sin(t1)]];
            const mx = pts[1][0], my = pts[1][1];
            const inside = mx < this.skinX(my, G) && mx > G.her.bx(my) && my > -448 && my < 340;
            if (her && !inside) continue;
            const alpha = her ? 0.75 : inside ? 0.38 : 0.55;
            h.stroke(pts, { key: `v.${i}.${k}`, standing: 'invented', alpha: alpha * fade, weight: her ? 1.5 : 0.9, tag: false, smooth: false });
          }
        }
      },

      stateWords(G) {
        const M = G.M;
        return M.state ? STATE_NAME[M.state.id] : null;
      },

      legendRows(G, compact) {
        const cb = this.childRate(G), mb = motherBpm(G.w);
        const narrow = compact ?? (this.e && this.e.free && this.e.free.w < 600);
        const rows = [];
        const sil = this.voice && this.voice.mode === 'silent' && cb != null && cb > childBpm(G.w) + 0.5;
        rows.push({ k: 'c', t: cb == null ? (narrow ? tr('child: no value held') : tr('the child’s heart: no value held for these weeks')) : (narrow ? tr('child’s heart {n} a minute', { n: fmtNum(Math.round(cb)) }) : (sil ? tr('the child’s heart: about {n} a minute (+5.8 after her voice)', { n: fmtNum(Math.round(cb)) }) : tr('the child’s heart: about {n} a minute', { n: fmtNum(Math.round(cb)) }))) });
        rows.push({ k: 'm', t: narrow ? tr('her heart {n} a minute', { n: fmtNum(Math.round(mb)) }) : tr('her heart: about {n} a minute, at rest', { n: fmtNum(Math.round(mb)) }) });
        if (G.w >= 16 && this.e && this.e.view.rungIndex < 2 && (!narrow || this.e.view.rungIndex === 0)) {
          const f = interp(FUNDAL_NODES, G.w) / 10;
          rows.push({ k: 'f', t: narrow ? tr('womb top {n} cm up', { n: fmtNum(Number(f.toFixed(0))) }) : tr('womb top: about {n} cm up (tape)', { n: fmtNum(Number(f.toFixed(0))) }) });
        }
        const sw = this.stateWords(G);
        if (sw) rows.push({ k: 's', t: narrow ? sw : tr('the child now: {state}', { state: sw }) });
        if (this.dayOn) rows.push({ k: 'd', t: this.dayWords(G.w) });
        return rows;
      },

      dayWords(w) {
        const h = this.dayH % 24;
        let s = `${hhmm(h)}`;
        for (const [mh, nm] of MEALS) {
          const d = (h - mh + 24) % 24;
          if (d < 1) s += tr(', her {meal}', { meal: nm });
          else if (d >= 1 && d < 4 && w >= 30 && w < 37) {
            const k = Math.floor(d);
            s += k === 1 ? tr(', 2nd hour after her {meal}', { meal: nm }) : k === 2 ? tr(', 3rd hour after her {meal}', { meal: nm }) : tr(', 4th hour after her {meal}', { meal: nm });
          }
        }
        if (w >= 37 && h >= 21 && h < 25 || w >= 37 && h < 1) s += tr(', the child’s busiest hours');
        return s;
      },

      drawLegend(e, G) {
        const h = e.hand;
        e.screen((g, f) => {
          let rows = this.legendRows(G);
          let x = f.x0 + 18;
          const y = f.y0 + (f.w < 600 ? 40 : 26);
          // at the far rung the lines stand in free paper, not on her: left of her back when there is room, else to the right of her belly, else in the short words (on the phone she is moved over instead)
          if (e.view.rungIndex === 0 && f.w >= 600) {
            const place = (rs) => {
              const top = y - 12, bot = y + (rs.length + (this.dayOn ? 1 : 0)) * 22 + 4;
              const wide = rs.reduce((m, r) => Math.max(m, r.t.length * 5.5, textWidth(r.t, 12)), 0) + 36;
              let bk = 1e9, fr = -1e9;
              for (const p of G.her.back) { const q = e.toScreen(p[0], p[1]); if (q[1] > top - 6 && q[1] < bot + 6 && q[0] < bk) bk = q[0]; }
              for (const p of G.her.front) { const q = e.toScreen(p[0], p[1]); if (q[1] > top - 6 && q[1] < bot + 6 && q[0] > fr) fr = q[0]; }
              if (x + wide <= bk - 8) return x;
              if (f.x1 - wide - 4 >= fr + (G.w >= 16 ? 40 : 8)) return f.x1 - wide - 4; // (the tape and its words stand a little way off her belly)
              return null;
            };
            let px = place(rows);
            if (px == null) { rows = this.legendRows(G, true); px = place(rows); }
            if (px != null) x = px;
          }
          this._lg = { x, y, rows }; // (where it stands, for the hit areas: legendBox)
          const cb = this.childRate(G);
          const b1 = e.reduced ? 0.3 : beat(this.hc), b2 = e.reduced ? 0.3 : beat(this.hm);
          rows.forEach((r, i) => {
            const yy = y + i * 22;
            if (r.k === 'c') {
              if (cb != null) h.blob(x, yy, 4 + 3 * b1, 4 + 3 * b1, { key: 'l.c', standing: 'invented', wash: PALETTE.brick, washAlpha: 0.3 + 0.4 * b1, tag: false, n: 8, alpha: 0.9 });
              else h.stroke([[x - 5, yy], [x + 5, yy]], { key: 'l.cn', standing: 'invented', alpha: 0.7, tag: false, smooth: false });
            } else if (r.k === 'm') h.blob(x, yy, 4 + 3 * b2, 4 + 3 * b2, { key: 'l.m', standing: 'invented', wash: PALETTE.brick, washAlpha: 0.3 + 0.4 * b2, tag: false, n: 8, alpha: 0.9 });
            else if (r.k === 'd') this.drawDayMark(e, x, yy);
            else h.stroke([[x - 4, yy], [x + 4, yy]], { key: 'l.' + r.k, standing: 'invented', alpha: 0.6, tag: false, smooth: false });
            h.label(r.t, x + 14, yy + 4, { key: 'l.t' + r.k, size: 12, align: 'left', alpha: 0.85 });
          });
          // the dial of a day: a line from 0 to 24 h, her meals, the hour
          if (this.dayOn) {
            const yy = y + rows.length * 22 + 2, x0 = x + 4, x1 = x0 + Math.min(210, f.w - 60);
            h.stroke([[x0, yy], [x1, yy]], { key: 'l.dline', standing: 'invented', alpha: 0.7, weight: 1, tag: false, smooth: false });
            for (const hh of [0, 6, 12, 18, 24]) h.stroke([[x0 + (x1 - x0) * hh / 24, yy - 3], [x0 + (x1 - x0) * hh / 24, yy + 3]], { key: 'l.dt' + hh, standing: 'invented', alpha: 0.6, weight: 0.8, tag: false, smooth: false });
            for (const [mh] of MEALS) h.blob(x0 + (x1 - x0) * mh / 24, yy - 9, 3, 2.4, { key: 'l.ml' + mh, standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.5, tag: false, n: 8, alpha: 0.9 });
            const hh = this.dayH % 24;
            h.blob(x0 + (x1 - x0) * hh / 24, yy, 4.5, 4.5, { key: 'l.dnow', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.7, tag: false, n: 8, alpha: 1 });
          }
        });
      },
      // the screen box of the legend's rows [i0, i1] (the dial of a day under the last, if dial): measured words, where drawLegend put them
      legendBox(e, G, i0, i1, dial) {
        const f = e.free, L = this._lg && this._lg.rows ? this._lg : { x: f.x0 + 18, y: f.y0 + (f.w < 600 ? 40 : 26), rows: this.legendRows(G) };
        const rs = L.rows.slice(i0, i1 + 1), w = Math.max(0, ...rs.map((r) => textWidth(r.t, 12)), dial ? Math.min(210, f.w - 60) - 10 : 0);
        return { x0: L.x - 12, x1: L.x + 14 + w + 6, y: L.y, n: L.rows.length };
      },
      drawDayMark(e, x, y) {
        e.hand.blob(x, y, 4, 4, { key: 'l.dm', standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.5, tag: false, n: 8, alpha: 0.9 });
      },

      stripSpec(e, G) {
        const f = e.free;
        const wide = f.w > 600, R = e.regions.strip, x0 = R.x0 + (wide ? 60 : 28), x1 = R.x1 - (wide ? 60 : 28);
        const ticks = wide
          ? [{ at: 12, label: tr('her blood among the villi'), up: true }, { at: 16, label: tr('placenta 200 cm³'), up: true }, { at: 21, label: tr('answers a hand'), up: true }, { at: 24, label: tr('no longer on its back'), up: true }, { at: 28, label: tr('head down'), up: true }, { at: 33, label: tr('most water'), up: true }, { at: 38, label: tr('rest and waking'), up: true }]
          : [{ at: 12, label: tr('her blood'), up: true }, { at: 21, label: tr('a hand'), up: true }, { at: 24, label: tr('room'), up: true }, { at: 38, label: tr('waking'), up: true }];
        // the words over the ticks keep 6 px apart and stay on the screen (measured); one that would not is left out
        thinLabels(ticks.map((t) => ({ t, x: x0 + ((x1 - x0) * (t.at - W0)) / (W1 - W0), label: t.label })), 11, { left: R.x0 - 4 })
          .forEach((u) => { u.t.label = u.label && u.x + textWidth(u.label, 11) / 2 <= R.x1 - 2 ? u.label : ''; });
        return {
          key: 'weeks', from: W0, to: W1, value: this.w, step: 1, x0, x1, y: R.line + 8, ticks,
          unitLabel: '', readout: ' ',
          standing: 'woman',
          onChange: (x, phase) => {
            this.w = clamp(x, W0, W1);
            this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life;
            if (this.w >= W1 - 0.01) this.reached = true;
          },
        };
      },

      drawStrip(e, G) {
        const spec = this.stripSpec(e, G);
        e.strip(spec);
        e.screen((g, f) => {
          const wk = Math.floor(this.w + 1e-6);
          e.hand.label(tr('weeks since the last period: {n}', { n: fmtNum(wk) }), f.cx, spec.y + 14, { key: 'weeks.read', size: 12, align: 'center', alpha: 0.9 });
        });
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const G = this.geo(e);
        const out = [];
        const w = G.w, wk = Math.floor(w), M = G.M, cy = G.cy;
        const f = e.free;
        const sy = (pts) => pts.map(G.toW); // from the room's own frame to the page
        const cpt = (p, r) => { const q = G.toW(p); return { type: 'circle', x: q[0], y: q[1], r }; };
        const add = (c) => out.push({ standing: 'invented', ...c });
        // her body
        const back = [], front = [];
        for (let k = 0; k < G.her.back.length; k += 3) { back.push(G.her.back[k]); front.push([this.skinDented(G.her.front[k][1], G), G.her.front[k][1]]); }
        add({
          id: 'mother', label: tr('Her body'),
          shape: { type: 'poly', pts: back.concat(front.reverse()) },
          what: tr('The outline of her body, from the neck to the thighs, seen from the side as she stands.') + ' ' + this.herWords(w) + ' ' + tr('Her bones show faintly under the line: the pelvis, the lowest bones of the spine and the lower ribs.'),
          setting: tr('the height of the womb by tape in 4,239 women; the line of her body, her posture and her ribs are drawn'),
          how: tr('No measured outline of a pregnant body through the weeks was used. What is measured is how high the top of the womb stands above the top of the pubic bone, along the belly with a tape (middle values: 16.0 cm at 16 weeks, 20.0 at 20, 24.0 at 24, 27.5 at 28, 31.5 at 32, 35.0 at 36, 38.0 at 40; 4,239 women in eight countries): her belly is drawn so that its line from the pubic bone to the top of the womb is that long at each of those weeks, and the womb lies in her where that puts it. A textbook has the womb growing out of the pelvis in the first three months, at the level of the navel at 20 weeks and between the navel and the lower tip of the breastbone at 28 to 30, with the organs of the belly pushed aside and its front muscles stretched. In pregnant women the middle of the weight of the trunk moves in front of the hips and the lower spine compensates (abstract), the ribcage changes shape and not volume (abstract), and the breasts grow, by about 145 mL at term (8 women). Those directions are drawn: how far her back curves, how far she leans back, how far the lower ribs open, the breast, and the whole line of her body are ours. The sacrum, the hip bone and the two lowest bones of the lumbar spine are traced from the CT of one adult woman and turned upright (the same bones chapter 12 draws); the bones above them are copies of one of them, set by us, and the ribs are our line. Where the womb stands before 16 weeks was not found, nor how far it sinks before labor, nor the place of the bowel, the stomach or the bladder, so none of these is drawn. At rest her heart beats about 79 times a minute at 10 weeks and about 87 at 40 weeks (pooled studies of pregnant women); her breathing is about 15 a minute and does not change. Her heart and the child’s are not locked together: measured in 195 women, no steady link at any week from 20 to 38.'),
          source: 'corpus note 37 §5, §6, §11; corpus note 54 §C (PAP16); Moore, Embryologie (growth of the uterus); corpus note 32 §3; corpus note 27 §6', // i18n-skip: citation
        });
        {
          const bn = herBones(w);
          add({
            id: 'bones', label: tr('Her bones'),
            shape: { type: 'poly', pts: bn.hip },
            standing: 'specimen',
            what: tr('The bones of her pelvis, faint under the line of her body: the hip bone with the pubic bone in front, the sacrum and the tail bone behind, and above them the lowest bones of the spine. They are the ones chapter 12 draws, turned upright. The pelvis tips a little forward as the weeks go on.'),
            setting: tr('one adult woman’s CT scan, bone only (preserved-specimen standing); how they stand in her, and everything above the fourth lumbar bone, are drawn'),
            how: tr('Traced from a CT scan of one adult woman (a public model, bone only, no cartilage or discs): the hip bone, the sacrum with its tail bone, the fifth and fourth lumbar bones. Her pelvis measures 10.7 cm from the front of the top of the sacrum to the back of the top of the pubic joint; the drawing enlarges the bones by an eighth so that it is 12 cm, the mean of 401 women scanned late in pregnancy, the same enlargement as in chapter 12. The bones above the fourth lumbar bone are copies of it, a little smaller toward the neck, turned and stepped up the back by us, and the ribs are our line. How a pregnant woman stands, her pelvis tipped and her lower back more curved, is described in words in the sources (abstracts); no measure of the angles was found, so the turn of the pelvis (from 15 degrees to 12) and the curve of the spine are ours.'),
            source: 'NIH 3D Print Exchange 3DPX-014841; corpus note 24 §4; corpus note 37 §6', // i18n-skip: citation
          });
        }
        if (G.her.tape) {
          const tp = G.her.tape.pts, ty = tp.map((q) => q[1]), tmid = tp[Math.floor(tp.length / 2)];
          const near = FUNDAL_NODES.some((n) => Math.abs(n[0] - w) < 0.5);
          const cm = (interp(FUNDAL_NODES, w) / 10).toFixed(w % 1 ? 1 : 0);
          add({
            id: 'tape', label: tr('How high her womb stands'),
            standing: near ? 'woman' : 'animal',
            shape: { type: 'poly', pts: tp.map((q) => [q[0] + 4, q[1]]).concat(tp.map((q) => [q[0] + 26, q[1]]).reverse()) },
            what: tr('From the top of the pubic bone, along the belly, to the top of the womb: about {cm} cm at this week (a tape measure, the middle value of 4,239 women).', { cm: fmtNum(Number(cm)) }) + (near ? '' : ' ' + tr('This is not one of the weeks that were reported separately; the line between two of them is straight.')),
            setting: tr('living women, tape along the belly, 4,239 women in eight countries; the belly it follows is drawn'),
            how: tr('Symphysis-fundal height, measured with a tape from the top of the pubic bone to the top of the womb in women whose dates were fixed by an early scan: median 16.0 cm at 16 weeks (3rd to 97th centile 13.0 to 18.5), 20.0 at 20 (17.0 to 22.5), 24.0 at 24, 27.5 at 28, 31.5 at 32, 35.0 at 36 (31.5 to 38.5), 38.0 at 40 (34.0 to 42.0). It is a length along the skin, not a straight height, and the numbers were hidden from the person measuring. The belly here is drawn so that its line is that long from the pubic bone to the skin over the top of the womb; the weeks between the reported ones are a straight line of ours.'),
            source: 'corpus note 37 §4 (PAP16 Table 2); corpus note 54 §C', // i18n-skip: citation
          });
          void ty; void tmid;
        }
        {
          const wallPts = [];
          const ts = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9], inner = ts.map((t) => G.toW([(G.b + G.wt) * Math.cos(t), (G.a + G.wt) * Math.sin(t)]));
          inner.forEach((q) => wallPts.push(q));
          inner.slice().reverse().forEach((q) => wallPts.push([this.skinDented(q[1], G), q[1]]));
          add({
            id: 'wall', label: tr('The belly wall'),
            shape: { type: 'poly', pts: wallPts },
            what: tr('The wall of her belly between the hand and the water: skin, fat, muscle and the wall of the womb itself, drawn about 3.3 cm thick in all. The womb’s own wall is only about 0.65 cm of that, the skin 0.2 cm, the muscle about 0.5 cm, and the fat the rest, about 2 cm.'),
            setting: tr('a model of light through the wall; the womb’s wall from ultrasound in 294 women at term'),
            how: tr('In a model of how light passes through the belly in the last months the whole wall, skin to the inside of the womb, was put together from published values: skin 0.20 cm, fat 1.0 to 2.5 cm, muscle 0.48 cm and the womb wall 0.60 cm, 2.28 to 3.76 cm in all. The drawing uses the middle, 3.3 cm: the skin, the muscle and the womb’s wall as given (0.65 cm for the womb’s wall, from the ultrasound below) and the fat as what is left, about 2 cm. The womb’s own wall, in 294 women at term, was 0.64 cm at 20 weeks, 0.67 at 25 and 0.69 at 30, “approximately constant” while its volume went from 1.5 to 4.2 liters. The values are for the last months; the same thickness is drawn in the earlier weeks. A textbook adds that the muscles of the front of the belly are stretched. No one has measured what a hand’s pressure does at the child: how much force, how far the wall moves, or how much reaches the water. Stroking certainly moves the wall, the womb and the water.'),
            source: 'corpus note 34 §11, §2 row 1.13; corpus note 37 §SOK10; corpus note 54 §C, §7', // i18n-skip: citation
          });
        }
        // the womb: its rise, its volume, its tightenings
        const fh = w >= 16 ? interp(FUNDAL_NODES, w) / 10 : null;
        const ring = ringPts(0, 0, G.b + G.wt, G.a + G.wt, 36, G.bulges).concat(ringPts(0, 0, G.b, G.a, 36, G.bulges).reverse());
        add({
          id: 'room', label: tr('The room'),
          shape: { type: 'poly', pts: sy(ring) },
          what: (w < 22
            ? tr('The wall of the womb, the room the child has. At 10 weeks the child lies in a sac with space all round it; the room closes in as the weeks go.')
            : tr('The wall of the womb, now close round the child. From 22 to 25 weeks the child can no longer lie on its back, and one or both feet are almost always against the wall.'))
            + (fh ? ' ' + tr('The top of her womb is about {n} cm above the pubic bone at this week, measured with a tape along the belly.', { n: fmtNum(Number(fh.toFixed(0))) }) : '')
            + ' ' + tr('The wall itself stays about 0.65 cm thick while the womb grows, and a foot pressing on it can be seen to push it out.'),
          setting: tr('the child, the water, the placenta and the cord are measured; the room is drawn; the height of the womb by tape in 4,239 women; its wall by ultrasound in 294 women at term'),
          how: tr('No source gives the size of a pregnant womb week by week, and no measured picture of one through the weeks was found, so the room is ours. What is measured is the child (lengths, weights), the water, the placenta and the cord; from 16 weeks the room’s height is found from the tape (below) with its lower pole in the pelvic inlet, and its width is a ratio of the height (0.85 to 30 weeks, 0.62 at 40 as in chapter 12). At 40 weeks it is 38 cm high and 24 cm wide outside, chapter 12’s womb being 36 by 23. Where a limb or the head reaches past the water the wall is drawn to give a little. The height of the womb above the pubic bone, by tape, median: 16.0 cm at 16 weeks, 20.0 at 20, 24.0 at 24, 27.5 at 28, 31.5 at 32, 35.0 at 36, 38.0 at 40 (4,239 women in eight countries); it is a tape along the belly, not a straight height: her belly is drawn so that its line from the pubic bone to the top of the womb is that long. The womb’s volume (a model on ultrasound of 294 women at term): 1.46 liters at 20 weeks, 2.64 at 25, 4.19 at 30. Its wall: 0.64 cm at 20 weeks, 0.67 at 25, 0.69 at 30, “approximately constant.” The womb lies with its back pressed against the spine. Ultrasound in women found that by 22 to 25 weeks the child can no longer lie on its back. How far the room leans forward in her and where its lower pole lies are ours (the height is found from the tape).'),
          source: 'corpus note 14 §6; corpus note 07 §2e; corpus note 37 §PAP16, §SOK10; corpus note 54 §C', // i18n-skip: citation
        });
        if (G.bh > 0.2) {
          add({
            id: 'tightening', label: tr('A tightening of the womb'),
            shape: { type: 'poly', pts: sy(ring) },
            what: tr('The womb tightens for a few seconds and lets go. They are most often not felt. Most hours have none; here one comes about every minute and a half so that you can see it.'),
            setting: tr('recorded at home from 20 weeks (abstract); the tightening drawn is ours'),
            how: tr('Braxton Hicks tightenings, recorded in pregnant women at home from 20 weeks: none at all in 73% of the hours, fewer than 4 an hour in 96%; in the busiest hours (the 95th centile) 1.3 an hour at 21 to 24 weeks, rising to 4.9 at 38 to 40, two thirds of them at night from 24 weeks (abstracts). Textbooks say they may begin much earlier and are usually not felt until the second or third trimester. In women at term who felt them, the child’s heart rate was 135 against 128 a minute in 50 women; nothing before 20 weeks was found. What it does to the child is not drawn.'),
            source: 'corpus note 32 §6; corpus note 54 §C (MOO94, RAI23, LAV22, ABA22)', // i18n-skip: citation
          });
        }
        // the membranes: two sacs, then one
        add({
          id: 'sacs', label: w < 16 ? tr('The two sacs') : tr('The membranes'),
          shape: { type: 'poly', pts: sy(ellipsePts(G.sox, G.soy, G.sacRx + 5, G.sacRy + 5, 36).concat(ellipsePts(G.sox, G.soy, G.sacRx - 5, G.sacRy - 5, 36).reverse())) },
          what: w < 16
            ? tr('The child lies in an inner sac (the amnion) inside the outer sac (the chorion), with a thin space between. Around 14 to 16 weeks the inner one grows out to meet the outer and they fuse.')
            : tr('The inner sac and the outer one have fused into one lining for the womb. It holds the water, and the child, the placenta and the cord lie inside it.'),
          setting: tr('living women, ultrasound (the fusion); the shapes are drawn'),
          how: tr('In 325 healthy women scanned at 16 weeks, 28% (91) still showed a space between the two; at 37 to 42 weeks all were fused. The outer sac at 10 weeks measured 46.5 mm across (middle value of 30,416 pregnancies, IVF-dated). Twins are not drawn here. In a pregnancy with twins, touching through the membrane between the two begins from 9 to 13 weeks (all pairs with one placenta by 12, all pairs by 13) and by 20 to 25 weeks about a third of their movements touch the other (30 pairs, ultrasound); five pairs scanned at 14 and 18 weeks made movements aimed at the other child, slower to stop than movements to the wall (abstract). Whether they mean anything social by it, researchers disagree: one observer found some twins showed no reaction to the strongest kicks.'),
          source: 'corpus note 31 §3a, §3c; corpus note 14 §4; corpus note 34 §8; corpus note 54 §B', // i18n-skip: citation
        });
        // the yolk sac, in its last weeks
        const YK = this.yolkOf(G);
        if (YK) add({
          id: 'yolk', label: tr('The yolk sac'),
          shape: cpt(YK.V, Math.max(YK.yr, 8)),
          what: tr('The yolk sac, a small pear-shaped remnant about {mm} millimeters across, floating free in the space between the inner and the outer sac and never touching the outer one.', { mm: fmtNum(Number((YK.yr * 2).toFixed(1)), { minimumFractionDigits: 1 }) }) + ' ' + (w < 11 ? tr('A short tail of its vein is all that is left of the stalk, and it fades in this week.') : tr('Its stalk is gone.')) + ' ' + (w >= 12 ? tr('It shrinks from about 10 weeks from the last period and on scans it is mostly not seen after 12; here it goes out of the picture at 13.') : tr('It shrinks from about 10 weeks from the last period and on scans it is mostly not seen after 12.')),
          standing: 'invented',
          setting: tr('size: living women, ultrasound (week 10: median of 799 IVF pregnancies; week 12: a review citing an older study); the shape and the place are ours'),
          how: tr('Week 10: 5.3 millimeters (799 IVF pregnancies, ultrasound). A review citing an older scan study has a peak of nearly 6 millimeters at 10 weeks and "just over 4" by 12, which is drawn; two other scan papers have the size falling after 10 or after 11 weeks, one has it rising still to 5.0 millimeters at 11 weeks in 82 women, and a textbook photograph of week 10 shows a pear-shaped remnant of about 5 millimeters. Ten sacs from terminations showed signs of degeneration after 9 weeks (weeks of gestation); the layer that goes first is not stated in the summary. On scans the sac is not seen after 12 weeks in one study, and in another 25 of 282 women still had a large one (5.6 millimeters or more) at 12 weeks to 13 weeks and 6 days, so one choice is drawn: there at 12, gone at 13 (the scan papers named here were read from the summary only). Preserved embryos of 11 to 20 millimeters (stages 17 to 19) often had no sac remnant left, a different count from the scans; the two are not reconciled. The vitelline circulation is over by about 10 weeks (one abstract; a textbook has the duct entirely regressed by then), and one series of preserved embryos found the free vein at 9 to 10 weeks in data it has not published; the tail fades over the week after 10 here, which is ours. Textbooks keep a small remnant near the cord\'s insertion to about week 20, and in rare cases to term. Calcified or abnormal sacs seen in miscarriages are not drawn.'),
          source: 'corpus note 55 §B1, §B2, §C1, §E; corpus note 31 §3a, §3b; Jauniaux et al. 1991; Stampone et al. 1996; Tan et al. 2012; Marin et al. 2021; De Guzman et al. 2021; Jin et al. 2022; Moore, Embryologie', // i18n-skip: citation
        });
        // the water
        add({
          id: 'water', label: tr('The water'),
          shape: { type: 'poly', pts: sy(ellipsePts(G.sox, G.soy, G.amRx * 0.9, G.amRy * 0.9, 24)) },
          what: tr('The water around the child (amniotic fluid).') + ' ' + this.fluidWords(w) + ' ' + tr('The child swallows it and its own urine enters it from about 11 to 14 weeks; near term about 700 to 900 mL a day passes by one estimate, and a textbook says the whole is replaced every 3 hours.'),
          setting: tr('worked out from 12 studies (705 pregnancies); the turnover is textbook and cited, and the arithmetic is ours'),
          how: tr('Middle values: 8 weeks 12 mL, 12 weeks 59, 16 weeks 180, 20 weeks 373, 24 weeks 591, 28 weeks 773, 33 weeks 873 (340 to 2,243), 36 weeks 837, 40 weeks 670 (261 to 1,722). They are worked out from the authors’ equation, not measured at each week; the weeks are counted as the papers count them, which they do not define. Measured at term in 17 women at cesarean: median 450 mL (250 to 953). The sources disagree on the peak: 931 mL at 33.8 weeks, 873 at about 33, or a plateau from 22 to 39 weeks. Turnover: Sadler says the volume is replaced every 3 hours; Piontelli cites swallowing turning over 60 to 70% of the water’s protein a day; a review says the child swallows about 500 mL a day in the third trimester (no measured value by week was found), a textbook about 400 mL a day from the fifth month. Urine measured by 3D ultrasound in 120 women (abstract): 12.3 mL an hour at 25 weeks, 14.4 at 30, 56.1 at 35, 90.7 at 40, which is about 2.2 liters a day at term and does not fit the 670 mL held, so the daily figure is left as the sources give it. The water does not stand still: the child moves in it, breathes it in and out of its lungs in bouts and swallows it. No flakes of vernix are drawn in it: the sources do not say.'),
          source: 'corpus note 27 §8; corpus note 23 §7; corpus note 31 §7; corpus note 54 §A, §C (SAD, PIO10, MAG14, PEI11)', // i18n-skip: citation
        });
        // the placenta
        const pp = this.placentaPoly(G);
        add({
          id: 'placenta', label: tr('The placenta'),
          shape: { type: 'poly', pts: sy(pp) },
          what: w < 16
            ? tr('The placenta, a plate on the wall of the outer sac where the villi stay. Before 16 weeks no size is held. Her blood flows freely among its villi only from about 10 to 12 weeks.')
            : tr('The placenta, about {n} cm across on this line. It grows from about 200 cm³ at 16 weeks to about 1,000 cm³ at term. The child can touch it: from 16 to 18 weeks it explores the wall and the placenta with its hands, and its tongue licks the placenta and the cord from 23 to 25 weeks.', { n: fmtNum(Math.round(G.E / 10)) }),
          setting: tr('living women, MRI (volume and extent from 16 weeks); the place and the shape are drawn'),
          how: tr('In 169 healthy women (261 to 269 MRI scans), the volume was about 200 cm³ at 16 weeks and about 1,000 cm³ at term, and the greatest extent 110 mm at 16 weeks and 200 mm at term. Only these two ends are measured: the weeks between are a straight line of ours. Thickness is contested: MRI says 42 to 58 mm from 16 to 40 weeks, ultrasound pooled from 20 studies 18 to 40 mm; the picture follows the ultrasound. Textbooks give 15 to 25 cm across and 500 to 600 g at term. Her blood flows continuously among the villi in every pregnancy examined from 11.7 weeks, never before (Doppler, abstract). It is drawn on the back wall all the way: in women whose placenta lay low, it still lay low at delivery in 12% of those scanned at 15 to 19 weeks and in 73% of those scanned at 32 to 35 (714 pregnancies, abstract); that is the edge of a low placenta, not a placenta that travels, and nothing was found for a placenta high on the wall. Exploring the wall and the placenta was “exceptional before 16 to 18 weeks” (ultrasound, one observer).'),
          source: 'corpus note 31 §4c, §3d; corpus note 07 §2f; corpus note 54 §A, §B, §C (DAS02, PIO10)', // i18n-skip: citation
        });
        // the cord
        add({
          id: 'cord', label: tr('The cord'),
          shape: { type: 'poly', pts: sy((() => { const r = this._cord ?? this.cordRouteOf(G); const t = Math.max(7, 1.6 + 5.5 * smoothstep(10, 36, w)); return r.map((p) => [p[0], p[1] - t]).concat(r.slice().reverse().map((p) => [p[0], p[1] + t])); })()) },
          what: (w < 28
            ? tr('The cord, from the child’s belly to the placenta, carrying blood to and from the child. Its length before 28 weeks is drawn; no measured value is held.')
            : tr('The cord. At birth at this week its middle length was about {n} cm. It is drawn that long, in loose waves.', { n: fmtNum(Math.round(interp(CORD_NODES, w) / 10)) }))
            + (w >= 24 ? ' ' + tr('From 24 to 25 weeks the child grasps it when it strikes the palm, for 4 to 6 seconds.') : ''),
          setting: tr('measured after birth in 797,096 births in Norway; the course in the womb is drawn; the grasp is seen on ultrasound'),
          how: tr('Cord length at birth, by the week of birth: 28 weeks 40.5 to 42.1 cm, 32 weeks 46.3 to 49.0, 36 weeks 51.9 to 55.5, 40 weeks 57.5 (first girl) to 62.1 (later boy), 5th to 95th percentile about 40 to 85 cm. The old textbook figure of 50 to 60 cm is the lower half of what was measured. Fastest growth is from 31 to 39 weeks, 1.4 to 1.9 cm a week (47,284 births, Finland). Lengths for 17 to 21 weeks were extrapolated and are not used. The jelly in it: its cross-section grew from 16.3 mm² at 13 weeks to 100 at 24 and 131 at 32 weeks, and stayed there to term (2,189 pregnancies, ultrasound). At term the cord carries about 0.2 coils to the centimeter, mostly left-handed, 7 to 1 over right (delivered cords, abstracts). Drawn as a gentle twist with a turn every 5 cm; the look is ours. Grasp: the cord is held when it strikes the palm from 24 to 25 weeks, 4 to 6 seconds, with no reaching for it before 25 (ultrasound, one observer); an MRI at 27 weeks showed the child handling and even squeezing it; a squeeze may slow its heart by 15 to 60 beats (cited, a review). How often it happens is not held; one grasp about every 70 seconds is ours.'),
          source: 'corpus note 23 §3; corpus note 27 §9; corpus note 31 §6c; corpus note 54 §A, §C (PIO10, EIN21, BAR11, STR94)', // i18n-skip: citation
        });
        // the child
        add({
          id: 'child', label: tr('The child'),
          shape: { type: 'poly', polys: [G.B.trunk, G.B.head, G.B.polys.legN, G.B.polys.armN].map(sy) },
          what: tr('The child at {wk} weeks from the last period, about {crl} from crown to rump.', { wk: fmtNum(wk), crl: this.crlWords(w) }) + ' ' + this.weightWords(w) + ' ' + this.proportionWords(w) + ' ' + tr('Its lengths are those measured where a table holds them; its outline and its posture are drawn by us.'),
          setting: tr('living women, ultrasound (sizes); the body outline is drawn'),
          how: tr('No week-by-week body surface exists at any license, so the shape is ours: one jointed figure drawn from proportion (head, spine, shoulder, elbow, wrist, hip, knee and ankle, with the outline drawn round them). Its sizes are measured where a table holds them: from 14 weeks the head, belly, thigh bone and upper-arm bone (middle values of 1,362 women in ten countries; shafts only, so the soft ends and the joint are added by us at a tenth), and before it the textbook half for the head at 10 weeks and a line of ours for the rest. The shin, forearm, hand and foot are drawn against those bones by ratios of ours (the foot as long as the thigh bone, as the clinic’s rule has it). Lengths come from a textbook table in four-week steps, counted there from fertilization and moved here two weeks on; between the steps the line is ours. At 10 weeks the middle value was 34.5 mm (30,416 pregnancies dated by IVF). Weights are worked out from ultrasound by a formula, not weighed: 14 weeks 90 g, 20 weeks 330, 24 weeks 665, 28 weeks 1,189, 32 weeks 1,901, 36 weeks 2,745, 40 weeks 3,617 (1,362 women, 10 countries). Weighed at birth at 40 weeks: girls 3,336 g, boys 3,519 g. Round the head: 100 mm at 14 weeks, 173 at 20, 264 at 28, 296 at 32, 321 at 36, 342 at 40. Proportions (textbook, two weeks added): the head is about half of the length at 11 weeks, and head and belly are about the same round at 38. Fat is about 3.5% of the weight at 28 to 31 weeks, 8% at 32 to 36 and about 16% at term, laid down at about 14 g a day at the end (textbook). Brown fat forms at about 22 weeks, mostly low in the neck, behind the breastbone and round the kidneys. Which way up it lies: of 4,024 women scanned from 28 weeks on, 24.4% of the children were breech at 28 weeks and 3.7% at 37 (abstract); some of the rest lie across, the abstract does not say how many; no share was found before 28 weeks. One course is drawn here: the child turns head down at about 26 to 29 weeks. It is neither the usual nor the right one; a child may turn earlier, later or not at all.'),
          source: 'corpus note 07 §2e; corpus note 23 §2e–f; corpus note 31 §3a; corpus note 54 §A, §C (HIL90, MOO, SAD)', // i18n-skip: citation
        });
        // what the child looks like on the surface
        add({
          id: 'skin', label: tr('Its skin and hair'),
          shape: { type: 'poly', pts: sy(G.B.trunk) },
          what: this.skinWords(w),
          setting: tr('textbooks of embryology (Moore, Sadler, Larsen), weeks two added; read from preserved fetuses and descriptions, not measured on living children'),
          how: tr('Skin: thin and red with vessels shining through, wrinkled and dark pink to red at 23 to 27 weeks for want of fat beneath it (Sadler, Moore), pink and smooth with rounded limbs at 32 to 36. First lanugo (fine, unpigmented hair) in the 12th week from fertilization, 14 here (Larsen, Moore); abundant at 19 to 22 and the body wholly covered by 22, with head hair and eyebrows clearly visible. When it goes is disputed: “mostly shed before birth” (Larsen), “shed at the time of birth” (Sadler), “at birth or soon after” (Moore); it is kept here to term. Vernix, a greasy white coat of oil and shed skin cells that keeps the skin from drying, is described from 19 to 22 weeks (Moore) or “by the end of intrauterine life” (Sadler): the timing is contested. Fingernails are formed at 26 weeks, toenails at 28. The ear is nearly in its final place and the eyes face forward at about 18 weeks. Lashes: the hair follicles of eyebrows and eyelids are laid down early; when lashes show was not given, so these are ours. Pencil strokes, color and where the vernix lies are drawn; none of it is measured.'),
          source: 'corpus note 54 §C rows lanugo, vernix, skin and fat, nails, ears; corpus note 07 §2e', // i18n-skip: citation
        });
        // the repertoire of these weeks
        add({
          id: 'repertoire', label: tr('What it does at this age'),
          shape: cpt([G.B.bounds.x, G.B.bounds.y], G.B.bounds.r * 0.9),
          what: repertoireWords(w),
          setting: tr('living women, ultrasound; mostly 11 to 12 children scanned in one group in Groningen up to 20 weeks, another observer’s 30 children a week, and 4D studies of 15 to 25 children'),
          how: tr('Most movement figures come from one group’s 11 or 12 children, scanned for an hour in the late afternoon with the older 2D machines up to about 20 weeks; the figures after 20 weeks are the same children or other small groups, and many come from abstracts only. Where observers differ (hiccups, yawns, breathing, swallowing) the differences are in the cards. How a movement looks, which week-by-week body outline it moves, and how often the rare ones come in the picture are ours. Rates by the hour are real; here a startle comes every 25 to 75 seconds, not every two to five minutes. No count of movements a day by week was found; only the clinical rule of thumb of fewer than 3 an hour or fewer than 10 in 12 hours as a reason to ask.'),
          source: 'corpus note 54 §A; corpus note 27 §2; corpus note 14 §1', // i18n-skip: citation
        });
        // hearts
        const lg = this.legendRows(G);
        add({
          id: 'hearts', label: tr('The beating marks'),
          shape: ((B) => this.screenRect(e, B.x0, B.y - 18, B.x1, B.y + 30))(this.legendBox(e, G, 0, 1)), // the hit area of the legend's two hearts
          what: tr('{child}; {her}. The marks beat at those rates in real time, whatever the clock.', { child: lg[0].t, her: lg[1].t }),
          setting: tr('living women; the child’s rate from ultrasound, hers at rest'),
          how: tr('The child’s heart: 174 a minute at 10 weeks, falling to about 155 by 14 weeks (abstract only); no value is held for 14 to 20 weeks; about 141 before 28 weeks and about 136 at term (mixed-risk pregnancies). Her heart at rest: 79 a minute at 10 weeks to 87 at 40 (pooled). The two are not locked together: no systematic link within 100 seconds at any week from 20 to 38 (195 women). Movement is not followed by a rise in the child’s heart rate before about 20 to 22 weeks. There is no sound here; the marks are only the beat.'),
          source: 'corpus note 32 §2, §3; corpus note 27 §6b; corpus note 54 §A', // i18n-skip: citation
        });
        // the strip
        const sp = this.stripSpec(e, G);
        add({
          id: 'strip', label: tr('The weeks'), standing: 'woman',
          shape: this.screenRect(e, sp.x0 - 12, sp.y - 40, sp.x1 + 12, sp.y + 14),
          what: tr('The weeks, counted from the last period. Drag the mark, or use the arrow keys, to go back and forth.'),
          setting: tr('the marks come from studies in living women'),
          how: tr('About 12 weeks: her blood flows freely among the villi (Doppler, abstract). 16 weeks: the placenta is about 200 cm³ (MRI). 21 weeks: the first week in which more arm, head and mouth movement to a stroked belly was measured (21 to 33 weeks pooled, one laboratory; the authors read it as 21 to 25 but found no difference between the younger and the older). 22 to 25 weeks: the child can no longer lie on its back. 28 weeks: when the share of breech children is first counted, 24.4% (abstract); the drawn child turns about now. About 33 weeks: the most water (sources disagree). From 36 to 38 weeks: true states of rest and waking (first reported at 38, then 36).'),
          source: 'corpus note 31 §3d, §4c; corpus note 34 §2; corpus note 14 §6; corpus note 27 §3, §8; corpus note 54 §A', // i18n-skip: citation
        });
        // movements that are happening now
        const head = cpt(G.B.headC, G.B.headR * 1.2);
        const body = cpt([G.B.bounds.x, G.B.bounds.y], G.B.bounds.r);
        const evt = (id, label, shape, what, setting, how, source) => add({ id, label, shape, what, setting, how, source });
        if (M.hiccBout) evt('hiccup', tr('A bout of hiccups'), body, tr('The whole body jerks, with no sound and no opening of the mouth, once every second or two, for a few seconds and then a while of none.'), tr('living women, ultrasound; 12 children scanned weekly, and 30 children a week by another observer (Piontelli)'), tr('From 11 to 17 weeks the middle count was about 100 an hour, up to a fifth of the time, with 1 to 3 seconds between; the longest bout seen lasted 6 minutes 16 seconds (at 17 weeks); another observer saw them from 9 weeks, most at 11, up to 60 a minute, never with breathing or swallowing. One study of 50 children scanned 10 minutes each found hiccups in only 22% of them, at most 2 in 10 minutes, at 11 to 14 weeks: the sources disagree. Here a bout comes about every minute and lasts 9 seconds; the jerk is ours.'), 'corpus note 27 §2c, §2g; corpus note 14 §1; corpus note 54 §A'); // i18n-skip: citation
        if (M.startle > 0.2) evt('startle', tr('A startle'), body, tr('A quick throwing out of the arms and legs, and a settling back. It is seen from about 8 weeks and is common to 20.'), tr('living women, ultrasound; 12 children scanned weekly for an hour, 16 to 18 h, 2D'), tr('The middle count, read off a figure (plus or minus 2): about 42 an hour at 9 weeks, about 30 at 10, about 14 an hour from 14 to 19 weeks; startles were present in every session to 20 weeks. They are not counted after 20 weeks, so none is drawn. Whether a startle leads on to a general movement is disputed: in a count of 2,210 startles near general movements there was “no special relationship”; a review says they “often induce” one. Here a startle comes every 25 to 75 seconds, far more often than counted, and none follows another by design.'), 'corpus note 54 §A (DV85, EIN21)'); // i18n-skip: citation
        if (M.stretch > 0.2) evt('stretch', tr('A stretch'), body, tr('The arms go up and the legs straighten, the head tips back, and the child settles again.'), tr('living women, ultrasound, 12 children scanned weekly'), tr('Stretches were seen from 10 weeks 2 days to 15 weeks 2 days: in the 12 children, 4, 4, 1, 3, 9 and 2 of them at 10, 11, 12, 13, 14 and 15 weeks. They are not reported after that, so none is drawn. Here one comes about every minute; the look is ours.'), 'corpus note 54 §A (DV85)'); // i18n-skip: citation
        if (M.tumble > 0.15 || M.somer > 0.15) evt('turning', M.somer > 0.15 ? tr('A somersault') : tr('A change of position'), body, M.somer > 0.15 ? tr('The child turns right over in the water. Somersaults were seen at about 20 weeks, and turning over becomes rarer after 20 to 22 weeks as the room goes.') : tr('The child turns to lie another way, in as little as 2 seconds.'), tr('living women, ultrasound; 11 or 12 children scanned weekly and 30 children a week'), tr('Changes of position an hour rise from 10 weeks to a peak at 13 to 15 weeks, up to about 20 an hour (read off a figure), and fall after it, which the authors tie to the room running out; a whole change can take as little as 2 seconds. Another observer saw the whole body turning to about 20 weeks, sliding along the wall at 17, somersaults at 20, and fewer after 20 to 22 weeks. Twenty an hour would be one in three minutes; here one comes about every 20 seconds at the peak. How a turn looks is ours.'), 'corpus note 27 §2d; corpus note 14 §1; corpus note 54 §A'); // i18n-skip: citation
        if (M.brace > 0.3 || M.push > 0.1) evt('feet', M.brace > 0.7 && w >= 22 ? tr('Its feet on the wall') : tr('Feet on the wall'), body, w >= 22 ? tr('One or both feet rest against the wall of the womb, and every so often the legs push and let go. Late in pregnancy the push can be seen and felt from outside.') : tr('The child braces its feet on the wall, crouches and pushes for 6 to 10 seconds, then lets go all at once.'), tr('living women, ultrasound, 30 children scanned a week (Piontelli); one observer'), tr('Feet are on the wall from 14 to 15 weeks, “ridged” by 14, stepping against it and cycling; a crouched push of 6 to 10 seconds followed by a sudden release, a “locust” jump, was seen at 16 weeks. From 22 to 25 weeks one or both feet are “almost invariably” against the wall. The stronger the kick the more the wall gives: the wall’s give is drawn, its size is ours, and so are the angles of the legs. A smaller, stronger movement late is the rule drawn here: the sources say there is less room, not how hard the kicks are.'), 'corpus note 14 §2, §6; corpus note 54 §A'); // i18n-skip: citation
        if (M.yawn > 0.2) evt('yawn', w >= 25 ? tr('A yawn') : tr('A first yawn'), head, w >= 25 ? tr('The mouth opens wide, the brows rise, the forehead folds, and for 8 to 10 seconds all the other movement stops.') : tr('The mouth opens slowly and closes again. The mature yawn, with the brows raised, is seen from about 25 weeks.'), tr('living women, ultrasound; 12 children scanned weekly; 30 children a week by another observer'), tr('Yawns: first seen at 11 weeks 3 days (2 yawns among 12 children at 11 weeks, 1 at 12, 3 at 13, 5 at 14); another observer saw none before 15 weeks and the mature form at about 25, mouth wide, brows raised, forehead wrinkled, 8 to 10 seconds, all other activity stopping; a review gives 9 to 13 seconds for the slow opening. So the first date is contested and the yawn is drawn from 15 weeks. It is not known how often: one every 97 seconds (140 before 25 weeks) is ours.'), 'corpus note 54 §A (DV85, PIO10, EIN21)'); // i18n-skip: citation
        if (M.handToFace > 0.3 || M.handToFaceFar > 0.3) evt('handface', w < 14 ? tr('A hand at the face') : tr('A hand to the face'), head, w < 12 ? tr('A hand reaches the face and rubs the temple or the forehead.') : tr('A hand goes to the face and the mouth and comes away. The palm and the back of the hand both touch it.') + (w >= 24 && w < 37 ? ' ' + tr('The mouth often opens before the hand arrives.') : tr('')), tr('living women, ultrasound (11 to 12 children scanned weekly; 25 children, 4D, abstract)'), tr('Hand to face was first seen at 10 weeks 0 days in the earliest of 11 children; it was “rather common and clearly visible from 12 weeks,” and all kinds of hand-to-head movement from 13 weeks (hand to head, mouth, near the mouth, eye, ear). Scratching the temples and forehead is seen at 10 to 13 weeks, and the crown rarely, as it is poorly supplied with nerves. From 24 to 36 weeks the share of hands to the mouth that the mouth opens for first rose about 8% with each week (15 children, abstract). At 14, 18 and 22 weeks the arm’s way to the mouth differed from its way to the eye, which the authors read as planning; that reading is theirs (8 children, abstract). The hand’s tempo is ours: one cycle in 34 seconds.'), 'corpus note 54 §A (DV82, DV85, PIO10, KUR03, REI14, ZOI07)'); // i18n-skip: citation
        if (M.suck > 0.1) evt('suck', tr('Sucking and swallowing'), head, tr('The mouth works in short bursts: sucking and swallowing, or a thumb held in the mouth.'), tr('living women, ultrasound; 11 to 12 children scanned weekly; 30 a week by another observer'), tr('Sucking and swallowing were first seen at 12 weeks 4 days to 14 weeks 4 days, but “at no age did all fetuses” do them up to 19 weeks; another observer found them in every child from 18 to 20 weeks and not in every one before 15 to 16. Bursts last 4 to 6 seconds. A thumb in the mouth for a second or two is seen to 25 weeks, sustained thumb-sucking “is not frequent”; coordinated sucking comes between 30 and 40 weeks, immature at 32 to 34, joined in bursts at 34 to 36. One study found the child sucks the right thumb more, from 15 weeks to term; it is contested, and no side is drawn here. A review says the child swallows about 500 mL a day in the last three months (no measured volume by week was found).'), 'corpus note 54 §A (DV82, DV85, PIO10, HEP91, HEP05)'); // i18n-skip: citation
        if (M.breathBout > 0.3) evt('breathing', tr('Breathing movements'), body, tr('The chest and belly rise and fall in a bout of a few seconds. Water, not air, moves in and out of the lungs.'), tr('living women, ultrasound; 12 children scanned weekly; 20 women watched for 24 hours (abstract)'), tr('First seen at 10 weeks 2 days; 2% of the time at 10 weeks and 6% at 19; every child from 13 weeks, 15 to 194 an hour, 208 an hour at 19 weeks; slow at 10 to 11 weeks (2 to 3 seconds apart) and below a second after 15; “paradoxical,” the chest drawing in while the belly goes out; regular only in rest, from 15 to 18 weeks. At 30 to 31 weeks breathing rose in the second and third hour after meals, following the rise in her blood sugar (20 women, 480 hours, abstract). At 38 to 39 weeks the dips before lunch and supper were gone, and breathing was least between 19 h and 24 h and rose from 4 h to 7 h while she slept, not tied to her blood sugar. A share of 30% at 34 to 35 weeks comes from 6 women on steroid treatment and is not drawn. Alcohol at 0.25 g per kg almost stopped it within 30 minutes (11 women). Bouts are drawn about every 45 seconds, more often than the few percent of the time that was measured.'), 'corpus note 54 §A (DV85, PIO10, PAT80, PAT81)'); // i18n-skip: citation
        if (M.smile > 0.3) evt('smile', tr('The corners of the lips drawn up'), head, tr('For a second or two the corners of the mouth are pulled up. Ultrasound reports call it a smile; what was seen is the movement, and nothing is said of what the child feels.'), tr('living women, 3D and 4D ultrasound; 10 women scanned from 10 to 25 weeks'), tr('The face is “impassively blank” before 14 to 16 weeks; a first lip-corner pull is seen occasionally at 15 to 16 weeks and more regularly at 18 to 20, mostly in rest; each look lasts 1 to 3 seconds. The observers coded movements the way adult and infant faces are coded “while withholding the emotional meaning.” Two children scanned at 24 to 35 weeks showed combinations of three or more movements in 7 to 69% of the time, and “cry-face” and “laughter-face” patterns in up to 42% and 35%: those are the coders’ labels, not feelings.'), 'corpus note 54 §A (PIO10, REI11)'); // i18n-skip: citation
        if (M.lid > 0.3) evt('lid', tr('An eye open for a moment'), head, tr('The lid lifts briefly. The eyelids were fused shut; they cannot open before 23 to 24 weeks, and then only now and then and for a moment.'), tr('living women, ultrasound; textbooks'), tr('Eyelids: cannot open before 23 to 24 weeks, then opening only rarely and for a moment until near birth (30 children a week, one observer); blinking at 23 to 26 weeks (a review); the textbooks say they begin to open in a fetus of 25 weeks and open in the 26th week from fertilization, that is 27 to 28 weeks from the last period; another paper says partly open at 26 weeks after conception, the same 28. The sources disagree by up to five weeks, and the weeks are counted from different zeros. The lids are drawn closed to about 26 weeks and open briefly after that.'), 'corpus note 54 §A, §7 (PIO10, EIN21, MOO, DON20)'); // i18n-skip: citation
        if (M.grasp > 0.3 && G.grasped) evt('grasp', tr('A hand round the cord'), cpt(G.grasped, 18), tr('The child holds the cord in one hand for a few seconds when it comes across the palm.'), tr('living women, ultrasound (24 to 25 weeks); one MRI at 27 weeks'), tr('See the cord’s card: from 24 to 25 weeks, 4 to 6 seconds, only when the cord strikes the palm; at 27 weeks it handled and squeezed it in an MRI.'), 'corpus note 54 §A (PIO10, EIN21)'); // i18n-skip: citation
        if (M.wallTouch > 0.3 && G.touchedWall) evt('walltouch', tr('A hand on the wall'), cpt(G.touchedWall, 20), tr('While a hand strokes her belly the child puts its own hand to the wall of the womb on that side, for longer than when she lies still, and touches itself less.'), tr('living women, 4D ultrasound, Dundee, 28 fetuses at 20 to 33 weeks (abstract only)'), tr('In the third trimester the children touched the womb wall longer while their mother touched her belly, and touched themselves less than when a stranger touched it or when no one did. Self-touch overall was 0.74 a minute in the third trimester against 0.26 in the second, with no effect of the condition. The authors’ reading, an early awareness of its own body, is theirs.'), 'corpus note 34 §2 rows 1.5, 1.9; corpus note 54 §B'); // i18n-skip: citation
        if (M.state) evt('state', tr('The child now: {state}', { state: STATE_NAME[M.state.id] }), body, { qs: tr('Quiet sleep: the child lies almost still, the eyes closed, the breathing and the heart steady.'), as: tr('Active sleep: slow movements of the limbs and mouth, twitches, bouts of breathing, rapid eye movements.'), qa: tr('Quiet awake: still, the eyes open for a moment; it is rare.'), aa: tr('Active awake: strong movements of the whole body.') }[M.state.id], tr('living women, ultrasound and heart-rate tracing; 14 low-risk children scanned every two weeks from 32 weeks (abstract)'), tr('Four states could be told apart at 38 and 40 weeks; before 36 weeks the matches were judged chance. They come round about every 90 minutes. Shares of the time, cited from a review: quiet sleep 24 to 30%, active sleep about 65%, quiet awake about 3%, active awake 9 to 16%. Here they are drawn as 24, 64, 3 and 9% in a round of 60 seconds in an order that is ours. The longest rest near term was 45 minutes in a review (cited) and the longest absence of movement 75 minutes in one study (31 women, 24 hours, abstract). In a study of 29 women, quiet sleep was likelier when she lay on her back and active waking when she lay on her side, overnight, and more often between 21 h and 1 h; whether her sleep matters to the child is disputed (one observer saw no effect at all).'), 'corpus note 54 §A, §B (NIJ82, EIN21, PAT82, STO17)'); // i18n-skip: citation
        // the finger
        if (this.touchAmt > 0.05) {
          const y = clamp(this.touchY, G.yHi, G.yLo), x = this.skinDented(y, G);
          const sl = (this.skinX(y + 6, G) - this.skinX(y - 6, G)) / 12, fa = clamp(Math.atan2(-sl, 1), -0.8, 0.8);
          add({
            id: 'finger', label: tr('A hand on the belly'),
            shape: { type: 'circle', x: x + 40 * Math.cos(fa), y: y + 40 * Math.sin(fa), r: 30 },
            what: w < 21
              ? tr('A hand stroking the front of the belly. No answer to this has been measured before 21 weeks, so the child here carries on as before.')
              : w <= 33
                ? tr('A hand stroking the front of the belly. The child moves its arms, head and mouth more while it lasts, as was measured.')
                : tr('A hand stroking the front of the belly. The measured answer covers 21 to 33 weeks; for later weeks nothing was measured, and the child here keeps the same answer.'),
            setting: tr('living women, 4D ultrasound, one laboratory (Dundee), 23 fetuses at 21 to 33 weeks'),
            how: tr('In the first minute while the mother stroked her belly, arm movements were 6.26 a minute against 3.28 lying still, head movements 5.32 against 2.78, mouth movements 1.27 against 0.34. The person coding the scans did not know which condition it was. The numbers are pooled over 21 to 33 weeks: the authors place the answer at 21 to 25 weeks but found no difference between the younger and the older children (arms p = .30), so no week can be called its start. Several differences are only just beyond chance and there was no independent replication. In the third trimester the arms-crossed posture, read as rest, vanished during touch (0.00 against 0.41 a minute). From 26 weeks, in another report of 28 children (abstract), the child touched the wall longer under the stroking hand: it is drawn. Whether the child feels a hand as a hand, or whose it is, no one has been able to show; the hands of mother, father and stranger were compared in one further study (abstract only) with no effect reported for the father’s. Before 21 weeks one child, shaken after a scan, jumped; that is the only report held.'),
            source: 'corpus note 34 §2 rows 1.1–1.5, 1.9, 1.12; corpus note 54 §B', // i18n-skip: citation
          });
        }
        // light
        if (G.light > 0.05) {
          add({
            id: 'light', label: tr('A light on her belly'),
            shape: { type: 'circle', x: this.skinX(G.toW([G.fx, G.fy])[1], G) + 40, y: G.toW([G.fx, G.fy])[1], r: 50 },
            what: tr('A small light held to the belly. Some of it, dim and red, may reach the child; the head moves more while it shines, and the eyes go on moving after it goes out.'),
            setting: tr('living women, 94 fetuses at 33 to 36 weeks; the light through the wall is a computer model'),
            how: tr('A 650 nm (red) source held to the belly: more head movements during the light than before or after, and eye movements that stayed raised after it went out (94 fetuses, 33 to 36 weeks). A model of the wall puts what arrives at the inside at between that of a quarter moon and an overcast night; red goes furthest, blue (450 nm) barely and violet (400 nm) not at all. At 26, 31 and 37 weeks eye-lens movements were more to a face-like pattern of lights than to the same turned upside down (66% against 52% of trials at 37 weeks, 17 children): a small study, and an earlier one that claimed a head turn to the pattern was criticized, so this is contested and no face pattern is drawn. The beam and its reach are drawn; nothing was measured of how far it goes.'),
            source: 'corpus note 34 §6; corpus note 54 §B (DON20, ISA25, RON25)', // i18n-skip: citation
          });
        }
        // a day
        if (this.dayOn) {
          add({
            id: 'day', label: tr('A day'),
            shape: ((B) => this.screenRect(e, B.x0, B.y + 30, B.x1, B.y + 94))(this.legendBox(e, G, 2, 9, true)), // the rest of the legend and the dial of a day
            what: tr('One day of the child’s life in about 48 seconds: the hours of the day and of her three meals. The week stays where it is while the day goes by.'),
            setting: tr('ultrasound watching of 20 women for 24 hours (30 to 31 and 38 to 39 weeks) and 31 women for 24 hours (31 to 40 weeks), abstracts; the clock and the meal times are ours'),
            how: (w >= 37 ? tr('At 38 to 39 weeks movement was greatest between 21 h and 1 h, and the longest rest was 75 minutes; breathing was least between 19 h and 24 h and rose between 4 h and 7 h while the mothers slept, not tied to their blood sugar. Meals made no difference to gross movement')
              : w >= 30 ? tr('Breathing rose in the second and third hour after a meal, after her blood sugar rose (30 to 31 weeks, 20 women); gross body movement was not changed by meals. At 38 to 39 weeks that link was gone')
                : tr('Before about 30 weeks no daily pattern was found in the sources read: at 13 weeks movement at 8, 13 and 22 h did not differ (10 fetuses); a review cites a daily rhythm of movement and breathing “as early as 20 weeks,” and another observer found no daily rhythm; the picture draws none'))
              + ' ' + tr('Her sleep: one observer saw no effect of it on the child; another study found the child’s heart rate slowest in the middle of the night. The hours of her meals (8 h, 13 h, 19 h) are ours.'),
            source: 'corpus note 54 §A, §B (PAT80, PAT81, PAT82, DV85, DVF06, DIP10)', // i18n-skip: citation
          });
        }
        // voices
        if (this.voice) {
          const v = this.voice;
          add({
            id: 'voice', label: v.kind === 'her' ? tr('Her voice') : tr('A voice from outside'),
            shape: { type: 'circle', x: 20, y: -300, r: 70 },
            what: (v.kind === 'her'
              ? tr('Her own voice, which reaches the child through her body and arrives louder than any other.')
              : tr('A voice from outside, which comes through the wall softer and muffled: the child hears that someone speaks, not what is said.'))
              + ' ' + (v.mode === 'talk' ? tr('At 36 weeks, when she had been talking, the child’s movement fell within about 8 seconds.') : v.mode === 'silent' ? tr('At 36 weeks, when she had been resting in silence, her voice startled the child and its heart quickened.') : v.resp ? tr('The child answers with a movement, as it did to a low tone from a loudspeaker on the belly.') : w < 19 ? tr('No answer to any sound has been measured before 19 weeks.') : tr('The child does not always answer.')),
            setting: tr('recorded from inside the womb in labor (8 women); tones from a loudspeaker on the belly (abstract); live voice at 36 weeks (69 fetuses)'),
            how: tr('Her voice arrived about 5 decibels louder, while voices from outside lost 2 to 3; the womb is never quiet, with a background of about 65 dBA, mostly below 100 hertz (labor only). Responses to a tone from a loudspeaker on the belly: the first at 19 weeks (500 hertz), then lower and higher tones; 96% answered tones of 250 and 500 hertz by 27 weeks, 1,000 hertz from 29, 3,000 from 31, all at 33 to 35; the sound needed fell by 20 to 30 decibels (abstract). Those are tones, not voices; the answer drawn to a voice before 36 weeks is the answer to a tone. A blink to a buzzer on the belly was cited from 16 weeks. At 36 weeks (69 fetuses) when the mother spoke aloud, movement fell within about 8 seconds and the effect faded, but only in the 40 whose mothers had been awake and talking; in the 29 whose mothers had been resting silently, the child’s heart rate rose 5.8 a minute and its movement jumped. A recorded voice from 32 weeks changed the heart rate, in 46% of children at 32 to 34 weeks and 83% at term, and whether the rate goes up or down does not repeat from study to study. Newborns turn to their mother’s voice, not to the father’s. The rings are drawn; their speed is ours.'),
            source: 'corpus note 32 §8; corpus note 27 §5; corpus note 34 §3; corpus note 54 §B (HES94, VOE13, KIH11)', // i18n-skip: citation
          });
        }
        // face, hand
        if (smoothstep(60, 130, G.hd * e.view.scale) > 0.4) {
          add({
            id: 'face', label: tr('The face and the hand'),
            shape: cpt(G.B.headC, G.B.headR * 1.15),
            what: tr('The head in profile: at 10 weeks a high forehead and a small face with the chin set back and the nose a small bump; the nose, lips and chin grow out and the face lengthens with the weeks, and the ear, low and small at first, rises to near its place by 18 weeks. The lids are closed over a rounded eye (they open for a moment only from about 26 weeks); the brows come from about 22 weeks, the lashes later. The mouth shuts, opens, opens wide in a yawn with the chin dropping, and works in bursts of sucking. A hand with four fingers and a thumb goes to the mouth, the cheek, the temple or the eye and comes away.'),
            setting: tr('living women, weekly ultrasound of 11 to 12 fetuses; textbooks for the brows, ears and nails; the shape of the face week by week, the drawing and its tempo are ours'),
            how: tr('First seen, earliest of 11 children: hand to face at 10 weeks 0 days, breathing movements at 10+2, jaw opening 10+4, a yawn 11+3, sucking and swallowing 12+4; first seen is not often: the hand at the face was common from 12 weeks. Eye movements: only now and then from 18 to 20 weeks, slow (some say from 14 to 16), rapid from about 23 (a textbook) or in clusters from 30. By 15 weeks all 16 patterns of movement were present; later only how often changes. Eyelids: sources differ, not before 23 to 24 weeks, opening from 26, or blinking from 23 to 26. How a movement looks was not measured. No feeling is read into the face: neither smile nor frown has been shown to mean anything. The ear is near its place and the eyes face forward at about 18 weeks, brows are clear at about 22 (textbook, two weeks added). The profile is drawn by us between two drawn heads, one at 10 weeks and one at term; no picture of a living face at any week between was used. The tongue is drawn only in an open mouth from 16 weeks (tongue protrusion is listed then). The head’s size is the measured one (circumference over pi, from 14 weeks).'),
            source: 'corpus note 27 §2b, §3; corpus note 14 §1, list (b); corpus note 54 §A, §C', // i18n-skip: citation
          });
        }
        // the hand
        if (smoothstep(60, 130, G.hd * e.view.scale) > 0.4) {
          const wr = G.B.armJ.N[2], tp = G.B.armJ.N[3];
          add({
            id: 'hand', label: tr('The hand'),
            shape: cpt([(wr[0] + tp[0]) / 2, (wr[1] + tp[1]) / 2], G.B.d.hand * 0.75),
            what: tr('The hand: a palm, four fingers and a thumb that bend and close. It goes to the face, to the mouth, to the temple and to the eye, and a thumb can be held in the mouth. The fingernails show from about 26 weeks.'),
            setting: tr('living women, ultrasound (11 to 12 children scanned weekly; 25 children, 4D, abstract); textbooks for the nails; the shape and the way it closes are drawn by us'),
            how: tr('Hand to face was first seen at 10 weeks 0 days and was common from 12; the fists pressed on the eyes at 16 to 18 weeks; a thumb in the mouth for a second or two to 25 weeks, sustained thumb-sucking “not frequent.” The week table lists separate fingers at 15 to 16 weeks among the movements; here the fingers are free from 10 weeks, as chapter 10 draws them at its last stage. The hand is drawn about 0.85 of the upper-arm bone (ours: no hand length is held), the fingers and thumb and how they close are ours. No side is drawn for the thumb: a preference for the right thumb was reported and is contested.'),
            source: 'corpus note 54 §A (DV85, PIO10, HEP91, HEP05), §C (MOO); corpus note 23 §2e', // i18n-skip: citation
          });
        }
        return out;
      },

      // her, in words, at a week: what the tape and the textbook say about where the womb stands
      herWords(w) {
        if (w < 12) return tr('In these weeks the womb is growing out of the pelvis (a textbook); her belly hardly shows yet.');
        if (w < 16) return tr('The womb has risen out of the pelvis and stands above the pubic bone; her belly begins to show.');
        if (w < 20) return tr('The top of the womb is about {n} cm above the pubic bone, measured along the belly, on its way to the navel.', { n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
        if (w < 28) return tr('At 20 weeks the top of the womb stands at the level of her navel, about 20 cm above the pubic bone along the belly; by {wk} weeks it is at about {n} cm. Her back curves a little deeper as the weight of the belly comes forward.', { wk: fmtNum(Math.floor(w)), n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
        if (w < 36) return tr('At 28 to 30 weeks the top of the womb reaches the part of the belly between the navel and the lower tip of the breastbone (a textbook); it is at about {n} cm. The organs of the belly are pushed aside, the front muscles are stretched, and she leans back a little to carry it.', { n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
        return tr('The top of the womb is at about {n} cm and at 40 weeks at 38 cm, still rising. Her lower ribs have opened a little to make room, and her breasts are fuller.', { n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
      },

      screenRect(e, sx0, sy0, sx1, sy1) {
        const a = e.toWorld(sx0, sy0), b = e.toWorld(sx1, sy1);
        return { type: 'rect', x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]) };
      },

      fluidWords(w) {
        let best = FLUID_NODES[0];
        for (const n of FLUID_NODES) if (Math.abs(n[0] - w) < Math.abs(best[0] - w)) best = n;
        return tr('Near {wk} weeks the middle value is about {ml} mL.', { wk: fmtNum(best[0]), ml: fmtNum(best[1]) });
      },
      weightWords(w) {
        if (w < 13) return '';
        let best = WEIGHT_NODES[0];
        for (const n of WEIGHT_NODES) if (Math.abs(n[0] - w) < Math.abs(best[0] - w)) best = n;
        return tr('Near {wk} weeks the middle estimated weight is {g} g.', { wk: fmtNum(best[0]), g: fmtNum(best[1], { useGrouping: true }) });
      },
      proportionWords(w) {
        if (w < 14) return tr('The head is about half the length at 10 to 11 weeks (textbook). No table of the other lengths is held before 14 weeks, so the belly, thigh and arm are drawn on a line of ours.');
        const g = growthAt(w);
        return tr('Middle values at this week (ultrasound, 1,362 women): round the head {hc} mm, across the head {bpd} mm, round the belly {ac} mm, the thigh bone {fl} mm and the upper-arm bone {hl} mm (shafts only).', { hc: fmtNum(g.hc), bpd: fmtNum(g.bpd), ac: fmtNum(g.ac), fl: fmtNum(g.fl), hl: fmtNum(g.hl) }) + (w >= 36 ? ' ' + tr('Round the belly passes round the head between 36 and 37 weeks in the table; a textbook puts it at about 38.') : '');
      },
      skinWords(w) {
        if (w < 14) return tr('The skin is thin and almost clear: the vessels show through it, and the child looks pink and glassy. No hair yet.');
        if (w < 19) return tr('The skin is thin and red with vessels showing. The first fine hair, lanugo, has begun to show on the back and limbs.');
        if (w < 23) return tr('Lanugo is now abundant, and a greasy white coat, the vernix, has begun to cover the skin. Head hair and the brows are showing from about 22 weeks.');
        if (w < 28) return tr('The skin is wrinkled and dark pink to red, with vessels shining through, because there is as yet little fat beneath it. Vernix lies in the creases. The fingernails are formed by 26 weeks, the toenails by 28.');
        if (w < 33) return tr('Fat is beginning to fill the skin; the wrinkles smooth out and the red turns pink. Vernix and lanugo cover the child; brows, lashes and nails show.');
        return tr('The skin is pink and smooth and the limbs are round: fat is about 8% of the weight at 32 to 36 weeks and about 16% at term. Vernix still lies in the folds; the lanugo, the hair of the head, the brows and the nails are all there.');
      },

      // ------------------------------------------------ shell displays
      // for the layer of voices: which part of the months the picture is at (src/data/voices.js, field `phase`)
      voiceMoment() { return this.w < 16 ? 'floating' : this.w < 22 ? 'cord' : 'crowding'; },

      age() {
        return { days: Math.round((this.w - 2) * 7), uncertain: true };
      },

      size() {
        const w = this.w;
        const inner = w < 11
          ? { innerMm: [29, 41.2], innerLabel: tr('3.5 cm (middle value)'), setting: tr('living women, IVF-dated, ultrasound') }
          : (() => { const b = CRL_BINS.find((x) => w >= x[0] && w < x[1] + 1) ?? CRL_BINS[CRL_BINS.length - 1]; return { innerMm: [b[2], b[3]], innerLabel: tr('{a} to {b} cm', { a: fmtNum(b[2] / 10), b: fmtNum(b[3] / 10) }), setting: tr('textbook table, preserved and living') }; })();
        if (w < 11) {
          return { wholeMm: 46.5, wholeLabel: tr('the sac, 46.5 mm across'), innerMm: inner.innerMm, innerLabel: inner.innerLabel, innerName: tr('the child, crown to rump'), setting: tr('living women, 30,416 pregnancies dated by IVF, ultrasound, weeks from the last period'), source: 'corpus note 31 §3a', standing: 'woman' }; // i18n-skip: citation
        }
        if (w < 16) return null;
        const ext = placentaExt(w);
        if (w >= 39.4) {
          return { wholeMm: [200, 621], wholeLabel: tr('placenta about 20 cm across, cord 57.5 to 62 cm'), innerMm: inner.innerMm, innerLabel: inner.innerLabel, innerName: tr('the child, crown to rump'), setting: tr('placenta: MRI in 169 women; cord: 797,096 births measured after birth; weeks from the last period'), source: 'corpus note 31 §4c; corpus note 23 §3', standing: 'woman' }; // i18n-skip: citation
        }
        const exact = Math.abs(w - 16) < 0.5;
        return {
          wholeMm: exact ? 110 : ext, wholeLabel: exact ? tr('placenta about 11 cm across') : tr('placenta about {n} cm across', { n: fmtNum(Math.round(ext / 10)) }), innerMm: inner.innerMm, innerLabel: inner.innerLabel, innerName: tr('the child, crown to rump'),
          setting: exact ? tr('living women, MRI, 169 women; weeks from the last period') : tr('two measured points (16 weeks and term, MRI); the weeks between are a straight line of ours'),
          source: 'corpus note 31 §4c', standing: exact ? 'woman' : 'animal', standingWords: exact ? undefined : tr('Measured at two weeks only; the rest is drawn between'), // i18n-skip: citation
        };
      },

      band() {
        const w = this.w;
        if (w < 11.7) return { text: tr('The villi live on the glands’ secretions and her plasma. Her blood flows freely among them only from about weeks 10 to 12 from the last period, first at the edges.'), standing: 'animal' };
        if (w < 16) return { text: tr('Her blood now flows among the villi, in every pregnancy examined from 11.7 weeks (Doppler, 44 women; abstract). Oxygen there rose from under 20 to over 50 mmHg between weeks 8 and 12.'), standing: 'animal' };
        if (w < 38) return { text: tr('Through the cord and placenta, oxygen, food and hormones cross; her heartbeat does not set the child’s. The placenta grows from about 200 cm³ at 16 weeks to about 1,000 cm³ at term (MRI, 169 women).'), standing: 'woman' };
        return { text: tr('At term the placenta is about 200 mm across (MRI) and the cord 57.5 to 62 cm (797,096 births, measured after birth). Her heartbeat does not set the child’s.'), standing: 'woman' };
      },

      state() {
        const o = { ...grab(this, ['w', 'arm', 'head', 'mouth', 'hc', 'hm', 'stroking', 'touchAmt', 'presses']), r: this.reached ? 1 : 0 };
        if (this.voice) { o.vk = this.voice.mode === 'silent' ? 2 : this.voice.kind === 'her' ? 0 : 1; o.va = this.life - this.voice.t0; o.vr = this.voice.resp ? 1 : 0; o.vd = this.voice.arrive; o.vm = this.voice.mode === 'talk' ? 1 : this.voice.mode === 'silent' ? 2 : 0; }
        if (this.dayOn) { o.dy = 1; o.dh = this.dayH; }
        const lt = this.life - this.lightT0;
        if (lt >= 0 && lt < 30) o.lt = lt;
        return o;
      },
      restore(s, e) {
        put(this, s, { w: [W0, W1], arm: [0, 1e9], head: [0, 1e9], mouth: [0, 1e9], hc: [0, 1e9], hm: [0, 1e9], touchAmt: [0, 1], presses: [0, 1e6] });
        this.dragAt = -99;
        this.stroking = s.stroking === 1;
        this.touching = false;
        this.voice = Number.isFinite(s.vk) && Number.isFinite(s.va) && s.va < 17
          ? { kind: s.vk === 1 ? 'out' : 'her', t0: this.life - Math.max(0, s.va), resp: s.vr === 1, arrive: Number.isFinite(s.vd) ? s.vd : 0.5, mode: s.vm === 1 ? 'talk' : s.vm === 2 ? 'silent' : 'tone' } : null;
        this.dayOn = s.dy === 1;
        if (this.dayOn && Number.isFinite(s.dh)) this.dayH = clamp(s.dh, 6, 30);
        this.lightT0 = Number.isFinite(s.lt) && s.lt >= 0 && s.lt < 30 ? this.life - s.lt : -99;
        this._gk = null;
        if (this.stroking) this.touchY = this.strokeY(e);
        this.reached = !!(s.r | 0) || this.w >= W1 - 0.01;
      },

      describe(e) {
        const G = this.geo(e), w = this.w, r = e.view.rungIndex, M = G.M;
        let s;
        if (w < 12) s = tr('A small child, about 3.5 cm from crown to rump, lies on its back in a round sac with water around it, in a womb with room to spare. Its limbs float; it startles, hiccups in bouts, stretches, breathes in bouts and now and then puts a hand to its face. The skin is thin and almost clear. The outlines are drawn from imagination; the size is measured.');
        else if (w < 16) s = tr('The sac grows out toward the wall of the womb. The child tumbles over now and then, at its most often at 13 to 15 weeks, its hand goes to its face, and by 14 its feet are on the wall. The placenta is a plate on the wall, with the cord running to the child’s belly. The two sacs are about to fuse. The skin is thin and red, with first hairs.');
        else if (w < 22) s = tr('The child is a little over a hand long and drifts in the water, sitting up for a while with its hands on its knees, pushing off the wall with its feet, somersaulting at about 20 weeks. The placenta, 11 cm across at 16 weeks, grows on the back wall. The sacs have fused into one lining. Fine hair and a pale coat of vernix begin to cover the skin.');
        else if (w < 31) s = tr('The room is closing in, and the womb has risen out of the pelvis. By 22 to 25 weeks the child can no longer lie on its back, and a foot is nearly always against the wall; its kicks push the wall out. It grasps the cord, opens its mouth before its hand arrives, yawns with raised brows, and turns head down at about 26 to 29 weeks. The skin is wrinkled and red, then fills out and turns pink.');
        else if (w < 38) s = tr('The child almost fills the room, head down. The water is at its most and then falls a little. The cord is about half a meter long. The child sucks and swallows in bursts, breathes more after her meals, and moves its head in a light held to her belly.');
        else s = tr('At term the child lies head down and fills the room, round and pink, in four states that come round: quiet sleep, active sleep, quiet awake, active awake. Its movements are smaller and stronger and most of them come in the evening. The placenta is about 20 cm across and the cord 57.5 to 62 cm long. Next comes birth.');
        if (r === 0) s += ' ' + tr('You are looking at her body around the womb, seen from the side as she stands.') + ' ' + this.herWords(w) + ' ' + tr('A heart beats near her chest.');
        else if (r === 2) s += ' ' + (w >= 22 ? tr('You are close to the child’s head and hand: the profile with its forehead, nose, lips and chin, the closed eye, the ear and the brows, and a hand with four fingers and a thumb that goes to the face and comes away.') : tr('You are close to the child’s head and hand: the profile with its forehead, nose, lips and chin, the closed eye and the ear, and a hand with four fingers and a thumb that goes to the face and comes away.'));
        const now = [];
        if (M.hiccBout) now.push(tr('a bout of hiccups'));
        if (M.startle > 0.2) now.push(tr('a startle'));
        if (M.stretch > 0.2) now.push(tr('a stretch'));
        if (M.tumble > 0.15) now.push(tr('a turn'));
        if (M.yawn > 0.2) now.push(tr('a yawn'));
        if (M.grasp > 0.3) now.push(tr('a hand round the cord'));
        if (M.brace > 0.6 && w >= 22) now.push(tr('its feet against the wall'));
        if (M.state) now.push(STATE_NAME[M.state.id]);
        if (now.length) s += ' ' + tr('Just now: {list}.', { list: now.join(', ') });
        if (G.bh > 0.3) s += ' ' + tr('The womb tightens for a moment.');
        if (this.touchAmt > 0.3) s += w >= 21 ? ' ' + tr('A finger is stroking the front of her belly, and the child moves its arms, head and mouth more, as was measured.') : ' ' + tr('A finger is stroking the front of her belly. Nothing has been measured as an answer before 21 weeks, so the child carries on as before.');
        if (this.voice) s += this.voice.kind === 'her' ? ' ' + tr('Rings run down through her body from her voice.') : ' ' + tr('Rings come in from outside, softer, through the wall of the belly.');
        if (this.voice && this.voice.mode === 'talk') s += ' ' + tr('At 36 weeks, when she had been talking, the child’s movement falls within about 8 seconds.');
        if (this.voice && this.voice.mode === 'silent') s += ' ' + tr('At 36 weeks, when she had been resting in silence, the child startles and its heart quickens.');
        if (G.light > 0.3) s += ' ' + tr('A light is held to her belly; the child moves its head more.');
        if (this.dayOn) s += ' ' + tr('A day is passing: it is {time}.', { time: hhmm(this.dayH % 24) });
        return s;
      },

      done() { return this.reached; },

      // ---------------------------------------------------------- play
      actions() {
        const w = this.w;
        const live = w >= 35.5 && w <= 37.5;
        const a = [
          { id: 'stroke', label: tr('Stroke'), pressed: this.stroking },
          { id: 'her', label: live ? tr('Talking') : tr('Her voice') },
        ];
        if (live) a.push({ id: 'hers', label: tr('Silent') });
        a.push({ id: 'out', label: live ? tr('Outside') : tr('A voice outside') });
        if (w >= 33 && w < 37) a.push({ id: 'light', label: tr('A light'), pressed: this.lightAmt() > 0 });
        a.push({ id: 'day', label: tr('A day'), pressed: this.dayOn });
        return a;
      },

      onAction(id, e) {
        if (id === 'stroke') { this.stroking = !this.stroking; if (this.stroking) this.touchY = this.strokeY(e); return; }
        if (id === 'light') { this.lightT0 = this.lightAmt() > 0 ? -99 : this.life; return; }
        if (id === 'day') { this.dayOn = !this.dayOn; this.dayH = 6; return; }
        const G = this.geo(e);
        this.presses++;
        const w = this.w;
        const live = w >= 35.5 && w <= 37.5;
        // sound: nothing measured before 19 weeks; a low tone answered by single children from 19 weeks, by 96 % by 27 weeks (a tone, not a voice);
        // her live voice at 36 weeks: still after talking, a startle after silence
        let mode = 'tone';
        if (live && id === 'her') mode = 'talk';
        if (live && id === 'hers') mode = 'silent';
        const resp = mode !== 'tone' ? true : w >= 27 || (w >= 19 && this.presses % 3 === 1);
        const kind = id === 'out' ? 'out' : 'her';
        const from = kind === 'her' ? [0, -440] : [560, -40];
        const cp = G.toW([G.fx, G.fy]);
        const d = Math.hypot(cp[0] - from[0], cp[1] - from[1]);
        this.voice = { kind, t0: this.life, resp, arrive: Math.max(0.5, (d - 20) / 210), mode };
      },

      onDrag(p, e) {
        if (e.view.rungIndex === 2) return;
        if (p.phase === 'start') {
          const G = this.geo(e);
          const y = clamp(p.y, G.yHi, G.yLo);
          const [sx, sy] = e.toScreen(this.skinX(y, G), y);
          if (Math.hypot(p.sx - sx, p.sy - sy) < 120) { this.touching = true; this.touchY = y; }
          return;
        }
        if (!this.touching) return;
        if (p.phase === 'end') { this.touching = false; return; }
        const G = this.geo(e);
        this.touchY = clamp(p.y, G.yHi, G.yLo);
      },
    };
    inst.e = env;
    inst.updateRungs(env);
    return inst;
  },
};

export default scene;
