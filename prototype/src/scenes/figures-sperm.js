// SPDX-License-Identifier: AGPL-3.0-or-later
//
// THE SPERM, CLOSE - one living sperm drawn large, part by part, for s2 ("Carried"), rung "One sperm". World units are
// micrometres (um). Nothing here reads a clock or Math.random: the pose is a function of `phase` (cycles) the scene passes in.
// figures.js and its drawSperm (the small generic figure other scenes use) are left as they are; this module only adds the
// close view and does not replace them.
//
//   import { drawSpermDetail, spermDetailAnchors, SPERM_PART_IDS } from './figures-sperm.js';
//
// Locators: "note NN" = womb-surround-corpus/notes/NN; CAR/LAR/SAD/MOO/SIN/WIL = the textbooks of note 12 (Carlson, Larsen,
// Sadler, Moore, Singh, Williams); the library files are read for excerpts only.
//
// ---------------------------------------------------------------------------------------------------------------------
// DRAWING SHEET (sperm frame: origin = centre of the head, u forward along the heading, v sideways, micrometres)
//
//  part                      where / size as drawn                                  how it is known                                      hand
//  whole cell                head 4.5 + tail 50 = about 55 um; (60 um in SIN)        textbook: CAR "head 4-5 um, tail about 50 um",      pencil (animal): textbook sizes,
//                                                                                    SIN p. 29-31 "60 um" (note 12 2.11; CAR ch. 1)       the weakest thing wins
//  head                      4.5 x 2.5 um, a flattened paddle: oval from the front,  CAR "2 to 3 um wide and 4 to 5 um long"; WIL        pencil; mid-range sizes chosen,
//                            fuller toward the back (pear-shaped from the side)      "flattened anteriorly ... pear-shaped in profile"   the pear line is ours
//  nucleus                   fills the head behind the cap; condensed (dark wash)    CAR "nucleus condensed (protamines, -SS- bonds)";    pencil; colour ours
//                                                                                    LAR "head contains the condensed nucleus"
//  acrosome (cap)            a cap over the front of the nucleus; drawn over 0.6     SAD p. 32 "covers half of the nuclear surface";      pencil; 0.6 is a mid-point of two
//                            of the head's length (half to two thirds)               MOO pdf p. 29 "front two thirds"; SIN "two third"    books that differ; thickness ours
//  neck (connecting piece)   joins head and tail at the back of the head, drawn      SIN "nine segmented rod-like structures, in the      pencil; length 1 um is ours
//                            1 um long with the centriole in a notch of the head     implantation fossa"; WIL "centrioles as a series      (no source gives it); centriole
//                                                                                    of vertebra-like rings"; CAR "midpiece containing    size ours
//                                                                                    the centrioles"
//  midpiece                  from 1 to 6 um of the tail, 1.2 um across, wrapped in   LAR "large, helical mitochondria ... generates        pencil; length (5 um), width and the
//                            a helix of mitochondria (12 turns drawn)                 energy for swimming"; MOO "kragenartige Huelle um    count of turns are ours: "midpiece
//                                                                                    den Anfangsteil des Schwanzfadens"; note 12 2.11:      length, mitochondria count: no source"
//                                                                                    length and count not given
//  annulus (ring)            a dark ring across the tail at the end of the midpiece  SIN, WIL "terminal ring", SAD Fig. 2.24 "ring          pencil; the ring is drawn
//                                                                                    structure"                                           short and dark
//  principal piece           from 6 to 46 um, 1.0 tapering to 0.6 um across; a       SIN Fig. 3.12: axoneme + "nine coarser petal-shaped  pencil; lengths (40 um) and the
//                            fibrous sheath (faint ribs) round the axoneme           fibrils" + fibrous sheath; MOO "Hauptstueck"; tail    taper are ours; flagellum radius
//                                                                                    radius about 0.5 um (model input, OOI14, note 29 2) about 0.5 um is a model input
//  end piece                 from 46 to 50 um, a naked thread 0.3 um across          WIL "the fibrils of the end-piece appear naked";     pencil; length (4 um) is ours
//                                                                                    MOO "Endstueck" (note 12 2.11)
//  plasma membrane           one thin skin round the whole cell, drawn as a faint    textbook (CAR: head membrane "partitioned into       pencil, faint, offset 0.12 um
//                            line just outside the outline                           domains"); SAD p. 40 "left on the egg surface"
//  the beat                  a bend runs from the neck to the tip. Swimming in a      19 Hz, wavelength 31 um (water-like, 205 cells);     the form is the same pencil; the
//                            watery fluid: 19 Hz, 31 um; in a mucus-like fluid:       10 Hz, 17 um (mucus-like, 119 cells) (GAL19, note    bend size (3.5 um) is ours
//                            10 Hz, 17 um. Ripe ("hyperactivated"): lower beat, wider  29 2); hyperactivated: median 17.9 -> 11.7 Hz, 34
//                            and one-sided bends (the size 8.4 um and the one-sided   cells, drug-induced, head adhered, 21 C (OOI14);
//                            bias are ours)                                           "larger-amplitude, asymmetric" (note 07 con.sperm-journey)
//  cross sections (insets)   the tail cut across, drawn about 4 times larger than     SIN Fig. 3.12 (nine petal-shaped outer fibres, the   pencil; schematic, "not to scale"
//                            the scale: axoneme (nine doublets and a central pair)    axoneme); LAR (microtubules); CAR (mitochondrial
//                            in the middle, nine outer fibres, mitochondria round     helix)
//                            it in the midpiece
//
// What is NOT drawn because the sources do not carry it: the roll of the head (its sense is contested; note 19 / note 22),
// the exact shape of the head seen from the side, the length of midpiece, principal piece and end piece, the number of
// mitochondria. Everything marked "ours" belongs in the scene's `invented` list in plain words.
//
// The scale bar of the rung is honest for the whole (about 55 um) and the head (4.5 x 2.5 um): textbook sizes. The places where
// midpiece, principal piece and end piece begin are our proportions and are drawn with a tiny dotted tick.
// ---------------------------------------------------------------------------------------------------------------------

import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;

export const HEAD_L = 4.5, HEAD_W = 2.5; // um, textbook mid-range (CAR 4-5 x 2-3)
export const TAIL_L = 50; // um, textbook (CAR)
const NECK_END = 1, MID_END = 6, PRIN_END = 46; // um of tail from the back of the head: OURS
const CAP = 0.6; // fraction of the head length under the acrosome: 0.5 (SAD) to 0.67 (MOO)
export const SPERM_PART_IDS = ['head', 'acrosome', 'neck', 'midpiece', 'principal', 'end', 'membrane'];

/** The tail's centreline across the beat: s = um along the tail from the back of the head; returns the sideways offset (um). */
function waveV(s, phase, mode, lambda) {
  const ripe = mode === 'ripe';
  const A = ripe ? 8.4 : 3.5;
  const bias = ripe ? 0.5 * A : 0;
  const en = ripe ? 0.2 + 0.8 * Math.min(1, s / (TAIL_L * 0.55)) : 0.25 + 0.75 * Math.min(1, s / (TAIL_L * 0.6));
  return A * en * Math.sin(TAU * (s / lambda - phase)) + bias * Math.pow(s / TAIL_L, 1.5);
}

/** The whole pose: place(u, v), centreline points, normals. All in world um (the sperm's own size times `mag`). */
function pose(o) {
  const mag = o.mag ?? 1;
  const ang = o.angle ?? 0, ca = Math.cos(ang), sa = Math.sin(ang);
  const lambda = o.lambda ?? 31;
  // the head's centre sits so that the whole cell is centred on (x, y)
  const back = o.headAt ? 0 : (HEAD_L / 2 + TAIL_L) / 2 - HEAD_L / 2; // headAt: (x, y) is the centre of the head, not of the cell
  const ox = o.x + ca * back * mag, oy = o.y + sa * back * mag;
  const place = (u, v) => [ox + (ca * u - sa * v) * mag, oy + (sa * u + ca * v) * mag];
  const sAt = (s) => [-(HEAD_L / 2 + s), waveV(s, o.phase ?? 0, o.mode, lambda)];
  const dv0 = (waveV(0.6, o.phase ?? 0, o.mode, lambda) - waveV(0, o.phase ?? 0, o.mode, lambda)) / 0.6;
  const yaw = -Math.atan(dv0) * 0.6; // the head follows the start of the bend a little
  const P = (s) => { const [u, v] = sAt(s); return place(u, v); };
  const T = (s) => { // unit tangent (world), pointing back along the tail
    const a = P(Math.max(0, s - 0.4)), b = P(Math.min(TAIL_L, s + 0.4));
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  const hp = (u, v) => place(u * Math.cos(yaw) - v * Math.sin(yaw), u * Math.sin(yaw) + v * Math.cos(yaw)); // a head point
  return { place, P, T, hp, mag, yaw, ox, oy, ang };
}

/** Where each part is (world um) at this pose, for labels and hold-cards. r = a radius that covers the part. */
export function spermDetailAnchors(o) {
  const p = pose(o);
  const m = p.mag;
  const at = (s) => { const q = p.P(s); return { x: q[0], y: q[1] }; };
  const h = p.hp(0, 0);
  const ac = p.hp(HEAD_L * 0.5 - 0.5, 0);
  return {
    head: { x: p.hp(-0.6, 0)[0], y: p.hp(-0.6, 0)[1], r: 1.5 * m },
    acrosome: { x: ac[0], y: ac[1], r: 1.1 * m },
    neck: { ...at(0.5), r: 0.9 * m },
    midpiece: { ...at((NECK_END + MID_END) / 2), r: 2.1 * m },
    principal: { ...at(26), r: 12 * m },
    end: { ...at(48), r: 3 * m },
    membrane: { x: p.hp(0.2, -HEAD_W / 2 * 1.05)[0], y: p.hp(0.2, -HEAD_W / 2 * 1.05)[1], r: 0.7 * m },
    centre: { x: h[0], y: h[1] },
    tip: at(TAIL_L),
    annulus: at(MID_END),
    mag: m,
  };
}

// ---- a cross section of the tail, drawn larger than the scale (schematic) ---------------------------------------
function drawSection(env, o) {
  const h = env.hand, g = h.ctx, k = o.key;
  const R = o.r; // um as drawn
  const circ = (cx, cy, r, n = 20) => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * TAU) * r, cy + Math.sin((i / n) * TAU) * r]);
  const a = o.alpha ?? 1;
  if (o.mito) {
    // mitochondria: a ring of short thick pieces round the outer fibres
    h.contour(circ(o.x, o.y, R, 26), { key: k + '.o', standing: 'animal', wash: PALETTE.clay, washAlpha: 0.28 * a, alpha: a, tag: false, weight: 0.9 });
    h.contour(circ(o.x, o.y, R * 0.66, 22), { key: k + '.i', standing: 'animal', wash: PALETTE.cream, washAlpha: 0.5 * a, alpha: a, tag: false, weight: 0.8 });
  } else {
    h.contour(circ(o.x, o.y, R, 24), { key: k + '.o', standing: 'animal', wash: PALETTE.cream, washAlpha: 0.4 * a, alpha: a, tag: false, weight: 0.9 });
  }
  const sc = env.view.scale;
  g.save();
  g.globalAlpha = 0.85 * a;
  g.strokeStyle = PALETTE.graphite;
  g.fillStyle = PALETTE.graphite;
  g.lineWidth = 1 / sc;
  // nine outer fibres (petal-shaped), nine doublets (small rings), a central pair
  const rf = R * (o.mito ? 0.5 : 0.7), rd = R * (o.mito ? 0.3 : 0.38);
  for (let i = 0; i < 9; i++) {
    const t = (i / 9) * TAU + 0.2;
    const fx = o.x + Math.cos(t) * rf, fy = o.y + Math.sin(t) * rf;
    g.beginPath(); g.ellipse(fx, fy, R * 0.13, R * 0.085, t, 0, TAU); g.globalAlpha = 0.35 * a; g.fill(); g.globalAlpha = 0.85 * a; g.stroke();
    const dx = o.x + Math.cos(t) * rd, dy = o.y + Math.sin(t) * rd;
    g.beginPath(); g.arc(dx, dy, R * 0.065, 0, TAU); g.stroke();
  }
  g.beginPath(); g.arc(o.x - R * 0.055, o.y, R * 0.05, 0, TAU); g.stroke();
  g.beginPath(); g.arc(o.x + R * 0.055, o.y, R * 0.05, 0, TAU); g.stroke();
  g.restore();
}

/**
 * Draw the sperm. o: { x, y, angle, phase, mode 'swim' | 'ripe', lambda (um; 31 water-like, 17 mucus-like), key, alpha,
 * sections (true: the two small cross sections), mag (default 1) }. Returns the anchors (see spermDetailAnchors).
 */
function paint(env, o) {
  const h = env.hand, g = h.ctx, sc = env.view.scale;
  const key = o.key ?? 'sd';
  const a = o.alpha ?? 1;
  const mag = o.mag ?? 1;
  const p = pose(o);
  const anc = spermDetailAnchors(o);
  const pxPerUm = sc * mag;
  const hl = HEAD_L, hw = HEAD_W;
  // ---- the tail: a ribbon in four parts, by arclength
  const width = (s) => {
    if (s < NECK_END) return lerp(0.9, 1.2, smoothstep(0, NECK_END, s));
    if (s < MID_END) return 1.2;
    if (s < PRIN_END) return lerp(1.0, 0.6, (s - MID_END) / (PRIN_END - MID_END));
    return lerp(0.6, 0.3, smoothstep(PRIN_END, TAIL_L, s));
  };
  const ribbon = (s0, s1, step, k0 = 1) => {
    const L = [], R = [];
    for (let s = s0; s <= s1 + 1e-6; s += step) {
      const q = p.P(s), t = p.T(s), w = (width(s) / 2) * mag * k0;
      L.push([q[0] - t[1] * w, q[1] + t[0] * w]);
      R.push([q[0] + t[1] * w, q[1] - t[0] * w]);
    }
    return L.concat(R.reverse());
  };
  const fine = Math.max(0.5, Math.min(2.5, 14 / pxPerUm)); // um step along the tail
  // principal piece (and its fibrous sheath: a few faint ribs, only when big enough)
  h.contour(ribbon(MID_END, PRIN_END, fine * 1.6), { key: key + '.pp', standing: 'animal', wash: PALETTE.cream, washAlpha: 0.32, alpha: a, tag: false, weight: 0.85 });
  // end piece: a naked thread
  h.stroke(Array.from({ length: 6 }, (_, i) => p.P(PRIN_END + (i / 5) * (TAIL_L - PRIN_END))), { key: key + '.ep', standing: 'animal', alpha: a, tag: false, weight: 0.9 });
  // the midpiece with its helix of mitochondria
  h.contour(ribbon(NECK_END, MID_END, fine * 0.6), { key: key + '.mp', standing: 'animal', wash: PALETTE.clay, washAlpha: 0.3, alpha: a, tag: false, weight: 0.95 });
  // the neck
  h.contour(ribbon(0, NECK_END, 0.25), { key: key + '.nk', standing: 'animal', wash: PALETTE.cream, washAlpha: 0.45, alpha: a, tag: false, weight: 0.85 });
  // fine marks drawn straight on the canvas, in pencil colour: the axoneme's line, the sheath's ribs, the helix, the ring
  g.save();
  g.strokeStyle = PALETTE.graphite;
  g.lineCap = 'round';
  g.globalAlpha = a;
  if (pxPerUm > 5) {
    g.lineWidth = 1 / sc;
    // the axoneme: a thin line down the middle
    g.globalAlpha = 0.5 * a;
    g.beginPath();
    for (let s = 1; s <= 47; s += 1) { const q = p.P(s); if (s === 1) g.moveTo(q[0], q[1]); else g.lineTo(q[0], q[1]); }
    g.stroke();
    // the ribs of the fibrous sheath: short faint ticks across the principal piece
    if (pxPerUm > 9) {
      g.globalAlpha = 0.22 * a;
      g.beginPath();
      for (let s = MID_END + 1; s < PRIN_END - 2; s += 1.1) {
        const q = p.P(s), t = p.T(s), w = (width(s) / 2) * mag * 0.8;
        g.moveTo(q[0] - t[1] * w, q[1] + t[0] * w); g.lineTo(q[0] + t[1] * w, q[1] - t[0] * w);
      }
      g.stroke();
    }
    // the helix: slanted strokes across the midpiece (12 turns drawn)
    g.globalAlpha = 0.65 * a;
    g.lineWidth = 1.2 / sc;
    g.beginPath();
    const turns = 12;
    for (let i = 0; i < turns; i++) {
      const s0 = NECK_END + ((i + 0.1) / turns) * (MID_END - NECK_END), s1 = s0 + 0.28;
      const q0 = p.P(s0), t0 = p.T(s0), q1 = p.P(s1), t1 = p.T(s1), w = 0.5 * 1.2 * mag;
      g.moveTo(q0[0] - t0[1] * w, q0[1] + t0[0] * w); g.lineTo(q1[0] + t1[1] * w, q1[1] - t1[0] * w);
    }
    g.stroke();
    // the ring at the end of the midpiece
    const qa = p.P(MID_END), ta = p.T(MID_END), wa = 0.78 * mag;
    g.globalAlpha = 0.9 * a;
    g.lineWidth = 2.2 / sc;
    g.beginPath(); g.moveTo(qa[0] - ta[1] * wa, qa[1] + ta[0] * wa); g.lineTo(qa[0] + ta[1] * wa, qa[1] - ta[0] * wa); g.stroke();
  }
  g.restore();
  // ---- the head
  const hp = p.hp;
  const out = (k = 1, from = 0, to = TAU, n = 28) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = from + ((to - from) * i) / n;
      pts.push(hp(Math.cos(t) * (hl / 2) * k, Math.sin(t) * (hw / 2) * (1 + 0.14 * -Math.cos(t)) * k));
    }
    return pts;
  };
  const headFull = out(1, 0, TAU, 32).slice(0, -1);
  // the membrane: a faint line just outside the head
  if (pxPerUm > 6) h.contour(out(1.07, 0, TAU, 32).slice(0, -1), { key: key + '.mb', standing: 'animal', alpha: 0.5 * a, tag: false, weight: 0.55 });
  h.wash(headFull, { key: key + '.hw', color: PALETTE.cream, washAlpha: 0.4 * a, layers: 1, edge: false });
  // nucleus: everything behind the cap, condensed (darker)
  const a0 = Math.acos(clampc((hl / 2 - CAP * hl) / (hl / 2))); // where the cap ends on the outline
  const capOut = out(1, -a0, a0, 14);
  const capIn = [];
  for (let i = 14; i >= 0; i--) {
    const t = -a0 + ((2 * a0) * i) / 14, k = lerp(0.7, 1, smoothstep(a0 * 0.55, a0, Math.abs(t)));
    capIn.push(hp(Math.cos(t) * (hl / 2) * k, Math.sin(t) * (hw / 2) * (1 + 0.14 * -Math.cos(t)) * k));
  }
  const nucleus = capIn.slice().reverse().concat(out(0.94, a0, TAU - a0, 14).slice(1, -1));
  h.wash(nucleus, { key: key + '.nu', color: PALETTE.dusk, washAlpha: 0.42 * a, layers: 2, edge: false });
  // the acrosome cap
  const cap = capOut.concat(capIn);
  h.contour(cap, { key: key + '.ac', standing: 'animal', wash: PALETTE.apricot, washAlpha: 0.55 * a, alpha: a, tag: false, weight: 0.8 });
  // the head outline = the plasma membrane
  h.contour(headFull, { key: key + '.h', standing: 'animal', alpha: a, tag: false, weight: 1.15 });
  // the centriole in the notch at the back of the head: two short bars, one across, one along
  if (pxPerUm > 7) {
    g.save();
    g.strokeStyle = PALETTE.ink;
    g.lineCap = 'round';
    g.globalAlpha = 0.8 * a;
    g.lineWidth = 1.5 / sc;
    const c1 = hp(-hl / 2 + 0.05, -0.3), c2 = hp(-hl / 2 + 0.05, 0.3);
    g.beginPath(); g.moveTo(c1[0], c1[1]); g.lineTo(c2[0], c2[1]); g.stroke();
    const q0 = p.P(0.15), q1 = p.P(0.75);
    g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.stroke();
    g.restore();
  }
  // ticks where the parts begin: our proportions, so a dotted tick, not a line
  if (pxPerUm > 6) {
    for (const [s, kk] of [[NECK_END, 'n'], [PRIN_END, 'e']]) {
      const q = p.P(s), t = p.T(s), w = 0.9 * mag;
      h.stroke([[q[0] - t[1] * w, q[1] + t[0] * w], [q[0] + t[1] * w, q[1] - t[0] * w]], { key: key + '.tk' + kk, standing: 'invented', alpha: 0.9 * a, tag: false, smooth: false });
    }
  }
  // two cross sections beside the tail: spec = [[s, du, dv], ...] (um along the tail, then forward and sideways in the sperm's frame)
  if (o.sections && pxPerUm > 7) {
    const spec = o.sectionSpec ?? [[3.6, -3, 10], [25, 0, 11.5]];
    const ca = Math.cos(p.ang), sa = Math.sin(p.ang);
    const pts = spec.map(([s, du, dv]) => { const q = p.P(s); return [q[0] + (ca * du - sa * dv) * mag, q[1] + (sa * du + ca * dv) * mag, q[0], q[1]]; });
    pts.forEach((pp, i) => {
      h.stroke([[pp[2], pp[3]], [pp[0], pp[1]]], { key: key + '.sl' + i, standing: 'invented', alpha: 0.55 * a, tag: false, smooth: false });
      drawSection(env, { x: pp[0], y: pp[1], r: 1.9 * mag, mito: i === 0, key: key + '.sx' + i, alpha: a });
    });
    anc.sectionMid = { x: pts[0][0], y: pts[0][1], r: 2.4 * mag };
    anc.sectionPrin = { x: pts[1][0], y: pts[1][1], r: 2.4 * mag };
  }
  return anc;
}

/**
 * Draw the sperm, and optionally the head again, enlarged, in a round lens: o.lens = { x, y, r (um), mag }.
 * o: { x, y, angle, phase, mode 'swim' | 'ripe', lambda (um; 31 water-like, 17 mucus-like), key, alpha, sections (true: two small
 * cross sections), sectionSpec, mag (default 1), lens }. Returns the anchors (see spermDetailAnchors); anc.lens = anchors of the head
 * in the lens.
 */
export function drawSpermDetail(env, o) {
  const anc = paint(env, o);
  if (o.lens) {
    const h = env.hand, g = h.ctx, L = o.lens, a = o.alpha ?? 1, sc = env.view.scale;
    const lo = { x: L.x + (L.ox ?? 0), y: L.y, angle: 0, phase: o.phase, mode: o.mode, lambda: o.lambda, mag: L.mag, headAt: true, alpha: a, key: (o.key ?? 'sd') + '.lens' };
    g.save();
    g.beginPath(); g.arc(L.x, L.y, L.r, 0, TAU);
    g.globalAlpha = 0.9 * a; g.fillStyle = PALETTE.paper; g.fill();
    g.clip();
    paint(env, lo);
    g.restore();
    const ring = Array.from({ length: 36 }, (_, i) => [L.x + Math.cos((i / 36) * TAU) * L.r, L.y + Math.sin((i / 36) * TAU) * L.r]);
    h.contour(ring, { key: (o.key ?? 'sd') + '.lring', standing: 'animal', alpha: a, tag: false, weight: 1.2 });
    anc.lens = spermDetailAnchors(lo);
    anc.lens.circle = { x: L.x, y: L.y, r: L.r };
    void sc;
  }
  return anc;
}

function clampc(x) { return Math.max(-1, Math.min(1, x)); }
