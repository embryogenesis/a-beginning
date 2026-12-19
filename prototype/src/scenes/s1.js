// SPDX-License-Identifier: AGPL-3.0-or-later
//
// S1 - The parents' meeting (sheet beats 1-2). A mid-sagittal section of two
// bodies as the one MRI study of intercourse showed it, drawn as an anatomy
// plate: organs and bones as cut shapes, no faces, no skin line. The woman lies
// on her back, head to the left; the man is above her, head to the left.
//
// World units are MILLIMETRES (real size). The body rung shows 380 mm across the
// shorter side of the free area; the drawn penis is 220 mm, as the MRI sheet says.
// The outlines are in figures-parents.js (read its drawing sheet first).
//
// What is measured (standing "woman", the ink line) and what is not:
//   penis: boomerang, root = one third of the length, outer part ~120 deg to the root,
//     length root + body about 22 cm, near-parallel to the woman's spine
//       (MRI, missionary position, 13 experiments, 8 couples, 3 single women; abstract)
//       sheet beat 1; note 07 s2a (Schultz 1999). Drawn: ONLY the thin ink axis.
//   glans in the anterior fornix at full penetration (3 of 4 experiments)   sheet beat 1
//   uterus raised 2.4 cm during intromission                                sheet beat 1
//   the woman's pubic bone about 4 cm nearer her head than the man's        note 07 s2a (kept in the drawing)
//   anterior vaginal wall lengthens about 1 cm                              sheet beat 1 (card only)
//   ejaculation: not imaged (Schultz 1999 imaged arousal and penetration only) -> white, "unseen"
//   semen near the mouth of the cervix: a review citing a 1962 paper, unchecked  note 25 s4b
//   gel within about a minute; loosens 15 min to 1 h; some flows back           sheet beat 2
// Traced (hand "specimen", the same outlines and standing as the birth chapter): her pubic joint, sacrum with its tail bone and
//   promontory, the last two lumbar bones, from the CT surface of one woman's pelvis (figures-birth.js); turned into her lying
//   posture and placed against the penis by us.
// Drawn after textbook description (dotted, "invented": a shape drawn after a book is not a measurement): her vagina and its vault, cervix,
//   womb, bladder, urethra, peritoneal pouches, rectum, anal canal, perineal body, pelvic floor, clitoris; his bones, bladder, prostate,
//   seminal vesicle and duct, bulb and root, the sections of the penis, scrotum, testis, rectum. Womb size: 7-8 cm long, 2-3 cm thick
//   (Moore, corpus note 12 s2.5); the other sizes are taught in anatomy, held in no source of ours, and are listed under `invented`.
// Still invented: the pool, the gel's look, the flowback's drawing, the tempo, the posture of the pelvis, where the man lies, that he comes in
//   2.4 cm as the womb rises, and every size or position not named above.
// Atlases and reference organ sets are not traced (SAFETY-AND-ETHICS s6).

// Added from Grossinger 2000 via corpus note 41: one lineage story, fact.1.intimacy-of-cells (his reading, quoted).

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { makeRng } from '../draw/rng.js';
import { lerp, smoothstep } from '../draw/geom.js';
import { tr, breakPieces } from '../i18n/i18n.js';
import { textWidth, wrapText } from '../draw/measure.js';
import * as FP from './figures-parents.js';

const { A, B, G, RISE_MM, SHIFT, OS, POOL_AT, WOMB_TOP, pen, ribbon, slideVec, femaleBones, femaleParts, malePartsFinal, penisParts, scrotumParts } = FP;

// ---- the clocks ----------------------------------------------------------
const T_RISE0 = 0.5, T_RISE1 = 38; // body time (s): the uterus rises (tempo invented)
const T_VEIL0 = 38, T_VEIL1 = 41.5, T_VEIL2 = 44, T_VEIL3 = 48; // the white moment (invented length)
const T_RELEASE = 43; // body time at which the pool appears
const GEL_SET = 60; // s, "within about a minute" (cited)
const LOOSE0 = 900, LOOSE1 = 3600; // s: 15 min .. 1 h (sources 15-30 min and 1/2-1 h)


/** Closed outline round a polyline: mitred sides, round ends (used for the thin shapes of the cards). */
function band(pts, hw0, hw1 = hw0) {
  return ribbon(pts, (t) => lerp(hw0, hw1, t), 6);
}

// the measured line (the one firm ink stroke): root end, bend, tip
const PEN_AXIS = [A, B, G];

// the pool of semen on the floor of the vault, near the mouth of the cervix (final position)
const POOL_C = POOL_AT;
// the body's cut edges: faint dotted lines, no skin drawn. Hers (front line, back line) and his (front line against hers, the side of his perineum)
const EDGE_W_FRONT = [[-290, -104], [-200, -108], [-140, -104], [-100, -95], [-72, -82], [-52, -68], [-38, -57], [-27, -48]];
const EDGE_W_BACK = [[-290, 158], [-200, 160], [-100, 162], [-45, 153], [-5, 134], [24, 106], [40, 76], [45, 50], [42, 33], [37, 24]];
const EDGE_W_PERINEUM = [[33, 14], [26, 6], [18, 1]];
const EDGE_M_FRONT = [[-290, -196], [-200, -152], [-130, -124], [-100, -108], [-72, -90], [-52, -74], [-34, -61], [-18, -50], [2, -43], [25, -38], [44, -35], [54, -35]];
const EDGE_M_SIDE = [[74, -46], [84, -62], [92, -86], [97, -115], [97, -140], [94, -153], [98, -172], [108, -204], [122, -246], [135, -300]];
const BODY_W = [...EDGE_W_FRONT, [-27, -44], [18, 1], [26, 6], [33, 14], [37, 24], [42, 33], [45, 50], [40, 76], [24, 106], [-5, 134], [-45, 153], [-100, 162], [-200, 160], [-290, 158]];
const BODY_M = [...EDGE_M_FRONT, B, ...EDGE_M_SIDE, [-290, -300]];

// flow of the loosened semen: a few drops along the floor, then along the underside of the penis towards the opening
const FLOW = [[-70, 68], [-60, 64], [-52, 55], [-47, 44], pen(116, -17.2), pen(96, -17.2), pen(76, -17.2), pen(58, -17.2)];

// breaks a text in two lines, at a comma when there is one near the middle, else where the two lines are most even (measured
// at `size`)
function breakTwo(text, size) {
  const P = breakPieces(text);
  const width = (t) => textWidth(t.trimEnd(), size) / (size * 0.5); // in half-ems, about the character cells the comma's weight is counted in
  let best = -1, bestScore = Infinity;
  for (let k = 1; k < P.length; k++) {
    const a = P.slice(0, k).join(''), b = P.slice(k).join('');
    const score = Math.max(width(a), width(b)) + (/[,;，、；]\s*$/.test(a) ? 0 : 100);
    if (score < bestScore) { bestScore = score; best = k; }
  }
  return best < 0 ? [text] : [P.slice(0, best).join('').trimEnd(), P.slice(best).join('').trimEnd()];
}

const BOXES = new WeakMap(); // bounding boxes of the plate's polylines, by array identity
const COL_BONE = '#cdb27d'; // the cut bone (as in the birth chapter)

export default {
  id: 's1',
  title: tr("The parents' meeting"),
  blurb: tr('Two bodies in section; the gel at the mouth of the cervix.'),
  built: true,
  hint: tr("The parents' bodies in section, drawn as an anatomy plate. You can leave at any moment."),
  thresholdText: tr('The gel lies at the mouth of the cervix. Go inside, to the cervix.'),

  clocks: [
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. The gel sets within about a minute.') },
    { id: 'gel', label: tr('The gel loosens'), rate: 60, sentence: tr('One second here is about a minute there (after the white moment). A quarter of an hour is a quarter of a minute.') },
    { id: 'hours', label: tr('The hours'), rate: 120, sentence: tr('One second here is about two minutes there (after the white moment). An hour is half a minute.') },
  ],
  defaultClock: 'real',

  rungs: [
    { id: 'bodies', label: tr('The two bodies'), x: -34, y: -70, span: 380, spanUm: 380000 },
    { id: 'vault', label: tr('The vault, at the cervix'), x: -96, y: 44, span: 84, spanUm: null },
  ],
  defaultRung: 0,

  factoids: [
    { id: 'fact.1.mri-shape', at: 14 },
    { id: 'fact.1.gel-not-plug', at: 70 },
    { id: 'fact.1.intimacy-of-cells', at: 130 },
  ],

  hard: ['hard.con.violence', 'hard.con.substances', 'hard.con.unwanted'],

  invented: [
    tr("every outline of the soft parts, drawn after textbook description and not traced: her vagina and its vault, cervix, womb (its angle, thickness and curve), bladder, urethra, the two peritoneal pouches, rectum, anal canal, perineal body, pelvic floor and clitoris; his bladder, prostate, seminal vesicle and ducts, bulb and root, scrotum, testis and rectum (no shape dataset of the living vagina, cervix, or of a man's pelvis exists in our library; atlases are not traced)"),
    tr("his bones (pubic joint, sacrum and tail bone), drawn by us; and for her bones the posture they are turned into (the small of the back flattened, the hips bent, about 22 degrees from the scan), and where her pelvis lies along the penis (the opening of the vagina on the penis's line, the pubic joint kept clear of it)"),
    tr('the sizes taught in anatomy but held in no source of ours: the length of the vagina and the depth of its vault, the thickness of its wall in arousal, the urethra (about 4 cm), the half-full bladder, the prostate, seminal vesicle, testis and epididymis, the bulb, the width of the bowel; only the womb (7-8 cm long, 2-3 cm thick) is from a source'),
    tr("the width of the penis and the look of its section (the two cavernous bodies, the spongy body with the urethra, the glans); the bodies' posture beyond the one imaged position"),
    tr('that the womb keeps its angle while it rises (the study gives the lift, not an angle) and goes up with a slight lean forward (the 6 mm in the second direction); that the man comes in by 2.4 cm along the penis as it does so, so that the penis never lies in the cervix; that nothing else moves (no thrusting is drawn); where the man lies against her; that there is no skin line'),
    tr('the tempo of the rise (36 s) and the length of the white moment (about 6 s)'),
    tr('the pool of semen: its place on the floor of the vault, its size and shape, the second it appears'),
    tr("the gel's look: its web, how it loosens (strands first), and its edge; the flowback's drawing and speed"),
    tr("the texture standing for sperm leaving the gel: drawn far larger than a real sperm, with no direction"),
    tr('the speeds of the two faster clocks and the pause the bodies keep at the faster clocks'),
    tr('color of every tissue and of the semen; the camera; the two rungs; the second at which the threshold appears (about 25 s after the gel has set)'),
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

    // the outlines, kept for the last rise they were made for
    let memoR = null, memoP = null;
    const parts = (r) => { if (memoR !== r) { memoP = femaleParts(r); memoR = r; } return memoP; };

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
        return { cx: POOL_C[0] + 6 * l, cy: POOL_C[1] - 1.5 * grow, rx: 9 + 12 * grow, ry: 2.6 + 2.5 * grow };
      },

      // -------------------------------------------------------------- draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const r = this.rise();
        const far = smoothstep(90, 200, v.span); // 1 at the body rung
        const near = 1 - far;
        // nothing of the plate (its washes run on past the free area) is drawn into the margin of the layer of voices
        const vc = e.regions.voices;
        g.save();
        if (vc) {
          const col = vc.mode === 'col', [qx0, qy0] = e.toWorld(col ? vc.x1 : -1e4, -1e4), [qx1, qy1] = e.toWorld(1e4, col ? 1e4 : vc.y0);
          g.beginPath(); g.rect(qx0, qy0, qx1 - qx0, qy1 - qy0); g.clip();
        }
        const P = parts(r);
        const bones = femaleBones();
        const inv = { standing: 'invented', tag: false };
        const box = (pts) => {
          let b = BOXES.get(pts); // the outlines are the same arrays frame after frame (module constants, or the memoised parts(r))
          if (b) return b;
          let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
          for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
          BOXES.set(pts, b = { x0, y0, x1, y1 });
          return b;
        };
        const wash = (pts, o) => { if (!h.offscreen(box(pts), 24)) h.wash(pts, o); };
        const bone = (key, pts, alpha = 1) => h.contour(pts, { key, standing: 'specimen', tag: false, alpha, weight: 1.4, wash: COL_BONE, washAlpha: 0.675, layers: 2, edge: false });

        // ---------- her body's cut face: faint wash, open dotted lines (no skin drawn) ----------
        wash(BODY_W, { key: 'tissue-w', color: PALETTE.blush, washAlpha: 0.13, layers: 2, edge: false });
        h.stroke(EDGE_W_FRONT, { key: 'ew0', standing: 'invented', alpha: 0.55, weight: 0.9 });
        h.stroke(EDGE_W_BACK, { key: 'ew1', standing: 'invented', alpha: 0.55, weight: 0.9 });
        h.stroke(EDGE_W_PERINEUM, { key: 'ew2', standing: 'invented', alpha: 0.5, weight: 0.8 });

        // ---------- the woman: deep to shallow ----------
        h.stroke(P.floorLine, { key: 'pfl', standing: 'invented', alpha: 0.5, weight: 0.8 });
        h.contour(P.rectum, { key: 'rec', ...inv, wash: PALETTE.sage, washAlpha: 0.297, alpha: 0.7, layers: 2, edge: false });
        h.stroke(P.rectumLumen, { key: 'rec-l', standing: 'invented', alpha: 0.4, weight: 0.6 });
        h.contour(P.anal, { key: 'anal', ...inv, wash: PALETTE.sage, washAlpha: 0.324, alpha: 0.7, layers: 2, edge: false });
        h.stroke(P.analLumen, { key: 'anal-l', standing: 'invented', alpha: 0.4, weight: 0.6 });
        h.contour(P.perineal, { key: 'pbody', ...inv, wash: PALETTE.cream, washAlpha: 0.54, alpha: 0.6, layers: 2, edge: false });
        bone('w-sa', bones.sac);
        bone('w-l4', bones.l4, 0.9);
        bone('w-l4sp', bones.l4sp, 0.85);
        bone('w-l5sp', bones.l5sp, 0.85);
        bone('w-sy', bones.sym);
        h.contour(P.bladder, { key: 'bl', ...inv, wash: PALETTE.mist, washAlpha: 0.405, layers: 2, edge: false });
        h.contour(P.urethra, { key: 'ur', ...inv, wash: PALETTE.mist, washAlpha: 0.608, alpha: 0.8, layers: 2, edge: false });
        h.contour(P.clitBody, { key: 'cl', ...inv, wash: PALETTE.clay, washAlpha: 0.405, alpha: 0.7, layers: 2, edge: false });
        h.contour(P.clitGlans, { key: 'clg', ...inv, wash: PALETTE.brick, washAlpha: 0.472, alpha: 0.7, layers: 2, edge: false });
        // the vagina: its wall, and the hollow of the vault in front of it
        h.contour(P.wall, { key: 'vag', ...inv, wash: PALETTE.rose, washAlpha: 0.459, alpha: 0.9, layers: 2, edge: false });
        wash(P.lum, { key: 'vag-lum', color: PALETTE.paper, washAlpha: 0.8, layers: 1, edge: false });
        h.contour(P.lum, { key: 'vag-in', ...inv, alpha: 0.5, weight: 0.7 });
        // the womb and the cervix hanging in the vault, with the canal through them
        h.contour(P.womb, { key: 'ut', ...inv, wash: PALETTE.rose, washAlpha: 0.459, layers: 2, edge: false });
        wash(P.cervix, { key: 'cx-w', color: PALETTE.clay, washAlpha: 0.2, layers: 2, edge: false });
        h.stroke(P.canal, { key: 'canal', standing: 'invented', alpha: 0.55, weight: 0.8 });
        const osP = P.canal[P.canal.length - 1];
        h.blob(osP[0] + 0.2, osP[1] - 0.3, 3.4, 1.7, { key: 'os', ...inv, wash: PALETTE.brick, washAlpha: 0.675, layers: 2, edge: false });
        // the lining of the belly: the shallow pouch in front of the womb and the deep one behind it
        h.stroke(P.peri, { key: 'peri', standing: 'invented', alpha: 0.85, weight: 1 });
        h.stroke(P.peri2, { key: 'peri2', standing: 'invented', alpha: 0.85, weight: 1 });

        // ---------- the man: all of it comes in a little with the rise ----------
        const sl = slideVec(r);
        g.save();
        g.translate(sl[0], sl[1]);
        const M = malePartsFinal(), PP = penisParts(), SC = scrotumParts();
        wash(BODY_M, { key: 'tissue-m', color: PALETTE.apricot, washAlpha: 0.13, layers: 2, edge: false });
        h.stroke(EDGE_M_FRONT, { key: 'em0', standing: 'invented', alpha: 0.55, weight: 0.9 });
        h.stroke(EDGE_M_SIDE, { key: 'em1', standing: 'invented', alpha: 0.55, weight: 0.9 });
        h.contour(M.rectum, { key: 'mrec', ...inv, wash: PALETTE.sage, washAlpha: 0.297, alpha: 0.7, layers: 2, edge: false });
        h.contour(M.anal, { key: 'manal', ...inv, wash: PALETTE.sage, washAlpha: 0.324, alpha: 0.7, layers: 2, edge: false });
        h.contour(M.perineal, { key: 'mpb', ...inv, wash: PALETTE.cream, washAlpha: 0.54, alpha: 0.6, layers: 2, edge: false });
        h.contour(M.sacrum, { key: 'msa', ...inv, wash: COL_BONE, washAlpha: 0.743, weight: 1.2, layers: 2, edge: false });
        h.contour(M.symphysis, { key: 'msy', ...inv, wash: COL_BONE, washAlpha: 0.743, weight: 1.2, layers: 2, edge: false });
        h.contour(M.bladder, { key: 'mbl', ...inv, wash: PALETTE.mist, washAlpha: 0.405, layers: 2, edge: false });
        h.contour(M.vesicle, { key: 'msv', ...inv, wash: PALETTE.ochre, washAlpha: 0.378, alpha: 0.8, layers: 2, edge: false });
        h.contour(M.ampulla, { key: 'mam', ...inv, wash: PALETTE.ochre, washAlpha: 0.405, alpha: 0.8, layers: 2, edge: false });
        h.stroke(M.deferens, { key: 'mdd', standing: 'invented', alpha: 0.5, weight: 0.7 });
        h.contour(M.prostate, { key: 'mpr', ...inv, wash: PALETTE.clay, washAlpha: 0.338, layers: 2, edge: false });
        h.stroke(M.ejac, { key: 'mej', standing: 'invented', alpha: 0.6, weight: 0.7 });
        h.stroke(M.urethraM, { key: 'mur', standing: 'invented', alpha: 0.65, weight: 0.9 });
        h.stroke(M.membrane, { key: 'mmem', standing: 'invented', alpha: 0.5, weight: 0.8 });
        h.contour(M.susp, { key: 'msu', ...inv, wash: PALETTE.graphite, washAlpha: 0.297, alpha: 0.7, layers: 2, edge: false });
        // scrotum, testis, epididymis, the duct (the plane passes between the two testes: one is drawn as the plates draw it)
        h.contour(SC.sac, { key: 'msc', ...inv, wash: PALETTE.blush, washAlpha: 0.243, alpha: 0.6, layers: 2, edge: false });
        h.contour(SC.testis, { key: 'mte', ...inv, wash: PALETTE.cream, washAlpha: 0.54, alpha: 0.75, layers: 2, edge: false });
        h.contour(SC.epi, { key: 'mep', ...inv, wash: PALETTE.ochre, washAlpha: 0.472, alpha: 0.75, layers: 2, edge: false });
        h.stroke(SC.duct, { key: 'mdu', standing: 'invented', alpha: 0.6, weight: 0.8 });

        // ---------- the penis: section invented, axis measured ----------
        wash(PP.outline, { key: 'pen-bg', color: PALETTE.paper, washAlpha: 0.85, layers: 1, edge: false });
        h.contour(PP.outline, { key: 'pen', ...inv, wash: PALETTE.apricot, washAlpha: 0.405, layers: 2, edge: false });
        h.contour(PP.cav, { key: 'pcav', ...inv, wash: PALETTE.clay, washAlpha: 0.27, alpha: 0.55, weight: 0.8, layers: 2, edge: false });
        h.contour(PP.spongy, { key: 'psp', ...inv, wash: PALETTE.dusk, washAlpha: 0.297, alpha: 0.55, weight: 0.8, layers: 2, edge: false });
        h.contour(PP.glans, { key: 'pgl', ...inv, wash: PALETTE.rose, washAlpha: 0.432, alpha: 0.8, layers: 2, edge: false });
        h.stroke(PP.urethra, { key: 'pur', standing: 'invented', alpha: 0.7, weight: 0.9 });
        h.stroke(PEN_AXIS, { key: 'axis', standing: 'woman', smooth: false, weight: 1.2 });
        g.restore();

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
            h.blob(-86, 34, far > 0.5 ? 48 : 12, far > 0.5 ? 34 : 9, { key: 'white', standing: 'unseen', tag: tr('nobody has seen this moment'), tagSide: 'bottom', alpha: Math.min(1, vl * 1.2), irregular: 0.1 });
          }
        }
        g.restore();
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
            g.globalAlpha = 0.8;
            g.setLineDash([2 * px, 2 * px]);
            g.lineWidth = px;
            g.beginPath(); g.ellipse(x, y, 2.4, 1.6, 0.4, 0, 6.2832); g.fill(); g.stroke();
          }
          g.restore();
        }
      },

      drawRise(g, e, r, far) {
        const h = e.hand, sc = e.view.scale;
        // the womb's left edge at rest and now: the bracket measures the measured 2.4 cm
        const y = WOMB_TOP[1] - 30;
        const xr = WOMB_TOP[0] + RISE_MM; // rest edge x (raised edge + 24)
        const xn = WOMB_TOP[0] + SHIFT[0] * (1 - r);
        const a = Math.min(xr, xn), b = Math.max(xr, xn);
        // the bracket is shown only once the rise is over, with its number: never a bare bracket
        const ba = far * smoothstep(0.88, 1, r);
        if (ba < 0.02) return;
        h.stroke([[xr, y], [xr, y + 7]], { key: 'br0', standing: 'woman', smooth: false, alpha: ba, weight: 1.2 });
        h.stroke([[xn, y], [xn, y + 7]], { key: 'br1', standing: 'woman', smooth: false, alpha: ba, weight: 1.2 });
        h.stroke([[a, y + 3], [b, y + 3]], { key: 'br2', standing: 'woman', smooth: false, alpha: ba, weight: 1.2 });
        h.label(tr('2.4 cm'), (a + b) / 2, y - 6 / Math.max(sc, 1e-3), { key: 'l24', size: 13, align: 'center', alpha: ba });
      },

      drawWords(g, e, r, far, near) {
        const h = e.hand, sc = Math.max(e.view.scale, 1e-3), v = e.view;
        const lab = (t, x, y, a, o = {}) => a > 0.04 && h.label(t, x, y, { key: 'w' + t, size: 13, alpha: a, ...o });
        // body rung
        lab(tr('uterus'), -138, 10, far, { align: 'right' });
        lab(tr('bladder'), -76, -34, far, { align: 'center' });
        lab(tr('vagina'), -38, 52, far, { align: 'center' });
        const rCx = lab(tr('cervix'), -122, 56, far, { align: 'right' });
        // one sentence, broken in two lines at its comma (English: 'about 22 cm,' / 'a third is root'); the lower line stands at y
        const lab2 = (text, x, y, step, o) => { const T = breakTwo(text, o.size); T.forEach((l, i) => lab(l, x, y - (T.length - 1 - i) * step, far, o)); };
        if (e.width < 600) lab2(tr('about 22 cm, a third is root'), 150, -96, 12, { align: 'right', size: 11 });
        else lab2(tr('about 22 cm in all, a third of it root'), 112, -87, 13, { align: 'left', size: 12 });
        if (e.width < 600) lab(tr('about 120°'), 150, -44, far, { align: 'right', size: 11 }); else lab(tr('about 120°'), 110, -44, far, { align: 'left', size: 12 });
        // 'the woman' moves down below the word for the cervix where a longer one would reach it (measured, screen px)
        const wx = e.width < 600 ? -178 : -222;
        let wy = e.width < 600 ? 40 : 60;
        if (rCx) {
          const tw = textWidth(tr('the woman'), 14), [sx, sy] = e.toScreen(wx, wy);
          if (sx + tw / 2 > rCx.x - 2 && sx - tw / 2 < rCx.x + rCx.w + 2 && sy > rCx.y - 2 && sy - 14 < rCx.y + rCx.h + 2) wy += (rCx.y + rCx.h + 16 - sy) / sc;
        }
        lab(tr('the woman'), wx, wy, far * 0.9, { align: 'center', size: 14 });
        lab(tr('the man'), 40, -228, far * 0.9, { align: 'center', size: 14 });
        lab(tr('sacrum'), -70, 122, far * 0.8, { align: 'center', size: 12 });
        lab(tr('rectum'), -86, 91, far * 0.8, { align: 'center', size: 11 });
        lab(tr('prostate'), 18, -94, far * 0.8, { align: 'center', size: 11 });
        lab(tr('pubic bone'), -66, -62, far * 0.8, { align: 'right', size: 12 });
        // vault rung
        lab(tr('mouth of the cervix'), OS[0] - 18, OS[1] + 6, near * 0.9, { align: 'right', size: 14 });
        lab(tr('floor of the vault'), OS[0] - 8, 69, near * 0.8, { align: 'right', size: 12 }); // left of the gel and its words, clear of the caption at the foot's right edge
        if (this.T > 0) {
          const pg = this.poolGeom();
          const ph = this.T < GEL_SET ? tr('the semen') : this.loose() < 0.1 ? tr('the gel') : this.loose() < 0.9 ? tr('the gel, loosening') : tr('loosened');
          lab(ph, pg.cx, pg.cy + pg.ry * 1.2 + 11 / sc, near * 0.9, { align: 'center', size: 14 });
          lab(tr('sperm drawn as texture only'), pg.cx, pg.cy + pg.ry * 1.2 + 26 / sc, near * smoothstep(0.1, 0.4, this.loose()) * 0.8, { align: 'center', size: 11 });
        }
        // a caption on the page, bottom, fades with the picture
        const by = v.y + (e.free.y1 - 2 - v.cy) / sc; // the caption stands at the foot and the right edge of the free area, not of the window
        const cap = this.bodyT < T_VEIL0 ? tr('The uterus rises a little.') : this.veil() > 0.2 ? '' : this.T < GEL_SET ? tr('The semen sets.') : this.loose() < 0.1 ? tr('The gel, within about a minute of the semen.') : this.loose() > 0.97 ? tr('The gel has loosened.') : tr('The gel slowly loosens.');
        // one line; where it is wider than the free area, broken into lines that stand upward from the foot (measured)
        if (cap) {
          const L = wrapText(cap, e.free.w - 52, 15);
          L.forEach((l, i) => lab(l, v.x + (e.free.x1 - 36 - v.cx) / sc, by - ((L.length - 1 - i) * 19) / sc, 0.85, { align: 'right', size: 15, key: 'cap' + cap + (i || '') }));
        }
      },

      // ------------------------------------------------------- the rest
      elements(e) {
        const r = this.rise();
        const els = [];
        const pg = this.poolGeom();
        const P = parts(r);
        const bones = femaleBones();
        const sl = slideVec(r);
        const sh = (pts) => pts.map(([x, y]) => [x + sl[0], y + sl[1]]);
        const M = malePartsFinal(), PP = penisParts(), SC = scrotumParts();
        if (this.veil() > 0.25) {
          els.push({
            id: 'white', label: tr('The moment of release'), standing: 'unseen',
            shape: { type: 'circle', x: -86, y: 34, r: 48 },
            what: tr('The picture goes white. This is where the semen is released.'),
            setting: tr('nobody has imaged it'),
            how: tr('The one MRI study of intercourse (Schultz 1999) imaged arousal and penetration only, and did not image ejaculation. No source gives the number or interval of spurts, the volume of each, or where exactly the semen lands.'),
            source: 'corpus note 07 §2a, §5 item 11; corpus note 12 §2.2, §5 item 1',
          });
          return els;
        }
        els.push(
          {
            id: 'bodies', label: tr('The two bodies, as a drawing'), standing: 'invented',
            shape: { type: 'poly', polys: [BODY_W, sh(BODY_M)] },
            what: tr('The woman lies on her back, the man above her, both seen from the side in a cut down the middle, as in an anatomy plate.'),
            setting: tr('a drawing; one position, the one the MRI study imaged'),
            how: tr('Measured: the penis (its shape and length), the place of its tip, the womb rising by 2.4 cm, and that her pubic bone lies about 4 cm nearer her head than his. Traced: her pelvic bones, from one CT scan of a woman\'s bones. Everything else is drawn after textbook description, not from a living body: no shape of the living vagina or cervix, or of a man\'s pelvis, exists in the datasets we hold, and anatomical atlases are not traced. The posture beyond the one imaged position is our choice. No skin line is drawn on purpose.'),
            source: 'corpus note 07 §2a; the bones: the chapter on birth',
          },
          {
            id: 'pelvis', label: tr('Her pelvis and spine, in the middle plane'), standing: 'specimen',
            shape: { type: 'poly', polys: [bones.sym, bones.sac, bones.l4, bones.l5sp, bones.l4sp] },
            what: tr('The cut of the pubic joint in front, the sacrum with its promontory at the top and the tail bone hooking forward at the foot, and the last two lumbar bones with their spines.'),
            setting: tr('one adult woman\'s pelvis, bone only (a CT scan); turned into this posture by us'),
            how: tr('The outlines are the ones of the birth chapter: traced from the CT surface of one woman\'s pelvis (NIH 3D Print Exchange, set 3DPX-014841, CC BY-NC-SA 4.0), enlarged to the mean size of a woman\'s pelvis late in pregnancy (corpus note 24). No cartilage, discs or soft tissue are in a bone scan. The turn into this lying posture, with the small of the back flattened and the hips bent, and the place of the pelvis along the penis, are ours. The cut of the pubic joint in the scan is where the two pubic bones nearly meet.'),
            source: 'NIH 3D Print Exchange 3DPX-014841; corpus note 24 §4; the chapter on birth',
          },
          {
            id: 'rectum', label: tr('Her rectum, anal canal and pelvic floor'), standing: 'invented',
            shape: { type: 'poly', polys: [P.rectum, P.anal, P.perineal] },
            what: tr('The rectum lies in the hollow of the sacrum, flattened and empty, and turns down into the anal canal. The perineal body is the wedge between the lower back wall of the vagina and the anal canal. The thin line is the pelvic floor, the muscle sling that holds the organs up and is pierced by urethra, vagina and anal canal.'),
            setting: tr('drawn after textbook description; no size from a source of ours'),
            how: tr('The levator muscles of the floor lie to the sides of the middle plane, so in this cut the floor can only be drawn as a line. The rectum and the anal canal follow the sacrum and tail bone: where they turn at the floor is as taught, the sizes and the emptiness are ours.'),
            source: 'our own drawing after textbook description',
          },
          {
            id: 'bladder', label: tr('Her bladder and urethra'), standing: 'invented',
            shape: { type: 'poly', polys: [P.bladder, P.urethra] },
            what: tr('The bladder, half full, behind the pubic joint and resting on the front wall of the vagina. The urethra runs down inside that wall, about 4 cm, to its mouth just in front of the opening of the vagina.'),
            setting: tr('drawn after textbook description'),
            how: tr('Textbooks give the female urethra about 4 cm; this is not in our library. Here the penis presses the urethra against the lower edge of the pubic joint. How full the bladder is, and its shape, are ours.'),
            source: 'our own drawing after textbook description',
          },
          {
            id: 'pouches', label: tr('The two pouches of the lining of the belly'), standing: 'invented',
            shape: { type: 'paths', r: 3, paths: [P.peri, P.peri2] },
            what: tr('The peritoneum, the thin lining of the belly, dips down in front of the womb into a shallow pouch above the bladder, and behind it into a deep pouch above the back wall of the vagina, in front of the rectum.'),
            setting: tr('drawn after description; the line is ours'),
            how: tr('The deep one is the rectouterine pouch (pouch of Douglas), the shallow one the uterovesical pouch; both are named in the embryology texts (Sadler). Where the line runs here is our drawing.'),
            source: 'Sadler, Langman\'s Medical Embryology (the pouches are named in its figures)',
          },
          {
            id: 'clitoris', label: tr('The clitoris'), standing: 'invented',
            shape: { type: 'poly', polys: [P.clitBody, P.clitGlans] },
            what: tr('The glans and the body of the clitoris, lying along the front of the pubic joint. Its two legs run to the sides along the pubic bones, out of this plane, so they are not cut here.'),
            setting: tr('drawn after textbook description'),
            how: tr('The cut passes between the labia, so they are not drawn. Size and place are ours.'),
            source: 'our own drawing after textbook description',
          },
          {
            id: 'uterus', label: tr('The uterus, raised'), standing: 'woman', standingWords: tr('The rise: measured by MRI'),
            shape: { type: 'poly', pts: P.womb },
            what: tr('The womb. During penetration it rises by 2.4 cm, which is what the bracket above it measures.'),
            setting: tr('MRI during intercourse, one position (missionary); abstract read only'),
            how: tr('Measured in 13 experiments with 8 couples and 3 single women: the uterus rose 2.4 cm during intromission. Its outline here is made up: the resting womb is textbook 7–8 cm long and 2–3 cm thick, seen from the side a bean, leaning forward over the bladder at about a right angle to the vagina (corpus note 12 §2.5); only the 2.4 cm is measured. The study reports the lift, not a change of angle, so the womb keeps its angle here. The speed of the rise is also ours: it is drawn in about half a minute. It is the same size as the womb seen from the front in the next chapter.'),
            source: 'corpus note 07 §2a; corpus note 12 §2.5',
          },
          {
            id: 'vagina', label: tr('The vagina'), standing: 'invented',
            shape: { type: 'poly', pts: P.wall },
            what: tr('The vagina, here holding the penis: its front wall lies on the penis along its upper side, its back wall along its underside. Round the cervix it opens into the vault, shallow in front, deep behind.'),
            setting: tr('no shape measured'),
            how: tr('At rest the vagina is a flat slit, its walls touching, and its back wall is longer than its front wall (textbook; held in no source of ours). In the MRI study the front wall lengthened by about 1 cm in arousal. Its shape is not given anywhere; this one is made up, with no tracing. The vagina is acid before semen arrives (about pH 4.3, a textbook figure) and is buffered within seconds (one fertile couple, cited, unchecked).'),
            source: 'corpus note 07 §2a; corpus note 25 §4b; corpus note 12 §2.3',
          },
          {
            id: 'cervix', label: tr('The cervix'), standing: 'invented',
            shape: { type: 'poly', pts: P.cervix },
            what: tr('The neck of the womb, hanging into the top of the vagina, with its canal and its mouth at the tip. The tip of the penis lies in the shallow pocket in front of it.'),
            setting: tr('no shape measured'),
            how: tr('The cervix is the lower third of the womb. Textbooks say the canal is 2–3 cm, not sourced here (corpus note 12 §2.4). The shape and size are made up after description. The mouth of the cervix is the next place the story goes.'),
            source: 'corpus note 07 §2a; corpus note 12 §2.4–2.5',
          },
          {
            id: 'm-bones', label: tr('His pubic joint and sacrum'), standing: 'invented',
            shape: { type: 'poly', polys: [sh(M.symphysis), sh(M.sacrum)] },
            what: tr('The cut of his pubic joint and his sacrum with the tail bone, behind his bladder and rectum. His pubic joint lies about 4 cm lower, toward his feet, than hers.'),
            setting: tr('drawn by us after description; no scan of a man\'s pelvis is among our datasets'),
            how: tr('In the MRI study the woman\'s pubic bone lay about 4 cm nearer her head than the man\'s; the drawing keeps that. The shapes are ours: a man\'s sacrum is taught as longer and less curved than a woman\'s, his pubic arch narrower.'),
            source: 'corpus note 07 §2a (the offset of the pubic bones); the rest is our own drawing',
          },
          {
            id: 'm-bladder', label: tr('His bladder'), standing: 'invented',
            shape: { type: 'poly', pts: sh(M.bladder) },
            what: tr('His bladder, half full, behind the pubic joint, its neck resting on the prostate.'),
            setting: tr('drawn after textbook description'),
            how: tr('How full it is, and its shape, are ours.'),
            source: 'our own drawing after textbook description',
          },
          {
            id: 'prostate', label: tr('The prostate, seminal vesicle and ducts'), standing: 'invented',
            shape: { type: 'poly', polys: [sh(M.prostate), sh(M.vesicle), sh(M.ampulla)] },
            what: tr('The prostate lies under the bladder like a chestnut, with the urethra through its front third. Behind the bladder lie the seminal vesicle and the widened end (ampulla) of the sperm duct; from them the ejaculatory duct runs through the back of the prostate into the urethra.'),
            setting: tr('drawn after textbook description; sizes are ours'),
            how: tr('The seminal vesicles and the ducts are paired and lie to the sides of the middle plane; as the textbooks draw it, one side is shown. In the order of emission the prostate\'s fluid comes first, then the vesicles\', then the sperm from the duct (Williams). The sizes (the prostate about 3 by 4 cm, the vesicle about 5 cm) are those taught in anatomy and are held in no source of ours.'),
            source: 'corpus note 12 §2.1; our own drawing after textbook description',
          },
          {
            id: 'm-floor', label: tr('His pelvic floor, rectum and anal canal'), standing: 'invented',
            shape: { type: 'poly', polys: [sh(M.rectum), sh(M.anal), sh(M.perineal)] },
            what: tr('The membranous urethra runs down through the pelvic floor (the thin line) into the bulb of the penis. Behind lie the rectum, flattened, the anal canal, and between bulb and anal canal the perineal body.'),
            setting: tr('drawn after textbook description'),
            how: tr('The muscles of the floor lie to the sides of the middle plane, so it is drawn as a line. Sizes are ours.'),
            source: 'our own drawing after textbook description',
          },
          {
            id: 'root', label: tr('The root of the penis and the bulb'), standing: 'invented',
            shape: { type: 'poly', pts: sh(band([A, B], 17, 15)) },
            what: tr('The penis does not begin where it leaves the body: its root, a third of its length, runs back inside to the pelvic floor, where its back end, the bulb, lies under the prostate. A ligament from the front of the pubic joint holds the bend.'),
            setting: tr('the third is measured by MRI; the parts of the root and the ligament are drawn after description'),
            how: tr('The MRI study found that a third of the penis is root (the crura and bulb) and that the outer part leaves it at about 120°. The bulb, the two legs and the ligament are drawn after textbook description, not measured.'),
            source: 'corpus note 07 §2a; our own drawing after textbook description',
          },
          {
            id: 'scrotum', label: tr('The scrotum, testis and epididymis'), standing: 'invented',
            shape: { type: 'poly', polys: [sh(SC.sac)] },
            what: tr('The scrotum with one testis and its epididymis, and the sperm duct rising from it. The duct climbs beside the root of the penis and leaves this plane toward the pelvis, where it meets the ampulla behind the bladder.'),
            setting: tr('drawn after textbook description; the sizes are ours'),
            how: tr('A wall divides the scrotum in two and the cut passes along it, so one testis is drawn as the plates draw it, as if seen through. The epididymis is a coiled duct about 6 m long, where sperm spend about 12 days (Carlson; Larsen gives 15 to 20 feet).'),
            source: 'corpus note 12 §2.1',
          },
          {
            id: 'penis', label: tr('The penis, outline and section'), standing: 'invented',
            shape: { type: 'poly', pts: sh(PP.outline) },
            what: tr('The outline of the penis in section. Its width and its look are made up; the thin ink line inside it is the measured part. The two cavernous bodies lie on top, the spongy body with the urethra under them, ending in the glans.'),
            setting: tr('the shape of the outline is invented'),
            how: tr('Hold the ink line to see what was measured. The outline round it, the width, the bodies and the urethra in it are our drawing after description. Nothing here is a straight penis: that is not what was imaged.'),
            source: 'our own drawing; the measured line inside it: corpus note 07 §2a',
          },
          {
            id: 'axis', label: tr('The bent penis (the ink line)'), standing: 'woman', standingWords: tr('Measured by MRI during intercourse'),
            shape: { type: 'poly', polys: [sh(band([A, B], 8)), sh(band([B, G], 8))] },
            what: tr('The penis is not straight but bent like a boomerang: about a third of its length is root, the outer part lies at about 120° to it, nearly parallel to the woman\'s spine. Root and body together are about 22 cm.'),
            setting: tr('MRI during intercourse, missionary position; 13 experiments, 8 couples, 3 single women'),
            how: tr('Schultz 1999, read as an abstract only. One position; other positions are not imaged. At full penetration the tip lay in the front pocket (anterior fornix) of the vagina in three experiments, in the back pocket in one. The ink line is drawn from these figures; the width is not measured.'),
            source: 'corpus note 07 §2a, §1',
          },
        );
        if (this.T > 0) {
          const poly = this.poolPoly(pg.rx, pg.ry, pg.cx, pg.cy);
          els.push({
            id: 'gel', label: this.T < GEL_SET ? tr('The semen, setting') : tr('The gel'), standing: 'invented',
            shape: { type: 'poly', pts: poly },
            what: tr('The semen after release: within about a minute it sets into a loose gel, not a plug, and then loosens again.'),
            setting: tr('cited from reviews; our drawing of its place, look and loosening'),
            how: tr('A review citing a 1962 paper says semen pools near the mouth of the cervix, and one citing a 1992 paper says it sets within about a minute into a loose gel. Collected semen liquefies usually within 15–30 minutes; another source says the gel degrades in half an hour to an hour: the sources differ, so no single time is drawn. Some of it flows back; a study of 11 volunteers found flowback in 94% of copulations, median 30 minutes after. None of the sources gives the size or shape of the gel; its look and how it dissolves are ours. A textbook picture of a firm plug sealing the cervix is not what the review says.'),
            source: 'corpus note 25 §4b, §8; corpus note 07 §2a; corpus note 12 §2.2',
          });
          if (this.loose() > 0.1) {
            els.push({
              id: 'texture', label: tr('The texture standing for sperm'), standing: 'unseen',
              shape: { type: 'circle', x: pg.cx, y: pg.cy, r: Math.max(pg.rx, pg.ry) },
              what: tr('Fine marks in the loosening gel, standing for sperm leaving it.'),
              setting: tr('nobody has seen this in a woman'),
              how: tr('A real sperm is about 60 micrometers long and would be a speck at this scale; the marks are drawn far bigger than that and have no direction. Sperm are said to enter the cervix within minutes of deposit (a review, cited, unchecked); most never leave the vagina.'),
              source: 'corpus note 25 §4b',
            });
          }
          if (this.loose() > 0.5) {
            els.push({
              id: 'flow', label: tr('The flowback'), standing: 'invented',
              shape: { type: 'poly', pts: band(FLOW, 6) },
              what: tr('Some of the semen flows back out.'),
              setting: tr('cited from one study of 11 volunteers; the drawing is ours'),
              how: tr('Flowback in 94% of copulations; median 30 minutes after (range 5–120); median 35% of sperm lost (Baker and Bellis 1993, via a review; cited, unchecked). It is usual, not a failure.'),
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
          if (this.T <= 0) return tr('Close up on the top of the vagina, drawn after description. The cervix hangs into it from above, its mouth at the tip; the tip of the penis lies in the shallow pocket in front of the cervix, and the deep pocket lies behind. The cervix and the roof move up a little as the uterus rises.');
          if (this.T < GEL_SET) return tr('Close up at the mouth of the cervix. A small pool of semen lies on the floor of the vault, below the cervix, and a faint web is forming in it as it sets into a loose gel.');
          return this.loose() < 0.1
            ? tr('Close up at the mouth of the cervix. A loose gel lies on the floor of the vault, dotted with a web of fine strands. It is a loose gel, not a plug.')
            : tr('Close up at the mouth of the cervix. The web of the gel is giving way strand by strand and fine marks, standing for sperm, drift in it. A few drops flow back along the floor.');
        }
        if (this.veil() > 0.3) return tr('The picture is white. Nobody has imaged this moment; the words say so.');
        if (this.T > 0) return tr('Two bodies in cross-section, drawn as an anatomy plate. In the vault of the vagina, near the mouth of the cervix, the semen has set into a loose gel. The penis is shown only by a thin ink line, the measured part.');
        return tr('Two bodies in cross-section, drawn as an anatomy plate, no faces and no skin line. The woman lies on her back, the man above her. The penis is bent like a boomerang, about 22 cm in all. The uterus rises slowly by 2.4 cm and the man comes in a little with it.');
      },

      done(e) {
        return this.T >= GEL_SET && this.life >= 25;
      },
    };
  },
};
