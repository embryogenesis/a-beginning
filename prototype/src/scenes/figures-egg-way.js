// SPDX-License-Identifier: AGPL-3.0-or-later
//
// THE EGG'S WAY OUT OF THE OVARY AND INTO THE TUBE - the geometry and the timetable that chapter 3 (s3.js) draws with:
// the ovary with the follicle before and after it lets go, the stigma and its opening, the fluid and the sticky strands
// that leave with the cloud, the track the cloud takes from the stigma through the fringes and the funnel into the wide
// part, and the strip's mapping of time. The egg and its cloud are figures-egg.js; the tube's walls and folds are s3.js.
//
// World units are micrometres, the tube frame of s3 (x along the tube, the ovary at the left, y down). Nothing here reads a
// clock or Math.random: every function is a pure function of the scene's world seconds T.
//
// DRAWING SHEET (what is drawn, how it is known, in which hand; "invented" = in the scene's `invented` list)
//
//  structure / moment              as drawn                                          how it is known (setting)                              hand
//  follicle before it opens        a smooth, taut bag, wall in three layers, pink,   "almost 2 cm" (CAR), "25 mm or more" (SAD p. 29),       specimen pencil; the size on the page
//                                  bulging "like a blister" over the surface;        "bis zu 2,5 cm" (MOO); "visibly pink and edematous"    is ours (a part of it, about 3 mm wide)
//                                  the egg and its cloud float free in its fluid     (LAR), blister (CAR); egg and some cloud float free
//                                                                                    in the fluid shortly before (MOO). textbooks
//  stigma, its opening             a nipple with two lips that draw apart            "an avascular spot" (SAD p. 35, MOO), "nipple-shaped   specimen pencil; the width of the opening,
//                                                                                    protrusion" (LAR); width: no source                     its widening and its time are ours
//  rupture                         slow: no burst; the bag sinks as the egg and      "Rupture of the follicle is not explosive", the cloud  invented in pace (the books give no time;
//                                  cloud are pushed out onto the surface             "slowly extruded onto the surface" (LAR); "within      CAR: "within minutes" the cumulus detaches)
//                                                                                    minutes after rupture" the cumulus detaches (CAR)
//  fluid that leaves with it       a pale wash spreading over the surface near the   the egg is "flushed out by intrafollicular pressure"    invented look (dotted pencil)
//                                  stigma and fading                                 with the antral fluid (MOO); amount, spread: no source
//  sticky strands                  faint dotted strands between the cloud and the    the cloud's matrix is sticky; the fringe "scrapes" it  invented look (dotted pencil)
//                                  stigma, and between the cloud and the hairs       off (LAR, CAR, MOO "Fegen"); in the hamster the matrix
//                                  of the fringes that hold it                       must stick to the tips of the cilia (TAL99, TAL05)
//  the track                       a faint dotted line from the stigma through the   ours: where the egg goes is known only as "into the      invented (dotted)
//                                  opening, along the middle of the tube to the      funnel, to the wide part, to the outer third of it";
//                                  place where it waits and on to the narrow part    the line is a drawing of that, not a path measured
//  the passage, timed              release 0 to 150 s, picked up 150 to 300 s,       woman: nothing timed (GOR98: "slow"). mouse: into the   invented pace (listed in the scene)
//                                  through the funnel and on 300 to 540 s            opening within "a few to a dozen sec", fringe to the
//                                                                                    lower wide part 139 s (34 to 222) (HIN25, note 22).
//                                                                                    hamster: glides 50-60 um/s over the funnel (TAL99)
//  the wait                        from 540 s on; the strip runs to 3 days           unfertilised eggs recovered from women stayed about    the strip's ticks: 12 h and 24 h are textbook
//                                                                                    72 h in the wide part (CRO78, abstract, note 29);       windows (note 12 §2.8); 3 days is CRO78
//                                                                                    textbooks: fertilisable 12-24 h
//
// Locators: CAR, LAR, SAD, MOO, SIN, WIL = the textbooks of corpus note 12 (§2.6, §2.7); GOR98 = corpus note 39 §0 item 5;
// HIN25, WL21 = corpus note 22; CRO78 = corpus note 29; TAL99, TAL05 = corpus note 56.

import { tr, trn } from '../i18n/i18n.js';
import { smoothstep, makeRng } from '../draw/rng.js';
import { PALETTE } from '../draw/paper.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;

// ---- the timetable (world seconds since the moment before the follicle opens; ours except where the sheet says) ----
export const T_OPEN = 20; // the opening begins to draw apart
export const T_OUT = 150; // the egg and its cloud lie on the surface: the release is over
export const T_GRIP = 215; // the cloud has been swept and held: it starts to glide to the opening
export const T_IN = 300; // the cloud enters the opening of the funnel
export const T_HELD = 540; // the cloud comes to circle in the wide part
export const H = 3600;
export const T_STRIP_MAX = 72 * H; // the strip's end: CRO78's about 72 h in the wide part

export const STAGES = ['release', 'pickup', 'funnel', 'held'];
export const stageOf = (T) => (T < T_OUT ? 0 : T < T_IN ? 1 : T < T_HELD ? 2 : 3);
export const STAGE_WORDS = [tr('Leaving the follicle'), tr('Taken up by the fringes'), tr('Through the funnel, into the wide part'), tr('Held in the wide part')];

// ---- the tube's middle line (shared with s3) ----
export const cl = (x) => [x, 650 * Math.sin(x / 4000) + 220 * Math.sin(x / 1500)];

// ---- the ovary and the follicle (moved here from s3; shape and size are ours) ----
export const OV = { cx: -13000, cy: -600, R: 6300 };
const BULGE = (y) => 620 * Math.exp(-((y - OV.cy) ** 2) / (2 * 1250 * 1250)) + 210 * Math.exp(-((y - OV.cy) ** 2) / (2 * 150 * 150));
export function ovaryX(y) {
  const dy = y - OV.cy;
  return OV.cx + Math.sqrt(Math.max(0, OV.R * OV.R - dy * dy)) + BULGE(y);
}
export const STIGMA = [ovaryX(OV.cy), OV.cy];
export const FOLL = { cx: -7650, cy: OV.cy, rx: 1330, ry: 1180 };

/** how far the release has got, as the drawing needs it: opening 0..1, blister 1..0 (the follicle's bulge), collapse 0..1 */
export function phase(T) {
  return {
    gape: smoothstep(T_OPEN - 10, T_OPEN + 70, T),
    blister: 1 - smoothstep(T_OPEN, T_OUT + 40, T),
    collapse: smoothstep(T_OPEN + 20, T_OUT + 110, T),
    // the reach of the fringes' sweep over the ovary: 0 at rest, 1 while they pick the cloud up
    sweep: smoothstep(T_OUT - 40, T_OUT + 10, T) * (1 - smoothstep(T_IN + 10, T_IN + 90, T)),
  };
}

const surfCache = new Map();
/** the ovary's surface with the follicle's blister b (0..1) and the opening g (0..1); cached on a fine grid */
export function ovarySurface(b, g) {
  const kb = Math.round(b * 24), kg = Math.round(g * 24), key = kb * 100 + kg;
  let S = surfCache.get(key);
  if (S) return S;
  const bb = kb / 24, gg = kg / 24, lip = 60 + 210 * gg;
  const X = (y) => ovaryX(y) + 300 * bb * Math.exp(-((y - OV.cy) ** 2) / (2 * 1000 * 1000));
  const surf = [], A = [], B = [];
  for (let y = OV.cy - 5600; y <= OV.cy + 5600; y += 140) {
    const p = [X(y), y];
    surf.push(p);
    if (y < OV.cy - lip) A.push(p); else if (y > OV.cy + lip) B.push(p);
  }
  A.push([X(OV.cy - lip), OV.cy - lip]);
  B.unshift([X(OV.cy + lip), OV.cy + lip]);
  const poly = surf.concat([[-19000, OV.cy + 5600], [-19000, OV.cy - 5600]]);
  const sx = X(OV.cy);
  // the two lips: drawn inward from the surface as the opening widens
  const lipU = [A[A.length - 1], [sx - 22 - 30 * gg, OV.cy - lip * 0.72], [sx - 48 - 150 * gg, OV.cy - lip * 0.5]];
  const lipL = [B[0], [sx - 22 - 30 * gg, OV.cy + lip * 0.72], [sx - 48 - 150 * gg, OV.cy + lip * 0.5]];
  S = { surf, A, B, poly, inner: surf.map(([x, y]) => [x - 70, y]), lipU, lipL, sx, lip };
  surfCache.set(key, S);
  return S;
}

const folCache = new Map();
const wav = (rx, ry, amp, lobes, ph) => Array.from({ length: 64 }, (_, i) => {
  const a = (i / 64) * TAU, k = 1 + (amp / rx) * (0.7 * Math.sin(a * lobes + ph) + 0.55 * Math.sin(a * (lobes + 5) + ph * 2.1) + 0.3 * Math.sin(a * 3 + 1));
  return [FOLL.cx + Math.cos(a) * rx * k, FOLL.cy + Math.sin(a) * ry * k];
});
/** the follicle's three outlines: taut and swollen at c = 0, sunk and folded at c = 1 */
export function follicleShapes(c) {
  const k = Math.round(c * 30);
  let F = folCache.get(k);
  if (F) return F;
  const cc = k / 30, sw = 1 + 0.07 * (1 - cc), am = 10 + 110 * cc;
  F = {
    cavity: wav(FOLL.rx * sw, FOLL.ry * sw, am, 7, 0.4),
    gran: wav((FOLL.rx + 140) * sw, (FOLL.ry + 130) * sw, 12 + 48 * cc, 6, 1.3),
    theca: wav((FOLL.rx + 285) * sw, (FOLL.ry + 270) * sw, 8 + 6 * cc, 5, 2.1),
  };
  folCache.set(k, F);
  return F;
}

// ---- the cloud's track ----------------------------------------------------------------------------------------
export const X_OST = -4850; // where the cloud goes in at the opening (the funnel's mouth in s3)
export const CLOUD_START = [-6700, OV.cy]; // inside the follicle, on the stigma's side
export const CLOUD_ON_SURFACE = [-5640, OV.cy];
export const LAP_R = 330, LAP_SPEED = 13.8; // um, um/s: the mouse's loop, WL21
export const LAP_PERIOD = (TAU * LAP_R) / LAP_SPEED;
export const HOLD_X = 0; // where the egg comes to circle (the outer part of the wide part: textbooks; the loop is the mouse's)
export const JUNCTION_X = 6500; // where the wide part gives way to the narrow one (ours: the middle of the narrowing)

/** the cloud's centre at world second T, for T up to T_HELD (the loop itself is the scene's) */
export function cloudPath(T) {
  if (T < T_OUT) {
    const s = smoothstep(T_OPEN + 5, T_OUT, T);
    return [lerp(CLOUD_START[0], CLOUD_ON_SURFACE[0], s), OV.cy + 24 * Math.sin(s * Math.PI * 2) * (1 - s)];
  }
  const o = cl(X_OST)[1];
  if (T < T_IN) {
    const q = smoothstep(T_GRIP, T_IN, T);
    return [lerp(CLOUD_ON_SURFACE[0], X_OST, q), lerp(OV.cy, o, q)];
  }
  const dur = T_HELD - T_IN, tau = Math.min(dur, T - T_IN), D = HOLD_X - X_OST;
  const v1 = LAP_SPEED, v0 = (2 * D) / dur - v1;
  let x = X_OST + v0 * tau + ((v1 - v0) * tau * tau) / (2 * dur);
  // to and fro with the squeezes of the wall (mouse: a swing every 10-20 s, HIN25; 15 s drawn)
  x += 55 * Math.sin((TAU * tau) / 15) * smoothstep(0, 25, tau) * (1 - smoothstep(dur - 40, dur, tau));
  const b = smoothstep(-1800, 0, x);
  return [x, cl(x)[1] * (1 - b) + -LAP_R * b];
}

/** the faint line of the way: from the stigma to the end of the tube, as points */
export const TRACK = (() => {
  const pts = [[FOLL.cx + 900, OV.cy], [STIGMA[0] - 40, OV.cy], [CLOUD_ON_SURFACE[0], OV.cy]];
  for (let x = X_OST; x <= 9000; x += 150) {
    const b = smoothstep(-1800, 0, Math.min(x, 0)) * (1 - smoothstep(0, 1600, x));
    pts.push([x, cl(x)[1] * (1 - b) + -LAP_R * b]);
  }
  return pts;
})();

// ---- the strip: the way's seconds and the wait's hours on one line (the mapping is ours) ------------------------
const SEG = [[0, 0], [T_OUT, 0.12], [T_IN, 0.24], [T_HELD, 0.4]];
const LOGK = 900;
const LOGN = Math.log(1 + (T_STRIP_MAX - T_HELD) / LOGK);
export function uOfT(T) {
  if (T >= T_HELD) return 0.4 + (0.6 * Math.log(1 + (Math.min(T, T_STRIP_MAX) - T_HELD) / LOGK)) / LOGN;
  for (let i = 1; i < SEG.length; i++) if (T <= SEG[i][0]) return lerp(SEG[i - 1][1], SEG[i][1], (T - SEG[i - 1][0]) / (SEG[i][0] - SEG[i - 1][0]));
  return 0.4;
}
export function tOfU(u) {
  if (u >= 0.4) return T_HELD + LOGK * (Math.exp(((Math.min(1, u) - 0.4) / 0.6) * LOGN) - 1);
  for (let i = 1; i < SEG.length; i++) if (u <= SEG[i][1]) return lerp(SEG[i - 1][0], SEG[i][0], (u - SEG[i - 1][1]) / (SEG[i][1] - SEG[i - 1][1]));
  return T_HELD;
}
/** "40 seconds", "6 minutes", "about 5 hours" */
export function words(T) {
  if (T < 90) { const n = Math.max(0, Math.round(T / 5) * 5); return trn(n, '{n} second', '{n} seconds'); }
  if (T < 5400) return trn(Math.round(T / 60), '{n} minute', '{n} minutes');
  const h = T / H;
  const hh = h < 10 ? Math.round(h * 2) / 2 : Math.round(h);
  return trn(hh, 'about {n} hour', 'about {n} hours');
}

// ---- drawing: what leaves with the cloud --------------------------------------------------------------------
const WASH = new Map();
const blobAt = (cx, cy, r, key) => {
  const k = key + ':' + Math.round(r / 20);
  let p = WASH.get(k);
  if (!p) {
    const rng = makeRng(0x51ee + Math.round(r / 20));
    p = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * TAU; const f = 1 + 0.16 * (rng() - 0.5) * 2 + 0.1 * Math.sin(a * 3); return [Math.cos(a) * r * f * 1.25, Math.sin(a) * r * f * 0.8]; });
    WASH.set(k, p);
  }
  return p.map(([x, y]) => [cx + x, cy + y]);
};

/**
 * The fluid that left with the egg, and the sticky strands: from the stigma to the cloud while it is pushed out, and
 * between the cloud and the hairs of the fringes that hold it. `ticks` = the fringes' hair roots [x, y, dx, dy] (moved).
 */
export function drawLeaving(env, T, cloud, ticks, part) {
  const h = env.hand, g = h.ctx, k1 = 1 / Math.max(env.view.scale, 1e-3);
  const out = smoothstep(T_OPEN, T_OUT, T);
  const fluidA = smoothstep(T_OPEN, T_OPEN + 40, T) * (1 - smoothstep(T_OUT, T_IN, T));
  if (part === 'fluid') {
    if (fluidA > 0.02) {
      const r = lerp(100, 520, smoothstep(T_OPEN, T_OUT + 60, T));
      const pts = blobAt(STIGMA[0] + 40, OV.cy, r, 'fl');
      h.wash(pts, { key: 'fluid.w', color: '#e4e8dc', washAlpha: 0.42 * fluidA, layers: 2, edge: false });
      h.contour(pts, { key: 'fluid.c', standing: 'invented', tag: false, weight: 0.7, alpha: 0.3 * fluidA });
    }
    return;
  }
  // strands from the stigma to the cloud, stretched while it comes out and gone when it lies free
  const sA = out * (1 - smoothstep(T_OUT, T_GRIP, T));
  if (sA > 0.03) {
    const [cx, cy] = cloud;
    for (let i = 0; i < 4; i++) {
      const off = (i - 1.5) * 55;
      h.stroke([[STIGMA[0] - 30, OV.cy + off * 0.6], [lerp(STIGMA[0], cx, 0.5), lerp(OV.cy, cy, 0.5) + off * 0.9], [cx - 150, cy + off * 0.8]], { key: 'strand' + i, standing: 'invented', tag: false, weight: 0.7, alpha: 0.55 * sA });
    }
  }
  // the hairs that hold the cloud: strokes from the nearest hair roots to the cloud's edge
  const gA = smoothstep(T_OUT, T_OUT + 30, T) * (1 - smoothstep(T_IN - 10, T_IN + 40, T));
  if (gA > 0.03 && ticks) {
    const [cx, cy] = cloud;
    g.save();
    g.strokeStyle = PALETTE.graphite;
    g.lineCap = 'round';
    g.lineWidth = 0.9 * k1;
    g.setLineDash([2.2 * k1, 3.2 * k1]);
    g.globalAlpha = 0.55 * gA;
    g.beginPath();
    for (const t of ticks) {
      const dx = cx - t[0], dy = cy - t[1], d = Math.hypot(dx, dy);
      if (d > 640 || d < 40) continue;
      const stop = Math.max(0, d - 250);
      g.moveTo(t[0], t[1]);
      g.lineTo(t[0] + (dx / d) * stop, t[1] + (dy / d) * stop);
    }
    g.stroke();
    g.restore();
  }
}
