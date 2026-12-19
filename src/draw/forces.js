// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The layer of forces: the signs, drawn in the crayon hand (the school's line, ultramarine; see DEVELOPMENT.md, "The layer of forces").
// One drawing function for every scene. A scene's forces(env) returns items in its own world units:
//   { id, from:[x,y], to:[x,y], via?:[[x,y]...], kind, spread?, alpha }
// placeForces adds two flags from the arrow's data: `directed` (false: a force he names without a direction, drawn as a plain line, no head) and
// `thin` (the data's `approximate`: a part the drawing does not show, placed roughly, drawn as a thin, lighter mark; the head stays where the note gives a direction).
// `id` is the arrow's id in src/data/forces.js. The shell draws them over the picture after the scene has drawn, in the same world
// transform; nothing here reads the clock or Math.random (the dashes of a flow run on env.t, which stands still while paused, and
// stand still under reduced motion).
//
// The signs, after his own key (corpus note 45 section 2d):
//   FLOW  a tailed arrow: matter moving through or along tissue (dashes run along it)
//   FP    a small free arrowhead: fluid pressure
//   GP    an arrow with a bar at its tail; with `spread`, arrows fanning out from the bar: growth, faster than its surroundings
//   PULL  a thick arrow: growth pull
//   RES   two arrows toward each other, from `from` and from `to`: slower growth, a restraint
//   BEND  a curved arrow along `via`: the bend or tilt that results
// His outlined arrow (main direction of growth) is not used: the arrows placed so far do not need it.

import { PALETTE } from './paper.js';
import { createHand } from './hand.js';
import { FORCE_BY_ID, forceFade } from '../data/forces.js';

export const FORCE_KINDS = ['FLOW', 'FP', 'GP', 'PULL', 'RES', 'BEND'];

/** The items a scene shows: for each arrow of this scene and view whose range holds `value`, the placer's items, with the arrow's fade. */
export function placeForces(sceneId, viewId, value, placers) {
  const out = [];
  for (const f of Object.values(FORCE_BY_ID)) {
    if (f.scene !== sceneId || !f.view.includes(viewId)) continue;
    const a = forceFade(f, value);
    if (a < 0.02) continue;
    const fn = placers[f.id];
    if (!fn) continue;
    for (const it of fn(a) || []) out.push({ kind: f.kind, ...it, id: f.id, alpha: a, directed: f.directed !== false, thin: !!f.approximate });
  }
  return out;
}

const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const unit = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
const pathOf = (it) => [it.from, ...(it.via || []), it.to];
function lengthOf(pts) { let l = 0; for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return l; }
/** The part of a polyline between fractions t0 and t1 of its length. */
function slice(pts, t0, t1) {
  const L = lengthOf(pts), out = [];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const s0 = acc / L, s1 = (acc + d) / L;
    if (s1 >= t0 && s0 <= t1 && d > 0) {
      const u0 = Math.max(0, (t0 * L - acc) / d), u1 = Math.min(1, (t1 * L - acc) / d);
      if (!out.length) out.push([a[0] + (b[0] - a[0]) * u0, a[1] + (b[1] - a[1]) * u0]);
      out.push([a[0] + (b[0] - a[0]) * u1, a[1] + (b[1] - a[1]) * u1]);
    }
    acc += d;
  }
  return out;
}

// ---- the memo of pictures (not state): the arrows and the legend do not change between two frames while the state stands still (paused, still, reduced
// motion; with the clock running the arrows move a little every frame and the memo is simply not used). A layer is drawn once into an offscreen picture of
// its own, in device pixels, at the transform the frame has, and laid down again while its key stands. The key holds everything the layer draws from: the
// items, the transform, the canvas's size and pixel ratio, the seed and the boil index, so that a resize, a zoom, a switch of the voices (the free area), a
// rung change, a restored state or a step of the stage gives another key and never a stale picture. A key seen for the first time is drawn directly (a
// state that moves every frame never pays for a picture); the dashes of a flow run on the clock and are always drawn live, over the picture.
const mkLayer = () => ({ cv: [null, null], ck: ['', ''], hd: [null, null], seen: '', last: 0, bs: { boil: 0, scale: 1 } });
function layerBuild(L, env, g, slot, R, scale, base, boil, fn) {
  const cv = L.cv[slot] || (L.cv[slot] = document.createElement('canvas'));
  if (cv.width !== R.w || cv.height !== R.h) { cv.width = R.w; cv.height = R.h; }
  const tg = cv.getContext('2d'), m = g.getTransform();
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, R.w, R.h);
  tg.setTransform(m.a, m.b, m.c, m.d, m.e - R.x, m.f - R.y);
  L.bs.boil = boil; L.bs.scale = scale;
  const hd = L.hd[slot] || (L.hd[slot] = createHand(tg, () => ({ seed: env.seed, boil: L.bs.boil, scale: L.bs.scale })));
  hd.begin();
  const eT = Object.create(env); eT.hand = hd;
  fn(eT);
  L.ck[slot] = base + '|' + boil;
}
/** Lays the picture of `base` (at the env's boil) down on g, making it first if this key has been seen before; false: the caller draws directly. */
function layerOn(L, env, g, base, R, scale, fn) {
  const boil = env.boil, full = base + '|' + boil;
  let i = L.ck.indexOf(full), built = false;
  if (i < 0) {
    if (L.seen !== full) { L.seen = full; return false; }
    i = 1 - L.last; layerBuild(L, env, g, i, R, scale, base, boil, fn); built = true;
  }
  L.last = i;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(L.cv[i], R.x, R.y); g.restore();
  // ahead of the boil: the next boil's picture, made in a frame of its own, so that the frame the boil moves on in has it
  if (!built && !env.still && !env.reduced && !L.ck.includes(base + '|' + (boil + 1))) layerBuild(L, env, g, 1 - i, R, scale, base, boil + 1, fn);
  return true;
}
const LAYER_ARROWS = mkLayer(), LAYER_LEGEND = mkLayer();

/** Draw the items (world units; call inside the scene's transform). */
export function drawForces(env, items) {
  if (!items || !items.length) return;
  const g = env.hand && env.hand.ctx;
  if (g && !env.noLayerMemo) {
    const R = arrowsBox(env, g, items);
    if (R) {
      const m = g.getTransform();
      const key = ['A', m.a, m.b, m.c, m.d, m.e, m.f, R.x, R.y, R.w, R.h, env.seed, env.dpr, env.width, env.view.scale, g.canvas.width, g.canvas.height, itemsKey(items)].join('|');
      if (layerOn(LAYER_ARROWS, env, g, key, R, env.view.scale, (eT) => drawItems(eT, items, 'static'))) { drawItems(env, items, 'dash'); return; }
    }
  }
  drawItems(env, items, 'all');
}
function itemsKey(items) {
  let s = '';
  for (const it of items) {
    s += `${it.id}/${it.kind}/${it.directed === false ? 0 : 1}/${it.thin ? 1 : 0}/${it.alpha}/${it.spread || 0}/${it.reach || 0}`;
    for (const p of pathOf(it)) s += `;${p[0]},${p[1]}`;
    s += '#';
  }
  return s;
}
/** The box of the canvas (device pixels) the items can touch, or null. */
function arrowsBox(env, g, items) {
  const m = g.getTransform();
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x, y) => { const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; };
  for (const it of items) {
    for (const p of pathOf(it)) add(p[0], p[1]);
    if (it.kind === 'GP' || it.kind === 'RES') { // the arms of a fan, the two arrows of a pair: within the span of the item
      const len = Math.hypot(it.to[0] - it.from[0], it.to[1] - it.from[1]);
      for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) add(it.from[0] + dx * len, it.from[1] + dy * len);
    }
  }
  if (!(x1 >= x0)) return null;
  const mg = 56 * (env.dpr || 1), cw = g.canvas.width, ch = g.canvas.height;
  const a = Math.max(0, Math.floor(x0 - mg)), b = Math.max(0, Math.floor(y0 - mg)), c = Math.min(cw, Math.ceil(x1 + mg)), d = Math.min(ch, Math.ceil(y1 + mg));
  return c - a < 1 || d - b < 1 ? null : { x: a, y: b, w: c - a, h: d - b };
}

/** part: 'all' (every stroke, in order), 'static' (all but the dashes of the flows), 'dash' (the dashes only). */
function drawItems(env, items, part) {
  const h = env.hand, sc = Math.max(1e-6, env.view.scale), px = (n) => n / sc;
  const phase = env.reduced || env.still ? 0 : (env.t * 0.16) % 1;
  const base = { standing: 'lineage', tag: false, crayon: PALETTE.layer };
  let n = 0, wf = 1, hf = 1; // wf: the stick's thickness factor of the item being drawn (thin marks: finer); hf: its arrowhead factor
  let on = part !== 'dash';
  const compact = env.width < 560, WT = compact ? 0.3 : 0.4; // the crayon is 5.4 px wide at weight 1: arrows are drawn with a finer stick of it
  const line = (key, pts, o = {}) => { if (on) h.stroke(pts, { ...base, key: `fo.${key}`, smooth: false, ...o, weight: (o.weight ?? 1.15) * WT * wf }); };
  const head = (key, tip, dir, len, o = {}) => {
    const hl = Math.max(px(5 * hf), Math.min(px(len * hf * (compact ? 0.8 : 1)), o.max ?? 1e9));
    for (const s of [-1, 1]) {
      const d = rot(dir, Math.PI + s * 0.5);
      line(`${key}${s}`, [tip, [tip[0] + d[0] * hl, tip[1] + d[1] * hl]], { alpha: o.alpha, weight: o.weight ?? 1.3 });
    }
  };
  const arrow = (key, pts, o = {}) => {
    const L = lengthOf(pts);
    if (L <= 0) return;
    line(key, pts, { alpha: o.alpha, weight: o.weight, smooth: o.smooth && pts.length > 2 });
    const k = pts.length;
    head(key, pts[k - 1], unit(pts[k - 2], pts[k - 1]), o.head ?? 14, { alpha: o.alpha, weight: o.weight, max: L * 0.45 });
  };
  for (const it of items) {
    const thin = !!it.thin;
    wf = thin ? 0.34 : 1; hf = thin ? 0.7 : 1;
    const a = (thin ? 0.66 : 0.92) * it.alpha, key = `${it.id}.${n++}`, pts = pathOf(it);
    const L = lengthOf(pts);
    if (L <= 0) continue;
    if (it.directed === false) { // a force he names without a direction: a line along the structure or between the two places, no head
      line(key, pts, { alpha: a, weight: 1.35, smooth: pts.length > 2 });
      continue;
    }
    if (it.kind === 'FLOW') {
      arrow(key, pts, { alpha: a * 0.85, weight: 1.1, smooth: !!it.via });
      const d0 = unit(pts[0], pts[1]);
      for (const s of [-1, 1]) { const d = rot(d0, s * 0.6), tl = Math.min(px(8), L * 0.15); line(`${key}t${s}`, [pts[0], [pts[0][0] - d[0] * tl, pts[0][1] - d[1] * tl]], { alpha: a * 0.85 }); }
      on = part !== 'static';
      for (let i = 0; i < 3 && on; i++) { // dashes travelling along it
        const t = (phase + i / 3) % 1, seg = slice(pts, t * 0.88, Math.min(1, t * 0.88 + 0.1));
        if (seg.length > 1) line(`${key}d${i}`, seg, { alpha: a * Math.sin(Math.PI * t), weight: 2.4 });
      }
      on = part !== 'dash';
    } else if (it.kind === 'FP') {
      arrow(key, pts, { alpha: a * 0.9, weight: 0.95, head: 11 });
    } else if (it.kind === 'GP') {
      const dir = unit(it.from, it.to), len = Math.hypot(it.to[0] - it.from[0], it.to[1] - it.from[1]);
      const sp = ((it.spread || 0) * Math.PI) / 180, arms = sp ? [-1, 1] : [0];
      for (const s of arms) {
        const d = rot(dir, (s * sp) / 2), tip = [it.from[0] + d[0] * len, it.from[1] + d[1] * len];
        arrow(`${key}a${s}`, [it.from, tip], { alpha: a, weight: 1.25, head: 13 });
      }
      const nv = [-dir[1], dir[0]], bw = px(sp ? 12 : 7);
      line(`${key}bar`, [[it.from[0] - nv[0] * bw, it.from[1] - nv[1] * bw], [it.from[0] + nv[0] * bw, it.from[1] + nv[1] * bw]], { alpha: a, weight: 1.5 });
    } else if (it.kind === 'PULL') {
      arrow(key, pts, { alpha: a, weight: 2.1, head: 16, smooth: !!it.via });
    } else if (it.kind === 'RES') {
      const A = it.from, B = it.to, M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = unit(A, B), g = Math.min(px(5), L * 0.06);
      if (it.reach) { // `reach`: each arrow covers this fraction of the span only (a pair that presses from the two ends, with a wide gap between)
        arrow(`${key}a`, [A, [A[0] + (B[0] - A[0]) * it.reach, A[1] + (B[1] - A[1]) * it.reach]], { alpha: a, weight: 1.35, head: 13 });
        arrow(`${key}b`, [B, [B[0] + (A[0] - B[0]) * it.reach, B[1] + (A[1] - B[1]) * it.reach]], { alpha: a, weight: 1.35, head: 13 });
      } else {
        arrow(`${key}a`, [A, [M[0] - d[0] * g, M[1] - d[1] * g]], { alpha: a, weight: 1.35, head: 13 });
        arrow(`${key}b`, [B, [M[0] + d[0] * g, M[1] + d[1] * g]], { alpha: a, weight: 1.35, head: 13 });
      }
    } else if (it.kind === 'BEND') {
      arrow(key, pts, { alpha: a, weight: 1.5, head: 15, smooth: pts.length > 2 });
    }
  }
}

/** The legend: a row for each kind on show, at the lower right of the free area, in screen pixels. */
export function drawForcesLegend(env, items, words) {
  const kinds = FORCE_KINDS.filter((k) => items.some((it) => it.kind === k && it.directed !== false && !it.thin));
  if (items.some((it) => it.directed === false)) kinds.push('NODIR');
  if (items.some((it) => it.thin)) kinds.push('THIN');
  if (!kinds.length) return;
  env.screen((g, f) => {
    const compact = env.width < 560, rowH = compact ? 17 : 20, size = compact ? 10 : 11.5;
    const x1 = f.x1 - 10, y0 = f.y1 - 10 - kinds.length * rowH;
    const rows = (E, part) => kinds.forEach((k, i) => {
      if (part === 'dash' && k !== 'FLOW') return;
      const y = y0 + i * rowH + rowH * 0.5, xs = x1 - 44;
      const sample = { FLOW: [[xs, y], [xs + 34, y]], FP: [[xs + 6, y], [xs + 30, y]], GP: [[xs, y], [xs + 34, y]], PULL: [[xs, y], [xs + 34, y]], RES: [[xs - 2, y], [xs + 36, y]], BEND: [[xs, y + 5], [xs + 17, y - 5], [xs + 34, y + 5]], NODIR: [[xs, y], [xs + 34, y]], THIN: [[xs, y], [xs + 34, y]] }[k];
      const kind = k === 'GP' ? { from: sample[0], to: sample[1] } : { from: sample[0], to: sample[sample.length - 1], via: sample.length > 2 ? sample.slice(1, -1) : undefined };
      const flags = k === 'NODIR' ? { kind: 'GP', directed: false } : k === 'THIN' ? { kind: 'FP', thin: true } : { kind: k };
      drawSigns(E, { ...kind, ...flags, id: 'legend.' + k, alpha: 1 }, part);
      if (part !== 'dash') E.hand.label(words[k], xs - 8, y + 4, { key: 'fo.lg.' + k, size, align: 'right', color: PALETTE.layer, alpha: 0.95 });
    });
    const m = g.getTransform();
    let wmax = 0;
    for (const k of kinds) wmax = Math.max(wmax, String(words[k]).length);
    const X = (x) => m.a * x + m.e, Y = (y) => m.d * y + m.f, cw = g.canvas.width, ch = g.canvas.height;
    const bx0 = Math.max(0, Math.floor(X(x1 - 52 - wmax * size * 0.8 - 16))), by0 = Math.max(0, Math.floor(Y(y0 - 8)));
    const bx1 = Math.min(cw, Math.ceil(X(x1 + 8))), by1 = Math.min(ch, Math.ceil(Y(y0 + kinds.length * rowH + 6)));
    if (!env.noLayerMemo && bx1 - bx0 >= 1 && by1 - by0 >= 1 && m.b === 0 && m.c === 0) {
      const R = { x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0 };
      const key = ['L', m.a, m.d, m.e, m.f, R.x, R.y, R.w, R.h, env.seed, env.width, env.height, cw, ch, f.x1, f.y1, kinds.join(','), kinds.map((k) => words[k]).join('|')].join('|');
      if (layerOn(LAYER_LEGEND, env, g, key, R, 1, (eT) => rows(eT, 'static'))) { if (kinds.includes('FLOW')) rows(env, 'dash'); return; }
    }
    rows(env, 'all');
  });
}
/** One sign at screen scale (the hand is at scale 1 inside env.screen). */
function drawSigns(env, it, part) {
  const saved = env.view;
  env.view = { ...saved, scale: 1 };
  try { drawItems(env, [it], part); } finally { env.view = saved; }
}

/** The shell's elements for the arrows on show: one per arrow, shaped by its paths, so that a hold on any of its signs opens its card. */
export function forceElements(items) {
  const by = new Map();
  for (const it of items) {
    if (!by.has(it.id)) by.set(it.id, []);
    by.get(it.id).push(pathOf(it));
  }
  const out = [];
  for (const [id, paths] of by) {
    const f = FORCE_BY_ID[id];
    if (!f) continue;
    out.push({ id, label: f.name, standing: 'lineage', force: f, shape: { type: 'paths', paths, r: 0 } });
  }
  return out;
}

/** The ids of the arrows on show, once each, in the data's order. */
export const forcesOnShow = (items) => [...new Set(items.map((i) => i.id))].map((id) => FORCE_BY_ID[id]).filter(Boolean);
