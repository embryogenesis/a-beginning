// SPDX-License-Identifier: AGPL-3.0-or-later
// @act node secs=1
// C12: does the head fit the traced canal? For each moment of the head's way, the least distance (mm) between the child's head and
// the cut bones (sacrum with tail bone, pubic joint) in the bones' frame; negative = they overlap. Not a shot act: run with node.
// trunkSac / trunkSym: the trunk's least distance, or "IN d" with the deepest overlap either way; child: the deepest overlap of any
// drawn piece of the child (0 = clear). --scan: every 0.005 of the drawing's stations from 0 to the feet out (0.958; the line ends at 0.965 in the same pose), and the worst.
//   node tools/acts/c12-fit.mjs [q,q,...] [--json] [--scan]   (the JSON is drawn by tools/trace-birth-fitview.py)
import SCENE from '../../src/scenes/c12.js';
import { pelvisGeom, COCCYX_GIVE, toScene } from '../../src/scenes/figures-birth.js';

const args = process.argv.slice(2);
const json = args.includes('--json');
const qs = args.includes('--scan') ? Array.from({ length: 193 }, (_, i) => +(i * 0.005).toFixed(3)).filter((q) => q <= 0.958) : (args.find((a) => !a.startsWith('--') && /^[0-9.,]+$/.test(a)) || '0,0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.5,0.55,0.6,0.62,0.65,0.68,0.7,0.72,0.74,0.76,0.78,0.8,0.83,0.86').split(',').map(Number);
const inst = SCENE.create({ seed: 1 });
const P = pelvisGeom();
const inPoly = (x, y, Q) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) if ((Q[i][1] > y) !== (Q[j][1] > y) && x < ((Q[j][0] - Q[i][0]) * (y - Q[i][1])) / (Q[j][1] - Q[i][1]) + Q[i][0]) c = !c; return c; };
const segD = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1; const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const dist = (A, B) => { let m = 1e9; for (const p of A) for (let i = 0; i < B.length; i++) m = Math.min(m, segD(p, B[i], B[(i + 1) % B.length])); for (const p of B) for (let i = 0; i < A.length; i++) m = Math.min(m, segD(p, A[i], A[(i + 1) % A.length])); return m; };
const over = (A, B) => A.some((p) => inPoly(p[0], p[1], B)) || B.some((p) => inPoly(p[0], p[1], A));
const out = [], rows = [];
for (const q of qs) { // q: a station of the drawing (the scene maps it to its one line)
  const G = inst.G({ x: SCENE._dbg.xOfU(q) });
  const C = inst.geom(G);
  // the sacrum as drawn at this moment (the lower part moved back by the tail bone's give)
  const d = COCCYX_GIVE * G.give, dir = [0.92, -0.39];
  const sac = P.ctSac.map(([x, y], i) => toScene([x + dir[0] * d * P.tailW[i], y + dir[1] * d * P.tailW[i]]));
  const bones = { sac, sym: P.sag.sym, sacB: P.sag.sacB };
  const row = { q };
  for (const [k, B] of Object.entries(bones)) { const o = over(C.B.head, B); row[k] = +(o ? -dist(C.B.head, B) : dist(C.B.head, B)).toFixed(1); }
  // how deep the trunk's outline reaches into the bone (mm; 0 = clear)
  const depth = (A, Bp) => { let m = 0; for (const p of A) if (inPoly(p[0], p[1], Bp)) { let d = 1e9; for (let i = 0; i < Bp.length; i++) d = Math.min(d, segD(p, Bp[i], Bp[(i + 1) % Bp.length])); m = Math.max(m, d); } return +m.toFixed(1); };
  row.trunkSac = over(C.B.trunk, sac) ? 'IN ' + Math.max(depth(C.B.trunk, sac), depth(sac, C.B.trunk)) : +dist(C.B.trunk, sac).toFixed(1);
  row.trunkSym = over(C.B.trunk, P.sag.sym) ? 'IN ' + Math.max(depth(C.B.trunk, P.sag.sym), depth(P.sag.sym, C.B.trunk)) : +dist(C.B.trunk, P.sag.sym).toFixed(1);
  // every drawn piece of the child (head, trunk, arms, thighs, shanks, feet) against the cut bones: the deepest overlap (mm, 0 = clear)
  const parts = [C.B.head, C.B.trunk, C.B.armN.poly, C.B.armF.poly, C.B.legN.poly, C.B.legF.poly, C.B.legN.shank.poly, C.B.legF.shank.poly, C.B.legN.foot, C.B.legF.foot];
  row.child = +Math.max(...parts.flatMap((A) => [sac, P.sag.sym].map((Bn) => (over(A, Bn) ? Math.max(depth(A, Bn), depth(Bn, A), 0.05) : 0)))).toFixed(1);
  if (json) out.push({ q, head: C.B.head, trunk: C.B.trunk, legN: C.B.legN.poly, armN: C.B.armN.poly, marks: C.B.marks.map((m) => m.pts.map(([x, u]) => C.B.HP(x, u))), sac, sym: P.sag.sym, hip: P.hip.out, canal: C.inner, row });
  else if (!args.includes('--scan')) console.log(JSON.stringify(row));
  rows.push(row);
}
if (args.includes('--scan')) {
  const R = rows, bad = R.filter((r) => r.child > 0 || String(r.trunkSac).startsWith('IN') || String(r.trunkSym).startsWith('IN'));
  for (const r of bad) console.log(JSON.stringify(r));
  console.log('rows', R.length, 'with overlap', bad.length, 'worst child overlap', Math.max(...R.map((r) => r.child)), 'mm; least head room', Math.min(...R.map((r) => Math.min(r.sac, r.sym))), 'mm');
}
if (json) console.log(JSON.stringify(out));
// --opt: for each key of the head's way, the place across the canal and the flexion (within a few degrees) that leave the most room
if (args.includes('--opt')) {
  const K = SCENE._dbg.KEYS;
  for (const row of K) {
    if (row[0] > 0.8 || (process.env.FIT_Q && !process.env.FIT_Q.split(',').map(Number).includes(row[0]))) continue;
    const q = row[0], d0 = row[2], f0 = row[3], s0 = row[1];
    let best = [-1e9, d0, f0, s0];
    for (const ds of (process.env.FIT_S ? [-12, -6, 0, 6, 12] : [0])) for (let dd = -24; dd <= 24; dd += 3) for (let df = -25; df <= 25; df += 5) {
      row[1] = s0 + ds; row[2] = d0 + dd; row[3] = f0 + df;
      const G = inst.G({ x: SCENE._dbg.xOfU(q) }), C = inst.geom(G);
      const dg = COCCYX_GIVE * G.give, dir = [0.92, -0.39];
      const sac = P.ctSac.map(([x, y], i) => toScene([x + dir[0] * dg * P.tailW[i], y + dir[1] * dg * P.tailW[i]]));
      const m = Math.min(...[sac, P.sag.sym].map((B) => (over(C.B.head, B) ? -dist(C.B.head, B) : dist(C.B.head, B))));
      if (m > best[0]) best = [m, row[2], row[3], row[1]];
    }
    row[1] = s0; row[2] = d0; row[3] = f0;
    console.log('key', q, 'room', best[0].toFixed(1), 's', best[3], 'd', best[1], 'flex', best[2]);
  }
}
// --dense a,b,step: rows for KEYS between a and b, each nudged from the interpolated pose to leave at least 2 mm (prints the rows)
const di = args.indexOf('--dense');
if (di >= 0) {
  const [qa, qb, st] = args[di + 1].split(',').map(Number);
  const K = SCENE._dbg.KEYS;
  const room = (q) => { const G = inst.G({ x: SCENE._dbg.xOfU(q) }), C = inst.geom(G); const dg = COCCYX_GIVE * G.give, dir = [0.92, -0.39]; const sac = P.ctSac.map(([x, y], i) => toScene([x + dir[0] * dg * P.tailW[i], y + dir[1] * dg * P.tailW[i]])); return Math.min(...[sac, P.sag.sym].map((B) => (over(C.B.head, B) ? -dist(C.B.head, B) : dist(C.B.head, B)))); };
  const rows = [];
  for (let q = qa; q <= qb + 1e-9; q += st) {
    const base = [+q.toFixed(4), ...keyRow(q)];
    rows.push(base);
  }
  function keyRow(q) { for (let i = 1; i < K.length; i++) if (q <= K[i][0]) { const t = (q - K[i - 1][0]) / (K[i][0] - K[i - 1][0]), e = t * t * (3 - 2 * t); return K[i].slice(1).map((v, j) => +(K[i - 1][j + 1] + (v - K[i - 1][j + 1]) * e).toFixed(1)); } return K[K.length - 1].slice(1); }
  // insert the rows (replacing keys strictly inside) and nudge each
  const keep = K.filter((r) => r[0] < qa - 1e-9 || r[0] > qb + 1e-9);
  K.length = 0; keep.concat(rows).sort((a, b) => a[0] - b[0]).forEach((r) => K.push(r));
  for (const r of rows) {
    let best = [room(r[0]), r[1], r[2], r[3]];
    const s0 = r[1], d0 = r[2], f0 = r[3];
    if (best[0] < 2) for (const ds of [-4, 0, 4]) for (const dd of [-6, -3, 0, 3, 6]) for (const df of [-8, -4, 0, 4, 8]) {
      r[1] = s0 + ds; r[2] = d0 + dd; r[3] = f0 + df;
      const m = room(r[0]) - 0.02 * (Math.abs(ds) + Math.abs(dd) + Math.abs(df) * 0.5);
      if (m > best[0]) best = [m, r[1], r[2], r[3]];
    }
    [r[1], r[2], r[3]] = [best[1], best[2], best[3]];
  }
  for (const r of rows) console.log('  [' + r.join(', ') + '],', '// room', room(r[0]).toFixed(1));
}
