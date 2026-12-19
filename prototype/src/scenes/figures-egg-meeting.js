// SPDX-License-Identifier: AGPL-3.0-or-later
//
// OWNER: s4, s5 (importers: s4, s5)
// THE SPERM AT THE EGG - what only s4 and s5 (chapter 4, "Meeting") need on top of figures-egg.js: the sperm head with
// its acrosome and the loss of it, the neck and the midpiece, and the channel a head leaves in the zona. The egg itself,
// the corona, the cumulus and the zona are drawn by figures-egg.js (drawEgg / drawCumulus); nothing of them is
// redrawn here. Nothing reads a clock or Math.random; the beat phase comes from the scene.
//
//   import { drawSpermAtEgg, spermParts, drawSlit, slitWalls, ACRO_FRAC } from './figures-egg-meeting.js';
//
// Locators: "note NN" = prenatal-psychology-corpus/notes/NN; CAR/SAD/MOO/SIN/WIL/LAR = the textbooks of note 12;
// YAN22, JIN, MIO12, MIO24 = papers of notes 07, 29, 39.
//
// ---------------------------------------------------------------------------------------------------------------------
// DRAWING SHEET (sperm frame: origin = head centre, u along the sperm toward its front (the egg), v sideways, um)
//
//  structure                 where / size (as drawn)                              how it is known (setting)                 hand
//  head                      oval paddle 4.5 x 2.5 um (figures.js)                 textbook: 4-5 x 2-3 um (CAR); "flattened,   pencil (drawSperm)
//                                                                                  pear-shaped in profile" (WIL); no morphometry (note 12 s2.11)
//  nucleus                   the whole head under the cap, a light grey wash       condensed DNA (CAR); textbook             pencil wash
//  acrosome (a cap)          front 58 % of the head's length (INVENTED point      "half of the nuclear surface" (SAD p. 32)  pencil outline; the
//                            inside the textbooks' range: half (SAD) to two-       to "the front two thirds" (MOO pdf p. 29;  fraction is invented, said so
//                            thirds (MOO, SIN))                                    SIN); note 12 s2.11
//  acrosome's content        a few dozen dots (enzymes: acrosin, hyaluronidase,   textbook (LAR; CAR Box 2.1 lists twelve,    pencil dots; count invented
//                            neuraminidase)                                        mammalian)
//  the loss of the acrosome  0 intact .. 1 reacted. The cap's content leaves in   textbooks: after binding the zona (LAR, SAD, pencil, in a sequence the
//                            small blebs; what remains at the head's side is a     CAR, MOO, WEB; SIN: at the corona too).     scene says is textbook
//                            band (the equatorial segment); the front is now the   Contested: in mice most fertilisers began
//                            inner acrosomal membrane (CAR: "forms the outer       before the zona (JIN); human IVF: from the
//                            surface of most of the sperm head")                   cumulus (YAN22; note 12 s3 row 19, note 39 s6)
//  equatorial segment        the band at the back edge of the cap; the place where textbooks: CAR "equatorial region contacts   pencil, doubled line
//                            the joining with the egg begins (next scene)          microvilli"; SAD "posterior region";
//                                                                                  YAN22 s15 (hamster EM; IZUMO1 moves there)
//  neck                      a short dark joint between head and tail (0.6 um)     connecting piece, "nine segmented rods"    pencil; length invented
//                                                                                  (SIN); no size given
//  midpiece                  first 5 um of the tail (SPERM_MID_L, INVENTED split;  mitochondrial helix (LAR, CAR ch. 1; CAR    pencil ticks; the number
//                            the tail is 50 um in all); a helix of slanted ticks   ch. 2 says "neck"); length: "no source gives" of turns is invented
//                            about 0.4 um apart; 1.4 um wide (invented)            (note 12 s2.11)
//  annulus                   a bar closing the midpiece                            SIN, WIL "terminal ring"                  pencil
//  tail                      figures.js drawSperm: ~50 um, ribbon from 4 px wide   textbook; beat 19 Hz median (dish, note 29   pencil
//                                                                                  s2); the form inside the zona: unknown
//  channel in the zona       a pale strip 2.9 um wide (head width + 0.4, invented) the path (angle, slit, whether it closes):    dotted edges (invented),
//                            from the outer face to the head, dotted edges         no human figure (note 29 s3; note 07 s2b)  paper-light floor
//
// The tail's fate (it lingers outside the egg for about 20 min after the head has joined, then vanishes: MIO24, note 29
// s3) belongs to the next scene; here the tail runs back through the channel, still beating.
//
// Everything marked INVENTED belongs in the scene's `invented` list in plain words.

import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import {
  SPERM_HEAD_L, SPERM_HEAD_W, SPERM_TAIL_L, SPERM_MID_L, SPERM_MID_W, SPERM_AMP, SPERM_WAVELENGTH,
  drawSperm,
} from './figures.js';
import { TAU, clamp } from '../draw/geom.js';


export const ACRO_FRAC = 0.58; // INVENTED, inside "half (SAD) .. two thirds (MOO)"
const CHANNEL_W = SPERM_HEAD_W + 0.4; // INVENTED
const HL = SPERM_HEAD_L / 2, HW = SPERM_HEAD_W / 2;
const UB = HL - ACRO_FRAC * SPERM_HEAD_L; // u of the cap's back edge
const AB = Math.acos(clamp(UB / HL, -1, 1)); // outline parameter at the cap's back edge
const outline = (a) => [Math.cos(a) * HL, Math.sin(a) * HW * (1 - 0.12 * Math.cos(a))]; // as figures.js draws the head
const halfW = (u) => { const c = clamp(u / HL, -1, 1); return Math.sqrt(1 - c * c) * HW * (1 - 0.12 * c); };

// fixed scatter of the acrosome's content: [fu, fv] in the cap, fraction of its length and of its half-width
const DOTS = (() => {
  const out = [];
  let s = 7;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 22; i++) out.push([0.08 + 0.8 * r(), (r() - 0.5) * 1.5, 0.7 + 0.6 * r()]);
  return out;
})();

/** where the parts are, world units, for labels: {acrosome, nucleus, equatorial, neck, midpiece, front, up} (up = unit normal) */
export function spermParts(o) {
  const ca = Math.cos(o.angle ?? 0), sa = Math.sin(o.angle ?? 0);
  const P = (u, v) => [o.x + ca * u - sa * v, o.y + sa * u + ca * v];
  return {
    acrosome: P((UB + HL) / 2 + 0.2, 0),
    nucleus: P((UB - HL) / 2 - 0.1, 0),
    equatorial: P(UB, HW * 0.55),
    neck: P(-HL - 0.3, 0),
    midpiece: P(-HL - SPERM_MID_L / 2, 0),
    front: P(HL, 0),
    normal: [-sa, ca],
  };
}

/**
 * The sperm: figures.js drawSperm (head, tail) plus, when the head is >= 12 px long, the nucleus, the acrosome and its
 * loss, and from about 45 px the neck and the midpiece's helix.
 *   o.x o.y o.angle o.phase o.color o.key as drawSperm;  o.acro 0 intact .. 1 reacted (default 0)
 */
export function drawSpermAtEgg(env, o) {
  drawSperm(env, { x: o.x, y: o.y, angle: o.angle, phase: o.phase, color: o.color, key: o.key, tag: o.tag });
  const h = env.hand, sc = env.view.scale;
  if (sc * SPERM_HEAD_L < 12) return;
  if (h.offscreen({ x0: o.x - 10, x1: o.x + 10, y0: o.y - 10, y1: o.y + 10 }, 10)) return;
  const g = h.ctx, kpx = 1 / sc;
  const ang = o.angle ?? 0, ca = Math.cos(ang), sa = Math.sin(ang);
  const P = (u, v) => [o.x + ca * u - sa * v, o.y + sa * u + ca * v];
  const react = clamp(o.acro ?? 0, 0, 1);
  const A = o.alpha ?? 1;
  const key = o.key ?? 'sperm';
  const poly = (list) => { g.beginPath(); list.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };

  // nucleus: the head's rear part always; the front too once the cap's content has gone
  const rear = [];
  for (let i = 0; i <= 14; i++) { const a = AB + (i / 14) * (TAU - 2 * AB); const q = outline(a); rear.push(P(q[0], q[1])); }
  g.save();
  g.fillStyle = PALETTE.graphite;
  g.globalAlpha = 0.13 * A;
  poly(rear); g.fill();
  // cap
  const cap = [];
  for (let i = 0; i <= 10; i++) { const a = -AB + (i / 10) * 2 * AB; const q = outline(a); cap.push(P(q[0], q[1])); }
  g.fillStyle = react < 0.5 ? PALETTE.apricot : PALETTE.graphite;
  g.globalAlpha = (react < 0.5 ? 0.26 * (1 - react * 1.6) : 0.13 * (react - 0.5) * 2) * A;
  poly(cap); g.fill();
  g.restore();

  // the cap's back edge (the equatorial segment: a doubled line once the front is gone)
  const bow = 0.18;
  const edge = (du, w, al) => h.stroke([P(UB + du, -halfW(UB + du) * 0.96), P(UB + du + bow, 0), P(UB + du, halfW(UB + du) * 0.96)], { key: key + '.ab' + w, standing: 'animal', tag: false, weight: 0.9, alpha: al * A });
  edge(0, 0, 0.9);
  if (react > 0.35) edge(-0.28, 1, 0.8 * smoothstep(0.35, 0.9, react));

  if (sc * SPERM_HEAD_L >= 40) {
    // the content of the cap: dots that thin out and drift forward as the cap opens; blebs at its front edge
    g.save();
    g.fillStyle = PALETTE.graphite;
    g.strokeStyle = PALETTE.graphite;
    const rd = Math.max(0.07 * 1, 0.9 * kpx);
    g.globalAlpha = 0.5 * (1 - smoothstep(0.1, 0.8, react)) * A;
    g.beginPath();
    for (const d of DOTS) {
      const u = UB + d[0] * (HL - UB) + react * 1.1 * d[2], v = d[1] * halfW(Math.min(u, HL - 0.05)) * 0.8;
      const q = P(u, v);
      g.moveTo(q[0] + rd, q[1]); g.arc(q[0], q[1], rd, 0, TAU);
    }
    g.fill();
    const bl = react * (1 - react) * 4;
    if (bl > 0.05) {
      g.globalAlpha = 0.55 * Math.min(1, bl) * A;
      g.lineWidth = 0.8 * kpx;
      g.beginPath();
      for (let i = 0; i < 9; i++) {
        const a = -AB * 0.9 + (i / 8) * AB * 1.8;
        const q0 = outline(a), out = 0.25 + 0.55 * react * (0.6 + 0.4 * ((i * 5) % 3));
        const q = P(q0[0] + Math.cos(a) * out * 1.3, q0[1] + Math.sin(a) * out * 1.3);
        const r = (0.17 + 0.07 * ((i * 7) % 3)) * 0.9;
        g.moveTo(q[0] + r, q[1]); g.arc(q[0], q[1], r, 0, TAU);
      }
      g.stroke();
    }
    g.restore();
  }

  if (sc * SPERM_MID_W >= 14) {
    // the neck and the midpiece (mitochondrial helix); the tail's centreline as drawSperm has it
    const ph = o.phase ?? 0;
    const wave = (s) => SPERM_AMP * (0.25 + 0.75 * Math.min(1, s / (SPERM_TAIL_L * 0.6))) * Math.sin(TAU * (s / SPERM_WAVELENGTH - ph));
    const T = (s, v = 0) => {
      const c = P(-(HL + s), wave(s)), c2 = P(-(HL + s + 0.06), wave(s + 0.06));
      const tx = c2[0] - c[0], ty = c2[1] - c[1], l = Math.hypot(tx, ty) || 1;
      return [c[0] - (ty / l) * v, c[1] + (tx / l) * v, tx / l, ty / l];
    };
    g.save();
    g.lineCap = 'round';
    g.strokeStyle = PALETTE.graphite;
    g.lineWidth = Math.max(0.9 * kpx, 0.06);
    g.globalAlpha = 0.55 * A;
    g.beginPath();
    for (let s = 0.8; s < SPERM_MID_L - 0.25; s += 0.42) {
      const a = T(s, -SPERM_MID_W * 0.42), b = T(s + 0.38, SPERM_MID_W * 0.42);
      g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
    }
    g.stroke();
    // the neck: a small dark joint; the annulus: a bar across the midpiece's end
    g.lineWidth = Math.max(1.8 * kpx, 0.2);
    g.globalAlpha = 0.7 * A;
    g.beginPath();
    const n0 = T(0.25, -SPERM_MID_W * 0.38), n1 = T(0.25, SPERM_MID_W * 0.38);
    g.moveTo(n0[0], n0[1]); g.lineTo(n1[0], n1[1]);
    const a0 = T(SPERM_MID_L, -SPERM_MID_W * 0.7), a1 = T(SPERM_MID_L, SPERM_MID_W * 0.7);
    g.moveTo(a0[0], a0[1]); g.lineTo(a1[0], a1[1]);
    g.stroke();
    g.restore();
  }
}

/** left and right walls of a channel of full width w along a centre polyline (world units) */
export function slitWalls(pts, w = CHANNEL_W) {
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l; ty /= l;
    L.push([pts[i][0] - ty * w / 2, pts[i][1] + tx * w / 2]);
    R.push([pts[i][0] + ty * w / 2, pts[i][1] - tx * w / 2]);
  }
  return { L, R };
}

/**
 * The channel the head has made in the zona (invented path and width): a paper-light strip with dotted edges.
 *   o.pts the centre line from the outer face to the tip; o.width default CHANNEL_W; o.key; o.alpha
 */
export function drawSlit(env, o) {
  const pts = o.pts;
  if (!pts || pts.length < 2) return;
  const h = env.hand, g = h.ctx;
  const A = o.alpha ?? 1;
  const { L, R } = slitWalls(pts, o.width ?? CHANNEL_W);
  g.save();
  g.fillStyle = '#fbf5e6';
  g.globalAlpha = 0.9 * A;
  g.beginPath();
  L.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
  for (let i = R.length - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]);
  g.closePath();
  g.fill();
  g.restore();
  const key = o.key ?? 'slit';
  h.stroke(L, { key: key + '.l', standing: 'invented', alpha: 0.85 * A, weight: 1, tag: false });
  h.stroke(R, { key: key + '.r', standing: 'invented', alpha: 0.85 * A, weight: 1, tag: false });
}
