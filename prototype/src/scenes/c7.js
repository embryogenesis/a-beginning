// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 7, Hatching and implantation (days 5 to 13).
//
// Begins where chapter 6 ends: the blastocyst in its shell, arrived in the uterus. Ends with the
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
// Days 5 to 13 (the blastocyst in its shell, hatching, free in the cavity, the first touch with the pole that carries the inner cells, the
// flattening on the lining and the first borderless mass, and from day 7, as one continuous drawing, the implanted child: spaces, disc, sacs,
// stalk, first villi, clot over the entry) and the syncytial sheets between the surface cells are drawn by figures-hatching.js, whose header holds
// that drawing sheet (every structure with its size, place and locator, day by day). The lining's own parts (surface cells, glands, vessels, spiral
// arteries) are drawn by figures-early.js helpers; the swelling and round cells round the child and the widened glands by figures-hatching.js.
// This file keeps the specimens' overall sizes (KL, KH), the place of the child by day, the camera, the ledger and the cards.
//   free blastocyst: 153 x 115 um fresh (8663, about 4.5 d, no shell) and 230 x 190 um fresh (8794, shell intact): the sizes the free ball is
//     drawn between (135 um at the shell, 200 um at day 6.5: ours)                                     corpus note 18 s3 stage 3
//   cells in a dish by day: outer 37.9 / 40.3 / 80.6, inner 20.4 / 41.9 / 45.6 on days 5 / 6 / 7 (the fixed specimens give 5 of 58 and 8 of 107
//     inner cells: kept apart, see the cards)                                                           corpus note 38 s10
//   hatching: the hole over the inner cells in primates (a textbook statement, the only one on where), a figure of eight in a dish; the film
//     beside the body is drawn with the same figure as the body (ink for the dish)                       corpus notes 13 s3, 20 s7b, 29 s9
//   apposition: the pole with the inner cells first (dish, 5 of 7); the dish's blastocyst is round at adhesion (about day 7) and dome-shaped
//     at about day 8, the preserved 7-day specimens are flat                                              corpus note 20 s7b, 38 s6
//   the cache: the lining and the child's group are laid down from pictures that stand still between two frames (the day to a hundredth)
//
// Our own: the layout, colours, the dish film's place, the shell in the body, the slit's thickness, gland
// spacing, depth of the child at each day, the shape between specimens (listed in `invented`).

import { grab, put } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import {
  drawEpithelium, drawVessels, drawSpiralArteries,
  drawStroma, drawGland, EPI_W, EPI_H,
} from './figures-early.js';
import {
  drawBlasto, drawEntry, wombCourse, filmCourse, blastoGeom, cellsDrawn, shellGeom, poleAt, SHELL_AT, makeLayers,
  childGeom, childCourse, drawClot, drawReaction, drawSiteGlands, glandPick,
} from './figures-hatching.js';
import { hardIdsForChapter } from '../data/hard.js';
import { placeForces } from '../draw/forces.js';
import { tr, fmtNum, midSentence } from '../i18n/i18n.js';
import { textWidth, wrapText, joinLines, thinLabels } from '../draw/measure.js';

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
const KH = [[5, 108], [6, 108], [7, 125], [8, 150], [9, 260], [11, 515], [12, 500], [13, 1040]]; // shortest side, um (13: 8672 1.08, 8360 1.0 mm, perpendicular to the surface)
const KT = [[5, 6], [6, 6], [7, 40], [8, 40], [9, 70], [11, 100], [12, 110]]; // outer layer thickness, um
const KTOP = [[7, -45], [8, -2], [9, 30], [10, 15], [11, -40], [12, -90], [13, -140]]; // top of the child, rel. to the surface (8 d: 8155 "nearly flush"; 11-13 d: a dome over the surface, 8330, 8360)
function key(D, K) {
  if (D <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) {
    if (D <= K[i][0]) { const a = K[i - 1], b = K[i]; return lerp(a[1], b[1], ease((D - a[0]) / (b[0] - a[0]))); }
  }
  return K[K.length - 1][1];
}

// specimens, for the size display and the lane: day -> whole child (longest side, mm) and the disc
const SPECIMENS = [
  { d: 7, whole: [0.3, 0.45], wl: tr('0.3-0.45 mm'), disc: [0.09, 0.13], dl: tr('0.09-0.13 mm'), n: tr('two specimens (8225, 8020; longest sides 0.33 and 0.45 mm, the other sides about 0.3)'), src: 'corpus note 31 §2a, from corpus note 18 §2d' },
  { d: 8, whole: 0.306, wl: tr('0.31 mm (one specimen)'), disc: 0.1, dl: tr('about 0.1 mm'), n: tr('one specimen (8155)'), src: 'corpus note 31 §2a, from corpus note 18 §2d; corpus note 38 §12' },
  { d: 9, whole: [0.42, 0.58], wl: tr('0.42-0.58 mm'), disc: 0.1, dl: tr('about 0.1 mm'), n: tr('three specimens (8215, 8171, 8004)'), src: 'corpus note 31 §2a, from corpus note 18 §2d; corpus note 38 §12' },
  { d: 11, whole: 1.026, wl: tr('1.0 mm (one specimen)'), disc: 0.138, dl: tr('about 0.14 mm'), n: tr('one specimen (7699)'), src: 'corpus note 31 §2a, from corpus note 18 §2d; corpus note 38 §12' },
  { d: 12, whole: [0.75, 0.96], wl: tr('0.75-0.96 mm'), disc: [0.16, 0.22], dl: tr('0.16-0.22 mm'), n: tr('four specimens (7950, 7700, 8558, 8330)'), src: 'corpus note 31 §2a, from corpus note 18 §2d' },
  { d: 13, whole: [1.0, 1.47], wl: tr('1.0-1.5 mm'), disc: [0.188, 0.203], dl: tr('0.19-0.20 mm'), n: tr('two of the three specimens (8672, 8360; the third, 7801, is larger, 1.4 x 1.9 x 2.6 mm)'), src: 'corpus note 31 §2a, from corpus note 18 §2d' },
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
  title: tr('Hatching and implantation'),
  blurb: tr('The child leaves its shell, touches the lining and goes in. Days 5 to 13.'),
  built: true,
  stripRows: 2.1, // rows the shell keeps under the picture for this scene's time strip (README, "The regions")
  hint: tr('Drag sideways to move the days. Hold anything to ask how we know.'),
  thresholdText: tr('The child lies inside the lining, at about day 13. The way on goes to its first form, where the same child is drawn turned over: the disc with its amnion above, the yolk sac below.'),

  clocks: [
    { id: 'week', label: tr('The days'), rate: 1260, sentence: tr('One second here is about twenty minutes there. The eight days pass in about nine minutes.') },
    { id: 'quick', label: tr('Quickly'), rate: 8640, sentence: tr('One second here is two and a half hours there. The eight days pass in about eighty seconds.') },
    { id: 'slow', label: tr('Slowly'), rate: 420, sentence: tr('One second here is seven minutes there. The eight days pass in about twenty-seven minutes.') },
  ],
  defaultClock: 'week',

  rungs: [
    { id: 'lining', label: tr('The lining'), x: SX, y: 1200, span: 20000, spanUm: 20000 },
    { id: 'child', label: tr('The child and the wall'), x: SX, y: SY + 220, span: 1000, spanUm: 1000 }, // x, y, span are fitted to the free area every frame (updateRungs)
    { id: 'door', label: tr('The way in'), x: SX, y: SY + 40, span: 520, spanUm: 520 },
    { id: 'disc', label: tr('The disc'), x: SX, y: SY + 200, span: 300, spanUm: 300 },
  ],
  defaultRung: 1,

  factoids: [
    { id: 'fact.7.hatching-seen-only-in-a-dish', at: 14 },
    { id: 'fact.all.the-child', at: 40 },
    { id: 'fact.7.back-first', at: 80 },
    { id: 'fact.7.never-watched', at: 130 },
    { id: 'fact.7.the-whole-child-grows', at: 190 },
    { id: 'fact.7.spaces-of-its-own', at: 275 }, // day 9: the spaces first seen (was 250 s, day 8.65, when they were drawn from day 8.4)
  ],

  hard: hardIdsForChapter(7),

  invented: [
    tr('the whole body side of days 5 to 7: where the child lies in the cavity, where the shell sits, how it opens (a hole at the end with the inner cells, about 12 to 28 micrometers wide), how the child squeezes out in a figure of eight, where the shell goes and that it stays behind, how the child comes down to the wall and which way up it is (the inner cells toward the wall, as in the dish), how it flattens and how deep it sinks by day 7 (nobody has seen any of it in a woman)'),
    tr('the size of the free child between the shell and day 7: about 135 micrometers at the shell, 200 at day 6.5 (our middle between fresh specimens of 153 by 115 and 230 by 190 micrometers), then the flat shape of the 7-day specimens; the thickness of the shell on its way out (9 down to 6 micrometers)'),
    tr('the cells in the section: the number of flat outer cells and of inner cells drawn (computed from the counts in a dish, a cut through a ball of that many cells), their outline, their nuclei, which inner cells are the lower layer, and the one mass without cell borders at the touch (where it starts, how far it spreads, how thick it is by day 7)'),
    tr('the thickness of the slit between the two walls and how the walls touch each other (not in the sources read)'),
    tr('one wall as half of the measured thickness, the spacing of the glands, how they are drawn and the pale fluid above the surface'),
    tr('where on the wall the child lands (the sources give only the upper half, mostly the back wall) and how deep it lies on each day (no measurements of depth)'),
    tr('the shape of the child between the days with a specimen, and its steady growth through day 10, for which no specimen exists'),
    tr('where each part lies inside the child (the disc toward the wall, the cleft under it, the yolk sac above), the number, size and shape of the spaces in the outer layer and of the round vacuoles before them, of the cells drawn in each layer, of the clumps and the villi, of the few loose cells and strands in the cavity and of the spaces opening in them, and the look of every cell and nucleus'),
    tr('how the first yolk sac turns into the second one between 12 and 13 days (the specimens only show before and after: here it shrinks and leaves three vesicles), how the disc comes to hang a little clear of the wall on its stalk, which side the stalk lies on, the first blood islands on the second sac at the end of day 13 (their number and place), and the short amniotic duct'),
    tr('living form: the specimens are fixed and their cavities collapsed or flat at 7 and 8 days; the drawing opens them (cavity about half the thickness), fills the yolk sac, amnion and chorionic cavity, and draws the blastocyst full and expanded; how far the living cavity was open is not measured'),
    tr('the day the strip now ends: it runs to day 13, one day beyond the earlier version, because the first specimens with the second yolk sac are of 13 days'),
    tr('the gap in the surface cells over the entry before 11 days (its width) and the clot over it from 11 days (size, shape, the little escaped blood beside it at 13 days) and the surface cells growing over it; the thin sheets of the outer layer between the surface cells next to the child (length, number, place)'),
    tr('the lining round the child: the swelling and the round cells of the decidual change (their number and spread), the swollen vessel under the child and its branches, the widening of the glands near the child, the one gland the child has met (which, its length), the spiral arteries (number, place, coil), the surface cells, the glands\' opening and length'),
    tr('which way the child turns while it is free (from day 5.9 the pole with the inner cells swings sideways and comes back toward the lining as the child comes down: nobody has seen it), and that the inner cells then lie flat against the thickened wall at that pole, a lens about as wide as the 7-day disc (the specimens show it only from day 7)'),
    tr('the faintly lighter ground round the shell and the child on days 5 to 7, with no edge: it stands for nothing in the body, only for the words beside it (nobody has seen this); the speck of the child on the far view is drawn at its true size with a ring round it so that it can be found'),
    tr('the dish film placed beside the body and fading after day 6, with the empty shell and the child beside it, the lanes under the picture, the colors and the speeds (x1,260, x8,640, x420)'),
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
      layers: makeLayers(), // pictures of the layers that stand still between two frames (a memo, not state)

      update(dt, e) {
        this.life += dt;
        if (this.life - this.dragAt > 0.5) this.D = Math.min(D1, this.D + (dt * e.clock.rate) / 86400);
        CURD = this.D;
        if (this.D >= D1 - 0.02) this.reached = true;
        if (this.mark && this.life - this.mark.at > 14) this.mark = null;
      },

      // ------------------------------------------------ everything of the moment, in one place
      S(e, Dx) {
        const D = Dx ?? this.D;
        const portrait = e.width < e.height * 0.9;
        const free = D < 7;
        const W = wombCourse(D); // days 5 to 7: the free blastocyst (figures-hatching.js); from day 7 the specimens' sizes
        const a = free ? W.a : key(D, KL) / 2, b = free ? W.b : key(D, KH) / 2, t = key(D, KT);
        const cx = free ? W.cx : 0;
        const cy = free ? W.cy : key(D, KTOP) + b;
        const dish = portrait ? { x: -430, y: -480 } : { x: -470, y: SHELL_AT.y };
        const spec = SPECIMENS.find((s) => Math.abs(D - s.d) < 0.5) ?? null;
        return {
          D, portrait, a, b, t, cx, cy, free, dish, spec, W,
          patchA: 1 - smoothstep(6.8, 7.05, D),
          shellA: 1 - smoothstep(6.4, 6.85, D), // the empty shell fades while the child is coming down, and the pictures stop framing it
          filmA: 1 - smoothstep(6.2, 6.7, D),
          hatch: W.hatch,
        };
      },

      // the camera fits the free area every frame: the whole child (or, before day 7, the film and the shell) large
      // and clear of the strip, the top bar and the age block; the closer rungs are multiples of it
      updateRungs(e) {
        const S = this.S(e), f = e.free, D = S.D;
        const sh = Math.max(1, Math.min(f.w, f.h));
        const eb = S.portrait ? { x0: -560, x1: 330, y0: -640, y1: 120 } : { x0: -620, x1: 330, y0: -420, y1: 70 };
        const cb = { x0: S.cx - S.a - 30, x1: S.cx + S.a + 30, y0: S.cy - S.b - 70, y1: S.cy + S.b + 30 };
        const t = smoothstep(6.2, 6.85, D);
        const bb = { x0: lerp(eb.x0, cb.x0, t), x1: lerp(eb.x1, cb.x1, t), y0: lerp(eb.y0, cb.y0, t), y1: lerp(eb.y1, cb.y1, t) };
        const sc1 = Math.min((f.w * 0.9) / (bb.x1 - bb.x0), (f.h * 0.88) / (bb.y1 - bb.y0));
        const R = this.e && this.rungsRef ? this.rungsRef : (this.rungsRef = e.sceneRungs ?? null);
        void R;
        const rg = rungsOf(this);
        const r1 = rg[1], r2 = rg[2], r3 = rg[3];
        r1.x = SX + (bb.x0 + bb.x1) / 2; r1.y = SY + (bb.y0 + bb.y1) / 2; r1.span = r1.spanUm = sh / sc1;
        const k7 = smoothstep(6.6, 7, D);
        let sc2 = sc1 * lerp(2.3, 1.9, k7), rx2 = S.cx, ry2 = S.cy - S.b * 0.35 * k7;
        if (D < 6.85) { // the shell and the child (until it has come down) lie in the frame together
          const sA = 1 - smoothstep(6.4, 6.85, D);
          const y0 = lerp(S.cy - S.b, Math.min(S.cy - S.b, SHELL_AT.y - 80), sA), y1 = lerp(S.cy + S.b, Math.max(S.cy + S.b, SHELL_AT.y + 80), sA);
          ry2 = (y0 + y1) / 2; rx2 = lerp(S.cx, (S.cx + SHELL_AT.x) / 2, sA);
          sc2 = Math.min(sc2, (f.h * 0.74) / (y1 - y0));
        }
        r2.x = SX + rx2; r2.y = SY + ry2; r2.span = r2.spanUm = sh / sc2;
        let w3 = 260, c3y = S.cy;
        if (D >= 6.5) { // the disc's place: the knot lies where the disc will, so the picture does not move at day 7 (the 7-day shape from 6.5 on)
          const G = childGeom(Math.max(D, 7), S.a, S.b), k3 = smoothstep(6.5, 7, D);
          w3 = lerp(260, Math.max(260, G.dw * 2.3), k3); c3y = S.cy + lerp(0, G.botY(0) - G.stack * 0.7, k3);
        }
        const sc3 = Math.min((f.w * 0.72) / w3, (f.h * 0.75) / (w3 * 0.6));
        r3.x = SX + S.cx; r3.y = SY + c3y; r3.span = r3.spanUm = sh / sc3;
      },

      // the free blastocyst's geometry (cached by the day, to a two-hundredth): labels and cards read the places from it
      wombG(S) {
        const k = Math.round(S.D * 200);
        if (this._gk !== k) { this._gk = k; this._gv = blastoGeom({ D: S.D, course: S.W, shell: SHELL_AT, dir: Math.PI / 2, pole: poleAt(S.D) }); }
        return this._gv;
      },

      // plain-words labels with leader lines, in screen pixels, collision-checked; fewer and shorter on a phone
      drawLabels(e, S, A) {
        const D = S.D;
        const ri = e.view.rungIndex;
        if (ri === 0 || A < 0.02) return;
        const h = e.hand, f = e.free, port = S.portrait;
        const free = D < 7;
        const G = free ? null : childGeom(D, S.a, S.b);
        const band = free ? null : (t, r) => { const mx = Math.cos(t) * G.midA, my = G.cyc + Math.sin(t) * G.midB, qx = Math.cos(t) * S.a, qy = Math.sin(t) * S.b; return [lerp(mx, qx, r), lerp(my, qy, r)]; };
        const items = [];
        const add = (long, short, p, pri, disc) => items.push({ t: port ? short : long, p: [SX + S.cx + p[0], SY + S.cy + p[1]], pri, disc });
        if (free) { // days 5 to 7: the layers of the blastocyst and its shell, from the geometry the figure is drawn from
          const W = this.wombG(S), N = W.N, at = (i) => [(W.P[i % N][0] + W.mid[i % N][0]) / 2, (W.P[i % N][1] + W.mid[i % N][1]) / 2];
          const wa = (x, y, long, short, pri) => items.push({ t: port ? short : long, p: [SX + x, SY + y], pri, disc: undefined });
          const sg = shellGeom(D);
          const hatching = D < 5.95;
          if (S.shellA > 0.3) {
            wa(SHELL_AT.x, SHELL_AT.y - (sg.zin + sg.th / 2), hatching ? tr('the shell (zona)') : tr('the empty shell'), hatching ? tr('shell') : tr('empty shell'), 2);
          }
          const l = at(Math.round(N * 0.56)), r = at(Math.round(N * 0.06));
          wa(l[0], l[1], tr('outer cells: one flat layer'), tr('outer cells'), 1);
          wa(W.center[0], W.center[1], tr('inner cells'), tr('inner cells'), 3);
          let mx = 0, my = 0; for (const q of W.inner) { mx += q[0]; my += q[1]; } mx /= W.inner.length; my /= W.inner.length;
          if (!(hatching && sg.u > 0.1)) wa(mx - (D >= 6.4 ? S.a * 0.45 : 0), my - (S.b * 0.3), tr('the cavity, full of fluid'), tr('cavity'), 4);
          if (D >= 6.4 && D < 6.95) { const bp = at(Math.round(N * 0.25)); wa(bp[0], bp[1] + 6, D >= 6.75 ? tr('the first mass without cell borders') : tr('the first touch'), D >= 6.75 ? tr('one mass') : tr('touch'), 2); }
          void r;
        } else {
        add(tr('the outer layer (syncytium)'), tr('outer layer'), band(2.6, 0.8), 1);
        if (D >= 8.95) add(D < 10.6 ? tr('spaces, with plasma') : tr('spaces, with her blood'), tr('spaces'), band(1.25, 0.5), 2);
        if (D >= 8.8) add(tr('the cell layer under it'), tr('cell layer'), [Math.cos(-2.4) * G.midA, G.cyc + Math.sin(-2.4) * G.midB], 5);
        add(D < 12.2 ? tr('the cavity') : tr('the chorionic cavity'), D < 12.2 ? tr('cavity') : tr('chorionic cavity'), [-G.ac * 0.5, G.cyc - G.bc * 0.15], 3);
        add(D < 10.8 ? tr('the way in, still open') : tr('clot over the entry'), D < 10.8 ? tr('way in') : tr('clot'), [0, -S.b - (D < 10.8 ? 2 : 6)], 4);
        if (D >= 7.8) add(tr('a swollen vessel of hers'), tr('her vessel'), [0, 12 + S.b + 55 + 20 * smoothstep(9, 12, D)], 7);
        const fl = (u) => G.botY(u) - 0.8;
        if (D >= 8.3) add(tr('amniotic cavity'), tr('amnion'), [-G.dw * 0.12, fl(0) - Math.max(2, G.am * 0.5)], 6, 1);
        add(tr('upper layer (epiblast)'), tr('upper layer'), [-G.dw * 0.3, fl(0) - G.am - G.epi * 0.5], 7, 1);
        add(tr('lower layer (hypoblast)'), tr('lower layer'), [G.dw * 0.3, fl(0) - G.am - G.epi - G.hy * 0.5], 8, 1);
        if (G.yw > 8 && D >= 8.9) add(D >= 12.6 ? tr('second yolk sac') : tr('yolk sac'), tr('yolk sac'), [G.yw * 0.3, G.yc], 5, 0);
        if (D >= 12.7) add(tr('connecting stalk'), tr('stalk'), [G.u1 + G.ws / 2, G.wallY(G.u1 + G.ws / 2) - G.hgt / 2], 6, 1);
        if (D >= 12.7) add(tr('first villi'), tr('villi'), band(-1.45, 0.55), 6);
        }
        // the lining's own parts: a gland and a spiral artery to the right of the child
        {
          const gk = Math.ceil((SX + S.cx + S.a + 260) / GLAND_STEP);
          const gx = gk * GLAND_STEP + (hash(gk, 1) - 0.5) * 60;
          items.push({ t: tr('a gland'), p: [gx + Math.sin(450 / 190 + hash(gk, 3) * 6) * 26, SY + EPI_H + 450], pri: 9 });
          const ax = SX + 760, tt = 0.78;
          const amp = lerp(26, 60, 1 - Math.abs(2 * tt - 1)) * (1 - 0.5 * tt * tt);
          items.push({ t: tr('a spiral artery'), short: tr('artery'), p: [ax + Math.sin(tt * 15 + ax * 0.01) * amp, lerp(SY + WALL - 350, SY + EPI_H + 120, tt)], pri: 9 });
        }
        const [Lx] = e.toScreen(SX + S.cx - S.a, 0), [Rx] = e.toScreen(SX + S.cx + S.a, 0);
        const [, topY] = e.toScreen(SX + S.cx, SY + S.cy - S.b), [, botY] = e.toScreen(SX + S.cx, SY + S.cy + S.b), midY = (topY + botY) / 2;
        const cxs = (Lx + Rx) / 2;
        const maxN = port ? 4 : 11;
        const placed = [];
        const out = [];
        const clash = (rx0, rx1, ly) => placed.some((q) => rx0 < q.x1 + 4 && rx1 > q.x0 - 4 && ly - 12 < q.y1 && ly + 4 > q.y0);
        for (const it of items.sort((p, q) => p.pri - q.pri)) {
          const [sx, sy] = e.toScreen(it.p[0], it.p[1]);
          if (sx < f.x0 + 6 || sx > f.x1 - 6 || sy < f.y0 + 8 || sy > f.y1 - 8) continue;
          if (it.disc !== undefined && it.disc !== 0) { const dwPx = G.dw * e.view.scale; if (dwPx < 70) continue; }
          const txt = port && it.short ? it.short : it.t;
          const size = port ? 10 : 11;
          const w = Math.max(txt.length * size * 0.5, textWidth(txt, size)); // measured, never narrower than the estimate the labels were laid out with
          let side = sx < cxs ? -1 : 1;
          let lx = side < 0 ? Math.min(Lx - 14, sx - 18) : Math.max(Rx + 14, sx + 18);
          if (it.pri === 9 && (side < 0 ? lx - Math.max(it.t.length * 5.5, textWidth(it.t, 11)) < f.x0 + 4 : lx + Math.max(it.t.length * 5.5, textWidth(it.t, 11)) > f.x1 - 4)) continue; // the lining's own words never cross the child to the other side
          let leader = !port, zone = 0;
          if (side < 0 ? lx - w < f.x0 + 4 : lx + w > f.x1 - 4) { // no room at that side: the other side, else above or under the child with a leader
            const lx2 = side < 0 ? Math.max(Rx + 14, sx + 18) : Math.min(Lx - 14, sx - 18);
            if (!port && (side < 0 ? lx2 + w <= f.x1 - 4 : lx2 - w >= f.x0 + 4)) { side = -side; lx = lx2; }
            else if (!port) { zone = sy < midY ? -1 : 1; side = 0; lx = Math.max(f.x0 + 4 + w / 2, Math.min(f.x1 - 4 - w / 2, sx)); }
            else { leader = false; lx = sx; side = 0; }
          }
          if (port) { leader = false; lx = sx; side = 0; }
          if (side === 0 && !port && !zone) lx = Math.max(f.x0 + 4 + w / 2, Math.min(f.x1 - 4 - w / 2, lx)); // a label written centred keeps to the free area
          let ly = zone ? (zone < 0 ? topY - 10 : botY + 20) : side === 0 ? sy - 7 : sy;
          let ok = false;
          for (let tries = 0; tries < 6 && !ok; tries++) {
            const rx0 = side === 0 ? lx - w / 2 : side < 0 ? lx - w : lx, rx1 = rx0 + w;
            if (!clash(rx0, rx1, ly)) { placed.push({ x0: rx0, x1: rx1, y0: ly - 12, y1: ly + 4 }); ok = true; } else ly += zone < 0 ? -15 : 15;
          }
          if (!ok || ly > f.y1 - 6 || ly - 11 < f.y0 + 2 || out.length >= maxN) continue; // (a word's top stays below the hint row too)
          out.push({ txt, sx, sy, lx, ly, side, leader, size, zone });
        }
        const tag = S.spec && D >= 7 ? tr('preserved specimens') : null; // the words that say whose picture this is, under the child, clear of the other labels
        if (tag && !port) {
          const w = Math.max(tag.length * 6, textWidth(tag, 12)) + 6, lx = Math.max(f.x0 + 4 + w / 2, Math.min(f.x1 - 4 - w / 2, cxs));
          for (let r = 0, ly = botY + 20; r < 4; r++, ly += 15) {
            if (ly > f.y1 - 6) break;
            if (!clash(lx - w / 2, lx + w / 2, ly)) { placed.push({ x0: lx - w / 2, x1: lx + w / 2, y0: ly - 12, y1: ly + 4 }); out.push({ txt: tag, sx: lx, sy: ly, lx, ly, side: 0, leader: false, size: 12, zone: 0, tag: true }); break; }
          }
        }
        e.screen((g) => {
          g.save();
          for (const o of out) {
            if (o.leader) { g.beginPath(); g.moveTo(o.sx, o.sy); g.lineTo(o.zone ? o.lx : o.lx - o.side * 3, o.zone ? (o.zone < 0 ? o.ly + 5 : o.ly - 12) : o.ly - 4); g.globalAlpha = 0.5 * A; g.lineWidth = 0.9; g.strokeStyle = PALETTE.graphite; g.stroke(); }
            h.label(o.txt, o.lx, o.ly, { key: 'l7.' + o.txt, size: o.size, ...(o.tag ? { color: '#4a4239' } : {}), align: o.side > 0 ? 'left' : o.side < 0 ? 'right' : 'center', alpha: 0.92 * A });
          }
          g.restore();
        });
      },

      focus() {
        const S = this.S(this.e);
        const ri = this.e.view.rungIndex;
        if (ri === 3 && S.D >= 7) { // the disc
          const G = childGeom(S.D, S.a, S.b);
          return { x: SX + S.cx, y: SY + S.cy + G.botY(0) - G.stack * 0.6 };
        }
        const r2 = ri === 2;
        return { x: SX + S.cx, y: SY + (r2 ? (S.portrait ? 20 : 70) : (S.portrait ? 0 : 60) + 110 * smoothstep(11, 13, S.D)) };
      },

      // ------------------------------------------------ draw
      // The lining and the child's group are laid down from pictures while nothing in them moves (figures-hatching.js, makeLayers):
      // what moves is drawn live (labels, ledger, strip, forces).
      draw(g, e) {
        const v = e.view;
        const S = this.S(e);
        // the picture stays above the strip and below the top bar (the lining runs on across the width)
        // (and clear of the margin of the layer of voices, when it is a column at the left: nothing of the picture runs under it)
        const vc = e.regions.voices, colX = vc && vc.mode === 'col' ? vc.x1 : 0;
        const [fx0, fy0] = e.toWorld(colX, e.free.y0), [fx1, fy1] = e.toWorld(e.width, e.free.y1);
        g.save(); g.beginPath(); g.rect(fx0, fy0, fx1 - fx0, fy1 - fy0); g.clip();
        const R = this.layers.rect(e, g, colX, e.free.y0, e.width, e.free.y1);
        const wideA = smoothstep(7000, 3500, v.span); // 0 at the lining, 1 when close
        const upperA = smoothstep(4500, 12000, v.span);
        const dk = Math.round(S.D * 100);

        // while the days run the camera follows the child's growth every frame: the lining and the child are then laid down from pictures kept within a
        // few percent of the scale (figures-hatching.js, makeLayers), not redrawn at every new transform
        const running = !e.paused && !e.still && !e.reduced && this.life - this.dragAt > 0.5 && S.D < D1 - 0.02;
        this.layers.layer(e, g, 'lining', 'l', R, (eX, gX) => this.paintLining(eX, gX, upperA, wideA), running ? 0.02 : 0);

        // ---- everything of the child, relative to the site
        g.save();
        g.translate(SX, SY);
        if (wideA > 0.02) {
          const wk = '|' + Math.round(wideA * 100) + '|' + (S.portrait ? 1 : 0);
          if (running && S.D >= 7) {
            // the days are running: the implanted child changes slowly, so it is laid down from a picture of the nearest day of a 0.03 step (kept while its key
            // stands and mapped to the camera, which follows the child's growth: a picture a frame would never be reused). The step is a jump of a few pixels at
            // most, about what the pencil's re-seeding already does every 1.2 seconds; two pictures blended gave double lines
            const Dq = Math.min(D1, Math.round(S.D / 0.03) * 0.03), Sq = this.S(e, Dq);
            this.layers.layer(e, g, 'closeR', Math.round(Dq * 100) + wk, R, (eX, gX) => this.paintClose(gX, eX, Sq, wideA), 0.02);
          } else this.layers.layer(e, g, 'close', dk + wk, R, (eX, gX) => this.paintClose(gX, eX, S, wideA));
        }
        g.restore();
        if (wideA < 0.98) this.layers.layer(e, g, 'far', dk + '|' + Math.round(wideA * 100), R, (eX, gX) => this.drawFar(gX, eX, S, 1 - wideA));

        g.restore();
        // ---- the screen layer: labels, ledger, strip, words
        if (wideA > 0.5) this.drawLabels(e, S, wideA);
        this.drawLedger(g, e, S);
      },

      // the lining: the walls, the stroma, the glands, the net at the base, the spiral arteries, the film between the walls
      paintLining(e, g, upperA, wideA) {
        const h = e.hand, v = e.view, sc = v.scale;
        const halfW = (e.width / 2) / sc;
        const halfH = (e.height / 2) / sc;
        const xa = Math.floor((v.x - halfW * 1.15) / 500) * 500, xb = Math.ceil((v.x + halfW * 1.15) / 500) * 500;
        const yBot = Math.min(SY + WALL, v.y + halfH * 1.2 + 200);

        // ---- the lower wall (the back wall), the upper wall when far
        const wall = (sgn, a) => {
          if (a < 0.02) return;
          const top = sgn > 0 ? SY : -SY;
          const bot = sgn > 0 ? yBot : Math.max(-SY - WALL, v.y - halfH * 1.2 - 200);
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
      },

      // the group at the site (rungs 1 to 3), in site coordinates: the surface cells, the child and its setting, the dish film
      paintClose(g, e, S, A) {
        const h = e.hand, v = e.view, sc = v.scale;
        const { D, a, b, cx, cy } = S;
        const lx = v.x - SX; // view centre relative to the site
        const halfW = (e.width / 2) / sc;
        const doorA = smoothstep(900, 600, v.span); // the sheets between the surface cells appear only in the close views

        // cavity fluid above the surface: faint wash (ours)
        const fx0 = lx - halfW * 1.1, fx1 = lx + halfW * 1.1;
        h.wash([[fx0, -650], [fx1, -650], [fx1, -4], [fx0, -4]], { key: 'fluid', color: PALETTE.mist, washAlpha: 0.1 * A, edge: false, smooth: false });

        // the surface cells, with a gap at every gland opening and one where the child (or its plug) lies
        const gk0 = Math.floor((v.x - halfW) / GLAND_STEP), gk1 = Math.ceil((v.x + halfW) / GLAND_STEP);
        const gaps = [], glands = [];
        for (let k = gk0; k <= gk1; k++) {
          const gx = k * GLAND_STEP + (hash(k, 1) - 0.5) * 60 - SX;
          gaps.push({ x: gx, w: EPI_W * 0.55 });
          glands.push({ x: gx, ph: hash(k, 3) * 6 });
        }
        let hw0 = 0; // the child's half width at the surface
        if (D >= 6.5) {
          hw0 = cy - b < 0 ? a * Math.sqrt(Math.max(0, 1 - (cy / b) * (cy / b))) : 0;
          const defHW = D >= 7 ? 70 * (1 - 0.62 * smoothstep(9, 12.6, D)) : 0; // the gap in the surface cells over the entry: the cells grow in from the sides, never quite closing it
          gaps.push({ x: cx, w: Math.max(hw0, defHW) + EPI_W * 0.5 });
        }
        if (wideEnough(sc)) drawEpithelium(e, { x0: fx0, x1: fx1, gaps, A });
        // the glands' secretion, a faint pool above each opening (ours)
        for (const q of gaps) {
          if (q.w > EPI_W) continue;
          if (D >= 6.4 && Math.abs(q.x - cx) < a * 0.9) continue;
          h.blob(q.x, -8, 26, 7, { key: 'sec' + Math.round(q.x), standing: 'invented', wash: PALETTE.apricot, washAlpha: 0.22 * A, alpha: 0.5 * A, tag: false, n: 8, edge: false });
        }

        // nobody has seen the body's days 5 to 7: the ground round the shell and the child is a little lighter, fading to nothing at its rim (no contour,
        // so that it cannot be taken for a structure; ours), and the words say it
        if (S.patchA > 0.02) {
          const pa = S.patchA * A, sA = 1 - smoothstep(6.5, 6.95, D), rS = 80;
          let x0 = cx - a, x1 = cx + a, y0 = cy - b, y1 = cy + b;
          x0 = lerp(x0, Math.min(x0, SHELL_AT.x - rS), sA); x1 = lerp(x1, Math.max(x1, SHELL_AT.x + rS), sA);
          y0 = lerp(y0, Math.min(y0, SHELL_AT.y - rS), sA); y1 = lerp(y1, Math.max(y1, SHELL_AT.y + rS), sA);
          const px = (x0 + x1) / 2, py = (y0 + y1) / 2, kk = lerp(1.14, 1.3, sA), rx = (x1 - x0) / 2 * kk + 28, ry = (y1 - y0) / 2 * kk + 26;
          g.save(); g.beginPath(); g.rect(-9000, -9000, 18000, 9000); g.clip();
          g.translate(px, py); g.scale(1, ry / rx);
          const gr = g.createRadialGradient(0, 0, rx * 0.2, 0, 0, rx);
          gr.addColorStop(0, 'rgba(255,252,244,0.34)'); gr.addColorStop(1, 'rgba(255,252,244,0)');
          g.globalAlpha = pa; g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill();
          g.restore();
          // the words over the patch: in more lines (upward) where they would reach the dish's film beside it or the free area's edge
          const pt = S.portrait ? tr('in the womb: nobody has seen this') : tr('in the womb, days 5 to 7: nobody has seen this');
          const ps = e.toScreen(SX + px, SY + py - ry - 10)[0], dishR = S.filmA > 0.02 && S.dish.x < px ? e.toScreen(SX + S.dish.x + 92, 0)[0] : e.free.x0; // (this drawing stands at SX, SY)
          const psy = e.toScreen(SX + px, SY + py - ry - 10)[1], mt = e.regions.meta, rEdge = mt && psy > mt.y0 - 4 && psy - 14 < mt.y1 ? Math.min(e.free.x1, mt.x0 - 6) : e.free.x1; // (clear of the box of ages, where it reaches down beside the words)
          const proom = 2 * Math.min(ps - dishR - 6, rEdge - ps - 4), pls = textWidth(pt, 12) > proom ? wrapText(pt, Math.max(90, proom), 12) : [pt];
          pls.forEach((t, j) => h.label(t, px, py - ry - 10 - ((pls.length - 1 - j) * 15) / e.view.scale, { key: j ? 'lab.patch' + j : 'lab.patch', size: 12, align: 'center', alpha: 0.85 * pa, color: '#7d756a' }));
        }

        // the lining round the child: oedema and the round cells of the decidual reaction, a dilated sinus, from day 7-8
        if (D >= 7) {
          drawReaction(e, { cx, cy, a, b, D, A });
          drawSiteGlands(e, { cx, cy, a, b, D, A, glands, y0: SY });
          drawVessels(e, { cx, cy, a, b, D, A });
        }

        // the outer layer working in between the surface cells next to the child (day 7 to 9)
        if (doorA > 0.02 && D >= 6.95) drawEntry(e, { edge: hw0, D, A: doorA * A });

        // the child
        this.drawChild(g, e, S, A);

        // the dish film beside the body (days 5 to 7)
        if (S.filmA > 0.02) this.drawFilm(g, e, S, A);
      },

      // the film in ink: the same child, in a dish, leaving its shell and floating beside it
      drawFilm(g, e, S, A) {
        const h = e.hand;
        const { D, dish } = S;
        const fa = S.filmA * A;
        drawBlasto(e, { D, key: 'film', st: 'dish', A: fa, course: filmCourse(D, dish), shell: dish, dir: 0, pole: 0, shellA: 1 });
        h.label(tr('what was filmed'), dish.x, dish.y - 108, { key: 'lab.film', size: 13, align: 'center', alpha: 0.9 * fa });
        h.label(tr('in a dish'), dish.x - 92, dish.y + 4, { key: 'lab.film0', size: 11, align: 'right', alpha: 0.85 * fa });
        if (D >= 6) h.label(tr('the empty shell stays behind'), dish.x, dish.y + 96, { key: 'lab.film2', size: 11, align: 'center', alpha: 0.8 * fa * smoothstep(6, 6.3, D) });
      },

      // the child at its day: until day 7 in its shell, hatching, free and on the lining, dotted (nobody has seen it in a woman; figures-hatching.js);
      // from day 7 the same drawing goes on in pencil: the section of a preserved specimen, drawn after the written descriptions (figures-hatching.js)
      drawChild(g, e, S, A) {
        const { D, a, b, cx, cy } = S;
        if (D < 7) {
          drawBlasto(e, { D, key: 'wb', st: 'invented', A, course: S.W, shell: SHELL_AT, dir: Math.PI / 2, pole: poleAt(D), shellA: S.shellA });
          return;
        }
        // from day 7 the same drawing goes on (same wall, same borderless mass, the knot becoming the disc), in pencil: the first preserved specimens
        const geo = childGeom(D, a, b);
        const per = Math.PI * (3 * (geo.ac + geo.bc) - Math.sqrt((3 * geo.ac + geo.bc) * (geo.ac + 3 * geo.bc)));
        const nCells = Math.max(cellsDrawn(D).te, Math.round(per / (2.4 * geo.ct + 6)));
        drawBlasto(e, { D, key: 'wb', st: 'specimen', A, course: childCourse(D, a, b, cx, cy), shell: null, pole: Math.PI / 2, shellA: 0, child: { D, a, b, cx, cy, geo, nCells, knotA: 1 - smoothstep(7, 7.3, D) } });
        drawClot(e, { x: cx, y: cy - b - 3, D, A, wall: geo.tw });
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
        h.label(tr('about 10 mm,'), mx + inv(12), -inv(6), { key: 'lab.meas1', size: 13, alpha: 0.95 * A });
        h.label(tr('front to back'), mx + inv(12), inv(10), { key: 'lab.meas2', size: 13, alpha: 0.95 * A });
        h.label(tr('the front wall'), v.x - halfW * 0.4, -SY - 1500, { key: 'lab.front', size: 12, align: 'center', alpha: 0.8 * A });
        h.label(tr('the back wall'), v.x - halfW * 0.4, SY + 1500, { key: 'lab.back', size: 12, align: 'center', alpha: 0.8 * A });
        if (e.width > 600) h.label(tr('the slit between them'), v.x + halfW * 0.45, -inv(14), { key: 'lab.slit', size: 11, align: 'center', alpha: 0.75 * A });
        // the child: a speck, with a ring (the speck is larger than true size here)
        const rr = Math.max(S.a, inv(1.7)); // its true size (about three pixels at day 6); the ring round it is there to find it
        h.blob(px, py, rr, rr, { key: 'far.child', standing: S.free ? 'invented' : 'specimen', wash: PALETTE.apricot, washAlpha: 0.7 * A, alpha: A, tag: false, n: 9 });
        h.blob(px, py, inv(15), inv(15), { key: 'far.ring', standing: 'invented', alpha: 0.8 * A, tag: false, n: 10, weight: 0.9 });
        h.label(tr('the child'), px, py - inv(24), { key: 'lab.child', size: 13, align: 'center', alpha: 0.95 * A });
        h.label(S.spec ? S.spec.wl : S.D < 6.5 ? tr('about 0.15 mm') : tr('under a millimeter'), px, py - inv(40), { key: 'lab.child2', size: 11, align: 'center', alpha: 0.8 * A });
      },

      // the ledger under the picture: three ways of knowing, on the days of the strip
      drawLedger(g, e, S) {
        const h = e.hand, D = S.D;
        const x0 = Math.max(62, e.width * 0.08), x1 = e.width - x0;
        const y = e.regions.strip.y1 - 28; // the ledger's three lanes stand above the strip, in the shell's strip rows
        const ticks = [
          { at: 5, label: tr('hatching'), up: false },
          { at: 7, label: tr('first specimens'), up: false },
          { at: 9, label: tr('plasma in the spaces'), up: true },
          { at: 11.5, label: tr('red ring'), up: false },
          { at: 13, label: tr('first villi'), up: true },
        ];
        // the words on each side of the line keep a measured gap: where a longer language would make two touch, the later is left out
        for (const up of [false, true]) thinLabels(ticks.filter((t) => t.up === up).map((t) => Object.assign(t, { x: lerp(x0, x1, (t.at - D0) / (D1 - D0)) })), 11, { gap: 4 });
        e.strip({
          key: 'days', from: D0, to: D1, value: D, step: 0.25, x0, x1, y,
          ticks,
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
        h.label(tr('in a dish'), x0, A - 5, { key: 'ln.l1', size: 11, alpha: 0.85 });
        // a lane's second word (at its right end, or over day 10) is left out where a longer language would make it touch the lane's name
        const room = (name, x) => x0 + textWidth(name, 11) + 8 <= x;
        if (room(tr('in a dish'), x1 - textWidth(tr('to day 14'), 10))) h.label(tr('to day 14'), x1, A - 5, { key: 'ln.l1b', size: 10, align: 'right', alpha: 0.7 });
        // lane B: preserved specimens, one mark each day they exist
        h.stroke([[X(5), B], [X(8.5), B], [X(D1), B]], { key: 'ln.spec', standing: 'specimen', alpha: 0.3, weight: 0.8, tag: false, smooth: false });
        for (const s of SPECIMENS) h.blob(X(s.d), B, 4.2, 4.2, { key: 'ln.sp' + s.d, standing: 'specimen', wash: PALETTE.apricot, washAlpha: 0.7, tag: false, n: 8 });
        h.label(tr('preserved specimens'), x0, B - 6, { key: 'ln.l2', size: 11, alpha: 0.85 });
        if (room(tr('preserved specimens'), X(10) - textWidth(tr('none for day 10'), 10) / 2)) h.label(tr('none for day 10'), X(10), B - 6, { key: 'ln.l2b', size: 10, align: 'center', alpha: 0.7 });
        // lane C: in a woman: white paper; one trace
        h.stroke([[X(5), C], [X(8.5), C], [X(D1), C]], { key: 'ln.wom', standing: 'unseen', alpha: 0.95, tag: false, smooth: false });
        h.stroke([[X(6), C], [X(9), C], [X(D1), C]], { key: 'ln.hor', standing: 'woman', alpha: 0.9, weight: 0.9, tag: false, smooth: false });
        h.stroke([[X(8), C], [X(9), C], [X(10), C]], { key: 'ln.hor2', standing: 'woman', alpha: 1, weight: 2.2, tag: false, smooth: false });
        h.label(tr('in a woman'), x0, C - 7, { key: 'ln.l3', size: 11, alpha: 0.85 });
        if (room(tr('in a woman'), x1 - textWidth(tr('her urine, days 6 to 12'), 10))) h.label(tr('her urine, days 6 to 12'), x1, C - 7, { key: 'ln.l3b', size: 10, align: 'right', alpha: 0.75 });
        // the cursor through the lanes
        const cx = X(D);
        h.stroke([[cx, y - 3], [cx, (y + C) / 2], [cx, C - 6]], { key: 'ln.cur', standing: 'specimen', alpha: 0.45, weight: 0.8, tag: false, smooth: false });
        h.label(tr('about day {n}', { n: fmtNum(Math.round(D)) }), Math.max(cx, x0 + 95), C - 25, { key: 'ln.day', size: 12, align: 'center', alpha: 0.95 });

        // the words of the play, near the finger
        if (this.mark) {
          const age = this.life - this.mark.at;
          const al = Math.min(1, age * 3) * (1 - smoothstep(10, 14, age));
          const [mxs, mys] = e.toScreen(this.mark.x, this.mark.y);
          {
            h.blob(mxs, mys, 15, 15, { key: 'pt.ring', standing: 'invented', alpha: al, tag: false, n: 10, weight: 1 });
            h.blob(mxs, mys, 4, 4, { key: 'pt.dot', standing: 'invented', alpha: al, tag: false, n: 7, weight: 1 });
            const cy = C - 52 - 3;
            const two = [tr('The child does not go where it is pointed. In 26 preserved specimens all lay in the upper half of the cavity;'), tr('in 17 others, 12 lay on the back wall and 5 on the front. Where it lands, and that it lands, is not chosen here.')]; // two lines, each centred on its own width
            // where either is wider than the screen, the two are joined and broken anew by measure; the last line keeps its place, the others go up
            const lines = two.every((t) => textWidth(t, 12) <= e.width - 24) ? two : wrapText(joinLines(two), e.width - 24, 12);
            lines.forEach((t, i) => h.label(t, e.width / 2, cy - 14 - (lines.length - 1 - i) * 15, { key: 'pt.w' + i, size: 12, align: 'center', alpha: 0.9 * al }));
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
            wholeMm: [0.155, 0.16], wholeLabel: tr('0.155-0.16 mm'), setting: tr('human blastocysts in a dish, day 5 after fertilization'),
            source: 'corpus note 38 §12 (day 5); corpus note 29 §9', standing: 'animal', standingWords: tr('Measured on human embryos in a dish'),
          };
        }
        const s = SPECIMENS.find((q) => Math.abs(D - q.d) < 0.5);
        if (!s) return null;
        return {
          wholeMm: s.whole, wholeLabel: s.wl, innerMm: s.disc, innerLabel: s.dl, innerName: tr('the disc inside'),
          setting: tr('preserved specimens (fixed, so smaller than in life), {n}, counted in days after ovulation (longest side)', { n: s.n }),
          how: tr('These are sizes of fixed specimens, not living sizes. Fixing shrinks early embryos: by about a quarter on measured models (Streeter), "as much as 50 percent" in some. No living measurement exists for these days; the living size is larger by an unknown amount.'),
          source: s.src + '; corpus note 18 §3 (shrinkage)', standing: 'specimen', standingWords: tr('Measured on preserved specimens, which shrink in fixing'),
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
          id: 'lining', label: tr('The lining of the womb'), standing: 'invented',
          shape: wide
            ? { type: 'rect', x0: SX - 30000, x1: SX + 30000, y0: -SY - WALL, y1: SY + WALL }
            : { type: 'rect', x0: SX - 30000, x1: SX + 30000, y0: SY + 30, y1: SY + WALL },
          what: tr('The inner wall of the womb, soft and thick at this time. About ten millimeters across both walls together, so about five for each wall if the two are alike. It was built up over the cycle before any child came. The straight lines are its glands.'),
          setting: tr('thickness: living women, ultrasound; the drawing: ours'),
          how: tr('On the day a frozen embryo was transferred, five days after ovulation, the lining measured about 10 millimeters across (the middle of 808 women; the quarters ran 9.1, 10.1 and 12.1 millimeters). Ultrasound measures the front and back wall together; the five-for-each is our halving. Books give lower figures (4 to 7 millimeters), without a source. The glands are straight, parallel tubes in the upper lining and a net near the base (three-dimensional studies of women aged 30 to 50). How far apart they stand, and how wide the slit between the walls is, nobody has given: both are drawn from imagination.'),
          source: 'corpus note 38 §2a, §2b, §14; corpus note 13 §3',
        });
        out.push({
          id: 'fluid', label: tr('The fluid in the cavity'), standing: 'invented',
          shape: wide ? { type: 'rect', x0: SX - 3000, x1: SX + 3000, y0: -SY, y1: SY } : { type: 'rect', x0: SX - 3000, x1: SX + 3000, y0: SY - 650, y1: SY },
          what: tr('A thin film of fluid between the walls, about body warm, a little acid and low in oxygen. The child lies in it free for about two days before it touches the wall.'),
          setting: tr('living women (temperature, acidity, oxygen); the free days: nobody has seen them'),
          how: tr('Probes in the cavity three days after the signal of ovulation: 36.9 degrees (58 women), acidity pH 6.8 (53 women); oxygen at the surface about one eighth of the air (21 women, near ovulation). The glands give the fluid sugar and amino acids (22 women). The free days, and how the walls lie around the child, nobody has seen in a woman.'),
          source: 'corpus note 38 §2d; corpus note 38 §12',
        });

        // the child
        const free = S.free;
        const G = D >= 7 ? childGeom(D, S.a, S.b) : null;
        const ox = SX + S.cx, oy = SY + S.cy;
        const ell = (x, y, rx, ry, n = 28) => ellipsePts(x, y, rx, ry, n);
        const ringPoly = (outerP, innerP) => ({ type: 'poly', pts: outerP.concat([outerP[0]], innerP.slice().reverse(), [innerP[innerP.length - 1], outerP[0]]) });
        const SPEC = { standing: 'specimen', standingWords: tr('Measured on preserved specimens, which shrink in fixing') };
        // the decidual reaction round the site (low priority: the child's own parts lie over it)
        if (D >= 7.2) {
          const reach = lerp(30, 230, smoothstep(7.6, 12.5, D));
          out.push({
            id: 'decidua', label: tr('The lining changing round the child'), standing: 'invented',
            shape: { type: 'poly', pts: ell(ox, oy + 12, S.a + reach, S.b + reach * 0.8) },
            what: D < 9
              ? tr('The lining round the child swells with fluid and its vessels fill out: the first sign of pregnancy in the lining, at 7 to 8 days. It is the mother\'s tissue.')
              : tr('The lining round the child swells and changes. From 9 days its cells turn round and pale and begin to store; this spreads outward from the site over the next days, and later over the whole lining. It is the mother\'s tissue, even where it later forms the floor of the placenta.'),
            setting: tr('preserved specimens (the first change and its spread); the picture of it is ours'),
            how: tr('The first change was seen in a 7-day specimen; the first sign of pregnancy in the lining, swelling with a prominent blood supply, in the 8-day one; a predecidual reaction at 9 days (one 9-day specimen has none yet, another a first one); the full decidual change comes by the first missed period. At the site the lining is 3 to 12 millimeters thick at about 13 days. Immune cells gather round the arteries, the glands and the child. How far the change reaches on each day, and how many cells are drawn, are from imagination. These figures and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists, and the living size is larger by an amount no source gives. The drawing shows the parts filled out and open, as they would be in life; that change is ours.'),
            source: 'corpus note 18 §2e, §3 stage 5, 6; corpus note 38 §4',
          });
        }
        const WG = free ? this.wombG(S) : null;
        const wl = (pts) => pts.map((q) => [SX + q[0], SY + q[1]]);
        out.push({
          id: 'child', label: free ? (D < 5.95 ? tr('The child, in its shell') : D < 6.45 ? tr('The child, free in the cavity') : tr('The child, on the lining')) : tr('The child, in the wall'),
          standing: free ? 'invented' : 'specimen', ...(free ? {} : { standingWords: tr('Measured on preserved specimens, which shrink in fixing') }),
          shape: free ? { type: 'poly', pts: wl(WG.P) } : { type: 'poly', pts: ellipsePts(ox, oy, S.a + 6, S.b + 6, 20) },
          what: D < 5.3 ? tr('A blastocyst, a hollow ball of about sixty cells, still in its thinning shell: one layer of flat cells round a cavity, and a knot of inner cells at one end. Those inner cells will make the body.')
            : D < 5.95 ? tr('Hatching. The shell has opened at one place, at the end with the inner cells, and the child squeezes out through the hole, narrowing where it passes. Then the shell is empty.')
            : D < 6.45 ? tr('Out of its shell, the child lies free in the fluid between the walls and swells to about two tenths of a millimeter. It is a ball: one layer of flat cells and, at one end, the inner cells.')
            : D < 6.8 ? tr('The child has come down to the lining and touches it with the end that carries the inner cells. It begins to flatten on the surface.')
            : D < 7 ? tr('Where the child touches the lining, its outer layer has run together into one mass without cell borders, and the child is going in.')
            : D < 8.2 ? tr('The child has touched the wall and is going in: its outer layer is working between the surface cells, and part of it still faces the cavity.')
            : D < 10.7 ? tr('The child lies inside the lining, its way in a small gap in the surface. Its outer layer grows fast and, from 9 days, opens spaces in itself.')
            : D < 12.6 ? tr('The child lies in the lining, a little dome toward the cavity, with a clot over the entry. The outer layer, the spaces in it and the cavity inside make nearly all of its size.')
            : tr('About thirteen days. The outer layer is a spongy shell with the first villi; inside it a large cavity, and in the cavity the disc between the amniotic cleft and a small second yolk sac, held by a short stalk.'),
          setting: free ? (D < 5.95 ? tr('days 5 to 6 in a dish; in a woman nobody has seen it') : tr('in a woman nobody has seen it; drawn from dishes and from the nearest preserved specimens')) : tr('preserved specimens, one to four embryos for each day that has any, counted in days after ovulation'),
          how: free
            ? tr('Human blastocysts in a dish: about 155 to 160 micrometers across with the shell, and on day 5 about 58 cells, 38 in the outer wall and 20 inside. After the shell the ball swells; the sizes drawn run from 135 micrometers at the shell to 200 at day 6.5, between two fresh specimens of 153 by 115 and 230 by 190 micrometers (neither with a day that can be trusted to the half day). On day 7 the two preserved specimens are 0.3 to 0.45 millimeters long and 0.12 thick, already flattened on the lining. In a woman nothing has been seen between 4 and a half days (one specimen, the shell already gone) and 7 days (already attached). How it lies, drifts and comes to the wall is drawn from imagination, dotted.')
            : S.spec
              ? tr('Preserved specimens from hysterectomies, one to four embryos for each day that has any: {n}; sizes are the longest side. Preserving shrinks tissue and the cavity at 7 to 8 days is partly handling. Between the days with a specimen the shape is ours, and there is no specimen for day 10. Depth in the wall has no measurements: how deep it lies on each day is drawn from imagination. Each part inside is drawn after the written descriptions of the specimens, not traced from any one.', { n: S.spec.n })
              : tr('Preserved specimens from hysterectomies, one to four embryos for each day that has any: sizes are the longest side. Preserving shrinks tissue and the cavity at 7 to 8 days is partly handling. Between the days with a specimen the shape is ours, and there is no specimen for day 10. Depth in the wall has no measurements: how deep it lies on each day is drawn from imagination. Each part inside is drawn after the written descriptions of the specimens, not traced from any one.'),
          source: 'corpus note 38 §10, §12; corpus note 18 §2d, §3 stage 3, §5; corpus note 31 §2a; corpus note 29 §9',
        });
        const fc = [];
        if (free) {
          const SH = { standing: 'invented', standingWords: tr('Drawn from imagination: nobody has seen this in a woman') };
          if (S.shellA > 0.3) {
            const sg = shellGeom(D);
            fc.push({
              id: 'shellw', label: D < 5.95 ? tr('The shell (zona pellucida)') : tr('The empty shell'), ...SH,
              shape: { type: 'circle', x: SX + SHELL_AT.x, y: SY + SHELL_AT.y, r: 80 },
              what: tr('The clear shell that has surrounded the egg since before it was fertilized. It thins as the ball inside swells, opens at one place and is left behind empty. It is the first part of the child\'s surround that it leaves.'),
              setting: tr('human embryos in a dish; not seen in a woman'),
              how: tr('On the egg the shell is about 15 to 20 micrometers thick; as the cavity swells it grows thinner, with no number given for the hatching ball, so the thickness drawn (9 down to 6 micrometers) is ours. In a dish the child pushes out through a crack and the empty shell stays: one filmed hatching took 7 hours 25 minutes. Where the hole lies is stated once, in a textbook: over the inner cells, in primates. Whether in a woman the shell opens, as in a dish, or is dissolved on the spot by the womb, as in the mouse, is not known. The size of the hole ({d} micrometers across now) is drawn from imagination.', { d: fmtNum(Math.round(sg.hw * 2)) }),
              source: 'corpus note 20 §7b; corpus note 29 §9, §11; corpus note 13 §3; corpus note 18 §3 stage 4',
            });
          }
          fc.push({
            id: 'trophectoderm', label: tr('The outer layer: one layer of flat cells'), ...SH,
            shape: { type: 'poly', pts: [...wl(WG.P), wl(WG.P)[0], ...wl(WG.inner).slice().reverse(), wl(WG.inner)[wl(WG.inner).length - 1], wl(WG.P)[0]] },
            what: tr('The wall of the hollow ball is a single layer of flat cells, the trophectoderm. It becomes the child\'s side of the placenta and its outer shell. Over the inner cells it is thicker; round the rest of the ball it is thin.'),
            setting: tr('human embryos in a dish (cell counts); preserved specimens (sizes); the cells drawn are ours'),
            how: tr('Counted in a dish: about 38 outer cells on day 5, 40 on day 6 and 81 on day 7. A cut through the middle of a ball of that many cells meets about {n} of them now: that is the number drawn. In a fixed specimen of about 4 and a half days (8663), 99 of 107 cells were outer: 69 round the cavity, 30 over the inner cells, the wall 8 to 18 micrometers thick. The shape of the cells and of their nuclei is ours.', { n: fmtNum(WG.cnt.te) }),
            source: 'corpus note 38 §10; corpus note 18 §2d, §3 stage 3; corpus note 13 §3',
          });
          fc.push({
            id: 'icm', label: tr('The inner cells'), ...SH,
            shape: { type: 'circle', x: SX + WG.center[0], y: SY + WG.center[1], r: WG.rI + 6 },
            what: tr('A knot of cells at one end, against the wall: the inner cell mass. Part of it makes the whole body; the rest makes the sacs round it. From about day 6 the cells sort into an upper layer (epiblast) and a lower layer (hypoblast), which faces the cavity.'),
            setting: tr('human embryos in a dish (counts); preserved specimens; the drawing of the cells is ours'),
            how: tr('Counted in a dish: about 20 inner cells on day 5, 42 on day 6 and 46 on day 7; a cut meets about {n} of them now. Two preserved specimens give far fewer (5 of 58, and 8 of 107): the two ways of counting differ by a factor of about four and are not reconciled; the dish figure is the one drawn. The knot is about a third of the width of the ball (36 to 40 micrometers in one specimen). Which cells are the lower layer is ours.', { n: fmtNum(WG.cnt.icm) }),
            source: 'corpus note 38 §10; corpus note 18 §3 stage 3; corpus note 20 §6c',
          });
          fc.push({
            id: 'blastocoel', label: tr('The cavity of the ball'), ...SH,
            shape: { type: 'poly', pts: wl(WG.inner) },
            what: tr('The fluid-filled hollow inside the ball, the blastocoel. It swells once the shell is left, and stretches the outer cells thin. The child floats in the fluid of the womb and is itself a small drop of fluid held by one layer of cells.'),
            setting: tr('preserved specimens and a dish; the sizes between them are ours'),
            how: tr('In one fixed specimen the cavity was 54 by 56 by 71 micrometers in a ball of 153 by 115 (fresh). A ball of 230 by 190 micrometers has been described fresh too. Between these and the 7-day specimens (0.3 to 0.45 millimeters long) nothing is measured; the 0.2 millimeters at day 6.5 is our middle. In a dish the cavity stays round while the child sticks to its bed and sinks in at about day 8. The 7-day specimens\' cavities are flat, partly from handling.'),
            source: 'corpus note 18 §2d, §3 stage 3; corpus note 20 §7b; corpus note 29 §9',
          });
          if (D >= 6.45) {
            const bp = WG.P[Math.round(WG.N * 0.25)];
            fc.push({
              id: 'contact', label: D < 6.75 ? tr('The first touch') : tr('The mass without cell borders'), ...SH,
              shape: { type: 'circle', x: SX + bp[0], y: SY + bp[1] - 16, r: 70 },
              what: tr('The end with the inner cells meets the lining first. The child lies on the surface cells and flattens on them. Where it touches, its outer layer runs together into one mass without cell borders, the syncytium, which is the part that will enter the lining.'),
              setting: tr('human embryos in a dish; preserved specimens from 7 days; in a woman nobody has seen it'),
              how: tr('In a dish 5 of 7 embryos whose position could be told attached with the end over the inner cells. Of 46 embryos in a dish, 37 broke through a layer of cells (days 6 to 8); the borderless mass was in all 37, and in the 7 breaches where the first cells could be told, it was the first through. In the mouse it is the other end that attaches. The two 7-day specimens are already partly in the surface, with the surface cells worn away under them. The touch itself, how long it lasts, and how the child comes to bring the end with the inner cells down, are not known for a woman; they are drawn from imagination.'),
              source: 'corpus note 38 §6, §12; corpus note 20 §7b; corpus note 18 §3 stage 5a',
            });
          }
        }

        const late = []; // cards that lie over the lining's own (a hold picks the last card that fits)
        if (!free && G) {
          const outerP = ell(ox, oy, S.a, S.b, 36), midP = ell(ox, oy + G.cyc, G.midA, G.midB, 36), cavP = ell(ox, oy + G.cyc, G.ac, G.bc, 36);
          const innerBand = ell(ox + 0, oy + (G.cyc * 0.55), lerp(G.midA, S.a, 0.45), lerp(G.midB, S.b, 0.45), 36);
          // every card of the picture of the implanted child ends with the same words on what the picture is
          const HOW = tr(' These sizes and shapes come from preserved specimens, which are fixed and shrink; no living measurement of this exists. The picture is drawn after written descriptions of preserved specimens, not traced; between the days that have a specimen it interpolates, and that is ours. It shows the parts filled out and open, as they would be in life.');
          out.push({
            id: 'syncytium', label: tr('The outer layer (syncytium)'), ...SPEC,
            shape: ringPoly(outerP, midP),
            what: D < 8.4
              ? tr(`The child's outer layer where it meets the wall: one dark mass of cytoplasm with many nuclei and no cell boundaries. It is thick at the end that lies in the wall and as thin as one flat cell at the other end, which still faces the cavity. It eats its way in between the wall's cells and spreads into the stroma in rounded lobes.`)
              : D < 11
                ? tr(`The child's outer layer: one mass of cytoplasm with many nuclei and no cell boundaries. It is the part that meets the mother. It grows fast, its edge is lobed, and from 9 days it has spaces in it.`)
                : tr(`The child's outer layer is now spongy, with spaces that run together, and makes about three quarters of the child's shell. At the end away from the wall it stays thin.`),
            setting: tr('preserved specimens; the way it enters, in a dish and in a rhesus monkey'),
            how: tr(`From the first specimens, 7 days old: dark and thick at the center of the end in the wall (86 to 90 micrometers at most), thin and unchanged (3 to 6 micrometers) at the other end; "invasive, ingestive, and digestive," lobed where it eats into the stroma, with rare round vacuoles that hold no blood. It works between the surface cells and destroys little. The whole trophoblast is 0.012 to 0.28 millimeter thick at 12 days and 0.07 to 0.49 at 13. Where its edge runs and how many nuclei it shows are drawn from imagination.`) + HOW,
            source: 'corpus note 18 §2d, §3 stage 5, 6; corpus note 38 §6',
          });
          if (D >= 8.95) {
            out.push({
              id: 'spaces', label: tr('The spaces in the outer layer'), ...SPEC,
              shape: ringPoly(innerBand, midP),
              what: D < 10.6
                ? tr(`Spaces open inside the child's own outer layer, the lacunae. At 9 days most have run together and meet the mother's small vessels at several points. Very little blood gets in, mostly plasma, a pale fluid.`)
                : tr(`The spaces now carry some of her blood: in the preserved specimens it shows as a broken red ring about a millimeter across at 11 to 12 days. At 11 days the spaces and the clot over the entry join. It is still not the flow of the placenta.`),
              setting: tr('preserved specimens; nobody has seen it living'),
              how: tr(`Before 9 days there are no spaces: at 7 days only rare round vacuoles without blood, and red cells in irregular channels where her small vessels run through the mass. At 9 days (three specimens): "relatively little maternal blood, and that mostly plasma," "an ooze." One textbook says the spaces are blood-filled at day 9; that is overstated. At 11 to 12 days a red ring about 1 millimeter across was seen on the whole specimens. The spaces are made by the child, inside its own tissue: in a dish they form with no maternal vessel at all. Her blood flows freely among the villi only from about weeks 10 to 12 counted from the last period. How many spaces there are, and where, is not given: the drawn ones are ours.`) + HOW,
              source: 'corpus note 18 §4.3, §5; corpus note 20 §6c, §7c; corpus note 31 §11',
            });
          }
          out.push({
            id: 'cytotrophoblast', label: tr('The cell layer under the outer layer'), ...SPEC,
            shape: ringPoly(midP, cavP),
            what: D < 9
              ? tr(`A single layer of the child's own cells, with clear boundaries, lies just inside the many-nucleus layer, nearest the disc. The cells are large, and many are dividing. They feed the outer layer with new cells.`)
              : D < 12.6
                ? tr(`The single layer of the child's own cells under the outer layer. From 9 days clumps of it push out into the outer layer, the first sign of the villi; from 11 days they have cores of loose cells.`)
                : tr(`The single layer of the child's own cells under the outer layer, the cytotrophoblast. Its clumps have grown into columns, and at 13 days the first villi stand on it.`),
            setting: tr('preserved specimens (and a dish at day 12)'),
            how: tr(`At 7 days: large, many-sided cells with clear boundaries, nearer the disc than the many-nucleus mass. At 9 days an irregular inner rim with small clumps that project into the mass (8004). At 11 to 12 days the clumps have "mesoblastic crests" (7700), and the columns are first described at 12 days in a dish. The number of clumps and their places are ours.`) + HOW,
            source: 'corpus note 18 §3 stage 5, 6; corpus note 20 §7c',
          });
          out.push({
            id: 'cavity', label: D < 12.2 ? tr('The cavity inside') : tr('The chorionic cavity'), ...SPEC,
            shape: { type: 'poly', pts: ell(ox, oy + G.cyc, G.ac * 0.92, G.bc * 0.9, 28) },
            what: D < 8.4 ? tr(`The hollow of the blastocyst, flat and collapsed at 7 and 8 days. Partly this is the handling of the specimens.`)
              : D < 12.2 ? tr(`The cavity inside the outer layer. It holds a loose tissue of strands and a few cells; the yolk sac and the disc lie in it.`)
              : tr(`The chorionic cavity, a large fluid-filled space inside the child's outer shell, now opening in the loose tissue. The disc with its two small bags lies in it.`),
            setting: tr('preserved specimens'),
            how: tr(`The cavity grows from about 0.2 millimeter at 7 days to about 0.8 at 13 days (long axis: 0.19 to 0.29 at 7, 0.4 to 0.58 at 12, 0.79 and 0.66 at 13). At 7 and 8 days it was collapsed and flat in the specimens; in 9-day ones it is "slightly flattened but undergoing distension," and "an enormous expansion" begins toward the end of the 11 to 12 days. The textbook name of the space changes as the loose tissue inside it opens: first the blastocyst cavity, then the chorionic cavity.`) + HOW,
            source: 'corpus note 18 §2d, §3 stage 5, 6; corpus note 31 §2a',
          });
          if (D >= 8) {
            const meshP = ell(ox, oy + G.cyc, G.ac * 0.98, G.bc * 0.98, 28), meshI = ell(ox, oy + G.cyc, G.ac * 0.74, G.bc * 0.72, 28);
            out.push({
              id: 'mesoblast', label: tr('The loose cells in the cavity'), ...SPEC,
              shape: ringPoly(meshP, meshI),
              what: D < 9
                ? tr(`A few loose cells lie in the cavity at 8 days, the first of the extraembryonic mesoderm.`)
                : D < 12
                  ? tr(`A loose meshwork of fine strands and a few star-shaped cells lies in the cavity round the first yolk sac: the extraembryonic mesoderm, tissue of the child's surround. What it is, and where it comes from, is disputed.`)
                  : tr(`The loose tissue has thinned to filmy strands, and by 13 days to a lining on the inside of the shell and over the sacs. Spaces open in it from 11 days: the chorionic cavity forms.`),
              setting: tr('preserved specimens; dish at day 14 (cells over the yolk sac)'),
              how: tr(`A few cells in the cavity at 8 days, a meshwork by 9, "filmy trabeculae" at 12 days, a lining that reaches into the villi at 13. Who says what: Hertig and Rock, that it splits off in place from the child's outer cells; Hill, Florian and Luckett, that it comes from the edge of the disc; Luckett adds that in these days "most of the extraembryonic tissue is endoderm," the old "magma" perhaps a leftover of the first yolk sac. Dish embryos do not settle it. Only a few cells and strands are drawn, fewer than a section would show, because the nature of the tissue is open.`) + HOW,
              source: 'corpus note 18 §3 stage 5 (disputed), §2d; corpus note 31 §2b; corpus note 20 §7c',
            });
          }
          if (G.yw > 8) {
            out.push({
              id: 'yolk', label: D < 12.2 ? tr('The first yolk sac') : D < 12.6 ? tr('The yolk sac changing') : tr('The second, smaller yolk sac'), ...SPEC,
              shape: { type: 'poly', pts: ell(ox, oy + G.yc, G.yw / 2 + 6, G.yh / 2 + 6, 24) },
              what: D < 12.2
                ? tr(`A bag lined by flat cells, hanging on the lower layer of the disc: the first, or primary, yolk sac. It is first seen at 9 days, very small, and grows to be the largest space inside the child at 12 days.`)
                : D < 12.6
                  ? tr(`Between 12 and 13 days the first yolk sac turns into the second. How is disputed: it blows up, it pinches off, it tears. Here it shrinks and leaves a few small vesicles behind.`)
                  : tr(`The second, or secondary, yolk sac: a much smaller bag under the disc. The first one has gone, leaving a few small vesicles in the cavity. At the end of this day its wall shows the first blood islands.`),
              setting: tr('preserved specimens; dish (the cavity at day 11)'),
              how: tr(`At 9 days 0.023 to 0.043 millimeter thick and 0.06 to 0.08 wide (8171, 8215; the picture draws it 0.03 by 0.07); at 11 days 0.12 to 0.17 by 0.25; at 12 days at its largest, 0.19 to 0.41 by 0.3 to 0.5; at 13 days a bag of 0.11 to 0.24 by 0.20 to 0.24 with remains of the first one as vesicles near the opposite wall (7801). Whether the 13-day bag has a double wall is disputed. The way the change happens is not known; the way drawn, a shrinking and three vesicles, is ours. In a dish the cavity lined by the lower layer's cells appears at about 11 days.`) + HOW,
              source: 'corpus note 18 §3 stage 5, 6, §2d; corpus note 31 §2a, §2b; corpus note 20 §6c; corpus note 55 A1',
            });
          }
          if (D >= 12.8) {
            out.push({
              id: 'bloodislands', label: tr('The first blood'), ...SPEC,
              shape: { type: 'poly', pts: ell(ox, oy + G.yc, G.yw / 2 + 12, G.yh / 2 + 12, 24) },
              what: tr(`The child's first blood is made outside its body, in the wall of the second yolk sac: small clumps of cells, blood islands. Vessels begin in the loose tissue of the shell and the stalk about the same time. Nothing of the body itself has blood yet.`),
              setting: tr('preserved specimens of 13 to 14 days; the books disagree on the day'),
              how: tr(`Blood islands on the yolk sac and vessels in the loose tissue of the shell were seen in two specimens of 13 and 13 to 14 days (Peters, 6734) and vessels in the villi of another (6900); angioblasts were described at the edge of the cavity already at 11 to 12 days. Books date the first blood at day 13, day 17 or "3 weeks." The three 13-day specimens named in this chapter are not described with islands, so the few drawn, at the very end of the day, are ours. No vessel is drawn in the stalk: its first vessel beginnings come by the end of the next stage.`) + HOW,
              source: 'corpus note 18 §3 stage 6, §4 item 9; corpus note 55 A1',
            });
          }
          const cy0 = G.botY(0);
          out.push({
            id: 'disc', label: tr('The disc inside'), ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - G.stack * 0.5, rx: G.dw / 2 + 10, ry: G.stack * 0.6 + 8 },
            what: tr(`The disc: the part that will become the body. It stays tiny, between 0.1 and 0.2 millimeters across, while the surround around it grows several times over. Most of the child at this time is not the body. It has two layers, the epiblast and the hypoblast, with the amniotic cleft beside it. It has no streak yet.`),
            setting: tr('preserved specimens (disc); dish and a preserved specimen (cell counts)'),
            how: tr(`Disc sizes from the preserved specimens (width, thickness): 7 days 0.09 to 0.13, 0.04; 8 days 0.05 to 0.09, 0.03; 9 days 0.08 to 0.13, 0.05; 11 days 0.14; 12 days 0.16 to 0.22, 0.045 to 0.08; 13 days 0.19 to 0.20, 0.055 to 0.07. The first streak is in one specimen of 13 to 13 and a half days (7801, 0.04 millimeter in a disc 0.25 across); the two specimens drawn at 13 days have none, and neither has the picture. Cell counts: about 20 of 58 cells are inner cells in a dish on day 5, but only 5 of 58 in a fixed specimen; in a dish the epiblast has about 20 cells at 7 to 8 days and about 328 at 11. The places inside the child are ours.`) + HOW,
            source: 'corpus note 18 §2d, §3 stage 5, 6, §6; corpus note 38 §10; corpus note 31 §2a; corpus note 20 §6c',
          });
          out.push({
            id: 'amnion', label: tr('The amniotic cavity'), ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - Math.max(G.am, 6) * 0.5, rx: Math.max(G.aw / 2, 18) + 4, ry: Math.max(G.am, 8) * 0.5 + 5 },
            what: tr(`A thin cleft between the disc and the wall of the outer layer, lined by flat cells: the beginning of the amniotic cavity, in which the child will float. At first a slit; by day 13 a flat bag as wide as the disc, and in some specimens it sends out a short pointed process toward the wall, the amniotic duct.`),
            setting: tr('preserved specimens; dish (it opens inside the upper layer)'),
            how: tr(`At 7 days 0.003 to 0.006 millimeter thick and 0.05 to 0.06 wide, in one specimen a cell layer with scarcely any cavity; at 8 days a cavity without lining cells; at 9 days smaller than the yolk sac and almost closed; at 12 days up to 0.14 to 0.22 wide and 0.0125 to 0.05 thick; at 13 days 0.05 to 0.07 thick and 0.18 to 0.23 wide. The amniotic duct is "inconstant and transitory": a thickening in one 13-day specimen (7801), a process in another (7034). The origin of the lining is disputed: from the outer cells (Hertig and Rock) or from the epiblast itself (Luckett, rhesus monkey; and in a dish, where a cavity opens inside the epiblast at 8 to 9 days).`) + HOW,
            source: 'corpus note 18 §2d, §3 stage 5 (disputed), 6; corpus note 20 §6c, §6e',
          });
          out.push({
            id: 'epiblast', label: tr('The upper layer, the epiblast'), ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - G.am - G.epi * 0.5, rx: G.dw / 2, ry: G.epi * 0.5 + 3 },
            what: tr(`The upper layer of the disc: a layer of tall cells. The whole body is made from it. In the dish about 20 cells at 7 to 8 days and about 328 at 11; the drawn section shows a row of them.`),
            setting: tr('preserved specimens (shape); dish (cell counts)'),
            how: tr(`In specimens the disc is lens-shaped; the cells are many-sided without a pattern in one specimen of 7 days and a tall layer in one of 8 days, and from 9 days a tall layer with vacuoles. In a dish, 20 cells of the upper layer and 50 of the lower at 7 to 8 days, 328 and up to 79 at 11 (the dish counts spread widely). The number of cells drawn across is ours.`) + HOW,
            source: 'corpus note 18 §2d, §3 stage 5; corpus note 20 §6c',
          });
          out.push({
            id: 'hypoblast', label: tr('The lower layer, the hypoblast'), ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy + cy0 - G.am - G.epi - G.hy * 0.5, rx: G.dw / 2 + 10, ry: G.hy * 0.5 + 4 },
            what: tr(`The lower layer of the disc: a thin layer of flat cells over the epiblast, facing the cavity and the yolk sac. It lines the yolk sac. In the dish it lies to one side of the epiblast first, then spreads under it.`),
            setting: tr('preserved specimens; dish'),
            how: tr(`In a dish the lower layer's cells (about 50) surround the upper cluster at 7 to 8 days and move to one side at 8 to 9 days; they line the first yolk-sac cavity at 11 days, which supports the view that the first yolk sac's lining comes from them, against Hertig and Rock. All of this is in embryos in a dish, with no mother's tissue around them. In the specimens the lower layer is a cap of small dark cells at 7 to 8 days, then a single layer of cuboidal cells.`) + HOW,
            source: 'corpus note 20 §6c, §6e; corpus note 18 §3 stage 5',
          });
          if (G.st > 0.2) {
            const um = G.u1 + G.ws / 2;
            out.push({
              id: 'stalk', label: D < 12.6 ? tr('A dense patch beside the disc') : tr('The connecting stalk'), ...SPEC,
              shape: { type: 'ellipse', x: ox + um, y: oy + G.wallY(um) - G.hgt / 2, rx: G.ws / 2 + 18, ry: Math.max(20, G.hgt * 0.6 + 12) },
              what: D < 12.6
                ? tr(`At 12 days one specimen has a dense patch of loose cells at one end of the disc, "perhaps indicating the beginning of axis formation." It is where the connecting stalk will be.`)
                : tr(`A bridge of loose cells joining the disc's amnion to the child's shell: the connecting stalk. It makes an acute angle with the disc, open toward the tail end. Later it carries the child's blood vessels and becomes the cord.`),
              setting: tr('preserved specimens (12 and 13 days); the picture of it is ours'),
              how: tr(`No specimen of 11 days has a stalk, and the Peters embryo of 13 days has none "yet present"; in the specimens that have its beginning (about 13 days) it makes an acute angle with the disc, open toward the tail end, and the first vessel beginnings come only by the end of the next stage. The 12-day specimen 8330 has the dense mesoblast on one side. Which side of the disc it lies on, how long it is and how far the disc hangs from the wall are drawn from imagination.`) + HOW,
              source: 'corpus note 18 §3 stage 5, 6, §2d; corpus note 31 §2',
            });
          }
          if (D >= 12.7) {
            out.push({
              id: 'villi', label: tr('The first villi'), ...SPEC,
              shape: { type: 'circle', x: ox, y: oy + G.cyc - G.bc - G.ct - G.tw * 0.3, r: Math.max(55, G.tw * 0.8) },
              what: tr(`The first villi: columns of the child's cell layer with a core of loose cells, pushing out through the outer layer into the spaces. In the picture they stand at the end away from the wall. They begin to branch almost at once, and later they cover the whole shell.`),
              setting: tr('preserved specimens; dish (the columns)'),
              how: tr(`Villi are a finding of 13 days: in one specimen (8672) they are at the end of the shell away from the wall, and one with 85 villi of 0.1 to 0.2 millimeter is of about 13 days. They arise by the outer layer folding in, not by sprouting. From 9 to 12 days only their beginnings are seen (clumps, then clumps with cores). In other specimens the shell is more developed at the sides and deep: the picture follows 8672. Their number and places are ours; the "all round" of the later weeks is not yet in these specimens.`) + HOW,
              source: 'corpus note 18 §3 stage 6, §2d; corpus note 31 §3d; corpus note 20 §7c',
            });
          }
          out.push({
            id: 'plug', label: D < 10.7 ? tr('The way in') : tr('The clot over the entry'), ...SPEC,
            shape: { type: 'ellipse', x: ox, y: oy - S.b - 6, rx: 80, ry: 24 },
            what: D < 10.7
              ? tr(`The gap in the lining's surface cells through which the child went in. At 7 days part of the child still faces the cavity; at 8 days it lies almost flush with the surface; at 9 days the gap is a small shallow sore, and the surface cells begin to repair it. Books draw a plug of fibrin here from day 9; no preserved specimen shows one before 11 days.`)
              : D < 12.7
                ? tr(`A clot over the entry, joined to the blood in the child's spaces (11 days). At 12 days the surface cells are growing in from the sides but have not closed it.`)
                : tr(`At 13 days a scab of clotted blood on the dome over the entry, and a little escaped blood beside it. The surface cells are still growing in.`),
            setting: tr('preserved specimens; the size and look of it are ours'),
            how: tr(`7 days: the surface cells are worn away and part of the child is "still exposed to the uterine cavity" (8020, 8225). 8 days: the surface is "inconspicuous, slightly raised" (8155). 9 days: "imperfectly covered by epithelium," a small shallow ulcer (8171). 11 days: a clot (coagulum) from the surface defect joins the blood of the spaces (7699). 12 days: a clot over a defect "not completely healed" (7950, 8558). 13 days: a scab and a little escaped blood on one side (7801). Textbooks put a fibrin plug at day 9 or 10. Its size is not given.`) + HOW,
            source: 'corpus note 18 §3 stage 5, 6, §2d; corpus note 13 §2',
          });
          if (D >= 7.8) {
            out.push({
              id: 'sinus', label: tr('A swollen vessel of the lining'), standing: 'invented',
              shape: { type: 'circle', x: ox, y: oy + 12 + S.b + 55 + 20 * smoothstep(9, 12, D), r: 46 },
              what: tr(`The small vessels of the lining near the child swell. At 7 and 8 days they are nearly empty. By 9 days some of them open into the spaces in the child's outer layer; what flows in is mostly plasma. At 11 to 12 days they have grown and carry blood.`),
              setting: tr('preserved specimens; the picture of the vessel is ours'),
              how: tr(`At 7 to 8 days capillaries are dilated but nearly empty and "the endometrium itself is adequate for the nourishment of the conceptus"; at 9 days spaces are in continuity at several points with dilated sinusoids, with few blood cells ("an ooze"); at 11 to 12 days the sinusoids dilate and grow and join the spaces by new branches. Place and shape here are drawn from imagination.`),
              source: 'corpus note 18 §3 stage 5, §4.3',
            });
          }
          if (D >= 11.6) {
            const gl = []; const gk0 = Math.floor((SX + S.cx - S.a - 300) / GLAND_STEP), gk1 = Math.ceil((SX + S.cx + S.a + 300) / GLAND_STEP);
            for (let kk = gk0; kk <= gk1; kk++) gl.push({ x: kk * GLAND_STEP + (hash(kk, 1) - 0.5) * 60 - SX, ph: hash(kk, 3) * 6 });
            const pk = glandPick(gl, S.cx, S.a);
            if (pk) {
              const yb = S.cy + S.b * Math.sqrt(Math.max(0.02, 1 - Math.pow(Math.min(0.98, (pk.x - S.cx) / S.a), 2)));
              const gxp = (y) => pk.x + Math.sin((y + SY) / 190 + pk.ph) * 26;
              late.push({
                id: 'sitegland', label: D < 12.7 ? tr('A gland the child has met') : tr('A gland full of blood'), ...SPEC,
                shape: { type: 'poly', pts: [[SX + gxp(yb) - 40, SY + yb - 6], [SX + gxp(yb + 300) - 40, SY + yb + 294], [SX + gxp(yb + 300) + 40, SY + yb + 294], [SX + gxp(yb) + 40, SY + yb - 6]] },
                what: D < 12.7
                  ? tr(`At 12 days the child's outer layer has closed round one of the lining's glands. What the gland holds, its secretion, can reach the child's spaces: the first exchange with the mother besides her plasma.`)
                  : tr(`At 13 days a gland at the base of the child is full of blood that has leaked from the child's spaces into it.`),
                setting: tr('preserved specimens (12 and 13 days); that the secretion enters is a reading, not seen'),
                how: tr(`At 12 days "syncytium surrounding a gland" (8558); at 13 days a blood-filled gland at the base of the ovum, a leak from the spaces (8360, 7801); increased flow ruptures the thin trophoblast at the far end and blood leaks into eroded glands. That the glands' secretion feeds the child at this time is the reading of reviews and of the lining's own studies; no specimen shows it entering. Which gland, and how many, is ours.`) + HOW,
                source: 'corpus note 18 §2d, §4.3; corpus note 38 §5',
              });
            }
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
            id: 'glands', label: tr('The glands of the lining'), standing: 'invented',
            shape: { type: 'poly', polys: gl },
            what: D >= 7
              ? tr('The lining\'s glands: straight, parallel tubes standing in the wall, opening into the cavity. At this time they are at their busiest and their secretions are part of what feeds the child before the placenta works. Near the child some of them are widened, as in the preserved specimens; at 13 days one is full of blood.')
              : tr('The lining\'s glands: straight, parallel tubes standing in the wall, opening into the cavity. At this time they are at their busiest and their secretions are part of what feeds the child before the placenta works.'),
            setting: tr('women, three-dimensional studies of the lining (30 to 50 years); the spacing and the drawing are ours'),
            how: tr('The upper layer, which is shed each month, has straight tubes that run side by side without branching; near the base they run sideways in a net that reaches the muscle. Gland secretions and the plasma that leaks from the vessels feed the child until about 10 to 13 weeks counted from the last period. How far apart the glands stand at the surface and how wide they are, nobody has given: both are drawn from imagination.'),
            source: 'corpus note 38 §2b, §5, §14',
          });
          if (!wide && v.span < 4000) out.push({
            id: 'epithelium', label: tr('The surface cells of the lining'), standing: 'invented',
            shape: { type: 'rect', x0: SX - 3500, x1: SX + 3500, y0: SY - 6, y1: SY + 40 },
            what: tr('The layer of tall cells that covers the lining. At this time their tops swell into small smooth domes. The child\'s outer layer works in between these cells rather than destroying them.'),
            setting: tr('women (the domes, in biopsies); human embryos in a dish and rhesus monkeys (the entry); the drawing is ours'),
            how: tr('The domes, 5 to 10 micrometers across, are seen on biopsies in the days of the window; whether they matter for the child\'s attaching is not agreed. Human embryos breached a layer of cultured cells (37 of 46, days 6 to 8), always first with the many-nucleus outer layer; in a rhesus monkey at 9 and a half days a column of it had passed between the surface cells, with shared junctions. The size, shape and number of the cells drawn are ours.'),
            source: 'corpus note 38 §2c, §6',
          });
        }
        // the spiral arteries
        if (wide || v.span > 2000) out.push({
          id: 'spiral', label: tr('The spiral arteries'), standing: 'invented',
          shape: { type: 'poly', polys: [SX - 2600, SX - 1250, SX + 1300, SX + 2700].map((x) => [[x - 90, SY + 560], [x + 90, SY + 560], [x + 90, SY + WALL - 350], [x - 90, SY + WALL - 350]]) },
          what: tr('The coiled arteries that carry the mother\'s blood up through the lining toward the surface. In these days they are not yet open to the child; they are plugged, and only a clear fluid filters through. Free flow comes at about weeks 10 to 12 counted from the last period.'),
          setting: tr('women (pregnancy time); the drawing here is ours'),
          how: tr('No source read gives how many spiral arteries there are, how wide, or how far apart in the lining before pregnancy; the number, place and coil drawn are from imagination. In early pregnancy, arterial connections are tortuous networks until about week 8, plugs loosen at about 10 weeks, and continuous flow among the villi is seen from about 11.7 weeks, all counted from the last period.'),
          source: 'corpus note 38 §2b, §5; corpus note 31 §3d',
        });

        // the dish film
        if (S.filmA > 0.3 && !wide) {
          out.push({
            id: 'film', label: tr('The shell, in the dish'), standing: 'specimen',
            shape: { type: 'circle', x: SX + S.dish.x, y: SY + S.dish.y, r: 100 },
            what: tr('The clear shell, filmed in a dish. The child pushes out through it and leaves it empty. It is the first part of its surround that it leaves behind.'),
            setting: tr('human embryos in a dish; not seen in a woman'),
            how: tr('In a dish, day 5 is still hatching and by day 6 the shell stands empty. One filmed hatching took 7 hours 25 minutes, through a crack after a slight collapse; hatching times from other films were noted in only 5 videos. In a woman, nobody has seen it: the nearest specimens are one of 4 and a half days with the shell already gone and the next, attached, at 7 days. Whether the shell opens, dissolves or stays is not known for the body.'),
            source: 'corpus note 20 §10; corpus note 29 §9; corpus note 18 §5',
          });
        }
        // the white patch
        if (S.patchA > 0.3 && !wide) {
          out.push({
            id: 'patch', label: tr('Days 5 to 7 in the womb (the lighter ground)'), standing: 'unseen',
            shape: { type: 'rect', x0: SX - 300, y0: SY - 490, x1: SX + 460, y1: SY - 8 },
            what: tr('A barely lighter ground, with no edge: our way of saying that nobody has seen what the child does in the womb on these days. It is not a part of the body or of the womb.'),
            setting: tr('nobody has seen this'),
            how: tr('Implantation has never been watched in a woman. The only human specimens are one at 4 and a half days (free, the shell gone) and the next at 7 days, already attached. What happens between is known from dishes and from animals only. The child here is drawn dotted from imagination.'),
            source: 'corpus note 26 §3a; corpus note 18 §5',
          });
        }

        out.push(...late);
        out.push(...fc); // the child's own parts before day 7 are on top of the lining's cards: a hold picks the last card that fits

        // the ledger
        const x0 = Math.max(62, e.width * 0.08), x1 = e.width - x0, y = e.regions.strip.y1 - 28;
        out.push({
          id: 'ledger', label: tr('Three ways this is known'), standing: 'woman', standingWords: tr('Three lines: a dish, preserved specimens, and a living woman'),
          shape: rectOf(x0 - 10, y - 100, x1 + 10, y - 14),
          what: tr('Three lines for the same days. In a dish, human embryos have been watched hatching and going in, to day 14. Preserved specimens, a few for most days, give the child\'s size and shape from day 7. From a woman only one trace is known: the child\'s hormone in her urine.'),
          setting: tr('a dish; preserved specimens; living women'),
          how: tr('In a woman nobody has seen hatching or implantation. A daily urine test in 189 women found the child\'s hormone first 6 to 12 days after ovulation (in the 141 pregnancies that lasted, 118 of them on days 8 to 10); it marks the going-in, not the touching. Preserved specimens exist for days 7, 8, 9, 11 and 12, none for day 10. The dish time runs about one to two days behind the specimens\' ages.'),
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
      // day, placed on the child's own geometry (childGeom: the cavity, the thick wall, the disc stack, the stalk). World units; the shell draws them.
      forces(e) {
        const id = SCENE.rungs[e.view.rungIndex]?.id, S = this.S(e), D = S.D;
        if (D < 7 || !(e.view.settled || e.reduced || e.still)) return [];
        const G = childGeom(D, S.a, S.b), ox = SX + S.cx, oy = SY + S.cy, X = (u, y) => [ox + u, oy + y];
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
          // A12: matter along the connecting stalk from the outer wall to the disc (only while the stalk is drawn: from 12.6)
          'force.A12': () => { if (D < 12.6) return []; const u1 = G.u1, ws = G.ws, um = u1 + ws / 2, ym = G.wallY(um) - G.hgt / 2; return [{ kind: 'FLOW', from: X(u1 + ws + 22, ym + 4), via: [X(um, ym)], to: X(u1 - 6, ym - 2) }]; },
        };
        return placeForces('c7', id, D, P);
      },

      describe(e) {
        const S = this.S(e), D = S.D, r = e.view.rungIndex;
        let s;
        if (D < 5.3) s = tr('A blastocyst in its thinning shell has arrived in the womb. On the left, in ink, a film from a dish; on white paper beside it, the same child in the womb, dotted: nobody has seen this. One layer of flat cells round a cavity, and a knot of inner cells at one end.');
        else if (D < 5.95) s = tr('Hatching. The shell has opened at one place, at the end with the inner cells, and the child squeezes out through the hole in a figure of eight. On the left, in ink, the film from a dish; on white paper the same in the womb: nobody has seen this.');
        else if (D < 6.45) s = tr('The child has left its shell, which stays behind empty. On white paper it lies free in the fluid as a ball of flat cells with a knot of inner cells at one end, swelling, and comes down to the wall. Nobody has seen this in a woman.');
        else if (D < 6.8) s = tr('The child touches the lining with the end that carries the inner cells, and begins to flatten on the surface cells. White paper: nobody has seen this in a woman; in a dish it has been watched.');
        else if (D < 7) s = tr('The child lies on the lining. Where it touches, its outer layer has run together into one mass without cell borders, which spreads round the child from the touching end. The cavity above and the knot of inner cells are still there.');
        else if (D < 7.4) s = tr('In pencil, from the preserved specimens of 7 days: the same child, lying at the surface of the lining and going in. Its outer layer is one dark mass without cell borders, thick where it lies in the wall and thin at the end still facing the cavity. The disc inside is a tiny flat plate with a slit over it, the beginning of the amniotic cavity.');
        else if (D < 9) s = tr('About 8 days. The child sinks into the lining until it lies almost flush with the surface; its outer layer, lobed and solid, works in between the wall\'s cells. The wall swells with fluid. Inside, the disc of two layers, a slit above it, a few loose cells. The disc is under a tenth of a millimeter across.');
        else if (D < 10.7) s = tr('About 9 days. The child lies inside the lining; the way in is a small gap in the surface. Spaces open in its outer layer and meet the mother\'s small vessels, taking in mostly plasma. Inside, the disc, the amniotic slit, a first very small yolk sac and a loose meshwork. No specimen exists for day 10.');
        else if (D < 12.6) s = tr('About 11 and 12 days. The child is a dome in the lining, under a millimeter across, nearly all of it outer layer, with a clot over the entry. Her blood shows in the spaces as a broken ring about a millimeter across. The first yolk sac is at its largest and the cavity opens in the loose tissue. The disc is 0.14 to 0.22 millimeters.');
        else s = tr('About day 13. A spongy outer shell with the first villi at the end away from the wall, round a large cavity. In the cavity the disc, over the amniotic cleft and under a small second yolk sac, is held by a short stalk; the first yolk sac has left a few small vesicles. The first blood islands appear on the sac. The disc is about 0.2 millimeters and has no streak. Here the lining lies below and the womb\'s cavity above; the next chapter draws the same child turned over, the amnion above the disc.');
        const ex = r === 0 ? tr(' You are far away: the lining is about ten millimeters across, and the child is a speck.') : r === 2 ? tr(' You are close to the surface, where the outer layer works in between the wall\'s cells.') : '';
        const sp = e.clock.id !== 'week' ? ' ' + tr('The clock is set to {label}: {sentence}', { label: midSentence(e.clock.label), sentence: midSentence(e.clock.sentence) }) : '';
        return s + ex + sp;
      },

      done() { return this.reached; },

      actions() {
        return [
          { id: 'earlier', label: tr('Earlier day'), disabled: this.D <= D0 + 0.01 },
          { id: 'later', label: tr('Later day'), disabled: this.D >= D1 - 0.01 },
          { id: 'place', label: tr('Try to choose the place') },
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
