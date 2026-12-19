// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The specks in the fluid that the hand can stir, shared by the scenes with a fluid-filled tube (S3, S4).
// createStir() keeps the pushes the hand has made (each fades over six seconds) and answers how far a point is moved by
// them; drawFlecks() draws the specks, each level of them a grid of hashed positions that drift slowly. S2 has its own
// variant with streaks and stays in s2.js.

import { PALETTE } from '../draw/paper.js';
import { smoothstep, hashStr } from '../draw/rng.js';

/** The pushes of the hand: `list`, `age(dt)` once a frame, `push(p)` for a drag event, `at(x, y)` the shift of a point, `clear()`. */
export function createStir() {
  const stir = {
    list: [],
    age(dt) {
      for (const s of stir.list) s.age += dt;
      stir.list = stir.list.filter((s) => s.age < 6);
    },
    at(x, y) {
      let dx = 0, dy = 0;
      for (const s of stir.list) {
        const d2 = ((x - s.x) ** 2 + (y - s.y) ** 2) / (s.r * s.r);
        if (d2 > 9) continue;
        const f = Math.exp(-d2) * Math.max(0, 1 - s.age / 6);
        dx += s.vx * f;
        dy += s.vy * f;
      }
      return [dx, dy];
    },
    push(p) {
      if (p.phase === 'start' || p.phase === 'end') return;
      const cap = 90;
      let vx = p.dx * 1.6, vy = p.dy * 1.6;
      const m = Math.hypot(vx, vy);
      if (m > cap) { vx = (vx / m) * cap; vy = (vy / m) * cap; }
      if (m < 0.01) return;
      stir.list.push({ x: p.x, y: p.y, vx, vy, r: 40 / Math.max(p.scale, 1e-3) + 40, age: 0 });
      if (stir.list.length > 40) stir.list.shift();
    },
    clear() { stir.list = []; },
  };
  return stir;
}

/** Draw the specks of the grid sizes `levels` (units of the world) over the view of `e`; `stirAt(x, y)` shifts a speck. */
export function drawFlecks(g, e, { levels, life, stirAt }) {
  const v = e.view;
  const sc = v.scale;
  const halfW = e.width / 2 / sc + 80, halfH = e.height / 2 / sc + 80;
  g.save();
  g.fillStyle = PALETTE.graphite;
  const L = life;
  levels.forEach((c, lv) => {
    const n = v.span / c;
    const w = smoothstep(1.4, 3, n) * (1 - smoothstep(9, 20, n));
    if (w < 0.03) return;
    const i0 = Math.floor((v.x - halfW) / c) - 1, i1 = Math.ceil((v.x + halfW) / c) + 1;
    const j0 = Math.floor((v.y - halfH) / c) - 1, j1 = Math.ceil((v.y + halfH) / c) + 1;
    const pts = [[], []];
    for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        const hh = hashStr(lv + ':' + i + ':' + j + ':' + e.seed);
        for (let q = 0; q < 2; q++) {
          const s1 = ((hh >>> (q * 8)) & 255) / 255, s2 = ((hh >>> (q * 8 + 3)) & 255) / 255, s3 = ((hh >>> (q * 5 + 11)) & 255) / 255, s4 = ((hh >>> (q * 7 + 1)) & 255) / 255;
          const wx = 0.03 + s3 * 0.05, wy = 0.03 + s4 * 0.05;
          let x = (i + s1) * c + 0.12 * c * Math.sin(L * wx + s2 * 6.28);
          let y = (j + s2) * c + 0.12 * c * Math.cos(L * wy + s1 * 6.28);
          const [sx, sy] = stirAt(x, y);
          x += sx; y += sy;
          pts[q].push(x, y);
        }
      }
    }
    const r = (1.15 + lv * 0.2) / sc;
    pts.forEach((arr, q) => {
      g.globalAlpha = w * (q ? 0.55 : 0.8);
      g.beginPath();
      for (let k = 0; k < arr.length; k += 2) { g.moveTo(arr[k] + r, arr[k + 1]); g.arc(arr[k], arr[k + 1], r, 0, 6.2832); }
      g.fill();
    });
  });
  g.restore();
}
