// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 12 - Birth: the geometry (split out of c12.js; its header there holds the sources and the register of what is ours).
// What belongs here: pure shape and place, no `tr()`, no `this`, no clock. The frame the picture is drawn in (the bones' frame and her
// frame, chapter 13's lines), the womb's lean and walls, the path of the birth canal, her body's pieces, the soft body pressed clear of the
// cut bones (clearOfBone). Every number cites its source where it stands. tools/acts/c12-fit.mjs reads some of these through SCENE._dbg.

import { clamp, lerp, pointInPoly, smoothstep } from '../draw/geom.js';
import { giveShift, pelvisGeom } from './figures-birth.js';

// ---------------------------------------------------------------- the frame of the picture
// The geometry is built in a frame of the bones (the "model": mm, x to her back, y toward her feet as the CT pelvis stands in
// figures-birth.js). It is drawn turned and mirrored into the frame of chapter 13's picture (her front to the right, her head up to
// the left, her trunk 22 degrees off the level, her knees up), so that she is the same woman in both chapters. Her pose and where she
// lies are ours; chapter 13's numbers are copied here. The way of the child from between her thighs onto her chest is not drawn.
const RHO = (26 * Math.PI) / 180; // the turn from the bones' frame into hers (ours)
const I_M = [-66, 22]; // the opening of the vagina in the bones' frame (ours)
const I_W = [243, 172]; // where chapter 13 has the cord leave the line of her lap
const cRo = Math.cos(RHO), sRo = Math.sin(RHO);
export const toW = (p) => { const x = p[0] - I_M[0], y = p[1] - I_M[1]; return [I_W[0] - (x * cRo - y * sRo), I_W[1] + (x * sRo + y * cRo)]; };
export const toM = (q) => { const x = I_W[0] - q[0], y = q[1] - I_W[1]; return [I_M[0] + x * cRo + y * sRo, I_M[1] - x * sRo + y * cRo]; };
export const MAT = [-cRo, sRo, sRo, cRo, I_W[0] + I_M[0] * cRo - I_M[1] * sRo, I_W[1] - I_M[0] * sRo - I_M[1] * cRo]; // toW as a canvas transform (a, b, c, d, e, f)
// chapter 13's picture (copied from it): her axes, the line of her front and back, her head, the bed
export const C13 = {
  PSI: (22 * Math.PI) / 180, O: [-330, -40],
  FRONT: [[-60, 44], [0, 58], [60, 80], [112, 116], [172, 150], [226, 120], [282, 90], [340, 92], [400, 108], [460, 96], [520, 66], [580, 36], [650, 12]],
  BACKL: [[-60, -60], [0, -80], [80, -102], [200, -97], [320, -80], [440, -82], [520, -108], [580, -100], [650, -60]],
  HEAD: [[-95, -5], [-90, -58], [-62, -100], [-20, -120], [28, -116], [66, -88], [86, -52], [94, -26], [96, -12], [118, 8], [100, 18], [102, 34], [88, 60], [64, 88], [30, 102], [-8, 94], [-40, 70], [-70, 40], [-90, 20]],
};
export const W13 = (u, v) => [C13.O[0] + u * Math.cos(C13.PSI) + v * Math.sin(C13.PSI), C13.O[1] + u * Math.sin(C13.PSI) - v * Math.cos(C13.PSI)];

// ---------------------------------------------------------------- the womb's lean
// The womb leans back from the line of the canal's top toward her spine, as it does in a woman lying half back (ours): every point of
// the womb, and the canal's line above the brim, are turned about its lower end by this angle.
export const LEAN_A = (12 * Math.PI) / 180, LEAN_P = [4, -60];
export const lean = (p) => { const a = LEAN_A * smoothstep(0, 70, LEAN_P[1] - p[1]); if (a <= 0) return p; const x = p[0] - LEAN_P[0], y = p[1] - LEAN_P[1]; return [LEAN_P[0] + x * Math.cos(a) - y * Math.sin(a), LEAN_P[1] + x * Math.sin(a) + y * Math.cos(a)]; };
export const unlean = (p) => { let q = p; for (let i = 0; i < 4; i++) { const r = lean(q); q = [q[0] + p[0] - r[0], q[1] + p[1] - r[1]]; } return q; };

// ---------------------------------------------------------------- the path of the birth canal (mm, the bones' frame)
// Through the middle of the bony canal at each level, measured on the traced bones: the middle of the top (promontory to the top of
// the pubic joint, 7,-82), the middle of the mid-pelvis (the lower pubic joint to the sacrum's hollow at its fourth segment), then
// bending forward round the pubic joint, under the arch, to the opening of the vagina in front of the tailbone. Past the opening the
// line says where the child goes once out: toward her feet, onto the bed (ours).
const NODES = [
  [-12, -480], [-18, -430], [-30, -350], [-35, -280], [-28, -210], [-12, -150], [2, -112], [8, -82],
  [10, -55], [6, -26], [-10, -4], [-28, 10], [-48, 18],
  [-66, 22], ...[[290, 200], [350, 214], [430, 218], [530, 218], [650, 218]].map(toM),
].map(lean);
const NODE_BRIM = 8; // the node at the brim's lower side: the old s constants count from here (s = 415 there)
const DS = 4;
const PX = [], PY = [];
(function build() {
  const n = NODES.length;
  const get = (i) => NODES[clamp(i, 0, n - 1)];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < 24; k++) {
      const t = k / 24, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      PX.push(f(p0[0], p1[0], p2[0], p3[0]));
      PY.push(f(p0[1], p1[1], p2[1], p3[1]));
    }
  }
  PX.push(NODES[n - 1][0]); PY.push(NODES[n - 1][1]);
  // resample at even arc steps
  const cum = [0];
  for (let i = 1; i < PX.length; i++) cum.push(cum[i - 1] + Math.hypot(PX[i] - PX[i - 1], PY[i] - PY[i - 1]));
  const tot = cum[cum.length - 1];
  const X = [], Y = [];
  let j = 0;
  for (let s = 0; s <= tot; s += DS) {
    while (j < cum.length - 2 && cum[j + 1] < s) j++;
    const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    X.push(lerp(PX[j], PX[j + 1], f)); Y.push(lerp(PY[j], PY[j + 1], f));
  }
  PX.length = 0; PY.length = 0;
  X.forEach((x, i) => { PX.push(x); PY.push(Y[i]); });
})();
const S_MAX0 = (PX.length - 1) * DS;
const SOFF = (() => { let L = 0; for (let i = 1; i < PX.length; i++) { if (Math.hypot(PX[i] - NODES[NODE_BRIM][0], PY[i] - NODES[NODE_BRIM][1]) < 2.5 && i * DS > 100) { L = i * DS; break; } } return L - 415; })();
const S_MAX = S_MAX0 - SOFF;
export function pathAt(s0) {
  const s = s0 + SOFF;
  const S_MAX = S_MAX0;
  const f = (v) => {
    const u = clamp(v, 0, S_MAX) / DS, i = Math.min(PX.length - 2, Math.floor(u)), t = u - i;
    return [lerp(PX[i], PX[i + 1], t), lerp(PY[i], PY[i + 1], t)];
  };
  const q = clamp(s, 0, S_MAX);
  const [x, y] = f(q);
  const a = f(q - 3), b = f(q + 3);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const ext = s > S_MAX ? s - S_MAX : s < 0 ? s : 0;
  return { x: x + Math.cos(ang) * ext, y: y + Math.sin(ang) * ext, a: ang };
}
export const offs = (s, k) => { const p = pathAt(s); return [p.x - Math.sin(p.a) * k, p.y + Math.cos(p.a) * k]; }; // k > 0: to her front (left)
export const sOfY = (y) => { for (let i = 0; i < PY.length; i++) if (PY[i] >= y && PX[i] < 60) return i * DS - SOFF; return S_MAX; };
export const S_OUT = 536; // the opening of the vagina (the introitus): about 4 cm of soft canal past the bony outlet (ours)

// ---------------------------------------------------------------- pieces of shape
export function bandW(pts, hws) {
  const n = pts.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const hw = Array.isArray(hws) ? hws[i] : hws;
    L.push([pts[i][0] - ty * hw, pts[i][1] + tx * hw]);
    R.push([pts[i][0] + ty * hw, pts[i][1] - tx * hw]);
  }
  return [...L, ...R.reverse()];
}
export const interp = (tab, v) => {
  if (v <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (v <= tab[i][0]) { const t = (v - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]); return lerp(tab[i - 1][1], tab[i][1], t); }
  return tab[tab.length - 1][1];
};
export const keys = (tab, v) => { // smooth between keys
  if (v <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (v <= tab[i][0]) { const t = smoothstep(tab[i - 1][0], tab[i][0], v); return lerp(tab[i - 1][1], tab[i][1], t); }
  return tab[tab.length - 1][1];
};

// the womb's wall: half widths by height (invented)
// the womb's height is drawn at the median symphysis-to-fundus height of 38 cm (tape over the belly, 40 weeks; 3rd-97th 34-42; note 37, INTERGROWTH-21st)
// and its width at about 27 cm outer (ours): the fundus top is where the tape along her drawn belly, from the top of the pubic joint, is 380 mm
const WOMB_TOP = -418;
export const WU = [[-418, 0], [-405, 30], [-380, 68], [-345, 96], [-290, 112], [-220, 114], [-165, 102], [-120, 84], [-85, 66], [-55, 60]]; // half widths by height (ours): wide above, narrower low where it lies in front of the lowest lumbar bones
const LEAN = [[-480, -12], [-430, -18], [-350, -30], [-280, -35], [-210, -28], [-150, -12], [-100, 0], [-55, 5]];
export const UCX = (y) => interp(LEAN, y); // centre line of the womb
export function wombWalls(sq, inset = 0) {
  const front = [], back = [];
  for (let y = WOMB_TOP + 3; y <= -55; y += 24) {
    const w = (interp(WU, y) - inset * (interp(WU, y) > 8 ? 1 : 0)) * sq, c = UCX(y);
    front.push([c - w * 0.97, y]); back.push([c + w * 1.03, y]);
  }
  front.push([UCX(-55) - (62 - inset) * sq * 0.97, -55]); back.push([UCX(-55) + (62 - inset) * sq * 1.03, -55]);
  return { front: front.map(lean), back: back.map(lean) };
}
export const wombPoly = (sq, inset = 0) => { const { front, back } = wombWalls(sq, inset); return [...front, ...back.reverse()]; };
// HER BODY (ours; no outline of a labouring body exists as data), in the bones' frame. Near the pelvis it wraps the traced bones
// (the skin a little in front of the pubic joint, behind the sacrum, the buttock resting on the bed, the thigh with the knee up);
// higher up it runs into the line chapter 13 draws for her.
const c13M = (tab) => tab.map(([u, v]) => toM(W13(u, v)));
export const C13F = c13M(C13.FRONT);
const K13 = toM([W13(590, 0)[0] + 430 * Math.cos(C13.PSI), W13(590, 0)[1] - 430 * Math.sin(C13.PSI)]);
// the perineum and the buttock, from the back of the opening round to the small of her back (ours)
export const SEAT = [[-56, 30], [-34, 44], [-8, 50], [14, 58], [30, 74], [52, 84], [86, 76], [118, 52], [138, 16], [150, -30], [166, -84], [190, -126], [222, -156], [294, -206], [378, -292], [416, -366], [441, -424]];
// in front: the mons over the pubic joint up to the lower belly (below the womb), then the belly over the womb (built at draw time)
export const MONS = [[-62, 18], [-84, -2], [-100, -34], [-104, -64], [-102, -92]];
// the thigh, knee up toward chapter 13's knee: its upper line from the groin, its under line from below the seat
export const THIGH_UP = [[-102, -60], [-170, -50], [-260, -34], [-360, -12], [K13[0] - 10, K13[1] - 40]];
export const THIGH_DN = [[-40, 70], [-120, 96], [-230, 118], [-350, 128], [K13[0] - 6, K13[1] + 46]];
export const WALL_T = 12; // the womb's wall drawn this thick (ours); the cavity lies inside it
export const SAC_IN = 2.4; // the sac's double line drawn this far inside the wall's inner line (ours)
export const SAC_GAP = 2.4; // the two layers drawn this far apart: far thicker than the membranes, about 0.2 mm in all (ours)
export const backWallX = (y, sq, inset) => { const w = (interp(WU, y) - inset * (interp(WU, y) > 8 ? 1 : 0)) * sq; return UCX(y) + w * 1.03; };
// the open outline of a wall: from the front of the cervix, up round the top, down the back
export const wombOpen = (sq, inset = 0) => { const { front, back } = wombWalls(sq, inset); return [...front.slice().reverse(), ...back]; };
// the wall as a ring (outer outline, inner outline), for a wash
export const wombRing = (sq) => { const o = wombWalls(sq, 0), i = wombWalls(sq, WALL_T); return [...o.front, ...i.front.slice().reverse(), ...i.back, ...o.back.slice().reverse()]; };

export const rotv = (a, x, y) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];

// ---------------------------------------------------------------- the placenta (posterior wall)
export const PL_Y0 = -340, PL_Y1 = -125; // where it lies along the back wall (ours)

export function resample(P, n) {
  const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = cum[cum.length - 1], out = []; let j = 0;
  for (let k = 0; k < n; k++) { const d = (L * k) / (n - 1); while (j < P.length - 2 && cum[j + 1] < d) j++; const f = (d - cum[j]) / (cum[j + 1] - cum[j] || 1); out.push([lerp(P[j][0], P[j + 1][0], f), lerp(P[j][1], P[j + 1][1], f)]); }
  return out;
}
export const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const lerp2 = (A, B, t) => [lerp(A[0], B[0], t), lerp(A[1], B[1], t)];
// THE SOFT BODY NEVER OVER THE CUT BONE (ours): where the outline of the trunk would cross the sacrum with the tail bone or the pubic
// joint as they are drawn, that part of the trunk is pressed in toward its middle (the shoulders fold in, chest and belly give), BONE_GAP
// mm clear of the bone, the dent eased into its neighbours. The bones and the head's place are not touched (tools/acts/c12-fit.mjs).
const BONE_GAP = 1.2;
const fitMemo = new Map();
const segDM = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1, t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l, 0, 1); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const boxOf = (P, m = 0) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of P) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } return [x0 - m, x1 + m, y0 - m, y1 + m]; };
export function clearOfBone(B, G, key) {
  const k = key + '|' + G.give.toFixed(3);
  if (fitMemo.has(k)) return fitMemo.get(k);
  const P = pelvisGeom(), mv = giveShift(G.give), g0 = BONE_GAP;
  const bones = [mv ? mv.sac : P.sag.sac, P.sag.sym].map((Q) => ({ Q, b: boxOf(Q, g0 + 1), S: Q.map((q, i) => { const r = Q[(i + 1) % Q.length]; return [q, r, Math.min(q[0], r[0]) - g0, Math.max(q[0], r[0]) + g0, Math.min(q[1], r[1]) - g0, Math.max(q[1], r[1]) + g0]; }) }));
  const T = B.trunk, n = T.length / 2, tb = boxOf([...T, ...B.armN.poly, ...B.armF.poly, ...B.legN.poly, ...B.legF.poly, ...B.legN.shank.poly, ...B.legF.shank.poly, ...B.legN.foot, ...B.legF.foot]);
  const near = bones.filter(({ b }) => b[0] < tb[1] && b[1] > tb[0] && b[2] < tb[3] && b[3] > tb[2]);
  let out = B;
  if (near.length) {
    // the rows of the trunk (back and belly point of each), three between each two of the drawing's rows
    const D = [], V = [];
    for (let i = 0; i < n; i++) for (let s = 0; s < (i < n - 1 ? 3 : 1); s++) { const f = s / 3, j = Math.min(n - 1, i + 1); D.push(lerp2(T[i], T[j], f)); V.push(lerp2(T[2 * n - 1 - i], T[2 * n - 1 - j], f)); }
    const m = D.length, M = D.map((d, j) => lerp2(d, V[j], 0.5));
    // the furthest u from the middle c toward p up to which the line is clear of the bone (marched, then halved)
    const firstHit = (c, p) => { if (hits(c)) return 1; let lo = 0; for (let u = 0.025; u <= 1.0001; u += 0.025) { if (hits(lerp2(c, p, u))) { let hi = u; for (let it = 0; it < 8; it++) { const v = (lo + hi) / 2; if (hits(lerp2(c, p, v))) hi = v; else lo = v; } return lo; } lo = u; } return 1; };
    const hits = (p) => near.some(({ Q, b, S }) => p[0] > b[0] && p[0] < b[1] && p[1] > b[2] && p[1] < b[3] && (S.some((z) => p[0] > z[2] && p[0] < z[3] && p[1] > z[4] && p[1] < z[5] && segDM(p, z[0], z[1]) < g0) || pointInPoly(Q, p[0], p[1])));
    // how far out along its row each side may reach (1: as drawn), found by halving
    // (where the row's middle itself lies on the bone, as where the body bends round the pubic joint, the row is pressed toward its
    // other side instead)
    for (let j = 0; j < m; j++) if (hits(M[j])) { const hD = hits(D[j]), hV = hits(V[j]); if (hD && !hV) M[j] = V[j]; else if (hV && !hD) M[j] = D[j]; }
    const reach = (S) => S.map((p, j) => (hits(p) ? firstHit(M[j], p) : 1));
    const ease = (t) => t.map((_, j) => { let v = 1; for (let k = 0; k < m; k++) v = Math.min(v, t[k] + 0.06 * Math.abs(j - k)); return v; });
    let tD = ease(reach(D)), tV = ease(reach(V));
    // a corner of the bone may still reach in between two rows: press those rows further
    for (let pass = 0; pass < 10; pass++) {
      const poly = [...D.map((p, j) => lerp2(M[j], p, tD[j])), ...V.map((p, j) => lerp2(M[j], p, tV[j])).reverse()];
      let moved = false;
      for (const { Q } of near) for (const q of Q) {
        if (!pointInPoly(poly, q[0], q[1])) continue;
        let bj = 0, bd = 1e9; for (let j = 0; j < m; j++) { const dd = segDM(q, D[j], V[j]); if (dd < bd) { bd = dd; bj = j; } }
        const toD = Math.hypot(q[0] - D[bj][0], q[1] - D[bj][1]) < Math.hypot(q[0] - V[bj][0], q[1] - V[bj][1]);
        const S = toD ? D : V, t = toD ? tD : tV, L = Math.hypot(S[bj][0] - M[bj][0], S[bj][1] - M[bj][1]) || 1;
        const along = ((q[0] - M[bj][0]) * (S[bj][0] - M[bj][0]) + (q[1] - M[bj][1]) * (S[bj][1] - M[bj][1])) / L;
        const tn = Math.min((along - BONE_GAP - 1.5) / L, t[bj] - 0.06); // to the bone's corner, or at least a step in (a corner between two rows)
        for (const j of [bj - 1, bj, bj + 1]) if (j >= 0 && j < m) t[j] = Math.max(0, Math.min(t[j], tn));
        moved = true;
      }
      if (!moved) break;
      tD = ease(tD); tV = ease(tV);
    }
    tD = tD.map((u, j) => (hits(lerp2(M[j], D[j], u)) ? Math.min(u, firstHit(M[j], D[j])) : u)); tV = tV.map((u, j) => (hits(lerp2(M[j], V[j], u)) ? Math.min(u, firstHit(M[j], V[j])) : u));
    const trunk = [...D.map((p, j) => lerp2(M[j], p, tD[j])), ...V.map((p, j) => lerp2(M[j], p, tV[j])).reverse()];
    // the limbs and feet: each point that would lie on the bone is drawn in toward the spine (the shoulder folds in, the limb lies
    // closer to the body), the dent eased along the outline; a line drawn on a foot (toes, arch) goes with its nearest point
    const spine = []; for (let r = 92; r <= 346; r += 6) spine.push(B.pt(r));
    const centre = (p) => { let best = spine[0], bd = 1e18; for (const q of spine) { const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; best = q; } } return best; };
    const press = (A) => {
      const bx = boxOf(A); if (!near.some(({ b }) => b[0] < bx[1] && b[1] > bx[0] && b[2] < bx[3] && b[3] > bx[2])) return null;
      const Cn = A.map(centre), N = A.length;
      for (let j = 0; j < N; j++) if (hits(Cn[j])) { const c0 = Cn[j]; let best = null, bd = 1e18; for (const q of trunk) if (!hits(q)) { const d = (q[0] - c0[0]) ** 2 + (q[1] - c0[1]) ** 2 + (q[0] - A[j][0]) ** 2 + (q[1] - A[j][1]) ** 2; if (d < bd) { bd = d; best = q; } } if (best) Cn[j] = best; }
      let t = A.map((p, j) => (hits(p) ? firstHit(Cn[j], p) : 1));
      const easeC = (tt) => tt.map((_, j) => { let v = 1; for (let k = 0; k < N; k++) { const dj = Math.min(Math.abs(j - k), N - Math.abs(j - k)); v = Math.min(v, tt[k] + 0.12 * dj); } return v; });
      t = easeC(t);
      for (let pass = 0; pass < 4; pass++) {
        const poly = A.map((p, j) => lerp2(Cn[j], p, t[j]));
        let moved = false;
        for (const { Q } of near) for (const q of Q) {
          if (!pointInPoly(poly, q[0], q[1])) continue;
          let bj = 0, bd = 1e9; poly.forEach((p, j) => { const dd = Math.hypot(p[0] - q[0], p[1] - q[1]); if (dd < bd) { bd = dd; bj = j; } });
          for (const j of [bj - 2, bj - 1, bj, bj + 1, bj + 2]) { const jj = (j + N) % N; t[jj] = Math.max(0, t[jj] - 0.25); }
          moved = true;
        }
        if (!moved) break;
        t = easeC(t);
      }
      t = t.map((u, j) => (hits(lerp2(Cn[j], A[j], u)) ? Math.min(u, firstHit(Cn[j], A[j])) : u)); // eased onto the bone: back to its first clear stretch
      return A.map((p, j) => lerp2(Cn[j], p, t[j]));
    };
    const limb = (L) => { const P2 = press(L.poly); return P2 ? { ...L, poly: P2, path: P2 } : L; };
    const leg = (L) => {
      const T2 = limb(L), S2 = press(L.shank.poly), F2 = press(L.foot);
      const follow = (pts) => pts.map((p) => { let bj = 0, bd = 1e18; L.foot.forEach((q, j) => { const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; bj = j; } }); return [p[0] + F2[bj][0] - L.foot[bj][0], p[1] + F2[bj][1] - L.foot[bj][1]]; });
      return { ...T2, shank: S2 ? { poly: S2, path: S2 } : L.shank, foot: F2 || L.foot, toes: F2 ? L.toes.map(follow) : L.toes, arch: F2 ? follow(L.arch) : L.arch };
    };
    const armN = limb(B.armN), armF = limb(B.armF), legN = leg(B.legN), legF = leg(B.legF);
    out = { ...B, trunk, trunkPoly: trunk, armN, armF, legN, legF, polys: { legN: legN.poly, armN: armN.poly, shankN: legN.shank.poly, footN: legN.foot, footF: legF.foot } };
  }
  if (fitMemo.size > 8) fitMemo.clear();
  fitMemo.set(k, out);
  return out;
}
// the point of the canal's line nearest p, searched near s0
export function sOfPoint(p, s0) {
  let best = s0, bd = 1e18;
  for (let s = s0 - 160; s <= s0 + 160; s += 4) { const q = pathAt(s), d = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (d < bd) { bd = d; best = s; } }
  for (let s = best - 4; s <= best + 4; s += 0.5) { const q = pathAt(s), d = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (d < bd) { bd = d; best = s; } }
  return best;
}
