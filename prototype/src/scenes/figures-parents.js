// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Figures of chapter 1 (The parents): the mid-sagittal plate of two bodies in intercourse, as outlines in millimetres of the scene's world
// (x to her feet and his, y to her back; she lies on her back, head to the left; he lies above her, head to the left). Used only by s1.js.
//
// DRAWING SHEET (what each structure is, where it stands, how it is known, in which hand)
//   THE ONE MEASURED THING: the penis, a boomerang: root one third of the 22 cm, the outer part at about 120 degrees to the root, near
//     parallel to her spine; its tip in the front pocket of the vagina; her womb 2.4 cm higher (Schultz 1999, abstract; corpus note 07,
//     2a). Only the ink line through the middle of the penis (A, B, G below) is that finding. All the rest is hung round it.
//   HER BONES (hand: specimen): the cut of the pubic joint, the sacrum with its tail bone and the promontory, the fifth lumbar body, the
//     fourth lumbar body and the spines of both, TRACED from the CT surface of ONE adult woman (NIH 3D Print Exchange 3DPX-014841; see
//     figures-birth.js: the same outlines, the same enlargement to the notes' mean pelvis, BONE_K). Here they are turned into her lying
//     posture: about 22 degrees nearer a flat back than the scan (hips bent up, the small of the back lowered: OURS), and set so that
//     the vaginal opening lies on the axis of the penis (OURS). The cut of the pubic joint in the scan is where the two pubic bones nearly
//     meet, not the whole joint; it is drawn as traced. Setting: specimen (bone only; no cartilage, no soft tissue).
//   HER SOFT PARTS (hand: invented): drawn after textbook description, not traced and not measured. Positions are fixed against the
//     traced bones and the penis; the sizes are those of a textbook adult woman as taught (not held in our library, except the womb's):
//     womb 7-8 cm long, 2-3 cm thick, cervix the lower third (Moore, via corpus note 12, 2.5); cervical canal 2-3 cm (unsourced, note
//     12 2.4); vagina about 9 cm at rest on the back wall and shorter on the front, the front wall lengthening about 1 cm in arousal
//     (SCH, via note 07); the womb raised 2.4 cm (SCH). Bladder (moderately filled), urethra about 4 cm, vault and its fornices, the
//     tail of the womb's lining line, the two peritoneal pouches (bladder-womb shallow, rectum-womb deep), the rectum (collapsed) on the
//     sacrum, the anal canal, the perineal body (between the lower back wall of the vagina and the anal canal), the line of the pelvic
//     floor, the clitoris (glans, body; its legs run to the sides, out of this plane). The cut passes between the labia, so they are
//     not drawn. In this posture the vagina is not a slit: it holds the penis, its walls lie on it, and only the vault opens round the
//     cervix. Posture, outlines, wall thickness, fullness of the bladder and the rectum: OURS.
//   HIS PARTS (hand: invented): drawn from textbook description. The pubic bone and the sacrum are drawn by us (no male pelvis lies in
//     the datasets we hold); the cut of his pubic joint lies 4 cm below hers (SCH, via note 07: hers sits about 4 cm nearer her head).
//     Bladder, prostate under its neck with the urethra through it, the ampulla of the duct and the seminal vesicle behind the bladder
//     (paired, lying beside the plane: drawn as the textbooks do), the ejaculatory duct, the urethra through the pelvic floor, the
//     bulb and the root of the penis fixed to the pelvic floor (the measured root, one third of the length, is this), the two cavernous
//     bodies and the spongy body with the urethra in it, the glans, the ligament from the pubic joint, the scrotum with the testis and
//     epididymis and the duct rising, the rectum and anal canal. Sizes: textbook (prostate about 3 x 4 cm, seminal vesicle about 5 cm,
//     testis about 4.5 cm): not held in our library, so OURS.
//   THE MEETING (OURS): where the man's body lies against hers, the hip lying 2.4 cm farther out at the start (he comes in as the womb
//     rises, so that the penis never lies in the cervix), the bodies' outlines.
// Everything between described positions is interpolation (ours).

import { pelvisGeom, toScene, BONE_K } from './figures-birth.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const DEG = Math.PI / 180;
const rot = (v, deg) => { const a = deg * DEG; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]; };

// ---- the measured penis (the same numbers as before; millimetres) -----------------------------------------------------------------
export const L_PENIS = 220;
export const ROOT = L_PENIS / 3, BODY = L_PENIS - ROOT; // 22 cm, a third is root
export const RISE_MM = 24; // 2.4 cm (measured)
export const D = [-0.93, 0.37]; // direction of the outer part, near-parallel to her spine
export const NUP = [-0.37, -0.93]; // normal, pointing to her front (up the page)
export const B = [57, -36]; // the bend
export const G = [B[0] + D[0] * BODY, B[1] + D[1] * BODY]; // the tip of the glans
export const U_ROOT = rot(D, 120); // 120 degrees between the root (B->A) and the outer part (B->G)
export const A = [B[0] + U_ROOT[0] * ROOT, B[1] + U_ROOT[1] * ROOT]; // the root's end (the back of the bulb)
export const R_PEN = 14.5; // half width of the shaft (OURS)
export const R_ROOT = 17;
export const SHIFT = [RISE_MM, 6]; // the womb at rest = raised + SHIFT (pure drawing choice for the second number)
/** How far the man's hip lies out along the penis at rest: the penis slides in as the womb rises (OURS), 0 once raised. */
export const slideOf = (r) => RISE_MM * (1 - r);
export const slideVec = (r) => [-D[0] * slideOf(r), -D[1] * slideOf(r)];

/** A point on the penis frame: u mm from the bend along the outer part, k mm to her front (the dorsal side). */
export const pen = (u, k = 0) => [B[0] + D[0] * u + NUP[0] * k, B[1] + D[1] * u + NUP[1] * k];

// ---- generic outline helpers ----------------------------------------------------------------------------------------------------------
/** Offset a polyline sideways (k > 0 to the left of its direction: for a path running toward her head that is her front), with mitres. */
export function offsetPath(P, k) {
  const n = P.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    let f = 1;
    if (i > 0 && i < n - 1) {
      const p = P[i - 1], q = P[i + 1];
      const t1 = [P[i][0] - p[0], P[i][1] - p[1]], t2 = [q[0] - P[i][0], q[1] - P[i][1]];
      const c = (t1[0] * t2[0] + t1[1] * t2[1]) / ((Math.hypot(...t1) * Math.hypot(...t2)) || 1);
      f = 1 / Math.max(0.55, Math.sqrt((1 + c) / 2));
    }
    out.push([P[i][0] - ty * k * f, P[i][1] + tx * k * f]);
  }
  return out;
}
/** A closed outline round a centre line with a half width per point (a number or a function of the arc position 0..1); round at both ends. */
export function ribbon(P, hw, cap = 6) {
  const n = P.length, cum = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tot = cum[n - 1] || 1;
  const w = (i) => (typeof hw === 'function' ? hw(cum[i] / tot) : hw);
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    let f = 1;
    if (i > 0 && i < n - 1) {
      const p = P[i - 1], q = P[i + 1];
      const t1 = [P[i][0] - p[0], P[i][1] - p[1]], t2 = [q[0] - P[i][0], q[1] - P[i][1]];
      const c = (t1[0] * t2[0] + t1[1] * t2[1]) / ((Math.hypot(...t1) * Math.hypot(...t2)) || 1);
      f = 1 / Math.max(0.55, Math.sqrt((1 + c) / 2));
    }
    L.push([P[i][0] - ty * w(i) * f, P[i][1] + tx * w(i) * f]);
    R.push([P[i][0] + ty * w(i) * f, P[i][1] - tx * w(i) * f]);
  }
  const end = (c, d, hwv) => { const o = [], a0 = Math.atan2(d[1], d[0]); for (let j = 1; j < cap; j++) { const a = a0 + Math.PI / 2 - (j / cap) * Math.PI; o.push([c[0] + Math.cos(a) * hwv, c[1] + Math.sin(a) * hwv]); } return o; };
  const dEnd = [P[n - 1][0] - P[n - 2][0], P[n - 1][1] - P[n - 2][1]], dBeg = [P[0][0] - P[1][0], P[0][1] - P[1][1]];
  return [...L, ...end(P[n - 1], dEnd, w(n - 1)), ...R.reverse(), ...end(P[0], dBeg, w(0))];
}
/** A closed polygon pushed outward by d (the wall round a lumen): vertex normals, no self-clean-up (shapes here are smooth). */
export function outset(poly, d) {
  const n = poly.length;
  let s = 0; for (let i = 0; i < n; i++) { const p = poly[i], q = poly[(i + 1) % n]; s += p[0] * q[1] - q[0] * p[1]; }
  const sgn = s > 0 ? 1 : -1; // winding in the page's frame
  return poly.map((p, i) => {
    const a = poly[(i - 1 + n) % n], b = poly[(i + 1) % n];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    return [p[0] + ty * d * sgn, p[1] - tx * d * sgn];
  });
}
const pts2 = (list) => list.map((p) => [p[0], p[1]]);
const shift = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
export const pointInPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// ---- HER BONES: the traced pelvis, turned into the lying posture ----------------------------------------------------------------------------
const TH = 22 * DEG, S_I = 58, PEL_K = 3;
const IP = [-17, 126]; // the opening of her vagina in the scan's own frame (a to the back, b down; mm after BONE_K): OURS from description
const _o = toScene([0, 0]), _ex = toScene([1, 0]), _ey = toScene([0, 1]);
const _M = [[_ex[0] - _o[0], _ey[0] - _o[0]], [_ex[1] - _o[1], _ey[1] - _o[1]]];
const _det = _M[0][0] * _M[1][1] - _M[0][1] * _M[1][0];
/** a scene point of figures-birth -> the scan's frame (a to the back, b down), in mm of the enlarged pelvis */
const scanOf = (q) => { const x = q[0] - _o[0], y = q[1] - _o[1]; return [((_M[1][1] * x - _M[0][1] * y) / _det) * BONE_K, ((-_M[1][0] * x + _M[0][0] * y) / _det) * BONE_K]; };
const f0 = (p) => [p[0] * Math.sin(TH) + p[1] * Math.cos(TH), p[0] * Math.cos(TH) - p[1] * Math.sin(TH)]; // (a,b) -> (x to the feet, y to the back), turned
const _fi = f0(IP), _I = pen(S_I, 0);
const _X0 = _I[0] - _fi[0] + NUP[0] * PEL_K, _Y0 = _I[1] - _fi[1] + NUP[1] * PEL_K;
/** the scan's frame -> the scene's */
export const F = (p) => { const q = f0(p); return [_X0 + q[0], _Y0 + q[1]]; };
/** inverse of F, for placing things in the scan's frame */
export const Finv = (q) => { const b2 = q[0] - _X0, a2 = q[1] - _Y0; return [a2 * Math.cos(TH) + b2 * Math.sin(TH), -a2 * Math.sin(TH) + b2 * Math.cos(TH)]; };

let _bones = null;
export function femaleBones() {
  if (_bones) return _bones;
  const g = pelvisGeom(), out = {};
  for (const k of ['sym', 'sac', 'l4', 'l5sp', 'l4sp']) out[k] = g.sag[k].map(scanOf).map(F);
  _bones = out;
  return out;
}
/** the front edge of the sacrum and tail bone: the highest point of the cut at each x */
export function sacrumFront(x) {
  const S = femaleBones().sac;
  let best = Infinity;
  for (let i = 0; i < S.length; i++) {
    const a = S[i], b = S[(i + 1) % S.length];
    if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) { const y = a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); if (y > 0 && y < best) best = y; }
  }
  return best;
}

// ---- HER SOFT PARTS (hand: invented) --------------------------------------------------------------------------------------------------------
const WT = 3.5, RW = R_PEN + 1; // wall thickness of the vagina in arousal, and the lumen's half width round the penis (OURS)
const upOf = (r) => [SHIFT[0] * (1 - r), SHIFT[1] * (1 - r)];
const car = (p, r, w = 1) => { const s = upOf(r); return [p[0] + s[0] * w, p[1] + s[1] * w]; }; // carried by the womb
const penW = (u, k, r) => pen(u - slideOf(r), k); // on the glans' side: follows the tip

// the womb and cervix, from the tip of the cervix (the mouth) to the top; final (raised) place. 78 mm long as the womb of the next chapter, the cervix 20 mm across as in chapter 2, the body 26 mm thick (2-3 cm, Moore)
const WOMB_CL = [[-94.3, 41], [-96.6, 31], [-99, 21], [-102.5, 11], [-108, 0], [-114.2, -10.2]];
const WOMB_HW = (t) => { // half thickness along the centre line: mouth 12, cervix 13.5, isthmus 11, body 14, round top 14
  const pts = [[0, 9.5], [0.18, 10], [0.42, 10.2], [0.55, 9], [0.7, 11.5], [0.86, 13], [1, 12.5]];
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]));
  return 14;
};
const sides = (P, hw) => {
  const n = P.length, cum = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const w = hw(cum[i] / cum[n - 1]);
    L.push([P[i][0] - ty * w, P[i][1] + tx * w]); R.push([P[i][0] + ty * w, P[i][1] - tx * w]);
  }
  return { L, R };
};
const smoothCL = (P, per = 4) => { // Catmull-Rom through the centre line
  const out = [], n = P.length, get = (i) => P[clamp(i, 0, n - 1)];
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < per; k++) {
    const t = k / per, t2 = t * t, t3 = t2 * t, p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
    out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
  }
  out.push(P[n - 1]);
  return out;
};
const WOMB_CLS = smoothCL(WOMB_CL);
const WOMB_SIDES = sides(WOMB_CLS, WOMB_HW);
const WOMB_OUT = ribbon(WOMB_CLS, WOMB_HW, 8);
/** the top edge of the womb, raised (its leftmost point): what the 2.4 cm bracket stands over */
export const WOMB_TOP = WOMB_OUT.reduce((m, q) => (q[0] < m[0] ? q : m), WOMB_OUT[0]);
// index range of the part of the cervix that hangs in the vault (the first 38 % of the arc)
const PORTIO_N = Math.round(WOMB_CLS.length * 0.36);
const CERVIX_OUT = ribbon(WOMB_CLS.slice(0, Math.round(WOMB_CLS.length * 0.55)), WOMB_HW, 8);

const OS_TIP = (() => { const P0 = WOMB_CLS[0], P1 = WOMB_CLS[1], m = Math.hypot(P0[0] - P1[0], P0[1] - P1[1]); return [P0[0] + ((P0[0] - P1[0]) / m) * (WOMB_HW(0) - 1.5), P0[1] + ((P0[1] - P1[1]) / m) * (WOMB_HW(0) - 1.5)]; })();
export const OS = OS_TIP; // the mouth of the cervix, raised place
export const POOL_AT = [-80, 64]; // the pool of semen on the floor of the vault (raised place)

/** Everything of hers that is not bone. r = 0 at rest (the womb 2.4 cm lower), 1 raised. */
export function femaleParts(r) {
  const car1 = (pts, w = 1) => pts.map((p) => car(p, r, w));
  const womb = car1(WOMB_OUT);
  const wcl = car1(WOMB_CLS);
  // the cervical canal and the lining's slit: a line through the middle, from the mouth up
  const canal = car1([...WOMB_CLS.slice().reverse(), OS_TIP]);
  const portioR = WOMB_SIDES.L.slice(0, PORTIO_N + 1); // the front face of the cervix (page right)
  const portioL = WOMB_SIDES.R.slice(0, PORTIO_N + 1); // the back face
  const tipCap = []; // the rounded end of the cervix round the mouth
  { const P0 = WOMB_CLS[0], P1 = WOMB_CLS[1]; const d = [P0[0] - P1[0], P0[1] - P1[1]]; const m = Math.hypot(...d); const hw = WOMB_HW(0); const a0 = Math.atan2(d[1], d[0]);
    for (let j = 1; j < 8; j++) { const a = a0 + Math.PI / 2 - (j / 8) * Math.PI; tipCap.push([P0[0] + Math.cos(a) * hw, P0[1] + Math.sin(a) * hw]); } }
  // the lumen of the vault, round the penis and the cervix
  const lum = [];
  const W = (u, k) => lum.push(penW(u, k, r));
  const Fp = (u, k) => lum.push(pen(u, k));
  Fp(44, RW); Fp(62, RW); Fp(80, RW); Fp(98, RW + 0.2);
  W(110, RW + 2.2); W(122, RW + 2.4); W(134, RW + 1.2); W(142, RW - 3); W(148, RW - 9); W(152, RW - 13);
  // down the front face of the cervix (it is carried), round the mouth, up the back face
  for (let i = PORTIO_N; i >= 0; i--) lum.push(car(portioR[i], r));
  for (const p of tipCap.slice().reverse()) lum.push(car(p, r));
  for (let i = 0; i <= PORTIO_N; i++) lum.push(car(portioL[i], r));
  // the deep back pocket (posterior fornix), the floor, and back to the hugging back wall
  const back = [[-113.5, 20, 1], [-120, 34, 1], [-119, 50, 1], [-112, 63, 1], [-98, 69, 1], [-80, 72, 1], [-64, 66, 0.9], [-54, 54, 0.7], [-48, 42, 0.45], [-44, 31, 0.2]];
  for (const [x, y, w] of back) lum.push(car([x, y], r, w));
  Fp(112, -RW - 1.2); Fp(98, -RW - 0.6); Fp(80, -RW); Fp(62, -RW); Fp(44, -RW);
  const wall = outset(lum, WT);
  // the urethra, in the front wall of the vagina, from its outer mouth to the bladder's neck (about 4 cm)
  const urCL = [pen(60, 21), pen(70, 21.5), pen(80, 21.8), pen(90, 22), pen(100, 22)];
  const urethra = ribbon(urCL, 3.2, 5);
  // the bladder (moderately filled), resting on the front wall; its far side lies on the womb and rises a little with it
  const bl = [];
  const bpt = (x, y, w = 0) => bl.push(car([x, y], r, w));
  bpt(...pen(100, 22.5));
  for (const [x, y] of [[-50, -22.5], [-57, -26.5], [-65, -32], [-73, -38.5], [-81, -45], [-89, -51], [-96, -55.5]]) bpt(x, y, 0.2);
  for (const [x, y, w] of [[-100, -57, 0.55], [-104, -52, 0.7], [-106, -43, 0.85], [-105.5, -33, 0.95], [-102.5, -24, 1], [-98, -15.5, 1]]) bpt(x, y, w);
  bpt(-94.5, -9, 1); bpt(...pen(142, 24), 1); bpt(...pen(134, 24.2), 0.8); bpt(...pen(125, 24.5), 0.55); bpt(...pen(116, 24.3), 0.3); bpt(...pen(108, 23.5), 0.1);
  // the peritoneum: over the bladder's top, into the shallow bladder-womb pouch, round the womb, down into the deep pouch behind the cervix, up the front of the rectum
  const peri = [];
  const pp = (x, y, w = 0) => peri.push(car([x, y], r, w));
  pp(-58, -66); pp(-70, -65); pp(-83, -64, 0.15); pp(-95, -60, 0.4); pp(-104, -50, 0.55); pp(-108, -36, 0.65); pp(-106, -23, 0.8); pp(-100, -14, 0.9); pp(-94, -9, 1);
  const pouchV = [[-93, -9], [-96, -14], [-102, -20]]; // the bladder-womb pouch: floor, then up the front of the womb
  const peri2 = [];
  const qq = (x, y, w = 1) => peri2.push(car([x, y], r, w));
  for (const [x, y] of pouchV) qq(x, y); 
  qq(-110, -24); qq(-122, -26); qq(-130, -18); qq(-132, -6); qq(-126, 8); qq(-123, 22); qq(-124, 36, 0.9); qq(-127, 48, 0.6); qq(-131, 58, 0.3); qq(-137, 56, 0.1);
  // the rectum (collapsed) in the hollow of the sacrum, then the anal canal; the line of the pelvic floor
  const rcl = [[-128, 66], [-112, 78], [-95, 84], [-80, 86], [-65, 84], [-52, 78], [-41, 68], [-30, 57], [-20, 47], [-13.5, 40]];
  const rectum = ribbon(smoothCL(rcl, 4), (t) => 8.5 - 1.5 * t, 6);
  const rectumLumen = smoothCL(rcl, 4);
  const Jp = F([26, 92]), Vp = F([32, 142]);
  const anal = ribbon([Jp, [(Jp[0] + Vp[0]) / 2, (Jp[1] + Vp[1]) / 2 + 1], Vp], 10.2, 5);
  const analLumen = [Jp, Vp];
  const floorLine = smoothCL([[-37, -24], [-32, -6], [-25, 14], [-18, 28], Jp, [-17, 53], [-24, 64], [-30, 72]], 4);
  const perineal = [pen(50, -19.5), [26, 5], [33, 11.5], [20, 15.5], [5, 19.5], [-10, 24.5], [-19, 27.5], pen(90, -19.5), pen(78, -19.5), pen(66, -19.5), pen(56, -19.5)];
  // the clitoris: glans and body along the pubic joint; its legs go to the sides, out of the plane
  const clitBody = ribbon([[-28, -40], [-36, -43.5], [-46, -49], [-57, -55.5]], 3.3, 5);
  const clitGlans = ribbon([[-27, -40], [-24.5, -38.5]], 4.2, 5);
  const cervix = car1(CERVIX_OUT);
  return { womb, cervix, wcl, canal, lum, wall, portioR: car1(portioR), portioL: car1(portioL), urethra, bladder: bl, peri, peri2, rectum, rectumLumen, anal, analLumen, floorLine, perineal, clitBody, clitGlans };
}

// ---- THE PENIS IN SECTION (hand: invented; the thin ink line through its middle is the measured part) --------------------------------------
// A frame along the measured line: t mm from its root end A (0) through the bend B (ROOT) to the tip G (L_PENIS), k mm to the dorsal side
// (his belly side, her front; the side the cut shows the two cavernous bodies on). The corner at B is mitred.
const PEN_PATH = (() => {
  const P = [A, B, G], pts = [], t = [];
  let acc = 0;
  for (let i = 0; i < 2; i++) {
    const a = P[i], b = P[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(len / 3);
    for (let j = 0; j < n; j++) { pts.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); t.push(acc + (len * j) / n); }
    acc += len;
  }
  pts.push(G); t.push(acc);
  const nrm = offsetPath(pts, 1).map((q, i) => [q[0] - pts[i][0], q[1] - pts[i][1]]);
  return { pts, t, nrm };
})();
/** the place at arc t, offset k to the dorsal side */
export function pt(t, k) {
  const { pts, t: ts, nrm } = PEN_PATH;
  if (t <= 0) { const d = [pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]], m = Math.hypot(...d); return [pts[0][0] + (d[0] / m) * -t * -1 + nrm[0][0] * k, pts[0][1] + (d[1] / m) * -t * -1 + nrm[0][1] * k]; }
  let i = 1; while (i < ts.length - 1 && ts[i] < t) i++;
  const f = clamp((t - ts[i - 1]) / (ts[i] - ts[i - 1]), 0, 1);
  return [lerp(pts[i - 1][0], pts[i][0], f) + lerp(nrm[i - 1][0], nrm[i][0], f) * k, lerp(pts[i - 1][1], pts[i][1], f) + lerp(nrm[i - 1][1], nrm[i][1], f) * k];
}
const prof = (list) => (t) => { // piecewise linear in t
  if (t <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) if (t <= list[i][0]) return lerp(list[i - 1][1], list[i][1], (t - list[i - 1][0]) / (list[i][0] - list[i - 1][0]));
  return list[list.length - 1][1];
};
const T_GL = ROOT + 104; // where the glans begins (on the arc)
// outline limits: the dorsal and ventral edge of the whole penis along t
const KD = prof([[-3, 4], [6, 7.5], [24, 8.5], [36, 13], [48, R_PEN]]);
const KV = prof([[-3, -6], [4, -15], [8, -17.5], [24, -17], [40, -15.2], [52, -R_PEN]]);
const trace = (a, b, fn, step = 5) => { const o = []; for (let t = a; t < b; t += step) o.push(pt(t, fn(t))); o.push(pt(b, fn(b))); return o; };
function _penisParts() {
  // the whole outline, glans end left to the glans' own shape
  const cap0 = [[-3.8, 0], [-3, -9]].map(([t, k]) => pt(t, k));
  const dorsal = trace(-2.5, T_GL, KD), ventral = trace(-2.5, T_GL, KV).reverse();
  const outline = [...dorsal, ...ventral];
  // the two cavernous bodies, side by side: cut along their septum (drawn as one block on the dorsal side), legs joining at the back
  const kcD = (t) => Math.min(KD(t) - 1.4, R_PEN - 1.4), kcV = (t) => (t < 60 ? lerp(5, -3, clamp((t - 26) / 34, 0, 1)) : -3);
  const cav = [...trace(30, T_GL - 3, kcD), ...trace(30, T_GL - 3, kcV).reverse()];
  // the spongy body, with the bulb at its back end, under them
  const spD = (t) => (t < 34 ? lerp(KD(t) - 1.2, kcV(t) - 0.4, clamp((t - 14) / 20, 0, 1)) : kcV(t) - 0.6), spV = (t) => KV(t) + 1.2;
  const spongy = [...trace(-1.8, T_GL - 3, spD), ...trace(-1.8, T_GL - 3, spV).reverse()];
  // glans: the cap with its crown, from the neck to the tip
  const gl = [];
  const gp = (u, k) => gl.push(pen(u, k));
  gp(104, R_PEN - 1); gp(108, R_PEN + 2); gp(113, R_PEN + 2.6); gp(120, R_PEN + 1.4); gp(128, R_PEN - 1); gp(136, R_PEN - 4.8); gp(142, R_PEN - 9); gp(146, R_PEN - 13.5); gp(147.2, R_PEN - 18);
  gp(146, -R_PEN + 12.5); gp(142, -R_PEN + 8.5); gp(136, -R_PEN + 5); gp(128, -R_PEN + 2); gp(120, -R_PEN + 0.2); gp(113, -R_PEN - 1.4); gp(108, -R_PEN - 1.4); gp(104, -R_PEN);
  // the urethra: from where it comes through the pelvic floor, down through the bulb, along the spongy body to the mouth at the tip
  const ur = [pt(8, 7.4), pt(14, 3.5), pt(24, -3.5), pt(40, -8), pt(80, -8.3), pt(ROOT + 20, -8.3), pt(ROOT + 60, -8.3), pt(ROOT + 104, -8), pt(ROOT + 126, -7), pt(L_PENIS - 0.5, -6.6)];
  return { outline, cav, spongy, glans: gl, urethra: ur };
}
export const penTip = (r) => { const s = slideVec(r); return [G[0] + s[0], G[1] + s[1]]; };
// a point of the man's own frame: a to his back, b toward his feet, from the back of the bulb (he lies prone: his back is up the page, his feet to the right)
export const mp = (a, b) => [A[0] + b, A[1] - a];

// ---- HIS PARTS (hand: invented, from textbook description; positions fixed on the measured root) --------------------------------------------
// His own frame (a to his back, b toward his feet, mm from the back of the bulb), standing posture: the root runs forward and a little up
// from the bulb to the bend (that is the measured 22 cm line: A to B is 73 mm, 12 mm cranial, 72 mm to his front).
const smooth = smoothCL;
const poly = (list) => list.map(([a, b]) => mp(a, b));
function _malePartsFinal() {
  const symphysis = (() => {
    const lo = mp(-39.5, -57), hi = mp(-52, -94); // lower end, upper end of the cut oval (his joint: 4 cm lower than hers)
    return ribbon([lo, [lerp(lo[0], hi[0], 0.5), lerp(lo[1], hi[1], 0.5) + 0.5], hi], (t) => lerp(5.2, 8, t), 7);
  })();
  // sacrum: a curved plate, base at the promontory (high, behind his bladder), tail bone hooking forward
  const sacCL = smooth([mp(8, -182), mp(14, -168), mp(24, -152), mp(35, -136), mp(44, -120), mp(51, -104), mp(56, -90), mp(58, -80), mp(57, -72), mp(52, -66)], 4);
  const sacrum = ribbon(sacCL, (t) => lerp(21, 5.5, Math.pow(t, 0.7)), 8);
  // his bladder (moderately filled), neck down on the prostate
  const bladder = poly([[-17, -70], [-25, -79], [-31, -92], [-33, -106], [-31, -120], [-23, -131], [-10, -136], [3, -131], [10, -118], [11, -102], [8, -88], [2, -77], [-6, -70]]);
  // prostate (a chestnut: about 3 cm front to back, 3.5 cm tall), apex down on the pelvic floor, the urethra through its front third
  const prostate = poly([[-13, -33], [-23, -38], [-29, -47], [-30, -58], [-25, -66], [-16, -70], [-6, -69], [1, -62], [3, -51], [1, -41], [-5, -35]]);
  const urethraM = smooth([mp(-17, -70), mp(-20, -60), mp(-20, -48), mp(-16, -38), mp(-13.5, -30), mp(-12.8, -20), mp(-11.5, -9), mp(-11, -7.6)], 4);
  // the seminal vesicle (lobulated), the ampulla of the duct, and the ejaculatory duct to the urethra
  const svCL = smooth([mp(1, -62), mp(7, -73), mp(12, -85), mp(18, -96)], 4);
  const vesicle = ribbon(svCL, (t) => 6.2 + 1.2 * Math.sin(t * 10) * (1 - t * 0.2), 6);
  const ampCL = smooth([mp(-9, -64), mp(-8, -78), mp(-7, -92), mp(-3, -106), mp(4, -114)], 4);
  const ampulla = ribbon(ampCL, (t) => 3.3 + 1.2 * Math.sin(Math.PI * clamp(t * 1.2, 0, 1)), 5);
  const deferens = smooth([mp(4, -114), mp(-3, -126), mp(-14, -136), mp(-30, -146)], 4);
  const ejac = smooth([mp(-7, -63), mp(-13, -56), mp(-18.5, -50)], 3);
  // the pelvic floor on his side: the perineal membrane, which the urethra goes through
  const membrane = smooth([mp(-40, -26), mp(-26, -23.5), mp(-12, -21.5), mp(2, -20.5), mp(18, -20)], 4);
  // rectum (collapsed) in front of the sacrum, then the anal canal
  const rcl = smooth([mp(4, -150), mp(12, -136), mp(22, -122), mp(31, -110), mp(34, -98), mp(31, -86), mp(24, -74), mp(19, -62), mp(17, -50), mp(20, -38), mp(27, -28), mp(31, -24)], 4);
  const rectum = ribbon(rcl, (t) => 8.2 + 1.8 * Math.sin(Math.PI * t) - 0.8 * t, 6);
  const anal = ribbon(smooth([mp(31, -24), mp(39, -2), mp(47, 22)], 4), 8.8, 5);
  const perineal = poly([[4, -18], [4, 12], [10, 21], [22, 24], [30, 14], [30, -6], [28, -22], [16, -22]]);
  // the ligament from the front of the joint to the back of the penis at the bend
  const susp = ribbon([mp(-45, -60), mp(-52, -48), mp(-62, -37.5)], 1.7, 4);
  return { symphysis, sacrum, bladder, prostate, urethraM, vesicle, ampulla, deferens, ejac, membrane, rectum, anal, perineal, susp };
}
/** the scrotum, one testis with its epididymis and the duct rising, drawn as a textbook plate does (they lie beside this plane) */
function _scrotumParts() {
  const top = [74, -46];
  const sac = [[66, -44], [76, -38], [90, -28], [100, -12], [101, 6], [92, 20], [78, 22], [68, 12], [66, -4], [64, -26]];
  const testis = ribbon([[82, -24], [89, -9], [91, 4]], (t) => 11.5 - 3 * Math.abs(t - 0.5), 7);
  const epi = ribbon(smoothCL([[93, -28], [98, -16], [100.5, -2], [98, 11]], 4), 2.6, 4);
  const duct = smoothCL([[98, 11], [102, 4], [103, -16], [97, -36], [89, -52], [82, -64], [78, -78], [74, -92]], 4);
  return { sac, testis, epi, duct };
}

// the static outlines are made once
const once = (f) => { let v; return () => (v ??= f()); };
export const penisParts = once(_penisParts);
export const malePartsFinal = once(_malePartsFinal);
export const scrotumParts = once(_scrotumParts);
