// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Figures for chapter 8 "The first form" (Carnegie stages 6-13, preserved specimens). Four drawings, all new, all built from
// written descriptions, plus one outline traced from a 3D surface model:
//   drawDorsalDetail   the structures on and under the disc seen from the back (stage by stage, sheet below)
//   drawSection        the disc cut across at the middle, stage by stage
//   drawSide           the body from the side (stages 6 to 13), head up, the cord to the left; from stage 11 the traced outline and the places of chapter 10 (figures-body.js)
//   drawInnerA         the inside of the body and the periphery in the lengthways cut (neural tube, rod, gut, heart, allantois;
//                      villi of three kinds, extraembryonic mesoderm, blood islands)
// Everything is drawn in the hand: pencil (`specimen`) where a description or a measurement of a preserved specimen stands behind it,
// dotted (`invented`) where we made it up or where the mark lies between two stages.
//
// ---------------------------------------------------------------------------------------------------------------------------
// DRAWING SHEET (what is there and where; locators: ORM87 = O'Rahilly & Mueller 1987 as quoted in corpus note 18 s3 and note 36 s2;
// "note" = womb-surround-corpus/notes/N; LAR = Larsen 6e, SAD = Sadler/Langman, MOO = Moore (German), CAR = Carlson, ENG = England)
// Ages: days from fertilisation; the scene shows both the 1987 and the 2010 table (note 18 s3k), this module only needs the stage.
//
// CS6 (13 d 1987; 16-18? 2010; 0.2 mm): ORM87 splits it. 6a: a flat oval disc of two layers, no axial feature described (8672, 8360: disc 0.2 x 0.06 mm;
//   chorion 1-3 mm). 6b: the primitive streak a short line at the caudal end, under a quarter of the disc's length in the first 6b specimens (7801: 0.04 mm in a
//   disc of 0.25; Liverpool I 0.021), with a shallow groove (SAD p.96 table 6.4; note 36 s2 row 6; note 18 stage 6b: disc 0.15-0.5 mm, chorion 2-4.5 mm).
//   The scene draws no streak, no groove and no middle layer before 6b (s about 6.2). Amnion cavity above, secondary yolk sac below,
//   connecting stalk at the caudal edge, blood islands on yolk sac (disputed: day 13 ENG / 17 LAR; note 36 s3c). Chorion 1-4.5 mm
//   (note 18 stage 6), primary villi: cytotrophoblast columns with syncytial cover (note 13 s6 row 13; LAR fig 2.6).
// CS7 (16 d; 18-21?; 0.4 mm): disc oval, pyriform or round (note 18 stage 7); streak at most about half the disc (14 specimens),
//   node 0.02-0.1 mm at its head end, primitive pit/groove, notochordal process 0.03-0.3 mm growing forward from the node,
//   cloacal membrane 0.03-0.085 mm at the tail end, allantoic diverticulum into the stalk (specimen 7802); the middle layer spreads
//   between the first two (note 18 stage 7; LAR ch.3). Secondary villi from day 16: mesoderm enters the cores (note 13 s6).
// CS8 (18+-1 d; 21-25; 1-1.5 mm): pear-shaped, broad head end, aspect about 1:0.5 (SAD fig 6.2: 1.25 x 0.68 mm; also 3D check below);
//   node an opaque white spot; primitive pit, notochordal canal -> neurenteric canal; neural plate and first groove in the more
//   advanced specimens (5960, 7545, 7640); prechordal plate 0.03-0.3 mm at its height; first pericardial spaces and the heart field
//   as a horseshoe in front of the head end (MOO p.333, SAD p.181, note 36 s3b); blood island in the stalk; no somites
//   (note 18 stage 8; note 36 s2 row 8).
// CS9 (20+-1 d; 25-27; 1.5-2.5 mm): "shape of the sole of a shoe", rostral and caudal ends begin to rise (head fold, tail fold),
//   lateral limiting sulci; 1-3 somite pairs just caudal to the middle of the notochordal plate; neural groove deep and open all
//   the way, about half its length the future brain, 4 rhombomeres, otic disc, first neural crest; pericardial cavity a
//   horseshoe, paired heart tubes (endocardial), no closed circulation (note 18 stage 9, pdf p.96-104). Foregut a recess of the yolk sac.
// CS10 (22+-1 d; 28-30?; 1.5-3 mm): 4-12 pairs; the folds fuse in the middle (first at about 5 pairs: SAD; somites 4-6: MOO), open
//   both ends; optic sulcus; arch 1 begins; otic placode; heart tubes fused, looping begins, the beat starts at its start (note 18
//   stage 10); folding: cranial and lateral on day 22, caudal on day 23 (LAR ch.4 L3833).
// CS11 (24+-1 d; 28-30; 2.5-4.5 mm): 13-20 pairs; rostral neuropore closes (day 24 LAR/CAR; day 25 SAD); arches 1 and 2; optic vesicles;
//   otic pit; pericardial area bulges; body slightly curved (note 36 s2 row 11; s3a, s3e, s3f, s3g).
// CS12 (26+-1 d; 29-31; 3-5 mm): 21-29 pairs; caudal neuropore closes (day 26 LAR/CAR, 28 SAD/MOO); C-shape; three arches; upper limb bud
//   (flat elongated swelling on the side wall); otic pit closing to a vesicle; end bud (note 36 s2 row 12; s3a, s3f, s3g).
// CS13 (28 d; 30-33; 4-6 mm): 30 or more pairs; tight C; four arches; upper and lower limb buds; otic vesicle, lens placode, optic cup;
//   heart and liver bulge; both neuropores closed; tail-like end bud (note 36 s2 row 13; s3e; s3f).
//
// MEASURED ON 3D RECONSTRUCTIONS (proportions only; see the scene's cards):
//   de Bakker et al. 2016 label volumes, specimens CS8 8671, CS9 H712, CS10 6330, CS12 8505A (tools/trace-debakker-form.py):
//     CS8 disc length : width = 1 : 0.52 (807 x 416 um); streak + notochordal process reach 0.85 of the length from the tail,
//       allantois at the tail 0-0.15.
//     CS9 somites at 0.26-0.55 of the length from the tail (head = 1); heart tubes 0.55-0.82; foregut 0.60-0.90; notochordal plate 0.08-0.87.
//     CS10 length : width = 1 : 0.24; somites 0.33-0.61; closed stretch of the neural tube 0.46-0.53 only; heart tube 0.65-0.89;
//       pericardial cavity 0.67-0.91; foregut 0.67-0.94; first arch artery 0.88-0.90; allantois and stalk at the tail 0-0.10.
//   The measured positions set the placing in drawDorsalDetail; no outline of the data is shipped. The licence of that dataset
//   (CC BY-NC-ND 4.0) withholds the right to share adaptations: reported to the owner with the numbers kept to plain measurements.
// (Third pass: drawSide no longer carries this outline; it takes the outline and the places of figures-body.js. The note below says where the stage 12
//  outline of that module and of this one comes from.)
// TRACED: the stage 12 outline in drawSide (SIDE12_DORSAL, SIDE12_VENTRAL below) is traced from the surface model "Carnegie Human
//   Embryo Stage 12" (specimen #8943 by the dataset's README), tools/trace-nih-outlines-form.py. Credit: National Institutes of Health
//   3D Print Exchange (submitted by K. Browne, NIAID BCBB), derived from the Virtual Human Embryo Project (LSUHSC), entry 3DPX-016954,
//   licence CC BY 4.0. The outline is projected along the model's third principal axis (the plane of the C), simplified to 34 + 34
//   points and mirrored so that the head lies at the left; the cut edges of the model's membranes show as notches on the belly line.
//   Stages 8-11 and 13 of the side view are drawn from the descriptions above and blended to the traced outline.
// Surface features read by eye on the shaded model (positions along the outline, from the head end, as fractions of its length):
//   otic pit 0.14 just under the back line; arch ridges between 0.07 and 0.22 below it; heart and liver bulge on the belly at 0.40-0.50.
// ---------------------------------------------------------------------------------------------------------------------------

import { tr } from '../i18n/i18n.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep as ss } from '../draw/rng.js';
import { bodyAt } from './figures-body.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// ---- the pen: pencil where a source stands behind it (w = 1), dotted between stages (w = 0) ----------------------------
function pen(h, pw, alpha = 1, noLabel = false) {
  const base = { tag: false };
  const both = (f, key, pts, o, w) => {
    const a = (o.alpha ?? 1) * alpha;
    if (a < 0.02) return;
    const b = { ...base, weight: o.weight ?? 1, smooth: o.smooth };
    if (w > 0.03) f.call(h, pts, { ...b, key: key + '.p', standing: o.standing ?? 'specimen', alpha: a * w });
    if (w < 0.97) f.call(h, pts, { ...b, key: key + '.d', standing: 'invented', alpha: a * (1 - w) });
  };
  return {
    // line: pw decides; o.inv = true forces dotted (made up)
    line(key, pts, o = {}) { both(h.stroke, key, pts, o, o.inv ? 0 : (o.pw ?? pw)); },
    ring(key, pts, o = {}) { both(h.contour, key, pts, o, o.inv ? 0 : (o.pw ?? pw)); },
    wash(key, pts, color, a, layers = 1) { if (a * alpha < 0.012) return; h.wash(pts, { key: key + '.w', color, washAlpha: a * alpha, layers, edge: false }); },
    blob(key, cx, cy, rx, ry, color, a, o = {}) {
      const al = (o.alpha ?? 1) * alpha; if (al < 0.02) return;
      h.blob(cx, cy, rx, ry, { key, standing: o.inv ? 'invented' : (o.standing ?? (pw > 0.5 ? 'specimen' : 'invented')), wash: color, washAlpha: a, alpha: al, tag: false, n: o.n ?? 9, irregular: o.irr ?? 0.04, weight: o.weight ?? 0.9 });
    },
    label(key, text, x, y, o = {}) { if (noLabel) return; const a = (o.alpha ?? 0.9) * alpha; if (a > 0.03) h.label(text, x, y, { key, size: o.size ?? 12, align: o.align ?? 'left', alpha: a }); },
    leader(key, from, to, o = {}) { if (noLabel) return; const a = (o.alpha ?? 0.5) * alpha; if (a > 0.03) h.stroke([from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], to], { key, standing: 'invented', alpha: a, weight: 0.7, tag: false, smooth: false }); },
  };
}
/** Raw cells in one path (cheap): list of [x, y, rx, ry, rot]; pencil outline and a pale fill. */
function cells(ctx, list, fill, alpha, lw = 0.45) {
  if (!list.length || alpha < 0.02) return;
  ctx.save();
  ctx.beginPath();
  for (const [x, y, rx, ry, rot] of list) { ctx.moveTo(x + rx, y); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }
  ctx.globalAlpha = alpha * 0.45; ctx.fillStyle = fill; ctx.fill();
  ctx.globalAlpha = alpha * 0.8; ctx.strokeStyle = PALETTE.graphite; ctx.lineWidth = lw; ctx.stroke();
  ctx.restore();
}
const jit = (i, j) => { const t = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return t - Math.floor(t); };
function ell(cx, cy, rx, ry, n = 16, rot = 0) {
  const out = [], c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < n; i++) { const t = (i / n) * TAU, x = Math.cos(t) * rx, y = Math.sin(t) * ry; out.push([cx + x * c - y * s, cy + x * s + y * c]); }
  return out;
}

// =============================================================================================================================
// 1. THE DISC FROM THE BACK
// =============================================================================================================================
/** g: {B:{x,y,L}, k, halfW(v), Y(v), fw(v) (half width of the open groove at v), s, pw, vb, closedAt(v) 0..1, vTop, vEnd} */
export function drawDorsalDetail(h, g) {
  const { B, k, halfW, Y, s, pw, vb } = g;
  if (vb < 0.02) return;
  const p = pen(h, pw, vb);
  const X = (dx) => B.x + dx;
  // -- the amnion's edge and the head fold / tail fold as shaded rims (stage 9 on)
  const fold = ss(8.8, 10, s);
  if (fold > 0.03) {
    const rimH = [], rimT = [];
    for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI; rimH.push([X(-Math.cos(a) * halfW(0.12 - Math.sin(a) * 0.08) * 0.78), Y(0.13 - Math.sin(a) * 0.1 * 0)]); }
    p.line('D.hfold', [[X(-halfW(0.1) * 0.8), Y(0.1)], [X(-halfW(0.07) * 0.5), Y(0.035)], [X(0), Y(0.02)], [X(halfW(0.07) * 0.5), Y(0.035)], [X(halfW(0.1) * 0.8), Y(0.1)]], { alpha: 0.7 * fold, weight: 0.8 });
    p.line('D.tfold', [[X(-halfW(0.92) * 0.8), Y(0.92)], [X(-halfW(0.95) * 0.4), Y(0.975)], [X(halfW(0.95) * 0.4), Y(0.975)], [X(halfW(0.92) * 0.8), Y(0.92)]], { alpha: 0.6 * ss(9.2, 10.3, s), weight: 0.8 });
    // lateral limiting sulcus: a line just inside each edge, from the head fold to the tail fold
    const lsl = [], lsr = [];
    for (let i = 0; i <= 16; i++) { const v = lerp(0.18, 0.86, i / 16); lsl.push([X(-halfW(v) * 0.86), Y(v)]); lsr.push([X(halfW(v) * 0.86), Y(v)]); }
    p.line('D.lsl', lsl, { alpha: 0.5 * fold, weight: 0.7 }); p.line('D.lsr', lsr, { alpha: 0.5 * fold, weight: 0.7 });
  }
  // -- the connecting stalk and allantois at the tail end (all stages until the fold has pulled it under)
  const stA = 1 - ss(11.2, 12.6, s);
  // -- cells of the upper layer streaming toward the streak and slipping through it (stages 6 to 8): dotted paths, ours
  const stream = ss(6.2, 6.5, s) * (1 - ss(7.6, 8.4, s)); // (no streak in 6a, so no stream toward it)
  if (stream > 0.03) [-1, 1].forEach((sg) => [0.62, 0.74, 0.86].forEach((v, j) => {
    const w = halfW(v) * 0.92, vS = 0.9 - lerp(0.0, 0.5, ss(6, 7, s)) * 0.5;
    p.line(`D.str${sg}${j}`, [[X(sg * w), Y(v - 0.08)], [X(sg * w * 0.5), Y(v - 0.03)], [X(sg * 2 * k), Y(Math.min(0.9, v + 0.02))]], { alpha: 0.7 * stream, weight: 0.9, inv: true });
  }));
  // -- the folds raised: short hatching on the flank of each fold, one path
  const raised = ss(8.2, 9.0, s) * (1 - ss(11.6, 12.4, s));
  if (raised > 0.03 && g.ctx) {
    const c = g.ctx; c.save(); c.beginPath();
    for (let v = g.vTop + 0.02; v < g.vEnd; v += 0.016) {
      const cl = g.closedAt ? 0 : 0, w = g.fw(v); if (w < 1.2 * k) continue;
      [-1, 1].forEach((sg) => { c.moveTo(X(sg * w), Y(v)); c.lineTo(X(sg * (w + 4.5 * k)), Y(v + 0.012)); c.moveTo(X(sg * (w - 1.5 * k)), Y(v)); c.lineTo(X(sg * (w - 4 * k)), Y(v + 0.01)); });
    }
    c.strokeStyle = PALETTE.graphite; c.globalAlpha = 0.34 * raised * vb; c.lineWidth = 0.5; c.stroke(); c.restore();
  }
  // -- prechordal plate: a small thickening at the head end of the rod (stages 7 to 9)
  const pre = ss(6.8, 7.5, s) * (1 - ss(9.3, 10.0, s));
  if (pre > 0.03) p.blob('D.pre', X(0), Y(lerp(0.2, 0.15, ss(7, 9, s))), 5 * k + 1, 3.4 * k + 0.8, PALETTE.plum, 0.6 * pre, { alpha: pre, n: 8 });
  // -- cloacal membrane at the tail end of the streak (stages 7 to 10)
  const clo = ss(6.9, 7.6, s) * (1 - ss(10.0, 10.8, s));
  if (clo > 0.03) p.ring('D.clo', ell(X(0), Y(0.945), 4 * k + 1, 2.6 * k + 0.6, 10), { alpha: 0.8 * clo, weight: 0.8 });
  // -- the notochordal process / plate under the groove, seen through (dashed): node to the prechordal plate
  const ncA = ss(6.9, 7.5, s) * (1 - ss(10.6, 11.4, s));
  if (ncA > 0.03) {
    const vN = 0.9 - lerp(0.5, 0.15, ss(6, 9, s)); // node position (near the middle early, near the tail end of the rod later)
    const vP = Math.min(0.2, lerp(0.74, 0.2, ss(6.9, 8.6, s)));
    const pts = []; for (let i = 0; i <= 8; i++) pts.push([X(0), Y(lerp(vN, vP, i / 8))]);
    p.line('D.ncs', pts, { alpha: 0.7 * ncA, weight: 4.2, smooth: false });
  }
  // -- neurenteric canal: a small open ring at the node while the rod is hollow (stages 8 to 9)
  const nec = ss(7.6, 8.1, s) * (1 - ss(9.4, 10.1, s));
  if (nec > 0.03) p.ring('D.nec', ell(X(0), Y(0.9 - lerp(0.4, 0.15, ss(6, 9, s))), 3.6 * k + 0.8, 3.6 * k + 0.8, 10), { alpha: 0.85 * nec, weight: 0.9 });
  // -- the heart: horseshoe in front of the head (stage 8-9), paired tubes (9-10), one tube (10 on)
  const horse = ss(7.9, 8.4, s) * (1 - ss(9.1, 9.6, s));
  if (horse > 0.03) {
    const hp = []; for (let i = 0; i <= 14; i++) { const a = Math.PI + (i / 14) * Math.PI; hp.push([X(Math.cos(a) * halfW(0.1) * 0.95), Y(0.07 - Math.sin(a) * 0.075)]); }
    p.line('D.horse', hp, { alpha: 0.9 * horse, weight: 4.5 * k + 1, smooth: true });
    p.wash('D.horse', hp, PALETTE.brick, 0.28 * horse, 1);
  }
  const pair = ss(9.0, 9.5, s) * (1 - ss(9.8, 10.4, s));
  const one = ss(9.6, 10.3, s);
  const hv = lerp(0.3, 0.2, ss(9.4, 12, s));
  if (pair > 0.03) [-1, 1].forEach((sg) => {
    const hp = [[X(sg * halfW(0.2) * 0.45), Y(0.16)], [X(sg * halfW(0.28) * 0.4), Y(0.26)], [X(sg * halfW(0.3) * 0.2), Y(0.33)]];
    p.line('D.ht' + sg, hp, { alpha: 0.85 * pair, weight: 3.4 * k + 0.8 });
    p.wash('D.ht' + sg, ell(hp[1][0], hp[1][1], 2.6 * k + 1, 8 * k + 2, 10), PALETTE.brick, 0.35 * pair);
  });
  if (one > 0.03) {
    const amp = 1 + 0.25 * (g.pulse ?? 0);
    const cx = X(0), cy = Y(hv), rx = (4.4 * k + 1.5) * amp, ry = (9 * k + 2.5) * amp;
    const tilt = ss(10.3, 12.4, s) * 0.5; // the tube bends to the right as it loops
    p.blob('D.hone', cx, cy, rx, ry, PALETTE.brick, 0.45, { alpha: one * 0.95, inv: true });
    if (one > 0.5) p.line('D.loop', [[cx - rx * 0.3, cy - ry * 0.7], [cx + rx * (0.8 + tilt), cy], [cx - rx * 0.2, cy + ry * 0.7]], { alpha: 0.6 * ss(10.4, 11.4, s), weight: 0.8, inv: true });
  }
  // -- rhombomere ticks along the hindbrain part of the groove (stage 9 to 10)
  const rb = ss(8.9, 9.4, s) * (1 - ss(10.4, 11.0, s));
  if (rb > 0.03) for (let i = 0; i < 4; i++) {
    const v = 0.14 + i * 0.026, w = g.fw(v) * 0.9 + 2 * k;
    p.line('D.rh' + i, [[X(-w), Y(v)], [X(w), Y(v)]], { alpha: 0.5 * rb, weight: 0.7, smooth: false });
  }
  // -- optic sulcus (10) -> vesicle (11 on): a pair of small marks on the sides of the forebrain
  const opt = ss(9.9, 10.4, s);
  if (opt > 0.03) [-1, 1].forEach((sg) => {
    const vv = 0.075, w = g.fw(0.12) + 4 * k;
    const ves = ss(10.8, 11.6, s);
    const r = lerp(2.2, 5.2, ves) * k + 0.8;
    p.ring('D.opt' + sg, ell(X(sg * Math.max(w, halfW(0.1) * 0.62)), Y(vv + 0.02), r * lerp(0.7, 1.1, ves), r * lerp(1.3, 1, ves), 12), { alpha: 0.85 * opt, weight: 0.9 });
  });
  // -- otic placode (9.5) -> pit (11) -> vesicle (12.5): beside the hindbrain
  const ot = ss(9.4, 9.9, s);
  if (ot > 0.03) [-1, 1].forEach((sg) => {
    const vv = 0.2, x = sg * (Math.max(g.fw(vv), 2 * k) + 7 * k + 2);
    const pit = ss(10.9, 11.6, s) * (1 - ss(12.2, 12.9, s));
    const ves = ss(12.3, 13, s);
    p.ring('D.ot' + sg, ell(X(x), Y(vv), lerp(3.4, 2.4, ves) * k + 0.8, lerp(3.4, 2.4, ves) * k + 0.8, 12), { alpha: 0.8 * ot, weight: 0.8 });
    if (pit > 0.05) p.blob('D.otp' + sg, X(x), Y(vv), 1.4 * k + 0.5, 1.4 * k + 0.5, PALETTE.plum, 0.6 * pit, { alpha: pit, n: 6 });
    if (ves > 0.05) p.blob('D.otv' + sg, X(x), Y(vv), 1.7 * k + 0.5, 1.7 * k + 0.5, PALETTE.mist, 0.55 * ves, { alpha: ves, n: 8 });
  });
  // -- pharyngeal arches: bars along each side of the head, from the first at stage 10
  [[10.0, 0.105], [10.9, 0.145], [11.9, 0.185], [12.9, 0.225]].forEach(([s0, v], i) => {
    const a = ss(s0 - 0.1, s0 + 0.6, s); if (a < 0.03) return;
    [-1, 1].forEach((sg) => {
      const w = halfW(v);
      p.line(`D.ar${i}.${sg}`, [[X(sg * (w * 0.55)), Y(v - 0.012)], [X(sg * (w + 3 * k)), Y(v + 0.008)], [X(sg * (w * 0.5)), Y(v + 0.026)]], { alpha: 0.8 * a, weight: 1.1 });
    });
  });
  // -- neuropores: open rings at the head and tail ends of the tube while open
  const rost = (1 - ss(10.9, 11.7, s)) * ss(9.7, 10.2, s);
  if (rost > 0.03) p.ring('D.rnp', ell(X(0), Y(g.vTop + 0.012), 3.2 * k + 1, 2.2 * k + 0.8, 12), { alpha: 0.9 * rost, weight: 1 });
  const caud = (1 - ss(11.9, 12.7, s)) * ss(9.7, 10.2, s);
  if (caud > 0.03) p.ring('D.cnp', ell(X(0), Y(Math.min(0.97, g.vEnd + 0.02)), 3 * k + 1, 2.2 * k + 0.8, 12), { alpha: 0.9 * caud, weight: 1 });
  // -- upper limb bud: a flat elongated swelling on the side wall (stage 12), the lower bud at 13 (drawn by the scene as before)
  // -- allantois and stalk: a short line from the tail end (stage 7 on)
  const al = ss(6.9, 7.6, s) * stA;
  if (al > 0.03) p.line('D.allant', [[X(0), Y(0.9)], [X(0), Y(1.0) + 6 * k]], { alpha: 0.7 * al, weight: 1.2, smooth: false, inv: pw < 0.5 });
}

// =============================================================================================================================
// 2. THE DISC CUT ACROSS
// =============================================================================================================================
// Drawn from the written descriptions (corpus note 36 s2 and s3, note 13 s5, Larsen ch. 3-4, Sadler ch. 6, O'Rahilly & Mueller 1987 stage
// texts 6-13) as tissues: surface ectoderm, neural plate -> groove -> tube of tall cells, neural crest, the rod, the somite with its
// cavity, the middle strip beside it, the side plate splitting round the body cavity, the paired aortae, the lower layer rolling into the
// gut with its neck to the yolk sac, the amnion arching over from the body's edge, the yolk sac's wall with blood islands. Keys: through the
// streak (stages 6 and 7), 8, 10 and 12; the pictures between are interpolation (dotted). Every width and thickness is a sketch (ours).
// Local frame: x across (the right of the embryo on the right), y down, the back (toward the amnion) up; unit = half the width of the flat disc.
const KS = [6, 8, 10, 12];
const kv = (s, a) => { if (s <= KS[0]) return a[0]; if (s >= KS[3]) return a[3]; let i = 0; while (s > KS[i + 1]) i++; return lerp(a[i], a[i + 1], ss(KS[i], KS[i + 1], s)); };
/** Dimensions of the section at stage s, in units of half the flat disc's width, and the box of the whole drawing (without labels). narrow makes the body slimmer (phone). */
export function sectionGeom(s, narrow = false) {
  const tf = ss(8.6, 12.8, s), wN = narrow ? 0.86 : 1;
  const Hw = kv(s, [1.0, 1.0, 0.86, 0.7]) * wN, Tb = kv(s, [0.16, 0.32, 0.52, 0.62]);
  const amH = kv(s, [0.5, 0.42, 0.36, 0.34]), gap = kv(s, [0, 0.02, 0.14, 0.2]);
  const yRy = kv(s, [0.62, 0.5, 0.36, 0.3]), yRx = kv(s, [1.1, 1.0, 0.8, 0.55]) * wN;
  const Vb = Tb * lerp(1, 1.12, tf), yCy = Vb + gap + yRy * 0.9;
  const amRx = Hw * lerp(1.2, 1.28, tf);
  const box = [-Math.max(amRx, yRx, Hw * 1.1), -(Tb + amH), Math.max(amRx, yRx, Hw * 1.1), yCy + yRy];
  return { s, tf, Hw, Tb, amH, gap, yRy, yRx, Vb, yCy, amRx, box };
}
/** Where the tissues lie in the section at stage s (same units and origin as sectionGeom; for the scene's cards). */
export function sectionPlaces(s, narrow = false) {
  const G = sectionGeom(s, narrow), { Hw, Tb, tf } = G;
  const closing = ss(9.2, 10.6, s), tube = ss(9.5, 11.0, s), gutC = ss(9.6, 12.4, s), mo = ss(9.4, 10.9, s);
  const tcy = lerp(-Tb * 0.5, -Tb * 0.3, tube), tryy = 0.19, trx = 0.17 * lerp(1, 0.86, tube);
  const topAt = (x) => -Tb * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / Hw, 2.6)), 0.5);
  const rodY = lerp(Tb * 0.25, tcy + tryy + 0.1, ss(8.6, 10.2, s));
  const sr = lerp(0.11, 0.19, ss(8.8, 11, s));
  const sx = (trx + sr * 0.85 + 0.05) * ss(9.4, 10.6, s) + Hw * lerp(0.38, 0.4, closing) * (1 - ss(9.4, 10.6, s));
  const somY = lerp(0, tcy + 0.05, ss(9, 11, s));
  return {
    G, skin: [-Hw * 0.7, topAt(-Hw * 0.7) + 0.02], neural: [0, lerp(topAt(0) + 0.14, tcy, mo)], rod: [0, rodY], som: [sx, somY], sr,
    mid: [sx + sr + 0.1, somY + lerp(0.1, 0.28, tf)], coel: [Hw * lerp(0.82, 0.62, gutC), lerp(Tb * 0.18, Tb * 0.58, gutC)],
    aorta: [lerp(Hw * 0.3, 0.3, tf), rodY + lerp(0.12, 0.2, tf)], gut: [0, lerp(Tb * 0.78, G.Vb * 0.5 - 0.02, gutC)],
    amnion: [G.amRx * 0.7, -(Tb + G.amH) * 0.8], yolk: [G.yRx * 0.7, G.yCy + G.yRy * 0.3],
    crest: [lerp(Hw * 0.3, 0.11, closing) * (1 - mo) + trx * 0.9 * mo, lerp(topAt(0) + 0.05, tcy - tryy * 0.5, mo)],
  };
}
const cellsC = (ctx, list, fill, alpha, lw = 0.45) => cells(ctx, list, fill, alpha, lw);
// (the cells' pencil width is 1 screen pixel: o.px is the world size of a pixel)
/** o: {C:{x,y}, U (world units per unit), s, pw, vc (fade), ctx, thumb, labels (array to fill), narrow} */
export function drawSection(h, o) {
  const { C, U, s, vc } = o;
  if (vc < 0.02) return;
  const p = pen(h, o.pw, vc, true);
  const ctx = o.ctx, G = sectionGeom(s, o.narrow), { Hw, Tb, tf } = G;
  const X = (x) => C.x + x * U, Y = (y) => C.y + y * U, P2 = ([x, y]) => [X(x), Y(y)];
  const labels = o.labels || [], thumb = !!o.thumb;
  const lab = (id, text, ax, ay, al, side) => { if (al > 0.3 && !thumb) labels.push({ id, text, ax: X(ax), ay: Y(ay), alpha: al, side }); };
  const cs = U * 0.045; // a cell's width, world units
  const early = 1 - ss(7.5, 8.0, s), body = ss(7.6, 8.1, s);
  const closing = ss(9.2, 10.6, s), tube = ss(9.5, 11.0, s), gutC = ss(9.6, 12.4, s);
  // ---- the yolk sac below: its wall with blood islands, the extraembryonic layer on it, and the neck from the gut (from stage 10)
  const yRx = G.yRx, yRy = G.yRy, yCy = G.yCy;
  const yolk = ell(X(0), Y(yCy), yRx * U, yRy * U, 28);
  p.wash('C.yolk', yolk, PALETTE.ochre, 0.3, 1);
  p.ring('C.yolk', yolk, { alpha: 0.95, weight: 1.1, pw: o.pw });
  p.ring('C.yolk2', ell(X(0), Y(yCy), (yRx - 0.05) * U, (yRy - 0.05) * U, 28), { alpha: 0.45, weight: 0.6, inv: true });
  if (!thumb) for (let i = 0; i < 9; i++) { const t = Math.PI * (0.18 + i * 0.083) + Math.PI * 0.5 + 0.55; p.blob('C.bi' + i, X(Math.cos(t) * (yRx - 0.025)), Y(yCy + Math.sin(t) * (yRy - 0.025)), 0.035 * U + 0.8, 0.028 * U + 0.7, PALETTE.brick, 0.7, { n: 6, inv: true }); }
  // ---- early (stages 6 and 7): the two layers, the streak groove, cells slipping through and spreading as the middle layer
  if (early > 0.03) {
    const e = early, top = -G.Tb, bot = G.Tb;
    const strk = ss(6.2, 6.5, s); // the first half of stage 6 (6a) has no streak: two layers; the streak groove and the middle layer come with 6b
    const gdep = G.Tb * 1.0 * strk * (1 - ss(7.5, 8.2, s));
    const spread = lerp(0.14, 0.9, ss(5.9, 7.8, s));
    const ep = [], hy = [], md = [];
    const NE = thumb ? 24 : 54;
    for (let i = 0; i < NE; i++) { const x = lerp(-Hw * 0.98, Hw * 0.98, i / (NE - 1)), g0 = Math.exp(-Math.pow(x / (Hw * 0.06), 2)) * gdep; ep.push([X(x), Y(top + g0 + G.Tb * 0.55 + (i % 2) * 0.012), cs * 0.62, G.Tb * U * 0.5, 0]); }
    for (let i = 0; i < NE * 0.8; i++) { const x = lerp(-Hw * 0.98, Hw * 0.98, i / (NE * 0.8 - 1)); hy.push([X(x), Y(bot - G.Tb * 0.1), cs * 1.0, G.Tb * U * 0.14, 0]); }
    const nm = Math.round(((thumb ? 8 : 14) + (thumb ? 10 : 40) * spread) * ss(6.15, 6.5, s));
    for (let i = 0; i < nm; i++) { const sg = i % 2 ? 1 : -1, u = (Math.floor(i / 2) + 0.5) / (nm / 2); md.push([X(sg * u * spread * Hw * 0.92 + (jit(i, 1) - 0.5) * 0.05), Y((jit(i, 2) - 0.5) * G.Tb * 0.5), cs * 0.62, cs * 0.4, jit(i, 3) * 3]); }
    // the layers as washes and pencil lines first, then the cells over them
    const upper = [], lower = [];
    for (let i = 0; i <= 30; i++) { const x = lerp(-Hw, Hw, i / 30), g0 = Math.exp(-Math.pow(x / (Hw * 0.06), 2)) * gdep; upper.push([X(x), Y(top + g0)]); lower.push([X(x), Y(top + g0 + G.Tb * 1.15)]); }
    p.wash('C.epi', upper.concat(lower.slice().reverse()), PALETTE.apricot, 0.5 * e, 1);
    p.line('C.epil', upper, { alpha: e, weight: 1.3, pw: o.pw });
    const low2 = []; for (let i = 0; i <= 30; i++) { const x = lerp(-Hw, Hw, i / 30); low2.push([X(x), Y(bot)]); }
    p.wash('C.hyp', low2.concat(low2.slice().reverse().map(([a, b]) => [a, b - G.Tb * 0.26 * U])), PALETTE.ochre, 0.4 * e, 1);
    p.line('C.hypl', low2, { alpha: e, weight: 1.2, pw: o.pw });
    if (!thumb) { cellsC(ctx, ep, PALETTE.apricot, 0.9 * e, o.px); cellsC(ctx, hy, PALETTE.ochre, 0.9 * e, o.px); cellsC(ctx, md, PALETTE.rose, 0.95 * e, o.px); }
    const nodeA = ss(6.7, 7.3, s);
    if (nodeA > 0.03) p.blob('C.node', X(0), Y(top + gdep * 0.3 + G.Tb * 0.2), 0.06 * U + 1, 0.04 * U + 0.8, '#fffaf0', 0.8, { alpha: nodeA * e, n: 8 });
    const cA = e * strk * (1 - ss(7.3, 8.1, s));
    if (cA > 0.03) [-1, 1].forEach((sg) => p.line('C.cell' + sg, [[sg * Hw * 0.62, top - G.Tb * 0.1], [sg * Hw * 0.3, top + G.Tb * 0.45], [sg * Hw * 0.06, top + G.Tb * 1.0], [sg * Hw * 0.2, 0.0], [sg * Hw * 0.5, 0.0]].map(P2), { alpha: cA, weight: 1.1, inv: true }));
    lab('epi', tr('upper layer: tall cells'), Hw * 0.96, top + G.Tb * 0.5, 0.9 * e * (1 - ss(8.0, 8.5, s)), 'r');
    lab('mid', tr('middle layer: loose cells'), Hw * spread * 0.9, 0, 0.9 * e * ss(6.35, 6.9, s) * (1 - ss(8.0, 8.5, s)), 'r');
    lab('hyp', tr('lower layer: flat cells'), Hw * 0.96, bot, 0.9 * e * (1 - ss(8.0, 8.5, s)), 'r');
    if (s < 6.9) lab('streak', tr('the streak groove'), 0, top + gdep * 0.5, 0.9 * e * strk * (1 - ss(6.7, 7.1, s)), 'l');
    // the amnion: a dome over the upper layer, its floor; the cleft is only a cavity of a fraction of a millimetre (corpus note 31 s2a)
    const amE = []; for (let i = 0; i <= 26; i++) { const t = lerp(Math.PI, TAU, i / 26); amE.push([Math.cos(t) * Hw * 1.1, top + Math.sin(t) * G.amH]); }
    p.wash('C.amnE', amE.map(P2).concat([P2([Hw * 1.1, top]), P2([-Hw * 1.1, top])]), PALETTE.mist, 0.2 * e, 1);
    p.line('C.amnE', amE.map(P2), { alpha: 0.9 * e, weight: 1, inv: true });
    lab('amn', tr('amnion: the cavity above the disc'), Hw * 0.78, top - G.amH * 0.7, 0.9 * e, 'r');
    // the neck of the yolk sac is wide: the lower layer is the roof of the yolk sac
    p.line('C.ysr1', [[-Hw, bot], [-Hw * 1.04, bot + 0.1]].map(P2), { alpha: 0.6 * e, weight: 0.8, inv: true });
    p.line('C.ysr2', [[Hw, bot], [Hw * 1.04, bot + 0.1]].map(P2), { alpha: 0.6 * e, weight: 0.8, inv: true });
  }
  // ---- later (stage 8 on): the body cut across
  if (body > 0.03) {
    const bo = body;
    const foldX = Hw * lerp(0.3, 0.11, closing), fh = Tb * lerp(0.3, 0.5, ss(8.3, 10.3, s));
    const topY = (x) => {
      const ax = Math.abs(x) / Hw;
      const dome = -Tb * Math.pow(Math.max(0, 1 - Math.pow(ax, 2.6)), 0.5);
      const raised = -fh * 0.6 * (1 - ss(10.2, 11.2, s)) * Math.exp(-Math.pow((Math.abs(x) - foldX) / (Hw * 0.09), 2));
      const gr = Math.exp(-Math.pow(x / (foldX * 0.9 + 0.01), 2)) * fh * 0.55 * (1 - closing);
      return dome + raised + gr;
    };
    const lowY = (x) => G.Vb * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / Hw, 2.4)), 0.55);
    const N = 40, top = [], low = [];
    for (let i = 0; i <= N; i++) { const x = lerp(-Hw, Hw, i / N); top.push([x, topY(x)]); }
    for (let i = N; i >= 0; i--) { const x = lerp(-Hw, Hw, i / N); low.push([x * (1 - 0.16 * tf * Math.abs((i / N) * 2 - 1)), lowY(x)]); }
    const outline = top.concat(low);
    p.wash('C.sec', outline.map(P2), PALETTE.apricot, 0.3 * bo, 1);
    p.ring('C.secl', outline.map(P2), { alpha: bo, weight: 1.35, pw: o.pw });
    // the surface ectoderm: a thin sheet of flat cells along the back and the sides
    p.line('C.skin', top.map(([x, y]) => P2([x, y + 0.045])), { alpha: 0.55 * bo, weight: 0.7 });
    if (!thumb) {
      const ect = [];
      for (let x = -Hw * 0.97; x <= Hw * 0.97; x += cs * 1.5 / U * 1.0) {
        const nearTube = tube > 0.6 ? 0 : 1;
        if (tube > 0.5 && Math.abs(x) < 0.01) continue;
        if (Math.abs(x) < foldX * 0.95 && tube < 0.2 && closing < 0.5) continue; // the plate, not ectoderm
        ect.push([X(x), Y(topY(x) + 0.022), cs * 0.62, cs * 0.26, Math.atan2(topY(x + 0.02) - topY(x - 0.02), 0.04)]);
        void nearTube;
      }
      cellsC(ctx, ect, PALETTE.apricot, 0.9 * bo, o.px);
    }
    // ---- the neural plate (tall cells) -> groove -> tube: one polygon morphed from a band to a ring, with its lumen
    const nY0 = (x) => topY(x) + 0.03;
    const pwid = foldX * lerp(1.0, 0.75, tube), tpl = lerp(0.2, 0.14, tube);
    const tcy = lerp(-Tb * 0.5, -Tb * 0.3, tube), trx = 0.17 * lerp(1.0, 0.86, tube), try_ = 0.19;
    const NP = 28, plate = [];
    for (let i = 0; i < NP / 2; i++) { const x = lerp(-pwid, pwid, i / (NP / 2 - 1)); plate.push([x, nY0(x)]); }
    for (let i = NP / 2 - 1; i >= 0; i--) { const x = lerp(-pwid, pwid, i / (NP / 2 - 1)); plate.push([x, nY0(x) + tpl]); }
    const ring = [];
    for (let i = 0; i < NP / 2; i++) { const a = Math.PI + (i / (NP / 2 - 1)) * Math.PI; ring.push([Math.cos(a) * trx, tcy + Math.sin(a) * try_]); }
    for (let i = NP / 2 - 1; i >= 0; i--) { const a = Math.PI - (i / (NP / 2 - 1)) * Math.PI; ring.push([Math.cos(a) * trx, tcy + Math.sin(a) * try_ * 0.999]); }
    const mo = ss(9.4, 10.9, s);
    const neur = plate.map((q, i) => [lerp(q[0], ring[i][0], mo), lerp(q[1], ring[i][1], mo)]);
    const nA = ss(8.2, 8.9, s) * bo;
    p.wash('C.np', neur.map(P2), PALETTE.sage, 0.6 * nA, 2);
    p.ring('C.npl', neur.map(P2), { alpha: nA, weight: 1.15 });
    if (!thumb) {
      const nc = [];
      const NR = 20;
      for (let i = 0; i < NR; i++) {
        const f = (i + 0.5) / NR;
        // cells stand across the thickness: from the lumen side to the outer side (radial in the tube, vertical in the plate)
        const xa = lerp(-pwid, pwid, f), pa = [xa, nY0(xa) + tpl * 0.5];
        const an = Math.PI + f * Math.PI * 2, pb = [Math.cos(an) * trx * 0.8, tcy + Math.sin(an) * try_ * 0.8];
        const q = [lerp(pa[0], pb[0], mo), lerp(pa[1], pb[1], mo)];
        nc.push([X(q[0]), Y(q[1]), cs * 0.4, U * 0.075 * lerp(1, 0.85, mo), lerp(0, an + Math.PI / 2, mo)]);
      }
      cellsC(ctx, nc, PALETTE.sage, 0.8 * nA, o.px);
    }
    // the lumen: the open groove while open, a closed canal when the tube is a tube
    if (mo > 0.05) p.blob('C.canal', X(0), Y(tcy), trx * 0.32 * U, try_ * 0.34 * U, PALETTE.paper, 0.75, { alpha: mo * nA, n: 8, inv: o.pw < 0.5 });
    // the neural crest: cells at the tips of the folds (9.4-10.6), then beside the tube, then moving away (12)
    const ncA = ss(9.2, 9.9, s);
    if (ncA > 0.03) [-1, 1].forEach((sg) => {
      const spread = ss(10.6, 12.4, s);
      for (let j = 0; j < 3; j++) {
        const fx = foldX * (0.95 + 0.06 * j) * (1 - mo) + (trx * (0.7 + 0.5 * j) + spread * 0.12 * (j + 1)) * mo;
        const fy = (topY(sg * foldX) + 0.05 + 0.03 * j) * (1 - mo) + (tcy - try_ * (0.6 - 0.3 * j) + spread * 0.14 * j) * mo;
        p.blob(`C.nc${sg}${j}`, X(sg * fx), Y(fy), 0.028 * U + 0.7, 0.028 * U + 0.7, PALETTE.plum, 0.65, { alpha: 0.9 * ncA * bo, n: 5 });
      }
    });
    // the rod (notochord): the notochordal plate in the roof of the gut at stage 8, a round rod under the tube from 10 on
    const rA = ss(8.0, 8.7, s), rm = ss(8.6, 10.2, s);
    const rodY = lerp(Tb * 0.25, tcy + try_ + 0.1, rm), rrx = lerp(0.2, 0.065, rm), rry = lerp(0.035, 0.065, rm);
    p.blob('C.rod', X(0), Y(rodY), rrx * U, rry * U, PALETTE.mist, 0.8, { alpha: rA * bo, n: 10 });
    p.ring('C.rodl', ell(X(0), Y(rodY), rrx * U, rry * U, 14), { alpha: 0.7 * rA * bo, weight: 0.8 });
    // the paraxial mesoderm -> somites: blocks beside the tube (9 on), a cavity in them at 10-11, the split at 12
    const sA = ss(8.6, 9.5, s);
    const somY = lerp(Tb * 0.0, tcy + 0.05, ss(9, 11, s)), somX = Hw * lerp(0.38, 0.4, closing) + 0.0;
    const sr = lerp(0.11, 0.19, ss(8.8, 11, s));
    [-1, 1].forEach((sg) => {
      if (sA > 0.03) {
        const sx = sg * (trx + sr * 0.85 + 0.05) * ss(9.4, 10.6, s) + sg * somX * (1 - ss(9.4, 10.6, s));
        const pts = ell(X(sx), Y(somY), sr * U, sr * U * 0.95, 16);
        p.wash('C.som' + sg, pts, PALETTE.ochre, 0.34 * sA * bo, 2);
        p.ring('C.soml' + sg, pts, { alpha: 0.95 * sA * bo, weight: 1.05 });
        const cav = ss(9.8, 10.6, s) * (1 - ss(11.9, 12.7, s));
        if (cav > 0.03) p.blob('C.sc' + sg, X(sx), Y(somY), sr * 0.34 * U, sr * 0.3 * U, PALETTE.paper, 0.8, { alpha: cav * sA * bo, n: 7 });
        const sp = ss(11.9, 12.7, s);
        if (sp > 0.03) {
          p.line('C.sp' + sg, [[sx - sr * 0.8, somY + sr * 0.35], [sx + sr * 0.8, somY - sr * 0.45]].map(P2), { alpha: 0.7 * sp * bo, weight: 0.8, smooth: false });
          p.wash('C.scl' + sg, ell(X(sx - sg * sr * 0.25), Y(somY + sr * 0.35), sr * 0.55 * U, sr * 0.38 * U, 10), PALETTE.clay, 0.28 * sp * bo, 1);
        }
        if (sg > 0) lab('som', s < 10 ? tr('somite (block of the middle layer)') : s < 12 ? tr('somite, with its cavity') : tr('somite, splitting'), sx + sr, somY, sA * 0.9, 'r');
        // the middle strip: beside the somite, a small rose block (the kidney's beginning)
        const ix = sx + sg * (sr + 0.1 + 0.03 * (1 - closing)), iy = somY + lerp(0.1, 0.28, tf);
        p.blob('C.int' + sg, X(ix), Y(iy), (0.09 + 0.04 * ss(11.5, 13, s)) * U, 0.1 * U, PALETTE.rose, 0.55, { alpha: sA * bo, n: 9 });
        if (sg > 0) lab('int', tr('middle strip (kidney, later)'), ix, iy, sA * 0.85 * ss(9.6, 10.2, s), 'r');
      }
    });
    // the side plate with the body cavity splitting in it: an outer sheet (under the skin) and an inner sheet (on the gut) round the space
    const cl = ss(8.5, 9.3, s);
    [-1, 1].forEach((sg) => {
      if (cl < 0.03) return;
      const cx = sg * Hw * lerp(0.82, 0.62, gutC), cy = lerp(Tb * 0.18, Tb * 0.58, gutC);
      const rx = lerp(0.09, 0.17, ss(8.8, 10.8, s)) * (Hw / 0.82 > 1 ? 1 : Hw / 0.82 + 0.0), ry = lerp(0.04, 0.15, ss(8.8, 10.8, s));
      const outer = ell(X(cx), Y(cy), (rx + 0.04) * U, (ry + 0.04) * U, 18), inner = ell(X(cx), Y(cy), rx * U, ry * U, 18);
      p.wash('C.lpo' + sg, outer, PALETTE.rose, 0.4 * cl * bo, 1);
      p.ring('C.lpol' + sg, outer, { alpha: 0.8 * cl * bo, weight: 0.9 });
      p.wash('C.lpi' + sg, inner, PALETTE.mist, 0.45 * cl * bo, 1);
      p.ring('C.lpil' + sg, inner, { alpha: 0.85 * cl * bo, weight: 0.8 });
      if (sg > 0) lab('coel', tr('body cavity, with the side plate round it'), cx + rx + 0.04, cy, cl * 0.9, 'r');
    });
    // the paired aortae: small red rings under the somites, on each side of the rod
    const ao = ss(9.0, 9.6, s);
    [-1, 1].forEach((sg) => { if (ao > 0.03) p.blob('C.ao' + sg, X(sg * lerp(Hw * 0.3, 0.3, tf)), Y(rodY + lerp(0.12, 0.2, tf)), 0.05 * U + 0.9, 0.05 * U + 0.9, PALETTE.brick, 0.75, { alpha: ao * bo, n: 8 }); });
    if (ao > 0.5) lab('ao', tr('paired aortae'), -lerp(Hw * 0.3, 0.3, tf), rodY + lerp(0.12, 0.2, tf), ao * 0.9 * ss(9.8, 10.4, s), 'l');
    // the lower layer (endoderm): a flat sheet at the bottom, rolling up into a trough, then a tube with a narrow neck to the yolk sac
    const gA = ss(8.3, 9.2, s);
    const gcy = lerp(Tb * 0.78, G.Vb * 0.5 - 0.02, gutC), grx = lerp(Hw * 0.8, Hw * 0.3, gutC), gry = lerp(0.04, 0.17, gutC);
    const closeF = ss(9.8, 12.6, s);
    if (closeF < 0.6) {
      const trg = []; for (let i = 0; i <= 22; i++) { const u = (i / 22) * 2 - 1; trg.push([u * grx, gcy + gry * 2.0 * Math.pow(Math.abs(u), 2.4) - gry * 0.4 * (1 - u * u)]); }
      p.line('C.gutopen', trg.map(P2), { alpha: gA * bo * (1 - closeF * 1.6), weight: 1.8 });
      p.wash('C.gutopen', trg.concat([[grx, gcy - gry * 1.0], [-grx, gcy - gry * 1.0]]).map(P2), PALETTE.ochre, 0.3 * gA * bo * (1 - closeF * 1.6), 1);
    }
    {
      const nk = lerp(grx * 0.95, 0.07, closeF), y0 = gcy + gry * lerp(1.1, 1.5, closeF) + 0.02, y1 = yCy - yRy * 0.9;
      [-1, 1].forEach((sg) => p.line('C.nk' + sg, [[sg * nk, y0], [sg * nk * 0.95, (y0 + y1) / 2], [sg * nk * 1.05, y1]].map(P2), { alpha: 0.85 * gA * bo, weight: 1 }));
    }
    if (closeF > 0.12) {
      const gg = ell(X(0), Y(gcy), grx * 0.9 * U, (gry * 1.5 + 0.03) * U, 24);
      p.wash('C.gut', gg, PALETTE.sage, 0.4 * closeF * bo, 1);
      p.ring('C.gutl', gg, { alpha: ss(0.12, 0.5, closeF) * bo, weight: 1.2 });
      p.blob('C.gutlum', X(0), Y(gcy), grx * 0.34 * U, gry * 0.55 * U, PALETTE.paper, 0.7, { alpha: ss(0.4, 0.9, closeF) * bo, n: 8 });
    }
    lab('gut', s < 9.8 ? tr('lower layer: becoming the gut') : s < 11.2 ? tr('gut, open below') : tr('gut, with its neck to the yolk sac'), -grx, gcy, gA * 0.9 * bo, 'l');
    // ---- the amnion: from the body's edge over the back; as the body rolls under, it follows the sides down toward the cord
    const ext = tf * 0.5 * Math.PI, jy = topY(Hw * 0.97) + 0.04;
    const am = [];
    const ay = (t) => { const sn = Math.sin(t); return sn < 0 ? jy + sn * (Tb + G.amH + jy) : jy + sn * G.Vb * 0.9; };
    for (let i = 0; i <= 32; i++) { const t = lerp(Math.PI - ext, TAU + ext, i / 32); am.push([Math.cos(t) * G.amRx, ay(t)]); }
    p.wash('C.amn', am.map(P2).concat([[X(am[am.length - 1][0]), Y(jy)], [X(am[0][0]), Y(jy)]]), PALETTE.mist, 0.16 * bo, 1);
    p.line('C.amn', am.map(P2), { alpha: 0.9 * bo, weight: 1, inv: true });
    lab('amn', tr('amnion: arches over from the body\'s edge'), am[16][0] * 0.7, am[16][1], bo * 0.9, 'r');
    lab('skin', s < 9.6 ? tr('skin ectoderm') : tr('skin (surface ectoderm)'), -Hw * 0.7, topY(-Hw * 0.7), bo * 0.9, 'l');
    lab('np', s < 9.6 ? tr('neural plate') : s < 10.7 ? tr('neural groove closing') : tr('neural tube'), 0, topY(0) + (s < 10.7 ? 0.08 : tcy - topY(0) + 0.0), nA * 0.95, 'l');
    lab('rod', s < 8.8 ? tr('rod (notochordal plate)') : tr('rod (notochord)'), 0, rodY, rA * 0.9 * ss(8.4, 8.9, s), 'r');
    if (s > 9.4) lab('crest', tr('neural crest'), foldX * 1.0 * (1 - mo) + trx * 0.9 * mo, (topY(foldX) + 0.05) * (1 - mo) + (tcy - try_ * 0.5) * mo, ncA * 0.85, 'r');
  }
  lab('yolk', tr('yolk sac wall, with blood islands'), yRx * 0.8, yCy + yRy * 0.3, 0.9, 'r');
  return { G, X, Y };
}

// =============================================================================================================================
// 3. THE BODY FROM THE SIDE (stages 6 to 13), head up, the belly and the cord to the left (as chapter 10 draws it)
// =============================================================================================================================
// From stage 11 on, the outline, the creases of the limbs and the places of eye, ear, mouth, heart, liver, arm, leg and cord are those of
// chapter 10 (figures-body.js: traced from the NIH surface models of stages 12 and 14; stage 11 takes the stage 12 outline, stage 13 is the
// blend of 12 and 14). Stages 6 to 10 are a plate of our own (flat, then the head and tail folds curling toward the belly) that is blended
// into the traced outline between stages 10 and 11; the places of eye, ear and the rest are carried along on the plate by where they lie in
// the traced body. Everything below is in chord units (the greatest length = 1) and is scaled by the scene.
const NSEG = 160;
const sideCache = new Map();
function paramCentre(s, t) { const c = ss(8.4, 11, s); return { x: 0.2 * c * (1 - Math.pow(2 * t - 1, 2)), y: (t - 0.5) * 0.96 }; }
function paramThick(s, t) {
  const T = lerp(0.04, 0.36, ss(7.2, 11, s));
  const prof = Math.pow(Math.max(0.0001, 1 - Math.pow(2 * t - 1, 2)), 0.4);
  const head = 1 + 0.55 * ss(9, 11, s) * (1 - ss(0, 0.4, t));
  return T * Math.max(0.14, prof) * head;
}
function paramFrame(s, t, u) { // t along the length from the head, u across (-1 the belly edge, +1 the back edge)
  const c = paramCentre(s, t), a = paramCentre(s, Math.max(0, t - 1e-3)), b = paramCentre(s, Math.min(1, t + 1e-3));
  const tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty) || 1, th = paramThick(s, t) * 0.5 * u;
  return [c.x + (ty / l) * th, c.y - (tx / l) * th];
}
function paramOutlineRaw(s) {
  const o = [];
  for (let i = 0; i < 80; i++) o.push(paramFrame(s, i / 79, -1));
  for (let i = 0; i < 80; i++) o.push(paramFrame(s, 1 - i / 79, 1));
  return o;
}
const bboxOf = (pts) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } return [x0, y0, x1, y1]; };
let LMAP = null;
function landmarkMap() { // where each place of the traced stage 12 body lies on the plate: (t along, u across)
  if (LMAP) return LMAP;
  const B = bodyAt(12, null, 1), out = {};
  const ref = paramOutlineRaw(11), bb = bboxOf(ref), cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
  const tb = bboxOf(B.outline), tx = (tb[0] + tb[2]) / 2, ty = (tb[1] + tb[3]) / 2;
  const find = (p) => {
    let best = [0, 0, 1e9];
    for (let t = 0; t <= 1.0001; t += 0.01) for (let u = -1.6; u <= 1.6; u += 0.1) {
      const q = paramFrame(11, t, u), d = (q[0] - cx - (p[0] - tx)) ** 2 + (q[1] - cy - (p[1] - ty)) ** 2;
      if (d < best[2]) best = [t, u, d];
    }
    return best;
  };
  for (const k of Object.keys(B.lm)) {
    const v = B.lm[k];
    out[k] = v.length === 4 ? { pts: [find([v[0], v[1]]), find([v[2], v[3]])], r: null } : { pts: [find([v[0], v[1]])], r: v[2] ?? 0 };
  }
  return (LMAP = out);
}
function paramModel(s) {
  const raw = paramOutlineRaw(s), bb = bboxOf(raw), cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
  const lm = {}, M = landmarkMap(), k = paramThick(s, 0.5) / paramThick(11, 0.5);
  for (const key of Object.keys(M)) {
    const q = M[key].pts.map(([t, u]) => { const p = paramFrame(s, t, u); return [p[0] - cx, p[1] - cy]; });
    lm[key] = q.length === 2 ? [q[0][0], q[0][1], q[1][0], q[1][1]] : [q[0][0], q[0][1], M[key].r * Math.max(0.5, Math.min(1.1, k * 1.4))];
  }
  return { outline: raw.map(([x, y]) => [x - cx, y - cy]), lm, armPoly: null, legPoly: null, cordHalf: lerp(0.026, 0.016, ss(8, 12, s)) };
}
/** The body's outline (160 points: from the top of the head down the belly side, then up the back), the places and the limb outlines at stage s,
 *  in chord units, the middle of the outline's box at the origin. Cached per 1/40 stage. */
export function sideBase(s) {
  const q = Math.round(Math.max(6, Math.min(13, s)) * 40);
  if (sideCache.has(q)) return sideCache.get(q);
  const S = q / 40, w = ss(10, 11, S);
  let res;
  if (w >= 1) { const B = bodyAt(S, null, 1); res = { outline: B.outline, lm: B.lm, armPoly: B.armPoly, legPoly: B.legPoly, cordHalf: B.cordHalf }; }
  else {
    const P = paramModel(S);
    if (w <= 0) res = P;
    else {
      const B = bodyAt(11, null, 1), lm = {};
      for (const k of Object.keys(P.lm)) lm[k] = P.lm[k].map((v, i) => lerp(v, B.lm[k][i] ?? v, w));
      res = { outline: P.outline.map((p, i) => [lerp(p[0], B.outline[i][0], w), lerp(p[1], B.outline[i][1], w)]), lm, armPoly: B.armPoly, legPoly: B.legPoly, cordHalf: lerp(P.cordHalf, B.cordHalf, w) };
    }
  }
  const bb = bboxOf(res.outline), cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
  const sh = (p) => [p[0] - cx, p[1] - cy];
  const lm = {};
  for (const k of Object.keys(res.lm)) { const v = res.lm[k]; lm[k] = v.length === 4 ? [v[0] - cx, v[1] - cy, v[2] - cx, v[3] - cy] : [v[0] - cx, v[1] - cy, v[2]]; }
  const out = { outline: res.outline.map(sh), lm, armPoly: res.armPoly && res.armPoly.map(sh), legPoly: res.legPoly && res.legPoly.map(sh), cordHalf: res.cordHalf, s: S };
  // the back line: the right-hand run of the outline from the head top to the rump
  const run = []; for (let i = 159; i >= 90; i--) run.push(out.outline[i]);
  out.run = run;
  let len = 0; const cum = [0];
  for (let i = 1; i < run.length; i++) { len += Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]); cum.push(len); }
  out.runLen = len; out.runCum = cum;
  if (sideCache.size > 400) sideCache.clear();
  sideCache.set(q, out);
  return out;
}
/** A point on the back line at fraction u of its length, inset by off (chord units) toward the inside; returns {p, t} (t: unit tangent). */
function backAt(b, u, off = 0) {
  const run = b.run, tgt = Math.max(0, Math.min(1, u)) * b.runLen, cum = b.runCum;
  let i = 0; while (i < run.length - 2 && cum[i + 1] < tgt) i++;
  const dl = tgt - cum[i], dd = (cum[i + 1] - cum[i]) || 1, f = dl / dd;
  const a = run[i], c = run[i + 1];
  const tx = c[0] - a[0], ty = c[1] - a[1], l = Math.hypot(tx, ty) || 1;
  const p = [lerp(a[0], c[0], f), lerp(a[1], c[1], f)], t = [tx / l, ty / l];
  let nx = -t[1], ny = t[0];
  if (nx * (0 - p[0]) + ny * (0 - p[1]) < 0) { nx = -nx; ny = -ny; }   // toward the middle of the box
  return { p: [p[0] + nx * off, p[1] + ny * off], t, n: [nx, ny], edge: p };
}
/** A point on the back line at fraction u, inset by off, in chord units (for the cards of the scene). */
export function sideBackAt(s, u, off = 0) { return backAt(sideBase(s), u, off).p; }
const uOfPoint = (b, pt) => { let best = 0, bd = 1e9; for (let i = 0; i < b.run.length; i++) { const d = (b.run[i][0] - pt[0]) ** 2 + (b.run[i][1] - pt[1]) ** 2; if (d < bd) { bd = d; best = i; } } const cu = b.runCum[best]; return cu / b.runLen; };
const unit2 = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

/** The side view's wider layout (chord units, same origin as sideBase): the amnion, the yolk sac with its stalk, the cord. yr: the yolk sac's
 *  diameter as a fraction of the body's greatest length (the scene gives it from the measured sizes). Returns the box of what is drawn. */
export function sideLayout(s, yr) {
  const b = sideBase(s), bb = bboxOf(b.outline);
  const w = ss(8.8, 10.8, s);
  const am = { cx: lerp(bb[0] * 0.5 + bb[2] * 0.5 + 0.0, (bb[0] + bb[2]) / 2, w), cy: (bb[1] + bb[3]) / 2 - 0.004, rx: lerp(0.2, (bb[2] - bb[0]) / 2 + 0.075, w), ry: (bb[3] - bb[1]) / 2 + 0.06, w };
  am.cx = lerp(bb[2] - 0.02, (bb[0] + bb[2]) / 2, w);
  const cb = b.lm.cordBase, cd = b.lm.cord;
  const ry = Math.max(0.07, Math.min(0.27, yr * 0.5)), rx = ry * 1.02;
  const left = lerp(bb[0], am.cx - am.rx, w);
  const yc = [Math.min(cb[0] - 0.05 - rx * 0.8, left - rx * 0.5), cb[1] - ry * 0.9 - 0.02];
  const yolk = { cx: yc[0], cy: yc[1], rx, ry };
  const ws = lerp(0.2, 0.026, ss(9, 13, s));
  const dir = unit2([0, 0], [-1, 0.62]);
  const cord = [], cl = 1.0, cw = Math.max(0.03, b.cordHalf * 2);
  for (let i = 0; i <= 12; i++) { const t = i / 12; cord.push([cd[0] + dir[0] * t * cl, cd[1] + dir[1] * t * cl + 0.1 * t * t]); }
  const x0 = Math.min(bb[0], am.cx - am.rx, yolk.cx - rx), x1 = Math.max(bb[2], am.cx + am.rx), y0 = Math.min(bb[1], am.cy - am.ry, yolk.cy - ry), y1 = Math.max(bb[3], am.cy + am.ry, yolk.cy + ry);
  return { b, am, yolk, ws, cord, cw, box: [x0, y0, x1, y1], outlineBox: bb };
}

/** g: {x, y, L (world units per chord), s, pw, vd (fade), pulse, nS (somite pairs drawn), yr, labels (array to fill)} */
export function drawSide(h, g) {
  const { x, y, L, s, vd } = g;
  if (vd < 0.02) return;
  const p = pen(h, g.pw, vd);
  const lay = sideLayout(s, g.yr), b = lay.b, ctx = h.ctx;
  const W = (q) => [x + q[0] * L, y + q[1] * L];
  const k = L / 300;
  const LM = b.lm;
  const labels = g.labels || [];
  const lab = (id, text, anchor, alpha, side) => { if (alpha > 0.3) labels.push({ id, text, ax: anchor[0], ay: anchor[1], alpha, side }); };
  // ---- the yolk sac, its stalk to the belly (a wide opening at first, narrowing to a neck), vessels and blood islands
  const Y = lay.yolk, yc = W([Y.cx, Y.cy]), yrx = Y.rx * L, yry = Y.ry * L;
  const yp = ell(yc[0], yc[1], yrx, yry, 24);
  p.wash('S.yolk', yp, PALETTE.ochre, 0.36, 1);
  p.ring('S.yolk', yp, { alpha: 0.9, weight: 1, pw: g.pw });
  const cb = W(LM.cordBase), ws = lay.ws * L;
  const ysP = [yc[0] + yrx * 0.9, yc[1] + yry * 0.38];
  p.line('S.ysl', [[cb[0] + 1, cb[1] - ws / 2 - 2 * k], [(cb[0] + ysP[0]) / 2, (cb[1] + ysP[1]) / 2 - ws / 2 - 1], [ysP[0], ysP[1] - ws / 2 - 3 * k]], { alpha: 0.85, weight: 1 });
  p.line('S.ysr', [[cb[0] + 1, cb[1] + ws / 2 - 2 * k], [(cb[0] + ysP[0]) / 2, (cb[1] + ysP[1]) / 2 + ws / 2 - 1], [ysP[0], ysP[1] + ws / 2 - 3 * k]], { alpha: 0.85, weight: 1 });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.62 + i * 0.19) + Math.PI * 0.5, ex = yc[0] + Math.cos(a) * yrx * 0.95, ey = yc[1] + Math.sin(a) * yry * 0.92;
    ctx.moveTo(ysP[0], ysP[1]); ctx.bezierCurveTo(ysP[0] - yrx * 0.3, ysP[1] - yry * 0.1 * (i - 2), ex + (yc[0] - ex) * 0.4, ey + (yc[1] - ey) * 0.2, ex, ey);
  }
  ctx.strokeStyle = PALETTE.brick; ctx.globalAlpha = 0.34 * vd * ss(8.8, 9.8, s); ctx.lineWidth = 0.6; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.62 + i * 0.1) + Math.PI * 0.5; p.blob('S.bi' + i, yc[0] + Math.cos(a) * yrx * 0.98, yc[1] + Math.sin(a) * yry * 0.95, 1.5 * k + 0.7, 1.5 * k + 0.7, PALETTE.brick, 0.65, { n: 6, inv: true }); }
  // ---- the cord (the connecting stalk): from the belly to the left, off the page toward the shell; the allantois and the first vessels in it
  const cs = lay.cord.map(W), cwid = lay.cw * L;
  const sideOf = (pts, sg) => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)]; const tx = c[0] - a[0], ty = c[1] - a[1], l = Math.hypot(tx, ty) || 1; return [q[0] - (ty / l) * cwid * 0.5 * sg, q[1] + (tx / l) * cwid * 0.5 * sg]; });
  const cl = sideOf(cs, 1), cr = sideOf(cs, -1);
  p.wash('S.cord', cl.concat(cr.slice().reverse()), PALETTE.clay, 0.26, 1);
  p.line('S.stk1', cl, { alpha: 0.8, weight: 1.1, inv: true });
  p.line('S.stk2', cr, { alpha: 0.8, weight: 1.1, inv: true });
  p.line('S.all', cs.slice(0, 6), { alpha: 0.9 * ss(8.2, 9.2, s), weight: 1.8, smooth: false, inv: true });
  p.line('S.stkv', cs.slice(1, 10), { alpha: 0.6 * ss(9, 10, s), weight: 1.2, inv: true });
  // ---- the amnion: a cleft over the back of the flat disc, then a whole bag round the body
  {
    const A = lay.am, ext = A.w * (Math.PI / 2), am = [];
    const n = 36;
    for (let i = 0; i <= n; i++) { const t = lerp(-Math.PI / 2 - ext, Math.PI / 2 + ext, i / n); am.push(W([A.cx + Math.cos(t) * A.rx, A.cy + Math.sin(t) * A.ry])); }
    p.wash('S.amn', A.w > 0.95 ? am : am.concat([[W([A.cx, A.cy + A.ry])[0], W([A.cx, A.cy + A.ry])[1]]]), PALETTE.mist, 0.14, 1);
    p.line('S.amn', am, { alpha: 0.75, weight: 0.9, inv: true });
  }
  // ---- the body
  const body = b.outline.map(W);
  p.wash('S.body', body, PALETTE.apricot, 0.42, 2);
  p.ring('S.body', body, { alpha: 1, weight: 1.5, pw: g.pw });
  const dorsalEnd = body[0];
  // ---- the gut: fore-, mid- and hindgut as a tube along the inside of the back, the midgut open to the yolk stalk
  const gA = ss(9.3, 10.1, s);
  const uEar = uOfPoint(b, LM.ear);
  if (gA > 0.03) {
    const fg = [], mg = [], hg = [];
    const goff = (u) => 0.1 + 0.1 * Math.exp(-Math.pow((u - 0.62) / 0.09, 2));
    const path = (u0, u1, n, out) => { for (let i = 0; i <= n; i++) { const u = lerp(u0, u1, i / n), q = backAt(b, u, goff(u)); out.push(W(q.p)); } };
    path(Math.min(0.55, uEar + 0.04), 0.5, 8, fg); path(0.5, 0.74, 7, mg); path(0.74, 0.95, 6, hg);
    p.line('S.fg', fg, { alpha: 0.85 * gA, weight: 1.6 });
    p.line('S.mg', mg, { alpha: 0.7 * gA, weight: 1.3, inv: true });
    p.line('S.hg', hg, { alpha: 0.85 * gA, weight: 1.6 });
    const nk = mg[Math.round(mg.length * 0.45)];
    p.line('S.neck', [nk, [(nk[0] + cb[0]) / 2, (nk[1] + cb[1]) / 2], [cb[0] + 3 * k, cb[1]]], { alpha: 0.8 * gA, weight: 1.4 });
    lab('gut', tr('gut: fore, mid, hind'), hg[2], gA * 0.9, 'r');
  }
  // ---- somites: a row of blocks along the back (numbered every fifth); the first behind the ear, spaced evenly to the rump
  const nS = g.nS | 0;
  // the first somite lies behind the ear; at stages 9 and 10 the row sits in the middle of the body (measured on 3D reconstructions, header)
  const u0 = lerp(0.4, Math.min(0.5, uEar + 0.04), ss(10, 12, s));
  // the upper limb bud lies opposite somites 8 to 10 (O'Rahilly and Mueller 1987, stage 12 text): the ninth somite is set opposite the arm bud's place
  const uArm = Math.max(u0 + 0.05, uOfPoint(b, [(LM.arm[0] + LM.arm[2]) / 2, (LM.arm[1] + LM.arm[3]) / 2]));
  const somU = (i) => (i <= 8 ? u0 + (i * (uArm - u0)) / 8 : uArm + ((i - 8) * (0.95 - uArm)) / 23);
  const somAt = (i) => backAt(b, somU(i), 0.052);
  const somR = Math.max(1.1, 0.0085 * L);
  if (nS > 0) {
    ctx.save(); ctx.beginPath();
    for (let i = 0; i < nS; i++) { const q = somAt(i), c = W(q.p), ang = Math.atan2(q.t[1], q.t[0]); ctx.moveTo(c[0] + somR * 1.5, c[1]); ctx.ellipse(c[0], c[1], somR * 1.55, somR * 0.95, ang + Math.PI / 2, 0, TAU); }
    ctx.globalAlpha = 0.5 * vd; ctx.fillStyle = PALETTE.ochre; ctx.fill();
    ctx.globalAlpha = 0.7 * vd; ctx.strokeStyle = PALETTE.graphite; ctx.lineWidth = 0.6; ctx.stroke(); ctx.restore();
    for (let i = 4; i < nS; i += 5) { const q = somAt(i), c = W(q.edge); p.label('S.sn' + i, String(i + 1), c[0] - q.n[0] * L * 0.035 + 3, c[1] - q.n[1] * L * 0.035 + 3, { size: 9.5, align: 'left', alpha: 0.8 }); }
  }
  // ---- the neural tube: a line inside the back, solid where the tube is closed, dotted where it is open; rings at the open ends
  const nt = ss(9.4, 10.2, s);
  const bv = ss(10.3, 11.3, s);
  if (nt > 0.03) {
    const cLo = lerp(0.46, 0, ss(10, 11.3, s)), cHi = lerp(0.54, 1, ss(10, 12.4, s));
    const uJ = lerp(0, uEar + 0.03, bv);
    const seg = (a, c) => { const o = []; for (let i = 0; i <= 12; i++) o.push(W(backAt(b, lerp(a, c, i / 12), 0.03).p)); return o; };
    const a0 = Math.max(uJ, 0), c0 = Math.max(cLo, uJ);
    if (c0 - a0 > 0.01) p.line('S.nt.a', seg(a0, c0), { alpha: 0.8 * nt, weight: 1.2, inv: true });
    if (cHi - c0 > 0.01) p.line('S.nt.b', seg(c0, cHi), { alpha: 0.9 * nt, weight: 2.2 });
    if (cHi < 0.99) p.line('S.nt.c', seg(cHi, 0.98), { alpha: 0.8 * nt, weight: 1.2, inv: true });
    lab('tube', tr('neural tube'), W(backAt(b, 0.62, 0.03).p), nt * 0.9, 'r');
  }
  // ---- the brain: bulges of the tube at the head end (from stage 10.3), the midbrain bend; the eye's stalk joins the forebrain
  const hc = LM.head, hR = hc[2], ef = unit2(LM.ear, LM.eye), dors = unit2(LM.heart, hc);
  const bat = (dn, df) => [hc[0] + dors[0] * dn * 0.8 * hR + ef[0] * df * hR, hc[1] + dors[1] * dn * 0.8 * hR + ef[1] * df * hR];
  let telP = null, mesP = null;
  if (bv > 0.03) {
    const gr = ss(11, 13, s);
    const V = [['tel', bat(0.22, 0.42), 0.3 * (0.7 + 0.3 * gr)], ['mes', bat(0.6, -0.1), 0.26 * (0.7 + 0.3 * gr)], ['met', bat(0.44, -0.4), 0.2], ['myel', bat(0.18, -0.62), 0.2]];
    const cl2 = [], wd = [];
    V.forEach(([nm, c, r], i) => {
      if (cl2.length) { const pc = cl2[cl2.length - 1]; cl2.push([(pc[0] + c[0]) / 2, (pc[1] + c[1]) / 2]); wd.push(wd[wd.length - 1] * 0.62); }
      cl2.push(c); wd.push(r * hR * 1.05);
    });
    const Lp = [], Rp = [];
    cl2.forEach((c, i) => { const a0 = cl2[Math.max(0, i - 1)], a1 = cl2[Math.min(cl2.length - 1, i + 1)]; const tx = a1[0] - a0[0], ty = a1[1] - a0[1], l = Math.hypot(tx, ty) || 1; Lp.push(W([c[0] - (ty / l) * wd[i], c[1] + (tx / l) * wd[i]])); Rp.push(W([c[0] + (ty / l) * wd[i], c[1] - (tx / l) * wd[i]])); });
    const poly = Lp.concat(Rp.reverse());
    p.wash('S.br', poly, PALETTE.sage, 0.34, 1);
    p.ring('S.br', poly, { alpha: 0.75 * bv, weight: 0.9, inv: false });
    telP = W(V[0][1]); mesP = W(V[1][1]);
    // the bend: the tube turns sharply at the midbrain (a dotted tick across it)
    p.line('S.flex', [[mesP[0] - 4 * k - 3, mesP[1] - 4], [mesP[0] + 4 * k + 3, mesP[1] + 4]], { alpha: 0.5 * ss(11.2, 12, s), weight: 0.8, smooth: false, inv: true });
    lab('brain', s < 11.6 ? tr('brain: three swellings') : tr('brain, bent at the midbrain'), W(V[1][1]), bv * 0.95, 'r');
  }
  // ---- the heart: a looped tube in a pericardial bulge on the belly, with its beat; the liver below it
  const hb = ss(9.8, 10.8, s);
  const hp = W([LM.heart[0], LM.heart[1]]), hr = LM.heart[2] * L * lerp(0.7, 1, ss(10, 12.5, s)) * (1 + 0.06 * (g.pulse ?? 0));
  if (hb > 0.03) {
    p.ring('S.peri', ell(hp[0], hp[1], hr * 1.05, hr * 0.95, 18), { alpha: 0.55 * hb, weight: 0.8, inv: true });
    const lp = ss(10.3, 12.2, s), pu = 1 + 0.16 * (g.pulse ?? 0), r = hr * 0.8;
    const pts = [[hp[0] + r * 0.55, hp[1] - r * 0.5], [hp[0] + r * (0.25 + 0.2 * lp), hp[1] - r * (0.55 - 0.1 * lp)], [hp[0] - r * 0.1, hp[1] + r * (0.15 + 0.25 * lp)], [hp[0] - r * (0.5 + 0.1 * lp), hp[1] + r * 0.45]];
    p.line('S.htube', pts, { alpha: 0.9 * hb, weight: 4.5 * k + 1.5, inv: true });
    p.blob('S.hatr', pts[1][0], pts[1][1], r * 0.3 * lerp(0.7, 1, lp), r * 0.26, PALETTE.brick, 0.55, { alpha: hb * ss(10.6, 11.4, s), inv: true, n: 8 });
    p.blob('S.hven', pts[2][0], pts[2][1], r * 0.34 * pu * lerp(0.7, 1, lp), r * 0.3 * pu, PALETTE.brick, 0.6, { alpha: hb, inv: true, n: 9 });
    p.blob('S.hblb', pts[3][0], pts[3][1], r * 0.18, r * 0.16, PALETTE.brick, 0.5, { alpha: hb * ss(10.6, 11.4, s), inv: true, n: 7 });
    const liv = ss(11.4, 12.8, s);
    if (liv > 0.03) { const lv = W([LM.liver[0], LM.liver[1]]), lr = LM.liver[2] * L; p.blob('S.liver', lv[0], lv[1], lr * 0.9, lr * 0.66, PALETTE.clay, 0.45, { alpha: liv, inv: true, n: 9 }); lab('liver', tr('liver'), lv, liv * 0.9, 'l'); }
    lab('heart', s < 11.2 ? tr('heart tube in its sac') : tr('heart: looped tube in its sac'), hp, hb * 0.95, 'l');
  }
  // ---- the head: eye (groove, vesicle with its stalk, cup and lens plate), ear (placode, pit, vesicle)
  const ov = ss(10.4, 11.4, s);
  const ec = W([LM.eye[0], LM.eye[1]]), er = Math.max(1.5, LM.eye[2] * L * lerp(0.75, 1, ss(10.4, 13, s)));
  if (ov > 0.03) {
    const stalk = ss(11.2, 12, s);
    if (stalk > 0.03 && telP) p.line('S.eyest', [ec, [(ec[0] + telP[0]) / 2, (ec[1] + telP[1]) / 2], telP], { alpha: 0.7 * stalk, weight: 1.4 });
    p.ring('S.eye', ell(ec[0], ec[1], er, er * 0.92, 14), { alpha: 0.9 * ov, weight: 1 });
    p.wash('S.eye', ell(ec[0], ec[1], er, er * 0.92, 14), PALETTE.mist, 0.3 * ov);
    const cup = ss(12.2, 13.0, s);
    if (cup > 0.03) {
      p.ring('S.cup', ell(ec[0], ec[1], er * 0.66, er * 0.6, 12), { alpha: 0.7 * cup, weight: 0.8 });
      p.blob('S.lens', ec[0] + ef[0] * er * 0.5, ec[1] + ef[1] * er * 0.5, er * 0.3, er * 0.16, PALETTE.paper, 0.7, { alpha: cup * ss(12.5, 13, s), n: 6 });
    }
    lab('eye', s < 11.4 ? tr('optic groove') : s < 12.2 ? tr('eye vesicle and stalk') : tr('eye cup, lens plate'), ec, ov * 0.95, 'l');
  }
  const otP = W([LM.ear[0], LM.ear[1]]), otR = Math.max(1.4, LM.ear[2] * L);
  const ot = ss(9.5, 10.0, s);
  if (ot > 0.03) {
    const pit = ss(10.9, 11.6, s) * (1 - ss(12.2, 12.9, s)), ves = ss(12.3, 13, s);
    p.ring('S.ot', ell(otP[0], otP[1], otR * lerp(1, 0.7, ves), otR * lerp(1, 0.7, ves), 12), { alpha: 0.85 * ot, weight: 0.9 });
    if (pit > 0.03) p.blob('S.otp', otP[0], otP[1], otR * 0.38, otR * 0.38, PALETTE.plum, 0.7, { alpha: pit, n: 6 });
    if (ves > 0.03) p.blob('S.otv', otP[0], otP[1], otR * 0.5, otR * 0.5, PALETTE.mist, 0.6, { alpha: ves, n: 8 });
    lab('ear', s < 10.9 ? tr('ear placode') : s < 12.3 ? tr('ear pit') : tr('ear vesicle'), otP, ot * 0.95, 'r');
  }
  // ---- the pharyngeal arches: ridges between the mouth and the ear (as chapter 10 places them); 1 at stage 10, 2 at 11, 3 at 12, 4 at 13
  {
    const m = LM.mouth, e2 = LM.ear, uu = unit2(m, e2), dist = Math.hypot(e2[0] - m[0], e2[1] - m[1]);
    let sv = [-uu[1], uu[0]];
    if (sv[0] * (LM.heart[0] - m[0]) + sv[1] * (LM.heart[1] - m[1]) < 0) sv = [-sv[0], -sv[1]];
    let first = null;
    [10.0, 10.9, 11.9, 12.9].forEach((s0, j) => {
      const a = ss(s0 - 0.1, s0 + 0.6, s); if (a < 0.03) return;
      const c = [m[0] + uu[0] * dist * 0.42 + sv[0] * (0.03 + 0.036 * j), m[1] + uu[1] * dist * 0.42 + sv[1] * (0.03 + 0.036 * j)], len = dist * (0.34 - 0.05 * j), bow = 0.01 * (1 + (j === 1 ? 0.8 : 0));
      const pts = [[c[0] - uu[0] * len * 0.5, c[1] - uu[1] * len * 0.5], [c[0] + sv[0] * bow, c[1] + sv[1] * bow], [c[0] + uu[0] * len * 0.5, c[1] + uu[1] * len * 0.5]].map(W);
      p.line('S.ar' + j, pts, { alpha: 0.85 * a, weight: 1.2 });
      p.wash('S.ar' + j, pts.concat([[pts[1][0] + sv[0] * 0.014 * L, pts[1][1] + sv[1] * 0.014 * L]]), PALETTE.rose, 0.22 * a);
      if (!first) first = W(c);
    });
    if (first) lab('arch', s < 11.9 ? (s < 10.9 ? tr('arch 1') : tr('arches 1, 2')) : s < 12.9 ? tr('arches 1 to 3') : tr('arches 1 to 4'), first, 0.95, 'l');
  }
  // ---- the limb buds: the traced outlines of the arm and the leg (as chapter 10), the arm first, the leg just after
  if (b.armPoly) {
    const aA = ss(11.7, 12.7, s), aL = ss(12.7, 13.6, s);
    if (aL > 0.03) p.ring('S.leg', b.legPoly.map(W), { alpha: aL, weight: 1.2 });
    if (aA > 0.03) p.ring('S.arm', b.armPoly.map(W), { alpha: aA, weight: 1.2 });
    if (aL > 0.03) p.wash('S.leg', b.legPoly.map(W), PALETTE.clay, 0.2 * aL, 1);
    if (aA > 0.03) p.wash('S.arm', b.armPoly.map(W), PALETTE.clay, 0.2 * aA, 1);
    const ac = W([(LM.arm[0] + LM.arm[2]) / 2, (LM.arm[1] + LM.arm[3]) / 2]), lc = W([(LM.leg[0] + LM.leg[2]) / 2, (LM.leg[1] + LM.leg[3]) / 2]);
    if (aA > 0.3) lab('arm', aL > 0.3 ? tr('arm bud') : tr('arm bud'), ac, aA * 0.95, 'r');
    if (aL > 0.3) lab('leg', tr('leg bud'), lc, aL * 0.95, 'l');
  }
  // ---- the open ends of the neural tube
  const rost = (1 - ss(10.9, 11.7, s)) * ss(9.6, 10.2, s);
  const caud = (1 - ss(11.9, 12.7, s)) * ss(9.6, 10.2, s);
  const rnpP = bv > 0.2 && telP ? [telP[0] + ef[0] * hR * 0.3 * L, telP[1] + ef[1] * hR * 0.3 * L] : [dorsalEnd[0], dorsalEnd[1] - 2 * k];
  const cnpP = W(LM.rump);
  if (rost > 0.03) { p.ring('S.rnp', ell(rnpP[0], rnpP[1], 3.4 * k + 1, 3.4 * k + 1, 12), { alpha: 0.9 * rost, weight: 1 }); lab('rnp', tr('head opening'), rnpP, rost * 0.9, 'l'); }
  if (caud > 0.03) { p.ring('S.cnp', ell(cnpP[0], cnpP[1], 3.4 * k + 1, 3.4 * k + 1, 12), { alpha: 0.9 * caud, weight: 1 }); lab('cnp', tr('tail opening'), cnpP, caud * 0.9, 'r'); }
  if (s > 12.4) lab('tail', tr('tail-like end bud'), cnpP, ss(12.4, 12.9, s) * 0.8, 'r');
  lab('yolk', tr('yolk sac'), yc, 0.95, 'l');
  lab('cord', s > 11.6 ? tr('cord, on to the shell') : tr('stalk, on to the shell'), cs[4], 0.9, 'l');
  return { yc, cs, hp, ec, otP, somAt: (i) => W(somAt(i).p), W, uEar };
}

// =============================================================================================================================
// 4. THE INSIDE OF THE BODY AND THE PERIPHERY, IN THE LENGTHWAYS CUT (drawing A)
// =============================================================================================================================
/** g: {A, G (scene geomA), s, pw, va, pulse} */
export function drawInnerA(h, g) {
  const { A, G, s, va } = g;
  if (va < 0.02) return;
  const p = pen(h, g.pw, va);
  const N = G.cl.length - 1;
  const at = (i, off) => { // a point at centre-line index i, offset off (in thickness units, + dorsal)
    const a = G.cl[Math.max(0, i - 1)], b = G.cl[Math.min(N, i + 1)];
    const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1, nx = -ty / l, ny = tx / l;
    const th = thick(i / N);
    return [A.x + G.cl[i][0] + nx * th * off, A.y + G.cl[i][1] + ny * th * off];
  };
  // thickness at index i: use the outline (dorsal minus ventral distance)
  const thick = (t) => { const i = Math.round(t * N); return Math.hypot(G.dors[i][0] - G.vent[i][0], G.dors[i][1] - G.vent[i][1]); };
  const line = (key, from, to, off, al, o = {}) => { const pts = []; for (let i = from; i <= to; i++) pts.push(at(i, off)); if (pts.length > 1) p.line(key, pts, { alpha: al, weight: o.weight ?? 1, inv: o.inv }); return pts; };
  // index 0 is the tail (at +x), N the head
  const f = G.f;
  // neural tube along the back: plate (dotted band) -> groove -> tube; closed middle, open ends (neuropores)
  const nA = ss(8.0, 8.8, s);
  if (nA > 0.03) {
    const c0 = Math.round(N * lerp(0.46, 0.0, ss(9.8, 12.6, s))), c1 = Math.round(N * lerp(0.54, 1.0, ss(9.8, 11.6, s)));
    // index 0 = tail; the closed stretch grows toward both ends (head end closes at 11, tail end at 12)
    const cl = Math.max(0, Math.min(N, Math.round(N * lerp(0.46, 0, ss(10.0, 12.4, s))))), ch = Math.min(N, Math.round(N * lerp(0.54, 1.0, ss(10.0, 11.3, s))));
    const off = 0.34;
    const closedA = ss(9.8, 10.4, s);
    p.line('A.nt.open', (() => { const a = []; for (let i = 0; i <= N; i++) a.push(at(i, off)); return a; })(), { alpha: 0.7 * nA * (1 - closedA * 0.6), weight: 2.4, inv: true });
    if (closedA > 0.03 && ch > cl) { line('A.nt.closed', cl, ch, off, closedA, { weight: 2.6 }); p.wash('A.nt', (() => { const a = []; for (let i = cl; i <= ch; i++) a.push(at(i, off + 0.07)); for (let i = ch; i >= cl; i--) a.push(at(i, off - 0.07)); return a; })(), PALETTE.sage, 0.5 * closedA); }
    // brain end swelling from stage 11
  }
  // the rod (notochord): under the tube, from the tail end of the head bulge to the tail
  const rA = ss(8.1, 8.8, s);
  if (rA > 0.03) line('A.rod', Math.round(N * 0.06), Math.round(N * 0.9), 0.17, 0.85 * rA, { weight: 1.6 });
  // the gut: foregut (blind pouch toward the head), midgut open to the yolk sac, hindgut toward the tail; a tube under the rod
  const gA = ss(8.6, 9.4, s);
  if (gA > 0.03) {
    const fg = line('A.foregut', Math.round(N * 0.62), Math.round(N * 0.94), -0.18, gA, { weight: 1.5 });
    line('A.hindgut', Math.round(N * 0.05), Math.round(N * 0.32), -0.18, gA, { weight: 1.5 });
    line('A.midgut', Math.round(N * 0.32), Math.round(N * 0.62), -0.18, gA * 0.7, { weight: 1.2, inv: true });
    p.wash('A.fg', (() => { const a = []; for (let i = Math.round(N * 0.62); i <= Math.round(N * 0.94); i++) a.push(at(i, -0.12)); for (let i = Math.round(N * 0.94); i >= Math.round(N * 0.62); i--) a.push(at(i, -0.28)); return a; })(), PALETTE.sage, 0.4 * gA);
  }
  // the mouth plate (oropharyngeal membrane): a short cross-line at the head end of the foregut
  const mA = ss(9.2, 10.0, s);
  if (mA > 0.03) { const a = at(Math.round(N * 0.95), 0.0), b = at(Math.round(N * 0.95), -0.45); p.line('A.mouth', [a, b], { alpha: 0.9 * mA, weight: 1.4, smooth: false }); }
  // the allantois: a small blind outgrowth of the hindgut into the stalk (from stage 7)
  const alA = ss(6.9, 7.6, s);
  if (alA > 0.03) {
    const a = at(Math.round(N * 0.1), -0.3);
    const b = [a[0] + (G.stalk[0][0] - G.cl[Math.round(N * 0.1)][0]) * 0.8, a[1] + (G.stalk[0][1] - G.cl[Math.round(N * 0.1)][1]) * 0.8];
    p.line('A.allant', [a, [(a[0] + b[0]) / 2 + 2, (a[1] + b[1]) / 2], b], { alpha: 0.85 * alA, weight: 1.8, inv: true });
  }
  // the heart sits where the scene draws it; its cavity (the pericardial cavity) is a thin outline round it
  const hv = ss(9.4, 9.9, s);
  if (hv > 0.03) {
    const hp = [A.x + G.heart[0], A.y + G.heart[1]], r = G.heartR * 1.9;
    p.ring('A.peri', ell(hp[0], hp[1], r * 1.15, r, 14), { alpha: 0.6 * hv, weight: 0.8, inv: true });
  }
  // the heart tube joins the vessels: two aortae along the back (stage 9 on)
  const aA = ss(9.0, 9.7, s);
  if (aA > 0.03) line('A.aorta', Math.round(N * 0.12), Math.round(N * 0.9), 0.08, 0.75 * aA, { weight: 1.1, inv: true });
  // names in a column at the left of the body when the picture is close
  if (g.zoomed) {
    const cx = A.x + G.cen[0], cy = A.y + G.cen[1], S = G.Lw;
    const items = [
      [tr('neural tube'), at(Math.round(N * 0.5), 0.34), nA * ss(9.6, 10.2, s)],
      [tr('rod (notochord)'), at(Math.round(N * 0.3), 0.17), rA * 0.95],
      [tr('foregut'), at(Math.round(N * 0.8), -0.2), gA],
      [tr('hindgut'), at(Math.round(N * 0.15), -0.3), gA],
      [tr('mouth plate'), at(Math.round(N * 0.95), -0.2), mA],
      [tr('allantois'), at(Math.round(N * 0.1), -0.3), alA],
      [tr('heart and its sac'), [A.x + G.heart[0], A.y + G.heart[1]], hv],
      [tr('paired aortae'), at(Math.round(N * 0.5), 0.08), aA * 0.9],
    ].filter((q) => q[2] > 0.3);
    if (g.labels) items.forEach(([text, pt, al]) => g.labels.push({ id: 'in.' + text, text, ax: pt[0], ay: pt[1], alpha: al, side: 'l' }));
  }
}

/** Villi of three kinds at angle a on a shell of radius R: primary (cytotrophoblast column with syncytial cover), secondary (core of mesoderm),
 *  tertiary (with small vessels). kind 1..3 and u (length) given by the scene; the stage thresholds are the scene's. */
export function drawVillus(h, key, cx, cy, R, a, len, kind, alpha, w) {
  const ca = Math.cos(a), sa = Math.sin(a);
  drawVillusAt(h, key, cx + ca * R, cy + sa * R, ca, sa, len, kind, alpha, w);
}
/** The same villus from any base point (bx, by) in the direction (ca, sa) (a unit vector): a shell that is not a circle, or a base inside the wall.
 *  tint is an optional wash colour (the young, unbranched villi are paler). */
export function drawVillusAt(h, key, bx, by, ca, sa, len, kind, alpha, w, tint) {
  const nx = -sa, ny = ca;
  const wd = len * (kind === 1 ? 0.14 : 0.2);
  const cx = bx, cy = by, R = 0;
  const base = [bx, by], tip = [bx + ca * len, by + sa * len];
  const mid = [bx + ca * len * 0.55, by + sa * len * 0.55];
  const l1 = [[base[0] + nx * wd, base[1] + ny * wd], [mid[0] + nx * wd * 0.9, mid[1] + ny * wd * 0.9], [tip[0] + nx * wd * 0.3, tip[1] + ny * wd * 0.3]];
  const l2 = [[base[0] - nx * wd, base[1] - ny * wd], [mid[0] - nx * wd * 0.9, mid[1] - ny * wd * 0.9], [tip[0] - nx * wd * 0.3, tip[1] - ny * wd * 0.3]];
  const poly = [l1[0], l1[1], l1[2], tip, l2[2], l2[1], l2[0]];
  const st = w > 0.5 ? 'specimen' : 'invented';
  // one closed outline and one wash per villus (the drawing is redone every frame: few calls)
  h.contour(poly, { key: key + 'a', standing: st, alpha: 0.8 * alpha, weight: 0.85, tag: false, smooth: false, wash: tint ?? (kind === 1 ? PALETTE.clay : PALETTE.ochre), washAlpha: (tint ? 0.3 : 0.2) * alpha });
  // branches: a tree by kind (one pair of side branches for the second kind; two pairs and twigs for the third): one raw path
  if (kind >= 2 && len > 5 && h.ctx) {
    const c = h.ctx; c.save(); c.beginPath();
    const pts = kind === 2 ? [0.45] : [0.35, 0.65];
    pts.forEach((t, j) => {
      const bx = cx + ca * (R + len * t), by = cy + sa * (R + len * t);
      [-1, 1].forEach((sg) => {
        const ex = bx + (ca * 0.6 + nx * sg * 0.8) * len * 0.42, ey = by + (sa * 0.6 + ny * sg * 0.8) * len * 0.42;
        c.moveTo(bx, by); c.lineTo(ex, ey);
        if (kind === 3) { c.moveTo(ex, ey); c.lineTo(ex + (ca * 0.8 + nx * sg * 0.3) * len * 0.14, ey + (sa * 0.8 + ny * sg * 0.3) * len * 0.14); }
      });
    });
    c.strokeStyle = PALETTE.graphite; c.globalAlpha = 0.6 * alpha; c.lineWidth = 0.7; c.stroke(); c.restore();
  }
  if (kind === 3) h.blob(mid[0], mid[1], Math.max(0.9, wd * 0.35), Math.max(0.9, wd * 0.35), { key: key + 'v', standing: 'invented', wash: PALETTE.brick, washAlpha: 0.6, alpha: 0.9 * alpha, tag: false, n: 6 });
}
