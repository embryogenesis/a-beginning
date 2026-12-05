// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 0 - Before. The egg formed in the mother while she was a fetus in
// her own mother; the sperm ripening over about two months; the parents.
// Fact sheet "Chapter 0" (journey-fact-sheet-chapters-0-and-6-13.md l.126-229);
// TIMELINE.md "Three generations in one body"; facts fact.0.* in src/data.
//
// Four rungs, one montage (no one scale holds it; each rung sits in its own
// part of the world):
//   0 the three bodies   the mother's mother (pregnant), in her womb the
//                        daughter as a fetus, with a ring where her ovary is;
//                        beside them the mother, and the father. The egg is
//                        drawn as a dot sliding along a dotted arc of years.
//   1 the fetus          the same, close.
//   2 the ovary          cell scale: germ cells arrive, multiply, stop in the
//                        first division, are wrapped in one layer of cells.
//   3 the ten weeks      a sperm in the making, as a row of stages.
// Two clocks (a clock's rate is applied to whatever the rung counts): decades
// for the egg, weeks for the sperm. At the egg's pace the sperm's ten weeks
// are over in a blink; at the sperm's pace the egg's strip hardly moves.
//
// Figures and where they come from (setting: embryology textbooks; no
// measurement of a woman and no image of a fetal ovary is held):
//   germ cells first recognisable "before week 4" (to verify; not shown as a number)  MOMENTS fet.egg-cells (Larsen)
//   they move to the back wall of the body, weeks 4 to 6 after fertilisation          MOMENTS fet.egg-cells (Larsen)
//   they multiply "from only a few thousand to nearly 7 million", months 2 to 5        MOMENTS (Carlson ch.1); on screen only "millions"
//   peak at 5 months (Larsen, Sadler, Carlson) or the 6th (Moore)                      note 12 s2.7
//   first division of meiosis from 12 weeks, stopped and wrapped by 5 months            MOMENTS (Larsen)
//   arrest at once (Larsen) or in the early months after birth (Carlson)               MOMENTS; card only
//   eggs at birth 700,000-2 million (Larsen), 600,000-800,000 (Sadler), ~2 million
//     (Carlson, Moore), 200,000 per ovary (Singh); basis Baker 1970                   note 12 s2.7; cards only
//   eggs at puberty ~400,000 (Larsen, Webster), ~40,000 (Sadler, Carlson, Singh),
//     200,000-400,000 (Moore)                                                          note 12 s2.7; cards only
//   about 400 eggs released over a life (Carlson, Moore, Singh); under 500 (Sadler)    note 12 s2.7; on screen only "a few hundred"
//   waiting in the first division: twelve to fifty years                               MOMENTS (Carlson); note 12 s2.7  (strip 0..50, ticks 12 and 50)
//   sperm formation 74 days (Larsen, Sadler), 64 (Carlson after Clermont 1963),
//     64-74 (Singh), around 64 (Webster), about two months (Moore)                     note 12 s2 (strip 0..74, ticks 64 and 74)
//   about 300 million sperm a day (Sadler p.32)                                        note 12 s2
// Counting: the fetal weeks and months are counted from the fertilisation of the
// woman who was then a fetus (PF); chapter 0 gives no age to the child.
// Not shown as fact: that the egg carries its grandmother's experience, any
// pre-conception awareness, any count as a single number.

// Added from Grossinger 2000 via corpus note 41: stories fact.0.germ-cells-outside (checked: yolk-sac wall, corpus note 12 s2.7 / Larsen),
// fact.0.sperm-gave-away (textbook retelling, unchecked), fact.0.no-embryo-only-egg (lineage, his reading); the fetal-ovary card says where the
// germ cells first appear (the drawing of the yolk-sac wall is in c8, drawing A).

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng } from '../draw/rng.js';
import { drawFetusSide } from './figures2.js';
import { drawSperm } from './figures.js';
import { hardIdsForChapter } from '../data/hard.js';

const YR = 3.156e7, DAY = 86400;
const Y_MAX = 50; // years of waiting, textbooks: twelve to fifty
const D_MAX = 74; // days, the longer textbook figure
const D_SHORT = 64;
const SPERM_DAYS = 0.2; // 74 days in years, for the stretch on the strip

// layout of the three bodies (world units; invented drawing)
const H = 520, TOP = -290;
const GX = -320, MX = 0, FX = 320;
const UT_Y = TOP + 0.48 * H; // the womb of the mother's mother
const OV_F = [GX + 10, UT_Y + 16]; // ring where the fetal ovary lies
const OV_M = [MX, TOP + 0.54 * H]; // her ovary, years later
const OVARY_WORLD = [0, 2600];
const SPERM_WORLD = [0, 5200];

const wrap = (t, n) => {
  const L = [];
  let c = '';
  for (const w of t.split(' ')) {
    if (c && (c + ' ' + w).length > n) { L.push(c); c = w; } else c = c ? c + ' ' + w : w;
  }
  L.push(c);
  return L;
};
// a line of words that wraps to the width of the free area (world position, constant size on screen)
function words(e, text, x, y, o) {
  const sc = Math.max(e.view.scale, 1e-3);
  const lines = wrap(text, Math.min(o.n ?? 999, Math.max(16, Math.floor((e.free.w - 24) / (o.size * 0.47)))));
  const step = (o.size * 1.35) / sc;
  const y0 = o.up ? y - (lines.length - 1) * step : y;
  lines.forEach((l, i) => e.hand.label(l, x, y0 + i * step, { ...o, key: o.key + i, align: 'center' }));
  return lines.length * step;
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;

// a flat standing figure: [fraction of height from the crown, half width / height]
const PROFILE = {
  preg: [[0.15, 0.03], [0.175, 0.04], [0.2, 0.095], [0.225, 0.115], [0.3, 0.11], [0.38, 0.15], [0.48, 0.17], [0.58, 0.15], [0.66, 0.1], [0.78, 0.07], [0.92, 0.05], [0.995, 0.05]],
  woman: [[0.15, 0.03], [0.175, 0.04], [0.2, 0.095], [0.225, 0.115], [0.3, 0.095], [0.4, 0.078], [0.5, 0.1], [0.6, 0.095], [0.75, 0.065], [0.92, 0.05], [0.995, 0.05]],
  man: [[0.15, 0.035], [0.175, 0.045], [0.2, 0.11], [0.225, 0.14], [0.32, 0.115], [0.45, 0.1], [0.55, 0.105], [0.75, 0.075], [0.92, 0.06], [0.995, 0.06]],
};
function bodyPts(cx, kind) {
  const pr = PROFILE[kind];
  const right = pr.map(([s, w]) => [cx + w * H, TOP + s * H]);
  const left = pr.map(([s, w]) => [cx - w * H, TOP + s * H]).reverse();
  return right.concat(left);
}
const rectOf = (cx, hw) => ({ type: 'rect', x0: cx - hw, y0: TOP, x1: cx + hw, y1: TOP + H });

// the dotted arc of the years, from the fetal ovary to her own, years later
const ARC = [OV_F, [GX + 20, TOP - 110], [MX - 60, TOP - 130], [OV_M[0], OV_M[1] - 24]];
function arcAt(u) {
  const t = clamp(u, 0, 1), m = 1 - t;
  const [p0, p1, p2, p3] = ARC;
  return [0, 1].map((k) => m * m * m * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t * t * t * p3[k]);
}
const arcPts = (n = 28) => Array.from({ length: n + 1 }, (_, i) => arcAt(i / n));

// the ovary at cell scale (invented look): where the cells sit
function makeOvaryCells(rng) {
  const cells = [];
  let guard = 0;
  while (cells.length < 40 && guard++ < 4000) {
    const a = rng() * 6.2832, r = Math.sqrt(rng());
    const x = Math.cos(a) * r * 215, y = Math.sin(a) * r * 138;
    if (cells.every((c) => Math.hypot(c.x - x, c.y - y) > 56)) cells.push({ x, y, r: 17 + rng() * 5, ph: rng() * 6.28, ang: rng() * 3.14, rank: cells.length });
  }
  return cells;
}

const STAGES = 6; // the sperm in the making, invented steps
function stageDraw(env, i, x, y, alpha, key) {
  const h = env.hand;
  const o = { standing: 'invented', alpha, tag: false, wash: PALETTE.cream, washAlpha: 0.3 };
  const K = 1.7;
  const tail = (len) => h.stroke([[x, y + 8 * K], [x - 4, y + (8 + len * 0.4) * K], [x + 4, y + (8 + len * 0.75) * K], [x - 1, y + (8 + len) * K]], { key: key + 't', standing: 'invented', alpha: alpha * 0.9, tag: false });
  if (i === 0) h.blob(x, y, 15 * K, 15 * K, { ...o, key });
  else if (i === 1) h.blob(x, y, 13 * K, 12 * K, { ...o, key, irregular: 0.12 });
  else if (i === 2) { h.blob(x, y, 11 * K, 14 * K, { ...o, key }); tail(26); }
  else if (i === 3) { h.blob(x, y, 8 * K, 12 * K, { ...o, key }); tail(54); }
  else if (i === 4) { h.blob(x, y, 5.5 * K, 9 * K, { ...o, key, wash: PALETTE.apricot }); tail(88); }
}

const CAP = [
  [0.0, 'Weeks 4 to 6 after her own fertilisation: the first germ cells settle in the back wall of the body.'],
  [0.2, 'Months 2 to 5: they multiply, to millions.'],
  [0.5, 'From week 12: each begins its first division and stops in the middle.'],
  [0.7, 'By month 5: each is wrapped in one layer of cells.'],
];
const capAt = (F) => [...CAP].reverse().find(([f]) => F >= f)[1];

export default {
  id: 'c0',
  chapter: 0,
  title: 'Before',
  blurb: 'The egg formed in the mother when she was in her own mother; the sperm ripening over about ten weeks; the parents.',
  built: true,
  stripRows: 1.35, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: 'Years pass for the egg. Drag sideways, or use the line below. Go closer for the ovary and the ten weeks.',
  thresholdText: 'The parents meet in the next scene.',

  clocks: [
    { id: 'decades', label: 'The decades', rate: 0.5 * YR, sentence: 'One second here is about half a year there. Fifty years pass in under two minutes, and the sperm\'s ten weeks in a blink.' },
    { id: 'weeks', label: 'The weeks', rate: 1.5 * DAY, sentence: 'One second here is a day and a half there. The ten weeks of a sperm pass in under a minute; the egg\'s line hardly moves.' },
  ],
  defaultClock: 'decades',

  rungs: [
    { id: 'bodies', label: 'Three bodies', x: 0, y: 40, span: 980, spanUm: null },
    { id: 'fetus', label: 'The fetus in her mother', x: GX, y: UT_Y + 50, span: 360, spanUm: null },
    { id: 'ovary', label: 'Inside the fetal ovary', x: OVARY_WORLD[0], y: OVARY_WORLD[1] + 80, span: 520, spanUm: null },
    { id: 'sperm', label: 'The ten weeks of a sperm', x: SPERM_WORLD[0], y: SPERM_WORLD[1], span: 700, spanUm: null },
  ],
  defaultRung: 0,

  factoids: [
    { id: 'fact.0.egg-older-than-mother', at: 12 },
    { id: 'fact.0.sperm-made-new', at: 40 },
    { id: 'fact.0.germ-cells-outside', at: 75 },
    { id: 'fact.all.textbook-numbers', at: 110 },
    { id: 'fact.0.sperm-gave-away', at: 150 },
    { id: 'fact.0.no-embryo-only-egg', at: 190 },
  ],

  hard: hardIdsForChapter(0),

  invented: [
    'the three bodies, the father, the shapes and sizes of every body and of the fetus; who the parents are and how they look',
    'the ring where the fetal ovary lies, and the ring at the mother\'s ovary',
    'the egg as a dot sliding along a dotted arc: the egg stays in the ovary, the arc is only our way of letting the years pass',
    'the pace of the clocks: half a year a second for the egg, a day and a half a second for the sperm',
    'the fetal ovary at cell scale: how many cells are drawn (a few dozen for millions), their size, look and places, the thread of the stopped division and the layer around each cell',
    'the sperm in the making: the six steps, their shapes and sizes, and which day each is reached (the books give only the total time)',
    'the finished sperm drawn about 3 times its size so that it can be read',
    'all colour, and the words "mother\'s mother", "mother" and "father" as names for the three bodies',
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 31 + 5);
    const cells = makeOvaryCells(rng);
    return {
      e: env,
      Y: 0, // years of waiting
      D: 0, // days of a sperm in the making
      F: 0, // the fetal ovary, 0..1 (weeks 4 to 6, months 2 to 5, week 12, month 5)
      life: 0,
      dragAt: -99,
      cells,
      reachedY: false,
      reachedD: false,
      reachedF: false,

      update(dt, e) {
        this.life += dt;
        const r = e.view.rungIndex;
        const held = this.life - this.dragAt < 0.5;
        if (held) return;
        const world = dt * e.clock.rate; // seconds of the world
        if (r === 0 || r === 1) this.Y = Math.min(Y_MAX, this.Y + world / YR);
        else if (r === 3) this.D = Math.min(D_MAX, this.D + world / DAY);
        if (this.Y >= 12) this.reachedY = true;
        if (this.D >= D_MAX - 0.01) this.reachedD = true;
        if (this.F >= 0.99) this.reachedF = true;
      },

      // ------------------------------------------------------------- draw
      draw(g, e) {
        const h = e.hand, sc = e.view.scale;
        const inv = (n) => n / Math.max(sc, 1e-3);
        this.drawBodies(g, e, inv);
        this.drawOvary(g, e, inv);
        this.drawSperm(g, e, inv);
        this.drawStrip(g, e);
      },

      drawBodies(g, e, inv) {
        const h = e.hand;
        const ground = TOP + H + 6;
        // the three
        h.contour(bodyPts(GX, 'preg'), { key: 'b.g', standing: 'invented', wash: PALETTE.rose, washAlpha: 0.18, tag: false });
        h.blob(GX + 0.012 * H, TOP + 0.075 * H, 0.075 * H, 0.08 * H, { key: 'h.g', standing: 'invented', wash: PALETTE.rose, washAlpha: 0.18, tag: false });
        h.contour(bodyPts(MX, 'woman'), { key: 'b.m', standing: 'invented', wash: PALETTE.blush, washAlpha: 0.2, tag: false });
        h.blob(MX, TOP + 0.075 * H, 0.075 * H, 0.08 * H, { key: 'h.m', standing: 'invented', wash: PALETTE.blush, washAlpha: 0.2, tag: false });
        h.contour(bodyPts(FX, 'man'), { key: 'b.f', standing: 'invented', wash: PALETTE.mist, washAlpha: 0.24, tag: false });
        h.blob(FX - 0.012 * H, TOP + 0.075 * H, 0.078 * H, 0.082 * H, { key: 'h.f', standing: 'invented', wash: PALETTE.mist, washAlpha: 0.24, tag: false });

        // a little posture, no detail: arms hanging or resting, the heads turned a little toward one another
        const arm = (cx, sg, shw, out, bend, k) => {
          const sx = cx + sg * shw * H, sy = TOP + 0.235 * H;
          h.stroke([[sx, sy], [sx + sg * out * 0.5 * H + bend[0] * H * 0.5, sy + 0.1 * H], [sx + sg * out * H + bend[0] * H, sy + 0.21 * H + bend[1] * H]], { key: 'arm.' + k, standing: 'invented', alpha: 0.75, tag: false, weight: 1.2 });
        };
        arm(GX, -1, 0.11, 0.02, [0, 0], 'g1'); arm(GX, 1, 0.11, 0.0, [-0.07, -0.03], 'g2'); // her hand rests toward her belly
        arm(MX, -1, 0.1, 0.025, [0, 0], 'm1'); arm(MX, 1, 0.1, 0.045, [0, 0], 'm2');
        arm(FX, -1, 0.14, 0.03, [0, 0], 'f1'); arm(FX, 1, 0.14, 0.03, [0, 0], 'f2');
        // the womb of the mother's mother, and the daughter in it
        h.blob(GX, UT_Y, 58, 72, { key: 'ut', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.2, irregular: 0.03, n: 14, tag: false });
        drawFetusSide(e, { x: GX, y: UT_Y + 4, length: 82, headFrac: 0.4, curl: 0.72, standing: 'invented', key: 'fet', angle: -0.5, wash: PALETTE.blush });
        // the ring where her ovary lies, then the mother's own
        const dots = (x, y, r, k) => {
          h.blob(x, y, r, r, { key: k, standing: 'invented', tag: false, n: 9, weight: 1 });
        };
        dots(OV_F[0], OV_F[1], 9, 'ovf');
        const lateA = smoothstep(10.5, 12, this.Y);
        dots(OV_M[0], OV_M[1], 12, 'ovm');
        if (lateA > 0.01) h.blob(OV_M[0], OV_M[1], 12, 12, { key: 'ovm2', standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.45 * lateA, tag: false, n: 9 });

        // the arc of the years and the egg on it
        h.stroke(arcPts(), { key: 'arc', standing: 'invented', alpha: 1, tag: false, weight: 1.7 });
        const [ex, ey] = arcAt(this.Y / Y_MAX);
        h.blob(ex, ey, 15, 15, { key: 'egg', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.85, tag: false, n: 10, weight: 1.8 });
        h.blob(ex, ey, 25, 25, { key: 'egg.o', standing: 'invented', tag: false, n: 12, weight: 0.8, alpha: 0.5 });
        const ap = arcAt(0.5);
        h.label('the years', ap[0], ap[1] - inv(18), { key: 'l.years', size: 13, align: 'center', alpha: 0.85 });
        h.label('the egg, waiting', ex + inv(16), ey + inv(4), { key: 'l.egg', size: 12, align: 'left', alpha: 0.9 });

        // the father: the place where sperm are made, a ring; nothing nested
        h.blob(FX, TOP + 0.6 * H, 14, 14, { key: 'ovp', standing: 'invented', tag: false, n: 9, weight: 1 });
        // names
        const nm = (t, x, k) => h.label(t, x, ground + inv(24), { key: 'n.' + k, size: 13, align: 'center', alpha: 0.9 });
        nm('the mother\'s mother', GX, 'g');
        nm('the mother', MX, 'm');
        nm('the father', FX, 'f');
        h.label('in her womb, the daughter', GX, UT_Y + 92, { key: 'l.dau', size: 12, align: 'center', alpha: this.view1(e) ? 0.9 : 0 });
        h.label('her ovary', OV_F[0] + 52, OV_F[1] + 28, { key: 'l.ovf', size: 11, align: 'left', alpha: this.view1(e) ? 0.9 : 0 });
        h.label('with the egg cells that will wait', GX, UT_Y + 108, { key: 'l.dau2', size: 11, align: 'center', alpha: this.view1(e) ? 0.9 : 0 });
        // between the two: the meeting, as a wish or none
        if (lateA > 0.01) words(e, 'from here on, an egg may be released', OV_M[0], OV_M[1] + inv(34), { key: 'l.rel', size: 11, alpha: 0.9 * lateA, n: 18 });
        words(e, 'sperm are made new', FX + inv(6), TOP + 0.6 * H + inv(34), { key: 'l.sp', size: 11, alpha: 0.85, n: 10 });
      },
      view1(e) { return e.view.rungIndex === 1; },

      drawOvary(g, e, inv) {
        const h = e.hand;
        const [ox, oy] = OVARY_WORLD;
        const F = this.F;
        if (e.view.rungIndex !== 2 && Math.abs(e.view.y - oy) > 900) return;
        // the ovary: a soft outline, invented
        h.blob(ox, oy, 262, 180, { key: 'ov.out', standing: 'invented', wash: PALETTE.rose, washAlpha: 0.14, irregular: 0.03, n: 20, tag: false });
        const count = Math.floor(6 + (this.cells.length - 6) * smoothstep(0.0, 0.5, F));
        const stopA = smoothstep(0.45, 0.68, F);
        const wrapA = smoothstep(0.7, 0.95, F);
        this.cells.forEach((c, i) => {
          if (i >= count) return;
          const born = clamp((count - i) / 2, 0, 1);
          const x = ox + c.x + 2 * Math.sin(this.life * 0.3 + c.ph), y = oy + c.y + 2 * Math.cos(this.life * 0.27 + c.ph);
          h.blob(x, y, c.r, c.r * 0.95, { key: 'gc' + i, standing: 'invented', wash: PALETTE.cream, washAlpha: 0.5, alpha: born, irregular: 0.05, n: 10, tag: false, weight: 1 });
          if (stopA > 0.02) {
            // the nucleus, with the thread of a division that has stopped in the middle
            g.save();
            g.strokeStyle = PALETTE.graphite;
            g.globalAlpha = 0.7 * stopA * born;
            g.lineWidth = 1.3 / Math.max(e.view.scale, 1e-3);
            g.lineCap = 'round';
            const a = c.ang, r = c.r * 0.42;
            for (let k = -1; k <= 1; k++) {
              g.beginPath();
              g.moveTo(x - Math.cos(a) * r + Math.sin(a) * k * 4, y - Math.sin(a) * r - Math.cos(a) * k * 4);
              g.lineTo(x + Math.cos(a) * r + Math.sin(a) * k * 4, y + Math.sin(a) * r - Math.cos(a) * k * 4);
              g.stroke();
            }
            g.restore();
          }
          if (wrapA > 0.02) {
            const R = c.r + 9;
            h.blob(x, y, R, R * 0.95, { key: 'wr' + i, standing: 'invented', wash: PALETTE.blush, washAlpha: 0.3, alpha: wrapA * born, irregular: 0.06, n: 14, tag: false, weight: 0.9 });
          }
        });
        const used = words(e, capAt(F), ox, oy + 215, { key: 'ov.cap', size: 14, alpha: 0.95 });
        words(e, 'drawn from imagination; a few dozen cells stand for millions', ox, oy + 215 + used + inv(4), { key: 'ov.cap2', size: 11, alpha: 0.7 });
          },

      drawSperm(g, e, inv) {
        const h = e.hand;
        const [sx, sy] = SPERM_WORLD;
        if (e.view.rungIndex !== 3 && Math.abs(e.view.y - sy) > 900) return;
        const D = this.D;
        const prog = clamp(D / D_SHORT, 0, 1) * (STAGES - 1); // steps 0..4 reached at day 64
        const idx = Math.min(STAGES - 1, Math.floor(prog + 1e-6));
        const ready = smoothstep(D_SHORT, D_MAX, D);
        h.blob(sx, sy - 5, 385, 130, { key: 'tub', standing: 'invented', wash: PALETTE.mist, washAlpha: 0.14, irregular: 0.03, n: 18, tag: false });
        for (let i = 0; i < STAGES; i++) {
          const x = sx - 250 + i * 100, y = sy - 75;
          if (i < STAGES - 1) {
            const a = i <= idx ? 1 : 0.45;
            stageDraw(e, i, x, y, a, 'st' + i);
          } else {
            // the finished sperm, in pencil as everywhere; drawn about 3 times its size
            if (ready > 0.02) {
              h.ctx.save();
              h.ctx.globalAlpha = ready;
              drawSperm(e, { x, y, angle: -Math.PI / 2, mag: 3.2, key: 'sp.fin', phase: this.life * 0.0, tag: undefined });
              h.ctx.restore();
            }
            h.blob(x, y, 30, 30, { key: 'st5', standing: 'invented', alpha: 0.35 * (1 - ready), tag: false, n: 8, weight: 0.8 });
          }
        }
        // where this sperm is now
        const cur = Math.min(STAGES - 1, idx);
        const cx = sx - 250 + cur * 100;
        h.blob(cx, sy - 75, 44, 44, { key: 'now', standing: 'invented', alpha: 0.9 * (1 - ready * 0.6), tag: false, n: 10, weight: 1.2 });
        words(e, 'one sperm, in steps of our own', sx, sy - 175, { key: 'sp.top', size: 13, alpha: 0.9, up: true });
        const note = D >= D_SHORT ? 'The books say 64 days or 74: here it is ready somewhere in between.' : 'Textbooks give the whole time, 64 to 74 days; not the steps.';
        const u2 = words(e, note, sx, sy + 145, { key: 'sp.note', size: 12, alpha: 0.9 });
        words(e, 'And each day about 300 million more begin.', sx, sy + 145 + u2 + inv(2), { key: 'sp.day', size: 12, alpha: 0.9 });
        if (e.clock.id === 'decades') words(e, 'At the egg\'s pace these ten weeks are over in a blink. The weeks clock lets them pass.', sx, sy - 200 - inv(18), { key: 'sp.pace', size: 11, alpha: 0.75, up: true });
      },

      drawStrip(g, e) {
        const r = e.view.rungIndex;
        const f = e.free;
        const portrait = e.width < e.height * 0.9;
        const x0 = f.x0 + (portrait ? 44 : 70), x1 = f.x1 - (portrait ? 44 : 70);
        const y = e.regions.strip.line;
        if (r === 2) return;
        if (r === 3) {
          e.strip({
            key: 'days', from: 0, to: D_MAX, value: this.D, step: 1, x0, x1, y, standing: 'animal',
            ticks: [
              { at: D_SHORT, label: '64 days', up: true },
              { at: D_MAX, label: '74 days', up: false },
            ],
            unitLabel: 'days since this sperm began',
            readout: `days since this sperm began: ${Math.round(this.D)}`,
            onChange: (v, phase) => this.scrub(v, phase, 'D'),
          });
          return;
        }
        const st = e.strip({
          key: 'years', from: 0, to: Y_MAX, value: this.Y, step: 1, x0, x1, y, standing: 'animal',
          ticks: [
            { at: 0, label: 'the wait begins', up: false },
            { at: 12, label: '12 years', up: true },
            { at: Y_MAX, label: '50 years', up: true },
          ],
          unitLabel: 'years the egg has waited',
          readout: `years the egg has waited: ${Math.round(this.Y)}   (textbooks: 12 to 50)`,
          onChange: (v, phase) => this.scrub(v, phase, 'Y'),
        });
        // the sperm that meets this egg began this far back: about 64 to 74 days, drawn to the strip's own scale
        const xb = st.xOf(this.Y), xa = st.xOf(Math.max(0, this.Y - SPERM_DAYS));
        e.screen((c) => {
          const hh = e.hand;
          hh.stroke([[xa, y + 9], [(xa + xb) / 2, y + 9], [xb, y + 9]], { key: 'spb', standing: 'animal', weight: 3.2, tag: false, smooth: false });
          const hw = portrait ? 150 : 200;
          const lx = clamp(xb, f.x0 + hw + 6, f.x1 - hw - 6);
          hh.stroke([[xb, y + 11], [lx, y + 30]], { key: 'spl', standing: 'animal', weight: 0.8, alpha: 0.7, tag: false, smooth: false });
          wrap('the sperm for this egg began here: about 64 to 74 days before', portrait ? 34 : 70).forEach((l, i) => hh.label(l, lx, y + 44 + i * 14, { key: 'spt' + i, size: 11, align: 'center', alpha: 0.85 }));
        });
      },

      scrub(v, phase, which) {
        if (which === 'Y') this.Y = clamp(v, 0, Y_MAX); else this.D = clamp(v, 0, D_MAX);
        this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life;
        if (this.Y >= 12) this.reachedY = true;
        if (this.D >= D_MAX - 0.01) this.reachedD = true;
      },

      // ------------------------------------------------------------ cards
      elements(e) {
        const out = [];
        const body = (id, label, cx, hw, what, how) => out.push({
          id, label, standing: 'invented', shape: rectOf(cx, hw), what, setting: 'drawn from imagination; nobody in particular',
          how, source: 'our own drawing; chapter 0 of the journey',
        });
        body('grandmother', 'The mother\'s mother', GX, 100,
          'The woman who carried the mother, drawn as an outline. She is pregnant with a daughter, and in that daughter lie the cells that will one day be eggs.',
          'This is a drawing, not anyone. For a donated egg the woman here is the donor\'s mother; the sequence is the same. The wish of the parents, or its absence, is part of the story a family tells; it has no biology of its own.');
        body('mother', 'The mother', MX, 62,
          'The woman the egg is released from, years later, drawn as an outline. The egg she releases was formed while she herself was a fetus.',
          'This is a drawing, not anyone. How she looks, how old she is and whether the parents wish for a child are not drawn from any measurement.');
        body('father', 'The father', FX, 70,
          'The man whose sperm will be used, drawn as an outline. Nothing of his sperm is nested in an earlier generation: they are made new, from puberty on.',
          'This is a drawing, not anyone. The sperm side is the same for sperm from a donor.');
        // the womb and the fetus
        out.push({
          id: 'womb', label: 'The daughter, a fetus', standing: 'invented',
          shape: { type: 'circle', x: GX, y: UT_Y, r: 66 },
          what: 'The daughter in her mother\'s womb. In her ovary the cells that will be eggs are being made: they first appear outside the embryo, in the wall of the yolk sac near where the cord will grow, and arrive in the body in weeks 4 to 6 after her own fertilisation (chapter 8 marks where); they multiply from the second to the fifth month, begin the first division from week 12 and stop in it. By the fifth month each is wrapped in a layer of cells.',
          setting: 'embryology textbooks (fixed specimens); no image of a fetal ovary at cell scale is held; shape of the fetus drawn from imagination',
          how: 'The sequence is the same in the textbooks read (Larsen, Carlson, Sadler, Moore); Larsen puts the cells in the yolk-sac wall before week 4. A son\'s germ cells settle in the same weeks, but his sperm are made new from puberty, so there is no third body to nest. This picture shows a daughter and says so.',
          source: 'corpus note 12 §2.7; retold in Grossinger 2000, pp. 118, 504–505; corpus note 41',
        });
        out.push({
          id: 'egg', label: 'The egg, waiting', standing: 'invented',
          shape: { type: 'circle', x: arcAt(this.Y / Y_MAX)[0], y: arcAt(this.Y / Y_MAX)[1], r: 22 },
          what: 'The egg, stopped in the middle of its first division and waiting in the ovary. In the books a woman\'s egg waits twelve to fifty years before it is released; over a whole life a few hundred are released, one in each cycle.',
          setting: 'embryology textbooks; the wait is not measured here, it is the books\' range',
          how: 'Twelve to fifty years of waiting (Carlson). Counts disagree: at birth between 200,000 per ovary and about 2 million (Larsen, Sadler, Carlson, Moore, Singh; the one stated basis is Baker 1970); at puberty between about 40,000 and about 400,000; about 400 released over a life (Carlson, Moore, Singh) or fewer than 500 (Sadler). The dot sliding along the arc is ours: the egg stays in the ovary. No study shows that an egg carries any experience of the woman it came through.',
          source: 'corpus note 12 §2.7',
        });
        out.push({
          id: 'ovary-mother', label: 'Her ovary, years later', standing: 'invented',
          shape: { type: 'circle', x: OV_M[0], y: OV_M[1], r: 24 },
          what: 'The ovary of the mother, where the egg has waited. From the earliest release, after twelve years of waiting, an egg may leave; each cycle one does.',
          setting: 'embryology textbooks; position drawn from imagination',
          how: 'The follicle that holds the egg just before release measures about 2 cm (Carlson), 25 mm or more (Sadler), up to 2.5 cm (Moore). The egg is released about 36 to 38 hours after the surge of a hormone, and it is not an explosion: the egg in its cloud of cells is slowly pushed out. That belongs to the next chapters.',
          source: 'corpus note 12 §2.7',
        });
        out.push({
          id: 'testis', label: 'Where sperm are made', standing: 'invented',
          shape: { type: 'circle', x: FX, y: TOP + 0.6 * H, r: 26 },
          what: 'Sperm are made new, all the time, from puberty on: about 300 million a day, each over roughly two months before it is used. None of them was formed a generation earlier.',
          setting: 'embryology textbooks; position drawn from imagination',
          how: 'The time is given as 74 days (Larsen, Sadler), 64 days (Carlson, after Clermont 1963), 64 to 74 (Singh), around 64 (Webster) and about two months (Moore). Sadler gives about 300 million a day. No primary measurement was read.',
          source: 'corpus note 12 §2',
        });
        // the ovary at cell scale
        const [ox, oy] = OVARY_WORLD;
        const stopped = this.F >= 0.45, wrapped = this.F >= 0.7;
        out.push({
          id: 'ovary-cells', label: wrapped ? 'Egg cells, each wrapped' : stopped ? 'Egg cells, stopped mid-division' : 'Germ cells, multiplying',
          standing: 'invented',
          shape: { type: 'circle', x: ox, y: oy, r: 190 },
          what: wrapped
            ? 'By the fifth month each egg cell lies stopped in its first division and is wrapped in a single layer of cells.'
            : stopped
              ? 'From week 12 each cell begins its first division and stops in the middle. It stays stopped for years.'
              : 'The germ cells arrive between weeks 4 and 6 and multiply from the second to the fifth month, from a few thousand to millions.',
          setting: 'embryology textbooks, counted from the fertilisation of the woman who was then a fetus; no image of a fetal ovary at cell scale is held; every shape here is drawn from imagination',
          how: 'The books agree on the sequence and not on the numbers: the peak, nearly 7 million, is placed at the fifth month (Larsen, Sadler, Carlson) or the sixth (Moore); the stop is "almost immediately" (Larsen) or "in the early months after birth" (Carlson). Most cells are lost again before birth, and only a few hundred are ever released. Here a few dozen stand for millions.',
          source: 'corpus note 12 §2.7',
        });
        // the sperm in the making
        const [sx, sy] = SPERM_WORLD;
        out.push({
          id: 'sperm-steps', label: 'A sperm in the making', standing: 'invented',
          shape: { type: 'rect', x0: sx - 310, y0: sy - 130, x1: sx + 310, y1: sy + 90 },
          what: 'One sperm, from a round cell to a finished sperm over about ten weeks. The steps are drawn in six, of our own.',
          setting: 'embryology textbooks; the steps and their shapes are drawn from imagination',
          how: 'The books give only the whole time, 64 to 74 days, and they disagree on the figure: 74 (Larsen, Sadler), 64 (Carlson, after Clermont 1963), 64 to 74 (Singh), around 64 (Webster), about two months (Moore). The finished sperm is drawn in pencil at about 3 times its size; the real one is about 55 micrometres long.',
          source: 'corpus note 12 §2',
        });
        return out;
      },

      state() { return { ...grab(this, ['Y', 'D', 'F']), r: (this.reachedY ? 1 : 0) | (this.reachedD ? 2 : 0) | (this.reachedF ? 4 : 0) }; },
      restore(s) {
        put(this, s, { Y: [0, Y_MAX], D: [0, D_MAX], F: [0, 1] });
        const r = s.r | 0;
        this.reachedY = !!(r & 1) || this.Y >= 12;
        this.reachedD = !!(r & 2) || this.D >= D_MAX - 0.01;
        this.reachedF = !!(r & 4) || this.F >= 0.99;
        this.dragAt = -99;
      },

      describe(e) {
        const r = e.view.rungIndex;
        if (r === 1) return `A daughter, a fetus, in her mother\'s womb; in her ovary lie the cells that will be eggs. Years of waiting so far: ${Math.round(this.Y)}.`;
        if (r === 2) return `A drawing of the fetal ovary at cell scale. ${capAt(this.F)}`;
        if (r === 3) {
          const d = Math.round(this.D);
          return `One sperm in the making, in six steps of our own, ${d} days in. The books give 64 or 74 days in all, and about 300 million begin each day.`;
        }
        const y = Math.round(this.Y);
        if (y < 1) return 'Three bodies in outline: the mother\'s mother, pregnant, with her daughter in her womb; the mother, years later; and the father. The egg a person comes from is formed in the daughter, while she is a fetus.';
        if (y < 12) return `The egg has waited ${y} years in mid-division. Nothing moves in it; the dot on the arc is only the years. The sperm that will meet it has not been made yet.`;
        return `The egg has waited ${y} years. From twelve years on an egg may be released; the books give up to fifty. The sperm for it began about 64 to 74 days before, a stretch too short to see on this line.`;
      },

      done() { return this.reachedY || this.reachedD || this.reachedF; },

      // ------------------------------------------------------------- play
      actions(e) {
        const r = e.view.rungIndex;
        if (r === 2) return [{ id: 'earlier', label: 'Earlier', disabled: this.F <= 0.01 }, { id: 'later', label: 'Later', disabled: this.F >= 0.99 }];
        if (r === 3) return [{ id: 'earlier', label: 'Earlier', disabled: this.D <= 0.01 }, { id: 'later', label: 'Later', disabled: this.D >= D_MAX - 0.01 }];
        return [{ id: 'earlier', label: 'Earlier', disabled: this.Y <= 0.01 }, { id: 'later', label: 'Later', disabled: this.Y >= Y_MAX - 0.01 }];
      },
      onAction(id, e) {
        const r = e.view.rungIndex;
        const stops = r === 2 ? [0, 0.2, 0.5, 0.7, 1] : r === 3 ? [0, D_SHORT, D_MAX] : [0, 12, Y_MAX];
        const cur = r === 2 ? this.F : r === 3 ? this.D : this.Y;
        const to = id === 'later' ? (stops.find((x) => x > cur + 0.05) ?? stops[stops.length - 1]) : ([...stops].reverse().find((x) => x < cur - 0.05) ?? 0);
        if (r === 2) { this.F = to; if (to >= 0.99) this.reachedF = true; }
        else if (r === 3) { this.D = to; if (to >= D_MAX - 0.01) this.reachedD = true; }
        else { this.Y = to; if (to >= 12) this.reachedY = true; }
        this.dragAt = this.life + 1.5;
      },
      onDrag(p, e) {
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        if (p.phase === 'start') return;
        const r = e.view.rungIndex;
        const dpx = p.dx * p.scale;
        const per = 1 / (0.8 * e.width);
        if (r === 2) { this.F = clamp(this.F + dpx * per, 0, 1); if (this.F >= 0.99) this.reachedF = true; }
        else if (r === 3) { this.D = clamp(this.D + dpx * per * D_MAX, 0, D_MAX); if (this.D >= D_MAX - 0.01) this.reachedD = true; }
        else { this.Y = clamp(this.Y + dpx * per * Y_MAX, 0, Y_MAX); if (this.Y >= 12) this.reachedY = true; }
      },
    };
  },
};
