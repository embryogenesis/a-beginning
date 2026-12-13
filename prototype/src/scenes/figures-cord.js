// SPDX-License-Identifier: AGPL-3.0-or-later
//
// figures-cord.js - the child's line to its placenta in chapter 10 (Carnegie stages 11 to 23): the connecting stalk and the yolk stalk,
// the amnion closing round them, the cord with its vessels, the loop of gut in its root, the yolk sac on its thread, and the
// place where it meets the chorionic plate. Also the sac wall, the villi and the placenta side (moved here unchanged in look from
// figures-body.js, whose drawPeriphery is no longer called by this chapter).
//
// WHY THE CORD LOOKED CUT OFF (the cause, fixed here for every stage)
//   The old cord began at `B.cord`, a landmark read by eye from a rendering of each traced mesh and blended between meshes on its own,
//   separate from the outline, which is blended point by point. Between two meshes the landmark drifted off the outline (up to
//   0.06 of the chord inside or outside it; stages 15, 17-19 and 21-22 worst), and at stages 22 and 23 there is no stump in the outline
//   at all, so the cord began in empty paper short of the belly. It also began in the middle of the sac, inside the amnion's circle,
//   ran as a loose band across the chorionic space, and the body rung did not show it at all. Here the root is found on the OUTLINE
//   itself, every frame: a ray from the belly base through the stump's tip (or, with no stump, to the belly wall) up to its first
//   exit from the outline. That point is the umbilical ring; it is on the traced skin at every stage and every blend, so the cord
//   cannot float. The amnion's bag is drawn as one curve that turns into the cord's covering at the ring.
//
// SECOND PASS (what the first pass left failing, and what is done about it; nothing here adds a fact to the sheet below)
//   The cord is drawn as ONE tube, in front of the body, from the umbilical ring to the chorionic plate: a covering with a rim (paint, with the dotted pencil of
//   the amnion's line laid on it), a pale wash inside, and in it the yolk stalk, the vessels and the loop of gut. The amnion's bag ends on the first two
//   points of the rim and its line runs on along both sides of the cord, so the covering is visibly the same skin. The tube starts at the station of the traced
//   stump where the stump still has about the width of the cord (stages 14-21; the two skin points there are the rim's first points) and covers the stump from
//   there to its tip; only the part of the traced lobe within 2.6 cord widths of the stump's axis is taken for stump, the rest of the lobe is the belly and
//   stays body. At the plate the tube opens into a trumpet whose rim turns onto the wall and runs along it, and the vessels gather at the insertion and
//   fan out over the plate.
//   THIRD PASS (yolk sac and stalk, corpus note 55; the sheet below is corrected and extended): the stalk is no longer one unbroken line to the end.
//   Stages 11-12: the broad neck (the gut opens widely into the vesicle, narrowing through 12); stage 13: a slender stalk with a lumen (a pale core line) with the vitelline artery
//   and vein beside it; stage 14: still open, inside the base of the cord; stage 15 (35-37 days): the duct is interrupted: two pieces with tapered ends that draw back, gone at 16; the
//   far part of the artery goes between 16.0 and 16.95; the vein stays, a thin line of its own (no casing, a slight waver), to the end of the stage-22 week and thinning to a short
//   tail at the sac by the end of stage 23. The stalk lies OUTSIDE the cord at stage 15 and INSIDE it at stage 16 (JIN22 figs 1, 3, 4: 7.5 mm and 9-10 mm crown-rump), and as SAD
//   elsewhere (the stalk in the cord's root, the vesicle outside); once the duct is gone only the vein goes out, early on the cord. The vesicle lies free in the chorionic cavity:
//   beside the cord's root, on its upper side, the sac's wall 2.34 mm from the body from stage 14 (KUB21: the smaller of two means), never less than 1 mm there where the room allows
//   and never within 0.45 mm of the chorion; from stage 22.4 to 23.5 it turns pear-shaped (MOO's photograph of week 10). The amnion's margin is capped at 2.4 mm so that the sac lies
//   outside it. The vesicle's size is passed in by the scene (by stage, see c10.js).
//   The lines that are ours and have to be followed by the eye are drawn as thin brush lines (paint), because the pencil of the hand is dotted for what is
//   made up (README, rule 3) and a dotted line cannot be followed; the dotted pencil stays on the rim as the amnion's line.
//
// DRAWING SHEET (per stage; AGE = days after fertilisation as the scene counts; OM = O'Rahilly & Mueller 1987,
//   library/extracted/anat/orahilly-mueller-developmental-stages-1987.txt; LAR = Larsen 6e 2021; SAD = Sadler (Langman) 15e; CAR = Carlson;
//   notes = womb-surround-corpus/notes/; the ids below are those of note 55, section 1: SOF15 = Soffers et al. 2015, BMC Dev Biol 15:31; HIK17 = Hikspoors et al. 2017, J Anat 231;
//   JIN22 = Jin et al. 2022, Anat Cell Biol 55:356; GOH23 = Goh et al. 2023, Science (yolk sac cell atlas); CIN17 = Cindrova-Davies et al. 2017, PNAS 114; KUB21 = Kurban et al. 2021, J Ultrasound;
//   OUY = Ouyang 2020 (note 31 s3a); BUR25 = Burton 2025 (note 31 s3b); MOO = Moore/Persaud, Embryologie; JAU91, STA96, TAN12b, DEG21 = abstracts only (note 55 s B2, E, A4))
//   STRUCTURE                       WHAT IS DRAWN                                                       SOURCE (and register)
//   11 (28-30 d)  connecting stalk  a short broad stalk from the tail end, with the allantois (a fine duct) and the umbilical vessels
//                                   (arteries from early in week 4; large vascular channels in the stalk)  OM stage 11 (line 9722: "bulbous
//                                   caudal tip with connecting stalk at the rear"; line 10341); LAR 3916-3918, 11694.  specimens, textbooks
//                 yolk stalk       the umbilical vesicle opens WIDELY into the gut: a broad neck from the belly to the vesicle, which lies
//                                   outside the amnion in the exocoelom (the chorionic cavity) and is about as large as the embryo is long
//                                   (about 3 mm at 5 weeks from the last period, a review's figure, BUR25 via note 31 s3b, cited: the 1987 age of stage 11 is 5 w 3 d, note 55
//                                   s2; the old sheet's "3.7 mm at week 6" belongs to stages 13-15; embryo 3.2 mm: specimens)
//                                   OM 9754 (stage 11: "the umbilical vesicle still opens widely into the gut")
//                 amnion           close round the body, still intact; "sparse amniochorionic reticular strands" in the exocoelom: OM 14397 is STAGE 14 (fig. 14-2,
//                                   specimen 8141, 32 d), not stage 11 as the old sheet had it
//   12 (29-31 d)  as 11, narrowing: "what had been a wide opening between gut and umbilical vesicle now begins to narrow down so that an umbilical stalk is taking form"
//                 (OM 11140); the 22-somite embryo (Girgis) still "opens rather widely into gut" (OM 12290, a STAGE 12 specimen: the old sheet filed it under 11);
//                 the 24-25 somite one is "compressed rostrocaudally, i.e., early umbilical stalk" (OM 12330, STAGE 12, not 13), the 30-somite one has "a vitelline duct" (OM 12047);
//                 stalk still at the tail
//   13 (30-33 d)  the opening between gut and vesicle is "a slender, vascularized stalk. Its junction with the gut endoderm is sharply marked" (OM 12589-12600; "the stalk of
//                 the umbilical vesicle has become slender and longer", OM 13738: both STAGE 13, the old sheet filed the second under 14-15); "maximum development of the
//                 umbilical vesicle" (OM 13403); "the amnion closes in and ensheathes the connecting stalk, the coelomic cavity and the
//                 stalk of the umbilical vesicle. This marks the beginning of the umbilical cord" (OM 12596-12604, stage 13).  The root of
//                 the stalk goes to the umbilical ring (the picture slides it from the tail end to the ring between stages 12.6 and 14:
//                 ours; sources say the caudal fold carries the stalk forward, LAR 3916).  Sac 3.7 mm (week 6, OUY, via note 31 s3a)
//   14 (33-35)    the duct is still open inside the umbilicus, with the vitelline artery and the right vitelline vein in the mesenchyme round it (SOF15 fig. 2, CS14 embryo s2201;
//                 serial sections and 3D reconstructions of preserved embryos); sac "immersed in coelomic fluid ... highly vascular wall", "the amnion is still intact"
//                 (OM 14397, fig. 14-2); sac 3.7 mm
//   15 (35-37)    "The vitelline duct became interrupted at CS15 (35-37 days)" (SOF15); "ceased to exist at ~35 days" (HIK17, from SOF15); JIN22 (20 embryos CS15-19, 7.5-20 mm CRL,
//                 miscarriage and ectopic material): no epithelial duct continuous with the gut in any; the sac remnant goes first, then the artery, the vein stays (free "at 9-10 weeks",
//                 the authors' unpublished data: `claimed`); stalk and remnant OUTSIDE the cord at 7.5 mm CRL (fig. 1), INSIDE at 9 and 10 mm (figs 3, 4): the length-to-stage match
//                 is ours.  The covering of the cord IS amnion (LAR 5781-5782, "amnion takes origin from the umbilical ring surrounding the roots of the vitelline duct and
//                 connecting stalk"); vesicle between amnion and chorion (SAD figs 8.1, 8.9: yolk sac and "extremely long vitelline duct" lie in the chorionic cavity; LAR instead
//                 keeps the vesicle inside the sheath: the sources differ).  Sac 3.7 mm
//   16-17 (37-42) the gut loop begins to herniate into the root of the cord, "without rotation or coils" at stage 17 (OM 18960): weeks 6 to
//                 10 (SAD "6th to 10th weeks", LAR "sixth to tenth", corpus note 36 s3i; one horizon series puts the start at stage 17).
//                 Stage 16 (37-40 d): "the vitelline artery no longer extended as a patent vessel into the periductal mesenchyme" (SOF15); the open duct is gone ("no longer present as
//                 open duct", SOF15 CS16); the right vitelline vein is a free vessel (SOF15 fig. 2g).  The loop no longer carries the yolk stalk from its tip (SOF15: duct and artery
//                 were at the loop's apex at stage 14; by 16 the duct is not open): only the vein runs out.  Sac 4.3 mm at stages 16 and 17 (week 7)
//   14-18         right umbilical vein fading: gone "week 5" (SAD), "week 6" (England), "by week 7" (O'Rahilly & Mueller 1987), "second month"
//                 (LAR): four strands before, three after, the fading spread over stages 14.5-18.5 (ours; note 36 s3 row "right umbilical vein")
//   18-23 (42-58) the cord lengthens and begins to coil: "Gradual lengthening ... during the first trimester is accompanied by coiling" (SHE21,
//                 note 31 s6b); loop of gut still in the cord at the end of week 8 in every book (note 36 s4); the vesicle a free ball near the child, joined by a thin vein (the old sheet
//                 had a small ball on a long thread against the chorion: not what note 55 supports: sac-to-embryo distance on scans 2.3-4.0 mm mean, KUB21; "never makes contact" with
//                 the chorion, BUR25, CIN17); its size by stage from the week the 1987 ages give it (note 55 s2; OUY): 4.8 mm at stages 18-19 (week 8), 5.0 at 20-22 (week 9), 5.3 at
//                 23 (week 10; "pear-shaped remnant about 5 mm", MOO); on scans it is gone after about 12 weeks (STA96, abstract), see chapter 11; vessels: two arteries and one vein
//                 (LAR 11815, CAR 3711)
//   insertion     the cord meets the chorionic plate, the side of the chorion with the long villi (chorion frondosum, SAD fig 8.1); the amnion
//                 turns from the cord onto the plate; the first vessels of the plate fan out from the insertion (textbook; the placenta at
//                 term: LAR fig 6.x, CAR 3701; for these weeks the plate is a thin sheet, note 31 s4)
//   SIZES USED:   half width of the cord, as a fraction of the stage's greatest length (specimens): from the stump of each traced mesh at
//                 stages 14-20 (0.040, 0.045, 0.036, 0.030: by eye, figures-body.js); stages 11-13 broad (0.075 to 0.06) and 21-23
//                 widening (0.036 to 0.044): ours. No source gives a cord length or width for weeks 4 to 8 (the first measure is at 13
//                 weeks from the last period: Wharton's jelly area 16.3 mm2, median, ultrasound in living women, n 18, BAR11 via note 31 s6a;
//                 the cord drawn stays thinner than that). Length: whatever the child's place in the sac gives (ours).
//
// WHAT THE SAC DOES (hold-card text in c10.js): first blood cells and vessels (ORM87 blood islands from stage 6; GOH23: first red cells only from the sac, liver pale before stage 14),
//   germ cells in its wall (ORM87 "perhaps by stage 8 and certainly by stage 11"), nutrient uptake and protein making read from genes of 9 human first-trimester sacs (CIN17, `inferred`: no human
//   transport data, BUR25); the blood work passes to the liver at 7 weeks after fertilisation (GOH23; MOO week 6, LAR day 60: `contested`); the nutrient genes run to about 7 weeks, then stress and
//   death genes (GOH23). Both atlas papers were read in full for note 55.
//
// STANDING: the line of the cord, its path, thickness, coils and the vessels' course are ours (`invented`; rim in dotted pencil over paint, the rest paint); the vesicle's size is
//   measured in living women (`woman`); the stump's place and width come from the traced meshes of preserved specimens, but the cord drawn
//   on them is the weaker hand. All of it is listed in the scene's `invented` array.

import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sstep = smoothstep;
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const hyp = Math.hypot;
const norm = (v) => { const l = hyp(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const tab = (T, S) => { // piecewise linear through [[stage, value], ...]
  if (S <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (S <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (S - T[i - 1][0]) / (T[i][0] - T[i - 1][0]));
  return T[T.length - 1][1];
};

// half width of the cord in chord units (see SIZES USED), margin of the amnion round the body (fraction of the greatest length: ours)
const HW = [[11, 0.075], [12, 0.07], [13, 0.06], [14, 0.04], [16, 0.045], [18, 0.036], [20, 0.032], [21, 0.036], [22, 0.04], [23, 0.044]];
const AMN = [[11, 0.05], [13, 0.07], [14, 0.09], [16, 0.12], [19, 0.15], [23, 0.2]];

// ---------------------------------------------------------------- geometry on the traced outline (millimetres, the body's frame)
function inside(p, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
function rayExit(s, d, poly) { // distance along the ray from s (inside) to its first crossing of the outline
  let best = Infinity;
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    const ex = b[0] - a[0], ey = b[1] - a[1], den = d[0] * ey - d[1] * ex;
    if (Math.abs(den) < 1e-12) continue;
    const t = ((a[0] - s[0]) * ey - (a[1] - s[1]) * ex) / den, u = ((a[0] - s[0]) * d[1] - (a[1] - s[1]) * d[0]) / den;
    if (t > 1e-6 && u >= 0 && u <= 1 && t < best) best = t;
  }
  return best;
}
const nearestIdx = (p, poly) => { let b = 1e18, bi = 0; for (let i = 0; i < poly.length; i++) { const d = (poly[i][0] - p[0]) ** 2 + (poly[i][1] - p[1]) ** 2; if (d < b) { b = d; bi = i; } } return bi; };
function outwardNormal(poly, idx, k) { // the skin's normal at a (fractional) index, pointing out of the body
  const n = poly.length, i0 = Math.floor(idx), f = idx - i0;
  const P = (j) => poly[((j % n) + n) % n];
  const p = [lerp(P(i0)[0], P(i0 + 1)[0], f), lerp(P(i0)[1], P(i0 + 1)[1], f)];
  const a = P(i0 - 3), b = P(i0 + 4);
  let nv = norm([b[1] - a[1], -(b[0] - a[0])]);
  if (inside([p[0] + nv[0] * 0.03 * k, p[1] + nv[1] * 0.03 * k], poly)) nv = [-nv[0], -nv[1]];
  return { p, n: nv };
}

// The roots of the child's line, on the outline of the body at stage S. The traced meshes of stages 14 to 21 carry the cut stump of the cord as a
// lobe of the outline: its tip is the farthest outline point along the stump's axis (from the belly base towards the by-eye tip landmark) within a
// narrow band. At stages 22 and 23 there is no lobe and the tip is the belly wall itself. The ring is the stump's base (where the skin ends: the
// middle of the chord between the two outline points where the lobe leaves the skin), or the tip when there is no stump. `at(f)` slides the root of
// the cord along the skin from the tail end (f = 0) to the tip (f = 1).
export function cordRoots(B) {
  const k = B.k, poly = B.outline, n = poly.length;
  // the tip: the outline point nearest to the by-eye tip landmark (the landmark itself can lie up to 0.06 of the chord off the outline)
  const tipI = nearestIdx(B.cord, poly);
  const tip = poly[tipI];
  // the base of the stump: the landmark of the traced mesh (stage 14 on); before stage 14 the meshes give none, and the base grows out of the tip
  // towards the stage 14 place as the stump grows (ours)
  const b14 = B.mm([-0.26, 0.0]);
  const base = B.S >= 14 ? B.cordBase : [lerp(tip[0], b14[0], sstep(13, 14, B.S)), lerp(tip[1], b14[1], sstep(13, 14, B.S))];
  const al0 = hyp(tip[0] - base[0], tip[1] - base[1]);
  const meas = norm([tip[0] - base[0], tip[1] - base[1]]), def = norm([-1, 0.3]);
  const axis = norm([lerp(def[0], meas[0], sstep(0.02 * k, 0.07 * k, al0)), lerp(def[1], meas[1], sstep(0.02 * k, 0.07 * k, al0))]);
  const best = (tip[0] - base[0]) * axis[0] + (tip[1] - base[1]) * axis[1];
  const stumpLen = Math.max(0, best);
  const wst = sstep(0.04 * k, 0.1 * k, stumpLen); // 0: no stump, 1: a stump
  const dir = axis;
  // the lobe: the run of outline points beyond the base line round the tip. The tube of the cord starts a little behind the tip, at the station where
  // the lobe still has about the width of the cord: the two skin points there are its first rim points, and the width of the lobe from there to the tip
  // (`prof`, millimetres, the widest it is from each station on) is what the tube must cover so that no edge of the traced stump shows.
  let lobe = null, ends = null, stMid = null, prof = null, stLen = 0;
  if (wst > 0.02) {
    const proj = (p) => (p[0] - base[0]) * axis[0] + (p[1] - base[1]) * axis[1];
    const perp = (p) => (p[0] - base[0]) * axis[1] - (p[1] - base[1]) * axis[0];
    let a = tipI, b = tipI, c = 0;
    while (c < 70 && proj(poly[(a - 1 + n) % n]) > 0) { a = (a - 1 + n) % n; c++; }
    c = 0;
    while (c < 70 && proj(poly[(b + 1) % n]) > 0) { b = (b + 1) % n; c++; }
    const run = [];
    for (let i = a; ; i = (i + 1) % n) { run.push(poly[i]); if (i === b) break; }
    if (run.length > 3 && run.length < 100) {
      lobe = run;
      // only the part of the lobe within a corridor about the stump's axis is the stump; what lies wider is the belly's own bulge and stays body
      const hm = tab(HW, B.S) * k, Wm = 2.6 * hm, d0 = Math.min(1.7 * hm, 0.7 * stumpLen), ps = best - d0, p0 = perp(tip);
      const inb = run.filter((p) => Math.abs(perp(p) - p0) <= Wm);
      let pL = null, pR = null;
      for (const p of inb) {
        const dd = Math.abs(proj(p) - ps);
        if (perp(p) >= p0) { if (!pL || dd < pL[1]) pL = [p, dd]; } else if (!pR || dd < pR[1]) pR = [p, dd];
      }
      const synth = (sg) => [tip[0] - axis[0] * d0 + sg * axis[1] * Wm, tip[1] - axis[1] * d0 - sg * axis[0] * Wm];
      ends = [pL ? pL[0] : synth(1), pR ? pR[0] : synth(-1)];
      stMid = [(ends[0][0] + ends[1][0]) / 2, (ends[0][1] + ends[1][1]) / 2];
      stLen = Math.max(1e-6, best - proj(stMid));
      const pm = perp(stMid), chord = hyp(ends[0][0] - ends[1][0], ends[0][1] - ends[1][1]) / 2;
      prof = [];
      for (let i = 0; i < 6; i++) {
        const t = proj(stMid) + (stLen * i) / 5;
        let m = Math.max(chord * 0.999, hm);
        for (const p of inb) if (proj(p) >= t - 1e-9) m = Math.max(m, Math.abs(perp(p) - pm));
        prof.push(Math.min(m, Wm * 1.05));
      }
      for (let i = 1; i < 6; i++) prof[i] = Math.min(prof[i], prof[i - 1]); // the cumulative maximum can only fall towards the tip
    }
  }
  const bs = stMid ?? base;
  const ring = [lerp(tip[0], bs[0], wst), lerp(tip[1], bs[1], wst)];
  let iT = nearestIdx(B.rump, poly);
  if (iT <= tipI + 8) iT = Math.min(n - 1, tipI + 30);
  const at = (f) => {
    const idx = lerp(iT, tipI, clamp(f));
    const o = outwardNormal(poly, idx, k);
    const g = norm([lerp(o.n[0], dir[0], clamp(f)), lerp(o.n[1], dir[1], clamp(f))]);
    return { p: o.p, d: g };
  };
  return { ring, tip, dir, iR: tipI, iT, at, tail: at(0), halfMm: tab(HW, B.S) * k, stumpLen, wst, lobe, ends, prof, stLen };
}

// the amnion's bag round the body (open curve, millimetres, body frame): the envelope of the outline with a margin, pulled in to the ring where
// it turns into the cord's covering. Returns { pts, c (centre), corners: [left, right] }.
function bagMm(B, ring, dirR, margin, w1) {
  const poly = B.outline, k = B.k, NA = 72;
  let cx = 0, cy = 0;
  for (const p of poly) { cx += p[0]; cy += p[1]; }
  cx /= poly.length; cy /= poly.length;
  let env = new Array(NA).fill(0);
  for (const p of poly) {
    const a = Math.atan2(p[1] - cy, p[0] - cx), r = hyp(p[0] - cx, p[1] - cy);
    const j = Math.round(((a + Math.PI) / TAU) * NA) % NA;
    for (let q = -1; q <= 1; q++) { const jj = (j + q + NA) % NA; if (r > env[jj]) env[jj] = r; }
  }
  for (let pass = 0; pass < 3; pass++) env = env.map((_, j) => 0.25 * env[(j + NA - 1) % NA] + 0.5 * env[j] + 0.25 * env[(j + 1) % NA]);
  const ringA = Math.atan2(ring[1] - cy, ring[0] - cx), ringR = hyp(ring[0] - cx, ring[1] - cy);
  const nrm = [-dirR[1], dirR[0]];
  const cL = [ring[0] + nrm[0] * w1, ring[1] + nrm[1] * w1], cR = [ring[0] - nrm[0] * w1, ring[1] - nrm[1] * w1];
  const d0 = Math.asin(clamp(w1 / Math.max(ringR, 1e-6), 0, 0.9)) * 1.05, th = 0.95;
  const list = [];
  for (let j = 0; j < NA; j++) {
    const a = -Math.PI + ((j + 0.5) / NA) * TAU;
    const dl = wrapA(a - ringA), ad = Math.abs(dl);
    if (ad < d0) continue;
    const rb = env[j] + margin * 0.9;
    const r = lerp(Math.min(ringR, rb), rb, sstep(d0, th, ad));
    list.push({ dl, p: [cx + Math.cos(a) * r, cy + Math.sin(a) * r] });
  }
  list.sort((a, b) => a.dl - b.dl); // from the clockwise side of the ring (dl small positive) round to the other
  const pos = list.filter((q) => q.dl > 0), neg = list.filter((q) => q.dl < 0);
  const seq = pos.concat(neg).map((q) => q.p); // dl > 0 first (ascending), then dl < 0 (ascending from -pi)
  // the start sits beside the corner on the dl > 0 side: pick the corner whose angle about c is larger
  const ang = (q) => wrapA(Math.atan2(q[1] - cy, q[0] - cx) - ringA);
  const first = ang(cL) > ang(cR) ? cL : cR, last = first === cL ? cR : cL;
  return { pts: [first, ...seq, last], c: [cx, cy], corners: [cL, cR] };
}

// a smooth curve through points (Catmull-Rom), `sub` points per span
function curve(pts, sub = 6) {
  const n = pts.length;
  if (n < 3) return pts.map((p) => [p[0], p[1]]);
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    for (let q = 0; q < sub; q++) {
      const t = q / sub, t2 = t * t, t3 = t2 * t;
      const c = (a, b, cc, d) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
      out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push([pts[n - 1][0], pts[n - 1][1]]);
  return out;
}

// ---------------------------------------------------------------- the whole line, in world units
// P: { R, pa, rWall(a), ax, ay, W(p) (mm to world), U, D, S, B (bodyAt), yolkMm, sc (view scale), thin, mode }
export function lineGeometry(P) {
  const { R, pa, rWall, U, D, S, B, W } = P;
  const sc = P.sc || 1;
  const rt = cordRoots(B);
  const Wd = (p, d) => { const a = W(p), b = W([p[0] + d[0], p[1] + d[1]]); return norm([b[0] - a[0], b[1] - a[1]]); };
  const cw = rt.halfMm * U;                                   // half width of the cord, world
  const ringW = W(rt.ring), tipW = W(rt.tip), ringD = Wd(rt.tip, rt.dir);
  // the root of the cord: at the tail end at first, at the tip of the stump (the ring's outer end) from stage 14
  const f = sstep(12.6, 14.0, S);
  const root = rt.at(f), P0 = W(root.p), T0 = Wd(root.p, root.d);
  const wR = rt.wst * sstep(0.8, 1, f); // how much of the stump is in use as the root of the cord
  const ae = pa, pw = rWall(ae) - 1.5, Pe = [Math.cos(ae) * pw, Math.sin(ae) * pw], Te = [Math.cos(ae), Math.sin(ae)];
  const L = hyp(Pe[0] - P0[0], Pe[1] - P0[1]) || 1;
  const NC = 56;
  const slack = (0.03 + 0.12 * sstep(30, 58, D)) * (0.2 + 0.8 * sstep(13.4, 17, S));
  const waves = 1.5 + 1.2 * sstep(30, 58, D);
  const hk = 0.36 * L;
  const bez = (u) => {
    const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3;
    const C1 = [P0[0] + T0[0] * hk, P0[1] + T0[1] * hk], C2 = [Pe[0] - Te[0] * hk, Pe[1] - Te[1] * hk];
    return [a * P0[0] + b * C1[0] + c * C2[0] + d * Pe[0], a * P0[1] + b * C1[1] + c * C2[1] + d * Pe[1]];
  };
  const main = [];
  for (let i = 0; i <= NC; i++) main.push(bez(i / NC));
  const mn = main.map((_, i) => { const a = main[Math.max(0, i - 1)], b = main[Math.min(NC, i + 1)]; return norm([-(b[1] - a[1]), b[0] - a[0]]); });
  for (let i = 0; i <= NC; i++) { // the meander, along the normal; zero at both ends
    const u = i / NC, wob = Math.sin(u * Math.PI * waves + 0.6) * L * slack * Math.sin(Math.PI * u);
    main[i] = [main[i][0] + mn[i][0] * wob, main[i][1] + mn[i][1] * wob];
  }
  // the stump: from the ring (the base of the stump on the skin) to the tip, along the stump's own axis; the cord's tube starts at the ring and
  // covers the stump, so no edge of the traced lobe shows. Without a stump the tube starts on the skin itself.
  const pre = [];
  let Ls = 0;
  if (wR > 0.02) {
    const st = [lerp(P0[0], ringW[0], wR), lerp(P0[1], ringW[1], wR)];
    Ls = hyp(P0[0] - st[0], P0[1] - st[1]);
    const c = [P0[0] - T0[0] * Ls * 0.5, P0[1] - T0[1] * Ls * 0.5];
    for (let j = 0; j < 5; j++) { const u = j / 5, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, d = u * u; pre.push([a * st[0] + b * c[0] + d * P0[0], a * st[1] + b * c[1] + d * P0[1]]); }
  }
  const nPre = pre.length, cp = pre.concat(main), N = cp.length - 1;
  const nr = cp.map((_, i) => { const a = cp[Math.max(0, i - 1)], b = cp[Math.min(N, i + 1)]; return norm([-(b[1] - a[1]), b[0] - a[0]]); });
  const sArc = [0];
  for (let i = 1; i <= N; i++) sArc.push(sArc[i - 1] + hyp(cp[i][0] - cp[i - 1][0], cp[i][1] - cp[i - 1][1]));
  const Lc = sArc[N] || 1;
  const uM = (i) => clamp((i - nPre) / NC); // 0 at the tip, 1 at the plate
  // the loop of gut in the root of the cord (from about stage 16.6; the books: weeks 6 to 10)
  const gutA = sstep(16.4, 18.4, S);
  const lenG = cw * (3.2 + 4.2 * sstep(17, 23, S)), ampG = (0.8 + 1.0 * sstep(17, 22, S)) * gutA;
  const bulge = (s) => ampG * Math.pow(Math.sin(Math.PI * clamp(s / lenG, 0, 1)), 0.8);
  // half width of the tube along it: the stump's own width at the root (so the tube covers the lobe), the cord's width beyond, the swelling round the
  // gut loop, and the flare into the chorionic plate
  const flare = (s) => cw * (1 + 0.32 * Math.exp(-Math.pow(s / (2.4 * cw), 2))); // the skin's flare at the ring
  const padW = 1.8 / sc;
  const profAt = (s) => { // the lobe's width (world) at arc length s along the stump, with a hair of margin
    const q = clamp(s / Math.max(Ls, 1e-6)) * 5, i = Math.min(4, Math.floor(q));
    return lerp(rt.prof[i], rt.prof[i + 1], q - i) * U + padW;
  };
  const rootW = (s) => {
    const fl = flare(s);
    if (wR < 0.02 || Ls < 1e-6 || !rt.prof) return fl;
    const wS = s <= Ls ? profAt(s) : lerp(profAt(Ls), fl, sstep(0, 1.8 * cw, s - Ls));
    return lerp(fl, Math.max(fl, wS), wR);
  };
  const hw = [];
  for (let i = 0; i <= N; i++) {
    const s = sArc[i], u = uM(i);
    let w = Math.max(rootW(s), flare(s) * (1 + bulge(s)));
    w *= 1 + 1.3 * Math.pow(sstep(0.88, 1, u), 2); // the cord opens into the plate
    hw.push(w);
  }
  const A = [], Bk = [];
  for (let i = 0; i <= N; i++) { A.push([cp[i][0] + nr[i][0] * hw[i], cp[i][1] + nr[i][1] * hw[i]]); Bk.push([cp[i][0] - nr[i][0] * hw[i], cp[i][1] - nr[i][1] * hw[i]]); }
  if (rt.ends && wR > 0.3) { // the first rim points sit on the two skin points where the stump leaves the skin
    const pA = W(rt.ends[0]), pB = W(rt.ends[1]);
    const d1 = hyp(A[0][0] - pA[0], A[0][1] - pA[1]) + hyp(Bk[0][0] - pB[0], Bk[0][1] - pB[1]);
    const d2 = hyp(A[0][0] - pB[0], A[0][1] - pB[1]) + hyp(Bk[0][0] - pA[0], Bk[0][1] - pA[1]);
    const [qa, qb] = d1 <= d2 ? [pA, pB] : [pB, pA];
    A[0] = [lerp(A[0][0], qa[0], wR), lerp(A[0][1], qa[1], wR)];
    Bk[0] = [lerp(Bk[0][0], qb[0], wR), lerp(Bk[0][1], qb[1], wR)];
  }
  const idxAt = (s) => { let i = 0; while (i < N && sArc[i + 1] < s) i++; return i; };
  const ptAt = (s) => { const i = idxAt(s), t = clamp((s - sArc[i]) / Math.max(1e-6, sArc[Math.min(N, i + 1)] - sArc[i])); const j = Math.min(N, i + 1); return [lerp(cp[i][0], cp[j][0], t), lerp(cp[i][1], cp[j][1], t)]; };
  // amnion bag (world): turns into the cord's covering at the ring; its two ends are the first points of the cord's rim
  const margin = Math.min(tab(AMN, S) * B.glMm, 2.4); // millimetres; never wider than the nearest the sac was measured to lie (below)
  const rootMm = [lerp(root.p[0], rt.ring[0], wR), lerp(root.p[1], rt.ring[1], wR)];
  const bm = bagMm(B, rootMm, root.d, margin, hw[0] / U);
  let bag = bm.pts.map(W);
  bag = bag.map((q) => { // keep the bag inside the chorion: it may press the wall late, never pass it
    const a = Math.atan2(q[1], q[0]), r = hyp(q[0], q[1]), lim = rWall(a) - 0.045 * R;
    return r > lim ? [Math.cos(a) * lim, Math.sin(a) * lim] : q;
  });
  const bagC = W(bm.c);
  const firstIsA = hyp(bag[0][0] - A[0][0], bag[0][1] - A[0][1]) <= hyp(bag[0][0] - Bk[0][0], bag[0][1] - Bk[0][1]);
  bag[0] = firstIsA ? A[0] : Bk[0];
  bag[bag.length - 1] = firstIsA ? Bk[0] : A[0];
  const bagLead = [(firstIsA ? A : Bk).slice(1, 4).reverse(), (firstIsA ? Bk : A).slice(1, 4)]; // the rim's first stretch, so the line runs on into the cord
  // gut loop: a hairpin tube lying in the bulge, apex towards the placenta
  let gut = null;
  if (gutA > 0.02) {
    const wb = cw * (1 + ampG * 0.85), tube = wb * 0.2, sa = lenG * 0.8;
    const NG = 14;
    const wig = sstep(19.5, 22.5, S);
    const pathAt = (side, u) => { // u 0..1 from the ring to the apex, then the apex arc handled apart
      const s = u * sa;
      return { s, t: side * wb * 0.36 * (1 + 0.1 * Math.sin(u * 5 + side)) + side * wb * 0.1 * wig * Math.sin(u * 9) };
    };
    const place = (s, t) => { const i = idxAt(s), p = ptAt(s); return [p[0] + nr[i][0] * t, p[1] + nr[i][1] * t]; };
    const up = [], dn = [];
    for (let i = 0; i <= NG; i++) { const q = pathAt(1, i / NG); up.push(place(q.s, q.t)); }
    for (let i = 0; i <= NG; i++) { const q = pathAt(-1, i / NG); dn.push(place(q.s, q.t)); }
    const apexArc = [];
    for (let i = 1; i < 6; i++) { const a = (i / 6) * Math.PI; apexArc.push(place(sa + Math.sin(a) * wb * 0.36, wb * 0.36 * Math.cos(a))); }
    const centre = up.concat(apexArc, dn.slice().reverse());
    const inner = [], outer = [];
    for (let i = 0; i < centre.length; i++) {
      const a = centre[Math.max(0, i - 1)], b = centre[Math.min(centre.length - 1, i + 1)];
      const nn = norm([-(b[1] - a[1]), b[0] - a[0]]);
      inner.push([centre[i][0] + nn[0] * tube, centre[i][1] + nn[1] * tube]);
      outer.push([centre[i][0] - nn[0] * tube, centre[i][1] - nn[1] * tube]);
    }
    const apex = place(sa + wb * 0.36, 0);
    gut = { centre, band: inner.concat(outer.reverse()), apex, c: place(lenG * 0.5, 0), r: wb, sApex: sa + wb * 0.36 };
  }
  // the twist: turns along the whole cord (ours), none while it is a short stalk
  const turns = 3.4 * sstep(34, 58, D) * sstep(14, 18, S);
  // the strands: two arteries, the left vein, the right vein (fading, stages 14.5 to 18.5)
  const rv = 1 - sstep(14.5, 18.5, S);
  const strands = [
    { id: 'a1', col: PALETTE.brick, ph: 0, base: 0.62, wt: 0.9 },
    { id: 'a2', col: PALETTE.brick, ph: (2 * Math.PI) / 3, base: -0.62, wt: 0.9 },
    { id: 'v1', col: PALETTE.dusk, ph: (4 * Math.PI) / 3, base: 0.0, wt: 1.25 },
    { id: 'v2', col: PALETTE.dusk, ph: Math.PI, base: 0.22, wt: 1.0, fade: rv },
  ].map((s) => {
    const pts = [], depth = [];
    const tw = clamp(turns / 0.5);
    for (let i = 0; i <= N; i++) {
      const u = uM(i), ph = turns * TAU * u + s.ph;
      const hwI = hw[i] / ((1 + bulge(sArc[i])) * (1 + 1.3 * Math.pow(sstep(0.88, 1, u), 2))); // the strands keep to the cord proper, under the bulge, and gather at the insertion
      const off = hwI * 0.55 * ((1 - tw) * s.base + tw * Math.sin(ph)) * (1 - 0.92 * sstep(0.84, 1, u));
      pts.push([cp[i][0] + nr[i][0] * off, cp[i][1] + nr[i][1] * off]);
      depth.push(tw > 0.05 ? Math.cos(ph) : 1);
    }
    return { ...s, pts, depth };
  });

  // ------------------------------------------------ the yolk stalk and the vesicle
  // The vesicle lies free in the chorionic cavity, close to the child: ultrasound in living women measured the distance between the sac and the
  // fetal pole (KUB21: 3.95 mm girls, 2.34 mm boys, mean; 1 to 16 mm seen; weeks 6-9, table to 10). The picture takes the larger mean, 3.95 mm, from
  // the stage the paper's weeks begin (about stage 14) and a shorter gap before (ours), measured from the sac's wall to the body's outline; the place
  // is found by walking out from where the stalk leaves the cord until that gap is met, with a clear space (0.8 mm) kept to the chorion, which the
  // human sac never touches. A plain function of the stage and the geometry, no jumps.
  const yr = (P.yolkMm / 2) * U;
  const wsx = sstep(13.6, 14.2, S); // 0: the wide neck from the ring; 1: the stalk leaves the cord's course
  const kout = sstep(14.7, 15.0, S) * (1 - sstep(15.9, 16.3, S)); // stage 15 (CRL 7.5 mm): stalk outside the cord (JIN22 fig. 1); stages 16 (9-10 mm): inside (figs 3, 4)
  // the stalk leaves the cord where the cord has come out of the amnion's bag for good (so that the vesicle lies outside the bag, as the books have it)
  let sOut = 0;
  for (let i = N; i > 0; i--) {
    let m = 1e18;
    for (let j = 0; j < bag.length; j++) { const d = hyp(cp[i][0] - bag[j][0], cp[i][1] - bag[j][1]); if (d < m) m = d; }
    if (inside(cp[i], bag) || m < hw[i] + 0.8 * U) { sOut = sArc[Math.min(N, i + 1)]; break; }
  }
  let sLeave = lerp(S >= 14 ? sOut : 0, Math.min(sOut, 0.9 * cw), kout);
  sLeave = Math.min(sLeave, Lc * 0.5, lerp(Lc, 2.8 * cw, sstep(16, 16.6, S))); // once the duct is gone only the vein goes out, and it leaves early
  const il = idxAt(sLeave);
  const cT = norm([cp[Math.min(N, il + 1)][0] - cp[il][0], cp[Math.min(N, il + 1)][1] - cp[il][1]]);
  const sP = ptAt(sLeave);
  const startP = [lerp(ringW[0], sP[0], wsx), lerp(ringW[1], sP[1], wsx)];
  const startT = norm([lerp(ringD[0], cT[0], wsx), lerp(ringD[1], cT[1], wsx)]);
  // inside the cord: the stalk runs from the ring along the cord's course to where it leaves, nearer the edge on the side of the vesicle as it goes
  const stalkIn = [];
  if (S >= 12.7) {
    const nIn = Math.max(2, Math.min(24, Math.ceil(sLeave / (0.7 * cw + 1))));
    for (let j = 0; j <= nIn; j++) {
      const s = (sLeave * j) / nIn, i = idxAt(s), p = ptAt(s);
      const lat = (0.22 + 0.95 * sstep(sLeave - 3 * cw, sLeave, s)) * hw[i] * wsx; // (the broad neck of the first stages has no sheath to leave)
      stalkIn.push([p[0] + nr[i][0] * lat, p[1] + nr[i][1] * lat]);
    }
  }
  const X0 = stalkIn.length ? stalkIn[stalkIn.length - 1] : startP;
  // the vesicle: walk out from X0 on the side away from the body, until the gap to the body is met
  const outW = B.outline.map(W), nO = outW.length;
  const segD = (q, a, b) => { const ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey || 1e-9, t = clamp(((q[0] - a[0]) * ex + (q[1] - a[1]) * ey) / l2); return hyp(q[0] - a[0] - ex * t, q[1] - a[1] - ey * t); };
  const dBody = (q) => { let m = 1e18; for (let i = 0; i < nO; i++) { const d = segD(q, outW[i], outW[(i + 1) % nO]); if (d < m) m = d; } return m; };
  const dCord = (q) => { let m = 1e18; for (let i = 0; i <= N; i += 2) { const d = hyp(q[0] - cp[i][0], q[1] - cp[i][1]) - hw[i]; if (d < m) m = d; } return m; };
  const gapT = lerp(0.8, 2.34, sstep(11.5, 14, S)) * U, wallClr = 0.8 * U;
  // Early (the wide neck, stages 11 to 13): out from the ring along one ray, up and away from the body. Later (from the stalk): beside the cord on its upper side, at the
  // place along it where the gap to the body is met, but not past where the chorion's clear space ends: both limits only grow along the cord, so the place changes smoothly with the
  // stage (no search over directions, which jumped between two basins).
  const dEarly = norm([ringD[0] * 0.6, ringD[1] * 0.6 - 0.8]);
  const wallOk = (q) => rWall(Math.atan2(q[1], q[0])) - hyp(q[0], q[1]) - yr >= wallClr;
  let Ve = null, Vl = null;
  if (wsx < 0.999) {
    let t = yr + 0.3 * U, last = null;
    for (; t <= 30 * U; t += 0.2 * U) {
      const q = [startP[0] + dEarly[0] * t, startP[1] + dEarly[1] * t];
      if (!wallOk(q)) break;
      last = q;
      if (dBody(q) - yr >= gapT) break;
    }
    Ve = last ?? [startP[0] + dEarly[0] * (yr + 0.3 * U), startP[1] + dEarly[1] * (yr + 0.3 * U)];
  }
  if (wsx > 0.001) {
    const sMin = sLeave + 1.0 * U;
    let last = null;
    for (let sv = sMin; sv <= Lc * 0.92; sv += 0.25 * U) {
      const i = idxAt(sv), p = ptAt(sv), o = hw[i] + yr + 0.25 * U, q = [p[0] + nr[i][0] * o, p[1] + nr[i][1] * o];
      if (!wallOk(q) && last && (dBody(last) - yr >= 1.0 * U || rWall(Math.atan2(q[1], q[0])) - hyp(q[0], q[1]) - yr < 0.45 * U)) break; // (past the clear space only to keep the nearest gap seen, and never within 0.45 mm of the chorion)
      last = q;
      if (dBody(q) - yr >= gapT) break;
    }
    if (!last) { const i = idxAt(sMin), p = ptAt(sMin), o = hw[i] + yr + 0.25 * U; last = [p[0] + nr[i][0] * o, p[1] + nr[i][1] * o]; }
    Vl = last;
  }
  const V = Ve && Vl ? [lerp(Ve[0], Vl[0], wsx), lerp(Ve[1], Vl[1], wsx)] : Ve ?? Vl;
  const gapDrawn = (dBody(V) - yr) / U; // millimetres, for the card
  let hd = norm([lerp(startT[0], nr[il][0] * 0.9 + cT[0] * 0.3, wsx), lerp(startT[1], nr[il][1] * 0.9 + cT[1] * 0.3, wsx)]);
  const toV = norm([V[0] - X0[0], V[1] - X0[1]]);
  hd = norm([lerp(toV[0], hd[0], wsx * 0.5), lerp(toV[1], hd[1], wsx * 0.5)]); // the thread heads for the vesicle
  const eP = [V[0] - toV[0] * yr, V[1] - toV[1] * yr]; // where the thread meets the vesicle
  // the thread is a gentle S, longer than the straight distance (the distance measured on the scans is between sac and embryo, not the stalk's length)
  const thread = [];
  { const dd = hyp(eP[0] - X0[0], eP[1] - X0[1]), pp = [-toV[1], toV[0]], sg = hd[0] * pp[0] + hd[1] * pp[1] >= 0 ? 1 : -1, wv = 0.5 * sstep(13.4, 14.4, S);
    const c1 = [X0[0] + hd[0] * dd * 0.45 + pp[0] * dd * wv * sg, X0[1] + hd[1] * dd * 0.45 + pp[1] * dd * wv * sg];
    const c2 = [eP[0] - toV[0] * dd * 0.4 - pp[0] * dd * wv * sg * 0.9, eP[1] - toV[1] * dd * 0.4 - pp[1] * dd * wv * sg * 0.9];
    for (let i = 0; i <= 14; i++) { const u = i / 14, a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3; thread.push([a * X0[0] + b * c1[0] + c * c2[0] + d * eP[0], a * X0[1] + b * c1[1] + c * c2[1] + d * eP[1]]); } }
  { // the vesicle and its thread press the amnion's bag in (the bag keeps its two ends at the cord's rim)
    const srcs = [[V, yr + 0.25 * U]].concat(thread.filter((_, i) => i % 2 === 0).map((q) => [q, 0.3 * U]));
    for (let i = 1; i < bag.length - 1; i++) {
      let q = bag[i];
      for (const [c, r] of srcs) { const d = hyp(q[0] - c[0], q[1] - c[1]); if (d < r && d > 1e-6) q = [c[0] + ((q[0] - c[0]) / d) * r, c[1] + ((q[1] - c[1]) / d) * r]; }
      bag[i] = q;
    }
  }
  const stalk = curve(stalkIn.concat(thread.slice(1)), 4);
  const stalkCum = [0];
  for (let i = 1; i < stalk.length; i++) stalkCum.push(stalkCum[i - 1] + hyp(stalk[i][0] - stalk[i - 1][0], stalk[i][1] - stalk[i - 1][1]));
  const wn = yr * tab([[11, 0.5], [12, 0.46], [12.5, 0.3], [13, 0.12], [13.5, 0.05], [14, 0]], S); // half width of the neck of the vesicle
  const pear = sstep(22.4, 23.5, S); // the remnant of week 10 is pear-shaped in the specimen photograph (MOO), the narrow end towards the stalk
  // the insertion at the plate: the cord's last stretch opens into a trumpet whose rim turns onto the wall and runs along it
  const E = cp[N], eN = nr[N], ew = hw[N];
  const aE = Math.atan2(E[1], E[0]);
  const wallPt = (a, inset = 0) => { const r = rWall(a) - 1.5 - inset; return [Math.cos(a) * r, Math.sin(a) * r]; };
  const spread = (k) => (k * ew) / pw; // angle covering k half widths of the cord's end along the wall
  const extA = [wallPt(aE + spread(1.25)), wallPt(aE + spread(1.7)), wallPt(aE + spread(2.1))];
  const extB = [wallPt(aE - spread(1.25)), wallPt(aE - spread(1.7)), wallPt(aE - spread(2.1))];
  return { rt, lobeW: rt.lobe ? rt.lobe.map(W) : null, cw, ringW, tipW, ringD, bag, bagC, bagLead, corners: bm.corners.map(W), cp, nr, hw, A, Bk, sArc, Lc, N, nPre, gut, gutA, lenG, turns, strands, root, f, wR, Ls,
    yolk: { c: V, r: yr, thread, stalk, stalkCum, stalkIn, wn, early: S < 14.2, start: startP, startT, eP, X0, pear, gapMm: gapDrawn, kout },
    ins: { p: E, n: eN, w: ew, radial: Te, tang: [-Te[1], Te[0]], a: aE, wallPt, spread, extA, extB }, idxAt, ptAt, ampG };
}

// ---------------------------------------------------------------- drawing
// Painting by hand with the brush: a ribbon along a line, half width in screen pixels (fixed at every zoom), filled. The lines that are ours are
// paint, not pencil: the pencil of the hand is dotted for what is made up and solid only for what is measured (README, rule 3), so a line that has
// to be followed by the eye is a thin stroke of colour, with the dotted pencil laid on its outer edge where it is the covering's line.
function ribbon(g, pts, hwPx, sc, color, alpha) {
  const n = pts.length;
  if (n < 2) return;
  const k = 1 / sc, Lp = [], Rp = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const l = hyp(b[0] - a[0], b[1] - a[1]) || 1;
    const w = (typeof hwPx === 'function' ? hwPx(i / (n - 1)) : hwPx) * k;
    const nx = (-(b[1] - a[1]) / l) * w, ny = ((b[0] - a[0]) / l) * w;
    Lp.push([pts[i][0] + nx, pts[i][1] + ny]); Rp.push([pts[i][0] - nx, pts[i][1] - ny]);
  }
  g.save();
  g.globalAlpha = alpha;
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(Lp[0][0], Lp[0][1]);
  for (let i = 1; i < n; i++) g.lineTo(Lp[i][0], Lp[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(Rp[i][0], Rp[i][1]);
  g.closePath();
  g.fill();
  g.restore();
}
// a line with its contour: a wider darker ribbon under a narrower one
function cased(g, pts, hwPx, sc, color, alpha, casing = PALETTE.graphite, casingAlpha = 0.6) {
  ribbon(g, pts, hwPx + 0.75, sc, casing, casingAlpha * alpha);
  ribbon(g, pts, hwPx, sc, color, alpha);
}

// the remnant of week 10: round, then pear-shaped, the narrow end towards the stalk (angle `ang`); the long axis stays the measured diameter
export function pearPts(c, r, ang, k) {
  const pts = [], ca = Math.cos(ang), sa = Math.sin(ang);
  for (let i = 0; i < 28; i++) {
    const t = (i / 28) * TAU, u = Math.cos(t), v = Math.sin(t), nar = k * 0.7 * Math.pow(Math.max(0, u), 1.15);
    const x = r * u, y = r * v * (1 - nar) + 0 * u;
    pts.push([c[0] + x * ca - y * sa, c[1] + x * sa + y * ca]);
  }
  return pts;
}

// Behind the body: sac wall, villi, placenta side, the amnion, the vesicle (and the broad neck while it is broad).
export function drawLine(env, P) {
  const h = env.hand, g = h.ctx, sc = Math.max(env.view.scale, 1e-3), { R, pa, rWall, U, D, S } = P;
  const G = lineGeometry({ ...P, sc });
  const full = P.mode !== 'cord';
  const wall = [];
  const NW = 54;
  for (let i = 0; i < NW; i++) { const a = 2.4 + (i / NW) * TAU; const r = rWall(a); wall.push([Math.cos(a) * r, Math.sin(a) * r]); }
  if (full) h.wash(wall, { key: 'sacw', color: PALETTE.blush, washAlpha: 0.13, layers: 3, edge: false });
  if (full) { const a1 = 2.4 + TAU * 1.03; const rr = rWall(a1); h.stroke(wall.concat([[Math.cos(2.4) * rWall(2.4), Math.sin(2.4) * rWall(2.4)], [Math.cos(a1) * rr, Math.sin(a1) * rr]]), { key: 'sac', standing: 'woman', tag: false, weight: 1.1, smooth: true }); }
  if (full) { // villi: small branching trees on the wall, long and bushy on the placenta side, shorter and fewer on the far side from about day 44 (timing ours)
    const n = 84;
    g.save();
    g.strokeStyle = PALETTE.graphite;
    g.lineWidth = 0.9 / sc;
    g.lineCap = 'round';
    g.globalAlpha = 0.6;
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + 0.04 + (hash(i + 3) - 0.5) * 0.04;
      const d = Math.abs(wrapA(a - pa));
      const wf = 1 - sstep(0.35, 1.5, d), far = 1 - wf;
      if (far > 0.5 && P.thin > 0.6 && i % 2) continue;
      const len = R * 0.095 * (1 - 0.72 * P.thin * far) * (1 + 0.6 * P.thin * wf) * (0.85 + 0.3 * hash(i));
      const rw = rWall(a), ca = Math.cos(a), sa = Math.sin(a);
      const x0 = ca * rw, y0 = sa * rw, x1 = ca * (rw + len * 0.55), y1 = sa * (rw + len * 0.55);
      g.moveTo(x0, y0); g.lineTo(x1, y1);
      const nb = wf > 0.3 && P.thin > 0.1 ? 3 : 2;
      for (let b = 0; b < nb; b++) {
        const side = b === 0 ? -1 : b === 1 ? 1 : 0, ta = a + side * (0.045 + 0.02 * hash(i + b)) * (R / 300 + 0.5);
        const tl = len * (0.5 - 0.1 * b);
        const x2 = x1 + Math.cos(ta) * tl, y2 = y1 + Math.sin(ta) * tl;
        g.moveTo(x1, y1); g.lineTo(x2, y2);
        if (wf > 0.3 && b < 2) { g.moveTo(x2, y2); g.lineTo(x2 + Math.cos(ta + side * 0.5) * tl * 0.4, y2 + Math.sin(ta + side * 0.5) * tl * 0.4); }
      }
    }
    g.stroke();
    g.restore();
    // the placenta side: a wash that thickens (look and timing ours)
    const th = R * (0.012 + 0.07 * P.thin);
    const arc = [], arc2 = [], half = 0.62 + 0.25 * P.thin;
    for (let i = 0; i <= 14; i++) {
      const a = pa - half + (2 * half * i) / 14, bulge = Math.sqrt(Math.max(0, 1 - Math.pow((2 * i) / 14 - 1, 2)));
      arc.push([Math.cos(a) * (R + th * 1.8 * bulge + 3), Math.sin(a) * (R + th * 1.8 * bulge + 3)]);
      arc2.push([Math.cos(a) * (R - th * 0.5 * bulge), Math.sin(a) * (R - th * 0.5 * bulge)]);
    }
    h.contour(arc.concat(arc2.reverse()), { key: 'plac', standing: 'invented', wash: PALETTE.rose, washAlpha: 0.32, tag: false, weight: 0.8 });
  }
  if (!full) return finish(G, P);
  // the amnion: one curve round the body that turns into the cord's covering at the ring and runs on along the cord (the cord's rim is drawn in front)
  h.wash(G.bag.concat([G.cp[0]]), { key: 'amnw', color: PALETTE.mist, washAlpha: 0.1, layers: 2, edge: false });
  h.stroke(G.bagLead[0].concat(G.bag, G.bagLead[1]), { key: 'amnion', standing: 'invented', tag: false, weight: 1.05, alpha: 0.95, smooth: true });
  // the vesicle, and the broad neck while the gut opens widely into it (stages 11 to 13)
  const Y = G.yolk;
  const sw = (n) => n * sc; // world length to screen pixels
  if (Y.early && sw(Y.wn) > 1.2) {
    const dv = norm([Y.c[0] - Y.start[0], Y.c[1] - Y.start[1]]), nv = [-dv[1], dv[0]];
    const e0 = [Y.c[0] - dv[0] * Y.r * 0.92, Y.c[1] - dv[1] * Y.r * 0.92];
    const mid = [(Y.start[0] + e0[0]) / 2, (Y.start[1] + e0[1]) / 2];
    h.contour([[Y.start[0] + nv[0] * Y.wn * 1.2, Y.start[1] + nv[1] * Y.wn * 1.2], [mid[0] + nv[0] * Y.wn * 0.8, mid[1] + nv[1] * Y.wn * 0.8], [e0[0] + nv[0] * Y.wn * 1.1, e0[1] + nv[1] * Y.wn * 1.1], [e0[0] - nv[0] * Y.wn * 1.1, e0[1] - nv[1] * Y.wn * 1.1], [mid[0] - nv[0] * Y.wn * 0.8, mid[1] - nv[1] * Y.wn * 0.8], [Y.start[0] - nv[0] * Y.wn * 1.2, Y.start[1] - nv[1] * Y.wn * 1.2]],
      { key: 'yneck', standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.3, tag: false, weight: 0.9, alpha: 0.9 });
  }
  if (Y.pear < 0.02) h.blob(Y.c[0], Y.c[1], Y.r, Y.r, { key: 'yolk', standing: 'woman', wash: PALETTE.ochre, washAlpha: 0.22, irregular: 0.04, n: 12, tag: false, weight: 1 });
  else { const pp = pearPts(Y.c, Y.r, Math.atan2(Y.X0[1] - Y.c[1], Y.X0[0] - Y.c[0]), Y.pear); h.contour(pp, { key: 'yolkp', standing: 'specimen', wash: PALETTE.ochre, washAlpha: 0.4, tag: false, weight: 1.1 }); }
  return finish(G, P);
}

// a part of a polyline between two fractions of its arc length
function sliceFrac(pts, cum, f0, f1) {
  const L = cum[cum.length - 1];
  if (L <= 0 || f1 - f0 < 1e-4) return [];
  const a = clamp(f0) * L, b = clamp(f1) * L, out = [];
  const at = (q) => { let i = 0; while (i < cum.length - 2 && cum[i + 1] < q) i++; const t = clamp((q - cum[i]) / Math.max(1e-9, cum[i + 1] - cum[i])); return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; };
  out.push(at(a));
  for (let i = 0; i < cum.length; i++) if (cum[i] > a && cum[i] < b) out.push(pts[i]);
  out.push(at(b));
  return out;
}
// a polyline moved sideways by `off(u)` (world units), u 0..1 along it
function sideways(pts, off) {
  const n = pts.length;
  return pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, o = off(i / Math.max(1, n - 1)); return [p[0] - ((b[1] - a[1]) / l) * o, p[1] + ((b[0] - a[0]) / l) * o]; });
}
// The yolk stalk through its stages (corpus note 55, section C): from stage 13 a slender stalk with a lumen, in it the vitelline artery and vein; at stage 15 (35-37 days) the duct is
// interrupted: two pieces with tapered ends that draw back, gone at stage 16; the distal artery goes at stage 16 (37-40 days); the vein stays as a free strand to the sac, and thins
// towards the end of week 9 to 10 (a short tail by the end of the chapter). The strand is a different line from the duct (dusk, no casing, a slight waver): the vessel, not the duct.
function drawStalk(g, Y, S, sc) {
  const P = Y.stalk, C = Y.stalkCum, k = 1 / sc;
  if (P.length < 2 || C[C.length - 1] <= 0) return;
  const ysa = sstep(12.7, 13.3, S);
  if (ysa < 0.02) return;
  const wpx = 1.5 + 0.5 * sstep(13, 14.5, S), tb = 0.42;
  const gap = 0.2 * sstep(15.1, 15.55, S), ret = sstep(15.6, 16.3, S), tap = sstep(15.1, 15.3, S);
  const wfun = (f0, f1, tS, tE) => (t) => {
    const u = f0 + t * (f1 - f0);
    let w = wpx * (1 - 0.35 * u);
    if (tS) w *= 0.15 + 0.85 * sstep(0, 0.35, t);
    if (tE) w *= 0.15 + 0.85 * sstep(0, 0.35, 1 - t);
    return w;
  };
  const pieces = [];
  if (S < 15.1) pieces.push([0, 1, false, false]);
  else {
    const e1 = (tb - gap / 2) * (1 - ret), e2 = tb + gap / 2 + ret * (1 - tb - gap / 2);
    if (e1 > 0.015) pieces.push([0, e1, false, tap > 0.5]);
    if (e2 < 0.985) pieces.push([e2, 1, tap > 0.5, false]);
  }
  const lum = sstep(13.3, 13.8, S) * (1 - sstep(15.1, 15.6, S));
  for (const [f0, f1, tS, tE] of pieces) {
    const pts = sliceFrac(P, C, f0, f1);
    if (pts.length < 2) continue;
    const wf = wfun(f0, f1, tS, tE);
    ribbon(g, pts, (t) => wf(t) + 0.8, sc, PALETTE.graphite, 0.62 * ysa);
    ribbon(g, pts, wf, sc, PALETTE.ochre, 0.98 * ysa);
    if (lum > 0.02) ribbon(g, pts, (t) => 0.42 * wf(t) / wpx, sc, PALETTE.cream, 0.9 * lum * ysa); // the lumen of the open duct
  }
  // the vessels: the artery (brick) and the vein (dusk), thin lines in the duct, then on their own
  const va = sstep(13.3, 14.0, S);
  if (va < 0.02) return;
  const ra = sstep(16.0, 16.95, S), rv0 = 0.85 * sstep(22.6, 23.95, S);
  const sep = 1 - sstep(15.2, 16.2, S), wav = sstep(15.4, 16.5, S);
  const artPts = ra < 0.995 ? sliceFrac(P, C, 0, 1 - ra) : [];
  if (artPts.length > 1) {
    const q = sideways(artPts, () => ((wpx + 0.9) * sep + 0.9 * (1 - sep)) * k);
    ribbon(g, q, (t) => 0.62 * (ra > 0.01 ? 0.2 + 0.8 * sstep(0, 0.4, 1 - t) : 1), sc, PALETTE.brick, 0.92 * va);
  }
  const veinPts = sliceFrac(P, C, rv0, 1);
  if (veinPts.length > 1) {
    const q = sideways(veinPts, (u) => (-(wpx + 0.9) * sep + wav * 0.8 * Math.sin((rv0 + u * (1 - rv0)) * TAU * 2.5 + 0.7)) * k);
    ribbon(g, q, (t) => 0.75 * (rv0 > 0.01 ? 0.2 + 0.8 * sstep(0, 0.4, t) : 1), sc, PALETTE.dusk, 0.95 * va);
  }
}

// After the body, on top of it: the cord as one tube from the ring (covering the stump of the traced lobe) to the chorionic plate, with what lies in
// it (the yolk stalk, the vessels, the loop of gut), the stalk out to the vesicle, the ring, and the way it opens into the plate.
export function drawFront(env, G, P) {
  const h = env.hand, g = h.ctx, sc = Math.max(env.view.scale, 1e-3), S = P.S;
  const cwPx = G.cw * sc, Y = G.yolk, I = G.ins;
  const tube = G.A.concat(I.extA.slice(0, 1), I.extB.slice(0, 1), G.Bk.slice().reverse());
  // the tube: paper under it (it hides the lobe of the traced outline and the sac behind), a light wash, the rim in paint, the amnion's pencil on the rim
  g.save();
  g.globalAlpha = 0.93;
  g.fillStyle = PALETTE.paper;
  g.beginPath();
  g.moveTo(G.A[0][0], G.A[0][1]);
  for (let i = 1; i < G.A.length; i++) g.lineTo(G.A[i][0], G.A[i][1]);
  g.lineTo(I.extA[0][0], I.extA[0][1]);
  g.lineTo(I.extB[0][0], I.extB[0][1]);
  for (let i = G.Bk.length - 1; i >= 0; i--) g.lineTo(G.Bk[i][0], G.Bk[i][1]);
  g.closePath();
  g.fill();
  g.restore();
  h.wash(tube, { key: 'cordw', color: PALETTE.cream, washAlpha: 0.85, layers: 2, edge: false });
  h.wash(tube, { key: 'cordw2', color: PALETTE.apricot, washAlpha: 0.16, layers: 2, edge: false });
  if (cwPx > 2.0) {
    const al = 1 - sstep(13.6, 15.6, S); // the allantois: a fine duct along the stalk, early
    if (al > 0.02 && cwPx > 2.5) ribbon(g, G.cp.slice(0, 40), 0.55, sc, PALETTE.graphite, 0.55 * al);
    drawStalk(g, Y, S, sc);
    for (const s of G.strands) { // the vessels: clean lines, the vein a little thicker; the winding shows as the line passing in front of and behind the others
      const fade = s.fade === undefined ? 1 : s.fade;
      if (fade < 0.04) continue;
      const hwPx = (0.7 + 0.25 * (s.wt - 0.9)) * Math.min(1.4, 0.6 + cwPx / 14);
      ribbon(g, s.pts, hwPx * 0.75, sc, s.col, 0.5 * fade);
      let cur = [];
      for (let i = 0; i < s.pts.length; i++) {
        if (s.depth[i] >= 0) cur.push(s.pts[i]);
        else { if (cur.length > 1) ribbon(g, cur, hwPx * 1.1, sc, s.col, 0.95 * fade); cur = []; }
      }
      if (cur.length > 1) ribbon(g, cur, hwPx * 1.1, sc, s.col, 0.95 * fade);
    }
  }
  if (G.gut) h.contour(G.gut.band, { key: 'gutb', standing: 'invented', wash: PALETTE.ochre, washAlpha: 0.4 * G.gutA, alpha: G.gutA * 0.95, tag: false, weight: 0.85 });
  // the rim of the covering: paint, and over it the dotted pencil of the amnion's line (ours), from the ring to the plate and on along the wall
  const rimA = G.A.slice(0).concat(I.extA), rimB = G.Bk.slice(0).concat(I.extB);
  const rw = (t) => 0.9 + 0.3 * Math.sin(Math.PI * t);
  if (cwPx > 1.0) {
    for (const rim of [rimA, rimB]) {
      const c = curve(rim, 2);
      ribbon(g, c, 2.0, sc, PALETTE.graphite, 0.5);
      ribbon(g, c, 1.25, sc, PALETTE.clay, 0.98);
    }
    void rw;
    h.stroke(curve(rimA.slice(3), 2), { key: 'cordA', standing: 'invented', tag: false, weight: 1.05, alpha: 0.9, smooth: false });
    h.stroke(curve(rimB.slice(3), 2), { key: 'cordB', standing: 'invented', tag: false, weight: 1.05, alpha: 0.9, smooth: false });
  }
  // the plate: the first vessels fan out from the insertion along the wall, in the plate
  if (cwPx > 1.2) {
    for (const sg of [-1, 1]) for (const [j, sp, col] of [[0, 1.9, PALETTE.brick], [1, 2.6, PALETTE.dusk], [2, 3.3, PALETTE.brick]]) {
      const pts = [];
      for (let q = 0; q <= 10; q++) {
        const t = q / 10, a = I.a + sg * I.spread(sp * t + 0.0), inset = I.w * (0.14 + 0.16 * j) * Math.sin(Math.PI * Math.min(1, t * 1.05));
        pts.push(j === 0 && q === 0 ? G.cp[G.N] : I.wallPt(a, inset));
      }
      ribbon(g, pts, (t) => 0.8 * (1 - 0.6 * t), sc, col, 0.8);
    }
  }
  // the umbilical ring: the edge of the skin where the cord leaves it
  if (cwPx >= 1.4) {
    const a0 = G.A[0], b0 = G.Bk[0], c0 = G.cp[0], nn = norm([a0[0] - b0[0], a0[1] - b0[1]]), dd = [nn[1], -nn[0]];
    const sgn = dd[0] * (G.cp[Math.min(G.N, 3)][0] - c0[0]) + dd[1] * (G.cp[Math.min(G.N, 3)][1] - c0[1]) >= 0 ? 1 : -1, wl = hyp(a0[0] - b0[0], a0[1] - b0[1]) * 0.14;
    const lip = [b0, [c0[0] + dd[0] * sgn * wl, c0[1] + dd[1] * sgn * wl], a0];
    ribbon(g, curve(lip, 6), 0.8, sc, PALETTE.graphite, 0.85);
    h.stroke(lip, { key: 'ring', standing: 'invented', alpha: 0.9, weight: 1, tag: false });
  }
}

function finish(G, P) {
  const out = { ...G };
  out.cord = G.cp;
  out.yolkP = [G.yolk.c[0], G.yolk.c[1], G.yolk.r];
  out.gutP = G.gut && G.gutA > 0.02 ? [G.gut.c[0], G.gut.c[1], G.gut.r] : null;
  return out;
}

// where the cord's root lies in the body's frame, for the framing of the closer rung: the leftmost x of the root and of the first stretch of the cord
export function rootExtent(B) {
  const rt = cordRoots(B);
  return { ring: rt.ring, tip: rt.tip, dir: rt.dir, tail: rt.tail.p, halfMm: rt.halfMm };
}
export { HW, AMN };
