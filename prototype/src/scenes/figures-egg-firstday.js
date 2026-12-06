// SPDX-License-Identifier: AGPL-3.0-or-later
//
// WHAT ONLY THE FIRST DAY NEEDS (s6 "the touch, the joining", s7 "the first day"): the part of the egg's story that
// figures-egg.js (the shared egg) does not carry. Everything about the egg itself, its shell, space, skin, fingers,
// granules and their release, the spindle and the polar bodies, the two pronuclei with nucleoli and their meeting, is
// drawn by figures-egg.js (drawEgg); this module adds only what lies on top of it or cuts it.
//
// Locators: "sheet" = docs/research/first-chapter-scene-sheet.md; "note NN" = womb-surround-corpus/notes/NN.
//
// ---------------------------------------------------------------------------------------------------------------------
// DRAWING SHEET (egg frame as in figures-egg.js: centre = ooplasm centre, um, x right, y down)
//
//  structure                    where / size (as drawn)                                 how it is known (setting)                  standing / hand
//  sperm head, outside          4.5 x 2.5 um (figures.js SPERM_HEAD_*), side to the     textbook size; the touch itself:           s6 draws it (animal pencil)
//                               egg's skin at the sperm site (-pi/2 + 0.1235)           no image of it exists                      the skin's line is left open there
//  sperm head, inside           an outline only; it swells after the head is in         "decondenses, swells, becomes the male     white paper (unseen); pace and
//                               (headSwell: 1 -> 2.4 x over two hours)                  pronucleus" (textbook); inside the egg      size of the swelling INVENTED
//                                                                                       nobody has filmed it (note 29 s4, note 12)
//  second polar body            giving-off shown by figures-egg.js (pb2 0..1, spindle  timing 2.5 h cIVF / 3.4-3.5 h ICSI after      dotted (invented): size, place
//                               turning radial, outer set into the body)               sperm / injection (MIO24, BAY; note 29, note 20 2b)
//  first spindle (mitosis 1)    barrel 44 x 20 um (INVENTED) along the plane the two   nuclei fade at 24.6 h, cells at 27.0 h      dish ink for the cells, the spindle
//                               cells part in; 12 little rods in two sets, one from    (note 20 2b); the spindle: textbook,        is invented (dotted barrel, pencil
//                               each parent, side by side, drawn so that they do not   "the chromosomes of both meet on the        fibres); rods: count and look invented
//                               look fused; then the module's spindle parts them       first spindle", no fusion drawn
//  the furrow                   a cut that deepens from both sides, 14 +- 6 min          note 07 2b (WON); sheet beat 14            dish ink; shape and plane INVENTED
//                               (cutOutline); the egg's outline becomes two cells'
//  the two cells                two ellipses inside the same shell, equal (the books   "the books disagree" (note 12 2.13)          dish ink; equal sizes INVENTED
//                               disagree); the shell does not grow
//
// Everything marked INVENTED belongs in the scene's `invented` list.
//
// API
//   cutOutline(R, q, phi, cx, cy)            polygon(s) of the egg as it divides, q 0..1 (1 = two ellipses)
//   drawCutEgg(env, o)                       o.base() draws the whole round egg through figures-egg.js; with q > 0 it is clipped to the
//                                            cells (the round skin and what lies in the cleft are not drawn), the cleft takes the colour of
//                                            the space, and the cells' own outlines are inked. o.x o.y o.q o.phi o.standing 'dish'|'unseen'
//                                            o.key o.alpha. Returns nothing.
//   drawFirstSpindle(env, o)                 metaphase lens with two sets of rods (o.rods = the 0..1 strength, o.meet 0..1) and, after
//                                            o.ana (0..1), figures-egg.js's drawSpindle parting them. o.x o.y o.phi o.alpha o.key
//   headSwell(T, T0)                         scale of the head's outline inside the egg

import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng } from '../draw/rng.js';
import { EGG_R, oolemmaPts, drawSpindle } from './figures-egg.js';

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (x) => x * x * (3 - 2 * x);

/** the head's outline inside the egg: from the day of its joining it swells (INVENTED pace and size; white paper) */
export function headSwell(T, T0, span = 7200) { return 1 + 1.4 * smoothstep(T0, T0 + span, T); }

// ---- the cut ---------------------------------------------------------------
// A circle of radius R becomes two ellipses side by side (each a half of the round egg), by a furrow that deepens from
// both sides. q runs 0..1. The shape is INVENTED (sheet s4 item 8); the outer extent stays the shell.
export function cutOutline(R, q, phi, cx, cy) {
  const s = Math.sqrt(Math.max(0, q * (2 - q)));
  const a = R / (1 + s), d = (R * s) / (1 + s);
  const cs = Math.cos(phi), sn = Math.sin(phi);
  const X = (u, v) => [cx + u * cs - v * sn, cy + u * sn + v * cs];
  if (q >= 0.995) {
    const ell = (sg) => {
      const pts = [];
      for (let k = 0; k < 22; k++) {
        const t = (k / 22) * TAU;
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

const grow = (pts, x, y, k) => pts.map(([px, py]) => [x + (px - x) * k, y + (py - y) * k]);

export function drawCutEgg(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale;
  const q = o.q ?? 0, x = o.x ?? 0, y = o.y ?? 0;
  if (q <= 0) { o.base(); return; }
  const cuts = cutOutline(EGG_R, q, o.phi ?? 0, x, y);
  // the skin's own polygon, a little larger so that its ink falls away with the cleft (fingers are cut at about 1 um)
  const hole = grow(oolemmaPts({ x, y }), x, y, 1 + (1.0 + 1.2 / sc) / EGG_R);
  const poly = (pts) => { pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
  g.save();
  g.beginPath();
  g.rect(x - 4e3, y - 4e3, 8e3, 8e3);
  poly(hole);
  cuts.forEach(poly);
  g.clip('evenodd');
  o.base();
  g.restore();
  const A = o.alpha ?? 1, k = o.key ?? 'cut';
  {
    // the cleft: the space's own colour in the dish, white paper in the tube
    const unseen = o.standing === 'unseen';
    g.save();
    g.beginPath();
    poly(hole);
    cuts.forEach(poly);
    g.clip('evenodd');
    g.fillStyle = unseen ? '#fffdf7' : '#fbf5e6';
    g.globalAlpha = (unseen ? 0.97 : 0.85) * A;
    g.beginPath();
    poly(hole);
    g.fill();
    g.restore();
  }
  cuts.forEach((pts, i) => h.contour(pts, { key: k + i, standing: o.standing ?? 'dish', tag: false, weight: 1, alpha: A, ...(o.standing === 'unseen' ? {} : { wash: false }) }));
}

// ---- the first spindle -----------------------------------------------------
let RODS = null;
function rodSet() {
  if (RODS) return RODS;
  const rng = makeRng(0x6f1d57);
  RODS = [];
  for (let i = 0; i < 12; i++) {
    const grp = i < 6 ? 0 : 1, k = i % 6;
    RODS.push({ grp, v: (k - 2.5) * 5.2 + rng.range(-1.2, 1.2), du: rng.range(-1.5, 1.5), tilt: rng.range(-0.35, 0.35), len: rng.range(4.5, 6.5) });
  }
  return RODS;
}

export function drawFirstSpindle(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale;
  const A = o.alpha ?? 1, phi = o.phi ?? 0, x = o.x ?? 0, y = o.y ?? 0;
  const rods = o.rods ?? 0, ana = o.ana ?? 0, k = o.key ?? 'sp1';
  const cs = Math.cos(phi), sn = Math.sin(phi);
  const X = (u, w) => [x + u * cs - w * sn, y + u * sn + w * cs];
  if (rods > 0.01) {
    const lens = [];
    for (let i = 0; i < 14; i++) { const t = (i / 14) * TAU; lens.push(X(Math.cos(t) * 22, Math.sin(t) * 10)); }
    h.contour(lens, { key: k + '.lens', standing: 'invented', alpha: 0.7 * rods * A, tag: false });
    const meet = ease(o.meet ?? 0);
    g.save();
    g.lineCap = 'round';
    g.lineWidth = 2.2 / Math.max(sc, 1e-3);
    for (const r of rodSet()) {
      const side = r.grp === 0 ? -1 : 1;
      const [x0, y0] = X(side * lerp(7, 1.6, meet) + r.du, r.v * 0.95);
      const ang = phi + Math.PI / 2 + r.tilt;
      g.strokeStyle = r.grp === 0 ? PALETTE.graphite : PALETTE.clay;
      g.globalAlpha = 0.8 * rods * A;
      g.beginPath();
      g.moveTo(x0 - Math.cos(ang) * r.len * 0.5, y0 - Math.sin(ang) * r.len * 0.5);
      g.lineTo(x0 + Math.cos(ang) * r.len * 0.5, y0 + Math.sin(ang) * r.len * 0.5);
      g.stroke();
    }
    g.restore();
  }
  if ((o.anaAlpha ?? 0) > 0.01) {
    drawSpindle(env, { x, y, angle: phi, len: 44, wid: 20, phase: clamp(ana, 0, 1), key: k + '.ana', standing: 'invented', alpha: A * o.anaAlpha });
  }
}
