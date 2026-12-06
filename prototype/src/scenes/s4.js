// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S4 - A few arrive (sheet beats 6 and 7). Begins as S3's middle rung leaves
// it: the egg in its cloud, in the tube, same framing. A few sperm (six
// drawn, never ten, never a swarm) come through the water; some pass by, three
// work through the cloud and reach the shell. Nothing is decided by the
// viewer: the sperm look alike, none is marked, nothing the hand does moves
// them. The hand can stir the specks (as in S3) and hold anything to ask how
// we know.
//
// World units are micrometres. Figures and their sources (setting):
//   sperm head 4-5 x 2-3 um, tail ~50 um (textbook, no morphometry)   sheet beat 6; note 12 s2.11
//   swimming speed 49 +- 19 um/s (human, dish, 12 cells)              sheet beat 6; note 19 s3a (GON21)
//   beat 19 Hz median, watery medium (human, dish)                    sheet s2; note 29 s2
//   at the egg in the mouse ~1 sperm per egg (0.58 +- 0.15)          sheet beat 6; note 19 s3c (CHU17)
//   ~1 in 10 motile sperm respond to the cloud's signals (human, dish) sheet beat 6; note 19 s3b
//   egg 106-112 um, zona 19.5 um, 135-180 um across (human, dish)     sheet beat 5 (via figures.js)
//   (no scale bar at the cloud rung: the cloud is unmeasured)
//
// THE EGG ITSELF and the cloud round it are drawn by figures-egg.js (its header holds the drawing sheet: every
// structure, size, setting and locator), the same egg and the same cloud (same seed) as S3. What this scene sets for its
// moment: spindle in metaphase II, first polar body, cortical granules all in place (none released), the whole
// corona; the cloud loosens and the corona's cells spread over the first 100 world seconds (the sheet: the cloud
// "expands several-fold over hours"; the amount drawn is invented); the cell-processes through the shell are drawn
// shorter (0.55 -> 0.40; the sources say they are withdrawn "until just before ovulation", what is left in the
// tube is not stated). The sperm's head (acrosome, nucleus, midpiece) is figures-egg-meeting.js; its sheet is there.
//   acrosome intact at the shell: the textbooks' order (reaction after binding: LAR, SAD, CAR, MOO, WEB; note 12 s3
//     row 19); contested: in mice most fertilisers began before the shell (JIN), in human IVF in the cloud (YAN22)

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, hashStr, makeRng } from '../draw/rng.js';
import {
  EGG_R, ZONA_T, PERIVITELLINE_GAP, CLOUD_R, SPERM_HEAD_L, SPERM_TAIL_L, SPERM_BEAT_HZ,
} from './figures.js';
import { drawEggComplex, eggGeometry } from './figures-egg.js';
import { drawSpermAtEgg, spermParts } from './figures-egg-meeting.js';

const V_WATER = 49; // um/s, human sperm in a dish (GON21)
const V_CLOUD = 4; // um/s INVENTED: slowed so that the passage can be watched
const CE = CLOUD_R * 1.1; // the cloud's soft edge (invented size)
const GAP = PERIVITELLINE_GAP; // the invented gap under the shell, drawn from here on (as S5 and S6 draw it)
const ZR = EGG_R + GAP + ZONA_T; // outer face of the shell with that gap (78.5 um)
const R_STOP = ZR + SPERM_HEAD_L / 2; // head centre when its front touches the shell
const D0 = 1400; // um INVENTED: where the drawn sperm come in from
const LOOSEN_END = 0.55; // INVENTED: how far the cloud and corona have loosened when the sperm are at the shell (S5 draws the same)
const LOOSEN_T = 100; // world seconds over which it loosens
const PROC0 = 0.55, PROC1 = 0.4; // transzonal processes: S3's value, and S5's (INVENTED)

// ---- the tube (invented; copied from S3 so the framing is the same) -------
const cl = (x) => [x, 650 * Math.sin(x / 4000) + 220 * Math.sin(x / 1500)];
const hU = (x) => 860 + 120 * Math.sin(x / 520 + 0.7) + 60 * Math.sin(x / 230 + 2);
const hL = (x) => 860 + 120 * Math.sin(x / 470 + 2.1) + 60 * Math.sin(x / 260 + 0.4);
function tubeGeometry() {
  const up = { inner: [], outer: [] }, lo = { inner: [], outer: [] };
  for (let x = -9000; x <= 9000; x += 150) {
    const [cx, cy] = cl(x);
    const [, y2] = cl(x + 5);
    const m = (y2 - cy) / 5, k = Math.hypot(1, m);
    const nx = -m / k, ny = 1 / k;
    up.inner.push([cx - nx * hU(x), cy - ny * hU(x)]);
    up.outer.push([cx - nx * (hU(x) + 330), cy - ny * (hU(x) + 330)]);
    lo.inner.push([cx + nx * hL(x), cy + ny * hL(x)]);
    lo.outer.push([cx + nx * (hL(x) + 330), cy + ny * (hL(x) + 330)]);
  }
  const rev = (a) => a.slice().reverse();
  const crest = (edge, f, x0, x1, ph) =>
    edge.filter((_, i) => { const x = -9000 + i * 150; return x >= x0 && x <= x1; })
      .map((p, i) => [p[0], p[1] + f * (120 + 40 * Math.sin(i / 3 + ph))]);
  return {
    upperWall: up.inner.concat(rev(up.outer)),
    lowerWall: lo.inner.concat(rev(lo.outer)),
    lumen: up.inner.concat(rev(lo.inner)),
    upperEdge: up.inner,
    lowerEdge: lo.inner,
    crests: [
      crest(up.inner, +1, -5600, -900, 0.3), crest(up.inner, +1, 400, 5200, 1.9),
      crest(lo.inner, -1, -4300, 700, 1.1), crest(lo.inner, -1, 1600, 6200, 2.6),
    ],
  };
}
const TUBE = tubeGeometry();
const FLECK_LEVELS = [90, 360, 1440];

// ---- the sperm: who comes, when, from where (all INVENTED) ---------------
// fate 'arrive': water, then the cloud, then the shell. fate 'pass': straight
// past the cloud and on. te = world second at which it enters at D0 (negative:
// already on its way when the scene begins).
// Three arrive, and they come to rest at the top of the shell, where S5 begins: the leader straight above
// the egg, the two that follow 0.28 rad to its right and 0.25 rad to its left (S5 draws the same three).
// `phi` is the slant of each head to the radius at rest (S5's `phi`).
const GEO = eggGeometry({}); // the egg's anchor points in um (polar body, spindle)
const TOP = -Math.PI / 2;
const SPERM = [
  { id: 'a0', fate: 'arrive', a: TOP, phi: 0.35, te: -18, w1: 0.10, l1: 310, p1: 0.4, w2: 0.05, p2: 1.1, ph: 0.0 },
  { id: 'a1', fate: 'arrive', a: TOP + 0.28, phi: 0.25, te: -2, w1: 0.12, l1: 270, p1: 2.0, w2: 0.06, p2: 3.0, ph: 0.37 },
  { id: 'a2', fate: 'arrive', a: TOP - 0.25, phi: -0.3, te: 22, w1: 0.09, l1: 340, p1: 4.1, w2: 0.05, p2: 5.0, ph: 0.71 },
  { id: 'a3', fate: 'pass', a: 5.35, b: -380, te: 70, w1: 0.03, l1: 160, p1: 1.3, ph: 0.19 },
  { id: 'p0', fate: 'pass', a: 4.9, b: 340, te: -20, w1: 0.03, l1: 150, p1: 0.9, ph: 0.55 },
  { id: 'p1', fate: 'pass', a: 1.4, b: 470, te: 28, w1: 0.03, l1: 170, p1: 3.7, ph: 0.88 },
];
const T_A = (D0 - CE) / V_WATER;
const T_B = (CE - R_STOP) / V_CLOUD;

/** position and heading of sperm sp, tau world seconds after it entered; null = not on the stage */
function spermAt(sp, tau) {
  if (tau < 0) return null;
  if (sp.fate === 'pass') {
    const L = 2 * D0 * 0.95;
    if (tau * V_WATER > L) return null;
    const dir = sp.a + Math.PI / 2; // direction of travel
    const at = (u) => {
      const along = -D0 * 0.95 + V_WATER * u;
      const side = sp.b + sp.w1 * 60 * Math.sin(u / 2.2 + sp.p1);
      return [Math.cos(sp.a) * side + Math.cos(dir) * along, Math.sin(sp.a) * side + Math.sin(dir) * along];
    };
    const [x, y] = at(tau), [x2, y2] = at(tau + 0.1);
    return { x, y, ang: Math.atan2(y2 - y, x2 - x), r: Math.hypot(x, y), arrived: false };
  }
  const rOf = (u) => (u < T_A ? D0 - V_WATER * u : u < T_A + T_B ? CE - V_CLOUD * (u - T_A) : R_STOP);
  const thOf = (u) => {
    const r = rOf(u);
    const wa = sp.w1 * Math.sin(r / sp.l1 + sp.p1) * smoothstep(R_STOP + 8, 520, r);
    const wb = sp.w2 * Math.sin(r / 16 + sp.p2) * smoothstep(R_STOP + 6, 70, r) * (1 - smoothstep(CE - 20, CE + 40, r));
    return sp.a + wa + wb;
  };
  const xy = (u) => { const r = rOf(u), th = thOf(u); return [Math.cos(th) * r, Math.sin(th) * r]; };
  const [x, y] = xy(tau);
  const arrived = tau >= T_A + T_B;
  let ang;
  if (arrived) ang = thOf(tau) + Math.PI - sp.phi; // head slanted as S5 draws it
  else {
    const [x2, y2] = xy(tau + 0.15);
    ang = Math.atan2(y2 - y, x2 - x);
  }
  return { x, y, ang, r: rOf(tau), arrived };
}

// ---- the scene -----------------------------------------------------------
export default {
  id: 's4',
  title: 'A few arrive',
  blurb: 'A few sperm come through the cloud to the shell.',
  built: true,
  hint: 'A few sperm come toward the egg. Hold one to ask how we know.',
  // the first frame is S3's middle rung (the egg in its cloud); after a moment the camera goes in among the cells with the leading sperm
  opening: { rung: 'cells', at: 2.5 },
  thresholdText: 'Three have reached the shell. Go closer?',

  clocks: [
    { id: 'beat', label: "A tail's beat", rate: 0.05, sentence: "One second here is a twentieth of a second there: a tail's beat can be followed." },
    { id: 'real', label: 'As it happens', rate: 1, sentence: 'One second here is one second there for the swimming in the water.' },
    { id: 'hours', label: 'The hours', rate: 100, sentence: 'One second here is about a minute and a half there: sperm trickle in over hours.' },
  ],
  defaultClock: 'real',

  rungs: [
    { id: 'approach', label: 'The approach', x: 0, y: 0, span: 3600, spanUm: null },
    { id: 'cloud', label: 'The cloud', x: 0, y: 0, span: 1500, spanUm: null },
    { id: 'cells', label: 'Among the cells', x: 0, y: 0, span: 400, follow: 1, spanUm: null },
    { id: 'shell', label: 'The shell', x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.4.few-at-the-egg', at: 20 },
    { id: 'fact.4.egg-not-passive', at: 45 },
    { id: 'fact.4.not-the-best', at: 75 },
  ],

  hard: ['hard.con.struggle', 'hard.con.gelatin'],

  invented: [
    'how many sperm are drawn (six), when each comes, from where, and by which path; that three pass by and three reach the shell, and where on the shell (the top, so that the next scene can begin from the same three)',
    'the speed through the cloud (4 um/s; nothing is timed for the cloud in a body) and the cloud: its size, cells, gel and edge',
    'the sperm\'s windings, in the water and between the cells (straight over seconds is measured, the turns are drawn by us)',
    'how many sperm are at the shell together, and where each rests',
    'the tail beat drawn at 5 beats a second at "As it happens" (measured: 19 a second; at 19 it would only flicker); at "A tail\'s beat" it is 19 x 0.05',
    'the head drawn face-on and not rolling: the turning (5-8 a second) is not drawn because its direction is contested',
    'the specks: where they are and that they drift without a net direction; the fluid does not move the sperm here',
    'the tube (shape, folds, wall) and all colours; the dotted tracks behind the sperm',
    'the speed of "The hours" (x100; a trickle over hours needs x100 or more to be seen)',
    'the cloud\'s cells (330 of 11-21 um) and gel, and how far they loosen while the sperm come (to 0.55 of the way, over the first 100 seconds); the corona\'s 44 cells of about 15 x 8 um; how far the cells\' processes through the shell still reach (0.55 shortening to 0.4)',
    'the egg: the width of the space under the shell (4 um), the first polar body (size 5 um, place), the spindle (14 x 7 um, nine chromosomes), the shell\'s threads (where each runs), the egg\'s microvilli, small packets and grain (number, spacing, lean; 300 packets drawn)',
    'the sperm\'s cap: its share of the head (58 %, between the textbooks\' half and two thirds) and the dots in it; that it is still closed at the shell (the textbooks\' order, contested); the neck and the midpiece (5 um, a helix of slanted strokes)',
  ],

  create(env) {
    return {
      t: 0, // world seconds
      life: 0, // wall seconds, for ambient things
      beatPh: 0, // tail phase, cycles
      seed: env.seed >>> 0,
      stirs: [],

      update(dt, e) {
        this.t += dt * e.clock.rate;
        this.life += dt;
        const hz = e.clock.rate <= 0.1 ? SPERM_BEAT_HZ * e.clock.rate : 5;
        this.beatPh += dt * hz;
        // the camera's aim moves smoothly (a function of the steps taken, so a seek gives the same picture)
        const [ax, ay] = this._aim();
        if (this.fx === undefined) { this.fx = ax; this.fy = ay; }
        const k = Math.min(1, dt * 1.2);
        this.fx += (ax - this.fx) * k; this.fy += (ay - this.fy) * k;
        for (const s of this.stirs) s.age += dt;
        this.stirs = this.stirs.filter((s) => s.age < 6);
      },

      // the camera follows the sperm that is furthest on its way (halfway to the egg, so the egg stays in view)
      focus() {
        const [ax, ay] = this._aim();
        return { x: this.fx ?? ax, y: this.fy ?? ay };
      },
      _aim() {
        let best = null;
        for (const { sp, p } of this.places()) {
          if (sp.fate !== 'arrive') continue;
          if (!best || p.r < best.p.r || (p.arrived && !best.p.arrived)) best = { sp, p };
        }
        return best ? [best.p.x * 0.5, best.p.y * 0.5] : [0, 0];
      },

      stirAt(x, y) {
        let dx = 0, dy = 0;
        for (const s of this.stirs) {
          const d2 = ((x - s.x) ** 2 + (y - s.y) ** 2) / (s.r * s.r);
          if (d2 > 9) continue;
          const f = Math.exp(-d2) * Math.max(0, 1 - s.age / 6);
          dx += s.vx * f; dy += s.vy * f;
        }
        return [dx, dy];
      },

      places() {
        const out = [];
        for (const sp of SPERM) {
          const p = spermAt(sp, this.t - sp.te);
          if (p) out.push({ sp, p });
        }
        return out;
      },
      arrivedCount() {
        let n = 0;
        for (const sp of SPERM) if (sp.fate === 'arrive' && this.t - sp.te >= T_A + T_B) n++;
        return n;
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = Math.max(v.scale, 1e-3);
        const span = v.span;
        const farness = smoothstep(2200, 3400, span);
        const nearness = 1 - smoothstep(250, 400, span);

        // the tube (as in S3)
        h.wash(TUBE.lumen, { key: 'lumen', color: PALETTE.blush, washAlpha: 0.16, layers: 2, edge: false });
        if (span > 1400) {
          h.wash(TUBE.upperWall, { key: 'uw', color: PALETTE.rose, washAlpha: 0.26 });
          h.wash(TUBE.lowerWall, { key: 'lw', color: PALETTE.rose, washAlpha: 0.26 });
          h.stroke(TUBE.upperEdge, { key: 'ue', standing: 'invented' });
          h.stroke(TUBE.lowerEdge, { key: 'le', standing: 'invented' });
          TUBE.crests.forEach((c, i) => h.stroke(c, { key: 'cr' + i, standing: 'invented', alpha: 0.75 }));
        }

        this.drawFlecks(g, e);

        // cloud, then egg
        const ramp = smoothstep(0, LOOSEN_T, this.t);
        drawEggComplex(e, {
          x: 0, y: 0, seed: this.seed, life: this.life, stirAt: (x, y) => this.stirAt(x, y), key: 's4',
          tag: nearness > 0.5, spindle: true, pb1: true, granules: 1, release: 0, corona: 1, organelles: 0,
          loosen: LOOSEN_END * ramp, processes: PROC0 + (PROC1 - PROC0) * ramp,
        });

        // dotted tracks (invented paths), then the sperm
        const list = this.places();
        if (span > 700) {
          for (const { sp } of list) {
            const tau = this.t - sp.te;
            const pts = [];
            for (let k = 0; k <= 14; k++) {
              const q = spermAt(sp, tau - k * 0.45 * (sp.fate === 'arrive' && tau > T_A ? 0.12 : 1) - 0.3);
              if (q) pts.push([q.x, q.y]);
            }
            if (pts.length > 3) h.stroke(pts, { key: 'trk' + sp.id, standing: 'invented', alpha: 0.5 });
          }
        }
        for (const { sp, p } of list) {
          // a pale clearing under each sperm so that the pencil reads against the cells (invented)
          if (span < 2300) {
            const ca = Math.cos(p.ang), sa = Math.sin(p.ang), w = 6;
            const cap = [];
            const at = (u, vv) => [p.x + ca * u - sa * vv, p.y + sa * u + ca * vv];
            for (let k = 0; k <= 6; k++) cap.push(at(7 - (k / 6) * (SPERM_TAIL_L + 12), -w));
            cap.push(at(-(SPERM_TAIL_L + 12) - 4, 0));
            for (let k = 6; k >= 0; k--) cap.push(at(7 - (k / 6) * (SPERM_TAIL_L + 12), w));
            cap.push(at(11, 0));
            h.wash(cap, { key: 'clr' + sp.id, color: '#fbf5e6', washAlpha: 0.45, layers: 2, edge: false });
          }
          drawSpermAtEgg(e, {
            color: PALETTE.rose, acro: 0,
            x: p.x, y: p.y, angle: p.ang, phase: this.beatPh * 1 + sp.ph, key: 'sp' + sp.id,
          });
        }

        // a few words, only where they help
        const lab = (t, x, y, a, o = {}) => a > 0.05 && h.label(t, x, y, { alpha: a, ...o, key: 'lab' + t });
        lab('the egg, in its cloud', 0, CLOUD_R * 1.5 + 120, farness, { size: 13, align: 'center' });
        const midness = smoothstep(500, 1100, span) * (1 - smoothstep(2200, 3200, span));
        lab('the cloud: size not known', 0, CLOUD_R * 1.4 + 18, midness, { size: 13, align: 'center' });
        lab('the shell (zona)', -ZR - 12 / sc, 6 / sc, nearness > 0.5 ? nearness : 0, { size: 12, align: 'right' });
        lab('the egg', 0, 4 / sc, nearness > 0.5 ? nearness : 0, { size: 13, align: 'center' });
        if (nearness > 0.5) {
          const pb = GEO.pb1Pos, sp = GEO.spindleSite, a = nearness;
          const ld = (p, q, key) => h.stroke([p, q], { key, standing: 'animal', tag: false, weight: 0.7, alpha: 0.8 * a, smooth: false });
          const wide = e.width >= 700; // on a phone the side words would run off the edge: the cards hold them
          if (wide) { ld([-96, 76], [pb[0] - 5, pb[1] + 3], 'ldp'); lab('first polar body', -98, 80, a, { size: 11, align: 'right' }); }
          ld([-6, 24], [sp[0] + 7, sp[1] - 3], 'lds');
          lab('the egg’s spindle', -4, 28, a, { size: 11, align: 'left' });
          if (wide) { ld([ZR * 0.7, -ZR * 0.56], [ZR + 16, -ZR * 0.8], 'ldc'); lab('corona: cells touching the shell', ZR + 18, -ZR * 0.8 + 3, a, { size: 11, align: 'left' }); }
        }
      },

      drawFlecks(g, e) {
        const v = e.view, sc = v.scale;
        const halfW = e.width / 2 / sc + 80, halfH = e.height / 2 / sc + 80;
        g.save();
        g.fillStyle = PALETTE.graphite;
        const L = this.life;
        FLECK_LEVELS.forEach((c, lv) => {
          const n = v.span / c;
          const w = smoothstep(1.4, 3, n) * (1 - smoothstep(9, 20, n));
          if (w < 0.03) return;
          const i0 = Math.floor((v.x - halfW) / c) - 1, i1 = Math.ceil((v.x + halfW) / c) + 1;
          const j0 = Math.floor((v.y - halfH) / c) - 1, j1 = Math.ceil((v.y + halfH) / c) + 1;
          const pts = [[], []];
          for (let i = i0; i <= i1; i++) {
            for (let j = j0; j <= j1; j++) {
              const hh = hashStr(lv + ':' + i + ':' + j + ':' + e.seed);
              for (let q = 0; q < 2; q++) {
                const s1 = ((hh >>> (q * 8)) & 255) / 255, s2 = ((hh >>> (q * 8 + 3)) & 255) / 255, s3 = ((hh >>> (q * 5 + 11)) & 255) / 255, s4 = ((hh >>> (q * 7 + 1)) & 255) / 255;
                const wx = 0.03 + s3 * 0.05, wy = 0.03 + s4 * 0.05;
                let x = (i + s1) * c + 0.12 * c * Math.sin(L * wx + s2 * 6.28);
                let y = (j + s2) * c + 0.12 * c * Math.cos(L * wy + s1 * 6.28);
                const [sx, sy] = this.stirAt(x, y);
                x += sx; y += sy;
                pts[q].push(x, y);
              }
            }
          }
          const r = (1.15 + lv * 0.2) / sc;
          pts.forEach((arr, q) => {
            g.globalAlpha = w * (q ? 0.55 : 0.8);
            g.beginPath();
            for (let k = 0; k < arr.length; k += 2) { g.moveTo(arr[k] + r, arr[k + 1]); g.arc(arr[k], arr[k + 1], r, 0, 6.2832); }
            g.fill();
          });
        });
        g.restore();
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const els = [
          {
            id: 'tube', label: "The tube's wall and folds", standing: 'invented',
            shape: { type: 'poly', polys: [TUBE.upperWall, TUBE.lowerWall] },
            what: 'The wall and folds of the tube, as in the last scene.',
            setting: 'nothing here is measured',
            how: "Nothing of the inside of a woman's tube has been drawn from measurement: height, folds, wall and its movement are invented.",
            source: 'our own drawing; no source',
          },
          {
            id: 'fluid', label: 'The fluid, and the specks in it', standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: 900 },
            what: 'The fluid in the tube and the specks in it. Stirring it does not move the sperm.',
            setting: 'no measurement in a woman',
            how: "Which way the fluid runs in a woman's tube is not known. In the one living mouse tube filmed it ran towards the ovary; that sperm swim with or against it is contested. The specks drift with no net direction on purpose.",
            source: 'corpus note 22 §5c, §6',
          },
          {
            id: 'cloud', label: 'The cloud of cells', standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: CLOUD_R * 1.1 },
            what: 'The cloud of cumulus cells in its sticky gel, and what sits inside it. A sperm works its way between the cells.',
            setting: 'its size and inside are invented; the signals are from human cells in a dish',
            how: "In a dish, about one in ten moving sperm turns toward substances from the cloud (progesterone at 1-100 picomolar, CCL20, DEFB119). Whether this guides them in a woman has not been seen. The gel is viscoelastic and resists stirring; how a sperm passes it, and how long it takes, nobody has timed in a body. The sperm's pace through it here is invented. The cloud swells to several times its size over the hours after the egg leaves the ovary (textbooks) and still clings to the egg at the stage of the two pronuclei (a dish study); it is drawn loosening slowly while the sperm come, by an amount that is made up.",
            source: 'corpus note 19 §3b, §4b; corpus note 12 §2.10, §3 row 18; corpus note 39 §6',
          },
          {
            id: 'zona', label: 'The shell (zona pellucida)', standing: 'dish',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R - 4, r1: ZR + 4 },
            what: 'The clear shell around the egg. The heads that touch it are resting on its outside.',
            setting: 'human eggs in a dish (ICSI)',
            how: 'Measured in human eggs in a dish: egg with shell 135-180 micrometres across, shell 19.5 ± 2.2 micrometres thick. In a dish several heads bind to it; in a woman\'s tube no count of heads at the shell has been found, so how many touch it at once here is invented. Its fine radial threads are drawn in pencil after textbook and electron-microscope pictures of preserved shells; where each thread runs is made up.',
            source: 'corpus note 29 §3, §6; corpus note 12 §2.9',
          },
          {
            id: 'egg', label: 'The egg', standing: 'dish',
            shape: { type: 'circle', x: 0, y: 0, r: EGG_R },
            what: 'The egg itself, inside its shell. It does not turn here.',
            setting: 'human eggs in a dish (ICSI)',
            how: 'About 106-112 micrometres across in human eggs in a dish. The egg turning under its sperm was filmed in a dish with the cloud removed; in the body the cloud probably prevents it, and few sperm touch at once. Nothing is drawn turning.',
            source: 'corpus note 29 §6; corpus note 07 rotation verdict',
          },
          {
            id: 'corona', label: 'The corona: the cells next to the shell', standing: 'animal', standingWords: 'Textbook drawing and animal eggs; number and size are ours',
            shape: { type: 'ring', x: 0, y: 0, r0: ZR, r1: ZR + 24 },
            what: 'The innermost cells of the cloud, set like a fringe round the shell. Sperm slip between them to reach the shell.',
            setting: 'textbook and electron microscopy of animal eggs (rat); no human count',
            how: 'The textbooks describe an inner layer of cloud cells set radially round the shell, the corona. No source gives its thickness in micrometres; 44 cells of about 15 by 8 micrometres are drawn, drifting a little further out as the cloud loosens. Their thin processes through the shell, seen on preserved eggs, are drawn: they are withdrawn before the egg leaves the ovary, and what is left in the tube is not stated, so they grow shorter here.',
            source: 'corpus note 12 §2.10; corpus note 39 §6',
          },
          {
            id: 'skin', label: 'The egg’s own skin and its fine fingers', standing: 'specimen',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R - 0.5, r1: EGG_R + 3.2 },
            what: 'The egg’s own membrane, with short finger-like microvilli all over it.',
            setting: 'electron microscopy of preserved human eggs',
            how: 'Preserved human eggs show microvilli 1 to 3 micrometres long, evenly over the whole skin. How many, how they lean and how far apart is made up here, and living eggs may differ from preserved ones.',
            source: 'corpus note 39 §6',
          },
          {
            id: 'granules', label: 'Packets under the skin (cortical granules)', standing: 'specimen',
            shape: { type: 'ring', x: 0, y: 0, r0: EGG_R - 6, r1: EGG_R - 0.5 },
            what: 'Tiny packets just under the egg’s skin. After a sperm has joined, they empty into the space and change the shell.',
            setting: 'electron microscopy of preserved human eggs',
            how: 'In preserved human eggs the packets are about 0.3 micrometres across and lie in one to three layers below the skin. Thousands are there; 300 are drawn, and where they bunch is made up.',
            source: 'corpus note 39 §6',
          },
          {
            id: 'spindle', label: 'The egg’s spindle', standing: 'animal', standingWords: 'Textbook drawing; its size and chromosome count are ours',
            shape: { type: 'circle', x: GEO.spindleSite[0], y: GEO.spindleSite[1], r: 10 },
            what: 'The thread-like spindle that holds the egg’s chromosomes at the edge, under the first polar body. The egg waits at this stage for a sperm.',
            setting: 'textbook drawing (one textbook shows a fluorescence picture); the drawing is ours',
            how: 'The egg is stopped part-way through its second division, with its chromosomes lined up on a spindle near the skin. The spindle drawn is 14 by 7 micrometres with nine chromosomes: both are made up.',
            source: 'corpus note 12 §2.8; corpus note 39 §6',
          },
          {
            id: 'pb1', label: 'The first polar body', standing: 'invented',
            shape: { type: 'circle', x: GEO.pb1Pos[0], y: GEO.pb1Pos[1], r: 7 },
            what: 'A very small cell, given off by the egg earlier and left in the space under the shell.',
            setting: 'textbook that it is there; its size and place are made up',
            how: 'Every textbook puts the first polar body in the space under the shell at ovulation. No figure gives its size: 5 micrometres across is made up, as is the dip it makes in the shell.',
            source: 'corpus note 12 §2.8',
          },
        ];
        for (const { sp, p } of this.places()) {
          els.push({
            id: 'sperm-' + sp.id, label: 'A sperm', standing: 'animal', standingWords: 'Textbook shape, measured beat',
            shape: { type: 'circle', x: p.x - Math.cos(p.ang) * 18, y: p.y - Math.sin(p.ang) * 18, r: 26 },
            what: 'One sperm: a head 4-5 micrometres long, a tail about 50. Here it swims almost straight. All the sperm drawn are alike; none is the one.',
            setting: 'human sperm in a dish; textbook sizes; the number and paths are ours',
            how: 'Swimming speed 49 ± 19 micrometres a second and a tail beat of about 19 a second were measured in human sperm in a dish; head and tail lengths are textbook values without measured shapes. How many reach the egg in a woman is not known; in mice about one sperm per egg is found at the site (0.58 ± 0.15, 8 hours after mating). Six are drawn here: the number, the spacing and the paths are invented. Which sperm gets in is not decided by being first, strongest or best. Over the front of each head lies the cap (acrosome) full of enzymes, still closed here; textbooks have it open after the sperm binds the shell, though in mice most began to open before it, and in human dish fertilisation the opening starts in the cloud. Its share of the head (58 %) is made up between the textbooks\' half and two thirds.',
            source: 'corpus note 19 §3a, §3c; corpus note 12 §2.11, §3 row 19; corpus note 29 §2, §7; corpus note 07 §2b',
          });
        }
        return els;
      },

      state() { return { wt: this.t, ...grab(this, ['beatPh', 'fx', 'fy']) }; }, // 't' is the address's own key: the world seconds are 'wt'
      restore(s) {
        put(this, { t: s.wt }, { t: [0, 1e9] });
        put(this, s, { beatPh: [0, 1e9], fx: [-1e6, 1e6], fy: [-1e6, 1e6] });
        this.stirs = [];
      },

      describe(e) {
        const n = this.arrivedCount();
        const r = e.view.rungIndex;
        const where = ['At a wide view, the tube runs across the paper, with the egg in its cloud at the middle.', 'The egg sits in its soft cloud of cells, with specks drifting in the water.', 'Closer, the cells of the cloud lie round the egg like soft pebbles.', 'Close up, the egg and its clear shell fill the view, with the cloud cells pressing round it.'][r];
        const what = n === 0
          ? 'A few sperm, six in all, swim in through the water, almost straight. Three will pass the cloud by; the others turn toward it and work their way between its cells.'
          : n === 1
            ? 'One sperm has reached the shell and rests with its head against it, near the top, tail still beating. Others are still coming through the cloud.'
            : n === 2
              ? 'Two sperm rest with their heads against the shell. A third is still coming through the cloud.'
              : 'Three sperm rest with their heads against the shell, close together. How many do so at once in a woman is not known.';
        return where + ' ' + what;
      },

      done(e) {
        return this.arrivedCount() >= 3;
      },

      onDrag(p) {
        if (p.phase === 'start' || p.phase === 'end') return;
        const cap = 90;
        let vx = p.dx * 1.6, vy = p.dy * 1.6;
        const m = Math.hypot(vx, vy);
        if (m > cap) { vx = (vx / m) * cap; vy = (vy / m) * cap; }
        if (m < 0.01) return;
        this.stirs.push({ x: p.x, y: p.y, vx, vy, r: 40 / Math.max(p.scale, 1e-3) + 40, age: 0 });
        if (this.stirs.length > 40) this.stirs.shift();
      },
    };
  },
};
