// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 13 - Arrival: the first breath, the cord, the placenta, the chest, the first hour.
//
// One picture, seen from the side: the mother half sitting up, the child lying on her chest with her arm round it, the
// cord, the placenta. No faces (hers is a profile without features), no room. One strip carries the time with two scales (seconds for the first two minutes,
// minutes for the rest of the hour and a half); the viewer lets it pass or moves along it, and the
// picture answers: where the child lies and what it does, whether the cord beats, where the placenta is.
// Everything drawn is in the `invented` hand (nobody has a measured shape for any of it); the strip,
// whose marks are measured medians, is in the `woman` hand. Where the placenta lies before it is born
// nobody has seen (one birth has two MRI frames of it leaving): that is white paper.
//
// World units are ours (about one to the millimetre: the child about 49-50 cm from head to heel, drawn here with its
// knees drawn up); no scale bar, because no shape here is measured. The child, the cord and the placenta are the
// shared drawings of body.js.
//
// Figures, with their setting and locator (age zero: BIRTH; the child's own age is about 38 weeks since
// conception = 40 weeks from the last period, term):
//   first breath median 14 s (vaginal), 19 s (caesarean); first cry 28 s, 31.5 s; n 496, stopwatch, two
//     referral hospitals, many preterm and caesarean         TIMELINE row 13 and "rhythms"; note 32 §9;
//                                                              factoid fact.13.first-breath
//   cry stops median 2 min (2-4), eyes open 3.5 (1-7), active 8 (4-12), looks at breast 15 (0-53) / at the
//     mother 15.5, rooting 17, hand to mouth 18, resting 18 and recurring, crawling 36 (18-54; 21 of 28),
//     licking and touching the areola from 43 (29-62), suckling 62 (43.5-90.3; 15 of 28), sleeping 70
//     (52.5-79; 28); medians of first appearance among those who showed it; 28 term babies on video,
//     Stockholm, spontaneous births                           fact sheet ch. 13 table; note 28 §5c-d
//   pulse felt by hand stops median 68 s (10-403, n 345); blood moves on Doppler a median of about 4.5-5 min
//     where it flows at all (n 30, abstract only); transfer to the baby usually complete by 2 min (n 26,
//     weighed, abstract only)                                 TIMELINE "rhythms" and row post.cord; note 31 §8a; note 32 §4
//   the cord is cut at a median 45 s vs 180 s in the one trial (n 54)   note 28 §7b (card only, never drawn)
//   placenta and membranes born median 4-6 min (active or unselected management), 15 min (physiological
//     management; 849 v 846 in one trial; just under half of that arm achieved it)   note 31 §8b
//   placenta as born: untrimmed, with cord and membranes, median 650-700 g at 38-42 weeks (Danish registry,
//     611,418; P50 670 g at 40 weeks); trimmed 520 g (one series of 210); the textbook 400-600 g (Moore) /
//     500-600 g (Sadler) is a trimmed range; 15-25 cm across; ultrasound thickness about 40 mm (textbook
//     "about 3 cm")                                           note 31 §4a, §10; fact sheet ch. 11 (line 811)
//   the maternal flow at the placental site stops right after the child is born (62, abstract only)   note 31 §8c
//   the one image of a placenta leaving is two MRI frames of one birth                                  note 28 §2c
//   membranes at term: amnion about 44 um, chorion about 188 um (cited)                                note 31 table, row GA 40 wk
//   cord: median length at 40 weeks 57.5-62 cm, middle 90 % about 40-85 cm (797,096 in Norway); about
//     0.2 coils per cm                                        note 23 §3; note 31 §6c; fact.band.cord-length, fact.band.cord-coils
//   first breath: inspiratory pressure about -52 +- 26 cmH2O, volume about 38 +- 18 mL, about 35 mL of lung
//     fluid squeezed out in a vaginal birth; contested; cited from summaries     fact sheet ch. 13 table; note 07 §2f
//   the umbilical vessels close in seconds to minutes (textbook); the reversals of the first breath are
//     inside the child, not in the cord                       fact sheet ch. 13; fact.13.cord-does-not-reverse
//   heart rate median 175 a minute at 61 s after birth        TIMELINE "rhythms"; note 32 §2e (the beat drawn on the cord is slower)
//   newborn length 49.4 cm at term (INTERGROWTH)              note 27 §7
//   one trial of Leboyer's methods: crying 6 v 7.5 min in the first hour (n 54)     note 28 §7e
//   separated after 15-20 min: correct first sucking 7 of 34 vs 24 of 38 (72, not randomised)   note 28 §4e (card only)
//
// Contradictions kept in the words: the cry is "from the first seconds, stopping at a median 2 min" (28
// babies on video) and "the first cry at a median 28 s" (496, stopwatch, high-risk hospitals): different
// settings, both written. The placenta's weight: 650-700 g untrimmed vs 400-600 g textbook (trimmed).
// The older arterial/venous cord figures (20-25 s, 3 min) are contested and not used.

// The school's fourth step (corpus note 44): a division of birth into four stages by William Emerson and Franklyn Sills, further worked out
// by Ray Castellino. Its fourth stage begins with the head's birth (chapter 12) and runs on past the cord and the placenta into bonding
// (Sills, Foundations in Craniosacral Biodynamics 2, ch. 4, L2341-2343 of the extract; Zamurut, podcast 071: "until ... family get to go
// home"). Here it is only a crayon line over the strip with a card; nothing on the strip is changed or measured by it.
// Added from Grossinger 2000 via corpus note 41: one lineage story, fact.13.placenta-into-death (Parvati quoted). The change of the circulation at the
// first breath was not added: the corpus does not confirm it.

import { grab, put } from './state.js';
import { tr, trn, fmtNum } from '../i18n/i18n.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, rngFor } from '../draw/rng.js';
import { crayonTextCanvas, CRAYON_FONT } from '../draw/hand.js';
import { textWidth, thinLabels } from '../draw/measure.js';
import { hardIdsForChapter } from '../data/hard.js';
import { drawBody, bodyGeometry, drawCord, cordVia, drawPlacentaDisc, POSES, blendPose } from './body.js';

const sm = smoothstep;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => x * x * (3 - 2 * x);
const TAU = Math.PI * 2;
// the school's words in crayon, written once per text and size (a memo; draw stays a function of the state)
const CRAYON_MEMO = new Map();
function crayonWords(e, key, text, size) {
  const dpr = e.dpr || 1, k = key + '|' + text + '|' + size + '|' + dpr;
  let c = CRAYON_MEMO.get(k);
  if (!c) {
    if (CRAYON_MEMO.size > 40) CRAYON_MEMO.clear();
    const m = document.createElement('canvas').getContext('2d');
    m.font = `${size}px ${CRAYON_FONT}`; // i18n-skip: font
    const o = { size, lh: size * 1.25, w: Math.ceil(m.measureText(text).width) + 6, h: Math.ceil(size * 1.5), dpr, color: PALETTE.layer };
    c = { cv: crayonTextCanvas(rngFor(e.seed, 'c13', key), [text], o), w: o.w, h: o.h };
    CRAYON_MEMO.set(k, c);
  }
  return c;
}

// ---- the hour, in seconds after the birth -----------------------------------
const E = {
  breath: 14, cry: 28, pulse: 68, cryEnd: 120, flowEnd: 270, eyes: 210, active: 480,
  placStart: 810, placeBorn: 900, look: 900, root: 1020, hand: 1080,
  crawl: 2160, lick: 2580, suckle: 3720, sleep: 4200,
};
const T_MAX = 5400; // 90 minutes
// the child's first pose: as chapter 12 leaves it on her chest, the knees drawn under it and the feet lying back along her (ours, fitted to
// chapter 12's last picture); it eases into the pose of the rest of the hour while the eyes open, before the child becomes active
const OPEN_POSE = { ...POSES.prone, leg: [-25, 140, 60], legF: [-25, 130, 50] };
const poseAt = (T) => { const k = sm(E.eyes - 60, E.active - 60, T); return k <= 0 ? OPEN_POSE : k >= 1 ? 'prone' : blendPose(OPEN_POSE, 'prone', k); };

// the strip: units 0-30 are the first two minutes (seconds), 30-120 the rest (minutes)
const U_MAX = 120;
const toU = (T) => (T <= 120 ? T * 0.25 : 30 + (T / 60 - 2) * (90 / 88));
const fromU = (u) => (u <= 30 ? u * 4 : (2 + ((u - 30) * 88) / 90) * 60);

// ---- the picture (world units are ours, about one to the millimetre) ---------------
// She half sits up, seen from the side, her front towards the right: her trunk runs down to the right at PSI, her
// head up to the left. (u, v) are her own axes: u down her trunk from the base of her neck, v out from her front.
const PSI = (22 * Math.PI) / 180;
const DD = [Math.cos(PSI), Math.sin(PSI)];
const NR = [Math.sin(PSI), -Math.cos(PSI)];
const O = [-330, -40];
const W2 = (u, v) => [O[0] + u * DD[0] + v * NR[0], O[1] + u * DD[1] + v * NR[1]];
const FRONT = [[-60, 44], [0, 58], [60, 80], [112, 116], [172, 150], [226, 120], [282, 90], [340, 92], [400, 108], [460, 96], [520, 66], [580, 36], [650, 12]];
const BACKL = [[-60, -60], [0, -80], [80, -102], [200, -97], [320, -80], [440, -82], [520, -108], [580, -100], [650, -60]];
const tabU = (T, u) => {
  if (u <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (u <= T[i][0]) { const t = (u - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); const e = t * t * (3 - 2 * t); return lerp(T[i - 1][1], T[i][1], e); }
  return T[T.length - 1][1];
};
const fv = (u) => tabU(FRONT, u);
const BED = 262; // the bed, under her
const PL_R = 100; // half the width of the placenta, about 20 cm across (15-25 cm)
const P_IN = [196, 196]; // where it lies before it is born, inside her (white paper)
const P_OUT = [206, 344]; // where it lies after, on the bed in front of her lap
const X_EXIT = [243, 172]; // where the cord leaves the line of her lap: from here to the placenta inside her, white paper

// a closed outline around a path, with rounded ends; wf(s) is the half width
function ribbon(pts, wf) {
  const n = pts.length, Lf = [], Rt = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l; ty /= l;
    const w = wf(i / (n - 1));
    Lf.push([pts[i][0] - ty * w, pts[i][1] + tx * w]);
    Rt.push([pts[i][0] + ty * w, pts[i][1] - tx * w]);
  }
  const t1 = [pts[n - 1][0] - pts[n - 2][0], pts[n - 1][1] - pts[n - 2][1]], l1 = Math.hypot(...t1) || 1;
  const w1 = wf(1), t0 = [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]], l0 = Math.hypot(...t0) || 1, w0 = wf(0);
  return [
    ...Lf,
    [pts[n - 1][0] + (t1[0] / l1) * w1 * 0.9, pts[n - 1][1] + (t1[1] / l1) * w1 * 0.9],
    ...Rt.reverse(),
    [pts[0][0] - (t0[0] / l0) * w0 * 0.9, pts[0][1] - (t0[1] / l0) * w0 * 0.9],
  ];
}
const circPts = (x, y, r, n = 10) => Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r]);
const rotp = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
// two-link reach: the elbow of an arm whose hand is at `target` (the elbow on the side `below`: lower on the page)
function reach2(S, target, l1, l2) {
  const dx = target[0] - S[0], dy = target[1] - S[1];
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(l1 - l2) + 1), (l1 + l2) * 0.998);
  const a0 = Math.atan2(dy, dx), A = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const cands = [a0 + A, a0 - A].map((a) => [S[0] + Math.cos(a) * l1, S[1] + Math.sin(a) * l1]);
  const el = cands[0][1] > cands[1][1] ? cands[0] : cands[1];
  return { elbow: el, wrist: [S[0] + Math.cos(a0) * d, S[1] + Math.sin(a0) * d] };
}
// her head in profile, facing right, in its own frame (centre of the head at 0, 0; y down). No features: a line.
const HEAD = [[-95, -5], [-90, -58], [-62, -100], [-20, -120], [28, -116], [66, -88], [86, -52], [94, -26], [96, -12], [118, 8], [100, 18], [102, 34], [88, 60], [64, 88], [30, 102], [-8, 94], [-40, 70], [-70, 40], [-90, 20]];

// ---- what the child does, as the hour passes ---------------------------------
function stageWords(T) {
  if (T < E.breath) return tr('the first seconds');
  if (T < E.cry) return tr('the first breath');
  if (T < E.cryEnd) return tr('crying');
  if (T < E.eyes) return tr('resting');
  if (T < E.active) return tr('eyes open');
  if (T < E.look) return tr('active');
  if (T < E.root) return tr('looks at the breast');
  if (T < E.crawl) return tr('rooting, hand to mouth, resting between');
  if (T < E.lick) return tr('crawling');
  if (T < E.suckle) return tr('at the breast, licking and touching');
  if (T < E.sleep) return tr('some begin to suckle');
  return tr('asleep');
}
const mins = (T) => {
  if (T < 120) return trn(Math.round(T), '{n} second', '{n} seconds');
  const m = Math.round(T / 60);
  return trn(m, '{n} minute', '{n} minutes');
};

const SCENE = {
  id: 'c13',
  chapter: 13,
  title: tr('Arrival'),
  blurb: tr('the first breath, the cord, the placenta, skin to skin, the first hour'),
  built: true,
  last: true,
  stripRows: (w) => (w < 600 ? 1.25 : 1), // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: tr('Let the hour pass, or move along it with the line below. Hold anything to ask.'),
  thresholdText: tr('The child is asleep on her chest. The journey rests here.'),

  clocks: [
    { id: 'minutes', label: tr('The minutes'), rate: 6, sentence: tr('One second here is six seconds there. The first two minutes pass in twenty seconds, the hour and a half in fifteen minutes.') },
    { id: 'hour', label: tr('The hour'), rate: 15, sentence: tr('One second here is fifteen seconds there. The hour and a half passes in six minutes.') },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. The first breath comes after fourteen seconds, as a median.') },
  ],
  defaultClock: 'minutes',

  rungs: [
    { id: 'both', label: tr('Mother and child'), x: 40, y: 20, span: 1120, spanUm: null },
    { id: 'child', label: tr('The child'), x: -90, y: -60, span: 600, spanUm: null },
    { id: 'cord', label: tr('The cord and the placenta'), x: 200, y: 160, span: 900, spanUm: null },
  ],
  defaultRung: 0,

  factoids: [
    { id: 'fact.13.first-breath', at: 6 },
    { id: 'fact.13.cord-two-answers', at: 30 },
    { id: 'fact.13.placenta-born', at: 80 },
    { id: 'fact.band.placenta-is-the-childs', at: 120 },
    { id: 'fact.13.breast-before-face', at: 190 },
    { id: 'fact.13.placenta-into-death', at: 230 },
    { id: 'fact.13.golden-hour', at: 280 },
  ],

  hard: hardIdsForChapter(13),

  invented: [
    tr('every shape: her body, head, arm and hand, how she lies, the child, its limbs and how it lies, the cord and its coils, the placenta, its vessels and its membranes (no measured shape of any of them is held)'),
    tr('how the child moves: the swell of the first breath, the small movements, the way it crawls and where it goes, how long the crawl lasts (only the minute each thing first appears is measured), and the slow breathing'),
    tr('the arcs of the cry, and that they stop at two minutes (the median at which crying stopped in 28 babies)'),
    tr('the beat along the cord, which is slower than the real one, and the small drifting dots after it stops'),
    tr('the way the placenta comes away and out, and the minutes in which it does so (only when it is born is measured)'),
    tr('which of the two timings for the placenta is drawn: 15 minutes, the median with physiological management; the 4 to 6 minutes of active management is in its card'),
    tr('the color of everything, and the placenta cooling slowly after it is born'),
    tr('the two scales of the line below, which join at two minutes'),
    tr('the speeds: six times, fifteen times, as it happens'),
    tr('where the cord leaves the page and the white place where the placenta lies before it is born'),
  ],

  create(env) {
    return {
      e: env,
      T: 0,
      life: 0,
      dragAt: -99,
      bAt: null, // wall time at which the first breath began (for its swell)
      reached: false,

      update(dt, e) {
        this.life += dt;
        const was = this.T;
        if (this.life - this.dragAt > 0.5) this.T = Math.min(T_MAX, this.T + dt * e.clock.rate);
        if (was < E.breath && this.T >= E.breath) this.bAt = this.life;
        if (this.T < E.breath) this.bAt = null;
        if (this.T >= E.sleep) this.reached = true;
      },

      updateRungs(e) { this.fitRungs(e); },

      // the camera: each rung shows a box of the picture, fitted to the area the shell leaves
      fitRungs(e) {
        const f = e.free;
        if (!f || !f.w) return;
        const narrow = f.w < 600;
        // the free area is clear of the bars, the age line, the strip rows and the band
        const area = narrow
          ? { x0: f.x0 + 6, x1: f.x1 - 6, y0: f.y0 + 4, y1: f.y1 - 4 }
          : { x0: f.x0 + 20, x1: f.x1 - 20, y0: f.y0 + 4, y1: f.y1 - 4 };
        const boxes = [[-480, 420, -350, 440], [-300, 200, -280, 190], [-40, 440, -30, 440]];
        const vcx = e.view.cx ?? f.cx, vcy = e.view.cy ?? f.cy;
        const aw = area.x1 - area.x0, ah = area.y1 - area.y0;
        boxes.forEach(([x0, x1, y0, y1], i) => {
          const sc = Math.min(aw / (x1 - x0), ah / (y1 - y0));
          const r = SCENE.rungs[i];
          r.span = Math.min(f.w, f.h) / sc;
          const acx = (area.x0 + area.x1) / 2, acy = (area.y0 + area.y1) / 2;
          r.x = (x0 + x1) / 2 - (acx - vcx) / sc;
          r.y = (y0 + y1) / 2 - (acy - vcy) / sc;
          r.follow = i === 0 ? 0 : 0;
        });
      },

      // ---------------------------------------------------------- geometry
      G(e) {
        const T = this.T, life = this.life;
        const bre = e.breath ?? 0;
        // the child: lies along her chest, belly to her; crawls up it from the minute 36, its head at her breast
        const sleepA = sm(E.sleep - 120, E.sleep + 180, T);
        const q = ease(clamp01((T - E.crawl) / (E.lick - E.crawl)));
        const headU = lerp(300, 168, q) + 6 * sleepA;
        const cu = headU + 172;
        // movement: relaxed after the cry, active from 8 min, resting between bouts later, crawling, asleep
        const rest = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(life * 0.34 + 1.3));
        let wig = 0.16 * sm(E.cryEnd, E.eyes, T) + 0.6 * sm(E.active - 30, E.active + 60, T) * lerp(1, rest, sm(1000, 1100, T));
        const crawlA = sm(E.crawl - 20, E.crawl + 40, T) * (1 - sm(E.lick - 40, E.lick + 20, T));
        wig = Math.max(wig, crawlA);
        wig *= 1 - sleepA;
        const handMouth = sm(E.hand - 20, E.hand + 40, T) * (1 - sm(E.crawl - 30, E.crawl, T)) * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(life * 0.5))) * (1 - sleepA);
        const swell = this.bAt == null ? 0 : (() => { const x = (life - this.bAt) / 3; return x < 0 || x > 1 ? 0 : Math.sin(Math.PI * Math.pow(x, 0.7)); })();
        const bPer = lerp(1.9, 3.6, sleepA);
        const breathe = (T >= E.breath ? 0.5 + 0.5 * Math.sin((TAU * life) / bPer) : 0) * 0.35 + 0.65 * swell;
        const looking = sm(E.look - 40, E.look + 80, T) * (1 - 0.6 * sleepA);
        const lickA = sm(E.lick - 30, E.lick + 60, T);
        const cryA = sm(E.cry - 2, E.cry + 3, T) * (1 - sm(E.cryEnd - 8, E.cryEnd + 6, T));
        const wv = Math.sin(life * 2.1), wv2 = Math.sin(life * 1.7 + 1);
        const mouth = Math.max(0.75 * cryA * (0.6 + 0.4 * Math.sin(life * 3.1)), 0.35 * lickA * (1 - sm(E.sleep - 60, E.sleep, T)) * (0.5 + 0.5 * Math.sin(life * 2.2)), 0.25 * swell);
        const bo0 = {
          x: 0, y: 0, angle: 0, mirror: true, lengthMm: 355, weeks: 38, pose: poseAt(T), key: 'kid',
          swell: breathe, head: 0.28 - 0.55 * looking * (1 - 0.5 * lickA) + 0.12 * wig * wv, mouth,
          arm: 0.28 * wig * wv2, elbow: 0.2 * wig * wv, handToFace: handMouth,
          leg: crawlA * 0.4 * Math.sin(life * 2.3) + 0.1 * wig * wv, knee: crawlA * 0.35 * Math.sin(life * 2.3 + 1.6) + 0.1 * wig * wv2,
        };
        // turn the child so that its crown-to-rump line lies along her trunk (head up her chest), and lay its belly on her front
        const Bz = bodyGeometry({ ...bo0, swell: 0, head: 0, mouth: 0, arm: 0, elbow: 0, handToFace: 0, leg: 0, knee: 0 });
        const chord0 = Math.atan2(Bz.crown[1] - Bz.rump[1], Bz.crown[0] - Bz.rump[0]);
        const angle = Math.atan2(-DD[1], -DD[0]) - chord0;
        const cb = headU + 150;
        const onHer = W2(cb, fv(cb) + 4 + 3 * bre);
        const Ba = bodyGeometry({ ...bo0, angle });
        const bo = { ...bo0, angle, x: onHer[0] - Ba.belly[0], y: onHer[1] - Ba.belly[1] };
        const B = bodyGeometry(bo);
        // the centre of the child, a point that lies on its trunk (for the card and the camera)
        let cx = 0, cy = 0;
        for (const p of B.trunk) { cx += p[0]; cy += p[1]; }
        const C = [cx / B.trunk.length, cy / B.trunk.length];
        // her arm: from her shoulder, reaching for the child, then lying over its back (a reach of two links)
        const armA = sm(30, 150, T);
        const S = W2(46, -6);
        const restH = W2(cu - 30, fv(cu - 30) + 62 + 64);
        const reachH = W2(cu - 160, fv(cu - 160) + 300);
        const hand = [lerp(reachH[0], restH[0], armA), lerp(reachH[1], restH[1], armA) + 4 * bre];
        const ik = reach2(S, hand, 285, 255);
        const wr = ik.wrist, el = ik.elbow;
        const fd = [wr[0] - el[0], wr[1] - el[1]], fl = Math.hypot(...fd) || 1;
        void fd; void fl;
        // the hand lies along the child's back, its fingers towards her head (the hand goes with the child as it moves up her chest)
        const tip = [wr[0] - DD[0] * 96 + NR[0] * 6, wr[1] - DD[1] * 96 + NR[1] * 6];
        const armPts = [S, [(S[0] + el[0]) / 2, (S[1] + el[1]) / 2], el, [(el[0] + wr[0]) / 2, (el[1] + wr[1]) / 2], wr, tip];
        const armW = (u) => (u < 0.5 ? lerp(40, 30, u * 2) : u < 0.82 ? lerp(30, 22, (u - 0.5) / 0.32) : lerp(24, 17, (u - 0.82) / 0.18));
        const arms = [{ id: 'marm', pts: armPts, w: armW }];
        // her head turns a little towards the child as the minutes pass (ours)
        const look = 0.38 * sm(E.eyes, E.look + 200, T) * (1 - 0.1 * sleepA) + 0.05 * bre;
        // the placenta: inside (white paper) until it comes away and out, then lying beside her
        const away = sm(E.placStart, E.placeBorn + 40, T);
        const pc = [lerp(P_IN[0], P_OUT[0], away) + 26 * Math.sin(Math.PI * away), lerp(P_IN[1], P_OUT[1], away) + 40 * Math.sin(Math.PI * away) * 0];
        const rot = lerp(0.1, 0.18, away);
        const seen = sm(E.placStart + 30, E.placeBorn + 20, T);
        const tilt = 0.52;
        const ins = (() => { const r = rotp([-0.13 * PL_R, 0.08 * PL_R * tilt], rot); return [pc[0] + r[0], pc[1] + r[1]]; })();
        // the cord: from the child's belly, over her belly and her lap, to where it leaves her body, then to the placenta
        const bu = B.belly;
        const vias = [bu, W2(cb + 60, fv(cb + 60) + 16), W2(cb + 150, fv(cb + 150) + 14), W2(580, fv(580) + 12), W2(640, 36), X_EXIT];
        const beat = 1 - sm(E.pulse - 6, E.pulse + 4, T);
        const flow = sm(E.pulse - 4, E.pulse + 10, T) * (1 - sm(E.flowEnd - 30, E.flowEnd, T));
        const cordA = cordVia(vias, { length: 640, lam: 130, maxA: 22, side: -1 });
        const X1 = X_EXIT;
        const mid = [lerp(X1[0], ins[0], 0.5) - 6 + 20 * away, Math.max(lerp(X1[1], ins[1], 0.5), BED - 4)];
        const cordB = cordVia([X1, [X1[0] + 24, X1[1] + 46], [mid[0], mid[1]], ins], { length: 0, lam: 120 });
        return { T, life, C, B, bo, cb, arms, armPts, hand, S, el, wr, tip, look, sleepA, crawlA, wig, away, seen, pc, rot, tilt, ins, cordA, cordB, beat, flow, cryA, swell, cu, headU, looking };
      },

      focus() {
        const g = this.G(this.e);
        if (this.e.view.rungIndex === 1) return { x: g.C[0], y: g.C[1] };
        return { x: (g.B.belly[0] + g.pc[0]) / 2, y: (g.B.belly[1] + g.pc[1]) / 2 + 40 };
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = Math.max(v.scale, 1e-3);
        const G = this.G(e), T = G.T, B = G.B;
        const inv = (n) => n / sc;
        const st = 'invented';

        // ---- the bed and what she leans on: very quiet
        h.wash([[-640, BED], [760, BED], [760, BED + 150], [-640, BED + 150]], { key: 'bed', color: PALETTE.cream, washAlpha: 0.22, layers: 2, edge: false });
        h.stroke([[-640, BED], [760, BED]], { key: 'bedl', standing: st, alpha: 0.5, weight: 1.0, tag: false });
        const pillow = [W2(-120, -92), W2(-100, -150), W2(180, -200), W2(500, -200), W2(660, -130), W2(660, -112), W2(300, -112)];
        h.contour(pillow, { key: 'pil', standing: st, wash: PALETTE.mist, washAlpha: 0.2, alpha: 0.5, weight: 0.9, tag: false });

        // ---- her: a soft wash and a quiet line from her head to her lap; the thigh only begins, and fades; a breast only as the line of her front
        const fr = [], bk = [];
        for (let u = -60; u <= 620; u += 20) { fr.push(W2(u, fv(u))); bk.push(W2(u, tabU(BACKL, u))); }
        const H = W2(590, 0); // her hip
        const K = [H[0] + 430 * Math.cos(PSI), H[1] - 430 * Math.sin(PSI)]; // her knee (bent, up)
        const thp = (t) => [lerp(H[0], K[0], t), lerp(H[1], K[1], t)];
        const thick = (t) => lerp(88, 64, t);
        const thigh = (t1) => ribbon([thp(0), thp(t1 * 0.5), thp(t1)], (u) => thick(u * t1));
        for (let k = 0; k < 4; k++) h.wash(thigh(1 - 0.22 * k), { key: 'th' + k, color: PALETTE.apricot, washAlpha: 0.1, layers: 2, edge: false });
        const bodyPoly = [...fr, W2(620, -60), ...bk.slice().reverse()];
        h.wash(bodyPoly, { key: 'tor0', color: PALETTE.apricot, washAlpha: 0.24, layers: 3, edge: false });
        h.wash(bodyPoly, { key: 'tor1', color: PALETTE.blush, washAlpha: 0.12, layers: 2, edge: false });
        const line = { standing: st, tag: false, weight: 1.7 };
        h.stroke(fr, { key: 'frl', ...line, alpha: 0.92 });
        h.stroke(bk, { key: 'bkl', ...line, alpha: 0.92 });
        // the lap and the thigh, fading as they go on
        const tt = (t, side) => { const p = thp(t), nn = [Math.sin(PSI), Math.cos(PSI)]; return [p[0] + nn[0] * thick(t) * side, p[1] + nn[1] * thick(t) * side]; };
        [[0, 0.3, 0.9], [0.3, 0.55, 0.6], [0.55, 0.8, 0.28]].forEach(([a, b, al], i) => {
          h.stroke([a, (a + b) / 2, b].map((t) => tt(t, -1)), { key: 'tht' + i, ...line, alpha: al, weight: 1.4 });
          h.stroke([a, (a + b) / 2, b].map((t) => tt(t, 1)), { key: 'thb' + i, ...line, alpha: al * 0.8, weight: 1.2 });
        });
        void tt;
        // her head in profile and her neck: a line, hair, no face
        const pv = [-30, 92];
        const hc = [O[0] - 62, O[1] - 168];
        const HW = (p) => { const r = rotp([p[0] - pv[0], p[1] - pv[1]], G.look); return [hc[0] + pv[0] + r[0], hc[1] + pv[1] + r[1]]; };
        const head = HEAD.map(HW);
        const neck = ribbon([HW([-20, 70]), HW([-10, 150]), W2(-40, 0)], () => 34);
        h.wash(neck, { key: 'nk', color: PALETTE.apricot, washAlpha: 0.18, layers: 2, edge: false });
        h.contour(head, { key: 'hd', standing: st, wash: PALETTE.apricot, washAlpha: 0.3, tag: false, weight: 1.6, alpha: 0.95 });
        h.wash([HW([-95, -5]), HW([-90, -58]), HW([-62, -100]), HW([-20, -120]), HW([28, -116]), HW([60, -92]), HW([30, -84]), HW([-10, -70]), HW([-50, -40]), HW([-76, 0]), HW([-90, 30])], { key: 'hair', color: PALETTE.plum, washAlpha: 0.24, layers: 2, edge: false });

        // ---- the placenta's white place, inside her (nobody has seen this), fades as it comes out
        const inA = 1 - G.seen;
        if (inA > 0.02) {
          h.blob(P_IN[0], P_IN[1], PL_R * 0.95, PL_R * 0.95 * 0.55, { key: 'pin', standing: 'unseen', irregular: 0.03, n: 16, tag: false, alpha: inA });
          if (v.span < 1500) {
            h.label(tr('the placenta, still inside her'), P_IN[0], P_IN[1] + PL_R * 0.52 + inv(40), { key: 'lab.pin1', size: 12, align: 'center', alpha: inA * 0.95, color: '#6f675c' });
          }
        }
        // ---- the placenta and its membranes, once they are out in the open, on the bed
        const pa = G.seen;
        if (pa > 0.02) {
          h.wash(circPts(G.pc[0], G.pc[1] + 14, PL_R * 1.55, 14).map(([x, y]) => [x, G.pc[1] + 10 + (y - G.pc[1]) * 0.4]), { key: 'cloth', color: PALETTE.mist, washAlpha: 0.18 * pa, layers: 2, edge: false });
          drawPlacentaDisc(e, { x: G.pc[0], y: G.pc[1], r: PL_R, tilt: G.tilt, rot: G.rot, key: 'pla', cool: sm(E.placeBorn, 3600, T), alpha: pa, sheet: 1 });
          if (v.span < 1500) h.label(T >= E.placeBorn + 20 ? tr('the placenta, born') : tr('the placenta'), G.pc[0], G.pc[1] + PL_R * G.tilt * 1.5 + inv(24), { key: 'lab.pl', size: 13, align: 'center', alpha: pa });
        }

        // ---- the cord: from the child's belly over her belly and her lap; beyond her body white paper while the placenta is inside
        const still = 1 - clamp01(G.beat + G.flow * 0.6);
        void still;
        const cw = 13;
        drawCord(e, G.cordA, { key: 'cordA', width: cw, pitch: 50, beat: G.beat, phase: (this.life / 1.5) % 1 });
        if (inA > 0.02) h.stroke(G.cordB, { key: 'cordBu', standing: 'unseen', alpha: inA, tag: false });
        if (pa > 0.02) drawCord(e, G.cordB, { key: 'cordB', width: cw * 0.9, pitch: 50, alpha: pa, flareA: 0, flareB: 0.4 });
        // after the beat, a few dots drift along it for a while (invented)
        if (G.flow > 0.02) {
          g.save();
          g.fillStyle = PALETTE.graphite;
          const r = 1.9 / sc;
          const dots = this.dots ?? (this.dots = Array.from({ length: 9 }, (_, i) => ({ s0: i / 9 + 0.013 * ((i * 7) % 5 - 2), sp: 0.16 + 0.01 * ((i * 5) % 9) })));
          for (const d of dots) {
            const s = ((d.s0 + this.life * d.sp * 0.4) % 1 + 1) % 1;
            const i = Math.min(G.cordA.length - 1, Math.floor(s * (G.cordA.length - 1)));
            g.globalAlpha = 0.55 * G.flow;
            g.beginPath();
            g.arc(G.cordA[i][0], G.cordA[i][1], r, 0, TAU);
            g.fill();
          }
          g.restore();
        }

        // ---- her arm goes round behind the child (the upper arm along her side, faint); only her hand comes over its back
        {
          const P = G.armPts;
          h.contour(ribbon(P.slice(0, 3), (u) => lerp(40, 31, u)), { key: 'cmarmU', standing: st, wash: PALETTE.apricot, washAlpha: 0.2, tag: false, alpha: 0.85, weight: 1.4 });
          h.contour(ribbon(P.slice(2, 5), (u) => lerp(31, 22, u)), { key: 'cmarmF', standing: st, wash: PALETTE.apricot, washAlpha: 0.3, tag: false, alpha: 0.95, weight: 1.5 });
        }

        // ---- the child
        drawBody(e, G.bo);
        // her hand over its back: a mitten, a thumb, three fingers; the wrist goes back behind the child
        {
          const P = G.armPts, n = P.length;
          const wr = P[n - 2], tip = P[n - 1];
          const dx = tip[0] - wr[0], dy = tip[1] - wr[1], dl = Math.hypot(dx, dy) || 1;
          const ux = dx / dl, uy = dy / dl, nx = -uy, ny = ux;
          const at = (a, b) => [wr[0] + ux * a + nx * b, wr[1] + uy * a + ny * b];
          const hand = [at(-40, -17), at(0, -21), at(36, -26), at(74, -24), at(100, -14), at(112, 0), at(100, 13), at(70, 22), at(34, 25), at(0, 19), at(-40, 16)];
          h.contour(hand, { key: 'chand', standing: st, wash: PALETTE.apricot, washAlpha: 0.38, tag: false, alpha: 0.95, weight: 1.25 });
          h.stroke([at(18, 22), at(44, 34), at(66, 30)], { key: 'cthumb', standing: st, alpha: 0.8, weight: 1.0, tag: false });
          for (let i = -1; i <= 1; i++) h.stroke([at(70, i * 11), at(104, i * 11 + (i > 0 ? 2 : -1))], { key: 'cfg' + i, standing: st, alpha: 0.6, weight: 0.8, tag: false, smooth: false });
        }

        // the cry: arcs from the face, from 28 seconds to the median two minutes
        if (G.cryA > 0.02) {
          const hf = B.headFrame;
          const base = Math.atan2(hf.w[1], hf.w[0]);
          for (let k = 0; k < 3; k++) {
            const rr = B.headR * (1.35 + k * 0.38) + 4 * Math.sin(this.life * 2.6 + k);
            const arc = [];
            for (let j = -3; j <= 3; j++) arc.push([B.headC[0] + Math.cos(base + j * 0.2) * rr, B.headC[1] + Math.sin(base + j * 0.2) * rr]);
            h.stroke(arc, { key: 'cry' + k, standing: st, alpha: G.cryA * (0.85 - 0.2 * k) * (0.7 + 0.3 * Math.sin(this.life * 2.6 + k * 1.3)), tag: false, weight: 1 });
          }
        }

        // ---- the time strip, with two scales, and the stage in words
        this.drawClock(g, e, G);
      },

      clockSpec(e) {
        const portrait = e.width < e.height * 0.9;
        const T = this.T;
        const narrow = e.width < 600;
        const f = e.free;
        const tk = (at, label, up) => ({ at: toU(at), label, up });
        const ticks = narrow ? [
          tk(E.breath, tr('breath, cry'), true), tk(E.pulse, '', true), tk(120, '', true),
          tk(E.eyes, '', true), tk(E.active, '', false), tk(E.placeBorn, tr('placenta'), true), tk(E.crawl, tr('crawls'), false),
          tk(E.suckle, '', false), tk(E.sleep, tr('sleeps'), true),
        ] : [
          tk(E.breath, tr('first breath'), true), tk(E.cry, tr('first cry'), false), tk(E.pulse, tr('pulse stops by hand'), true),
          tk(120, '', false), tk(E.eyes, tr('eyes open'), true), tk(E.active, tr('active'), false), tk(E.placeBorn, tr('placenta'), true),
          tk(E.crawl, tr('crawls'), false), tk(E.lick, tr('at the breast'), true), tk(E.suckle, tr('suckles'), false), tk(E.sleep, tr('sleeps'), true),
        ];
        const R = e.regions.strip, x0 = R.x0 + (portrait ? 24 : 40), x1 = R.x1 - (portrait ? 24 : 40);
        // the words over and under the ticks keep 6 px apart and stay on the screen (measured); one that would not is left out.
        // Under the line (wide) the two scales' names stand in the same row: they stay, the ticks' words give way to them
        const xOf = (u) => x0 + ((x1 - x0) * u) / U_MAX, xj = xOf(30);
        const units = narrow ? [] : [{ x: (x0 + xj) / 2, label: tr('seconds'), keep: true }, { x: (xj + x1) / 2, label: tr('minutes'), keep: true }];
        for (const up of [true, false]) {
          const row = ticks.filter((t) => !!t.up === up).map((t) => ({ t, x: xOf(t.at), label: t.label })).concat(up ? [] : units).sort((a, b) => a.x - b.x);
          thinLabels(row, 11, { left: R.x0 - 4 }).forEach((u) => { if (u.t) u.t.label = u.label && u.x + textWidth(u.label, 11) / 2 <= R.x1 - 2 ? u.label : ''; });
        }
        return { portrait, narrow, ticks, x0, x1, y: e.regions.strip.line, T };
      },

      drawClock(g, e, G) {
        const S = this.clockSpec(e), T = G.T;
        const readout = tr('{time} after the birth, {stage}', { time: mins(T), stage: stageWords(T) });
        const L = e.strip({
          key: 'hour', from: 0, to: U_MAX, value: toU(T), step: 1, x0: S.x0, x1: S.x1, y: S.y,
          ticks: S.ticks, unitLabel: tr('after the birth'), readout, standing: 'woman',
          onChange: (u, phase) => {
            this.T = Math.max(0, Math.min(T_MAX, fromU(u)));
            this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life;
            if (this.T >= E.sleep) this.reached = true;
          },
        });
        // the join of the two scales, and what each is counting
        e.screen((c) => {
          const h = e.hand, xj = L.xOf(30);
          h.stroke([[xj - 3, L.y + 7], [xj + 1, L.y - 7]], { key: 'brk1', standing: 'woman', weight: 1, tag: false, smooth: false });
          h.stroke([[xj + 3, L.y + 7], [xj + 7, L.y - 7]], { key: 'brk2', standing: 'woman', weight: 1, tag: false, smooth: false });
          h.label(tr('seconds'), (L.x0 + xj) / 2, L.y + (S.narrow ? 34 : 20), { key: 'u1', size: 11, align: 'center', alpha: 0.7 });
          h.label(tr('minutes'), (xj + L.x1) / 2, L.y + (S.narrow ? 34 : 20), { key: 'u2', size: 11, align: 'center', alpha: 0.7 });
          // the school's fourth step goes on through the hour (a crayon line and its words, theirs)
          h.stroke([[L.x0, L.y - 27], [L.x1, L.y - 26]], { key: 'st4', standing: 'lineage', weight: 0.22, alpha: 0.5, tag: false, smooth: false });
          // (the long words where they keep clear of the readout and of the placenta's name on the bed, else the short ones; on a phone,
          // raised over the readout, at the right end, else at the left)
          const near = [[L.x0, L.y - 44, L.x0 + textWidth(readout, 12), L.y - 28]], sc = Math.max(e.view.scale, 1e-3);
          if (G.seen > 0.02 && e.view.span < 1500) {
            const t = T >= E.placeBorn + 20 ? tr('the placenta, born') : tr('the placenta'), p = e.toScreen(G.pc[0], G.pc[1] + PL_R * G.tilt * 1.5 + 24 / sc), lw = textWidth(t, 13);
            near.push([p[0] - lw / 2 - 4, p[1] - 13, p[0] + lw / 2 + 4, p[1] + 4]);
          }
          const short = tr('the school’s step 4 goes on');
          const forms = S.narrow ? [[short, 12, 'right'], [short, 12, 'left']] : [[tr('the school’s step 4 of four goes on through the hour'), 13, 'right'], [short, 13, 'right']];
          let pick = null;
          for (const [text, size, side] of forms) {
            const w = crayonWords(e, 'st4', text, size), x = side === 'left' ? L.x0 : L.x1 - w.w, yT = L.y - 27 - w.h - (S.narrow ? 22 : 2);
            const r = [x - 6, yT, x + w.w + 6, yT + w.h], clear = !near.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
            if (!pick || clear) pick = { w, x, yT, clear };
            if (clear) break;
          }
          const w = pick.w;
          c.save(); c.globalAlpha = 0.95; c.drawImage(w.cv, pick.x, pick.yT, w.w, w.h); c.restore();
        });
      },

      // ------------------------------------------------------ the cards
      elements(e) {
        const G = this.G(e), T = G.T, v = e.view;
        const out = [];
        const torso = [];
        for (let u = -60; u <= 650; u += 60) torso.push(W2(u, fv(u)));
        for (let u = 650; u >= -60; u -= 60) torso.push(W2(u, tabU(BACKL, u)));
        out.push({
          id: 'mother', label: tr('Her body'), standing: 'invented',
          shape: { type: 'poly', polys: [torso] },
          what: tr('The mother, half sitting up, seen from the side, with her child lying on her bare chest. Drawn plain, in a faint line: her face is a profile with no features.'),
          setting: tr('nothing here is measured; our drawing'),
          how: tr('How she sits, where her hands are and how she holds the child are drawn from imagination; no source gives a posture. What the sources give is that the babies in the Swedish film study lay naked on their mothers\' chests after spontaneous term births, and what they did there, minute by minute.'),
          source: 'corpus note 28 §5', // i18n-skip: citation
        });
        const bp = W2(172, 120);
        out.push({
          id: 'breast', label: tr('Her breast'), standing: 'invented',
          shape: { type: 'circle', x: bp[0], y: bp[1], r: 80 },
          what: tr('Her breast, drawn only as the line of her front. The child looks at it from about minute 15, licks and touches it from about 43.'),
          setting: tr('timings: 28 babies on video; the drawing: ours'),
          how: tr('In the Swedish film study of 28 newborns on their mothers, the first look at the breast came at a median of 15 minutes (25 babies; range 0 to 53), the first look at her face at 15.5 (24). Licking and touching the areola began at a median of 43 minutes (18 babies) and lasted a mean of 14 minutes. Size and place are drawn from imagination.'),
          source: 'corpus note 28 §5c, §5d', // i18n-skip: citation
        });
        out.push({
          id: 'arms', label: tr('Her arm and hand'), standing: 'invented',
          shape: { type: 'poly', polys: G.arms.map((a) => ribbon(a.pts, a.w)) },
          what: T < 150 ? tr('Her arm, reaching down toward the child.') : tr('Her arm and hand, resting on the child\'s back.'),
          setting: tr('nothing here is measured; our drawing'),
          how: tr('The sources describe the babies, not the mothers\' hands. Where they lie, and that they follow the child up the chest, is drawn from imagination. Her other arm is not drawn: it lies on the far side.'),
          source: 'corpus note 28 §5', // i18n-skip: citation
        });
        // the child
        const cw = this.childCard(T);
        out.push({
          id: 'child', label: tr('The child'), standing: 'invented',
          shape: { type: 'poly', polys: [G.B.trunk, G.B.head, G.B.polys.legN, G.B.polys.armN, G.B.polys.legF, G.B.polys.armF] },
          ...cw,
        });
        // the cord
        const beating = T < E.pulse, flowing = T >= E.pulse && T < E.flowEnd;
        out.push({
          id: 'cord', label: beating ? tr('The cord, beating') : flowing ? tr('The cord, the pulse gone') : tr('The cord, still'),
          standing: 'invented',
          shape: { type: 'poly', polys: [ribbon(G.cordA.map((p) => [p[0], p[1]]), () => 14), ...(G.seen > 0.3 ? [ribbon(G.cordB.map((p) => [p[0], p[1]]), () => 12)] : [])] },
          what: beating
            ? tr('The cord still joins the child to the placenta, and still beats. Blood goes to the placenta by two arteries and comes back by one vein.')
            : flowing
              ? tr('The cord no longer beats under the fingers. Where blood still moved on ultrasound, it moved for a few minutes more; here a few dots drift.')
              : 'The cord, still. Its vessels have narrowed and stopped. It still joins the child to the placenta, which is not yet born or has just been.', // i18n-skip: citation
          setting: tr('the beat: felt by hand in 345 births; the flow: ultrasound in 30; the drawing: ours'),
          how: tr('The pulse felt by hand stopped at a median of 68 seconds (range 10 to 403; 345 births). On ultrasound, blood still moved for a median of about 4½ to 5 minutes where it flowed at all (30 births, abstract only); the transfer to the baby is usually complete by 2 minutes (26 babies weighed, abstract only). The two ways of watching do not match. The vessels narrow and stop; the reversals of the first breath are inside the baby, not in the cord. At 40 weeks the median length is 57.5 to 62 cm (797,096 cords in Norway), coiled about one turn every five centimeters. In one trial the cord was cut at a median of 45 seconds in one group and 180 in the other (54 births); nothing of the kind is drawn here. The beat drawn is slower than the real one (a median of 175 a minute at 61 seconds), the dots and the coils are ours.'),
          source: 'corpus note 31 §8a, §6c; corpus note 32 §4, §2e; corpus note 23 §3; corpus note 28 §7b', // i18n-skip: citation
        });
        // the placenta
        const inside = G.seen < 0.5;
        out.push({
          id: 'placenta', label: inside ? tr('Where the placenta lies') : tr('The placenta'),
          standing: inside ? 'unseen' : 'invented',
          shape: { type: 'circle', x: G.pc[0], y: G.pc[1], r: PL_R * 1.2 },
          what: inside
            ? tr('The placenta, still inside her, joined to the child by the cord. Nobody has seen it here: the only image of one leaving is two MRI frames of a single birth.')
            : T < E.placeBorn + 60
              ? tr('The placenta, born. It grew from the same fertilized egg as the child, and its work is done: the child breathes, and the cord\'s vessels have narrowed and stopped. In this piece it counts as part of the child.')
              : tr('The placenta, born and lying beside her, its work done. It grew from the same fertilized egg as the child and counts here as part of the child. Its color cools slowly in the drawing.'),
          setting: tr('timing: women; weight: a national registry; the drawing: ours'),
          how: tr('Placenta and membranes were born at a median of 4 to 6 minutes with active or unselected management (12,979 and 7,121 births, abstracts) and of 15 minutes with physiological management (one trial of 1,695, abstract; just under half of that group achieved it); this picture shows the 15. Right after the child is born, the mother\'s blood flow at the placenta\'s site stops (62 births on ultrasound, abstract). As born it weighs a median of 650 to 700 g at 38 to 42 weeks, untrimmed, with its cord and membranes (611,418 births in Denmark, weighed wet). The textbook 400 to 600 g is a trimmed range: a series of 210 trimmed placentas had a median of 520 g. It is 15 to 25 cm across. The shape, the vessels and the way it comes away are ours: no measured picture of the delivered placenta is used. That the placenta, membranes and cord are the child\'s own body, which ends its work at birth, is the reading of the anatomist Jaap van der Wal.'),
          source: 'corpus note 31 §4a, §8b, §8c, §8d, §12; corpus note 28 §2c', // i18n-skip: citation
        });
        if (G.seen > 0.3) {
          const mem = circPts(G.pc[0] + 20, G.pc[1] + 30, PL_R * 1.5, 14).map(([x, y]) => [x, G.pc[1] + 20 + (y - G.pc[1] - 20) * 0.55]);
          out.push({
            id: 'membranes', label: tr('The membranes'), standing: 'invented',
            shape: { type: 'poly', pts: mem },
            what: tr('The membranes: the thin sac that held the child and the waters, born with the placenta. They hang from its rim.'),
            setting: tr('thickness: cited, one source; the drawing: ours'),
            how: tr('At term the amnion is about 44 micrometers thick and the chorion about 188 (cited). They grew from the same fertilized egg as the child, and are weighed with the placenta in the registry figure. Their shape here is a guess.'),
            source: 'corpus note 31 §8d, §10', // i18n-skip: citation
          });
        }
        // the strip
        const S = this.clockSpec(e);
        const tl = [[S.x0 - 12, S.y - 46], [S.x1 + 12, S.y + 44]].map(([sx, sy]) => [v.x + (sx - v.cx) / v.scale, v.y + (sy - v.cy) / v.scale]);
        out.push({
          id: 'clock', label: tr('The first hour and a half'), standing: 'woman',
          shape: { type: 'rect', x0: tl[0][0], y0: tl[0][1], x1: tl[1][0], y1: tl[1][1] },
          what: tr('The time after the birth, on two scales: the first two minutes in seconds, then the rest in minutes. The marks are the minutes at which things were first seen.'),
          setting: tr('first breath and cry: 496 births timed by stopwatch; the cord: 345; the rest: 28 babies on video'),
          how: tr('First breath at a median of 14 seconds after a vaginal birth and the first cry at 28 (496 newborns in two referral hospitals, many preterm or by cesarean). In 28 term babies on video in Sweden, crying stopped at a median of 2 minutes. Then, as medians of the first time each was seen: eyes open 3.5 minutes, active 8, rooting 17, hand to mouth 18, crawling 36 (21 of 28 crawled), licking and touching the areola 43 (18), suckling 62 (15 of 28), asleep 70 (all 28). The placenta: 4 to 6 minutes (active management) or 15 (physiological management). Each is a median of those who showed it; babies differ by many minutes. The film study is of undisturbed term births; no timings are held for the first hour after a cesarean.'),
          source: 'corpus note 32 §9; corpus note 28 §5c, §5d; corpus note 31 §8b', // i18n-skip: citation
        });
        // the school's fourth step, carried over the strip (a crayon line and its words)
        const wd = crayonWords(e, 'st4', S.narrow ? tr('the school’s step 4 goes on') : tr('the school’s step 4 of four goes on through the hour'), S.narrow ? 12 : 13);
        const t4 = [[S.x1 - wd.w, S.y - 27 - wd.h - (S.narrow ? 24 : 4)], [S.x1, S.y - (S.narrow ? 44 : 22)]].map(([sx, sy]) => [v.x + (sx - v.cx) / v.scale, v.y + (sy - v.cy) / v.scale]);
        out.push({
          id: 'school-step-4', label: tr('The school’s fourth step'), standing: 'lineage', standingWords: tr('A school’s division of birth into four steps, shown as theirs'),
          shape: { type: 'rect', x0: t4[0][0], y0: t4[0][1], x1: t4[1][0], y1: t4[1][1] },
          what: tr('The fourth of the school’s four steps goes on through this hour: the cord stops beating, the placenta is born, and the child and its mother meet. The school counts the birth of the head, seen in the last chapter, as its start.'),
          setting: tr('a teaching division; the medians on the line are measured, the school’s step is a naming'),
          how: tr('A division of birth into four stages by William Emerson and Franklyn Sills, further worked out by Ray Castellino; obstetrics divides by the opening of the cervix and names the head’s movements. Its fourth stage begins with the head’s birth and runs on past the placenta into bonding: until the family goes home (Zamurut, after Emerson) or through the early months (Sills). Obstetrics counts the placenta’s birth as the third stage and the hours after as recovery.'),
          source: 'corpus note 44', // i18n-skip: citation
        });
        return out;
      },

      childCard(T) {
        const common = tr('Medians of the first time each was seen among the babies who did it, in 28 term babies laid on their mothers after spontaneous births (video, Stockholm): crying stopped at 2 minutes, eyes open at 3.5, active at 8, looking at the breast at 15, rooting at 17, hand to mouth at 18, crawling at 36 (21 of 28 crawled), licking and touching the areola at 43, suckling at 62 (15 of 28 suckled during the recording), asleep at 70. The babies\' movements, how they lie and how they look are drawn from imagination; the face is only a closed eye and a small mouth, with no expression.');
        let what;
        if (T < E.breath) what = tr('The child, just born, lying on her chest, still joined to the placenta by the cord. It has not yet drawn its first breath.');
        else if (T < E.cry) what = tr('The first breath. The lungs, until now full of fluid, take in air; the chest swells.');
        else if (T < E.cryEnd) what = tr('The child cries. In the film study the crying lasted a median of 2 minutes.');
        else if (T < E.eyes) what = tr('The child rests after crying, on her chest.');
        else if (T < E.active) what = tr('The child\'s eyes are open. It lies on her chest, quiet.');
        else if (T < E.look) what = tr('The child is active: small movements of arms, legs and head.');
        else if (T < E.root) what = tr('The child looks at the breast. It looks at her face later.');
        else if (T < E.crawl) what = tr('The child turns its head, mouths, brings a hand to its mouth, and rests between.');
        else if (T < E.lick) what = tr('The child crawls up her chest, pushing with its legs, toward the breast.');
        else if (T < E.suckle) what = tr('The child is at the breast, licking and touching it.');
        else if (T < E.sleep) what = tr('The child is at the breast; some begin to suckle now, about half within the recording.');
        else what = tr('The child is asleep on her chest, her arms around it.');
        return {
          what,
          setting: tr('timings: 28 term babies on video, in Sweden, and 496 births timed in two hospitals; the drawing: ours'),
          how: (T >= E.breath && T < E.cryEnd ? tr('The first breath came at a median of 14 seconds after a vaginal birth and the first cry at 28 (19 and 31.5 after a cesarean; 496 newborns in two referral hospitals, many preterm: a high-risk group). In the video study crying began at once and stopped at a median of 2 minutes (28 babies). In the first breath the chest draws in about 38 mL against a pressure of about -52 cmH2O, and some 35 mL of lung fluid is squeezed out in a vaginal birth; those magnitudes are contested between studies (cited from summaries).') + ' ' : '') + common,
          source: 'corpus note 28 §5c, §5d; corpus note 32 §9; corpus note 07 §2f', // i18n-skip: citation
        };
      },

      // ---------------------------------------------------------- words
      state() {
        const o = { ...grab(this, ['T']), r: this.reached ? 1 : 0 };
        if (this.bAt != null) o.bAge = this.life - this.bAt;
        return o;
      },
      restore(s) {
        put(this, s, { T: [0, T_MAX] });
        this.dragAt = -99;
        this.bAt = this.T >= E.breath && Number.isFinite(s.bAge) ? this.life - Math.max(0, s.bAge) : null;
        this.reached = !!(s.r | 0) || this.T >= E.sleep;
      },

      describe(e) {
        const T = this.T;
        let s;
        if (T < E.breath) s = tr('A child has just been born and lies on its mother\'s bare chest, seen from the side, drawn plainly, with no expressions. A cord still joins it to the placenta inside her, which is a white outline: nobody has seen it there. The cord beats.');
        else if (T < E.cryEnd) s = tr('The child has breathed for the first time and is crying; small arcs leave its head. The cord beats at first, then stops beating under the fingers. Her arms come down onto its back.');
        else if (T < E.placeBorn) s = tr('The child rests on her chest, then opens its eyes and begins to move. The cord is still, and the placenta is still inside her.');
        else if (T < E.crawl) s = tr('The placenta has been born and lies beside her with its membranes, the cord running to it. The child looks at the breast, turns its head, mouths and brings a hand to its mouth, and rests between.');
        else if (T < E.lick) s = tr('The child crawls up her chest toward the breast, pushing with its legs. Her hands follow it. The placenta lies quietly beside her.');
        else if (T < E.sleep) s = tr('The child is at the breast, licking and touching it; some babies begin to suckle. Her arms are around it. The placenta lies beside her, its color cooling.');
        else s = tr('The child is asleep on her chest, her arms around it, the cord running to the placenta beside her. The hour and a half has come to rest.');
        const sp = e.clock.rate > 1 ? '' : ' ' + tr('The clock is set to the real pace.');
        return s + ' ' + tr('The line below counts the time after the birth; move along it to see the picture at another moment.') + sp;
      },

      done() { return this.reached; },

      actions() {
        return [
          { id: 'earlier', label: tr('Earlier'), disabled: this.T <= 0.5 },
          { id: 'later', label: tr('Later'), disabled: this.T >= T_MAX - 0.5 },
        ];
      },
      onAction(id) {
        const stops = [0, E.breath + 3, E.cry + 6, E.pulse + 4, E.cryEnd + 5, E.eyes + 5, E.active + 20, E.placeBorn + 30, E.root + 30, E.crawl + 40, E.lick + 40, E.suckle + 30, E.sleep + 20, T_MAX];
        const T = this.T;
        if (id === 'later') this.T = stops.find((x) => x > T + 1) ?? T_MAX;
        else this.T = [...stops].reverse().find((x) => x < T - 1) ?? 0;
        this.dragAt = this.life + 1.5;
        if (this.T >= E.sleep) this.reached = true;
      },

      onDrag(p, e) {
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        if (p.phase === 'start') return;
        const u = toU(this.T) + p.dx * p.scale * (U_MAX / (0.8 * e.width));
        this.T = Math.max(0, Math.min(T_MAX, fromU(Math.max(0, Math.min(U_MAX, u)))));
        if (this.T >= E.sleep) this.reached = true;
      },

      // for the layer of voices: the first breath and the cry, the cord (it stops beating), then the child on her chest
      voiceMoment() { return this.T < E.pulse ? 'breath' : this.T < E.eyes ? 'cord' : 'held'; },

      age() { return { days: 268, uncertain: true }; }, // the day of the birth, as in chapter 12

      size(e) {
        return {
          wholeMm: [575, 620],
          wholeLabel: tr('about 50 cm of child, a cord of 58 to 62 cm and a placenta 15 to 25 cm across'),
          innerMm: [490, 500],
          innerName: tr('the newborn\'s body'),
          setting: tr('living newborns at term; the cord measured after birth (797,096 in a national registry)'),
          source: 'corpus note 23 §3; corpus note 27 §7; corpus note 31 §10', // i18n-skip: citation
          standing: 'woman',
          how: tr('The cord\'s median at 40 weeks is 57.5 to 62 cm; the newborn\'s length is the international growth standard\'s 49.4 cm at term; the placenta is 15 to 25 cm across, textbook. There is no single length for the whole.'),
        };
      },

      band() {
        const T = this.T;
        if (T < E.breath) return { text: tr('Blood still comes to the child by the cord\'s vein and goes back by its two arteries.'), standing: 'animal' };
        if (T < E.pulse) return { text: tr('The child breathes. Blood still moves in the cord, and a hand on it feels the pulse until a median of 68 seconds.'), standing: 'woman' };
        if (T < E.flowEnd) return { text: tr('The hand no longer feels a pulse. On ultrasound blood still moved in the cord for a median of about 4½ to 5 minutes.'), standing: 'woman' };
        return { text: tr('Nothing comes through the cord now. Its vessels have narrowed and stopped.'), standing: 'animal' };
      },
    };
  },
};

export default SCENE;
