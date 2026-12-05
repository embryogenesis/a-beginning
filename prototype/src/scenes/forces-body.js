// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Where the arrows of the layer of forces stand on the body from the side (shared by c8's side view and c10's body rung). Everything is
// anchored to the places the drawing itself uses (figures-body.js: bodyAt): the neural tube's line, the measured heart, liver and brain,
// the limb buds, the cord. `B` is a bodyAt() result (its own units: millimetres in c10, chord units in c8), `W` maps a point of B to the
// world. Directions are those of corpus note 45 (arrow table, section 3); nothing is added to them.

const lerp = (a, b, t) => a + (b - a) * t;
const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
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
  return out;
}
