// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 10 - Becoming a body (day 28 to day 58 after fertilisation, Carnegie stages 11 to 23; TIMELINE chapter table row 10).
//
// What it shows: the whole child (sac, amnion, yolk sac, cord, villi and the placenta's side) with the body
// inside it, from a nearly straight body of about 3 mm with a row of somites (stage 11) through the C-shaped body with
// arm and leg buds (12, 13) to a body of about 29 mm with face, hands and feet (stage 23), over a strip of days after
// fertilisation. The chapter opens at day 28, a week before chapter 9 ends (day 35): it goes back to pick up the body
// from its first form, and the hint and a caption say so. Stage 10 is not drawn: on the 2010 table its age is the same
// as stage 11's (28 to 30, with a question mark), and the sac measured in living women begins at day 28.
// Four rungs: the whole child, the body, the face, the hand. The play: from day 37 the body makes small bends by itself
// (the first movements seen in living women); a drag along the wall of the sac dents the wall and the body does NOT
// answer, because no answer to a touch has been measured at this age.
//
// WHAT THE BODY IS MADE FROM (read this before believing the drawing)
//   The body is drawn by src/scenes/figures-body.js (its header has the drawing sheet, the credit and the method). Its outline and creases
//   are traced from the NIH 3D surface meshes of Carnegie embryos at stages 12, 14, 16, 18, 20 and 23 (CC BY 4.0; tools/trace-nih-outlines.py);
//   the other stages blend the traced neighbours, and stages 19 and 22 are drawn from O'Rahilly & Mueller's descriptions with the traced
//   proportions carried over. Everything inside the outline (eye, ear, nose, arches, brain vesicles, heart chambers, liver, somites, plates of
//   hand and foot, the front view of the face) is drawn after written descriptions (corpus note 36 s2, s3; O'Rahilly & Mueller 1987).
//   The body is in the `specimen` hand. Its greatest length (the bracket) is measured on preserved specimens.
//   This file keeps the clocks, rungs, strip, movements, cards and the sac, and calls the module for the body and the periphery.
//   Counts drawn: somite pairs 32 while countable, arches 2 / 3 / 4 (stages 11 / 12 / 13 on), note 36 s2 and note 18 s3k.

// Hands: the body (outline traced from 3D models of preserved specimens, inner parts drawn after descriptions) is `specimen`, with its
//   greatest length as a bracket in the same pencil; the sac and the yolk sac are `woman` (ultrasound in living women, IVF-dated);
//   what is ours (the amnion, villi, placenta side, cord, posture, movement) is `invented`, dotted.

// FIGURES AND LOCATORS (fact sheet = docs/research/journey-fact-sheet-chapters-0-and-6-13.md)
//   Stages 11-23: 2010 ages (days after fertilisation); the 1987 ages (d87) from the same table and mean greatest length (range), preserved specimens,
//     fact sheet ch. 10 table lines 647-661; corpus note 18 s3k.  The days a stage STARTS at (28, 29, 30, 33, 35, 37, 40,
//     42, 45, 47, 50, 52, 55; end 58) are read from the lower ends of those ranges: mine.
//   What becomes visible at each stage (captions): corpus note 36 s2 (textbooks, 1987 ages, preserved specimens).
//   Sac, embryo and yolk sac by completed week from the last period (median, mm), IVF pregnancies, ultrasound,
//     n 30,416: sac 19 / 26 / 36 / 40 / 46.5 and crown-rump 3.5 / 10.1 / 20.2 / 23.4 / 34.5 and yolk sac
//     3.7 / 4.3 / 4.8 / 5.0 / 5.3 at weeks 6 / 7 / 8 / 9 / 10: corpus note 31 s3a (Ouyang 2020); TIMELINE ch. 10.
//   Sac grows about 7.5 mm a week: note 31 s3a.  Yolk sac fades after week 10, never touches the sac: note 31 s3b.
//   Amnion and chorion fuse about 14-16 weeks, 28 % still apart at 16 weeks (n 325): note 31 s3c.
//   Villi all over the surface from day 16 (fixed): note 31 s3d.  Mother's blood among the villi: note 31 s3d.
//   First movement 7 weeks + 2 days from the last period (18 IVF-dated women), 7+4 to 8+5 (11): note 27 s2b, s3b.
//     Startle 8+1, general movement 8+3, hiccup 8+5 (earliest of 11); isolated arm 9+2, head rotation 9+3: note 27 s2b.
//     Weeks from the last period turned into days after fertilisation (minus 14 days): mine (37, 43, 45, 47, 51, 52).
//   Heart rate by week from the last period, medians: 117 / 146 / 174 / 176 / 174: note 32 s2a.
//   Textbook date of a first reflex to a touch near the mouth, week 6: note 36 s5; no touch test in living women.
//   Gut loop in the cord drawn as a small coil by drawGutCoil() (self-contained; survives a redraw of the body); added from
//     Grossinger 2000 pp. 493-495 via corpus note 41, stories fact.10.gut-in-the-cord, .elbows-back-knees-forward,
//     .liver-makes-blood, .same-start (cards only; no genitals, no limb turning drawn).
//   Gut loops out into the cord: textbooks put the start from the end of week 5 to week 7; one horizon
//     (Streeter 17) puts it at stage 17: note 36 s3i, s4; fact sheet ch. 10 table line 678.
//   Fixed versus living length: living "1 to 5 mm longer" or "about 60 % of fixed before day 33": fact sheet line 681.
//   The band (what reaches the child): fact sheet band section 1102-1172; note 31 s3d; TIMELINE periphery.
//   Clock: 28 days is 2.4 x 10^6 s; six minutes on screen is about x 6,700: fact sheet line 683.

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { hardIdsForChapter } from '../data/hard.js';
import { placeForces } from '../draw/forces.js';
import { bodyPlacers } from './forces-body.js';
import { bodyAt, drawBody, drawFaceFront, drawPlate, handParams, drawPeriphery, CREDIT, DEBAKKER_CREDIT, measNote, TRACE_FILES, tracedAt, SOMITES, archCount } from './figures-body.js';

const TAU = Math.PI * 2;
const U = 10; // world units per millimetre
const D0 = 28, D1 = 58; // days after fertilisation: stage 11 begins, stage 23 ends (2010 ages)
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = smoothstep;

// ---------------------------------------------------------------- the stages (preserved specimens, 2010 ages)
// d0: day the stage starts (mine, from the 2010 range); gl: mean greatest length (mm); lo, hi: its range; range: 2010 age
const STAGES = [
  { n: 11, d0: 28, d87: 24, range: '28 to 30', gl: 3.2, lo: 1.4, hi: 5, soma: [13, 20], what: 'a nearly straight body with a row of somites along the back; the head end of the neural tube closing; two arches behind the mouth; the heart a bulge under the head' },
  { n: 12, d0: 29, d87: 26, range: '29 to 31', gl: 3.9, lo: 3, hi: 5.4, soma: [21, 29], what: 'the body bends into a C; the tail end of the neural tube closes; three arches; the first arm buds; a pit for the ear' },
  { n: 13, d0: 30, d87: 28, soma: [30, 34], range: '30 to 33', gl: 4.9, lo: 3.9, hi: 6, what: 'four limb buds, the leg buds just marked; a tight curve; four arches; the heart bulging; a tail-like end' },
  { n: 14, d0: 33, d87: 32, range: '33 to 35', gl: 6.5, lo: 4.9, hi: 8.2, what: 'the arm buds taper into paddles; a small dimple where the lens will be' },
  { n: 15, d0: 35, d87: 33, range: '35 to 37', gl: 7.8, lo: 6, hi: 11, what: 'a hand plate; the nasal pits sink into the face' },
  { n: 16, d0: 37, d87: 37, range: '37 to 40', gl: 9.6, lo: 7, hi: 12.2, what: 'the eye turns dark; small hillocks where the ear will be; a foot plate' },
  { n: 17, d0: 40, d87: 41, range: '39 to 42', gl: 12.2, lo: 10, hi: 14.5, what: 'finger rays in the hand; the nostrils draw together; the gut begins to bulge into the cord' },
  { n: 18, d0: 42, d87: 44, range: '42 to 45', gl: 14.9, lo: 11.7, hi: 17.2, what: 'notches between the finger rays; toe rays; the eyelids begin to fold' },
  { n: 19, d0: 45, d87: 47.5, range: '45 to 47', gl: 18.2, lo: 15.5, hi: 21.5, what: 'the trunk lengthens and straightens' },
  { n: 20, d0: 47, d87: 50.5, range: '47 to 50', gl: 20.7, lo: 18, hi: 23, what: 'the arms bend at the elbows' },
  { n: 21, d0: 50, d87: 52, range: '49 to 52', gl: 22.9, lo: 20, hi: 26.4, what: 'the hands meet in front of the heart; the fingers lengthen' },
  { n: 22, d0: 52, d87: 54, range: '52 to 55', gl: 25.5, lo: 23.4, hi: 27.5, what: 'the eyelids almost cover the eyes; the ears near their shape' },
  { n: 23, d0: 55, d87: 56.5, range: '53 to 58', gl: 28.8, lo: 23, hi: 32.2, what: 'the head rounder and more upright; fingers and toes free; the tail gone' },
];
const stageIndex = (D) => {
  let i = 0;
  while (i < STAGES.length - 1 && D >= STAGES[i + 1].d0) i++;
  return i;
};
// a continuous stage number from the day (13 .. 23.99)
const Sof = (D) => {
  const i = stageIndex(D);
  const a = STAGES[i].d0, b = i < STAGES.length - 1 ? STAGES[i + 1].d0 : D1;
  return STAGES[i].n + clamp((D - a) / (b - a), 0, 0.999);
};
// mean greatest length by the day: through the stage midpoints (the line between them is ours)
const glOf = (D) => {
  const mids = STAGES.map((s, i) => [(s.d0 + (i < STAGES.length - 1 ? STAGES[i + 1].d0 : D1)) / 2, s.gl]);
  if (D <= mids[0][0]) return mids[0][1];
  for (let i = 1; i < mids.length; i++) if (D <= mids[i][0]) return lerp(mids[i - 1][1], mids[i][1], (D - mids[i - 1][0]) / (mids[i][0] - mids[i - 1][0]));
  return mids[mids.length - 1][1];
};
const tab = (S, arr, base = 13) => { // arr per stage base..23, linear in between
  const x = clamp(S - base, 0, arr.length - 1.0001);
  const i = Math.floor(x);
  return lerp(arr[i], arr[i + 1], x - i);
};

// ---------------------------------------------------------------- living women: sac, crown-rump, yolk sac, heart
const WEEKS = { 6: { sac: 19, crl: 3.5, yolk: 3.7, bpm: 117 }, 7: { sac: 26, crl: 10.1, yolk: 4.3, bpm: 146 }, 8: { sac: 36, crl: 20.2, yolk: 4.8, bpm: 174 }, 9: { sac: 40, crl: 23.4, yolk: 5.0, bpm: 176 }, 10: { sac: 46.5, crl: 34.5, yolk: 5.3, bpm: 174 } };
const gaWeek = (D) => clamp(Math.floor((D + 14) / 7), 6, 10);
// the drawn size: the median of the completed week, with a blend of three days at each week's turn (ours)
const livingAt = (D, key) => {
  const w = gaWeek(D), ga = D + 14 - w * 7; // days into the week
  const prev = WEEKS[Math.max(6, w - 1)][key];
  return lerp(prev, WEEKS[w][key], sm(0, 3, ga));
};
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// ---------------------------------------------------------------- first movements (living women, ultrasound)
const D_BEND = 37, D_STARTLE = 43, D_GENERAL = 45, D_ARM = 51, D_TURN = 52;
const kindOk = (k, D) => (k === 'bend' ? D >= D_BEND : k === 'startle' ? D >= D_STARTLE : k === 'general' ? D >= D_GENERAL : k === 'arm' ? D >= D_ARM : D >= D_TURN);

// ---------------------------------------------------------------- captions
const wrap = (text, maxChars) => {
  const words = text.split(' '), lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
};

// the strip's ticks: a tick is labelled only where a source gives a time
const STRIP_TICKS = [
  ...STAGES.map((s) => ({ at: s.d0, label: String(s.n), up: false })),
  { at: D_BEND, label: 'first bend', up: true },
  { at: D_STARTLE, label: 'startle', up: true },
  { at: D_ARM, label: 'an arm alone', up: true },
];

// where the picture may lie: the free area (the shell keeps the strip of days, the band and the age line out of it);
// on a phone the words of the stage take the top of it
function layoutOf(e) {
  const f = e.free;
  const port = e.width < e.height * 0.9;
  const stripY = e.regions.strip.line;
  const top = port ? f.y0 + 58 : f.y0 + 8;
  const bottom = f.y1 - 6;
  return { port, stripY, top, bottom, h: bottom - top, cy: (top + bottom) / 2, base: Math.max(80, Math.min(f.w, f.h)) };
}

// where the close views sit, in millimetres from the body's centre: the face from the front to the left of the head, the hand plate and foot
// plate to the left of the body, one above the other. They are drawn only at the closer rungs.
function insets(B, port) {
  const hd = B.head, Rh = B.headR;
  const faceR = Rh * 1.25;
  const faceC = [hd[0] - (Rh * 1.05 + faceR * 1.1), hd[1] + 0.05 * Rh];
  const plateR = Math.max(1.3, 0.34 * B.glMm); // an enlarged view: the real plate is smaller than the picture
  const x = B.box[0] - 0.12 * B.glMm - (port ? 1.2 : 2.6) * plateR;
  const y0 = B.box[1] + plateR * 1.3;
  return { headW: hd, faceC, faceR, handC: [x, y0], footC: port ? [x, y0 + plateR * 3.2] : [x - plateR * 3.0, y0], plateR, port };
}

const SCENE = {
  id: 'c10',
  chapter: 10,
  title: 'Becoming a body',
  blurb: 'from the first form to limbs, face and the first movements (weeks 4 to 8)',
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: 'Back to day 28 to follow the body from its first form. Drag the line below.',
  thresholdText: 'The body is a body now: a face, hands, feet. The way on goes to the long months in the womb.',

  clocks: [
    { id: 'weeks', label: 'The weeks', rate: 6720, sentence: 'One second here is nearly two hours there. The thirty days pass in about six and a half minutes.' },
    { id: 'days', label: 'The days', rate: 28800, sentence: 'One second here is eight hours there. A day passes in three seconds.' },
    { id: 'real', label: 'As it happens', rate: 1, sentence: 'One second here is one second there. A small bend of the body takes about a second.' },
  ],
  defaultClock: 'weeks',

  rungs: [
    // the spans follow the child as it grows (the scene sets them each frame; the scale bar follows too)
    { id: 'whole', label: 'The whole child', x: 0, y: 0, span: 300, follow: 1, spanUm: 30000 },
    { id: 'body', label: 'The body', x: 0, y: 0, span: 120, follow: 1, spanUm: 12000 },
    { id: 'face', label: 'The face, side and front', x: 0, y: 0, span: 60, follow: 1, spanUm: null },
    { id: 'hand', label: 'The hand and foot', x: 0, y: 0, span: 40, follow: 1, spanUm: null },
  ],
  defaultRung: 1,
  opening: { rung: 'whole', at: 6 },

  factoids: [
    { id: 'fact.10.sac-larger-than-embryo', at: 14 },
    { id: 'fact.10.first-movement', at: 100 },
    { id: 'fact.10.yolk-sac', at: 150 },
    { id: 'fact.10.gut-in-the-cord', at: 190 },
    { id: 'fact.10.heart-twice-hers', at: 215 },
    { id: 'fact.10.elbows-back-knees-forward', at: 250 },
    { id: 'fact.10.the-famous-photographs', at: 290 },
    { id: 'fact.10.liver-makes-blood', at: 310 },
    { id: 'fact.10.same-start', at: 330 },
  ],

  hard: hardIdsForChapter(10),

  invented: [
    'the shape of the body between the traced stages (11, 13, 15, 17, 19, 21 and 22 are blends of the traced neighbours; 19 and 22 follow the written descriptions); the outline and creases of stages 12, 14, 16, 18, 20 and 23 are traced from 3D surface models of single preserved specimens, so they show those children and not an average, and their proportions are approximate (the longest chord is set to the stage\'s mean greatest length)',
    'where the nose, mouth, ear surface, arm and leg bases and the cord stump sit inside the traced outline: read by eye from renderings of the same models. The place and size of the eye, inner ear, brain and spinal cord, heart, liver, lungs, stomach, gut and middle kidney are measured on 3D reconstructions of preserved specimens (de Bakker et al. 2016) and fitted to the outline by the specimens\' side-view silhouettes, with some error (the fit is stated on the cards); for stages without an atlas specimen (14, 19, 22) they are blended between the stages either side. The shape, size and colour of the eye cup, lens, lids, ear hillocks and auricle, nose pits, arch ridges, jaw processes, the heart\'s two chambers, the liver, the lungs, the stomach, the genital tubercle, the nipples and the marks of the first bone are drawn by us',
    'the brain: its middle line, width and share of lumen are measured; the borders between forebrain, midbrain and hindbrain along it, the hemispheres\' lobes and how they grow back, the pinches between the parts, the hatching of the thin roof of the fourth ventricle, the plate of the cerebellum, the optic stalk and the fading of the brain as the skin thickens are ours, after the written descriptions; the number of lumen and wall is the specimens\', the look is ours',
    'in the atlas, the specimens are preserved: the brain, heart and gut are shown filled out as in life; no correction for fixation is applied to their size',
    'the living form: the traced surfaces are of fixed specimens in the posture they were fixed in; the picture keeps that posture (posture in life is not drawn from any source here), closes the stage 12 outline over the gap left at its throat, continues the cut stump of the cord as a cord to the placenta, and draws the brain, the heart chambers, the amnion, the yolk sac and the sac as fluid-filled, whole spaces; no correction for shrinkage by fixing is applied because none is given, so the body is drawn at the specimens\' size, not at the larger living crown-to-rump size shown in words',
    'the width of the cord: from the stump of each traced model where it has one, a thin cord (ours) at stage 12 and 23, and its path and slack',
    'the number of somite marks (32) and where each sits; how fast they smooth over from the head end (the order is from the books)',
    'the front view of the face and the plates of hand and foot: the curves, the sizes (enlarged), the order in which the digits come free within each stage, the positions of the pads, and the difference between hand and foot beyond "about one stage behind"',
    'the days a stage starts at (read from the lower end of its range; stages 11 and 12 get one day each because their ranges overlap), the 1987 days beside them, and the line of lengths drawn between the stage means',
    'where the body lies in the sac (on the placenta side, held by a short stalk), how the amnion looks and how large it is, and the shape of the sac wall (only its width is measured)',
    'the yolk sac on its stalk: its place, the stalk and the colour (only its width is measured)',
    'the villi: their number, length and branching, which side thins and which side thickens, and the days when that begins',
    'the placenta side: its thickness and look; the cord: its thickness, its coils, the three strands in it and how much longer it gets (no length for these weeks is held); the gut in the cord, with its small coil (turns and size)',
    'the movements: how they look, the timing of when the next one comes, which kind comes (no rate is measured before about the eighth week from the last period), and the slight sway of the figure',
    'the heartbeat drawn as a small pulse at the heart: the picture of it (the rate is measured)',
    'the length of the sac wall between weeks: it follows each week\'s median and blends for three days at the turn of a week',
    'the speeds: six minutes for thirty days, a day in three seconds',
  ],

  create(env) {
    // the schedule of movements, in wall seconds of the scene: when and which is ours
    const events = [];
    const kinds = ['bend', 'bend', 'bend', 'startle', 'general', 'arm', 'turn'];
    let t = 3;
    for (let i = 0; i < 500; i++) {
      t += env.rng.range(6, 11);
      events.push({ t, kind: kinds[env.rng.int(kinds.length)], sg: env.rng() < 0.5 ? -1 : 1 });
    }
    return {
      e: env,
      D: D0, // opens at the start of its line: day 28, stage 11, a week before chapter 9 ends (the hint and a caption say so)
      life: 0,
      dragAt: -99,
      reached: false,
      events,
      dent: { a: 0, depth: 0, held: false },
      touchedAt: -99,
      touchedWall: false,
      la: [1, 0, 0, 0],

      update(dt, e) {
        this.life += dt;
        if (this.life - this.dragAt > 0.5) this.D = Math.min(D1, this.D + (dt * e.clock.rate) / 86400);
        if (this.D >= D1 - 0.01) this.reached = true;
        if (!this.dent.held) this.dent.depth *= Math.exp(-dt * 3.5);
        this.setSpans(e);
        // label groups fade towards the rung we are on
        const snap = e.still || e.reduced;
        for (let i = 0; i < 4; i++) this.la[i] += ((e.view.rungIndex === i ? 1 : 0) - this.la[i]) * (snap ? 1 : Math.min(1, dt * 4));
      },

      // the camera follows the child's growth: how much world each rung shows. Fitted to the free area (width and height), so that it is right on the first
      // frame, after a permalink and on a phone: updateRungs is called by the shell before every frame and after every seek.
      setSpans(e) {
        const D = this.D, gl = glOf(D);
        const sac = livingAt(D, 'sac');
        const R = SCENE.rungs;
        const L = layoutOf(e ?? this.e);
        const f = (e ?? this.e).free;
        const fit = (units) => (units * L.base) / (0.9 * Math.max(60, L.h)); // the span that makes `units` fill the picture's place (height)
        // the span that makes a box of wU by hU world units fit into the free area, whichever side is the narrower
        const fit2 = (wU, hU) => L.base / Math.min((0.94 * f.w) / Math.max(1, wU), (0.92 * Math.max(60, L.h)) / Math.max(1, hU));
        // widest rung: the whole child, sac with its villi (the thickest fringe, on the placenta side, reaches about 1.19 of the radius), amnion, yolk sac, cord, body
        R[0].span = Math.max(60, fit2(1.2 * sac * U * 1.0, 1.2 * sac * U * 1.0));
        R[0].spanUm = (R[0].span / U) * 1000;
        const B = bodyAt(Sof(D), null, gl);
        // body rung: the body with the first stretch of its cord and the near part of the amnion; the sac runs off, clipped to the free area
        const bw = (B.box[2] - B.box[0]) + 0.34 * gl, bh = (B.box[3] - B.box[1]);
        R[1].span = Math.max(40, fit2(bw * 1.12 * U, bh * 1.2 * U));
        R[1].spanUm = (R[1].span / U) * 1000;
        const lay = insets(B, L.port);
        const sh = Math.min(f.w, f.h);
        const need = (wMm, hMm) => Math.max((wMm * sh) / f.w, (hMm * sh) / f.h) * U; // world units across the shorter side
        R[2].span = Math.max(30, fit((L.port ? 5.6 : 3.5) * B.headR * U));
        if (!L.port) { // desktop: the head (down to the heart) sits in the space under the words of the stage
          const WR = this.wordRows(e ?? this.e, { D, wk: gaWeek(D) });
          let yt = 1e9;
          for (const p of B.outline) if (p[1] < B.heart[1]) yt = Math.min(yt, p[1]);
          const hh = Math.max(0.5, B.heart[1] - yt) * U, avail = Math.max(120, f.y1 - 14 - (WR.y0 + WR.h + 26));
          R[2].span = Math.max(30, Math.min(R[2].span, (L.base * hh) / avail * 1.0));
        }
        R[3].span = Math.max(24, fit(need(Math.abs(lay.footC[0] - lay.handC[0]) + 2.6 * lay.plateR, Math.abs(lay.footC[1] - lay.handC[1]) + 2.6 * lay.plateR)));
      },
      updateRungs(e) { this.setSpans(e); },

      // the movement of the moment: a pose for the body (zero while nothing moves, and under reduced motion)
      pose(e) {
        const z = { head: 0, rump: 0, arm: 0, leg: 0, jerk: 0 };
        if (e.reduced || e.still) return z;
        const D = this.D, L = this.life;
        let ev = null;
        for (const x of this.events) { if (x.t > L) break; if (L - x.t < 1) { ev = x; break; } }
        if (!ev) return z;
        let kind = ev.kind;
        if (!kindOk(kind, D)) kind = D >= D_BEND ? 'bend' : null;
        if (!kind) return z;
        const u = L - ev.t, b = Math.pow(Math.sin(Math.PI * u), 2);
        if (kind === 'bend') return { ...z, head: 0.22 * b * ev.sg, rump: -0.2 * b * ev.sg };
        if (kind === 'startle') return { ...z, jerk: Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.6)), 2), head: -0.1 * b, arm: 0.2 * b };
        if (kind === 'general') return { ...z, head: 0.12 * b * ev.sg, rump: 0.12 * b, arm: 0.35 * b, jerk: 0.3 * b };
        if (kind === 'arm') return { ...z, arm: 0.9 * b * ev.sg };
        return { ...z, head: 0.3 * b * ev.sg };
      },

      // everything of the moment, in world units (draw and elements use it)
      G(e) {
        const D = this.D;
        const pose = this.pose(e);
        const B = bodyAt(Sof(D), pose, glOf(D));
        const sacMm = livingAt(D, 'sac');
        const R = (sacMm / 2) * U;
        const pa = Math.PI - 0.3; // the placenta side lies to the left, where the cord points
        const thin = sm(44, 58, D); // villi thin on one side, thicken at the placenta side: timing ours
        const amR = (0.55 * B.extMm / 1 + 3) * U; // the amnion: radius ours
        const away = pa; // the body lies on the placenta side, held by its short stalk (placing ours)
        const off = Math.max(0, R - amR) * 0.92;
        const ax = Math.cos(away) * off, ay = Math.sin(away) * off;
        // the body lies in the amnion, its belly towards the placenta side; a slow sway of ours
        const sway = e.reduced || e.still ? 0 : 0.015 * Math.sin(this.life * 0.5);
        const rot = (p) => { const c = Math.cos(sway), s = Math.sin(sway); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
        const W = (p) => { const q = rot(p); return [ax + q[0] * U, ay + q[1] * U]; };
        // the dent of the wall under a drag
        const dent = this.dent;
        const rWall = (a) => R - dent.depth * Math.exp(-Math.pow(wrapA(a - dent.a) / 0.5, 2));
        const lay = insets(B, layoutOf(e).port);
        return { D, B, pose, sacMm, R, pa, thin, amR, ax, ay, W, rWall, S: B.S, wk: gaWeek(D), yolkMm: livingAt(D, 'yolk'), lay, faceC: W(lay.faceC), faceR: lay.faceR * U, handC: W(lay.handC), footC: W(lay.footC), plateR: lay.plateR * U };
      },

      focus() {
        const e = this.e, G = this.G(e), r = e.view.rungIndex, B = G.B;
        const L = layoutOf(e);
        const shift = (e.free.cy - L.cy) / (L.base / SCENE.rungs[r].span); // the picture sits in its place
        let c = [0, 0];
        if (r === 1) {
          c = [G.ax, G.ay];
          if (!L.port) { // the head (above the heart) must stay left of the words of the stage: slide the picture left when it would run under them
            const WR = this.wordRows(e, G), sc1 = L.base / SCENE.rungs[1].span, left = WR.x - WR.w - 20;
            let hx = -1e9;
            for (const p of B.outline) if (p[1] < B.heart[1]) hx = Math.max(hx, G.W(p)[0]);
            const need = hx - (left - 12 - e.view.cx) / sc1;
            if (need > c[0]) c = [need, c[1]];
          }
        }
        if (r === 2) { // the head sits right of the middle (the front view stands at the left), or high on a phone
          const hw = G.W(B.head), f = e.free, sc2 = L.base / SCENE.rungs[2].span;
          c = L.port ? [hw[0] + (0.06 * f.w) / sc2, hw[1] + (0.14 * f.h) / sc2] : [hw[0] - (0.2 * f.w) / sc2, G.W(B.heart)[1] - (f.y1 - 14 - f.cy) / sc2];
        }
        if (r === 3) {
          c = [(G.handC[0] + G.footC[0]) / 2, (G.handC[1] + G.footC[1]) / 2];
          if (!L.port) c[0] += (0.15 * e.free.w) / (L.base / SCENE.rungs[3].span); // the plates slide left, clear of the words of the stage
        }
        return { x: c[0], y: c[1] + shift };
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const G = this.G(e), { B, D } = G;
        const inv = (n) => n / Math.max(sc, 1e-3);
        const R = G.R;
        const pa = G.pa;
        const [wide, near, faceL, handL] = this.la; // label groups by rung
        const label = (text, x, y, dx, dy, o = {}) => {
          const sp = e.toScreen(x + inv(dx), y + inv(dy)), fr0 = e.free; // a label whose place lies outside the free area (clipped away) is not written
          if (sp[1] > fr0.y1 - 8 || sp[1] < fr0.y0 + 4 || sp[0] < fr0.x0 + 4 || sp[0] > fr0.x1 - (e.width < e.height * 0.9 ? 44 : 4)) return undefined;
          return h.label(text, x + inv(dx), y + inv(dy), { size: 12, ...o });
        };

        const Wd = G.W;
        const detail = clamp(near + faceL + handL + 0.25 * (1 - wide) + 0.0);
        const ph = e.reduced || e.still ? 0 : (this.life * WEEKS[G.wk].bpm) / 60;
        const beat = Math.pow(Math.max(0, Math.sin(TAU * ph)), 6);

        // ---- the periphery: sac wall, villi, placenta side, amnion, yolk sac on its stalk, the cord with its vessels and the gut loop
        const cs = Wd(B.cord);
        // clipped to the free area: at the closer rungs the sac runs off and nothing of it is drawn over the strip, the age and size block or the header
        const fr = e.free, c0 = e.toWorld(fr.x0, fr.y0), c1 = e.toWorld(fr.x1, fr.y1);
        g.save();
        g.beginPath();
        g.rect(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.abs(c1[0] - c0[0]), Math.abs(c1[1] - c0[1]));
        g.clip();
        const per = drawPeriphery(e, { R, pa, thin: G.thin, rWall: G.rWall, amR: G.amR, ax: G.ax, ay: G.ay, start: cs, dir: B.cordDir, cordHalf: B.cordHalf, mode: wide + near > 0.5 ? 'full' : 'cord', D, S: B.S, yolkMm: G.yolkMm, U, wk: G.wk });
        g.restore();
        // a paper plate under the words of the stage where the sac's wall and villi run behind them
        const WR = this.wordRows(e, G);
        if (wide < 0.98) {
          e.screen((sg) => {
            const w = WR.w + 14, hgt = WR.h + 8;
            const x0 = WR.align === 'right' ? WR.x - w + 8 : WR.x - 8, y0 = WR.y0 - 6;
            sg.save();
            sg.globalAlpha = 0.86 * (1 - wide);
            sg.fillStyle = PALETTE.paper;
            sg.beginPath();
            if (sg.roundRect) sg.roundRect(x0, y0, w, hgt, 7); else sg.rect(x0, y0, w, hgt);
            sg.fill();
            sg.restore();
          });
        }
        this._cord = per.cord; this._yolk = per.yolk; this._gut = per.gut;

        // ---- the body: traced outline of preserved specimens with what the sheet puts in it
        g.save(); // the body is clipped to the free area, so nothing runs into the strip or the controls
        g.beginPath();
        g.rect(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.abs(c1[0] - c0[0]), Math.abs(c1[1] - c0[1]));
        g.clip();
        const marks = drawBody(e, B, Wd, { U, near: clamp(0.2 + 0.8 * Math.max(near, faceL, handL)), pulse: beat });
        g.restore();
        this._marks = marks;
        { // the greatest length of the stage, measured on preserved specimens: a caliper in the pencil of measured things
          const ga = (wide + near) * 0.5;
          if (ga > 0.02) {
            const bx = B.box, ymax = bx[3], x0 = bx[0] - 0.05 * B.glMm, p = Wd([x0, bx[1]]), q = Wd([x0, bx[3]]);
            const pp = [p[0] - inv(14), p[1]], qq = [q[0] - inv(14), q[1]];
            const t = inv(5);
            h.stroke([pp, qq], { key: 'gl', standing: 'specimen', tag: false, weight: 0.9, alpha: 0.8 * ga, smooth: false });
            for (const c of [pp, qq]) h.stroke([[c[0] - t, c[1]], [c[0] + t, c[1]]], { key: 'glt' + (c === pp ? 'a' : 'b'), standing: 'specimen', tag: false, weight: 0.9, alpha: 0.8 * ga, smooth: false });
            this._gl = [pp[0], (pp[1] + qq[1]) / 2];
            void ymax;
          }
        }

        // ---- the hand and foot plates (closest rung only)
        this._pl = null;
        if (handL > 0.15) {
          const hp = drawPlate(e, G.handC, G.plateR, B.S, false, 'hp');
          const fp = drawPlate(e, G.footC, G.plateR, B.S, true, 'fp');
          this._pl = { hp, fp };
        }

        // ---- labels, with a simple collision pass: in the order given, a label that would overlap one already placed is dropped
        const portL = layoutOf(e).port;
        const placed = [];
        const LH = 13;
        const put = (name, text, x, y, dx, dy, a, o = {}) => {
          if (a < 0.03) return;
          const sp = e.toScreen(x, y), sx0 = sp[0] + dx, sy0 = sp[1] + dy, w = text.length * 5.9 + 6;
          const align = o.align ?? (dx < 0 ? 'right' : dx > 0 ? 'left' : 'center');
          const x0 = align === 'right' ? sx0 - w : align === 'left' ? sx0 : sx0 - w / 2;
          const box = [x0, sy0 - LH, x0 + w, sy0 + 4];
          if (!o.force) for (const q of placed) if (box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1]) return;
          placed.push(box);
          label(text, x, y, dx, dy, { alpha: a, key: 'l.' + name, align });
        };
        const mk = this._marks, S0 = B.S;
        if (wide > 0.02) {
          const sx = Math.cos(pa + 2.5) * R, sy = Math.sin(pa + 2.5) * R;
          put('sac', 'the outer sac (chorion)', sx, sy, -8, -8, 0.9 * wide, { align: 'right' });
          put('yolk', 'the yolk sac', this._yolk[0], this._yolk[1], 0, this._yolk[2] * sc + 16, 0.9 * wide, { align: 'center' });
          if (!portL) { const aa = -2.45; put('amn', 'the amnion', G.ax + Math.cos(aa) * G.amR, G.ay + Math.sin(aa) * G.amR, 6, 16, 0.9 * wide, { align: 'left' }); }
          if (!portL) put('cord', 'the cord', per.cord[Math.round(per.cord.length * 0.6)][0], per.cord[Math.round(per.cord.length * 0.6)][1], 0, -16, 0.9 * wide, { align: 'center' });
          if (!portL) put('plac', 'the placenta side', Math.cos(pa) * (R + R * 0.09), Math.sin(pa) * (R + R * 0.09), -14, -6, 0.9 * wide, { align: 'right' });
        }
        // the greatest length, one decimal; on a phone it sits at the foot of the picture, not beside the bracket
        this._glText = `${STAGES[stageIndex(D)].gl.toFixed(1)} mm`;
        if (this._gl && (wide + near) > 0.02 && !portL) put('gl', `greatest length ${this._glText}, preserved specimens`, this._gl[0], this._gl[1], -10, 0, 0.85 * (wide + near) * 0.5, { align: 'right', force: true });
        if (near > 0.02) {
          const m = mk, S = S0, a0 = 0.85 * near;
          const lim = (S > 12.6);
          put('heart', 'the heart', m.heart[0], m.heart[1], -16, 0, a0);
          put('liver', 'the liver', m.liver[0], m.liver[1], -16, 6, a0 * smoothstep(12.8, 13.6, S));
          if (lim) put('arm', S > 14.8 ? 'the arm' : 'the arm bud', m.arm[0], m.arm[1], 14, -6, a0);
          if (lim && S > 15.4) put('hand', 'the hand', m.hand[0], m.hand[1], -14, 14, a0 * smoothstep(15, 16, S));
          if (S > 13) put('leg', S > 15.4 ? 'the leg' : 'the leg bud', m.leg[0], m.leg[1], 14, 8, a0);
          if (S > 16.4) put('foot', 'the foot', m.foot[0], m.foot[1], -14, 14, a0 * smoothstep(16, 17, S));
          if (this._gut && S > 17.4) put('gut', 'the gut, in the cord', this._gut[0], this._gut[1], 0, 28, a0);
          if (m.somites) put('som', 'the somites', m.somites[0], m.somites[1], 16, 0, a0 * (1 - smoothstep(14.4, 15.8, S)));
          if (m.tailA > 0.3 && S < 19.5) put('tail', 'the tail', m.tail[0], m.tail[1], 14, 14, a0 * m.tailA);
          if (m.ridge) put('ridge', 'mesonephric ridge', m.ridge[0], m.ridge[1], 14, 8, a0 * (1 - smoothstep(18.2, 19.6, S)));
          if (m.genital && S > 15.4) put('gen', 'genital tubercle', m.genital[0], m.genital[1], -14, 8, a0);
          if (m.elbow && S > 18.4) put('elb', 'elbow', m.elbow[0], m.elbow[1], 12, -10, a0);
        }
        if (faceL > 0.02) {
          const m = mk, S = S0, a0 = 0.85 * faceL;
          put('eye', 'the eye', m.eye[0], m.eye[1], 16, -14, a0);
          put('mouth', 'the mouth', m.mouth[0], m.mouth[1], -16, 16, a0);
          if (m.nose) put('nose', S < 14.8 ? 'smell placode' : 'nostril', m.nose[0], m.nose[1], -16, -10, a0);
          put('ear', S < 13.6 ? 'ear pit and vesicle' : S < 18.5 ? 'ear hillocks' : 'the ear', m.ear[0], m.ear[1], 16, -12, a0);
          if (m.tel) put('tel', S < 14.2 ? 'forebrain' : 'cerebral hemisphere', (m.hemi ?? m.tel)[0], (m.hemi ?? m.tel)[1], -14, -14, a0);
          if (m.mid) put('mid', 'midbrain', m.mid[0], m.mid[1], 14, -16, a0);
          if (m.hind) put('hind', 'hindbrain', m.hind[0], m.hind[1], 16, -4, a0);
          if (m.cord && S > 13) put('cord', 'spinal cord', m.cord[0], m.cord[1], 14, 0, a0);
          if (m.innerEar && S > 16) put('iear', 'inner ear', m.innerEar[0], m.innerEar[1], 14, 10, a0 * 0.9);
          if (m.roof) put('roof', 'thin roof of the 4th ventricle', m.roof[0], m.roof[1], 18, -16, a0);
          if (m.arches && S < 17.8) put('arch', 'the arches', m.arches[0], m.arches[1], -14, 14, a0 * (1 - smoothstep(16.4, 17.8, S)));
          if (m.sinus && S < 16.4) put('sinus', 'cervical sinus', m.sinus[0], m.sinus[1], 16, 14, a0);
          if (m.jaws && S < 17) put('jaws', 'upper and lower jaw processes', m.jaws[0], m.jaws[1], -14, 34, a0 * (1 - smoothstep(15.6, 17, S)));
          if (m.bone && S > 19) put('bone', 'first bone (jaw)', m.bone[0], m.bone[1], -12, 30, a0);
          if (m.nipple && S > 18.2) put('nip', 'nipple', m.nipple[0], m.nipple[1], -12, 12, a0);
        }
        if (handL > 0.02 && this._pl) {
          const word = (S) => (S < 14.8 ? 'arm bud: paddle' : S < 16.8 ? 'hand plate' : S < 17.8 ? 'finger rays' : S < 22 ? 'notches between the rays' : 'free fingers');
          const fword = (S) => (S < 15.4 ? 'leg bud' : S < 17.4 ? 'foot plate' : S < 20.4 ? 'toe rays, no notches yet' : S < 22.4 ? 'notches between the toes' : 'toes free');
          put('hand2', `the hand: ${word(B.S)}`, G.handC[0], G.handC[1], 0, -G.plateR * sc * 1.0 - 14, 0.9 * handL, { align: 'center', force: true });
          put('foot2', `the foot: ${fword(B.S)}`, G.footC[0], G.footC[1], 0, -G.plateR * sc * 1.0 - 14, 0.9 * handL, { align: 'center', force: true });
        }

        // ---- the face from the front: in free paper beside the child, joined to the head by a thin line (screen pixels)
        this._ff = null; this._ffBox = null;
        if (faceL > 0.15) {
          e.screen(() => {
            const f = e.free, Rpx = portL ? Math.min(f.w * 0.2, f.h * 0.22, 70) : Math.min(f.w * 0.17, f.h * 0.3, 150);
            const c = portL ? [f.x0 + Rpx + 8, f.y1 - Rpx - 12] : [f.x0 + Rpx + 14, f.cy];
            const hs = e.toScreen(...Wd(B.head));
            h.stroke([[c[0] + Rpx * 0.95, c[1] - Rpx * 0.1], [hs[0] - B.headR * U * sc * 0.9, hs[1] + B.headR * U * sc * 0.2]], { key: 'ff.lead', standing: 'specimen', tag: false, weight: 0.7, alpha: 0.5 * faceL, smooth: false });
            const ff = drawFaceFront(e, c, Rpx, B.S, 'ff');
            h.label('from the front', c[0], c[1] - Rpx * 1.12 - 6, { key: 'l.front', size: 12, align: 'center', alpha: 0.85 * faceL });
            this._ff = ff; this._ffBox = { c, R: Rpx };
          });
        }

        // ---- words at the top left (stage, what is new, movement, touch), in screen pixels
        e.screen(() => {
          const f = e.free;
          if (layoutOf(e).port && this._glText && (wide + near) > 0.02) h.label(`in life ${WEEKS[G.wk].crl} mm crown to rump; specimens ${this._glText}`, f.x1 - 8, f.y1 - 4, { key: 'l.glp', size: 11, align: 'right', alpha: 0.8 * clamp((wide + near) * 0.5 + 0.3) });
          const ta = clamp(1 - (this.life - this.touchedAt - 2) / 6, 0, 1);
          const port = layoutOf(e).port;
          let y = WR.y0;
          for (const r of WR.rows) {
            y += (r.gap ?? 0) + 16;
            h.label(r.t, WR.x, y, { key: 'c.' + y, size: r.size, color: r.c ?? '#4a4239', alpha: (r.a ?? 1) * (ta > 0.02 && port ? 1 : 1), align: WR.align });
          }
        });

        // ---- the strip of days
        this.drawStrip(e, G);
      },

      // the words of the stage at the top (right on a wide screen, left on a phone): rows and the box they fill, screen pixels
      wordRows(e, G) {
        const f = e.free, D = G.D, st = STAGES[stageIndex(D)];
        const L = layoutOf(e), port = L.port;
        const maxc = port ? 46 : 38;
        const ta = clamp(1 - (this.life - this.touchedAt - 2) / 6, 0, 1);
        const rows = port ? [] : [{ t: 'Stage ' + st.n + ' · ' + st.range + ' days after fertilisation (2010 table)', size: 14, gap: 4 }, { t: 'the 1987 table says day ' + st.d87, size: 12, c: '#6f675c' }];
        const backWords = 'This chapter goes back to day 28 to follow the body from its first form; the last one ended near day 35.';
        const touchWords = 'Your touch dents the sac. Nothing inside answers: no answer to a touch is measured at this age.';
        if (port) {
          if (ta > 0.02) { for (const ln of wrap(touchWords, maxc)) rows.push({ t: ln, size: 12.5, a: ta }); }
          else for (const ln of wrap(this.life < 14 && D < 33 ? backWords : 'New: ' + st.what, maxc)) rows.push({ t: ln, size: 12.5 });
        } else {
          for (const ln of wrap('New: ' + st.what, maxc)) rows.push({ t: ln, size: 12.5 });
          for (const [i, ln] of wrap(`In life, ${WEEKS[G.wk].crl} mm crown to rump (ultrasound, ${G.wk} weeks from the last period); preserved specimens of this stage: ${st.gl.toFixed(1)} mm greatest length.`, maxc).entries()) rows.push({ t: ln, size: 12, gap: i ? 0 : 6, c: '#6f675c' });
          if (this.life < 16 && D < 33) for (const [i, ln] of wrap(backWords, maxc).entries()) rows.push({ t: ln, size: 12.5, gap: i ? 0 : 6, c: '#6f675c', a: clamp((16 - this.life) / 3, 0, 1) });
          if (D >= D_BEND) for (const [i, ln] of wrap(this.moveLine(D), maxc).entries()) rows.push({ t: ln, size: 12.5, gap: i ? 0 : 6 });
          if (ta > 0.02) for (const [i, ln] of wrap(touchWords, maxc).entries()) rows.push({ t: ln, size: 12.5, gap: i ? 0 : 6, a: ta, c: '#6f675c' });
        }
        const y0 = port ? f.y0 + 2 : f.y0 + 8, x = port ? f.x0 + 12 : f.x1 - 16;
        let hgt = 0, wmax = 0;
        for (const r of rows) { hgt += (r.gap ?? 0) + 16; wmax = Math.max(wmax, r.t.length * r.size * 0.43); }
        return { rows, x, y0, align: port ? 'left' : 'right', w: wmax, h: hgt + 6 };
      },

      moveLine(D) {
        if (D >= D_ARM) return 'It also moves an arm alone, or turns its head.';
        if (D >= D_STARTLE) return 'It also startles, and moves as a whole.';
        return 'From day 37 it bends by itself, head or rump, for about a second.';
      },

      drawStrip(e, G) {
        const v = e.view;
        const L = layoutOf(e);
        const port = L.port;
        const D = G.D;
        const y = L.stripY;
        e.strip({
          key: 'days', from: D0, to: D1, value: D, step: 0.5,
          x0: e.width * (port ? 0.07 : 0.06), x1: e.width * (port ? 0.93 : 0.94),
          ticks: port ? STRIP_TICKS.filter((t) => t.label !== '12') : STRIP_TICKS, // on a phone the first three stage numbers would touch
          unitLabel: 'days after fertilisation',
          readout: port ? `day ${Math.round(D)} · stage ${STAGES[stageIndex(D)].n}` : `day ${Math.round(D)} after fertilisation · stage ${STAGES[stageIndex(D)].n} (stage numbers below the line)`,
          standing: 'specimen', alpha: 1, interactive: true,
          onChange: (x, phase) => {
            this.D = clamp(x, D0, D1);
            this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life;
            if (this.D >= D1 - 0.01) this.reached = true;
          },
        });
        void v;
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const G = this.G(e), { B, D } = G;
        const W = G.W;
        const out = [];
        const R = G.R;
        const st = STAGES[stageIndex(D)];
        const wk = G.wk;
        const wkRow = WEEKS[wk];
        const ga = `${wk} weeks from the last period`;
        out.push({
          id: 'sac', label: 'The outer sac', standing: 'woman',
          shape: { type: 'ring', x: 0, y: 0, r0: R - 14, r1: R + R * 0.1 },
          what: `The child's own outer sac, with its fringe of villi. Now about ${wkRow.sac} millimetres across, which is the middle value of ${ga}. It stays larger than the body inside until about ten weeks from the last period.`,
          setting: 'living women, IVF pregnancies, ultrasound, medians of each completed week',
          how: `In 30,416 IVF pregnancies that ended in healthy births, the sac was measured to the inner edge of its wall by ultrasound: 19, 26, 36, 40 and 46.5 millimetres at weeks 6, 7, 8, 9 and 10 from the last period. It grows by about 7.5 millimetres a week. Because the pregnancies were IVF, the age is known. The round shape, the fringe and the way the size changes between weeks are drawn by us.`,
          source: 'corpus note 31 §3a, §3d',
        });
        const th = G.thin;
        out.push({
          id: 'placenta', label: th > 0.3 ? 'The villi, thickening on one side' : 'The villi',
          standing: 'invented',
          shape: { type: 'circle', x: Math.cos(G.pa) * R, y: Math.sin(G.pa) * R, r: R * 0.32 },
          what: th > 0.3 ? 'The side of the sac where the cord goes keeps its branching villi and thickens into the placenta; on the far side the villi thin. Her blood is not drawn among them: it reaches them freely only from about ten to twelve weeks from the last period.' : 'Branching villi, the child\'s own, stand all round the sac. Her blood is not drawn among them: it reaches them freely only from about ten to twelve weeks from the last period.',
          setting: 'preserved specimens (villi all round); the thinning has no measured week',
          how: 'Specimens from the first weeks show branching villi over the whole surface. A textbook phrase says the villi on the side facing the womb\'s cavity thin away later, in the third month; nobody has a measured week for it, and an explanation offered is that the higher oxygen there makes them regress. How many villi, how long, which side and when are drawn by us. In the placenta, her arterial blood is held back by plugs of the child\'s cells until about ten weeks; the placenta lives on gland secretions and plasma until then.',
          source: 'corpus note 31 §3d',
        });
        out.push({
          id: 'amnion', label: 'The amnion', standing: 'invented',
          shape: { type: 'ring', x: G.ax, y: G.ay, r0: G.amR - 10, r1: G.amR + 8 },
          what: 'The thin bag round the body, filled with fluid. It lies inside the outer sac; the space between the two holds the yolk sac.',
          setting: 'its size here is ours; the later fusing is measured in women',
          how: 'The two bags lie apart in these weeks (the women of one ultrasound study had them freely separate at 11 to 13 weeks from the last period), and they fuse at about 14 to 16 weeks; of 325 women, 28 % still had them apart at 16 weeks. No measured size for the amnion in these weeks is held; the size drawn is ours.',
          source: 'corpus note 31 §3c',
        });
        const [yx, yy, yr] = this._yolk ?? [0, 0, 20];
        out.push({
          id: 'yolk', label: 'The yolk sac', standing: 'woman',
          shape: { type: 'circle', x: yx, y: yy, r: Math.max(yr, 16) },
          what: `The yolk sac, a small ball on a long stalk. Now about ${G.yolkMm.toFixed(1)} millimetres across. It grows until about ten weeks from the last period and then fades. It never touches the outer sac.`,
          setting: 'living women, IVF pregnancies, ultrasound, medians of the week; the stalk and place are ours',
          how: 'Measured by ultrasound in 30,416 IVF pregnancies: 3.7, 4.3, 4.8, 5.0 and 5.3 millimetres at weeks 6 to 10. A review cites about 3 millimetres at five weeks and nearly 6 at ten. What the yolk sac does for the human embryo is not known: no direct measurement of what passes through it has been made.',
          source: 'corpus note 31 §3a, §3b',
        });
        const cp = this._cord ?? [[0, 0]];
        const cm = cp[Math.min(cp.length - 1, Math.round(cp.length * 0.55))];
        out.push({
          id: 'cord', label: 'The cord', standing: 'invented',
          shape: { type: 'circle', x: cm[0], y: cm[1], r: Math.max(30, R * 0.18) },
          what: 'The cord, from the stump on the belly to the wall. Two arteries and one vein, winding inside it, carry the child\'s blood to and from the placenta side. The stalk of the yolk sac runs out of it. It gets longer, and begins to coil, over these weeks.',
          setting: 'its length and look here are ours; the vessels are textbook, the early lengthening is cited',
          how: 'The arteries beat with the child\'s heart. A review says the cord lengthens gradually in the first months, and that the lengthening goes with coiling. No measured cord length for these weeks is held (the first measurement is at 13 weeks and later); the cord here is drawn by us, with a width of our own.',
          source: 'corpus note 31 §6b; corpus note 32 §10',
        });
        if (this._gut) {
          const [gx, gy, gr] = this._gut;
          out.push({
            id: 'gut', label: 'The gut, in the cord', standing: 'invented',
            shape: { type: 'circle', x: gx, y: gy, r: Math.max(gr * 1.4, 14) },
            what: 'A loop of the gut slips out into the base of the cord and stays there for some weeks, then goes back inside.',
            setting: 'textbooks; preserved specimens; the drawing is ours',
            how: 'The textbooks read put the start between the end of the fifth week and the seventh week after fertilisation (one horizon series at stage 17). It goes back at about the tenth and eleventh weeks, turning as it goes in; the picture ends before that. How it looks here, with its small coil, is invented.',
            source: 'corpus note 36 §3i, §4; retold in Grossinger 2000, pp. 493–495; corpus note 41',
          });
        }
        // the body and its parts: the places come from the last drawing (this._marks, world units)
        const M = this._marks ?? {};
        const S = B.S, tr = tracedAt(S);
        const traced = tr.a === tr.b ? `Stage ${tr.a} (${TRACE_FILES[tr.a]})` : `a blend of stage ${tr.a} (${TRACE_FILES[tr.a]}) and stage ${tr.b} (${TRACE_FILES[tr.b]})`;
        const SPEC = 'drawn after written descriptions of preserved specimens and after textbook drawings, not traced from a specimen; proportions approximate; ages as the source counts them';
        const dr = (id, label, p, r, what, how, source, standing = 'specimen') => { if (p) out.push({ id, label, standing, shape: { type: 'circle', x: p[0], y: p[1], r: Math.max(r, 14) }, what, setting: standing === 'woman' ? 'living women, IVF pregnancies, ultrasound, median of the week; the bulge is on the traced outline of a preserved specimen, the chambers are drawn after descriptions' : 'preserved specimens (Carnegie collection); ' + SPEC, how, source }); };
        const k = B.k * U;
        out.push({
          id: 'body', label: `The body, stage ${st.n}`, standing: 'specimen',
          shape: { type: 'poly', polys: [B.outline.map(W)] },
          what: `The body at stage ${st.n}: ${st.what}. About ${B.glMm} millimetres from head to rump.`,
          setting: 'preserved specimens (Carnegie collection); the outline is traced from a 3D surface model of a preserved specimen, the inner detail is drawn after written descriptions',
          how: `The outline of the body is traced from a three-dimensional surface model of a preserved embryo: here ${traced}. Where no model exists (stages 11, 13, 15, 17, 19, 21 and 22) the outline is a blend of the traced stages on either side, and stages 19 and 22 are described in the books but have no 3D data in this project. What lies inside the outline (eye, ear, nose, arches, brain, heart, liver, somites and the rest) is drawn after the written descriptions of each stage and after textbook drawings. Stage ${st.n} is dated ${st.range} days after fertilisation on the 2010 table and day ${st.d87} on the 1987 table. The mean greatest length on preserved specimens is ${st.gl} millimetres (range ${st.lo} to ${st.hi}); that is the bracket drawn beside the body. Fixed specimens are shrunken and bent by the fixing, and each one is a single child; living embryos on ultrasound are measured crown to rump and run longer ("1 to 5 mm longer" in one comparison, about 60 % of fixed before day 33 in another). In living women at ${ga} the median crown to rump is ${wkRow.crl} millimetres. The two are different children and are not joined. Proportions were also checked against the 3D reconstructions of preserved specimens in the same collection. The picture shows the child as it would be in life, which is our own doing: the surface is the specimen\'s, with its fixed posture, but the stage 12 model is open at the throat (a gap left by the segmentation) and its outline is closed over the gap; the stump where the cord was cut is continued as the cord to the placenta; the amnion and the yolk sac are drawn whole; the brain, the heart chambers and the sac are drawn as fluid-filled, open spaces. How much fixing shrank each specimen is not given by any source held here, so no correction is applied and the size drawn is the specimen\'s.`,
          source: `${CREDIT} Stage table and organ sequences: corpus note 18 §3k; corpus note 36 §2; O'Rahilly & Müller 1987, stages 13-23.`,
        });
        if (M.somites) dr('somites', 'The somites', M.somites, k * 0.1, `The blocks of tissue that line the back in pairs, the beginning of the spine's bones and the back's muscles. About ${SOMITES} pairs are drawn while they can be counted; from stage 15 the ones nearest the head are smoothed over by the skin, the lowest ones stay clear longest.`, 'Textbooks count the pairs to date a stage: 13 to 20 at stage 11, 21 to 29 at stage 12, 30 or more at stage 13 (one 5-mm embryo has 34 pairs). At stage 16 the somites above the arm are smoothed over and those below still show; at stage 17 the lumbosacral ones are clear; later none can be counted. The number drawn (32) and the place of each mark are ours.', 'corpus note 36 §2 (rows 13, 16, 17), the Somite beading paragraph');
        if (M.arches) dr('arches', 'The pharyngeal arches', M.arches, k * 0.12, `The ridges on the front of the neck. ${archCount(S)} are drawn now. They turn into the jaw, the bones of the middle ear, the neck and the voice box.${M.sinus ? ' From stage 14 the second arch grows down over the third and fourth and leaves a pit, the cervical sinus; it closes and the neck smooths over.' : ''}`, 'Arch 1 begins at stage 10 and arches 1 and 2 show at stage 11; three at stage 12, four at stage 13 (the count is contested; one table has the fourth at stage 12). The overgrowth of arch 2 and the cervical sinus are described for stages 14 and 15; the ridges fade into the neck by about stage 18. Their number is textbook; their shape and place are ours.', 'corpus note 36 §2 (rows 10 to 14), §3g');
        const MN = measNote(S);
        const MEAS = `Place and size are measured on 3D reconstructions of preserved specimens (de Bakker et al. 2016, the atlas specimen of stage ${MN.stage}, fitted to the outline with an overlap of ${Math.round(MN.fit[0] * 100)} %); the shape is drawn after written descriptions and shown as in life, which is our own doing.`;
        const MSRC = ' de Bakker et al. 2016, Science 354:aag0053 (CC BY-NC-ND 4.0).';
        if (M.brain) dr('brain', 'The brain and the spinal cord', M.brain, B.headR * k * 0.55,
          S < 12 ? 'The neural tube, closed at its head end since stage 11; the opening at the tail end is closing now (stage 12). The head end is wider, already marked into fore-, mid- and hindbrain. The tube is hollow: a wall round a pale lumen.'
          : S < 14 ? 'One hollow tube with a wall and a lumen, swelling at the head end into forebrain, midbrain and hindbrain. The first bend is at the midbrain, which turns the forebrain downwards; the neck bend begins. Both openings are closed.'
          : S < 17 ? 'The forebrain splits: two hemispheres bud out like bubbles, and the diencephalon behind them carries the stalk of the eye. The hindbrain has a thin roof, one layer thick, drawn hatched, and a thickening on its upper part, the plate of the cerebellum. The tube bends at the midbrain, at the neck and, the other way, at the bridge.'
          : S < 21 ? 'The hemispheres grow back over the diencephalon and the midbrain, like two balloons. The roof of the fourth ventricle stays one thin layer. The cerebellar plate thickens; the spinal cord runs down the back.'
          : 'The hemispheres now cover most of the rest of the brain. The roof of the fourth ventricle is thinning out; the cord runs down the back inside the growing spine.',
          `${MEAS} Measured on the atlas specimens: the middle line of the tube from tail to head (so the bends are those of the specimens), its width along it, how much of it is lumen (${Math.round((MN.lum ?? 0.3) * 100)} % of the tube's volume at stage ${MN.stage}), and where the eye cup (diencephalon) and the ear vesicle (hindbrain) touch it. The atlas has no separate label for forebrain, midbrain or hindbrain: the borders between them, the lobes of the hemispheres, the hatching of the roof and the plate of the cerebellum are drawn by us after the textbooks (hemispheres and cerebellar plates begin to show at stage 14; the tail opening closes at stage 12, the head opening at stage 11). The brain is drawn fading as the skin thickens, from stage 18.`,
          'O\'Rahilly & Müller 1987, stages 11-16 (central nervous system); corpus note 36 §3a, §3d;' + MSRC);
        dr('eye', 'The eye', M.eye, B.eyeR * k * 1.6, S < 14 ? 'A bulge from the brain on each side, which will become the eye; at stage 13 the skin over it thickens into a disc where the lens will be.' : S < 16 ? 'The optic cup, with the lens sinking into a pit (stage 14) and closing to a vesicle (stage 15); the cup is still pale.' : S < 18 ? 'The eye has its dark ring now: pigment in the outer layer of the cup (stage 16).' : 'The eyelids fold in from stage 18 and nearly cover the eye by stage 22.', 'Optic vesicles show at stage 11, the lens disc at 13, the cup and lens pit at 14, the lens vesicle at 15, the pigment at 16 (one book puts the first pigment at day 33, stage 15), the lid folds at 18 and the lids nearly close at 22; fusing of the lids is dated from week 8 to week 10 by different books. Textbooks differ by a week or more on some of these. ' + MEAS + ' The eyelids, the pigment and the lens are drawn by us.', 'corpus note 36 §2, §3e, §4;' + MSRC);
        dr('ear', S < 13.6 ? "The ear's pit" : S < 18.5 ? 'The ear hillocks' : 'The ear', M.ear, B.eyeR * k * 1.6, S < 13.6 ? 'A pit in the skin beside the hindbrain that closes into a small vesicle; this becomes the inner ear.' : S < 18.5 ? 'Six small hillocks round the first cleft, three on the first arch and three on the second, rise and join into the outer ear.' : 'The outer ear takes form: the helix and antihelix, then tragus and antitragus. It starts low, at the jaw margin, and moves up and back.', 'Ear pit at stage 11 to 12, closed vesicle at stage 13, hillocks at stage 16 (one book puts them a stage or two earlier or a week later), a lump by 18, near its shape at stage 22. The place of the pit and vesicle (the inner ear, which stays under the skin as a faint shape from stage 16) is measured; the hillocks and the outer ear sit on the surface where we read them off the outline, and their size and shape are ours. ' + MEAS, 'corpus note 36 §2, §3f;' + MSRC);
        dr('nose', S < 14.8 ? 'The smell placode' : 'The nose and the mouth', M.nose, B.eyeR * k * 1.4, S < 14.8 ? 'A thickened patch of skin on the frontonasal swelling, which will sink into a nasal pit.' : S < 17.6 ? 'The nasal pit has sunk in, with a horseshoe ridge round it; the upper jaw process grows towards it from below the eye.' : 'The nostrils turn forward and draw together; the nose tip shows in profile (stage 18); the nostril is plugged by stage 22. The upper lip closes across the middle between stage 17 and 19 (books differ by weeks).', 'Five swellings ring the mouth pit by the end of week 4 (frontonasal, two upper-jaw, two lower-jaw); the lower-jaw swellings merge first; placodes at stage 13 to 15, pits at 15, nostrils moving together at 16 to 17, upper-jaw and nose seam (nasolacrimal groove) at 17, plug seen at 22. The front view of the face shows the same stages.', 'corpus note 36 §2, §3h');
        dr('heart', 'The heart', M.heart, B.heartR * k * 1.2, `The heart's bulge under the head, drawn with its atrium behind and above and its ventricle in front and below. It beats about ${wkRow.bpm} times a minute now (median at ${ga}, measured in living women); the small pulse drawn follows that rate. Inside, the wall between the chambers closes at about the end of week 7.`, 'In 30,416 IVF pregnancies the median was 117 beats a minute at week 6, 146 at week 7, 174 at week 8, 176 at week 9 and 174 at week 10 from the last period. The bulge is on the traced outline; the chambers drawn on it are ours; the dividing walls inside are described in books and not seen from outside. ' + MEAS + ` In the atlas specimen of stage ${MN.stage} the heart is ${(100 * (MN.vf.heart ?? 0)).toFixed(1)} % of the body's tissue volume.`, 'corpus note 32 §2a; corpus note 36 §3b;' + MSRC, 'woman');
        dr('liver', 'The liver', M.liver, B.heartR * k * 1.1, 'The liver makes a second bulge under the heart. It is large: by stage 19 most of the swelling of the belly is liver. It begins to make blood cells from about week 5 to 6.', 'The liver bulge is named at stage 13 (with the heart), again at stage 19 and 20. Which book dates the liver bloodmaking from week 5 and which from week 6 differs. Its colour here is ours. ' + MEAS + ` In the atlas specimen of stage ${MN.stage} the liver is ${(100 * (MN.vf.liver ?? 0)).toFixed(1)} % of the body's tissue volume.`, 'corpus note 36 s3 (Heart and liver bulges paragraph), §3c;' + MSRC);
        if (M.ridge) dr('ridge', 'The mesonephric ridge', M.ridge, k * 0.14, 'A low ridge along the flank between the arm and the leg: the middle kidney and its duct make it bulge. The middle kidney makes small amounts of dilute urine from about week 5 to 6 and is later replaced.', 'Named at stage 13 (a ridge between arm and leg bud) and stage 14 (it bulges). The line drawn lies along the middle kidney measured on the atlas specimens; ' + MEAS, 'corpus note 36 §2 (rows 13, 14), §3i;' + MSRC);
        if (M.lung && S > 13.4) dr('lung', 'The lungs', M.lung, k * 0.14, 'The two lung buds have grown out from the front of the gut and now lie beside the heart, behind it. They are small and solid, and they branch.', 'The lung sacs grow towards the back at stage 14 and 15; the lungs stay a small share of the body until the later months. ' + MEAS + ` In the atlas specimen of stage ${MN.stage} they are ${(100 * (MN.vf.lung ?? 0)).toFixed(1)} % of the body's tissue volume.`, 'O\'Rahilly & Müller 1987, stage 14 summary;' + MSRC);
        if (M.stomach && S > 13.4) dr('stomach', 'The stomach', M.stomach, k * 0.1, 'The stomach, a spindle on the gut tube below the lungs and behind the liver, turning on its long axis as it grows.', ' ' + MEAS + ' The turning is described in books and not drawn.', 'corpus note 36 §3i;' + MSRC);
        if (M.gutB && S > 12.6) dr('gutbody', 'The gut tube', M.gutB, k * 0.14, 'The gut tube, the middle part, running down the belly; its loop leaves the belly for the cord from about stage 17.', ' ' + MEAS + ' The loop in the cord is drawn in the cord, by us.', 'corpus note 36 §3i;' + MSRC);
        if (M.genital) dr('genital', 'The genital tubercle', M.genital, k * 0.1, 'A small swelling at the base of the cord stump between the legs, with folds beside it. In these weeks it looks the same in both sexes.', 'The tubercle is placed at stage 15 in one table and at week 4 in other books; sex cannot be read from the outside within weeks 3 to 8 in any book. Its place and size are ours.', 'corpus note 36 §3 (Genital tubercle), §3m, §4');
        if (M.nipple) dr('nipple', 'The nipple', M.nipple, k * 0.08, 'A small bud on the chest, one on each side (the nearer one is drawn).', 'Nipples appear as buds from stage 17 or 18 (stage 18 in one table). Their place here is ours.', 'corpus note 36 §2 (row 18)');
        if (M.bone) dr('bone', 'The first bone', M.bone, k * 0.12, 'The first true bone forms in the collarbone and the lower jaw. Soon afterwards, bony collars form on the long bones of the arm and leg (stages 22 and 23).', 'Ossification begins in one of the stages 18 to 20 in the clavicle and mandible; the maxilla at stage 19 or 20; the first bony collar on humerus, radius, ulna, femur and tibia during stages 22 and 23. Not visible from outside; the marks drawn are ours.', 'O\'Rahilly & Müller 1987 (stages 19 to 23, additional features); corpus note 36 §2 (row 18)');
        if (M.hand) {
          out.push({
            id: 'hand', label: 'The hand', standing: 'specimen', shape: { type: 'circle', x: M.hand[0], y: M.hand[1], r: Math.max(20, k * 0.13) },
            what: S < 15 ? 'An arm bud. The hand has not begun.' : S < 17 ? 'The hand plate: a paddle.' : S < 18 ? 'Finger rays in the paddle.' : S < 21.5 ? 'Notches between the rays; the fingers lengthen as the tissue between them dies away; the elbow bends (stage 20).' : S < 23 ? 'The hands are flexed at the wrists and meet in front of the heart; the finger tips swell into touch pads.' : 'Free fingers. The hands lie over the chest.',
            setting: 'preserved specimens (Carnegie collection); ' + SPEC,
            how: 'The arm leads the leg by about a stage. Hand plate at stage 15, finger rays at 17, notches at 18, bend at the elbow at 20, hands nearly meeting over the heart at 21, fingers of one hand overlapping those of the other at 22, free fingers at 23. The fingers are freed by tissue dying away between the rays. The close view of the plate is drawn after these descriptions; the exact curves are ours.',
            source: 'corpus note 36 §2, §3; O\'Rahilly & Müller 1987, stages 14, 21 and 22 (external form)',
          });
        }
        if (M.foot) {
          out.push({
            id: 'foot', label: 'The foot', standing: 'specimen', shape: { type: 'circle', x: M.foot[0], y: M.foot[1], r: Math.max(20, k * 0.12) },
            what: S < 15.4 ? 'A leg bud, just marked.' : S < 17.4 ? 'The foot plate, a paddle.' : S < 20 ? 'Toe rays, with no notches yet (the foot is about one stage behind the hand).' : S < 23 ? 'Notches between the toes; the feet come towards each other, soles turning to face; the toes of the two sides may touch.' : 'Toes free; knees bend forward.',
            setting: 'preserved specimens (Carnegie collection); ' + SPEC,
            how: 'The leg buds appear at stage 13, the foot plate at 16, toe rays at 18, no notches at 19, the feet approach the midline at 21, toe tips separate at 22. The limbs turn as they grow (elbows back, knees forward), which is described in words here and not drawn.',
            source: 'corpus note 36 §2; O\'Rahilly & Müller 1987, stages 19 and 21; corpus note 41 (Grossinger, description only)',
          });
        }
        return out;
      },

      state() {
        const o = { ...grab(this, ['D']), r: this.reached ? 1 : 0 };
        if (this.dent.depth > 0.01) { o.dentA = this.dent.a; o.dentD = this.dent.depth; o.dentAge = this.life - this.touchedAt; }
        return o;
      },
      restore(s) {
        put(this, s, { D: [D0, D1] });
        this.dragAt = -99;
        this.dent = { a: Number.isFinite(s.dentA) ? s.dentA : 0, depth: Number.isFinite(s.dentD) ? Math.max(0, s.dentD) : 0, held: false };
        if (Number.isFinite(s.dentAge)) this.touchedAt = this.life - Math.max(0, s.dentAge);
        this.reached = !!(s.r | 0) || this.D >= D1 - 0.01;
      },

      // The layer of forces (experimental; README, "The layer of forces"): the arrows of src/data/forces.js that belong to the body rung and to the
      // stage the line stands at, placed on the places the body is drawn with (bodyAt: the neural tube's line, the measured heart, liver and
      // brain, the limb buds, the cord). World units; the shell draws them. Only on the body rung, where the body is large enough to read them.
      forces(e) {
        const id = SCENE.rungs[e.view.rungIndex]?.id;
        if (id === 'face') return this.facePlaced(e);
        if (id === 'hand') return this.handPlaced(e);
        if (id !== 'body') return [];
        const G = this.G(e), S = G.B.S, bp = bodyPlacers(G.B, G.W);
        const P = { 'force.A25.c10': bp.A25, 'force.A39.c10': bp.A39, 'force.A28': bp.A28, 'force.A36': bp.A36, 'force.A40': bp.A40, 'force.A34': bp.A34, 'force.A30': bp.A30,
          'force.A33': bp.A33, 'force.A37': bp.A37, 'force.A46': bp.A46, 'force.A47': bp.A47, 'force.A48': bp.A48, 'force.H08.c10': bp.H08, 'force.H09': bp.H09 };
        if (e.width < 560) for (const k of ['force.A39.c10', 'force.A36', 'force.A30', 'force.A33', 'force.A37', 'force.A46', 'force.A47', 'force.A48', 'force.H09']) delete P[k]; // a phone shows the best-placed few, and no thin mark: the body is small
        const k = this.la[1] > 0.5 ? 1 : this.la[1] * 2;
        const items = placeForces('c10', id, S, P);
        // crowding: when more than about eight signs would lie on the body, the thin marks fade (the best-attested stay)
        const crowd = items.length > 8 ? 0.55 : 1;
        return items.map((it) => ({ ...it, alpha: it.alpha * k * (it.thin ? crowd : 1) }));
      },

      // The face rung: the face from the front is drawn in screen pixels (this._ffBox, this._ff, set by draw); the marks are placed on its features and
      // converted to the world, so that they move with it. A27: the face squeezed between the forebrain above and the heart below (a pair, top and chin); A31: the
      // strand between the eyes holds them apart (a pair along the eye line); A32: the eye vesicles bulge out to the sides.
      facePlaced(e) {
        const B = this._ffBox, ff = this._ff;
        if (!B || !ff) return [];
        const S = this.G(e).B.S, { c, R } = B, Wd = (x, y) => e.toWorld(x, y);
        const sep = (ff.eyeR[0] - ff.eyeL[0]) / 2, ey = ff.eyeL[1], er = 0.095 * R;
        const P = {
          'force.A27': () => [{ from: Wd(c[0] + 0.5 * R, c[1] - 1.55 * R), to: Wd(c[0] + 0.5 * R, c[1] + 1.62 * R), reach: 0.17 }],
          'force.A31': () => [{ from: Wd(ff.eyeL[0] + er * 1.5, ey), to: Wd(ff.eyeR[0] - er * 1.5, ey) }],
          'force.A32': () => [-1, 1].map((sg) => ({ from: Wd(c[0] + sg * (sep + er * 1.2), ey), to: Wd(c[0] + sg * (sep + er * 3.1), ey) })),
        };
        const k = this.la[2] > 0.5 ? 1 : this.la[2] * 2;
        return placeForces('c10', 'face', S, P).map((it) => ({ ...it, alpha: it.alpha * k }));
      },

      // The hand rung: A41, growth arrows on the free border of the hand and foot plates, at the tips of the digit rays (the plates are drawn in world units
      // at G.handC, G.footC, G.plateR with the shapes of handParams).
      handPlaced(e) {
        const G = this.G(e), S = G.B.S;
        if (this.la[3] < 0.1) return [];
        const one = (C, foot) => {
          const parm = handParams(S, foot);
          if (foot) parm.len *= 0.8;
          const R = G.plateR, Rp = R * 0.46, mid = -Math.PI / 2, sp = parm.spread / (parm.ndig - 1 || 1);
          const lf = foot ? [1.0, 0.92, 0.82, 0.72, 0.62] : [0.72, 0.92, 1.0, 0.93, 0.76];
          const out = [];
          for (let j = 0; j < parm.ndig; j++) {
            const a = mid - parm.spread / 2 + j * sp, rim = Rp * (0.8 + 0.25 * Math.cos(a - mid)) + R * parm.len * lf[j];
            out.push({ from: [C[0] + Math.cos(a) * rim * 0.82, C[1] + Math.sin(a) * rim * 0.82], to: [C[0] + Math.cos(a) * (rim + R * 0.2), C[1] + Math.sin(a) * (rim + R * 0.2)] });
          }
          return out;
        };
        const P = { 'force.A41': () => [...one(G.handC, false), ...one(G.footC, true)] };
        const k = this.la[3] > 0.5 ? 1 : this.la[3] * 2;
        return placeForces('c10', 'hand', S, P).map((it) => ({ ...it, alpha: it.alpha * k }));
      },

      describe(e) {
        const G = this.G(e), D = G.D, st = STAGES[stageIndex(D)];
        const r = e.view.rungIndex;
        let s = `Stage ${st.n}, about ${Math.round(D)} days after fertilisation: ${st.what}. In living women the median crown to rump is ${WEEKS[G.wk].crl} millimetres (ultrasound); the body is drawn at ${G.B.extMm.toFixed(1)} millimetres, the greatest length of preserved specimens ( the outline is traced from 3D models of preserved specimens, the inner parts drawn after written descriptions) inside an outer sac about ${Math.round(G.sacMm)} millimetres across (from ultrasound in living women).`;
        if (D >= D_BEND) s += ' The body bends by itself now and then, for about a second.';
        if (D >= D1 - 0.5) s += ' The body has a face, hands and feet.';
        if (r === 2) s += ' You are close to the face, shown from the side and from the front.';
        if (r === 3) s += ' You are close to the hand and foot plates.';
        return s;
      },

      done() { return this.reached; },

      age() { return { days: this.D, uncertain: true }; },

      size() {
        const D = this.D, wk = gaWeek(D), st = STAGES[stageIndex(D)];
        return {
          wholeMm: WEEKS[wk].sac,
          wholeLabel: `${WEEKS[wk].sac} mm across (the outer sac)`,
          innerMm: WEEKS[wk].crl,
          innerLabel: `${WEEKS[wk].crl} mm crown to rump in life (preserved specimens, stage ${st.n}: ${st.gl.toFixed(1)} mm greatest length)`,
          innerName: 'the body',
          setting: 'the sac and the body\'s crown-to-rump length: ultrasound in living women, IVF pregnancies, the median of the completed week from the last period; the specimen figure beside it is the mean greatest length of preserved (fixed) specimens, which are shrunken by fixing and are a different set of children',
          source: 'corpus note 31 §3a (Ouyang 2020); corpus note 18 §3k',
          standing: 'woman',
        };
      },

      band() {
        const D = this.D;
        if (D >= 54) return { text: 'From about ten weeks her blood begins to reach the villi, first at the edges.', standing: 'specimen' };
        if (D >= 42) return { text: 'Oxygen among the villi rises steeply between 8 and 12 weeks from the last period.', standing: 'specimen' };
        return { text: 'Her blood is held back by plugs of cells; the early placenta lives on secretions and plasma.', standing: 'specimen' };
      },

      actions() {
        const i = stageIndex(this.D);
        return [
          { id: 'earlier', label: 'Earlier stage', disabled: this.D <= D0 + 0.01 },
          { id: 'later', label: 'Later stage', disabled: i >= STAGES.length - 1 && this.D >= D1 - 0.01 },
        ];
      },
      onAction(id) {
        const starts = STAGES.map((s) => s.d0).concat(D1 - 0.02);
        if (id === 'later') this.D = starts.find((x) => x > this.D + 0.05) ?? D1;
        else this.D = [...starts].reverse().find((x) => x < this.D - 0.05) ?? D0;
        this.D = clamp(this.D, D0, D1);
        this.dragAt = this.life + 1.5;
        if (this.D >= D1 - 0.01) this.reached = true;
      },

      // a drag across the wall of the sac: the wall dents under the finger; nothing inside answers
      onDrag(p, e) {
        const G = this.G(e), R = G.R;
        if (p.phase === 'end') { this.dent.held = false; return; }
        const d = Math.hypot(p.x, p.y);
        const reach = Math.max(R * 0.3, 40 / Math.max(e.view.scale, 1e-3));
        if (Math.abs(d - R) < reach) {
          this.dent.held = true;
          this.dent.a = Math.atan2(p.y, p.x);
          this.dent.depth = R * 0.14 * (1 - Math.abs(d - R) / reach);
          this.touchedAt = this.life;
        } else this.dent.held = false;
      },
    };
  },
};
export default SCENE;
