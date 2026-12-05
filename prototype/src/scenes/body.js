// SPDX-License-Identifier: AGPL-3.0-or-later
//
// SHARED BODY, CORD AND PLACENTA - one child, drawn the same way from the ninth week since fertilisation (where
// chapter 10's figure ends, day 58, about 29 mm) through the fetal months to the newborn on its mother's chest, and
// the cord and the placenta with its membranes that go with it ("the child includes its periphery", README rule 6).
// Chapters 11, 12 and 13 import it; nobody edits it from a scene.
//
//   import { drawBody, bodyGeometry, blendPose, proportions, POSES,
//            drawCord, cordRoute, cordVia, drawMembranes,
//            drawPlacentaSection, placentaSectionGeom, drawPlacentaDisc } from './body.js';
//
// WHAT IT IS. A flat side view, a few confident shapes with a wash: trunk, head (one profile, a closed eye, an ear,
// a small mouth), an arm and a leg on the near side and a second pair behind, a hand with a thumb, a foot. The
// outlines are drawn one over the other and the line of whatever lies behind is left out where a nearer shape covers
// it, so that the figure reads at 60 px and at 500 px. The face stays small: no expression is drawn.
//
// THE HAND. Only the sizes a scene passes in are claims; the shape is ours, so the default standing is 'invented'
// (dotted pencil), drawn a little bolder than the sheet's other dotted lines (weight 1.5) so that the child is the
// clearest thing on the page. A scene that has measured the thing may pass `standing`.
//
// FIGURES AND LOCATORS (fact sheet = docs/research/journey-fact-sheet-chapters-0-and-6-13.md; note NN = corpus note NN)
//   FROM THE DOCS
//   - crown-rump length (chord, mm): the scene's own line (fact sheet "Figures - growth, fluid, cord", note 07 s2e,
//     note 31 s3a); `lengthMm` is that chord.
//   - head: circumference P50 14 wk 100 mm, 20 wk 173, 28 wk 264, 32 wk 296, 36 wk 321, 40 wk 342 (weeks from the last
//     period; 1,362 women; note 23 s2e) -> the head's share of the crown-rump length, with the head's depth taken as
//     circumference / pi (the same rule chapter 11 used; the division is ours). Textbook: head about half of the
//     crown-rump length at the start of month 3, about a quarter of the crown-heel length at birth (fact sheet, same
//     table; note: "compares a sitting height against a standing one").
//   - femur P50 14 wk 13 mm, 20 wk 32, 28 wk 52, 40 wk 73 (same source) -> the thigh's length as a share of the
//     crown-rump length (femur / crown-rump; the soft thigh drawn 1.2 times the bone: ours).
//   - newborn length 49.4 cm at term (INTERGROWTH; note 27 s7): the extended legs of the `born` pose bring the
//     crown-heel length to about that (crown-rump 35.5 cm plus legs); nobody shows it as a number here.
//   - eyelids fused until about 23-26 weeks from the last period (note 27 s3): the eye is a closed lid from the tenth
//     week since fertilisation; before it, a small dark eye with the lid half over it, as chapter 10 draws stage 22-23.
//   OURS (drawn in the `invented` hand, to be listed in a scene's `invented`)
//   - every outline: the profile of the head and its face, the trunk, the width of the limbs, the hand and foot;
//   - the head's share between the fixed points above (the line between them), the trunk's width (0.235 -> 0.30 of the
//     crown-rump length), the shin (0.82 of the thigh), the upper arm (0.9), the forearm (0.72), the hand and the foot;
//   - the poses (curl, tuck of the chin, where the arms and legs lie) and every movement.
//
// CONVENTIONS
//   weeks   since FERTILISATION (the shell's first count). Chapter 11's strip counts from the last period: pass week - 2.
//   lengthMm crown-rump, as the straight distance from the crown to the rump in the pose drawn (what ultrasound
//           measures). Pass `scale` (world units per millimetre) if the scene's world is not millimetres.
//   Orientation before `angle`/`mirror`: rump below, head above, belly to the right, back to the left (chapter 10).
//   `angle` turns the whole figure clockwise (radians, screen), after `mirror` has flipped it left to right.
//   `x, y` is the middle of the trunk-and-head outline (before turning); the limbs reach beyond it.
//
// OPTIONS (all optional except x, y, lengthMm)
//   pose    'curled' | 'term' | 'prone' | 'descend' | 'extend' | 'born' (POSES below); or an object of numbers
//   weeks, lengthMm, scale, x, y, angle, mirror, key, standing ('invented'), wash (PALETTE.apricot), washAlpha (0.5),
//   weight (1.5: line weight), alpha, detail (0..1, default from the size on screen: 1 shows the face, fingers and toes)
//   spine   [[x, y], ...] world points from the rump to the crown (chapter 12: the child follows the canal); then
//           `x, y, angle, mirror, scale` are not used and `lengthMm` is the length along the spine
//   fat     (1) a factor on the width of the trunk and limbs; mold (0..1) the head shortened front to back
//   movements the scenes drive: head (add to the neck angle, rad: + towards the chest), arm, elbow, leg, knee (rad added
//           to the near limbs), handToFace (0..1, the near hand goes to the mouth), handToFaceFar, mouth (0..1 open),
//           swell (0..1 chest, a breath), hair (0..1)
// RETURNS (world): { crown, rump, neck, head: {x, y, r}, eye, mouth, ear, shoulder, hip, belly, bellyN, hand, handFar,
//   foot, footFar, bounds: {x, y, r}, polys: {trunk, head, legN, armN, legF, armF}, hitPolys: [...] }

import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng, hashStr } from '../draw/rng.js';

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sm = smoothstep;

const tab = (nodes, x) => {
  if (x <= nodes[0][0]) return nodes[0][1];
  for (let i = 1; i < nodes.length; i++) {
    if (x <= nodes[i][0]) { const [a, va] = nodes[i - 1], [b, vb] = nodes[i]; return lerp(va, vb, (x - a) / (b - a)); }
  }
  return nodes[nodes.length - 1][1];
};
// a smooth (cosine) table between nodes
const tabS = (nodes, x) => {
  if (x <= nodes[0][0]) return nodes[0][1];
  for (let i = 1; i < nodes.length; i++) {
    if (x <= nodes[i][0]) { const [a, va] = nodes[i - 1], [b, vb] = nodes[i]; const t = (x - a) / (b - a); return lerp(va, vb, t * t * (3 - 2 * t)); }
  }
  return nodes[nodes.length - 1][1];
};

// ------------------------------------------------------------------------------- proportions by age
// weeks since fertilisation; every value is a share of the crown-rump length unless it says otherwise.
const HEAD_NODES = [[8, 0.42], [12, 0.385], [18, 0.325], [26, 0.33], [38, 0.31]]; // head circumference / pi, over crown-rump (docs + c11's line)
const FEMUR_NODES = [[8, 0.11], [12, 0.155], [18, 0.19], [26, 0.2], [38, 0.206]]; // femur / crown-rump (docs from 12 wk; before it a line to chapter 10's leg)
const TRUNK_W = [[8, 0.235], [16, 0.265], [26, 0.285], [38, 0.3]]; // ours
const LIMB_W = [[8, 0.5], [38, 0.72]]; // limb thickness over its length: ours
const NOSE = [[8, 0.0], [12, 0.025], [20, 0.05], [38, 0.07]]; // the nose's bump in head units: ours

/** The proportions the figure uses at an age (weeks since fertilisation). */
export function proportions(weeks = 38) {
  const w = weeks;
  const thigh = 1.2 * tab(FEMUR_NODES, w);
  return {
    hf: tab(HEAD_NODES, w), trunkW: tab(TRUNK_W, w),
    thigh, shin: 0.82 * thigh, foot: 0.62 * thigh,
    upper: 0.8 * thigh, fore: 0.62 * thigh, hand: 0.5 * thigh,
    limbW: tab(LIMB_W, w), nose: tab(NOSE, w),
    eyeOpen: 1 - sm(8.3, 9.8, w),
  };
}

// ------------------------------------------------------------------------------- the poses (ours)
// turn: how far the trunk curls (rad, clockwise = towards the belly); neck: the head's flexion (+ chin to chest,
// - head tipping back). arm / leg: [shoulder or hip angle, elbow or knee flexion, wrist or ankle bend] in degrees,
// measured from the belly's direction towards the crown. The far limbs lie a little differently.
export const POSES = {
  curled: { turn: 1.2, neck: 0.38, arm: [-45, 85, -15], armF: [-40, 82, -15], leg: [30, 95, 80], legF: [26, 93, 80] },
  term: { turn: 1.4, neck: 0.5, arm: [-48, 90, -15], armF: [-44, 87, -15], leg: [38, 105, 80], legF: [34, 103, 80] },
  prone: { turn: 0.3, neck: 0.12, arm: [-30, 100, -15], armF: [-25, 96, -15], leg: [45, 125, 80], legF: [40, 122, 80] },
  descend: { turn: 0.18, neck: 0.62, arm: [-72, 150, -15], armF: [-66, 146, -15], leg: [80, 150, 70], legF: [74, 148, 70] },
  extend: { turn: 0.22, neck: -0.5, arm: [-72, 150, -15], armF: [-66, 146, -15], leg: [80, 150, 70], legF: [74, 148, 70] },
  born: { turn: 0.22, neck: 0.12, arm: [-62, 58, -15], armF: [-52, 50, -15], leg: [-28, 44, 72], legF: [-18, 38, 72] },
};

/** A pose between two others (t 0..1): numbers and the limb angle lists are blended. */
export function blendPose(a, b, t) {
  const A = typeof a === 'string' ? POSES[a] : a, B = typeof b === 'string' ? POSES[b] : b;
  const out = {};
  for (const k of Object.keys({ ...A, ...B })) {
    const x = A[k] ?? B[k], y = B[k] ?? A[k];
    out[k] = Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], t)) : lerp(x, y, t);
  }
  return out;
}

// ------------------------------------------------------------------------------- pieces of drawing
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]);
const unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];

// a Catmull-Rom curve through control points; each sample carries q, the index along the controls (q = k at control k)
function spline(C, sub = 6) {
  const n = C.length;
  const get = (i) => C[clamp(i, 0, n - 1)];
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < sub; k++) {
      const t = k / sub, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push({ p: [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])], q: i + t });
    }
  }
  out.push({ p: [C[n - 1][0], C[n - 1][1]], q: n - 1 });
  return out;
}

// a ribbon round a path with a half width per sample; returns the two sides and a round cap at the end
function ribbon(path, hw) {
  const n = path.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)];
    const t = unit(sub(b, a));
    const w = hw[i];
    L.push([path[i][0] - t[1] * w, path[i][1] + t[0] * w]);
    R.push([path[i][0] + t[1] * w, path[i][1] - t[0] * w]);
  }
  const e = path[n - 1], te = unit(sub(path[n - 1], path[n - 2])), we = hw[n - 1];
  const cap = [];
  for (let k = 1; k < 6; k++) { const a = Math.PI * (k / 6); const c = Math.cos(a), s = Math.sin(a); cap.push([e[0] + te[0] * s * we * 0.95 - te[1] * c * we, e[1] + te[1] * s * we * 0.95 + te[0] * c * we]); }
  return { L, R, cap };
}

// the head in its own frame: u from the neck (0) to the crown (1), w to the face. A forehead, a nose, lips, a chin. Ours.
function headProfile(noseAmp, face) {
  const nz = noseAmp * face;
  return [
    [0.0, -0.3], [0.1, -0.4], [0.28, -0.5], [0.5, -0.53], [0.72, -0.47], [0.9, -0.31], [0.99, -0.07],
    [0.98, 0.14], [0.9, 0.33], [0.78, 0.45], [0.68, 0.49],
    [0.6, 0.495], [0.545, 0.495 + nz], [0.5, 0.48 + nz * 0.15], [0.46, 0.5], [0.4, 0.52], [0.34, 0.49],
    [0.27, 0.45], [0.19, 0.36], [0.1, 0.27], [0.0, 0.22],
  ];
}

// ------------------------------------------------------------------------------- the geometry (pure)
/**
 * The figure's shapes in world coordinates (no drawing). See the header for the options.
 */
export function bodyGeometry(o = {}) {
  const P = proportions(o.weeks ?? 38);
  const base = typeof o.pose === 'object' && o.pose ? o.pose : POSES[o.pose ?? 'curled'] ?? POSES.curled;
  const pz = { ...POSES.curled, ...base };
  const turn = (o.turn ?? pz.turn);
  const neck = (o.neck ?? pz.neck) + (o.head ?? 0);
  const hs = 1 - P.hf;

  // ---- the spine in unit coordinates (arc length 1 for the built one; world units for a given one)
  let Lref = 1;
  const M = 40; // samples along the trunk
  let sp = []; // {p, th}
  let headTh, neckP;
  const given = Array.isArray(o.spine) && o.spine.length > 3;
  if (!given) {
    const th0 = -Math.PI / 2 - turn / 2;
    let p = [0, 0];
    const ds = hs / M;
    sp.push({ p: p.slice(), th: th0 });
    for (let i = 0; i < M; i++) {
      const thm = th0 + (turn * (i + 0.5)) / M;
      p = [p[0] + Math.cos(thm) * ds, p[1] + Math.sin(thm) * ds];
      sp.push({ p: p.slice(), th: th0 + (turn * (i + 1)) / M });
    }
    headTh = sp[M].th + neck;
    neckP = sp[M].p;
  } else {
    const S = o.mirror ? o.spine.map((q) => [-q[0], q[1]]) : o.spine;
    const cum = [0];
    for (let i = 1; i < S.length; i++) cum.push(cum[i - 1] + len(sub(S[i], S[i - 1])));
    const tot = cum[cum.length - 1];
    Lref = tot;
    const at = (s) => {
      let j = 0;
      while (j < S.length - 2 && cum[j + 1] < s) j++;
      const f = clamp((s - cum[j]) / (cum[j + 1] - cum[j] || 1), 0, 1);
      return { p: [lerp(S[j][0], S[j + 1][0], f), lerp(S[j][1], S[j + 1][1], f)], th: Math.atan2(S[j + 1][1] - S[j][1], S[j + 1][0] - S[j][0]) };
    };
    for (let i = 0; i <= M; i++) sp.push(at((hs * tot * i) / M));
    headTh = sp[M].th + neck;
    neckP = sp[M].p;
  }
  const ds = (given ? hs * Lref : hs) / M;
  const frameAt = (s) => { // s: arc position along the trunk, in the same units as sp
    const x = clamp(s / ds, 0, M - 0.0001), i = Math.floor(x), f = x - i;
    const a = sp[i], b = sp[i + 1];
    const th = lerp(a.th, b.th, f);
    return { p: [lerp(a.p[0], b.p[0], f), lerp(a.p[1], b.p[1], f)], t: [Math.cos(th), Math.sin(th)], v: [-Math.sin(th), Math.cos(th)], th };
  };
  const hA = P.hf * Lref; // the head's height (neck to crown)
  const e1 = [Math.cos(headTh), Math.sin(headTh)], e2 = [-Math.sin(headTh), Math.cos(headTh)];
  const mold = o.mold ?? 0; // the head shortened front to back in the second stage (MRI, 7 women: 11.6 mm of about 120)
  const headPt = (u, w) => { const uu = u * (1 + 0.03 * mold) , ww = w * (1 - 0.1 * mold); return [neckP[0] + e1[0] * uu * hA + e2[0] * ww * hA, neckP[1] + e1[1] * uu * hA + e2[1] * ww * hA]; };
  const crown = headPt(1, 0);
  const rump = sp[0].p;

  // ---- trunk outline
  const W = P.trunkW * Lref * (o.fat ?? 1) * (1 + 0.09 * (o.swell ?? 0));
  const TP = [[0, 0], [0.015, 0.3], [0.05, 0.6], [0.12, 0.84], [0.26, 0.97], [0.42, 1], [0.56, 0.97], [0.7, 0.9], [0.84, 0.8], [1, 0.62]];
  const trunkL = [], trunkR = []; // dorsal, ventral
  const ext = 0.045 * Lref; // runs on into the head, which covers it
  for (let i = 0; i <= M + 2; i++) {
    let fr, t;
    if (i <= M) { fr = frameAt(i * ds); t = i / M; } else { const k = (i - M) / 2; fr = { p: [neckP[0] + e1[0] * ext * k, neckP[1] + e1[1] * ext * k], t: e1, v: e2 }; t = 1; }
    const w = W * tabS(TP, t);
    const belly = 0.055 * W * Math.exp(-Math.pow((t - 0.42) / 0.2, 2)) + 0.03 * W * Math.exp(-Math.pow((t - 0.8) / 0.12, 2));
    const seat = 0.03 * W * Math.exp(-Math.pow((t - 0.1) / 0.08, 2));
    trunkL.push(add(fr.p, mul(fr.v, -(0.54 * w + seat))));
    trunkR.push(add(fr.p, mul(fr.v, 0.46 * w + belly)));
  }
  const trunk = trunkL.concat(trunkR.reverse());

  // ---- head outline
  const prof = headProfile(P.nose, 1);
  const head = prof.map(([u, w]) => headPt(u, w));
  const headC = headPt(0.55, 0);
  const headR = hA * 0.52;
  const eyeAt = headPt(0.62, 0.3), mouthAt = headPt(0.37, 0.485), earAt = headPt(0.52, -0.03), noseAt = headPt(0.53, 0.53);

  // ---- limbs (unit coordinates)
  const dirOf = (fr, a) => add(mul(fr.v, Math.cos(a)), mul(fr.t, Math.sin(a)));
  const shF = frameAt(Math.max(0, (hs - 0.05) * (given ? Lref : 1)));
  const hipF = frameAt(0.17 * hs * (given ? Lref : 1));
  const shoulder = add(shF.p, mul(shF.v, 0.1 * W));
  const hip = add(hipF.p, mul(hipF.v, 0.1 * W));
  const lw = P.limbW;
  const L = (k) => k * Lref;
  const limbs = {};
  const mkArm = (ang, far, hf) => {
    const a1 = ang[0] * DEG + (far ? 0 : (o.arm ?? 0)), a2 = a1 + ang[1] * DEG + (far ? 0 : (o.elbow ?? 0)), a3 = a2 + ang[2] * DEG;
    const l1 = L(P.upper), l2 = L(P.fore), l3 = L(P.hand);
    let el = add(shoulder, mul(dirOf(shF, a1), l1)), wr = add(el, mul(dirOf(shF, a2), l2));
    if (hf > 0.001) {
      const sgn = Math.sign(cross(sub(wr, shoulder), sub(el, shoulder))) || 1;
      const toM = unit(sub(mouthAt, shoulder));
      const goal = sub(mouthAt, mul(toM, l3 * 0.8));
      const T = [lerp(wr[0], goal[0], hf), lerp(wr[1], goal[1], hf)];
      const d = clamp(len(sub(T, shoulder)), Math.abs(l1 - l2) * 1.02 + 1e-6, (l1 + l2) * 0.998);
      const ang0 = Math.atan2(T[1] - shoulder[1], T[0] - shoulder[0]);
      const ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), A = Math.acos(ca);
      el = [shoulder[0] + Math.cos(ang0 + sgn * A) * l1, shoulder[1] + Math.sin(ang0 + sgn * A) * l1];
      wr = [shoulder[0] + Math.cos(ang0) * d, shoulder[1] + Math.sin(ang0) * d];
    }
    const fdir = unit(sub(wr, el));
    const bend = ang[2] * DEG * 1.0;
    const c = Math.cos(bend), s = Math.sin(bend);
    const hdir = [fdir[0] * c - fdir[1] * s, fdir[0] * s + fdir[1] * c];
    const tip = add(wr, mul(hdir, l3));
    const ww = L(P.thigh * lw) * (o.fat ?? 1);
    return { joints: [shoulder, el, wr, tip], hw: [0.5 * ww * 0.62, 0.5 * ww * 0.5, 0.5 * ww * 0.34, 0.5 * ww * 0.5, 0.5 * ww * 0.4], kind: 'arm', hand: tip, hdir };
  };
  const mkLeg = (ang, far) => {
    const a1 = ang[0] * DEG + (far ? 0 : (o.leg ?? 0)), a2 = a1 - ang[1] * DEG + (far ? 0 : (o.knee ?? 0)) * -1, a3 = a2 + ang[2] * DEG;
    const l1 = L(P.thigh), l2 = L(P.shin), l3 = L(P.foot);
    const kn = add(hip, mul(dirOf(hipF, a1), l1)), an = add(kn, mul(dirOf(hipF, a2), l2)), toe = add(an, mul(dirOf(hipF, a3), l3));
    const ww = L(P.thigh * lw) * (o.fat ?? 1);
    return { joints: [hip, kn, an, toe], hw: [0.5 * ww * 0.95, 0.5 * ww * 0.62, 0.5 * ww * 0.3, 0.5 * ww * 0.5, 0.5 * ww * 0.36], kind: 'leg', foot: toe, fdir: unit(sub(toe, an)) };
  };
  limbs.armN = mkArm(pz.arm, false, o.handToFace ?? 0);
  limbs.armF = mkArm(pz.armF, true, o.handToFaceFar ?? 0);
  limbs.legN = mkLeg(pz.leg, false);
  limbs.legF = mkLeg(pz.legF, true);
  // each limb into a ribbon: a rounded path through its joints, widths from the joints and the middle of each segment
  const shapeLimb = (lb) => {
    const J = lb.joints;
    const C = [J[0]];
    for (let k = 0; k < J.length - 1; k++) {
      C.push(lerp2(J[k], J[k + 1], 0.5));
      if (k + 1 < J.length - 1) C.push(J[k + 1]);
    }
    C.push(J[J.length - 1]);
    const sp2 = spline(C, 6);
    // control index -> position along the limb: joints at 0, 2, 4 ..., midpoints in between, the last control the tip
    const hwAt = (q) => {
      // the widths list has joint widths (0..n-1) and the tip's end width as the last: hw[k] at joint k
      const seg = clamp(Math.floor(q / 2), 0, J.length - 2), t = clamp((q - seg * 2) / 2, 0, 1);
      const a = lb.hw[seg], b = lb.hw[seg + 1];
      const bulge = lb.kind === 'leg' && seg === 1 ? 0.18 * Math.sin(Math.PI * t) : lb.kind === 'arm' && seg === 2 ? 0.28 * Math.sin(Math.PI * Math.min(1, t * 1.15)) : 0.06 * Math.sin(Math.PI * t);
      return lerp(a, b, t) * (1 + bulge);
    };
    const path = sp2.map((s) => s.p);
    const hw = sp2.map((s) => hwAt(s.q));
    const rb = ribbon(path, hw);
    const line = rb.L.concat(rb.cap, rb.R.slice().reverse());
    return { line, poly: line.slice(), path };
  };
  const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  for (const k of ['armN', 'armF', 'legN', 'legF']) Object.assign(limbs[k], shapeLimb(limbs[k]));

  // ---- the places a cord or a card may use
  const bFr = frameAt(0.42 * hs * (given ? Lref : 1));
  const bellyOut = 0.46 * W * tabS(TP, 0.42) + 0.055 * W;
  const belly = add(bFr.p, mul(bFr.v, bellyOut));

  const chFr = frameAt(0.78 * hs * (given ? Lref : 1));
  const chest = add(chFr.p, mul(chFr.v, 0.16 * W));

  // ---- to the world
  let T;
  if (given) T = o.mirror ? (p) => [-p[0], p[1]] : (p) => p;
  else {
    // unit -> chord 1 -> world; the centre of the trunk-and-head outline is (x, y)
    const all = trunk.concat(head);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of all) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const chord = len(sub(crown, rump)) || 1;
    const k = ((o.lengthMm ?? 100) * (o.scale ?? 1)) / chord;
    const sg = o.mirror ? -1 : 1, ca = Math.cos(o.angle ?? 0), sa = Math.sin(o.angle ?? 0);
    T = (p) => { const a = (p[0] - cx) * k * sg, b = (p[1] - cy) * k; return [o.x + a * ca - b * sa, o.y + a * sa + b * ca]; };
    T.k = k;
  }
  const tw = (arr) => arr.map(T);
  const G = {
    P, pz, turn, neck, given, T,
    trunk: tw(trunk), head: tw(head), headC: T(headC), headR: headR * (T.k ?? 1),
    crown: T(crown), rump: T(rump), neckP: T(neckP),
    eye: T(eyeAt), mouth: T(mouthAt), ear: T(earAt), nose: T(noseAt),
    shoulder: T(shoulder), hip: T(hip), belly: T(belly), chest: T(chest),
    bellyN: (() => { const a = T(bFr.p), b = T(add(bFr.p, bFr.v)); return unit(sub(b, a)); })(),
    headFrame: { u: unit(sub(T(add(neckP, e1)), T(neckP))), w: unit(sub(T(add(neckP, e2)), T(neckP))), hA: hA * (T.k ?? 1), origin: T(neckP) },
    limbs: {},
  };
  for (const k of ['armN', 'armF', 'legN', 'legF']) {
    const lb = limbs[k];
    G.limbs[k] = { poly: tw(lb.poly), line: tw(lb.line), path: tw(lb.path), joints: tw(lb.joints), hand: lb.hand ? T(lb.hand) : null, foot: lb.foot ? T(lb.foot) : null };
  }
  G.hand = G.limbs.armN.joints[3]; G.handFar = G.limbs.armF.joints[3];
  G.foot = G.limbs.legN.joints[3]; G.footFar = G.limbs.legF.joints[3];
  G.thumb = (() => { const lb = limbs.armN; const c = lerp2(lb.joints[2], lb.joints[3], 0.35); const side = unit([-lb.hdir[1], lb.hdir[0]]); return { c: T(add(c, mul(side, 0.5 * L(P.thigh * lw) * 0.5))), d: unit(sub(T(add(lb.joints[3], lb.hdir)), T(lb.joints[3]))) }; })();
  G.polys = { trunk: G.trunk, head: G.head, legN: G.limbs.legN.poly, armN: G.limbs.armN.poly, legF: G.limbs.legF.poly, armF: G.limbs.armF.poly };
  G.hitPolys = [G.trunk, G.head, G.limbs.legN.poly, G.limbs.armN.poly];
  // a circle round everything
  const pts = [].concat(G.trunk, G.head, G.limbs.armN.poly, G.limbs.legN.poly, G.limbs.armF.poly, G.limbs.legF.poly);
  let bx = 0, by = 0;
  for (const p of pts) { bx += p[0]; by += p[1]; }
  bx /= pts.length; by /= pts.length;
  let br = 0;
  for (const p of pts) br = Math.max(br, Math.hypot(p[0] - bx, p[1] - by));
  G.bounds = { x: bx, y: by, r: br };
  return G;
}

// ------------------------------------------------------------------------------- drawing
function clipOut(ctx, polys, fn) {
  ctx.save();
  for (const poly of polys) {
    ctx.beginPath();
    ctx.rect(-1e6, -1e6, 2e6, 2e6);
    poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.clip('evenodd');
  }
  fn();
  ctx.restore();
}

/**
 * Draws the child. Returns the same object as bodyGeometry (anchors in world coordinates).
 */
export function drawBody(env, o = {}) {
  const h = env.hand;
  const G = bodyGeometry(o);
  const key = o.key ?? 'body';
  const st = o.standing ?? 'invented';
  const col = o.wash ?? PALETTE.apricot;
  const wa = o.washAlpha ?? 0.5;
  const wt = o.weight ?? 1.5;
  const A = o.alpha ?? 1;
  const sc = Math.max(env.view?.scale ?? 1, 1e-3);
  const sizePx = G.bounds.r * 2 * sc;
  const detail = o.detail ?? clamp((sizePx - 70) / 160, 0, 1);
  const P = G.P;
  const ctx = h.ctx;
  const ln = { standing: st, tag: false, weight: wt };
  const pieces = [
    { id: 'legF', poly: G.limbs.legF.poly, line: G.limbs.legF.line, far: true },
    { id: 'armF', poly: G.limbs.armF.poly, line: G.limbs.armF.line, far: true },
    { id: 'trunk', poly: G.trunk, line: G.trunk.concat([G.trunk[0]]) },
    { id: 'head', poly: G.head, line: G.head.concat([G.head[0]]) },
    { id: 'legN', poly: G.limbs.legN.poly, line: G.limbs.legN.line },
    { id: 'armN', poly: G.limbs.armN.poly, line: G.limbs.armN.line },
  ];
  // washes first, all of them (they are translucent: where two lie over each other the colour deepens, as in paint)
  for (const pc of pieces) {
    const a = (pc.far ? 0.62 : 1) * A;
    h.wash(pc.poly, { key: `${key}.${pc.id}.w`, color: col, washAlpha: wa * (pc.id === 'head' ? 1.05 : pc.far ? 0.8 : 1), layers: 3, alpha: a });
  }
  const rosy = PALETTE.rose;
  // lines, each with what lies in front of it left out
  pieces.forEach((pc, i) => {
    const later = pieces.slice(i + 1).map((q) => q.poly);
    const a = (pc.far ? 0.7 : pc.id === 'legN' || pc.id === 'armN' ? 0.8 : 1) * A;
    clipOut(ctx, later, () => h.stroke(pc.line, { key: `${key}.${pc.id}.l`, ...ln, alpha: a }));
  });
  // ---- the face
  const hf = G.headFrame;
  const HP = (u, w) => [hf.origin[0] + hf.u[0] * u * hf.hA + hf.w[0] * w * hf.hA, hf.origin[1] + hf.u[1] * u * hf.hA + hf.w[1] * w * hf.hA];
  const fa = clamp((detail - 0.05) / 0.5, 0, 1) * A;
  if (fa > 0.02) {
    // the eye: a closed lid (a small smudge under it), or from chapter 10 a dark eye with the lid half over it
    const eo = P.eyeOpen;
    if (eo > 0.05) {
      const r = hf.hA * 0.075 * (0.8 + 0.2 * eo);
      h.blob(...HP(0.62, 0.3), r, r, { key: `${key}.eye`, standing: st, wash: PALETTE.graphite, washAlpha: 0.15 + 0.5 * eo, alpha: fa, irregular: 0.04, n: 10, tag: false, weight: 0.8 });
    }
    const lens = [HP(0.655, 0.19), HP(0.63, 0.25), HP(0.612, 0.31), HP(0.625, 0.37), HP(0.655, 0.42), HP(0.64, 0.33), HP(0.655, 0.25)];
    if (eo < 0.95) h.wash(lens, { key: `${key}.lens`, color: PALETTE.graphite, washAlpha: 0.3 * (1 - eo), layers: 2, edge: false, alpha: fa });
    const lid = [HP(0.655, 0.19), HP(0.612, 0.3), HP(0.655, 0.42)];
    h.stroke(lid, { key: `${key}.lid`, standing: st, tag: false, weight: 1.25, alpha: (0.55 + 0.4 * (1 - eo)) * fa });
    // the ear, a small open curve
    h.stroke([HP(0.6, -0.02), HP(0.52, -0.1), HP(0.44, -0.04)], { key: `${key}.ear`, standing: st, tag: false, weight: 1.0, alpha: 0.75 * fa });
    // the mouth: closed, or a small open shape
    const op = clamp(o.mouth ?? 0, 0, 1);
    if (op < 0.06) h.stroke([HP(0.41, 0.45), HP(0.375, 0.475), HP(0.345, 0.44)], { key: `${key}.mouth`, standing: st, tag: false, weight: 1.0, alpha: 0.8 * fa });
    else {
      const m = HP(0.375, 0.45), rr = hf.hA * (0.025 + 0.03 * op);
      h.blob(m[0], m[1], rr, rr * (1 + 0.8 * op), { key: `${key}.mouthO`, standing: st, wash: PALETTE.brick, washAlpha: 0.3, alpha: fa, tag: false, n: 8, weight: 0.9 });
    }
    // a cheek, no line
    const ck = HP(0.47, 0.25), cr = hf.hA * 0.1;
    h.wash(h.blobPoints(ck[0], ck[1], cr, cr * 0.8, { key: `${key}.ckp`, irregular: 0.06, n: 10 }), { key: `${key}.ck`, color: rosy, washAlpha: 0.14, layers: 2, edge: false, alpha: fa });
  }
  // hair on a child near term: a soft darker wash on the back of the head
  const hair = o.hair ?? sm(28, 38, o.weeks ?? 38) * 0.7;
  if (hair > 0.05 && detail > 0.3) {
    const ptsH = [HP(0.5, -0.5), HP(0.74, -0.44), HP(0.92, -0.28), HP(0.995, -0.05), HP(0.97, 0.15), HP(0.88, 0.3), HP(0.8, 0.22), HP(0.74, 0.0), HP(0.66, -0.2), HP(0.55, -0.34)];
    h.wash(ptsH, { key: `${key}.hair`, color: PALETTE.plum, washAlpha: 0.06 * hair, layers: 2, edge: false, alpha: A });
  }
  // ---- the hand and the foot: a thumb, fingers and toes when large enough
  const da = clamp((detail - 0.25) / 0.5, 0, 1) * A;
  if (da > 0.02) {
    const arm = G.limbs.armN, lg = G.limbs.legN;
    const J = arm.joints, hd = unit(sub(J[3], J[2])), hn = [-hd[1], hd[0]], hl = len(sub(J[3], J[2]));
    const tc = [J[2][0] + hd[0] * hl * 0.3 + hn[0] * hl * 0.2, J[2][1] + hd[1] * hl * 0.3 + hn[1] * hl * 0.2];
    const tl = [tc, [tc[0] + hd[0] * hl * 0.34 + hn[0] * hl * 0.12, tc[1] + hd[1] * hl * 0.34 + hn[1] * hl * 0.12]];
    h.stroke(tl, { key: `${key}.thumb`, standing: st, tag: false, weight: 1.0, alpha: 0.8 * da });
    for (let i = -1; i <= 1; i++) {
      const a0 = [J[2][0] + hd[0] * hl * 0.62 + hn[0] * hl * 0.1 * i * 0.9, J[2][1] + hd[1] * hl * 0.62 + hn[1] * hl * 0.1 * i * 0.9];
      const a1 = [J[2][0] + hd[0] * hl * 0.9 + hn[0] * hl * 0.12 * i, J[2][1] + hd[1] * hl * 0.9 + hn[1] * hl * 0.12 * i];
      h.stroke([a0, a1], { key: `${key}.fg${i}`, standing: st, tag: false, weight: 0.8, alpha: 0.6 * da, smooth: false });
    }
    const LJ = lg.joints, fd = unit(sub(LJ[3], LJ[2])), fn = [-fd[1], fd[0]], fl = len(sub(LJ[3], LJ[2]));
    for (let i = -1; i <= 1; i++) {
      const a0 = [LJ[2][0] + fd[0] * fl * 0.72 + fn[0] * fl * 0.1 * i, LJ[2][1] + fd[1] * fl * 0.72 + fn[1] * fl * 0.1 * i];
      const a1 = [LJ[2][0] + fd[0] * fl * 0.95 + fn[0] * fl * 0.13 * i, LJ[2][1] + fd[1] * fl * 0.95 + fn[1] * fl * 0.13 * i];
      h.stroke([a0, a1], { key: `${key}.to${i}`, standing: st, tag: false, weight: 0.8, alpha: 0.55 * da, smooth: false });
    }
  }
  return G;
}

// ------------------------------------------------------------------------------- the cord
/**
 * A path from A to B that is as long as the cord (world units): a base curve that leaves A along dirA and arrives at B
 * along dirB, with the slack taken up in a few large, lazy loops (never a comb of small ones). Returns points
 * [x, y, d] with d the distance along the path. `maxR` limits the loops' radius; `clampFn(p) -> p` may pull a point
 * back inside a room.
 */
export function cordRoute(A, B, o = {}) {
  const dirA = o.dirA ? unit(o.dirA) : unit(sub(B, A)), dirB = o.dirB ? unit(o.dirB) : unit(sub(A, B));
  const D = len(sub(B, A));
  const hA = D * 0.35, hB = D * 0.35;
  const c1 = add(A, mul(dirA, hA)), c2 = add(B, mul(dirB, hB));
  const bez = (t) => {
    const u = 1 - t;
    return [u * u * u * A[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * B[0], u * u * u * A[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * B[1]];
  };
  const N = 120;
  const base = [];
  for (let i = 0; i <= N; i++) base.push(bez(i / N));
  const arcOf = (pts) => { let l = 0; for (let i = 1; i < pts.length; i++) l += len(sub(pts[i], pts[i - 1])); return l; };
  const want = o.length ?? 0;
  const Lb = arcOf(base);
  const side = o.side ?? 1;
  const build = (R, n, ph) => {
    // loops: a trochoid along the base curve; the radius R grows from zero at both ends
    const out = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = base[i];
      const a = base[Math.max(0, i - 1)], b = base[Math.min(N, i + 1)];
      const tg = unit(sub(b, a)), nm = [-tg[1] * side, tg[0] * side];
      const env = Math.pow(Math.sin(Math.PI * t), 0.8);
      const ang = TAU * n * t + ph;
      const lat = R * env * Math.sin(ang), lon = R * env * 0.9 * (Math.cos(ang) - Math.cos(ph));
      let q = [p[0] + nm[0] * lat + tg[0] * lon, p[1] + nm[1] * lat + tg[1] * lon];
      if (o.clampFn) q = o.clampFn(q);
      out.push(q);
    }
    return out;
  };
  let pts = base;
  if (want > Lb * 1.02) {
    const R = clamp(o.maxR ?? D * 0.5, 2, D * 2);
    const ph = o.phase ?? 0.6;
    let lo = 0.15, hi = 12;
    for (let k = 0; k < 22; k++) { const mid = (lo + hi) / 2; if (arcOf(build(R, mid, ph)) < want) lo = mid; else hi = mid; }
    pts = build(R, (lo + hi) / 2, ph);
  }
  const out = [];
  let d = 0;
  for (let i = 0; i < pts.length; i++) { if (i) d += len(sub(pts[i], pts[i - 1])); out.push([pts[i][0], pts[i][1], d]); }
  return out;
}

/**
 * The cord as a gently coiled rope: a band with a wash, two edges, and slanted twist marks about every `pitch` (the
 * delivered cord has about 0.2 coils to the centimetre, so a coil every 5 cm: note 31 s6c). `route` is a list of
 * [x, y, d] from cordRoute (or [x, y] points). Options: width (full width, world units), pitch (world units),
 * key, standing, wash, alpha, beat (0..1: a pulse runs along the cord), phase (0..1 where the pulse is),
 * flareA (the base at the belly is wider, default 1.35), still (true: no pulse tint), tint (colour of the wash).
 */
export function drawCord(env, route, o = {}) {
  const h = env.hand;
  const key = o.key ?? 'cord';
  const st = o.standing ?? 'invented';
  const w = o.width ?? 6;
  const A = o.alpha ?? 1;
  const n = route.length;
  const pts = route.map((p) => [p[0], p[1]]);
  const D = [];
  let d = 0;
  for (let i = 0; i < n; i++) { if (i) d += len(sub(pts[i], pts[i - 1])); D.push(d); }
  const Ltot = d || 1;
  const sc = Math.max(env.view?.scale ?? 1, 1e-3);
  const hw = D.map((x, i) => {
    const t = x / Ltot;
    const flare = 1 + ((o.flareA ?? 0.35) * Math.exp(-Math.pow(x / (w * 3), 2)));
    const flareB = 1 + (o.flareB ?? 0.2) * Math.exp(-Math.pow((Ltot - x) / (w * 2.2), 2));
    const pulse = o.beat ? (o.beat * 0.28 * Math.exp(-Math.pow((((t - (o.phase ?? 0)) % 1 + 1) % 1 - 0.0) / 0.07, 2))) : 0;
    return 0.5 * w * flare * flareB * (1 + pulse);
  });
  const rb = ribbon(pts, hw);
  const poly = rb.L.concat(rb.cap, rb.R.slice().reverse());
  const tint = o.tint ?? PALETTE.cream;
  h.wash(poly, { key: key + '.w', color: tint, washAlpha: 0.62, layers: 2, edge: false, alpha: A });
  h.wash(poly, { key: key + '.w2', color: PALETTE.ochre, washAlpha: 0.16, layers: 2, edge: false, alpha: A });
  if (o.beat) h.wash(poly, { key: key + '.w3', color: PALETTE.rose, washAlpha: 0.1 + 0.2 * o.beat, layers: 2, edge: false, alpha: A });
  const ln = { standing: st, tag: false, weight: o.weight ?? 1.1, alpha: 0.95 * A };
  h.stroke(rb.L, { key: key + '.eL', ...ln });
  h.stroke(rb.R, { key: key + '.eR', ...ln });
  // the twist: short slanted strokes across the band, one every half pitch
  const pitch = o.pitch ?? 5 * w;
  if (pitch * sc > 9 && w * sc > 3.5) {
    const step = pitch / 2;
    let at = step * 0.5;
    let j = 0;
    while (at < Ltot - w) {
      let i = 1;
      while (i < n - 1 && D[i] < at) i++;
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      const t = unit(sub(b, a)), nm = [-t[1], t[0]];
      const c = pts[i];
      const hwi = hw[i] * 0.9;
      const sl = w * 0.7;
      h.stroke([[c[0] - nm[0] * hwi - t[0] * sl * 0.5, c[1] - nm[1] * hwi - t[1] * sl * 0.5], [c[0] + nm[0] * hwi + t[0] * sl * 0.5, c[1] + nm[1] * hwi + t[1] * sl * 0.5]], { key: key + '.tw' + j, standing: st, tag: false, weight: 0.8, alpha: 0.45 * A, smooth: false });
      at += step; j++;
    }
  }
  return { poly, route: pts, length: Ltot };
}


/**
 * A cord route through given points (a smooth line), with the slack of a cord that is longer than the line taken up in
 * gentle waves to one side. `length` is the cord's length (world units); `lam` the wavelength; `maxA` the greatest
 * sideways reach. Returns [x, y, d] points.
 */
export function cordVia(points, o = {}) {
  const C = points;
  const n = C.length;
  const get = (i) => C[clamp(i, 0, n - 1)];
  const dense = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < 10; k++) {
      const t = k / 10, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      dense.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  dense.push(C[n - 1].slice());
  const cum = [0];
  for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + len(sub(dense[i], dense[i - 1])));
  const Ltot = cum[cum.length - 1];
  const want = o.length ?? Ltot;
  const lam = o.lam ?? 120;
  const A = want > Ltot * 1.01 ? clamp((lam / Math.PI) * Math.sqrt(Math.max(0, want / Ltot - 1)), 0, o.maxA ?? 60) : 0;
  const side = o.side ?? 1;
  const out = [];
  let d = 0;
  for (let i = 0; i < dense.length; i++) {
    const a = dense[Math.max(0, i - 1)], b = dense[Math.min(dense.length - 1, i + 1)];
    const t = unit(sub(b, a));
    const env = Math.pow(Math.sin(Math.PI * clamp(cum[i] / Ltot, 0, 1)), 0.5);
    const k = A * env * Math.sin((TAU * cum[i]) / lam);
    let q = [dense[i][0] - t[1] * k * side, dense[i][1] + t[0] * k * side];
    if (o.clampFn) q = o.clampFn(q);
    if (i) d += len(sub(q, [out[i - 1][0], out[i - 1][1]]));
    out.push([q[0], q[1], d]);
  }
  return out;
}

// ------------------------------------------------------------------------------- membranes
/**
 * A membrane along a path: the amnion and the chorion lying together, drawn as a thin band with two fine lines.
 * `pts` is an open polyline (or closed with `closed: true`); a membrane continues from the rim of the placenta.
 */
export function drawMembranes(env, pts, o = {}) {
  const h = env.hand;
  const key = o.key ?? 'mem';
  const st = o.standing ?? 'invented';
  const gap = o.gap ?? 2.4;
  const A = o.alpha ?? 1;
  const path = o.closed ? pts.concat([pts[0]]) : pts;
  const n = path.length;
  const hw = path.map(() => gap * 0.5);
  const rb = ribbon(path, hw);
  const poly = rb.L.concat(rb.cap, rb.R.slice().reverse());
  h.wash(poly, { key: key + '.w', color: o.color ?? PALETTE.mist, washAlpha: o.washAlpha ?? 0.3, layers: 2, edge: false, alpha: A });
  void n;
  h.stroke(rb.L, { key: key + '.a', standing: st, tag: false, weight: o.weight ?? 0.9, alpha: 0.7 * A });
  h.stroke(rb.R, { key: key + '.b', standing: st, tag: false, weight: (o.weight ?? 0.9) * 0.8, alpha: 0.5 * A });
}

// ------------------------------------------------------------------------------- the placenta in section
/**
 * The placenta in a cut through the womb: a lens against the wall (the basal plate on the wall, the chorionic plate
 * towards the child), thickest in the middle and thin at the rim, with the cord set into the middle of its inner face
 * and the membranes continuing from its two rims.
 *   wall       the womb's inner surface along the site: [[x, y], ...] in order (the placenta covers all of it)
 *   centre     a point inside the cavity: it says which way is in
 *   thickness  the greatest thickness (world units; about 3 cm at term, textbook: fact sheet ch. 11)
 *   on         'wall' (default: the line is the womb's wall, the lens grows inward from it) or 'plate' (the line is
 *              the chorionic plate, the lens lies outside it)
 *   cordAt     0..1 along the lens where the cord is set in (default 0.5)
 *   membranes  optional [polyline, polyline]: the membrane from rim A and from rim B, drawn with drawMembranes
 *   key, standing ('invented'), alpha, detail (0..1: the villous trees, from the size on screen)
 * Returns { insertion, inward, rimA, rimB, inner, outline }.
 */
export function placentaSectionGeom(o) {
  const wall = o.wall, n = wall.length;
  const cum = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + len(sub(wall[i], wall[i - 1])));
  const Ltot = cum[n - 1] || 1;
  const T = o.thickness ?? 20;
  const inward = (i) => {
    const a = wall[Math.max(0, i - 1)], b = wall[Math.min(n - 1, i + 1)];
    const t = unit(sub(b, a));
    let nm = [-t[1], t[0]];
    if (nm[0] * (o.centre[0] - wall[i][0]) + nm[1] * (o.centre[1] - wall[i][1]) < 0) nm = [-nm[0], -nm[1]];
    return nm;
  };
  const inner = [], outer = [], norms = [];
  const plate = o.on === 'plate'; // the given line is the chorionic plate; the lens lies outside it
  for (let i = 0; i < n; i++) {
    const t = cum[i] / Ltot;
    const bulge = Math.pow(Math.max(0, Math.sin(Math.PI * t)), 0.62) * (0.15 + 0.85 * Math.min(1, Math.sin(Math.PI * t) * 3.2));
    const nm = inward(i);
    norms.push(nm);
    if (plate) { inner.push(wall[i].slice()); outer.push([wall[i][0] - nm[0] * T * bulge, wall[i][1] - nm[1] * T * bulge]); }
    else { outer.push([wall[i][0] - nm[0] * T * 0.06, wall[i][1] - nm[1] * T * 0.06]); inner.push([wall[i][0] + nm[0] * T * bulge, wall[i][1] + nm[1] * T * bulge]); }
  }
  const outline = outer.concat(inner.slice().reverse());
  const at = clamp(o.cordAt ?? 0.5, 0.1, 0.9);
  const ci = Math.round(at * (n - 1));
  return { insertion: inner[ci], inward: norms[ci], rimA: inner[0], rimB: inner[n - 1], inner, outer, outline, norms, cum, Ltot, thickness: T, wall };
}

export function drawPlacentaSection(env, o) {
  const h = env.hand;
  const key = o.key ?? 'pl';
  const st = o.standing ?? 'invented';
  const A = o.alpha ?? 1;
  const g = placentaSectionGeom(o);
  const { inner, outer, outline, norms, cum, Ltot, thickness: T } = g;
  const wall = o.wall, n = wall.length;
  const sc = Math.max(env.view?.scale ?? 1, 1e-3);
  const detail = o.detail ?? clamp((T * sc - 8) / 24, 0, 1);
  h.wash(outline, { key: key + '.w', color: PALETTE.rose, washAlpha: 0.4, layers: 3, alpha: A });
  h.wash(outline, { key: key + '.w2', color: PALETTE.clay, washAlpha: 0.16, layers: 2, edge: false, alpha: A });
  // the villous trees: short branching marks from the chorionic plate toward the wall, in the lighter pencil
  if (detail > 0.05) {
    const rng = makeRng(hashStr(key + 'villi'));
    const m = Math.max(4, Math.round(Ltot / (T * 0.55)));
    for (let k = 1; k < m; k++) {
      const t = k / m, i = Math.min(n - 1, Math.round(t * (n - 1)));
      const nm = norms[i], th = Math.sqrt(Math.max(0, Math.sin(Math.PI * t))) * T;
      if (th < T * 0.3) continue;
      const base = [inner[i][0] - nm[0] * th * 0.12, inner[i][1] - nm[1] * th * 0.12];
      const tip = [outer[i][0] + nm[0] * th * 0.14 + (rng() - 0.5) * T * 0.1, outer[i][1] + nm[1] * th * 0.14];
      const tg = unit(sub(inner[Math.min(n - 1, i + 1)], inner[Math.max(0, i - 1)]));
      h.stroke([base, tip], { key: key + '.vi' + k, standing: st, tag: false, weight: 0.8, alpha: 0.5 * detail * A, smooth: false });
      for (const sg of [-1, 1]) {
        const mid = [lerp(base[0], tip[0], 0.5), lerp(base[1], tip[1], 0.5)];
        h.stroke([mid, [mid[0] + tg[0] * sg * T * 0.17 + nm[0] * -T * 0.08, mid[1] + tg[1] * sg * T * 0.17 - nm[1] * T * 0.08]], { key: key + '.vb' + k + sg, standing: st, tag: false, weight: 0.7, alpha: 0.38 * detail * A, smooth: false });
      }
    }
  }
  h.stroke(inner, { key: key + '.plate', standing: st, tag: false, weight: 1.5, alpha: A });
  h.stroke(outer, { key: key + '.basal', standing: st, tag: false, weight: 1.0, alpha: 0.8 * A });
  if (o.membranes) o.membranes.forEach((m, k) => { if (m && m.length > 1) drawMembranes(env, m, { key: key + '.m' + k, alpha: A }); });
  return g;
}

// ------------------------------------------------------------------------------- the placenta as born
/**
 * The placenta lying out, its fetal face up, a little tilted: a rounded disc with the cord set in near the middle, the
 * big vessels running out from it in branches, the lobes as faint grooves on the rim side, and the membranes hanging
 * from the rim in a thin ragged sheet. Fifteen to twenty-five centimetres across (textbook: fact sheet ch. 11).
 *   x, y centre; r half the width (world units); tilt 0.3..1 (height / width: 1 = seen from above); rot (rad);
 *   key, standing, alpha; cool 0..1 (the colour cools slowly after the birth: ours); sheet (0..1: the membranes shown)
 * Returns { insertion, rim, outline }.
 */
export function drawPlacentaDisc(env, o) {
  const h = env.hand;
  const key = o.key ?? 'pd';
  const st = o.standing ?? 'invented';
  const A = o.alpha ?? 1;
  const r = o.r;
  const tilt = clamp(o.tilt ?? 0.62, 0.25, 1);
  const rot = o.rot ?? 0;
  const rng = makeRng(hashStr(key + 'disc'));
  const cs = Math.cos(rot), sn = Math.sin(rot);
  const L = (p) => { const x = p[0] * r, y = p[1] * r * tilt; return [o.x + x * cs - y * sn, o.y + x * sn + y * cs]; }; // disc unit -> world
  const I0 = o.insertionAt ?? [-0.13, 0.08];
  const rim = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU;
    const f = 1 + 0.06 * Math.sin(3 * a + 0.6) + 0.035 * Math.sin(5 * a + 2.2);
    rim.push([Math.cos(a) * f, Math.sin(a) * 0.94 * f]);
  }
  const cool = o.cool ?? 0;
  // the membranes: a thin ragged sheet hanging from the rim on one side
  const sheetA = o.sheet ?? 1;
  if (sheetA > 0.02) {
    const out = [], inn = [];
    for (let a = -0.3; a <= 3.5; a += 0.28) out.push([Math.cos(a) * rng.range(1.35, 1.85), Math.sin(a) * rng.range(1.3, 1.75)]);
    for (let a = 3.5; a >= -0.3; a -= 0.28) inn.push([Math.cos(a) * 0.97, Math.sin(a) * 0.92]);
    const sheet = out.concat(inn).map(L);
    h.wash(sheet, { key: key + '.sw', color: PALETTE.mist, washAlpha: 0.22, layers: 2, edge: false, alpha: sheetA * A });
    h.contour(sheet, { key: key + '.sc', standing: st, tag: false, weight: 0.8, alpha: 0.65 * sheetA * A });
    for (let k = 0; k < 4; k++) {
      const a = 0.1 + k * 0.95 + rng.range(-0.15, 0.15);
      h.stroke([L([Math.cos(a) * 1.1, Math.sin(a) * 1.05]), L([Math.cos(a + 0.1) * rng.range(1.35, 1.65), Math.sin(a + 0.1) * rng.range(1.3, 1.6)])], { key: key + '.fo' + k, standing: st, tag: false, weight: 0.7, alpha: 0.4 * sheetA * A });
    }
  }
  const disc = rim.map(L);
  h.wash(disc, { key: key + '.w1', color: PALETTE.clay, washAlpha: 0.3, layers: 3, alpha: A });
  h.wash(disc, { key: key + '.w2', color: PALETTE.plum, washAlpha: 0.1, layers: 2, edge: false, alpha: A });
  if (cool > 0.01) h.wash(disc, { key: key + '.w3', color: PALETTE.dusk, washAlpha: 0.2 * cool, layers: 2, edge: false, alpha: A });
  h.contour(disc, { key: key + '.c', standing: st, tag: false, weight: 1.1, alpha: A });
  // the lobes, faint grooves near the rim
  for (let k = 0; k < 13; k++) {
    const a = (k / 13) * TAU + rng.range(-0.18, 0.18);
    const r0 = rng.range(0.6, 0.72), r1 = rng.range(0.9, 0.99);
    h.stroke([L([Math.cos(a) * r0, Math.sin(a) * r0 * 0.94]), L([Math.cos(a) * r1, Math.sin(a) * r1 * 0.94])], { key: key + '.gr' + k, standing: st, tag: false, weight: 0.7, alpha: 0.4 * A, smooth: false });
  }
  // the big vessels, from the cord's insertion; each splits once
  for (let k = 0; k < 8; k++) {
    const a0 = (k / 8) * TAU + rng.range(-0.25, 0.25);
    const ln2 = rng.range(0.6, 0.85), bend = rng.range(-0.5, 0.5);
    const main = [];
    for (let i = 0; i <= 6; i++) { const t = i / 6, a = a0 + bend * t * t; main.push([I0[0] + Math.cos(a) * ln2 * t, I0[1] + Math.sin(a) * ln2 * t]); }
    h.stroke(main.map(L), { key: key + '.ve' + k, standing: st, tag: false, weight: 1.05, alpha: 0.75 * A });
    for (const sg of [-1, 1]) {
      const bi = 3 + (rng() < 0.5 ? 0 : 1), p = main[bi];
      const a1 = a0 + bend + sg * rng.range(0.35, 0.6), l1 = rng.range(0.22, 0.34);
      h.stroke([p, [p[0] + Math.cos(a1) * l1 * 0.5, p[1] + Math.sin(a1) * l1 * 0.5], [p[0] + Math.cos(a1) * l1, p[1] + Math.sin(a1) * l1]].map(L), { key: key + '.vb' + k + sg, standing: st, tag: false, weight: 0.8, alpha: 0.65 * A });
    }
  }
  const ins = L(I0);
  h.blob(ins[0], ins[1], r * 0.1, r * 0.1 * tilt + r * 0.02, { key: key + '.knot', standing: st, wash: PALETTE.ochre, washAlpha: 0.4, irregular: 0.1, n: 8, tag: false, alpha: A });
  return { insertion: ins, rim: disc, outline: disc };
}
