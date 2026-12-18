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
// side is its mirror). Four rungs: her body, the crowd, a few close up, one
// sperm. Nothing here has measured SHAPES: the lengths are textbook, the organs
// are drawn after textbook descriptions where a book describes them (pencil) and
// from imagination where none does (dotted). The one rung that carries a scale
// bar is "One sperm" (spanUm set): the sizes of a sperm are textbook.
//
// Sources (setting in brackets); "sheet" = first-chapter-scene-sheet.md
//   uterine wave 2.8 /min late follicular, 1.2 -> 1.6 -> 2.8 (women, 36)   sheet beat 3; note 25 s3a KUN96
//     -> one wave every ~21 s (60 / 2.8; period is the sheet's s2 line 15, 21-50 s)
//   particles over uterus and tubes at the first picture, 1 min (women, 28) sheet beat 3; note 25 s3a
//   "up to ~2 mm/s" for particles (inferred)                                sheet beat 3; note 07 s3
//   sperm in the oviducts: maximal 10-45 min (women, abstract)              sheet s2 line 34; note 07 s2a
//   sperm head 4-5 x 2-3 um, tail ~50 um (textbook)                         figures.js, figures-sperm.js; note 12 s2.11
//   tail beat 19 Hz water-like, 10 Hz mucus-like (dish)                     sheet s2 lines 2, 5; note 29 s2
//   hyperactivated beat 11.7 Hz (dish, 34)                                  sheet beat 4; note 29 s2 OOI14
//   ripe at any moment 2-14 %, each 50-240 min (dish)                       sheet beat 4; note 07 s2a, note 19 s3c
//   capacitation "about 7 hours" (textbook, no stated basis)                sheet beat 4; note 07 s2a
//   median 251 sperm in both tubes ~18 h after insemination (women, 10)     sheet beat 4; note 25 s4a WIL93
//   uterus 7-8 cm long, 5-7 cm wide above, cervix the lower third, isthmus ~1 cm (textbook MOO pdf p. 31); tube 10-12 cm x ~1 cm
//     (MOO pdf p. 32); canal 2-3 cm (unsourced)                              sheet s3; note 12 s2.4-2.6; note 07 s2a
//   hours clock x168 = 7 h in 2.5 min                                       sheet beat 4 ("mine")
//
// DRAWING SHEET - the way (body frame: x right, y down, the outer opening of the canal at (0, 0), micrometres)
//
//  structure                  where / size as drawn                                    how it is known                                  hand
//  uterus outline             pear: cervix 0-28 mm wide 19 mm, body widening to 52 mm  MOO pdf p. 31 "7-8 cm long, 5-7 cm wide above",  pencil (animal): textbook sizes,
//                             at 5 cm, dome at 78 mm                                   cervix = lower third, CAR "pear-shaped"           the curve is ours
//  wall layers                outer thin line (perimetrium), thick muscle, lining      MOO pdf p. 31 (peri-, myo-, endometrium);        pencil; layer thickness only for the
//                             inside; the inner muscle (circular, "wave layer") as     SIN Table 3.1 (outer longitudinal, middle        lining (2.5 mm drawn, 2-3 mm at this
//                             a faint inner band                                       circular, inner reticular); LEY04 (note 25 s3c)  stage in SIN; note 12 s2.5)
//  cavity                     a triangle between the two tube mouths (+-17 mm), its    textbook pictures show a triangle seen from the  dotted: no source states the cavity's
//                             points at the inner opening and the two mouths; the      front; "a slit, not a space: no source states    shape (note 12 s2.5)
//                             slit drawn as a dotted line in the lining                it" (note 12 s2.5)
//  cervical canal             3 cm long (unsourced), 2 mm wide drawn, filled with      MOO "Zervixkanal between inner and outer         canal pencil; its width dotted
//                             mucus; ridges across the lining; crypts as blind         opening", CAR "studded with irregular crypts",
//                             pockets branching off the wall, more of them than shown  WIL "ridged mucosa, large branched glands";
//                                                                                      SP06 (note 25 s4b: grooves along the wall as
//                                                                                      possible paths; storage in crypts "thought to")
//  vagina                     the upper part round the cervix, with the pool of semen  CAR/MOO/SP06: semen deposited in the upper        pencil outline; the pool (blob) dotted
//                             at the outer opening                                     vagina near the outer opening
//  tube                       110 mm long (textbook 10-12 cm), four parts: intramural  CAR "three segments: ampulla, isthmus, intramural";  pencil; the winding, the part
//                             10 mm, isthmus 26 mm, ampulla 64 mm, funnel 10 mm; outer MOO four parts "Infundibulum, Ampulle, Isthmus,    lengths and widths dotted/ours
//                             width 3 mm at the isthmus growing to 9 mm at the         Pars uterina", "ampulla longest and widest" (SIN,
//                             ampulla                                                  MOO); lengths of the parts: "no source gives"
//  tube lining                ampulla: many long folds, branching into a maze;         CAR "high density of prominent longitudinal      pencil
//                             isthmus: fewer, simpler; intramural: a thin lumen        folds in the upper ampulla ... progressively
//                                                                                      simpler toward the uterus", "very thin lumen
//                                                                                      containing mucus"; WIL "fine intercommunicating
//                                                                                      spaces"
//  funnel and fimbriae        funnel at the far end laid on the ovary; 9 finger-like   CAR "numerous fingerlike projections"; WIL         pencil; number, length, curl ours
//                             fringes (3-8 mm drawn)                                   "fimbriated end closely applied to, and partially
//                                                                                      covers, the ovary"
//  ovary and follicle         almond; 34 x 22 mm drawn; the follicle 20 mm across,     "almond-shaped, dull gray" (CAR, MOO, SIN);       pencil; ovary size: no source gives
//                             pink, with a pale nipple (stigma); small follicles       follicle 20-25 mm before ovulation (note 12      it (drawn so a follicle fits)
//                             on the other                                             s2.7); "visibly pink and edematous", "nipple-
//                                                                                      shaped", stigma "avascular" (LAR, SAD)
//  pelvis (frame)             brim 13.4 cm across; wings and arch only as lines        pelvic diameters ~10-13.5 cm (note 37, cited)    dotted: a frame only
//  squeeze                    a darker band running up the wall, arrows at its sides   rhythm: KUN96 (women); look and speed ours       dotted
//
// DRAWING SHEET - the numbers (stations along the way; each says what it is)
//   200-300 million put in       textbook round value (SAD p. 39); spread of books 40-600 million (note 12 s2.2; note 07 con.intercourse);
//                                WHO lower reference limit 39 million per ejaculate (5th centile, fertile men; COO, note 07)
//   about 1 in 100 enter canal   one textbook (SAD p. 39), no source quoted
//   in the cavity                not counted (note 25 s9)
//   251 in both tubes            median, 10 women, 17-22 h after 0.5 ml put at the cervix (median 6.1 million moving sperm); range 79-1386;
//                                recovery 25-61 %, not corrected; artificial insemination (WIL93, note 25 s4a)
//   at the egg                   women: not counted; mice: 0.58 +- 0.15 per egg and its cumulus at 8 h (CHU17), about 1 per egg in mouse,
//                                rat, pig (EIS25, cited) (note 19 s2d; note 07 myths table)
//   Two ratios are never merged: 1 in 25,000 of moving sperm put in at the cervix (WIL93) and "about 1 in a million" of an ejaculate
//   (Harper 1982, cited in PCE15; note 19). The ribbon's width is log10 of the count: our way of showing a number.

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, hashStr, makeRng } from '../draw/rng.js';
import { drawSperm, SPERM_HEAD_L, SPERM_HEAD_W, SPERM_TAIL_L, SPERM_WAVELENGTH, SPERM_AMP } from './figures.js';
import { drawSpermDetail } from './figures-sperm.js';
import { tr, fmtNum, LANG, midSentence } from '../i18n/i18n.js';
import { textWidth, wrapText, joinLines } from '../draw/measure.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const angLerp = (a, b, t) => {
  const d = ((((b - a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
  return a + d * t;
};

// ---- geometry (textbook lengths; the curves are ours) ------------------------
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
const TUBE_LEN = 110000; // um: textbook 10-12 cm, mid-range drawn; the winding is ours
// parts of the tube, um from the mouth in the uterus (proportions ours: no source gives the lengths of the parts)
const SEG = { intra: 10000, isth: 36000, amp: 100000, end: 110000 };

function buildTube() {
  const base = [[17000, -66000], [26000, -69500], [36000, -77000], [45000, -87000], [53000, -97000], [63000, -103000], [72000, -100000], [77000, -90000], [75000, -78000], [69000, -70000]];
  let dense = catmull(base, 16);
  const c = cumLen(dense);
  dense = dense.map((p, i) => {
    const a = dense[Math.max(0, i - 1)], b = dense[Math.min(dense.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    const w = 1400 * Math.sin((TAU * c[i]) / 15000) * smoothstep(0, 12000, c[i]) * (1 - smoothstep(90000, 104000, c[i]));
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
const TC = cumLen(TUBE); // um along the tube from its mouth in the uterus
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

/** half-width of the open space at s (all ours: the canal is drawn 2 mm wide, the cavity opens toward the fundus) */
function hw(s) {
  if (s < 0) return 1300 + -s * 0.7;
  if (s < 30000) return 1000 + 300 * (1 - smoothstep(0, 2500, s));
  if (s < 48000) return lerp(1000, 5500, smoothstep(30000, 48000, s));
  if (s < 62000) return 5500;
  const u = s - S_OST;
  if (u < -2000) return lerp(5500, 420, smoothstep(62000, S_OST - 2000, s));
  if (u < SEG.intra) return 380 + 80 * Math.sin(u / 700); // the very thin lumen inside the wall
  if (u < SEG.isth) return lerp(560, 760, smoothstep(SEG.intra, SEG.isth, u)) * (1 + 0.1 * Math.sin(s / 900));
  return lerp(760, 1250, smoothstep(SEG.isth, SEG.isth + 14000, u)) * (1 + 0.12 * Math.sin(s / 900));
}
/** the wall: lining (mucosa) and muscle. canal 0.7 mm lining; cavity 2.5 mm (2-3 mm, SIN); tube 0.6 mm; all ours except the 2-3 mm */
const mucT = (s) => (s < 30000 ? 700 : s < S_OST - 2000 ? 2500 : 600);
const wallT = (s) => (s < 30000 ? 2800 : s < S_OST ? 4000 : s < S_OST + SEG.intra ? 3500 : 2200);
const edgePt = (s, side, ls, off) => {
  const p = pathAt(s, side);
  const nx = -p[3], ny = p[2];
  return [p[0] + nx * ls * off, p[1] + ny * ls * off];
};

// ---- the body at the far rung --------------------------------------------------
const uHW = (a) => {
  if (a < 28000) return 9500;
  if (a < 50000) return lerp(9500, 27000, smoothstep(28000, 50000, a));
  if (a < 60000) return lerp(27000, 26500, (a - 50000) / 10000);
  const q = (a - 60000) / 18000;
  return q >= 1 ? 0 : 26500 * Math.sqrt(1 - q * q);
};
const UTERUS = (() => {
  const L = [], R = [];
  const tip = (a) => 9500 * Math.sqrt(Math.max(0, 1 - (a / 2800) ** 2)); // the rounded end of the cervix, a little below the outer opening
  for (const a of [-2800, -2300, -1500, -700]) { L.push([-tip(a), -a]); R.push([tip(a), -a]); }
  for (let a = 0; a <= 77000; a += 3500) { const w = uHW(a); L.push([-w, -a]); R.push([w, -a]); }
  L.push([0, -78000]);
  return L.concat(R.reverse());
})();
const CAVITY = [[0, -30000], [17000, -66000], [8000, -62000], [0, -61000], [-8000, -62000], [-17000, -66000]];
const SLIT = [[0, -31000], [3000, -44000], [9000, -57000], [14500, -64800]]; // the slit's axis in the lining (R; mirrored for L)

// the tube: outer width by position (ours); polygons for the whole and for each part, both sides
const tubeR = (u) => (u < SEG.isth ? lerp(1500, 2000, u / SEG.isth) : u < SEG.amp ? lerp(2000, 4600, smoothstep(SEG.isth, SEG.isth + 24000, u)) : lerp(4600, 6800, smoothstep(SEG.amp, SEG.end, u)));
function tubeBand(u0, u1) {
  const A = [], B = [];
  for (let i = 0; i < TUBE.length; i += 2) {
    const u = TC[i];
    if (u < u0 || u > u1) continue;
    const a = TUBE[Math.max(0, i - 2)], b = TUBE[Math.min(TUBE.length - 1, i + 2)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    const r = tubeR(u), p = TUBE[i];
    A.push([p[0] + nx * r, p[1] + ny * r]);
    B.push([p[0] - nx * r, p[1] - ny * r]);
  }
  return { A, B };
}
const mirror = (pts) => pts.map((p) => [-p[0], p[1]]);
const polyOf = (band, side) => { const A = side > 0 ? band.A : mirror(band.A), B = side > 0 ? band.B : mirror(band.B); return A.concat(B.slice().reverse()); };
const BAND = { all: tubeBand(SEG.intra, SEG.end), isth: tubeBand(SEG.intra, SEG.isth + 1500), amp: tubeBand(SEG.isth - 1500, SEG.amp + 1500), fun: tubeBand(SEG.amp - 1000, SEG.end) };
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
const tubePoly = (side) => polyOf(BAND.all, side);
/** the tube's centre line from its mouth to the end of the isthmus, thin and inside the wall (intramural part) */
const INTRA_LINE = TUBE.filter((_, i) => TC[i] <= SEG.intra + 1500);
// folds across the ampulla seen from outside (ticks): short slanted lines, fewer toward the isthmus
const AMP_TICKS = (() => {
  const out = [];
  for (let u = SEG.isth + 3000, j = 0; u < SEG.amp - 1500; u += 3300, j++) {
    let i = 0; while (i < TUBE.length - 3 && TC[i] < u) i++;
    const a = TUBE[Math.max(0, i - 2)], b = TUBE[Math.min(TUBE.length - 1, i + 2)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, nx = -ty, ny = tx, r = tubeR(u) * 0.78, p = TUBE[i];
    const sl = 0.35 * (j % 2 ? 1 : -1);
    out.push([[p[0] + nx * r - tx * 500 * sl, p[1] + ny * r - ty * 500 * sl], [p[0] - nx * r + tx * 500 * sl, p[1] - ny * r + ty * 500 * sl]]);
  }
  return out;
})();

// the far end of the tube, the ovary and the follicle (R; the L side is its mirror with other contents)
const E_END = TUBE[TUBE.length - 1];
const E_TAN = (() => { const a = TUBE[TUBE.length - 6], b = TUBE[TUBE.length - 1]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; })();
const FOL_R = 10000; // follicle 20 mm across (20-25 mm before ovulation; textbook)
const OVC = [E_END[0] - 14500, E_END[1] - 11000]; // ovary centre (ours)
const FOL = [E_END[0] - 1800, E_END[1] - 6800];
const ovaryPts = (cx, cy, a, b, tilt) => {
  const out = [];
  for (let i = 0; i < 20; i++) {
    const t = (i / 20) * TAU;
    const x = a * Math.cos(t), y = b * Math.sin(t) * (1 - 0.22 * Math.cos(t)); // an almond: fuller at one end
    out.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
  }
  return out;
};
const OVARY_R = ovaryPts(OVC[0], OVC[1], 17500, 11500, 0.45);
const OVARY_L = ovaryPts(-OVC[0], OVC[1], 14500, 9500, -0.45);
const FIMBRIAE = (() => {
  const out = [];
  const n = 9, ang0 = Math.atan2(E_TAN[1], E_TAN[0]);
  for (let k = 0; k < n; k++) {
    const f = k / (n - 1) - 0.5; // -0.5 .. 0.5
    const ang = ang0 + f * 2.1 - 0.5; // fanned, drooping toward the ovary
    const len = 4200 + 3300 * Math.cos(f * 2.6) + ((k * 37) % 5) * 220;
    const sx = E_END[0] + Math.cos(ang0 + Math.PI / 2) * f * 7000, sy = E_END[1] + Math.sin(ang0 + Math.PI / 2) * f * 7000;
    const pts = [];
    for (let j = 0; j <= 4; j++) {
      const t = j / 4, a = ang - 0.55 * t * (k % 2 ? 1 : -1) * 0.6;
      pts.push([sx + Math.cos(a) * len * t, sy + Math.sin(a) * len * t]);
    }
    out.push(pts);
  }
  return out;
})();
const SMALL_FOL_R = [[OVC[0] - 7000, OVC[1] - 3500, 2300], [OVC[0] - 11500, OVC[1] + 2500, 1700]];
const SMALL_FOL_L = [[-OVC[0] + 5000, OVC[1] - 3500, 2400], [-OVC[0] + 9500, OVC[1] + 1500, 2000], [-OVC[0] - 3000, OVC[1] + 4000, 1700]];

// the frame: the bony pelvis, the vagina, the sheet that holds the tube (all ours; the brim 13 cm across after the 10-13.5 cm of note 37)
const PELVIS = (() => {
  const brim = [];
  for (let i = 0; i < 40; i++) { const t = (i / 40) * TAU; brim.push([Math.cos(t) * 67000, -46000 + Math.sin(t) * 56000]); }
  const wing = (s) => [[s * 62000, -76000], [s * 88000, -104000], [s * 118000, -142000]];
  const arch = (s) => [[s * 40000, 36000], [s * 20000, 66000], [s * 5000, 78000]];
  return { brim, wings: [wing(1), wing(-1)], arches: [arch(1), arch(-1)] };
})();
const VAGINA_R = [[9500, -17000], [15500, -14000], [16500, -5000], [15000, 12000], [14000, 38000]]; // the right wall of the upper vagina; the left wall is its mirror
const SEMEN_POOL = [0, 7500, 10000, 6200];

// ---- the journey (clock-independent tempo, ours) ------------------------
const P_WAVE = 21.4; // s between waves: 60 / 2.8 per min (women, ultrasound)
const T_FIRST = 2; // s: the first wave begins at once, so the first ten seconds move
const SURGE = 27; // s one wave carries the crowd on (mine; average ~1.6 mm/s, inside "up to ~2 mm/s")
const N_WAVES = 3; // waves drawn as carrying (the true count would be dozens: ours, compressed)
const S_START = 1200;
const S_END = S_OST + 45000;
const WAVE_SPEED_AXIS = 78000; // um of axis the band covers in one SURGE (the band's speed is ours)

const N_FEW = 14, N_DUST = 300;

// ---- the numbers along the way (stations; see the drawing sheet) ------------------
// n is only for the width of the ribbon: log10 of the count; null = nobody has counted
// the ring "at the egg" stands in the outer third of the ampulla, where this scene's own card on the wide part says the egg is met ("The egg is met
// here, in the outer third"), on the tube's centre line; not on the follicle, which the egg has left by the hour of the counts (the exact point is ours)
const EGG_AT = (() => { const u = SEG.isth + ((SEG.amp - SEG.isth) * 5) / 6; let i = 0; while (i < TUBE.length - 1 && TC[i] < u) i++; return [TUBE[i][0], TUBE[i][1]]; })();
const STATIONS = [
  { id: 'put', n: 2.5e8, narrow: [tr('put in'), '200–300', tr('million'), tr('textbook value')], wide: [tr('put in'), tr('200–300 million'), tr('textbook round value')], w: 1, at: [0, 7500] },
  { id: 'canal', n: 2.5e6, narrow: [tr('into the canal'), tr('about 1'), tr('in 100'), tr('one textbook')], wide: [tr('into the canal'), tr('about 1 in 100'), tr('one textbook')], w: 1, at: [0, -17000] },
  { id: 'cavity', n: null, narrow: [tr('cavity'), tr('not'), tr('counted')], wide: [tr('in the cavity'), tr('not counted')], w: 0.7, at: [pathAt(48000, 1)[0], pathAt(48000, 1)[1]] },
  { id: 'tubes', n: 251, narrow: [tr('both tubes'), '251', tr('10 women,'), tr('18 h later')], wide: [tr('in both tubes'), '251', tr('10 women, 18 h later')], w: 1, at: pathAt(S_END, 1).slice(0, 2) },
  { id: 'egg', n: 1, narrow: [tr('at the egg'), tr('mice:'), tr('about 1')], wide: [tr('at the egg'), tr('not counted in women'), tr('mice: about 1')], w: 1.15, at: EGG_AT },
];
const STRIP_H = (narrow) => (narrow ? 130 : 120);

// ---- the scene ----------------------------------------------------------------
const SCENE = {
  id: 's2',
  title: tr('Carried, then waiting'),
  blurb: tr('She carries them. In the tube they wait, and change.'),
  built: true,
  hint: tr('Her body carries them. Drag through the crowd: you can touch, not steer.'),
  thresholdText: tr('Meanwhile the egg has been released, in its cloud. Next: the egg on its own way, in the tube.'),

  clocks: [
    { id: 'beat', label: tr("A tail's beat"), rate: 0.1, sentence: tr("One second here is a tenth of a second there. A tail's beat becomes visible.") },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. The squeezes keep their pace; the journey is shortened.') },
    { id: 'hours', label: tr('The hours'), rate: 168, sentence: tr('One second here is about three minutes there. In the tube only; the carrying keeps its own pace.') },
  ],
  defaultClock: 'real',

  rungs: [
    { id: 'body', label: tr('Her body'), x: 0, y: -45000, span: 170000, spanUm: null },
    { id: 'crowd', label: tr('The crowd'), x: 0, y: 0, span: 2500, follow: 1, spanUm: null },
    { id: 'few', label: tr('A few, close'), x: 0, y: 0, span: 420, follow: 1, spanUm: null },
    // sizes of a sperm are textbook: the bar is drawn (span and spanUm are fitted to the screen every frame, updateRungs)
    { id: 'one', label: tr('One sperm'), x: 0, y: 0, span: 60, follow: 1, spanUm: 60 },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.2.carried', at: 14 },
    { id: 'fact.2.ripening', at: 72 },
    { id: 'fact.2.hundreds-not-millions', at: 88 },
  ],

  hard: ['hard.con.struggle'],

  invented: [
    tr('the curves of the uterus, its cavity (a triangle with a slit in the lining), the cervical canal and the tube, and the tube winding; textbooks give lengths and parts but no shape, so the sizes are textbook and the outlines are ours'),
    tr('the pelvis (only a frame, its brim 13 cm across), the pool of semen, the ovary\'s size and place, the follicle\'s place, the number, length and curl of the fringes, and the small follicles'),
    tr('the lengths of the parts of the tube (the whole is 11 cm, textbook), the width of the canal (2 mm drawn), the width of the tube, the folds and crypts (their number, depth and place) and what stands for the mucus'),
    tr('how a wave looks and how fast it runs up the wall (the band takes 27 s here); that sperm ride it is the researchers\' inference, only particles were followed'),
    tr('the journey is shortened: three waves carry the crowd all the way in about 70 s (the sources give 10-45 min); how far one wave carries is made up'),
    tr('the crowd: about 300 drawn (a real ejaculate holds hundreds of millions), how they spread, and what stands for "most are left behind" (some stay in the grooves, some flow back out; nobody is drawn dying)'),
    tr('the look of the gel, how it loosens (drawn in under a minute; the sources give 15-60 min) and of the mucus: threads, grooves and the width of the canal'),
    tr('where in the tube the waiting happens, the distribution of the few along it, and that the fluid has no direction; the exact place of the ring "at the egg" (the textbooks say the outer third of the wide part; the point in it is ours)'),
    tr('the numbers\' ribbon: its width is the logarithm of each count, our way of showing a number; the stretch between two counts is drawn straight and dotted because nobody has counted there; "about 2.5 million" at the canal is our arithmetic (1 in 100 of 250 million), used only for the width'),
    tr('how "ripe" is shown (a faint dotted ring and a thrashing tail), when each sperm ripens (set so that 8% are ripe at a time, inside the dish range) and the size of the thrashing bends (about 8 um)'),
    tr('the single sperm: where the midpiece, principal piece and end piece begin (a midpiece of 5 um, an end piece of 4 um), the thickness of the tail, how far the acrosome reaches (0.6 of the head; books say half to two thirds), the number of turns of the mitochondria (12), the size of the centriole, the color of every part and the small cross sections (drawn about 4 times larger than the scale)'),
    tr('on the clocks: beating tails are drawn at most about 4 a second at "As it happens" and "The hours" because 19 a second cannot be followed; the true beat shows on "A tail\'s beat"'),
    tr('on "The hours" the crowd thins: some sperm swim on up the tube out of view, at a speed made up; the 18 h mark of the dial is the time of the count, not a prediction'),
    tr('color of every part; the camera path; "The hours" in the first part runs as "As it happens," since 10-45 min of transit is already compressed'),
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 17 + 5);
    const seed = env.seed;
    const hashAngle = (ev, i) => ((hashStr(ev + ':' + i + ':' + seed) >>> 8) & 0xffff) / 65536 * TAU;

    // ---- the sperm (positions are in path coordinates, computed in place())
    const S = [];
    const slotPerm = Array.from({ length: N_FEW }, (_, k) => k);
    for (let k = slotPerm.length - 1; k > 0; k--) { const j = rng.int(k + 1); [slotPerm[k], slotPerm[j]] = [slotPerm[j], slotPerm[k]]; }
    const starIdx = slotPerm.indexOf(0); // the few-sperm that is ripe from the start of the waiting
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

    // ---- the gel (ours): soft clumps around the starting place
    const gel = Array.from({ length: 7 }, () => ({ x: rng.range(-500, 500), y: -S_START + rng.range(-400, 400), r: rng.range(220, 480) }));

    const inst = {
      S, gel,
      life: 0, // wall seconds
      wt: 0, // world seconds of the carrying and the squeezes (clock rate capped at 1)
      tw: 0, // world seconds in the tube (full clock rate)
      waitWall: 0,
      pk: -1, // the viewer's choice on "One sperm": -1 = not chosen, 0 = as it swims, 1 = ripe
      phD: 0, // phase of the tail of the sperm on the close rung
      sc: S_START, J: 0, arrived: false, vel: [0, 0],
      px: new Float32Array(S.length), py: new Float32Array(S.length),
      ang: new Float32Array(S.length), rip: new Float32Array(S.length),
      sp_s: new Float32Array(S.length), vis: new Uint8Array(S.length),
      ph: S.map((s) => s.ph0), leave: new Float32Array(S.length),
      pull: S.map(() => [0, 0]),
      drag: null,
      numBoxes: [], noteBox: null, partsNow: null,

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

      /** is the sperm on the close rung drawn ripe? chosen by the viewer, else ripe while sperm 0 is (in the tube only) */
      ripeView() {
        if (!this.arrived) return false;
        return this.pk >= 0 ? this.pk === 1 : this.rip[starIdx] > 0.5;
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
        this.phD += (this.ripeView() ? fh : f0 * (this.sc < 40000 ? 10 / 19 : 1)) * dt;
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

      // the camera of the two outer rungs follows the screen (the way's strip of numbers takes the foot); the close rung is fitted to the sperm
      updateRungs(e) {
        const f = e.free, sh = Math.max(1, Math.min(f.w, f.h)), narrow = e.width < 520;
        const R = SCENE.rungs;
        // body: world extent x +-90 mm, y from -118 mm to +36 mm; the strip of numbers takes STRIP_H px of the foot
        const availH = Math.max(120, f.h - STRIP_H(narrow) - 8);
        const sc0 = Math.min(availH / 158000, (f.w * 0.97) / (narrow ? 168000 : 190000));
        R[0].span = sh / sc0;
        R[0].x = 0;
        R[0].y = -41000 + (STRIP_H(narrow) / 2 + 4) / sc0;
        // one sperm: whole cell along the longer side of the free area, the part names around it
        const land = f.w >= f.h * 1.05;
        const sc3 = land ? Math.min((f.w * 0.78) / 58, (f.h * 0.62) / 26) : Math.min((f.h * 0.84) / 58, (f.w * 0.6) / 26);
        R[3].span = sh / sc3;
        R[3].spanUm = R[3].span;
        this.land = land;
      },

      // ------------------------------------------------------------ the play
      onDrag(p, e) {
        const R = 150 / Math.max(p.scale, 1e-6);
        if (e && e.view && e.view.span < 150) return;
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

      actions(e) {
        if (!e || !e.view || e.view.rungIndex !== 3) return [];
        return [{ id: 'ripe', label: tr('Show it ripe'), pressed: this.ripeView(), disabled: !this.arrived }];
      },
      onAction(id) {
        if (id !== 'ripe' || !this.arrived) return;
        this.pk = this.ripeView() ? 0 : 1;
      },

      // ------------------------------------------------------------ draw
      draw(g, e) {
        const v = e.view, span = v.span;
        const aLocal = 1 - smoothstep(5000, 16000, span);
        const aBody = smoothstep(4000, 20000, span);
        const aOne = 1 - smoothstep(70, 220, span);
        if (aBody > 0.02) this.drawBody(e, aBody);
        if (aLocal * (1 - aOne) > 0.02) this.drawLocal(g, e, aLocal * (1 - aOne));
        if (aOne < 0.98) this.drawSperms(g, e, 1 - aOne);
        if (aOne > 0.02) this.drawOne(g, e, aOne);
        this.drawLabels(e, aBody, aLocal);
        this.drawScreen(g, e, aBody, aOne);
      },

      drawBody(e, a) {
        const h = e.hand, sc = e.view.scale;
        const narrow = e.width < 520;
        // the frame: the pelvis (dotted: a frame only), faint
        h.contour(PELVIS.brim, { key: 'pv.brim', standing: 'invented', alpha: 0.8 * a, tag: false, weight: 1.5 });
        for (let i = 0; i < 2; i++) {
          h.stroke(PELVIS.wings[i], { key: 'pv.w' + i, standing: 'invented', alpha: 0.8 * a, tag: false, weight: 1.4 });
          h.stroke(PELVIS.arches[i], { key: 'pv.a' + i, standing: 'invented', alpha: 0.8 * a, tag: false, weight: 1.4 });
        }
        // the vagina round the cervix, and the pool of semen at the outer opening
        for (const side of [1, -1]) {
          h.stroke(side > 0 ? VAGINA_R : mirror(VAGINA_R), { key: 'vg.' + side, standing: 'animal', alpha: 0.7 * a, tag: false });
        }
        h.wash([[-15500, -14000], [-16500, -4000], [-14500, 30000], [14500, 30000], [16500, -4000], [15500, -14000], [9500, -16000], [-9500, -16000]], { key: 'vg.w', color: PALETTE.blush, washAlpha: 0.1, alpha: a, layers: 1, edge: false });
        h.wash(h.blobPoints(SEMEN_POOL[0], SEMEN_POOL[1], SEMEN_POOL[2], SEMEN_POOL[3], { key: 'pool', irregular: 0.12, n: 12 }), { key: 'pool.w', color: PALETTE.cream, washAlpha: 0.32, alpha: a, layers: 2, edge: false });
        // the uterus: the wall (muscle) and its outline; the lining as a triangle with its slit
        h.wash(UTERUS, { key: 'u.wash', color: PALETTE.rose, washAlpha: 0.2, alpha: a });
        h.contour(UTERUS, { key: 'u.edge', standing: 'animal', alpha: 0.9 * a, tag: false, weight: 1.1 });
        h.wash(CAVITY, { key: 'cav.wash', color: PALETTE.blush, washAlpha: 0.26, alpha: a, edge: false });
        h.contour(CAVITY, { key: 'cav.edge', standing: 'invented', alpha: 0.7 * a, tag: false });
        for (const side of [1, -1]) h.stroke(side > 0 ? SLIT : mirror(SLIT), { key: 'slit.' + side, standing: 'invented', alpha: 0.7 * a, tag: false });
        // the inner muscle, the layer that makes the waves: a faint band inside the wall
        {
          const inner = [];
          for (let t = 0; t <= 1.0001; t += 0.125) inner.push([-uHW(30000 + t * 38000) * 0.82, -(30000 + t * 38000)]);
          const innerR = inner.map((p) => [-p[0], p[1]]);
          h.stroke(inner, { key: 'mu.l', standing: 'animal', alpha: 0.35 * a, tag: false, weight: 0.7 });
          h.stroke(innerR, { key: 'mu.r', standing: 'animal', alpha: 0.35 * a, tag: false, weight: 0.7 });
        }
        // the cervical canal: mucus in it, ridges across its lining, its two openings
        h.wash([[-1500, 600], [1500, 600], [1300, -29500], [-1300, -29500]], { key: 'cn.w', color: PALETTE.mist, washAlpha: 0.55, alpha: a, layers: 2, edge: false });
        if (sc * 1000 > 1.2) {
          for (let k = 0; k < 14; k++) {
            const y = -1800 - k * 1950;
            h.stroke([[-3300, y + 380], [-1700, y]], { key: 'cr.l' + k, standing: 'animal', alpha: 0.5 * a, tag: false, smooth: false, weight: 0.7 });
            h.stroke([[3300, y + 380], [1700, y]], { key: 'cr.r' + k, standing: 'animal', alpha: 0.5 * a, tag: false, smooth: false, weight: 0.7 });
          }
        }
        // the tubes
        for (const side of [1, -1]) {
          const k = side > 0 ? 'R' : 'L';
          h.wash(tubePoly(side), { key: 'tube.wash' + k, color: PALETTE.rose, washAlpha: 0.22, alpha: a });
          h.wash(polyOf(BAND.fun, side), { key: 'fun.wash' + k, color: PALETTE.blush, washAlpha: 0.16, alpha: a, layers: 1, edge: false });
          h.stroke(tubeSide(side, 1), { key: 'tube.a' + k, standing: 'animal', alpha: 0.85 * a, tag: false });
          h.stroke(tubeSide(side, -1), { key: 'tube.b' + k, standing: 'animal', alpha: 0.85 * a, tag: false });
          h.stroke(side > 0 ? INTRA_LINE : mirror(INTRA_LINE), { key: 'intra' + k, standing: 'animal', alpha: 0.7 * a, tag: false, weight: 0.7 });
          // the folds, seen through the wall of the ampulla
          if (sc * 1000 > 1.8) AMP_TICKS.forEach((t, j) => h.stroke(side > 0 ? t : mirror(t), { key: 'tk' + k + j, standing: 'animal', alpha: 0.38 * a, tag: false, smooth: false, weight: 0.7 }));
          // the fringes of the funnel
          FIMBRIAE.forEach((pts, j) => h.stroke(side > 0 ? pts : mirror(pts), { key: 'fim' + k + j, standing: 'animal', alpha: 0.85 * a, tag: false, weight: 0.95 }));
        }
        // the ovaries and what is in them
        h.contour(OVARY_R, { key: 'ov.R', standing: 'animal', wash: PALETTE.mist, washAlpha: 0.36, alpha: 0.9 * a, tag: false });
        h.contour(OVARY_L, { key: 'ov.L', standing: 'animal', wash: PALETTE.mist, washAlpha: 0.36, alpha: 0.9 * a, tag: false });
        SMALL_FOL_R.concat(SMALL_FOL_L).forEach((c, i) => h.blob(c[0], c[1], c[2], c[2], { key: 'sf' + i, standing: 'animal', wash: PALETTE.cream, washAlpha: 0.4, alpha: 0.8 * a, tag: false, weight: 0.8, irregular: 0.04, n: 10 }));
        h.blob(FOL[0], FOL[1], FOL_R, FOL_R, { key: 'fol', standing: 'animal', wash: PALETTE.blush, washAlpha: 0.5, alpha: 0.95 * a, tag: false, irregular: 0.02, n: 18 });
        h.wash(h.blobPoints(FOL[0] + 5000, FOL[1] - 8100, 1700, 1300, { key: 'stigma', irregular: 0.05, n: 8 }), { key: 'stigma.w', color: PALETTE.cream, washAlpha: 0.8, alpha: a, layers: 1, edge: false });
        // the squeezes: bands running up the wall, arrows at their sides (look ours; the rhythm is measured)
        for (let k = 0; k < 60; k++) {
          const u = (this.wt - (T_FIRST + k * P_WAVE)) / SURGE;
          if (u <= 0) break;
          if (u >= 1) continue;
          const ax = u * WAVE_SPEED_AXIS;
          const bell = Math.sin(Math.PI * u);
          const rx = Math.max(uHW(Math.min(ax, 77000)) * 0.98, 1500);
          h.wash(h.blobPoints(0, -ax, rx, 6500, { key: 'band' + k, irregular: 0.06, n: 12 }), { key: 'bandw' + k, color: PALETTE.brick, washAlpha: 0.2 * bell, alpha: a, layers: 2, edge: false });
          if (bell > 0.35 && ax < 70000) {
            for (const sd of [1, -1]) {
              const x = sd * (uHW(ax) + 3200), y = -ax;
              h.stroke([[x - 1900, y + 2600], [x, y - 600], [x + 1900, y + 2600]], { key: 'arw' + k + sd, standing: 'invented', alpha: 0.85 * a * bell, tag: false, smooth: false });
              h.stroke([[x, y + 5200], [x, y - 600]], { key: 'ars' + k + sd, standing: 'invented', alpha: 0.85 * a * bell, tag: false, smooth: false });
            }
          }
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
        // walls and lumen: the lumen, the lining (blush) and the muscle (rose)
        const sl = [];
        for (let i = 0; i <= n; i++) sl.push(sLo + ((sHi - sLo) * i) / n);
        const edge = (ls, off) => sl.map((s) => edgePt(s, side, ls, off(s)));
        const eL = edge(-1, hw), eR = edge(1, hw);
        const mL = edge(-1, (s) => hw(s) + mucT(s)), mR = edge(1, (s) => hw(s) + mucT(s));
        const oL = edge(-1, (s) => hw(s) + wallT(s)), oR = edge(1, (s) => hw(s) + wallT(s));
        h.wash(eL.concat(eR.slice().reverse()), { key: 'lumen', color: PALETTE.blush, washAlpha: 0.14, layers: 2, edge: false, alpha: a });
        h.wash(eL.concat(mL.slice().reverse()), { key: 'linL', color: PALETTE.blush, washAlpha: 0.3, layers: 2, edge: false, alpha: a });
        h.wash(eR.concat(mR.slice().reverse()), { key: 'linR', color: PALETTE.blush, washAlpha: 0.3, layers: 2, edge: false, alpha: a });
        h.wash(mL.concat(oL.slice().reverse()), { key: 'wallL', color: PALETTE.rose, washAlpha: 0.26, alpha: a });
        h.wash(mR.concat(oR.slice().reverse()), { key: 'wallR', color: PALETTE.rose, washAlpha: 0.26, alpha: a });
        h.stroke(eL, { key: 'edgeL', standing: 'invented', alpha: a, tag: false });
        h.stroke(eR, { key: 'edgeR', standing: 'invented', alpha: a, tag: false });
        h.stroke(mL, { key: 'mucL', standing: 'animal', alpha: 0.45 * a, tag: false, weight: 0.8 });
        h.stroke(mR, { key: 'mucR', standing: 'animal', alpha: 0.45 * a, tag: false, weight: 0.8 });

        // the canal: mucus, grooves, crypts and threads (ours in look)
        const canalness = 1 - smoothstep(26000, 38000, sC);
        if (canalness > 0.02) {
          h.wash(eL.concat(eR.slice().reverse()), { key: 'mucus', color: PALETTE.mist, washAlpha: 0.16 * canalness, layers: 2, edge: false, alpha: a });
          this.drawCanal(e, a * canalness, sC, halfW, halfH, sLo, sHi);
        }
        // the tube: folds
        if (sHi > S_OST + 2000) this.drawFolds(e, a, sLo, sHi);
        // the gel, loosening (ours)
        this.drawGel(e, a);
        // the squeeze passing: a faint warm tint while a band is near
        this.drawSqueezeTint(g, e, a);
        // specks in the fluid, no direction of their own; they streak while she carries
        this.drawFlecks(g, e, a, sC);
      },

      drawSqueezeTint(g, e, a) {
        const v = e.view, sc = v.scale;
        if (v.span > 14000 || this.arrived) return;
        let al = 0;
        for (let k = 0; k < N_WAVES + 1; k++) {
          const u = (this.wt - (T_FIRST + k * P_WAVE)) / SURGE;
          if (u <= 0 || u >= 1) continue;
          const d = (v.y + u * WAVE_SPEED_AXIS) / 6500; // distance of the view's centre from the band, in half-thicknesses
          al += 0.1 * Math.sin(Math.PI * u) * Math.exp(-d * d);
        }
        if (al < 0.004) return;
        g.save();
        g.globalAlpha = Math.min(0.12, al) * a;
        g.fillStyle = PALETTE.brick;
        const hw2 = e.width / 2 / sc + 50, hh2 = e.height / 2 / sc + 50;
        g.fillRect(v.x - hw2, v.y - hh2, hw2 * 2, hh2 * 2);
        g.restore();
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
        const h = e.hand, span = e.view.span;
        const sA = Math.max(sLo, -3000), sB = Math.min(sHi, 32000);
        if (sB <= sA) return;
        // primary and secondary grooves along the wall (cited from tissue pictures; look ours) and the crypts (blind pockets, textbook word; look ours)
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
            // crypts: narrow clefts that open from the canal into the lining and branch, blind at their ends (CAR "irregular crypts", WIL "branched
            // glands"; their number, depth, slant and branching are ours). Drawn as lines in the hand of the canal's wall and its grooves.
            const c0 = Math.ceil(sA / 640), c1 = Math.floor(sB / 640);
            for (let j = c0; j <= c1; j++) {
              const hh = hashStr('cr' + ls + ':' + j);
              const s = j * 640 + ((hh & 255) / 255 - 0.5) * 220;
              if (s < 200 || s > 29000) continue;
              const d = 220 + ((hh >> 8) & 255) / 255 * 260; // depth into the lining, um
              const dir = (hh >> 16) & 1 ? 1 : -1, sw = dir * (60 + ((hh >> 4) & 127) * 0.9); // the slant along the canal
              const w0 = hw(s), wob = 16 * Math.sin(j * 1.3 + ls);
              const at = (t, ds = 0) => edgePt(s + sw * t + ds, 1, ls, w0 + d * t);
              const cleft = [at(0), at(0.28, wob), at(0.62, -wob), at(1)];
              h.stroke(cleft, { key: 'cp' + ls + ':' + j, standing: 'invented', alpha: a * gA, tag: false, weight: 1.3 });
              if ((hh >> 20) & 1) { // a side cleft off the first, slanting back
                h.stroke([at(0.42), at(0.62, -dir * 80), at(0.84, -dir * 160)], { key: 'cq' + ls + ':' + j, standing: 'invented', alpha: a * gA * 0.9, tag: false, weight: 1.1 });
              }
              if ((hh >> 21) & 1) { // and a short one forward, nearer the end
                h.stroke([at(0.66), at(0.82, dir * 60)], { key: 'cb' + ls + ':' + j, standing: 'invented', alpha: a * gA * 0.9, tag: false, weight: 1.1 });
              }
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

      /** the tube's lining: the long folds of the ampulla branching into a maze, fewer and simpler toward the uterus */
      drawFolds(e, a, sLo, sHi) {
        const h = e.hand, span = e.view.span;
        if (span > 7000) return;
        const sA = Math.max(sLo, S_OST + SEG.intra), sB = sHi;
        if (sB <= sA) return;
        const rich = (s) => smoothstep(S_OST + SEG.isth - 6000, S_OST + SEG.isth + 20000, s); // 0 isthmus .. 1 ampulla
        const lines = [-0.82, -0.5, -0.18, 0.18, 0.5, 0.82];
        const pts = lines.map(() => []);
        const nq = 10;
        for (let q = 0; q <= nq; q++) {
          const s = sA + ((sB - sA) * q) / nq;
          const w0 = hw(s), r = rich(s);
          lines.forEach((f, k) => {
            const outer = Math.abs(f) > 0.7;
            // in the isthmus only the two outer folds stand, low; in the ampulla all six, tall
            const amp = outer ? lerp(0.18, 0.3, r) : 0.3 * r;
            const wob = 0.06 * Math.sin(s / (600 + k * 140) + k * 1.7);
            pts[k].push({ s, f: f + wob, al: outer ? lerp(0.6, 1, r) : r });
          });
        }
        lines.forEach((f, k) => {
          const seg = pts[k].map((p) => edgePt(p.s, 1, 1, p.f * hw(p.s)));
          const al = a * (Math.abs(f) > 0.7 ? 0.85 : 0.75 * rich(S_OST + SEG.isth + 4000 + (sB - sA) * 0 + (sA - S_OST - SEG.isth) * 0));
          if (al > 0.03) h.stroke(seg, { key: 'fl' + k, standing: 'animal', alpha: al, tag: false, weight: 0.95 });
        });
        // crossing branches between neighbouring folds (the maze), only where the ampulla is
        const j0 = Math.ceil(sA / 780), j1 = Math.floor(sB / 780);
        for (let j = j0; j <= j1; j++) {
          const s = j * 780 + 160 * Math.sin(j * 1.3);
          const r = rich(s);
          if (r < 0.15) continue;
          const k = Math.abs(hashStr('br' + j)) % 5;
          const w0 = hw(s);
          const A = edgePt(s, 1, 1, lines[k] * w0), B = edgePt(s + 260, 1, 1, ((lines[k] + lines[k + 1]) / 2 + 0.05 * Math.sin(j)) * w0), C = edgePt(s + 160, 1, 1, lines[k + 1] * w0);
          h.stroke([A, B, C], { key: 'fb' + j, standing: 'animal', alpha: a * 0.6 * r, tag: false, weight: 0.8 });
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

      drawSperms(g, e, aCrowd) {
        const v = e.view, sc = v.scale;
        const lenPx = (SPERM_HEAD_L + SPERM_TAIL_L) * sc;
        const hand = e.hand;
        if (aCrowd > 0.5 && v.span < 150) return; // the close rung draws its one sperm instead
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
        // ripe halos first (a dotted ring, ours), then the bodies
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

      /** a ripe sperm: wider bends, slower beat, one-sided (shape measured in a dish; the size of the bends is ours) */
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

      /** the close rung: one sperm, large, centred on the crowd's place (a little off centre so that the names have room) */
      oneSpec(e) {
        const f = this.focus(), sc = e.view.scale;
        const land = this.land !== false;
        const ripe = this.ripeView();
        const x = land ? f.x - (e.free.w * 0.035) / sc : f.x;
        const y = land ? f.y + (e.free.h * 0.07) / sc : f.y + (e.free.h * 0.02) / sc;
        return { x, y, angle: land ? 0 : -Math.PI / 2, phase: this.phD, mode: ripe ? 'ripe' : 'swim', lambda: ripe ? 31 : (this.sc < 40000 ? 17 : 31), ripe };
      },
      oneLens(e) {
        const f = e.free, sc = e.view.scale, land = this.land !== false;
        const R = clamp((land ? 0.17 : 0.15) * Math.min(f.w, f.h), 54, 112);
        const c = land ? [f.x1 - R - 30, f.y0 + R + 74] : [f.x1 - R - 30, f.y0 + R + 96];
        const w = e.toWorld(c[0], c[1]);
        return { x: w[0], y: w[1], r: R / sc, mag: (1.3 * R) / (4.5 * sc), ox: (0.14 * R) / sc, sx: c[0], sy: c[1], R };
      },
      drawOne(g, e, a) {
        const sp = this.oneSpec(e);
        const land = this.land !== false;
        const lens = this.oneLens(e);
        const anc = drawSpermDetail(e, { ...sp, key: 'one', alpha: a, sections: !sp.ripe && land, sectionSpec: [[3.6, -3, 8], [25, 0, 9]], lens });
        // a dotted line from the head to the lens
        const hs = e.toScreen(anc.centre.x, anc.centre.y);
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        g.globalAlpha = 0.4 * a; g.strokeStyle = PALETTE.graphite; g.setLineDash([2, 4]); g.lineWidth = 1;
        const dx = hs[0] - lens.sx, dy = hs[1] - lens.sy, dl = Math.hypot(dx, dy) || 1;
        g.beginPath(); g.moveTo(hs[0] - (dx / dl) * 8, hs[1] - (dy / dl) * 8); g.lineTo(lens.sx + (dx / dl) * lens.R, lens.sy + (dy / dl) * lens.R); g.stroke();
        g.restore();
        this.partsNow = { anc, sp, lens };
      },

      // ---------------------------------------------------- words on paper
      drawLabels(e, aBody, aLocal) {
        const h = e.hand;
        const narrow = e.width < 520;
        const lab = (t, x, y, al, o = {}) => al > 0.05 && h.label(t, x, y, { alpha: al, key: 'lab' + t + (o.k ?? ''), ...o });
        // a word on the body kept inside the free area (its width measured; screen px)
        const blab = (t, x, y, al, o = {}) => {
          if (al <= 0.05) return;
          const F = e.free, w = textWidth(t, o.size ?? 12), al2 = o.align ?? 'left';
          const [sx, sy] = e.toScreen(x, y);
          const off = al2 === 'right' ? w : al2 === 'center' ? w / 2 : 0;
          const l0 = sx - off, seen = Math.min(F.x1, l0 + w) - Math.max(F.x0, l0);
          const l = seen < w / 2 ? l0 : Math.min(F.x1 - 4 - w, Math.max(F.x0 + 4, l0)); // a word mostly off the picture stays where it is
          const [x2] = e.toWorld(l + off, sy);
          lab(t, l + off === sx ? x : x2, y, al, o);
        };
        if (aBody > 0.05) {
          blab(tr('uterus'), -31500, -58000, aBody, { size: 14, align: 'right' });
          blab(tr('cervix and its mucus'), -12500, -14500, aBody, { size: 13, align: 'right' });
          if (!narrow) blab(tr('vagina'), -18000, 22000, aBody, { size: 13, align: 'right' });
          if (!narrow) blab(tr('lining and its slit'), 0, -84000, aBody * 0.9, { size: 11, align: 'center' });
          blab(tr('isthmus'), 36000, -62000, aBody, { size: 12 });
          blab(tr('ampulla'), 44000, -106000, aBody, { size: 12, align: 'right' });
          blab(tr('tube'), -86000, -96000, aBody, { size: 14, align: 'right' });
          if (!narrow) blab(tr('fringes'), E_END[0] + 7000, E_END[1] + 10500, aBody, { size: 12 });
          if (narrow) blab(tr('ovary'), -OVC[0] - 2000, OVC[1] + 17000, aBody, { size: 13, align: 'center' });
          else blab(tr('ovary'), -OVC[0] - 14000, OVC[1] + 14000, aBody, { size: 13, align: 'right' });
          if (!narrow) blab(tr('follicle, 20 mm'), FOL[0] + 12000, FOL[1] - 16000, aBody, { size: 11 });
        }
      },

      freeBox(e) {
        return { top: e.free.y0, bottom: e.free.y1 };
      },

      drawScreen(g, e, aBody, aOne) {
        const h = e.hand;
        const fb = this.freeBox(e);
        g.save();
        g.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
        const T = (t, x, y, al, o = {}) => al > 0.03 && h.label(t, x, y, { scale: 1, alpha: al, key: 'sc' + t, size: 13, ...o });
        const fade = (a0, a1, b0, b1, x) => smoothstep(a0, a1, x) * (1 - smoothstep(b0, b1, x));
        const cx = e.width / 2;
        const line = (arr, x, y0, al, o = {}) => arr.forEach((t, i) => T(t, x, y0 + i * 17, al, o));
        const narrow = e.width < 520;
        const closeUp = aOne > 0.5;
        // said beforehand, part two (when they have arrived)
        const a2 = fade(0.3, 2, 12, 16, this.waitWall) * (this.arrived ? 1 : 0);
        // English is broken by hand into these lines (each piece a message of its own; translated, they read in the same order):
        // in English the pieces are the lines; in another language they are joined and broken anew to the width (measured)
        const pieces = narrow
          ? [tr('The next hours pass in the tube.'), tr('Watch on the sperm’s clock, where a'), tr('single beat shows, or on the tube’s,'), tr('where the hours pass. Switch any time.')]
          : [tr('The next hours pass in the tube. Watch on the sperm’s clock, where a single'), tr('beat of a tail shows, or on the tube’s clock, where the hours pass. Switch any time.')];
        const tw2 = narrow ? e.width - 24 : Math.min(e.width - 40, 600, 2 * (cx - e.free.x0) - 16);
        const two = LANG === 'en' && pieces.every((t) => textWidth(t, 13) <= e.width - 24) ? pieces : wrapText(joinLines(pieces), tw2, 13);
        line(two, cx, fb.top + 26, a2 * 0.95 * (1 - aOne) * (1 - aBody), { align: 'center' });
        const a3 = fade(10, 13, 40, 60, this.waitWall) * (this.arrived ? 1 : 0);
        const few = wrapText(tr('Look for the few whose tails beat differently.'), e.width - 24, 13);
        few.forEach((t, i) => T(t, cx, fb.top + 26 + (two.length + i) * 17 + 6, Math.max(a3, a2 * 0.0) * 0.95 * (1 - aOne) * (1 - aBody), { align: 'center' }));
        // the caption for the whole scene
        const ac = smoothstep(16, 20, this.life);
        if (closeUp) {
          const cap = narrow ? tr('sizes are textbook') : tr('head 4–5 µm long, tail about 50 µm: textbook sizes');
          T(cap, cx, fb.bottom - 10, aOne * 0.85, { align: 'center', size: 13, key: 'sc.cap1' });
        } else {
          T(narrow ? tr('She carries them; in the tube they wait, and change.') : tr('The uterus carries them; in the tube they wait, and change.'), cx, fb.bottom - 10, ac * 0.85 * (1 - aOne), { align: 'center', size: 13 });
        }
        // the numbers: a strip at the foot of the body picture; a short note at the other rungs
        this.numBoxes = []; this.noteBox = null;
        if (aBody > 0.05) this.drawNumbers(e, fb, aBody);
        else if (aOne < 0.5) this.drawNote(e, fb, narrow);
        if (aOne > 0.03) this.drawOneLabels(e, fb, aOne, narrow);
        // the dial: hours in the tube
        const ad = this.arrived ? smoothstep(0, 3, this.waitWall) : 0;
        if (ad > 0.03 && !closeUp) this.drawDial(e, fb, ad);
        g.restore();
      },

      /** the strip at the foot of the body picture: a falling count, as a ribbon whose width is the logarithm of the number */
      drawNumbers(e, fb, a) {
        const h = e.hand, g = h.ctx;
        const narrow = e.width < 520;
        const x0 = e.free.x0 + (narrow ? 4 : 14), x1 = e.free.x1 - (narrow ? 4 : 14);
        const H = STRIP_H(narrow);
        const y0 = fb.bottom - H + 4;
        const tw = STATIONS.reduce((s, c) => s + c.w, 0);
        const cols = [];
        let x = x0;
        // the columns share the width by their weights; where a column's words are wider than its share (measured; a longer
        // language), each column first gets the width of its words, and what is left is shared by the weights
        const fs = narrow ? 10 : 12;
        const sizeOf = (j) => (j === 0 ? fs : j === 1 ? fs + 2 : fs - 1);
        const textOf = (t, i, j) => (j === 0 ? (i + 1) + '  ' + t : t);
        const need = STATIONS.map((st, i) => Math.max(...(narrow ? st.narrow : st.wide).map((t, j) => textWidth(textOf(t, i, j), sizeOf(j)))) + 6);
        const share = STATIONS.map((st) => ((x1 - x0) * st.w) / tw);
        const sumNeed = need.reduce((a, b) => a + b, 0);
        const widths = need.every((n, i) => n <= share[i]) ? share
          : sumNeed <= x1 - x0 ? need.map((n, i) => n + ((x1 - x0 - sumNeed) * STATIONS[i].w) / tw)
          : need.map((n) => (n * (x1 - x0)) / sumNeed);
        STATIONS.forEach((st, i) => { const w = widths[i]; cols.push({ st, x0: x, x1: x + w, cx: x + w / 2 }); x += w; });
        const k = narrow ? 3.2 : 4; // px per decade (the ribbon's full width = k * log10(count))
        const thick = (n) => (n == null ? null : Math.max(1.2, k * Math.log10(Math.max(n, 1)) * (n <= 1.5 ? 0 : 1)));
        const ty = y0 + 20;
        // widths at each column; where nobody has counted, the straight way between the two counts
        const wd = cols.map((c) => thick(c.st.n));
        const prev = wd.findIndex((v) => v == null);
        if (prev >= 0) wd[prev] = (wd[prev - 1] + wd[prev + 1]) / 2;
        const up = [], dn = [];
        cols.forEach((c, i) => { up.push([c.cx, ty - wd[i] / 2]); dn.push([c.cx, ty + wd[i] / 2]); });
        // the ribbon runs out from the left edge of the first column to the right edge of the last
        up.unshift([x0 + 4, up[0][1]]); dn.unshift([x0 + 4, dn[0][1]]);
        up.push([x1 - 6, ty - 0.6]); dn.push([x1 - 6, ty + 0.6]);
        h.wash(up.concat(dn.slice().reverse()), { key: 'rib.w', color: PALETTE.apricot, washAlpha: 0.4, alpha: a, layers: 2, scale: 1, edge: false });
        h.stroke(up, { key: 'rib.u', standing: 'invented', scale: 1, alpha: 0.85 * a, tag: false });
        h.stroke(dn, { key: 'rib.d', standing: 'invented', scale: 1, alpha: 0.85 * a, tag: false });
        // a small numbered ring on the body at each place, the same number over its column, and the words
        cols.forEach((c, i) => {
          const st = c.st;
          const p = e.toScreen(st.at[0], st.at[1]);
          const standing = st.n == null ? 'unseen' : st.id === 'tubes' ? 'woman' : 'animal';
          h.blob(p[0], p[1], 6.5, 6.5, { key: 'ring.' + st.id, standing, scale: 1, alpha: 0.95 * a, tag: false, n: 9, irregular: 0.04, weight: 0.9, wash: PALETTE.paper, washAlpha: 0.7 });
          h.label(String(i + 1), p[0], p[1] + 3.5, { key: 'ringn.' + st.id, scale: 1, size: 10, align: 'center', alpha: a, halo: false });
          const lines = narrow ? st.narrow : st.wide;
          lines.forEach((t, j) => {
            h.label(textOf(t, i, j), c.cx, y0 + 46 + j * (fs + 3), { key: 'num.' + st.id + j, scale: 1, size: sizeOf(j), align: 'center', alpha: a * (j === 1 ? 1 : 0.88), color: j === 0 ? '#5b554e' : undefined });
          });
          this.numBoxes.push({ id: st.id, x0: c.x0, x1: c.x1, y0: y0 + 32, y1: y0 + H - 14 });
        });
      },

      /** a short note at the crowd rungs: where she is on the way and how many are known there */
      drawNote(e, fb, narrow) {
        const h = e.hand;
        const sC = this.sc;
        let id, lines;
        if (this.J < 0.04) { id = 'put'; lines = [tr('put in: 200–300 million'), tr('textbook round value')]; }
        else if (sC < 30000) { id = 'canal'; lines = [tr('into the canal: about 1 in 100'), tr('one textbook, no source quoted')]; }
        else if (!this.arrived) { id = 'cavity'; lines = [tr('in the cavity: nobody has counted'), tr('sperm here in a woman')]; }
        else { id = 'tubes'; lines = [tr('in both tubes: 251, median'), tr('10 women, 18 hours after')]; }
        const x = e.free.x0 + (narrow ? 8 : 16), y = fb.bottom - (narrow ? 54 : 46);
        const al = smoothstep(2, 4, this.life) * 0.9;
        lines.forEach((t, i) => h.label(t, x, y + i * 16, { key: 'note' + id + i, scale: 1, size: i ? 11 : 13, alpha: al * (i ? 0.85 : 1) }));
        this.noteBox = { id, x0: x - 4, x1: x + Math.max(250, ...lines.map((t, i) => textWidth(t, i ? 11 : 13) + 4)), y0: y - 14, y1: y + 22 };
      },

      /** the names of the parts of the sperm, with fine leader lines, in screen pixels */
      drawOneLabels(e, fb, a, narrow) {
        const h = e.hand, g = h.ctx;
        const pn = this.partsNow;
        if (!pn) return;
        const land = this.land !== false;
        const A = pn.anc, lens = pn.lens, LA = A.lens;
        const P = (k) => e.toScreen(A[k].x, A[k].y);
        const ripe = pn.sp.ripe;
        const fs = narrow ? 11 : 12;
        g.save();
        g.strokeStyle = PALETTE.graphite;
        g.lineWidth = 1;
        const lab = (k, t, from, dx, dy, al, size = fs) => {
          const lx = from[0] + dx, ly = from[1] + dy;
          g.globalAlpha = 0.4 * a;
          g.beginPath(); g.moveTo(from[0], from[1]); g.lineTo(lx - (al === 'left' ? 3 : al === 'right' ? -3 : 0), ly + (dy > 0 ? -12 : 3)); g.stroke();
          h.label(t, lx, ly, { key: 'one.' + k, scale: 1, size, alpha: a * 0.95, align: al });
        };
        // the tail's parts, on the sperm itself
        if (land) {
          lab('midpiece', tr('midpiece: mitochondria'), P('midpiece'), -4, -64, 'center');
          lab('principal', tr('principal piece'), P('principal'), 0, -96, 'center');
          lab('end', tr('end piece'), P('end'), 0, 58, 'center');
        } else {
          lab('midpiece', tr('midpiece'), P('midpiece'), -34, -4, 'right');
          lab('principal', tr('principal piece'), P('principal'), -46, 0, 'right');
          lab('end', tr('end piece'), P('end'), -30, 4, 'right');
        }
        // the head's parts, in the lens
        const Q = (k) => e.toScreen(LA[k].x, LA[k].y);
        const R = lens.R;
        if (land) {
          lab('acrosome', tr('acrosome cap'), Q('acrosome'), 6, -R * 0.95 - 4, 'center');
          lab('head', tr('nucleus'), Q('head'), -R * 0.2, R * 1.05 + 4, 'center');
          lab('neck', tr('neck, centriole'), Q('neck'), -R * 1.05, 6, 'right');
          if (!ripe) lab('membrane', tr('membrane'), Q('membrane'), R * 0.7, R * 1.05 + 4, 'center');
        } else {
          lab('acrosome', tr('acrosome cap'), Q('acrosome'), 4, -R - 5, 'center');
          lab('neck', tr('neck, centriole'), Q('neck'), -R * 0.5, -R - 21, 'center');
          lab('head', tr('nucleus'), Q('head'), R * 0.3, R + 5, 'center');
          if (!ripe) lab('membrane', tr('membrane'), Q('membrane'), -R * 1.05, R * 0.7, 'right');
        }
        h.label(tr('the head, enlarged about {m} times', { m: fmtNum(Math.round(lens.mag * 2) / 2) }), lens.sx, lens.sy + R * 1.05 + 22, { key: 'one.enl', scale: 1, size: 10, alpha: a * 0.7, align: 'center' });
        g.restore();
        if (pn.anc.sectionMid && !ripe && land) {
          const pa = e.toScreen(pn.anc.sectionMid.x, pn.anc.sectionMid.y), pb = e.toScreen(pn.anc.sectionPrin.x, pn.anc.sectionPrin.y);
          const off = pn.anc.mag * 3.2 * e.view.scale;
          if (land) {
            h.label(tr('midpiece, cut across'), pa[0], pa[1] + off + 14, { key: 'one.sxa', scale: 1, size: 10, alpha: a * 0.8, align: 'center' });
            h.label(tr('tail, cut across: 9 + 2'), pb[0], pb[1] + off + 14, { key: 'one.sxb', scale: 1, size: 10, alpha: a * 0.8, align: 'center' });
          } else {
            h.label(tr('midpiece, cut across'), pa[0] + off + 4, pa[1] + 4, { key: 'one.sxa', scale: 1, size: 10, alpha: a * 0.8, align: 'left' });
            h.label(tr('tail, cut across'), pb[0] + off + 4, pb[1] + 4, { key: 'one.sxb', scale: 1, size: 10, alpha: a * 0.8, align: 'left' });
          }
        }
        // what it is doing, in a line
        const cx = e.free.cx;
        const mode = ripe ? tr('ripe: slower, wider, one-sided bends') : (this.sc < 40000 ? tr('swimming in mucus: about 10 beats a second') : tr('swimming: about 19 beats a second in watery fluid'));
        h.label(mode, cx, fb.top + (narrow ? 24 : 30), { key: 'one.mode', scale: 1, size: 13, alpha: a * 0.9, align: 'center' });
        h.label(tr('shown at most about 4 a second so the eye can follow'), cx, fb.top + (narrow ? 40 : 47), { key: 'one.mode2', scale: 1, size: 11, alpha: a * 0.65, align: 'center' });
      },

      drawDial(e, fb, a) {
        const h = e.hand;
        const narrow = e.width < 520;
        // on a phone the dial goes to the lower right corner, out of the crowd; captions run right-aligned from the edge
        const cx = narrow ? e.width - 52 : e.width - 92, cy = narrow ? fb.bottom - 205 : fb.top + 50 + 38, R = 22;
        // on a wide screen centred under the dial, as wide as the room to the edge allows; on a phone right-aligned from the edge,
        // no wider than half the screen. A longer caption is broken into lines (measured); `dy` counts the lines added
        let dy = 0;
        const cap = (t, y, o) => {
          const lines = wrapText(t, narrow ? e.width * 0.5 : 2 * (e.width - 8 - cx), o.size);
          lines.forEach((l, i) => h.label(l, narrow ? e.width - 8 : cx, y + dy + i * 12, { scale: 1, align: narrow ? 'right' : 'center', ...o, key: o.key + (i || '') }));
          dy += (lines.length - 1) * 12;
        };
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
        h.label(tr('7 h'), p7[0], p7[1] + 4, { key: 'dial.l7', scale: 1, size: 11, alpha: a * 0.9 });
        h.label(tr('18 h'), p18[0], p18[1] + 4, { key: 'dial.l18', scale: 1, size: 11, alpha: a * 0.9, align: 'right' });
        cap(tr('the tube’s hours'), cy + R + 28, { key: 'dial.cap', size: 11, alpha: a * 0.9 });
        cap(tr('7 h: textbook, no stated basis'), cy + R + 41, { key: 'dial.n7', size: 10, alpha: a * 0.7 });
        cap(tr('18 h: the count, 10 women'), cy + R + 53, { key: 'dial.n18', size: 10, alpha: a * 0.7 });
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const v = e.view;
        const out = [];
        const box = (b) => {
          const p0 = e.toWorld(b.x0, b.y0), p1 = e.toWorld(b.x1, b.y1);
          return { type: 'rect', x0: Math.min(p0[0], p1[0]), x1: Math.max(p0[0], p1[0]), y0: Math.min(p0[1], p1[1]), y1: Math.max(p0[1], p1[1]) };
        };
        // ------------------------------------------------ one sperm: its parts
        if (v.span < 150) {
          const pn = this.partsNow;
          if (!pn) return out;
          const A = pn.anc, ripe = pn.sp.ripe;
          const circ = (k, r) => ({ type: 'circle', x: A[k].x, y: A[k].y, r: r ?? A[k].r });
          const lensc = (k) => ({ type: 'circle', x: A.lens[k].x, y: A.lens[k].y, r: A.lens[k].r });
          const standingTB = { standing: 'animal', standingWords: tr('Textbook sizes; never seen in a woman. The drawing is ours') };
          out.push({
            id: 'p-principal', label: tr('The principal piece of the tail'), ...standingTB,
            shape: circ('principal'),
            what: tr('The long part of the tail, about 40 of its 50 micrometers, where the beat runs.'),
            setting: tr('textbooks (cut sections of the tail); the beat is from human sperm in a dish'),
            how: tr('The tail is one thread of nine pairs of tubes round a central pair (the axoneme), with nine coarser outer fibers along it and a sheath round them (Singh, Fig. 3.12; Moore names the three parts of the tail: midpiece, principal piece, end piece). A bend runs from the neck to the tip and pushes the sperm on. In a dish, in a watery fluid, the tail beats about 19 times a second (median, 205 sperm) with bends 31 micrometers long; in a mucus-like fluid about 10 times a second with bends 17 micrometers long (119 sperm). The tail is about 1 micrometer across (a model input from a dish study). No source gives where the principal piece begins and ends; those points are ours, and the dotted ticks show them. On screen the beat is slowed to at most about 4 a second.'),
            source: 'corpus note 12 §2.11; corpus note 29 §2 (GAL19); library: Moore Abb. 2.5; Singh Fig. 3.12 as quoted in corpus note 12', // i18n-skip
          });
          out.push({
            id: 'p-end', label: tr('The end piece'), ...standingTB,
            shape: circ('end'),
            what: tr('The last stretch of the tail: the bare thread, thinner than the rest.'),
            setting: tr('textbook description (Williams)'),
            how: tr('Past the principal piece the sheath stops and "the fibrils of the end-piece appear naked" (Williams). It tapers to a tip. How long it is no source gives; four micrometers is drawn, and the tick marks it as ours.'),
            source: 'corpus note 12 §2.11', // i18n-skip
          });
          out.push({
            id: 'p-midpiece', label: tr('The midpiece and its mitochondria'), ...standingTB,
            shape: circ('midpiece'),
            what: tr('The thick first part of the tail, wrapped in mitochondria, the part that supplies the energy of the beat.'),
            setting: tr('textbooks; how long it is and how many mitochondria: no source gives it'),
            how: tr('The midpiece "contains large, helical mitochondria and generates energy for swimming" (Larsen); Moore describes a collar-like sheath of mitochondria round the first part of the tail thread. It ends at a ring. The fuel in semen is fructose (textbooks). Five micrometers and twelve turns are drawn; both are ours. The two small drawings beside it, the tail cut across, are enlarged about four times and show the textbook plan: a central pair, nine pairs round it, nine outer fibers, mitochondria outside them.'),
            source: 'corpus note 12 §2.11; library: Larsen 6e Fig. 1.4; Moore Abb. 2.4', // i18n-skip
          });
          out.push({
            id: 'p-neck', label: tr('The neck and its centriole'), ...standingTB,
            shape: lensc('neck'),
            what: tr('The short joint between head and tail, with the centriole, which the sperm brings to the egg.'),
            setting: tr('textbooks (electron microscopy of fixed sperm); no sizes given'),
            how: tr('The connecting piece sits in a small notch at the back of the head. Singh describes nine segmented rod-like structures, Williams the centrioles as rings stacked like vertebrae. Carlson: in humans the sperm contributes the centrosome; Larsen shows it organizing the first spindle of the new cell. Its size is not given; the neck is drawn 1 micrometer long and that is ours.'),
            source: 'corpus note 12 §2.11, §2.12; library: Carlson ch. 2', // i18n-skip
          });
          out.push({
            id: 'p-acrosome', label: tr('The acrosome'), ...standingTB,
            shape: lensc('acrosome'),
            what: tr('A cap over the front of the nucleus, filled with enzymes. It is not used on this journey; it opens later, at the egg’s shell.'),
            setting: tr('textbooks; in mice, what the acrosome does has been watched in the tube'),
            how: tr('Sadler: the acrosome covers half of the nuclear surface; Moore: the front two thirds; the books differ and 0.6 is drawn. It holds enzymes (acrosin, hyaluronidase, neuraminidase; Larsen). Textbooks say it opens after the sperm binds to the shell of the egg; in mice most sperm that fertilized had begun to open it before reaching the shell, so the textbook order is itself uncertain. Nothing here is needed for the carrying.'),
            source: 'corpus note 12 §2.11; corpus note 07 myths table; library: Sadler 2.24, Moore 2.5, Larsen', // i18n-skip
          });
          out.push({
            id: 'p-head', label: tr('The head and its nucleus'), ...standingTB,
            shape: lensc('head'),
            what: tr('The head: 4 to 5 micrometers long, 2 to 3 wide. Inside is the nucleus, the father’s half of the egg’s instructions, packed tight.'),
            setting: tr('textbook sizes (no measured series); the shape is ours'),
            how: tr('Carlson: "2 to 3 µm wide and 4 to 5 µm long," the nucleus condensed; Williams: flattened, oval from the front and pear-shaped from the side. Mid-range sizes are drawn; the scale bar uses them. How the head rolls as the sperm swims is not drawn: its direction is contested.'),
            source: 'corpus note 12 §2.11; library: Carlson ch. 1', // i18n-skip
          });
          if (!ripe) out.push({
            id: 'p-membrane', label: tr('The membrane'), ...standingTB,
            shape: lensc('membrane'),
            what: tr('One thin skin round the whole cell.'),
            setting: tr('textbooks'),
            how: tr('The head’s membrane is divided into regions with different jobs (Carlson). During the hours of ripening, called capacitation, proteins and cholesterol are taken off it by the fluid of the tube; nothing of this shows in a picture. At the egg the sperm’s membrane joins the egg’s and is left on its surface (Sadler). The line round the head is drawn a little outside the outline: our way of showing it.'),
            source: 'corpus note 12 §2.11, §2.4; corpus note 07 con.sperm-journey', // i18n-skip
          });
          out.push({
            id: 'p-beat', label: ripe ? tr('A ripe tail: slower, wider, one-sided') : tr('The beat of the tail'), ...standingTB,
            shape: { type: 'circle', x: A.tip.x, y: A.tip.y, r: 3 * A.mag },
            what: ripe ? tr('How the beat changes in a ripe sperm.') : tr('How the tail beats.'),
            setting: tr('human sperm in a dish; one woman’s tube fluid (1 woman, 4 sperm)'),
            how: ripe
              ? tr('In a dish, sperm made ripe by a drug beat slower (median 11.7 beats a second against 17.9 before; 34 sperm, 21 °C, head stuck to the glass) and in larger, lopsided bends. Three of four sperm in one woman’s tube fluid looked like that. The size of the bends and the one-sidedness drawn here are ours; the beat rate is measured. In a dish only 2–14% are ripe at any moment, each for 50–240 minutes. Nothing about the sperm tells the eye it is ripe. Arriving first earns nothing.')
              : tr('In a dish, in water-like fluid a tail beats about 19 times a second with bends 31 micrometers long; in a mucus-like fluid 10 times a second with 17. The size of the bend (3.5 micrometers) is ours. Ripening, in the tube, changes it: press "Show it ripe" in the tube.'),
            source: 'corpus note 29 §2; corpus note 19 §3a, §3c; corpus note 25 §4a', // i18n-skip
          });
          return out;
        }
        // ------------------------------------------------ the body: the parts of her
        const body = v.span > 40000;
        out.push({
          id: 'uterus', label: tr('The uterus and its slow squeezes'), standing: 'invented',
          shape: { type: 'poly', polys: [UTERUS] },
          what: tr('The uterus, and the slow squeezes that run up its wall from the cervix.'),
          setting: tr('the rhythm: women, ultrasound; the sizes: textbooks; the shape and the look of a wave: ours'),
          how: tr('Textbooks give the resting uterus as 7–8 cm long and 5–7 cm wide above, pear-shaped, the cervix its lower third. The wall has three layers: a thin outer skin, a thick muscle and a lining inside; in the first half of the cycle the lining is 2–3 mm thick (one textbook). The inner muscle squeezes in slow waves all through the cycle; near ovulation they run mostly from the cervix toward the top, about 2.8 a minute late in the first half of the cycle (1.2, then 1.6, then 2.8 a minute; 36 women, 5 minutes of ultrasound each). Other groups count about 4 a minute per wave type, so no number is "the" number. How fast one wave runs and what it looks like has never been measured: the band and its arrows are ours. The drawing shows this as one of her own movements; it is not a race.'),
          source: 'corpus note 25 §3a; corpus note 12 §2.5', // i18n-skip
        });
        if (body) {
          out.push({
            id: 'cavity', label: tr('The cavity and its lining'), standing: 'invented',
            shape: { type: 'poly', polys: [CAVITY] },
            what: tr('The inside of the uterus: a lining, with a slit between its front and back.'),
            setting: tr('textbooks give the lining; the cavity’s shape: no source states it'),
            how: tr('The lining (endometrium) is a thin layer; it grows from under 1 mm after the period to 2–3 mm in the first half of the cycle and to 5–7 mm in the second (one textbook). Seen from the front the cavity is drawn as a triangle with the two tube mouths at its upper corners, as in textbook pictures; whether it is a slit or a space is not stated by the sources, and the dotted line shows our slit. Nobody has counted sperm in it.'),
            source: 'corpus note 12 §2.5; corpus note 25 §9', // i18n-skip
          });
          out.push({
            id: 'pelvis', label: tr('The pelvis, as a frame'), standing: 'invented',
            shape: { type: 'poly', polys: [PELVIS.brim] },
            what: tr('The ring of bone she carries all this in. Only a frame is drawn.'),
            setting: tr('women, measured diameters; the lines are ours'),
            how: tr('The brim of the pelvis measures roughly 10–13.5 cm across in women (values collected for the birth, cited). The ring here is 13 cm; the wings and the arch are dotted lines to say where the bone is, nothing more.'),
            source: 'corpus note 37', // i18n-skip
          });
          out.push({
            id: 'vagina', label: tr('The vagina and the pool of semen'), standing: 'invented',
            shape: { type: 'poly', polys: [[[-16000, -14000], [-16500, 30000], [16500, 30000], [16000, -14000]]] },
            what: tr('The top of the vagina, round the cervix, where the semen is put and gathers.'),
            setting: tr('textbooks; the pool: ours'),
            how: tr('Semen is placed in the upper vagina near the outer opening of the cervix, where it pools, and sets to a loose gel within a minute (textbooks and reviews). The vagina is acid; within seconds of semen arriving the top of it is much less so (one couple, measured). The shape of the pool is ours.'),
            source: 'corpus note 12 §2.3; corpus note 25 §4b', // i18n-skip
          });
          out.push({
            id: 'isthmus', label: tr('The narrow part of the tube'), standing: 'invented',
            shape: { type: 'poly', polys: [polyOf(BAND.isth, 1), polyOf(BAND.isth, -1)] },
            what: tr('The isthmus: the narrow stretch of the tube beside the uterus. Before it, a very thin channel runs inside the uterine wall.'),
            setting: tr('textbook names and order; how long and how wide: no source gives it'),
            how: tr('Textbooks name four parts: the part inside the uterine wall ("a very thin lumen containing mucus"), the isthmus, the ampulla, the funnel. Carlson calls the isthmus a place where sperm wait and ripen for a time; in the one count in women no sperm were seen held to the lining, so whether it is a reservoir as in animals is disputed. The lengths of the parts and the widths are ours.'),
            source: 'corpus note 12 §2.6; corpus note 25 §4', // i18n-skip
          });
          out.push({
            id: 'ampulla', label: tr('The wide part of the tube'), standing: 'invented',
            shape: { type: 'poly', polys: [polyOf(BAND.amp, 1), polyOf(BAND.amp, -1)] },
            what: tr('The ampulla: the longest and widest part of the tube, folded inside like a maze.'),
            setting: tr('textbook descriptions; the folds are drawn from them, not measured'),
            how: tr('Textbooks: the ampulla is the longest and widest part; the lining has many long folds, most in the upper part, "progressively simpler" toward the uterus, and they cut the space into fine connecting passages. The lining has ciliated and secretory cells. The egg is met here, in the outer third. The short slanted lines are the folds seen through the wall; how many there are and how high is not given.'),
            source: 'corpus note 12 §2.6; corpus note 25 §4a', // i18n-skip
          });
          out.push({
            id: 'fringes', label: tr('The funnel and its fringes'), standing: 'invented',
            shape: { type: 'circle', x: E_END[0] + 1500, y: E_END[1] - 2000, r: 9500 },
            what: tr('The open end of the tube, a funnel with finger-like fringes laid on the ovary.'),
            setting: tr('textbook descriptions; the number and length of the fringes are ours'),
            how: tr('Numerous finger-like fringes reach from the funnel toward the ovary; at ovulation the funnel lies close against the ovary and the fringes sweep over its surface and take up the egg and its sticky mass of cells (Carlson, Larsen, Moore, Williams). How many fringes and how long: not given. Nine are drawn.'),
            source: 'corpus note 12 §2.7; corpus note 22', // i18n-skip
          });
          out.push({
            id: 'ovary', label: tr('The ovaries'), standing: 'invented',
            shape: { type: 'poly', polys: [OVARY_R, OVARY_L] },
            what: tr('The two ovaries, almond-shaped, with their follicles.'),
            setting: tr('textbook descriptions; their size: no source gives it'),
            how: tr('The ovaries are almond-shaped and dull gray (Carlson, Moore, Singh). Several follicles are recruited each month; one grows on. Only one ovary ovulates this month; the picture shows the right, and both tubes receive sperm in what is drawn. The small round follicles are ours. The ovary is drawn large enough for a follicle of 20 mm.'),
            source: 'corpus note 12 §2.7', // i18n-skip
          });
          out.push({
            id: 'follicle', label: tr('The egg’s follicle'), standing: 'invented',
            shape: { type: 'circle', x: FOL[0], y: FOL[1], r: FOL_R },
            what: tr('The follicle in which the egg grew. It bulges from the ovary, pink and swollen, with a pale nipple where it will open.'),
            setting: tr('textbooks: size before ovulation; the look: pictures of the living ovary'),
            how: tr('Just before ovulation a follicle measures 20–25 mm (textbooks give "almost 2 cm," "25 mm or more," "up to 2.5 cm"); it is "visibly pink and edematous," with an avascular pale spot, the stigma, drawn as a small nipple. The opening is not explosive: the egg and its cells are slowly pushed out onto the ovary’s surface. The egg itself is not drawn at this size; the next chapter is its own.'),
            source: 'corpus note 12 §2.7', // i18n-skip
          });
        }
        // the numbers (screen boxes turned into world boxes)
        const NUMCARD = {
          put: {
            label: tr('How many are put in'), standing: 'animal', standingWords: tr('Textbook round value; the spread of the books and the limit set by the World Health Organization are below'),
            what: tr('About 200 to 300 million sperm are put in at once, in a few millilitres.'),
            setting: tr('textbooks; semen counts of men'),
            how: tr('Sadler gives "200 to 300 million," Larsen "as many as 300 million," Carlson 40–250 million, Moore 200–600 million, Singh 200–500 million. The World Health Organization sets the lower reference limit at 39 million sperm in one ejaculate (the value under which only 5 in 100 fertile men fall; its medians were not read here). The volume is 2–6 mL in the books, 1.5 mL as the lower limit. These are counts in the ejaculate, not in her. Up to 10% of the sperm are grossly abnormal in form (Carlson, Sadler, Moore); Williams says 20–25%.'),
            source: 'corpus note 12 §2.2, §4; corpus note 07 con.intercourse, COO', // i18n-skip
          },
          canal: {
            label: tr('How many enter the canal'), standing: 'animal', standingWords: tr('One textbook, no source quoted; the numbers beside it are our arithmetic'),
            what: tr('About 1 in 100 is said to enter the cervix.'),
            setting: tr('one textbook (Sadler); no other book gives a figure'),
            how: tr('"Only 1% of sperm deposited in the vagina enter the cervix." The sentence has no source. One in a hundred of 250 million is about 2.5 million: that is our arithmetic, used only for the width of the ribbon. What becomes of the rest is not described. Carlson: a change of pressure in the vagina may suck sperm into the opening.'),
            source: 'corpus note 12 §2.4, §4; corpus note 07 con.sperm-journey', // i18n-skip
          },
          cavity: {
            label: tr('In the cavity: not counted'), standing: 'unseen', standingWords: tr('Nobody has counted sperm here'),
            what: tr('Between the canal and the tube nobody has counted sperm in a woman.'),
            setting: tr('no count exists'),
            how: tr('Particles of sperm size laid in the vagina were over the uterus and the tubes in the first ultrasound picture, at one minute (28 women). Sperm themselves were not followed. The ribbon is drawn straight and dotted across this stretch because it is only a guess in the line between two counts.'),
            source: 'corpus note 25 §3a, §9', // i18n-skip
          },
          tubes: {
            label: tr('How many are found in the tubes'), standing: 'woman', standingWords: tr('Counted in ten women, after artificial insemination'),
            what: tr('A median of 251 sperm in both tubes together, about 18 hours after insemination (range 79 to 1386).'),
            setting: tr('ten women, before a planned removal of the womb; insemination at the cervix, not intercourse'),
            how: tr('Each woman was given 0.5 mL of semen at the cervix, about 6.1 million moving sperm (median; range 2.9 to 38.7 million). 17 to 22 hours later each tube was flushed and counted: 79 to 1386 in both, median 251, about 1 in 25,000 of the moving sperm put in (1 in 8,000 to 1 in 68,000). The counts are low: 25 to 61% of sperm were recovered and no correction was made. The tube on the side of the ovulating ovary held no more in total, but more in its ampulla; no sperm were seen held to the lining. Another figure, "about 1 in a million" of an ejaculate, comes from a review that cites a 1982 source; it counts against the whole ejaculate and is a different ratio, so the two are not joined. Textbooks say 200 to 500 reach the ampulla.'),
            source: 'corpus note 25 §4, §4a; corpus note 19 §2d; corpus note 12 §3 row 17', // i18n-skip
          },
          egg: {
            label: tr('How many are at the egg'), standing: 'animal', standingWords: tr('Not counted in women; mice and other animals are the nearest count'),
            what: tr('In women nobody has counted sperm at the egg. In mice it is about one.'),
            setting: tr('mice (8 hours after mating): 0.58 ± 0.15 sperm per egg with its cells; about 1 per egg in mouse, rat and pig (a review, cited)'),
            how: tr('Several textbooks say "a few hundred" sperm reach or surround the egg. That counts the ampulla, not the egg. In the one tube count in women the figure is about 251 in both tubes together, spread along the tubes. In animals the egg is meant not to be crowded: about one sperm is found with each egg. A review works out, by arithmetic and not by counting, that perhaps 10–20 ripe sperm lie in the tube on the egg’s side; at any moment up to about a tenth of sperm are ripe in a dish. How many touch the egg’s cell layers in a woman is not known.'),
            source: 'corpus note 19 §2d, §3c; corpus note 07 myths table; corpus note 12 §4', // i18n-skip
          },
        };
        if (body && this.numBoxes.length) {
          for (const b of this.numBoxes) {
            const c = NUMCARD[b.id];
            if (c) out.push({ id: 'count-' + b.id, ...c, shape: box(b) });
          }
        } else if (this.noteBox && NUMCARD[this.noteBox.id]) {
          out.push({ id: 'count-' + this.noteBox.id, ...NUMCARD[this.noteBox.id], shape: box(this.noteBox) });
        }
        out.push({
          id: 'mucus', label: tr('The cervical canal and its mucus'), standing: 'invented',
          shape: { type: 'poly', polys: [[[-2600, 0], [2600, 0], [2600, -30000], [-2600, -30000]]] },
          what: tr('The canal of the cervix, with grooves and pockets along its wall and the mucus that fills it.'),
          setting: tr('tissue pictures (human; bull) and textbooks; the look at sperm scale is ours'),
          how: tr('The lining of the canal is "studded with irregular crypts" (Carlson) and ridged, with large branched glands (Williams). From tissue pictures the canal has main grooves running in from the outer opening, with smaller grooves branching off; sperm line up along mucus threads (cited, from a review). Whether sperm are stored in the crypts is not known: reviews say they are "thought to" be. Mid-cycle mucus is often over 96% water (cited). Motile sperm have been recovered from the canal up to 5 days after insemination (cited, Gould 1984). Textbooks give a speed in the mucus of 2 to 3 mm an hour; in a dish, in a mucus-like fluid, the tail beats about 10 times a second (median, 119 sperm) with bends 17 micrometers long. The mucus is said to filter out poor swimmers; it is not drawn as rejection, and nobody is drawn dying. Canal length (2–3 cm) and width have no source: 2 mm is drawn.'),
          source: 'corpus note 25 §4b; corpus note 12 §2.4, §2.11; corpus note 29 §2', // i18n-skip
        });
        out.push({
          id: 'tube', label: tr('The tube'), standing: 'invented',
          shape: { type: 'poly', polys: [tubePoly(1), tubePoly(-1)] },
          what: tr('The tube, where the sperm wait.'),
          setting: tr('textbook sizes; the inside is drawn from textbook descriptions, not measured'),
          how: tr('Textbooks give the tube as 10–12 cm long and about 1 cm wide. The path from the cervix to the end of the tube is about 10–20 cm (inferred). Nothing of the inside of a woman’s tube has been drawn from measurement: the folds, their height and number, the wall, the fluid and where the waiting happens are ours. In ten women a median of about 250 sperm lay in both tubes together some 18 hours after insemination; whether the human tube holds sperm in a reservoir, as in animals, is disputed.'),
          source: 'corpus note 12 §2.6; corpus note 07 §3; corpus note 25 §4a', // i18n-skip
        });
        if (this.loosen() < 0.95) {
          out.push({
            id: 'gel', label: tr('The semen, loosening'), standing: 'invented',
            shape: { type: 'circle', x: 0, y: -S_START, r: 1700 },
            what: tr('The gel the semen set into, loosening again.'),
            setting: tr('reviews and textbooks (cited, unchecked); the look is ours'),
            how: tr('Semen sets within about a minute into a loose gel, and loosens again within 15 minutes to an hour; the sources differ. Some of it flows back out, which is the rule rather than the exception: a median of 30 minutes (range 5–120) in 11 women. Here the loosening takes under a minute; how it looks is ours.'),
            source: 'corpus note 25 §4b', // i18n-skip
          });
        }
        const cp = pathAt(this.sc, 1);
        out.push({
          id: 'crowd', label: tr('The crowd of sperm'), standing: 'animal', standingWords: tr('Inferred from particles in women; never seen for sperm'),
          shape: { type: 'circle', x: cp[0], y: cp[1], r: 4500 },
          what: tr('The crowd of sperm, carried by the squeezes of the wall.'),
          setting: tr('women, inert particles; no sperm have been followed'),
          how: tr('Nobody has followed sperm inside a woman’s uterus. Particles the size of sperm (5–40 micrometers), laid in the vagina, were already over the uterus and the tubes in the first picture, at one minute (28 women; one minute is the first picture, not a travel time). That sperm ride the same waves is the researchers’ inference. In the one count of sperm in women the two tubes held no different totals, so the crowd goes into both tubes here. About 1 in 100 is said to enter the cervix (one textbook, no source). The fastest arrivals reported in the far tube: 5 minutes (2 women, cited, unchecked); the peak 10–45 minutes. About 300 are drawn; a real ejaculate has hundreds of millions. How they spread, and which stay in the grooves, flow back out or go on are ours.'),
          source: 'corpus note 25 §3a, §4b, §8, §10', // i18n-skip
        });
        if (this.sc > S_OST) {
          const cq = pathAt(this.sc, -1);
          out.push({
            id: 'crowd-l', label: tr('The crowd in the other tube'), standing: 'animal', standingWords: tr('Inferred from particles in women; never seen for sperm'),
            shape: { type: 'circle', x: cq[0], y: cq[1], r: 4500 },
            what: tr('The other half of the crowd, in the other tube.'),
            setting: tr('women, one count of sperm in both tubes; the picture is inferred'),
            how: tr('In ten women both tubes together held a median of 251 sperm about 18 hours after insemination, from about six million moving sperm put in (range 79–1386; recovery 25–61%, not corrected). In that count the tube on the side of the ovulating ovary held a larger share in its ampulla, not more sperm in total. Which side is not drawn as favored.'),
            source: 'corpus note 25 §4, §4a, §8', // i18n-skip
          });
        }
        if (v.span < 1500) {
          for (let i = 0; i < N_FEW; i++) {
            const ripe = this.rip[i] > 0.5;
            const x = this.px[i], y = this.py[i];
            out.push(ripe ? {
              id: 'sperm' + i, label: tr('A sperm with a thrashing tail'), standing: 'animal', standingWords: tr('Measured in a dish; never seen in a living tube'),
              shape: { type: 'circle', x, y, r: 40 },
              what: tr('A ripe sperm: its tail beats slower and wider, and after each thrash it turns to a new heading.'),
              setting: tr('human sperm in a dish; one woman’s tube fluid (1 woman, 4 sperm)'),
              how: tr('In a dish, ripe sperm beat slower and wider and turn to a new heading after each thrash (median 11.7 beats a second against 17.9 before, 34 sperm, drug-induced, at 21 °C). Three of four sperm seen in one woman’s tube fluid did this. In a dish only 2–14% of sperm are ripe at any moment, each for 50–240 minutes (one 1995 study). Arriving first earns nothing. The faint dotted ring that marks it here is ours: no visible sign of ripeness exists. The size of the bends is ours. The closest rung shows one sperm large, part by part.'),
              source: 'corpus note 29 §2; corpus note 19 §3a, §3c; corpus note 25 §4a', // i18n-skip
            } : {
              id: 'sperm' + i, label: tr('A sperm'), standing: 'animal', standingWords: tr('Textbook sizes; never seen in a woman'),
              shape: { type: 'circle', x, y, r: 40 },
              what: tr('One sperm: head 4–5 micrometers long, tail about 50.'),
              setting: tr('textbook sizes; the beat is from human sperm in a dish'),
              how: tr('Head 4–5 micrometers long and 2–3 wide, tail about 50 (textbook; no measured shape). In a dish, in water-like fluid the tail beats about 19 times a second (median, 205 sperm) with bends 31 micrometers long; in a mucus-like fluid 10 times a second with 17. 19 a second cannot be followed, so on screen it beats at most about 4 a second; on the clock "A tail’s beat" it beats 1.9 a second, the true beat slowed ten times. Nobody has seen a sperm inside a woman’s tract; its path and heading here are ours. Drag it: it comes back, because the body, not the finger, moves it. One rung closer, a single sperm is drawn large with its parts.'),
              source: 'corpus note 12 §2.11; corpus note 29 §2', // i18n-skip
            });
          }
        }
        return out;
      },

      // for the layer of voices: the start of the way, the way up, the waiting in the tube
      voiceMoment() { return this.arrived ? 'waiting' : this.J < 0.04 ? 'start' : 'way'; },

      state() { const o = grab(this, ['wt', 'tw', 'waitWall', 'pk']); if (!(o.pk >= 0)) delete o.pk; return o; },
      restore(s, e) {
        put(this, s, { wt: [0, 1e9], tw: [0, 1e9], waitWall: [0, 1e9], pk: [-1, 1] });
        if (this.pk > -0.5 && this.pk < 0.5) this.pk = 0; else if (this.pk >= 0.5) this.pk = 1; else this.pk = -1;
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
        const lc = midSentence;
        const speed = e.clock.rate !== 1 ? ' ' + tr('The clock is set to {label}: {sentence}', { label: lc(e.clock.label), sentence: lc(e.clock.sentence) }) : '';
        const nums = ' ' + tr('Along the foot of the picture runs a ribbon that thins from left to right: about 200 to 300 million put in (textbook), about 1 in 100 entering the canal (one textbook), nobody has counted in the cavity, 251 found in both tubes (median of ten women), and at the egg none counted in women and about one in mice.');
        let a;
        if (!this.arrived) {
          a = [
            tr('Her pelvis as a frame, the uterus with its wall and a triangular lining, the cervix below it with its canal full of mucus, the vagina round its tip with a pool of semen, and both tubes arching over the ovaries to a funnel with fringes. A slow darker band with arrows runs up the wall from the cervix, the squeeze of the wall, about every 21 seconds. A fine speckle of sperm lies at the cervix and rides the squeeze upward.') + ' ' + nums,
            tr('The mouth of the cervix from inside. The semen has set and is loosening; grooves, pockets and threads of mucus run along the canal. Many sperm, drawn in pencil, drift in it, and each squeeze carries the whole crowd on, up the canal. Some stay near the walls and some flow back out. Your drag pulls a few and they come back. A line at the foot says how many are known to be at this place.'),
            tr('A few sperm close up, each with a tail beating in a wave. A squeeze of the wall carries them all along together while specks of the fluid streak past. A drag pulls the nearest few a short way and they return to their heading.'),
            tr('One sperm, large, swimming left to right with its tail in a wave, in its parts: the head with its dark nucleus and the cap of the acrosome in front, the neck with the centriole, the thick midpiece wrapped in mitochondria, the long principal piece, the thin end piece, and a thin skin round all of it. A scale bar shows textbook sizes: head 4 to 5 micrometers long, the whole about 55. Two small drawings show the tail cut across. Hold any part to read what it is and how we know.'),
          ][r];
        } else {
          a = [
            tr('Her pelvis as a frame, the uterus with its wall and a triangular lining, the cervix with its canal, and both tubes arching over the ovaries. The crowd has been carried into both tubes and waits there, a faint speckle in each. A small dial shows the hours in the tube, with a mark at 7 hours and one at 18.') + ' ' + nums,
            tr('Inside the tube: pale folds in pencil, branching into a maze, and a few hundred sperm lingering, some near the wall, none held. A few have a faint dotted ring and a wide, slow, thrashing tail; a different few at each moment. A line at the foot says how many were counted in the tubes.'),
            tr('A few sperm close up, waiting in the tube. Most beat evenly; one or two have a ring around them and a wider, slower beat, and turn to a new heading after each thrash. Hold one to see how we know.'),
            this.ripeView()
              ? tr('One sperm, large, in its ripe form: its tail beats slower in wide, lopsided bends. Its parts are named around it: head with nucleus and the acrosome cap, neck, midpiece, principal piece, end piece. A scale bar shows textbook sizes. The button "Show it ripe" switches back to the ordinary beat. Hold any part to read what it is and how we know.')
              : tr('One sperm, large, in the ordinary beat: an even wave along its tail. Its parts are named around it. The button "Show it ripe" switches to the slower, wider, lopsided beat of a ripe sperm. A scale bar shows textbook sizes.'),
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
export default SCENE;

function tubeSide(side, sgn) {
  const out = [];
  for (let i = 0; i < TUBE.length; i += 3) {
    if (TC[i] < SEG.intra) continue;
    const a = TUBE[Math.max(0, i - 2)], b = TUBE[Math.min(TUBE.length - 1, i + 2)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    const p = TUBE[i], r = tubeR(TC[i]) * sgn;
    out.push([side * (p[0] + nx * r), p[1] + ny * r]);
  }
  return out;
}
