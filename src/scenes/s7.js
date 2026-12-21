// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S7 - The first day, and rest (sheet beats 13-14).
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
// The egg itself (shell, space, skin, fingers, granules and their release, spindle, polar bodies, pronuclei with nucleoli)
// is the shared egg, figures-egg.js (its drawing sheet holds the sources and settings); the cut, the first spindle and the
// tube's cloud and white egg are figures-egg-firstday.js and the same cloud (same seed) as the scenes before. The dish egg
// is drawn at 110 um across (106-112 measured; it is not shrunk over the day) with no cloud: it is removed before injection.

// Added from Grossinger 2000 via corpus note 41: one lineage story, fact.5.no-first-moment (his reading, quoted; the biology beside it is fact.5.conception-is-a-day).

import { grab, put, clockFree, holdFor, holdKey, holdReset, latchReached, reachedBit, reachedFrom } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { makeRng } from '../draw/rng.js';
import { lerp, clamp01, smooth01, smoothstep } from '../draw/geom.js';
import { CLOUD_R } from './figures.js';
import { drawEgg, drawCumulus, eggGeometry, ZONA_OUTER_R, EGG_R } from './figures-egg.js';
import { drawCutEgg, drawFirstSpindle } from './figures-egg-firstday.js';
import { tr, fmtNum, midSentence } from '../i18n/i18n.js';
import { wrapText } from '../draw/measure.js';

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
// How big the nuclei are, as a share of the sizes above: they keep growing "by close to 50% from abuttal to 17 h
// post-ICSI" (MAG p. 28, citing Payne 1997; corpus note 66), and "until shortly before breakdown" (note 20 §3c).
// The cited sizes carry no hour; they are drawn as the size at 17 h, so the nuclei touch at two thirds of it.
// The 50 % is read as across, not volume; their size on appearing (0.35) and the shape of the curves are ours.
const T_PN_FULL = 17;
const pnSize = (T) =>
  0.35 + (1 / 1.5 - 0.35) * ease(clamp01((T - T_PN) / (T_JUX - T_PN))) +
  (1 - 1 / 1.5) * (1 - (1 - clamp01((T - T_JUX) / (T_PN_FULL - T_JUX))) ** 2);
const PHI = 0.35; // direction in which the two cells part (invented plane)

const ease = smooth01; // unclamped, as drawn

// ---- layout: side by side on a wide screen, stacked on a tall one --------
function layout(env) {
  const portrait = env.width < env.height * 0.9;
  return { portrait, D: portrait ? 380 : 300 };
}
const P = (L, a, c) => (L.portrait ? [c, a] : [a, c]);

// ---- the scene -------------------------------------------------------------
export default {
  id: 's7',
  title: tr('The first day, and rest'),
  blurb: tr('A day passes. Two nuclei, then two cells. Then rest.'),
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (DEVELOPMENT.md, "The regions")
  hint: tr('Let the day pass, or drag sideways through it. Hold anything to ask how we know.'),
  thresholdText: tr('This is where the first chapter rests. The way on goes down the tube.'),

  clocks: [
    { id: 'hours', label: tr('The hours'), rate: 600, sentence: tr('One second here is ten minutes there. The day passes in about three minutes.') },
    { id: 'cut', label: tr('The cut'), rate: 7, sentence: tr('One second here is seven seconds there. The cut itself takes about two minutes.') },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. The cut itself takes fourteen minutes.') },
  ],
  defaultClock: 'hours',

  rungs: [
    { id: 'both', label: tr('The dish and the tube'), x: 0, y: 0, span: 780, spanUm: null },
    { id: 'dish', label: tr('The egg in the dish'), x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
    { id: 'tube', label: tr('The egg in the tube'), x: 0, y: 0, span: 300, follow: 1, spanUm: null },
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
    tr('the nuclei\'s paths and speeds, and where each starts (no source gives them; the dotted trail is ours)'),
    tr('how big the two nuclei are when they appear, and the shape of their growth: they are drawn growing by half between lying together and 17 hours, as films show, reaching the cited sizes then'),
    tr('how the clearer zone and the grain of the egg look, and that the grain gathers toward the middle over the first hours; the small dark bodies in the nuclei (their number, 5 and 6, and place)'),
    tr("the second polar body's size (5 um), shape and place, the first one beside it, and where within its hour the egg gives it off (the median, 3.4 h, is measured; the turn of the spindle before it is ours); the shell's width of the space round them"),
    tr("the egg's skin and its tiny fingers (about 140 drawn, lengths 1-3 um from fixed human eggs, no bare patch), the granules under it (300 drawn; thousands in the egg) and the minutes in which they empty after the injection; the faint tint of the shell and its firmer inner fibers over the hours; the fibers themselves (number and place); that the egg is drawn 110 um across and does not shrink"),
    tr('how the nuclei fade without suggesting they fuse, the small spindle (44 by 20 um), the little rods where the chromosomes meet (how many, how drawn) and the parting of the two sets as the furrow forms'),
    tr("the furrow's shape and speed within its 14 minutes, the plane the two cells part in, and drawing the two cells equal (the books disagree)"),
    tr('the whole tube half: the tube, its walls, the fluid and its specks, the loosening cloud of cells (330 drawn) and the ring of cells at the shell (44 drawn, in outline only) and their speed, and the slow rocking (amplitude 6-12 um, period 20 s)'),
    tr('when the egg divides in the tube: drawn about an hour and a half after the dish, only so that the two cells arrive after the film has folded away; nobody knows if the dish timing holds'),
    tr('the dish: the drop, the colors, the light'),
    tr('the fold, the side-by-side layout, the camera, and the moment the dish half folds away'),
    tr('the closing view: the two cells at rest in the tube, and its one line of words'),
    tr('the speeds: x600, x7 for the cut, x1'),
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 53 + 7);
    // fluid specks of the tube half (invented)
    const flecks = [];
    for (let i = 0; i < 90; i++) {
      flecks.push({ a: rng.range(-900, 1100), c: rng.range(-420, 420), p1: rng() * 6.28, p2: rng() * 6.28, w1: 0.04 + rng() * 0.06, w2: 0.04 + rng() * 0.06, s: 0.8 + rng() * 0.8 });
    }
    return {
      e: env,
      T: 0, // hours after injection
      life: 0, // wall seconds, for ambient movement
      dragAt: -99,
      reached: false,
      seed: env.seed >>> 0, flecks,

      update(dt, e) {
        this.life += dt;
        if (clockFree(this)) this.T = Math.min(T_MAX, this.T + (dt * e.clock.rate) / 3600);
        latchReached(this, this.T >= T_MAX - 0.005);
      },

      // all positions of the moment, in one place (draw and elements both use it)
      G(e) {
        const L = layout(e), T = this.T;
        const f = smoothstep(FOLD_A, FOLD_B, T);
        const dishA = 1 - smoothstep(FOLD_A, FOLD_A + 0.5, T);
        const sway = 6 * Math.sin((2 * Math.PI * this.life) / 20);
        const [dx, dy] = P(L, -L.D, 0);
        const [tx, ty] = P(L, L.D * (1 - f), sway);
        const R = EGG_R; // ooplasm radius (110 um across; 112 -> 106 over 17-20 h is not drawn)
        // the nuclei: local to the dish egg (screen axes)
        const s = ease(clamp01((T - T_PN) / (T_JUX - T_PN)));
        const bow = Math.sin(Math.PI * s);
        const gone = smoothstep(24.2, 24.9, T);
        const grow = pnSize(T) * (1 + 0.08 * gone); // share of the cited size; they swell a little as they fade
        // they come to touch and stay touching as they grow
        const male = [lerp(-34, -PN_R_MALE * grow + 0.4, s), lerp(-6, 2, s) - 9 * bow];
        const female = [lerp(27, PN_R_FEMALE * grow - 0.2, s), lerp(-28, 2, s) + 9 * bow];
        const halo = smoothstep(9.1, 11.0, T) * (1 - smoothstep(22.6, 23.6, T));
        const rodsA = smoothstep(24.5, 25.3, T) * (1 - smoothstep(26.1, 26.4, T));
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
        h.label(tr('in the tube'), tx, ty - ZONA_OUTER_R - 24 - inv(16), { key: 'lab.tube', size: 13, align: 'center', alpha: 0.9 });
        if (G.qT <= 0.02) {
          // the white egg: the words on its own paper, in two short lines (not under the cloud's cells)
          const bw = ZONA_OUTER_R * sc > 40;
          if (bw) {
            // one message, broken at the space nearest its middle (English: "nobody has" / "seen this"); no space (Chinese, Japanese): one line
            const ns = tr('nobody has seen this');
            let cut = -1;
            for (let i = 0; i < ns.length; i++) if (ns[i] === ' ' && (cut < 0 || Math.abs(i - ns.length / 2) < Math.abs(cut - ns.length / 2))) cut = i;
            if (cut < 0) h.label(ns, tx, ty + inv(6), { key: 'lab.unseen1', size: 12, align: 'center', alpha: 0.95, color: '#6f675c' });
            else {
              h.label(ns.slice(0, cut), tx, ty - inv(2), { key: 'lab.unseen1', size: 12, align: 'center', alpha: 0.95, color: '#6f675c' });
              h.label(ns.slice(cut + 1), tx, ty + inv(13), { key: 'lab.unseen2', size: 12, align: 'center', alpha: 0.95, color: '#6f675c' });
            }
          }
        } else {
          h.label(tr('nobody has seen this'), tx, ty + ZONA_OUTER_R + 26 + inv(18), { key: 'lab.unseen', size: 12, align: 'center', alpha: 0.9, color: '#6f675c' });
        }

        // ---- the clock: the hours of the day, in a dish ----
        if (G.dishA > 0.02) this.drawClock(g, e, G);

        // ---- the one line, once the day has come to rest ----
        const endA = smoothstep(T_TCUT1 + 0.05, T_MAX - 0.05, T);
        if (endA > 0.02) {
          const bt = e.free.y1 + (L.portrait ? 128 : 78); // two lines at the foot of the picture, above the strip row
          const [x1, y1] = W(v.cx, bt - (L.portrait ? 150 : 100));
          const [x2, y2] = W(v.cx, bt - (L.portrait ? 127 : 78));
          // each line no wider than the free area (measured); a longer one is broken, its lines standing upward from its place
          const mw = e.free.x1 - e.free.x0 - 16, l2 = wrapText(tr('Two cells, in the same shell, still in the tube.'), mw, 14), up = inv(18 * (l2.length - 1));
          const l1 = wrapText(tr('The end of the first day.'), mw, 15), up1 = up + inv(19 * (l1.length - 1));
          l1.forEach((t, i) => h.label(t, x1, y1 - up1 + inv(19 * i), { key: i ? 'end1' + i : 'end1', size: 15, align: 'center', alpha: endA }));
          l2.forEach((t, i) => h.label(t, x2, y2 - up + inv(18 * i), { key: i ? 'end2' + i : 'end2', size: 14, align: 'center', alpha: endA }));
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

        // the cloud, loosening over the first hours (invented look and speed; the same cloud as the scenes before), then the egg (unseen)
        const loosen = 0.6 * smoothstep(0, 5, T);
        drawCumulus(e, { x: G.tx, y: G.ty, egg: { x: G.tx, y: G.ty }, seed: this.seed, life: this.life, loosen, key: 'tc' });
        drawCutEgg(e, {
          x: G.tx, y: G.ty, q: G.qT, phi: PHI, standing: 'unseen', key: 'tcell',
          base: () => drawEgg(e, { x: G.tx, y: G.ty, key: 'te', standing: 'unseen', corona: 1, loosen, life: this.life }),
        });
      },

      drawDish(g, e, G) {
        const h = e.hand, sc = e.view.scale;
        const { L, T, dx, dy } = G;
        const A = G.dishA;
        const inv = (n) => n / Math.max(sc, 1e-3);
        const o = (x) => ({ ...x, alpha: (x.alpha ?? 1) * A });
        const poly = (pts) => { pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };

        // the drop of culture medium (invented look)
        h.wash(h.blobPoints(dx, dy, 190, 186, { key: 'drop', irregular: 0.05, n: 14 }), o({ key: 'dropw', color: PALETTE.mist, washAlpha: 0.2, layers: 2, edge: false }));

        // the egg: the shared egg (figures-egg.js), set for the hour; the cut clips it to the cells
        const nA = clamp01((T - T_PN) / 0.4) * (1 - G.gone);
        const rM = PN_R_MALE * G.grow, rF = PN_R_FEMALE * G.grow;
        const spP = clamp01((T - (T_PB2 - 0.7)) / 0.9); // the last division of the egg, around 3.4 h (placing of the stages INVENTED)
        const pn = nA > 0.01 && T < 25.2
          ? {
              f: { x: G.female[0], y: G.female[1], r: rF * 0.97, alpha: nA }, m: { x: G.male[0], y: G.male[1], r: rM * 0.97, alpha: nA },
              nucleoli: smoothstep(T_PN + 0.2, T_PN + 1.6, T), align: smoothstep(T_JUX - 0.5, T_JUX + 1, T),
            }
          : null;
        drawCutEgg(e, {
          x: dx, y: dy, q: G.qD, phi: PHI, standing: 'dish', key: 'dcell', alpha: A,
          base: () => drawEgg(e, {
            x: dx, y: dy, key: 'd', alpha: A, tag: true, life: this.life,
            corona: 0, processes: 0, pb1: true,
            spindle: T >= T_PN ? false : spP <= 0 ? true : spP, pb2: smoothstep(0.45, 0.8, spP),
            granules: 1, release: smoothstep(0.02, 0.35, T), zonaChange: 0.5 * smoothstep(0, 4, T),
            organelles: smoothstep(T_PB2, T_PN, T), pn,
          }),
        });

        // the clearer zone around the two nuclei: a pale wash over the grain, not over the nuclei (look invented, timing from the dish)
        if (G.halo > 0.01) {
          const pts = h.blobPoints(dx, dy + 2, 40, 34, { key: 'halo', irregular: 0.08, n: 12 });
          g.save();
          g.beginPath();
          poly(pts);
          if (pn) for (const d of [pn.f, pn.m]) { g.moveTo(dx + d.x + d.r + 1.2, dy + d.y); g.arc(dx + d.x, dy + d.y, d.r + 1.2, 0, 6.2832); }
          g.clip('evenodd');
          h.wash(pts, o({ key: 'halow', color: '#fbf5e6', washAlpha: 0.55 * G.halo, layers: 2, edge: false }));
          g.restore();
        }

        // dotted trail (invented) of how the nuclei came
        if (nA > 0.01 && T < 25.2) {
          const trailA = clamp01((T - T_PN) / 0.4) * (1 - smoothstep(10.5, 13.5, T));
          if (G.s > 0.03 && trailA > 0.02) {
            const trail = (grp) => {
              const pts = [];
              for (let i = 0; i <= 10; i++) {
                const t = (i / 10) * G.s;
                const b = Math.sin(Math.PI * ease(t));
                const [x, y] = grp === 0
                  ? [lerp(-34, -PN_R_MALE * G.grow + 0.4, ease(t)), lerp(-6, 2, ease(t)) - 9 * b]
                  : [lerp(27, PN_R_FEMALE * G.grow - 0.2, ease(t)), lerp(-28, 2, ease(t)) + 9 * b];
                pts.push([dx + x, dy + y]);
              }
              return pts;
            };
            h.stroke(trail(0), o({ key: 'trailM', standing: 'invented', alpha: 0.8 * trailA, tag: false }));
            h.stroke(trail(1), o({ key: 'trailF', standing: 'invented', alpha: 0.8 * trailA, tag: false }));
          }
        }

        // envelopes gone: a small spindle with two sets of rods that meet, side by side; then the sets part (invented)
        {
          const anaA = smoothstep(26.1, 26.4, T) * (1 - smoothstep(27.0, 27.3, T));
          if (G.rodsA > 0.01 || anaA > 0.01) {
            drawFirstSpindle(e, {
              x: dx, y: dy + 2, phi: PHI, key: 'sp1', alpha: A,
              rods: G.rodsA, meet: smoothstep(24.6, 25.4, T), ana: (T - 26.4) / 0.7, anaAlpha: anaA,
            });
          }
        }

        h.label(tr('what was filmed'), dx, dy - ZONA_OUTER_R - inv(16), { key: 'lab.dish', size: 13, align: 'center', alpha: 0.9 * A });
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
            { at: T_PB2, label: tr('second polar body'), up: true },
            { at: T_PN, label: tr('two nuclei'), up: false },
            { at: T_FADE, label: tr('they fade'), up: true },
            { at: T_T2, label: tr('two cells'), up: false },
          ],
          unitLabel: tr('hours after the injection, in a dish'),
          readout: tr('hours after the injection, in a dish: about {n}', { n: fmtNum(hrs) }),
          standing: 'dish', alpha: A, interactive: G.dishA > 0.3,
          onChange: (x, phase) => {
            this.T = Math.max(0, Math.min(T_MAX, x));
            holdFor(this, phase); // the clock holds still while it is moved
            latchReached(this, this.T >= T_MAX - 0.005);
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
          id: 'tube', label: tr('The tube'), standing: 'invented',
          shape: { type: 'rect', ...half },
          what: tr('The tube, where the egg is. Its walls, its fluid and its specks are drawn from imagination, and they rock a little, slowly.'),
          setting: tr('nothing here is measured'),
          how: tr("Nothing of the inside of a woman's tube has been drawn from measurement. A slow rocking has been seen in the tubes of living mice (a swing every 10-30 seconds); how much and how fast it would be in a woman nobody has measured. The rocking here is drawn at 20 seconds, our own number."),
          source: 'corpus note 22 §5c',
        });
        if (dishOn) {
          out.push({
            id: 'dish', label: tr('The dish'), standing: 'invented',
            shape: { type: 'circle', x: G.dx, y: G.dy, r: 190 },
            what: tr('The dish this was filmed in. A drop of culture medium, drawn pale.'),
            setting: tr('laboratory film of human eggs, injected with a sperm (ICSI)'),
            how: tr('The films of human eggs through their first day are real and have been made thousands of times, in a laboratory, from eggs fertilized there. The cloud of cells is removed before injection. Color, light and the drop are drawn from imagination.'),
            source: 'corpus note 20 §2b; corpus note 33 §6',
          });
        }
        // the cloud and the tube egg
        out.push({
          id: 'cloud', label: tr('What is left of the cloud'), standing: 'invented',
          shape: { type: 'circle', x: G.tx, y: G.ty, r: CLOUD_R * 1.5 },
          what: tr('The cloud of cells the egg was carried in, loosening and thinning around the shell.'),
          setting: tr('no measurement in a woman'),
          how: tr('Textbooks say only that the cloud expands several-fold over a few hours; how large it is, and how long it lasts around the egg, nobody has measured. How it looks here, and how fast it loosens, is invented.'),
          source: 'corpus note 12 §2.10',
        });
        const cut = G.qT > 0.3;
        out.push({
          id: 'tube-egg', label: cut ? tr('The two cells, in the tube') : tr('The egg, in the tube'), standing: 'unseen',
          shape: { type: 'circle', x: G.tx, y: G.ty, r: ZONA_OUTER_R },
          what: cut ? tr('The two cells, inside the same shell, in the tube. Whether the first two cells are equal in size, the books disagree.') : tr('The egg inside its shell, in the tube. Only its outline is drawn.'),
          setting: tr('nobody has seen this'),
          how: tr('The first division of a human egg has been filmed many times in a dish. In a woman\'s tube nobody has ever seen it: not the egg\'s place in the tube, not what is around it, not when it divides. Textbooks say only that the embryo is still within the tube at this stage. The picture is drawn to follow the dish by an hour and a half so that it can arrive after the film has folded away; that gap is ours. The ring of cells at the shell is drawn in outline only, loosening, and its cells are ours.'),
          source: 'corpus note 20 §2b',
        });
        if (dishOn) {
          const dx = G.dx, dy = G.dy;
          out.push({
            id: 'zona', label: tr('The shell (zona)'), standing: 'dish',
            shape: { type: 'ring', x: dx, y: dy, r0: G.R - 3, r1: ZONA_OUTER_R + 4 },
            what: tr('The clear shell. It stays whole through the day: two cells now fill the same shell, and the embryo does not grow.'),
            setting: tr('human eggs in a dish (ICSI)'),
            how: tr('The egg with its shell measures 135-180 micrometers, the shell itself 19.5 micrometers thick (33 eggs). Textbooks: the embryo as a whole does not increase in size during cleavage and stays enclosed in the shell.'),
            source: 'corpus note 12 §2.13',
          });
          out.push({
            id: 'egg', label: G.qD > 0.3 ? tr('The two cells') : tr('The egg'), standing: 'dish',
            shape: { type: 'circle', x: dx, y: dy, r: G.R },
            what: G.qD > 0.3
              ? tr('A furrow cuts into the egg\'s surface and divides it in two. Filmed thousands of times in a dish; in a woman\'s tube nobody has seen it.')
              : tr('The egg, in its shell. Over the day its body shrinks slightly, from about 112 to 106 micrometers across.'),
            setting: tr('human eggs in a dish (ICSI)'),
            how: G.qD > 0.3
              ? tr('The two cells appear at a median 27.0 hours after injection (22.7-34.9; 689 embryos); the cutting itself takes about 14 minutes (plus or minus 6). The furrow\'s shape, the plane, and the sizes of the two cells are invented; no source gives them, and the books disagree whether the two are equal.')
              : tr('Ooplasm 112 falling to 106 micrometers over 17-20 hours after injection (50 eggs; abstract only); it is drawn 110 across and does not shrink. The grain inside is drawn from imagination, and so is its gathering toward the middle.'),
            source: 'corpus note 20 §2b; corpus note 07 §2b; corpus note 29 §6; corpus note 12 §2.13',
          });
          const geo = eggGeometry({ pb2: smoothstep(0.45, 0.8, clamp01((T - (T_PB2 - 0.7)) / 0.9)) });
          out.push({
            id: 'pb', label: tr('The polar bodies'), standing: 'invented',
            shape: { type: 'circle', x: G.dx + geo.pb1Pos[0], y: G.dy + geo.pb1Pos[1], r: 14 },
            what: T < T_PB2 ? tr('The first small polar body, in the space under the shell. A second is about to be pushed out.') : tr('The egg has pushed out its second small polar body. Two remain in the space under the shell.'),
            setting: tr('timing: human eggs in a dish; size and shape: invented'),
            how: tr('Time-lapse after injection: median 3.4 hours (2.1-5.8; 604 embryos) and 3.5 hours (2.3-4.7; 340). In ordinary IVF about 2.5 hours after sperm are added. Textbooks say "immediately after entry"; time-lapse contradicts that. Size and shape: no source, drawn about 5 micrometers; the space is a little wider round them, ours.'),
            source: 'corpus note 20 §2b; corpus note 07 §2b; corpus note 12 §3 row 26, §4',
          });
          if (T < T_PN) {
            out.push({
              id: 'spindle2', label: tr('The spindle with the chromosomes'), standing: 'animal', standingWords: tr('Textbook drawing'),
              shape: { type: 'circle', x: G.dx + geo.spindleSite[0], y: G.dy + geo.spindleSite[1], r: 10 },
              what: T < T_PB2 - 0.7 ? tr('The egg is still stopped half way through its last division: its chromosomes sit on a small barrel of fibers under the skin, next to the first polar body.') : tr('The egg finishes its last division. The barrel turns toward the skin, one set of chromosomes goes into the second polar body and the other stays in the egg.'),
              setting: tr('textbook drawing and fluorescence picture; the way the spindle moves is from mice; timing: human eggs in a dish'),
              how: tr('The giving-off of the second polar body is seen in the films at a median 3.4 hours after injection. The spindle itself is not seen in them: its size, the count of chromosome bars (9) and the turn are ours, from textbook drawings that are not human photographs.'),
              source: 'corpus note 12 §2.8, §2.11; corpus note 20 §2b',
            });
          }
          if (T < 0.5) {
            out.push({
              id: 'skin', label: tr('The egg’s skin, its fingers and granules'), standing: 'specimen',
              shape: { type: 'ring', x: G.dx, y: G.dy, r0: EGG_R - 6, r1: EGG_R + 3.2 },
              what: tr('The egg’s own skin, covered with tiny finger-like folds, and a layer of granules under it that empty into the space after the sperm is in.'),
              setting: tr('electron microscopy of fixed human eggs; the emptying: cited, not seen in a human egg'),
              how: tr('In fixed human eggs the skin is evenly covered with fingers 1–3 micrometers long and a layer of granules about 0.3 micrometers across lies just under it; thousands in the egg, about 300 drawn, larger than true size so that they show. When they empty and how fast, after the injection, is not known from films; the minutes drawn are ours.'),
              source: 'corpus note 39 §6, §7; corpus note 29 §4',
            });
          }
          if (T >= T_PN && G.gone < 0.8) {
            out.push({
              id: 'halo', label: tr('The clearer zone'), standing: 'invented',
              shape: { type: 'circle', x: G.dx, y: G.dy + 2, r: 40 },
              what: tr('A clearer zone gathers around the two nuclei, with less grain in it.'),
              setting: tr('timing: human eggs in a dish; look: invented'),
              how: tr('In time-lapse a halo forms 2-4 hours after the nuclei appear and is gone about an hour before they break down; seen in 82-98% of eggs. Described as a cortical zone of reduced granularity, probably mitochondria and organelles drawn toward the nuclei. How it looks here is invented.'),
              source: 'corpus note 20 §3b, §3c',
            });
            out.push({
              id: 'nuclei', label: tr('The two nuclei'), standing: 'dish',
              shape: { type: 'poly', polys: [
                h2c(G.dx + G.male[0], G.dy + G.male[1], PN_R_MALE * G.grow + 2),
                h2c(G.dx + G.female[0], G.dy + G.female[1], PN_R_FEMALE * G.grow + 2),
              ] },
              what: tr('Two round nuclei, one from the sperm and one from the egg. They come to the middle, lie against each other, and never fuse.'),
              setting: tr('human eggs in a dish (ICSI)'),
              how: tr('Seen in human eggs in a dish: they appear at a median 7.1 hours (5.0-11.1; 644 eggs), lie together at 8-9 hours, are visible for about 17 hours, then their envelopes dissolve and the chromosomes meet on the first spindle. Sizes cited: male 28.1 plus or minus 2.0, female 26.4 plus or minus 2.0 micrometers, with no hour given; the male one is normally a little larger (one textbook says they cannot be told apart). In films they grow by close to half between lying together and 17 hours: they are drawn reaching the cited sizes at 17 hours. No source gives their path or speed: the dotted trail is ours.'),
              source: 'corpus note 20 §2b, §3a-c; corpus note 29 §4, §13; corpus note 12 §2.12; corpus note 66 (MAG p. 28)',
            });
          } else if (G.rodsA > 0.1) {
            out.push({
              id: 'spindle', label: tr('Where the chromosomes meet'), standing: 'invented',
              shape: { type: 'circle', x: G.dx, y: G.dy + 2, r: 26 },
              what: tr('The nuclei\'s envelopes have dissolved and the chromosomes of both meet on the first spindle. Two sets, side by side. They do not merge into one nucleus.'),
              setting: tr('timing: human eggs in a dish; the drawing: invented'),
              how: tr('Nuclei fade at a median 24.6 hours (20.4-31.8; 2025 registry: 23 hours after injection, 24 after IVF). The film shows the nuclei vanish; the rods, their number and the spindle are drawn from imagination, and drawn so that they do not look fused.'),
              source: 'corpus note 20 §2b; corpus note 07 §4',
            });
          }
          // the clock strip
          const sy = this.clockY(e, L), ex0 = e.width * (L.portrait ? 0.1 : 0.06) - 12, ex1 = e.width * (L.portrait ? 0.9 : 0.46) + 12;
          const tl = [[ex0, sy - 40], [ex1, sy + 32]].map(([sx, sy2]) => [v.x + (sx - v.cx) / v.scale, v.y + (sy2 - v.cy) / v.scale]);
          out.push({
            id: 'clock', label: tr('The hours of the day'), standing: 'dish',
            shape: { type: 'rect', x0: tl[0][0], y0: tl[0][1], x1: tl[1][0], y1: tl[1][1] },
            what: tr('The day, in hours after the injection, with four marks: the second polar body, the two nuclei, their fading, and two cells.'),
            setting: tr('human eggs in a dish (ICSI), medians'),
            how: tr('Medians of one dataset of time-lapse films (604-689 embryos): 3.4, 7.1, 24.6 and 27.0 hours. They do not add up exactly: the nuclei are visible for about 17 hours by another count of the same films. In a woman\'s tube none of these times has been seen. Drag sideways to move through the day.'),
            source: 'corpus note 20 §2b',
          });
        }
        return out;
      },

      state() { return { ...grab(this, ['T']), r: reachedBit(this) }; },
      restore(s) { put(this, s, { T: [0, T_MAX] }); holdReset(this); this.reached = reachedFrom(s, this.T >= T_MAX - 0.005); },

      describe(e) {
        const G = this.G(e), T = G.T, r = e.view.rungIndex;
        let s;
        if (G.f > 0.85 && G.qT >= 1) {
          s = tr('The day has come to rest. On white paper, in the tube, two cells lie inside one shell, with what is left of the cloud of cells loosened around them. Fluid specks drift and the tube rocks slowly. Nobody has seen this; it is drawn from imagination.');
        } else if (G.f > 0.05) {
          s = tr('The picture of the dish is folding away and the picture of the tube stays. The tube side is on white paper: nobody has seen what happens there.');
        } else if (G.qD >= 1) {
          s = tr('In the dish film the egg has become two cells inside the same shell. On the other side, on white paper, the egg in the tube is drawn as an empty outline: nobody has seen it.');
        } else if (G.qD > 0) {
          s = tr('In the dish film a furrow is cutting the egg in two; the cut takes about fourteen minutes. On white paper beside it, the egg in the tube is only an outline.');
        } else if (T >= T_FADE - 0.4) {
          s = tr('In the dish film the two nuclei have dissolved and their chromosomes meet on a small spindle, two sets side by side. In the tube, an empty outline on white paper.');
        } else if (T >= T_PN) {
          s = tr('In the dish film two round nuclei have appeared. They come to the middle and lie against each other with a clearer zone around them. They do not merge. Beside it, on white paper, the egg in the tube is only an outline: nobody has seen inside it.');
        } else if (T >= T_PB2) {
          s = tr('In the dish film the egg has pushed out its second small polar body. On white paper beside it, the egg in the tube is drawn as an empty outline, in a cloud of cells that is slowly loosening.');
        } else {
          s = tr('Two pictures side by side, both real, in different places. On the left, in ink, a human egg filmed in a dish. On the right, on white paper, the same kind of egg in the tube, as an outline: nobody has seen it. The hours are passing.');
        }
        const ex = r === 1 ? tr(' You are close to the dish egg; a scale bar shows 50 micrometers.') : r === 2 ? tr(' You are close to the egg in the tube.') : '';
        const sp = e.clock.rate > 1 && e.clock.id !== 'hours' ? ' ' + tr('The clock is set to {label}: {sentence}', { label: midSentence(e.clock.label), sentence: midSentence(e.clock.sentence) }) : '';
        return s + ex + sp;
      },

      done() {
        return this.reached;
      },

      // step along the day: to the neighbouring moment the dish films mark (the clock holds still a moment)
      actions() {
        return [
          { id: 'earlier', label: tr('Earlier in the day'), disabled: this.T <= 0.01 },
          { id: 'later', label: tr('Later in the day'), disabled: this.T >= T_MAX - 0.01 },
        ];
      },
      onAction(id) {
        const stops = [0, T_PB2 + 0.15, T_PN + 0.5, T_JUX + 0.3, T_FADE - 0.3, T_T2 - 0.4, T_T2 + 0.2, T_MAX];
        const T = this.T;
        let to = T;
        if (id === 'later') to = stops.find((x) => x > T + 0.05) ?? T_MAX;
        else to = [...stops].reverse().find((x) => x < T - 0.05) ?? 0;
        this.T = to;
        holdKey(this); // the clock holds still for two seconds
        latchReached(this, this.T >= T_MAX - 0.005);
      },

      onDrag(p, e) {
        holdFor(this, p.phase);
        if (p.phase === 'end') return;
        if (p.phase === 'start') return;
        const dpx = p.dx * p.scale; // screen pixels, rightward is later
        const perPx = T_MAX / (0.8 * this.e.width);
        this.T = Math.max(0, Math.min(T_MAX, this.T + dpx * perPx));
        latchReached(this, this.T >= T_MAX - 0.005);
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
