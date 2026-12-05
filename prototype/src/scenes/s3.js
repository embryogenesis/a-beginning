// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S3 - The egg's own way (sheet beat 5). Also the resting place of the whole
// chapter ("S0 at rest"): the egg in its cloud, in the tube, carried slowly.
// This is the REFERENCE SCENE: read it before writing another.
//
// World units are micrometres, so a measured size can be drawn at its true
// size and the near rung can show a scale bar. Where the docs give no size
// (the cloud, the tube's inside) the size here is INVENTED, drawn in the
// invented hand, listed in `invented`, and no scale bar is shown at that rung.
//
// Sources for every drawn figure (setting in brackets):
//   egg (ooplasm) about 110 um .. 106-112 (human, dish)   sheet beat 5, note 29 s6
//   zona 19.5 um thick; egg with zona 135-180 um (human, dish)  sheet beat 5
//   drawn here: ooplasm radius 55 um, zona 19.5 um => outer diameter 149 um,
//   inside the measured 135-180 range
//   lap: 13.8 um/s (7.0-18.4), a few minutes per lap (mouse, in vivo)  note 22
//   lap circumference 1.7-2.5 mm (note 22's arithmetic): drawn 2.07 mm
//   cloud cells ~16,000 per mature egg (IVF retrieval) - only in the card

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, hashStr, makeRng } from '../draw/rng.js';
import { EGG_R, ZONA_R, CLOUD_R, drawEgg, drawCloud, makeCloudCells } from './figures.js';

const LAP_R = 330; // um (invented geometry inside the mouse's measured lap length)
const LAP_SPEED = 13.8; // um/s, mouse
const LAP_PERIOD = (2 * Math.PI * LAP_R) / LAP_SPEED; // about 150 s

// ---- the tube (all invented) --------------------------------------------
const cl = (x) => [x, 650 * Math.sin(x / 4000) + 220 * Math.sin(x / 1500)];
const hU = (x) => 860 + 120 * Math.sin(x / 520 + 0.7) + 60 * Math.sin(x / 230 + 2);
const hL = (x) => 860 + 120 * Math.sin(x / 470 + 2.1) + 60 * Math.sin(x / 260 + 0.4);

function tubeGeometry() {
  const up = { inner: [], outer: [] }, lo = { inner: [], outer: [] };
  for (let x = -9000; x <= 9000; x += 150) {
    const [cx, cy] = cl(x);
    const [, y2] = cl(x + 5);
    const m = (y2 - cy) / 5, k = Math.hypot(1, m);
    const nx = -m / k, ny = 1 / k; // unit normal, pointing "down"
    up.inner.push([cx - nx * hU(x), cy - ny * hU(x)]);
    up.outer.push([cx - nx * (hU(x) + 330), cy - ny * (hU(x) + 330)]);
    lo.inner.push([cx + nx * hL(x), cy + ny * hL(x)]);
    lo.outer.push([cx + nx * (hL(x) + 330), cy + ny * (hL(x) + 330)]);
  }
  const rev = (a) => a.slice().reverse();
  const crest = (edge, f, x0, x1, ph) =>
    edge.filter((_, i) => { const x = -9000 + i * 150; return x >= x0 && x <= x1; })
      .map((p, i, a) => [p[0], p[1] + f * (120 + 40 * Math.sin(i / 3 + ph))]);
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

// ---- helpers -------------------------------------------------------------
const pointInPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

const FLECK_LEVELS = [90, 360, 1440];

// ---- the scene -----------------------------------------------------------
export default {
  id: 's3',
  title: "The egg's own way",
  blurb: 'The egg, in its cloud, in the tube. Also the resting place.',
  built: true,
  hint: 'Drag through the water to stir it. Hold anything to ask how we know.',
  thresholdText: 'A few sperm reach the cloud. Watch them arrive?',

  clocks: [
    { id: 'real', label: 'As it happens', rate: 1, sentence: 'One second here is one second there. A lap takes a few minutes.' },
    { id: 'hours', label: 'The hours', rate: 60, sentence: 'One second here is about a minute there.' },
  ],
  defaultClock: 'real',

  // span: world units (um) across the shorter side of the view.
  // spanUm: real size of that span, ONLY where the docs measured it (null = no scale bar).
  rungs: [
    { id: 'tube', label: 'The tube', x: 0, y: 0, span: 5000, spanUm: null },
    { id: 'cloud', label: 'The cloud', x: 0, y: 0, span: 1500, spanUm: null },
    { id: 'egg', label: 'The egg and its shell', x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.3.egg-does-not-swim', at: 12 },
    { id: 'fact.3.cloud-circles-in-mice', at: 35 },
    { id: 'fact.3.cloud-size-unknown', at: 60 },
    { id: 'fact.3.sperm-usually-first', at: 90 },
  ],

  hard: ['hard.pre.unwished', 'hard.pre.ancestral-trauma', 'hard.pre.previous-loss', 'hard.pre.leaving', 'hard.pre.egg-fall', 'hard.con.gelatin'],

  invented: [
    'the egg\'s lap in a woman: whether it circles at all, its direction, its centre and its slow sway',
    "the cloud's size (radius drawn 210 um), density, number of cells drawn (240) and look of its cells and gel",
    "the tube's inside: width, folds, wall, and their drawn shapes",
    'the fluid: the specks, and that they have no net direction',
    'the movement of the cloud\'s cells (a slow shift) and where the egg sits in the cloud',
    'the speed of "The hours" (x60)',
    'colour of egg, cloud, wall, fluid; camera path; the three rungs\' framing',
    'the time after which the threshold appears (45 s)',
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 31 + 3);
    const cells = makeCloudCells(rng);
    return {
      t: 0, // world seconds (advances by dt x clock rate)
      life: 0, // wall seconds, for ambient movement that should not speed up
      th0: rng() * 6.28,
      ph: [rng() * 6.28, rng() * 6.28, rng() * 6.28, rng() * 6.28],
      eggOff: { a: rng() * 6.28, b: rng() * 6.28 },
      cells,
      stirs: [],

      update(dt, e) {
        this.t += dt * e.clock.rate;
        this.life += dt;
        for (const s of this.stirs) s.age += dt;
        this.stirs = this.stirs.filter((s) => s.age < 6);
      },

      /** centre of the lap (a slow sway - invented) */
      center() {
        const L = this.life;
        return [
          42 * Math.sin((2 * Math.PI * L) / 30 + this.ph[0]) + 24 * Math.sin((2 * Math.PI * L) / 48.5 + this.ph[1]),
          30 * Math.sin((2 * Math.PI * L) / 36 + this.ph[2]) + 18 * Math.sin((2 * Math.PI * L) / 58.3 + this.ph[3]),
        ];
      },
      /** the cloud's centre: on the lap */
      cloudAt() {
        const [cx, cy] = this.center();
        const th = this.th0 + (2 * Math.PI * this.t) / LAP_PERIOD;
        return [cx + LAP_R * Math.cos(th), cy + LAP_R * Math.sin(th)];
      },
      /** the egg: a little off the cloud's centre, slowly shifting (invented) */
      eggAt() {
        const [x, y] = this.cloudAt();
        const L = this.life;
        return [x + 22 * Math.sin(L * 0.07 + this.eggOff.a), y + 22 * Math.sin(L * 0.052 + this.eggOff.b)];
      },
      focus() {
        const [x, y] = this.eggAt();
        return { x, y };
      },
      stirAt(x, y) {
        let dx = 0, dy = 0;
        for (const s of this.stirs) {
          const d2 = ((x - s.x) ** 2 + (y - s.y) ** 2) / (s.r * s.r);
          if (d2 > 9) continue;
          const f = Math.exp(-d2) * Math.max(0, 1 - s.age / 6);
          dx += s.vx * f;
          dy += s.vy * f;
        }
        return [dx, dy];
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const [cx, cy] = this.center();
        const [ex, ey] = this.eggAt();
        const [kx, ky] = this.cloudAt();
        const span = v.span;
        const farness = smoothstep(2500, 6000, span); // 1 at the tube rung
        const nearness = 1 - smoothstep(250, 700, span); // 1 at the egg rung

        // --- the tube: walls, lumen, folds (invented) ---
        if (farness > 0.02 || span > 1400) {
          const wall = PALETTE.rose;
          h.wash(TUBE.lumen, { key: 'lumen', color: PALETTE.blush, washAlpha: 0.16, layers: 2, edge: false });
          h.wash(TUBE.upperWall, { key: 'uw', color: wall, washAlpha: 0.26 });
          h.wash(TUBE.lowerWall, { key: 'lw', color: wall, washAlpha: 0.26 });
          h.stroke(TUBE.upperEdge, { key: 'ue', standing: 'invented' });
          h.stroke(TUBE.lowerEdge, { key: 'le', standing: 'invented' });
          TUBE.crests.forEach((c, i) => h.stroke(c, { key: 'cr' + i, standing: 'invented', alpha: 0.75 }));
        } else {
          // at the closer rungs the lumen is simply water
          h.wash(TUBE.lumen, { key: 'lumen', color: PALETTE.blush, washAlpha: 0.16, layers: 2, edge: false });
        }

        // --- specks in the fluid, without a clear direction (invented) ---
        this.drawFlecks(g, e);

        // --- the lap: pencil, seen in living mice ---
        const lap = [];
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * 6.2832;
          lap.push([cx + LAP_R * Math.cos(a), cy + LAP_R * Math.sin(a)]);
        }
        h.contour(lap, { key: 'lap', standing: 'animal', note: 'seen in living mice', tag: e.frontPage ? false : undefined, tagSide: 'top', alpha: 0.9 - 0.4 * nearness });

        // --- the cloud (shared figure), then the egg on top of it ---
        drawCloud(e, { x: kx, y: ky, cells: this.cells, life: this.life, stirAt: (x, y) => this.stirAt(x, y) });
        drawEgg(e, { x: ex, y: ey, tag: nearness > 0.5 ? true : false });

        // --- a few words, only where they help ---
        const lab = (t, x, y, a, o = {}) => a > 0.05 && h.label(t, x, y, { alpha: a, ...o, key: 'lab' + t });
        lab('the tube', cx - 2300, cy - 1250, farness, { size: 15, align: 'center' });
        lab('the egg, in its cloud', kx, ky + CLOUD_R * 1.5 + 120, farness, { size: 13, align: 'center' });
        const midness = smoothstep(500, 1100, span) * (1 - smoothstep(2500, 4000, span));
        lab('the cloud — size not known', kx, ky + CLOUD_R * 1.4 + 18, e.frontPage ? 0 : midness, { size: 13, align: 'center' });
        lab('the egg', ex, ey - ZONA_R - 14 / Math.max(sc, 1e-3), nearness > 0.5 ? 0 : midness * 0.9, { size: 12, align: 'center' });
        lab('the shell (zona)', ex - ZONA_R - 12 / Math.max(sc, 1e-3), ey + 6 / Math.max(sc, 1e-3), nearness > 0.5 ? nearness : 0, { size: 12, align: 'right' });
        lab('the egg', ex, ey + 4 / Math.max(sc, 1e-3), nearness > 0.5 ? nearness : 0, { size: 13, align: 'center' });
      },

      drawFlecks(g, e) {
        const v = e.view;
        const sc = v.scale;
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
        const [cx, cy] = this.center();
        const [ex, ey] = this.eggAt();
        const [kx, ky] = this.cloudAt();
        return [
          {
            id: 'tube', label: "The tube's wall and folds", standing: 'invented',
            shape: { type: 'poly', polys: [TUBE.upperWall, TUBE.lowerWall] },
            what: "The wall and folds of the tube. This view is a resting place; not a moment in the story.",
            setting: 'nothing here is measured',
            how: "Nothing of the inside of a woman's tube has been drawn from measurement: the height, number and layout of the folds, the wall and its movement are invented. Textbooks give the tube's outer width as about 1 cm and its length as 10–12 cm.",
            source: 'corpus note 12 §2.6',
          },
          {
            id: 'fluid', label: 'The fluid, and the specks in it', standing: 'invented',
            shape: { type: 'circle', x: cx, y: cy, r: 800 },
            what: 'The fluid in the tube, and the specks drifting in it.',
            setting: 'no measurement in a woman',
            how: 'Which way the fluid runs in a woman is not known. In the one living mouse tube filmed with ink it ran towards the ovary while the cloud moved against it. The specks here drift without a clear direction on purpose, and you can stir them.',
            source: 'corpus note 22 §3, §5c',
          },
          {
            id: 'lap', label: 'The loop the cloud is carried round', standing: 'animal', standingWords: 'Seen in living mice',
            shape: { type: 'ring', x: cx, y: cy, r0: LAP_R - 26, r1: LAP_R + 26 },
            what: 'The path of the cloud round the upper part of the tube.',
            setting: 'living mice, naturally ovulated, no sperm present',
            how: 'In living mice the cloud circles on fixed paths, a lap every few minutes (speed about 13.8 micrometres a second, range 7.0–18.4; a lap of 1.7–2.5 mm by our arithmetic). In a woman nobody has seen what it does. The direction reported: none; the direction drawn here is invented. Another mouse study saw a single cloud pass to the site of fertilisation in about two minutes.',
            source: 'corpus note 22 §2a, §3',
          },
          {
            id: 'cloud', label: 'The cloud of cells', standing: 'invented',
            shape: { type: 'circle', x: kx, y: ky, r: CLOUD_R * 1.1 },
            what: 'The cloud of cumulus cells the egg is released in, held in a sticky gel.',
            setting: 'no measurement in a woman; a cell count from IVF retrieval',
            how: 'How large the cloud is in a woman is not known. The two figures in print differ tenfold — about 3 mm or 0.3–0.5 mm — and neither is a measurement. The one count held is about 16,000 cells per mature egg, counted after retrieval for IVF; its diameter has never been measured. Its size, density and look here are invented, so its edge is drawn soft, without a rim, and no scale is shown.',
            source: 'corpus note 29 §6, §11; corpus note 39 §6',
          },
          {
            id: 'zona', label: 'The shell (zona pellucida)', standing: 'dish',
            shape: { type: 'ring', x: ex, y: ey, r0: EGG_R - 4, r1: ZONA_R + 4 },
            what: 'The clear shell around the egg.',
            setting: 'human eggs in a dish (ICSI)',
            how: 'Measured in human eggs in a dish: the egg with its shell is 135–180 micrometres across (33 eggs, 24 women); the shell itself 19.5 ± 2.2 micrometres thick, range 11–25 (an abstract and a review table). Textbooks call it translucent and noncellular.',
            source: 'corpus note 29 §6',
          },
          {
            id: 'egg', label: 'The egg', standing: 'dish',
            shape: { type: 'circle', x: ex, y: ey, r: EGG_R },
            what: 'The egg itself (its cytoplasm), inside its shell.',
            setting: 'human eggs in a dish (ICSI)',
            how: 'Measured in human eggs in a dish: about 106–112 micrometres across (112 falling to 106 over 17–20 hours after ICSI; 50 eggs; abstract only). The consensus description: uniform, translucent cytoplasm free of inclusion. Nothing is drawn turning: no spin of the egg on its own axis has been seen in any living tube.',
            source: 'corpus note 29 §6; corpus note 20 §3c',
          },
        ];
      },

      state() { return { wt: this.t }; }, // 't' is the address's own key: the scene's world seconds are 'wt'
      restore(s) { put(this, { t: s.wt }, { t: [0, 1e9] }); this.stirs = []; },

      describe(e) {
        const r = e.view.rungIndex;
        const rate = e.clock.rate;
        const speed = rate > 1 ? ` The clock is set to ${e.clock.label.toLowerCase()}: ${e.clock.sentence.toLowerCase()}` : '';
        const base = [
          "A wide, pale tube runs across the paper, drawn from imagination: its folds and walls have not been drawn from measurement. Near the middle a small soft cloud of cells carries one egg round a loop in pencil, slowly. The egg is not swimming; it is being carried. That loop has been seen in living mice, and nobody has seen it in a woman.",
          "The egg sits inside a soft cloud of small cells. The cloud has no hard edge because nobody has measured how large it is. The whole cloud is carried slowly round a loop drawn in pencil, as seen in living mice, while specks drift in the fluid without a clear direction. Nothing turns on its own axis. You can drag through the water to stir it.",
          "The egg, measured in human eggs in a dish: its body about 106 to 112 micrometres across, inside a clear shell, the zona, about 20 micrometres thick. A scale bar shows 50 micrometres. Cloud cells press softly around the shell, and the view is being carried along with the egg.",
        ][r];
        return base + speed;
      },

      done(e) {
        return e.t >= 45;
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
