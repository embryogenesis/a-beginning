// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 6 - Down the tube (days 1 to 5): cleavage, compaction, the cavity, arrival.
// Journey fact sheet, chapter 6 (lines 230-334); section 3 row 6 (line 1257); TIMELINE.md chapter table row 6
// (days 1-5, 0.15 mm, screen time 5 min).
//
// Form (kept from S7: "both real, in different places"): two pictures at once.
//   what was FILMED - the conceptus in a dish, drawn with drawConceptus (figures2.js), shell and cells in the `dish` hand
//   what the BODY did - a tube and the uterus, drawn from imagination (`invented`); the egg in it is `unseen` (white paper)
// One shared time strip in hours after the injection (ICSI), dish medians. The viewer moves through the days by hand
// (drag the strip, drag sideways, the arrow keys, or the two buttons) and sees the cells halve while the outline holds.
// The body half lets the egg be carried slowly along the tube on a path and a pace that are ours.
//
// FIGURES (locators: "note NN" = prenatal-psychology-corpus/notes/NN; "sheet" = the fact sheet named above)
//   Dish medians, hours after injection (hpi), human, in a dish (Gomez 2022, annotations as computed in note 20 s2b):
//     2 cells 27.0 (22.7-34.9, n 689); 4 cells 39.3 (33.5-49.8, n 649); 8 cells 56.8 (47.6-80.1, n 601);
//     morula, compaction complete 93.8 (80.6-110.3, n 560); cavity starts 101.7 (n 519); full blastocyst 110.3 (n 468);
//     expanded 113.3 (n 386)                                                   sheet line 249-253; note 20 s2b
//   Intervals: t2->t3 11.5 h, t3->t4 1.0 h, t4->t5 12.0 h, t4->t8 16.5 h, t8->morula 35.5 h (n 424-641)  sheet line 251
//   Odd counts: in the dish common, and their cells unequal (3: one large, two small; 5: three large, two small;
//     6: two large, four small; 7: one large, six small); four cells lie as a tetrahedron; fragments are common, under a
//     tenth of the volume of no consequence; the blastocyst collapses and refills in regular cycles (ESHRE atlas 2012,
//     MAG pp. 52, 59, 80; corpus note 66; fact.6.odd-cell-counts, fact.7.collapse-and-refill). Drawn so in figures-early.js.
//   Whole child stays the size of the egg: 0.135-0.18 mm with the shell (egg with zona; note 29 s6); about 0.155-0.158 mm
//     living at day 5, dish, donor eggs, 378 (note 29 s9; TEN24)             sheet line 267; fact.6.divides-without-growing
//   Preserved specimens (Hertig-Rock, hysterectomy; note 18 s2d): 8698, 2 cells, in the tube, 1.5-2.5 d after ovulation,
//     fresh 178.5 um, fixed 122 x 88, sectioned 111.6 x 75; 8904, 12 cells, in the uterine cavity, 3 d, fresh 172.8,
//     fixed 115.2; 8794, 58 cells (5 embryonic), uterine, about 4 d, fresh 230 x 190, sectioned 101 x 73; 8663, 107 cells,
//     uterine, 4.5 d, no shell, fresh 153 x 115 -> 91.6 x 83.3.   Used in cards only, never drawn or scaled as living sizes
//     (sheet line 1257: "never scale the four body specimens as living sizes").
//   Shrinkage on fixing: morula about 175 -> 120 um (31 %), "as much as 50 percent"        sheet line 268
//   Arrival in the uterus: "during the third or fourth day after ovulation, when probably 8-12 cells are present"
//     (O'Rahilly & Muller 1987); textbooks about 3 d (Moore) to about 4 d (Sadler, Webster)  sheet line 263; note 18 s3; note 13 s2
//   Tubal transport: "usually takes 3 to 4 days, whether or not fertilization occurs"; slow wide part about 72 h, narrow
//     part about 8 h (Carlson, textbook consensus)                                         sheet line 265; note 13 s4
//   Unfertilised egg: retained about 72 h in the wide part, in the uterus about 80 h after ovulation (abstract, CRO78) sheet 264; note 29 s11
//   Tube length 10-12 cm (textbook)                                                        sheet line 279; note 13 s4
//   Cilia: 16-19 Hz (video) or 5.3 +- 0.2 Hz (photometric), explants of tube, 2 + 2        sheet line 266; note 29 s11, s13
//   Cavity and cell mass: cavity opens within hours of compaction; inner cells at one pole, outer a thin wall   sheet line 237
//   Compression: about 110 h on about 5 min (x1,300) - the clocks here follow (sheet lines 274-277; 'mine')
// AGE: the strip counts hours after the injection (dish); the shell's age display divides by 24 and says "about"
//   (fertilisation and the injection are not the same moment; sheet age conventions: hpi). The arrival in the uterus is
//   stated in days after ovulation (PO) in the sources; the dish hours and the body days are never silently joined.
//
// DRAWING (detail added later): the dish picture is drawn by drawEarlyConceptus (figures-early.js; its header holds the
//   drawing sheet: shell with its measured proportion, perivitelline space, two polar bodies, nuclei, 1 to 16 cells in a
//   section, compaction, the cavity forming from small spaces, the blastocyst with outer cells, inner cell mass and a
//   thinning shell). A closer rung, 'inside the shell', shows the labels. The uterus in the body half has a lining of
//   straight glands (note 38 s2b). Counts 3 and 5-7 are now drawn too; the ones between the medians are interpolated.
//
// INVENTED: see `invented` below.

// Added from Grossinger 2000 via corpus note 41: story fact.6.named-after-a-mulberry (checked against the dish morula time and the size finding).

import { tr, fmtNum, midSentence } from '../i18n/i18n.js';
import { textWidth, wrapText } from '../draw/measure.js';
import { grab, put, clockFree, holdFor, holdKey, holdReset, latchReached, reachedBit, reachedFrom } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep } from '../draw/rng.js';
import { clamp, lerp } from '../draw/geom.js';
import { ZONA_R } from './figures.js';
import { drawEarlyConceptus, drawEarlyScaled, ZONA_IN } from './figures-early.js';
import { hardIdsForChapter } from '../data/hard.js';
import { placeForces } from '../draw/forces.js';

// ---- the days, in hours after injection (dish medians) ---------------------
const T_FROM = 20;
const T_TO = 120;
const T_START = 28; // where S7 left the two cells
const T_C2 = 27.0;
const T_C3 = 38.3; // 4 cells 39.3 minus the three-cell interval of 1.0 h
const T_C4 = 39.3;
const T_C5 = 51.3; // 4 cells + 12.0 h
const T_C8 = 56.8;
const T_MOR = 93.8;
const T_CAV0 = 101.7;
const T_BLAST = 110.3;
const T_EXP = 113.3;
const T_END = T_EXP; // the chapter's last picture: the expanded blastocyst

// ---- the body half: all of this is our pace and path ------------------------
const T_AMP = 72; // textbook: about 72 h in the wide part
const T_ARR = 80; // plus about 8 h in the narrow part (textbook); the uterus from here on
const T_SETTLE = 92; // the egg has come to rest in the uterus (invented)

let ENV = null; // the live env of the running scene
const PORTRAIT = () => !!ENV && ENV.width < ENV.height * 0.9;

// ---- layout ------------------------------------------------------------------
// 'stack': a landscape picture whose free area is nearly square (the voices' column at 1024 wide leaves about 450 px): the dish lies above the
// tube and the uterus instead of beside them, so that the whole fits at a larger scale. Chosen where it gains at least an eighth over the
// side-by-side layout (the row of the "Go on" box is counted in, so that the choice does not flip when it appears).
const STACK_X = [-230, 745], STACK_Y = [-690, 205]; // the stacked composition's extent, world units (dish above, uterus's far wall, its foot)
function wantsStack(env) {
  const f = env.free, g = env.regions && env.regions.goOn, h = f.h + (g ? Math.max(0, g.y1 - g.y0) : 0);
  const side = Math.min(h / 780, f.w / 1480), stack = Math.min(f.w / (STACK_X[1] - STACK_X[0] + 20), (h - 70) / (STACK_Y[1] - STACK_Y[0] + 20));
  return stack > side * 1.125;
}
function layout(env) {
  const portrait = env.width < env.height * 0.9;
  return { portrait, stack: !portrait && wantsStack(env) };
}
const OFF = 30; // centres the whole composition on the rung's origin
// a = along the picture's axis, c = across it
// on a phone the free area is short and wide (the age and size block lies over its top): the tube lies across, a little
// shorter and flatter, with the dish above it at the left
const P = (L, a, c) => (L.portrait ? [(a - 185) * 0.76, 150 + 0.7 * c] : [a + OFF + 50, c]);

// the tube (its shape is ours): centre line, half width
const A_OPEN = -250; // the open end
const A_AMP1 = 100; // end of the wide part
const A_END = 330; // where the tube meets the uterus
const A_REST = 470; // where the egg rests in the uterus
const smooth = (a, b, x) => smoothstep(a, b, x);
const cl = (a) => 50 * Math.sin((a - A_OPEN) / 130) * (1 - smooth(60, A_END, a));
const hw = (a) => lerp(78, 50, smooth(A_OPEN, A_AMP1, a)) * (1 - smooth(40, 170, a)) + lerp(50, 28, smooth(A_AMP1, A_END, a)) * smooth(40, 170, a);

// where the egg is, at dish hour T (invented path; the 72 h and 8 h are the textbook's)
function eggAt(T, life) {
  let a, c;
  if (T <= T_AMP) a = lerp(A_OPEN + 40, A_AMP1 + 10, clamp(T / T_AMP, 0, 1));
  else if (T <= T_ARR) a = lerp(A_AMP1 + 10, A_END, (T - T_AMP) / (T_ARR - T_AMP));
  else a = lerp(A_END, A_REST, smooth(0, 1, clamp((T - T_ARR) / (T_SETTLE - T_ARR), 0, 1)));
  if (a < A_END) c = cl(a);
  else c = 0;
  if (T > T_SETTLE) c += 7 * Math.sin(life * 0.3);
  return [a, c];
}

// the uterus: cavity outline (ours)
const UT = [[310, -24], [350, -90], [430, -140], [530, -158], [600, -108], [618, 0], [600, 108], [530, 158], [430, 140], [350, 90], [310, 24]];
const UTW = UT.map(([a, c]) => [a < 330 ? a + 6 : a + (a - 330) * 0.12, c + Math.sign(c) * 34]);

// lower case for the English sentence that quotes a clock; other languages keep the clock's words as written (their capitals are not a sentence start)
const lc = midSentence;

// the numbers drawEarlyConceptus is driven by, at dish hour T (counts 5-7 and 9-16 are interpolated between the medians)
function earlyParams(T) {
  if (T < T_C2) return { cells: 1 };
  if (T < T_C3) return { cells: 2 };
  if (T < T_C4) return { cells: 3 };
  if (T < T_C5) return { cells: 4 };
  if (T < T_C8) return { cells: 5 + Math.min(2, Math.floor(((T - T_C5) / (T_C8 - T_C5)) * 3)) };
  if (T < T_CAV0) {
    const u = clamp((T - T_C8) / (T_MOR - T_C8), 0, 1);
    return { cells: Math.round(8 + 8 * u), compact: smoothstep(T_MOR - 10, T_MOR, T) * 0.97 + (T >= T_MOR ? 0.03 : 0) };
  }
  return { cavity: clamp((T - T_CAV0) / (T_BLAST - T_CAV0), 0.02, 1), expand: smoothstep(T_BLAST, T_EXP + 6, T), collapse: collapseAt(T) };
}

// the blastocyst pulls in from the shell and fills again: regular in films (MAG p. 80, corpus note 66); no period is given,
// so when, how fast and how far are ours: one full collapse after the chapter's resting picture, then a smaller one
const pulse = (T, t0, k) => k * smoothstep(t0, t0 + 0.25, T) * (1 - smoothstep(t0 + 0.6, t0 + 3, T));
const collapseAt = (T) => pulse(T, 115.2, 1) + pulse(T, 118.6, 0.55);

// words under the dish picture, by hour
function dishWords(T) {
  if (T < T_C2) return tr('one cell: the egg');
  if (T < T_C3) return tr('2 cells');
  if (T < T_C4) return tr('3 cells, for about an hour');
  if (T < T_C5) return tr('4 cells');
  if (T < T_C8) return tr('five to eight cells');
  if (T < T_MOR) return tr('more than 8 cells, pressing together');
  if (T < T_CAV0) return tr('the morula');
  if (T < T_BLAST) return tr('a cavity opens');
  return tr('the blastocyst');
}

const SCENE = {
  id: 'c6',
  chapter: 6,
  title: tr('Down the tube'),
  blurb: tr('cleavage, compaction, the cavity, arrival in the uterus (days 1 to 5)'),
  built: true,
  stripRows: 1, // rows the shell keeps under the picture for this scene's time strip (DEVELOPMENT.md, "The regions")
  hint: tr('Move through the days by dragging sideways. Hold anything to ask how we know.'),
  thresholdText: tr('Next: the shell opens, and the child attaches to the wall of the uterus.'),

  clocks: [
    { id: 'days', label: tr('The days'), rate: 1320, sentence: tr('One second here is about twenty-two minutes there. The days pass in about four minutes; a division comes every half minute or so.') },
    { id: 'slow', label: tr('Slower'), rate: 330, sentence: tr('One second here is five and a half minutes there. A division takes a minute or two.') },
    { id: 'real', label: tr('As it happens'), rate: 1, sentence: tr('One second here is one second there. Five days take five days.') },
  ],
  defaultClock: 'days',

  rungs: [
    { id: 'both', label: tr('The dish and the tube'), x: 0, y: -30, span: 780, spanUm: null },
    { id: 'dish', label: tr('The cells in the dish'), x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
    { id: 'inside', label: tr('Inside the shell'), x: 0, y: 0, follow: 1, get span() { return PORTRAIT() ? 270 : 190; }, get spanUm() { return this.span; } },
    { id: 'tube', label: tr('The egg in the tube'), x: 0, y: 0, span: 300, follow: 1, spanUm: null },
  ],
  defaultRung: 3, // S7 ended on the tube's two cells; open there, then draw back to show both
  opening: { rung: 'both', at: 3 },

  factoids: [
    { id: 'fact.6.divides-without-growing', at: 40 },
    { id: 'fact.6.odd-cell-counts', at: 60 },
    { id: 'fact.6.does-not-steer', at: 80 },
    { id: 'fact.6.named-after-a-mulberry', at: 100 },
    { id: 'fact.6.fragments', at: 110 },
    { id: 'fact.all.first-two-weeks-unseen', at: 125 },
    { id: 'fact.6.cells-vary', at: 145 },
    { id: 'fact.6.arrival', at: 160 },
  ],

  hard: hardIdsForChapter(6),

  invented: [
    tr('the whole body half: the shape of the tube and the uterus, the walls, the little hairs and how they sway (the real beat is many times a second)'),
    tr("the egg's place in the tube hour by hour, its path and its pace; only the textbook totals (about 72 hours in the wide part, about 8 in the narrow part) and the arrival on the third or fourth day after ovulation are the sources'"),
    tr('how the egg is set against the dish hours: the sources count the body in days after ovulation and the dish in hours after the injection, which are not the same zero'),
    tr('the egg drawn far larger than it would be beside a tube of this size, and the tube drawn far shorter'),
    tr('the number of cells drawn at each moment and how they lie in the section (spread and cut into a mosaic; with an odd count, which cells are the large ones; four cells drawn as a pyramid seen from above); five, six and seven cells between the medians for five and eight; nine to sixteen cells between eight and the morula; the shapes of the cells, the nuclei and the polar bodies (their size and place)'),
    tr('the small pieces without a nucleus among the cells: how many, where and how big'),
    tr('when the blastocyst pulls in from its shell and fills again, how fast and how far: the films show it happening regularly but give no period'),
    tr('how compaction is drawn: round cells with gaps, pressing together over the last ten hours before the morula'),
    tr('the cavity forming from a few small spaces that run together, off to one side, with the inner cells pushed to the other; the size of the inner cell mass and of the cavity (taken from one preserved embryo of about four and a half days); how many cells are drawn in the outer wall (22) and the inner mass (8) in a section'),
    tr('living form: the preserved embryos are fixed (a morula of about 175 micrometers fresh was about 120 fixed; shrinkage up to 50 percent), so the drawing uses the living size from the dish and the fresh figures, a narrow space under the shell, and a full, expanded blastocyst; the preserved ones give only proportions (inner mass about two fifths of the width, cell counts)'),
    tr('how far the shell thins as the blastocyst expands, and the hair-fine lines in it'),
    tr('the drop in the dish, the colors, the light, and where “An earlier stage” and “The next stage” stop on the strip'),
    tr('the speeds of the clocks, and the moment the camera draws back'),
    tr('the egg in the tube and the uterus: the same staged cells drawn dotted and small, from imagination (nobody has seen it there), in a shell far larger than the tube would allow'),
    tr('the lining of the uterus in the body half: the glands drawn as short straight tubes at an even spacing'),
    tr('the faint gel round the egg in the first hours (a hint of the cloud the last scene ended with; how long it stays is not known)'),
  ],

  create(env) {
    ENV = env;
    return {
      e: env,
      T: T_START,
      life: 0,
      dragAt: -99,
      reached: false,

      update(dt, e) {
        this.life += dt;
        if (clockFree(this)) this.T = Math.min(T_TO, this.T + (dt * e.clock.rate) / 3600);
        latchReached(this, this.T >= T_END);
      },

      G(e) {
        const L = layout(e);
        const D = L.portrait ? [-125, -26] : L.stack ? [100, -490] : P(L, -480, 0);
        const [ea, ec] = eggAt(this.T, this.life);
        const m = P(L, ea, ec);
        return { L, T: this.T, dx: D[0], dy: D[1], mx: m[0], my: m[1], ea, ec };
      },

      // the first rung draws the dish and the tube and the uterus side by side: fitted to the free area (which leaves out the margin of the
      // voices) so that the dish's drop and the words under it do not run past its left edge. Where the usual framing already clears it
      // (the layer off, a roomy screen) nothing changes.
      updateRungs(e) {
        const r0 = SCENE.rungs[0], f = e.free;
        r0.x = 0; r0.y = -30; r0.span = 780;
        const L = layout(e);
        if (L.portrait) return;
        if (L.stack) { // the dish above, the tube and the uterus below; the foot keeps 70 px for the two closing lines
          const sh = Math.min(f.w, f.h), s = Math.min((f.w - 20) / (STACK_X[1] - STACK_X[0]), (f.h - 70) / (STACK_Y[1] - STACK_Y[0]));
          r0.x = (STACK_X[0] + STACK_X[1]) / 2; r0.y = (STACK_Y[0] + STACK_Y[1]) / 2 + 35 / s; r0.span = sh / s;
          return;
        }
        const sh = Math.min(f.w, f.h), s0 = sh / 780;
        const dx = P({ portrait: false }, -480, 0)[0], xr = Math.max(...UTW.map(([a]) => a)) + OFF + 50; // the dish's centre, the uterus's far wall
        const half = (s) => Math.max(190, 125 / s); // the drop, or the words under it (about 250 px wide), whichever is wider
        const pl = f.x0 - 16, pr = f.x1 - 4; // the left bound may use the gap the shell leaves between the margin and the free area
        if (f.cx + dx * s0 - half(s0) * s0 >= pl) return;
        let s = s0;
        for (let i = 0; i < 4; i++) s = Math.min(s0, (pr - pl) / (xr - dx + half(s)));
        r0.x = dx - half(s) - (pl - f.cx) / s; // the left edge of the dish's words at pl
        r0.span = sh / s;
      },

      focus() {
        const g = this.G(this.e);
        return this.e.view.rungIndex === 1 || this.e.view.rungIndex === 2 ? { x: g.dx, y: g.dy } : { x: g.mx, y: g.my };
      },

      // ---------------------------------------------------------- draw
      draw(g, e) {
        const h = e.hand, v = e.view, sc = v.scale;
        const G = this.G(e), { L, T } = G;
        const inv = (n) => n / Math.max(sc, 1e-3);
        const W = (sx, sy) => [v.x + (sx - v.cx) / sc, v.y + (sy - v.cy) / sc];
        // nothing of the picture (washes that run on at the close rungs, labels) is drawn into the margin of the layer of voices
        const vc = e.regions.voices;
        g.save();
        if (vc) {
          const [qx0, qy0] = W(vc.mode === 'col' ? vc.x1 : -1e4, vc.mode === 'col' ? -1e4 : -1e4), [qx1, qy1] = W(1e4, vc.mode === 'col' ? 1e4 : vc.y0);
          g.beginPath(); g.rect(qx0, qy0, qx1 - qx0, qy1 - qy0); g.clip();
        }
        this.drawBody(g, e, G, inv);
        if (!(G.L.portrait && e.view.rungIndex === 3)) this.drawDish(g, e, G, inv); // on a phone the tube rung keeps to the tube; the dish has its own rungs
        g.restore();
        this.drawStrip(g, e, G);

        const endA = smoothstep(T_END - 1.5, T_END, T);
        if (endA > 0.02 && !L.portrait && v.rungIndex !== 2) {
          const bt = e.free.y1 + 104; // the two lines stand at the foot of the picture, just above the shell's strip row
          const [x1, y1] = W(v.cx, bt - (L.portrait ? 168 : 128));
          const [x2, y2] = W(v.cx, bt - (L.portrait ? 146 : 106));
          h.label(tr('A blastocyst, still inside its shell.'), x1, y1, { key: 'end1', size: 15, align: 'center', alpha: endA });
          h.label(tr('In the dish, about five days. In a woman, in the uterus: nobody has seen it.'), x2, y2, { key: 'end2', size: 13, align: 'center', alpha: endA });
        }
      },

      drawBody(g, e, G, inv) {
        const h = e.hand, sc = e.view.scale;
        const { L, T } = G;
        const edge = (sg, a0, a1, step) => {
          const pts = [];
          for (let a = a0; a <= a1 + 0.1; a += step) pts.push(P(L, a, cl(a) + sg * hw(a)));
          return pts;
        };
        const ring = (a0, a1, step) => edge(-1, a0, a1, step).concat(edge(1, a0, a1, step).reverse());
        // the muscle wall, then the lumen
        const wallW = 38;
        const outer = [];
        for (let a = A_OPEN; a <= A_END; a += 22) outer.push(P(L, a, cl(a) - hw(a) - wallW));
        for (let a = A_END; a >= A_OPEN; a -= 22) outer.push(P(L, a, cl(a) + hw(a) + wallW));
        h.wash(outer, { key: 'tubewall', color: PALETTE.rose, washAlpha: 0.22, layers: 2, edge: false });
        h.wash(ring(A_OPEN, A_END, 22), { key: 'lumen', color: PALETTE.blush, washAlpha: 0.2, layers: 2, edge: false });
        h.stroke(edge(-1, A_OPEN, A_END, 22), { key: 'edgeU', standing: 'invented', alpha: 0.8, tag: false });
        h.stroke(edge(1, A_OPEN, A_END, 22), { key: 'edgeL', standing: 'invented', alpha: 0.8, tag: false });

        // the open end: a few soft fingers (ours)
        for (let i = 0; i < 7; i++) {
          const t = (i - 3) / 3;
          const c0 = cl(A_OPEN) + t * hw(A_OPEN) * 0.9;
          h.stroke([P(L, A_OPEN, c0), P(L, A_OPEN - 22, c0 + t * 20), P(L, A_OPEN - 44, c0 + t * 42)], { key: 'fing' + i, standing: 'invented', alpha: 0.7, tag: false, weight: 0.9 });
        }

        // the hairs that line the tube, drawn slowly swaying (ours; the real beat is many times a second)
        for (let a = A_OPEN + 20, i = 0; a < A_END - 10; a += 26, i++) {
          for (const sg of [-1, 1]) {
            const sway = 0.3 * Math.sin(this.life * 0.9 + a * 0.05 + (sg > 0 ? 1.7 : 0));
            const c0 = cl(a) + sg * hw(a);
            const len = 13;
            const dir = -sg;
            h.stroke([P(L, a, c0), P(L, a + len * Math.sin(sway) + 3, c0 + dir * len * Math.cos(sway))], { key: 'hair' + i + (sg > 0 ? 'l' : 'u'), standing: 'invented', alpha: 0.45, tag: false, weight: 0.7, smooth: false });
          }
        }

        // the uterus
        const utw = UTW.map(([a, c]) => P(L, a, c));
        h.wash(utw, { key: 'utwall', color: PALETTE.rose, washAlpha: 0.2, layers: 2, edge: false });
        const ut = UT.map(([a, c]) => P(L, a, c));
        h.wash(ut, { key: 'utcav', color: PALETTE.blush, washAlpha: 0.16, layers: 2, edge: false });
        h.contour(ut, { key: 'utedge', standing: 'invented', tag: false, alpha: 0.85 });
        // the lining: the glands as straight parallel tubes standing in the wall (note 38 s2b; their spacing and length are ours)
        for (let i = 0; i < UT.length; i++) {
          const A = UT[i], B = UT[(i + 1) % UT.length];
          if (A[0] < 335 && B[0] < 335) continue;
          const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
          const nxA = -(B[1] - A[1]) / len, nyA = (B[0] - A[0]) / len; // a normal
          const out = ((A[0] + B[0]) / 2 - 460) * nxA + ((A[1] + B[1]) / 2) * nyA > 0 ? 1 : -1; // pointing away from the cavity
          const m = Math.max(1, Math.round(len / 24));
          for (let j = 0; j < m; j++) {
            const t = (j + 0.5) / m;
            const pa = A[0] + (B[0] - A[0]) * t, pc = A[1] + (B[1] - A[1]) * t;
            const dx = nxA * out, dy = nyA * out;
            const wob = 3 * Math.sin(i * 1.7 + j * 2.3);
            h.stroke([P(L, pa, pc), P(L, pa + dx * 13 + wob * dy, pc + dy * 13 - wob * dx), P(L, pa + dx * 27, pc + dy * 27)], { key: 'gl' + i + '_' + j, standing: 'invented', alpha: 0.5, tag: false, weight: 0.7 });
          }
        }

        // the path the egg has come by, dotted (ours)
        const trail = [];
        const nT = 18;
        for (let i = 0; i <= nT; i++) {
          const tt = lerp(T_FROM, T, i / nT);
          const [a, c] = eggAt(tt, 0);
          trail.push(P(L, a, c));
        }
        if (T > T_FROM + 2) h.stroke(trail, { key: 'trail', standing: 'invented', alpha: 0.75, tag: false, weight: 1 });

        // the thin gel of the cloud that S7 ended with, left as a hint that fades in the first hours (ours)
        const gel = 1 - smoothstep(34, 70, G.T);
        if (gel > 0.02) {
          h.wash(h.blobPoints(G.mx, G.my, 64, 62, { key: 'cgel1', irregular: 0.1, n: 12 }), { key: 'cgelw1', color: PALETTE.apricot, washAlpha: 0.13 * gel, layers: 2, edge: false });
          h.wash(h.blobPoints(G.mx, G.my, 44, 42, { key: 'cgel2', irregular: 0.1, n: 12 }), { key: 'cgelw2', color: PALETTE.cream, washAlpha: 0.2 * gel, layers: 2, edge: false });
        }
        // the egg: white paper, an outline in a shell (nobody has seen it)
        // the same staged figure, small, drawn dotted (nobody has seen it in the body): cells, morula, blastocyst in its shell
        drawEarlyScaled(e, { x: G.mx, y: G.my, k: 0.3, key: 'be', standing: 'invented', tag: false, rot: 0.35, ...earlyParams(T) });

        // words
        // at the closer rungs the camera shows part of the body: a word whose place has run to the edge of the picture's area fades out there
        // (it would stand in the hint row, under the age block or beside the voices' column) instead of being drawn over them
        const f = e.free, v = e.view, ramp = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
        const fade = (x, y) => {
          if (v.rungIndex === 0) return 1;
          const sx = v.cx + (x - v.x) * sc, sy = v.cy + (y - v.y) * sc;
          return ramp(sy, f.y0 + 4, f.y0 + 30) * ramp(f.y1 - 4 - sy, 0, 26) * ramp(sx, f.x0 + 90, f.x0 + 150) * ramp(f.x1 - 90 - sx, 0, 50);
        };
        const lab = (lines, a, c, o = {}) => {
          lines.forEach((t, i) => {
            const [x0, y] = P(L, a, c), x = x0 + (o.dx ?? 0);
            const al = (o.alpha ?? 0.9) * fade(x, y);
            if (al < 0.02) return;
            h.label(t, x, y + (i ? inv(14) * i : 0), { key: 'lb' + (o.key ?? '') + i, size: o.size ?? 12, align: o.align ?? 'center', alpha: al, color: o.color });
          });
        };
        if (L.portrait) {
          // the two pairs of lines side by side under the tube: where a longer language makes them meet, the left one moves left (as far as
          // the free area allows), then the right one right (measured, in screen px)
          const wl = [tr('in the body, unseen:'), tr('the wide part, about 3 days')], nl = [tr('the narrow part:'), tr('about 8 hours')];
          const sx = (a, c) => v.cx + (P(L, a, c)[0] - v.x) * sc, ww = Math.max(...wl.map((t) => textWidth(t, 12))), nw = Math.max(...nl.map((t) => textWidth(t, 12)));
          const xw = sx(-90, 125), xn = sx(245, 100);
          let over = xw + ww / 2 - (xn - nw / 2), dw = 0, dn = 0;
          if (over < 1) over = 0; // (lines a px into each other's row stand on different heights: as they were in English)
          if (over > 0) { dw = Math.min(over, Math.max(0, xw - ww / 2 - (f.x0 + 4))); over -= dw; }
          if (over > 0) dn = Math.min(over, Math.max(0, f.x1 - 4 - (xn + nw / 2)));
          lab(wl, -90, 125, { key: 'w', dx: -dw / sc });
          lab(nl, 245, 100, { key: 'n', dx: dn / sc });
        } else {
          const [bx, by] = P(L, 80, -225);
          if (fade(bx, by) > 0.02) h.label(tr('in the body: nobody has seen this'), bx, by, { key: 'lab.body', size: 13, align: 'center', alpha: 0.9 * fade(bx, by) });
          // where the whole composition is fitted small (a narrow free area) the words over the dish and over the tube would meet: the second then starts at its place
          lab([tr('the wide part: about 3 days')], -75, -140, { key: 'w', align: 405 * sc < 130 ? 'left' : 'center' });
          lab([tr('the narrow part:'), tr('about 8 hours')], L.stack ? 262 : 215, L.stack ? -122 : -80, { key: 'n' }); // stacked and small, the egg would meet it at the narrows
          lab([tr('the uterus')], 470, 95, { key: 'u' });
        }
      },

      drawDish(g, e, G, inv) {
        const h = e.hand, sc = e.view.scale;
        const { L, T, dx, dy } = G;
        const dr = L.portrait ? 100 : 190;
        h.wash(h.blobPoints(dx, dy, dr, dr * 0.98, { key: 'drop', irregular: 0.05, n: 14 }), { key: 'dropw', color: PALETTE.mist, washAlpha: 0.2, layers: 2, edge: false });
        const near = e.view.rungIndex === 2; // 'inside'
        const labA = e.view.rungIndex === 0 || (L.portrait && !near) ? 0 : smoothstep(0.9, 1.3, sc);
        this.eo = drawEarlyConceptus(e, { x: dx, y: dy, key: 'dc', rot: 0.35, tag: L.portrait ? false : undefined, ...earlyParams(T), labels: { main: labA, fine: smoothstep(2.0, 2.4, sc) * labA, short: L.portrait } });
        if (L.portrait && near) return;
        // the words of the dish: a line that would run past the free area is broken by measure, and the line under it moves down
        const f = e.free, sxOf = (x) => e.view.cx + (x - e.view.x) * sc;
        const fit = (t, size, room) => (textWidth(t, size) > room ? wrapText(t, Math.max(80, room), size) : [t]);
        if (L.portrait) {
          const lx = dx + ZONA_R + inv(8), room = f.x1 - 4 - sxOf(lx);
          const top = fit(tr('what was filmed, in a dish'), 12, room), cells = fit(dishWords(T), 14, room);
          top.forEach((t, i) => h.label(t, lx, dy - inv(10) - inv(14) * (top.length - 1 - i), { key: 'lab.dish' + (i || ''), size: 12, align: 'left', alpha: 0.9 }));
          cells.forEach((t, i) => h.label(t, lx, dy + inv(8) + inv(16) * i, { key: 'lab.cells' + (i || ''), size: 14, align: 'left', alpha: 0.95 }));
          fit(tr('the shell stays the same size'), 11, room).forEach((t, i) => h.label(t, lx, dy + inv(24) + inv(16) * (cells.length - 1) + inv(13) * i, { key: 'lab.same' + (i || ''), size: 11, align: 'left', alpha: 0.7 }));
          return;
        }
        const room = 2 * Math.min(sxOf(dx) - f.x0, f.x1 - sxOf(dx)) + 8; // (+8: the English line stood a few px past the free area's edge, clear of the voices)
        h.label(tr('what was filmed'), dx, dy - ZONA_R - inv(18), { key: 'lab.dish', size: 13, align: 'center', alpha: 0.9 });
        const cells = fit(dishWords(T), 14, room);
        cells.forEach((t, i) => h.label(t, dx, dy + ZONA_R + inv(22) + inv(16) * i, { key: 'lab.cells' + (i || ''), size: 14, align: 'center', alpha: 0.95 }));
        if (e.view.rungIndex !== 2) h.label(tr('the shell stays the same size'), dx, dy + ZONA_R + inv(40) + inv(16) * (cells.length - 1), { key: 'lab.same', size: 11, align: 'center', alpha: 0.7 });
      },

      stripY(e) {
        return e.regions.strip.line;
      },

      drawStrip(g, e, G) {
        const L = G.L, T = G.T;
        const hrs = Math.round(T);
        const days = Math.round((T / 24) * 10) / 10;
        e.strip({
          key: 'days', from: T_FROM, to: T_TO, value: T, step: 1,
          x0: e.width * (L.portrait ? 0.08 : 0.1), x1: e.width * (L.portrait ? 0.92 : 0.9), y: this.stripY(e),
          ticks: [
            { at: T_C2, label: tr('2 cells'), up: false },
            { at: T_C4, label: tr('4 cells'), up: true },
            { at: T_C8, label: tr('8 cells'), up: false },
            { at: T_MOR, label: tr('morula'), up: true },
            { at: T_CAV0, label: tr('cavity'), up: false },
            { at: T_BLAST, label: tr('blastocyst'), up: true },
          ],
          unitLabel: tr('hours after the injection, in a dish'),
          readout: tr('hours after the injection, in a dish: {hrs}, about {days} days', { hrs, days: fmtNum(days) }),
          standing: 'dish', interactive: true,
          onChange: (x, phase) => {
            this.T = clamp(x, T_FROM, T_TO);
            holdFor(this, phase);
            latchReached(this, this.T >= T_END);
          },
        });
      },

      // ---------------------------------------------------------- hold-cards
      elements(e) {
        const G = this.G(e), { L, T } = G;
        const out = [];
        const poly = (pts) => ({ type: 'poly', pts });
        const tubePts = ring2(L);
        // the tube
        out.push({
          id: 'tube', label: tr('The tube'), standing: 'invented',
          shape: poly(tubePts),
          what: tr('The tube that carries the egg to the uterus. It carries it by the squeeze of its muscle and by the beating of the fine hairs that line it. The egg does not steer. An egg that was never joined by a sperm travels the same way in the same three to four days.'),
          setting: tr('textbook; its picture here is ours'),
          how: tr('Textbooks say the way "usually takes 3 to 4 days, whether or not fertilization occurs": about 72 hours in the wide part and about 8 in the narrow part. In a woman nobody has seen an egg or an embryo in the tube, so where it is, hour by hour, is drawn from imagination. The tube is 10 to 12 centimeters long in a woman (textbook); it is drawn far shorter here, and the egg far larger than it would be beside it, so that both can be seen.'),
          source: 'corpus note 13 §4, §5; corpus note 29 §7', // i18n-skip
        });
        out.push({
          id: 'hairs', label: tr('The fine hairs'), standing: 'invented',
          shape: { type: 'circle', x: P(L, -140, cl(-140) + hw(-140))[0], y: P(L, -140, cl(-140) + hw(-140))[1], r: 30 },
          what: tr('The tube is lined with fine hairs, cilia, that beat and move the fluid along. Here they sway slowly so that they can be seen.'),
          setting: tr('pieces of human tube kept alive in the laboratory (2 + 2 samples)'),
          how: tr('The beat has been filmed at 16 to 19 times a second, and measured by light at about 5.3 times a second: the two methods differ about threefold. How they carry an egg along in a living woman has not been seen. The swaying drawn here is far slower than the real beat and is ours.'),
          source: 'corpus note 29 §11, §13', // i18n-skip
        });
        // the uterus
        out.push({
          id: 'uterus', label: tr('The uterus'), standing: 'invented',
          shape: poly(UTW.map(([a, c]) => P(L, a, c))),
          what: tr('The uterus, where the embryo arrives on the third or fourth day after ovulation, with probably 8 to 12 cells. One embryo found there, about three days old, had 12 cells.'),
          setting: tr('preserved specimens and textbooks; the picture is ours'),
          how: tr('O\'Rahilly and Müller 1987: arrival "during the third or fourth day after ovulation, when probably 8-12 cells are present"; textbooks say about 3 days (Moore) to about 4 days (Sadler). The 12-cell specimen is one of four embryos of these days kept from women after hysterectomy; they were preserved, and preserving shrinks them. No one has watched an embryo cross into the uterus.'),
          source: 'corpus note 18 §2d, §3; corpus note 13 §2', // i18n-skip
        });
        // the egg in the body
        out.push({
          id: 'body-egg', label: tr('The egg in the body'), standing: 'unseen',
          shape: { type: 'circle', x: G.mx, y: G.my, r: 24 },
          what: T < T_ARR ? tr('The egg in its shell, being carried down the tube. Drawn dotted, with the cells of the dish picture: nobody has seen it.') : tr('The embryo in the uterus, in its shell. Drawn dotted, with the cells of the dish picture: nobody has seen it.'),
          setting: tr('nobody has seen this'),
          how: tr('No living embryo has been seen in a woman\'s tube. Its look, its place and its pace down the tube are not known. One preserved embryo of two cells was found in a tube, thought to be one and a half to two and a half days after ovulation (fresh 178.5 micrometers across; shrunk to 122 by 88 when preserved). Its shell is drawn with the dish picture\'s size; the cells inside are drawn dotted as they are in the dish picture, from imagination.'),
          source: 'corpus note 18 §2d; corpus note 20 §9', // i18n-skip
        });
        // the dish
        out.push({
          id: 'dish', label: tr('The dish'), standing: 'invented',
          shape: { type: 'circle', x: G.dx, y: G.dy, r: 190 },
          what: tr('The dish these days were filmed in: a drop of culture medium in an incubator. These are the only living pictures of the first days.'),
          setting: tr('laboratory films of human embryos (704 embryos; some were not used for treatment)'),
          how: tr('Time-lapse films of embryos after sperm were injected into eggs, made in a laboratory. Every hour on the strip belongs to an embryo in an incubator; none of the times has been seen in a woman\'s tube. The colors, the light and the drop are drawn from imagination.'),
          source: 'corpus note 20 §2b, §9', // i18n-skip
        });
        out.push({
          id: 'zona', label: tr('The shell (zona)'), standing: 'dish',
          shape: { type: 'ring', x: G.dx, y: G.dy, r0: ZONA_IN - 3, r1: ZONA_R + 4 },
          what: tr('The clear shell, a coat of sugary protein with fine fibers. The cells divide inside it and it stays whole: the whole child stays the size of the egg for the first five or six days, about 0.15 millimeters. Once the cavity swells, the shell is stretched thin.'),
          setting: tr('human eggs and embryos in a dish'),
          how: tr('Egg with its shell 135 to 180 micrometers across; the shell 19.5 micrometers thick on the mature egg (33 eggs), 15.2 on day 3 in one study (that thinning is contested). On living human eggs the shell is about 11 percent of the outer width, the middle of 66 outlines marked by hand on pictures of eggs during ripening and just after fertilization; the picture uses that proportion (16 micrometers on 149). At day 5 a living blastocyst is about 155 to 158 micrometers (378, donor eggs). Preserved embryos are smaller, 30 to 50 percent, because preserving shrinks them. How far the shell thins as the blastocyst swells, and its fibers, are drawn from imagination.'),
          source: 'corpus note 29 §6, §9, §11, §13; corpus note 18 §3; Letort et al. 2022, CC BY 4.0, doi 10.5281/zenodo.7152850 (proportion only)', // i18n-skip
        });
        const eo = this.eo;
        if (eo && eo.polar && eo.polar.length) {
          out.push({
            id: 'polar', label: tr('The polar bodies'), standing: 'dish',
            shape: { type: 'circle', x: eo.polar[0][0] * 0.5 + eo.polar[1][0] * 0.5, y: eo.polar[0][1] * 0.5 + eo.polar[1][1] * 0.5, r: 11 },
            what: tr('Two tiny cells that lie in the space between the cells and the shell. They are what is left over from the egg\'s two last divisions, around fertilization, and they stay there through all these days.'),
            setting: tr('preserved embryos (specimens of about 1.5 to 2.5 days, 4 days and 5 days, each with two); drawn as in a dish film'),
            how: tr('The preserved two-cell embryo found in a tube, the one of four days and the one of five days all showed two polar bodies in the space under the shell. In fixed embryos the space under the shell is widened by the fixing; the living space is drawn narrow. Their size and exact place are drawn from imagination.'),
            source: 'corpus note 18 §2d, §3 stage 2', // i18n-skip
          });
        }
        out.push({
          id: 'cells', label: dishWords(T).replace(/^./, (c) => c.toUpperCase()), standing: 'dish',
          shape: { type: 'circle', x: G.dx, y: G.dy, r: ZONA_IN - 3 },
          what: cellsWhat(T),
          setting: T < T_BLAST ? tr('human embryos in a dish, medians; preserved embryos for the 2-cell and 12-cell pictures') : tr('human embryos in a dish, medians'),
          how: cellsHow(T),
          source: 'corpus note 20 §2b, §3b; corpus note 18 §2d, §3; corpus note 38 §10', // i18n-skip
        });
        if (T >= T_CAV0 && eo && eo.icm) {
          out.push({
            id: 'icm', label: tr('The inner cells'), standing: 'dish',
            shape: { type: 'circle', x: eo.icm.c[0], y: eo.icm.c[1], r: eo.icm.r + 8 },
            what: tr('The inner cells, gathered at one pole against the wall. They will make the body, and also the yolk sac. The outer cells will make the placenta and the membranes. By every count the outer cells and the cells that become the periphery outnumber the body\'s own from the start.'),
            setting: tr('human embryos in a dish (counts); two preserved embryos (the proportions)'),
            how: tr('Counted after labeling the two groups in dish embryos: on day 5 about 58 cells, 38 outer and 20 inner (181 embryos cultured); on day 6, 40 outer and 42 inner. In the two preserved embryos of about 4 and 4.5 days only 5 of 58 and 8 of 107 cells were inner cells; the two methods disagree by a factor of about 4 and are not reconciled. The width of the mass (about two fifths of the whole) comes from the 107-cell specimen; the eight cells drawn in the section are ours.'),
            source: 'corpus note 38 §10; corpus note 18 §2d, §3 stage 3', // i18n-skip
          });
          out.push({
            id: 'te', label: tr('The outer cells'), standing: 'dish',
            shape: { type: 'ring', x: G.dx, y: G.dy, r0: ZONA_IN - 16, r1: ZONA_IN + 1 },
            what: tr('The outer cells, a single thin wall of flat cells with long flat nuclei, thicker over the inner mass and thin elsewhere. Their fluid pumping fills the cavity. They become the child\'s surround: the placenta and the membranes.'),
            setting: tr('preserved embryos (cell counts and wall); human embryos in a dish (counts and timing)'),
            how: tr('In the 107-cell preserved embryo of about 4 and a half days, 99 cells were outer cells, 69 of them on the wall away from the inner mass and 30 over it; the wall was 8 to 18 micrometers thick and had a pebbly look. The count of 22 cells drawn in the section is ours.'),
            source: 'corpus note 18 §2d, §3 stage 3; corpus note 13 §2', // i18n-skip
          });
          out.push({
            id: 'cavity', label: T < T_BLAST ? tr('The cavity, forming') : tr('The cavity'), standing: 'dish',
            shape: { type: 'circle', x: eo.cavity.c[0], y: eo.cavity.c[1], r: eo.cavity.r },
            what: T < T_BLAST ? tr('The cavity is opening. It starts as a few small fluid spaces among the cells that run together into one, off to one side.') : tr('The cavity, full of fluid. It swells, stretches the shell thin, and later the child pushes out through it.'),
            setting: tr('human embryos in a dish (times); preserved embryos (the first cavity); the way it forms is drawn from imagination'),
            how: tr('Dish medians: the cavity starts at 101.7 hours (519 embryos), full at 110.3 (468), expanded at 113.3 (386). The first cavity seen under the microscope comes from "coalescing spaces" at about 32 cells; the 58-cell preserved embryo had it just forming, off to one side. The small spaces drawn, and their number, are ours.'),
            source: 'corpus note 20 §2b; corpus note 18 §3 stage 3; corpus note 38 §9', // i18n-skip
          });
        }
        out.push({
          id: 'clock', label: tr('The days'), standing: 'dish',
          shape: stripRect(e, L, this),
          what: tr('The days, in hours after the injection, with the medians at which each stage was reached in the dish: two cells, four, eight, the morula, the cavity, the blastocyst. Drag along it, or press the arrow keys.'),
          setting: tr('human embryos in a dish (Gomez 2022 films; 424 to 689 embryos per stage)'),
          how: tr('Medians of time-lapse films: 2 cells at 27.0 hours, 4 cells at 39.3, 8 cells at 56.8, morula (cells pressed together) at 93.8, the cavity beginning at 101.7, full at 110.3, expanded at 113.3. Each has a wide spread, up to 30 to 40 hours at the blastocyst. These are hours of an embryo in an incubator; in the body none of them has been seen. Fixed specimens suggest cleavage there is "not much faster than one division per day."'),
          source: 'corpus note 20 §2b, §8, §9; corpus note 18 §3', // i18n-skip
        });
        return out;
      },

      state() { return { ...grab(this, ['T']), r: reachedBit(this) }; },
      restore(s) { put(this, s, { T: [T_FROM, T_TO] }); holdReset(this); this.reached = reachedFrom(s, this.T >= T_END); },

      // The layer of forces (experimental; DEVELOPMENT.md, "The layer of forces"): the arrows of src/data/forces.js that belong to the dish rungs and to the
      // hour, placed on the cells the figure has just drawn (this.eo: centres and radii). World units; the shell draws them.
      forces(e) {
        const id = ['both', 'dish', 'inside', 'tube'][e.view.rungIndex], eo = this.eo;
        if (!eo || !(e.view.settled || e.reduced || e.still) || (id !== 'dish' && id !== 'inside')) return [];
        const T = this.T, c1 = eo.cells[0], c2 = eo.cells[1];
        const P = {
          // A01: the circuit of the one cell: from its outer skin toward the nucleus, and back (two flows)
          'force.A01': () => {
            if (!c1 || eo.cells.length !== 1) return [];
            const [x, y] = c1.c, r = c1.r;
            return [
              { kind: 'FLOW', from: [x - 0.82 * r, y - 0.28 * r], via: [[x - 0.55 * r, y - 0.2 * r]], to: [x - 0.2 * r, y - 0.02 * r] },
              { kind: 'FLOW', from: [x + 0.2 * r, y + 0.04 * r], via: [[x + 0.5 * r, y + 0.22 * r]], to: [x + 0.82 * r, y + 0.3 * r] },
            ];
          },
          // A02 (no direction): a line along the outer skin of each early cell, over its upper side (he names the surface outgrowing the volume)
          'force.A02': () => eo.cells.slice(0, 2).map((c) => {
            const [x, y] = c.c, r = c.r * 1.03, pt = (d) => { const a = (d * Math.PI) / 180; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; };
            return { from: pt(-150), via: [pt(-125), pt(-100), pt(-75), pt(-50)], to: pt(-30) };
          }),
          // A03: the two cells press on each other (free arrowheads toward each other), matter along their shared skin (a flow)
          'force.A03': () => {
            if (!c1 || !c2 || eo.cells.length !== 2) return [];
            const m = [(c1.c[0] + c2.c[0]) / 2, (c1.c[1] + c2.c[1]) / 2], d = [c2.c[0] - c1.c[0], c2.c[1] - c1.c[1]], l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]];
            const at = (a, b) => [m[0] + u[0] * a * l + n[0] * b * l, m[1] + u[1] * a * l + n[1] * b * l];
            return [
              { kind: 'FP', from: at(-0.85, 0.62), to: at(-0.14, 0.62) },
              { kind: 'FP', from: at(0.85, 0.62), to: at(0.14, 0.62) },
              { kind: 'FP', from: at(-0.85, -0.62), to: at(-0.14, -0.62) },
              { kind: 'FP', from: at(0.85, -0.62), to: at(0.14, -0.62) },
              { kind: 'FLOW', from: at(0.0, 0.5), to: at(0.0, -0.5) },
            ];
          },
          // A04: fluid pressure of the cavity on the cells of the thin side, away from the inner cells (free arrowheads outward)
          'force.A04': () => {
            if (!eo.cavity || !eo.icm) return [];
            const [cx, cy] = eo.cavity.c, r = Math.max(eo.cavity.r, 17), base = Math.atan2(cy - eo.icm.c[1], cx - eo.icm.c[0]);
            return [-0.9, -0.3, 0.3, 0.9].map((da) => { const a = base + da; return { kind: 'FP', from: [cx + Math.cos(a) * r * 0.4, cy + Math.sin(a) * r * 0.4], to: [cx + Math.cos(a) * r * 1.35, cy + Math.sin(a) * r * 1.35] }; });
          },
        };
        return placeForces('c6', id, T, P);
      },

      describe(e) {
        const G = this.G(e), T = G.T, r = e.view.rungIndex;
        let s;
        if (T >= T_BLAST) s = tr('In the dish film the cells have made a blastocyst: a thin wall of cells round a clear cavity, the inner cells gathered at one pole, all inside the same shell.');
        else if (T >= T_CAV0) s = tr('In the dish film a clear cavity is opening among the pressed-together cells, still inside the same shell.');
        else if (T >= T_MOR) s = tr('In the dish film the cells have pressed together into a morula, their outlines melting into one another. The shell is the same size.');
        else if (T >= T_C8) s = tr('In the dish film there are eight cells and they begin to flatten against one another. The shell is the same size.');
        else if (T >= T_C4) s = tr('In the dish film there are four cells. Each is smaller than the egg was; the shell is the same size.');
        else s = tr('In the dish film there are two cells in the shell, each half the egg. The shell is the same size.');
        const b = T < T_AMP ? tr(' On the other side, in the body, an outline of an egg is carried slowly along the wide part of the tube; nobody has seen it.') : T < T_ARR ? tr(' The outline passes into the narrow part of the tube.') : tr(' The outline has come into the uterus; nobody has seen it.');
        const ex = r === 1 ? tr(' You are close to the dish; a scale bar shows 50 micrometers.') : r === 2 ? tr(' You are inside the shell, with the cells large enough to see their nuclei.') : r === 3 ? tr(' You are close to the egg in the tube.') : '';
        const sp = e.clock.rate > 1 && e.clock.id !== 'days' ? ' ' + tr('The clock is set to {label}: {sentence}', { label: lc(e.clock.label), sentence: lc(e.clock.sentence) }) : '';
        return s + b + ex + sp;
      },

      age(e) {
        return { days: this.T / 24, uncertain: true };
      },

      size() {
        return {
          wholeMm: [0.135, 0.18],
          wholeLabel: '0.135–0.18 mm',
          setting: tr('human eggs with their shell, and embryos, in a dish; the whole child stays about this size for days'),
          source: 'corpus note 29 §6, §9', // i18n-skip
          standing: 'dish',
          standingWords: tr('Measured in human cells in a dish'),
          how: tr('The egg with its shell measures 135 to 180 micrometers; a living blastocyst on day 5 about 155 to 158. Preserved embryos are 30 to 50 percent smaller.'),
        };
      },

      done() {
        return this.reached;
      },

      actions() {
        return [
          { id: 'earlier', label: tr('An earlier stage'), disabled: this.T <= T_FROM + 0.01 },
          { id: 'later', label: tr('The next stage'), disabled: this.T >= T_TO - 0.01 },
        ];
      },
      onAction(id) {
        const stops = [T_FROM, T_START, T_C4 + 0.4, T_C5 + 1, T_C8 + 0.5, T_MOR + 0.5, T_CAV0 + 1, T_BLAST + 0.5, T_END + 0.1, T_TO];
        const T = this.T;
        let to;
        if (id === 'later') to = stops.find((x) => x > T + 0.05) ?? T_TO;
        else to = [...stops].reverse().find((x) => x < T - 0.05) ?? T_FROM;
        this.T = to;
        holdKey(this);
        latchReached(this, this.T >= T_END);
      },

      onDrag(p) {
        holdFor(this, p.phase);
        if (p.phase === 'end') return;
        if (p.phase === 'start') return;
        const dpx = p.dx * p.scale;
        const perPx = (T_TO - T_FROM) / (0.8 * this.e.width);
        this.T = clamp(this.T + dpx * perPx, T_FROM, T_TO);
        latchReached(this, this.T >= T_END);
      },
    };
  },
};
export default SCENE;

// the tube as a polygon, for the hit test
function ring2(L) {
  const up = [], lo = [];
  for (let a = A_OPEN; a <= A_END; a += 30) { up.push(P(L, a, cl(a) - hw(a) - 20)); lo.push(P(L, a, cl(a) + hw(a) + 20)); }
  return up.concat(lo.reverse());
}

function stripRect(e, L, inst) {
  const v = e.view;
  const sy = inst.stripY(e);
  const ex0 = e.width * (L.portrait ? 0.08 : 0.1) - 12, ex1 = e.width * (L.portrait ? 0.92 : 0.9) + 12;
  const tl = [[ex0, sy - 40], [ex1, sy + 32]].map(([sx, sy2]) => [v.x + (sx - v.cx) / v.scale, v.y + (sy2 - v.cy) / v.scale]);
  return { type: 'rect', x0: tl[0][0], y0: tl[0][1], x1: tl[1][0], y1: tl[1][1] };
}

function cellsWhat(T) {
  if (T < T_C2) return tr('The egg, one cell, inside its shell, with the two polar bodies beside it.');
  if (T < T_C3) return tr('Two cells inside the shell, each half the egg. The division cut the egg in two without any growing. The preserved two-cell embryo found in a tube had two polar bodies and an upper cell a little smaller; drawn so.');
  if (T < T_C4) return tr('Three cells: one of the two has divided before the other, so one cell is large and two are small. In the films this lasts about an hour.');
  if (T < T_C5) return tr('Four cells, lying as a small pyramid in the shell: seen from above, three below and one on them. Each is smaller than the one before it: the whole stays the size of the egg.');
  if (T < T_C8) return tr('Five, six, seven cells, one division after another. The films give five cells and eight cells; the six and seven between are drawn evenly between them. With an odd count the cells are unequal: those not yet divided are larger. Small pieces without a nucleus often lie among the cells.');
  if (T < T_MOR) return tr('Eight cells and more. Near twelve the cells flatten against each other and their outlines melt away (compaction); one or more cells already lie inside. A preserved embryo of about three days, found in the uterus, had twelve cells: one large one in the middle and eleven smaller round it. The number of cells at each moment between the medians is drawn evenly; the arrangement is ours.');
  if (T < T_CAV0) return tr('The morula, a mulberry: the cells have pressed together into a ball with some cells inside. A cavity opens within hours of this and fills with fluid.');
  if (T < T_BLAST) return tr('The cavity is opening among the cells. The outer cells close into a thin wall, the inner cells are pushed to one side.');
  return tr('The blastocyst: a thin wall of outer cells, which will become the placenta, round a cavity, and the inner cells gathered at one pole, which will become the embryo. Both are inside the same shell, which is being stretched thin. In the films it pulls in from the shell now and then and fills again.');
}

function cellsHow(T) {
  if (T < T_C2) return tr('Human eggs injected with a sperm, filmed in a dish; the median time to two cells is 27.0 hours after the injection (22.7 to 34.9; 689 embryos).');
  if (T < T_C4) return tr('Dish medians: two cells at 27.0 hours (689 embryos), three cells about 11.5 hours later and lasting about an hour, four cells at 39.3 (33.5 to 49.8; 649 embryos). In the body, fixed specimens suggest cleavage is "not much faster than one division per day."');
  if (T < T_C8) return tr('Dish medians: four cells at 39.3 hours, five cells about 12 hours after that, eight at 56.8 hours (47.6 to 80.1; 601 embryos). Divisions are not neat doublings. In the body nobody knows the pace. An embryology atlas gives the sizes for odd counts (five: three large, two small; six: two large, four small; seven: one large, six small) and has four cells normally lying as a tetrahedron; fragments are very frequent, and under a tenth of the volume they make no difference. The cells are drawn rounded, with gaps; the number and arrangement in the section are ours.');
  if (T < T_MOR) return tr('Eight cells at a median of 56.8 hours; compaction is complete at 93.8 hours (80.6 to 110.3; 560 embryos), 35.5 hours later. In dish films compaction begins at the 12 to 14 cell stage and takes 6 to 10 hours. 3D films of living human embryos at 8 to 16 cells exist; they were made in a dish. The 12-cell preserved embryo (fresh 173 micrometers across, about 120 after fixing, about 3 days) was found in the uterine cavity; the picture shows the living, fresh size.');
  if (T < T_BLAST) return tr('Morula at 93.8 hours, cavity starting at 101.7 (519 embryos), full at 110.3 (468). The cavity forms from small spaces that run together; how it looks between those hours is ours.');
  return tr('Cells: on day 5 in a dish about 58, 38 outer and 20 inner; in the preserved embryos 58 (4 days) and 107 (4.5 days: 99 outer, 8 inner). Full blastocyst at 110.3 hours, expanded at 113.3 (386 embryos). Of blastocysts later frozen, 64 percent had formed on day 5 and 34 percent on day 6 (9,609 embryos). One film of a living human blastocyst in 3D exists, in a dish.');
}
