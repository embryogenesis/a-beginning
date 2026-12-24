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
// retellings, unchecked), fact.11.placenta-sibling (lineage: Redgrove quoted). From corpus notes 80 and 77: fact.11.things-before-people (lineage:
// Buchholz and Mott quoted).

import { grab, put, clockFree, holdFor, holdReset, latchReached, reachedBit, reachedFrom } from './state.js';
import { tr, fmtNum } from '../i18n/i18n.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { textWidth, thinLabels } from '../draw/measure.js';
import { hardIdsForChapter } from '../data/hard.js';
import { drawCord, cordRoute, drawPlacentaSection, placentaSectionGeom, drawMembranes } from './body.js';
import { pearPts } from './figures-cord.js';
import { plateau, drawChild, herBones, HER_LAYERS } from './figures-womb.js';
import { TAU, clamp, lerp } from '../draw/geom.js';
import { W0, W1, HER_Y0, HER_Y1, interp, CRL_BINS, CORD_NODES, FUNDAL_NODES, placentaExt, childBpm, motherBpm, beat, arcPts, ringPts, computeGeo, skinX } from './c11-geo.js';
import { cards, describeAt, STATE_NAME, hhmm } from './c11-cards.js';

const WEEK_S = 604800;
const DAY_S = 48; // seconds for the hours of a day to pass
const MEALS = [[8, tr('breakfast')], [13, tr('lunch')], [19, tr('dinner')]]; // the hours of her meals are ours

const scene = {
  id: 'c11',
  chapter: 11,
  title: tr('In the womb'),
  blurb: tr('movement, touch, hearing, growth and crowding (weeks 10 to 40 from the last period)'),
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (DEVELOPMENT.md, "The regions")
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
    { id: 'fact.11.felt-then-seen', at: 190 },
    { id: 'fact.11.one-set-two-ways', at: 200 },
    { id: 'fact.11.a-hand-on-the-belly', at: 235 },
    { id: 'fact.11.talking-to-the-child-tested', at: 250 },
    { id: 'fact.11.room-runs-out', at: 290 },
    { id: 'fact.11.white-coat', at: 330 },
    { id: 'fact.11.testes-travel', at: 380 },
    { id: 'fact.11.fluid-renewed', at: 430 },
    { id: 'fact.11.placenta-sibling', at: 470 },
    { id: 'fact.11.things-before-people', at: 495 },
    { id: 'fact.11.a-smell-met-before-birth', at: 520 },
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
    tr('how often the child answers a sound before 27 weeks (one time in three from 19 weeks, though first answers were reported from 16) and from 27 weeks (every time); the answer drawn is the one measured to a low tone, except for her live voice at 36 weeks'),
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
        if (!this.dayOn && clockFree(this)) this.w = Math.min(W1, this.w + (dt * e.clock.rate) / WEEK_S);
        latchReached(this, this.w >= W1 - 0.01);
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

      computeGeo(e) { return computeGeo(this, e); },

      voiceResp() {
        const v = this.voice;
        if (!v || !v.resp) return 0;
        const tau = this.life - v.t0 - v.arrive;
        if (v.mode === 'talk') return 0;
        return tau >= 0 && tau < 1.5 ? Math.pow(Math.sin((Math.PI * tau) / 1.5), 2) * (v.mode === 'silent' ? 1.25 : 1) : 0;
      },


      updateRungs(e) {
        const f = e.free;
        if (!f || !f.w) return;
        const G = this.geo(e);
        // the shell keeps the strip, the band and the age line out of the free area
        const short = Math.min(f.w, f.h);
        const availH = f.h;
        // rung 1: the room fits the free area (above the strip)
        // until the sac has grown out to the wall (about 16 weeks) the rung frames the sac and its place on the wall, not the whole womb:
        // the child (a whole child: sac, membranes, placenta) is what the picture is of
        const X = this.rulerX(G);
        const hNeed = lerp(2 * (Math.max(G.sacRy, G.sacRx * 0.9) + 5) * 1.04, 2 * G.hy * 1.04, G.s);
        const sc1 = Math.min((availH - 24) / hNeed, (f.w - (f.w < 600 ? 56 : 150)) / (2 * X));
        scene.rungs[1].span = short / sc1;
        scene.rungs[1].x = G.cx;
        scene.rungs[1].y = G.cy;
        // rung 0: she fills the free area's height, her neck at the top edge and her upper thigh at the bottom (HER_Y0 to HER_Y1 of her standing frame; she fades at both ends),
        // and a little further right as the belly grows
        const sc0 = Math.min((availH - 4) / (HER_Y1 - HER_Y0), (f.w - 20) / 520);
        scene.rungs[0].span = short / sc0;
        scene.rungs[0].x = lerp(20, 95, smoothstep(10, 40, G.w)) - (f.w < 600 ? 70 / sc0 : 0); // on the phone she stands further right, clear of the legend lines
        scene.rungs[0].y = (HER_Y0 + HER_Y1) / 2;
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
        let x = skinX(y, G);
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
        h.wash(arcPts(0, 0, G.b, G.a, 56), { key: 'r.in', color: PALETTE.cream, washAlpha: 0.1, layers: 1, edge: false });
        h.stroke(ringPts(0, 0, G.b, G.a, 56, G.bulges), { key: 'r.wall', standing: 'invented', alpha: 0.5, weight: 0.9, tag: false });
        // the water, inside the inner sac: the clearest ground on the page, so that the child lies on it
        h.wash(arcPts(G.sox, G.soy, G.amRx, G.amRy, 48), { key: 'r.water', color: PALETTE.mist, washAlpha: 0.24, layers: 3, edge: false });
        // the membranes that line the water (the amnion and the chorion, lying together once they have fused)
        if (G.fuse > 0.5) drawMembranes(e, arcPts(G.sox, G.soy, G.amRx, G.amRy, 56).slice(0, 56), { key: 'r.mem', closed: true, alpha: Math.min(1, (G.fuse - 0.5) * 3), weight: 1.1 });
        if (G.s < 0.97) {
          // the outer sac (the child's own outer shell) with its villi
          h.stroke(arcPts(G.sox, G.soy, G.sacRx, G.sacRy, 48), { key: 'r.chorion', standing: 'invented', alpha: 0.95, weight: 1.3, tag: false });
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
          let am = arcPts(G.sox, G.soy, G.amRx, G.amRy, 48);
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
          const y = clamp(this.touchY, G.yHi, G.yLo), L = G.toL([skinX(y, G), y]);
          t0 = clamp(Math.atan2(L[1] / (G.a + G.wall), L[0] / (G.b + G.wall)), -0.9, 0.9);
        }
        const P = (off, t) => G.toW([(G.b + off) * Math.cos(t), (G.a + off) * Math.sin(t)]);
        const arc = (off, key) => h.stroke(arcPts(0, 0, G.b + off, G.a + off, 14, t0 - 0.5, t0 + 0.5).map(G.toW), { key, standing: 'invented', alpha: 0.5 * kA, weight: 0.8, tag: false });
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
        const route = this.cordRouteOf(G);
        this._cord = route;
        const cw = 1.6 + 5.5 * smoothstep(10, 36, G.w);
        // a coil about every 5 cm in a delivered cord (0.2 to the centimetre); drawn as a gentle twist
        drawCord(e, route, { key: 'c', width: cw * 2, pitch: 50 });
      },

      drawChild(e, G, faceA) {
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
        const xs = skinX(y, G);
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
        const sl = (skinX(y + 6, G) - skinX(y - 6, G)) / 12, ang = clamp(Math.atan2(-sl, 1), -0.8, 0.8);
        // fingertip: a rounded end against the skin, a short shaft going outwards
        g.save(); g.translate(x, y); g.rotate(ang);
        const tip = arcPts(pad * 0.7, 0, pad, pad, 16, Math.PI / 2, Math.PI * 1.5);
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
            const inside = mx < skinX(my, G) && mx > G.her.bx(my) && my > -448 && my < 340;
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
          unitLabel: '', readout: ' ', // the readout is drawn under the line (drawStrip); the slider gets its words here
          ariaLabel: tr('weeks since the last period'),
          ariaValue: tr('weeks since the last period: {n}', { n: fmtNum(Math.floor(this.w + 1e-6)) }),
          standing: 'woman',
          onChange: (x, phase) => {
            this.w = clamp(x, W0, W1);
            holdFor(this, phase);
            latchReached(this, this.w >= W1 - 0.01);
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
      elements(e) { return cards(this, e); },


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
        const o = { ...grab(this, ['w', 'arm', 'head', 'mouth', 'hc', 'hm', 'stroking', 'touchAmt', 'presses']), r: reachedBit(this) };
        if (this.voice) { o.vk = this.voice.mode === 'silent' ? 2 : this.voice.kind === 'her' ? 0 : 1; o.va = this.life - this.voice.t0; o.vr = this.voice.resp ? 1 : 0; o.vd = this.voice.arrive; o.vm = this.voice.mode === 'talk' ? 1 : this.voice.mode === 'silent' ? 2 : 0; }
        if (this.dayOn) { o.dy = 1; o.dh = this.dayH; }
        const lt = this.life - this.lightT0;
        if (lt >= 0 && lt < 30) o.lt = lt;
        return o;
      },
      restore(s, e) {
        put(this, s, { w: [W0, W1], arm: [0, 1e9], head: [0, 1e9], mouth: [0, 1e9], hc: [0, 1e9], hm: [0, 1e9], touchAmt: [0, 1], presses: [0, 1e6] });
        holdReset(this);
        this.stroking = s.stroking === 1;
        this.touching = false;
        this.voice = Number.isFinite(s.vk) && Number.isFinite(s.va) && s.va < 17
          ? { kind: s.vk === 1 ? 'out' : 'her', t0: this.life - Math.max(0, s.va), resp: s.vr === 1, arrive: Number.isFinite(s.vd) ? s.vd : 0.5, mode: s.vm === 1 ? 'talk' : s.vm === 2 ? 'silent' : 'tone' } : null;
        this.dayOn = s.dy === 1;
        if (this.dayOn && Number.isFinite(s.dh)) this.dayH = clamp(s.dh, 6, 30);
        this.lightT0 = Number.isFinite(s.lt) && s.lt >= 0 && s.lt < 30 ? this.life - s.lt : -99;
        this._gk = null;
        if (this.stroking) this.touchY = this.strokeY(e);
        this.reached = reachedFrom(s, this.w >= W1 - 0.01);
      },

      describe(e) { return describeAt(this, e); },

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
        // sound: the earliest answers reported are at 16 weeks (250-500 Hz, graph only, no counts per week; corpus note 60, SHA 1992);
        // the drawing answers from 19 weeks, the first single child in the 1994 series (note 27 s5e), and by 96 % by 27 weeks (a tone, not a voice);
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
          const [sx, sy] = e.toScreen(skinX(y, G), y);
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
