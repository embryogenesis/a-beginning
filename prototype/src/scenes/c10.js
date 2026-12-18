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
//   Sac grows about 7.5 mm a week: note 31 s3a.
//   THE YOLK SAC AND ITS STALK (corpus note 55, read before this was redrawn; ids as in its section 1):
//     size by stage, not by the day: each stage is matched to a week from the last period by the 1987 ages (note 55 section 2; GA = days after fertilisation + 14, arithmetic
//       theirs) and takes that week's living median: about 3 mm at 5 weeks (BUR25 citing Jauniaux 1991, cited: stages 11, 12), 3.7 at week 6 (stages 13-15), 4.3 week 7 (16, 17),
//       4.8 week 8 (18, 19), 5.0 week 9 (20-22), 5.3 week 10 (stage 23): OUY Table 3, ultrasound, IVF pregnancies, n 30,416.  The old sheet filed 3.7 mm under stage 11; by the 1987
//       ages stage 11 is 5 w 3 d.  The strip counts the 2010 days (stage 11 from day 28), a few days later than the 1987 ages for stages 11-14: the two tables differ.
//     place: free in the chorionic cavity, outside the amnion, never touching the chorion (BUR25; CIN17).  Distance sac to fetal pole on scans of 92 women (KUB21; 6-9 weeks in the
//       text, 6-10 in its table; transvaginal; one plane, not the stalk's length; many with threatened miscarriage): mean 3.95 mm (1-16) in girls, 2.34 (1-12) in boys.  Drawn: 2.34 mm
//       (the smaller mean) from stage 14, 0.8 mm at stage 11 growing to it (ours) where the room allows, never less than 1 mm from stage 14 on and never within 0.45 mm of the chorion.
//     stalk by stage: wide opening at 11, narrowing at 12, slender with a lumen at 13, still open inside the umbilicus at 14 (ORM87; SOF15), interrupted at 15 (35-37 days), the distal
//       vitelline artery gone at 16 (37-40 days; SOF15; JIN22), the vein a free vessel for weeks (JIN22; "9-10 weeks", authors' unpublished data); sheath: stalk outside the cord at 7.5 mm
//       crown-rump (stage 15) and inside at 9 and 10 mm (stage 16) in one series of 20 preserved embryos (JIN22, figs 1, 3, 4; stage match to length ours).
//     regression: degeneration "after 9 weeks" (JAU91, abstract only), size falling after 10 (JAU91, BUR25) or 11 weeks (STA96, abstract only), not seen after 12 weeks (STA96),
//       25 of 282 still large at 12-13+6 (TAN12b, abstract only); week-10 remnant "pear-shaped, about 5 mm" (MOO, a textbook photograph).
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

import { tr, trn, fmtNum, LANG } from '../i18n/i18n.js';
import { textWidth, wrapText, thinLabels } from '../draw/measure.js';
import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, rngFor } from '../draw/rng.js';
import { drawLabel } from '../draw/hand.js';
import { hardIdsForChapter } from '../data/hard.js';
import { placeForces } from '../draw/forces.js';
import { bodyPlacers } from './forces-body.js';
import { drawLine, drawFront } from './figures-cord.js';
import { bodyAt, drawBody, drawFaceFront, drawPlate, handParams, CREDIT, DEBAKKER_CREDIT, measNote, TRACE_FILES, tracedAt, SOMITES, archCount } from './figures-body.js';

const TAU = Math.PI * 2;
const U = 10; // world units per millimetre
const D0 = 28, D1 = 58; // days after fertilisation: stage 11 begins, stage 23 ends (2010 ages)
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = smoothstep;

// ---------------------------------------------------------------- the stages (preserved specimens, 2010 ages)
// d0: day the stage starts (mine, from the 2010 range); gl: mean greatest length (mm); lo, hi: its range; range: 2010 age
const STAGES = [
  { n: 11, d0: 28, d87: 24, range: '28 to 30', gl: 3.2, lo: 1.4, hi: 5, soma: [13, 20], what: tr('a nearly straight body with a row of somites along the back; the head end of the neural tube closing; two arches behind the mouth; the heart a bulge under the head') },
  { n: 12, d0: 29, d87: 26, range: '29 to 31', gl: 3.9, lo: 3, hi: 5.4, soma: [21, 29], what: tr('the body bends into a C; the tail end of the neural tube closes; three arches; the first arm buds; a pit for the ear') },
  { n: 13, d0: 30, d87: 28, soma: [30, 34], range: '30 to 33', gl: 4.9, lo: 3.9, hi: 6, what: tr('four limb buds, the leg buds just marked; a tight curve; four arches; the heart bulging; a tail-like end') },
  { n: 14, d0: 33, d87: 32, range: '33 to 35', gl: 6.5, lo: 4.9, hi: 8.2, what: tr('the arm buds taper into paddles; a small dimple where the lens will be') },
  { n: 15, d0: 35, d87: 33, range: '35 to 37', gl: 7.8, lo: 6, hi: 11, what: tr('a hand plate; the nasal pits sink into the face') },
  { n: 16, d0: 37, d87: 37, range: '37 to 40', gl: 9.6, lo: 7, hi: 12.2, what: tr('the eye turns dark; small hillocks where the ear will be; a foot plate') },
  { n: 17, d0: 40, d87: 41, range: '39 to 42', gl: 12.2, lo: 10, hi: 14.5, what: tr('finger rays in the hand; the nostrils draw together; the gut begins to bulge into the cord') },
  { n: 18, d0: 42, d87: 44, range: '42 to 45', gl: 14.9, lo: 11.7, hi: 17.2, what: tr('notches between the finger rays; toe rays; the eyelids begin to fold') },
  { n: 19, d0: 45, d87: 47.5, range: '45 to 47', gl: 18.2, lo: 15.5, hi: 21.5, what: tr('the trunk lengthens and straightens') },
  { n: 20, d0: 47, d87: 50.5, range: '47 to 50', gl: 20.7, lo: 18, hi: 23, what: tr('the arms bend at the elbows') },
  { n: 21, d0: 50, d87: 52, range: '49 to 52', gl: 22.9, lo: 20, hi: 26.4, what: tr('the hands meet in front of the heart; the fingers lengthen') },
  { n: 22, d0: 52, d87: 54, range: '52 to 55', gl: 25.5, lo: 23.4, hi: 27.5, what: tr('the eyelids almost cover the eyes; the ears near their shape') },
  { n: 23, d0: 55, d87: 56.5, range: '53 to 58', gl: 28.8, lo: 23, hi: 32.2, what: tr('the head rounder and more upright; fingers and toes free; the tail gone') },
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
// The yolk sac's diameter by STAGE, not by the day: corpus note 55 section 2 matches each stage to a week from the last period by the 1987 ages (GA = days after
// fertilisation + 14; arithmetic mine) and gives the living figure of that week: about 3 mm at 5 weeks (a review's figure, cited; stages 11 and 12), 3.7 mm at week 6
// (stages 13 to 15), 4.3 at week 7 (16, 17), 4.8 at week 8 (18, 19), 5.0 at week 9 (20 to 22), 5.3 at week 10 (stage 23); ultrasound, IVF pregnancies, medians. The
// figure turns over a third of a stage round the stage where its week begins (ours).
const YOLK_STEPS = [[13, 3.7], [16, 4.3], [18, 4.8], [20, 5.0], [23, 5.3]];
const yolkAt = (S) => { let v = 3.0; for (const [s0, val] of YOLK_STEPS) v = lerp(v, val, sm(s0 - 0.15, s0 + 0.15, S)); return v; };
const yolkWeekOf = (S) => (S < 13 ? 5 : S < 16 ? 6 : S < 18 ? 7 : S < 20 ? 8 : S < 23 ? 9 : 10);
// from stage 14 on the cord's insertion stands too far out for the body rung and has its own small inset (see draw)
const insetOn = (S) => sm(14.0, 14.7, S);
// the frame of the body rung, in millimetres in the body's frame: the box of the traced outline (as the figures give it by stage) with a margin of 0.22 (0.2 on a phone) of the greatest length on every side
// (the root at the belly, the ring and the gut loop lie inside it); the centre is the box's centre, so it follows the child as it grows and changes posture
const bodyFrame = (B, port) => {
  const m = (port ? 0.2 : 0.22) * B.glMm, bw = B.box[2] - B.box[0], bh = B.box[3] - B.box[1];
  return { cx: (B.box[0] + B.box[2]) / 2, cy: (B.box[1] + B.box[3]) / 2, w: bw + 2 * m, h: bh + 2 * m };
};
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// ---------------------------------------------------------------- first movements (living women, ultrasound)
const D_BEND = 37, D_STARTLE = 43, D_GENERAL = 45, D_ARM = 51, D_TURN = 52;
const kindOk = (k, D) => (k === 'bend' ? D >= D_BEND : k === 'startle' ? D >= D_STARTLE : k === 'general' ? D >= D_GENERAL : k === 'arm' ? D >= D_ARM : D >= D_TURN);

// ---------------------------------------------------------------- captions
// lines of the stage's words: no wider than about `maxChars` English characters would be at `size` (measured; English keeps its
// old limit of maxChars characters a line as well, so that it breaks where it always did)
const wrap = (text, maxChars, size = 12.5) => wrapText(text, maxChars * 6.6, size, { chars: maxChars });
// a row's width for the plate and the room under the words: English keeps the estimate it was laid out with, the others are measured
const rowW = (r) => (LANG === 'en' ? r.t.length * r.size * 0.43 : textWidth(r.t, r.size));
const f1 = (x) => fmtNum(x, { minimumFractionDigits: 1, maximumFractionDigits: 1 }); // one decimal, in the viewer's form
const rangeTxt = (st) => { const [a, b] = st.range.split(' to '); return tr('{a} to {b}', { a, b }); }; // a stage's age range, '28 to 30'

// the strip's ticks: a tick is labelled only where a source gives a time
const STRIP_TICKS = [
  ...STAGES.map((s) => ({ at: s.d0, label: String(s.n), up: false })),
  { at: D_BEND, label: tr('first bend'), up: true },
  { at: D_STARTLE, label: tr('startle'), up: true },
  { at: D_ARM, label: tr('an arm alone'), up: true },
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
const plateMm = (B) => Math.max(1.3, 0.34 * B.glMm); // an enlarged view: the real plate is smaller than the picture
// the side view of the head as a box, in units of the head's radius (B.headR) from the head's point (B.head): the box round the places the head's words and drawing
// stand at (the eye, the nose, the mouth, the ear, the brain's parts, the arches), taken at the stages' keyframes with a margin of 0.4, in between linear in the stage (ours)
const HEAD_BOX = [[11, -0.94, -1.41, 2.12, 1.26], [13, -0.48, -1.33, 1.99, 1.53], [14, -0.16, -1.29, 2.03, 1.48], [16, -0.47, -1.31, 2.22, 1.68], [18, -0.81, -0.84, 1.19, 1.39], [20, -0.56, -0.78, 1.44, 1.5], [22, -0.56, -0.56, 1.48, 1.6], [24, -0.44, -0.57, 1.58, 1.57]];
function headBox(B) { // [x0, y0, x1, y1] in millimetres in the body's frame
  let i = 0;
  while (i < HEAD_BOX.length - 2 && B.S >= HEAD_BOX[i + 1][0]) i++;
  const a = HEAD_BOX[i], b = HEAD_BOX[i + 1], t = clamp((B.S - a[0]) / (b[0] - a[0]), 0, 1), k = B.headR;
  return [B.head[0] + lerp(a[1], b[1], t) * k, B.head[1] + lerp(a[2], b[2], t) * k, B.head[0] + lerp(a[3], b[3], t) * k, B.head[1] + lerp(a[4], b[4], t) * k];
}
// a plate of the hand or foot as a box, in units of its radius, from its middle: the digits spread to the sides and up, the wrist runs down
const PLATE_BOX = { x: 0.85, up: 1.5, down: 1.2 };
function insets(B, port) {
  const hd = B.head, Rh = B.headR;
  const faceR = Rh * 1.25;
  const faceC = [hd[0] - (Rh * 1.05 + faceR * 1.1), hd[1] + 0.05 * Rh];
  const plateR = plateMm(B);
  const x = B.box[0] - 0.12 * B.glMm - (port ? 1.2 : 2.6) * plateR;
  const y0 = B.box[1] + plateR * 1.3;
  // hand and foot side by side on every screen (a phone is wide enough for the pair, and tall for nothing else)
  return { headW: hd, faceC, faceR, handC: [x, y0], footC: [x - plateR * 3.0, y0], plateR, port };
}

// ---------------------------------------------------------------- the frames of the two close rungs (screen pixels, from the free area the shell passes)
// Rectangles A of the free area are taken by the words of the stage (desktop: the heading line and, under it, the narrower block of rows at the top right; phone: the band along the top). A close rung's picture is sized to the free
// area and placed clear of A, within tx / ty (shares of the free size) of the free area's middle; the camera (span and centre) is then derived from where the
// subject has to stand on the screen, so the frame is right for any free area: with the Voices column on or off, the age block open or closed, at any size.
function placeBox(f, As, w, h, tx, ty, m = 4) {
  const xl = f.x0 + m + w / 2, xr = f.x1 - m - w / 2, yt = f.y0 + m + h / 2, yb = f.y1 - m - h / 2;
  if (xl > xr || yt > yb) return null;
  const clear = (cx, cy) => As.every((A) => cx + w / 2 <= A.x0 - 8 || cy - h / 2 >= A.y1 + 8 || cx - w / 2 >= A.x1 || cy + h / 2 <= A.y0);
  const xs = [f.cx, ...As.map((A) => A.x0 - 12 - w / 2)], ys = [f.cy, ...As.map((A) => A.y1 + 12 + h / 2)];
  let best = null, bd = 1e9;
  for (const x of xs) for (const y of ys) {
    const cx = clamp(x, xl, xr), cy = clamp(y, yt, yb);
    if (Math.abs(cx - f.cx) > tx * f.w || Math.abs(cy - f.cy) > ty * f.h || !clear(cx, cy)) continue;
    const d = Math.hypot((cx - f.cx) / f.w, (cy - f.cy) / f.h);
    if (d < bd) { bd = d; best = { cx, cy }; }
  }
  return best;
}
// the largest size s (down from sMax) for which a w(s) by h(s) box can be placed; null if none
function fitBox(f, As, sMax, size, tx, ty) {
  for (let s = sMax, i = 0; i < 90 && s > sMax * 0.05; i++, s *= 0.97) { const { w, h } = size(s); const p = placeBox(f, As, w, h, tx, ty); if (p) return { s, ...p, w, h }; }
  return null;
}

const SCENE = {
  id: 'c10',
  chapter: 10,
  title: tr('Becoming a body'),
  blurb: tr('from the first form to limbs, face and the first movements (weeks 4 to 8)'),
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: tr('Back to day 28 to follow the body from its first form. Drag the line below.'),
  thresholdText: tr('The body is a body now: a face, hands, feet. The way on goes to the long months in the womb.'),

  clocks: [
    { id: 'weeks', label: tr('The weeks'), rate: 6720, sentence: tr('One second here is nearly two hours there. The thirty days pass in about six and a half minutes.') },
    { id: 'days', label: tr('The days'), rate: 28800, sentence: tr('One second here is eight hours there. A day passes in three seconds.') },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. A small bend of the body takes about a second.') },
  ],
  defaultClock: 'weeks',

  rungs: [
    // the spans follow the child as it grows (the scene sets them each frame; the scale bar follows too)
    { id: 'whole', label: tr('The whole child'), x: 0, y: 0, span: 300, follow: 1, spanUm: 30000 },
    { id: 'body', label: tr('The body'), x: 0, y: 0, span: 120, follow: 1, spanUm: 12000 },
    { id: 'face', label: tr('The face, side and front'), x: 0, y: 0, span: 60, follow: 1, spanUm: null },
    { id: 'hand', label: tr('The hand and foot'), x: 0, y: 0, span: 40, follow: 1, spanUm: null },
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
    tr('the shape of the body between the traced stages (11, 13, 15, 17, 19, 21 and 22 are blends of the traced neighbors; 19 and 22 follow the written descriptions); the outline and creases of stages 12, 14, 16, 18, 20 and 23 are traced from 3D surface models of single preserved specimens, so they show those children and not an average, and their proportions are approximate (the longest chord is set to the stage\'s mean greatest length)'),
    tr('where the nose, mouth, ear surface, arm and leg bases and the cord stump sit inside the traced outline: read by eye from renderings of the same models. The place and size of the eye, inner ear, brain and spinal cord, heart, liver, lungs, stomach, gut and middle kidney are measured on 3D reconstructions of preserved specimens (de Bakker et al. 2016) and fitted to the outline by the specimens\' side-view silhouettes, with some error (the fit is stated on the cards); for stages without an atlas specimen (14, 19, 22) they are blended between the stages either side. The shape, size and color of the eye cup, lens, lids, ear hillocks and auricle, nose pits, arch ridges, jaw processes, the heart\'s two chambers, the liver, the lungs, the stomach, the genital tubercle, the nipples and the marks of the first bone are drawn by us'),
    tr('the brain: its middle line, width and share of lumen are measured; the borders between forebrain, midbrain and hindbrain along it, the hemispheres\' lobes and how they grow back, the pinches between the parts, the hatching of the thin roof of the fourth ventricle, the plate of the cerebellum, the optic stalk and the fading of the brain as the skin thickens are ours, after the written descriptions; the number of lumen and wall is the specimens\', the look is ours'),
    tr('in the atlas, the specimens are preserved: the brain, heart and gut are shown filled out as in life; no correction for fixation is applied to their size'),
    tr('the living form: the traced surfaces are of fixed specimens in the posture they were fixed in; the picture keeps that posture (posture in life is not drawn from any source here), closes the stage 12 outline over the gap left at its throat, continues the cut stump of the cord as a cord to the placenta, and draws the brain, the heart chambers, the amnion, the yolk sac and the sac as fluid-filled, whole spaces; no correction for shrinkage by fixing is applied because none is given, so the body is drawn at the specimens\' size, not at the larger living crown-to-rump size shown in words'),
    tr('the cord, stage by stage: its width (taken from the stump of each traced model at stages 14 to 20; broad at 11 to 13 and widening again from 21, ours, and always thinner than the first measured size at 13 weeks from the last period), its length (whatever the child\'s place in the sac gives; no length is held for these weeks), its path, slack, meander and the number of turns of its twist (none while it is a stalk, about three at the end), where the root slides from the tail end to the ring between stages 12.6 and 14, the flare of the skin at the ring and of the cord into the plate, and how the covering is drawn: one tube with a rim in paint and the amnion\'s dotted line on it, which starts where the traced stump still has about the cord\'s width and covers the rest of the stump (the rough edges of the traced stump are not shown)'),
    tr('the strands in the cord: how they lie and wind, their colors, the thin second vein fading between stages 14.5 and 18.5 (the books put its end from week 5 to the second month), the fine duct of the allantois drawn as a line until stage 15.6, how the strands gather at the insertion, the rim of the covering turning onto the plate and running along it, and the first vessels of the plate; all of these are drawn as thin brush lines, not as dotted pencil, so that the eye can follow them'),
    tr('the number of somite marks (32) and where each sits; how fast they smooth over from the head end (the order is from the books)'),
    tr('the front view of the face and the plates of hand and foot: the curves, the sizes (enlarged), the order in which the digits come free within each stage, the positions of the pads, and the difference between hand and foot beyond "about one stage behind"'),
    tr('the days a stage starts at (read from the lower end of its range; stages 11 and 12 get one day each because their ranges overlap), the 1987 days beside them, and the line of lengths drawn between the stage means'),
    tr('where the body lies in the sac (toward the placenta side, held by a short stalk: about half of the free room, ours), the shape of the sac wall (only its width is measured), and the amnion: how wide a margin it leaves round the body at each stage (close at stage 11 to 13, wider after, never more than 2.4 millimeters), the curve that turns it into the cord\'s covering at the ring and runs on along the cord, and where it is pressed in by the yolk sac'),
    tr('the yolk sac and its stalk: where the sac lies (free in the space between the amnion and the outer sac, beside the cord\'s root on its upper side, as near the child as the room allows, and never touching the outer sac: the distance is drawn at 2.34 millimeters from stage 14 on, the smaller of the two means that were reported (3.95 in the other), with 0.8 millimeters at stage 11 growing to it, ours, and no less than 1 millimeter from stage 14 where the room is short; the room itself, the child lying nearer the placenta side, is ours); the width of the wide mouth at stages 11 to 13; the course of the thread, a gentle S longer than the straight distance (the distance measured on scans is not the stalk\'s length); at which place along the stalk the duct breaks, how its two ends look and how quickly they draw back between stages 15 and 16 (the sections give the stage, not the picture); the two thin vessels beside the duct and the vein left to the sac, which is drawn to the end of the chapter and thinning in its last stage (the sources say only that the vein is a free vessel at 9 to 10 weeks and that the circulation is over by about ten); the stalk drawn outside the cord at stage 15 and inside it at stage 16 as two specimens of one series show, and as one textbook has it elsewhere (the books differ); the sac\'s size by stage, by matching each stage to a week with the 1987 ages (a few days off the days on the strip); that it turns pear-shaped from stage 22 to 23 (a textbook photograph of week 10; the scan papers call a healthy sac round) and is drawn at its living size, not the small remnant of the preserved embryos; and its color'),
    tr('the villi: their number, length and branching, which side thins and which side thickens, and the days when that begins'),
    tr('the placenta side: its thickness and look; the gut in the cord: the size and length of the loop, its smooth hairpin at stage 17 and the gentle turn drawn from stage 20, the swelling of the cord round it, and the days it shows (the books put its start from the end of week 5 to week 7)'),
    tr('the movements: how they look, the timing of when the next one comes, which kind comes (no rate is measured before about the eighth week from the last period), and the slight sway of the figure'),
    tr('the heartbeat drawn as a small pulse at the heart: the picture of it (the rate is measured)'),
    tr('the length of the sac wall between weeks: it follows each week\'s median and blends for three days at the turn of a week'),
    tr('the speeds: six minutes for thirty days, a day in three seconds'),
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

      // the body of the day without the movement of the moment: the camera and the plates keep to it (kept for the day it was made for)
      b0(D) {
        const c = this._b0;
        if (c && c.D === D) return c.B;
        const B = bodyAt(Sof(D), null, glOf(D));
        this._b0 = { D, B };
        return B;
      },

      // the camera follows the child's growth: how much world each rung shows. Fitted to the free area (width and height), so that it is right on the first
      // frame, after a permalink and on a phone: updateRungs is called by the shell before every frame and after every seek.
      setSpans(e) {
        const D = this.D;
        const sac = livingAt(D, 'sac');
        const R = SCENE.rungs;
        const L = layoutOf(e ?? this.e);
        const f = (e ?? this.e).free;
        // the span that makes a box of wU by hU world units fit into the free area, whichever side is the narrower
        const fit2 = (wU, hU) => L.base / Math.min((0.94 * f.w) / Math.max(1, wU), (0.92 * Math.max(60, L.h)) / Math.max(1, hU));
        // widest rung: the whole child, sac with its villi (the thickest fringe, on the placenta side, reaches about 1.19 of the radius), amnion, yolk sac, cord, body
        R[0].span = Math.max(60, fit2(1.12 * sac * U, 1.12 * sac * U)); // (the villi's thickest fringe lies on the left, where there is room across; above and below the wall is the sac's own radius)
        R[0].spanUm = (R[0].span / U) * 1000;
        const B = this.b0(D);
        // body rung: the EMBRYO, centred, whole (crown to rump, limbs included) with a margin that keeps the root of the cord at the belly, the ring and the gut loop in view;
        // the yolk sac and the far cord run off (the whole-child rung shows them). The frame follows the traced outline's box by stage (bodyFrame).
        R[1].span = Math.max(20, L.base / this.bodyPlan(e ?? this.e, B).sc);
        R[1].spanUm = (R[1].span / U) * 1000;
        // the close rungs: the scale at which their picture (facePlan, handPlan) fills its place on the screen
        R[2].span = Math.max(3, L.base / this.facePlan(e ?? this.e, B).sc);
        R[3].span = Math.max(3, L.base / this.handPlan(e ?? this.e, B).sc);
      },

      // The body rung: the embryo's outline (as the figures give its box by stage) with a margin on every side that keeps the root of the cord at the belly, the ring and the gut
      // loop in view (bodyFrame), at the largest scale that fits the free area; placed in the middle of it, or, where the words of the stage would lie over its outline, as little
      // to the left or down as clears them. Returns the scale, the box's middle on the screen and its middle in the body's frame (millimetres).
      bodyPlan(e, B) {
        const f = e.free, L = layoutOf(e), A = this.wordsA(e), fr = bodyFrame(B, L.port);
        const sMax = Math.min((0.94 * f.w) / Math.max(1, fr.w * U), (0.92 * Math.max(60, L.h)) / Math.max(1, fr.h * U));
        const bw = B.box[2] - B.box[0] + 0.24 * B.glMm, bh = B.box[3] - B.box[1] + 0.24 * B.glMm; // the outline's box with a margin of 0.12 of the greatest length: what the words keep off
        const p = fitBox(f, A, sMax, (s) => ({ w: bw * U * s, h: bh * U * s }), 0.11, 0.11) ?? { s: sMax, cx: f.cx, cy: f.cy };
        return { sc: Math.max(p.s, 1e-3), px: p.cx, py: p.cy, cm: [fr.cx, fr.cy] };
      },

      // the rectangles of the free area the words of the stage take (screen pixels): on a wide screen the heading line, and under it the block of rows, which is narrower,
      // at the top right; as wide and as tall as the largest of the stages' (so that it does not jump from stage to stage), grown by the rows that come and go (the note
      // on the return to day 28, the touch); on a phone the band along the top
      wordsA(e) {
        const f = e.free, L = layoutOf(e);
        if (L.port) return [{ x0: -1e9, x1: 1e9, y0: -1e9, y1: L.top }];
        const key = Math.round(f.x1) + ',' + Math.round(f.y0);
        let c = this._wa;
        if (!c || c.key !== key) {
          c = this._wa = { key, w0: 0, wb: 0, h0: 0, h: 0 };
          for (const s of STAGES) { const R = this.wordRows(e, { D: s.d0, wk: gaWeek(s.d0), noTemp: true }); c.w0 = Math.max(c.w0, R.w0); c.wb = Math.max(c.wb, R.wb); c.h0 = Math.max(c.h0, R.h0); c.h = Math.max(c.h, R.h); }
        }
        const D = this.D, ta = clamp(1 - (this.life - this.touchedAt - 2) / 6, 0, 1), ba = D < 33 ? clamp((16 - this.life) / 3, 0, 1) : 0, k = Math.max(ta, ba);
        let ex = 0;
        if (k > 0.02) { const G = { D, wk: gaWeek(D) }; ex = Math.max(0, this.wordRows(e, G).h - this.wordRows(e, { ...G, noTemp: true }).h) * k; }
        const xr = f.x1 - 16 + 6;
        return [{ x0: xr - c.w0 - 12, x1: f.x1, y0: f.y0, y1: f.y0 + 8 + c.h0 }, { x0: xr - c.wb - 12, x1: f.x1, y0: f.y0, y1: f.y0 + 8 + c.h + ex + 4 }];
      },

      // The face rung: the side view of the head (the child's own head, at its true place) and the front view beside it, as one picture in the free area.
      // Wide screen: the head at the left, as large as the free area allows with room for its words, the front view in the space under the words of the stage
      // at the right; the pair stands about the middle. Phone: head above, front view below it, in the middle. Returns the head's and the face's circles on
      // the screen and the scale (pixels per world unit) that puts the head at its size.
      facePlan(e, B) {
        const f = e.free, L = layoutOf(e), A = this.wordsA(e).at(-1), m = 8, topLab = 22, hb = headBox(B), cm = [(hb[0] + hb[2]) / 2, (hb[1] + hb[3]) / 2];
        const ww = (hb[2] - hb[0]) * U, hh = (hb[3] - hb[1]) * U; // the head's box in world units
        let sc, a, b, hx, hy, rf, fx, fy;
        if (L.port) {
          const ll = 80, lr = 70, H = f.y1 - 22 - L.top;
          sc = Math.min((f.w - ll - lr - 8) / ww, ((H - topLab - 44) / 3.5) * 2 / hh);
          a = (ww * sc) / 2; b = (hh * sc) / 2; rf = Math.min(0.75 * b, 70);
          hx = f.cx; hy = L.top + topLab + b;
          fx = f.cx; fy = f.y1 - 22 - rf;
        } else {
          const ll = 80, lr = 70, botLab = 36;
          sc = Math.min((f.h - 2 * m - topLab - botLab) / hh, (A.x0 - 8 - lr - (f.x0 + m + ll)) / ww, (0.34 * f.h * 2) / Math.max(ww, hh));
          a = (ww * sc) / 2; b = (hh * sc) / 2;
          hx = f.x0 + m + ll + a; hy = f.y0 + m + topLab + b;
          // the front view takes the larger of two places: beside the head, left of the words of the stage; or under the words
          const x0F = hx + a + lr + 8, x1F = f.x1 - m, yTop = f.y0 + m + topLab, y1F = f.y1 - m - 22; // (the forces' legend stands along the bottom right)
          const rfL = Math.min(b, (A.x0 - 8 - x0F) / 2, (y1F - yTop) / 2), rfU = Math.min(b, (x1F - x0F) / 2, (y1F - (A.y1 + 14 + topLab)) / 2);
          const cL = (hx - a + x0F + 2 * clamp(rfL, 24, 400)) / 2; // the pair's middle across, beside the head: taken only where it keeps near the free area's middle
          if (rfL > rfU && cL > f.cx - 0.09 * f.w) { rf = clamp(rfL, 24, 400); fx = x0F + rf; fy = y1F - rf; }
          else { rf = clamp(rfU, 24, 400); fx = clamp((x0F + x1F) / 2, x0F + rf, x1F - rf); fy = y1F - rf; }
        }
        return { sc, a, b, hx, hy, rf, fx, fy, cm };
      },

      // The hand rung: the plate of the hand and the plate of the foot side by side, filling the free area clear of the words of the stage. Returns the middle
      // of the pair on the screen, the plate's radius in pixels and the scale.
      handPlan(e, B) {
        const f = e.free, A = this.wordsA(e), pm = plateMm(B), PB = PLATE_BOX;
        const size = (s) => ({ w: (3 + 2 * PB.x) * s + 24, h: Math.max(PB.up * s, s + 30) + PB.down * s });
        const p = fitBox(f, A, Math.min((0.96 * f.w - 24) / (3 + 2 * PB.x), (0.94 * f.h) / (PB.up + PB.down), 0.33 * Math.min(f.w, f.h)), size, 0.1, 0.1) ?? { s: 20, cx: f.cx, cy: f.cy, h: 80 };
        return { Rs: p.s, px: p.cx, py: p.cy - p.h / 2 + Math.max(PB.up * p.s, p.s + 30), sc: p.s / (pm * U) };
      },

      // where the subject of a rung stands on the screen now: its box {x0, y0, x1, y1} (the whole child: the sac; the body: its outline; the face: the head's
      // circle and the front view; the hand: the two plates). Used by the checks (tools/acts/c10-zoom.mjs).
      subjectBox(e, r) {
        const G = this.G(e), B = G.B, sc = e.view.scale, bx = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
        const add = (x, y) => { bx.x0 = Math.min(bx.x0, x); bx.y0 = Math.min(bx.y0, y); bx.x1 = Math.max(bx.x1, x); bx.y1 = Math.max(bx.y1, y); };
        const circ = (x, y, R) => { add(x - R, y - R); add(x + R, y + R); };
        if (r === 0) { const q = e.toScreen(0, 0); circ(q[0], q[1], G.R * sc); }
        else if (r === 1) for (const p of B.outline) { const q = e.toScreen(...G.W(p)); add(q[0], q[1]); }
        else if (r === 2) { const B0 = this.b0(G.D), hb = headBox(B0); for (const [x, y] of [[hb[0], hb[1]], [hb[2], hb[3]]]) add(...e.toScreen(...G.W([x, y]))); const P = this.facePlan(e, B0); circ(P.fx, P.fy, P.rf); }
        else for (const C of [G.handC, G.footC]) { const q = e.toScreen(C[0], C[1]), R = G.plateR * sc; add(q[0] - PLATE_BOX.x * R, q[1] - PLATE_BOX.up * R); add(q[0] + PLATE_BOX.x * R, q[1] + PLATE_BOX.down * R); }
        return bx;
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
        const amR = (0.55 * B.extMm / 1 + 3) * U; // where the body lies in the sac (the amnion's own bag is drawn close round it: figures-cord.js)
        const away = pa; // the body lies on the placenta side, held by its short stalk (placing ours)
        const off = Math.max(0, R - amR) * 0.55; // (the child lies towards the placenta side; the cord's length is whatever this gives, and the yolk sac's room)
        const ax = Math.cos(away) * off, ay = Math.sin(away) * off;
        // the body lies in the amnion, its belly towards the placenta side; a slow sway of ours
        const sway = e.reduced || e.still ? 0 : 0.015 * Math.sin(this.life * 0.5);
        const rot = (p) => { const c = Math.cos(sway), s = Math.sin(sway); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
        const W = (p) => { const q = rot(p); return [ax + q[0] * U, ay + q[1] * U]; };
        // the dent of the wall under a drag
        const dent = this.dent;
        const rWall = (a) => R - dent.depth * Math.exp(-Math.pow(wrapA(a - dent.a) / 0.5, 2));
        const lay = insets(this.b0(D), layoutOf(e).port);
        return { D, B, pose, sacMm, R, pa, thin, amR, ax, ay, W, rWall, S: B.S, wk: gaWeek(D), yolkMm: yolkAt(B.S), lay, faceC: W(lay.faceC), faceR: lay.faceR * U, handC: W(lay.handC), footC: W(lay.footC), plateR: lay.plateR * U };
      },

      focus() {
        const e = this.e, G = this.G(e), r = e.view.rungIndex, B = G.B;
        const L = layoutOf(e);
        const shift = (e.free.cy - L.cy) / (L.base / SCENE.rungs[r].span); // the picture sits in its place
        let c = [0, 0];
        if (r === 1) { // the embryo's box stands where bodyPlan puts it (unposed: the camera does not twitch with the movements)
          const B0 = this.b0(G.D), P = this.bodyPlan(e, B0), f = e.free;
          return { x: G.ax + P.cm[0] * U - (P.px - f.cx) / P.sc, y: G.ay + P.cm[1] * U - (P.py - f.cy) / P.sc };
        }
        if (r === 2) { // the head stands where facePlan puts it on the screen (the front view is drawn beside it at its own place there)
          const P = this.facePlan(e, this.b0(G.D)), hw = G.W(P.cm), f = e.free;
          return { x: hw[0] - (P.hx - f.cx) / P.sc, y: hw[1] - (P.hy - f.cy) / P.sc };
        }
        if (r === 3) { // the pair of plates stands where handPlan puts it
          const P = this.handPlan(e, this.b0(G.D)), f = e.free;
          return { x: (G.handC[0] + G.footC[0]) / 2 - (P.px - f.cx) / P.sc, y: (G.handC[1] + G.footC[1]) / 2 - (P.py - f.cy) / P.sc };
        }
        return { x: c[0], y: c[1] + shift };
      },

      // ------------------------------------------------------------ labels kept as pictures (a memo of pictures, not state)
      // The hand writes a label glyph by glyph, which is what costs in this chapter: the words of the stage, the strip's days, the legend. The hand re-seeds its
      // lines only when the boil index changes, so a label that stands at the same place from one frame to the next is the same picture in each of them. Such a label
      // is drawn once into a small picture of its own (device pixels, the very place it has on the canvas) and laid down again while its key stands; the key holds
      // everything the label draws from: its text and options, the seed, the boil index, the place in device pixels and the canvas's pixel ratio, so that a resize,
      // a zoom, a switch of the voices, a rung change or a stage step gives a new key and never a stale picture. A label seen for the first time is drawn directly
      // (a word that moves every frame, like the ones on the swaying body, never pays for a picture); the next boil's pictures are made ahead, a few a frame.
      lcache() { return this._lc || (this._lc = { ls: new Map(), seen: new Set(), fl: [], boil: -1, pi: 0, built: 0 }); },
      lkey(e, s, boil) { const o = s.o; return [s.text, o.size, o.align, o.alpha, o.color, o.angle, o.halo, o.key, e.seed, boil, s.D, s.X, s.Y].join('\u0001'); },
      chand(e, base) {
        const p = Object.create(base);
        p.label = (text, x, y, o) => this.clabel(e, base, text, x, y, o);
        return p;
      },
      clabel(e, base, text, x, y, o) {
        if (this.noLabelMemo || !o || !o.key || !text || o.scale !== undefined || o.angle) return base.label(text, x, y, o);
        const lc = this.lcache(), g = base.ctx, m = g.getTransform(), dpr = e.dpr || 1;
        const D = Math.hypot(m.a, m.b) / (Math.abs(Math.hypot(m.a, m.b) / dpr - 1) < 1e-6 ? 1 : e.view.scale); // the hand's scale: 1 in the screen, the view's in the world
        if (Math.abs(D - dpr) > 1e-6 || m.b !== 0 || m.c !== 0) return base.label(text, x, y, o);
        const s = { text, o, X: m.a * x + m.c * y + m.e, Y: m.b * x + m.d * y + m.f, D };
        const key = this.lkey(e, s, e.boil);
        let c = lc.ls.get(key);
        if (!c) {
          if (!lc.seen.has(key) || lc.built >= 12) { lc.seen.add(key); return base.label(text, x, y, o); }
          c = this.llabel(e, s, e.boil, key); lc.built++;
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
      lbegin(e) {
        const lc = this.lcache();
        lc.fl.length = 0; lc.built = 0;
        if (lc.boil !== e.boil) { lc.boil = e.boil; for (const [k, c] of lc.ls) if (c.boil < e.boil) lc.ls.delete(k); }
        if (lc.ls.size > 700) lc.ls.clear();
        if (lc.seen.size > 900) lc.seen.clear();
      },
      lahead(e) {
        if (e.still || e.reduced || this.noLabelMemo || !this._lc) return;
        const lc = this._lc, nb = e.boil + 1;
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

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const real = e.hand;
        this.lbegin(e);
        e.hand = this.chand(e, real); // the shell's strip draws with e.hand too, so its labels are kept as well
        try { this.drawNow(g, e); } finally { e.hand = real; this.lahead(e); }
      },

      drawNow(g, e) {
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
        // clipped to the free area: at the closer rungs the sac runs off and nothing of it is drawn over the strip, the age and size block or the header
        const fr = e.free, c0 = e.toWorld(fr.x0, fr.y0), c1 = e.toWorld(fr.x1, fr.y1);
        g.save();
        g.beginPath();
        g.rect(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.abs(c1[0] - c0[0]), Math.abs(c1[1] - c0[1]));
        g.clip();
        const per = drawLine(e, { R, pa, thin: G.thin, rWall: G.rWall, W: Wd, B, mode: wide + near > 0.5 ? 'full' : 'cord', D, S: B.S, yolkMm: G.yolkMm, U });
        g.restore();
        // a paper plate under the words of the stage where the sac's wall and villi run behind them
        const WR = this.wordRows(e, G);
        if (wide < 0.98) {
          e.screen((sg) => {
            // the plate follows the words: the heading line's width over its own line, the rows' narrower width over all of them (one path, so that the two overlap without doubling)
            const w = WR.w + 14, hgt = WR.h + 8, y0 = WR.y0 - 6;
            const parts = WR.align === 'right' && WR.rows.length > 1 ? [[WR.x - (WR.w0 + 14) + 8, y0, WR.w0 + 14, WR.h0 + 6], [WR.x - (WR.wb + 14) + 8, y0, WR.wb + 14, hgt]] : [[WR.align === 'right' ? WR.x - w + 8 : WR.x - 8, y0, w, hgt]];
            sg.save();
            sg.globalAlpha = 0.86 * (1 - wide);
            sg.fillStyle = PALETTE.paper;
            sg.beginPath();
            for (const [px, py, pw, ph] of parts) { if (sg.roundRect) sg.roundRect(px, py, pw, ph, 7); else sg.rect(px, py, pw, ph); }
            sg.fill();
            sg.restore();
          });
        }
        this._per = per; this._cord = per.cord; this._yolk = per.yolkP; this._gut = per.gutP;

        // ---- the body: traced outline of preserved specimens with what the sheet puts in it
        g.save(); // the body is clipped to the free area, so nothing runs into the strip or the controls
        g.beginPath();
        g.rect(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.abs(c1[0] - c0[0]), Math.abs(c1[1] - c0[1]));
        g.clip();
        const marks = drawBody(e, B, Wd, { U, near: clamp(0.2 + 0.8 * Math.max(near, faceL, handL)), pulse: beat });
        if (wide + near > 0.5) drawFront(e, per, { S: B.S });
        g.restore();
        this._marks = marks;
        { // the greatest length of the stage, measured on preserved specimens: a caliper in the pencil of measured things
          const ga = (wide + near) * 0.5;
          if (ga > 0.02) {
            // on the back of the body, away from the cord (which leaves on the belly side), so that nothing written lies across the cord
            // just outside the amnion's bag, where nothing else is drawn
            const bx = B.box, ymax = bx[3], x0 = bx[2] + 0.05 * B.glMm, p = Wd([x0, bx[1]]), q = Wd([x0, bx[3]]);
            let bagX = -1e9;
            for (const b of per.bag) bagX = Math.max(bagX, b[0]);
            const cx = Math.max(p[0], q[0], bagX) + inv(12);
            const pp = [cx, p[1]], qq = [cx, q[1]];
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
          const sp = e.toScreen(x, y), sx0 = sp[0] + dx, sy0 = sp[1] + dy, w = Math.max(text.length * 5.9, textWidth(text, 12)) + 6; // measured, never narrower than the estimate the labels were laid out with
          const align = o.align ?? (dx < 0 ? 'right' : dx > 0 ? 'left' : 'center');
          let x0 = align === 'right' ? sx0 - w : align === 'left' ? sx0 : sx0 - w / 2;
          // the words keep to the free area (which already leaves out the margin of the voices): a label that would run over its left
          // or right edge is moved in by a few pixels; one that would need more than 60 is not written, unless the caller turns it
          // (o.turn: written upwards beside its anchor instead)
          if (!portL) {
            const fl = e.free.x0 + 4, fr1 = e.free.x1 - 4, s = x0 < fl ? fl - x0 : x0 + w > fr1 ? fr1 - (x0 + w) : 0;
            if (o.vert || Math.abs(s) > 60 || (s && w > e.free.w - 8)) {
              if (!o.turn) return;
              const ty = sy0, th = w, rt = dx > 0; // written upwards beside its anchor, on the right of it when dx > 0
              if (rt ? sp[0] + dx + 16 > fr1 : sp[0] + dx - 14 < fl) return;
              if (ty - th / 2 < e.free.y0 + 4 || ty + th / 2 > e.free.y1 - 8) return;
              const box = rt ? [sp[0] + dx, ty - th / 2, sp[0] + dx + 16, ty + th / 2] : [sp[0] + dx - 16, ty - th / 2, sp[0] + dx, ty + th / 2];
              placed.push(box);
              return h.label(text, x + inv(rt ? dx + 8 : dx - 3), y + inv(dy), { size: 12, alpha: a, key: 'l.' + name, align: 'center', angle: -Math.PI / 2 });
            }
            x0 += s; dx += s;
          }
          const box = [x0, sy0 - LH, x0 + w, sy0 + 4];
          const hit = (qs) => { for (const q of qs) if (box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1]) return true; return false; };
          if (!o.force && (hit(placed) || (!o.cord && hit(obst)) || (o.body && hit(bodyBox)))) {
            // a label that would lie on another word or on the cord tries the other sides of its anchor (o.alts), else it is not written
            if (o.alts && !o.alt) for (const [ax, ay, al] of [[-dx, dy, dx < 0 ? 'left' : 'right'], [dx, dy - 18, align], [dx, dy + 18, align], [-dx, dy - 18, dx < 0 ? 'left' : 'right'], [-dx, dy + 18, dx < 0 ? 'left' : 'right']]) { if (put(name, text, x, y, ax, ay, a, { ...o, alt: true, align: al })) return true; }
            return false;
          }
          placed.push(box);
          label(text, x, y, dx, dy, { alpha: a, key: 'l.' + name, align });
          return true;
        };
        const bodyBox = []; // the body's box on the screen, a little shrunk: words that are not the body's own keep off it (o.body)
        const obst = []; // the cord's tube and the thread of the yolk stalk, as boxes on the screen: the words of the body keep off them
        const mk = this._marks, S0 = B.S;
        // the cord and its thread become boxes on the screen; words that are not the cord's own keep off them
        for (let i = 0; i < per.cord.length; i += 2) { const q = e.toScreen(per.cord[i][0], per.cord[i][1]), r = per.hw[i] * sc + 3; obst.push([q[0] - r, q[1] - r, q[0] + r, q[1] + r]); }
        for (const q0 of per.yolk.thread) { const q = e.toScreen(q0[0], q0[1]); obst.push([q[0] - 3, q[1] - 6, q[0] + 3, q[1] + 6]); }
        { const q = e.toScreen(per.yolk.c[0], per.yolk.c[1]), r = per.yolk.r * sc + 2; obst.push([q[0] - r, q[1] - r, q[0] + r, q[1] + r]); }
        { const bb = B.box, c1 = e.toScreen(...Wd([bb[0], bb[1]])), c2 = e.toScreen(...Wd([bb[2], bb[3]])), ix = 0.14 * Math.abs(c2[0] - c1[0]), iy = 0.14 * Math.abs(c2[1] - c1[1]); bodyBox.push([Math.min(c1[0], c2[0]) + ix, Math.min(c1[1], c2[1]) + iy, Math.max(c1[0], c2[0]) - ix, Math.max(c1[1], c2[1]) - iy]); }
        let inset = null; // (decided after the words of the near rung, below)
        if (wide > 0.02) {
          const sx = Math.cos(pa + 2.5) * R, sy = Math.sin(pa + 2.5) * R;
          put('sac', tr('the outer sac (chorion)'), sx, sy, -8, -8, 0.9 * wide, { align: 'right' });
          { // the vesicle's name on the side away from its thread (the thread arrives from the cord's side)
            const Y0 = per.yolk, up = Y0.c[1] < Y0.X0[1];
            put('yolk', tr('the yolk sac'), this._yolk[0], this._yolk[1], 0, up ? -(this._yolk[2] * sc + 8) : this._yolk[2] * sc + 16, 0.9 * wide, { align: 'center', cord: true });
          }
          if (!portL) { // the amnion: the bag's point farthest towards the upper left, or towards the next direction round where that place is taken
            const Yv = per.yolk, clearOfYolk = (q) => Math.hypot(q[0] - Yv.c[0], q[1] - Yv.c[1]) > Yv.r + 0.25 * U + 5 / Math.max(sc, 1e-3); // not where the vesicle presses the bag in
            for (const aa of [-2.45, -2.0, -1.57, -1.1, -0.7]) {
              const ux = Math.cos(aa), uy = Math.sin(aa);
              let bp = per.bag[0];
              for (const q of per.bag) if (clearOfYolk(q) && (q[0] - per.bagC[0]) * ux + (q[1] - per.bagC[1]) * uy > (bp[0] - per.bagC[0]) * ux + (bp[1] - per.bagC[1]) * uy) bp = q;
              if (put('amn', tr('the amnion'), bp[0], bp[1], 6, -6, 0.9 * wide, { align: 'left', body: true, alts: true })) break;
            }
          }
          if (!portL) { const ci = Math.round((per.cord.length - 1) * 0.6); put('cord', B.S < 13.4 ? tr('the connecting stalk') : tr('the cord'), per.cord[ci][0], per.cord[ci][1], 0, per.hw[ci] * sc + 14, 0.9 * wide, { align: 'center', cord: true }); }
          if (!portL && per.ins) put('ins', tr('the cord ends in the placenta side'), per.ins.p[0], per.ins.p[1], -10, 22, 0.8 * wide, { align: 'right', cord: true });
          if (!portL) put('plac', tr('the placenta side'), Math.cos(pa) * (R + R * 0.09), Math.sin(pa) * (R + R * 0.09), -14, -6, 0.9 * wide, { align: 'right' });
        }
        // the greatest length, one decimal; on a phone it sits at the foot of the picture, not beside the bracket
        this._glText = tr('{n} mm', { n: f1(STAGES[stageIndex(D)].gl) });
        if (this._gl && (wide + near) > 0.02 && !portL) put('gl', tr('greatest length {gl}, preserved specimens', { gl: this._glText }), this._gl[0], this._gl[1], 10, 0, 0.85 * (wide + near) * 0.5, { align: 'left', force: true, turn: true, vert: true });
        if (near > 0.02) {
          const m = mk, S = S0, a0 = 0.85 * near;
          const lim = (S > 12.6);
          // the cord and its thread become boxes on the screen; the cord's own words come first (so they get their places), on the side of the cord away
          // from the yolk stalk (the vesicle lies above it, so they lie below) and clear of it, stepping out until they are; then the words of the body, which
          // keep off the same boxes
          const ys = per.yolk.c[1] < per.yolk.X0[1] ? 1 : -1;
          const beside = (name, text, p, hwPx, side, o = {}) => { for (const pad of [10, 20, 32]) if (put(name, text, p[0], p[1], o.dx ?? 0, side > 0 ? hwPx + pad + 5 : -(hwPx + pad), a0, { align: 'center', ...o })) return true; return false; };
          if (per.cw * sc > 3) {
            const nrs = per.rt.wst > 0.02 && per.f >= 0.999 ? per.ringW : per.tipW;
            const gl = this._gut && S > 17.4; // with the loop of gut in the root, the ring's name goes on the other side of the cord, written from the ring over the belly
            if (S >= 13.6) beside('ring', tr('the umbilical ring'), nrs, per.hw[0] * sc, gl ? -ys : ys, gl ? { dx: 6, align: 'left' } : {});
            if (gl) beside('gut', tr('the gut, in the cord'), this._gut, per.hw[per.idxAt(per.lenG * 0.5)] * sc, ys);
            const vtext = S < 14.5 ? tr('vessels in the stalk') : S < 18.5 ? tr('arteries and veins in the cord') : tr('two arteries, one vein');
            // the vessels' name sits on the cord where there is room for it on the picture: from the usual place back towards the root
            vloop: for (const pad of [10, 20, 32]) for (const side of [ys, -ys]) for (let fr = S < 18 ? 0.5 : 0.62; fr > 0.12; fr -= 0.06) {
              const vi = Math.round((per.cord.length - 1) * fr), q = e.toScreen(per.cord[vi][0], per.cord[vi][1]);
              if (q[0] - e.free.x0 < Math.max(vtext.length * 5.9, textWidth(vtext, 12)) / 2 - 36) continue;
              if (put('ves', vtext, per.cord[vi][0], per.cord[vi][1], 0, side > 0 ? per.hw[vi] * sc + pad + 5 : -(per.hw[vi] * sc + pad), a0, { align: 'center' })) break vloop;
            }
            // the sac named above it (or below), keeping off the cord, the body and the other words; while the duct is breaking, the stalk gets its own word beside the thread (corpus note 55, section C)
            const yc = per.yolk.c, yp = this._yolk[2] * sc;
            if (S >= 11) for (const [dx, dy] of [[-yp, -(yp + 10)], [-yp, yp + 17], [-yp, -(yp + 24)]]) if (put('ystalk', tr('the yolk sac'), yc[0], yc[1], dx, dy, a0 * 0.9, { align: 'left', body: true })) break;
            if (S >= 15.1 && S < 16.3) { const tm = per.yolk.thread[Math.floor(per.yolk.thread.length * 0.5)]; for (const [dx, dy] of [[-4, 24], [-4, -22], [-60, 30]]) if (put('ybreak', tr('the stalk breaks'), tm[0], tm[1], dx, dy, a0 * 0.9, { align: 'left', body: true })) break; }
          }
          put('heart', tr('the heart'), m.heart[0], m.heart[1], -16, 0, a0, { alts: true });
          put('liver', tr('the liver'), m.liver[0], m.liver[1], -16, 6, a0 * smoothstep(12.8, 13.6, S), { alts: true });
          if (lim) put('arm', S > 14.8 ? tr('the arm') : tr('the arm bud'), m.arm[0], m.arm[1], 14, -6, a0);
          if (lim && S > 15.4) put('hand', tr('the hand'), m.hand[0], m.hand[1], -14, 14, a0 * smoothstep(15, 16, S));
          if (S > 13) put('leg', S > 15.4 ? tr('the leg') : tr('the leg bud'), m.leg[0], m.leg[1], 14, 8, a0, { alts: true });
          if (S > 16.4) put('foot', tr('the foot'), m.foot[0], m.foot[1], -14, 14, a0 * smoothstep(16, 17, S), { alts: true });
          if (m.somites) put('som', tr('the somites'), m.somites[0], m.somites[1], 16, 0, a0 * (1 - smoothstep(14.4, 15.8, S)));
          if (m.tailA > 0.3 && S < 19.5) put('tail', tr('the tail'), m.tail[0], m.tail[1], 14, 14, a0 * m.tailA);
          if (m.ridge) put('ridge', tr('mesonephric ridge'), m.ridge[0], m.ridge[1], 14, 8, a0 * (1 - smoothstep(18.2, 19.6, S)));
          if (m.genital && S > 15.4) put('gen', tr('genital tubercle'), m.genital[0], m.genital[1], -14, 8, a0, { alts: true });
          if (m.elbow && S > 18.4) put('elb', tr('elbow'), m.elbow[0], m.elbow[1], 12, -10, a0);
        }
        // the place where the cord meets the wall, as a small enlarged inset, when the closer rung has it out of the picture (ours: the shape is drawn after the books' descriptions);
        // it stands in the first of a few places on the left of the free area that keeps clear of the cord, the yolk sac and the body, and the words keep off it
        if (near * insetOn(B.S) > 0.3 && per.ins) {
          const ip = e.toScreen(per.ins.p[0], per.ins.p[1]), fi = e.free;
          if (ip[0] < fi.x0 + 14 || ip[1] < fi.y0 + 4 || ip[1] > fi.y1 - 8) {
            const rho = portL ? 46 : 66, cands = portL ? [[fi.x0 + rho + 8, fi.y1 - rho - 44], [fi.x0 + rho + 8, fi.y0 + 120]] : [[fi.x0 + rho + 12, fi.y0 + rho + 12], [fi.x0 + rho + 12, fi.cy - 10], [fi.x0 + rho + 12, fi.y1 - rho - 70], [fi.x0 + rho + 12, fi.y1 - rho - 46]];
            const clear = ([x, y]) => { const lb = [x - rho, y + rho, x + rho + 70, y + rho + 34]; for (const b of obst.concat(bodyBox, placed)) { const dx = Math.max(b[0] - x, 0, x - b[2]), dy = Math.max(b[1] - y, 0, y - b[3]); if (dx * dx + dy * dy < (rho + 6) * (rho + 6)) return false; if (b[0] < lb[2] && b[2] > lb[0] && b[1] < lb[3] && b[3] > lb[1]) return false; } return true; };
            const at = cands.find(clear); // (with no clear place the inset is not drawn: the whole-child picture shows the insertion)
            if (at) { inset = { at, rho, a: near * insetOn(B.S) }; placed.push([at[0] - rho - 4, at[1] - rho - 4, at[0] + rho + 4, at[1] + rho + 36]); }
          }
        }
        if (faceL > 0.02) {
          const m = mk, S = S0, a0 = 0.85 * faceL;
          { const FP = this.facePlan(e, this.b0(D)); placed.push([FP.fx - FP.rf - 4, FP.fy - FP.rf - 22, FP.fx + FP.rf + 4, FP.fy + FP.rf + 4]); } // the front view (drawn below, in screen pixels) is kept clear of by the words
          put('eye', tr('the eye'), m.eye[0], m.eye[1], 16, -14, a0);
          put('mouth', tr('the mouth'), m.mouth[0], m.mouth[1], -16, 16, a0);
          if (m.nose) put('nose', S < 14.8 ? tr('smell placode') : 'nostril', m.nose[0], m.nose[1], -16, -10, a0);
          put('ear', S < 13.6 ? tr('ear pit and vesicle') : S < 18.5 ? tr('ear hillocks') : tr('the ear'), m.ear[0], m.ear[1], 16, -12, a0);
          if (m.tel) put('tel', S < 14.2 ? tr('forebrain') : tr('cerebral hemisphere'), (m.hemi ?? m.tel)[0], (m.hemi ?? m.tel)[1], -14, -14, a0);
          if (m.mid) put('mid', tr('midbrain'), m.mid[0], m.mid[1], 14, -16, a0);
          if (m.hind) put('hind', tr('hindbrain'), m.hind[0], m.hind[1], 16, -4, a0);
          if (m.cord && S > 13) put('cord', tr('spinal cord'), m.cord[0], m.cord[1], 14, 0, a0);
          if (m.innerEar && S > 16) put('iear', tr('inner ear'), m.innerEar[0], m.innerEar[1], 14, 10, a0 * 0.9);
          if (m.roof) put('roof', tr('thin roof of the 4th ventricle'), m.roof[0], m.roof[1], 18, -16, a0);
          if (m.arches && S < 17.8) put('arch', tr('the arches'), m.arches[0], m.arches[1], -14, 14, a0 * (1 - smoothstep(16.4, 17.8, S)));
          if (m.sinus && S < 16.4) put('sinus', tr('cervical sinus'), m.sinus[0], m.sinus[1], 16, 14, a0);
          if (m.jaws && S < 17) put('jaws', tr('upper and lower jaw processes'), m.jaws[0], m.jaws[1], -14, 34, a0 * (1 - smoothstep(15.6, 17, S)));
          if (m.bone && S > 19) put('bone', tr('first bone (jaw)'), m.bone[0], m.bone[1], -12, 30, a0);
          if (m.nipple && S > 18.2) put('nip', tr('nipple'), m.nipple[0], m.nipple[1], -12, 12, a0);
        }
        if (handL > 0.02 && this._pl) {
          const word = (S) => (S < 14.8 ? tr('arm bud: paddle') : S < 16.8 ? tr('hand plate') : S < 17.8 ? tr('finger rays') : S < 22 ? tr('notches between the rays') : tr('free fingers'));
          const fword = (S) => (S < 15.4 ? tr('leg bud') : S < 17.4 ? tr('foot plate') : S < 20.4 ? tr('toe rays, no notches yet') : S < 22.4 ? tr('notches between the toes') : tr('toes free'));
          // each name over its plate, centred; where it would run past the screen's edge or into the other plate's name, in more lines (upward)
          const hx = e.toScreen(G.handC[0], G.handC[1])[0], fx = e.toScreen(G.footC[0], G.footC[1])[0];
          const tH = tr('the hand: {part}', { part: word(B.S) }), tF = tr('the foot: {part}', { part: fword(B.S) }), dist = Math.abs(hx - fx);
          const apart = (textWidth(tH, 12) + textWidth(tF, 12)) / 2 + 10 <= dist; // the two fit side by side as they are
          const over = (name, text, C, cx) => {
            const room = Math.min(apart ? Infinity : dist - 14, 2 * (Math.min(cx - e.free.x0, e.free.x1 - cx) - 6));
            const ls = textWidth(text, 12) > room ? wrapText(text, room, 12) : [text];
            ls.forEach((t, j) => put(j ? name + j : name, t, C[0], C[1], 0, -G.plateR * sc * 1.0 - 14 - (ls.length - 1 - j) * 14, 0.9 * handL, { align: 'center', force: true }));
          };
          over('hand2', tH, G.handC, hx);
          over('foot2', tF, G.footC, fx);
        }

        // ---- the place where the cord meets the wall: drawn here (the inset, decided above, was kept clear of by the words)
        if (inset) this.drawInsertionInset(e, inset.a, inset.at, inset.rho);

        // ---- the face from the front: in free paper beside the child, joined to the head by a thin line (screen pixels)
        this._ff = null; this._ffBox = null;
        if (faceL > 0.15) {
          e.screen(() => {
            const FP = this.facePlan(e, this.b0(D)), Rpx = FP.rf, c = [FP.fx, FP.fy]; // the front view's place and size come from the same plan as the camera
            const hs = e.toScreen(...Wd(FP.cm));
            { // the leader: from the edge of the front view to the edge of the head's box, along the line between their middles
              const dx = hs[0] - c[0], dy = hs[1] - c[1], dl = Math.max(1, Math.hypot(dx, dy)), ux = dx / dl, uy = dy / dl, tb = 0.9 * Math.min(FP.a / Math.max(1e-6, Math.abs(ux)), FP.b / Math.max(1e-6, Math.abs(uy)));
              h.stroke([[c[0] + ux * Rpx * 0.97, c[1] + uy * Rpx * 0.97], [hs[0] - ux * tb, hs[1] - uy * tb]], { key: 'ff.lead', standing: 'specimen', tag: false, weight: 0.7, alpha: 0.5 * faceL, smooth: false });
            }
            const ff = drawFaceFront(e, c, Rpx, B.S, 'ff');
            h.label(tr('from the front'), c[0], c[1] - Rpx * 1.12 - 6, { key: 'l.front', size: 12, align: 'center', alpha: 0.85 * faceL });
            this._ff = ff; this._ffBox = { c, R: Rpx };
          });
        }

        // ---- words at the top left (stage, what is new, movement, touch), in screen pixels
        e.screen(() => {
          const f = e.free;
          if (layoutOf(e).port && this._glText && (wide + near) > 0.02) h.label(tr('in life {crl} mm crown to rump; specimens {gl}', { crl: fmtNum(WEEKS[G.wk].crl), gl: this._glText }), f.x1 - 8, f.y1 - 4, { key: 'l.glp', size: 11, align: 'right', alpha: 0.8 * clamp((wide + near) * 0.5 + 0.3) });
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

      // A small enlarged picture of where the cord meets the placenta side, in screen pixels: the chorion's wall with its villi and the plate, the cord opening into the plate like a
      // trumpet, its two arteries and vein fanning out in the plate, the amnion's line turning onto it. It is a drawing after the books (Sadler figs 8.1 and 8.9; Larsen), not to
      // scale and not of one stage; it stands where the cord's end has run out of the closer picture.
      drawInsertionInset(e, near, at, rho) {
        const h = e.hand, cx = at[0], cy = at[1];
        e.screen((g) => {
          const A = clamp(near * 1.4 - 0.2), wallX = (y) => cx - 0.5 * rho - 0.26 * rho * Math.pow((y - cy) / rho, 2);
          g.save();
          g.globalAlpha = 0.97 * A;
          g.beginPath(); g.arc(cx, cy, rho, 0, TAU); g.fillStyle = PALETTE.paper; g.fill();
          g.clip();
          const ys = []; for (let i = 0; i <= 16; i++) ys.push(cy - rho + (2 * rho * i) / 16);
          // the plate and the wall
          g.beginPath(); ys.forEach((y, i) => (i ? g.lineTo(wallX(y), y) : g.moveTo(wallX(y), y))); for (let i = ys.length - 1; i >= 0; i--) g.lineTo(wallX(ys[i]) - 0.22 * rho, ys[i]); g.closePath();
          g.fillStyle = PALETTE.rose; g.globalAlpha = 0.34 * A; g.fill(); g.globalAlpha = 0.97 * A;
          g.strokeStyle = PALETTE.graphite; g.lineCap = 'round';
          g.lineWidth = 1.2; g.beginPath(); ys.forEach((y, i) => (i ? g.lineTo(wallX(y), y) : g.moveTo(wallX(y), y))); g.stroke();
          g.lineWidth = 0.8; g.globalAlpha = 0.55 * A; g.beginPath();
          for (let i = 1; i < ys.length - 1; i++) { const y = ys[i], x = wallX(y) - 0.22 * rho; g.moveTo(x, y); g.lineTo(x - 0.2 * rho, y + (i % 2 ? 6 : -6)); g.moveTo(x - 0.1 * rho, y + (i % 2 ? 3 : -3)); g.lineTo(x - 0.26 * rho, y + (i % 2 ? -4 : 4)); }
          g.stroke(); g.globalAlpha = 0.97 * A;
          // the cord, opening into the plate
          const w0 = 0.12 * rho, w1 = 0.3 * rho, xr = cx + rho, xw = wallX(cy);
          const top = [], bot = [];
          for (let i = 0; i <= 14; i++) { const u = i / 14, x = xr + (xw - xr) * u, y0 = cy - 0.16 * rho * (1 - u), w = w0 + (w1 - w0) * Math.pow(u, 3); top.push([x, y0 - w]); bot.push([x, y0 + w]); }
          g.beginPath(); top.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); for (let i = bot.length - 1; i >= 0; i--) g.lineTo(bot[i][0], bot[i][1]); g.closePath();
          g.fillStyle = PALETTE.cream; g.fill();
          for (const rim of [top, bot]) { g.beginPath(); rim.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.strokeStyle = PALETTE.graphite; g.lineWidth = 2.6; g.globalAlpha = 0.5 * A; g.stroke(); g.strokeStyle = PALETTE.clay; g.lineWidth = 1.5; g.globalAlpha = 0.95 * A; g.stroke(); }
          // the vessels: two arteries and the vein run in the cord and fan out along the plate
          for (const [off, col, fan, lw] of [[-0.05, PALETTE.brick, -1, 1.4], [0.05, PALETTE.brick, 1, 1.4], [0, PALETTE.dusk, 0.35, 1.7]]) {
            g.beginPath();
            for (let i = 0; i <= 14; i++) { const u = i / 14, x = xr + (xw - xr) * u, y = cy - 0.16 * rho * (1 - u) + off * rho * (1 - 0.6 * u); i ? g.lineTo(x, y) : g.moveTo(x, y); }
            for (let j = 1; j <= 8; j++) { const y = cy + fan * 0.1 * rho * j; g.lineTo(wallX(y) - 0.04 * rho * j, y); }
            g.strokeStyle = col; g.lineWidth = lw; g.globalAlpha = 0.9 * A; g.stroke();
          }
          g.restore();
          g.save(); g.globalAlpha = A; g.beginPath(); g.arc(cx, cy, rho, 0, TAU); g.strokeStyle = PALETTE.graphite; g.lineWidth = 1; g.globalAlpha = 0.55 * A; g.stroke(); g.restore();
          h.stroke(top.slice(5), { key: 'ins.amn', standing: 'invented', tag: false, weight: 1, alpha: 0.9 * A, smooth: false });
          h.label(tr('where the cord meets'), cx - rho, cy + rho + 15, { key: 'l.insin', size: 11.5, align: 'left', alpha: 0.85 * A });
          h.label(tr('the placenta side (enlarged)'), cx - rho, cy + rho + 28, { key: 'l.insin2', size: 11.5, align: 'left', alpha: 0.85 * A });
        });
      },

      // the words of the stage at the top (right on a wide screen, left on a phone): rows and the box they fill, screen pixels
      wordRows(e, G) {
        const f = e.free, D = G.D, st = STAGES[stageIndex(D)];
        const L = layoutOf(e), port = L.port;
        const maxc = port ? 46 : 38;
        const ta = G.noTemp ? 0 : clamp(1 - (this.life - this.touchedAt - 2) / 6, 0, 1); // (noTemp: the rows that come and go are left out, for the frames of the close rungs)
        const rows = port ? [] : [{ t: tr('Stage {n} · {range} days after fertilization (2010 table)', { n: st.n, range: rangeTxt(st) }), size: 14, gap: 4 }, { t: tr('the 1987 table says day {d}', { d: fmtNum(st.d87) }), size: 12, c: '#6f675c' }];
        const backWords = tr('This chapter goes back to day 28 to follow the body from its first form; the last one ended near day 35.');
        const touchWords = tr('Your touch dents the sac. Nothing inside answers: no answer to a touch is measured at this age.');
        if (port) {
          if (ta > 0.02) { for (const ln of wrap(touchWords, maxc)) rows.push({ t: ln, size: 12.5, a: ta }); }
          else for (const ln of wrap(this.life < 14 && D < 33 ? backWords : tr('New: {what}', { what: st.what }), maxc)) rows.push({ t: ln, size: 12.5 });
        } else {
          for (const ln of wrap(tr('New: {what}', { what: st.what }), maxc)) rows.push({ t: ln, size: 12.5 });
          for (const [i, ln] of wrap(tr('In life, {crl} mm crown to rump (ultrasound, {wk} weeks from the last period); preserved specimens of this stage: {gl} mm greatest length.', { crl: fmtNum(WEEKS[G.wk].crl), wk: G.wk, gl: f1(st.gl) }), maxc, 12).entries()) rows.push({ t: ln, size: 12, gap: i ? 0 : 6, c: '#6f675c' });
          if (!G.noTemp && this.life < 16 && D < 33) for (const [i, ln] of wrap(backWords, maxc).entries()) rows.push({ t: ln, size: 12.5, gap: i ? 0 : 6, c: '#6f675c', a: clamp((16 - this.life) / 3, 0, 1) });
          if (D >= D_BEND) for (const [i, ln] of wrap(this.moveLine(D), maxc).entries()) rows.push({ t: ln, size: 12.5, gap: i ? 0 : 6 });
          if (ta > 0.02) for (const [i, ln] of wrap(touchWords, maxc).entries()) rows.push({ t: ln, size: 12.5, gap: i ? 0 : 6, a: ta, c: '#6f675c' });
        }
        const y0 = port ? f.y0 + 2 : f.y0 + 8, x = port ? f.x0 + 12 : f.x1 - 16;
        let hgt = 0, wmax = 0, wbody = 0;
        for (const [i, r] of rows.entries()) { hgt += (r.gap ?? 0) + 16; wmax = Math.max(wmax, rowW(r)); if (i) wbody = Math.max(wbody, rowW(r)); }
        const h0 = rows.length ? (rows[0].gap ?? 0) + 16 : 0; // the heading line is the widest; the rows under it are narrower (w0, wb: their widths, h0: the heading's height)
        return { rows, x, y0, align: port ? 'left' : 'right', w: wmax, h: hgt + 6, w0: rows.length ? rowW(rows[0]) : 0, wb: wbody, h0 };
      },

      moveLine(D) {
        if (D >= D_ARM) return tr('It also moves an arm alone, or turns its head.');
        if (D >= D_STARTLE) return tr('It also startles, and moves as a whole.');
        return tr('From day 37 it bends by itself, head or rump, for about a second.');
      },

      drawStrip(e, G) {
        const v = e.view;
        const L = layoutOf(e);
        const port = L.port;
        const D = G.D;
        const y = L.stripY;
        const sx0 = e.width * (port ? 0.07 : 0.06), sx1 = e.width * (port ? 0.93 : 0.94);
        const ticks = (port ? STRIP_TICKS.filter((t) => t.label !== '12') : STRIP_TICKS).map((t) => ({ ...t }));
        // the words over the line (the movements) keep a measured gap; where a longer language would make two touch, the later is left out
        thinLabels(ticks.filter((t) => t.up).map((t) => Object.assign(t, { x: sx0 + ((sx1 - sx0) * (t.at - D0)) / (D1 - D0) })), 11, { gap: 8 });
        e.strip({
          key: 'days', from: D0, to: D1, value: D, step: 0.5,
          x0: sx0, x1: sx1,
          ticks, // on a phone the first three stage numbers would touch
          unitLabel: tr('days after fertilization'),
          readout: port ? tr('day {d} · stage {n}', { d: Math.round(D), n: STAGES[stageIndex(D)].n }) : tr('day {d} after fertilization · stage {n} (stage numbers below the line)', { d: Math.round(D), n: STAGES[stageIndex(D)].n }),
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
        const ga = tr('{wk} weeks from the last period', { wk });
        out.push({
          id: 'sac', label: tr('The outer sac'), standing: 'woman',
          shape: { type: 'ring', x: 0, y: 0, r0: R - 14, r1: R + R * 0.1 },
          what: tr('The child\'s own outer sac, with its fringe of villi. Now about {sac} millimeters across, which is the middle value of {ga}. It stays larger than the body inside until about ten weeks from the last period.', { sac: fmtNum(wkRow.sac), ga }),
          setting: tr('living women, IVF pregnancies, ultrasound, medians of each completed week'),
          how: tr('In 30,416 IVF pregnancies that ended in healthy births, the sac was measured to the inner edge of its wall by ultrasound: 19, 26, 36, 40 and 46.5 millimeters at weeks 6, 7, 8, 9 and 10 from the last period. It grows by about 7.5 millimeters a week. Because the pregnancies were IVF, the age is known. The round shape, the fringe and the way the size changes between weeks are drawn by us.'),
          source: 'corpus note 31 §3a, §3d', // i18n-skip
        });
        const th = G.thin;
        out.push({
          id: 'placenta', label: th > 0.3 ? tr('The villi, thickening on one side') : tr('The villi'),
          standing: 'invented',
          shape: { type: 'circle', x: Math.cos(G.pa) * R, y: Math.sin(G.pa) * R, r: R * 0.32 },
          what: th > 0.3 ? tr('The side of the sac where the cord goes keeps its branching villi and thickens into the placenta; on the far side the villi thin. Her blood is not drawn among them: it reaches them freely only from about ten to twelve weeks from the last period.') : tr('Branching villi, the child\'s own, stand all round the sac. Her blood is not drawn among them: it reaches them freely only from about ten to twelve weeks from the last period.'),
          setting: tr('preserved specimens (villi all round); the thinning has no measured week'),
          how: tr('Specimens from the first weeks show branching villi over the whole surface. A textbook phrase says the villi on the side facing the womb\'s cavity thin away later, in the third month; nobody has a measured week for it, and an explanation offered is that the higher oxygen there makes them regress. How many villi, how long, which side and when are drawn by us. In the placenta, her arterial blood is held back by plugs of the child\'s cells until about ten weeks; the placenta lives on gland secretions and plasma until then.'),
          source: 'corpus note 31 §3d', // i18n-skip
        });
        const per = this._per;
        const Sx = B.S;
        if (per) out.push({
          id: 'amnion', label: tr('The amnion'), standing: 'invented',
          shape: { type: 'poly', polys: [per.bag.concat([per.tipW])] },
          what: Sx < 14 ? tr('The thin bag of fluid round the body, still close to it. Where the cord begins it turns into the cord\'s covering. The yolk sac lies outside it, in the space between it and the outer sac.') : tr('The thin bag of fluid round the body. At the umbilical ring it turns into the covering of the cord, so that the cord is wrapped in the same skin as the bag: its line runs on along both sides of the cord. It widens as the weeks go. It still lies apart from the outer sac, and the yolk sac lies in the space between.'),
          setting: tr('its size here is ours; the later fusing is measured in women'),
          how: tr('The books say the folding of the body carries the amnion round the child and leaves it joined to the body at the umbilical ring, and that it widens until it fills the space of the outer sac. The margin drawn is never wider than 2.4 millimeters (ours), so that the yolk sac, which scans find a few millimeters from the embryo, lies outside it. The two bags lie apart in these weeks (the women of one ultrasound study had them freely separate at 11 to 13 weeks from the last period), and they fuse at about 14 to 16 weeks; of 325 women, 28% still had them apart at 16 weeks. No measured size for the amnion in these weeks is held; the margin drawn round the body is ours.'),
          source: 'corpus note 31 §3c; Larsen, Human Embryology 6e, chapter 6; O\'Rahilly & Müller 1987, stage 13', // i18n-skip
        });
        const [yx, yy, yr] = this._yolk ?? [0, 0, 20];
        const yw = yolkWeekOf(Sx), wkTxt = yw === 5 ? tr('about 5 weeks from the last period (a review\'s figure)') : tr('{yw} weeks from the last period', { yw });
        out.push({
          id: 'yolk', label: tr('The yolk sac'), standing: 'woman',
          shape: { type: 'circle', x: yx, y: yy, r: Math.max(yr, 16) },
          what: tr('The yolk sac, a small ball floating free outside the amnion and never touching the outer sac; now about {mm} millimeters across, the size measured in living women at {wkTxt}. Its wall makes the first blood cells and vessels, and the cells that may become eggs or sperm first appear in it; before the placenta works it probably also takes up and processes nutrients, which in people is read from its genes, not measured. The blood-making passes to the liver at about six to seven weeks after fertilization; the sac shrinks and is mostly gone from scans after about twelve weeks from the last period{tail}.', { mm: f1(G.yolkMm), wkTxt, tail: Sx >= 22.4 ? tr(', and its last look here is the pear-shaped remnant of week ten') : '' }),
          setting: tr('size: living women, IVF pregnancies, ultrasound, medians of the week; function: human specimens, and human cells and genes read in the lab; its place and look are ours'),
          how: tr('Size. 30,416 IVF pregnancies that ended in healthy births, by ultrasound: 3.7, 4.3, 4.8, 5.0 and 5.3 millimeters at weeks 6 to 10 from the last period. A review citing an older scan study gives about 3 millimeters at five weeks and a peak of nearly 6 at ten. Each stage is matched to a week by the 1987 ages: stages 11 and 12 to week 5, 13 to 15 to week 6, 16 and 17 to week 7, 18 and 19 to week 8, 20 to 22 to week 9, stage 23 to week 10. Those ages run a few days earlier than the days on the strip, so the size can turn over a few days before or after the age shown. Place. Scans of 92 women at 6 to 9 weeks (some with threatened miscarriage; the distance taken in one plane, which is not the length of the stalk) found the sac a mean 2.34 millimeters from the embryo in those who later had boys and 3.95 in girls, with 1 to 16 millimeters seen. It is drawn 2.34 millimeters away from stage 14, nearer at the first stages, where there is room; no difference between girls and boys is drawn (a second study of 190 women found girls\' sacs 24% larger at 10 weeks). Work. Blood islands are seen on the sac in preserved specimens from stage 6, and in a cell atlas of 169,798 human cells from 10 samples at 4 to 8 weeks after fertilization the first blood cells came only from the sac while the liver was still pale before stage 14; the liver\'s cells begin to make the hormone that calls for red cells at 7 weeks (books say week 6, or day 60). Cells that may become eggs or sperm are found in its wall in specimens (by stage 11 at the latest; the books say week 3 or 4). A reading of the genes of 9 human first-trimester sacs, with mouse and chicken ones beside them, found those for taking up and processing nutrients and making proteins switched on; the atlas has its retinoic acid and fat handling running to about 7 weeks, then genes of cell stress and death. No direct measurement of what passes through the sac exists in people; its authors propose that with the villi and the fluid round it the sac stands in for a placenta, which is a hypothesis. Ending. Ten sacs from terminations showed signs of degeneration after 9 weeks (counted as weeks of gestation), and scans see the size fall from about 10 or 11 weeks and no sac after 12 (these papers read from the summary only); in one study 25 of 282 women still had a large one at 12 to 13 weeks and 6 days. A textbook photograph of week 10 shows a pear-shaped remnant of about 5 millimeters, so it is drawn pear-shaped from stage 22 to 23 (the scan papers call a healthy sac round); a book keeps a small remnant near the cord\'s insertion to about week 20, in rare cases to term.'),
          source: 'corpus note 55 §A2, §B1, §B2, §D, §E; corpus note 31 §3a, §3b; Goh et al. 2023, Science (cell atlas, read in full); Cindrova-Davies et al. 2017, PNAS (gene reading, read in full); Kurban et al. 2021; Vietheer et al. 2023; Jauniaux et al. 1991; Stampone et al. 1996; Tan et al. 2012; O\'Rahilly & Müller 1987; Moore, Embryologie', // i18n-skip
        });
        if (per) {
          const ym = per.yolk.thread[Math.floor(per.yolk.thread.length * 0.5)];
          const st = Sx < 12 ? 0 : Sx < 13 ? 1 : Sx < 15.1 ? 2 : Sx < 16.3 ? 3 : Sx < 22.6 ? 4 : 5;
          const lab = [tr('The yolk stalk, wide open'), tr('The yolk stalk, narrowing'), tr('The yolk stalk'), tr('The yolk stalk, breaking'), tr('The vein of the yolk sac'), tr('The vein of the yolk sac, thinning')][st];
          const wh = [
            tr('The yolk sac opens widely into the gut: here the gut and the yolk sac are one space. Over the next days the opening narrows.'),
            tr('The wide opening between the gut and the yolk sac is narrowing; a stalk is taking form.'),
            Sx < 14 ? tr('A slender stalk with a hollow center joins the gut to the yolk sac, with the sac\'s own artery and vein beside it.') : tr('A slender stalk with a hollow center still joins the gut to the yolk sac, open inside the base of the cord; its artery and vein run beside it.'),
            tr('The stalk is breaking: its hollow duct is interrupted at about this stage, and the two ends draw back from each other. The artery and vein go on for now.'),
            tr('No duct is left. A thin vein, a free vessel, still runs to the yolk sac; the far part of the artery is gone by stage 16. The yolk sac floats free beside the child, a few millimeters from it.'),
            tr('A thin vein is all that joins the yolk sac to the child, and it is thinning: only a short tail of it is left at the sac by the end of this chapter.'),
          ][st];
          out.push({
            id: 'yolkstalk', label: lab, standing: 'invented',
            shape: { type: 'circle', x: ym[0], y: ym[1], r: Math.max(14, per.cw * 1.4) },
            what: wh,
            setting: tr('preserved specimens (sections and 3D reconstructions of preserved embryos, a few dozen); textbooks; the course and length drawn are ours'),
            how: tr('Stage by stage. O\'Rahilly and Müller (preserved specimens): the yolk sac opens widely into the gut at stage 11, the opening narrows at stage 12, and by stage 13 it is a slender stalk full of vessels. Soffers and colleagues (sections and 3D reconstructions of preserved embryos, 2015): the duct is still open inside the umbilicus at stage 14, interrupted at stage 15 (35 to 37 days after fertilization) and no longer open at stage 16, when the far part of the vitelline artery has gone too (37 to 40 days). Hikspoors and colleagues (2017): the stalk\'s width fell about threefold a day over stages 10 to 12 and it had ceased to exist at about 35 days, a date they take from Soffers. Jin and colleagues (2022; serial sections of 20 preserved embryos of stages 15 to 19, 7.5 to 20 millimeters, from miscarriages and ectopic pregnancies, so not necessarily the course of a healthy one): no duct lined with gut cells was found in any of them, the yolk sac remnant went first, then the artery, and a stretch of the vein outside the gut\'s mesentery was always found; they report it at 9 to 10 weeks in data they have not published. The textbooks put the stalk\'s loss of contact with the gut later (six weeks, the middle of the second month, the tenth week) and the books differ because they date different things: the lined duct, the artery, the sac remnant, the vein. What the picture follows: the duct to stage 15 as Soffers has it, the vein to the end as Jin has it. The stalk and the cord\'s covering: in Jin\'s series the stalk and the yolk sac remnant lay outside the cord in the embryo of 7.5 millimeters (stage 15) and inside it at 9 and 10 millimeters (stage 16); Larsen keeps the yolk sac inside the covering, Sadler puts it outside. The picture follows Jin at stages 15 and 16 (we matched their lengths to stages) and Sadler elsewhere, and draws the sac at its living size, not the small remnant, as thick as a vessel, that those preserved embryos had: the two do not agree. Where the break lies along the stalk, how the ends look and how fast they draw back are ours.'),
            source: 'corpus note 55 §A3, §C1, §C2, §C3, §3; Soffers et al. 2015, BMC Dev Biol; Hikspoors et al. 2017, J Anat; Jin et al. 2022, Anat Cell Biol; O\'Rahilly & Müller 1987, stages 11 to 14; Larsen 6e; Sadler, Langman 15e; Moore, Embryologie', // i18n-skip
          });
        }
        if (per) {
          const ci = Math.round((per.cord.length - 1) * 0.55), cm = per.cord[ci];
          out.push({
            id: 'cord', label: Sx < 13.4 ? tr('The connecting stalk') : tr('The cord'), standing: 'invented',
            shape: { type: 'circle', x: cm[0], y: cm[1], r: Math.max(26, per.cw * 2.2) },
            what: Sx < 13.4 ? tr('The connecting stalk: short and broad, at the tail end of the body, with a fine duct (the allantois) in it and the first vessels. It holds the child to the outer sac and carries its blood to and from the placenta side.') : Sx < 16.5 ? tr('The cord forming: the amnion has closed round the stalk and the yolk stalk together, so the cord is covered by amnion. Arteries and veins run in a soft jelly. It carries the child\'s blood to the placenta side and back.') : tr('The cord, covered by the amnion, with two arteries and one vein in a soft jelly. It carries the child\'s blood to the placenta side and back. It gets longer and begins to twist over these weeks; a loop of the gut lies in its root.'),
            setting: tr('preserved specimens (the stump of the cut cord on the traced models) and textbooks; its length, thickness here, path and twists are ours'),
            how: tr('The stalk is described at stage 11 as a short broad stalk at the tail end; at stage 13 the amnion closes round it and the yolk stalk and so begins the cord. The stump of each traced model gives its width at the belly (stages 14 to 20); other widths are ours. A review says the cord lengthens gradually in the first months, and that the lengthening goes with coiling. No measured cord length or width for these weeks is held (the first measurement is at 13 weeks from the last period, a jelly area of about 16 square millimeters, in living women); the cord drawn is thinner than that and its length is whatever the child\'s place in the sac gives.'),
            source: 'O\'Rahilly & Müller 1987, stages 11 and 13; Larsen 6e, chapter 6; corpus note 31 §6; corpus note 32 §10', // i18n-skip
          });
          const rp = per.rt.wst > 0.02 && per.f >= 0.999 ? per.ringW : per.tipW;
          if (Sx >= 12.6) out.push({
            id: 'ring', label: tr('The umbilical ring'), standing: 'invented',
            shape: { type: 'circle', x: rp[0], y: rp[1], r: Math.max(14, per.cw * 1.8) },
            what: tr('The ring in the belly wall where the child\'s skin ends and the cord begins. The amnion starts here: it is joined to the skin at the ring and covers the cord from there. The cord\'s vessels and the loop of gut pass through it.'),
            setting: tr('textbooks; its place is on the traced outline of a preserved specimen, the rest is ours'),
            how: tr('Larsen: after the body has folded shut, the amnion takes its origin from the umbilical ring round the roots of the yolk stalk and the connecting stalk. The ring lies below the bulge of heart and liver and above the leg buds. Its place here is set on the skin of the traced model; its look is drawn by us.'),
            source: 'Larsen 6e, chapter 6; Sadler, Langman 15e, chapters 6 and 7', // i18n-skip
          });
          const vi = Math.round((per.cord.length - 1) * 0.35), vm = per.cord[vi];
          if (Sx >= 11) out.push({
            id: 'vessels', label: Sx < 14.5 ? tr('The vessels of the stalk') : Sx < 18.5 ? tr('Arteries and veins of the cord') : tr('Two arteries and one vein'), standing: 'invented',
            shape: { type: 'circle', x: vm[0], y: vm[1], r: Math.max(16, per.cw * 1.4) },
            what: Sx < 18.5 ? tr('The child\'s own blood vessels in the cord: two arteries take blood to the placenta side, veins bring it back. The vein of the right side is shrinking away over these weeks (the books say week 5 to 7), leaving one.') : tr('Two arteries take the child\'s blood out to the placenta side; one vein brings it back. They wind round one another as the cord twists.'),
            setting: tr('textbooks; how they wind, and how many turns, is ours'),
            how: tr('The arteries grow in the stalk from early in the fourth week. The right umbilical vein is gone by week 5 (Sadler), week 6 (England), by week 7 (O\'Rahilly and Müller) or in the second month (Larsen): the books differ, and the picture spreads it over stages 14 to 18. Where a strand lies in the cord and how often it turns are drawn by us.'),
            source: 'Larsen 6e, chapter 13; corpus note 36 §3 (vein row); corpus note 31 §6b', // i18n-skip
          });
          if (Sx < 15.5) out.push({
            id: 'allantois', label: tr('The allantois'), standing: 'invented',
            shape: { type: 'circle', x: per.cord[Math.round((per.cord.length - 1) * 0.2)][0], y: per.cord[Math.round((per.cord.length - 1) * 0.2)][1], r: Math.max(12, per.cw) },
            what: tr('A fine duct from the hindgut that runs out into the stalk. The first vessels of the cord grow along it. Most of it later turns into part of the bladder; what stays in the cord is a thread.'),
            setting: tr('preserved specimens and textbooks; drawn as a thin line, ours'),
            how: tr('The textbooks put the allantois in the root of the connecting stalk; by the fifth week the yolk stalk, the allantois and the vessels are held together in the umbilical region. Its look here is invented.'),
            source: 'Larsen 6e, chapter 6; Sadler, Langman 15e, chapter 6', // i18n-skip
          });
          out.push({
            id: 'insertion', label: tr('Where the cord meets the placenta side'), standing: 'invented',
            shape: { type: 'circle', x: per.ins.p[0], y: per.ins.p[1], r: Math.max(18, per.ins.w * 2.8) },
            what: tr('The cord ends on the inner face of the outer sac, on the side with the long villi, where the placenta is forming (the chorionic plate). The amnion turns from the cord onto the plate, and the first vessels fan out over it.'),
            setting: tr('textbooks; for these weeks the plate is a thin layer; the look is ours'),
            how: tr('The books describe the side of the outer sac with the long villi (the chorion frondosum) as the part that becomes the placenta, and the cord as inserted on its inner face, the chorionic plate. The thin plate and the fan of vessels are drawn after the descriptions of the placenta at term, which are not measured for these weeks.'),
            source: 'Sadler, Langman 15e, chapter 8 (figs 8.1 and 8.9); Carlson 3e, chapter 7; corpus note 31 §4', // i18n-skip
          });
        }
        if (this._gut) {
          const [gx, gy, gr] = this._gut;
          out.push({
            id: 'gut', label: tr('The gut, in the cord'), standing: 'invented',
            shape: { type: 'circle', x: gx, y: gy, r: Math.max(gr * 1.4, 14) },
            what: tr('A loop of the gut slips out through the ring into the root of the cord and stays there for some weeks, then goes back inside. The belly is too small for it just now. The yolk stalk leaves from the tip of the loop.'),
            setting: tr('textbooks; preserved specimens; the drawing is ours'),
            how: tr('The textbooks read put the start between the end of the fifth week and the seventh week after fertilization (one horizon series at stage 17, where the loop is smooth, without turns). It goes back at about the tenth and eleventh weeks, turning as it goes in; the picture ends before that. How it looks here, and the gentle turn drawn from about stage 20, is invented.'),
            source: 'corpus note 36 §3i, §4; O\'Rahilly & Müller 1987, stage 17; retold in Grossinger 2000, pp. 493–495; corpus note 41', // i18n-skip
          });
        }
        // the body and its parts: the places come from the last drawing (this._marks, world units)
        const M = this._marks ?? {};
        const S = B.S, trc = tracedAt(S);
        const traced = trc.a === trc.b ? tr('Stage {a} ({file})', { a: trc.a, file: TRACE_FILES[trc.a] }) : tr('a blend of stage {a} ({fa}) and stage {b} ({fb})', { a: trc.a, fa: TRACE_FILES[trc.a], b: trc.b, fb: TRACE_FILES[trc.b] });
        const SPEC = tr('drawn after written descriptions of preserved specimens and after textbook drawings, not traced from a specimen; proportions approximate; ages as the source counts them');
        const dr = (id, label, p, r, what, how, source, standing = 'specimen') => { if (p) out.push({ id, label, standing, shape: { type: 'circle', x: p[0], y: p[1], r: Math.max(r, 14) }, what, setting: standing === 'woman' ? tr('living women, IVF pregnancies, ultrasound, median of the week; the bulge is on the traced outline of a preserved specimen, the chambers are drawn after descriptions') : tr('preserved specimens (Carnegie collection); {spec}', { spec: SPEC }), how, source }); };
        const k = B.k * U;
        out.push({
          id: 'body', label: tr('The body, stage {n}', { n: st.n }), standing: 'specimen',
          shape: { type: 'poly', polys: [B.outline.map(W)] },
          what: tr('The body at stage {n}: {what}. About {gl} millimeters from head to rump.', { n: st.n, what: st.what, gl: fmtNum(B.glMm) }),
          setting: tr('preserved specimens (Carnegie collection); the outline is traced from a 3D surface model of a preserved specimen, the inner detail is drawn after written descriptions'),
          how: tr('The outline of the body is traced from a three-dimensional surface model of a preserved embryo: here {traced}. Where no model exists (stages 11, 13, 15, 17, 19, 21 and 22) the outline is a blend of the traced stages on either side, and stages 19 and 22 are described in the books but have no 3D data in this project. What lies inside the outline (eye, ear, nose, arches, brain, heart, liver, somites and the rest) is drawn after the written descriptions of each stage and after textbook drawings. Stage {n} is dated {range} days after fertilization on the 2010 table and day {d87} on the 1987 table. The mean greatest length on preserved specimens is {gl} millimeters (range {lo} to {hi}); that is the bracket drawn beside the body. Fixed specimens are shrunken and bent by the fixing, and each one is a single child; living embryos on ultrasound are measured crown to rump, and the comparisons disagree on which way the difference runs ("1 to 5 mm longer" in one, about 60% of the fixed length before day 33 and about equal after day 40 in another). In living women at {ga} the median crown to rump is {crl} millimeters. The two are different children and are not joined. Proportions were also checked against the 3D reconstructions of preserved specimens in the same collection. The picture shows the child as it would be in life, which is our own doing: the surface is the specimen\'s, with its fixed posture, but the stage 12 model is open at the throat (a gap left by the segmentation) and its outline is closed over the gap; the stump where the cord was cut is continued as the cord to the placenta; the amnion and the yolk sac are drawn whole; the brain, the heart chambers and the sac are drawn as fluid-filled, open spaces. How much fixing shrank each specimen is not given by any source held here, so no correction is applied and the size drawn is the specimen\'s.', { traced, n: st.n, range: rangeTxt(st), d87: fmtNum(st.d87), gl: fmtNum(st.gl), lo: fmtNum(st.lo), hi: fmtNum(st.hi), ga, crl: fmtNum(wkRow.crl) }),
          source: `${CREDIT} Stage table and organ sequences: corpus note 18 §3k; corpus note 36 §2; O'Rahilly & Müller 1987, stages 13-23.`, // i18n-skip
        });
        if (M.somites) dr('somites', tr('The somites'), M.somites, k * 0.1, tr('The blocks of tissue that line the back in pairs, the beginning of the spine\'s bones and the back\'s muscles. About {n} pairs are drawn while they can be counted; from stage 15 the ones nearest the head are smoothed over by the skin, the lowest ones stay clear longest.', { n: SOMITES }), tr('Textbooks count the pairs to date a stage: 13 to 20 at stage 11, 21 to 29 at stage 12, 30 or more at stage 13 (one 5-mm embryo has 34 pairs). At stage 16 the somites above the arm are smoothed over and those below still show; at stage 17 the lumbosacral ones are clear; later none can be counted. The number drawn (32) and the place of each mark are ours.'), 'corpus note 36 §2 (rows 13, 16, 17), the Somite beading paragraph'); // i18n-skip
        if (M.arches) dr('arches', tr('The pharyngeal arches'), M.arches, k * 0.12, tr('The ridges on the front of the neck. {n} are drawn now. They turn into the jaw, the bones of the middle ear, the neck and the voice box. {sinus}', { n: archCount(S), sinus: M.sinus ? tr('From stage 14 the second arch grows down over the third and fourth and leaves a pit, the cervical sinus; it closes and the neck smooths over.') : '' }), tr('Arch 1 begins at stage 10 and arches 1 and 2 show at stage 11; three at stage 12, four at stage 13 (the count is contested; one table has the fourth at stage 12). The overgrowth of arch 2 and the cervical sinus are described for stages 14 and 15; the ridges fade into the neck by about stage 18. Their number is textbook; their shape and place are ours.'), 'corpus note 36 §2 (rows 10 to 14), §3g'); // i18n-skip
        const MN = measNote(S);
        const MEAS = tr('Place and size are measured on 3D reconstructions of preserved specimens (de Bakker et al. 2016, the atlas specimen of stage {stage}, fitted to the outline with an overlap of {pct} %); the shape is drawn after written descriptions and shown as in life, which is our own doing.', { stage: MN.stage, pct: Math.round(MN.fit[0] * 100) });
        const MSRC = ' de Bakker et al. 2016, Science 354:aag0053 (CC BY-NC-ND 4.0).'; // i18n-skip
        if (M.brain) dr('brain', tr('The brain and the spinal cord'), M.brain, B.headR * k * 0.55,
          S < 12 ? tr('The neural tube, closed at its head end since stage 11; the opening at the tail end is closing now (stage 12). The head end is wider, already marked into fore-, mid- and hindbrain. The tube is hollow: a wall round a pale lumen.')
          : S < 14 ? tr('One hollow tube with a wall and a lumen, swelling at the head end into forebrain, midbrain and hindbrain. The first bend is at the midbrain, which turns the forebrain downward; the neck bend begins. Both openings are closed.')
          : S < 17 ? tr('The forebrain splits: two hemispheres bud out like bubbles, and the diencephalon behind them carries the stalk of the eye. The hindbrain has a thin roof, one layer thick, drawn hatched, and a thickening on its upper part, the plate of the cerebellum. The tube bends at the midbrain, at the neck and, the other way, at the bridge.')
          : S < 21 ? tr('The hemispheres grow back over the diencephalon and the midbrain, like two balloons. The roof of the fourth ventricle stays one thin layer. The cerebellar plate thickens; the spinal cord runs down the back.')
          : tr('The hemispheres now cover most of the rest of the brain. The roof of the fourth ventricle is thinning out; the cord runs down the back inside the growing spine.'),
          tr('{meas} Measured on the atlas specimens: the middle line of the tube from tail to head (so the bends are those of the specimens), its width along it, how much of it is lumen ({pct} % of the tube\'s volume at stage {stage}), and where the eye cup (diencephalon) and the ear vesicle (hindbrain) touch it. The atlas has no separate label for forebrain, midbrain or hindbrain: the borders between them, the lobes of the hemispheres, the hatching of the roof and the plate of the cerebellum are drawn by us after the textbooks (hemispheres and cerebellar plates begin to show at stage 14; the tail opening closes at stage 12, the head opening at stage 11). The brain is drawn fading as the skin thickens, from stage 18.', { meas: MEAS, pct: Math.round((MN.lum ?? 0.3) * 100), stage: MN.stage }),
          'O\'Rahilly & Müller 1987, stages 11-16 (central nervous system); corpus note 36 §3a, §3d;' + MSRC); // i18n-skip
        dr('eye', tr('The eye'), M.eye, B.eyeR * k * 1.6, S < 14 ? tr('A bulge from the brain on each side, which will become the eye; at stage 13 the skin over it thickens into a disc where the lens will be.') : S < 16 ? tr('The optic cup, with the lens sinking into a pit (stage 14) and closing to a vesicle (stage 15); the cup is still pale.') : S < 18 ? tr('The eye has its dark ring now: pigment in the outer layer of the cup (stage 16).') : tr('The eyelids fold in from stage 18 and nearly cover the eye by stage 22.'), tr('Optic vesicles show at stage 11, the lens disc at 13, the cup and lens pit at 14, the lens vesicle at 15, the pigment at 16 (one book puts the first pigment at day 33, stage 15), the lid folds at 18 and the lids nearly close at 22; fusing of the lids is dated from week 8 to week 10 by different books. Textbooks differ by a week or more on some of these. {meas} The eyelids, the pigment and the lens are drawn by us.', { meas: MEAS }), 'corpus note 36 §2, §3e, §4;' + MSRC); // i18n-skip
        dr('ear', S < 13.6 ? tr('The ear\'s pit') : S < 18.5 ? tr('The ear hillocks') : tr('The ear'), M.ear, B.eyeR * k * 1.6, S < 13.6 ? tr('A pit in the skin beside the hindbrain that closes into a small vesicle; this becomes the inner ear.') : S < 18.5 ? tr('Six small hillocks round the first cleft, three on the first arch and three on the second, rise and join into the outer ear.') : tr('The outer ear takes form: the helix and antihelix, then tragus and antitragus. It starts low, at the jaw margin, and moves up and back.'), tr('Ear pit at stage 11 to 12, closed vesicle at stage 13, hillocks at stage 16 (one book puts them a stage or two earlier or a week later), a lump by 18, near its shape at stage 22. The place of the pit and vesicle (the inner ear, which stays under the skin as a faint shape from stage 16) is measured; the hillocks and the outer ear sit on the surface where we read them off the outline, and their size and shape are ours. {meas}', { meas: MEAS }), 'corpus note 36 §2, §3f;' + MSRC); // i18n-skip
        dr('nose', S < 14.8 ? tr('The smell placode') : tr('The nose and the mouth'), M.nose, B.eyeR * k * 1.4, S < 14.8 ? tr('A thickened patch of skin on the frontonasal swelling, which will sink into a nasal pit.') : S < 17.6 ? tr('The nasal pit has sunk in, with a horseshoe ridge round it; the upper jaw process grows toward it from below the eye.') : tr('The nostrils turn forward and draw together; the nose tip shows in profile (stage 18); the nostril is plugged by stage 22. The upper lip closes across the middle between stage 17 and 19 (books differ by weeks).'), tr('Five swellings ring the mouth pit by the end of week 4 (frontonasal, two upper-jaw, two lower-jaw); the lower-jaw swellings merge first; placodes at stage 13 to 15, pits at 15, nostrils moving together at 16 to 17, upper-jaw and nose seam (nasolacrimal groove) at 17, plug seen at 22. The front view of the face shows the same stages.'), 'corpus note 36 §2, §3h'); // i18n-skip
        dr('heart', tr('The heart'), M.heart, B.heartR * k * 1.2, tr('The heart\'s bulge under the head, drawn with its atrium behind and above and its ventricle in front and below. It beats about {bpm} times a minute now (median at {ga}, measured in living women); the small pulse drawn follows that rate. Inside, the wall between the chambers closes at about the end of week 7.', { bpm: wkRow.bpm, ga }), tr('In 30,416 IVF pregnancies the median was 117 beats a minute at week 6, 146 at week 7, 174 at week 8, 176 at week 9 and 174 at week 10 from the last period. The bulge is on the traced outline; the chambers drawn on it are ours; the dividing walls inside are described in books and not seen from outside. {meas} In the atlas specimen of stage {stage} the heart is {pct} % of the body\'s tissue volume.', { meas: MEAS, stage: MN.stage, pct: f1(100 * (MN.vf.heart ?? 0)) }), 'corpus note 32 §2a; corpus note 36 §3b;' + MSRC, 'woman'); // i18n-skip
        dr('liver', tr('The liver'), M.liver, B.heartR * k * 1.1, tr('The liver makes a second bulge under the heart. It is large: by stage 19 most of the swelling of the belly is liver. It begins to make blood cells from about week 5 to 6.'), tr('The liver bulge is named at stage 13 (with the heart), again at stage 19 and 20. Which book dates the liver bloodmaking from week 5 and which from week 6 differs. Its color here is ours. {meas} In the atlas specimen of stage {stage} the liver is {pct} % of the body\'s tissue volume.', { meas: MEAS, stage: MN.stage, pct: f1(100 * (MN.vf.liver ?? 0)) }), 'corpus note 36 s3 (Heart and liver bulges paragraph), §3c;' + MSRC); // i18n-skip
        if (M.ridge) dr('ridge', tr('The mesonephric ridge'), M.ridge, k * 0.14, tr('A low ridge along the flank between the arm and the leg: the middle kidney and its duct make it bulge. The middle kidney makes small amounts of dilute urine from about week 5 to 6 and is later replaced.'), tr('Named at stage 13 (a ridge between arm and leg bud) and stage 14 (it bulges). The line drawn lies along the middle kidney measured on the atlas specimens; {meas}', { meas: MEAS }), 'corpus note 36 §2 (rows 13, 14), §3i;' + MSRC); // i18n-skip
        if (M.lung && S > 13.4) dr('lung', tr('The lungs'), M.lung, k * 0.14, tr('The two lung buds have grown out from the front of the gut and now lie beside the heart, behind it. They are small and solid, and they branch.'), tr('The lung sacs grow toward the back at stage 14 and 15; the lungs stay a small share of the body until the later months. {meas} In the atlas specimen of stage {stage} they are {pct} % of the body\'s tissue volume.', { meas: MEAS, stage: MN.stage, pct: f1(100 * (MN.vf.lung ?? 0)) }), 'O\'Rahilly & Müller 1987, stage 14 summary;' + MSRC); // i18n-skip
        if (M.stomach && S > 13.4) dr('stomach', tr('The stomach'), M.stomach, k * 0.1, tr('The stomach, a spindle on the gut tube below the lungs and behind the liver, turning on its long axis as it grows.'), tr(' {meas} The turning is described in books and not drawn.', { meas: MEAS }), 'corpus note 36 §3i;' + MSRC); // i18n-skip
        if (M.gutB && S > 12.6) dr('gutbody', tr('The gut tube'), M.gutB, k * 0.14, tr('The gut tube, the middle part, running down the belly; its loop leaves the belly for the cord from about stage 17.'), tr(' {meas} The loop in the cord is drawn in the cord, by us.', { meas: MEAS }), 'corpus note 36 §3i;' + MSRC); // i18n-skip
        if (M.genital) dr('genital', tr('The genital tubercle'), M.genital, k * 0.1, tr('A small swelling at the base of the cord stump between the legs, with folds beside it. In these weeks it looks the same in both sexes.'), tr('The tubercle is placed at stage 15 in one table and at week 4 in other books; sex cannot be read from the outside within weeks 3 to 8 in any book. Its place and size are ours.'), 'corpus note 36 §3 (Genital tubercle), §3m, §4'); // i18n-skip
        if (M.nipple) dr('nipple', tr('The nipple'), M.nipple, k * 0.08, tr('A small bud on the chest, one on each side (the nearer one is drawn).'), tr('Nipples appear as buds from stage 17 or 18 (stage 18 in one table). Their place here is ours.'), 'corpus note 36 §2 (row 18)'); // i18n-skip
        if (M.bone) dr('bone', tr('The first bone'), M.bone, k * 0.12, tr('The first true bone forms in the collarbone and the lower jaw. Soon afterward, bony collars form on the long bones of the arm and leg (stages 22 and 23).'), tr('Ossification begins in one of the stages 18 to 20 in the clavicle and mandible; the maxilla at stage 19 or 20; the first bony collar on humerus, radius, ulna, femur and tibia during stages 22 and 23. Not visible from outside; the marks drawn are ours.'), 'O\'Rahilly & Müller 1987 (stages 19 to 23, additional features); corpus note 36 §2 (row 18)'); // i18n-skip
        if (M.hand) {
          out.push({
            id: 'hand', label: tr('The hand'), standing: 'specimen', shape: { type: 'circle', x: M.hand[0], y: M.hand[1], r: Math.max(20, k * 0.13) },
            what: S < 15 ? tr('An arm bud. The hand has not begun.') : S < 17 ? tr('The hand plate: a paddle.') : S < 18 ? tr('Finger rays in the paddle.') : S < 21.5 ? tr('Notches between the rays; the fingers lengthen as the tissue between them dies away; the elbow bends (stage 20).') : S < 23 ? tr('The hands are flexed at the wrists and meet in front of the heart; the finger tips swell into touch pads.') : tr('Free fingers. The hands lie over the chest.'),
            setting: tr('preserved specimens (Carnegie collection); {spec}', { spec: SPEC }),
            how: tr('The arm leads the leg by about a stage. Hand plate at stage 15, finger rays at 17, notches at 18, bend at the elbow at 20, hands nearly meeting over the heart at 21, fingers of one hand overlapping those of the other at 22, free fingers at 23. The fingers are freed by tissue dying away between the rays. The close view of the plate is drawn after these descriptions; the exact curves are ours.'),
            source: 'corpus note 36 §2, §3; O\'Rahilly & Müller 1987, stages 14, 21 and 22 (external form)', // i18n-skip
          });
        }
        if (M.foot) {
          out.push({
            id: 'foot', label: tr('The foot'), standing: 'specimen', shape: { type: 'circle', x: M.foot[0], y: M.foot[1], r: Math.max(20, k * 0.12) },
            what: S < 15.4 ? tr('A leg bud, just marked.') : S < 17.4 ? tr('The foot plate, a paddle.') : S < 20 ? tr('Toe rays, with no notches yet (the foot is about one stage behind the hand).') : S < 23 ? tr('Notches between the toes; the feet come toward each other, soles turning to face; the toes of the two sides may touch.') : tr('Toes free; knees bend forward.'),
            setting: tr('preserved specimens (Carnegie collection); {spec}', { spec: SPEC }),
            how: tr('The leg buds appear at stage 13, the foot plate at 16, toe rays at 18, no notches at 19, the feet approach the midline at 21, toe tips separate at 22. The limbs turn as they grow (elbows back, knees forward), which is described in words here and not drawn.'),
            source: 'corpus note 36 §2; O\'Rahilly & Müller 1987, stages 19 and 21; corpus note 41 (Grossinger, description only)', // i18n-skip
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
        let s = tr('Stage {n}, about {d} days after fertilization: {what}. In living women the median crown to rump is {crl} millimeters (ultrasound); the body is drawn at {ext} millimeters, the greatest length of preserved specimens (the outline is traced from 3D models of preserved specimens, the inner parts drawn after written descriptions) inside an outer sac about {sac} millimeters across (from ultrasound in living women).', { n: st.n, d: Math.round(D), what: st.what, crl: fmtNum(WEEKS[G.wk].crl), ext: f1(G.B.extMm), sac: fmtNum(Math.round(G.sacMm)) });
        const S = G.B.S;
        s += S < 13.4 ? ' ' + tr('A short broad connecting stalk joins the tail end of the body to the outer sac; the yolk sac, as large as the body, lies beside it outside the amnion on a wide-mouthed stalk.')
          : S < 16.5 ? ' ' + tr('The amnion has closed round the stalk and the yolk stalk, and the cord leaves the belly at the umbilical ring and runs to the outer sac.') + (S < 15.1 ? ' ' + tr('The yolk sac floats free beside it on a slender stalk with a hollow center.') : S < 16.3 ? ' ' + tr('The yolk stalk is breaking: its hollow duct has come apart and the ends draw back, while a thin artery and vein still run to the yolk sac.') : ' ' + tr('No duct is left; a thin vein runs on to the yolk sac, which floats free a few millimeters from the child.'))
            : ' ' + tr('The cord, covered by the amnion and carrying two arteries and one vein, runs from the umbilical ring on the belly to the placenta side of the outer sac, with a loop of gut in its root; the yolk sac floats free beside it, joined to the child only by a thin vein{tail}.', { tail: S >= 22.6 ? tr(', which is thinning to a short tail, and the sac is turning pear-shaped') : '' });
        if (D >= D_BEND) s += ' ' + tr('The body bends by itself now and then, for about a second.');
        if (D >= D1 - 0.5) s += ' ' + tr('The body has a face, hands and feet.');
        if (r === 2) s += ' ' + tr('You are close to the face, shown from the side and from the front.');
        if (r === 3) s += ' ' + tr('You are close to the hand and foot plates.');
        return s;
      },

      done() { return this.reached; },

      age() { return { days: this.D, uncertain: true }; },

      size() {
        const D = this.D, wk = gaWeek(D), st = STAGES[stageIndex(D)];
        return {
          wholeMm: WEEKS[wk].sac,
          wholeLabel: tr('{sac} mm across (the outer sac)', { sac: fmtNum(WEEKS[wk].sac) }),
          innerMm: WEEKS[wk].crl,
          innerLabel: tr('{crl} mm crown to rump in life (preserved specimens, stage {n}: {gl} mm greatest length)', { crl: fmtNum(WEEKS[wk].crl), n: st.n, gl: f1(st.gl) }),
          innerName: tr('the body'),
          setting: tr('the sac and the body\'s crown-to-rump length: ultrasound in living women, IVF pregnancies, the median of the completed week from the last period; the specimen figure beside it is the mean greatest length of preserved (fixed) specimens, which are shrunken by fixing and are a different set of children'),
          source: 'corpus note 31 §3a (Ouyang 2020); corpus note 18 §3k', // i18n-skip
          standing: 'woman',
        };
      },

      band() {
        const D = this.D;
        if (D >= 54) return { text: tr('From about ten weeks her blood begins to reach the villi, first at the edges.'), standing: 'specimen' };
        if (D >= 42) return { text: tr('Oxygen among the villi rises steeply between 8 and 12 weeks from the last period.'), standing: 'specimen' };
        return { text: tr('Her blood is held back by plugs of cells; the early placenta lives on secretions and plasma.'), standing: 'specimen' };
      },

      actions() {
        const i = stageIndex(this.D);
        return [
          { id: 'earlier', label: tr('Earlier stage'), disabled: this.D <= D0 + 0.01 },
          { id: 'later', label: tr('Later stage'), disabled: i >= STAGES.length - 1 && this.D >= D1 - 0.01 },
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
