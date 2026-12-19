// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S6 - The touch, the joining, the first pulse, the closing
// (sheet beat 9 second half, beats 10, 11, 12; storyboard S6, 4b, 4c).
//
// The point: two tempi meet. A tail beats about 19 times a second; the egg's
// calcium wave comes once every 10-35 minutes. No one speed shows both: on
// "A tail's beat" the tail can be read and the egg is nearly still; on "The
// hours" the egg breathes and the tail is a blur. A small clock in the corner
// runs in real time whatever the picture does.
//
// World units are micrometres. The scene's own time T is in egg seconds,
// zero at the moment the first sperm attaches to the egg's membrane.
//
// Sources for every drawn figure (setting in brackets):
//   egg 106-112 um; zona 19.5 um; sperm head 4-5 x 2-3 um, tail ~50 um   (see figures.js)
//   head gone into the egg 37 min after attaching, 22 eggs (human, dish)      sheet beat 10; note 29 s4 MIO12
//   tail still in view ~20 min after that, then gone (human, dish, cited)     sheet beat 10; note 29 s4, s11
//   second sperm in the shell stops within 10 s, tail still beating, 3 eggs (human, dish)  sheet beat 12; note 29 s4
//   calcium wave ~120 s, repeats every 10-35 min (human, dish, cited abstract)  sheet beat 11; note 29 s5 TAY93
//   wave starts at the edge, then central, central peak higher (human, dish, cited)  sheet beat 11; note 29 s5 TES95
//   pulses fade between the 3rd and 6th hour (secondary reviews; 3-4 h by MOO)    sheet s5 item 14; beat 11
//   tail beat median 19 Hz in watery medium (human, dish)                    sheet s2 line 2; note 29 s2
//   closing within ~5-8 min of activation ("cited"), zona hardening >1 h (mouse) sheet beat 12
//   ratio of the two tempi about 11 000-40 000 (the sheet's own arithmetic, "mine")  sheet beat 11
//   the egg itself (zona, space, skin, fingers, granules, spindle, polar bodies, corona, cloud) is figures-egg.js: its
//   drawing sheet holds the sources (PAY97, PRI26, SAN92, TRE21, PAL14, LAR, CAR, MOO; notes 12, 29, 39)
//   granules empty within ~5-8 min of activation (cited, reviews)                  note 29 s4; sheet beat 12
//   second polar body: the dish films put it at about the time the tail is lost (cited)  note 29 s4, s11 (timing of its
//     giving-off here is our placing inside that hour; 2.5 h IVF / 3.4 h ICSI after sperm or injection, note 29 s6, is another clock)
// Everything else drawn here is invented and listed in `invented`.

import { tr, midSentence } from '../i18n/i18n.js';
import { textWidth, wrapText } from '../draw/measure.js';
import { mostlyOn } from './labels.js';
import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { makeRng } from '../draw/rng.js';
import { TAU, clamp, smoothstep as ss } from '../draw/geom.js';
import {
  EGG_R, ZONA_T, PERIVITELLINE_GAP, SPERM_HEAD_L, SPERM_HEAD_W, SPERM_TAIL_L, SPERM_MID_L, SPERM_MID_W,
  SPERM_TAIL_W, SPERM_TAIL_TIP_W, SPERM_AMP, SPERM_BEAT_HZ,
  drawSperm,
} from './figures.js';
import { drawEgg, drawCumulus, oolemmaPts, eggGeometry } from './figures-egg.js';


// ---- the numbers of this scene ------------------------------------------
const GAP = PERIVITELLINE_GAP; // um, INVENTED width of the space under the zona ("a few um", unsourced); the same 4 um S4 and S5 draw
const ZR = EGG_R + GAP + ZONA_T; // zona outer radius (78.5 um)
const T_START = -4; // s before the first attachment at which the scene begins (invented)
const T_TOUCH = 8; // s: the touch lasts this long here (INVENTED; the docs: 1 s to a quarter of an hour)
const T_JOIN = 37 * 60; // s: head gone into the egg after attaching (human, dish; 22 eggs)
const T_TAIL = T_JOIN + 20 * 60; // s: tail no longer visible (cited)
const T_ARREST = 10; // s: second sperm stopped within this of the first one's attachment (3 eggs)
const T_ANA = T_TOUCH + 600; // s: the last division of the egg goes on from here (INVENTED start; set against the cited ~57 min)
const WAVE_S = 120; // s: one calcium transient (cited)
const FADE_FROM = 3 * 3600, FADE_TO = 6 * 3600; // s after the first wave: pulses fade (secondary reviews)
const HEAD_A = SPERM_HEAD_L / 2, HEAD_B = SPERM_HEAD_W / 2;

// ---- the egg's shape: smooth, fixed (invented outline, true size) -------
const R_m = (th) => EGG_R * (1 + 0.015 * (0.8 * Math.sin(2 * th + 0.7) + 0.5 * Math.sin(3 * th + 2.1)));
const MEM_PTS = oolemmaPts(); // the shared egg's own skin (72 points, same curve as R_m)
const SPINDLE_AT = eggGeometry().spindleSite;

// Placement follows the end of S5: the first sperm ended under the shell at the top of the egg, a little to the right
// of straight above (the slant of its crossing: 0.1235 rad); the two that waited at the outer face are 0.28 rad to the
// right of the first one's start and 0.25 rad to the left. Here the right one has gone 11 um into the shell and stopped
// (the second sperm, sheet beat 12) and the left one still waits at the outer face (invented; not in the sheet's three eggs).
const TOP = -Math.PI / 2;
const TH = TOP + 0.1235; // where the first sperm lies
const TH2 = TOP + 0.28; // where the second sperm is, in the zona (invented)
const TH3 = TOP - 0.25; // the third, waiting at the outer face (invented)
const RHO2 = ZR - 11; // where it stops, radius of its head (invented)
const HEAD_X = Math.cos(TH) * (R_m(TH) + HEAD_B), HEAD_Y = Math.sin(TH) * (R_m(TH) + HEAD_B);

// ---- small helpers ---------------------------------------------------------
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const rgba = (hex, a) => { const [r, g, b] = rgb(hex); return `rgba(${r},${g},${b},${a})`; };

/** the first sperm's head at time T: centre, travel direction, outward normal */
function headState(T) {
  const hover = 0.8 * (1 - ss(T_START, 0, T)); // um off the membrane before the touch (invented)
  const q = ss(T_TOUCH, T_JOIN, T); // how far in (invented course; the end time is measured)
  const rm = R_m(TH);
  const rh = rm + HEAD_B + hover - q * (HEAD_B + 6);
  const nx = Math.cos(TH), ny = Math.sin(TH);
  return { q, hover, rh, cx: nx * rh, cy: ny * rh, tx: Math.sin(TH), ty: -Math.cos(TH), nx, ny };
}
function headPoly(hs) {
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const u = Math.cos(a) * HEAD_A, v = Math.sin(a) * HEAD_B * (1 + 0.12 * -Math.cos(a));
    pts.push([hs.cx + hs.tx * u + hs.nx * v, hs.cy + hs.ty * u + hs.ny * v]);
  }
  return pts;
}
/** tail lying in the space, along the membrane (its waviness is invented) */
function tailLine(hover) {
  const out = [];
  for (let s = 0; s <= SPERM_TAIL_L + 1e-6; s += 2.5) {
    const th = TH + (HEAD_A + s) / (R_m(TH) + HEAD_B);
    const r = R_m(th) + HEAD_B + hover * (1 - s / SPERM_TAIL_L) + 0.3 * Math.sin(s / 5);
    out.push({ s, p: [Math.cos(th) * r, Math.sin(th) * r] });
  }
  return out;
}
function ribbon(line, mag = 1) {
  const L = [], R = [];
  line.forEach(({ s, p }, i) => {
    const w = ((s < SPERM_MID_L ? SPERM_MID_W : SPERM_TAIL_W - (SPERM_TAIL_W - SPERM_TAIL_TIP_W) * ((s - SPERM_MID_L) / (SPERM_TAIL_L - SPERM_MID_L))) * mag) / 2;
    const a = line[Math.min(i + 1, line.length - 1)].p, b = line[Math.max(i - 1, 0)].p;
    let tx = a[0] - b[0], ty = a[1] - b[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l; ty /= l;
    L.push([p[0] - ty * w, p[1] + tx * w]);
    R.push([p[0] + ty * w, p[1] - tx * w]);
  });
  return L.concat(R.reverse());
}
function clipEgg(g, inside) {
  g.beginPath();
  if (!inside) g.rect(-5e3, -5e3, 1e4, 1e4);
  MEM_PTS.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
  g.closePath();
  g.clip(inside ? 'nonzero' : 'evenodd');
}
const circlePts = (cx, cy, r, n = 40) => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * TAU) * r, cy + Math.sin((i / n) * TAU) * r]);
const edgePt = (a) => [Math.cos(a) * R_m(a), Math.sin(a) * R_m(a)];
const fmtMin = (s) => Math.floor(s / 60);

// ---- the scene -------------------------------------------------------------
export default {
  id: 's6',
  title: tr('The touch, the joining, the first pulse, the closing'),
  blurb: tr('Two cells touch and join; a slow wave crosses the egg; the next sperm is held back. A tail beats about 19 times a second; the egg pulses once in 10 to 35 minutes.'),
  built: true,
  stripRows: 0.9, // the row under the picture holds the lines about durations (README, "The regions")
  hint: tr('A tail beats in a blink; the egg pulses once in many minutes. Change the clock to see each.'),
  thresholdText: tr("The rest of the first day passes inside the egg. Watch it on the egg's hours?"),

  clocks: [
    { id: 'beat', label: tr("A tail's beat"), rate: 0.1, sentence: tr('One second here is a tenth of a second there. The tail beats about twice a second.') },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. One wave takes about two minutes.') },
    { id: 'hours', label: tr('The hours'), rate: 120, sentence: tr('One second here is two minutes there. A wave comes every few seconds.') },
  ],
  defaultClock: 'real',

  rungs: [
    { id: 'cloud', label: tr('The egg and what is left of its cloud'), x: 0, y: 0, span: 800, spanUm: null },
    { id: 'egg', label: tr('The egg and its shell'), x: 0, y: 0, span: 235, spanUm: 235 },
    { id: 'touch', label: tr('Where they touch'), x: HEAD_X, y: HEAD_Y, span: 34, spanUm: null },
    { id: 'polar', label: tr('The polar bodies and the spindle'), x: eggGeometry().pb1Pos[0] * 0.93, y: eggGeometry().pb1Pos[1] * 0.93, span: 60, spanUm: null },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.5.next-sperm-halted', at: 8 },
    { id: 'fact.5.the-tail', at: 26 },
    { id: 'fact.5.slow-pulse', at: 44 },
    { id: 'fact.5.no-flash', at: 62 },
  ],

  hard: ['hard.con.struggle', 'hard.con.laboratory'],

  invented: [
    tr('the width of the space under the shell (drawn 4 um; "a few um," unsourced), the first polar body (drawn 5 um across, no source) and where it sits; the look of the egg\'s grain and of the clustering of its small bodies toward the middle as the hour passes'),
    tr("the egg's tiny fingers: their number (about 140 round the edge), exact length within 1 to 3 um, spacing and lean (the lengths are from fixed human eggs; no bare patch is drawn, human eggs have none)"),
    tr('the granules under the egg\'s skin: their number (300 drawn; thousands in the egg), their clumping, and the order and look of their emptying (the 5 to 8 minutes is cited from reviews, not seen in a human egg)'),
    tr("the last division of the egg: the spindle's size (14 by 7 um) and the count of chromosome bars (9), the turn of the spindle, the giving-off of the second polar body and its size, and where in the hour it happens (the dish films put it near the time the tail is lost; the pace is ours)"),
    tr('the cells touching the shell and the cloud: their number (44 and 330), size, look and how far they have loosened (whether any of the cloud is left at the joining is not known); the fine threads through the shell and how much of them is left'),
    tr('the fibers of the shell: their number, place and the faint ochre tint of the shell over the hour (a stiffening is known only from a day or two later)'),
    tr('what the touch looks like (no human image exists) and how long it takes here (8 s; the sources say anywhere from a second to a quarter of an hour); the look of the membranes becoming one, drawn as a dotted line with no light, and the skin\'s line left open there'),
    tr("the head's path in (it is drawn sinking at an even pace over the 37 measured minutes) and what it looks like inside (white paper, outline only); that the outline swells over the next two hours, and how far; nothing is drawn turning"),
    tr("the first sperm's tail lying along the space (its slight waviness, and that it fades over its last three minutes in view, rather than ending suddenly); the tail is not drawn entering"),
    tr("the second sperm's place in the shell, its angle and the pace at which it slows to a stop; the look of the tail's blur; a third sperm waiting at the outer face of the shell, and where all three lie (the top of the egg, as the scenes before it draw them)"),
    tr("the calcium wave: its look and color, its front, its speed, where each one starts (the first drawn at the upper right), the exact gaps between waves (drawn 10 to 35 minutes, slowing), and when the pulses stop (they fade across the 3rd to 6th hour); that the first wave begins as the touch ends"),
    tr("the corner clock's dial and its marks: the real-time schedule of the egg's waves is our choice within 10 to 35 minutes"),
    tr("the speed of 'The hours' (x120); the camera's three framings; all colors; the beginning of the scene 4 s before the touch"),
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 31 + 6);
    // the schedule of waves (invented within 10-35 min, slowing)
    const waves = [];
    let tk = T_TOUCH;
    for (let k = 0; k < 40; k++) {
      waves.push({ T: tk, ang: k === 0 ? -0.6 : rng() * TAU });
      tk += clamp(660 + 140 * (k + 1) + (rng() * 2 - 1) * 240, 600, 2100);
    }
    return {
      T: T_START, // egg seconds since the first attachment
      life: 0, // real seconds since the scene began (for the corner clock)
      seed: env.seed >>> 0, waves,
      demo: null, // "show me one wave": {ang, tau}
      dragStart: null,

      update(dt, e) {
        this.life += dt;
        if (this.demo) {
          this.demo.tau += dt;
          if (this.demo.tau > WAVE_S) this.demo = null;
        } else {
          this.T += dt * e.clock.rate;
        }
      },

      // the corner's real-time reading of the waves
      realMarks() {
        const L = this.life;
        let last = 0, on = false, count = 0;
        for (const w of this.waves) {
          const r = w.T - T_START;
          if (r <= L) { last = r; count++; if (L - r < WAVE_S) on = true; } else break;
        }
        return { since: L - last, on, count };
      },

      // ------------------------------------------------------------ draw
      // the plate is drawn in sections, each in its own method; `c` carries what they share
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale, T = this.T;
        const W = e.width, H = e.height;
        const wx = (sx) => v.x + (sx - v.cx) / sc, wy = (sy) => v.y + (sy - v.cy) / sc;
        // words at a screen place; kept inside the free area where most of them are on the picture (width measured)
        const sl = (t, sx, sy, o = {}) => {
          const m = mostlyOn(e, t, sx, { size: o.size ?? 14, align: o.align, wideStays: true });
          return h.label(t, wx(m.x), wy(sy), { key: 'l6' + (o.k ?? t), ...o });
        };
        // the same, broken into lines no wider than maxW (measured); returns the height the lines after the first take
        const slw = (t, sx, sy, maxW, o) => {
          const L = wrapText(t, maxW, o.size);
          L.forEach((l, i) => sl(l, sx, sy + i * (o.size + 3), { ...o, k: o.k + (i || '') }));
          return (L.length - 1) * (o.size + 3);
        };
        const eggRung = v.span > 100 && v.span < 420;
        const near = v.span < 90;
        const merge = ss(0, T_TOUCH, T) * (1 - ss(T_JOIN, T_JOIN + 180, T));
        const c = { e, g, h, v, sc, T, W, H, wx, wy, sl, slw, eggRung, near, merge };
        this.drawEggAndCloud(c);
        const waveNow = this.drawWaves(c);
        const hs = headState(T);
        this.drawFirstSperm(c, hs);
        this.drawOtherSperm(c);
        this.drawWords(c, hs, waveNow);
        this.drawDurationLine(c);
        this.drawClockCorner(c);
      },

      drawEggAndCloud(c) {
        const { e, g, v, sc, T, eggRung, merge } = c;
        // --- the cloud's remains, then the egg: the shared egg (figures-egg.js), the same cloud and egg as the scenes before ---
        if (v.span > 120) drawCumulus(e, { x: 0, y: 0, egg: { x: 0, y: 0 }, seed: this.seed, life: this.life, loosen: 0.75, key: 's6.cu' });
        {
          const sp = ss(T_ANA, T_TAIL, T); // the last division: anaphase, telophase, the second polar body (placing INVENTED)
          g.save();
          if (merge > 0.01) { // the skin's line is open where the two membranes are becoming one: a thin band is cut out of the drawing
            const half = (HEAD_A + 0.6) * merge / R_m(TH), bw = Math.max(0.6, 3 / sc);
            g.beginPath();
            g.rect(-5e3, -5e3, 1e4, 1e4);
            for (let i = 0; i <= 12; i++) { const a = TH - half + (i / 12) * 2 * half, r = R_m(a) + bw; (i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r)) }
            for (let i = 12; i >= 0; i--) { const a = TH - half + (i / 12) * 2 * half, r = R_m(a) - bw; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
            g.closePath();
            g.clip('evenodd');
          }
          drawEgg(e, {
            x: 0, y: 0, key: 's6', tag: eggRung, life: this.life, loosen: 0.75, corona: 0.8, processes: 0.3,
            spindle: sp <= 0 ? true : sp, pb2: ss(0.45, 0.8, sp), pb1: true,
            granules: 1, release: clamp((T - T_TOUCH) / 480, 0, 1), releaseFrom: TH,
            zonaChange: ss(T_TOUCH, 3600 + T_TOUCH, T), organelles: 0.15 * ss(T_TOUCH, T_TAIL, T),
          });
          g.restore();
        }
      },

      // returns the wave that is running now, or null
      drawWaves(c) {
        const { g, h, T } = c;
        // --- waves (invented look; rhythm from the dish) ---
        const waveAt = (ang, tau, amp, key) => {
          const w = clamp(tau / WAVE_S, 0, 1);
          const S = edgePt(ang);
          const F = ss(0, 0.62, w) * (2 * EGG_R * 1.06);
          g.save();
          clipEgg(g, true);
          const env1 = ss(0, 0.08, w) * (1 - ss(0.5, 1, w));
          if (F > 0.5 && env1 > 0.01) {
            const gr = g.createRadialGradient(S[0], S[1], 0, S[0], S[1], F + 10);
            gr.addColorStop(0, rgba(PALETTE.sage, 0.34 * amp * env1));
            gr.addColorStop(0.75, rgba(PALETTE.sage, 0.3 * amp * env1));
            gr.addColorStop(1, rgba(PALETTE.sage, 0));
            g.fillStyle = gr;
            g.fillRect(-EGG_R - 4, -EGG_R - 4, 2 * EGG_R + 8, 2 * EGG_R + 8);
          }
          const env2 = ss(0.36, 0.58, w) * (1 - ss(0.62, 1, w));
          if (env2 > 0.01) {
            const gr = g.createRadialGradient(0, 0, 0, 0, 0, EGG_R * 1.05);
            gr.addColorStop(0, rgba(PALETTE.sage, 0.62 * amp * env2));
            gr.addColorStop(1, rgba(PALETTE.sage, 0));
            g.fillStyle = gr;
            g.fillRect(-EGG_R - 4, -EGG_R - 4, 2 * EGG_R + 8, 2 * EGG_R + 8);
          }
          if (F > 2 && w < 0.7) h.contour(circlePts(S[0], S[1], F), { key: 'front' + key, standing: 'invented', alpha: 0.85 * (1 - ss(0.45, 0.7, w)), tag: false, weight: 1 });
          g.restore();
        };
        let waveNow = null;
        for (let k = 0; k < this.waves.length; k++) {
          const w = this.waves[k], tau = T - w.T;
          if (tau < 0) break;
          if (tau > WAVE_S) continue;
          waveNow = w;
          waveAt(w.ang, tau, 1 - 0.88 * ss(FADE_FROM, FADE_TO, w.T - T_TOUCH), 'w' + k);
        }
        if (this.demo) waveAt(this.demo.ang, this.demo.tau, 1, 'demo');
        return waveNow;
      },

      drawFirstSperm(c, hs) {
        const { g, h, sc, T, merge } = c;
        // --- the first sperm: tail lying in the space, head at/going into the membrane ---
        {
          const tailA = 1 - ss(T_TAIL - 180, T_TAIL, T);
          if (tailA > 0.01) {
            const line = tailLine(hs.hover);
            if (SPERM_TAIL_W * sc >= 4) h.contour(ribbon(line), { key: 's1.t', standing: 'animal', wash: PALETTE.cream, washAlpha: 0.3, tag: false, weight: 0.8, alpha: tailA });
            else h.stroke(line.map((t) => t.p), { key: 's1.t', standing: 'animal', tag: false, weight: sc * 50 < 140 ? 1.05 : 0.9, alpha: tailA });
          }
          const hp = headPoly(hs);
          const lenPx = (SPERM_HEAD_L + SPERM_TAIL_L) * sc;
          const outsideBit = hs.q < 0.995;
          if (outsideBit) {
            g.save();
            if (hs.q > 0.01) clipEgg(g, false);
            h.contour(hp, { key: 's1.h', standing: 'animal', wash: lenPx < 100 ? PALETTE.graphite : '#e0c9a0', washAlpha: lenPx < 100 ? 0.45 : 0.7, tag: false, weight: lenPx < 100 ? 1.3 : 1.7 });
            g.restore();
          }
          if (hs.q > 0.01) {
            g.save();
            clipEgg(g, true);
            // inside, the head's outline swells after it is in (INVENTED pace and size; white paper: nobody has seen it)
            const sw = 1 + 1.4 * ss(T_JOIN, T_JOIN + 7200, T);
            const hu = sw > 1.001 ? hp.map(([x, y]) => [hs.cx + (x - hs.cx) * sw, hs.cy + (y - hs.cy) * sw]) : hp;
            h.contour(hu, { key: 's1.hu', standing: 'unseen', tag: false });
            g.restore();
          }
          // the membranes becoming one: a dotted line, no light, nothing added (invented)
          if (merge > 0.01) {
            const dm = ((HEAD_A + 2.4) / R_m(TH)) * ss(0, T_TOUCH, T);
            const pts = [];
            const n = 32;
            for (let i = 0; i <= n; i++) {
              const a = TH - dm + (i / n) * 2 * dm;
              const u = (a - TH) * R_m(TH);
              const bulge = Math.abs(u) < HEAD_A ? hs.rh + HEAD_B * Math.sqrt(1 - (u / HEAD_A) ** 2) : 0;
              const r = Math.max(R_m(a), bulge);
              pts.push([Math.cos(a) * r, Math.sin(a) * r]);
            }
            h.stroke(pts, { key: 'merge', standing: 'invented', weight: 2.6, alpha: ss(0, 1.5, T) * (1 - ss(T_JOIN, T_JOIN + 180, T)), tag: false });
          }
        }
      },

      drawOtherSperm(c) {
        const { e, h, sc, T, eggRung } = c;
        // --- the second sperm, in the shell: slows to a stop within ten seconds, tail still beating ---
        {
          const rho = RHO2 + 6 * (1 - ss(T_START, T_ARREST, T));
          const x = Math.cos(TH2) * rho, y = Math.sin(TH2) * rho;
          const ang = TH2 + Math.PI;
          const f = SPERM_BEAT_HZ * e.clock.rate; // visual beats per real second
          const blur = f > 5;
          const phase = blur ? 0.3 : SPERM_BEAT_HZ * T;
          if (blur && !h.offscreen({ x0: x - 80, x1: x + 80, y0: y - 80, y1: y + 80 }, 10) && sc * 55 > 30) {
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const Lp = [], Rp = [];
            for (let s = 0; s <= SPERM_TAIL_L; s += 5) {
              const A = SPERM_AMP * (0.25 + 0.75 * Math.min(1, s / (SPERM_TAIL_L * 0.6))) * 1.25;
              const u = -(SPERM_HEAD_L / 2 + s);
              Lp.push([x + ca * u - sa * A, y + sa * u + ca * A]);
              Rp.push([x + ca * u + sa * A, y + sa * u - ca * A]);
            }
            h.wash(Lp.concat(Rp.reverse()), { key: 's2.blur', color: PALETTE.graphite, washAlpha: 0.13, layers: 2, edge: false });
          }
          drawSperm(e, { x, y, angle: ang, phase, standing: 'animal', key: 's2', tag: eggRung && T > T_ARREST ? tr('stopped, tail still beating') : undefined });
        }

        // --- the third, still waiting at the outer face of the shell (invented; it is how S5 ended) ---
        {
          const rho3 = ZR + SPERM_HEAD_L / 2;
          drawSperm(e, { x: Math.cos(TH3) * rho3, y: Math.sin(TH3) * rho3, angle: TH3 + Math.PI - 0.3, phase: e.clock.rate > 5 ? 0.6 : SPERM_BEAT_HZ * T + 0.4, key: 's3rd' });
        }
      },

      drawWords(c, hs, waveNow) {
        const { e, v, sc, T, W, sl, slw, eggRung, near, merge } = c;
        // --- the head, inside: white paper label ---
        const hsx = v.cx + (hs.cx - v.x) * sc, hsy = v.cy + (hs.cy - v.y) * sc;
        if (near && hs.q > 0.3) sl(tr('the head, inside: nobody has seen this'), hsx + 40, hsy + 4, { size: 12, align: 'left', alpha: ss(0.3, 0.6, hs.q), k: 'hin' });

        // --- words on the picture: few ---
        let wvH = 0;
        if (eggRung) {
          // the first sperm is at the top of the egg: its words sit above the shell, the wave's words go below the egg
          if (W >= 500) {
            // clear of the clock's words in the corner (measured): moved left towards the sperm where they would meet, else left out
            const t = tr('the sperm that touches'), tw = textWidth(t, 12), ty = v.cy - ZR * sc + 30;
            let tx = hsx + 140;
            if (W >= 700) {
              const cys = e.free.y0 + 38, ckL = W - 10 - Math.max(textWidth(tr('one wave every 10 to 35 minutes'), 11.5), textWidth(tr('the tail: about 19 beats a second'), 11.5)) - 10;
              if (tx + tw > ckL && ty > cys + 30 + 22 - 14 && ty - 12 < cys + 30 + 38 + 4) tx = Math.max(hsx + 20, ckL - tw);
              if (tx + tw > ckL && ty > cys + 30 + 22 - 14 && ty - 12 < cys + 30 + 38 + 4) tx = null;
            }
            if (tx != null) sl(t, tx, ty, { size: 12, align: 'left', alpha: 0.9, k: 'tch' });
          }
          if (waveNow || this.demo) wvH = slw(tr('a calcium wave: invisible without a dye, so this look is ours'), v.cx, v.cy + ZR * sc + 16, e.free.x1 - e.free.x0 - 8, { size: 12, align: 'center', k: 'wv' });
        }
        if (near && merge > 0.1 && T > 0 && T < T_JOIN) sl(tr('the membranes becoming one: our drawing, no light'), hsx - 60, hsy + 30, { size: 12, align: 'right', alpha: merge, k: 'mrg' });

        // --- what the clock does to the picture (only words) ---
        if (eggRung && (waveNow || this.demo) && e.clock.rate <= 0.2 && !this.demo) slw(tr('at this speed one wave takes about twenty minutes'), v.cx, v.cy + ZR * sc + 34 + wvH, e.free.x1 - e.free.x0 - 8, { size: 12, align: 'center', k: 'slow' });
        if (this.demo) slw(tr('one wave at its real speed: {n} of about {total} seconds. Time in the picture waits.', { n: Math.floor(this.demo.tau), total: WAVE_S }), v.cx, v.cy + ZR * sc + 34 + wvH, e.free.x1 - e.free.x0 - 8, { size: 12, align: 'center', k: 'demo' });
      },

      drawDurationLine(c) {
        const { e, T, W, slw } = c;
        // --- the duration line, bottom: the dish's times, said once ---
        {
          let a = null, b = null;
          if (T < T_TOUCH) a = tr('the two cells touch');
          else if (T < T_JOIN) { a = tr('the head goes in: minute {n} of about 37', { n: fmtMin(T) }); b = tr('about 37 minutes after it first attaches, in human eggs in a dish'); }
          else if (T < T_TAIL) { a = tr('the tail stays in view about twenty minutes more: minute {n}', { n: fmtMin(T - T_JOIN) }); b = tr('then it can no longer be seen; whether it goes in, the films cannot tell'); }
          else { a = tr('the egg pulses on, a wave about every 10 to 35 minutes'); b = tr('in human eggs in a dish; for hours'); }
          const base = e.regions.strip.y0 + 14, wide = W > 900, dx = wide ? W - 18 : W / 2, al = wide ? 'right' : 'center';
          const mw = W - 12; // a line wider than the screen is broken (measured)
          let yy = base;
          yy += slw(a, dx, yy, mw, { size: 13, align: al, k: 'dur1' });
          if (b) yy += slw(b, dx, yy + 16, mw, { size: 11, align: al, alpha: 0.85, k: 'dur2' });
          slw(tr('Nobody has seen any of this in a woman.'), dx, yy + 32, mw, { size: 11, align: al, alpha: 0.7, k: 'dur3' });
        }
      },

      drawClockCorner(c) {
        const { e, h, sc, W, wx, wy, sl } = c;
        // --- the corner: the egg's clock, always in real time (under the top bar, big enough to read) ---
        {
          const wide = W >= 700, rr = wide ? 30 : 24;
          const cxs = wide ? W - rr - 16 : rr + 14, cys = e.free.y0 + rr + 8;
          const pts = circlePts(wx(cxs), wy(cys), rr / sc, 36);
          h.contour(pts, { key: 'ck.ring', standing: 'dish', tag: false, weight: 1.1, wash: '#fbf5e6', washAlpha: 0.7 });
          // the window in which the next wave comes (10-35 min), one turn = 35 min
          const win = [];
          for (let i = 0; i <= 20; i++) {
            const f = 10 / 35 + (1 - 10 / 35) * (i / 20), a = -Math.PI / 2 + f * TAU;
            win.push([wx(cxs + Math.cos(a) * (rr + 5)), wy(cys + Math.sin(a) * (rr + 5))]);
          }
          h.stroke(win, { key: 'ck.win', standing: 'dish', weight: 2.2, tag: false, alpha: 0.8 });
          const m = this.realMarks();
          const fr = (m.since / (35 * 60)) % 1, ha = -Math.PI / 2 + fr * TAU;
          h.stroke([[wx(cxs), wy(cys)], [wx(cxs + Math.cos(ha) * (rr - 5)), wy(cys + Math.sin(ha) * (rr - 5))]], { key: 'ck.hand', standing: 'dish', weight: 1.4, tag: false, smooth: false });
          if (m.on) h.blob(wx(cxs), wy(cys), 8 / sc, 8 / sc, { key: 'ck.on', standing: 'invented', wash: PALETTE.sage, washAlpha: 0.6, tag: false, n: 8 });
          if (wide) {
            sl(tr("the egg's clock, in real time"), cxs - rr - 12, cys - 2, { size: 12, align: 'right', k: 'ck1' });
            sl(tr('one wave every 10 to 35 minutes'), W - 10, cys + rr + 22, { size: 11.5, align: 'right', k: 'ck2' });
            sl(tr('the tail: about 19 beats a second'), W - 10, cys + rr + 38, { size: 11.5, align: 'right', k: 'ck3' });
          } else {
            const lx = cxs + rr + 12;
            sl(tr("the egg's clock, in real time"), lx, cys - 12, { size: 11.5, align: 'left', k: 'ck1' });
            sl(tr('one wave every 10 to 35 minutes'), lx, cys + 4, { size: 11, align: 'left', k: 'ck2' });
            sl(tr('the tail: about 19 beats a second'), lx, cys + 19, { size: 11, align: 'left', k: 'ck3' });
          }
        }
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const v = e.view, T = this.T;
        const hs = headState(T);
        const line = tailLine(hs.hover);
        const tailPoly = ribbon(line, 2.4);
        const rho = RHO2 + 6 * (1 - ss(T_START, T_ARREST, T));
        const s2x = Math.cos(TH2) * rho, s2y = Math.sin(TH2) * rho;
        const ca = Math.cos(TH2 + Math.PI), sa = Math.sin(TH2 + Math.PI);
        const s2poly = [[s2x + ca * 3, s2y + sa * 3], [s2x - ca * 54 - sa * 3, s2y - sa * 54 + ca * 3], [s2x - ca * 54 + sa * 3, s2y - sa * 54 - ca * 3]];
        const sc = v.scale, cxw = (sx) => v.x + (sx - v.cx) / sc, cyw = (sy) => v.y + (sy - v.cy) / sc;
        const out = [
          {
            id: 'cloud', label: tr('What is left of the cloud'), standing: 'invented',
            shape: { type: 'ring', x: 0, y: 0, r0: ZR + 26, r1: 330 },
            what: tr("The faint remains of the cloud of cells around the shell, loosened and thinned."),
            setting: tr('nobody has seen it in a woman'),
            how: tr('Whether any of the cloud is still there at the joining is not known. In the dish films the cloud had been stripped an hour after the sperm were added, so they show a bare shell. The one count held is about 16,000 cells per mature egg, counted after retrieval for IVF; its diameter has never been measured. Its size, number of cells drawn (330), density and look here are invented, and so is how faint it is; far out the cells are dotted.'),
            source: 'corpus note 29 §6, §11; corpus note 39 §6', // i18n-skip: citation
          },
          {
            id: 'corona', label: tr('The cells touching the shell (corona)'), standing: 'animal', standingWords: tr('Textbook drawing'),
            shape: { type: 'ring', x: 0, y: 0, r0: ZR + 1, r1: ZR + 22 },
            what: tr('The innermost cells of the cloud, standing against the shell and loosening from it. Fine threads from them reach through the shell toward the egg.'),
            setting: tr('textbook drawing; a scanning-electron picture of a fixed rat follicle and a light-microscope picture of a human egg with its corona; not seen in a woman'),
            how: tr('Textbooks name the innermost cells the corona radiata and show fine threads crossing the shell to the egg while it is in the follicle; whether the threads are still there after ovulation is not stated. Here the ring has lost a fifth of its cells and the rest have drifted a little outward, so the third sperm has room at the shell. The 44 cells, their size, shape and how far they have loosened are ours.'),
            source: 'corpus note 12 §2.7, §5 item 6; corpus note 39 §6', // i18n-skip: citation
          },
          {
            id: 'zona', label: tr('The shell (zona pellucida)'), standing: 'dish',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R + GAP - 1, r1: ZR + 4 },
            what: tr('The clear shell around the egg, with a faint grain of fibers across it. Over the hour it is tinted a little and its inner fibers are drawn firmer, to show that the closing changes it.'),
            setting: tr('human eggs in a dish (ICSI)'),
            how: tr('Measured in human eggs in a dish: the shell 19.5 ± 2.2 micrometers thick, range 11–25 (an abstract and a review table). The shell does change after the first sperm: a day or two later it is measurably stiffer (33 eggs, 24 women; modeled). The human shell does not visibly lift off the egg; no source gives a human measurement. Whether and how it looks different in the first hour is not known: the tint is ours. Scanning pictures of fixed shells show fine filaments and a spongy outer face; the fibers drawn are ours in number and place.'),
            source: 'corpus note 29 §4, §6; corpus note 39 §6; corpus note 12 §2.8', // i18n-skip: citation
          },
          {
            id: 'gap', label: tr('The space under the shell'), standing: 'invented',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R + 0.5, r1: EGG_R + GAP },
            what: tr('The narrow space between the egg and its shell, where the sperm lies.'),
            setting: tr('present in humans (textbook); width not known'),
            how: tr('Textbooks say the space is present and distinct at ovulation. Its width: no source gives it ("a few micrometres" is unsourced). Drawn 4 micrometers wide, our choice, and a little wider round the polar bodies. Its other name is the perivitelline space.'),
            source: 'corpus note 07 §2b; corpus note 12 §2.8', // i18n-skip: citation
          },
          {
            id: 'egg', label: tr('The egg'), standing: 'dish',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R - 7, r1: EGG_R + 1 },
            what: tr('The egg, with its own membrane. Its line is open where the membranes are becoming one.'),
            setting: tr('human eggs in a dish (ICSI)'),
            how: tr('About 106–112 micrometers across (112 falling to 106 over 17–20 hours after ICSI; 50 eggs; abstract only). All times on this page are from human eggs in a dish; in a woman nobody has seen any of it.'),
            source: 'corpus note 29 §6', // i18n-skip: citation
          },
          {
            id: 'granules', label: tr('The granules under the egg’s skin'), standing: 'specimen',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R - 6, r1: EGG_R },
            what: tr('The closing: the tiny granules under the skin move up to it and empty into the space, and the shell changes. They go out in a wave from the place the sperm touches, over about eight minutes.'),
            setting: tr('the granules: electron microscopy of fixed human eggs; the timing in humans: cited from reviews; how it looks: nobody has seen it'),
            how: tr('Fixed human eggs hold thousands of granules about 0.3 micrometers across in a layer, or up to three, just under the skin. About 300 are drawn, larger than true size so that they show; their number and clumping are ours. The slow closing is said to take "within approximately 5 to 8 min of oocyte activation" in humans, quoted from reviews. In mice the egg’s membrane sheds its sperm receptor over about 40 minutes and the shell hardens over an hour or more; no human value for either. The order and look of the emptying, and the wave, are ours. The shell does not visibly lift off; not drawn.'),
            source: 'corpus note 39 §7; corpus note 29 §4; corpus note 19 §3d, §5; corpus note 12 §2.8', // i18n-skip: citation
          },
          {
            id: 'wave', label: tr('The calcium wave'), standing: 'invented', standingWords: tr('Rhythm from a dish (cited); look made up'),
            shape: { type: 'circle', x: 0, y: 0, r: EGG_R - 7 },
            what: tr('A wave of calcium crossing the egg from the edge, higher in the middle, then again, for hours. It cannot be seen without a dye; this drawing is ours. Drag across the egg to watch one at its real speed.'),
            setting: tr('human eggs in a dish, with sperm; look nobody has seen'),
            how: tr('In human eggs in a dish one transient lasts about 120 seconds, up to 2.5 micromolar, and returns every 10–35 minutes (cited, from an abstract; 3 zona-intact and 7 zona-free eggs). Other sources say 10–30, 10–20, or 30–60 minutes. A wave starts from a point at the edge and then rises in the center, the central peak higher. How long the pulses go on: 5–6 hours (a review) or 3–4 hours; not found in any text read. Its look, color, speed, start points, exact gaps and the moment it stops are invented. A small twitch after each wave was measured only in eggs injected with a substance instead of sperm, and is too small to see: not drawn. The egg gives no light; there was never a flash.'),
            source: 'corpus note 29 §5, §12 item 5; corpus note 07 §4', // i18n-skip: citation
          },
          {
            id: 'villi', label: tr('The egg’s skin and its tiny fingers'), standing: 'specimen',
            shape: { type: 'circle', x: Math.cos(TH) * R_m(TH), y: Math.sin(TH) * R_m(TH), r: 12 },
            what: tr('The egg’s skin is covered all over with tiny finger-like microvilli; the side of the sperm head meets it among them. Where the two skins are becoming one, the line is left open.'),
            setting: tr('electron microscopy of fixed human eggs; the touch itself: nobody has seen it'),
            how: tr('In fixed human eggs the skin is evenly covered with fingers 1–3 micrometers long, also over the place where the chromosomes lie; the bare patch that textbook drawings of other animals show is not found in human eggs. Textbooks say the head fuses with "the microvilli surrounding the egg." How many there are is not given; about 140 round the edge are drawn, ours in place and lean.'),
            source: 'corpus note 39 §6; corpus note 12 §2.8', // i18n-skip: citation
          },
          {
            id: 'touch', label: tr('The touch'), standing: 'invented',
            shape: { type: 'circle', x: hs.cx, y: hs.cy, r: 5 },
            what: tr('The first sperm’s head meets the egg’s surface. The two outlines become one line; no light, nothing added.'),
            setting: tr('nobody has seen it in a woman; no human image at this scale exists'),
            how: tr('The side of the head, behind its cap, meets the egg (textbooks). How long the touch takes in a human is not known, anywhere from a second to a quarter of an hour; here it takes 8 seconds, our choice. In hamsters the head crosses the space in 1–2 seconds; in mice it takes about a quarter of an hour from entering the space to fusion. The sperm protein Izumo1 binds the egg protein Juno (mouse eggs; human proteins only in a plate test). No flash of light: that was refuted. Nothing rises to meet the head here: the small cone on the human egg is filmed only after the head is inside.'),
            source: 'corpus note 07 §2b, §4; corpus note 19 §3d, §5; corpus note 29 §4', // i18n-skip: citation
          },
          {
            id: 'tail1', label: tr('The first sperm’s tail'), standing: 'animal', standingWords: tr('Textbook length; the twenty minutes from a dish'),
            shape: { type: 'poly', pts: tailPoly },
            what: tr('The tail of the sperm that touches, lying in the space. It is not drawn going in.'),
            setting: tr('human eggs in a dish; length textbook'),
            how: tr('In human eggs in a dish the tail still appears to be present in the space for about 20 minutes after the head has joined, then disappears, at about the time the egg pushes out its second polar body (cited). Textbooks say head and tail both enter, or that the tail detaches and degenerates; light microscopy cannot tell. About 50 micrometers long (textbook). Its slight waviness and its fade are invented.'),
            source: 'corpus note 29 §4, §11; corpus note 12 §4', // i18n-skip: citation
          },
          {
            id: 'head1', label: tr('The first sperm’s head'), standing: 'animal', standingWords: tr('Textbook size; its way in has not been seen'),
            shape: { type: 'circle', x: hs.cx, y: hs.cy, r: 3 },
            what: tr('The head of the sperm that touches. Over the next 37 minutes the egg takes it in; the part inside is white paper.'),
            setting: tr('human eggs in a dish: 37 minutes, 22 eggs'),
            how: tr('Mean 37 minutes from first attaching to the head disappearing (10-second frames; 22 eggs); the same group later says about 40 (cited). The head is 4–5 micrometers long, 2–3 wide: textbook, no measured shapes. The membranes join; nothing is "penetrated." What the head does inside nobody has seen: a single uncited textbook line has a 180° turn; it is not drawn. How the merged membrane looks is ours.'),
            source: 'corpus note 29 §4; corpus note 12 §2.11, §2.12; corpus note 07 §4', // i18n-skip: citation
          },
          {
            id: 'sperm2', label: tr('The second sperm, stopped'), standing: 'animal', standingWords: tr('Stopped: seen in 3 human eggs in a dish; shape textbook'),
            shape: { type: 'poly', pts: s2poly },
            what: tr('A second sperm already in the shell. It stops within ten seconds of the first one touching, its tail still beating.'),
            setting: tr('human eggs in a dish: 3 eggs'),
            how: tr('Filmed in three human eggs (10-second frames): the next sperm in the shell stopped within one frame, its tail still beating. Why is not known. This is not the time the shell takes to change. The beat is drawn from the median 19 per second in a watery medium (human sperm in a dish): at a tenth of a second per second it can be followed, at real time or on the hours it is a blur, as it would be to the eye. Its place in the shell, angle and the way it slows are ours.'),
            source: 'corpus note 29 §4, §11; corpus note 29 §2', // i18n-skip: citation
          },
          {
            id: 'sperm3', label: tr('A third sperm, waiting'), standing: 'animal', standingWords: tr('Textbook shape; that it waits here is made up'),
            shape: { type: 'circle', x: Math.cos(TH3) * (ZR + 8), y: Math.sin(TH3) * (ZR + 8), r: 12 },
            what: tr('A third sperm, still at the outer face of the shell, as the last scene left it.'),
            setting: tr('dish film: three sperm in one run; none counted in a woman'),
            how: tr('In one human dish film the leading and the following sperm moved through the shell at a similar velocity (3 sperm). Whether a third is waiting at this moment, and where, is not known: its place is ours.'),
            source: 'corpus note 29 §3', // i18n-skip: citation
          },
          {
            id: 'pb', label: tr('The polar bodies'), standing: 'invented',
            shape: { type: 'circle', x: eggGeometry().pb1Pos[0], y: eggGeometry().pb1Pos[1], r: 8 },
            what: tr('A small cell the egg gave off before ovulation lies in the space under the shell. Later in the hour the egg gives off a second one beside it.'),
            setting: tr('textbook; seen in living human eggs in a dish, but no size is given; timing of the second: human eggs in a dish (cited)'),
            how: tr('The first polar body "lies between the zona pellucida and the cell membrane" (textbook). The dish films put the giving-off of the second at about the time the sperm’s tail is lost; in ordinary IVF it is seen about 2.5 hours after the sperm are added, after injection about 3.4. Sizes, shapes and places, and where in the hour it is drawn, are ours.'),
            source: 'corpus note 12 §2.8; corpus note 29 §4, §11; corpus note 20 §2b', // i18n-skip: citation
          },
          {
            id: 'spindle', label: tr('The spindle with the chromosomes'), standing: 'animal', standingWords: tr('Textbook drawing'),
            shape: { type: 'circle', x: SPINDLE_AT[0], y: SPINDLE_AT[1], r: 10 },
            what: tr('The egg’s last division. The chromosomes wait on a small barrel of fibers under the skin next to the first polar body; when the sperm joins, the barrel turns, one set is pushed out as the second polar body and the other stays.'),
            setting: tr('textbook drawing and fluorescence picture; the way the spindle moves is from mice; timing: human eggs in a dish (cited)'),
            how: tr('At ovulation the egg is stopped in the middle of its second division; the sperm sets it going again. Its size and the count of chromosome bars (9), the turn of the spindle and the pace are ours; the textbook drawing is not a human photograph.'),
            source: 'corpus note 12 §2.8, §2.11; corpus note 29 §4', // i18n-skip: citation
          },
          {
            id: 'clock', label: tr('The two clocks'), standing: 'invented', standingWords: tr('The reading is real; the dial and marks are ours'),
            shape: { type: 'rect', x0: cxw(e.width - 270), y0: cyw(e.free.y0), x1: cxw(e.width - 4), y1: cyw(e.free.y0 + 135) },
            what: tr("The egg's own clock, always in real time, whatever the picture does. One turn is 35 minutes; the thick arc is 10 to 35. It lights while a wave would really be going on."),
            setting: tr('tail: human sperm in a dish; wave rhythm: human eggs in a dish (cited)'),
            how: tr('The tail beats about 19 times a second (median, watery medium). The egg’s wave returns every 10–35 minutes (cited). The beat is about 11,000 to 40,000 times faster: that is our own arithmetic, not a measurement. No single speed shows both. The times at which the clock marks a wave are our schedule within 10–35 minutes.'),
            source: 'corpus note 29 §2, §5; the comparison is our own arithmetic', // i18n-skip: citation
          },
        ];
        return out;
      },

      state() {
        const o = grab(this, ['T', 'nDemo']);
        if (this.demo) { o.dmA = this.demo.ang; o.dmT = this.demo.tau; }
        return o;
      },
      restore(s) {
        put(this, s, { T: [T_START, 1e9], nDemo: [0, 1e6] });
        this.demo = Number.isFinite(s.dmA) && Number.isFinite(s.dmT) ? { ang: s.dmA, tau: Math.max(0, Math.min(WAVE_S, s.dmT)) } : null;
      },

      describe(e) {
        const T = this.T;
        const speed = e.clock.rate !== 1 ? ' ' + tr('The clock is set to {label}: {sentence}', { label: midSentence(e.clock.label), sentence: midSentence(e.clock.sentence) }) : '';
        let s;
        if (this.demo) s = tr('One calcium wave is crossing the egg at its real speed, about two minutes, drawn in our own color because it cannot be seen without a dye. Time in the picture waits.');
        else if (T < T_TOUCH) s = tr("One sperm lies in the narrow space under the egg's shell, side by side with the egg's surface and its tiny fingers; its outline and the egg's are becoming one dotted line. Another sperm, deeper in the shell, slows to a stop with its tail still beating. A small clock in the corner counts real time.");
        else if (T < T_JOIN) s = tr("The sperm's head is being taken into the egg over about 37 minutes, as seen in human eggs in a dish. Its tail lies outside, in the space under the shell. A calcium wave, our drawing, crosses the egg now and then, and small granules under the egg's surface empty out. The part of the head inside is white paper: nobody has seen it.");
        else if (T < T_TAIL) s = tr("The head is inside; the tail still lies in the space under the shell, and will fade from view over the next twenty minutes. The egg pulses with calcium waves at slow, uneven intervals. The corner clock keeps real time.");
        else s = tr("The egg is closed to the others and keeps its slow pulse: a wave about every 10 to 35 minutes, fading over hours. The first sperm's tail is no longer in view. Nobody has seen any of this in a woman.");
        return s + speed;
      },

      done(e) {
        return (this.T >= T_TAIL && e.t >= 20) || e.t >= 120;
      },

      actions() {
        return [{ id: 'wave', label: tr('Show one wave'), pressed: !!this.demo, disabled: this.T < T_TOUCH }];
      },
      onAction(id) {
        if (id !== 'wave' || this.T < T_TOUCH) return;
        this.nDemo = (this.nDemo ?? 0) + 1;
        this.demo = { ang: -0.6 + 2.1 * this.nDemo, tau: 0 };
      },

      // "Show me one wave": a drag that starts on the egg plays one wave at its real speed
      onDrag(p) {
        if (p.phase !== 'start') return;
        if (this.T < T_TOUCH) return;
        if (Math.hypot(p.x, p.y) > ZR + 20) return;
        this.demo = { ang: Math.atan2(p.y, p.x), tau: 0 };
      },
    };
  },
};
