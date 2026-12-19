// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 11, In the womb: the numbers by the week and the geometry of one moment. The tables (crown to rump, head, weight, fluid, wall, tape, ...)
// and the interpolation between their nodes, the room and her body's plan from them (HER), and computeGeo(inst, e): everything the drawing,
// the cards, the camera and the focus read at a moment (the instance `inst` supplies the moment: week, touch, light, voice, day). The sources of every
// number are in the header of c11.js and on the line of each table. No drawing here.

import { smoothstep } from '../draw/rng.js';
import { programme, ev, plateau, skinLook, childRig, poseFromOld, footFlat, fitInside, childPoints, herPlan, herBody } from './figures-womb.js';
import { TAU, clamp, lerp } from '../draw/geom.js';

export const W0 = 10, W1 = 40; // weeks since the last period
export const HER_Y0 = -412, HER_Y1 = 318; // the part of her standing frame the far rung shows (mm): the neck to the upper thigh

export function interp(nodes, w) {
  if (w <= nodes[0][0]) return nodes[0][1];
  for (let i = 1; i < nodes.length; i++) {
    if (w <= nodes[i][0]) { const [a, va] = nodes[i - 1], [b, vb] = nodes[i]; return lerp(va, vb, (w - a) / (b - a)); }
  }
  return nodes[nodes.length - 1][1];
}

// crown to rump, mm: week 10 median (measured), then through the middle of each textbook bin (ours between)
const CRL_NODES = [[10.5, 34.5], [12.5, 65], [16.5, 115], [20.5, 170], [24.5, 215], [28.5, 255], [32.5, 290], [36.5, 325], [40, 355]];
export const CRL_BINS = [[11, 14, 50, 80], [15, 18, 90, 140], [19, 22, 150, 190], [23, 26, 200, 230], [27, 30, 240, 270], [31, 34, 280, 300], [35, 38, 310, 340], [39, 41, 350, 360]];
const HC_NODES = [[14, 100], [20, 173], [28, 264], [32, 296], [36, 321], [40, 342]];
export const WEIGHT_NODES = [[14, 90], [20, 330], [24, 665], [28, 1189], [32, 1901], [36, 2745], [40, 3617]];
export const FLUID_NODES = [[8, 12], [12, 59], [16, 180], [20, 373], [24, 591], [28, 773], [33, 873], [36, 837], [40, 670]];
const THICK_NODES = [[10, 10], [12, 13.2], [16, 18.1], [20, 20.9], [24, 25.0], [28, 29.0], [32, 33.1], [36, 36.0], [40, 39.9]]; // mm, ultrasound pooled; before 12 wk ours
export const CORD_NODES = [[28, 413], [32, 476.5], [36, 537], [40, 598]]; // mm, medians at birth
const ROOM_NODES = [[10, 2.7], [13, 2.0], [16, 1.6], [20, 1.42], [24, 1.32], [30, 1.24], [36, 1.18], [40, 1.14]]; // room height / crown-rump: OURS
const WALL_NODES = [[20, 6.4], [25, 6.7], [30, 6.9]]; // the womb's own wall, mm (294 women at term, ultrasound model; held beyond 30 wk: "approximately constant")
export const FUNDAL_NODES = [[16, 160], [20, 200], [24, 240], [28, 275], [32, 315], [36, 350], [40, 380]]; // fundal height, mm, tape
// the room (the child's room): from 16 weeks its half height is what the tape gives (herPlan solves it: the room's lower pole stands in the pelvic inlet, its top is where the
// belly line from the pubic bone is the tape's length), its width is the height times a ratio of ours; before 16 weeks the sac's room is the old line (the crown-rump length times
// a ratio, ours) drawn in the scale of the room of 16 weeks. Where it lies in her and the line of her body round it are figures-womb.js (herPlan, herBody).
const WIDTH_RATIO = [[10, 0.85], [30, 0.85], [36, 0.68], [40, 0.62]]; // width / height of the room: OURS (chapter 12's womb at 40 weeks: 228 / 363 outer)
const roomDims = (w) => { const H = interp(CRL_NODES, w) * interp(ROOM_NODES, w), ratio = interp(WIDTH_RATIO, w); return { a: H / 2, b: (H * ratio) / 2, ratio }; };
const HER = herPlan(roomDims, FUNDAL_NODES);

const crlOf = (w) => interp(CRL_NODES, w);
const headD = (w) => (w < 14 ? 0.5 * crlOf(w) : interp(HC_NODES, w) / Math.PI);
export const placentaExt = (w) => (w >= 16 ? lerp(110, 200, (w - 16) / 24) : lerp(40, 110, (w - 10) / 6));
const wallOf = (w) => interp(WALL_NODES, w);

export const childBpm = (w) => (w < 10.5 ? 174 : w < 14 ? lerp(170, 155, (w - 10) / 4) : w < 20 ? null : w < 28 ? 141 : lerp(141, 136, (w - 28) / 12));
export const motherBpm = (w) => lerp(79, 87, (w - 10) / 30);

const pulseOf = (ph, wd = 0.12) => { const f = ph - Math.floor(ph); return f < wd ? Math.pow(Math.sin((Math.PI * f) / wd), 2) : 0; };
export const beat = (ph) => Math.pow(Math.max(0, Math.cos(TAU * (ph - Math.floor(ph)))), 10);

export function arcPts(cx, cy, rx, ry, n = 48, a0 = 0, a1 = TAU) {
  const out = [];
  for (let i = 0; i <= n; i++) { const t = lerp(a0, a1, i / n); out.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); }
  return out;
}
// the same with local pushes outwards (the child's feet against the wall): bulges = [{th, amp, sig}] by the ellipse's own angle
export function ringPts(cx, cy, rx, ry, n, bulges) {
  if (!bulges || !bulges.length) return arcPts(cx, cy, rx, ry, n);
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * TAU;
    let off = 0;
    for (const b of bulges) { let d = Math.atan2(Math.sin(t - b.th), Math.cos(t - b.th)); off += b.amp * Math.exp(-(d * d) / (b.sig * b.sig)); }
    out.push([cx + (rx + off) * Math.cos(t), cy + (ry + off) * Math.sin(t)]);
  }
  return out;
}

// the front of her belly at height y (the page's y): her body's line, and the bulge where a foot presses it (a kick, from 24 weeks)
export function skinX(y, G) {
  let x = G.her.fx(y);
  if (G.skinBulge) x += G.skinBulge.amp * Math.exp(-Math.pow((y - G.skinBulge.y) / 30, 2));
  return x;
}

export function computeGeo(inst, e) {
  const w = inst.w, L0 = inst.life, Lp = e.reduced ? 7.3 : L0;
  const crl = crlOf(w);
  const rr = interp(ROOM_NODES, w); // how roomy the child's life is (the movement programme's own measure, as before; not the drawn size)
  const wt = wallOf(w);
  // a tightening of the womb now and then (from 20 weeks)
  const bh = w >= 20 ? plateau(ev(Lp, 90, 14, 201, 0.6).u, 0.3, 0.7) : 0;
  const sq = 1 - 0.035 * bh;
  const HL = HER.at(w); // where the room lies in her: its size, its centre and the lean of its long axis (herPlan)
  const a = HL.a0 * sq, b = HL.b0 * sq, H = 2 * a;
  const cx = HL.C[0], cy = HL.C[1], tilt = HL.th, ct = Math.cos(tilt), st = Math.sin(tilt);
  const toW = (p) => [cx + p[0] * ct - p[1] * st, cy + p[0] * st + p[1] * ct]; // the room's own frame (x across, y along) to the page
  const toL = (p) => { const x = p[0] - cx, y = p[1] - cy; return [x * ct + y * st, -x * st + y * ct]; };
  const her = herBody(w, HER, a, b);
  const hy = Math.sqrt((a * ct) ** 2 + (b * st) ** 2) + wt; // half the room's height on the page
  const s = smoothstep(10, 16, w); // the sac grows out to the wall
  const sacRx = lerp(23.25, b, s), sacRy = lerp(23.25, a, s);
  const sox = (b - sacRx) * 0.6 * Math.sin(L0 * 0.06 + 0.4), soy = (a - sacRy) * 0.6 * Math.sin(L0 * 0.045 + 1.7);
  const fuse = smoothstep(12, 16, w);
  const amRx = sacRx * lerp(0.9, 1, fuse), amRy = sacRy * lerp(0.9, 1, fuse);
  const hd = headD(w);
  const thick = interp(THICK_NODES, w);
  const wall = 33; // skin to the water, in all: the womb's own wall is wt of it
  const slackX = Math.max(0, amRx - 0.3 * crl - thick * 0.5), slackY = Math.max(0, amRy - 0.52 * crl);
  const free = clamp((rr - 1.08) / 1.62, 0, 1);
  const look = skinLook(w);
  // ---- what the child does now (figures-womb.js)
  const headP = pulseOf(inst.head), armP = pulseOf(inst.arm), mouthP = pulseOf(inst.mouth);
  const vr = inst.voiceResp();
  const light = inst.lightAmt(), afterLight = inst.afterLight();
  const M = programme(w, Lp, { free, day: inst.dayOn ? { h: inst.dayH } : null, armP, headP, mouthP, voice: vr, touch: inst.touchAmt, light, afterLight, calm: inst.calm() });
  const armAmt = M.armAmt;
  // ---- the jointed child (figures-womb.js): one rig, rebuilt as the feet and the hands are placed
  const pose = poseFromOld(M.pose, M);
  const fig = {
    crl, k: 1, fat: look.fat, limbFat: 1, jaw: clamp(Math.max(M.jaw, M.mouthTouch * 0.5), 0, 1), purse: M.purse, swell: M.swell, jolt: M.hiccup,
    curls: { N: M.curl, F: M.curl }, thumb: { N: M.thumbOut, F: M.thumbOut }, spread: { N: M.spread, F: M.spread },
  };
  const B0 = childRig(w, poseFromOld(M.pose, {}), { ...fig, x: 0, y: 0, angle: 0, reach: [], jaw: 0, purse: 0, swell: 0, jolt: 0 });
  const chord0 = Math.atan2(B0.crown[1] - B0.rump[1], B0.crown[0] - B0.rump[0]);
  // the line from rump to crown: head up at 10 weeks (as chapter 10 ends), then lying on its back across the room, head to the left, face up (to 13 weeks: supine),
  // sitting head up from about 16 to 20 weeks, head up and leaning as the room closes (22-25 weeks), then the turn head down
  // between about 26 and 29 weeks (one pictured course; no source says at which week an individual child turns)
  const tgt = w < 20 ? lerp(lerp(-1.4, -2.95, smoothstep(10.3, 12.8, w)), -1.45, smoothstep(13.8, 17, w)) : w < 25.5 ? lerp(-1.45, -0.9, smoothstep(20, 25, w)) : lerp(-0.9, Math.PI / 2, smoothstep(25.8, 29.6, w));
  const angle = tgt - chord0 + free * smoothstep(10, 12.5, w) * (0.5 * Math.sin(L0 * 0.09) + 0.25 * Math.sin(L0 * 0.23 + 1)) + 0.015 * Math.sin(L0 * 0.5) + M.turn + M.flip;
  const fx0 = sox + 0.1 * b * smoothstep(16, 34, w) + 0.45 * slackX * Math.sin(L0 * 0.07 + 0.5), fy0 = soy + 0.4 * slackY * Math.sin(L0 * 0.05 + 2);
  const opts = { ...fig, x: fx0, y: fy0, angle, reach: [], footTheta: null };
  // the reaches that need no place from the room: the hands on the knees (16-20 weeks), the hand to the face
  const baseReach = [];
  if (M.sit > 0.02) { baseReach.push({ hand: 'N', to: 'knee', k: 0.92 * M.sit, contact: 'palm', curl: 0.3 }); baseReach.push({ hand: 'F', to: 'kneeF', k: 0.9 * M.sit, contact: 'palm', curl: 0.3 }); }
  const hfk = 0.95 * M.handToFace * (1 - armAmt) * (1 - M.wallTouch);
  if (hfk > 0.01) baseReach.push({ hand: 'N', to: M.faceReach.to, k: Math.min(1, hfk), contact: M.faceReach.contact, curl: M.faceReach.curl, thumb: M.faceReach.thumb });
  opts.reach = baseReach;
  let B = childRig(w, pose, opts);
  const ell = { cx: sox, cy: soy, rx: amRx - 1.5, ry: amRy - 1.5 };
  // the feet on the wall: the farther foot's sole lies flat on the wall and the child shifts so that it touches
  let contact = null;
  if (M.brace > 0.01) {
    let best = null, br = 0;
    for (const sd of ['N', 'F']) { const p = B.pieces['leg' + sd].sole; const r = Math.hypot((p[0] - ell.cx) / ell.rx, (p[1] - ell.cy) / ell.ry); if (r > br) { br = r; best = sd; } }
    const k = M.brace, away = 0.55 * M.release;
    for (let it = 0; it < 2; it++) {
      const p = B.pieces['leg' + best].sole;
      const dx = p[0] - ell.cx, dy = p[1] - ell.cy, r = Math.hypot(dx / ell.rx, dy / ell.ry);
      const q = [ell.cx + dx / r, ell.cy + dy / r];
      const nx = (q[0] - ell.cx) / (ell.rx * ell.rx), ny = (q[1] - ell.cy) / (ell.ry * ell.ry), nn = Math.hypot(nx, ny) || 1;
      const n = [nx / nn, ny / nn];
      opts.footTheta = { N: null, F: null };
      opts.footTheta[best] = [footFlat(B, best, n), clamp(k * 1.2, 0, 1) * (1 - away)];
      opts.x += (q[0] - p[0]) * (k - away); opts.y += (q[1] - p[1]) * (k - away);
      B = childRig(w, pose, opts);
      contact = q;
    }
  }
  // keep all of it inside the water
  { const [dx, dy] = fitInside(B, ell, 0); if (Math.abs(dx) + Math.abs(dy) > 0.01) { opts.x += dx; opts.y += dy; B = childRig(w, pose, opts); } }
  const E = placentaExt(w);
  const thc = Math.PI + 0.35;
  const P = (th, off = 0) => {
    const ex = Math.cos(th), ey = Math.sin(th);
    const nx = ex / sacRx, ny = ey / sacRy, nl = Math.hypot(nx, ny);
    return [sox + sacRx * ex + (nx / nl) * off, soy + sacRy * ey + (ny / nl) * off];
  };
  let lo = 0.02, hi = 1.4;
  for (let k = 0; k < 20; k++) {
    const m = (lo + hi) / 2, p0 = P(thc - m), p1 = P(thc + m);
    if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) < E) lo = m; else hi = m;
  }
  const dth = (lo + hi) / 2;
  const G = { w, crl, rr, H, a, b, W: 2 * b, s, sacRx, sacRy, sox, soy, fuse, amRx, amRy, hd, thick, wall, wt, cx, cy, tilt, toW, toL, her, hy, yHi: cy - 0.9 * hy, yLo: Math.min(cy + 0.9 * hy, 178), bh, free, look, M, B, bodyOpts: opts, fx: opts.x, fy: opts.y, headP, armP, mouthP, armAmt, thc, dth, E, P, angle, light, afterLight, contact, bulges: [], skinBulge: null };
  // reach: to the cord (24-36 weeks) or to the wall under her hand (from 26 weeks)
  let reachW = 0, target = null;
  if (M.grasp > 0.02) {
    const route = inst.cordRouteOf(G);
    const hit = route.find((p) => p[2] >= 0.16 * crl) ?? route[route.length - 1];
    target = [hit[0], hit[1]]; reachW = M.grasp; G.grasped = target; G.graspD = hit[2];
  } else if (M.wallTouch > 0.05) {
    const y = clamp(toL([her.fx(inst.touchY), inst.touchY])[1], soy - amRy * 0.8, soy + amRy * 0.8);
    const dy = (y - soy) / amRy;
    target = [sox + amRx * Math.sqrt(Math.max(0.02, 1 - dy * dy)) - 2, y]; reachW = M.wallTouch; G.touchedWall = target;
  }
  if (target) {
    const grasp = M.grasp > 0.02;
    opts.reach = baseReach.map((r) => (r.hand === 'N' ? { ...r, k: r.k * (1 - reachW) } : r)).concat([{ hand: 'N', to: target, k: reachW, contact: 'palm', curl: grasp ? 0.88 : 0.12, thumb: grasp ? 0.2 : 0.6, handDir: grasp ? undefined : (G.touchedWall ? Math.PI / 2 : undefined) }]);
    B = childRig(w, pose, opts);
    G.B = B;
  }
  // where the wall gives: a foot pressing it, a kick; her belly shows the late ones
  if (contact && w >= 14) {
    const amp = 0.6 * (0.5 * M.push + 1.8 * M.kick) * (0.35 + 0.65 * smoothstep(14, 30, w)) * Math.min(5, 0.014 * crl + 1);
    if (amp > 0.05) {
      const th = Math.atan2((contact[1] - soy) / amRy, (contact[0] - sox) / amRx);
      G.bulges.push({ th, amp, sig: 0.3 });
      if (w >= 24 && contact[0] > sox) G.skinBulge = { y: toW(contact)[1], amp: amp * 1.2 };
    }
  }
  // where a limb or the head presses on the water's edge (the room is tighter than the child's reach in some poses): the wall gives there, a little (ours), as it does for a foot
  {
    const over = [];
    for (const p of childPoints(G.B)) {
      const ux = (p[0] - sox) / amRx, uy = (p[1] - soy) / amRy, r = Math.hypot(ux, uy);
      if (r > 1.01) over.push({ th: Math.atan2(uy, ux), amp: (r - 1) * Math.min(amRx, amRy) });
    }
    over.sort((x, y) => y.amp - x.amp);
    const used = [];
    for (const o of over) {
      if (used.some((u) => Math.abs(Math.atan2(Math.sin(u - o.th), Math.cos(u - o.th))) < 0.5) || used.length >= 3) continue;
      used.push(o.th);
      G.bulges.push({ th: o.th, amp: Math.min(0.85 * o.amp, 16), sig: 0.3 });
    }
  }
  return G;
}
