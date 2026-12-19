// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 12 - Birth: the course as data (split out of c12.js; its header there holds the sources and the register of what is ours).
// What belongs here: the one line (0..1) from the first wave to the child born and what stands on it: times and stretches, the opening by the
// hour, the waves, the school's four steps and the five moments of the fourth, the stops of Earlier and Later, the key poses of the child, the
// words of the steps and of the readout. Module-level tr() is fine: the language is fixed when the page loads.

import { fmtNum, tr } from '../i18n/i18n.js';
import { clamp01, lerp, smoothstep } from '../draw/geom.js';
import { wrapText } from '../draw/measure.js';
import { interp } from './c12-geom.js';

// ---------------------------------------------------------------- times
export const T_FULL = 8.4; // h, median from admission at 2-2.5 cm to full opening (first labours)
export const HOURS_RATE = 70;
export const RUP_T0 = 8.05; // h: the sac opens from here to full opening, at about 9.5 to 10 cm of the drawn opening (ours: the moment varies widely)
const WAVE_EVERY = 180; // s, inside "every 2-4 min" (invented spacing)
export const WAVE_LEN = 70; // s, "60-90 s", "about 69 s"
const S2_H = 1.1; // h, the second stage drawn in the median of first labours with an epidural (note 24 s2c); how it divides among the steps is ours
// the opening by the hour: the medians at which first labours admitted at 2-2.5 cm reached each centimetre (note 24 s2d, Table 3)
export const CM_H = [[0, 2.25], [0.9, 3], [3.2, 4], [5.0, 5], [6.0, 6], [6.6, 7], [7.1, 8], [7.6, 9], [8.4, 10]];
export const CM_A0 = 1.2; // the cervix drawn at the first wave (ours: not measured)
// THE ONE LINE (x 0..1): where admission and full opening stand on it (ours: the proportions are a drawing decision)
export const X_ADM = 0.06, X_FULL = 0.4;
// before admission: a few waves, far apart and short at first (ours), in seconds of the drawing; the stretch ends one spacing of the
// opening after the last of them, so that the waves of the opening begin at admission
const EARLY = (() => { const w = []; let t = 40; for (let i = 0; i < 6; i++) { w.push([t, lerp(40, 62, i / 5), lerp(0.55, 0.9, i / 5)]); t += lerp(470, 250, i / 5); } return { w, secs: t }; })();
// the three stretches as seconds of the drawing (before admission: ours) or of the world (from admission)
export const SEGS = [[0, X_ADM, EARLY.secs], [X_ADM, X_FULL, T_FULL * 3600], [X_FULL, 1, S2_H * 3600]];
export const tOfX = (x) => T_FULL * clamp01((x - X_ADM) / (X_FULL - X_ADM)); // hours from admission
export const xOfT = (T) => X_ADM + (X_FULL - X_ADM) * clamp01(T / T_FULL);
export const qsOfX = (x) => clamp01((x - X_FULL) / (1 - X_FULL)); // 0..1 along the second stage
export const xOfQs = (q) => X_FULL + (1 - X_FULL) * clamp01(q);

// ---------------------------------------------------------------- the school's four steps (corpus note 44)
// Where each step begins on the line (PH_Q, the viewer's strip, 0..1) and the station the drawing takes there (PH_U, what the
// drawing was built on before the marks: 0..1 along the course). Both are ours: the pace of the steps is not timed anywhere.
export const PH_Q = [0, 0.18, 0.38, 0.56, 1]; // the fourth step, the head out and the whole body after it, gets the most room on the line (ours)
export const U_END = 0.965; // the drawing's last station: the child born, lying clear of her
const PH_U = [0, 0.2, 0.5, 0.76, U_END]; // where the drawing's keys put the same four beginnings, and the end
export function uOf(q) {
  const x = clamp01(q);
  for (let i = 1; i < PH_Q.length; i++) if (x <= PH_Q[i]) return lerp(PH_U[i - 1], PH_U[i], (x - PH_Q[i - 1]) / (PH_Q[i] - PH_Q[i - 1]));
  return U_END;
}
export function qOf(u) { // the inverse: a station of the drawing -> the viewer's line
  const x = clamp01(u);
  for (let i = 1; i < PH_U.length; i++) if (x <= PH_U[i]) return lerp(PH_Q[i - 1], PH_Q[i], (x - PH_U[i - 1]) / (PH_U[i] - PH_U[i - 1]));
  return 1;
}
// The moments of the fourth step (stations of the drawing): where each begins (u0) and where a step of "Later" lands (at), so that each
// landing is a clear picture. The order is the one Sills gives for his fourth stage (head born, restitution, the front shoulder, the
// other, the body) and the one midwives and doctors teach (restitution, outward turn); how legs and feet come out is ours. The last
// moment lands at the end of the line: the child born.
export const SUB = [
  { id: 'head', name: tr('Head out'), low: tr('head out'), tick: tr('head out'), u0: 0.76, at: 0.78 },
  { id: 'turn', name: tr('Turning back'), low: tr('turning back'), tick: tr('turning'), u0: 0.79, at: 0.85 },
  { id: 'shoulders', name: tr('The shoulders'), low: tr('the shoulders'), tick: tr('shoulders'), u0: 0.855, at: 0.89 },
  { id: 'body', name: tr('The body'), low: tr('the body'), tick: tr('body'), u0: 0.905, at: 0.925 },
  { id: 'feet', name: tr('Legs and feet'), low: tr('legs and feet'), tick: tr('feet'), u0: 0.935, at: U_END },
];
export const subOf = (u) => { let k = -1; for (let i = 0; i < SUB.length; i++) if (u >= SUB[i].u0 - 1e-9) k = i; return k; };
export const xOfU = (u) => xOfQs(qOf(u)); // a station of the drawing -> the one line
// the stops of "Earlier" and "Later" on the one line, in order: the first wave, admission, the opening at 4 and 6 cm (the medians of
// Table 3), the waters breaking (ours), full opening = the beginning of the school's first step, the beginnings of steps 2 and 3, the
// moments of step 4 (the last: the child born, the end of the line)
export const STOP_LIST = [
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
export const STOPS = STOP_LIST.map((s) => s.x);
// The key poses of the child on the head's way (q: a station of the drawing, 0..U_END). Columns: q; the middle of the head along the
// canal's line (s, mm) and to her front of it (mm); flexion (deg, + chin to the chest); the head's turn about its long axis and the
// shoulders' (deg, 0: the face toward her back, - toward her right side); the limbs' folding (1 folded); moulding 0..1; the tail
// bone's give 0..1. The places are fitted to the traced canal so that the head never meets bone
// (tools/acts/c12-fit.mjs); the turns follow the textbook order and the MRI ends (LOA at the top, OA at the bottom); all between is ours.
export const KEYS = [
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
export const LAT = [[0, 0], [0.878, 0], [0.905, 1], [0.93, 0.75], [0.958, 0.15]];
export const LAT_MAX = (30 * Math.PI) / 180, LAT_LEN = 170; // the most it turns, and over how far beyond the opening (ours)
// the legs' folding by q (1 folded as in the womb, 0 stretched): they stay folded until the hips are born, then stretch as they come out;
// ours.
export const LEG_FOLD = [[0, 1], [0.937, 1], [0.958, 0.14]];
export const BORN = [[0, 0], [0.925, 0], [0.952, 1]];
export const EXT_Q = [0.7, 0.71], EXT_B = [-25, 0.2]; // and on the way drawn in toward the arch, so that the face passes clear of the tail bone (ours) // the stations between which the head tips back about the arch (ours) // the body out of her (womb drawn smaller, the cord out of the opening)
export function keyAt(q) {
  const K = KEYS;
  if (q <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (q <= K[i][0]) { const t = smoothstep(K[i - 1][0], K[i][0], q); return K[i].slice(1).map((v, j) => lerp(K[i - 1][j + 1], v, t)); }
  return K[K.length - 1].slice(1);
}
export const phaseOf = (q) => (q < PH_Q[1] ? 0 : q < PH_Q[2] ? 1 : q < PH_Q[3] ? 2 : 3);
export const PHASES = [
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
export const SUB_WORDS = {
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
export const SIDE_ROWS = [[tr('left'), SIDE_L, tr('about 6 in 10'), tr('6 in 10')], [tr('right'), SIDE_R, tr('about 4 in 10'), tr('4 in 10')]];
export const SIDE_WORDS = { // for describe(): step 1 and step 2
  0: tr(' The head can come in two ways: with the back of it toward her left, as drawn, or toward her right, shown faint in the small plan from below. In two studies by ultrasound in the first stage of labor, 165 and 196 women, about 6 in 10 had it toward her left and about 4 in 10 toward her right; the seven women scanned by MRI at full opening are a different kind of evidence. The school calls the two a left and a right birth lie.'),
  1: tr(' From her left the back of the head turns forward to her front; from her right it would turn the mirror way. How far it turns depends on where it starts, toward her front, side or back, not on the side.'),
};
export const DIVISION = tr('A division of birth into four stages by William Emerson and Franklyn Sills, further worked out by Ray Castellino; obstetrics divides by the opening of the cervix and names the head’s movements.');

export const openingCm = (T) => interp(CM_H, T); // the medians of Table 3, joined by straight lines (between them: ours)
// a wave of length len (s) at tau seconds into it
const bumpL = (tau, len) => (tau <= 0 || tau >= len ? 0 : Math.pow(Math.sin((Math.PI * tau) / len), 2));
// the waves at a place x of the line: before admission the few early ones (ours: far apart, short, weaker), from admission one every
// three minutes (ours, inside the two to four the sources give for the active phase), counted from admission
export function waveAt(x) {
  if (x < X_ADM) { const s = (EARLY.secs * x) / X_ADM; let m = 0; for (const [t0, len, a] of EARLY.w) m = Math.max(m, a * bumpL(s - t0, len)); return m; }
  const s = x < X_FULL ? tOfX(x) * 3600 : T_FULL * 3600 + qsOfX(x) * S2_H * 3600;
  return bumpL(s % WAVE_EVERY, WAVE_LEN);
}
export const bump = (tau) => (tau <= 0 || tau >= WAVE_LEN ? 0 : Math.pow(Math.sin((Math.PI * tau) / WAVE_LEN), 2));

// the words over the line (the strip's readout): where one is, in plain words; the hours only where they are measured, never on the
// first stretch
export function readoutOf(G, nr) {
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
export function readoutsAll(nr) {
  const G0 = { pre: false, full: true, end: false, qs: 0.5, sub: -1 };
  return [readoutOf({ pre: true }, nr), readoutOf({ full: false, T: 8.4, cm: 10 }, nr), readoutOf({ ...G0, end: true }, nr),
    readoutOf({ ...G0, qs: 0, ph: 0 }, nr), ...PHASES.map((_, ph) => readoutOf({ ...G0, ph }, nr)),
    ...SUB.map((_, sub) => readoutOf({ ...G0, ph: 3, sub }, nr))];
}
// the readout broken to the room from the line's left end to the screen's edge
const READ_ROOM = (W, nr) => W - (nr ? 40 : 60);
export const readLines = (text, W, nr) => wrapText(text, READ_ROOM(W, nr), 12);
// does any readout at this screen width need a second line? (then the strip's row is 16 px taller and the line 16 px lower)
export const readTwo = (() => { const m = new Map(); return (W) => { const nr = W < 600; if (!m.has(W)) m.set(W, readoutsAll(nr).some((t) => readLines(t, W, nr).length > 1)); return m.get(W); }; })();
