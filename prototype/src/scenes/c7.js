// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 7, Hatching and implantation (days 5 to 13).
//
// Begins where chapter 6 ends: the blastocyst in its shell (drawEarlyConceptus), arrived in the uterus. Ends with the
// whole child inside the lining at about day 13 (Carnegie stage 6a: secondary yolk sac, connecting stalk, first villi;
// the strip used to stop at day 12, the last day before the secondary yolk sac, and now runs one day on because the
// specimens of 13 days (8672, 8360, 7801; note 18 s2d) are the first with it). The form is the three ways this stretch is known, laid side by
// side under the picture (the "ledger"): human embryos in a dish (hatching to day 14), preserved specimens (days
// 7 to 12, one embryo per day, none for day 10), and a living woman (nobody has seen any of it; only the child's
// hormone in her urine). The picture changes hand with the day: the dish film (ink, "in a dish") and the body's
// free days on white paper (nobody has seen this), then pencil from the first preserved specimen on.
//
// The play: the days move by a drag sideways, by the strip, by the keys or by the clock. A drag that starts in
// the lining tries to choose where the child lands: it leaves a dotted mark and nothing else; the child lands
// where it lands, and that it lands is not the viewer's to decide.
//
// World units are micrometres. The site lies at SX, SY (the back wall, upper half: only the picture's choice).
// Everything of the child is drawn relative to the site.
//
// Figures and locators (corpus = womb-surround-corpus/notes; fact sheet = docs/research/journey-fact-sheet-
// chapters-0-and-6-13.md, chapter 7 section, lines 335-447; "PO" days after ovulation, "PF" after fertilisation,
// the notes treat PO = PF within about a day; the age is therefore passed as uncertain):
//   lining about 10 mm across both walls, 5 days after ovulation (median about 10.1 mm: the second quartile cut
//     of 9.1 / 10.1 / 12.1 mm; 808 women, ultrasound, frozen-embryo cycles)      corpus note 38 s2a (ONO20)
//   about 5 mm per wall: our halving, not a measurement                           corpus note 38 s2a reading
//   window of implantation about four days (a review statement)                   corpus note 38 s3 (QUI20)
//   glands: straight parallel tubes in the upper lining, a horizontal net at the base; 3D studies, women 30-50
//                                                                                corpus note 38 s2b (TEM22, YAM21)
//   fluid in the cavity: 37 C, pH 6.8 (53 women), oxygen about 2.5 % (21 women)   corpus note 38 s2d
//   glands' secretions and plasma feed the child before the placenta               corpus note 38 s5; corpus note 18 s3 stage 5
//   blastocyst about 155-160 um (dish), 58 cells on day 5: 38 outer, 20 inner (dish); 5 of 58 inner in a fixed
//     specimen of about 4 days; 8 of 107 in one of 4.5 days                       corpus note 38 s10, s12; fact sheet table
//   hatching: day 5 still hatching, hatched with an empty shell by day 6 (dish); one film took 7 h 25 min;
//     no human specimen between 4.5 and 7 days                                    fact sheet table; corpus note 29 s9; note 18 s5
//   attached with the side that carries the inner cells, 5 of 7 (dish)            corpus note 38 s6 (RUA22)
//   dish with engineered lining: apposition about 6-7 d, adhesion about 7 d, entry peak 8 d, below the surface by
//     10 d                                                                        corpus note 20 s7b; fact sheet table
//   the outer layer slips between the surface cells (dish; rhesus monkey, electron microscope)  corpus note 38 s6
//   specimens: 7 d: 0.120 x 0.306 x 0.330 and 0.125 x 0.300 x 0.450 mm; disc 0.036 x 0.078 x 0.090 / 0.044 x
//     0.092 x 0.126 mm; 8 d: 0.150 x 0.210 x 0.306 mm; 9 d: 0.21-0.31 x 0.40-0.50 x 0.42-0.58 mm (3); 11 d:
//     0.713 x 0.515 x 1.026 mm; 12 d: first side 0.75-0.96 mm (4); the 12-day ovum 0.835 x 0.540 x 0.948 mm with a
//     disc 0.165 x 0.045 x 0.204 mm; day 10: none                                 corpus note 31 s2a; corpus note 18 s2d; fact sheet table
//   spaces in the outer layer from day 9 (mostly plasma), maternal blood as a broken red ring about 1 mm across
//     at 11-12 d                                                                  fact sheet table; corpus note 18 s4.3
//   first urinary hormone 6-12 d after ovulation in 141 lasting pregnancies, 118 (84 %) on days 8-10 (189 women,
//     daily urine)                                                                corpus note 26 s3b
//   site: 12 of 17 normal ova on the back wall, 5 on the front, all in the upper half (26 implanted)  corpus note 18 s2e
//   screen time 8 min for days 5 to 12: real 7 days = 604,800 s, so about x1,260  TIMELINE chapter table; fact sheet
//
// The inside of the child, the lining around it and the early blastocyst are drawn by figures-early.js, whose header
// holds the drawing sheet (every structure with its locator). This file keeps the specimens' overall sizes (KL, KH),
// the place of the child by day, the camera, the ledger and the cards.
//
// Our own: the layout, colours, the dish film's place, the shell in the body, the slit's thickness, gland
// spacing, depth of the child at each day, the shape between specimens (listed in `invented`).

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import {
  drawEarlyConceptus, drawImplanted, drawPlug, drawEpithelium, drawDecidua, drawVessels, drawSpiralArteries,
  drawStroma, drawGland, implantGeometry, EPI_W, EPI_H,
} from './figures-early.js';
import { hardIdsForChapter } from '../data/hard.js';
import { placeForces } from '../draw/forces.js';

const TAU = Math.PI * 2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (x) => x * x * (3 - 2 * x);

// ---- the world ------------------------------------------------------------
const SX = 2500, SY = 350; // the site on the back wall: surface of the lower wall at y = SY
const FILM = 350; // half of the slit between the two walls (our drawing; the depth is not in the sources)
const WALL = 5100; // one wall, our halving of the measured 10 mm
const GLAND_STEP = 260; // spacing of gland openings: ours
const D0 = 5, D1 = 13;
let CURD = 5; // the day the running scene stands on (the camera's width follows the child's size)
let ENV = null; // the live env of the running scene (its width and height are kept current by the shell)
const PORTRAIT = () => !!ENV && ENV.width < ENV.height * 0.9;

// piecewise values through the specimen days, eased between them (the line between specimens is ours)
const KL = [[5, 108], [6, 108], [7, 390], [8, 306], [9, 480], [11, 1000], [12, 960], [13, 1250]]; // longest side, um (13: 8672 1.14, 8360 1.47, 7801 2.6 mm; drawn at the near two)
const KH = [[5, 108], [6, 108], [7, 125], [8, 150], [9, 260], [11, 515], [12, 500], [13, 850]]; // shortest side, um
const KT = [[5, 6], [6, 6], [7, 40], [8, 40], [9, 70], [11, 100], [12, 110]]; // outer layer thickness, um
const KTOP = [[7, -45], [8, 15], [9, 30], [10, 15], [11, -40], [12, -90], [13, -140]]; // top of the child, rel. to the surface
const KDD = [[7, 100], [9, 100], [11, 170], [12, 190]]; // disc, longest side
const KDT = [[7, 40], [12, 45]]; // disc thickness
const KAM = [[8, 12], [9, 14], [11, 24], [12, 30]]; // amniotic cleft
const KYW = [[9.4, 40], [11, 280], [12, 410]]; // yolk sac / exocoelom
const KYH = [[9.4, 28], [11, 150], [12, 200]];

function key(D, K) {
  if (D <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) {
    if (D <= K[i][0]) { const a = K[i - 1], b = K[i]; return lerp(a[1], b[1], ease((D - a[0]) / (b[0] - a[0]))); }
  }
  return K[K.length - 1][1];
}

// specimens, for the size display and the lane: day -> whole child (longest side, mm) and the disc
const SPECIMENS = [
  { d: 7, whole: [0.3, 0.45], wl: '0.3-0.45 mm', disc: [0.09, 0.13], dl: '0.09-0.13 mm', n: 'two specimens (8225, 8020; longest sides 0.33 and 0.45 mm, the other sides about 0.3)', src: 'corpus note 31 §2a, from corpus note 18 §2d' },
  { d: 8, whole: 0.306, wl: '0.31 mm (one specimen)', disc: 0.1, dl: 'about 0.1 mm', n: 'one specimen (8155)', src: 'corpus note 31 §2a, from corpus note 18 §2d; corpus note 38 §12' },
  { d: 9, whole: [0.42, 0.58], wl: '0.42-0.58 mm', disc: 0.1, dl: 'about 0.1 mm', n: 'three specimens (8215, 8171, 8004)', src: 'corpus note 31 §2a, from corpus note 18 §2d; corpus note 38 §12' },
  { d: 11, whole: 1.026, wl: '1.0 mm (one specimen)', disc: [0.15, 0.2], dl: '0.15-0.2 mm', n: 'one specimen (7699)', src: 'corpus note 31 §2a, from corpus note 18 §2d; corpus note 38 §12' },
  { d: 12, whole: [0.75, 0.96], wl: '0.75-0.96 mm', disc: [0.165, 0.204], dl: '0.17-0.20 mm', n: 'four specimens (7950, 7700, 8558, 8330)', src: 'corpus note 31 §2a, from corpus note 18 §2d' },
  { d: 13, whole: [1.0, 1.47], wl: '1.0-1.5 mm', disc: [0.188, 0.203], dl: '0.19-0.20 mm', n: 'two of the three specimens (8672, 8360; the third, 7801, is larger, 1.4 x 1.9 x 2.6 mm)', src: 'corpus note 31 §2a, from corpus note 18 §2d' },
];


function ellipsePts(cx, cy, a, b, n = 18) {
  const pts = [];
  for (let i = 0; i < n; i++) { const t = (i / n) * TAU; pts.push([cx + Math.cos(t) * a, cy + Math.sin(t) * b]); }
  return pts;
}

// a tiny deterministic hash for gland wobble
const rungsOf = (inst) => inst.sceneRungs ?? (inst.sceneRungs = SCENE.rungs);
const wideEnough = (sc) => sc > 0.035; // the surface cells are drawn when a cell is at least a pixel wide
const hash = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

const SCENE = {
  id: 'c7',
  chapter: 7,
  title: 'Hatching and implantation',
  blurb: 'The child leaves its shell, touches the lining and goes in. Days 5 to 13.',
  built: true,
  stripRows: 2.1, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: 'Drag sideways to move the days. Hold anything to ask how we know.',
  thresholdText: 'The child lies inside the lining, at about day 13. The way on goes to its first form.',

  clocks: [
    { id: 'week', label: 'The days', rate: 1260, sentence: 'One second here is about twenty minutes there. The eight days pass in about nine minutes.' },
    { id: 'quick', label: 'Quickly', rate: 8640, sentence: 'One second here is two and a half hours there. The eight days pass in about eighty seconds.' },
    { id: 'slow', label: 'Slowly', rate: 420, sentence: 'One second here is seven minutes there. The eight days pass in about twenty-seven minutes.' },
  ],
  defaultClock: 'week',

  rungs: [
    { id: 'lining', label: 'The lining', x: SX, y: 1200, span: 20000, spanUm: 20000 },
    { id: 'child', label: 'The child and the wall', x: SX, y: SY + 220, span: 1000, spanUm: 1000 }, // x, y, span are fitted to the free area every frame (updateRungs)
    { id: 'door', label: 'The way in', x: SX, y: SY + 40, span: 520, spanUm: 520 },
    { id: 'disc', label: 'The disc', x: SX, y: SY + 200, span: 300, spanUm: 300 },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.7.hatching-seen-only-in-a-dish', at: 14 },
    { id: 'fact.all.the-child', at: 40 },
    { id: 'fact.7.back-first', at: 80 },
    { id: 'fact.7.never-watched', at: 130 },
    { id: 'fact.7.the-whole-child-grows', at: 190 },
    { id: 'fact.7.spaces-of-its-own', at: 250 },
  ],

  hard: hardIdsForChapter(7),

  invented: [
    'the whole body side of days 5 to 7: where the child lies in the cavity, how it comes out of its shell, where the shell goes and that it stays behind, how it comes down to the wall (nobody has seen any of it in a woman)',
    'the thickness of the slit between the two walls and how the walls touch each other (not in the sources read)',
    'one wall as half of the measured thickness, the spacing of the glands, how they are drawn and the pale fluid above the surface',
    'where on the wall the child lands (the sources give only the upper half, mostly the back wall) and how deep it lies on each day (no measurements of depth)',
    'the shape of the child between the days with a specimen, and its steady growth through day 10, for which no specimen exists',
    'where each part lies inside the child (the disc toward the wall, the cleft under it, the yolk sac above), the number, size and shape of the spaces in the outer layer, of the cells drawn in each layer, of the web of loose cells and of the villi, and the look of every cell and nucleus',
    'how the first yolk sac turns into the second one and how the disc comes to hang on its stalk (the specimens only show before and after), which side the stalk lies on, and the cysts',
    'living form: the specimens are fixed and their cavities collapsed or flat at 7 and 8 days; the drawing opens them (cavity about half the thickness), fills the yolk sac, amnion and chorionic cavity, and draws the blastocyst full and expanded; how far the living cavity was open is not measured',
    'the day the strip now ends: it runs to day 13, one day beyond the earlier version, because the first specimens with the second yolk sac are of 13 days',
    'the plug over the entry (named in the books, no size) and the surface cells growing over it',
    'the lining round the child: the swelling and the round cells of the decidual change (their number and spread), the swollen vessel under the child and its branches, the spiral arteries (number, place, coil), the surface cells, the glands\' opening and length',
    'the dish film placed beside the body and fading after day 7, the lanes under the picture, the colours and the speeds (x1,260, x8,640, x420)',
  ],

  create(env) {
    ENV = env;
    CURD = D0;
    return {
      e: env,
      D: D0,
      life: 0,
      dragAt: -99,
      reached: false,
      mark: null, // {x, y, at}: where the viewer tried to place it
      markN: 0,

      update(dt, e) {
        this.life += dt;
        if (this.life - this.dragAt > 0.5) this.D = Math.min(D1, this.D + (dt * e.clock.rate) / 86400);
        CURD = this.D;
        if (this.D >= D1 - 0.02) this.reached = true;
        if (this.mark && this.life - this.mark.at > 14) this.mark = null;
      },

      // ------------------------------------------------ everything of the moment, in one place
      S(e) {
        const D = this.D;
        const portrait = e.width < e.height * 0.9;
        const a = key(D, KL) / 2, b = key(D, KH) / 2, t = key(D, KT);
        const free = D < 7;
        // sideways: it comes from the side of the shell and lands at x = 0
        const cx = lerp(120, 0, ease(clamp01((D - 5.9) / 1.1)));
        const bob = free ? 5 * Math.sin(this.life * 0.55) * (1 - smoothstep(6.5, 7, D)) : 0;
        const cy = free ? lerp(-190, 17.5, ease(clamp01((D - 6.0) / 1.0))) + bob : key(D, KTOP) + b;
        const dish = portrait ? { x: -430, y: -480 } : { x: -480, y: -200 };
        const spec = SPECIMENS.find((s) => Math.abs(D - s.d) < 0.5) ?? null;
        return {
          D, portrait, a, b, t, cx, cy, free, dish, spec,
          patchA: 1 - smoothstep(6.8, 7.3, D),
          filmA: 1 - smoothstep(6.9, 7.5, D),
          hatch: Math.pow(clamp01((D - 5) / 0.85), 0.7),
        };
      },

      // the camera fits the free area every frame: the whole child (or, before day 7, the film and the white patch) large
      // and clear of the strip, the top bar and the age block; the closer rungs are multiples of it
      updateRungs(e) {
        const S = this.S(e), f = e.free, D = S.D;
        const sh = Math.max(1, Math.min(f.w, f.h));
        const eb = S.portrait ? { x0: -560, x1: 330, y0: -640, y1: 120 } : { x0: -640, x1: 340, y0: -360, y1: 120 };
        const cb = { x0: S.cx - S.a - 30, x1: S.cx + S.a + 30, y0: S.cy - S.b - 70, y1: S.cy + S.b + 30 };
        const t = smoothstep(6.3, 7.1, D);
        const bb = { x0: lerp(eb.x0, cb.x0, t), x1: lerp(eb.x1, cb.x1, t), y0: lerp(eb.y0, cb.y0, t), y1: lerp(eb.y1, cb.y1, t) };
        const sc1 = Math.min((f.w * 0.9) / (bb.x1 - bb.x0), (f.h * 0.88) / (bb.y1 - bb.y0));
        const R = this.e && this.rungsRef ? this.rungsRef : (this.rungsRef = e.sceneRungs ?? null);
        void R;
        const rg = rungsOf(this);
        const r1 = rg[1], r2 = rg[2], r3 = rg[3];
        r1.x = SX + (bb.x0 + bb.x1) / 2; r1.y = SY + (bb.y0 + bb.y1) / 2; r1.span = r1.spanUm = sh / sc1;
        const sc2 = sc1 * (D < 7 ? 2.3 : 1.9);
        r2.x = SX + S.cx; r2.y = SY + S.cy - (D < 7 ? 0 : S.b * 0.35); r2.span = r2.spanUm = sh / sc2;
        let w3 = 260, c3y = S.cy;
        if (D >= 7) { const G = implantGeometry(D, S.a, S.b); w3 = Math.max(260, G.dw * 2.3); c3y = S.cy + G.botY(0) - G.stack * 0.7; }
        const sc3 = Math.min((f.w * 0.72) / w3, (f.h * 0.75) / (w3 * 0.6));
        r3.x = SX + S.cx; r3.y = SY + c3y; r3.span = r3.spanUm = sh / sc3;
      },

      // plain-words labels with leader lines, in screen pixels, collision-checked; fewer and shorter on a phone
      drawLabels(e, S, A) {
        const D = S.D;
        const ri = e.view.rungIndex;
        if (D < 7.4 || ri === 0 || A < 0.02) return;
        const h = e.hand, f = e.free, port = S.portrait;
        const G = implantGeometry(D, S.a, S.b);
        const band = (t, r) => { const mx = Math.cos(t) * G.midA, my = G.cyc + Math.sin(t) * G.midB, qx = Math.cos(t) * S.a, qy = Math.sin(t) * S.b; return [lerp(mx, qx, r), lerp(my, qy, r)]; };
        const items = [];
        const add = (long, short, p, pri, disc) => items.push({ t: port ? short : long, p: [SX + S.cx + p[0], SY + S.cy + p[1]], pri, disc });
        add('the outer layer (syncytium)', 'outer layer', band(2.6, 0.8), 1);
        if (D >= 8.6) add(D < 10.6 ? 'spaces, with plasma' : 'spaces, with her blood', 'spaces', band(1.25, 0.5), 2);
        if (D >= 8.8) add('the cell layer under it', 'cell layer', [Math.cos(-2.4) * G.midA, G.cyc + Math.sin(-2.4) * G.midB], 5);
        add(D < 12.2 ? 'the cavity' : 'the chorionic cavity', D < 12.2 ? 'cavity' : 'chorionic cavity', [-G.ac * 0.5, G.cyc - G.bc * 0.15], 3);
        if (D >= 7.6) add('plug over the entry', 'plug', [0, -S.b - 6], 4);
        const fl = (u) => G.botY(u) - 0.8;
        if (D >= 8.3) add('amniotic cavity', 'amnion', [-G.dw * 0.12, fl(0) - Math.max(2, G.am * 0.5)], 6, 1);
        add('upper layer (epiblast)', 'upper layer', [-G.dw * 0.3, fl(0) - G.am - G.epi * 0.5], 7, 1);
        add('lower layer (hypoblast)', 'lower layer', [G.dw * 0.3, fl(0) - G.am - G.epi - G.hy * 0.5], 8, 1);
        if (G.yw > 8) add(D >= 12.6 ? 'second yolk sac' : 'yolk sac', 'yolk sac', [G.yw * 0.3, G.yc], 5, 0);
        if (D >= 11.4) add('connecting stalk', 'stalk', [G.aw * 0.45 + 32, (G.botY(G.aw * 0.5 + 30) + G.wallY(G.aw * 0.5 + 30)) / 2], 6, 1);
        if (D >= 12.4) add('first villi', 'villi', band(-1.45, 0.55), 6);
        // the lining's own parts: a gland and a spiral artery to the right of the child
        {
          const gk = Math.ceil((SX + S.cx + S.a + 260) / GLAND_STEP);
          const gx = gk * GLAND_STEP + (hash(gk, 1) - 0.5) * 60;
          items.push({ t: 'a gland', p: [gx + Math.sin(450 / 190 + hash(gk, 3) * 6) * 26, SY + EPI_H + 450], pri: 9 });
          const ax = SX + 760, tt = 0.78;
          const amp = lerp(26, 60, 1 - Math.abs(2 * tt - 1)) * (1 - 0.5 * tt * tt);
          items.push({ t: 'a spiral artery', short: 'artery', p: [ax + Math.sin(tt * 15 + ax * 0.01) * amp, lerp(SY + WALL - 350, SY + EPI_H + 120, tt)], pri: 9 });
        }
        const [Lx] = e.toScreen(SX + S.cx - S.a, 0), [Rx] = e.toScreen(SX + S.cx + S.a, 0);
        const cxs = (Lx + Rx) / 2;
        const maxN = port ? 4 : 11;
        const placed = [];
        const out = [];
        for (const it of items.sort((p, q) => p.pri - q.pri)) {
          const [sx, sy] = e.toScreen(it.p[0], it.p[1]);
          if (sx < f.x0 + 6 || sx > f.x1 - 6 || sy < f.y0 + 8 || sy > f.y1 - 8) continue;
          if (it.disc !== undefined && it.disc !== 0) { const dwPx = G.dw * e.view.scale; if (dwPx < 70) continue; }
          const txt = port && it.short ? it.short : it.t;
          const size = port ? 10 : 11;
          const w = txt.length * size * 0.5;
          let side = sx < cxs ? -1 : 1;
          let lx = side < 0 ? Math.min(Lx - 14, sx - 18) : Math.max(Rx + 14, sx + 18);
          let leader = !port;
          if (side < 0 ? lx - w < f.x0 + 4 : lx + w > f.x1 - 4) { leader = false; lx = sx; side = 0; }
          if (port) { leader = false; lx = sx; side = 0; }
          if (side === 0 && !port) lx = Math.max(f.x0 + 4 + w / 2, Math.min(f.x1 - 4 - w / 2, lx)); // a label written centred keeps to the free area
          let ly = side === 0 ? sy - 7 : sy;
          let ok = false;
          for (let tries = 0; tries < 6 && !ok; tries++) {
            const rx0 = side === 0 ? lx - w / 2 : side < 0 ? lx - w : lx, rx1 = rx0 + w;
            if (!placed.some((q) => rx0 < q.x1 + 4 && rx1 > q.x0 - 4 && ly - 12 < q.y1 && ly + 4 > q.y0)) { placed.push({ x0: rx0, x1: rx1, y0: ly - 12, y1: ly + 4 }); ok = true; } else ly += 15;
          }
          if (!ok || ly > f.y1 - 6 || ly - 11 < f.y0 + 2 || out.length >= maxN) continue; // (a word's top stays below the hint row too)
          out.push({ txt, sx, sy, lx, ly, side, leader, size });
        }
        e.screen((g) => {
          g.save();
          for (const o of out) {
            if (o.leader) { g.beginPath(); g.moveTo(o.sx, o.sy); g.lineTo(o.lx - o.side * 3, o.ly - 4); g.globalAlpha = 0.5 * A; g.lineWidth = 0.9; g.strokeStyle = PALETTE.graphite; g.stroke(); }
            h.label(o.txt, o.lx, o.ly, { key: 'l7.' + o.txt, size: o.size, align: o.side > 0 ? 'left' : o.side < 0 ? 'right' : 'center', alpha: 0.92 * A });
          }
          g.restore();
        });
      },

      focus() {
        const S = this.S(this.e);
        const ri = this.e.view.rungIndex;
        if (ri === 3 && S.D >= 7) { // the disc
          const G = implantGeometry(S.D, S.a, S.b);
          return { x: SX + S.cx, y: SY + S.cy + G.botY(0) - G.stack * 0.6 };
        }
        const r2 = ri === 2;
        return { x: SX + S.cx, y: SY + (r2 ? (S.portrait ? 20 : 70) : (S.portrait ? 0 : 60) + 110 * smoothstep(11, 13, S.D)) };
      },

      // ------------------------------------------------ draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const S = this.S(e);
        // the picture stays above the strip and below the top bar (the lining runs on across the width)
        // (and clear of the margin of the layer of voices, when it is a column at the left: nothing of the picture runs under it)
        const vc = e.regions.voices, [fx0, fy0] = e.toWorld(vc && vc.mode === 'col' ? vc.x1 : 0, e.free.y0), [fx1, fy1] = e.toWorld(e.width, e.free.y1);
        g.save(); g.beginPath(); g.rect(fx0, fy0, fx1 - fx0, fy1 - fy0); g.clip();
        const wideA = smoothstep(7000, 3500, v.span); // 0 at the lining, 1 when close
        const upperA = smoothstep(4500, 12000, v.span);
        const halfW = (e.width / 2) / sc;
        const halfH = (e.height / 2) / sc;
        const xa = Math.floor((v.x - halfW * 1.15) / 500) * 500, xb = Math.ceil((v.x + halfW * 1.15) / 500) * 500;
        const yBot = Math.min(SY + WALL, v.y + halfH * 1.2 + 200);

        // ---- the lining: the lower wall (the back wall), the upper wall when far
        const wall = (sgn, a) => {
          const y0 = SY * sgn, y1 = sgn > 0 ? yBot : Math.max(-SY - WALL, v.y - halfH * 1.2 - 200) + 0; // lower: down; upper: up
          if (a < 0.02) return;
          const top = sgn > 0 ? SY : -SY;
          const bot = sgn > 0 ? yBot : Math.max(-SY - WALL, v.y - halfH * 1.2 - 200);
          void y0; void y1;
          const pts = [[xa, top], [(xa + xb) / 2, top], [xb, top], [xb, (top + bot) / 2], [xb, bot], [(xa + xb) / 2, bot], [xa, bot], [xa, (top + bot) / 2]];
          h.contour(pts, { key: 'wall' + sgn, standing: 'invented', smooth: false, wash: PALETTE.blush, washAlpha: 0.14 * a, alpha: a, tag: false, weight: 1, layers: 1, edge: false });
        };
        wall(1, 1);
        wall(-1, upperA);

        // glands: coiled tubes with a lumen and secretion, a horizontal net at the base (ours in spacing)
        drawStroma(e, { x0: xa, x1: xb, y0: SY + EPI_H, y1: yBot, A: 1 });
        const k0 = Math.floor((xa) / GLAND_STEP), k1 = Math.ceil(xb / GLAND_STEP);
        const skip = sc < 0.06 ? 2 : 1;
        for (let k = k0; k <= k1; k += skip) {
          const x = k * GLAND_STEP + (hash(k, 1) - 0.5) * 60;
          const len = 3300 + hash(k, 2) * 500;
          for (const sgn of [1, -1]) {
            if (sgn < 0 && upperA < 0.05) continue;
            const top = SY + EPI_H - 2, bot = SY + len;
            const lo = sgn > 0 ? top : -bot, hi = sgn > 0 ? bot : -top;
            if (hi < v.y - halfH * 1.3 || lo > v.y + halfH * 1.3) continue;
            drawGland(e, { x, y0: sgn * top, y1: sgn * bot, ph: hash(k, 3) * 6, A: sgn > 0 ? 1 : upperA });
          }
        }
        // the net at the base (far view only)
        if (wideA < 0.9) {
          for (const sgn of [1, -1]) {
            for (let j = 0; j < 3; j++) {
              const yy = SY + WALL - 650 + j * 230;
              const pts = [];
              for (let i = 0; i <= 12; i++) { const xx = lerp(xa, xb, i / 12); pts.push([xx, sgn * (yy + Math.sin(i * 1.7 + j * 2.1 + sgn) * 70)]); }
              h.stroke(pts, { key: 'net' + sgn + j, standing: 'invented', alpha: 0.4 * (1 - wideA) * (sgn > 0 ? 1 : upperA), weight: 0.8, tag: false });
            }
          }
        }

        // spiral arteries: coils rising from the base of the lining (place, coil and number are ours)
        drawSpiralArteries(e, { xs: [SX - 2600, SX - 1500, SX - 760, SX + 760, SX + 1500, SX + 2700], y0: SY + EPI_H + 120, y1: SY + WALL - 350, A: 1 });
        if (upperA > 0.05) drawSpiralArteries(e, { xs: [SX - 2000, SX + 900, SX + 2200], y0: -SY - EPI_H - 120, y1: -SY - WALL + 350, A: upperA });

        // the film between the walls, far view: a thin pale line
        if (upperA > 0.05) {
          h.stroke([[xa, 0], [(xa + xb) / 2, 0], [xb, 0]], { key: 'film', standing: 'invented', alpha: 0.5 * upperA, weight: 0.7, tag: false, smooth: false });
        }

        // ---- everything of the child, relative to the site
        g.save();
        g.translate(SX, SY);
        const sx0 = v.x - SX, sy0 = v.y - SY;
        void sx0; void sy0;
        if (wideA > 0.02) this.drawClose(g, e, S, wideA);
        g.restore();
        if (wideA < 0.98) this.drawFar(g, e, S, 1 - wideA);

        g.restore();
        // ---- the screen layer: labels, ledger, strip, words
        if (wideA > 0.5) this.drawLabels(e, S, wideA);
        this.drawLedger(g, e, S);
      },

      // the close views (rungs 1 and 2, and the disc)
      drawClose(g, e, S, A) {
        const h = e.hand, v = e.view, sc = v.scale;
        const { D, a, b, cx, cy } = S;
        const lx = v.x - SX; // view centre relative to the site
        const halfW = (e.width / 2) / sc;
        const doorA = smoothstep(900, 600, v.span); // the little tongues appear only in the close view

        // cavity fluid above the surface: faint wash (ours)
        const fx0 = lx - halfW * 1.1, fx1 = lx + halfW * 1.1;
        h.wash([[fx0, -650], [fx1, -650], [fx1, -4], [fx0, -4]], { key: 'fluid', color: PALETTE.mist, washAlpha: 0.1 * A, edge: false, smooth: false });

        // the surface cells, with a gap at every gland opening and one where the child (or its plug) lies
        const gk0 = Math.floor((v.x - halfW) / GLAND_STEP), gk1 = Math.ceil((v.x + halfW) / GLAND_STEP);
        const gaps = [];
        for (let k = gk0; k <= gk1; k++) {
          const gx = k * GLAND_STEP + (hash(k, 1) - 0.5) * 60 - SX;
          gaps.push({ x: gx, w: EPI_W * 0.55 });
        }
        let under = false; // the child hides the surface cells it lies under
        if (D >= 7) {
          const hw0 = cy - b < 0 ? a * Math.sqrt(Math.max(0, 1 - (cy / b) * (cy / b))) : 0;
          const plugHW = D >= 7.6 ? 70 * (1 - 0.62 * smoothstep(9, 12.6, D)) : 0; // the surface cells creep over the plug, never quite closing it
          const gapHalf = Math.max(hw0, plugHW) + EPI_W * 0.5;
          gaps.push({ x: cx, w: gapHalf });
          under = true;
        }
        void under;
        if (wideEnough(sc)) drawEpithelium(e, { x0: fx0, x1: fx1, gaps, A });
        // the glands' secretion, a faint pool above each opening (ours)
        for (const q of gaps) {
          if (q.w > EPI_W) continue;
          if (D >= 7.2 && Math.abs(q.x - cx) < a * 0.9) continue;
          h.blob(q.x, -8, 26, 7, { key: 'sec' + Math.round(q.x), standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.22 * A, alpha: 0.5 * A, tag: false, n: 8, edge: false });
        }

        // the white patch: nobody has seen the body's days 5 to 7
        if (S.patchA > 0.02) {
          const pa = S.patchA * A;
          h.blob(100, -185, 230, 135, { key: 'patch', standing: 'unseen', tag: false, alpha: pa, irregular: 0.05, n: 16 });
          h.label('in the womb, days 5 to 7: nobody has seen this', 100, -330, { key: 'lab.patch', size: 12, align: 'center', alpha: 0.85 * pa, color: '#7d756a' });
        }

        // the lining round the child: oedema and the round cells of the decidual reaction, a dilated sinus, from day 7-8
        if (D >= 7) {
          drawDecidua(e, { cx, cy, a, b, D, A });
          drawVessels(e, { cx, cy, a, b, D, A });
        }

        // the little tongues of the outer layer between the surface cells next to the child (day 7 to 8)
        if (doorA > 0.02 && D >= 7) this.drawDoor(g, e, S, doorA * A);

        // the child
        this.drawChild(g, e, S, A);
        // the shell left behind (ours: the body's shell, its place and its going are not known)
        if (D < 7.4) {
          const sa = (1 - smoothstep(6.5, 7.4, D)) * A;
          const open = D < 5.9 ? 0 : lerp(0.3, 0.9, clamp01((D - 5.9) / 0.5));
          const sx = 120, sy = -190;
          const R = 74.5, r0 = 55;
          const pts = [];
          const N = 18;
          const ha = Math.PI / 2; // the gap toward the wall (ours)
          if (open < 0.05) {
            h.blob(sx, sy, R, R, { key: 'bshell', standing: 'invented', wash: PALETTE.cream, washAlpha: 0.25 * sa, alpha: sa, tag: false, n: 18, irregular: 0.012 });
          } else {
            for (let i = 0; i <= N; i++) { const q = ha + open + (i / N) * (TAU - 2 * open); pts.push([sx + Math.cos(q) * R, sy + Math.sin(q) * R]); }
            for (let i = N; i >= 0; i--) { const q = ha + open + (i / N) * (TAU - 2 * open); pts.push([sx + Math.cos(q) * r0, sy + Math.sin(q) * r0]); }
            h.contour(pts, { key: 'bshellC', standing: 'invented', wash: PALETTE.cream, washAlpha: 0.25 * sa, alpha: sa, tag: false });
          }
        }

        // the dish film beside the body (days 5 to 7)
        if (S.filmA > 0.02) this.drawFilm(g, e, S, A);
      },

      drawFilm(g, e, S, A) {
        const h = e.hand;
        const { D, dish } = S;
        const fa = S.filmA * A;
        const hatching = D >= 5.02;
        // the filmed child: shell, nuclei, polar bodies; hatching through a crack (note 38 s9; note 20 s7b)
        drawEarlyConceptus(e, {
          x: dish.x, y: dish.y, key: 'film', tag: 'in a dish', cavity: 1, expand: 0.9, rot: 0.4, standing: 'dish',
          ...(hatching ? { hatch: S.hatch, hatchAngle: -Math.PI / 2, icmAngle: Math.PI / 2 } : { icmAngle: Math.PI / 2 }),
        });
        if (fa < 0.97) {
          // the film fades by a veil of paper laid over it
          g.save();
          g.globalAlpha = 1 - fa;
          g.fillStyle = PALETTE.paper;
          g.beginPath();
          g.arc(dish.x, dish.y, 130, 0, TAU);
          g.fill();
          g.restore();
        }
        h.label('what was filmed', dish.x, dish.y - 135, { key: 'lab.film', size: 13, align: 'center', alpha: 0.9 * fa });
        if (D >= 6) h.label('the empty shell stays behind', dish.x, dish.y + 150, { key: 'lab.film2', size: 11, align: 'center', alpha: 0.8 * fa * smoothstep(6, 6.3, D) });
      },

      // the child at its day: free and dotted before day 7; from day 7 the section of a preserved specimen, drawn after
      // the written descriptions (figures-early.js)
      drawChild(g, e, S, A) {
        const { D, a, b, cx, cy } = S;
        const a1 = (1 - smoothstep(6.85, 7.15, D)) * A, a2 = smoothstep(6.85, 7.15, D) * A;
        if (a1 > 0.02) {
          // a blastocyst out of its shell, lying free and then on the wall, inner cells toward the wall (ours: nobody has seen it)
          g.save(); g.globalAlpha = a1;
          drawEarlyConceptus(e, { x: cx, y: cy, key: 'free', shell: false, ellipse: { a, b }, cavity: 1, expand: 1, icmAngle: Math.PI / 2, standing: 'invented' });
          g.restore();
        }
        if (a2 > 0.02) {
          drawImplanted(e, { cx, cy, a, b, D, A: a2, key: 'ch', tag: false });
          if (S.spec && a2 > 0.9) { // the words "preserved specimens" go where they fit in the free area: left of the shell as the hand would, else right, else under it
            const h = e.hand, sc = e.view.scale, f = e.free, wTag = 'preserved specimens'.length * 6 + 6, inv = (n) => n / Math.max(sc, 1e-3);
            const [lx, ly] = e.toScreen(SX + cx - a * 1.06, SY + cy), [rx] = e.toScreen(SX + cx + a * 1.06, SY + cy), [, by] = e.toScreen(SX + cx, SY + cy + b * 1.06);
            const o = { key: 'tag.spec', size: 12, alpha: a2, color: '#4a4239' };
            if (lx - 8 - wTag >= f.x0 + 4) h.label('preserved specimens', cx - a * 1.06 - inv(8), cy + inv(2), { ...o, align: 'right' });
            else if (rx + 8 + wTag <= f.x1 - 4) h.label('preserved specimens', cx + a * 1.06 + inv(8), cy + inv(2), { ...o, align: 'left' });
            else if (by + 20 < f.y1 - 4) h.label('preserved specimens', cx, cy + b * 1.06 + inv(16), { ...o, align: 'center' });
            void ly;
          }
          drawPlug(e, { x: cx, y: cy - b - 3, D, A: a2, standing: 'specimen' });
        }
      },

      // the outer layer going in between the surface cells (close view; ours in shape and size)
      drawDoor(g, e, S, A) {
        const h = e.hand;
        const { D, a, cx } = S;
        void cx;
        if (D >= 7) {
          // the outer layer works in between the cells next to the child: two thin tongues with many nuclei
          const grow = smoothstep(7, 7.8, D) * (1 - smoothstep(8.3, 9, D)) * A;
          if (grow < 0.02) return;
          for (const sg of [-1, 1]) {
            const x0 = sg * (a * 0.88), x1 = sg * (a * 0.88 + 52 * grow + 8);
            const tongue = [[x0, 4], [x1, 18], [x1 + sg * 18, 38], [x1, 36], [x0, 26]];
            h.contour(tongue, { key: 'tg' + sg, standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.35 * grow, alpha: 0.9 * grow, tag: false, weight: 0.9 });
            for (let j = 0; j < 3; j++) h.blob(lerp(x0, x1, 0.25 + j * 0.28), 22 + (j % 2) * 4, 3.2, 3.2, { key: 'nu' + sg + j, standing: 'invented', wash: PALETTE.clay, washAlpha: 0.5 * grow, alpha: 0.9 * grow, tag: false, n: 7 });
          }
        }
      },

      // the far view: the lining as a landscape, the child a speck with a ring round it
      drawFar(g, e, S, A) {
        const h = e.hand, v = e.view, sc = v.scale;
        const inv = (n) => n / Math.max(sc, 1e-3);
        const px = SX + S.cx, py = SY + S.cy;
        // the measure: about 10 mm across both walls, at the left of the picture
        const halfW = (e.width / 2) / sc;
        const mx = v.x - halfW * 0.5;
        h.stroke([[mx, -SY - WALL], [mx, 0], [mx, SY + WALL]], { key: 'meas', standing: 'woman', alpha: A, weight: 1.1, tag: false, smooth: false });
        for (const yy of [-SY - WALL, SY + WALL]) h.stroke([[mx - inv(7), yy], [mx + inv(7), yy]], { key: 'meast' + yy, standing: 'woman', alpha: A, weight: 1.1, tag: false, smooth: false });
        h.label('about 10 mm,', mx + inv(12), -inv(6), { key: 'lab.meas1', size: 13, alpha: 0.95 * A });
        h.label('front to back', mx + inv(12), inv(10), { key: 'lab.meas2', size: 13, alpha: 0.95 * A });
        h.label('the front wall', v.x - halfW * 0.4, -SY - 1500, { key: 'lab.front', size: 12, align: 'center', alpha: 0.8 * A });
        h.label('the back wall', v.x - halfW * 0.4, SY + 1500, { key: 'lab.back', size: 12, align: 'center', alpha: 0.8 * A });
        if (e.width > 600) h.label('the slit between them', v.x + halfW * 0.45, -inv(14), { key: 'lab.slit', size: 11, align: 'center', alpha: 0.75 * A });
        // the child: a speck, with a ring (the speck is larger than true size here)
        const rr = Math.max(S.a, inv(3.2));
        h.blob(px, py, rr, rr, { key: 'far.child', standing: S.free ? 'invented' : 'specimen', wash: PALETTE.apricot, washAlpha: 0.7 * A, alpha: A, tag: false, n: 9 });
        h.blob(px, py, inv(15), inv(15), { key: 'far.ring', standing: 'invented', alpha: 0.8 * A, tag: false, n: 10, weight: 0.9 });
        h.label('the child', px, py - inv(24), { key: 'lab.child', size: 13, align: 'center', alpha: 0.95 * A });
        h.label(S.spec ? S.spec.wl : S.D < 6.5 ? 'about 0.15 mm' : 'under a millimetre', px, py - inv(40), { key: 'lab.child2', size: 11, align: 'center', alpha: 0.8 * A });
      },

      // the ledger under the picture: three ways of knowing, on the days of the strip
      drawLedger(g, e, S) {
        const h = e.hand, D = S.D;
        const x0 = Math.max(62, e.width * 0.08), x1 = e.width - x0;
        const y = e.regions.strip.y1 - 28; // the ledger's three lanes stand above the strip, in the shell's strip rows
        e.strip({
          key: 'days', from: D0, to: D1, value: D, step: 0.25, x0, x1, y,
          ticks: [
            { at: 5, label: 'hatching', up: false },
            { at: 7, label: 'first specimens', up: false },
            { at: 9, label: 'plasma in the spaces', up: true },
            { at: 11.5, label: 'red ring', up: false },
            { at: 13, label: 'first villi', up: true },
          ],
          unitLabel: '', readout: '', standing: 'specimen', interactive: true,
          onChange: (x, phase) => {
            this.D = Math.max(D0, Math.min(D1, x));
            this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life;
            if (this.D >= D1 - 0.02) this.reached = true;
          },
        });
        e.screen(() => this.drawLanes(e, S, x0, x1, y));
      },

      drawLanes(e, S, x0, x1, y) {
        const h = e.hand, D = S.D;
        const X = (d) => lerp(x0, x1, (d - D0) / (D1 - D0));
        const lanes = this.lanes(e, y);
        // lane A: in a dish
        const A = lanes.dish, B = lanes.spec, C = lanes.woman;
        h.stroke([[X(5), A], [X(8.5), A], [X(D1), A]], { key: 'ln.dish', standing: 'specimen', alpha: 0.9, weight: 1.1, tag: false, smooth: false });
        h.stroke([[X(D1), A], [x1 + 14, A]], { key: 'ln.dish2', standing: 'specimen', alpha: 0.5, weight: 0.8, tag: false, smooth: false });
        h.label('in a dish', x0, A - 5, { key: 'ln.l1', size: 11, alpha: 0.85 });
        h.label('to day 14', x1, A - 5, { key: 'ln.l1b', size: 10, align: 'right', alpha: 0.7 });
        // lane B: preserved specimens, one mark each day they exist
        h.stroke([[X(5), B], [X(8.5), B], [X(D1), B]], { key: 'ln.spec', standing: 'specimen', alpha: 0.3, weight: 0.8, tag: false, smooth: false });
        for (const s of SPECIMENS) h.blob(X(s.d), B, 4.2, 4.2, { key: 'ln.sp' + s.d, standing: 'specimen', wash: PALETTE.apricot, washAlpha: 0.7, tag: false, n: 8 });
        h.label('preserved specimens', x0, B - 6, { key: 'ln.l2', size: 11, alpha: 0.85 });
        h.label('none for day 10', X(10), B - 6, { key: 'ln.l2b', size: 10, align: 'center', alpha: 0.7 });
        // lane C: in a woman: white paper; one trace
        h.stroke([[X(5), C], [X(8.5), C], [X(D1), C]], { key: 'ln.wom', standing: 'unseen', alpha: 0.95, tag: false, smooth: false });
        h.stroke([[X(6), C], [X(9), C], [X(D1), C]], { key: 'ln.hor', standing: 'woman', alpha: 0.9, weight: 0.9, tag: false, smooth: false });
        h.stroke([[X(8), C], [X(9), C], [X(10), C]], { key: 'ln.hor2', standing: 'woman', alpha: 1, weight: 2.2, tag: false, smooth: false });
        h.label('in a woman', x0, C - 7, { key: 'ln.l3', size: 11, alpha: 0.85 });
        h.label('her urine, days 6 to 12', x1, C - 7, { key: 'ln.l3b', size: 10, align: 'right', alpha: 0.75 });
        // the cursor through the lanes
        const cx = X(D);
        h.stroke([[cx, y - 3], [cx, (y + C) / 2], [cx, C - 6]], { key: 'ln.cur', standing: 'specimen', alpha: 0.45, weight: 0.8, tag: false, smooth: false });
        h.label('about day ' + Math.round(D), Math.max(cx, x0 + 95), C - 25, { key: 'ln.day', size: 12, align: 'center', alpha: 0.95 });

        // the words of the play, near the finger
        if (this.mark) {
          const age = this.life - this.mark.at;
          const al = Math.min(1, age * 3) * (1 - smoothstep(10, 14, age));
          const [mxs, mys] = e.toScreen(this.mark.x, this.mark.y);
          {
            h.blob(mxs, mys, 15, 15, { key: 'pt.ring', standing: 'invented', alpha: al, tag: false, n: 10, weight: 1 });
            h.blob(mxs, mys, 4, 4, { key: 'pt.dot', standing: 'invented', alpha: al, tag: false, n: 7, weight: 1 });
            const cy = C - 52 - 3;
            const lines = ['The child does not go where it is pointed. In 26 preserved specimens all lay in the upper half of the cavity;', 'in 17 others, 12 lay on the back wall and 5 on the front. Where it lands, and that it lands, is not chosen here.'];
            lines.forEach((t, i) => h.label(t, e.width / 2, cy - 14 + (i - 1) * 15, { key: 'pt.w' + i, size: 12, align: 'center', alpha: 0.9 * al }));
          }
        }
      },

      lanes(e, y) { return { dish: y - 30, spec: y - 53, woman: y - 76 }; },

      // ------------------------------------------------ the meta displays
      // for the layer of voices: which part of this stretch the picture is at (src/data/voices.js, field `phase`)
      voiceMoment() { return this.D < 6.8 ? 'wall' : 'implanting'; },

      age() {
        return { days: this.D, uncertain: true };
      },

      size() {
        const D = this.D;
        if (D < 6.4) {
          return {
            wholeMm: [0.155, 0.16], wholeLabel: '0.155-0.16 mm', setting: 'human blastocysts in a dish, day 5 after fertilisation',
            source: 'corpus note 38 §12 (day 5); corpus note 29 §9', standing: 'animal', standingWords: 'Measured on human embryos in a dish',
          };
        }
        const s = SPECIMENS.find((q) => Math.abs(D - q.d) < 0.5);
        if (!s) return null;
        return {
          wholeMm: s.whole, wholeLabel: s.wl, innerMm: s.disc, innerLabel: s.dl, innerName: 'the disc inside',
          setting: `preserved specimens (fixed, so smaller than in life), ${s.n}, counted in days after ovulation (longest side)`,
          how: 'These are sizes of fixed specimens, not living sizes. Fixing shrinks early embryos: by about a quarter on measured models (Streeter), "as much as 50 percent" in some. No living measurement exists for these days; the living size is larger by an unknown amount.',
          source: s.src + '; corpus note 18 §3 (shrinkage)', standing: 'specimen', standingWords: 'Measured on preserved specimens, which shrink in fixing',
        };
      },

      band() { return null; }, // the lines under the picture take that place; the words are in the cards

      // ------------------------------------------------ holds
      elements(e) {
        const S = this.S(e), D = S.D, v = e.view;
        const out = [];
        const sw = (x, y) => [x, y]; void sw;
        // screen rectangle -> world rectangle
        const rectOf = (sx0, sy0, sx1, sy1) => {
          const a = e.toWorld(sx0, sy0), b = e.toWorld(sx1, sy1);
          return { type: 'rect', x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]) };
        };
        const wide = v.span > 6000;

        // the lining (lower wall)
        out.push({
          id: 'lining', label: 'The lining of the womb', standing: 'invented',
          shape: wide
            ? { type: 'rect', x0: SX - 30000, x1: SX + 30000, y0: -SY - WALL, y1: SY + WALL }
            : { type: 'rect', x0: SX - 30000, x1: SX + 30000, y0: SY + 30, y1: SY + WALL },
          what: 'The inner wall of the womb, soft and thick at this time. About ten millimetres across both walls together, so about five for each wall if the two are alike. It was built up over the cycle before any child came. The straight lines are its glands.',
          setting: 'thickness: living women, ultrasound; the drawing: ours',
          how: 'On the day a frozen embryo was transferred, five days after ovulation, the lining measured about 10 millimetres across (the middle of 808 women; the quarters ran 9.1, 10.1 and 12.1 millimetres). Ultrasound measures the front and back wall together; the five-for-each is our halving. Books give lower figures (4 to 7 millimetres), without a source. The glands are straight, parallel tubes in the upper lining and a net near the base (three-dimensional studies of women aged 30 to 50). How far apart they stand, and how wide the slit between the walls is, nobody has given: both are drawn from imagination.',
          source: 'corpus note 38 §2a, §2b, §14; corpus note 13 §3',
        });
        out.push({
          id: 'fluid', label: 'The fluid in the cavity', standing: 'invented',
          shape: wide ? { type: 'rect', x0: SX - 3000, x1: SX + 3000, y0: -SY, y1: SY } : { type: 'rect', x0: SX - 3000, x1: SX + 3000, y0: SY - 650, y1: SY },
          what: 'A thin film of fluid between the walls, about body warm, a little acid and low in oxygen. The child lies in it free for about two days before it touches the wall.',
          setting: 'living women (temperature, acidity, oxygen); the free days: nobody has seen them',
          how: 'Probes in the cavity three days after the signal of ovulation: 36.9 degrees (58 women), acidity pH 6.8 (53 women); oxygen at the surface about one eighth of the air (21 women, near ovulation). The glands give the fluid sugar and amino acids (22 women). The free days, and how the walls lie around the child, nobody has seen in a woman.',
          source: 'corpus note 38 §2d; corpus note 38 §12',
        });

        // the child
        const free = S.free;
        const G = D >= 7 ? implantGeometry(D, S.a, S.b) : null;
        const ox = SX + S.cx, oy = SY + S.cy;
        const ell = (x, y, rx, ry, n = 28) => ellipsePts(x, y, rx, ry, n);
        const ringPoly = (outerP, innerP) => ({ type: 'poly', pts: outerP.concat([outerP[0]], innerP.slice().reverse(), [innerP[innerP.length - 1], outerP[0]]) });
        const SPEC = { standing: 'specimen', standingWords: 'Measured on preserved specimens, which shrink in fixing' };
        // the decidual reaction round the site (low priority: the child's own parts lie over it)
        if (D >= 8) {
          const reach = lerp(30, 230, smoothstep(8, 12.5, D));
          out.push({
            id: 'decidua', label: 'The lining changing round the child', standing: 'invented',
            shape: { type: 'poly', pts: ell(ox, oy + 12, S.a + reach, S.b + reach * 0.8) },
            what: 'The lining round the child swells and changes. Its cells turn round and pale and begin to store; this spreads outward from the site over the next days, and later over the whole lining. It is the mother\'s tissue, even where it later forms the floor of the placenta.',
            setting: 'preserved specimens (the first change and its spread); the picture of it is ours',
            how: 'The first change was seen in a 7-day specimen; the first sign of pregnancy in the lining, swelling with a prominent blood supply, in the 8-day one; a predecidual reaction is plain at 9 days; the full decidual change comes by the first missed period. At the site the lining is 3 to 12 millimetres thick at about 13 days. Immune cells gather round the arteries, the glands and the child. How far the change reaches on each day, and how many cells are drawn, are from imagination. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 18 §2e, §3 stage 5, 6; corpus note 38 §4',
          });
        }
        out.push({
          id: 'child', label: free ? 'The child, free in the cavity' : 'The child, in the wall',
          standing: free ? 'invented' : 'specimen', ...(free ? {} : { standingWords: 'Measured on preserved specimens, which shrink in fixing' }),
          shape: { type: 'poly', pts: ellipsePts(ox, oy, S.a + 6, S.b + 6, 20) },
          what: D < 6 ? 'A blastocyst, a hollow ball of about sixty cells, still in its shell. About a third of the cells are on the inside at one end; those will make the body.'
            : D < 7 ? 'Out of its shell, the child lies in the fluid and comes down to the wall, touching it with the end that carries the inner cells.'
            : D < 8.2 ? 'The child has touched the wall and is going in: its outer layer is working between the surface cells, and part of it still faces the cavity.'
            : D < 10.5 ? 'The child lies inside the lining; the entry is closed. Its outer layer grows fast and opens spaces in itself.'
            : D < 12.6 ? 'The child lies in the lining, a little dome toward the cavity. The outer layer, the spaces in it and the cavity inside make nearly all of its size.'
            : 'About thirteen days. The outer layer is a spongy shell with first villi; inside it a large cavity, and in the cavity the disc hangs between its two small bags.',
          setting: free ? 'days 5 to 6 in a dish; in a woman nobody has seen it' : 'preserved specimens, one to four embryos for each day that has any, counted in days after ovulation',
          how: free
            ? 'Human blastocysts in a dish: about 155 to 160 micrometres across with the shell, and on day 5 about 58 cells, 38 in the outer wall and 20 inside. In a woman nothing has been seen between 4 and a half days (one specimen, the shell already gone) and 7 days (already attached). How it lies, drifts and comes to the wall is drawn from imagination, dotted.'
            : 'Preserved specimens from hysterectomies, one to four embryos for each day that has any: ' + (S.spec ? S.spec.n + '; ' : '') + 'sizes are the longest side. Preserving shrinks tissue and the cavity at 7 to 8 days is partly handling. Between the days with a specimen the shape is ours, and there is no specimen for day 10. Depth in the wall has no measurements: how deep it lies on each day is drawn from imagination. Each part inside is drawn after the written descriptions of the specimens, not traced from any one.',
          source: 'corpus note 38 §10, §12; corpus note 18 §2d, §5; corpus note 31 §2a',
        });

        if (!free && G) {
          const outerP = ell(ox, oy, S.a, S.b, 36), midP = ell(ox, oy + G.cyc, G.midA, G.midB, 36), cavP = ell(ox, oy + G.cyc, G.ac, G.bc, 36);
          const innerBand = ell(ox + 0, oy + (G.cyc * 0.55), lerp(G.midA, S.a, 0.45), lerp(G.midB, S.b, 0.45), 36);
          out.push({
            id: 'syncytium', label: 'The outer layer (syncytium)', ...SPEC,
            shape: ringPoly(outerP, midP),
            what: D < 8.2
              ? 'The child\'s outer layer where it meets the wall: one mass of cytoplasm with many nuclei and no cell boundaries inside. It is thick at the end that lies in the wall and thin elsewhere, and it eats its way in between the wall\'s cells.'
              : 'The child\'s outer layer: one mass of cytoplasm with many nuclei, no cell boundaries. It is the part that meets the mother. It grows fast, opens spaces in itself and by day 12 is about three quarters of the shell.',
            setting: 'preserved specimens; the way it enters, in a dish and in a rhesus monkey',
            how: 'From the first specimens, 7 days old: dark, thick at the centre of the pole in the wall (86 micrometres at most), thin and unchanged at the other end; later festooned and spongy. It works between the surface cells and destroys little. Its wall thickness runs from 3 micrometres at the thin end to 0.1 to 0.5 millimetre by day 13. Where its edge runs and how many nuclei it shows are drawn from imagination. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 18 §2d, §3 stage 5; corpus note 38 §6',
          });
          if (D >= 8.4) {
            out.push({
              id: 'spaces', label: 'The spaces in the outer layer', ...SPEC,
              shape: ringPoly(innerBand, midP),
              what: D < 10.6
                ? 'Spaces open inside the child\'s own outer layer, the lacunae. By day 9 they join the mother\'s small vessels, and what gets in is mostly plasma, a pale fluid, not blood.'
                : 'The spaces have run together into a maze, and now carry some of the mother\'s blood: in the preserved specimens it shows as a broken red ring about a millimetre across at 11 to 12 days. It is still not the flow of the placenta.',
              setting: 'preserved specimens; nobody has seen it living',
              how: 'The spaces are made by the child, inside its own tissue, not found in the mother; in a dish they form with no maternal vessel at all. In three 9-day specimens: "relatively little maternal blood, and that mostly plasma". One textbook says the spaces are blood-filled at day 9; that is overstated. Red blood in a ring about 1 millimetre across was seen in the whole specimens at 11 to 12 days. Her blood flows freely among the placenta\'s villi only from about weeks 10 to 12 counted from the last period. How many spaces there are and where they lie is not given: the drawn ones are ours. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §4.3, §5; corpus note 20 §6c, §7c; corpus note 31 §11',
            });
          }
          if (D >= 8.8) {
            out.push({
              id: 'cytotrophoblast', label: 'The cell layer under the outer layer', ...SPEC,
              shape: ringPoly(midP, cavP),
              what: D < 12
                ? 'A single layer of the child\'s outer cells, with true cell boundaries, lies just inside the many-nucleus layer. It feeds the outer layer with new cells. Clumps of it push out into the outer layer.'
                : 'The single layer of true cells under the outer layer, the cytotrophoblast. From day 12 it sends columns out through the outer layer, the beginning of the villi.',
              setting: 'preserved specimens (and a dish at day 12)',
              how: 'In the 9-day specimens clumps of these cells project into the many-nucleus layer; in a 12-day specimen there are columns with edges of the mesoblast inside them, and the column count and place are from imagination. Human embryos in a dish show the same columns from day 12. The drawn cells are one layer, a section; their number and the columns\' places are ours. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 5; corpus note 20 §7c',
            });
          }
          // the cavity (low), then its web, then the parts on the floor
          out.push({
            id: 'cavity', label: D < 12.2 ? 'The cavity inside' : 'The chorionic cavity', ...SPEC,
            shape: { type: 'poly', pts: ell(ox, oy + G.cyc, G.ac * 0.92, G.bc * 0.9, 28) },
            what: D < 8.4 ? 'The hollow of the blastocyst, flat and collapsed at 7 and 8 days. Partly this is the handling of the specimens.'
              : D < 12.2 ? 'The cavity inside the outer layer. It fills with a web of loose cells; the yolk sac and the disc lie in it.'
              : 'The chorionic cavity, a large fluid-filled space inside the child\'s outer shell. The disc with its two small bags hangs in it by one stalk.',
            setting: 'preserved specimens',
            how: 'The cavity grows from about 0.2 millimetre at 7 days to about 0.8 at 13 days (long axis: 0.19 at 7, 0.4 to 0.58 at 12, 0.79 and 0.66 at 13). In a 7-day specimen it was collapsed and flat. The textbook name of the space changes as the web inside it breaks down: first the blastocyst cavity, then the chorionic cavity. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 18 §2d; corpus note 31 §2a',
          });
          if (D >= 8.6) {
            const meshP = ell(ox, oy + G.cyc, G.ac * 0.98, G.bc * 0.98, 28), meshI = ell(ox, oy + G.cyc, G.ac * 0.74, G.bc * 0.72, 28);
            out.push({
              id: 'mesoblast', label: D < 12 ? 'The loose web of cells' : 'The lining of loose cells', ...SPEC,
              shape: ringPoly(meshP, meshI),
              what: D < 12
                ? 'Loose, star-shaped cells and fine strands fill the cavity round the yolk sac. This is the extraembryonic mesoderm, tissue of the child\'s surround. Where it comes from is argued.'
                : 'The loose web has thinned to a lining on the inside of the shell, over the yolk sac and over the amnion, with a few filmy strands: the extraembryonic mesoderm. It forms the stalk by which the disc hangs.',
              setting: 'preserved specimens; dish at day 14 (cells over the yolk sac)',
              how: 'A few cells are in the cavity at 8 days, a web by 9 days, filmy strands in the 12-day specimen. Where it comes from is not settled: from the outer cells (Hertig and Rock), from the edge of the epiblast, or from the yolk sac\'s own lining; human embryos in a dish do not settle it. Its web is drawn from imagination, with more cells than any section would show. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 5 (disputed), §2d; corpus note 31 §2b; corpus note 20 §7c',
            });
          }
          if (G.yw > 8) {
            out.push({
              id: 'yolk', label: D < 12.6 ? 'The first yolk sac' : 'The second, smaller yolk sac', ...SPEC,
              shape: { type: 'poly', pts: ell(ox, oy + G.yc, G.yw / 2 + 6, G.yh / 2 + 6, 24) },
              what: D < 12.6
                ? 'A bag lined by flat cells, hanging on the lower layer of the disc: the first, or primary, yolk sac. It grows to be the largest space inside the child at about 12 days.'
                : 'The second, or secondary, yolk sac: a much smaller bag under the disc. The first one has shrunk and broken, leaving a few small cysts in the cavity. This bag makes the child\'s first blood cells and vessels, outside the body, in its wall.',
              setting: 'preserved specimens; dish (the cavity at day 11)',
              how: 'First seen at 9 days (0.02 to 0.04 millimetre); at 12 days at its largest (0.19 to 0.41 millimetre); at 13 days a small double-layered bag of 0.11 to 0.24 millimetre with remains of the first one in the cavity. How the change happens is argued: it blows up, it pinches off, it tears, and the way drawn here, a shrinking and a few cysts, is ours. In a dish the cavity lined by the lower layer\'s cells appears at about 11 days. Blood islands on the second bag are in 13 to 14-day specimens. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 5, 6; corpus note 31 §2a, §2b; corpus note 20 §6c',
            });
          }
          const cy0 = G.botY(0);
          out.push({
            id: 'disc', label: 'The disc inside', ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - G.stack * 0.5, rx: G.dw / 2 + 10, ry: G.stack * 0.6 + 8 },
            what: 'The disc: the part that will become the body. It stays tiny, between 0.1 and 0.2 millimetres across, while the surround around it grows several times over. Most of the child at this time is not the body. It has two layers, the epiblast and the hypoblast, with the amniotic cleft beside it.',
            setting: 'preserved specimens (disc); dish and a preserved specimen (cell counts)',
            how: 'Disc sizes from the preserved specimens: 7 days about 0.09 to 0.13 millimetres, 12 days 0.17 to 0.20, 13 days 0.19 to 0.20, flat like a lens. Cell counts: on day 5 about 20 of 58 cells are inner cells in a dish, but only 5 of 58 in a fixed specimen of about 4 days; the two methods disagree by a factor of about four and the inner cells include more than the future body. In a dish the epiblast has about 20 cells at 7 to 8 days and about 328 at 11. The places inside the child are ours. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 18 §2d, §6; corpus note 38 §10; corpus note 31 §2a; corpus note 20 §6c',
          });
          out.push({
            id: 'amnion', label: 'The amniotic cavity', ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - Math.max(G.am, 6) * 0.5, rx: Math.max(G.aw / 2, 18) + 4, ry: Math.max(G.am, 8) * 0.5 + 5 },
            what: 'A thin cleft between the disc and the wall of the outer layer, lined by flat cells: the beginning of the amniotic cavity, in which the child will float. At first a slit; by day 13 a flat bag as wide as the disc.',
            setting: 'preserved specimens; dish (it opens inside the upper layer)',
            how: 'At 7 days only 0.003 to 0.006 millimetre thick and 0.054 to 0.06 wide, with scarcely a cavity; at 8 days a cavity without lining cells; at 9 days almost closed; at 12 days up to 0.14 wide and 0.0125 to 0.05 thick. The origin of its lining is disputed: from the outer cells (Hertig and Rock) or from the epiblast itself (Luckett, rhesus monkey; and in a dish, where a cavity opens inside the epiblast at 8 to 9 days and flat cells appear on its far side by 10 to 11). These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 18 §2d, §3 stage 5 (disputed); corpus note 20 §6c, §6e',
          });
          out.push({
            id: 'epiblast', label: 'The upper layer, the epiblast', ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - G.am - G.epi * 0.5, rx: G.dw / 2, ry: G.epi * 0.5 + 3 },
            what: 'The upper layer of the disc: a layer of tall cells. The whole body is made from it. In the dish about 20 cells at 7 to 8 days and about 328 at 11; the drawn section shows a row of them.',
            setting: 'preserved specimens (shape); dish (cell counts)',
            how: 'In specimens the disc is lens-shaped, 0.036 to 0.044 millimetre thick at 7 days and 0.045 to 0.08 at 12; the layers are described as columnar cells over a flat lower layer. In a dish, 20 cells of the upper layer and 50 of the lower at 7 to 8 days, 328 and up to 79 at 11 (the cell counts from the dish spread widely). The number of cells drawn across is ours. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 18 §2d; corpus note 20 §6c',
          });
          out.push({
            id: 'hypoblast', label: 'The lower layer, the hypoblast', ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - G.am - G.epi - G.hy * 0.5, rx: G.dw / 2 + 10, ry: G.hy * 0.5 + 4 },
            what: 'The lower layer of the disc: a thin layer of flat cells under the epiblast, facing the yolk sac. It lines the yolk sac. In the dish it lies to one side of the epiblast first, then spreads under it.',
            setting: 'preserved specimens; dish',
            how: 'In a dish the lower layer\'s cells (about 50) surround the upper cluster at 7 to 8 days and move to one side at 8 to 9 days; they line the first yolk-sac cavity at 11 days, which supports the view that the first yolk sac\'s lining comes from them, against Hertig and Rock. All of this is in embryos in a dish, with no mother\'s tissue around them. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
            source: 'corpus note 20 §6c, §6e; corpus note 18 §3 stage 5',
          });
          if (D >= 11.3) {
            out.push({
              id: 'stalk', label: 'The connecting stalk', ...SPEC,
              shape: { type: 'ellipse', x: ox + G.aw * 0.45 + 32, y: oy + (G.botY(G.aw * 0.5 + 30) + G.wallY(G.aw * 0.5 + 30)) / 2, rx: 46, ry: Math.max(22, G.lift * 0.6 + 14) },
              what: 'A bridge of loose cells joining the disc\'s sac to the shell: the connecting stalk. The disc hangs by it in the cavity. Later it carries the child\'s blood vessels and becomes the cord.',
              setting: 'preserved specimens (13 days); the picture of it is ours',
              how: 'At 13 days the stalk makes an acute angle with the disc, open toward the tail end, and the first vessel beginnings are in it by the next stage. The 12-day specimen 8330 has a mass of dense mesoblast on one side, "perhaps indicating the beginning of axis formation". Which side of the disc it lies on, how long it is and how far the disc hangs from the wall are drawn from imagination. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 6, §2d; corpus note 31 §2',
            });
          }
          if (D >= 12.2) {
            out.push({
              id: 'villi', label: 'The first villi', ...SPEC,
              shape: { type: 'circle', x: ox, y: oy + G.cyc - G.bc - G.ct - G.tw * 0.3, r: Math.max(55, G.tw * 0.8) },
              what: 'The first villi: columns of the child\'s cell layer pushing out through its spongy outer layer into the spaces. They begin to branch almost at once, and later they cover the whole shell.',
              setting: 'preserved specimens; dish (the columns)',
              how: 'In a 13-day specimen villi are at the end of the shell away from the wall; one with 85 villi of 0.1 to 0.2 millimetre is of about 13 days. They arise by the outer layer folding in, not by sprouting. Their number and places here are ours; the "all round" of the later weeks is not yet in these specimens. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 6, §2d; corpus note 20 §7c',
            });
          }
          if (D >= 7.6) {
            out.push({
              id: 'plug', label: 'The plug over the entry', ...SPEC,
              shape: { type: 'ellipse', x: ox, y: oy - S.b - 6, rx: 80, ry: 24 },
              what: D < 10.6
                ? 'A plug of fibrin and cell scraps closes the hole through which the child went in. The lining\'s surface cells creep over it from the sides.'
                : 'A clot over the entry, which now joins the child\'s spaces with her blood. The surface cells are growing over it but have not closed it.',
              setting: 'preserved specimens; the size and look of it are ours',
              how: 'Books name a closing plug (Verschlusspfropf) or lid. In specimens a clot (coagulum) at the surface joins the blood of the spaces at 11 days, and at 12 days the defect was "not completely healed" with a clot over it; at 13 days a clot is at the end away from the wall. Its size is not given. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 5; corpus note 18 §2d',
            });
          }
          if (D >= 7.8) {
            out.push({
              id: 'sinus', label: 'A swollen vessel of the lining', standing: 'invented',
              shape: { type: 'circle', x: ox, y: oy + 12 + S.b + 55 + 20 * smoothstep(9, 12, D), r: 46 },
              what: 'The small vessels of the lining near the child swell. At 7 and 8 days they are nearly empty. By 9 days some of them open into the spaces in the child\'s outer layer; what flows in is mostly plasma.',
              setting: 'preserved specimens; the picture of the vessel is ours',
              how: 'At 7 to 8 days capillaries are dilated but nearly empty and "the endometrium itself is adequate for the nourishment of the conceptus"; at 9 days spaces are in continuity at several points with dilated sinusoids, with few blood cells ("an ooze"). Place and shape here are drawn from imagination. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.',
              source: 'corpus note 18 §3 stage 5',
            });
          }
        }

        // the surface cells and the glands (the lining's own parts)
        {
          const gl = [];
          const gk0 = Math.floor((v.x - 1500) / GLAND_STEP), gk1 = Math.ceil((v.x + 1500) / GLAND_STEP);
          for (let k = gk0; k <= gk1; k++) {
            const x = k * GLAND_STEP + (hash(k, 1) - 0.5) * 60;
            gl.push([[x - 24, SY + 36], [x + 24, SY + 36], [x + 24, SY + 900], [x - 24, SY + 900]]);
          }
          if (!wide) out.push({
            id: 'glands', label: 'The glands of the lining', standing: 'invented',
            shape: { type: 'poly', polys: gl },
            what: 'The lining\'s glands: straight, parallel tubes standing in the wall, opening into the cavity. At this time they are at their busiest and their secretions are part of what feeds the child before the placenta works.',
            setting: 'women, three-dimensional studies of the lining (30 to 50 years); the spacing and the drawing are ours',
            how: 'The upper layer, which is shed each month, has straight tubes that run side by side without branching; near the base they run sideways in a net that reaches the muscle. Gland secretions and the plasma that leaks from the vessels feed the child until about 10 to 13 weeks counted from the last period. How far apart the glands stand at the surface and how wide they are, nobody has given: both are drawn from imagination.',
            source: 'corpus note 38 §2b, §5, §14',
          });
          if (!wide && v.span < 4000) out.push({
            id: 'epithelium', label: 'The surface cells of the lining', standing: 'invented',
            shape: { type: 'rect', x0: SX - 3500, x1: SX + 3500, y0: SY - 6, y1: SY + 40 },
            what: 'The layer of tall cells that covers the lining. At this time their tops swell into small smooth domes. The child\'s outer layer works in between these cells rather than destroying them.',
            setting: 'women (the domes, in biopsies); human embryos in a dish and rhesus monkeys (the entry); the drawing is ours',
            how: 'The domes, 5 to 10 micrometres across, are seen on biopsies in the days of the window; whether they matter for the child\'s attaching is not agreed. Human embryos breached a layer of cultured cells (37 of 46, days 6 to 8), always first with the many-nucleus outer layer; in a rhesus monkey at 9 and a half days a column of it had passed between the surface cells, with shared junctions. The size, shape and number of the cells drawn are ours.',
            source: 'corpus note 38 §2c, §6',
          });
        }
        // the spiral arteries
        if (wide || v.span > 2000) out.push({
          id: 'spiral', label: 'The spiral arteries', standing: 'invented',
          shape: { type: 'poly', polys: [SX - 2600, SX - 1250, SX + 1300, SX + 2700].map((x) => [[x - 90, SY + 560], [x + 90, SY + 560], [x + 90, SY + WALL - 350], [x - 90, SY + WALL - 350]]) },
          what: 'The coiled arteries that carry the mother\'s blood up through the lining toward the surface. In these days they are not yet open to the child; they are plugged, and only a clear fluid filters through. Free flow comes at about weeks 10 to 12 counted from the last period.',
          setting: 'women (pregnancy time); the drawing here is ours',
          how: 'No source read gives how many spiral arteries there are, how wide, or how far apart in the lining before pregnancy; the number, place and coil drawn are from imagination. In early pregnancy, arterial connections are tortuous networks until about week 8, plugs loosen at about 10 weeks, and continuous flow among the villi is seen from about 11.7 weeks, all counted from the last period.',
          source: 'corpus note 38 §2b, §5; corpus note 31 §3d',
        });

        // the dish film
        if (S.filmA > 0.3 && !wide) {
          out.push({
            id: 'film', label: 'The shell, in the dish', standing: 'specimen',
            shape: { type: 'circle', x: SX + S.dish.x, y: SY + S.dish.y, r: 100 },
            what: 'The clear shell, filmed in a dish. The child pushes out through it and leaves it empty. It is the first part of its surround that it leaves behind.',
            setting: 'human embryos in a dish; not seen in a woman',
            how: 'In a dish, day 5 is still hatching and by day 6 the shell stands empty. One filmed hatching took 7 hours 25 minutes, through a crack after a slight collapse; hatching times from other films were noted in only 5 videos. In a woman, nobody has seen it: the nearest specimens are one of 4 and a half days with the shell already gone and the next, attached, at 7 days. Whether the shell opens, dissolves or stays is not known for the body.',
            source: 'corpus note 20 §10; corpus note 29 §9; corpus note 18 §5',
          });
        }
        // the white patch
        if (S.patchA > 0.3 && !wide) {
          out.push({
            id: 'patch', label: 'Days 5 to 7 in the womb', standing: 'unseen',
            shape: { type: 'rect', x0: SX - 300, y0: SY - 490, x1: SX + 460, y1: SY - 8 },
            what: 'White paper: nobody has seen what the child does in the womb on these days.',
            setting: 'nobody has seen this',
            how: 'Implantation has never been watched in a woman. The only human specimens are one at 4 and a half days (free, the shell gone) and the next at 7 days, already attached. What happens between is known from dishes and from animals only. The child here is drawn dotted from imagination.',
            source: 'corpus note 26 §3a; corpus note 18 §5',
          });
        }

        // the ledger
        const x0 = Math.max(62, e.width * 0.08), x1 = e.width - x0, y = e.regions.strip.y1 - 28;
        out.push({
          id: 'ledger', label: 'Three ways this is known', standing: 'woman', standingWords: 'Three lines: a dish, preserved specimens, and a living woman',
          shape: rectOf(x0 - 10, y - 100, x1 + 10, y - 14),
          what: 'Three lines for the same days. In a dish, human embryos have been watched hatching and going in, to day 14. Preserved specimens, a few for most days, give the child\'s size and shape from day 7. From a woman only one trace is known: the child\'s hormone in her urine.',
          setting: 'a dish; preserved specimens; living women',
          how: 'In a woman nobody has seen hatching or implantation. A daily urine test in 189 women found the child\'s hormone first 6 to 12 days after ovulation (in the 141 pregnancies that lasted, 118 of them on days 8 to 10); it marks the going-in, not the touching. Preserved specimens exist for days 7, 8, 9, 11 and 12, none for day 10. The dish time runs about one to two days behind the specimens\' ages.',
          source: 'corpus note 26 §3a, §3b; corpus note 18 §5; corpus note 20 §9; corpus note 38 §12',
        });
        for (const el of out) { // the shell's hit test knows circles, rings, rects and polygons: an ellipse is a polygon
          if (el.shape && el.shape.type === 'ellipse') { const q = el.shape; el.shape = { type: 'poly', pts: ellipsePts(q.x, q.y, q.rx, q.ry, 20) }; }
        }
        return out;
      },

      state() {
        const o = { ...grab(this, ['D', 'markN']), r: this.reached ? 1 : 0 };
        if (this.mark) { o.mx = this.mark.x; o.my = this.mark.y; o.ma = this.life - this.mark.at; }
        return o;
      },
      restore(s) {
        put(this, s, { D: [D0, D1], markN: [0, 1e6] });
        CURD = this.D;
        this.dragAt = -99;
        this.placing = false;
        this.mark = Number.isFinite(s.mx) && Number.isFinite(s.my) && Number.isFinite(s.ma) && s.ma < 14 ? { x: s.mx, y: s.my, at: this.life - Math.max(0, s.ma) } : null;
        this.reached = !!(s.r | 0) || this.D >= D1 - 0.02;
      },

      // The layer of forces (experimental; README, "The layer of forces"): the arrows of src/data/forces.js that belong to the rung shown and to the
      // day, placed on the child's own geometry (implantGeometry: the cavity, the thick wall, the disc stack, the stalk). World units; the shell draws them.
      forces(e) {
        const id = SCENE.rungs[e.view.rungIndex]?.id, S = this.S(e), D = S.D;
        if (D < 7 || !(e.view.settled || e.reduced || e.still)) return [];
        const G = implantGeometry(D, S.a, S.b), ox = SX + S.cx, oy = SY + S.cy, X = (u, y) => [ox + u, oy + y];
        const floor0 = (u) => G.botY(u) - 0.8, epiTop0 = floor0(0) - G.am - G.epi, am = G.aw / 2;
        const P = {
          // A07: substance from the breaking-down lining into the thick outer wall of the egg
          'force.A07': () => [-1, 1].map((sg) => { const wallMid = G.cyc + G.bc + (S.b - G.cyc - G.bc) * 0.5; return { kind: 'FLOW', from: X(sg * S.a * 0.36, S.b + 0.2 * S.b + 25), to: X(sg * S.a * 0.36, wallMid) }; }),
          // A08: the amnion holds the disc back (a pair along the amnion's roof); the upper layer grows, bulging toward the yolk-sac side (growth arrows fanning up)
          'force.A08': () => [{ kind: 'RES', from: X(-am * 1.5, floor0(0) + 5), to: X(am * 1.5, floor0(0) + 5) }, { kind: 'GP', from: X(0, epiTop0 + G.epi * 0.4), to: X(0, epiTop0 - Math.max(30, G.dw * 0.32)), spread: 70 }],
          // A09: fluid from the cells beside it into the new space over the disc
          'force.A09': () => [-1, 1].map((sg) => ({ kind: 'FLOW', from: X(sg * G.dw * 0.46, floor0(0) - G.am - G.epi * 0.9), to: X(sg * G.dw * 0.1, floor0(0) - G.am * 0.5) })),
          // A10 (placed from the neighbouring stage): fluid pressure of the new space over the disc, free arrowheads pressing on the amnion's roof
          'force.A10': () => [-1, 0, 1].map((k) => ({ from: X(k * am * 0.8, floor0(0) - G.am * 0.75), to: X(k * am * 0.8, floor0(0) + 2) })),
          // A11: fluid pressure in the new cavity (free arrowheads pressing outward in the loose tissue round it)
          'force.A11': () => [-155, -120, -90, -60, -25].map((d) => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return { kind: 'FP', from: X(c * G.ac * 0.45, G.cyc + s * G.bc * 0.45), to: X(c * G.ac * 0.8, G.cyc + s * G.bc * 0.8) }; }),
          // A12: matter along the connecting stalk from the outer wall to the disc
          'force.A12': () => { const u1 = G.aw * 0.5 * 0.9, ws = 64, um = u1 + ws / 2, ym = (G.botY(um) + G.wallY(um)) / 2; return [{ kind: 'FLOW', from: X(u1 + ws + 22, ym + 4), via: [X(um, ym)], to: X(u1 - 6, ym - 2) }]; },
        };
        return placeForces('c7', id, D, P);
      },

      describe(e) {
        const S = this.S(e), D = S.D, r = e.view.rungIndex;
        let s;
        if (D < 5.9) s = 'A blastocyst in its shell has arrived in the womb. On the left, in ink, a film from a dish: the child is pushing out of its shell. On white paper beside it, the same child in the womb, drawn dotted: nobody has seen this.';
        else if (D < 7) s = 'The child has left its shell, which stays behind empty. On white paper it lies free in the fluid and comes down to the wall, touching it with the end that carries the inner cells. Nobody has seen this in a woman.';
        else if (D < 8.4) s = 'In pencil, from a preserved specimen at 7 days: the child lies at the surface of the lining and is going in. Its outer layer grows; the disc inside is a tiny flat plate.';
        else if (D < 10.6) s = 'The child lies inside the lining and the entry has closed under a plug. Its outer layer grows fast and opens spaces in itself, which meet the mother\'s small vessels and take in mostly plasma. Inside, a cleft, the disc of two layers, a first small bag and a loose web of cells. The disc stays about a tenth of a millimetre.';
        else if (D < 12.6) s = 'About day 12. The child is a dome in the lining, under a millimetre across, nearly all of it outer layer, with a clot over the entry, and the cavities inside. The first yolk sac is at its largest. The disc is between 0.17 and 0.20 millimetres. In a ring about a millimetre across the mother\'s blood begins to show.';
        else s = 'About day 13. A spongy outer shell with the first villi round a large cavity. In the cavity the disc, between the amniotic cleft and a small second yolk sac, hangs by a stalk of loose cells; the first yolk sac has broken into a few cysts. The disc is about 0.2 millimetres.';
        const ex = r === 0 ? ' You are far away: the lining is about ten millimetres across, and the child is a speck.' : r === 2 ? ' You are close to the surface, where the outer layer works in between the wall\'s cells.' : '';
        const sp = e.clock.id !== 'week' ? ` The clock is set to ${e.clock.label.toLowerCase()}: ${e.clock.sentence.toLowerCase()}` : '';
        return s + ex + sp;
      },

      done() { return this.reached; },

      actions() {
        return [
          { id: 'earlier', label: 'Earlier day', disabled: this.D <= D0 + 0.01 },
          { id: 'later', label: 'Later day', disabled: this.D >= D1 - 0.01 },
          { id: 'place', label: 'Try to choose the place' },
        ];
      },
      onAction(id) {
        if (id === 'place') {
          const offs = [-640, 700, -260, 420];
          const dx = offs[this.markN++ % offs.length];
          this.mark = { x: SX + dx, y: SY + 10, at: this.life };
          return;
        }
        const stops = [5, 6, 7, 8, 9, 10, 11, 12];
        const D = this.D;
        const to = id === 'later' ? stops.find((x) => x > D + 0.05) ?? D1 : [...stops].reverse().find((x) => x < D - 0.05) ?? D0;
        this.D = to;
        this.dragAt = this.life + 1.5;
        if (this.D >= D1 - 0.02) this.reached = true;
      },

      // a drag that starts in the lining tries to place the child; any other drag moves the days
      onDrag(p, e) {
        if (p.phase === 'start') {
          const S = this.S(e);
          const inWall = p.y > SY + 20 && Math.hypot((p.x - SX - S.cx) / (S.a + 20), (p.y - SY - S.cy) / (S.b + 20)) > 1
            || (e.view.span > 6000 && Math.abs(p.y) > SY);
          this.placing = inWall;
          this.dragAt = this.life;
          if (inWall) this.mark = { x: p.x, y: p.y, at: this.life };
          return;
        }
        if (this.placing) {
          if (p.phase === 'move') this.mark = { x: p.x ?? this.mark.x, y: p.y ?? this.mark.y, at: this.life };
          if (p.phase === 'end') { this.placing = false; if (this.mark) this.mark.at = this.life; this.dragAt = this.life - 0.5; }
          return;
        }
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        const dpx = p.dx * p.scale;
        const perPx = (D1 - D0) / (0.8 * e.width);
        this.D = Math.max(D0, Math.min(D1, this.D + dpx * perPx));
        if (this.D >= D1 - 0.02) this.reached = true;
      },
    };
  },
};
export default SCENE;
