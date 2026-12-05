// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S7 - The first day, and rest (sheet beats 13-14; storyboard S7 and 4d).
//
// Two pictures side by side, both real, in different places:
//   what was FILMED  - a human egg in a dish, drawn in the `dish` hand
//   what the BODY did - the same egg in the tube, `unseen`: nobody has seen it
// One clock runs both. The viewer lets the day pass ("The hours") or drags
// sideways to move back and forth across it. When the dish film has run, its
// half folds away and the tube's half stays: two cells in the same shell, in
// the tube, at rest. No completion screen, no tally.
//
// World units are micrometres. The dish egg is drawn at true size (the near
// rung has a scale bar); the tube half has no measured size and no bar.
//
// Times are hours after injection (ICSI), human, in a dish, medians of one
// dataset (Gomez 2022 annotations as computed in note 20 s2b; n 604-689):
//   second polar body   3.4 h  (2.1-5.8)    sheet beat 13 table; note 20 s2b
//   two nuclei appear   7.1 h  (5.0-11.1)   note 20 s2b
//   nuclei fade         24.6 h (20.4-31.8)  note 20 s2b
//   two cells           27.0 h (22.7-34.9)  note 20 s2b
//   the cut itself      14 +- 6 min         note 07 s2b (WON); sheet beat 14
//   nuclei: male 28.1 +- 2.0, female 26.4 +- 2.0 um (cited, MIO24; PAY97 not quoted)
//   egg 112 -> 106 um across over 17-20 h (50 eggs, abstract only)  note 29 s6
//   halo: forms 2-4 h after the nuclei appear, gone ~1 h before they break down  note 20 s3b
//   nuclei lie together at 8-9 h after injection (cited, Barberet 2019)  note 20 s3b
// The medians do not add up exactly (7.1 + 17.0 is not 24.6); they are drawn as given.

// Added from Grossinger 2000 via corpus note 41: one lineage story, fact.5.no-first-moment (his reading, quoted; the biology beside it is fact.5.conception-is-a-day).

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng } from '../draw/rng.js';
import { ZONA_R, ZONA_T, POLAR_BODY_R, makeCloudCells, drawCloud, CLOUD_R } from './figures.js';

// ---- the day, in hours after injection -----------------------------------
const T_PB2 = 3.4;
const T_PN = 7.1;
const T_JUX = 9.0; // upper edge of "8-9 h" for the nuclei lying together
const T_FADE = 24.6;
const T_T2 = 27.0;
const CUT_H = 14 / 60; // the cut itself, 14 min
const T_CUT0 = T_T2 - CUT_H;
// everything below is INVENTED timing for the picture
const FOLD_A = 27.6; // the dish half starts to fold away
const FOLD_B = 28.3;
const T_TCUT0 = 28.35; // the tube's division, drawn a little after the dish
const T_TCUT1 = T_TCUT0 + CUT_H;
const T_MAX = 28.9;

const PN_R_MALE = 28.1 / 2; // um (cited, MIO24)
const PN_R_FEMALE = 26.4 / 2;
const PHI = 0.35; // direction in which the two cells part (invented plane)

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => x * x * (3 - 2 * x);
const lerp = (a, b, t) => a + (b - a) * t;

// ---- layout: side by side on a wide screen, stacked on a tall one --------
function layout(env) {
  const portrait = env.width < env.height * 0.9;
  return { portrait, D: portrait ? 380 : 300 };
}
const P = (L, a, c) => (L.portrait ? [c, a] : [a, c]);

// ---- the cut ---------------------------------------------------------------
// A circle of radius R becomes two ellipses side by side (each a half of the
// round egg), by a furrow that deepens from both sides. q runs 0..1.
// The shape is INVENTED (sheet s4 item 8); the outer extent stays the shell.
function cutOutline(R, q, phi, cx, cy) {
  const s = Math.sqrt(Math.max(0, q * (2 - q)));
  const a = R / (1 + s), d = (R * s) / (1 + s);
  const cs = Math.cos(phi), sn = Math.sin(phi);
  const X = (u, v) => [cx + u * cs - v * sn, cy + u * sn + v * cs];
  if (q >= 0.995) {
    const ell = (sg) => {
      const pts = [];
      for (let k = 0; k < 22; k++) {
        const t = (k / 22) * 6.2832;
        pts.push(X(sg * d + a * Math.cos(t), R * Math.sin(t)));
      }
      return pts;
    };
    return [ell(-1), ell(1)];
  }
  const tc = Math.acos(-s);
  const N = 18, right = [];
  for (let i = 0; i <= N; i++) {
    const t = -tc + (2 * tc * i) / N;
    right.push([d + a * Math.cos(t), R * Math.sin(t)]);
  }
  const left = right.map(([u, v]) => [-u, v]).reverse();
  return [right.concat(left.slice(1, -1)).map(([u, v]) => X(u, v))];
}

// ---- the scene -------------------------------------------------------------
export default {
  id: 's7',
  title: 'The first day, and rest',
  blurb: 'A day passes. Two nuclei, then two cells. Then rest.',
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: 'Let the day pass, or drag sideways through it. Hold anything to ask how we know.',
  thresholdText: 'This is where the first chapter rests. The way on goes down the tube.',

  clocks: [
    { id: 'hours', label: 'The hours', rate: 600, sentence: 'One second here is ten minutes there. The day passes in about three minutes.' },
    { id: 'cut', label: 'The cut', rate: 7, sentence: 'One second here is seven seconds there. The cut itself takes about two minutes.' },
    { id: 'real', label: 'As it happens', rate: 1, sentence: 'One second here is one second there. The cut itself takes fourteen minutes.' },
  ],
  defaultClock: 'hours',

  rungs: [
    { id: 'both', label: 'The dish and the tube', x: 0, y: 0, span: 780, spanUm: null },
    { id: 'dish', label: 'The egg in the dish', x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
    { id: 'tube', label: 'The egg in the tube', x: 0, y: 0, span: 300, follow: 1, spanUm: null },
  ],
  // S6 ended on the egg and its shell: open there (the dish egg, same scale), then draw back to show the two pictures
  defaultRung: 1,
  opening: { rung: 'both', at: 3 },

  factoids: [
    { id: 'fact.5.conception-is-a-day', at: 48 },
    { id: 'fact.5.no-first-moment', at: 85 },
    { id: 'fact.5.first-division-unseen', at: 125 },
  ],

  hard: ['hard.tube.fall', 'hard.con.laboratory'],

  invented: [
    'the nuclei\'s paths and speeds, and where each starts (no source gives them; the dotted trail is ours)',
    'how the clearer zone, the grain of the egg and the small dark bodies where the nuclei touch look',
    "the second polar body's size, shape and place (a few micrometres, no source), and the first one beside it",
    'how the nuclei fade without suggesting they fuse, the small spindle, and the little rods where the chromosomes meet (how many, how drawn)',
    "the furrow's shape and speed within its 14 minutes, the plane the two cells part in, and drawing the two cells equal (the books disagree)",
    'the whole tube half: the tube, its walls, the fluid and its specks, the loosening cloud of cells and its speed, and the slow rocking (amplitude 6-12 um, period 20 s)',
    'when the egg divides in the tube: drawn about an hour and a half after the dish, only so that the two cells arrive after the film has folded away; nobody knows if the dish timing holds',
    'the dish: the drop, the colours, the light',
    'the fold, the side-by-side layout, the camera, and the moment the dish half folds away',
    'the closing view: the two cells at rest in the tube, and its one line of words',
    'the speeds: x600, x7 for the cut, x1',
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 53 + 7);
    const cells = makeCloudCells(rng);
    // granules of the egg (invented look), as fractions of the radius
    const grains = [];
    for (let i = 0; i < 54; i++) {
      const r = 0.92 * Math.sqrt(rng()), a = rng() * 6.2832;
      grains.push({ u: r * Math.cos(a), v: r * Math.sin(a), s: 0.7 + rng() * 0.8 });
    }
    // fluid specks of the tube half (invented)
    const flecks = [];
    for (let i = 0; i < 90; i++) {
      flecks.push({ a: rng.range(-900, 1100), c: rng.range(-420, 420), p1: rng() * 6.28, p2: rng() * 6.28, w1: 0.04 + rng() * 0.06, w2: 0.04 + rng() * 0.06, s: 0.8 + rng() * 0.8 });
    }
    // little rods where the chromosomes meet (invented): 6 + 6
    const rods = [];
    for (let i = 0; i < 12; i++) {
      const grp = i < 6 ? 0 : 1, k = i % 6;
      rods.push({ grp, v: (k - 2.5) * 5.2 + rng.range(-1.2, 1.2), du: rng.range(-1.5, 1.5), tilt: rng.range(-0.35, 0.35), len: rng.range(4.5, 6.5) });
    }
    return {
      e: env,
      T: 0, // hours after injection
      life: 0, // wall seconds, for ambient movement
      dragAt: -99,
      reached: false,
      cells, grains, flecks, rods,

      update(dt, e) {
        this.life += dt;
        if (this.life - this.dragAt > 0.5) this.T = Math.min(T_MAX, this.T + (dt * e.clock.rate) / 3600);
        if (this.T >= T_MAX - 0.005) this.reached = true;
      },

      // all positions of the moment, in one place (draw and elements both use it)
      G(e) {
        const L = layout(e), T = this.T;
        const f = smoothstep(FOLD_A, FOLD_B, T);
        const dishA = 1 - smoothstep(FOLD_A, FOLD_A + 0.5, T);
        const sway = 6 * Math.sin((2 * Math.PI * this.life) / 20);
        const [dx, dy] = P(L, -L.D, 0);
        const [tx, ty] = P(L, L.D * (1 - f), sway);
        const R = 56 - 3 * clamp01(T / 18.5); // ooplasm radius: 112 -> 106 um across
        // the nuclei: local to the dish egg (screen axes)
        const s = ease(clamp01((T - T_PN) / (T_JUX - T_PN)));
        const bow = Math.sin(Math.PI * s);
        const male = [lerp(-34, -PN_R_MALE + 0.4, s), lerp(-6, 2, s) - 9 * bow];
        const female = [lerp(27, PN_R_FEMALE - 0.2, s), lerp(-28, 2, s) + 9 * bow];
        const grow = ease(clamp01((T - T_PN) / 0.9));
        const gone = smoothstep(24.2, 24.9, T);
        const halo = smoothstep(9.1, 11.0, T) * (1 - smoothstep(22.6, 23.6, T));
        const rodsA = smoothstep(24.5, 25.3, T) * (1 - smoothstep(26.2, 26.75, T));
        const qD = ease(clamp01((T - T_CUT0) / CUT_H));
        const qT = ease(clamp01((T - T_TCUT0) / (T_TCUT1 - T_TCUT0)));
        return { L, T, f, dishA, sway, dx, dy, tx, ty, R, s, male, female, grow, gone, halo, rodsA, qD, qT, creaseA: -3500 * f };
      },

      focus() {
        const g = this.G(this.e);
        return this.e.view.rungIndex === 1 ? { x: g.dx, y: g.dy } : { x: g.tx, y: g.ty };
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const G = this.G(e), { L, T } = G;
        const W = (sx, sy) => [v.x + (sx - v.cx) / sc, v.y + (sy - v.cy) / sc];
        const inv = (n) => n / Math.max(sc, 1e-3);

        // ---- the tube's half (clipped to its side of the fold) ----
        const half = L.portrait ? { x0: -3000, x1: 3000, y0: G.creaseA, y1: 4000 } : { x0: G.creaseA, x1: 4000, y0: -3000, y1: 3000 };
        g.save();
        g.beginPath();
        g.rect(half.x0, half.y0, half.x1 - half.x0, half.y1 - half.y0);
        g.clip();
        this.drawTube(g, e, G, P);
        g.restore();

        // ---- the fold ----
        if (G.f < 0.99) {
          const a = G.creaseA;
          h.stroke([P(L, a, -520), P(L, a, 0), P(L, a, 520)], { key: 'crease', standing: 'invented', alpha: 0.4 * (1 - G.f), weight: 0.8, tag: false, smooth: false });
        }

        // ---- the dish half ----
        if (G.dishA > 0.01) this.drawDish(g, e, G);

        // ---- tube words (outside the clip) ----
        const [tx, ty] = [G.tx, G.ty];
        h.label('in the tube', tx, ty - ZONA_R - inv(16), { key: 'lab.tube', size: 13, align: 'center', alpha: 0.9 });
        if (G.qT <= 0.02) {
          // the white egg: the words on its own paper, in two short lines (not under the cloud's cells)
          const bw = ZONA_R * sc > 40;
          if (bw) {
            h.label('nobody has', tx, ty - inv(2), { key: 'lab.unseen1', size: 12, align: 'center', alpha: 0.95, color: '#6f675c' });
            h.label('seen this', tx, ty + inv(13), { key: 'lab.unseen2', size: 12, align: 'center', alpha: 0.95, color: '#6f675c' });
          }
        } else {
          h.label('nobody has seen this', tx, ty + ZONA_R + inv(18), { key: 'lab.unseen', size: 12, align: 'center', alpha: 0.9, color: '#6f675c' });
        }

        // ---- the clock: the hours of the day, in a dish ----
        if (G.dishA > 0.02) this.drawClock(g, e, G);

        // ---- the one line, once the day has come to rest ----
        const endA = smoothstep(T_TCUT1 + 0.05, T_MAX - 0.05, T);
        if (endA > 0.02) {
          const bt = e.free.y1 + (L.portrait ? 128 : 78); // two lines at the foot of the picture, above the strip row
          const [x1, y1] = W(v.cx, bt - (L.portrait ? 150 : 100));
          const [x2, y2] = W(v.cx, bt - (L.portrait ? 127 : 78));
          h.label('The end of the first day.', x1, y1, { key: 'end1', size: 15, align: 'center', alpha: endA });
          h.label('Two cells, in the same shell, still in the tube.', x2, y2, { key: 'end2', size: 14, align: 'center', alpha: endA });
        }
      },

      drawTube(g, e, G, P) {
        const h = e.hand, v = e.view, sc = v.scale;
        const { L, T } = G;
        const swayW = -12 * Math.sin((2 * Math.PI * this.life) / 20 + 0.6) * 1; // walls and specks rock a little more
        const x0 = Math.max(G.creaseA, -1900), x1 = 1900;
        // tube lumen and walls (all invented)
        const quad = (a0, a1, c0, c1) => [P(L, a0, c0), P(L, (a0 + a1) / 2, c0), P(L, a1, c0), P(L, a1, c1), P(L, (a0 + a1) / 2, c1), P(L, a0, c1)];
        const cw = 410;
        h.wash(quad(x0, x1, -cw + swayW, cw + swayW), { key: 'lumen', color: PALETTE.blush, washAlpha: 0.15, layers: 2, edge: false });
        h.wash(quad(x0, x1, -cw - 700 + swayW, -cw + swayW), { key: 'wallU', color: PALETTE.rose, washAlpha: 0.24, layers: 2 });
        h.wash(quad(x0, x1, cw + swayW, cw + 700 + swayW), { key: 'wallL', color: PALETTE.rose, washAlpha: 0.24, layers: 2 });
        const edge = (sg, ph) => {
          const pts = [];
          for (let a = -1500; a <= 1500; a += 150) pts.push(P(L, a, sg * (cw + 14 * Math.sin(a / 260 + ph)) + swayW));
          return pts;
        };
        h.stroke(edge(-1, 0.4), { key: 'edgeU', standing: 'invented', alpha: 0.75, tag: false });
        h.stroke(edge(1, 2.1), { key: 'edgeL', standing: 'invented', alpha: 0.75, tag: false });

        // specks in the fluid (invented), drifting without a direction
        g.save();
        g.fillStyle = PALETTE.graphite;
        const Lf = this.life;
        const r = 1.3 / Math.max(sc, 1e-3);
        for (const f of this.flecks) {
          const a = f.a + 14 * Math.sin(Lf * f.w1 + f.p1), c = f.c + 14 * Math.sin(Lf * f.w2 + f.p2) + swayW;
          const [x, y] = P(L, a, c);
          g.globalAlpha = 0.5;
          g.beginPath();
          g.arc(x, y, r * f.s, 0, 6.2832);
          g.fill();
        }
        g.restore();

        // the cloud, loosening over the first hours (invented look and speed), then the egg (unseen)
        const loosen = 0.6 * smoothstep(0, 5, T);
        drawCloud(e, { x: G.tx, y: G.ty, cells: this.cells, life: this.life, loosen, key: 'tc' });
        h.blob(G.tx, G.ty, ZONA_R, ZONA_R, { key: 'tz', standing: 'unseen', irregular: 0.012, n: 18, tag: false });
        const R = 55;
        if (G.qT <= 0) h.blob(G.tx, G.ty, R, R, { key: 'te', standing: 'unseen', irregular: 0.015, n: 16, tag: false });
        else cutOutline(R, G.qT, PHI, G.tx, G.ty).forEach((pts, i) => h.contour(pts, { key: 'tcell' + i, standing: 'unseen', tag: false }));
      },

      drawDish(g, e, G) {
        const h = e.hand, sc = e.view.scale;
        const { L, T, dx, dy, R } = G;
        const A = G.dishA;
        const inv = (n) => n / Math.max(sc, 1e-3);
        const o = (x) => ({ ...x, alpha: (x.alpha ?? 1) * A });

        // the drop of culture medium (invented look)
        h.wash(h.blobPoints(dx, dy, 190, 186, { key: 'drop', irregular: 0.05, n: 14 }), o({ key: 'dropw', color: PALETTE.mist, washAlpha: 0.2, layers: 2, edge: false }));

        // the shell, then the egg (as figures.js draws them; the egg shrinks 112 -> 106 um)
        h.blob(dx, dy, ZONA_R, ZONA_R, o({ key: 'dz', standing: 'dish', wash: PALETTE.cream, washAlpha: 0.3, irregular: 0.012, n: 18, tagSize: 12 }));
        const q = G.qD;
        const ooplasm = (washA) => {
          if (q <= 0) h.blob(dx, dy, R, R, o({ key: 'de', standing: 'dish', wash: PALETTE.apricot, washAlpha: washA, irregular: 0.015, n: 16, tag: false, weight: 1 }));
          else cutOutline(R, q, PHI, dx, dy).forEach((pts, i) => h.contour(pts, o({ key: 'dcell' + i, standing: 'dish', wash: PALETTE.apricot, washAlpha: washA, tag: false, weight: 1 })));
        };
        ooplasm(0.34);

        // grain of the egg (invented look); thinner where the clearer zone lies
        g.save();
        g.fillStyle = PALETTE.graphite;
        const gr = 1.0 / Math.max(sc, 1e-3);
        for (const p of this.grains) {
          const x = dx + p.u * R, y = dy + p.v * R;
          const inHalo = Math.hypot(p.u * R, p.v * R - 2) < 38 ? G.halo : 0;
          g.globalAlpha = 0.22 * A * (1 - 0.85 * inHalo);
          g.beginPath();
          g.arc(x, y, gr * p.s, 0, 6.2832);
          g.fill();
        }
        g.restore();

        // the clearer zone around the two nuclei (look invented, timing from the dish)
        if (G.halo > 0.01) {
          const pts = h.blobPoints(dx, dy + 2, 40, 34, { key: 'halo', irregular: 0.08, n: 12 });
          h.wash(pts, o({ key: 'halow', color: '#fbf5e6', washAlpha: 0.55 * G.halo, layers: 2, edge: false }));
        }

        // the nuclei
        const nA = clamp01((T - T_PN) / 0.4) * (1 - G.gone);
        if (nA > 0.01 && T < 25.2) {
          const mx = dx + G.male[0], my = dy + G.male[1], fx = dx + G.female[0], fy = dy + G.female[1];
          // dotted trail (invented) of how they came
          const trailA = clamp01((T - T_PN) / 0.4) * (1 - smoothstep(10.5, 13.5, T));
          if (G.s > 0.03 && trailA > 0.02) {
            const trail = (start, endx, endy, sg, grp) => {
              const pts = [];
              const n = 10;
              for (let i = 0; i <= n; i++) {
                const t = (i / n) * G.s;
                const b = Math.sin(Math.PI * ease(t));
                const [x, y] = grp === 0
                  ? [lerp(-34, -PN_R_MALE + 0.4, ease(t)), lerp(-6, 2, ease(t)) - 9 * b]
                  : [lerp(27, PN_R_FEMALE - 0.2, ease(t)), lerp(-28, 2, ease(t)) + 9 * b];
                pts.push([dx + x, dy + y]);
              }
              return pts;
            };
            h.stroke(trail(0, 0, 0, 1, 0), o({ key: 'trailM', standing: 'invented', alpha: 0.8 * trailA, tag: false }));
            h.stroke(trail(0, 0, 0, 1, 1), o({ key: 'trailF', standing: 'invented', alpha: 0.8 * trailA, tag: false }));
          }
          const expand = 1 + 0.08 * G.gone;
          const rM = PN_R_MALE * (0.35 + 0.65 * G.grow) * expand, rF = PN_R_FEMALE * (0.35 + 0.65 * G.grow) * expand;
          h.blob(fx, fy, rF, rF * 0.97, o({ key: 'pnF', standing: 'dish', wash: PALETTE.cream, washAlpha: 0.45, irregular: 0.03, n: 12, tag: false, alpha: nA }));
          h.blob(mx, my, rM, rM * 0.97, o({ key: 'pnM', standing: 'dish', wash: PALETTE.cream, washAlpha: 0.45, irregular: 0.03, n: 12, tag: false, alpha: nA }));
          // small dark bodies gathering where they touch (invented look)
          const body = smoothstep(T_JUX - 0.5, T_JUX + 1, T) * nA;
          if (body > 0.02) {
            g.save();
            g.fillStyle = PALETTE.graphite;
            const br = 1.7;
            const cx = (mx + fx) / 2, cy = (my + fy) / 2;
            [[-5, -6], [-3, 0], [-6, 5], [4, -5], [3, 2], [6, 6]].forEach(([u, w], i) => {
              g.globalAlpha = 0.65 * body * A;
              g.beginPath();
              g.arc(cx + u * 0.9, cy + w * 0.9, br * (0.8 + (i % 3) * 0.2), 0, 6.2832);
              g.fill();
            });
            g.restore();
          }
        }

        // envelopes gone: a small spindle and rods that meet, two sets, side by side (invented)
        if (G.rodsA > 0.01) {
          const cs = Math.cos(PHI), sn = Math.sin(PHI);
          const X = (u, w) => [dx + u * cs - w * sn, dy + 2 + u * sn + w * cs];
          const lens = [];
          for (let i = 0; i < 14; i++) {
            const t = (i / 14) * 6.2832;
            lens.push(X(Math.cos(t) * 22, Math.sin(t) * 10));
          }
          h.contour(lens, o({ key: 'spindle', standing: 'invented', alpha: 0.7 * G.rodsA, tag: false }));
          const meet = ease(smoothstep(24.6, 25.4, T));
          g.save();
          g.strokeStyle = PALETTE.graphite;
          g.lineCap = 'round';
          g.lineWidth = 2.2 / Math.max(sc, 1e-3);
          for (const r of this.rods) {
            const side = r.grp === 0 ? -1 : 1;
            const u = side * lerp(7, 1.6, meet) + r.du;
            const [x0, y0] = X(u, r.v * 0.95);
            const ang = PHI + 1.5708 + r.tilt;
            g.strokeStyle = r.grp === 0 ? PALETTE.graphite : PALETTE.clay;
            g.globalAlpha = 0.8 * G.rodsA * A;
            g.beginPath();
            g.moveTo(x0 - Math.cos(ang) * r.len * 0.5, y0 - Math.sin(ang) * r.len * 0.5);
            g.lineTo(x0 + Math.cos(ang) * r.len * 0.5, y0 + Math.sin(ang) * r.len * 0.5);
            g.stroke();
          }
          g.restore();
        }

        // the two polar bodies in the space under the shell (size, shape, place invented)
        // (drawn at least 4.5 px across the wide rung's scale so that they can be seen; the size itself is invented anyway)
        const PB = Math.max(POLAR_BODY_R, 4.5 / Math.max(sc, 1e-3));
        const pbPos = (ang, r) => [dx + Math.cos(ang) * (R + r * 0.6), dy + Math.sin(ang) * (R + r * 0.6)];
        const [p1x, p1y] = pbPos(2.3, PB); // the place S4, S5 and S6 give it
        h.blob(p1x, p1y, PB, PB, o({ key: 'pb1', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.4, irregular: 0.1, n: 8, tag: false, weight: 1.2 }));
        const r2 = PB * smoothstep(T_PB2 - 0.5, T_PB2, T);
        if (r2 > 0.4) {
          const [p2x, p2y] = pbPos(2.9, r2);
          h.blob(p2x, p2y, r2, r2, o({ key: 'pb2', standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.4, irregular: 0.1, n: 8, tag: false, weight: 1.2 }));
        }

        h.label('what was filmed', dx, dy - ZONA_R - inv(16), { key: 'lab.dish', size: 13, align: 'center', alpha: 0.9 * A });
      },

      clockY(e, L) {
        const v = e.view;
        const screenY = e.regions.strip.line;
        if (!L.portrait) return screenY;
        const worldY = v.cy + (-95 - v.y) * v.scale; // between the dish and the fold, when the whole is in view
        return lerp(screenY, worldY, smoothstep(300, 700, v.span));
      },

      // the hours of the day: the shared time strip (the shell draws it, takes the drag on it and the arrow keys)
      drawClock(g, e, G) {
        const v = e.view, L = G.L, T = G.T;
        const A = G.dishA * (v.rungIndex === 2 ? 0.45 : 1);
        const hrs = Math.round(Math.min(T, T_T2 + 0.4));
        e.strip({
          key: 'clock', from: 0, to: T_MAX, until: T_T2 + 0.4, value: T, step: 0.5,
          x0: e.width * (L.portrait ? 0.1 : 0.06), x1: e.width * (L.portrait ? 0.9 : 0.46), y: this.clockY(e, L),
          ticks: [
            { at: T_PB2, label: 'second polar body', up: true },
            { at: T_PN, label: 'two nuclei', up: false },
            { at: T_FADE, label: 'they fade', up: true },
            { at: T_T2, label: 'two cells', up: false },
          ],
          unitLabel: 'hours after the injection, in a dish',
          readout: `hours after the injection, in a dish: about ${hrs}`,
          standing: 'dish', alpha: A, interactive: G.dishA > 0.3,
          onChange: (x, phase) => {
            this.T = Math.max(0, Math.min(T_MAX, x));
            this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life; // the clock holds still while it is moved
            if (this.T >= T_MAX - 0.005) this.reached = true;
          },
        });
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const G = this.G(e), { L, T } = G;
        const v = e.view;
        const out = [];
        const dishOn = G.dishA > 0.3;
        // the tube half
        const half = L.portrait ? { x0: -2000, x1: 2000, y0: G.creaseA, y1: 3000 } : { x0: G.creaseA, x1: 3000, y0: -2000, y1: 2000 };
        out.push({
          id: 'tube', label: 'The tube', standing: 'invented',
          shape: { type: 'rect', ...half },
          what: 'The tube, where the egg is. Its walls, its fluid and its specks are drawn from imagination, and they rock a little, slowly.',
          setting: 'nothing here is measured',
          how: "Nothing of the inside of a woman's tube has been drawn from measurement. A slow rocking has been seen in the tubes of living mice (a swing every 10-30 seconds); how much and how fast it would be in a woman nobody has measured. The rocking here is drawn at 20 seconds, our own number.",
          source: 'corpus note 22 §5c',
        });
        if (dishOn) {
          out.push({
            id: 'dish', label: 'The dish', standing: 'invented',
            shape: { type: 'circle', x: G.dx, y: G.dy, r: 190 },
            what: 'The dish this was filmed in. A drop of culture medium, drawn pale.',
            setting: 'laboratory film of human eggs, injected with a sperm (ICSI)',
            how: 'The films of human eggs through their first day are real and have been made thousands of times, in a laboratory, from eggs fertilised there. The cloud of cells is removed before injection. Colour, light and the drop are drawn from imagination.',
            source: 'corpus note 20 §2b; corpus note 33 §6',
          });
        }
        // the cloud and the tube egg
        out.push({
          id: 'cloud', label: 'What is left of the cloud', standing: 'invented',
          shape: { type: 'circle', x: G.tx, y: G.ty, r: CLOUD_R * 1.5 },
          what: 'The cloud of cells the egg was carried in, loosening and thinning around the shell.',
          setting: 'no measurement in a woman',
          how: 'Textbooks say only that the cloud expands several-fold over a few hours; how large it is, and how long it lasts around the egg, nobody has measured. How it looks here, and how fast it loosens, is invented.',
          source: 'corpus note 12 §2.10',
        });
        const cut = G.qT > 0.3;
        out.push({
          id: 'tube-egg', label: cut ? 'The two cells, in the tube' : 'The egg, in the tube', standing: 'unseen',
          shape: { type: 'circle', x: G.tx, y: G.ty, r: ZONA_R },
          what: cut ? 'The two cells, inside the same shell, in the tube. Whether the first two cells are equal in size, the books disagree.' : 'The egg inside its shell, in the tube. Only its outline is drawn.',
          setting: 'nobody has seen this',
          how: 'The first division of a human egg has been filmed many times in a dish. In a woman\'s tube nobody has ever seen it: not the egg\'s place in the tube, not what is around it, not when it divides. Textbooks say only that the embryo is still within the tube at this stage. The picture is drawn to follow the dish by an hour and a half so that it can arrive after the film has folded away; that gap is ours.',
          source: 'corpus note 20 §2b',
        });
        if (dishOn) {
          const dx = G.dx, dy = G.dy;
          out.push({
            id: 'zona', label: 'The shell (zona)', standing: 'dish',
            shape: { type: 'ring', x: dx, y: dy, r0: G.R - 3, r1: ZONA_R + 4 },
            what: 'The clear shell. It stays whole through the day: two cells now fill the same shell, and the embryo does not grow.',
            setting: 'human eggs in a dish (ICSI)',
            how: 'The egg with its shell measures 135-180 micrometres, the shell itself 19.5 micrometres thick (33 eggs). Textbooks: the embryo as a whole does not increase in size during cleavage and stays enclosed in the shell.',
            source: 'corpus note 12 §2.13',
          });
          out.push({
            id: 'egg', label: G.qD > 0.3 ? 'The two cells' : 'The egg', standing: 'dish',
            shape: { type: 'circle', x: dx, y: dy, r: G.R },
            what: G.qD > 0.3
              ? 'A furrow cuts into the egg\'s surface and divides it in two. Filmed thousands of times in a dish; in a woman\'s tube nobody has seen it.'
              : 'The egg, in its shell. Over the day its body shrinks slightly, from about 112 to 106 micrometres across.',
            setting: 'human eggs in a dish (ICSI)',
            how: G.qD > 0.3
              ? 'The two cells appear at a median 27.0 hours after injection (22.7-34.9; 689 embryos); the cutting itself takes about 14 minutes (plus or minus 6). The furrow\'s shape, the plane, and the sizes of the two cells are invented; no source gives them, and the books disagree whether the two are equal.'
              : 'Ooplasm 112 falling to 106 micrometres over 17-20 hours after injection (50 eggs; abstract only). The grain inside is drawn from imagination.',
            source: 'corpus note 20 §2b; corpus note 07 §2b; corpus note 29 §6; corpus note 12 §2.13',
          });
          out.push({
            id: 'pb', label: 'The polar bodies', standing: 'invented',
            shape: { type: 'circle', x: G.dx + Math.cos(-0.6) * (G.R + 3), y: G.dy + Math.sin(-0.6) * (G.R + 3), r: 14 },
            what: T < T_PB2 ? 'The first small polar body, in the space under the shell. A second is about to be pushed out.' : 'The egg has pushed out its second small polar body. Two remain in the space under the shell.',
            setting: 'timing: human eggs in a dish; size and shape: invented',
            how: 'Time-lapse after injection: median 3.4 hours (2.1-5.8; 604 embryos) and 3.5 hours (2.3-4.7; 340). In ordinary IVF about 2.5 hours after sperm are added. Textbooks say "immediately after entry"; time-lapse contradicts that. Size and shape: no source, drawn about 5 micrometres.',
            source: 'corpus note 20 §2b; corpus note 07 §2b; corpus note 12 §3 row 26, §4',
          });
          if (T >= T_PN && G.gone < 0.8) {
            out.push({
              id: 'halo', label: 'The clearer zone', standing: 'invented',
              shape: { type: 'circle', x: G.dx, y: G.dy + 2, r: 40 },
              what: 'A clearer zone gathers around the two nuclei, with less grain in it.',
              setting: 'timing: human eggs in a dish; look: invented',
              how: 'In time-lapse a halo forms 2-4 hours after the nuclei appear and is gone about an hour before they break down; seen in 82-98 % of eggs. Described as a cortical zone of reduced granularity, probably mitochondria and organelles drawn towards the nuclei. How it looks here is invented.',
              source: 'corpus note 20 §3b, §3c',
            });
            out.push({
              id: 'nuclei', label: 'The two nuclei', standing: 'dish',
              shape: { type: 'poly', polys: [
                h2c(G.dx + G.male[0], G.dy + G.male[1], PN_R_MALE + 2),
                h2c(G.dx + G.female[0], G.dy + G.female[1], PN_R_FEMALE + 2),
              ] },
              what: 'Two round nuclei, one from the sperm and one from the egg. They come to the middle, lie against each other, and never fuse.',
              setting: 'human eggs in a dish (ICSI)',
              how: 'Seen in human eggs in a dish: they appear at a median 7.1 hours (5.0-11.1; 644 eggs), lie together at 8-9 hours, are visible for about 17 hours, then their envelopes dissolve and the chromosomes meet on the first spindle. Sizes cited: male 28.1 plus or minus 2.0, female 26.4 plus or minus 2.0 micrometres; the male one is normally a little larger (one textbook says they cannot be told apart). No source gives their path or speed: the dotted trail is ours.',
              source: 'corpus note 20 §2b, §3a-c; corpus note 29 §4, §13; corpus note 12 §2.12',
            });
          } else if (G.rodsA > 0.1) {
            out.push({
              id: 'spindle', label: 'Where the chromosomes meet', standing: 'invented',
              shape: { type: 'circle', x: G.dx, y: G.dy + 2, r: 26 },
              what: 'The nuclei\'s envelopes have dissolved and the chromosomes of both meet on the first spindle. Two sets, side by side. They do not merge into one nucleus.',
              setting: 'timing: human eggs in a dish; the drawing: invented',
              how: 'Nuclei fade at a median 24.6 hours (20.4-31.8; 2025 registry: 23 hours after injection, 24 after IVF). The film shows the nuclei vanish; the rods, their number and the spindle are drawn from imagination, and drawn so that they do not look fused.',
              source: 'corpus note 20 §2b; corpus note 07 §4',
            });
          }
          // the clock strip
          const sy = this.clockY(e, L), ex0 = e.width * (L.portrait ? 0.1 : 0.06) - 12, ex1 = e.width * (L.portrait ? 0.9 : 0.46) + 12;
          const tl = [[ex0, sy - 40], [ex1, sy + 32]].map(([sx, sy2]) => [v.x + (sx - v.cx) / v.scale, v.y + (sy2 - v.cy) / v.scale]);
          out.push({
            id: 'clock', label: 'The hours of the day', standing: 'dish',
            shape: { type: 'rect', x0: tl[0][0], y0: tl[0][1], x1: tl[1][0], y1: tl[1][1] },
            what: 'The day, in hours after the injection, with four marks: the second polar body, the two nuclei, their fading, and two cells.',
            setting: 'human eggs in a dish (ICSI), medians',
            how: 'Medians of one dataset of time-lapse films (604-689 embryos): 3.4, 7.1, 24.6 and 27.0 hours. They do not add up exactly: the nuclei are visible for about 17 hours by another count of the same films. In a woman\'s tube none of these times has been seen. Drag sideways to move through the day.',
            source: 'corpus note 20 §2b',
          });
        }
        return out;
      },

      state() { return { ...grab(this, ['T']), r: this.reached ? 1 : 0 }; },
      restore(s) { put(this, s, { T: [0, T_MAX] }); this.dragAt = -99; this.reached = !!(s.r | 0) || this.T >= T_MAX - 0.005; },

      describe(e) {
        const G = this.G(e), T = G.T, r = e.view.rungIndex;
        let s;
        if (G.f > 0.85 && G.qT >= 1) {
          s = 'The day has come to rest. On white paper, in the tube, two cells lie inside one shell, with what is left of the cloud of cells loosened around them. Fluid specks drift and the tube rocks slowly. Nobody has seen this; it is drawn from imagination.';
        } else if (G.f > 0.05) {
          s = 'The picture of the dish is folding away and the picture of the tube stays. The tube side is on white paper: nobody has seen what happens there.';
        } else if (G.qD >= 1) {
          s = 'In the dish film the egg has become two cells inside the same shell. On the other side, on white paper, the egg in the tube is drawn as an empty outline: nobody has seen it.';
        } else if (G.qD > 0) {
          s = 'In the dish film a furrow is cutting the egg in two; the cut takes about fourteen minutes. On white paper beside it, the egg in the tube is only an outline.';
        } else if (T >= T_FADE - 0.4) {
          s = 'In the dish film the two nuclei have dissolved and their chromosomes meet on a small spindle, two sets side by side. In the tube, an empty outline on white paper.';
        } else if (T >= T_PN) {
          s = 'In the dish film two round nuclei have appeared. They come to the middle and lie against each other with a clearer zone around them. They do not merge. Beside it, on white paper, the egg in the tube is only an outline: nobody has seen inside it.';
        } else if (T >= T_PB2) {
          s = 'In the dish film the egg has pushed out its second small polar body. On white paper beside it, the egg in the tube is drawn as an empty outline, in a cloud of cells that is slowly loosening.';
        } else {
          s = 'Two pictures side by side, both real, in different places. On the left, in ink, a human egg filmed in a dish. On the right, on white paper, the same kind of egg in the tube, as an outline: nobody has seen it. The hours are passing.';
        }
        const ex = r === 1 ? ' You are close to the dish egg; a scale bar shows 50 micrometres.' : r === 2 ? ' You are close to the egg in the tube.' : '';
        const sp = e.clock.rate > 1 && e.clock.id !== 'hours' ? ` The clock is set to ${e.clock.label.toLowerCase()}: ${e.clock.sentence.toLowerCase()}` : '';
        return s + ex + sp;
      },

      done() {
        return this.reached;
      },

      // step along the day: to the neighbouring moment the dish films mark (the clock holds still a moment)
      actions() {
        return [
          { id: 'earlier', label: 'Earlier in the day', disabled: this.T <= 0.01 },
          { id: 'later', label: 'Later in the day', disabled: this.T >= T_MAX - 0.01 },
        ];
      },
      onAction(id) {
        const stops = [0, T_PB2 + 0.15, T_PN + 0.5, T_JUX + 0.3, T_FADE - 0.3, T_T2 - 0.4, T_T2 + 0.2, T_MAX];
        const T = this.T;
        let to = T;
        if (id === 'later') to = stops.find((x) => x > T + 0.05) ?? T_MAX;
        else to = [...stops].reverse().find((x) => x < T - 0.05) ?? 0;
        this.T = to;
        this.dragAt = this.life + 1.5; // the clock holds still for two seconds
        if (this.T >= T_MAX - 0.005) this.reached = true;
      },

      onDrag(p, e) {
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        if (p.phase === 'start') return;
        const dpx = p.dx * p.scale; // screen pixels, rightward is later
        const perPx = T_MAX / (0.8 * this.e.width);
        this.T = Math.max(0, Math.min(T_MAX, this.T + dpx * perPx));
        if (this.T >= T_MAX - 0.005) this.reached = true;
      },
    };
  },
};

// a small circle as a polygon, for hit shapes
function h2c(x, y, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) pts.push([x + Math.cos((i / 10) * 6.2832) * r, y + Math.sin((i / 10) * 6.2832) * r]);
  return pts;
}
