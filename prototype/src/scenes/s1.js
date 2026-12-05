// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S1 - The parents' meeting (sheet beats 1-2). A mid-sagittal section of two
// bodies as the one MRI study of intercourse showed it, drawn as an anatomy
// plate: organs and bones as cut shapes, no faces, no skin line. The woman lies
// on her back, head to the left; the man is above her, head to the left.
//
// World units are MILLIMETRES (real size). The body rung shows 340 mm across the
// shorter side of the free area; the drawn penis is 220 mm, as the MRI sheet says.
//
// What is measured (standing "woman", the ink line) and what is not:
//   penis: boomerang, root = one third of the length, outer part ~120 deg to the root,
//     length root + body about 22 cm, near-parallel to the woman's spine
//       (MRI, missionary position, 13 experiments, 8 couples, 3 single women; abstract)
//       sheet beat 1; note 07 s2a (Schultz 1999). Drawn: ONLY the thin ink axis.
//   glans in the anterior fornix at full penetration (3 of 4 experiments)   sheet beat 1
//   uterus raised 2.4 cm during intromission                                sheet beat 1
//   anterior vaginal wall lengthens about 1 cm                              sheet beat 1 (card only)
//   ejaculation: not imaged (Schultz 1999 imaged arousal and penetration only) -> white, "unseen"
//   semen near the mouth of the cervix: a review citing a 1962 paper, unchecked  note 25 s4b
//   gel within about a minute; loosens 15 min to 1 h; some flows back           sheet beat 2
// Everything else (every outline, the vagina, cervix, bladder, bones, the pool,
// the gel's look, the flowback's drawing, the tempo) is INVENTED and drawn dotted.
// Atlases and reference organ sets are not traced (SAFETY-AND-ETHICS s6).

// Added from Grossinger 2000 via corpus note 41: one lineage story, fact.1.intimacy-of-cells (his reading, quoted).

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng } from '../draw/rng.js';

// ---- the clocks ----------------------------------------------------------
const T_RISE0 = 0.5, T_RISE1 = 38; // body time (s): the uterus rises (tempo invented)
const T_VEIL0 = 38, T_VEIL1 = 41.5, T_VEIL2 = 44, T_VEIL3 = 48; // the white moment (invented length)
const T_RELEASE = 43; // body time at which the pool appears
const GEL_SET = 60; // s, "within about a minute" (cited)
const LOOSE0 = 900, LOOSE1 = 3600; // s: 15 min .. 1 h (sources 15-30 min and 1/2-1 h)
const RISE_MM = 24; // 2.4 cm (measured)
const L_PENIS = 220, ROOT = L_PENIS / 3, BODY = L_PENIS - ROOT; // 22 cm, a third is root

// ---- geometry (mm; x to the feet, y to the back; invented except as noted) ---
const D = [-0.93, 0.37]; // direction of the outer part, near-parallel to her spine
const NUP = [-0.37, -0.93]; // normal, pointing to her front (up the page)
// the bend, the glans tip and the root's end. Outer part = BODY mm; root = ROOT mm at 120 deg.
const B = [57, -36];
const G = [B[0] + D[0] * BODY, B[1] + D[1] * BODY];
const rot = (v, deg) => { const a = (deg * Math.PI) / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]; };
const U_ROOT = rot(D, 120); // 120 deg between the root (B->A) and the outer part (B->G)
const A = [B[0] + U_ROOT[0] * ROOT, B[1] + U_ROOT[1] * ROOT];
const R_PEN = 15, R_ROOT = 17;
const K = [G[0] - D[0] * R_PEN, G[1] - D[1] * R_PEN]; // glans cap centre
const C = (s) => [B[0] + D[0] * s, B[1] + D[1] * s]; // centre line of the outer part
const wall = (s, k) => { const c = C(s); return [c[0] + NUP[0] * k, c[1] + NUP[1] * k]; };

const lerp = (a, b, t) => a + (b - a) * t;
const pointInPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/** Closed outline round a polyline: mitred sides, round ends. */
function band(pts, hw0, hw1 = hw0) {
  const n = pts.length, L = [], R = [];
  const cum = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = cum[n - 1];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const m = Math.hypot(tx, ty); tx /= m; ty /= m;
    let k = 1;
    if (i > 0 && i < n - 1) {
      const p = pts[i - 1], q = pts[i + 1];
      const t1 = [pts[i][0] - p[0], pts[i][1] - p[1]], t2 = [q[0] - pts[i][0], q[1] - pts[i][1]];
      const m1 = Math.hypot(...t1), m2 = Math.hypot(...t2);
      const c = (t1[0] * t2[0] + t1[1] * t2[1]) / (m1 * m2);
      k = 1 / Math.max(0.5, Math.sqrt((1 + c) / 2));
    }
    const hw = lerp(hw0, hw1, cum[i] / tot) * k;
    L.push([pts[i][0] - ty * hw, pts[i][1] + tx * hw]);
    R.push([pts[i][0] + ty * hw, pts[i][1] - tx * hw]);
  }
  const cap = (c, dir, hw) => {
    const out = [], a0 = Math.atan2(dir[1], dir[0]);
    for (let j = 1; j < 6; j++) { const a = a0 + Math.PI / 2 - (j / 6) * Math.PI; out.push([c[0] + Math.cos(a) * hw, c[1] + Math.sin(a) * hw]); }
    return out;
  };
  const dEnd = [pts[n - 1][0] - pts[n - 2][0], pts[n - 1][1] - pts[n - 2][1]];
  const dBeg = [pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]];
  return [...L, ...cap(pts[n - 1], dEnd, hw1), ...R.reverse(), ...cap(pts[0], dBeg, hw0)];
}

const arc = (c, r, a0, a1, n) => {
  const o = [];
  for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); o.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); }
  return o;
};

// shifts: the part of the picture that the uterus carries with it
const SHIFT = [RISE_MM, 6]; // rest = final + SHIFT (x to the feet = lower), pure drawing choice
const mv = (pts, w, r) => pts.map(([x, y]) => [x + SHIFT[0] * (1 - r) * w, y + SHIFT[1] * (1 - r) * w]);

// ---- fixed, resting shapes (mm) -------------------------------------------
const PEN_AXIS = [A, B, G];
const PEN_OUT = band([A, B, [G[0] + D[0] * -R_PEN, G[1] + D[1] * -R_PEN]], R_ROOT, R_PEN);
const GLANS = arc(K, R_PEN + 1, 0, 6.2832, 12); // not drawn; kept for the card

// woman
const SYMPH = band([[-2, -74], [-12, -52]], 7);
const BLADDER = [[-60, -52], [-52, -68], [-32, -72], [-16, -60], [-14, -44], [-30, -34], [-52, -38]];
const URETHRA = [[-28, -36], [-14, -33], [-2, -30]];
const SACRUM = band([[-205, 78], [-170, 112], [-110, 130], [-50, 122], [-14, 106]], 9, 6);
const RECTUM_TOP = [[-150, 96], [-100, 92], [-60, 90], [-30, 82], [-8, 66]];
const RECTUM = band([[-170, 108], [-120, 108], [-70, 104], [-34, 98], [-12, 74]], 12, 8);

// man
const M_SYMPH = band([[100, -42], [104, -80]], 8);
const M_BLADDER = [[14, -190], [24, -208], [52, -206], [72, -186], [66, -160], [40, -150], [20, -166]];
const M_PROSTATE = [[60, -138], [72, -146], [84, -134], [80, -118], [66, -114]];
const M_SACRUM = band([[128, -150], [108, -196], [70, -236], [10, -256]], 8, 11);
const M_URETHRA = [[52, -160], [66, -132], A];

// vault polygons depend on the rise
function vagina(r) {
  const up = [wall(58, 18), wall(86, 18), wall(110, 18)];
  const tip = arc(K, 19, -2.0, -3.5, 5); // round the front of the glans (a pocket of the front fornix)
  const roof = [[-96, -5], w([-112, -7], 1), w([-128, -2], 1), w([-137, 22], 1), w([-135, 50], 1), w([-118, 72], 1), w([-92, 80], 1), w([-66, 78], 0.8), w([-46, 68], 0.4)];
  function w(p, k) { return [p[0] + SHIFT[0] * (1 - r) * k, p[1] + SHIFT[1] * (1 - r) * k]; }
  const lo = [wall(70, -18), wall(40, -18)];
  return [...up, ...tip.slice(0, 3), ...roof, ...lo].map((p) => p);
}
const CERV_AX = (r) => mv([[-112, 10], [-103, 28], [-93, 46]], 1, r);
const cervix = (r) => band(CERV_AX(r), 15, 12);
const UTERUS = (r) => mv([[-126, 6], [-146, -8], [-166, -30], [-176, -58], [-164, -84], [-136, -90], [-112, -76], [-104, -50], [-104, -22], [-108, 4]], 1, r);

// the pool of semen on the posterior fornix, near the mouth of the cervix (posterior, final position)
const OS = [-93, 52]; // the cervix's mouth, final
const POOL_C = [-82, 71];

const EDGES = [
  [[-290, -112], [-210, -120], [-130, -118], [-60, -104], [-22, -92], [-10, -84]],
  [[-290, 158], [-200, 160], [-100, 165], [-20, 150], [30, 110], [40, 70], [26, 24], [10, 6]],
  [[-290, -196], [-200, -150], [-120, -122], [-50, -110], [0, -96], [30, -70], [46, -46]],
  [[74, -30], [100, -38], [130, -70], [150, -150], [165, -260]],
];
const BODY_W = [[-290, -112], [-210, -120], [-130, -118], [-60, -104], [-22, -92], [-10, -84], [12, 2], [26, 24], [40, 70], [30, 110], [-20, 150], [-100, 165], [-200, 160], [-290, 158]];
const BODY_M = [[-290, -196], [-200, -150], [-120, -122], [-50, -110], [0, -96], [30, -70], [46, -46], [57, -36], [74, -30], [100, -38], [130, -70], [150, -150], [165, -300], [-290, -300]];

const FLOW = [[-56, 68], [-42, 54], [-28, 40], [-14, 24], [-4, 12]]; // flowback path along the floor (invented)

export default {
  id: 's1',
  title: "The parents' meeting",
  blurb: 'Two bodies in section; the gel at the mouth of the cervix.',
  built: true,
  hint: "The parents' bodies in section, drawn as an anatomy plate. You can leave at any moment.",
  thresholdText: 'The gel lies at the mouth of the cervix. Go inside, to the cervix.',

  clocks: [
    { id: 'real', label: 'As it happens', rate: 1, sentence: 'One second here is one second there. The gel sets within about a minute.' },
    { id: 'gel', label: 'The gel loosens', rate: 60, sentence: 'One second here is about a minute there (after the white moment). A quarter of an hour is a quarter of a minute.' },
    { id: 'hours', label: 'The hours', rate: 120, sentence: 'One second here is about two minutes there (after the white moment). An hour is half a minute.' },
  ],
  defaultClock: 'real',

  rungs: [
    { id: 'bodies', label: 'The two bodies', x: -34, y: -70, span: 380, spanUm: 380000 },
    { id: 'vault', label: 'The vault, at the cervix', x: -96, y: 44, span: 84, spanUm: null },
  ],
  defaultRung: 0,

  factoids: [
    { id: 'fact.1.mri-shape', at: 14 },
    { id: 'fact.1.gel-not-plug', at: 70 },
    { id: 'fact.1.intimacy-of-cells', at: 130 },
  ],

  hard: ['hard.con.violence', 'hard.con.substances', 'hard.con.unwanted'],

  invented: [
    'every outline except the thin ink line of the penis: pelvis, bones, bladder, urethra, vagina, cervix, uterus (no shape dataset of the vagina or cervix exists; atlases are not traced)',
    "the width of the penis and the look of its outline; the bodies' posture beyond the one imaged position",
    'that nothing moves but the uterus (no thrusting is drawn); where the man lies; that there is no skin line',
    'the tempo of the rise (36 s) and the length of the white moment (about 6 s)',
    'the pool of semen: its place on the floor of the vault, its size and shape, the second it appears',
    "the gel's look: its web, how it loosens (strands first), and its edge; the flowback's drawing and speed",
    "the texture standing for sperm leaving the gel: drawn far larger than a real sperm, with no direction",
    'the speeds of the two faster clocks and the pause the bodies keep at the faster clocks',
    'colour of every tissue and of the semen; the camera; the two rungs; the second at which the threshold appears (about 25 s after the gel has set)',
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 17 + 5);
    // the pool outline: a lumpy oval, fixed
    const pool = [];
    const ph = [rng() * 6.28, rng() * 6.28, rng() * 6.28];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.2832;
      pool.push({ a, f: 1 + 0.16 * Math.sin(a * 2 + ph[0]) + 0.1 * Math.sin(a * 3 + ph[1]) + 0.04 * (rng() - 0.5) });
    }
    // strands of the gel, each with the moment it gives way
    const strands = [];
    for (let i = 0; i < 30; i++) {
      const a0 = rng() * 6.28, a1 = a0 + 1.4 + rng() * 2.6, r0 = 0.25 + rng() * 0.75, r1 = 0.25 + rng() * 0.75;
      strands.push({ a0, a1, r0, r1, bend: (rng() - 0.5) * 0.6, tau: 0.08 + rng() * 0.82 });
    }
    // flecks standing for sperm (texture; invented)
    const flecks = [];
    for (let i = 0; i < 90; i++) flecks.push({ a: rng() * 6.28, r: Math.sqrt(rng()), ang: rng() * 6.28, ph: rng() * 6.28, tau: 0.1 + rng() * 0.8 });

    return {
      bodyT: 0, // seconds on the bodies' own time
      T: 0, // seconds since release (the gel's clock)
      life: 0,
      pool, strands, flecks,

      update(dt, e) {
        this.life += dt;
        // the bodies keep real time even when the clock runs fast; the gel's clock starts at release
        const rb = Math.min(e.clock.rate, 1), prev = this.bodyT;
        this.bodyT += dt * rb;
        if (this.bodyT > T_RELEASE) {
          const wall = prev >= T_RELEASE ? dt : (this.bodyT - T_RELEASE) / rb; // wall seconds after release
          this.T += wall * e.clock.rate;
        }
      },

      rise() { return smoothstep(T_RISE0, T_RISE1, this.bodyT); },
      veil() { return smoothstep(T_VEIL0, T_VEIL1, this.bodyT) * (1 - smoothstep(T_VEIL2, T_VEIL3, this.bodyT)); },
      set() { return smoothstep(0, GEL_SET, this.T); },
      loose() { return smoothstep(LOOSE0, LOOSE1, this.T); },

      poolPoly(rx, ry, cx, cy) {
        return this.pool.map((p) => [cx + Math.cos(p.a) * rx * p.f, cy + Math.sin(p.a) * ry * p.f]);
      },
      poolGeom() {
        const s = this.set(), l = this.loose();
        const grow = smoothstep(0, 5, this.T) * 0.7 + 0.3 * s + 0.35 * l;
        return { cx: POOL_C[0] + 6 * l, cy: POOL_C[1] - 1.5 * grow, rx: 9 + 12 * grow, ry: 3.5 + 3.6 * grow };
      },

      // -------------------------------------------------------------- draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const r = this.rise();
        const far = smoothstep(90, 200, v.span); // 1 at the body rung
        const near = 1 - far;
        const bodyOn = this.bodyT > 0 || true;
        void bodyOn;

        // ---------- the two bodies' cut edges: faint wash, open dotted lines (no skin drawn) ----------
        h.wash(BODY_W, { key: 'tissue-w', color: PALETTE.blush, washAlpha: 0.13, layers: 2, edge: false });
        h.wash(BODY_M, { key: 'tissue-m', color: PALETTE.apricot, washAlpha: 0.13, layers: 2, edge: false });
        EDGES.forEach((pts, i) => h.stroke(pts, { key: 'edge' + i, standing: 'invented', alpha: 0.55, weight: 0.9 }));

        // ---------- the woman ----------
        const vag = vagina(r);
        h.wash(vag, { key: 'vag-w', color: PALETTE.rose, washAlpha: 0.2, layers: 2, edge: false });
        h.contour(vag, { key: 'vag', standing: 'invented', tag: false, alpha: 0.9 });
        h.contour(UTERUS(r), { key: 'ut', standing: 'invented', tag: false, wash: PALETTE.rose, washAlpha: 0.3 });
        h.contour(BLADDER, { key: 'bl', standing: 'invented', tag: false, wash: PALETTE.mist, washAlpha: 0.3 });
        h.stroke(URETHRA, { key: 'ur', standing: 'invented', alpha: 0.7 });
        h.contour(RECTUM, { key: 'rec', standing: 'invented', tag: false, wash: PALETTE.sage, washAlpha: 0.2, alpha: 0.7 });
        h.contour(SYMPH, { key: 'sy', standing: 'invented', tag: false, wash: PALETTE.cream, washAlpha: 0.5 });
        h.contour(SACRUM, { key: 'sa', standing: 'invented', tag: false, wash: PALETTE.cream, washAlpha: 0.5 });
        // the cervix
        const cx = cervix(r);
        h.contour(cx, { key: 'cx', standing: 'invented', tag: false, wash: PALETTE.clay, washAlpha: 0.28 });
        const ax = CERV_AX(r);
        h.stroke([ax[0], ax[1], ax[2]], { key: 'canal', standing: 'invented', alpha: 0.55, weight: 0.8 });
        h.blob(ax[2][0] + 0.8, ax[2][1] + 3, 3.4, 1.8, { key: 'os', standing: 'invented', tag: false, wash: PALETTE.brick, washAlpha: 0.5 });

        // ---------- the man ----------
        h.contour(M_BLADDER, { key: 'mbl', standing: 'invented', tag: false, wash: PALETTE.mist, washAlpha: 0.3 });
        h.contour(M_PROSTATE, { key: 'mpr', standing: 'invented', tag: false, wash: PALETTE.clay, washAlpha: 0.25 });
        h.contour(M_SYMPH, { key: 'msy', standing: 'invented', tag: false, wash: PALETTE.cream, washAlpha: 0.5 });
        h.contour(M_SACRUM, { key: 'msa', standing: 'invented', tag: false, wash: PALETTE.cream, washAlpha: 0.5 });
        h.stroke(M_URETHRA, { key: 'mur', standing: 'invented', alpha: 0.6 });

        // ---------- the penis: outline invented, axis measured ----------
        h.contour(PEN_OUT, { key: 'pen', standing: 'invented', tag: false, wash: PALETTE.apricot, washAlpha: 0.3 });
        h.stroke(PEN_AXIS, { key: 'axis', standing: 'woman', smooth: false, weight: 1.2 });

        // ---------- the pool and the gel (invented) ----------
        this.drawPool(g, e, near);

        // ---------- the 2.4 cm: ink bracket above the uterus ----------
        if (far > 0.05) this.drawRise(g, e, r, far);

        // ---------- words ----------
        this.drawWords(g, e, r, far, near);

        // ---------- the white moment ----------
        const vl = this.veil();
        if (vl > 0.01) {
          const w = 5000;
          g.save();
          g.globalAlpha = vl * 0.96;
          g.fillStyle = PALETTE.paper;
          g.fillRect(v.x - w, v.y - w, 2 * w, 2 * w);
          g.restore();
          if (vl > 0.25) {
            h.blob(-84, 24, far > 0.5 ? 46 : 12, far > 0.5 ? 34 : 9, { key: 'white', standing: 'unseen', tag: 'nobody has seen this moment', tagSide: 'bottom', alpha: Math.min(1, vl * 1.2), irregular: 0.1 });
          }
        }
      },

      drawPool(g, e, near) {
        if (this.T <= 0) return;
        const h = e.hand, sc = e.view.scale;
        const s = this.set(), l = this.loose();
        const pg = this.poolGeom();
        const poly = this.poolPoly(pg.rx, pg.ry, pg.cx, pg.cy);
        const arrive = smoothstep(0, 4, this.T);
        // the semen: cream wash; it thins as the gel loosens
        h.wash(poly, { key: 'pool-w', color: PALETTE.cream, washAlpha: (0.5 * arrive) * (1 - 0.45 * l), layers: 3, edge: false });
        h.contour(poly, { key: 'pool', standing: 'invented', tag: false, alpha: arrive * (1 - 0.6 * l) });
        // the web of the gel (appears as it sets, gives way strand by strand)
        const px = 1 / sc;
        g.save();
        g.strokeStyle = PALETTE.graphite;
        g.lineCap = 'round';
        for (const st of this.strands) {
          const a = s * (l < st.tau ? 1 : Math.max(0, 1 - (l - st.tau) * 9)) * 0.7;
          if (a < 0.02) continue;
          const x0 = pg.cx + Math.cos(st.a0) * pg.rx * st.r0, y0 = pg.cy + Math.sin(st.a0) * pg.ry * st.r0;
          const x1 = pg.cx + Math.cos(st.a1) * pg.rx * st.r1, y1 = pg.cy + Math.sin(st.a1) * pg.ry * st.r1;
          const mx = (x0 + x1) / 2 + (y1 - y0) * st.bend, my = (y0 + y1) / 2 - (x1 - x0) * st.bend;
          g.globalAlpha = a;
          g.lineWidth = 1.1 * px;
          g.setLineDash([2.6 * px, 2.4 * px]);
          g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke();
        }
        g.restore();
        // the texture standing for sperm, once the gel gives way (invented, no direction)
        const sp = smoothstep(0.08, 0.5, l);
        if (sp > 0.02) {
          g.save();
          g.strokeStyle = PALETTE.graphite;
          g.lineCap = 'round';
          const spread = 1 + 0.5 * l;
          for (const f of this.flecks) {
            if (l < f.tau * 0.6) continue;
            const wob = 0.6 * Math.sin(this.life * 0.6 + f.ph);
            const x = pg.cx + Math.cos(f.a) * pg.rx * f.r * spread + wob * 0.6, y = pg.cy + Math.sin(f.a) * pg.ry * f.r * spread + wob * 0.3;
            const len = 0.75;
            const an = f.ang + 0.5 * Math.sin(this.life * 0.5 + f.ph);
            g.globalAlpha = sp * 0.75;
            g.lineWidth = 0.9 * px;
            g.setLineDash([]);
            g.beginPath();
            g.moveTo(x, y);
            g.quadraticCurveTo(x + Math.cos(an) * len * 0.5 + Math.sin(an) * 0.2, y + Math.sin(an) * len * 0.5 - Math.cos(an) * 0.2, x + Math.cos(an) * len, y + Math.sin(an) * len);
            g.stroke();
          }
          g.restore();
        }
        // some flows back: a few drops along the floor towards the opening (invented)
        const fb = smoothstep(1200, 3300, this.T);
        if (fb > 0.01) {
          g.save();
          g.fillStyle = PALETTE.cream;
          g.strokeStyle = PALETTE.graphite;
          for (let i = 0; i < 5; i++) {
            const t = Math.min(1, Math.max(0, fb * 1.3 - i * 0.12));
            if (t <= 0) continue;
            const k = t * (FLOW.length - 1), j = Math.min(FLOW.length - 2, Math.floor(k)), f = k - j;
            const x = lerp(FLOW[j][0], FLOW[j + 1][0], f) - i * 1.2, y = lerp(FLOW[j][1], FLOW[j + 1][1], f) + (i % 2) * 1.2;
            g.globalAlpha = 0.8 * (1 - 0.5 * t * 0);
            g.setLineDash([2 * px, 2 * px]);
            g.lineWidth = px;
            g.beginPath(); g.ellipse(x, y, 2.4, 1.6, 0.4, 0, 6.2832); g.fill(); g.stroke();
          }
          g.restore();
        }
      },

      drawRise(g, e, r, far) {
        const h = e.hand, sc = e.view.scale;
        // the uterus's top edge at rest and now: the bracket measures the measured 2.4 cm
        const y = -98;
        const xr = -176 + RISE_MM + SHIFT[0] * 0; // rest top x (final top -176 + 24)
        const xn = -176 + SHIFT[0] * (1 - r) * 1;
        const a = Math.min(xr, xn), b = Math.max(xr, xn);
        // the bracket is shown only once the rise is over, with its number: never a bare bracket
        const ba = far * smoothstep(0.88, 1, r);
        if (ba < 0.02) return;
        h.stroke([[-176 + RISE_MM, y], [-176 + RISE_MM, y + 7]], { key: 'br0', standing: 'woman', smooth: false, alpha: ba, weight: 1.2 });
        h.stroke([[xn, y], [xn, y + 7]], { key: 'br1', standing: 'woman', smooth: false, alpha: ba, weight: 1.2 });
        h.stroke([[a, y + 3], [b, y + 3]], { key: 'br2', standing: 'woman', smooth: false, alpha: ba, weight: 1.2 });
        h.label('2.4 cm', (a + b) / 2, y - 6 / Math.max(sc, 1e-3), { key: 'l24', size: 13, align: 'center', alpha: ba });
      },

      drawWords(g, e, r, far, near) {
        const h = e.hand, sc = Math.max(e.view.scale, 1e-3), v = e.view;
        const lab = (t, x, y, a, o = {}) => a > 0.04 && h.label(t, x, y, { key: 'w' + t, size: 13, alpha: a, ...o });
        // body rung
        lab('uterus', -150, -104 + 0, far * 0, { align: 'center' });
        lab('uterus', -142, -52, far * (1 - r * 0.0), { align: 'center' });
        lab('bladder', -38, -56, far, { align: 'center' });
        lab('vagina', -26, 52, far, { align: 'center' });
        lab('cervix', -128, 66, far, { align: 'right' });
        lab('penis', 14, -14, far * 0, { align: 'left' });
        if (e.width < 600) {
          lab('about 22 cm,', 56, -84, far, { align: 'right', size: 11 });
          lab('a third is root', 56, -72, far, { align: 'right', size: 11 });
        } else {
          lab('about 22 cm in all,', 46, -74, far, { align: 'right', size: 12 });
          lab('a third of it root', 46, -61, far, { align: 'right', size: 12 });
        }
        lab('about 120°', 74, -22, far, { align: 'left', size: 12 });
        lab('the woman', -172, 40, far * 0.9, { align: 'center', size: 14 });
        lab('the man', 40, -228, far * 0.9, { align: 'center', size: 14 });
        lab('sacrum', -108, 150, far * 0.8, { align: 'center', size: 12 });
        lab('pubic bone', -22, -80, far * 0.8, { align: 'right', size: 12 });
        lab('measured by MRI in one position', 150, -52, far * smoothstep(8, 14, this.bodyT) * 0, { align: 'left', size: 12 });
        // vault rung
        lab('mouth of the cervix', OS[0] - 16, OS[1] + 6, near * 0.9, { align: 'right', size: 14 });
        lab('floor of the vault', -50, 84, near * 0.8, { align: 'center', size: 12 });
        if (this.T > 0) {
          const pg = this.poolGeom();
          const ph = this.T < GEL_SET ? 'the semen' : this.loose() < 0.1 ? 'the gel' : this.loose() < 0.9 ? 'the gel, loosening' : 'loosened';
          lab(ph, pg.cx, pg.cy + pg.ry * 1.2 + 11 / sc, near * 0.9, { align: 'center', size: 14 });
          lab('sperm drawn as texture only', pg.cx, pg.cy + pg.ry * 1.2 + 26 / sc, near * smoothstep(0.1, 0.4, this.loose()) * 0.8, { align: 'center', size: 11 });
        }
        // a caption on the page, bottom, fades with the picture
        const by = v.y + (e.height / 2 - 92) / sc;
        const cap = this.bodyT < T_VEIL0 ? 'The uterus rises a little.' : this.veil() > 0.2 ? '' : this.T < GEL_SET ? 'The semen sets.' : this.loose() < 0.1 ? 'The gel, within about a minute of the semen.' : this.loose() > 0.97 ? 'The gel has loosened.' : 'The gel slowly loosens.';
        if (cap) lab(cap, v.x + (e.width / 2 - 36) / sc, by, 0.85, { align: 'right', size: 15, key: 'cap' + cap });
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const r = this.rise();
        const els = [];
        const thin = (pts, k) => band(pts, k);
        const pg = this.poolGeom();
        if (this.veil() > 0.25) {
          els.push({
            id: 'white', label: 'The moment of release', standing: 'unseen',
            shape: { type: 'circle', x: -84, y: 24, r: 46 },
            what: 'The picture goes white. This is where the semen is released.',
            setting: 'nobody has imaged it',
            how: 'The one MRI study of intercourse (Schultz 1999) imaged arousal and penetration only, and did not image ejaculation. No source gives the number or interval of spurts, the volume of each, or where exactly the semen lands.',
            source: 'corpus note 07 §2a, §5 item 11; corpus note 12 §2.2, §5 item 1',
          });
          return els;
        }
        els.push(
          {
            id: 'bodies', label: 'The two bodies, as a drawing', standing: 'invented',
            shape: { type: 'poly', polys: [[[-240, -20], [-120, -120], [30, -110], [80, -30], [60, 60], [20, 140], [-120, 160], [-240, 110]], [[-70, -260], [90, -270], [150, -200], [130, -90], [112, -30], [80, -40], [40, -90], [-60, -110]]] },
            what: 'The woman lies on her back, the man above her, both seen from the side in a cut down the middle.',
            setting: 'a drawing; one position, the one the MRI study imaged',
            how: 'Only the penis and the uterus come from measurement. The pelvis, bladder, bowel, vagina and cervix are drawn from imagination: no shape of the living vagina or cervix exists in any dataset we found, and anatomical atlases are not traced. The posture beyond the one imaged position, and the lack of any movement, are our choice. No skin line is drawn on purpose.',
            source: 'corpus note 07 §2a',
          },
          {
            id: 'vagina', label: 'The vagina', standing: 'invented',
            shape: { type: 'poly', pts: vagina(r) },
            what: 'The vagina in cross-section, widening at the top.',
            setting: 'no shape measured',
            how: 'In the MRI study the front wall of the vagina lengthened by about 1 cm in arousal. Its shape is not given anywhere; this one is made up, with no tracing. The vagina is acid before semen arrives (about pH 4.3, a textbook figure) and is buffered within seconds (one fertile couple, cited, unchecked).',
            source: 'corpus note 07 §2a; corpus note 25 §4b; corpus note 12 §2.3',
          },
          {
            id: 'cervix', label: 'The cervix', standing: 'invented',
            shape: { type: 'poly', pts: cervix(r) },
            what: 'The neck of the womb, with its canal and its mouth, where the vagina ends.',
            setting: 'no shape measured',
            how: 'The shape and size of the cervix and the canal are made up. Textbooks say the canal is 2–3 cm, not sourced here. The mouth of the cervix is the next place the story goes.',
            source: 'corpus note 07 §2a',
          },
          {
            id: 'uterus', label: 'The uterus, raised', standing: 'woman', standingWords: 'The rise: measured by MRI',
            shape: { type: 'poly', pts: UTERUS(r) },
            what: 'The womb. During penetration it rises by 2.4 cm, which is what the bracket above it measures.',
            setting: 'MRI during intercourse, one position (missionary); abstract read only',
            how: 'Measured in 13 experiments with 8 couples and 3 single women: the uterus rose 2.4 cm during intromission. Its outline here is made up (the resting womb is textbook 7–8 cm long, 2–3 cm thick); only the 2.4 cm is measured. The speed of the rise is also ours: it is drawn in about half a minute.',
            source: 'corpus note 07 §2a; corpus note 12 §2.5',
          },
          {
            id: 'bladder', label: 'The bladder, bones and bowel', standing: 'invented',
            shape: { type: 'poly', polys: [BLADDER, SYMPH, SACRUM, RECTUM, M_BLADDER, M_PROSTATE, M_SYMPH, M_SACRUM] },
            what: 'Bladder, pubic bone, sacrum and bowel of each body, as quiet shapes.',
            setting: 'drawn from imagination; not traced from any atlas',
            how: 'Reference sets of organs exist, but the female ones come from a 59-year-old woman and the pelvic bone sets have unchecked enlargement factors, so none is traced. The woman\'s pubic bone sits about 4 cm nearer her head than the man\'s in the MRI study; here the bones are placed by eye.',
            source: 'corpus note 07 §2a (the offset of the pubic bones); the rest is our own drawing',
          },
          {
            id: 'penis', label: 'The penis, outline', standing: 'invented',
            shape: { type: 'poly', pts: PEN_OUT },
            what: 'The outline of the penis. Its width and its look are made up; the thin ink line inside it is the measured part.',
            setting: 'the shape of the outline is invented',
            how: 'Hold the ink line to see what was measured. The outline round it, the width and the root are our drawing. Nothing here is a straight penis: that is not what was imaged.',
            source: 'our own drawing; the measured line inside it: corpus note 07 §2a',
          },
          {
            id: 'axis', label: 'The bent penis (the ink line)', standing: 'woman', standingWords: 'Measured by MRI during intercourse',
            shape: { type: 'poly', polys: [thin([A, B], 8), thin([B, G], 8)] },
            what: 'The penis is not straight but bent like a boomerang: about a third of its length is root, the outer part lies at about 120° to it, nearly parallel to the woman\'s spine. Root and body together are about 22 cm.',
            setting: 'MRI during intercourse, missionary position; 13 experiments, 8 couples, 3 single women',
            how: 'Schultz 1999, read as an abstract only. One position; other positions are not imaged. At full penetration the tip lay in the front pocket (anterior fornix) of the vagina in three experiments, in the back pocket in one. The ink line is drawn from these figures; the width is not measured.',
            source: 'corpus note 07 §2a, §1',
          },
        );
        if (this.T > 0) {
          const poly = this.poolPoly(pg.rx, pg.ry, pg.cx, pg.cy);
          els.push({
            id: 'gel', label: this.T < GEL_SET ? 'The semen, setting' : 'The gel', standing: 'invented',
            shape: { type: 'poly', pts: poly },
            what: 'The semen after release: within about a minute it sets into a loose gel, not a plug, and then loosens again.',
            setting: 'cited from reviews; our drawing of its place, look and loosening',
            how: 'A review citing a 1962 paper says semen pools near the mouth of the cervix, and one citing a 1992 paper says it sets within about a minute into a loose gel. Collected semen liquefies usually within 15–30 minutes; another source says the gel degrades in half an hour to an hour: the sources differ, so no single time is drawn. Some of it flows back; a study of 11 volunteers found flowback in 94 % of copulations, median 30 minutes after. None of the sources gives the size or shape of the gel; its look and how it dissolves are ours. A textbook picture of a firm plug sealing the cervix is not what the review says.',
            source: 'corpus note 25 §4b, §8; corpus note 07 §2a; corpus note 12 §2.2',
          });
          if (this.loose() > 0.1) {
            els.push({
              id: 'texture', label: 'The texture standing for sperm', standing: 'unseen',
              shape: { type: 'circle', x: pg.cx, y: pg.cy, r: Math.max(pg.rx, pg.ry) },
              what: 'Fine marks in the loosening gel, standing for sperm leaving it.',
              setting: 'nobody has seen this in a woman',
              how: 'A real sperm is about 60 micrometres long and would be a speck at this scale; the marks are drawn far bigger than that and have no direction. Sperm are said to enter the cervix within minutes of deposit (a review, cited, unchecked); most never leave the vagina.',
              source: 'corpus note 25 §4b',
            });
          }
          if (this.loose() > 0.5) {
            els.push({
              id: 'flow', label: 'The flowback', standing: 'invented',
              shape: { type: 'poly', pts: band(FLOW, 6) },
              what: 'Some of the semen flows back out.',
              setting: 'cited from one study of 11 volunteers; the drawing is ours',
              how: 'Flowback in 94 % of copulations; median 30 minutes after (range 5–120); median 35 % of sperm lost (Baker and Bellis 1993, via a review; cited, unchecked). It is usual, not a failure.',
              source: 'corpus note 25 §4b',
            });
          }
        }
        return els;
      },

      state() { return grab(this, ['bodyT', 'T']); },
      restore(s) { put(this, s, { bodyT: [0, 1e9], T: [0, 1e9] }); },

      describe(e) {
        const r = e.view.rungIndex;
        if (r === 1) {
          if (this.T <= 0) return 'Close up on the top of the vagina, drawn from imagination. The cervix hangs from the roof; its mouth is marked. The wall and the cervix move up a little as the uterus rises.';
          if (this.T < GEL_SET) return 'Close up at the mouth of the cervix. A small pool of semen lies on the floor of the vault, and a faint web is forming in it as it sets into a loose gel.';
          return this.loose() < 0.1
            ? 'Close up at the mouth of the cervix. A loose gel lies on the floor of the vault, dotted with a web of fine strands. It is a loose gel, not a plug.'
            : 'Close up at the mouth of the cervix. The web of the gel is giving way strand by strand and fine marks, standing for sperm, drift in it. A few drops flow back along the floor.';
        }
        if (this.veil() > 0.3) return 'The picture is white. Nobody has imaged this moment; the words say so.';
        if (this.T > 0) return 'Two bodies in cross-section, drawn as an anatomy plate. In the vault of the vagina, near the mouth of the cervix, the semen has set into a loose gel. The penis is shown only by a thin ink line, the measured part.';
        return 'Two bodies in cross-section, drawn as an anatomy plate, no faces and no skin line. The woman lies on her back, the man above her. The penis is bent like a boomerang, about 22 cm in all. The uterus rises slowly by 2.4 cm.';
      },

      done(e) {
        return this.T >= GEL_SET && this.life >= 25;
      },
    };
  },
};
