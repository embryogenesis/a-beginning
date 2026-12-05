// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S2 - Carried, then waiting (sheet beats 3 and 4).
//
// Part one: the sperm do not race. The wall of the uterus squeezes in slow
// waves from the cervix upward and carries the crowd. Part two: in the tube
// a few hundred wait for hours and ripen; the clock switch matters here.
//
// World units are micrometres (um). One continuous world: the cervical
// canal, the uterine cavity and the tube lie along one path (R side; the L
// side is its mirror). Three rungs: her body, the crowd, a few close up.
// Nothing here has measured SHAPES, so no rung carries a scale bar
// (spanUm null): the sizes of sperm are textbook, the places are invented.
//
// Sources (setting in brackets); "sheet" = first-chapter-scene-sheet.md
//   uterine wave 2.8 /min late follicular, 1.2 -> 1.6 -> 2.8 (women, 36)   sheet beat 3; note 25 s3a KUN96
//     -> one wave every ~21 s (60 / 2.8; period is the sheet's s2 line 15, 21-50 s)
//   particles over uterus and tubes at the first picture, 1 min (women, 28) sheet beat 3; note 25 s3a
//   "up to ~2 mm/s" for particles (inferred)                                sheet beat 3; note 07 s3
//   sperm in the oviducts: maximal 10-45 min (women, abstract)              sheet s2 line 34; note 07 s2a
//   sperm head 4-5 x 2-3 um, tail ~50 um (textbook)                         figures.js; note 12 s2.11
//   tail beat 19 Hz water-like, 10 Hz mucus-like (dish)                     sheet s2 lines 2, 5; note 29 s2
//   hyperactivated beat 11.7 Hz (dish, 34)                                  sheet beat 4; note 29 s2 OOI14
//   ripe at any moment 2-14 %, each 50-240 min (dish)                       sheet beat 4; note 07 s2a, note 19 s3c
//   capacitation "about 7 hours" (textbook, no stated basis)                sheet beat 4; note 07 s2a
//   median 251 sperm in both tubes ~18 h after insemination (women, 10)     sheet beat 4; note 25 s4a WIL93
//   uterus 7-8 cm, tube 10-12 cm x ~1 cm, canal 2-3 cm (textbook/unsourced) sheet s3; note 12 s2.5-2.6; note 07 s2a
//   hours clock x168 = 7 h in 2.5 min                                       sheet beat 4 ("mine")

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, hashStr, makeRng } from '../draw/rng.js';
import { drawSperm, SPERM_HEAD_L, SPERM_HEAD_W, SPERM_TAIL_L, SPERM_WAVELENGTH, SPERM_AMP } from './figures.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const angLerp = (a, b, t) => {
  const d = ((((b - a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
  return a + d * t;
};

// ---- geometry (all invented shapes; textbook lengths) ----------------------
function catmull(pts, sub) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < sub; k++) {
      const t = k / sub, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}
const cumLen = (pts) => {
  const c = [0];
  for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return c;
};

const CORE = catmull([[0, 0], [0, -9000], [0, -20000], [0, -30000], [2500, -41000], [7500, -53000], [13500, -62000], [17000, -66000]], 10);
const OST = CORE[CORE.length - 1];
const TUBE_LEN = 110000; // um: textbook 10-12 cm (sheet s3), mid-range drawn; the winding is invented

function buildTube() {
  const base = [[17000, -66000], [26000, -69000], [35000, -74000], [44000, -80000], [52000, -86000], [59000, -84000], [62000, -76000], [60000, -67000], [54000, -62000], [48000, -64000]]
    .map((p) => [OST[0] + (p[0] - OST[0]) * 1.15, OST[1] + (p[1] - OST[1]) * 1.15]);
  let dense = catmull(base, 16);
  const c = cumLen(dense);
  dense = dense.map((p, i) => {
    const a = dense[Math.max(0, i - 1)], b = dense[Math.min(dense.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    const w = 2200 * Math.sin((TAU * c[i]) / 15000) * smoothstep(0, 12000, c[i]);
    return [p[0] + nx * w, p[1] + ny * w];
  });
  for (let it = 0; it < 2; it++) {
    const L = cumLen(dense)[dense.length - 1];
    const f = TUBE_LEN / L;
    dense = dense.map((p) => [OST[0] + (p[0] - OST[0]) * f, OST[1] + (p[1] - OST[1]) * f]);
  }
  return dense;
}
const TUBE = buildTube();
const PATH = CORE.concat(TUBE.slice(1));
const CUM = cumLen(PATH);
const S_OST = cumLen(CORE)[CORE.length - 1];
const S_TOTAL = CUM[CUM.length - 1];

/** [x, y, tx, ty] on the path at arc length s (um from the outer opening); side +1 = R, -1 = L (mirror). */
function pathAt(s, side) {
  if (s <= 0) return [0, -s, 0, -1];
  s = Math.min(s, S_TOTAL - 1);
  let lo = 0, hi = CUM.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (CUM[m] <= s) lo = m; else hi = m;
  }
  const a = PATH[lo], b = PATH[hi];
  const t = (s - CUM[lo]) / (CUM[hi] - CUM[lo] || 1);
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
  const tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l;
  return side > 0 ? [x, y, tx, ty] : [-x, y, -tx, ty];
}

/** half-width of the open space at s (all invented) */
function hw(s) {
  if (s < 0) return 2600 + -s * 0.7;
  if (s < 30000) return 2600;
  if (s < 48000) return lerp(2600, 5500, smoothstep(30000, 48000, s));
  if (s < 62000) return 5500;
  if (s < S_OST + 6000) return lerp(5500, 1300, smoothstep(62000, S_OST + 6000, s));
  return 1300 * (1 + 0.12 * Math.sin(s / 900));
}
const wallT = (s) => (s < 30000 ? 2800 : s < S_OST ? 4000 : 2400);
const edgePt = (s, side, ls, off) => {
  const p = pathAt(s, side);
  const nx = -p[3], ny = p[2];
  return [p[0] + nx * ls * off, p[1] + ny * ls * off];
};

// the body at the far rung
const uHW = (a) => {
  if (a < 28000) return 9500;
  if (a < 50000) return lerp(9500, 27000, smoothstep(28000, 50000, a));
  if (a < 66000) return lerp(27000, 26000, (a - 50000) / 16000);
  const q = (a - 66000) / 12000;
  return q >= 1 ? 0 : 26000 * Math.sqrt(1 - q * q);
};
const UTERUS = (() => {
  const L = [], R = [];
  for (let a = 0; a <= 77000; a += 3500) { const w = uHW(a); L.push([-w, -a]); R.push([w, -a]); }
  L.push([0, -78000]);
  return L.concat(R.reverse());
})();
const CAVITY = [[0, -30000], [17000, -66000], [8000, -62000], [0, -61000], [-8000, -62000], [-17000, -66000]];
const tubeEdges = (side, off) => {
  const out = [];
  for (let i = 0; i < TUBE.length; i += 3) {
    const a = TUBE[Math.max(0, i - 2)], b = TUBE[Math.min(TUBE.length - 1, i + 2)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    const p = TUBE[i];
    out.push([side * (p[0] + nx * off), p[1] + ny * off]);
  }
  return out;
};
const tubePoly = (side) => tubeEdges(side, 4000).concat(tubeEdges(side, -4000).reverse());

// ---- the journey (clock-independent tempo, invented) ------------------------
const P_WAVE = 21.4; // s between waves: 60 / 2.8 per min (women, ultrasound)
const T_FIRST = 2; // s: the first wave begins at once, so the first ten seconds move
const SURGE = 27; // s one wave carries the crowd on (mine; average ~1.6 mm/s, inside "up to ~2 mm/s")
const N_WAVES = 3; // waves drawn as carrying (the true count would be dozens: invented compression)
const S_START = 1200;
const S_END = S_OST + 45000;
const WAVE_SPEED_AXIS = 78000; // um of axis the band covers in one SURGE (the band's speed is invented)

const N_FEW = 14, N_DUST = 300;

// ---- the scene ----------------------------------------------------------------
export default {
  id: 's2',
  title: 'Carried, then waiting',
  blurb: 'She carries them. In the tube they wait, and change.',
  built: true,
  hint: 'Her body carries them. Drag through the crowd: you can touch, not steer.',
  thresholdText: 'Meanwhile the egg has been released, in its cloud. Next: the egg on its own way, in the tube.',

  clocks: [
    { id: 'beat', label: "A tail's beat", rate: 0.1, sentence: "One second here is a tenth of a second there. A tail's beat becomes visible." },
    { id: 'real', label: 'As it happens', rate: 1, sentence: 'One second here is one second there. The squeezes keep their pace; the journey is shortened.' },
    { id: 'hours', label: 'The hours', rate: 168, sentence: 'One second here is about three minutes there. In the tube only; the carrying keeps its own pace.' },
  ],
  defaultClock: 'real',

  rungs: [
    { id: 'body', label: 'Her body', x: 0, y: -52000, span: 150000, spanUm: null },
    { id: 'crowd', label: 'The crowd', x: 0, y: 0, span: 1800, follow: 1, spanUm: null },
    { id: 'few', label: 'A few, close', x: 0, y: 0, span: 420, follow: 1, spanUm: null },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.2.carried', at: 14 },
    { id: 'fact.2.ripening', at: 72 },
    { id: 'fact.2.hundreds-not-millions', at: 88 },
  ],

  hard: ['hard.con.struggle'],

  invented: [
    'the shape of the uterus, its cavity (a slit), the cervical canal and the tube, and the tube winding; no source states them',
    'how a wave looks and how fast it runs up the wall (the band takes 27 s here); that sperm ride it is the researchers\' inference, only particles were followed',
    'the journey is shortened: three waves carry the crowd all the way in about 70 s (the sources give 10-45 min); how far one wave carries is made up',
    'the crowd: about 300 drawn, how they spread, and what stands for "most are left behind" (some stay in the grooves, some flow back out; nobody is drawn dying)',
    'the look of the gel, how it loosens (drawn in under a minute; the sources give 15-60 min) and of the mucus: threads, grooves and the width of the canal',
    'where in the tube the waiting happens, the distribution of the few along it, the tube\'s folds, wall and fluid, and that the fluid has no direction',
    'how "ripe" is shown (a faint dotted ring and a thrashing tail), when each sperm ripens (set so that 8 % are ripe at a time, inside the dish range) and the size of the thrashing bends (about 8 um)',
    'on the clocks: beating tails are drawn at most about 4 a second at "As it happens" and "The hours" because 19 a second cannot be followed; the true beat shows on "A tail\'s beat"',
    'on "The hours" the crowd thins: some sperm swim on up the tube out of view, at a speed made up; the 18 h mark of the dial is the time of the count, not a prediction',
    'colour of every part; the camera path; "The hours" in the first part runs as "As it happens", since 10-45 min of transit is already compressed',
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 17 + 5);
    const seed = env.seed;
    const hashAngle = (ev, i) => ((hashStr(ev + ':' + i + ':' + seed) >>> 8) & 0xffff) / 65536 * TAU;

    // ---- the sperm (positions are in path coordinates, computed in place())
    const S = [];
    const slotPerm = Array.from({ length: N_FEW }, (_, k) => k);
    for (let k = slotPerm.length - 1; k > 0; k--) { const j = rng.int(k + 1); [slotPerm[k], slotPerm[j]] = [slotPerm[j], slotPerm[k]]; }
    const leavingFew = new Set([1, 6, 9, 12]);
    for (let i = 0; i < N_FEW + N_DUST; i++) {
      const few = i < N_FEW;
      const sp = {
        few, side: few ? 1 : rng.sign(),
        A: rng.range(70, 160), w1: rng.range(0.18, 0.4), w2: rng.range(0.18, 0.4),
        p1: rng.range(0, TAU), p2: rng.range(0, TAU), fk: rng.range(0.9, 1.1), ph0: rng.range(0, 1),
        Tev: rng.range(2.2, 4.5), ra: null, rb: null, L: null,
      };
      if (few) {
        sp.fate = 'carry'; sp.soff = rng.range(-110, 110); sp.f = rng.range(-0.45, 0.45); sp.A *= 0.6;
        const j = slotPerm[i];
        if (j === 0) { sp.soff = 25; sp.f = 0.1; sp.ra = -2500; sp.rb = 6500; if (leavingFew.has(i)) leavingFew.delete(i); }
        else { sp.ra = (j - 0.5) * 6700 + rng.range(-800, 800); sp.rb = sp.ra + rng.range(3000, 14400); }
        if (leavingFew.has(i)) sp.L = rng.range(12000, 52000);
      } else {
        const r = rng();
        if (r < 0.55) {
          sp.fate = 'carry';
          sp.soff = clamp(Math.abs(rng.gauss()) * 3200 - 800, -800, 6500);
          sp.f = rng.range(-1, 1);
          sp.ra = rng.range(-14400, 90000); sp.rb = sp.ra + rng.range(3000, 14400);
          if (rng() < 0.5) sp.L = rng.range(3000, 70000);
          if (rng() < 0.25) { sp.f = rng.sign() * rng.range(0.85, 1.05); } // lingering near the wall, not bound
        } else if (r < 0.8) {
          sp.fate = 'stay'; sp.s0 = Math.pow(rng(), 1.8) * 12000 + 300; sp.f = rng.sign() * rng.range(0.4, 1.1);
          sp.A *= 0.4;
        } else {
          sp.fate = 'out'; sp.s0 = rng.range(300, 3500); sp.f = rng.range(-0.7, 0.7);
        }
      }
      S.push(sp);
    }

    // ---- the gel (invented): soft clumps around the starting place
    const gel = Array.from({ length: 7 }, () => ({ x: rng.range(-500, 500), y: -S_START + rng.range(-400, 400), r: rng.range(220, 480) }));

    const inst = {
      S, gel,
      life: 0, // wall seconds
      wt: 0, // world seconds of the carrying and the squeezes (clock rate capped at 1)
      tw: 0, // world seconds in the tube (full clock rate)
      waitWall: 0,
      sc: S_START, J: 0, arrived: false, vel: [0, 0],
      px: new Float32Array(S.length), py: new Float32Array(S.length),
      ang: new Float32Array(S.length), rip: new Float32Array(S.length),
      sp_s: new Float32Array(S.length), vis: new Uint8Array(S.length),
      ph: S.map((s) => s.ph0), leave: new Float32Array(S.length),
      pull: S.map(() => [0, 0]),
      drag: null,

      focus() {
        const p = pathAt(this.sc, 1);
        return { x: p[0], y: p[1] };
      },

      carry() {
        let p = 0;
        for (let k = 0; k < N_WAVES; k++) p += smoothstep(T_FIRST + k * P_WAVE, T_FIRST + k * P_WAVE + SURGE, this.wt);
        this.J = p / N_WAVES;
        this.sc = lerp(S_START, S_END, this.J);
        this.arrived = this.J >= 0.9999;
      },

      update(dt, e) {
        this.life += dt;
        const rate = e.clock.rate;
        const rw = Math.min(rate, 1);
        const prev = this.sc;
        this.wt += dt * rw;
        this.carry();
        if (this.arrived) { this.tw += dt * rate; this.waitWall += dt; }
        if (dt > 0) {
          const a = pathAt(prev, 1), b = pathAt(this.sc, 1);
          this.vel = [(b[0] - a[0]) / dt, (b[1] - a[1]) / dt];
        }
        const f0 = Math.min(19 * rate, 4), fh = Math.min(11.7 * rate, (4 * 11.7) / 19);
        const dec = Math.exp(-dt / 0.8);
        for (let i = 0; i < S.length; i++) {
          const sp = S[i];
          if (sp.L != null && this.tw > sp.L) this.leave[i] += dt * rw;
          if (!(this.drag && this.drag.sel.includes(i))) { this.pull[i][0] *= dec; this.pull[i][1] *= dec; }
          const mucus = this.sp_s[i] < 40000 ? 10 / 19 : 1;
          this.ph[i] += (this.rip[i] > 0.5 ? fh : f0 * mucus) * sp.fk * dt;
        }
        this.place();
      },

      /** positions, headings, ripeness of every sperm from the state */
      place() {
        const w = this.wt, ramp = smoothstep(0, 3, this.waitWall);
        for (let i = 0; i < S.length; i++) {
          const sp = S[i];
          let r = 0;
          if (sp.fate === 'carry' && sp.ra != null) {
            const t = this.tw;
            r = smoothstep(sp.ra - 250, sp.ra + 250, t) * (1 - smoothstep(sp.rb - 250, sp.rb + 250, t)) * ramp;
          }
          this.rip[i] = r;
          let s;
          if (sp.fate === 'carry') s = this.sc + sp.soff + 350 * this.leave[i];
          else if (sp.fate === 'stay') s = sp.s0;
          else s = sp.s0 - 100 * w;
          s = Math.min(s, S_TOTAL - 1500);
          const A = sp.A * (1 + 0.7 * r);
          const aniso = lerp(0.35, 1, smoothstep(40000, S_OST + 3000, s));
          const Al = A * aniso;
          s += A * Math.sin(sp.w1 * w + sp.p1);
          const hwS = hw(s);
          const lat = clamp(0.8 * (sp.few ? Math.min(hwS, 420) : hwS) * sp.f + Al * Math.sin(sp.w2 * w + sp.p2), -0.9 * hwS, 0.9 * hwS);
          this.sp_s[i] = s;
          const pa = pathAt(s, sp.side);
          const nx = -pa[3], ny = pa[2];
          this.px[i] = pa[0] + nx * lat + this.pull[i][0];
          this.py[i] = pa[1] + ny * lat + this.pull[i][1];
          const ds = A * sp.w1 * Math.cos(sp.w1 * w + sp.p1), dl = Al * sp.w2 * Math.cos(sp.w2 * w + sp.p2);
          const base = Math.atan2(pa[3], pa[2]);
          let ang = base + (sp.fate === 'out' ? Math.PI + 0.4 * Math.sin(sp.w2 * w + sp.p2) : Math.atan2(dl, ds));
          if (r > 0.02) {
            const q = w / sp.Tev + sp.p1, ev = Math.floor(q), frac = q - ev;
            const tg = angLerp(hashAngle(ev - 1, i), hashAngle(ev, i), smoothstep(0, 0.3, frac));
            ang = angLerp(ang, tg, r);
          }
          this.ang[i] = ang;
        }
      },

      loosen() { return 0.35 + 0.65 * smoothstep(0, 50, this.wt); },

      // ------------------------------------------------------------ the play
      onDrag(p, e) {
        const R = 150 / Math.max(p.scale, 1e-6);
        if (p.phase === 'start') {
          const c = [];
          for (let i = 0; i < S.length; i++) {
            if (S[i].fate === 'out' && this.sp_s[i] < -300) continue;
            const d = Math.hypot(this.px[i] - p.x, this.py[i] - p.y);
            if (d < R) c.push([d, i]);
          }
          c.sort((a, b) => a[0] - b[0]);
          this.drag = { sel: c.slice(0, 5).map((q) => q[1]) };
          return;
        }
        if (p.phase === 'end') { this.drag = null; return; }
        if (!this.drag) return;
        const cap = (110 / Math.max(p.scale, 1e-6));
        for (const i of this.drag.sel) {
          const bx = this.px[i] - this.pull[i][0], by = this.py[i] - this.pull[i][1];
          let dx = (p.x - bx) * 0.7, dy = (p.y - by) * 0.7;
          const m = Math.hypot(dx, dy);
          if (m > cap) { dx = (dx / m) * cap; dy = (dy / m) * cap; }
          this.pull[i][0] = dx; this.pull[i][1] = dy;
        }
        this.place();
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const v = e.view, span = v.span;
        const aLocal = 1 - smoothstep(5000, 16000, span);
        const aBody = smoothstep(4000, 20000, span);
        if (aBody > 0.02) this.drawBody(e, aBody);
        if (aLocal > 0.02) this.drawLocal(g, e, aLocal);
        this.drawSperms(g, e);
        this.drawLabels(e, aBody, aLocal);
        this.drawScreen(g, e);
      },

      drawBody(e, a) {
        const h = e.hand;
        // uterus and tubes (dotted: invented)
        h.wash(UTERUS, { key: 'u.wash', color: PALETTE.rose, washAlpha: 0.2, alpha: a });
        h.contour(UTERUS, { key: 'u.edge', standing: 'invented', alpha: 0.85 * a, tag: false });
        h.wash(CAVITY, { key: 'cav.wash', color: PALETTE.blush, washAlpha: 0.2, alpha: a, edge: false });
        h.contour(CAVITY, { key: 'cav.edge', standing: 'invented', alpha: 0.6 * a, tag: false });
        for (const side of [1, -1]) {
          const k = side > 0 ? 'R' : 'L';
          h.wash(tubePoly(side), { key: 'tube.wash' + k, color: PALETTE.rose, washAlpha: 0.2, alpha: a });
          h.stroke(tubeEdges(side, 4000), { key: 'tube.a' + k, standing: 'invented', alpha: 0.8 * a, tag: false });
          h.stroke(tubeEdges(side, -4000), { key: 'tube.b' + k, standing: 'invented', alpha: 0.8 * a, tag: false });
        }
        // the squeezes: bands running up the wall (invented look; the rhythm is measured)
        for (let k = 0; k < 60; k++) {
          const u = (this.wt - (T_FIRST + k * P_WAVE)) / SURGE;
          if (u <= 0) break;
          if (u >= 1) continue;
          const ax = u * WAVE_SPEED_AXIS;
          const bell = Math.sin(Math.PI * u);
          const rx = Math.max(uHW(Math.min(ax, 77000)) * 0.98, 1500);
          h.wash(h.blobPoints(0, -ax, rx, 6500, { key: 'band' + k, irregular: 0.06, n: 12 }), { key: 'bandw' + k, color: PALETTE.brick, washAlpha: 0.2 * bell, alpha: a, layers: 2, edge: false });
        }
      },

      drawLocal(g, e, a) {
        const h = e.hand, v = e.view, sc = v.scale, span = v.span;
        const sC = this.sc;
        const halfW = e.width / 2 / sc, halfH = e.height / 2 / sc;
        const R = Math.max(halfW, halfH) * 1.3;
        const sLo = sC - R, sHi = Math.min(sC + R, S_TOTAL);
        const n = 16;
        const side = 1;
        // walls and lumen
        const sl = [];
        for (let i = 0; i <= n; i++) sl.push(sLo + ((sHi - sLo) * i) / n);
        const edge = (ls, off) => sl.map((s) => edgePt(s, side, ls, off(s)));
        const eL = edge(-1, hw), eR = edge(1, hw);
        const oL = edge(-1, (s) => hw(s) + wallT(s)), oR = edge(1, (s) => hw(s) + wallT(s));
        h.wash(eL.concat(eR.slice().reverse()), { key: 'lumen', color: PALETTE.blush, washAlpha: 0.14, layers: 2, edge: false, alpha: a });
        h.wash(eL.concat(oL.slice().reverse()), { key: 'wallL', color: PALETTE.rose, washAlpha: 0.26, alpha: a });
        h.wash(eR.concat(oR.slice().reverse()), { key: 'wallR', color: PALETTE.rose, washAlpha: 0.26, alpha: a });
        h.stroke(eL, { key: 'edgeL', standing: 'invented', alpha: a, tag: false });
        h.stroke(eR, { key: 'edgeR', standing: 'invented', alpha: a, tag: false });

        // the canal: grooves and mucus threads (invented look)
        const canalness = 1 - smoothstep(26000, 38000, sC);
        if (canalness > 0.02) this.drawCanal(e, a * canalness, sC, halfW, halfH, sLo, sHi);
        // the tube: folds (invented)
        if (sHi > S_OST + 2000) this.drawFolds(e, a, sLo, sHi);
        // the gel, loosening (invented)
        this.drawGel(e, a);
        // specks in the fluid, no direction of their own; they streak while she carries
        this.drawFlecks(g, e, a, sC);
      },

      drawGel(e, a) {
        const h = e.hand;
        const L = this.loosen();
        if (L > 0.97) return;
        const gx = 0, gy = -S_START;
        if (h.offscreen({ x0: gx - 3500, x1: gx + 3500, y0: gy - 3500, y1: gy + 3500 }, 10)) return;
        this.gel.forEach((c, i) => {
          const r = c.r * (1 + 0.9 * L);
          const pts = h.blobPoints(c.x, c.y, r, r * 0.9, { key: 'gelb' + i, irregular: 0.14, n: 12 });
          h.wash(pts, { key: 'gelw' + i, color: i % 2 ? PALETTE.cream : PALETTE.apricot, washAlpha: 0.17 * (1 - 0.85 * L), alpha: a, layers: 2, edge: false });
        });
        for (let i = 0; i < 5; i++) {
          const c1 = this.gel[i], c2 = this.gel[i + 1];
          const mx = (c1.x + c2.x) / 2 + 70 * Math.sin(i * 2.3), my = (c1.y + c2.y) / 2 + 60 * Math.cos(i * 1.7);
          h.stroke([[c1.x, c1.y], [mx, my], [c2.x, c2.y]], { key: 'gelt' + i, standing: 'invented', alpha: a * (1 - L) * 0.9, tag: false });
        }
      },

      drawCanal(e, a, sC, halfW, halfH, sLo, sHi) {
        const h = e.hand, sc = e.view.scale, span = e.view.span;
        const sA = Math.max(sLo, -3000), sB = Math.min(sHi, 32000);
        if (sB <= sA) return;
        // primary and secondary grooves along the wall (cited from tissue pictures; look invented)
        const gA = 1 - smoothstep(4000, 9000, span);
        if (gA > 0.02) {
          for (const ls of [-1, 1]) {
            const pts = [];
            for (let s = sA; s <= sB + 1; s += (sB - sA) / 14) pts.push(edgePt(s, 1, ls, 0.86 * hw(s)));
            h.stroke(pts, { key: 'gr' + ls, standing: 'invented', alpha: a * gA * 0.8, tag: false });
            const j0 = Math.ceil(sA / 900), j1 = Math.floor(sB / 900);
            for (let j = j0; j <= j1; j++) {
              const s = j * 900 + 160 * Math.sin(j * 1.9);
              if (s < 0) continue;
              const base = edgePt(s, 1, ls, 0.86 * hw(s)), tip = edgePt(s + 380, 1, ls, (0.86 - 0.28 * (0.6 + 0.4 * Math.sin(j * 2.7))) * hw(s));
              const mid = edgePt(s + 160, 1, ls, (0.86 - 0.12) * hw(s));
              h.stroke([base, mid, tip], { key: 'sg' + ls + ':' + j, standing: 'invented', alpha: a * gA * 0.55, tag: false });
            }
          }
        }
        // threads in the mucus, along the canal; two spacings fade into one another
        const TH = [60, 300, 1500];
        TH.forEach((c, lv) => {
          const nn = span / c;
          const wv = smoothstep(2.5, 4.5, nn) * (1 - smoothstep(12, 24, nn));
          if (wv < 0.03) return;
          const lim = Math.min(0.78 * hw(sC), halfW * 1.15);
          const j0 = Math.ceil(-lim / c), j1 = Math.floor(lim / c);
          for (let j = j0; j <= j1; j++) {
            const hh = hashStr(lv + ':' + j + ':th');
            const lat0 = (j + (((hh & 255) / 255) - 0.5) * 0.9) * c;
            const sLo2 = Math.max(sA, sC - halfH * 1.2), sHi2 = Math.min(sB, sC + halfH * 1.2);
            if (sHi2 <= sLo2) continue;
            const pts = [];
            for (let q = 0; q <= 8; q++) {
              const s = sLo2 + ((sHi2 - sLo2) * q) / 8;
              const wig = 0.4 * c * Math.sin(s / (c * 2.4) + j * 1.7 + lv);
              pts.push(edgePt(s, 1, 1, lat0 + wig));
            }
            h.stroke(pts, { key: 'th' + lv + ':' + j, standing: 'invented', alpha: a * wv * 0.32, tag: false, weight: 0.8 });
          }
        });
      },

      drawFolds(e, a, sLo, sHi) {
        const h = e.hand, span = e.view.span;
        if (span > 7000) return;
        const sA = Math.max(sLo, S_OST + 2500);
        const j0 = Math.ceil(sA / 1150), j1 = Math.floor(sHi / 1150);
        for (let j = j0; j <= j1; j++) {
          const s = j * 1150 + 220 * Math.sin(j * 1.3);
          const ls = j % 2 ? 1 : -1;
          const w0 = hw(s);
          const depth = (0.22 + 0.12 * Math.sin(j * 2.1)) * w0;
          h.stroke([edgePt(s, 1, ls, w0), edgePt(s + 170, 1, ls, w0 - depth * 0.7), edgePt(s + 420, 1, ls, w0 - depth)], { key: 'fold' + j, standing: 'invented', alpha: a * 0.75, tag: false });
        }
      },

      drawFlecks(g, e, a, sC) {
        const v = e.view, sc = v.scale;
        const halfW = e.width / 2 / sc + 80, halfH = e.height / 2 / sc + 80;
        const fp = pathAt(sC, 1);
        const nx = -fp[3], ny = fp[2];
        const hwC = hw(sC) * 0.92;
        const vm = Math.hypot(this.vel[0], this.vel[1]) || 1;
        // short, thin, faint streaks (long grey bars read as rain): at most 3.5 px at the crowd, 2 px close up
        const tau = Math.min(0.025, (v.span < 800 ? 2 : 3.5) / (vm * sc));
        const vx = this.vel[0] * tau, vy = this.vel[1] * tau;
        const L = this.life;
        g.save();
        g.strokeStyle = PALETTE.graphite;
        g.lineCap = 'round';
        [60, 300, 1500].forEach((c, lv) => {
          const n = v.span / c;
          const w = smoothstep(1.4, 3, n) * (1 - smoothstep(9, 20, n)) * a;
          if (w < 0.03) return;
          const i0 = Math.floor((v.x - halfW) / c) - 1, i1 = Math.ceil((v.x + halfW) / c) + 1;
          const j0 = Math.floor((v.y - halfH) / c) - 1, j1 = Math.ceil((v.y + halfH) / c) + 1;
          const r = (1.15 + lv * 0.2) / sc;
          g.lineWidth = 1.5 * r;
          for (let q = 0; q < 2; q++) {
            g.globalAlpha = w * (v.span < 800 ? 0.6 : 1) * (q ? 0.3 : 0.5);
            g.beginPath();
            for (let i = i0; i <= i1; i++) {
              for (let j = j0; j <= j1; j++) {
                const hh = hashStr(lv + ':' + i + ':' + j + ':' + e.seed);
                const s1 = ((hh >>> (q * 8)) & 255) / 255, s2 = ((hh >>> (q * 8 + 3)) & 255) / 255, s3 = ((hh >>> (q * 5 + 11)) & 255) / 255, s4 = ((hh >>> (q * 7 + 1)) & 255) / 255;
                const x = (i + s1) * c + 0.12 * c * Math.sin(L * (0.03 + s3 * 0.05) + s2 * 6.28);
                const y = (j + s2) * c + 0.12 * c * Math.cos(L * (0.03 + s4 * 0.05) + s1 * 6.28);
                if (Math.abs((x - fp[0]) * nx + (y - fp[1]) * ny) > hwC) continue;
                g.moveTo(x + vx, y + vy);
                g.lineTo(x, y);
              }
            }
            g.stroke();
          }
        });
        g.restore();
      },

      drawSperms(g, e) {
        const v = e.view, sc = v.scale;
        const lenPx = (SPERM_HEAD_L + SPERM_TAIL_L) * sc;
        const hand = e.hand;
        if (lenPx < 4.5) {
          // the crowd as a fine texture (far rung)
          g.save();
          for (let i = 0; i < S.length; i++) {
            if (S[i].fate === 'out' && this.sp_s[i] < -3500) continue;
            const x = this.px[i], y = this.py[i], r = 1.5 / sc;
            if (this.rip[i] > 0.05) {
              g.globalAlpha = 0.55 * this.rip[i];
              g.fillStyle = PALETTE.ochre;
              g.beginPath(); g.arc(x, y, 3 / sc, 0, TAU); g.fill();
            }
            g.globalAlpha = 0.78;
            g.fillStyle = PALETTE.graphite;
            g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
          }
          g.restore();
          return;
        }
        // ripe halos first (a dotted ring, invented marker), then the bodies
        for (let i = 0; i < S.length; i++) {
          const r = this.rip[i];
          if (r < 0.05) continue;
          const x = this.px[i], y = this.py[i];
          if (hand.offscreen({ x0: x - 60, x1: x + 60, y0: y - 60, y1: y + 60 }, 10)) continue;
          const rad = 26, hx = x - Math.cos(this.ang[i]) * 22, hy = y - Math.sin(this.ang[i]) * 22;
          hand.wash(hand.blobPoints(hx, hy, rad, rad, { key: 'hal' + i, irregular: 0.05, n: 10 }), { key: 'halw' + i, color: PALETTE.ochre, washAlpha: 0.16 * r, layers: 1, edge: false });
          if (rad * sc > 8) hand.contour(hand.blobPoints(hx, hy, rad, rad, { key: 'hal' + i, irregular: 0.05, n: 10 }), { key: 'halr' + i, standing: 'invented', alpha: 0.8 * r, tag: false });
        }
        for (let i = 0; i < S.length; i++) {
          const sp = S[i];
          if (sp.fate === 'out' && this.sp_s[i] < -3500) continue;
          const x = this.px[i], y = this.py[i];
          if (this.rip[i] > 0.5) this.drawThrasher(e, { x, y, angle: this.ang[i], phase: this.ph[i], key: 'sp' + i });
          else drawSperm(e, { x, y, angle: this.ang[i], phase: this.ph[i], key: 'sp' + i, standing: 'animal' });
        }
      },

      /** a ripe sperm: wider bends, slower beat, one-sided (shape measured in a dish; the size of the bends is invented) */
      drawThrasher(e, o) {
        const h = e.hand, sc = e.view.scale;
        const lenPx = (SPERM_HEAD_L + SPERM_TAIL_L) * sc;
        if (lenPx < 14) { drawSperm(e, { ...o, standing: 'animal' }); return; }
        if (h.offscreen({ x0: o.x - 60, x1: o.x + 60, y0: o.y - 60, y1: o.y + 60 }, 10)) return;
        const ca = Math.cos(o.angle), sa = Math.sin(o.angle);
        const place = (u, v) => [o.x + ca * u - sa * v, o.y + sa * u + ca * v];
        const A = SPERM_AMP * 2.4, bias = 0.5 * A;
        const wave = (s) => {
          const en = 0.2 + 0.8 * Math.min(1, s / (SPERM_TAIL_L * 0.55));
          return A * en * Math.sin(TAU * (s / SPERM_WAVELENGTH - o.phase)) + bias * Math.pow(s / SPERM_TAIL_L, 1.5);
        };
        const tail = [];
        for (let s = 0; s <= SPERM_TAIL_L + 1e-6; s += SPERM_TAIL_L / 18) tail.push(place(-(SPERM_HEAD_L / 2 + s), wave(s)));
        h.stroke(tail, { key: o.key + '.t', standing: 'animal', tag: false, weight: 1.1 });
        const head = [];
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * TAU;
          head.push(place(Math.cos(a) * (SPERM_HEAD_L / 2), Math.sin(a) * (SPERM_HEAD_W / 2) * (1 + 0.12 * -Math.cos(a))));
        }
        h.contour(head, { key: o.key + '.h', standing: 'animal', wash: PALETTE.cream, washAlpha: 0.35, tag: false, weight: 1 });
      },

      // ---------------------------------------------------- words on paper
      drawLabels(e, aBody, aLocal) {
        const h = e.hand, v = e.view, sc = v.scale;
        const lab = (t, x, y, al, o = {}) => al > 0.05 && h.label(t, x, y, { alpha: al, key: 'lab' + t, ...o });
        if (aBody > 0.05) {
          lab('uterus', -36000, -52000, aBody, { size: 14, align: 'right' });
          lab('the cervix and its mucus', -14500, -10000, aBody, { size: 13, align: 'right' });
          lab('tube', 70000, -92000, aBody, { size: 14 });
          lab('tube', -70000, -92000, aBody, { size: 14, align: 'right' });
          lab('shapes drawn from imagination', -78000, 6000, aBody * 0.9, { size: 12 });
        }
      },

      freeBox(e) {
        return { top: e.free.y0, bottom: e.free.y1 };
      },

      drawScreen(g, e) {
        const h = e.hand;
        const fb = this.freeBox(e);
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        const T = (t, x, y, al, o = {}) => al > 0.03 && h.label(t, x, y, { scale: 1, alpha: al, key: 'sc' + t, size: 13, ...o });
        const fade = (a0, a1, b0, b1, x) => smoothstep(a0, a1, x) * (1 - smoothstep(b0, b1, x));
        const cx = e.width / 2;
        const line = (arr, x, y0, al, o = {}) => arr.forEach((t, i) => T(t, x, y0 + i * 17, al, o));
        const narrow = e.width < 520;
        // said beforehand, part two (when they have arrived)
        const a2 = fade(0.3, 2, 12, 16, this.waitWall) * (this.arrived ? 1 : 0);
        const two = narrow
          ? ['The next hours pass in the tube.', 'Watch on the sperm’s clock, where a', 'single beat shows, or on the tube’s,', 'where the hours pass. Switch any time.']
          : ['The next hours pass in the tube. Watch on the sperm’s clock, where a single', 'beat of a tail shows, or on the tube’s clock, where the hours pass. Switch any time.'];
        line(two, cx, fb.top + 26, a2 * 0.95, { align: 'center' });
        const a3 = fade(10, 13, 40, 60, this.waitWall) * (this.arrived ? 1 : 0);
        T('Look for the few whose tails beat differently.', cx, fb.top + 26 + (narrow ? 4 : 2) * 17 + 6, Math.max(a3, a2 * 0.0) * 0.95, { align: 'center' });
        // the caption for the whole scene
        const ac = smoothstep(16, 20, this.life);
        T(narrow ? 'She carries them; in the tube they wait, and change.' : 'The uterus carries them; in the tube they wait, and change.', cx, fb.bottom - 10, ac * 0.85, { align: 'center', size: 13 });
        // the dial: hours in the tube
        const ad = this.arrived ? smoothstep(0, 3, this.waitWall) : 0;
        if (ad > 0.03) this.drawDial(e, fb, ad);
        g.restore();
      },

      drawDial(e, fb, a) {
        const h = e.hand;
        const narrow = e.width < 520;
        // on a phone the dial goes to the lower right corner, out of the crowd; captions run right-aligned from the edge
        const cx = narrow ? e.width - 52 : e.width - 92, cy = narrow ? fb.bottom - 205 : fb.top + 50 + 38, R = 22;
        const cap = (t, y, o) => h.label(t, narrow ? e.width - 8 : cx, y, { scale: 1, align: narrow ? 'right' : 'center', ...o });
        const ring = [];
        for (let i = 0; i < 28; i++) ring.push([cx + Math.cos((i / 28) * TAU) * R, cy + Math.sin((i / 28) * TAU) * R]);
        h.contour(ring, { key: 'dial.ring', standing: 'invented', scale: 1, alpha: 0.8 * a, tag: false });
        const f = clamp(this.tw / 86400, 0, 1);
        if (f > 0.004) {
          const arc = [];
          const n = Math.max(3, Math.ceil(f * 28));
          for (let i = 0; i <= n; i++) { const th = -Math.PI / 2 + (i / n) * f * TAU; arc.push([cx + Math.cos(th) * (R - 7), cy + Math.sin(th) * (R - 7)]); }
          h.stroke(arc, { key: 'dial.sweep', standing: 'invented', scale: 1, alpha: a, tag: false, weight: 1.4 });
        }
        const tick = (hours, standing, key) => {
          const th = -Math.PI / 2 + (hours / 24) * TAU;
          h.stroke([[cx + Math.cos(th) * (R - 4), cy + Math.sin(th) * (R - 4)], [cx + Math.cos(th) * (R + 6), cy + Math.sin(th) * (R + 6)]], { key, standing, scale: 1, smooth: false, alpha: a, tag: false });
          return [cx + Math.cos(th) * (R + 12), cy + Math.sin(th) * (R + 12)];
        };
        const p7 = tick(7, 'animal', 'dial.t7');
        const p18 = tick(18, 'woman', 'dial.t18');
        h.label('7 h', p7[0], p7[1] + 4, { key: 'dial.l7', scale: 1, size: 11, alpha: a * 0.9 });
        h.label('18 h', p18[0], p18[1] + 4, { key: 'dial.l18', scale: 1, size: 11, alpha: a * 0.9, align: 'right' });
        cap('the tube’s hours', cy + R + 28, { key: 'dial.cap', size: 11, alpha: a * 0.9 });
        cap('7 h: textbook, no stated basis', cy + R + 41, { key: 'dial.n7', size: 10, alpha: a * 0.7 });
        cap('18 h: the count, 10 women', cy + R + 53, { key: 'dial.n18', size: 10, alpha: a * 0.7 });
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const v = e.view;
        const out = [];
        out.push({
          id: 'uterus', label: 'The uterus and its slow squeezes', standing: 'invented',
          shape: { type: 'poly', polys: [UTERUS] },
          what: 'The uterus, and the slow squeezes that run up its wall from the cervix.',
          setting: 'the rhythm: women, ultrasound; the shape and the look of a wave: invented',
          how: 'The inner muscle layer of the wall squeezes in slow waves all through the cycle; near ovulation they run mostly from the cervix towards the top, about 2.8 a minute late in the first half of the cycle (1.2, then 1.6, then 2.8 a minute; 36 women, 5 minutes of ultrasound each). Other groups count about 4 a minute per wave type, so no number is "the" number. How fast one wave runs and what it looks like has never been measured: the band is invented. The cavity is a slit and no source states its shape. Textbooks give the uterus as 7–8 cm long. The drawing shows this as one of her own movements; it is not a race.',
          source: 'corpus note 25 §3a; corpus note 12 §2.5',
        });
        out.push({
          id: 'tube', label: 'The tube', standing: 'invented',
          shape: { type: 'poly', polys: [tubePoly(1), tubePoly(-1)] },
          what: 'The tube, where the sperm wait.',
          setting: 'textbook sizes; the inside is invented',
          how: 'Textbooks give the tube as 10–12 cm long and about 1 cm wide. The path from the cervix to the end of the tube is about 10–20 cm (inferred). Nothing of the inside of a woman’s tube has been drawn from measurement: the folds, their height and number, the wall, the fluid and where the waiting happens are invented. In ten women a median of about 250 sperm lay in both tubes together some 18 hours after insemination; whether the human tube holds sperm in a reservoir, as in animals, is disputed.',
          source: 'corpus note 12 §2.6; corpus note 07 §3; corpus note 25 §4a',
        });
        out.push({
          id: 'mucus', label: 'The cervical canal and its mucus', standing: 'invented',
          shape: { type: 'poly', polys: [[[-2600, 0], [2600, 0], [2600, -30000], [-2600, -30000]]] },
          what: 'The canal of the cervix, with grooves along its wall and the mucus that fills it.',
          setting: 'tissue pictures (human; bull) and textbooks; the look at sperm scale is invented',
          how: 'From tissue pictures the canal has main grooves running in from the outer opening, with smaller grooves branching off; sperm line up along mucus threads (cited, from a review). Mid-cycle mucus is often over 96 % water (cited). Motile sperm have been recovered from the canal up to 5 days after insemination (cited, Gould 1984). Textbooks give a speed in the mucus of 2 to 3 mm an hour; in a dish, in a mucus-like fluid, the tail beats about 10 times a second (median, 119 sperm) with bends 17 micrometres long. The mucus is said to filter out poor swimmers; it is not drawn as rejection, and nobody is drawn dying. Canal length (2–3 cm) has no source.',
          source: 'corpus note 25 §4b; corpus note 12 §2.4, §2.11; corpus note 29 §2',
        });
        if (this.loosen() < 0.95) {
          out.push({
            id: 'gel', label: 'The semen, loosening', standing: 'invented',
            shape: { type: 'circle', x: 0, y: -S_START, r: 1700 },
            what: 'The gel the semen set into, loosening again.',
            setting: 'reviews and textbooks (cited, unchecked); the look is invented',
            how: 'Semen sets within about a minute into a loose gel, and loosens again within 15 minutes to an hour; the sources differ. Some of it flows back out, which is the rule rather than the exception: a median of 30 minutes (range 5–120) in 11 women. Here the loosening takes under a minute; how it looks is invented.',
            source: 'corpus note 25 §4b',
          });
        }
        const cp = pathAt(this.sc, 1);
        out.push({
          id: 'crowd', label: 'The crowd of sperm', standing: 'animal', standingWords: 'Inferred from particles in women; never seen for sperm',
          shape: { type: 'circle', x: cp[0], y: cp[1], r: 4500 },
          what: 'The crowd of sperm, carried by the squeezes of the wall.',
          setting: 'women, inert particles; no sperm have been followed',
          how: 'Nobody has followed sperm inside a woman’s uterus. Particles the size of sperm (5–40 micrometres), laid in the vagina, were already over the uterus and the tubes in the first picture, at one minute (28 women; one minute is the first picture, not a travel time). That sperm ride the same waves is the researchers’ inference. In the one count of sperm in women the two tubes held no different totals, so the crowd goes into both tubes here. About 1 in 100 is said to enter the cervix (one textbook, no source). The fastest arrivals reported in the far tube: 5 minutes (2 women, cited, unchecked); the peak 10–45 minutes. How many are drawn, how they spread, and which stay in the grooves, flow back out or go on are invented.',
          source: 'corpus note 25 §3a, §4b, §8, §10',
        });
        if (this.sc > S_OST) {
          const cq = pathAt(this.sc, -1);
          out.push({
            id: 'crowd-l', label: 'The crowd in the other tube', standing: 'animal', standingWords: 'Inferred from particles in women; never seen for sperm',
            shape: { type: 'circle', x: cq[0], y: cq[1], r: 4500 },
            what: 'The other half of the crowd, in the other tube.',
            setting: 'women, one count of sperm in both tubes; the picture is inferred',
            how: 'In ten women both tubes together held a median of 251 sperm about 18 hours after insemination, from about six million moving sperm put in (range 79–1386; recovery 25–61 %, not corrected). In that count the tube on the side of the ovulating ovary held a larger share in its ampulla, not more sperm in total. Which side is not drawn as favoured.',
            source: 'corpus note 25 §4, §4a, §8',
          });
        }
        if (v.span < 1500) {
          for (let i = 0; i < N_FEW; i++) {
            const ripe = this.rip[i] > 0.5;
            const x = this.px[i], y = this.py[i];
            out.push(ripe ? {
              id: 'sperm' + i, label: 'A sperm with a thrashing tail', standing: 'animal', standingWords: 'Measured in a dish; never seen in a living tube',
              shape: { type: 'circle', x, y, r: 40 },
              what: 'A ripe sperm: its tail beats slower and wider, and after each thrash it turns to a new heading.',
              setting: 'human sperm in a dish; one woman’s tube fluid (1 woman, 4 sperm)',
              how: 'In a dish, ripe sperm beat slower and wider and turn to a new heading after each thrash (median 11.7 beats a second against 17.9 before, 34 sperm, drug-induced, at 21 °C). Three of four sperm seen in one woman’s tube fluid did this. In a dish only 2–14 % of sperm are ripe at any moment, each for 50–240 minutes (one 1995 study). Arriving first earns nothing. The faint dotted ring that marks it here is invented: no visible sign of ripeness exists. The size of the bends is invented.',
              source: 'corpus note 29 §2; corpus note 19 §3a, §3c; corpus note 25 §4a',
            } : {
              id: 'sperm' + i, label: 'A sperm', standing: 'animal', standingWords: 'Textbook sizes; never seen in a woman',
              shape: { type: 'circle', x, y, r: 40 },
              what: 'One sperm: head 4–5 micrometres long, tail about 50.',
              setting: 'textbook sizes; the beat is from human sperm in a dish',
              how: 'Head 4–5 micrometres long and 2–3 wide, tail about 50 (textbook; no measured shape). In a dish, in water-like fluid the tail beats about 19 times a second (median, 205 sperm) with bends 31 micrometres long; in a mucus-like fluid 10 times a second with 17. 19 a second cannot be followed, so on screen it beats at most about 4 a second; on the clock "A tail’s beat" it beats 1.9 a second, the true beat slowed ten times. Nobody has seen a sperm inside a woman’s tract; its path and heading here are invented. Drag it: it comes back, because the body, not the finger, moves it.',
              source: 'corpus note 12 §2.11; corpus note 29 §2',
            });
          }
        }
        return out;
      },

      // for the layer of voices: the start of the way, the way up, the waiting in the tube
      voiceMoment() { return this.arrived ? 'waiting' : this.J < 0.04 ? 'start' : 'way'; },

      state() { return grab(this, ['wt', 'tw', 'waitWall']); },
      restore(s, e) {
        put(this, s, { wt: [0, 1e9], tw: [0, 1e9], waitWall: [0, 1e9] });
        // the sperm that have set off up the tube: as far as the clock has let them go since they could
        const rate = Math.max(e.clock.rate, 1e-9), rw = Math.min(rate, 1);
        for (let i = 0; i < S.length; i++) if (S[i].L != null) this.leave[i] = this.tw > S[i].L ? ((this.tw - S[i].L) / rate) * rw : 0;
        this.pull.forEach((p) => { p[0] = 0; p[1] = 0; });
        this.drag = null;
        this.carry();
        this.place();
      },

      describe(e) {
        const r = e.view.rungIndex;
        const speed = e.clock.rate !== 1 ? ` The clock is set to ${e.clock.label.toLowerCase()}: ${e.clock.sentence.toLowerCase()}` : '';
        let a;
        if (!this.arrived) {
          a = [
            'Her uterus and both tubes, drawn from imagination. A slow darker band runs up the wall from the cervix, the squeeze of the wall, about every 21 seconds. A fine speckle of sperm lies at the cervix and rides the squeeze upward.',
            'The mouth of the cervix from inside. The semen has set and is loosening; grooves and threads of mucus run along the canal. Many sperm, drawn in pencil, drift in it, and each squeeze carries the whole crowd on, up the canal. Some stay near the walls and some flow back out. Your drag pulls a few and they come back.',
            'A few sperm close up, each with a tail beating in a wave. A squeeze of the wall carries them all along together while specks of the fluid streak past. A drag pulls the nearest few a short way and they return to their heading.',
          ][r];
        } else {
          a = [
            'Her uterus and both tubes, drawn from imagination. The crowd has been carried into both tubes and waits there, a faint speckle in each. A small dial shows the hours in the tube, with a mark at 7 hours and one at 18.',
            'Inside the tube: pale folds in dotted pencil, drawn from imagination, and a few hundred sperm lingering, some near the wall, none held. A few have a faint dotted ring and a wide, slow, thrashing tail; a different few at each moment.',
            'A few sperm close up, waiting in the tube. Most beat evenly; one or two have a ring around them and a wider, slower beat, and turn to a new heading after each thrash. Hold one to see how we know.',
          ][r];
        }
        return a + speed;
      },

      done(e) {
        return (this.arrived && this.waitWall >= 30) || e.t >= 100;
      },
    };
    inst.carry();
    inst.place();
    return inst;
  },
};
