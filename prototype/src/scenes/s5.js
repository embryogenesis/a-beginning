// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S5 - Through the shell (sheet beat 8, and the first half of beat 9: the
// space under the shell). One sperm crosses the zona and ends in the space
// under it, beside the egg's own skin, not yet touching (S6 is the touch).
//
// MAIN FORM: the fold. The main stage is the body's version of the crossing.
// A page corner at the bottom right turns to the other picture, "what was
// filmed": a bare egg in a dish with several sperm stuck in its shell, the
// egg turning, the floor of the dish drawn so the cause shows. The two pages
// lie side by side, "both real, in different places" (DECISIONS.md, "Which
// proposals of the review hold"; storyboard S5 and 4c). The body's page is
// white paper in the `unseen` hand: our drawing stands on it and is ours.
// Nothing of the dish (crowd, turning) leaks into the body's page.
//
// PLAY: "watch another crossing" (hold the small label at the bottom left):
// a second crossing with a duration taken from the range and written (never
// looped, never counted). Dragging the page corner turns the page.
//
// Locators ("sheet" = docs/research/first-chapter-scene-sheet.md):
//   zona 19.5 +- 2.2 um, range 11-25 (human, dish)        sheet beat 8; note 29 s6
//   egg with zona 135-180 um (human, dish)                sheet s3; note 29 s6
//   one human sperm: at least ~31 min in the shell        sheet beat 8; note 29 s3 (MIO12 Fig 2); 1 cell, dish
//   hamster 3-4 min, oblique path                         sheet beat 8; note 07 s2b (YAN66)
//   mammals "at least 5-20 min or more"                   sheet beat 8; note 07 s2b (YAN22)
//   leading sperm at the membrane, mean 96 min            sheet beat 7; note 29 s3 (MIO12); 22 of 122 eggs
//   hamster, space under the zona: 1 to 2 s               sheet beat 9; note 07 s2b (YAN66)
//   dish: ~50 000 sperm/egg, cloud stripped at 1 h        sheet beat 7; note 29 s3 (MIO12)
//   tubes: median 251 sperm (10 women)                    sheet beat 7 and s5 item 7; note 25 s4 (WIL93)
//   bound sperm per zona, working IVF: more than five     sheet beat 7; note 29 s3 (LIU00), cited abstract
//   egg turned by bound sperm: one turn in 0.4-2 min      sheet s2 line 21; note 07 rotation verdict (mice, dish, modelled)
//   sperm head 4-5 um (textbook)                          sheet s3; note 12 s2.11
// Everything else drawn (see `invented`) is made up and drawn dotted.
//
// THE EGG ITSELF and the cloud round it are drawn by figures-egg.js (its header holds the drawing sheet: every structure,
// size, setting and locator), the same egg and cloud (same seed) as S3 and S4: zona with fibres and the cells' processes,
// the space, the first polar body, the egg's skin with its microvilli, the cortical granules (all in place, none
// released: that begins at the touch, S6), the spindle (metaphase II), the corona, the cumulus loosened as S4 ended it.
// The dish page's egg is the same egg bare (cloud stripped; no corona, no processes). The sperm's head (acrosome and
// its loss, nucleus, neck, midpiece) and the channel in the zona are figures-egg-meeting.js; its sheet is there.
//   acrosome: intact while the head waits at the outer face, reacted over the first 5 um of the way (textbook order, LAR, SAD,
//     CAR, MOO, WEB; the depth is ours); contested: in mice most began before the shell (JIN), in human IVF in the cloud (YAN22)
//   the joining begins at the head's equatorial region (CAR; SAD "posterior region"; YAN22 s15, hamster): next scene

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { tr, fmtNum } from '../i18n/i18n.js';
import { textWidth, wrapText } from '../draw/measure.js';
import {
  EGG_R, ZONA_T, PERIVITELLINE_GAP, SPERM_HEAD_L, SPERM_HEAD_W, SPERM_BEAT_HZ,
  drawSperm,
} from './figures.js';
import { drawEgg, drawCumulus, eggGeometry } from './figures-egg.js';
import { drawSpermAtEgg, drawSlit, spermParts } from './figures-egg-meeting.js';

const GAP = PERIVITELLINE_GAP; // 4 um, invented
const R_IN = EGG_R + GAP; // inner face of the zona (with the invented gap)
const R_OUT = R_IN + ZONA_T; // outer face
const HALF = SPERM_HEAD_L / 2;
const GAP_RUN_S = 1.5; // seconds: inside "1 to 2 sec" (hamster); the value chosen is invented
const START_WAIT = 2.5; // wall seconds the head rests at the outer face before a run begins
const LOOSEN = 0.55; // INVENTED: how far the cloud and the corona have loosened (where S4 ended)
const GEL_TINT = 0.12; // INVENTED: the flat tint of the gel at the head rung
const PROCESSES = 0.4; // INVENTED: how far the cells' processes still reach through the shell (where S4 ended)
const GEO = eggGeometry({}); // the egg's anchor points in um (polar body, spindle)
const MEM_CLEAR = 1; // um between the head's tip and the egg's membrane at the end (invented)

// the runs: each with the duration written on screen and its setting
const RUNS = [
  { id: 'human', sec: 1850, head: tr('at least about 31 minutes'), who: tr('one human sperm, filmed in a dish') },
  { id: 'hamster', sec: 210, head: tr('3 to 4 minutes'), who: tr('in hamsters; about 3½ minutes drawn here') },
  { id: 'mammals', sec: 750, head: tr('5 to 20 minutes or more'), who: tr('in mammals, inferred; about 12½ minutes drawn here') },
];

// ---- geometry of a crossing ---------------------------------------------
// The tip of the head moves inward by depth d (um) from the outer face. A
// constant angle phi to the radius gives theta = th0 + tan(phi) ln(R_OUT/r).
function tipAt(th0, phi, d) {
  const r = R_OUT - d;
  const th = th0 + Math.tan(phi) * Math.log(R_OUT / r);
  return [r * Math.sin(th), -r * Math.cos(th)];
}
function headAt(th0, phi, d) {
  const a = tipAt(th0, phi, d), b = tipAt(th0, phi, d + 0.02);
  let dx = b[0] - a[0], dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  dx /= l; dy /= l;
  return { tip: a, x: a[0] - HALF * dx, y: a[1] - HALF * dy, ang: Math.atan2(dy, dx) };
}

// ---- layout (screen px) ----------------------------------------------------
function bounds(e, doneRoom = 0) {
  const top = e.free.y0; // the shell keeps the bars, the hint row and the "Go on" box out of the free area
  let bot = e.free.y1 - doneRoom;
  if (bot < top + 120) bot = top + 120;
  return { top, bot };
}
function layout(e, f, doneRoom = 0) {
  const W = e.width, { top, bot } = bounds(e, doneRoom);
  const availH = bot - top;
  const land = W > availH * 1.1;
  const full = land ? Math.min(W * 0.46, 640) : availH * 0.6;
  const fr = land ? { x: W - full, y: top, w: full, h: availH } : { x: 0, y: bot - full, w: W, h: full };
  const vis = land ? { x: W - f * full, y: top, w: f * full, h: availH } : { x: 0, y: bot - f * full, w: W, h: f * full };
  const body = land ? { x: 10, y: top + 4, w: W - f * full - 16, h: availH - 6 } : { x: 10, y: top + 4, w: W - 20, h: availH - f * full - 8 };
  const sx = land ? (f * full) / 2 : 0, sy = land ? 0 : (f * full) / 2;
  return { W, top, bot, availH, land, full, fr, vis, body, sx, sy };
}
function dishGeom(L) {
  const { fr, land } = L;
  const s2 = Math.min(fr.w - 40, fr.h - (land ? 150 : 140)) / 260;
  const pcx = fr.x + fr.w / 2;
  const pcy = land ? fr.y + 50 + (fr.h - 150) / 2 + 6 : fr.y + 125 + (fr.h - 135) / 2;
  return { s2, pcx, pcy };
}
const s2w = (e, sx, sy) => e.toWorld(sx, sy);
function rrect(x, y, w, h, r) {
  const pts = [];
  const arc = (cx, cy, a0) => { for (let i = 0; i <= 3; i++) { const a = a0 + (i / 3) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  const edge = (x0, y0, x1, y1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 70)); for (let i = 1; i < n; i++) pts.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]); };
  arc(x + r, y + r, Math.PI); edge(x + r, y, x + w - r, y);
  arc(x + w - r, y + r, -Math.PI / 2); edge(x + w, y + r, x + w, y + h - r);
  arc(x + w - r, y + h - r, 0); edge(x + w - r, y + h, x + r, y + h);
  arc(x + r, y + h - r, Math.PI / 2); edge(x, y + h - r, x, y + r);
  return pts;
}
const rectShape = (e, x0, y0, x1, y1) => { const a = s2w(e, x0, y0), b = s2w(e, x1, y1); return { type: 'rect', x0: a[0], y0: a[1], x1: b[0], y1: b[1] }; };
const circShape = (e, sx, sy, rpx) => { const a = s2w(e, sx, sy); return { type: 'circle', x: a[0], y: a[1], r: rpx / e.view.scale }; };

// the dish page's bound sperm: angle (degrees, y down) on the egg's rim. INVENTED: number and places.
const DISH_SPERM = [-160, -128, -98, -68, -38, -10, 18, 166];

export default {
  id: 's5',
  title: tr('Through the shell'),
  blurb: tr('A sperm crosses the shell. The dish and the body, side by side.'),
  built: true,
  hint: tr('One sperm crosses the shell. "Turn the page" shows what was filmed in a dish.'),
  thresholdText: tr('Next: the two cells touch and join.'),

  clocks: [
    { id: 'beat', label: tr("A tail's beat"), rate: 0.05, sentence: tr("One second here is a twentieth of a second there. The tail slows to a beat you can follow; the crossing hardly moves.") },
    { id: 'cross', label: tr('The crossing, shortened'), rate: 10, sentence: tr('One second here is ten seconds there. A crossing of about half an hour takes about three minutes here.') },
  ],
  defaultClock: 'cross',

  rungs: [
    { id: 'head', label: tr('The head'), x: 0, y: -70, span: 28, follow: 1, spanUm: 28 },
    { id: 'shell', label: tr('The shell'), x: 0, y: -69, span: 90, follow: 1, spanUm: 90 },
    { id: 'egg', label: tr('The egg and its shell'), x: 0, y: -30, span: 400, spanUm: 400 }, // the framing S4 ends on
  ],
  // opens on the egg and its shell (S4 ended with the three sperm at the top of it), then goes in to the shell
  defaultRung: 2,
  opening: { rung: 'shell', at: 2.5 },

  factoids: [
    { id: 'fact.4.shell-is-crossed', at: 10 },
    { id: 'fact.4.the-dance', at: 45 },
  ],

  hard: ['hard.con.laboratory'],

  invented: [
    tr('the path through the shell: its angle (a different one each crossing), the slit it leaves, and whether the slit closes behind'),
    tr('which duration each crossing is drawn at, inside the range in the sources: about 31 minutes (the one filmed human cell is "at least"), 3½ minutes (hamsters 3 to 4), 12½ minutes (mammals 5 to 20 or more)'),
    tr('the stop-and-go of the head inside the shell, and that the head moves at all at one speed between faces'),
    tr('how the tail beats while the head is held in the shell; the speed of the beat drawn (about 2 a second, so that it can be seen) at every clock but "a tail\'s beat"'),
    tr('the shell\'s threads: where each runs (the radial look is from textbook and electron-microscope pictures; the places are ours); the channel the head leaves, 2.9 um wide, with its dotted edges'),
    tr('the width of the space under the shell (4 um), the first polar body in it (size 5 um and place), the spindle (14 x 7 um, nine chromosomes), and the egg\'s microvilli, small packets and grain (number, spacing, lean; 300 packets drawn)'),
    tr('the cloud\'s cells (330 of 11-21 um) and gel, how far they have loosened (the same as where the last scene ends), the corona\'s 44 cells of about 15 x 8 um and the length of the cells\' processes through the shell (0.4 of the way)'),
    tr('the sperm\'s cap: its share of the head (58%, between the textbooks\' half and two thirds), the dots in it, how it opens (over the first 5 um of the way) and the band it leaves; the neck and the midpiece (5 um, a helix of slanted strokes, the number of turns)'),
    tr('the time the head takes across the space under the shell in this drawing (1.5 s, inside the hamster\'s 1 to 2 s), where it stops, and the clear gap left at the end'),
    tr('the two other sperm waiting at the shell and the three sperm drawn in all; their places'),
    tr('what is left of the cloud around the shell: that there is any, how many cells, their size and places'),
    tr('the dish page: how many sperm are drawn (8) and where, the floor drawn as a floor, the turning drawn at one turn a minute, the specks inside the egg that show it turning'),
    tr('the page, the fold, the body\'s page as white paper, every color, the camera and its three rungs, the 3 s the head rests before a run begins, the speed of the clock "The crossing, shortened" (x10)'),
  ],

  create(env) {
    const rng = env.rng;
    const q = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams('');
    const fold0 = q.get('fold') === '1' ? 1 : 0;
    const want = RUNS.findIndex((r) => r.id === q.get('run'));
    const newPar = () => ({ phi: (0.3 + rng() * 0.2) * (rng() < 0.5 ? -1 : 1), th0: rng.range(-0.16, 0.16) });
    // the first crossing starts where S4 left the leader: straight above the egg, the same slant; the two that follow wait
    // 0.28 rad to its right and 0.25 rad to its left (S4's three, S6's second and third)
    const inst = {
      life: 0,
      rungIdx: 1,
      runIdx: want >= 0 ? want : 0,
      par: { phi: 0.35, th0: 0 },
      runLife: 0, // wall seconds since the run began
      tc: 0, // world seconds of the crossing
      gt: 0, // seconds of the true-speed window
      phase: 'cross', // 'cross' | 'gap' | 'arrived'
      arrived: false,
      tailPh: 0,
      dishRot: 0,
      fold: fold0, foldTarget: fold0, dragging: false, dragFold: false,
      follow: [
        { off: 0.28, phi: 0.25, ph: rng() },
        { off: -0.25, phi: -0.3, ph: rng() },
      ],
      dishPh: DISH_SPERM.map(() => rng()),

      startRun(i) {
        this.runIdx = ((i % RUNS.length) + RUNS.length) % RUNS.length;
        this.par = newPar();
        this.runLife = 0; this.tc = 0; this.gt = 0; this.phase = 'cross';
      },

      update(dt, e) {
        this.life += dt;
        this.rungIdx = e.view.rungIndex;
        const rate = e.clock.rate;
        this.tailPh += dt * (rate <= 0.06 ? SPERM_BEAT_HZ * rate : 2.2);
        this.dishRot += (dt * Math.min(rate, 1) * 2 * Math.PI) / 60;
        this.runLife += dt;
        if (this.phase === 'cross' && this.runLife > START_WAIT) {
          this.tc += dt * rate;
          if (this.tc >= RUNS[this.runIdx].sec) { this.tc = RUNS[this.runIdx].sec; this.phase = 'gap'; this.gt = 0; }
        } else if (this.phase === 'gap') {
          this.gt += dt; // the true-speed window runs at one second per second at every clock
          if (this.gt >= GAP_RUN_S) { this.gt = GAP_RUN_S; this.phase = 'arrived'; this.arrived = true; }
        }
        if (!this.dragging) {
          if (e.reduced || e.still) this.fold = this.foldTarget;
          else this.fold += (this.foldTarget - this.fold) * Math.min(1, dt * 6);
          if (Math.abs(this.fold - this.foldTarget) < 0.002) this.fold = this.foldTarget;
        }
      },

      // depth of the leading tip below the outer face (um)
      depth() {
        if (this.phase === 'cross') {
          if (this.runLife <= START_WAIT) return 0;
          const p = this.tc / RUNS[this.runIdx].sec;
          const pp = p + (0.12 * Math.sin(2 * Math.PI * 7 * p)) / (2 * Math.PI * 7); // stop-and-go (invented), monotone
          return ZONA_T * Math.min(1, Math.max(0, pp));
        }
        const g = Math.min(1, this.gt / GAP_RUN_S);
        return ZONA_T + (GAP - MEM_CLEAR) * (this.phase === 'arrived' ? 1 : g * g * (3 - 2 * g));
      },
      // on a phone the "Go on" box sits above the controls once done: leave room for it under the page
      lay(e) { return layout(e, this.fold, this.arrived && e.width < 700 && e.width < e.height ? 72 : 0); },
      lead() { return headAt(this.par.th0, this.par.phi, this.depth()); },
      focus() {
        const h = this.lead();
        if (this.rungIdx === 0) return { x: h.x, y: h.y + 4 };
        return { x: h.x * 0.8, y: Math.min(-62, Math.max(-76, h.y)) * 0.5 + -69 * 0.5 };
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const f = this.fold;
        const L = this.lay(e);
        const nearness = 1 - smoothstep(30, 100, v.span); // 1 at the head rung
        const farness = smoothstep(120, 260, v.span); // 1 at the egg rung
        const lead = this.lead();

        // the body's page: white paper, the `unseen` hand (screen space, under everything)
        if (f > 0.04) {
          g.save();
          g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
          h.contour(rrect(L.body.x, L.body.y, L.body.w, L.body.h, 16), { key: 'bodypage', standing: 'unseen', scale: 1, tag: false, alpha: smoothstep(0.04, 0.4, f) });
          g.restore();
        }

        // ---- the body (shifted aside while the dish page is open) ----
        g.save();
        g.translate(-L.sx / sc, -L.sy / sc);

        // what is left of the cloud: the same cloud as S3 and S4, loosened (its size and look are invented)
        if (v.span > 40) drawCumulus(e, { x: 0, y: 0, egg: { x: 0, y: 0 }, seed: e.seed >>> 0, life: this.life, loosen: LOOSEN, key: 's5.cu', alpha: 0.6 });
        else {
          // close in, the gel is a flat tint behind the shell and no cell is in view: one fill instead of four large washes
          const [x0, y0] = e.toWorld(0, 0), [x1, y1] = e.toWorld(e.width, e.height);
          g.save(); g.fillStyle = PALETTE.apricot; g.globalAlpha = GEL_TINT;
          g.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0));
          g.restore();
        }

        // the egg and its shell (dish ink; fine structure in pencil), the space under it, the first polar body (invented)
        drawEgg(e, {
          x: 0, y: 0, key: 'b', tag: farness > 0.5, spindle: true, pb1: true, granules: 1, release: 0, corona: 1,
          loosen: LOOSEN, life: this.life, processes: PROCESSES, organelles: 0,
        });

        // the channel behind the tip (invented, dotted edges)
        const dd = this.depth();
        if (dd > 0.4) {
          const pts = [];
          const n = Math.max(3, Math.ceil(Math.min(dd, ZONA_T) / 1.5));
          for (let i = 0; i <= n; i++) pts.push(tipAt(this.par.th0, this.par.phi, (Math.min(dd, ZONA_T) * i) / n));
          drawSlit(e, { pts, key: 'slit' });
        }

        // the two sperm waiting at the outer face
        this.follow.forEach((fo, i) => {
          const hh = headAt(this.par.th0 + fo.off, fo.phi, 0);
          drawSpermAtEgg(e, { x: hh.x, y: hh.y, angle: hh.ang, phase: this.tailPh + fo.ph, color: PALETTE.rose, key: 'fo' + i, acro: 0 });
        });
        // the leading sperm
        drawSpermAtEgg(e, { x: lead.x, y: lead.y, angle: lead.ang, phase: this.tailPh, color: PALETTE.rose, key: 'lead', acro: smoothstep(0.3, 5, this.depth()) });

        // thickness of the shell, measured in a dish (ink)
        if (farness < 0.6 && !(!L.land && f > 0.3)) {
          const th = -0.5;
          const a = [R_OUT * Math.sin(th), -R_OUT * Math.cos(th)], b = [R_IN * Math.sin(th), -R_IN * Math.cos(th)];
          h.stroke([a, b], { key: 'thick', standing: 'dish', tag: false, weight: 0.8, smooth: false });
          const k = 1 / sc;
          const nx = Math.cos(th) * 0, ny = 0; void nx; void ny;
          [a, b].forEach((p, i) => h.stroke([[p[0] - 5 * k * 3, p[1]], [p[0] + 5 * k * 3, p[1]]], { key: 'thickt' + i, standing: 'dish', tag: false, weight: 0.8, smooth: false }));
          const la = 1 - farness;
          h.label(tr('the shell (zona)'), 6, -47, { key: 'zl1', size: 12, align: 'center', alpha: la });
          h.label(tr('19.5 ± 2.2 µm, in a dish'), 6, -47 + 15 * k, { key: 'zl2', size: 11, align: 'center', alpha: la });
        }
        const roomy = e.width >= 700; // on a phone the side words would run off the edge: the cards hold them
        if (nearness > 0.3 && !(!L.land && f > 0.3)) this.headLabels(h, lead, sc, nearness, roomy);
        if (!(!L.land && f > 0.3)) this.eggLabels(h, sc, farness, nearness, roomy);
        if (farness > 0.3) {
          h.label(tr('the egg and its shell'), 0, -R_OUT - 66, { key: 'el', size: 13, align: 'center', alpha: farness * 0.9 });
          h.label(tr('the cloud, loosened: its size is not known'), 0, 150, { key: 'cl', size: 11, align: 'center', alpha: farness * 0.8 });
        }
        g.restore();

        // ---- screen-space text, fold, corner ----
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        const T = (text, x, y, o = {}) => h.label(text, x, y, { scale: 1, key: o.key ?? 'T' + text.slice(0, 14), ...o });
        const b = L.body;
        const run = RUNS[this.runIdx];
        let y = L.top + 22;
        const xs = b.x + b.w - 14;
        if (this.phase === 'cross') {
          T(tr('crossing the shell'), xs, y, { size: 15, align: 'right', key: 'st1' });
          T(run.head, xs, (y += 19), { size: 13, align: 'right', key: 'st2' });
          T(run.who, xs, (y += 16), { size: 11, align: 'right', key: 'st3' });
          T(tr('now: minute {m}', { m: fmtNum(Math.floor(this.tc / 60)) }), xs, (y += 19), { size: 13, align: 'right', key: 'st4' });
          T(tr('in a woman nobody has timed it'), xs, (y += 16), { size: 11, align: 'right', key: 'st5' });
        } else if (this.phase === 'gap') {
          T(tr('under the shell'), xs, y, { size: 15, align: 'right', key: 'st1' });
          T(tr('1 to 2 seconds, in hamsters'), xs, (y += 19), { size: 13, align: 'right', key: 'st2' });
          T(tr('shown at true speed'), xs, (y += 16), { size: 11, align: 'right', key: 'st3' });
        } else {
          T(tr('under the shell'), xs, y, { size: 15, align: 'right', key: 'st1' });
          T(tr("beside the egg's own skin, not yet touching"), xs, (y += 19), { size: 13, align: 'right', key: 'st2' });
          T(tr('nobody has seen this in a woman'), xs, (y += 16), { size: 11, align: 'right', key: 'st3' });
        }
        const by = b.y + b.h - 46;

        // the body page's header (only while both pages are open)
        if (f > 0.5 && L.land) { // (on a phone these words are on the cards: the page has no room)
          const a = smoothstep(0.5, 0.9, f);
          g.save();
          g.fillStyle = '#fdf9ee'; g.globalAlpha = 0.9 * a;
          const rw = Math.max(364, 22 + Math.max(textWidth(tr('the body: nobody has seen this'), 12), ...[tr('the drawing on it is ours, from a dish and from hamsters'), tr('two pictures, both real, in different places')].map((t) => textWidth(t, 11)))); // as wide as its words (measured)
          g.fillRect(b.x + b.w - 8 - rw, by - 62, rw, 74);
          g.restore();
          T(tr('the body: nobody has seen this'), b.x + b.w - 14, by - 44, { size: 12, align: 'right', key: 'bh1', alpha: a });
          T(tr('the drawing on it is ours, from a dish and from hamsters'), b.x + b.w - 14, by - 28, { size: 11, align: 'right', key: 'bh2', alpha: a });
          T(tr('two pictures, both real, in different places'), b.x + b.w - 14, by - 12, { size: 11, align: 'right', key: 'bh3', alpha: a });
        }
        g.restore();

        if (f > 0.01) this.drawDish(g, e, L);
        else this.drawCorner(g, e, L);
      },

      // the sperm's parts, named beside the head (head rung only); the cap is "opened" once the head is in the shell
      headLabels(h, lead, sc, a, roomy) {
        const P = spermParts({ x: lead.x, y: lead.y, angle: lead.ang });
        const react = smoothstep(0.3, 5, this.depth());
        const k = 1 / sc;
        const lab = (t, pt, side, key, al = 1) => {
          const x = lead.x + side * 78 * k;
          h.stroke([[pt[0] + side * 3 * k, pt[1]], [x - side * 4 * k, pt[1]]], { key: 'hlL' + key, standing: 'animal', tag: false, weight: 0.6, alpha: 0.7 * a * al, smooth: false });
          h.label(t, x, pt[1] + 4 * k, { key: 'hl' + key, size: 11, align: side > 0 ? 'left' : 'right', alpha: a * al });
        };
        if (!roomy) { // a phone: the head's size only, on the right
          h.label(tr('head 4–5 µm (textbook)'), lead.x + 46 * k, lead.y + 4 * k, { key: 'hlsize', size: 11, align: 'left', alpha: a });
          return;
        }
        lab(tr('head 4–5 µm (textbook)'), P.front, -1, 'size');
        lab(react < 0.5 ? tr('acrosome: a cap of enzymes') : tr('acrosome opened, its enzymes let go'), P.acrosome, 1, 'acro');
        lab(tr('nucleus: the father’s DNA'), P.nucleus, 1, 'nuc');
        lab(tr('midpiece: the tail’s power plant (mitochondria)'), P.midpiece, 1, 'mid');
      },
      // the egg's own parts, named at the two wider rungs (the space and the skin at the shell rung; the whole at the egg rung)
      eggLabels(h, sc, farness, nearness, roomy) {
        const mid = (1 - farness) * (1 - nearness);
        const k = 1 / sc;
        if (mid > 0.05 && roomy) {
          [[-36, tr('the egg’s skin, with its fine fingers'), 'ml1'], [38, tr('packets under the skin (cortical granules)'), 'ml2']].forEach(([x, t, key]) => {
            h.stroke([[x, -35.2], [x, -42.5]], { key: key + 'L', standing: 'animal', tag: false, weight: 0.6, alpha: 0.7 * mid, smooth: false });
            h.label(t, x, -32.5, { key, size: 11, align: 'center', alpha: mid });
          });
          h.label(tr('fine fibers of the shell'), 46, -67, { key: 'ml3', size: 11, align: 'left', alpha: mid * 0.9 });
        }
        if (farness > 0.3 && roomy) {
          const a = farness * 0.9;
          const pb = GEO.pb1Pos, sp = GEO.spindleSite;
          h.stroke([[-58, 60], [pb[0] - 4, pb[1] + 4]], { key: 'elp', standing: 'animal', tag: false, weight: 0.6, alpha: 0.7 * a, smooth: false });
          h.label(tr('first polar body'), -60, 66, { key: 'el1', size: 11, align: 'right', alpha: a });
          h.stroke([[-13, 27], [sp[0] + 7, sp[1] - 4]], { key: 'els', standing: 'animal', tag: false, weight: 0.6, alpha: 0.7 * a, smooth: false });
          h.label(tr('the egg’s spindle'), -12, 31, { key: 'el2', size: 11, align: 'left', alpha: a });
          h.stroke([[104, -88], [80, -62]], { key: 'elc', standing: 'animal', tag: false, weight: 0.6, alpha: 0.7 * a, smooth: false });
          h.label(tr('corona: cells touching the shell'), 106, -92, { key: 'el3', size: 11, align: 'left', alpha: a });
        }
        void k;
      },

      drawCorner(g, e, L) {
        const s = L.land ? 62 : 54, X = L.W, Y = L.bot;
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        // what lies under the corner: a hint of the dish page
        g.fillStyle = '#d9e2de'; g.globalAlpha = 0.9;
        g.beginPath(); g.moveTo(X - s, Y); g.lineTo(X, Y); g.lineTo(X, Y - s); g.closePath(); g.fill();
        // the flap: the paper's underside, lighter, with a soft shadow
        g.shadowColor = 'rgba(60,45,30,0.35)'; g.shadowBlur = 10; g.shadowOffsetX = -2; g.shadowOffsetY = -2;
        g.fillStyle = '#f9f3e4'; g.globalAlpha = 1;
        g.beginPath(); g.moveTo(X - s, Y); g.lineTo(X, Y - s); g.lineTo(X - s, Y - s); g.closePath(); g.fill();
        g.shadowColor = 'transparent';
        g.strokeStyle = PALETTE.graphite; g.globalAlpha = 0.55; g.lineWidth = 1;
        g.beginPath(); g.moveTo(X - s, Y); g.lineTo(X, Y - s); g.stroke();
        g.restore();
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        e.hand.label(tr('turn the page: what was filmed'), X - s - 10, Y - 10, { scale: 1, key: 'corner', size: 12, align: 'right' });
        g.restore();
      },

      drawDish(g, e, L) {
        const h = e.hand, f = this.fold;
        const { fr, vis } = L;
        const { s2, pcx, pcy } = dishGeom(L);
        const saved = e.view;
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        // the page: lighter paper, the edge in shadow
        g.beginPath(); g.rect(vis.x, vis.y, vis.w, vis.h); g.clip();
        g.fillStyle = '#f8f1e1'; g.fillRect(vis.x, vis.y, vis.w, vis.h);
        const sh = L.land ? g.createLinearGradient(vis.x, 0, vis.x + 26, 0) : g.createLinearGradient(0, vis.y, 0, vis.y + 26);
        sh.addColorStop(0, 'rgba(60,45,30,0.30)'); sh.addColorStop(1, 'rgba(60,45,30,0)');
        g.fillStyle = sh; g.fillRect(vis.x, vis.y, L.land ? 26 : vis.w, L.land ? vis.h : 26);

        // the picture, in its own scale
        g.save();
        g.translate(pcx, pcy); g.scale(s2, s2);
        try {
          e.view = { ...saved, x: 0, y: 0, scale: s2, cx: pcx, cy: pcy, span: 260 };
          // the egg, bare: the cloud was stripped an hour after the sperm were added
          drawEgg(e, { x: 0, y: 0, key: 'd', tag: false, spindle: true, pb1: true, granules: 1, release: 0, corona: 0, processes: 0, organelles: 0 });
          const Rz = EGG_R + ZONA_T;
          // specks inside the egg that turn with it (invented)
          for (let i = 0; i < 5; i++) {
            const a = this.dishRot + (i / 5) * 6.2832 + (i % 2) * 0.4, r = 43 + (i % 2) * 4;
            h.mark(Math.cos(a) * r, Math.sin(a) * r, { key: 'dm' + i, standing: 'invented', size: 1.8, color: PALETTE.graphite });
          }
          // an arrow round inside the egg: the turning (mice, in a dish)
          const arc = [];
          for (let i = 0; i <= 20; i++) { const a = -2.2 + (i / 20) * 5.0; arc.push([Math.cos(a) * 36, Math.sin(a) * 36]); }
          h.stroke(arc, { key: 'darrow', standing: 'animal', species: tr('mice'), tag: false, weight: 0.9 });
          const ae = arc[arc.length - 1], ap = arc[arc.length - 2];
          const ta = Math.atan2(ae[1] - ap[1], ae[0] - ap[0]);
          [2.5, -2.5].forEach((o, i) => h.stroke([ae, [ae[0] + Math.cos(ta + o) * 7, ae[1] + Math.sin(ta + o) * 7]], { key: 'dah' + i, standing: 'animal', tag: false, weight: 0.9, smooth: false }));
          // the sperm stuck in the shell (pencil: sizes are textbook; number and places invented)
          DISH_SPERM.forEach((deg, i) => {
            const a = (deg * Math.PI) / 180;
            const hx = Math.cos(a) * (Rz + HALF), hy = Math.sin(a) * (Rz + HALF);
            drawSperm(e, { x: hx, y: hy, angle: a + Math.PI, phase: this.tailPh * 0.8 + this.dishPh[i], key: 'ds' + i });
          });
          // the floor of the dish, so the cause shows (a slab drawn over the paper)
          const fy = Rz + 3;
          g.fillStyle = '#f8f1e1'; g.globalAlpha = 0.96;
          g.fillRect(-200, fy, 400, 200);
          g.globalAlpha = 1;
          h.wash([[-170, fy], [170, fy], [170, fy + 90], [-170, fy + 90]], { key: 'dfloor', color: PALETTE.mist, washAlpha: 0.4, layers: 2, edge: false });
          h.stroke([[-170, fy], [-60, fy + 0.4], [60, fy - 0.3], [170, fy]], { key: 'dfl', standing: 'invented', tag: false, alpha: 0.9 });
        } finally {
          e.view = saved;
        }
        g.restore();

        // words on the page
        const T = (text, x, y, o = {}) => h.label(text, x, y, { scale: 1, key: 'D' + (o.key ?? text.slice(0, 12)), ...o });
        const x0 = fr.x + 18, xr = fr.x + fr.w - 16;
        T(tr('what was filmed'), x0, fr.y + 28, { size: 15, key: 'h1' });
        T(tr('a bare egg, in a dish'), x0, fr.y + 45, { size: 12, key: 'h2' });
        T(tr('several heads stuck in the shell'), x0, fr.y + 61, { size: 12, key: 'h3' });
        const yb = fr.y + fr.h;
        const lines = L.land
          ? [
            [tr('about 50 000 sperm put to each egg; in women’s tubes a median of 251 was counted'), 11],
            [tr('in IVF that works, more than five bound per egg is usual'), 11],
            [tr('bound sperm turn the egg, one turn in 0.4 to 2 minutes (mice, in a dish)'), 11],
            [tr('the floor of the dish is what sets the way it turns'), 11],
          ]
          : [
            [tr('about 50 000 sperm per egg here; a median of 251 in women’s tubes'), 10.5],
            [tr('bound sperm turn the egg: one turn in 0.4 to 2 minutes (mice, in a dish)'), 10.5],
            [tr('the floor of the dish sets the way it turns'), 10.5],
          ];
        // each note on its line; a note wider than the page is broken (measured), its own lines closer together than the notes
        const rows = [];
        lines.forEach(([t, sz], i) => wrapText(t, xr - x0, sz).forEach((l, j) => rows.push({ l, sz, key: 'f' + i + (j ? '_' + j : ''), step: j ? sz + 3 : L.land ? 18 : 16 })));
        let yy = L.land ? yb - 14 - rows.slice(1).reduce((s, r) => s + r.step, 0) : fr.y + 82;
        rows.forEach((r, i) => { if (i) yy += r.step; T(r.l, x0, yy, { size: r.sz, key: r.key }); });
        T(tr('turning'), pcx, pcy + 2, { size: 12, align: 'center', key: 'turn', alpha: 0.9 });
        T(tr('(mice, in a dish)'), pcx, pcy + 16, { size: 10, align: 'center', key: 'turn2', alpha: 0.9 });
        T(tr('the dish floor'), pcx + 70 * s2, pcy + (EGG_R + ZONA_T + 3) * s2 + 16, { size: 11, align: 'center', key: 'floor' });
        void xr;
        g.restore();
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const f = this.fold;
        const L = this.lay(e);
        const ox = -L.sx / e.view.scale, oy = -L.sy / e.view.scale;
        const lead = this.lead();
        const dd = this.depth();
        const run = RUNS[this.runIdx];
        const list = [];

        if (f > 0.6) {
          const a = s2w(e, L.body.x, L.body.y), b = s2w(e, L.body.x + L.body.w, L.body.y + L.body.h);
          list.push({
            id: 'bodypage', label: tr("The body's page"), standing: 'unseen',
            shape: { type: 'rect', x0: a[0], y0: a[1], x1: b[0], y1: b[1] },
            what: tr('The page for what happens in a woman’s tube. It is white because nobody has seen it.'),
            setting: tr('nothing seen in a woman'),
            how: tr('Nobody has watched a sperm cross the shell in a woman, or timed it. The drawing standing on this page is ours: its numbers come from human eggs in a dish and from hamsters, and everything else is made up (dotted).'),
            source: 'our own page; the numbers on it: corpus note 29 §3; corpus note 07 §2b',
          });
        }
        list.push({
          id: 'cloud', label: tr('What is left of the cloud'), standing: 'invented',
          shape: { type: 'circle', x: ox, y: oy, r: 175 },
          what: tr('The cloud of cells round the egg, loosened: the cells have drifted apart, the gel between them is thinner.'),
          setting: tr('nothing measured; the dish films had no cloud'),
          how: tr('The cloud swells to several times its size over the hours after the egg leaves the ovary (textbooks); it still clings to the egg at the stage of the two pronuclei (a dish study). How far it has loosened when a sperm is at the shell, how many cells, their size and places is made up. In the human dish films the cloud was stripped an hour after the sperm were added, so they show a bare shell. Nobody has seen it in a woman.'),
          source: 'corpus note 12 §2.10; corpus note 29 §3, §13; corpus note 39 §6',
        });
        const corona = { type: 'ring', x: ox, y: oy, r0: R_OUT, r1: R_OUT + 24 };
        list.push({
          id: 'corona', label: tr('The corona: the cells next to the shell'), standing: 'animal', standingWords: tr('Textbook drawing and animal eggs; number and size are ours'),
          shape: corona,
          what: tr('The innermost cells of the cloud, set like a fringe round the shell. A sperm passes between them.'),
          setting: tr('textbook and electron microscopy of animal eggs (rat); no human count'),
          how: tr('The textbooks describe an inner layer of cloud cells set radially round the shell, the corona. No source gives its thickness in micrometers; 44 cells of about 15 by 8 micrometers are drawn, and they are drawn spread out, as a loosened cloud would have them. Their thin processes through the shell, seen on preserved eggs, are drawn shorter here: they are withdrawn before the egg leaves the ovary, and what is left in the tube is not stated.'),
          source: 'corpus note 12 §2.10; corpus note 39 §6',
        });
        list.push({
          id: 'egg', label: tr('The egg'), standing: 'dish',
          shape: { type: 'circle', x: ox, y: oy, r: EGG_R },
          what: tr('The egg itself, inside its shell. Its own membrane is never torn: the sperm joins it.'),
          setting: tr('human eggs in a dish'),
          how: tr('About 106–112 micrometers across in human eggs in a dish (abstract only). Its texture, the small packets and the fine fingers on its skin are known from preserved eggs, and are drawn in pencil on top of the ink.'),
          source: 'corpus note 29 §6; corpus note 12 §2.8',
        });
        list.push({
          id: 'skin', label: tr('The egg’s own skin and its fine fingers'), standing: 'specimen',
          shape: { type: 'ring', x: ox, y: oy, r0: EGG_R - 0.5, r1: EGG_R + 3.2 },
          what: tr('The egg’s own membrane, with short finger-like microvilli all over it. The sperm will join this skin; it is never torn.'),
          setting: tr('electron microscopy of preserved human eggs'),
          how: tr('Preserved human eggs show microvilli 1 to 3 micrometers long, evenly over the whole skin, also over the spindle: the bare patch drawn in textbooks is a finding in other animals. How many, how they lean and how far apart is made up here, and living eggs may differ from preserved ones.'),
          source: 'corpus note 39 §6',
        });
        list.push({
          id: 'granules', label: tr('Packets under the skin (cortical granules)'), standing: 'specimen',
          shape: { type: 'ring', x: ox, y: oy, r0: EGG_R - 6, r1: EGG_R - 0.5 },
          what: tr('Tiny packets just under the egg’s skin. After the joining they empty into the space and change the shell. None has emptied yet.'),
          setting: tr('electron microscopy of preserved human eggs'),
          how: tr('In preserved human eggs the packets are about 0.3 micrometers across and lie in one to three layers below the skin. Thousands are there; 300 are drawn, and where they bunch is made up.'),
          source: 'corpus note 39 §6',
        });
        list.push({
          id: 'spindle', label: tr('The egg’s spindle'), standing: 'animal', standingWords: tr('Textbook drawing; its size and chromosome count are ours'),
          shape: { type: 'circle', x: ox + GEO.spindleSite[0], y: oy + GEO.spindleSite[1], r: 10 },
          what: tr('The thread-like spindle that holds the egg’s chromosomes at the edge, just under the first polar body. The egg waits at this stage until a sperm joins it.'),
          setting: tr('textbook drawing (one textbook shows a fluorescence picture); the drawing is ours'),
          how: tr('The egg is stopped part-way through its second division, with its chromosomes lined up on a spindle near the skin. The spindle drawn is 14 by 7 micrometers with nine chromosomes: both are made up.'),
          source: 'corpus note 12 §2.8; corpus note 39 §6',
        });
        list.push({
          id: 'pb1', label: tr('The first polar body'), standing: 'invented',
          shape: { type: 'circle', x: ox + GEO.pb1Pos[0], y: oy + GEO.pb1Pos[1], r: 7 },
          what: tr('A very small cell, given off by the egg earlier and left in the space under the shell.'),
          setting: tr('textbook that it is there; its size and place are made up'),
          how: tr('Every textbook puts the first polar body in the space under the shell at ovulation. No figure gives its size: 5 micrometers across is made up, as is the dip it makes in the shell.'),
          source: 'corpus note 12 §2.8',
        });
        list.push({
          id: 'zona', label: tr('The shell (zona pellucida)'), standing: 'dish',
          shape: { type: 'ring', x: ox, y: oy, r0: R_IN, r1: R_OUT },
          what: tr('The zona pellucida: about 20 micrometers thick in human eggs in a dish; its three layers are seen only in polarized light.'),
          setting: tr('human eggs in a dish (ICSI)'),
          how: tr('19.5 ± 2.2 micrometers thick, range 11–25 (33 eggs; an abstract and a review table); egg with shell 135–180 micrometers across. Its fine radial threads are drawn in pencil after textbook and electron-microscope pictures of preserved shells; where each thread runs is made up. Nothing opens by itself: the shell is crossed.'),
          source: 'corpus note 29 §6; corpus note 12 §2.9',
        });
        list.push({
          id: 'gap', label: tr('The space under the shell'), standing: 'invented',
          shape: { type: 'ring', x: ox, y: oy, r0: EGG_R, r1: R_IN },
          what: tr('The narrow gap between the shell and the egg’s own membrane.'),
          setting: tr('textbook that it exists; its width is unsourced'),
          how: tr('The gap is there at ovulation (textbook). Its width has no source ("a few micrometers," unsourced): 4 micrometers here is made up, so its inner edge is dotted. In hamsters a sperm crosses it in one to two seconds; in mice, from entering it to fusion takes about 16 minutes (15.8 ± 5.7); in humans nobody has timed it.'),
          source: 'corpus note 07 §2b; corpus note 12 §2.8',
        });
        if (dd > 1) {
          const a = tipAt(this.par.th0, this.par.phi, 0), c = tipAt(this.par.th0, this.par.phi, Math.min(dd, ZONA_T));
          const dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 1.2, ny = (dx / l) * 1.2;
          list.push({
            id: 'crossing', label: tr('The crossing'), standing: 'invented',
            shape: { type: 'poly', pts: [[a[0] + nx + ox, a[1] + ny + oy], [c[0] + nx + ox, c[1] + ny + oy], [c[0] - nx + ox, c[1] - ny + oy], [a[0] - nx + ox, a[1] - ny + oy]] },
            what: tr('The channel the head leaves in the shell. One human sperm, filmed in a dish, needed at least about half an hour; in hamsters it takes three to four minutes.'),
            setting: tr('this run: {head} ({who})', { head: run.head, who: run.who }),
            how: tr('The one filmed human sperm was already in the shell when imaging began and reached the egg’s membrane at 30.8 minutes, so the crossing took at least about 31 (one cell, 10-second frames; the "at least" is a reading of the figure). Hamsters: 3 to 4 minutes, an oblique path; mammals: at least 5 to 20 minutes or more, inferred across species. The oblique hamster path may not stand for the human one. No human angle or slit shape has been found, so the path, the angle and the channel here (2.9 micrometers wide, just wider than the head) are made up, and whether it closes behind is not known. The clock runs this at ten times.'),
            source: 'corpus note 29 §3; corpus note 07 §2b',
          });
        }
        list.push({
          id: 'head', label: tr('The sperm’s head'), standing: 'animal', standingWords: tr('Textbook drawing; the cap’s share and the tail’s parts are ours'),
          shape: { type: 'circle', x: lead.x + ox, y: lead.y + oy, r: 5 },
          what: tr('The head holds the father’s DNA in a dense nucleus. Over its front lies a cap, the acrosome, full of enzymes. At the shell the cap opens and lets them go; what stays is a band at its back edge, where the joining with the egg begins.'),
          setting: tr('textbooks; no measured shape; the picture is ours'),
          how: tr('Textbooks give the head 4–5 micrometers long and 2–3 wide, the cap over half to two thirds of it (drawn: 58%, a made-up point between), and the cap’s opening after the sperm has bound the shell. That order is contested: in mice most sperm that fertilized began to open before the shell, and in human dish fertilization the opening starts in the cloud. Below the head, the neck and the midpiece, wound round with mitochondria, drive the tail; the length of the midpiece and the number of turns have no source and are made up.'),
          source: 'corpus note 12 §2.11, §3 row 19; corpus note 07 §2b; corpus note 39 §6',
        });
        list.push({
          id: 'tail', label: tr('The sperm and its tail'), standing: 'animal', standingWords: tr('Textbook size; how it beats in the shell is made up'),
          shape: { type: 'circle', x: lead.x + ox, y: lead.y + oy, r: 7 },
          what: tr('The sperm that is crossing. Its head is held in the shell and its tail beats.'),
          setting: tr('sizes textbook; the beat in the shell is not known'),
          how: tr('Tail beats are measured in sperm swimming in a dish (median 19 a second). How a tail beats while the head is held in the shell is not known: the beat drawn here is made up and slowed so it can be seen. Head 4–5 micrometers long, whole sperm about 55–60 (textbook).'),
          source: 'corpus note 29 §2; corpus note 12 §2.11',
        });
        this.follow.forEach((fo, i) => {
          const hh = headAt(this.par.th0 + fo.off, fo.phi, 0);
          list.push({
            id: 'wait' + i, label: tr('A sperm waiting at the shell'), standing: 'animal', standingWords: tr('Textbook shape; that two wait, and where, is made up'),
            shape: { type: 'circle', x: hh.x + ox, y: hh.y + oy, r: 6 },
            what: tr('Another sperm with its head against the shell.'),
            setting: tr('dish film, three sperm; none counted in a woman'),
            how: tr('In one human dish film the leading and the following sperm moved through the shell "at a similar velocity" until the leading one reached the egg’s membrane (3 sperm; values only in a graph). Here these two wait; how many arrive at the shell in a woman nobody has counted.'),
            source: 'corpus note 29 §3',
          });
        });
        // the play and the corner (screen rectangles)
        list.push({
          id: 'again', label: tr('Another crossing'), standing: 'invented',
          what: tr('The button "Another crossing" lets you watch another crossing, with a duration taken from the range. It says which. It never repeats the same way and is never counted.'),
          setting: tr('durations from the range in the sources'),
          how: tr('The durations on offer are the one filmed human cell (at least about 31 minutes, in a dish), hamsters (3 to 4 minutes) and mammals (5 to 20 minutes or more, inferred). Which one each run takes, and the angle of its path, is chosen here and is made up within those ranges.'),
          source: 'corpus note 29 §3; corpus note 07 §2b, §3',
        });
        if (f < 0.01) {
          list.push({
            id: 'corner', label: tr('The page corner: what was filmed'), standing: 'invented',
            shape: rectShape(e, L.W - 70, L.bot - 70, L.W, L.bot),
            what: tr('Drag this corner left (or up on a phone), or hold it, to turn the page to what was filmed in a dish.'),
            setting: tr('the dish and the body are two pictures, both real, in different places'),
            how: tr('The dish picture is kept apart from the body’s: nothing of the crowd or the turning is carried over. Turn the page back and the body is as it was.'),
            source: 'our own drawing; no source',
          });
        } else if (f > 0.9) {
          const { fr } = L;
          const { s2, pcx, pcy } = dishGeom(L);
          list.push({
            id: 'dishfloor', label: tr('The floor of the dish'), standing: 'invented',
            shape: rectShape(e, pcx - 170 * s2, pcy + (EGG_R + ZONA_T + 3) * s2, pcx + 170 * s2, pcy + (EGG_R + ZONA_T + 60) * s2),
            what: tr('The floor the egg lies on in the dish. The sperm push against it, which is why the egg turns the way it does.'),
            setting: tr('drawn so that the cause shows'),
            how: tr('In dish films the direction of the turning is set by the floor of the dish. A model needs more than about 50 sperm pushing at once; the cloud, which was off in these dishes, probably prevents it in the body (inferred). Nothing turns in the body’s picture.'),
            source: 'corpus note 07 rotation verdict; corpus note 25 §8',
          });
          list.push({
            id: 'dishegg', label: tr('A bare egg in a dish'), standing: 'dish',
            shape: circShape(e, pcx, pcy, (EGG_R + ZONA_T) * s2),
            what: tr('A human egg as it was filmed: no cloud, in a dish, with sperm stuck in its shell.'),
            setting: tr('human eggs in a dish; the cloud stripped an hour after the sperm were added'),
            how: tr('About 50 000 sperm were put to each egg in these films; the tubes of ten women held a median of 251, about 18 hours after insemination. In IVF that works, more than five sperm bound per egg is usual (744 couples; abstract). These are not counts of a woman’s body.'),
            source: 'corpus note 29 §3, §13; corpus note 25 §4a',
          });
          list.push({
            id: 'dishturn', label: tr('The egg turning'), standing: 'animal', standingWords: tr('Seen in mice, in a dish; rates modeled'),
            shape: circShape(e, pcx, pcy, 36 * s2),
            what: tr('Bound sperm turn the egg in a dish. The arrow and the specks inside show it; the pace drawn is one turn a minute.'),
            setting: tr('mouse eggs, in a dish, cloud removed (38 eggs; 32 turned counter-clockwise seen from above)'),
            how: tr('Onset after 3 to 4 minutes; one turn in 0.4 to 2 minutes (a model gives 0.5–2.8 turns a minute with about ten sperm). The familiar image comes from a 1983 film; no spin has been seen in a living body.'),
            source: 'corpus note 07 rotation verdict; corpus note 25 §1, §8',
          });
        }
        return list;
      },

      state() {
        return {
          ...grab(this, ['runLife', 'tc', 'gt', 'tailPh', 'dishRot', 'fold']),
          ri: this.runIdx, foldTo: this.foldTarget, phi: this.par.phi, th0: this.par.th0,
          ph: this.phase === 'cross' ? 0 : this.phase === 'gap' ? 1 : 2,
        };
      },
      restore(s) {
        put(this, s, { runLife: [0, 1e9], tc: [0, 1e9], gt: [0, GAP_RUN_S], tailPh: [0, 1e9], dishRot: [0, 1e9], fold: [0, 1], foldTarget: [0, 1] });
        if (Number.isFinite(s.foldTo)) this.foldTarget = s.foldTo > 0.5 ? 1 : 0;
        if (Number.isFinite(s.ri)) this.runIdx = Math.max(0, Math.min(RUNS.length - 1, Math.round(s.ri)));
        if (Number.isFinite(s.phi)) this.par.phi = s.phi;
        if (Number.isFinite(s.th0)) this.par.th0 = s.th0;
        this.phase = s.ph === 1 ? 'gap' : s.ph === 2 ? 'arrived' : 'cross';
        this.arrived = this.phase === 'arrived';
        this.tc = Math.min(this.tc, RUNS[this.runIdx].sec);
        this.dragging = false; this.dragFold = false;
      },

      describe(e) {
        const run = RUNS[this.runIdx];
        let base;
        if (this.phase === 'cross') {
          base = tr('A clear shell, about twenty micrometers thick, curves across the paper in dish-ink, with a few faint cloud cells around it. One sperm, drawn in pencil because its shape and size are textbook, has its head against the shell and its tail beating; a dotted slit grows behind it as it crosses. The path and the slit are made up. This crossing is written at {head} ({who}). Nobody has timed it in a woman.', { head: run.head, who: run.who });
        } else if (this.phase === 'gap') {
          base = tr('The head has come through the shell and is crossing the narrow space beneath it, shown at true speed: one to two seconds in hamsters. The egg’s own skin lies just ahead.');
        } else {
          base = tr('The sperm lies in the space under the shell, its head close to the egg’s own skin but not touching it, its tail still threaded back through the shell. Nobody has seen this in a woman.');
        }
        if (this.fold > 0.5) {
          base += ' ' + tr('Two pages lie side by side: the body’s page, white because nobody has seen it, and a page of what was filmed in a dish, a bare egg with several sperm stuck in its shell, turning slowly on the floor of the dish. Both are real, in different places.');
        } else {
          base += ' ' + tr('A page corner at the bottom right turns to what was filmed in a dish.');
        }
        return base;
      },

      done() {
        return this.arrived;
      },

      onDrag(p, e) {
        const L = this.lay(e);
        if (p.phase === 'start') {
          this.dragFold = this.nearHandle(p.sx, p.sy, L);
          return;
        }
        if (!this.dragFold) return;
        if (p.phase === 'move') {
          this.dragging = true;
          const f = L.land ? (L.W - p.sx) / L.full : (L.bot - p.sy) / L.full;
          this.fold = this.foldTarget = Math.max(0, Math.min(1, f));
        } else if (p.phase === 'end') {
          this.dragging = false;
          this.dragFold = false;
          this.foldTarget = this.fold > 0.35 ? 1 : 0;
        }
      },

      nearHandle(sx, sy, L) {
        const f = this.fold;
        if (f < 0.02) return sx > L.W - 90 && sy > L.bot - 90;
        if (L.land) return Math.abs(sx - (L.W - f * L.full)) < 30 && sy > L.top && sy < L.bot;
        return Math.abs(sy - (L.bot - f * L.full)) < 30;
      },

      actions() {
        return [
          { id: 'page', label: tr('Turn the page'), pressed: this.foldTarget > 0.5 },
          { id: 'again', label: tr('Another crossing') },
        ];
      },
      onAction(id) {
        if (id === 'page') this.foldTarget = this.foldTarget > 0.5 ? 0 : 1;
        else if (id === 'again') this.startRun(this.runIdx + 1);
      },

      onHold(p, e) {
        const L = this.lay(e);
        if (this.nearHandle(p.sx, p.sy, L)) { this.foldTarget = this.foldTarget > 0.5 ? 0 : 1; return true; }
        return false;
      },
    };
    return inst;
  },
};
