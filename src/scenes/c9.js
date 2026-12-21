// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 9, Being found (weeks 3-6; TIMELINE row 9: "a social event", 3 min).
//
// Nothing here can be drawn from a measurement except the child's size and the signals it gives. So the scene is
// about time and knowing: two lines side by side. Her line (above) counts from the first day of her last period,
// the way pregnancies are counted. The child's line (below) counts from fertilisation, two weeks later on the usual
// count. A mark on both is "the day of finding out"; the viewer slides it, and the whole child on that day is drawn
// in true proportion above, with its sac, its cord and its yolk sac, wherever a size was measured.
// The scene starts where chapter 8 ends (day 42 of her count: a curved body of a few millimetres in its sac) and
// lets the days pass towards day 49; any touch on the mark stops the clock until "Let the days pass".
// No day is called early or late; nothing about wanted or not, who is told, or how it is received is drawn or said:
// no study in the notes measures it (fact sheet ch. 9 "the social event: no source"). One culture's practice of
// receiving the news is a lineage card, not a measurement: fact.9.received-by-a-village (Somé; corpus note 65).
//
// FIGURES AND LOCATORS (fact sheet = docs/research/journey-fact-sheet-chapters-0-and-6-13.md;
// "note" = prenatal-psychology-corpus/notes/NN)
//   counting       her count: days from the first day of the last period. Child's count = hers - 14 (the notes' rule
//                  GA = PF + 2 weeks, a 28-day cycle with ovulation on day 14; off by days for one woman):
//                  fact sheet section 0 "Age conventions"; note 07 section 4 (via fact.all.counting-weeks)
//   cycles         mean 29.3 +- 5.2 d; 13 % of cycles exactly 28 d (612,613 cycles, 124,648 app users, BUL19);
//                  in 28-d cycles ovulation fell on day 15 in 27 %, day 16 in 21 %, day 14 in 20 %, spread of 10 days
//                  (27,210 ovulations, home LH tests, SOU20); 28 d entered for 23.3 % of cycles, real 12.4 %;
//                  under 1 % same length over 4 cycles, 52.3 % varied by 5 d or more (SOU20): note 37 section 2
//   signal         first urinary hCG 6-12 d after ovulation, 84 % on days 8-10 (141 pregnancies lasting >= 6 weeks);
//                  detected in half of clinical pregnancies by cycle day 25, in 80 % by day 28 (155, daily urine):
//                  fact sheet ch. 9 figures; note 26 sections 2c, 3b; fact.9.no-single-day
//   period due     day ~28 of her count = day ~14 after fertilisation; bleeding at implantation may be taken for a
//                  period; textbook consensus: fact sheet ch. 9; note 13 section 4
//   scan           sac on a vaginal scan from ~5 weeks of her count (textbook, note 13 section 4); first heartbeat
//                  window 20-35 d after fertilisation = days 34-49 of her count (8 studies, mostly IVF-dated,
//                  1990s, note 29 section 10); one series: 0 of 65 before day 34, 2 of 13 on day 35, 16 of 19 on
//                  day 36, all by day 37 (426 exams, abstract only, cited)
//   sizes, fixed   whole child 0.3-0.45 mm 7 d after ovulation (2 specimens), 0.75-0.96 mm at 12 d (4), 1.0-2.7 mm
//                  at 13-17 d (5); disc 0.1-0.2 mm: preserved specimens, Hertig-Rock series: TIMELINE row 7 and 8;
//                  note 31 section 2a, from note 18 section 2d. Day of her count = days after ovulation + 14 (usual count)
//   sizes, living  sac 19.0 mm (P5 14.0, P95 25.5) in week 6 of her count, 26.0 (16.5-35.5) in week 7; crown-rump
//                  3.5 (2.3-5.7) and 10.1 (5.3-14.8) mm; yolk sac 3.7 (3.1-4.7) and 4.3 (3.5-5.3) mm; n = 20,272
//                  and 2,969 pregnancies, transvaginal scans, IVF-dated, ended in a birth at term (Ouyang 2020):
//                  note 31 section 3a (table 3), 3b. The week's middle value is drawn for every day of that week.
//   band           plasma seeps into the outer layer from days 9-12 (preserved specimens, note 18 section 4.3); her
//                  blood flows freely among the villi only from about weeks 10-12 (abstracts): TIMELINE band
//                  paragraph; note 31 section 3d; fact.band.her-blood-comes-late
// Clock: 14,400 world seconds per second = 4 hours per second; days 20 to 49 would pass in about 3 minutes.

import { tr, fmtNum } from '../i18n/i18n.js';
import { textWidth, wrapText, thinLabels } from '../draw/measure.js';
import { grab, put, latchReached, reachedBit, reachedFrom } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { clamp } from '../draw/geom.js';
import { drawWholeChild } from './figures2.js';
import { spanWords } from '../shell/meta.js';
import { hardIdsForChapter } from '../data/hard.js';

// ---- the days (her count) --------------------------------------------------
const SHIFT = 14; // her count minus the child's count, on the usual count (mine)
const D_MIN = 20; // earliest the child's signal can be read in urine: ovulation + 6 days
const D_MAX = 49; // end of the window in which a first heartbeat was seen
const D_START = 44; // where chapter 8 ends: about day 30 after fertilisation, week 6 of her count and a little more
const AX_TO = 52; // the line runs a little past the last day
const STOPS = [21, 26, 28, 35, 42, 49];
const U = 1000; // world units (micrometres) per millimetre

const nGroup = (n) => fmtNum(n, { useGrouping: true });
const interpLog = (an, x) => {
  if (x <= an[0][0]) return an[0][1];
  for (let i = 1; i < an.length; i++) {
    if (x <= an[i][0]) { const t = (x - an[i - 1][0]) / (an[i][0] - an[i - 1][0]); return an[i - 1][1] * Math.pow(an[i][1] / an[i - 1][1], t); }
  }
  return an[an.length - 1][1];
};
// whole child (mm) drawn through the measured days; between them dotted
const SAC_ANCH = [[20, 0.15], [21, 0.375], [26, 0.855], [29, 1.85], [42, 19], [49, 26]];
const INNER_ANCH = [[26, 0.15], [42, 3.5]];

const FIXED_SOURCE = 'corpus note 31 §2a, from corpus note 18 §2d'; // i18n-skip: citation
const FIXED_WORDS = tr('Measured on preserved specimens, which shrink in fixing');
const FIXED = {
  21: { whole: [0.3, 0.45], label: tr('0.3 to 0.45 mm'), n: 2, po: 7, inner: [0.1, 0.2] },
  26: { whole: [0.75, 0.96], label: tr('0.75 to 0.96 mm'), n: 4, po: 12, inner: [0.1, 0.2] },
  band: { whole: [1.0, 2.7], label: tr('1.0 to 2.7 mm'), n: 5, po: tr('13 to 17') },
};
const LIVING = {
  6: { sac: 19.0, sacR: [14.0, 25.5], crl: 3.5, crlR: [2.3, 5.7], yolk: 3.7, yolkR: [3.1, 4.7], n: 20272 },
  7: { sac: 26.0, sacR: [16.5, 35.5], crl: 10.1, crlR: [5.3, 14.8], yolk: 4.3, yolkR: [3.5, 5.3], n: 2969 },
};

/** What is drawn and what is known for a day of her count. */
function model(D) {
  const day = Math.floor(D + 1e-6);
  const a = day - SHIFT; // days since fertilisation, on the usual count
  const m = { day, a, kind: 'between', sac: interpLog(SAC_ANCH, day), disc: 0, emb: 0, yolk: 0, amn: 0, standing: 'invented', discStanding: 'invented', fx: null, lv: null };
  if (day === 21 || day === 26) { m.kind = 'fixed'; m.fx = FIXED[day]; m.standing = 'specimen'; m.disc = 0.15; m.discStanding = 'specimen'; }
  else if (day >= 27 && day <= 31) { m.kind = 'fixed'; m.fx = FIXED.band; m.standing = 'specimen'; m.disc = interpLog(INNER_ANCH, day); }
  else if (day >= 42) {
    m.kind = 'living'; m.lv = LIVING[day >= 49 ? 7 : 6];
    m.sac = m.lv.sac; m.emb = m.lv.crl; m.yolk = m.lv.yolk; m.amn = m.emb * 1.3; m.standing = 'woman';
  } else if (day >= 32) { m.emb = interpLog(INNER_ANCH, day); m.amn = m.emb * 1.7; }
  else if (day >= 22) m.disc = day <= 26 ? 0.15 : 0;
  if (m.kind === 'between' && day >= 22 && day <= 25) m.disc = 0.15;
  return m;
}

/** Where the embryo sits in the sac (the same rule as drawWholeChild), in world units. */
function embryoAt(m) {
  if (!m.emb) return { x: 0, y: 0 };
  const R = (m.sac * U) / 2, ar = (m.amn * U) / 2;
  const away = -1.15 + Math.PI;
  const off = Math.max(0, (R - ar) * 0.4);
  return { x: Math.cos(away) * off, y: Math.sin(away) * off };
}

// The yolk sac's place: the figure's rule (beside the embryo, outside the amnion), but kept 0.8 mm clear of the sac's wall: the human yolk sac floats free in the space of the
// outer sac and never touches it (corpus note 55, section A2: Burton 2025, Cindrova-Davies 2017). The figure's own rule put it against the wall at week 7.
function yolkAt(m) {
  const R = (m.sac * U) / 2, ar = (m.amn * U) / 2, yr = (m.yolk * U) / 2, E = embryoAt(m);
  const ya = -1.15 + Math.PI * 0.62, ux = Math.cos(ya), uy = Math.sin(ya);
  const lim = R - yr - 0.8 * U, b = E.x * ux + E.y * uy, c = E.x * E.x + E.y * E.y - lim * lim;
  const d = Math.min(ar + yr * 1.4, -b + Math.sqrt(Math.max(0, b * b - c)));
  return { x: E.x + ux * d, y: E.y + uy * d, r: yr };
}

// ---- the band, one line of words -------------------------------------------
const BAND_A = tr('From about day 9 after ovulation, a little of her plasma seeps into the spaces of the child’s outer layer (preserved specimens).');
const BAND_B = tr('The early placenta lives on gland secretions and her plasma. Her blood flows freely among its branches only from about weeks 10 to 12 of her count (specimens, scans).');

// ---- layout (CSS px) ---------------------------------------------------------
function lay(env) {
  const f = env.free;
  const portrait = env.width < env.height * 0.9;
  const bandTop = env.regions.band.y0;
  const yC = env.regions.strip.y1 - 30; // the child's line, in the shell's strip rows (on a wide screen its words sit below it)
  const yM = yC - (portrait ? 64 : 74); // her line
  const width = portrait ? f.w - 64 : Math.min(f.w - 120, 940);
  const x0 = portrait ? f.x0 + 40 : f.cx - width / 2;
  const x1 = x0 + width;
  const X = (v) => x0 + ((x1 - x0) * v) / AX_TO;
  const top = f.y0 + 8, bottom = f.y1 - 8;
  return { f, portrait, x0, x1, X, yM, yC, bandTop, top, bottom, childY: top + (bottom - top) * 0.5 - (portrait ? 0 : 14) };
}

const FONT = 12;

export default {
  id: 'c9',
  chapter: 9,
  title: tr('Being found'),
  blurb: tr('The child has been there for weeks before anyone knows. Her count and its count, side by side.'),
  built: true,
  stripRows: 1.9, // rows the shell keeps under the picture for this scene's time strip (DEVELOPMENT.md, "The regions")
  hint: tr('Slide the day along her line, or let the days pass. Hold anything to ask how we know.'),
  thresholdText: tr('From here the child is the same child, known about. The next chapter is the body taking shape.'),

  clocks: [
    { id: 'weeks', label: tr('The weeks'), rate: 14400, sentence: tr('One second here is four hours there. The month from day 20 to day 49 would pass in about three minutes.') },
    { id: 'days', label: tr('The days'), rate: 3600, sentence: tr('One second here is one hour there. A day passes in about twenty-four seconds.') },
  ],
  defaultClock: 'weeks',

  rungs: [
    { id: 'whole', label: tr('The whole child'), x: 0, y: 0, span: 62000, follow: 1, spanUm: 62000 },
    { id: 'few', label: tr('A few millimeters'), x: 0, y: 0, span: 8000, follow: 1, spanUm: 8000 },
    { id: 'under', label: tr('Under a millimeter'), x: 0, y: 0, span: 1800, follow: 1, spanUm: 1800 },
  ],
  defaultRung: 0,

  factoids: [
    { id: 'fact.9.no-single-day', at: 22 },
    { id: 'fact.all.counting-weeks', at: 55 },
    { id: 'fact.9.received-by-a-village', at: 90 },
  ],

  hard: hardIdsForChapter(9),

  invented: [
    tr('the range the mark can stand on, days 20 to 49 of her count: from the earliest day the child’s signal can be read in urine to the end of the window in which a first heartbeat was seen'),
    tr('the two weeks between her count and the child’s: the usual count (a 28-day cycle, ovulation on day 14), which can be off by days for one woman'),
    tr('every size drawn between two measured days (dotted): the sac, the disc and the embryo are drawn at a size between their neighbors, with no number'),
    tr('the shapes: the sac as a circle, its fringe of villi (length and number), the amnion (its size and form), where the yolk sac lies (beside the embryo, outside the amnion and clear of the sac\'s wall, which it does not touch; the stalk\'s course), the cord (length, width, path), the flat disc, the curled silhouette of the embryo, the limb buds and the tail'),
    tr('the middle value of a week is drawn for every day of that week, so the sac changes only when a new week begins'),
    tr('colors, the washes, and the little bands on the lines (their height)'),
    tr('the speeds: four hours a second, or one hour a second; starting at day 42, where the last chapter ends; and the clock standing still once the mark has been touched'),
  ],

  create(env) {
    return {
      e: env,
      D: D_START,
      running: true,
      reached: false,
      life: 0,

      update(dt, e) {
        this.life += dt;
        if (this.running && this.D < D_MAX) {
          this.D = Math.min(D_MAX, this.D + (dt * e.clock.rate) / 86400);
        }
        if (this.D >= D_MAX - 0.0005) { this.D = D_MAX; this.reached = true; this.running = false; }
      },

      setDay(v, keepRunning = false) {
        this.D = clamp(Math.round(v), D_MIN, D_MAX);
        if (!keepRunning) this.running = false;
        latchReached(this, this.D >= D_MAX);
      },

      focus() {
        const e = this.e, L = lay(e), m = model(this.D);
        const sc = Math.max(e.view.scale, 1e-6);
        const p = e.view.rungIndex >= 1 ? embryoAt(m) : { x: 0, y: 0 };
        return { x: p.x, y: p.y + (e.free.cy - L.childY) / sc };
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand;
        const L = lay(e);
        const D = this.D, m = model(D), day = m.day;
        const A = (v) => L.X(v);

        // ---- the whole child, true proportion (world units: micrometres) ----
        const whole = drawWholeChild(e, {
          x: 0, y: 0, unit: U, key: 'child',
          sacMm: m.sac, embryoMm: m.emb || undefined,
          amnionMm: m.amn || undefined, amnionInvented: true,
          curl: day >= 49 ? 0.6 : 0.8, limbs: day >= 42 ? 'buds' : false, tail: day >= 42,
          standing: m.standing, villi: 'all',
        });
        if (m.yolk && whole?.embryo?.belly) { // the yolk sac and its stalk: after the figure's own, but clear of the wall
          const Yk = yolkAt(m), bl = whole.embryo.belly;
          h.stroke([bl, [(bl[0] + Yk.x) / 2 + (Yk.y - bl[1]) * 0.1, (bl[1] + Yk.y) / 2 - (Yk.x - bl[0]) * 0.1], [Yk.x, Yk.y]], { key: 'child.ystalk', standing: m.standing, alpha: 0.85, weight: 0.9, tag: false });
          h.blob(Yk.x, Yk.y, Yk.r, Yk.r, { key: 'child.yolk', standing: m.standing, wash: PALETTE.ochre, washAlpha: 0.4, irregular: 0.04, n: 12, tag: false });
        }
        if (m.disc > 0 && !m.emb) {
          const rx = (m.disc * U) / 2;
          h.blob(0, 0, rx, rx * 0.42, { key: 'disc', standing: m.discStanding, wash: PALETTE.clay, washAlpha: 0.4, tag: false, irregular: 0.05, n: 12, weight: 0.9 });
        }

        e.screen(() => {
          const aMark = day - SHIFT;
          const xm = A(D);

          // ---- under the child: what it is, in words ----
          // (a line wider than the free area is broken by measure)
          const cap = (L.portrait ? [] : this.caption(m)).flatMap((ln) => (textWidth(ln, FONT) > e.free.w - 16 ? wrapText(ln, e.free.w - 16, FONT) : [ln]));
          if ((m.sac * U) * e.view.scale < 36) cap.push(tr('use "Go closer" to see it larger'));
          const R = ((m.sac * U) / 2) * e.view.scale;
          const [, sy0] = e.toScreen(0, 0);
          let cy = sy0 + R + 20;
          cy = Math.min(cy, e.free.y1 - 8 - (cap.length - 1) * 15);
          cap.forEach((ln, i) => h.label(ln, e.free.cx, cy + i * 15, { key: 'cap' + i, size: FONT, align: 'center', alpha: i ? 0.8 : 0.95 }));

          // ---- her line: the ovulation days, then the shared strip ----
          const ov = [[A(13.6), L.yM - 6], [A(16.4), L.yM - 6], [A(16.4), L.yM + 6], [A(13.6), L.yM + 6]];
          h.wash(ov, { key: 'ovband', color: PALETTE.apricot, washAlpha: 0.55, edge: false });

          // ---- the child's line ----
          const y = L.yC;
          const xs = A(SHIFT), xe = A(AX_TO);
          h.stroke([[xs, y], [(xs + xe) / 2, y], [xe, y]], { key: 'cl.all', standing: 'animal', alpha: 0.55, weight: 0.8, tag: false, smooth: false });
          if (xm - xs > 3) h.stroke([[xs, y], [(xs + xm) / 2, y], [xm, y]], { key: 'cl.pass', standing: 'animal', weight: 1.5, tag: false, smooth: false });
          for (let k = 0; k <= 5; k++) {
            const x = A(SHIFT + 7 * k);
            h.stroke([[x, y - 4], [x, y + 4]], { key: 'cl.t' + k, standing: 'animal', alpha: 0.7, weight: 0.8, tag: false, smooth: false });
          }
          // its signal in her urine: ovulation + 6 to 12 days; the core is days 8 to 10 (84 %)
          const band = (v0, v1, key, alpha, wa, col) => h.contour([[A(v0), y - 7], [A(v1), y - 7], [A(v1), y + 7], [A(v0), y + 7]], { key, standing: 'woman', wash: col, washAlpha: wa, alpha, tag: false, weight: 0.7 });
          band(SHIFT + 6, SHIFT + 12, 'cl.signal', 1, 0.28, PALETTE.clay);
          h.wash([[A(SHIFT + 8), y - 6], [A(SHIFT + 10), y - 6], [A(SHIFT + 10), y + 6], [A(SHIFT + 8), y + 6]], { key: 'cl.core', color: PALETTE.clay, washAlpha: 0.5, edge: false });
          // what a scan can show: the sac from about day 35, the first heartbeat within days 34 to 49
          const sa = day >= 34 ? 1 : 0.5;
          band(34, 49, 'cl.scan', sa, 0.28, PALETTE.rose);
          h.stroke([[A(35), y - 10], [A(35), y + 10]], { key: 'cl.sac', standing: 'animal', alpha: sa, weight: 1.2, tag: false, smooth: false });
          h.label(tr('fertilized'), A(SHIFT) - 5, y - 11, { key: 'cl.l0', size: 11, align: 'right', alpha: 0.75 });
          h.label(tr('signal in her urine'), A((SHIFT + 6 + SHIFT + 12) / 2), y - 15, { key: 'cl.l1', size: 11, align: 'center', alpha: 0.8 });
          h.label(tr('seen on a scan'), A(41.5), y - 15, { key: 'cl.l2', size: 11, align: 'center', alpha: 0.8 });
          if (!L.portrait) h.label(tr('its count: about {span} from fertilization', { span: spanWords(Math.max(0, aMark)) }), L.x0, y + 24, { key: 'cl.read', size: FONT, alpha: 0.9 });

          // ---- the mark on both lines ----
          h.stroke([[xm, L.yM + 8], [xm, (L.yM + y) / 2], [xm, y - 7]], { key: 'link', standing: 'invented', weight: 0.9, tag: false, smooth: false });
          h.blob(xm, y, 5, 5, { key: 'cl.now', standing: 'animal', wash: PALETTE.apricot, washAlpha: 0.7, tag: false, n: 8 });
        });

        // ---- her line: the shared strip carries the mark ----
        const weeks = [];
        for (let k = 1; k <= 7; k++) weeks.push({ at: 7 * k, label: tr('{n} wk', { n: k }), up: false });
        // the words over her line: the first, centred on day 0, would run past the screen's left edge in a longer language; it is then
        // written by us, moved in, and the next keeps a measured gap from it (else it is left out)
        const ups = [{ at: 0, label: tr('last period'), up: true }, { at: 14, label: tr('ovulation'), up: true }, { at: 28, label: tr('period due'), up: true }];
        const w0 = textWidth(ups[0].label, 11), xIn = Math.max(L.X(0), w0 / 2 + 4), moved = xIn > L.X(0) + 0.5, first = moved ? ups[0].label : null;
        if (moved) {
          ups.forEach((t) => (t.x = L.X(t.at)));
          ups[0].x = xIn; ups[0].keep = true;
          thinLabels(ups, 11, { gap: 6 });
          ups[0].label = '';
          e.screen(() => h.label(first, xIn, L.yM - 11, { key: 'her.first', size: 11, align: 'center', alpha: 0.75 }));
        }
        e.strip({
          key: 'her', from: 0, to: AX_TO, until: AX_TO, max: D_MAX, value: D, step: 1,
          x0: L.x0, x1: L.x1, y: L.yM,
          ticks: [...ups, ...weeks],
          readout: L.portrait ? undefined : tr('her count: {span} (day {day}) from her last period', { span: spanWords(day), day }),
          standing: 'woman',
          onChange: (v) => {
            this.setDay(v);
          },
        });
      },

      caption(m) {
        if (m.kind === 'living') {
          return [tr('about {sac} mm across the sac, the middle of {n} scans', { sac: fmtNum(m.lv.sac), n: nGroup(m.lv.n) }), tr('week {wk} of her count; only the size is measured, the shape is drawn', { wk: m.day >= 49 ? 7 : 6 })];
        }
        if (m.kind === 'fixed') {
          return [tr('{size} across, on preserved specimens', { size: m.fx.label }), tr('{po} days after ovulation (usual count)', { po: m.fx.po })];
        }
        return [tr('between two measured days: the size is drawn, not measured')];
      },

      // ------------------------------------------------------------ cards
      elements(e) {
        const L = lay(e), m = model(this.D), day = m.day;
        const out = [];
        const rect = (sx0, sy0, sx1, sy1) => {
          const [ax, ay] = e.toWorld(sx0, sy0), [bx, by] = e.toWorld(sx1, sy1);
          return { type: 'rect', x0: Math.min(ax, bx), y0: Math.min(ay, by), x1: Math.max(ax, bx), y1: Math.max(ay, by) };
        };
        const A = (x) => L.X(x);

        // her line and what sits on it
        out.push({
          id: 'her-line', label: tr('Her count'), standing: 'animal', standingWords: tr('A way of counting, not a measurement'),
          shape: rect(L.x0 - 8, L.yM - 16, L.x1 + 8, L.yM + 16),
          what: tr('Her count. Pregnancy is counted in days and weeks from the first day of the last period, a date she can know, not from the day the egg was fertilized, which nobody sees. The mark is the day of finding out; it can stand on any day from 20 to 49 here. Nothing is measured about who notices, who is told, or how it is received.'),
          setting: tr('a way of counting; the cycle lengths are from phone-app users'),
          how: tr('In 612,613 cycles of 124,648 app users (mostly in Sweden, Britain and the United States, aged 18 to 45) the cycle averaged 29.3 days, give or take 5.2, and 13% lasted exactly 28 days. In another study, of home ovulation-test users trying to conceive, 28 days was typed in for 23% of cycles; the real figure was 12%. Under 1% had the same length four cycles running, and 52% varied by five days or more.'),
          source: 'corpus note 37 §2', // i18n-skip: citation
        });
        out.push({
          id: 'ovulation', label: tr('Ovulation, as counted'), standing: 'woman',
          shape: rect(A(12.4), L.yM - 22, A(17.6), L.yM + 14),
          what: tr('The day the egg is released, counted here as day 14, the usual count. In cycles of exactly 28 days it fell on day 15 in 27 of every 100, on day 16 in 21 and on day 14 in 20, spread over ten days. So the child can be days older or younger than the count says.'),
          setting: tr('living women, home ovulation tests, trying to conceive (27,210 ovulations)'),
          how: tr('Ovulation was taken as the day after the urine hormone surge on a home test, in women in the United States and Britain. The shaded stretch is days 14 to 16 only.'),
          source: 'corpus note 37 §2', // i18n-skip: citation
        });
        out.push({
          id: 'period-due', label: tr('The period that does not come'), standing: 'animal', standingWords: tr('A textbook value, without a stated basis'),
          shape: rect(A(28) - 24, L.yM - 22, A(28) + 24, L.yM + 14),
          what: tr('Where the next period would start in a cycle of 28 days: day 28 of her count, day 14 of the child’s. Some bleeding around the time the child settles into the lining can be taken for a period.'),
          setting: tr('textbook, no study given'),
          how: tr('Textbooks give the missed period as the first sign and put a test at the end of the child’s second week. They say tests are usually not done until the period is a week late.'),
          source: 'corpus note 13 §4', // i18n-skip: citation
        });

        // the child's line
        out.push({
          id: 'child-line', label: tr('Its own count'), standing: 'animal', standingWords: tr('A way of counting, two weeks behind hers'),
          shape: rect(A(SHIFT) - 6, L.yC - 22, L.x1 + 8, L.yC + 32),
          what: tr('The child’s own count, from the day of fertilization. On the usual count it runs two weeks behind hers, so week 6 of her count is a child four weeks old. The two weeks assume ovulation on day 14; for one woman they can be off by days.'),
          setting: tr('a way of counting'),
          how: tr('Embryology counts from fertilization. Pregnancy, scans and due dates count from the last period. The rule between them is two weeks, for a cycle of 28 days.'),
          source: 'corpus note 07 §4', // i18n-skip: citation
        });
        out.push({
          id: 'signal', label: tr('Its signal in her urine'), standing: 'woman',
          shape: rect(A(SHIFT + 6) - 3, L.yC - 22, A(SHIFT + 12) + 3, L.yC + 12),
          what: tr('A hormone, hCG, made by the child’s outer layer once it has settled into the lining. It reaches her blood and her urine, and it is what a test reads. In 141 pregnancies that lasted at least six weeks it was first found in her urine 6 to 12 days after ovulation, on days 8 to 10 in 84%. The darker stretch is days 8 to 10.'),
          setting: tr('living women, daily urine samples'),
          how: tr('In 155 pregnancies followed with daily urine samples, the hormone could be found in half by day 25 of her cycle and in 80% by day 28. This is the child’s own signal.'),
          source: 'corpus note 26 §2c, §3b', // i18n-skip: citation
        });
        out.push({
          id: 'scan', label: tr('What a scan can show'), standing: 'woman',
          shape: rect(A(34) - 3, L.yC - 22, A(49) + 3, L.yC + 12),
          what: tr('A scan through the vagina can show the sac from about the fifth week of her count (day 35), and the first flicker of the heart somewhere between day 34 and day 49 (20 to 35 days after fertilization).'),
          setting: tr('living women, vaginal scans, mostly pregnancies dated from IVF'),
          how: tr('Eight studies from the 1990s give the window. In one series of 426 examinations no heartbeat was seen before day 34 (none in 65), two of 13 on day 35, 16 of 19 on day 36, and all by day 37 (read from an abstract only). The first beat is not a four-chambered heart; it has been described as a tube.'),
          source: 'corpus note 29 §10; corpus note 13 §4', // i18n-skip: citation
        });

        // the child
        const R = (m.sac * U) / 2;
        const emb = embryoAt(m);
        if (m.kind === 'living') {
          const lv = m.lv, wk = day >= 49 ? 7 : 6;
          out.push({
            id: 'sac', label: tr('The whole child: the sac'), standing: 'woman',
            shape: { type: 'circle', x: 0, y: 0, r: R * 1.06 },
            what: tr('The outer shell of the child, the sac, with the fringe of tiny branches (villi) on it. It grows from the fertilized egg, as the embryo inside does. It measures {sac} mm across in the middle of the pregnancies scanned this week (nine in ten between {lo} and {hi} mm).', { sac: fmtNum(lv.sac), lo: fmtNum(lv.sacR[0]), hi: fmtNum(lv.sacR[1]) }),
            setting: tr('living women, scans through the vagina, week {wk} of her count', { wk }),
            how: tr('{n} pregnancies dated from the day of embryo transfer in IVF, and all ended in a birth at term. The sac is measured across its inner edge, which is its cavity; the villi and the shell\'s thickness are not in the number.', { n: nGroup(lv.n) }),
            source: 'corpus note 31 §3a', // i18n-skip: citation
          });
          out.push({
            id: 'villi', label: tr('The fringe of villi'), standing: 'invented',
            shape: { type: 'ring', x: 0, y: 0, r0: R * 1.0, r1: R * 1.14 },
            what: tr('The fringe of tiny branches on the outside of the sac. At this age they cover the whole sac; later only the part that becomes the placenta keeps them. How many there are and how long they are is drawn from imagination.'),
            setting: tr('drawn; the arrangement comes from specimens and scans'),
            how: tr('Textbooks and specimens describe villi all round the sac in the first weeks and a thickened disc of them, the future placenta, from about weeks 8 to 10.'),
            source: 'corpus note 31 §3d', // i18n-skip: citation
          });
          const ar = (m.amn * U) / 2;
          out.push({
            id: 'amnion', label: tr('The amnion'), standing: 'invented',
            shape: { type: 'circle', x: emb.x, y: emb.y, r: ar },
            what: tr('The thin bag round the embryo, with fluid in it. Its size is not held for this week, so it is drawn dotted.'),
            setting: tr('drawn from imagination'),
            how: tr('No measured size of the amnion at this age is held. Only the sac, the embryo’s length and the yolk sac are measured.'),
            source: 'corpus note 31 §3c', // i18n-skip: citation
          });
          out.push({
            id: 'embryo', label: tr('The embryo'), standing: 'woman',
            shape: { type: 'circle', x: emb.x, y: emb.y, r: Math.max((lv.crl * U) * 0.5, 1) },
            what: tr('The embryo, curled, with the first buds of limbs and a short tail. Only its length is measured, {crl} mm from crown to rump in the middle of this week (nine in ten between {lo} and {hi} mm). The shape is drawn from imagination.', { crl: fmtNum(lv.crl), lo: fmtNum(lv.crlR[0]), hi: fmtNum(lv.crlR[1]) }),
            setting: tr('living women, scans, week {wk} of her count', { wk }),
            how: tr('The same {n} pregnancies. Crown to rump is measured on the scan; limb buds and a tail at this age are what textbooks say of an embryo of four to five weeks since fertilization.', { n: nGroup(lv.n) }),
            source: 'corpus note 31 §3a; corpus note 13 §2', // i18n-skip: citation
          });
          const Yk = yolkAt(m), yr = Yk.r;
          out.push({
            id: 'yolk', label: tr('The yolk sac'), standing: 'woman',
            shape: { type: 'circle', x: Yk.x, y: Yk.y, r: yr },
            what: tr('A small round bag on a stalk beside the embryo, outside its amnion. It measures {yolk} mm across in the middle of this week (nine in ten between {lo} and {hi} mm). What it does in a person is not settled; one proposal is that with the early villi it supplies the child before the placenta works.', { yolk: fmtNum(lv.yolk), lo: fmtNum(lv.yolkR[0]), hi: fmtNum(lv.yolkR[1]) }),
            setting: tr('living women, scans, week {wk} of her count', { wk }),
            how: tr('Measured at the middle of the bag’s wall. Other studies give slightly different sizes because the callipers sit at the inner or outer wall.'),
            source: 'corpus note 31 §3a, §3b', // i18n-skip: citation
          });
          out.push({
            id: 'cord', label: tr('The cord, first form'), standing: 'invented',
            shape: { type: 'circle', x: emb.x * 0.5 + Math.cos(-1.15) * R * 0.5, y: emb.y * 0.5 + Math.sin(-1.15) * R * 0.5, r: R * 0.35 },
            what: tr('A short stalk from the embryo to the wall of its sac, where the placenta will form. It is part of the child and it is the beginning of the cord. Its length, width and path are drawn from imagination.'),
            setting: tr('drawn from imagination'),
            how: tr('No length or width of the stalk for this week is held in the sources used. The cord is measured only later, at birth.'),
            source: 'corpus note 31 §6', // i18n-skip: citation
          });
        } else {
          const fx = m.fx;
          const sacWhat = fx
            ? tr('The whole child at this age: a ball of its outer layer, with cavities inside and a flat disc in the middle. It measures {size} across, in {n} specimens, {po} days after ovulation on the usual count (day {day} of her count).', { size: fx.label, n: fx.n, po: fx.po, day })
            : tr('The whole child between two days for which a size was measured. Its size here is drawn between the neighboring measured sizes, so it is dotted and has no number.');
          out.push({
            id: 'sac', label: tr('The whole child'), standing: m.standing, standingWords: fx ? FIXED_WORDS : undefined,
            shape: { type: 'circle', x: 0, y: 0, r: Math.max(R * 1.1, 1) },
            what: sacWhat,
            setting: fx ? tr('preserved specimens, {po} days after ovulation', { po: fx.po }) : tr('drawn between measured sizes'),
            how: fx
              ? tr('Embryos removed from the womb and preserved, one specimen to a row in the old collections (Hertig and Rock). Preserved tissue shrinks and can bend, and the ages are the collectors’ estimates. A size alive is not known for these days.')
              : tr('The specimens of days 7, 12 and 13 to 17 after ovulation, and the scans of week 6, are the measured points; this day lies between two of them.'),
            source: fx ? FIXED_SOURCE : 'corpus note 31 §2a, §3a', // i18n-skip: citation
          });
          if (m.emb) {
            out.push({
              id: 'embryo', label: tr('The embryo, drawn between sizes'), standing: 'invented',
              shape: { type: 'circle', x: emb.x, y: emb.y, r: Math.max(m.emb * U * 0.5, 1) },
              what: tr('The embryo, curled. Its length is drawn between the sizes measured on either side of this day, so it has no number here.'),
              setting: tr('drawn from imagination'),
              how: tr('The disc of days 7 to 12 and the embryo of week 6 are measured; between them the length is drawn, not measured.'),
              source: 'corpus note 18 §3k', // i18n-skip: citation
            });
          } else if (m.disc > 0) {
            out.push({
              id: 'disc', label: tr('The disc'), standing: m.discStanding, standingWords: m.discStanding === 'specimen' ? FIXED_WORDS : undefined,
              shape: { type: 'circle', x: 0, y: 0, r: Math.max(m.disc * U * 0.5, 1) },
              what: m.discStanding === 'specimen'
                ? tr('The disc, flat, in the middle of the child. It measures 0.1 to 0.2 mm across. It is what becomes the embryo; everything round it is the outer layer, the cavities and the bags.')
                : tr('The flat disc in the middle of the child. Its size is drawn between the measured ones, so it has no number.'),
              setting: m.discStanding === 'specimen' ? tr('preserved specimens') : tr('drawn between measured sizes'),
              how: m.discStanding === 'specimen' ? tr('Preserved specimens of days 7 to 12 after ovulation; the disc is 0.1 to 0.2 mm across and the shape is drawn flat.') : tr('The disc of days 7 to 12 is measured; later its size is not held for these days.'),
              source: m.discStanding === 'specimen' ? FIXED_SOURCE : 'corpus note 18 §3k', // i18n-skip: citation
            });
          }
        }
        return out;
      },

      // ------------------------------------------------------------ words
      state() { return { ...grab(this, ['D', 'running']), r: reachedBit(this) }; },
      restore(s) {
        put(this, s, { D: [D_MIN, D_MAX] });
        this.running = s.running === 1 && this.D < D_MAX;
        this.acc = undefined;
        this.reached = reachedFrom(s, this.D >= D_MAX - 0.0005);
      },

      describe(e) {
        const d = model(this.D).day;
        const r = e.view.rungIndex;
        let s;
        if (d < 28) {
          s = tr('Two counts, one above the other. Her line runs from the first day of her last period; the child’s line starts two weeks later, at fertilization. At this day her period is not yet due, and the child is a few days to two weeks old and smaller than a millimeter or about a millimeter across.');
        } else if (d < 34) {
          s = tr('Her period is due about now, and the child is about two weeks old. Its own signal, the hormone a test reads, could be found in the urine of four in five of the pregnancies followed in one study. The child is still only a few millimeters or less, drawn between the specimens that were measured.');
        } else if (d < 42) {
          s = tr('A scan can begin to show the sac, and the first flicker of the heart can be seen from about day 34. The child is about three weeks old since fertilization, drawn here between the specimens and the scans, because no size is held for these days.');
        } else {
          s = tr('The child of the last chapter, curled in its sac with a short cord, a yolk sac beside it and a fringe of villi. On the scan the sac is measured across, and so is the embryo. The child is about four weeks old since fertilization, in her sixth or seventh week.');
        }
        const z = r === 1 ? tr('You are close: the picture is about eight millimeters across.') : r === 2 ? tr('You are very close: the picture is under two millimeters across.') : '';
        const sp = e.clock.id === 'days' ? tr('The clock is set to the days: one second is one hour.') : '';
        return [s, z, sp, this.running ? '' : tr('The mark stays where you put it.')].filter(Boolean).join(' ');
      },

      done() { return this.reached; },

      // ------------------------------------------------------------ age, size, band (the shell shows them)
      age() {
        return { days: model(this.D).a, uncertain: true };
      },
      size() {
        const m = model(this.D);
        if (m.kind === 'living') {
          const lv = m.lv, wk = m.day >= 49 ? 7 : 6;
          return {
            wholeMm: lv.sacR, wholeLabel: tr('about {sac} mm across the sac (nine in ten: {lo} to {hi} mm)', { sac: fmtNum(lv.sac), lo: fmtNum(lv.sacR[0]), hi: fmtNum(lv.sacR[1]) }),
            innerMm: lv.crlR, innerLabel: tr('{crl} mm crown to rump ({lo} to {hi})', { crl: fmtNum(lv.crl), lo: fmtNum(lv.crlR[0]), hi: fmtNum(lv.crlR[1]) }), innerName: tr('the embryo'),
            setting: tr('living women, scans, week {wk} of her count; {n} pregnancies dated from IVF', { wk, n: nGroup(lv.n) }),
            source: 'corpus note 31 §3a', standing: 'woman', // i18n-skip: citation
          };
        }
        if (m.kind === 'fixed') {
          const fx = m.fx;
          return {
            wholeMm: fx.whole, wholeLabel: fx.label,
            ...(fx.inner ? { innerMm: fx.inner, innerLabel: tr('0.1 to 0.2 mm'), innerName: tr('the disc inside') } : {}),
            setting: tr('preserved specimens, {po} days after ovulation (usual count)', { po: fx.po }),
            source: FIXED_SOURCE, standing: 'specimen', standingWords: FIXED_WORDS,
          };
        }
        return null;
      },
      band() {
        const a = model(this.D).a;
        if (a < 9) return null;
        return { text: a < 14 ? BAND_A : BAND_B, standing: 'specimen' };
      },

      // ------------------------------------------------------------ actions and drag
      actions() {
        return [
          { id: 'earlier', label: tr('Earlier day'), disabled: this.D <= STOPS[0] - 0.5 },
          { id: 'later', label: tr('Later day'), disabled: this.D >= D_MAX - 0.5 },
          { id: 'run', label: tr('Let the days pass'), pressed: this.running, disabled: this.D >= D_MAX - 0.5 },
        ];
      },
      onAction(id) {
        const D = Math.floor(this.D + 1e-6);
        if (id === 'run') { this.running = !this.running && this.D < D_MAX; return; }
        let to = D;
        if (id === 'later') to = STOPS.find((x) => x > D) ?? D_MAX;
        else to = [...STOPS].reverse().find((x) => x < D) ?? STOPS[0];
        this.setDay(to);
      },
      onDrag(p, e) {
        if (p.phase === 'start') { this.running = false; this.acc = this.D; return; }
        if (p.phase === 'end') return;
        const dpx = p.dx * p.scale; // screen pixels, rightward is later
        const perPx = (D_MAX - D_MIN) / (0.8 * e.width);
        this.acc = clamp((this.acc ?? this.D) + dpx * perPx, D_MIN, D_MAX);
        this.setDay(this.acc, false);
      },
    };
  },
};
