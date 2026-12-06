// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Where the arrows of the layer of forces stand on the body from the side (shared by c8's side view and c10's body rung). Everything is
// anchored to the places the drawing itself uses (figures-body.js: bodyAt): the neural tube's line, the measured heart, liver and brain,
// the limb buds, the cord. `B` is a bodyAt() result (its own units: millimetres in c10, chord units in c8), `W` maps a point of B to the
// world. Directions are those of corpus note 45 (arrow table, section 3); nothing is added to them. Placers marked "thin" stand for a part this
// drawing does not show (data: `approximate: true`): they are derived from the measured places (the neural tube's line, mouth, rump, heart, liver,
// gut, mesonephric ridge, cord's root) and are rough.

const lerp = (a, b, t) => a + (b - a) * t;
const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const unit = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

/** Placers by arrow id (src/data/forces.js); each gets the arrow's fade and returns items in world units. */
export function bodyPlacers(B, W) {
  const Lb = B.glMm, P = (p) => W(p);
  const nt = B.nt, ih = nt.reduce((b, p, i) => (p[1] < nt[b][1] ? i : b), 0); // the top of the head on the neural tube's line
  const heart = B.m.heart ? B.m.heart.c : B.heart, hr = B.m.heart ? Math.max(B.m.heart.a, B.m.heart.b) * 0.5 : B.heartR;
  const brain = B.head, br = B.headR; // the head's own circle (the measured brain's ellipse is not round)
  const liver = B.m.liver ? B.m.liver.c : null;
  const out = {};

  // A25: the aortae restrain the tube's lengthening (converging pair along the tube, on its ventral side, at the neck) and the head bends
  // over the heart (a curved arrow round the head, from the back of the head toward the heart)
  out.A25 = () => {
    const k = Math.max(1, Math.min(nt.length - 2, ih - 3));
    const a = nt[k - 1], b = nt[k], c = nt[k + 1];
    const t = unit(a, c);
    let n = [-t[1], t[0]];
    if ((heart[0] - b[0]) * n[0] + (heart[1] - b[1]) * n[1] < 0) n = [-n[0], -n[1]];
    const ctr = add(b, n, b[2] * 0.5 + 0.11 * Lb), d = 0.11 * Lb;
    const res = { kind: 'RES', from: P(add(ctr, t, -d)), to: P(add(ctr, t, d)) };
    // the bend: round the head on the outside of the tube from the neck to the forebrain's tip, pointing toward the heart
    const pts = [];
    for (let i = Math.max(0, ih - 2); i < nt.length; i++) {
      const p = nt[i], o = unit(brain, p);
      pts.push(add(p, o, p[2] * 0.5 + 0.07 * Lb));
    }
    const bend = pts.length >= 3 ? { kind: 'BEND', from: P(pts[0]), via: pts.slice(1, -1).map(P), to: P(pts[pts.length - 1]) } : null;
    return bend ? [res, bend] : [res];
  };
  // A39: held-back skin where the limb bud starts: a converging pair along the flank at the base of each bud
  out.A39 = () => {
    const items = [];
    for (const key of ['arm', 'leg']) {
      const l = B.lm[key], base = [l[0], l[1]], d = 0.07 * Lb;
      items.push({ kind: 'RES', from: P([base[0], base[1] - d]), to: P([base[0], base[1] + d]) });
    }
    return items;
  };
  // A28: the heart, with the great vessel above it, moves down the body
  out.A28 = () => [{ kind: 'BEND', from: P([heart[0], heart[1] - hr * 0.2]), to: P([heart[0], heart[1] + hr * 2.1]) }];
  // A36: the yolk sac pulls the gut out into the cord: along the cord, away from the body
  out.A36 = () => {
    const s = B.cordBase, d = B.cordDir, from = B.stump ? B.cord : s;
    return [{ kind: 'PULL', from: P(from), to: P(add(from, d, 0.17 * Lb)) }];
  };
  // A40: the limbs tilt toward the trunk: the arm toward the liver, the leg toward the cord's root
  out.A40 = () => {
    const items = [];
    const bow = (a, b, side) => { const m = [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5)], t = unit(a, b), n = [-t[1] * side, t[0] * side]; return add(m, n, 0.05 * Lb); };
    const hand = B.hand, foot = B.foot;
    if (liver) { const to = [lerp(hand[0], liver[0], 0.8), lerp(hand[1], liver[1], 0.8)]; items.push({ kind: 'BEND', from: P(hand), via: [P(bow(hand, to, 1))], to: P(to) }); }
    const cb = B.cordBase, to2 = [lerp(foot[0], cb[0], 0.8), lerp(foot[1], cb[1], 0.8)];
    items.push({ kind: 'BEND', from: P(foot), via: [P(bow(foot, to2, -1))], to: P(to2) });
    return items;
  };
  // A34: the brain grows upward and forward (growth arrow, fanning a little) and is held back at its base (converging pair)
  out.A34 = () => {
    const d = unit([0, 0], [-0.35, -1]), r = br;
    const from = add(brain, d, r * 0.25), to = add(brain, d, r * 1.05);
    const base = add(brain, [0, 1], r * 0.95);
    return [{ kind: 'GP', from: P(from), to: P(to), spread: 30 }, { kind: 'RES', from: P(add(base, [1, 0], -r * 0.45)), to: P(add(base, [1, 0], r * 0.45)) }];
  };
  // A30: the brain rises (upper arrow), the heart sinks (lower arrow); the face lies between
  out.A30 = () => [
    { kind: 'PULL', from: P(add(brain, [0, -1], br * 1.15)), to: P(add(brain, [0, -1], br * 1.15 + 0.11 * Lb)) },
    { kind: 'PULL', from: P(add(heart, [0, 1], hr * 0.4)), to: P(add(heart, [0, 1], hr * 0.4 + 0.14 * Lb)) },
  ];
  // ---- Höppner's marks (corpus note 47). The frame at the heart: `a` runs toward the head along the neural tube's line, `v` toward the belly (away
  // from the tube, the side the heart lies on). Both are read off the drawing's own tube line, so they follow the body's posture.
  const frameAtHeart = () => {
    let k = 1;
    for (let i = 1; i < nt.length - 1; i++) if (Math.hypot(nt[i][0] - heart[0], nt[i][1] - heart[1]) < Math.hypot(nt[k][0] - heart[0], nt[k][1] - heart[1])) k = i;
    let a = unit(nt[k - 1], nt[k + 1]);
    if (ih < k) a = [-a[0], -a[1]];
    let v = [-a[1], a[0]];
    if ((heart[0] - nt[k][0]) * v[0] + (heart[1] - nt[k][1]) * v[1] < 0) v = [-v[0], -v[1]];
    return { a, v };
  };
  // H08: the heart tube loops. The outflow (upper) half moves toward the belly and tailward: a curved arrow down the belly side of the heart; the inflow
  // (lower) half toward the back and headward: a curved arrow up its back side. The shift to the left is not drawn: a side view cannot show it.
  out.H08 = () => {
    const { a, v } = frameAtHeart(), at = (ka, kv) => P(add(add(heart, a, ka * hr), v, kv * hr));
    return [
      { kind: 'BEND', from: at(0.6, 0.1), via: [at(0.15, 0.85)], to: at(-0.65, 0.75) },
      { kind: 'BEND', from: at(-0.6, -0.1), via: [at(-0.15, -0.85)], to: at(0.65, -0.75) },
    ];
  };
  // H09 (thin: the diaphragm is not drawn): the plate lies between the heart and the liver, seen edge-on. Upright (along the body's axis) at stage 13,
  // 4.2 mm; turning to lie across it by about stage 16.5, 10 mm; then its back end draws in, away from the spine, to stage 23,
  // 29 mm. The head stands at its lower or belly end: the way it moves. The angle between his three pictures is ours.
  out.H09 = () => {
    if (!liver) return [];
    const { a, v } = frameAtHeart(), S = B.S;
    const th = (Math.PI / 2) * ss(13, 16.5, S), peel = ss(16.5, 22.5, S), hl = hr * 0.95;
    const ctr = [(heart[0] + liver[0]) / 2, (heart[1] + liver[1]) / 2];
    const d = [-a[0] * Math.cos(th) + v[0] * Math.sin(th), -a[1] * Math.cos(th) + v[1] * Math.sin(th)];
    const from = add(ctr, d, -hl * (1 - 0.55 * peel)), bow = add(ctr, [-d[1], d[0]], 0.1 * hl); // the back end draws in as the plate comes away from the spine
    return [{ kind: 'BEND', from: P(from), via: [P(bow)], to: P(add(ctr, d, hl)) }];
  };
  // ---- thin placers: the part is not drawn, the place is derived (src/data/forces.js `placed`)
  const dorsalN = (k) => { // the outward normal of the neural tube's line at index k, on the back side (away from the heart)
    k = Math.max(1, Math.min(nt.length - 2, k));
    const t = unit(nt[k - 1], nt[k + 1]);
    let n = [-t[1], t[0]];
    if ((heart[0] - nt[k][0]) * n[0] + (heart[1] - nt[k][1]) * n[1] > 0) n = [-n[0], -n[1]];
    return { p: nt[k], n, w: nt[k][2] };
  };
  // A33: fluid pressed out of the neural tube: free arrowheads outward on both sides of the tube's line, at two places along the trunk
  out.A33 = () => {
    const items = [];
    for (const f of [0.5]) {
      const d = dorsalN(Math.round(f * (nt.length - 1)));
      for (const sg of [1, -1]) items.push({ kind: 'FP', from: P(add(d.p, d.n, sg * (d.w * 0.5 + 0.012 * Lb))), to: P(add(d.p, d.n, sg * (d.w * 0.5 + 0.06 * Lb))) });
    }
    return items;
  };
  // A37: the body wall grows fast over the back and over the heart and the liver: growth arrows outward there
  out.A37 = () => {
    const d = dorsalN(Math.round(0.28 * (nt.length - 1))), items = [{ kind: 'GP', from: P(add(d.p, d.n, d.w * 0.5 + 0.03 * Lb)), to: P(add(d.p, d.n, d.w * 0.5 + 0.11 * Lb)) }];
    const dh = dorsalN(Math.round(0.6 * (nt.length - 1))), v = [-dh.n[0], -dh.n[1]];
    items.push({ kind: 'GP', from: P(add(heart, v, hr * 0.8)), to: P(add(heart, v, hr * 0.8 + 0.09 * Lb)) });
    return items;
  };
  // A46: waste fluid of the young kidney toward the urogenital sinus (near the cord's root): from the mesonephric ridge toward the root
  out.A46 = () => {
    const k = B.m.meta || B.m.meso;
    if (!k) return [];
    const cb = B.cordBase, from = k.c, to = [lerp(from[0], cb[0], 0.7), lerp(from[1], cb[1], 0.7)];
    return [{ kind: 'FLOW', from: P(from), to: P(to) }];
  };
  // A47 (no direction): a short line across the membrane at the mouth and at the tail end
  out.A47 = () => {
    const seg = (c, out) => { const o = unit(out, c), t = [-o[1], o[0]], l = 0.04 * Lb; return { kind: 'GP', from: P(add(c, t, -l)), to: P(add(c, t, l)) }; };
    const items = [];
    if (B.lm.mouth) items.push(seg([B.lm.mouth[0], B.lm.mouth[1]], brain));
    items.push(seg(B.rump, heart));
    return items;
  };
  // A48: the gut widens, fluid moves from its lining into the tissue outside: from inside the measured gut outward at three places
  out.A48 = () => {
    const g = B.m.gut;
    if (!g) return [];
    const c = Math.cos(g.ang), s = Math.sin(g.ang), at = (th, f) => { const x = Math.cos(th) * g.a * f, y = Math.sin(th) * g.b * f; return [g.c[0] + x * c - y * s, g.c[1] + x * s + y * c]; };
    return [0.5, 3.6].map((th) => ({ kind: 'FLOW', from: P(at(th, 0.4)), to: P(at(th, 0.98)) }));
  };
  return out;
}
