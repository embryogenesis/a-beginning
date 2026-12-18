// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 0 - Before. The egg formed in the mother while she was a fetus in
// her own mother; the sperm ripening over about two months; the parents.
// Fact sheet "Chapter 0" (journey-fact-sheet-chapters-0-and-6-13.md l.126-229);
// TIMELINE.md "Three generations in one body"; facts fact.0.* in src/data.
//
// The drawing: ONE picture, nested, around a point that never moves. The egg stands at the centre of the picture for the whole chapter
// (the world's origin, at every rung); time changes what surrounds it. The line starts when the egg cells are formed: the mother's mother,
// in her womb the daughter from week 4 on, in the daughter the egg. The daughter is held there until her birth; then her mother moves aside
// and leaves the picture, and the daughter, out of her, is the new centre: she lies, sits, stands, grows and ages round the same unmoving
// point. The father comes in beside her once she is grown. Drawing sheet of the figures: figures-before.js.
// Five rungs, each the same drawing seen from nearer (the egg stays at the centre of every one):
//   0 the bodies         the whole body that holds the egg: the mother's mother with her womb, later the daughter growing; the father once she is grown.
//   1 the womb, the pelvis  the daughter in the womb; later the pelvis with womb, tubes and the ovary where the egg lies.
//   2 the ovary          the ovary as a night sky: each egg cell a point of light, very many before birth, fewer over the years as the
//                        counts fall, ONE staying lit at the centre (this egg); a small moon passes in each cycle after the first period.
//                        In the weeks before her birth the fetal ovary's own story plays here (germ cells arrive, multiply, stop, are wrapped).
//   3 the one egg        the egg itself, stopped in its first division and wrapped in one layer of cells.
//   4 the ten weeks      a sperm in the making, as a row of stages (a place of its own, as before).
// Two clocks (a clock's rate is applied to whatever the rung counts): decades for the egg, weeks for the sperm. At the egg's pace the
// sperm's ten weeks are over in a blink and the moon only pulses; at the weeks pace the moon passes once in about nineteen seconds.
//
// Figures and where they come from (setting: embryology textbooks; no
// measurement of a woman and no image of a fetal ovary is held):
//   germ cells first recognisable "before week 4" (to verify; not shown as a number)  MOMENTS fet.egg-cells (Larsen)
//   they move to the back wall of the body, weeks 4 to 6 after fertilisation          MOMENTS fet.egg-cells (Larsen)
//   they multiply "from only a few thousand to nearly 7 million", months 2 to 5        MOMENTS (Carlson ch.1); on screen only "millions"
//   peak at 5 months (Larsen, Sadler, Carlson) or the 6th (Moore)                      note 12 s2.7
//   first division of meiosis from 12 weeks, stopped and wrapped by 5 months            MOMENTS (Larsen)
//   arrest at once (Larsen) or in the early months after birth (Carlson)               MOMENTS; card only
//   eggs at birth 700,000-2 million (Larsen), 600,000-800,000 (Sadler), ~2 million
//     (Carlson, Moore), 200,000 per ovary (Singh); basis Baker 1970                   note 12 s2.7; cards only
//   eggs at puberty ~400,000 (Larsen, Webster), ~40,000 (Sadler, Carlson, Singh),
//     200,000-400,000 (Moore)                                                          note 12 s2.7; cards only
//   about 400 eggs released over a life (Carlson, Moore, Singh); under 500 (Sadler)    note 12 s2.7; on screen only "a few hundred"
//   waiting in the first division: twelve to fifty years                               MOMENTS (Carlson); note 12 s2.7  (as the textbook's range; the strip's marks use the medians of note 53)
//   sperm formation 74 days (Larsen, Sadler), 64 (Carlson after Clermont 1963),
//     64-74 (Singh), around 64 (Webster), about two months (Moore)                     note 12 s2 (strip 0..74, ticks 64 and 74)
//   about 300 million sperm a day (Sadler p.32)                                        note 12 s2
// Egg count along the years strip and the two ends of fertility (textbook locators; library = library/extracted/, line numbers of the .txt):
//   peak "nearly 7 million", months 2-5, "the maximum ... ever found"; atresia "until menopause"    Carlson anat/carlson-...txt l.397
//   peak about 7 million at 5 months; at birth 700,000 to 2 million; at puberty only about 400,000    Larsen anat/larsen-...-2021.txt l.1940
//   at birth 600,000 to 800,000; about 40,000 by the beginning of puberty; fewer than 500 ovulated;
//     some eggs dormant "for 40 years or more"                                                       Sadler morph/sadler.txt l.3475-3481
//   "Of the roughly 2 million primary oocytes ... at birth, only about 40,000 ... survive until
//     puberty ... approximately 400 (1 per menstrual cycle) are actually ovulated"                   Carlson l.471
//   "In premenopausal women, 50 years may have elapsed since these oocytes entered the meiotic
//     block in embryonic life"                                                                       Carlson l.10833
//   monthly cycles "until the onset of menopause at approximately 50 years of age"                   Larsen l.1662
//   "From puberty (11 to 13 years) until menopause (45 to 50 years)"                                 Sadler l.4890
//   puberty at 11 to 12 in girls today, ending with the first period (Menarche); menopause
//     "zwischen dem 48. und 52. Lebensjahr"                                                          Moore morph/moorede.txt l.517-518, l.1323-1324
//   Baker 1970 as the one stated basis of the at-birth counts (Carlson Fig. 1.3)                      note 12 s2.7
// The numbers on the line of years and the table (added; corpus note 53, womb-surround-corpus/notes/53-eggs-by-age-...md; its source ids, the note's section):
//   egg cells in both ovaries, birth / 13 / 25 / 30 / 35 / 40 / menopause: about 600,000 / 360,000 / 130,000 / 70,000 / 30,000 / 20,000 / under 2,000
//     = 2 x per ovary, rounded (ours, marked inferred in the note): 295,000 / 180,000 / 65,000 / 12 % of the peak (about 36,000) / 16,000 / 3 % of the peak
//     (about 9,000) / under 1,000; model fitted to 325 ovaries; 95 % prediction intervals per ovary 34,800-2,508,000 (birth), 21,300-1,512,000 (13),
//     7,700-546,000 (25), 1,900-135,000 (35); peak 300,000 per ovary at 18-22 weeks (35,000-2,534,000); menopause 49.6 (47.9-51.2; women 38.7-60.0)   WK = Wallace & Kelsey 2010, PLoS ONE 5(1) e8772; note 53 s2a, s7
//   textbook 7 million not found in any source read (Baker 1963 not read; Forabosco 2007: 680,000 at 34 weeks, abstract only)                     note 53 s2b, s9, s10, s11
//   eggs released: about 450 (American assumptions of the early 1990s), perhaps 160 (forager women); rough arithmetic, not a count                  EAT = Eaton et al. 1994, Q Rev Biol 69; note 53 s3
//   first period, medians: Germany 12.8 (KiGGS, Kahl 2007, summary only); USA 12.43 (NHANES III, Chumlea 2003, summary only); USA 11.9, mean 12.5,
//     women 15-44, 2013-2017 (NSFG, Martinez 2020, tables read); share by age 10 / 14: 0.10 / 0.90                                           note 53 s4 (KAH, CHU, MAR)
//   first cycles without release: ovulatory cycles 48 % at 10-14, 72 % at 20-24, 98 % at 30-39, 66 % over 50 (622 New Zealand women, summary only)   MET1 = Metcalf 1983; note 53 s4
//   menopause: USA median 51.4 (SWAN, Gold 2001, summary only); mean 48.8 over 36 studies (46 studies in 24 countries, study means 46-52;
//     Schoenaker 2014, tables read); model 49.6 (WK)                                                                                          note 53 s5 (GOL, SCH, WK)
//   age at last birth, six populations without birth control, 58,051 women: median about 40-41 (Eijkemans 2014, summary only)                    note 53 s5 (EIJ)
//   table, first column: Danish women planning a pregnancy, 2,820, pregnant within twelve cycles 78 / 83 / 87 / 72 % at 20-24 / 25-29 / 30-34 / 35-40  ROT = Rothman 2013, Fertil Steril 99; note 53 s6a
//   table, second column: Norway 2009-2013, 421,201 pregnancies, ending in miscarriage 11.3 / 9.8 / 10.8 / 16.7 / 32.2 / 53.6 % at 20-24 ... 45 and over  MAG = Magnus 2019, BMJ 364 l869; note 53 s6c
//   (rows as note 53 s8 proposes them, bins as the studies print them: 35-40 for ROT, 35-39 for MAG)
//   NOT given by any source read: the number of eggs at any age by a count of one woman (the model is a curve through different women), a count for ages 20, or a per-cycle chance from the early 20s to the 40s.
//   The line (position U, 0..1) has three stretches: the weeks before the daughter's birth, from week 4 after her own fertilisation
//   (the germ cells settle, weeks 4 to 6) to birth, drawn at week 38; the birth, a stretch in which no time passes and she comes out
//   of her mother; her years, 0 to 51. The weeks are drawn far wider than the years (ours). The ages on the line are her ages.
// Counting: the fetal weeks and months are counted from the fertilisation of the
// woman who was then a fetus (PF); chapter 0 gives no age to the child.
// Not shown as fact: that the egg carries its grandmother's experience, any
// pre-conception awareness, any count as a single number.

// Added from Grossinger 2000 via corpus note 41: stories fact.0.germ-cells-outside (checked: yolk-sac wall, corpus note 12 s2.7 / Larsen),
// fact.0.sperm-gave-away (textbook retelling, unchecked), fact.0.no-embryo-only-egg (lineage, his reading); the fetal-ovary card says where the
// germ cells first appear (the drawing of the yolk-sac wall is in c8, drawing A).

import { grab, put } from './state.js';
import { tr, trn, fmtNum } from '../i18n/i18n.js';
import { textWidth, wrapText, thinLabels } from '../draw/measure.js';
import { PALETTE } from '../draw/paper.js';
import { smoothstep, makeRng } from '../draw/rng.js';
import { drawSperm } from './figures.js';
import { tab, H0, W_START, W_BIRTH, WEEKS_YEAR, ASIDE, weekOf, growth, eggRadius, drawGrowing, drawChildSide, drawPregnant, pregnantReach, drawFather, drawPelvis, makeSky, skyCount, drawSky, drawEgg } from './figures-before.js';
import { hardIdsForChapter } from '../data/hard.js';

const YR = 3.156e7, DAY = 86400;
const Y_MAX = 51; // years on the line: the end stands at the median age of menopause used for the mark (SWAN 51.4; note 53 s5)
const Y_FIRST = 12.5; // the first-period mark: the medians run from 11.9 to 12.8 (note 53 s4); the place is ours
const D_MAX = 74; // days, the longer textbook figure
const D_SHORT = 64;
// the line: position U <-> the daughter's age Y in years (negative before birth) and B, how far her birth has gone
const U_PRE = 0.23, U_BORN = 0.275; // the shares of the line: the weeks before birth end at U_PRE, her years begin at U_BORN (ours)
const PRE_YEARS = (W_BIRTH - W_START) / WEEKS_YEAR;
const ageOf = (U) => (U < U_PRE ? (U / U_PRE - 1) * PRE_YEARS : U <= U_BORN ? 0 : ((U - U_BORN) / (1 - U_BORN)) * Y_MAX);
const bornOf = (U) => Math.max(0, Math.min(1, (U - U_PRE) / (U_BORN - U_PRE)));
const uOfAge = (Y) => (Y < 0 ? U_PRE * (1 + Y / PRE_YEARS) : U_BORN + (Y / Y_MAX) * (1 - U_BORN));
const uOfWeek = (W) => uOfAge((W - W_BIRTH) / WEEKS_YEAR);
const PRE_SECONDS = 26; // wall seconds the weeks before birth take on the decades clock (ours)
const BIRTH_SECONDS = 6; // wall seconds of the birth stretch, on both clocks (ours)
const Y_FATHER = [20, 24]; // her age while the father comes into the picture (ours)
// egg cells in both ovaries at an age: the model of Wallace & Kelsey 2010 as note 53 s7 gives it (2 x per ovary, rounded); `n` is the short form
const SERIES = [
  { t: 0, age: tr('birth'), n: tr('600,000') },
  { t: 13, age: '13', n: tr('360,000') },
  { t: 25, age: '25', n: tr('130,000') },
  { t: 30, age: '30', n: tr('70,000') },
  { t: 35, age: '35', n: tr('30,000') },
  { t: 40, age: '40', n: tr('20,000') },
  { t: Y_MAX, age: tr('menopause'), n: tr('under 2,000'), few: true },
];
// the sky follows the same counts (one point ~ PER_POINT egg cells); 'under 2,000' stands as 1,500 here (ours)
const SKY_SERIES = [[0, 600000], [13, 360000], [25, 130000], [30, 70000], [35, 30000], [40, 20000], [Y_MAX, 1500]];
// the words for the count at the age shown (rounded to whole years, as the readout is); nothing is interpolated
function countWords(Y) {
  if (Y < 0) return '';
  const yr = Math.round(Y);
  const say = (s) => (s.few ? tr('fewer than 2,000') : tr('about {n}', { n: s.n }));
  const bit = (s) => (s.few ? tr('fewer than 2,000') : s.n);
  if (yr <= 0) return tr('{count} egg cells left (average)', { count: say(SERIES[0]) });
  if (yr >= Y_MAX) return tr('{count} egg cells left (average)', { count: say(SERIES[SERIES.length - 1]) });
  const hit = SERIES.slice(1).find((s) => Math.round(s.t) === yr);
  if (hit) return tr('{count} egg cells left (average)', { count: say(hit) });
  const a = [...SERIES].reverse().find((s) => s.t < yr), b = SERIES.find((s) => s.t > yr);
  return tr('between about {a} and {b} egg cells left (averages)', { a: bit(a), b: bit(b) });
}
const compactAt = (w, h) => w < h * 0.9 || w < 700; // a phone or a narrow window: the numbers on the line stand on two rows
// the chance of pregnancy by the woman's age: two studies side by side (note 53 s8, rows and bins as printed by each study)
const NO_DATA = tr('no data');
const TABLE = {
  title: tr('Chance of pregnancy by the woman\'s age'),
  heads: [tr('the woman\'s age'), tr('pregnant within twelve cycles of trying'), tr('pregnancies that ended in miscarriage')],
  rows: [['20\u201324', '78%', '11.3%'], ['25\u201329', '83%', '9.8%'], ['30\u201334', '87%', '10.8%'], ['35\u201340', '72%', '16.7%'], ['40\u201344', NO_DATA, '32.2%'], [tr('45 and over'), NO_DATA, '53.6%']],
  caption: tr('First column: Danish women planning a pregnancy, 2,820 of them (Rothman 2013). Second column: all pregnancies registered in Norway 2009 to 2013, 421,201 (Magnus 2019), the share that ended in miscarriage before 20 weeks. Two studies, different people, different things counted: couples who conceived, and recognized pregnancies in a register. In the row 35\u201340 the first column covers ages 35 to 40, the second 35 to 39. No data: the first study stops at 40.'),
};
const SPERM_DAYS = 0.2; // 74 days in years, for the stretch on the strip

// layout (world units; invented drawing). The egg is the origin of the world at every rung and at every age.
const GROUND = 0.565 * H0; // the line the woman's feet and the father's stand on
const FX = 0.5 * H0; // the father's place, to the right
const CYCLES_PER_YEAR = 365.25 / 28; // one cycle drawn as 28 days (ours)
const SPERM_WORLD = [0, 5200];
const DWELL = 2; // seconds at the start before the weeks begin to pass

// breaks a text into lines no wider than w px at the size it is drawn in (measured); n: in English also at most n characters a
// line, the measure this scene was laid out with (src/draw/measure.js)
const wrap = (t, w, size, n) => wrapText(t, w, size, { chars: n });
// a line of words that wraps to the width of the free area (world position, constant size on screen); o.n: a narrow column of
// about n characters (in other languages the width of n English characters)
function words(e, text, x, y, o) {
  const sc = Math.max(e.view.scale, 1e-3);
  const w = Math.min(o.n ? o.n * o.size * 0.55 : Infinity, Math.max(16 * o.size * 0.47, e.free.w - 24));
  const lines = wrap(text, w, o.size, Math.min(o.n ?? 999, Math.max(16, Math.floor((e.free.w - 24) / (o.size * 0.47)))));
  const step = (o.size * 1.35) / sc;
  const y0 = o.up ? y - (lines.length - 1) * step : y;
  lines.forEach((l, i) => e.hand.label(l, x, y0 + i * step, { ...o, key: o.key + i, align: 'center' }));
  return lines.length * step;
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

const STAGES = 6; // the sperm in the making, invented steps
function stageDraw(env, i, x, y, alpha, key) {
  const h = env.hand;
  const o = { standing: 'invented', alpha, tag: false, wash: PALETTE.cream, washAlpha: 0.3 };
  const K = 1.7;
  const tail = (len) => h.stroke([[x, y + 8 * K], [x - 4, y + (8 + len * 0.4) * K], [x + 4, y + (8 + len * 0.75) * K], [x - 1, y + (8 + len) * K]], { key: key + 't', standing: 'invented', alpha: alpha * 0.9, tag: false });
  if (i === 0) h.blob(x, y, 15 * K, 15 * K, { ...o, key });
  else if (i === 1) h.blob(x, y, 13 * K, 12 * K, { ...o, key, irregular: 0.12 });
  else if (i === 2) { h.blob(x, y, 11 * K, 14 * K, { ...o, key }); tail(26); }
  else if (i === 3) { h.blob(x, y, 8 * K, 12 * K, { ...o, key }); tail(54); }
  else if (i === 4) { h.blob(x, y, 5.5 * K, 9 * K, { ...o, key, wash: PALETTE.apricot }); tail(88); }
}

const CAP = [ // [from week, the words], weeks since the daughter's own fertilisation
  [0, tr('Weeks 4 to 6 after her own fertilization: the first germ cells settle in the back wall of the body.')],
  [6.5, tr('Months 2 to 5: they multiply, to millions.')],
  [12, tr('From week 12: each begins its first division and stops in the middle.')],
  [20, tr('By month 5: each is wrapped in one layer of cells.')],
];
const capAt = (W) => [...CAP].reverse().find(([w]) => W >= w)[1];

const SCENE = {
  id: 'c0',
  chapter: 0,
  title: tr('Before'),
  blurb: tr('The egg, formed in the mother when she was in her own mother, and the life that grows around it; the sperm ripening over about ten weeks; the parents.'),
  built: true,
  // rows the shell keeps under the picture for the strip, its numbers and the sperm note (README, "The regions"); the caption
  // under the numbers gets the height of every line past the first two on a phone (in English the third already ran under the
  // buttons) and past the first wide
  stripRows: (w, h) => {
    const compact = compactAt(w, h);
    const cap = compact ? tr('egg cells in both ovaries at that age: averages from a model fitted to counts in 325 ovaries; women differ widely. First period and menopause: medians') : tr('egg cells in both ovaries at that age: averages from a model fitted to counts in 325 ovaries; women differ widely');
    const extra = Math.max(0, wrap(cap, w - 20, 11, compact ? 66 : 130).length - (compact ? 2 : 1));
    return (compact ? 2.95 : 2.05) + (extra * 13) / 74;
  },
  hint: tr('The egg stays where it is; a life grows around it. Drag sideways, or use the line below.'),
  thresholdText: tr('The parents meet in the next scene.'),

  clocks: [
    { id: 'decades', label: tr('The decades'), rate: 0.5 * YR, sentence: tr('One second here is about half a year there; before her birth, a little over a week. The sperm\'s ten weeks pass in a blink.') },
    { id: 'weeks', label: tr('The weeks'), rate: 1.5 * DAY, sentence: tr('One second here is a day and a half there. The ten weeks of a sperm pass in under a minute; her years hardly move.') },
  ],
  defaultClock: 'decades',

  // the egg is at the centre of every rung except the last; the spans of the ovary and the egg follow the size of the ovary (updateRungs)
  rungs: [
    { id: 'bodies', label: tr('The bodies around the egg'), x: 0, y: 0, span: 1.28 * H0, spanUm: null },
    { id: 'fetus', label: tr('The womb, then the pelvis'), x: 0, y: 0, span: 0.62 * H0, spanUm: null },
    { id: 'ovary', label: tr('Inside the ovary'), x: 0, y: 0, span: 50, spanUm: null },
    { id: 'egg', label: tr('The one egg'), x: 0, y: 0, span: 10, spanUm: null },
    { id: 'sperm', label: tr('The ten weeks of a sperm'), x: SPERM_WORLD[0], y: SPERM_WORLD[1], span: 700, spanUm: null },
  ],
  defaultRung: 0,

  factoids: [
    { id: 'fact.0.egg-older-than-mother', at: 12 },
    { id: 'fact.0.sperm-made-new', at: 40 },
    { id: 'fact.0.germ-cells-outside', at: 75 },
    { id: 'fact.all.textbook-numbers', at: 110 },
    { id: 'fact.0.sperm-gave-away', at: 150 },
    { id: 'fact.0.no-embryo-only-egg', at: 190 },
  ],

  hard: hardIdsForChapter(0),

  invented: [
    tr('every body: the outlines of the mother\'s mother, of the daughter at each age and of the father, their proportions (the share of the head in the height, the height at each age), their hair and its graying, the changes of the outline toward 51, who the parents are and how they look; common anatomy, not from our notes'),
    tr('the daughter in the womb: curled, head down the whole time, her size from week to week (in the first weeks drawn far larger than true, so that she can be seen), how her limbs lengthen; how the belly and the womb of the mother\'s mother grow'),
    tr('her first two years: the turn round the egg from head down to lying, then sitting, then standing, and the ages at which one gives way to the next; from the side at first, then from the front'),
    tr('the pelvis, womb, tubes and the other ovary of the growing daughter: their shapes, sizes and places'),
    tr('the way the first rung is fitted: the mother\'s mother stands whole in the picture at first, and it draws closer to her womb as the weeks pass; the newborn is seen from nearer, and the picture steps back as she grows, more slowly than she grows; the egg stays at the center; the ground line under each figure; the sky at the closest rungs, whose points keep the density of the ovary rung on the screen (the window stays the size of the picture while the egg grows)'),
    tr('the egg at the center of the picture at every age and every zoom: the picture is drawn around it, so the bodies, not the egg, change; it is drawn larger than its place in a body, and never smaller than a dot of a few pixels'),
    tr('how her birth is shown: no birth is drawn; the mother\'s mother moves aside and pales, so that the daughter is outside her and at the center, while the egg stays where it is; no time passes on the line during it; the mother\'s mother is gone from the picture when the years begin, which says nothing about her life; the picture then comes closer to the newborn'),
    tr('the father\'s place beside the picture and that he comes into it while the daughter is 20 to 24: his age and the age at which the two meet are not given; the ring where sperm are made'),
    tr('the pace of the clocks: half a year a second for her years, 26 seconds for the weeks before her birth, 6 seconds for the birth; a day and a half a second on the other clock; and a pause of two seconds at the start'),
    tr('the ovary as a night sky: its size against the body, its deep tone, the points of light, their places and their look; one point stands for about a thousand egg cells, so a few hundred points stand for hundreds of thousands and the densest sky before birth for "millions"; the number of points follows the counts on the line of years and between two figures it is interpolated by us; the points are never each a counted cell'),
    tr('the egg cells before birth: how many points are lit while the germ cells arrive (a few), multiply (a great many) and are wrapped (a faint halo round each point), that the sky is densest at week 20 and thins from there to the count at birth'),
    tr('the moon: one passage for each cycle from the first period to the end of the line, a cycle drawn as 28 days, its path across the sky, its look; at the decades pace it only pulses softly; the one light that rises out of the sky with each passage stands for the one egg released in the cycle, and it is not one of the points that thin'),
    tr('the one egg: its size and look (the cell, the nucleus with the thread of the stopped division, the ring of cells round it)'),
    tr('the sperm in the making: the six steps, their shapes and sizes, and which day each is reached (the books give only the total time)'),
    tr('the finished sperm drawn about 3 times its size so that it can be read'),
    tr('the line: its start at week 4 after the daughter\'s own fertilization, her birth at week 38, the weeks before birth drawn far wider than the years, and the stretch for the birth itself; month 5 placed at week 20; the number for menopause stands at the line\'s end, 51, the median used for the mark, not at the model\'s own 49.6'),
    tr('the short forms: the model\'s averages per ovary, doubled for both ovaries and rounded by us (30 and 40 years: 12 and 3 percent of the peak turned into numbers by us); the words for the count at the age shown, which never fall between two figures'),
    tr('which numbers stand on the upper and which on the lower row on a narrow screen, and the lighter figures for the ages the mark has not yet reached'),
    tr('the heavier stretch of the line from the first period to menopause, the two marks at 12 to 13 and 51 (the place 12.5 is ours, the medians are measured), and the length of the strip, to 51'),
    tr('the table: its layout and ruling, the choice of rows (the studies\' own age groups side by side, 35 to 40 and 35 to 39 on one row), the order of the columns, the words \'no data\' for a missing cell; it opens in place of the picture of the bodies and the years stand still while it shows'),
    tr('all color, and the words "mother\'s mother," "daughter," "mother" and "father" as names for the bodies'),
  ],

  create(env) {
    const rng = makeRng((env.seed >>> 0) * 31 + 5);
    const sky = makeSky(rng);
    return {
      e: env,
      U: 0, // the position on the line, 0..1; Y (her age, negative before birth) and B (her birth, 0..1) follow from it
      get Y() { return ageOf(this.U); },
      set Y(v) { this.U = uOfAge(clamp(v, -PRE_YEARS, Y_MAX)); },
      get B() { return bornOf(this.U); },
      D: 0, // days of a sperm in the making
      life: 0,
      dragAt: -99,
      sky,
      reachedY: false,
      tb: 0, // 1 = the table of the chance of pregnancy is shown in place of the picture of the bodies
      reachedD: false,
      eggW: [0, 0], // where the egg was drawn last (world): always the origin
      boxes: {},
      moonAt: null,

      update(dt, e) {
        this.life += dt;
        const r = e.view.rungIndex;
        const held = this.life - this.dragAt < 0.5;
        if (held) return;
        if (this.tb && r === 0) return; // the table is on show: the years stand still
        const world = dt * e.clock.rate; // seconds of the world
        if (r <= 3) { if (this.life > DWELL) this.pass(dt, world, e); } else this.D = Math.min(D_MAX, this.D + world / DAY);
        if (this.Y >= Y_FATHER[1]) this.reachedY = true;
        if (this.D >= D_MAX - 0.01) this.reachedD = true;
      },

      // time passes along the line: the weeks before birth, the birth (the clocks do not count there), the years
      pass(dt, world, e) {
        let left = dt;
        const go = (end, perSecond) => { // move toward `end`, use up the seconds it takes
          if (this.U >= end || left <= 0) return;
          const t = Math.min(left, (end - this.U) / perSecond);
          this.U = t < left ? end : Math.min(end, this.U + t * perSecond); left -= t;
        };
        const yearsPerSecond = world / YR / Math.max(dt, 1e-9);
        if (dt <= 0) return;
        go(U_PRE, e.clock.id === 'decades' ? U_PRE / PRE_SECONDS : (yearsPerSecond / PRE_YEARS) * U_PRE);
        if (this.U >= U_PRE) go(U_BORN, (U_BORN - U_PRE) / BIRTH_SECONDS);
        if (this.U >= U_BORN) go(1, (yearsPerSecond / Y_MAX) * (1 - U_BORN));
      },

      // the camera at the ovary and the egg follows the size of the ovary, so that the sky fills the picture at every age (the egg stays at the centre)
      updateRungs(e) {
        const G = growth(this.Y), Y = this.Y, f = e.free;
        // the first rung fits the figure that is there to the picture's height (the egg stays at the centre, so the figure reaches higher than lower or the other way);
        // a newborn fills less of it than a woman, so that growth shows; the father, when he stands there, is fitted by width
        // her birth: once she is out of her mother the picture comes closer to her; as she grows it steps back, more slowly than she grows
        const b = smoothstep(0.45, 1, this.B), [up, down] = pregnantReach(weekOf(Y));
        const whole = Math.max(-up, down) + 10, halfG = whole + (235 - whole) * smoothstep(5, 36, weekOf(Y)), halfD = tab([0, 1, 2, 4, 6, 10, 13, 18], [170, 220, 245, 275, 300, 330, 345, 352], Y);
        const half = halfG + (halfD - halfG) * b;
        let s = Math.max(40, f.h / 2 - (compactAt(e.width, e.height) ? 56 : 30)) / half;
        const fitW = (w, reach) => { s += (Math.min(s, (f.w / 2 - 6) / reach) - s) * w; }; // whoever stands beside the centre is fitted by width
        fitW(smoothstep(0, 0.4, this.B) * (1 - smoothstep(0.5, 1, this.B)), ASIDE + 0.24 * H0);
        fitW(smoothstep(Y_FATHER[0] - 2, Y_FATHER[1], Y), FX + 0.22 * H0);
        this.s0 = s;
        const span0 = Math.min(f.w, f.h) / s;
        SCENE.rungs[0].span = span0;
        SCENE.rungs[1].span = span0 / 2.2;
        SCENE.rungs[2].span = 2.5 * G.ov;
        SCENE.rungs[3].span = 5 * G.E;
      },
      eggScreen(e) { return e.toScreen(this.eggW[0], this.eggW[1]); },
      stages() { const W = weekOf(this.Y); return { stopA: smoothstep(11, 15, W), wrapA: smoothstep(16, 21, W) }; }, // the stopped division, the layer of cells

      // ------------------------------------------------------------- draw
      draw(g, e) {
        const inv = (n) => n / Math.max(e.view.scale, 1e-3);
        // behind the title of the front page: the picture of the bodies and the egg at its centre, without words, line or numbers
        // the picture keeps to its own area: near, a body runs on past the edge and is cut there, never over the line of years
        const clipped = (quiet) => {
          const f = e.free, [ax, ay] = e.toWorld(f.x0, f.y0), [bx, by] = e.toWorld(f.x1, f.y1);
          g.save(); g.beginPath(); g.rect(ax, ay, bx - ax, by - ay); g.clip();
          this.drawBodies(g, e, inv, quiet);
          g.restore();
        };
        if (e.frontPage) { clipped(true); return; }
        if (this.showTable(e)) this.drawTable(e); else clipped(false);
        this.drawSperm(g, e, inv);
        this.drawStrip(g, e);
      },

      // the one picture: the bodies, the pelvis, the ovary as a sky, the egg. Everything is drawn around the origin, where the egg is.
      drawBodies(g, e, inv, quiet = false) {
        if (Math.abs(e.view.y) > 2500) return; // the sperm's place
        const sc = Math.max(e.view.scale, 1e-3), Y = this.Y, G = growth(Y), B = this.B, W = weekOf(Y);
        const zr = sc / (this.s0 || 0.6); // how near we are, against the first rung
        const h = quiet ? Object.create(e.hand, { label: { value: () => {} } }) : e.hand; // quiet: no written words
        // who is there: before birth the mother's mother round the daughter; at birth she moves aside; from then on the daughter is the centre
        const gA = 1 - smoothstep(0.5, 0.92, B);
        const frontA = smoothstep(2, 2.8, Y); // the child seen from the side gives way to the same child seen from the front
        const lab0v = 1 - smoothstep(1.15, 1.5, zr); // the father stands beside the first picture only
        const faA = smoothstep(Y_FATHER[0], Y_FATHER[1], Y) * lab0v;
        const lab0 = 1 - smoothstep(1.15, 1.6, zr); // the words of the first rung
        const lod = 1 - smoothstep(3, 7, zr); // the bodies pale and leave as the ovary comes near
        let gBox = null, dBox = null, fBox = null;
        let pg = null;
        if (gA > 0.01 && lod > 0.02) {
          pg = drawPregnant(e, Y, B, { alpha: gA * lod });
          gBox = pg.box;
          h.label(tr('the mother\'s mother'), pg.name[0] + inv(14), pg.name[1], { key: 'n.g', size: 13, align: 'left', alpha: 0.9 * gA * lab0 * smoothstep(100, 124, e.free.x1 - e.toScreen(pg.name[0], 0)[0] - Math.max(0, textWidth(tr('the mother\'s mother'), 13) - 118)) }); // only where there is room for it (the room English needs; more for a longer name)
        }
        const dA = lod;
        if (dA > 0.02) {
          const bx = [];
          if (frontA < 0.99) bx.push(drawChildSide(e, Y, B, { alpha: dA * (1 - frontA), deep: 1 - smoothstep(0.2, 1, B) }).box);
          if (frontA > 0.01) bx.push(drawGrowing(e, Y, { alpha: dA * frontA }).box);
          dBox = { x0: Math.min(...bx.map((b) => b.x0)), x1: Math.max(...bx.map((b) => b.x1)), y0: Math.min(...bx.map((b) => b.y0)), y1: Math.max(...bx.map((b) => b.y1)) };
          drawPelvis(e, Y, smoothstep(25, 70, 0.2 * G.hgt * sc) * dA * frontA);
          const lx = (dBox.x0 + dBox.x1) / 2, ly = dBox.y1 + inv(24), mA = smoothstep(Y_FIRST - 0.3, Y_FIRST + 0.3, Y), bornA = smoothstep(0.75, 1, B);
          h.label(tr('the daughter'), lx, ly, { key: 'n.d', size: 13, align: 'center', alpha: 0.9 * bornA * lab0 * (1 - mA) });
          h.label(tr('the mother'), lx, ly, { key: 'n.m', size: 13, align: 'center', alpha: 0.9 * lab0 * mA });
        }
        if (faA > 0.01 && lod > 0.02) {
          const f = drawFather(e, { x: FX, groundY: GROUND, alpha: faA * lod, Y });
          fBox = f.box;
          h.label(tr('the father'), FX, GROUND + inv(26), { key: 'n.f', size: 13, align: 'center', alpha: 0.9 * faA * lab0 });
          if (!quiet) words(e, tr('sperm are made new'), FX + inv(6), f.testis[1] + inv(34), { key: 'l.sp', size: 11, alpha: 0.85 * faA * lab0, n: 10 });
          this.testisAt = f.testis;
        } else this.testisAt = null;
        this.boxes = { g: gBox, d: dBox, f: fBox, gA, dA, faA, zr, womb: pg && B < 0.3 ? pg.womb : null };

        // the ovary as a night sky (a small clean window when far, the whole picture when near), and the egg in it
        // far away the egg is a lit point in the daughter; the dark window of her ovary shows round it once it is large enough not to hide her
        const grown = smoothstep(5, 13, Y), big = smoothstep(9, 16, G.ov * sc);
        const rx = Math.max(G.ov, (6 + 9 * grown) / sc), ry = 0.72 * rx;
        const { stopA, wrapA } = this.stages();
        const fast = e.clock.rate * CYCLES_PER_YEAR / YR > 0.3;
        const Rf = Math.max(0, (Y - Y_FIRST) * CYCLES_PER_YEAR);
        const S = {
          rx, ry, capPx: 0.45 * Math.min(e.free.w, e.free.h), N: skyCount(Y, SKY_SERIES), wrapA, alpha: Math.max(grown, big),
          moon: { mode: fast ? 'pulse' : 'pass', p: Rf - Math.floor(Rf), a: smoothstep(Y_FIRST - 0.4, Y_FIRST + 0.2, Y) * (1 - smoothstep(Y_MAX - 1.2, Y_MAX - 0.05, Y)), breath: e.breath ?? 0.5 },
        };
        drawSky(g, e, this.sky, S);
        this.moonAt = S.moonAt && S.moon.a > 0.05 ? S.moonAt : null;
        this.win = { rx: S.rxD, ry: S.ryD };
        if (S.rimHand > 0.02) h.blob(0, 0, S.rxD, S.ryD, { key: 'ov.win', standing: 'invented', tag: false, n: 20, weight: 1.1, irregular: 0.03, alpha: 0.95 * S.rimHand });
        const rE = eggRadius(G.E, sc, 4.5 + 3.5 * Math.max(grown, big));
        drawEgg(g, e, rE, stopA, wrapA);
        this.eggW = [0, 0];
        this.eggR = rE;

        // words (not on the front page): the egg and, while the picture is far, the figures
        const near = 1 - smoothstep(3.2, 5, zr);
        // its name stands left of whoever is there, on a thin line to it
        const left = pg ? gBox.x0 + (dBox.x0 - gBox.x0) * smoothstep(0.1, 0.5, B) : dBox ? dBox.x0 : 0;
        const ex = Math.max(Math.min(left, -rx) - inv(12), e.toWorld(e.free.x0 + 92, 0)[0]);
        if (!quiet && near > 0.02) h.stroke([[ex + inv(4), 0], [(ex - rx) / 2, 0], [-rx - inv(3), 0]], { key: 'l.eggl', standing: 'invented', tag: false, weight: 0.7, alpha: 0.5 * near, smooth: false });
        h.label(tr('the egg, waiting'), ex, inv(4), { key: 'l.egg', size: 12, align: 'right', alpha: 0.9 * near });
        const v1 = smoothstep(1.4, 1.9, zr) * (1 - smoothstep(4, 6, zr));
        const preA = 1 - smoothstep(0, 0.2, B);
        const wb = pg ? pg.womb : { x: 0, y: 0, ry: 0 };
        h.label(tr('in her womb, the daughter'), wb.x, wb.y + wb.ry + inv(18), { key: 'l.dau', size: 12, align: 'center', alpha: 0.9 * v1 * preA });
        h.label(tr('with the egg cells that will wait'), wb.x, wb.y + wb.ry + inv(34), { key: 'l.dau2', size: 11, align: 'center', alpha: 0.9 * v1 * preA });
        h.label(tr('her ovary'), -rx * 0.9 - inv(10), ry + inv(14), { key: 'l.ovf', size: 11, align: 'right', alpha: 0.9 * v1 * frontA });
        const lateA = smoothstep(10.5, 12, Y);
        if (!quiet && lateA > 0.01) words(e, tr('from here on, an egg may be released'), ex - inv(44), inv(24), { key: 'l.rel', size: 11, alpha: 0.9 * lateA * lab0, n: 16 });
        // under the ovary rungs: what the points are, before and after her birth
        const op = G.ov * sc, sk = smoothstep(60, 110, op), skf = sk * (1 - smoothstep(350, 650, op));
        if (!quiet && sk > 0.02) {
          const y0 = S.ryD + inv(26);
          words(e, Y < 0 ? tr('drawn from imagination: the densest sky stands for the millions the books name') : tr('drawn from imagination: each point stands for about a thousand egg cells, so a few hundred points stand for hundreds of thousands'), 0, y0 + inv(4), { key: 'ov.cap2', size: 11, alpha: 0.75 * skf });
        }
      },
      view1(e) { return e.view.rungIndex === 1; },
      showTable(e) { return this.tb === 1 && e.view.rungIndex === 0; },

      drawSperm(g, e, inv) {
        const h = e.hand;
        const [sx, sy] = SPERM_WORLD;
        if (e.view.rungIndex !== 4 && Math.abs(e.view.y - sy) > 900) return;
        const D = this.D;
        const prog = clamp(D / D_SHORT, 0, 1) * (STAGES - 1); // steps 0..4 reached at day 64
        const idx = Math.min(STAGES - 1, Math.floor(prog + 1e-6));
        const ready = smoothstep(D_SHORT, D_MAX, D);
        h.blob(sx, sy - 5, 385, 130, { key: 'tub', standing: 'invented', wash: PALETTE.mist, washAlpha: 0.14, irregular: 0.03, n: 18, tag: false });
        for (let i = 0; i < STAGES; i++) {
          const x = sx - 250 + i * 100, y = sy - 75;
          if (i < STAGES - 1) {
            const a = i <= idx ? 1 : 0.45;
            stageDraw(e, i, x, y, a, 'st' + i);
          } else {
            // the finished sperm, in pencil as everywhere; drawn about 3 times its size
            if (ready > 0.02) {
              h.ctx.save();
              h.ctx.globalAlpha = ready;
              drawSperm(e, { x, y, angle: -Math.PI / 2, mag: 3.2, key: 'sp.fin', phase: this.life * 0.0, tag: undefined });
              h.ctx.restore();
            }
            h.blob(x, y, 30, 30, { key: 'st5', standing: 'invented', alpha: 0.35 * (1 - ready), tag: false, n: 8, weight: 0.8 });
          }
        }
        // where this sperm is now
        const cur = Math.min(STAGES - 1, idx);
        const cx = sx - 250 + cur * 100;
        h.blob(cx, sy - 75, 44, 44, { key: 'now', standing: 'invented', alpha: 0.9 * (1 - ready * 0.6), tag: false, n: 10, weight: 1.2 });
        words(e, tr('one sperm, in steps of our own'), sx, sy - 175, { key: 'sp.top', size: 13, alpha: 0.9, up: true });
        const note = D >= D_SHORT ? tr('The books say 64 days or 74: here it is ready somewhere in between.') : tr('Textbooks give the whole time, 64 to 74 days; not the steps.');
        const u2 = words(e, note, sx, sy + 145, { key: 'sp.note', size: 12, alpha: 0.9 });
        words(e, tr('And each day about 300 million more begin.'), sx, sy + 145 + u2 + inv(2), { key: 'sp.day', size: 12, alpha: 0.9 });
        if (e.clock.id === 'decades') words(e, tr('At the egg\'s pace these ten weeks are over in a blink. The weeks clock lets them pass.'), sx, sy - 200 - inv(18), { key: 'sp.pace', size: 11, alpha: 0.75, up: true });
      },

      drawStrip(g, e) {
        const r = e.view.rungIndex;
        const f = e.free;
        const compact = compactAt(e.width, e.height);
        const x0 = f.x0 + (compact ? 44 : 70), x1 = f.x1 - (compact ? 58 : 70);
        const y = e.regions.strip.y0 + (compact ? 76 : 62);
        if (r === 4) {
          e.strip({
            key: 'days', from: 0, to: D_MAX, value: this.D, step: 1, x0, x1, y, standing: 'animal',
            ticks: [
              { at: D_SHORT, label: tr('64 days'), up: true },
              { at: D_MAX, label: tr('74 days'), up: false },
            ],
            unitLabel: tr('days since this sperm began'),
            readout: tr('days since this sperm began: {d}', { d: fmtNum(Math.round(this.D)) }),
            onChange: (v, phase) => this.scrub(v, phase, 'D'),
          });
          return;
        }
        const Y = this.Y, B = this.B;
        const yrs = B <= 0 ? tr('before her birth: week {w} since her own fertilization', { w: fmtNum(Math.floor(weekOf(Y) + 1e-6)) }) : B < 1 ? tr('her birth') : tr('her age in years: {y}', { y: fmtNum(Math.round(Y)) });
        const st = e.strip({
          key: 'years', from: 0, to: 1, value: this.U, step: (1 - U_BORN) / Y_MAX, x0, x1, y, standing: 'animal',
          ticks: [0, uOfWeek(12), uOfWeek(20), ...SERIES.slice(1).map((s) => uOfAge(s.t))].map((at) => ({ at })),
          unitLabel: tr('the daughter\'s life, from week 4 before her birth to 51 years'),
          readout: compact || B < 1 ? yrs : tr('{yrs}   (first period to menopause: medians about 12 to 13 and 51)', { yrs }),
          onChange: (v, phase) => this.scrub(v, phase, 'U'),
        });
        this.drawNumbers(e, st, y, f, compact);
      },

      // the marks, the egg cell numbers at their ages, the count in words, the sperm note and the caption
      drawNumbers(e, st, y, f, compact) {
        const xU = st.xOf, xOf = (Y) => (Y === 0 ? xU((U_PRE + U_BORN) / 2) : xU(uOfAge(Y))); // birth's number stands in the middle of its stretch
        const xa = xOf(Y_FIRST), xe = xOf(Y_MAX);
        const row2 = 27; // distance between the two rows of numbers on a narrow screen
        e.screen(() => {
          const h = e.hand;
          // the years of fertility: the line is heavier from the first period to menopause, with a mark at each end
          h.stroke([[xa, y], [(xa + xe) / 2, y], [xe, y]], { key: 'fert', standing: 'animal', weight: 3, alpha: 0.55, tag: false, smooth: false });
          h.stroke([[xa, y - 8], [xa, y + 8]], { key: 'mk1', standing: 'animal', weight: 1.3, alpha: 0.8, tag: false, smooth: false });
          h.stroke([[xe, y - 8], [xe, y + 8]], { key: 'mk2', standing: 'animal', weight: 1.3, alpha: 0.8, tag: false, smooth: false });
          // before birth: where her birth lies on the line, and what the marks before it are
          const b0 = xU(U_PRE), b1 = xU(U_BORN);
          const pw = b0 - st.x0, pa = this.B <= 0 ? 0.9 : 0.6;
          // the words over the two end marks, in full where they, the words over the womb's stretch and the words between the
          // marks leave each other room (measured); else the short forms the narrow screen uses
          const tPre = tr('in her mother\'s womb (drawn wider)');
          const few = tr('a few hundred are released in all, one in each cycle'), fw = textWidth(few, 11);
          // the words between the marks for a pair of mark words: one line, or lines standing upward whose last stands in the
          // row of the marks' words and must fit between them; a line above may reach over them (12 px higher) only in a script
          // written with spaces: the full-height glyphs of Japanese or Chinese would touch theirs. The room: at least what
          // English was laid out with
          const fewAt = (t1, t2) => {
            const w1 = textWidth(t1, 11), w2 = textWidth(t2, 11);
            const gl = xa + Math.max(98, w1 / 2 + 12), gr = xe - Math.max(134, w2 - 10);
            if (gr - gl >= Math.max(290, fw + 40)) return { w1, w2, one: true, ok: true };
            const fl = wrap(few, Math.max(190, gr - gl), 11, 36); // English: 'a few hundred are released in all,' / 'one in each cycle'
            const fx = (gl + gr) / 2, marks = [[xa - w1 / 2, xa + w1 / 2], [xe + 6 - w2, xe + 6]];
            const hits = (l) => { const w = textWidth(l, 11); return !/\s/.test(l.trim()) && marks.some(([m0, m1]) => fx + w / 2 > m0 && fx - w / 2 < m1); };
            const ok = textWidth(fl[fl.length - 1], 11) <= gr - gl + 10 && !fl.slice(0, -1).some(hits);
            return { w1, w2, gl, gr, fl, ok };
          };
          const full = [tr('first period, median about 12 to 13'), tr('menopause, median about 51')], short = [tr('first period: 12 to 13'), tr('menopause: about 51')];
          let [t1, t2] = full;
          let F = compact ? null : fewAt(t1, t2);
          const tight = !compact && (st.x0 + pw / 2 + textWidth(tPre, 11) / 2 + 8 > xa - F.w1 / 2 || xa + F.w1 / 2 + 8 > xe + 6 - F.w2 || !F.ok);
          if (compact || tight) { [t1, t2] = short; if (!compact) F = fewAt(t1, t2); }
          const w1 = textWidth(t1, 11);
          h.label(t1, xa, y - 14, { key: 'mk1t', size: 11, align: 'center', alpha: 0.85 });
          h.label(t2, xe + 6, y - 14, { key: 'mk2t', size: 11, align: 'right', alpha: 0.85 });
          for (const [k, x] of [['a', b0], ['b', b1]]) h.stroke([[x, y - 8], [x, y + 8]], { key: 'bm' + k, standing: 'animal', weight: 1.1, alpha: 0.7, tag: false, smooth: false });
          if (compact) h.label(tr('in the womb'), st.x0 + pw / 2, y + 48, { key: 'pre', size: 10, align: 'center', alpha: pa });
          else {
            // the womb's words, on two lines where they would reach the first period's
            const pl = st.x0 + pw / 2 + textWidth(tPre, 11) / 2 + 8 > xa - w1 / 2 ? wrap(tPre, Math.max(60, 2 * (xa - w1 / 2 - 8 - st.x0 - pw / 2)), 11) : [tPre];
            pl.forEach((l, i) => h.label(l, Math.max(st.x0 + pw / 2, f.x0 + 4 + textWidth(l, 11) / 2), y - 14 - (pl.length - 1 - i) * 12, { key: i ? 'pre' + i : 'pre', size: 11, align: 'center', alpha: pa })); // not past the free area's left edge
            // the marks in the womb, each word clear of the next (measured)
            const ticks = thinLabels([
              { x: st.x0, label: tr('week 4'), keep: true, k: 'pw4' },
              { x: xU(uOfWeek(12)), label: pw > 170 ? tr('week 12') : '', k: 'pw12' },
              { x: xU(uOfWeek(20)), label: tr('month 5'), keep: true, k: 'pw20' },
            ], 10, { gap: 6 });
            ticks.forEach((t) => t.label && h.label(t.label, t.x, y + 21, { key: t.k, size: 10, align: 'center', alpha: pa }));
          }
          if (!compact) {
            // between the two end marks' words; where the gap is too narrow for one line (a window about 1000 px wide) it stands on two
            if (F.one) h.label(few, (xa + xe) / 2 + 20, y - 14, { key: 'few', size: 11, align: 'center', alpha: 0.85 });
            else {
              const fl = F.ok ? F.fl : wrap(few, Math.max(80, F.gr - F.gl), 11); // no room even beside the short forms: as narrow as the gap
              fl.forEach((l, i) => h.label(l, (F.gl + F.gr) / 2, y - 12 - (fl.length - 1 - i) * 12, { key: i ? 'few' + (i + 1) : 'few', size: 11, align: 'center', alpha: 0.85 }));
            }
          }
          // the count for the age shown, in words, above the readout
          const cw = this.B <= 0 ? capAt(weekOf(this.Y)) : countWords(this.Y);
          const cl = wrap(cw, f.x1 - st.x0 - 8, 12, compact ? 54 : 200);
          cl.forEach((l, i) => h.label(l, st.x0, y - 57 - (cl.length - 1 - i) * 15, { key: 'cw' + i, size: 12, alpha: 0.9 })); // clear rows above the readout: they never touch
          // the numbers, each under its own age; on a narrow screen every second one stands on a lower row
          SERIES.forEach((s, i) => {
            const x = xOf(s.t), low = compact && i % 2 === 1 ? row2 : 0;
            const a = this.U >= uOfAge(s.t) - 0.002 ? 0.95 : 0.6;
            if (low) h.stroke([[x, y + 6], [x, y + 11 + low]], { key: 'nl' + i, standing: 'animal', weight: 0.7, alpha: 0.4, tag: false, smooth: false });
            h.label(s.age, x, y + 21 + low, { key: 'na' + i, size: 10, align: 'center', alpha: 0.8 * a });
            h.label(s.n, x, y + (compact ? 32 : 34) + low, { key: 'nn' + i, size: compact ? 10 : 11, align: 'center', alpha: a });
          });
          // the sperm that meets this egg began this far back: about 64 to 74 days, drawn to the scale of the years; shown from the first period on
          const spA = smoothstep(Y_FIRST - 0.5, Y_FIRST, this.Y);
          const xb = xU(this.U), xs = xU(uOfAge(Math.max(0, this.Y - SPERM_DAYS)));
          h.stroke([[xs, y + 9], [(xs + xb) / 2, y + 9], [xb, y + 9]], { key: 'spb', standing: 'animal', weight: 3.2, alpha: spA, tag: false, smooth: false });
          const spY = y + (compact ? 87 : 56);
          const hw = compact ? 170 : 200;
          const lx = clamp(xb, f.x0 + hw + 6, f.x1 - hw - 6);
          // the leader runs down from the bar and skips the figures it would cross
          const gaps = SERIES.map((s, i) => {
            const x = xOf(s.t), low = compact && i % 2 === 1 ? row2 : 0;
            return Math.abs(xb - x) < s.n.length * 2.9 + 3 ? [y + 13 + low, y + (compact ? 37 : 39) + low] : null;
          }).filter(Boolean).sort((p, q) => p[0] - q[0]);
          let from = y + 11;
          [...gaps, [spY - 12, spY - 12]].forEach(([g0, g1], k) => {
            if (g0 > from) h.stroke([[xb, from], [xb, g0]], { key: 'spl' + k, standing: 'animal', weight: 0.8, alpha: 0.45 * spA, tag: false, smooth: false });
            from = Math.max(from, g1);
          });
          h.stroke([[xb, spY - 12], [lx, spY - 7]], { key: 'spl9', standing: 'animal', weight: 0.8, alpha: 0.45 * spA, tag: false, smooth: false });
          wrap(tr('the sperm for this egg began here: about 64 to 74 days before'), 2 * hw, 11, compact ? 64 : 70).forEach((l, i) => h.label(l, lx, spY + i * 14, { key: 'spt' + i, size: 11, align: 'center', alpha: 0.85 * spA }));
          // what the numbers are
          const cap = wrap(compact ? tr('egg cells in both ovaries at that age: averages from a model fitted to counts in 325 ovaries; women differ widely. First period and menopause: medians') : tr('egg cells in both ovaries at that age: averages from a model fitted to counts in 325 ovaries; women differ widely'), Math.max(st.x1 - st.x0, f.x1 - f.x0 - 20), 11, compact ? 66 : 130);
          const cx = (st.x0 + st.x1) / 2, cy = spY + (compact ? 27 : 24);
          cap.forEach((l, i) => h.label(l, cx, cy + i * 13, { key: 'cap' + i, size: 11, align: 'center', alpha: 0.9 }));
          this.sg = { x0: st.x0, x1: st.x1, y, top: y + 14, bottom: cy + cap.length * 13 + 2, marksTop: y - 30, xa };
        });
      },

      // the table of the chance of pregnancy, in the free area, in place of the three people
      tableGeo(e) {
        const f = e.free, compact = compactAt(e.width, e.height);
        const tw = Math.min(f.w - 16, 620), tx0 = f.cx - tw / 2;
        const cols = [0.2, 0.4, 0.4].map((k) => k * tw);
        const cx = [tx0 + cols[0] / 2, tx0 + cols[0] + cols[1] / 2, tx0 + cols[0] + cols[1] + cols[2] / 2];
        const hs = compact ? 11 : 12, rs = compact ? 13 : 15, cs = compact ? 10.5 : 11;
        const heads = TABLE.heads.map((t, i) => wrap(t, cols[i] - 10, hs, Math.max(8, Math.floor((cols[i] - 10) / (hs * 0.5)))));
        const hl = Math.max(...heads.map((l) => l.length));
        const cap = wrap(TABLE.caption, tw, cs, Math.max(24, Math.floor(tw / (cs * 0.5))));
        const title = wrap(TABLE.title, tw, 15); // one line in English; two where a longer title would run past the table (measured)
        const lead0 = cs + 3; // the caption's line spacing; more of it where the area has room left over after the rows
        const fixed = 26 + (title.length - 1) * 18 + hl * (hs + 3) + 13 + 14 + cap.length * lead0;
        const rh = clamp((f.h - 12 - fixed) / TABLE.rows.length, 20, compact ? 28 : 30); // the rows give way when the picture's area is short; no rule may touch a figure
        const lead = lead0 + clamp((f.h - 12 - fixed - rh * TABLE.rows.length) / Math.max(1, cap.length), 0, 3);
        const total = fixed + cap.length * (lead - lead0) + rh * TABLE.rows.length;
        const ty = Math.max(f.y0 + 6, f.cy - total / 2);
        return { tw, tx0, cols, cx, hs, rs, cs, heads, hl, rh, cap, lead, total, ty, title };
      },
      drawTable(e) {
        const T = this.tableGeo(e);
        e.screen(() => {
          const h = e.hand;
          const rule = (ya, k, w, al) => h.stroke([[T.tx0, ya], [T.tx0 + T.tw / 2, ya], [T.tx0 + T.tw, ya]], { key: 'tr' + k, standing: 'woman', weight: w, alpha: al, tag: false, smooth: false });
          let y = T.ty + 8;
          T.title.forEach((l, k) => h.label(l, T.tx0 + T.tw / 2, y + k * 18, { key: k ? 'tt' + k : 'tt', size: 15, align: 'center', alpha: 0.95 }));
          y += 24 + (T.title.length - 1) * 18;
          rule(y - 8, 'a', 1.1, 0.7);
          T.heads.forEach((ls, i) => ls.forEach((l, k) => h.label(l, T.cx[i], y + 7 + k * (T.hs + 3), { key: 'th' + i + '_' + k, size: T.hs, align: 'center', alpha: 0.85 })));
          y += T.hl * (T.hs + 3) + 9;
          rule(y, 'b', 1.1, 0.7);
          TABLE.rows.forEach((row, j) => {
            const yy = y + T.rh * (j + 0.5) + T.rs * 0.36; // the figure's middle on the row's middle: the rules above and below keep clear of it
            row.forEach((t, i) => h.label(t, T.cx[i], yy, { key: 'tc' + j + '_' + i, size: i === 0 || t === NO_DATA ? T.rs - 1 : T.rs, align: 'center', alpha: t === NO_DATA ? 0.6 : 0.95 }));
            if (j < TABLE.rows.length - 1) rule(y + T.rh * (j + 1), 'r' + j, 0.7, 0.35);
          });
          y += T.rh * TABLE.rows.length;
          rule(y, 'c', 1.1, 0.7);
          y += 16;
          T.cap.forEach((l, k) => h.label(l, T.tx0 + T.tw / 2, y + k * T.lead, { key: 'tk' + k, size: T.cs, align: 'center', alpha: 0.85 }));
          this.tg = { x0: T.tx0 - 6, x1: T.tx0 + T.tw + 6, y0: T.ty - 4, y1: y + T.cap.length * T.lead };
        });
      },

      scrub(v, phase, which) {
        if (which === 'U') this.U = clamp(v, 0, 1); else this.D = clamp(v, 0, D_MAX);
        this.dragAt = phase === 'end' ? this.life - 0.5 : phase === 'key' ? this.life + 1.5 : this.life;
        this.mark();
      },
      mark() {
        if (this.Y >= Y_FATHER[1]) this.reachedY = true;
        if (this.D >= D_MAX - 0.01) this.reachedD = true;
      },

      // ------------------------------------------------------------ cards
      elements(e) {
        const out = [];
        const B = this.boxes ?? {};
        const rect = (b, pad = 6) => ({ type: 'rect', x0: b.x0 - pad, y0: b.y0 - pad, x1: b.x1 + pad, y1: b.y1 + pad });
        const far = (this.boxes?.zr ?? 1) < 3.5; // the bodies and the womb are cards of the first two rungs
        const tbl = this.showTable(e);
        const body = (id, label, box, what, how) => out.push({
          id, label, standing: 'invented', shape: rect(box), what, setting: tr('drawn from imagination; nobody in particular'),
          how, source: 'our own drawing; chapter 0 of the journey',
        });
        if (!tbl && far && B.g && B.gA > 0.15) body('grandmother', tr('The mother\'s mother'), B.g,
          tr('The woman who carried the mother, drawn as an outline. She is pregnant with a daughter, and in that daughter lie the cells that will one day be eggs.'),
          tr('This is a drawing, not anyone. For a donated egg the woman here is the donor\'s mother; the sequence is the same. The wish of the parents, or its absence, is part of the story a family tells; it has no biology of its own. When the daughter is born she moves aside and pales: the egg stays where it is, and the daughter, now outside her, is the center of the picture. Birth itself is not drawn.'));
        if (!tbl && far && B.d && B.dA > 0.15 && !B.womb) body('mother', this.Y < Y_FIRST ? tr('The daughter') : tr('The mother'), B.d,
          tr('The daughter, growing, and later the mother the egg is released from, drawn as an outline around the egg, which does not move. The egg she releases was formed while she herself was a fetus.'),
          tr('This is a drawing, not anyone. How she looks, how old she is at each point and whether the parents wish for a child are not drawn from any measurement; her proportions at each age are ours.'));
        if (!tbl && far && B.f && B.faA > 0.15) body('father', tr('The father'), B.f,
          tr('The man whose sperm will be used, drawn as an outline. Nothing of his sperm is nested in an earlier generation: they are made new, from puberty on.'),
          tr('This is a drawing, not anyone. He comes into the picture once she is grown; at what age the two meet is not given, the place on the line is ours. The sperm for this egg began only about ten weeks before it is released. The sperm side is the same for sperm from a donor.'));
        // the womb and the fetus
        if (!tbl && far && B.womb) out.push({
          id: 'womb', label: tr('The daughter, a fetus'), standing: 'invented',
          shape: { type: 'circle', x: B.womb.x, y: B.womb.y, r: B.womb.ry },
          what: tr('The daughter in her mother\'s womb. In her ovary the cells that will be eggs are being made: they first appear outside the embryo, in the wall of the yolk sac near where the cord will grow, and arrive in the body in weeks 4 to 6 after her own fertilization (chapter 8 marks where); they multiply from the second to the fifth month, begin the first division from week 12 and stop in it. By the fifth month each is wrapped in a layer of cells.'),
          setting: tr('embryology textbooks (fixed specimens); no image of a fetal ovary at cell scale is held; shape of the fetus drawn from imagination'),
          how: tr('The sequence is the same in the textbooks read (Larsen, Carlson, Sadler, Moore); Larsen puts the cells in the yolk-sac wall before week 4. A son\'s germ cells settle in the same weeks, but his sperm are made new from puberty, so there is no third body to nest. This picture shows a daughter and says so.'),
          source: 'corpus note 12 §2.7; retold in Grossinger 2000, pp. 118, 504–505; corpus note 41',
        });
        // the pelvis of the growing daughter
        if (!tbl && (this.boxes?.zr ?? 1) > 1.4 && (this.boxes?.zr ?? 1) < 7 && this.Y > 2.4) {
          const G = growth(this.Y);
          out.push({
            id: 'ovary-mother', label: tr('Her ovary, where the egg waits'), standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: Math.max(G.ov, 14 / e.view.scale) },
            what: tr('The ovary where the egg waits, drawn in the pelvis of the daughter as she grows, with her womb and tubes beside it. From the earliest release, after twelve years of waiting, an egg may leave; each cycle one does.'),
            setting: tr('embryology textbooks; position and size drawn from imagination'),
            how: tr('The follicle that holds the egg just before release measures about 2 cm (Carlson), 25 mm or more (Sadler), up to 2.5 cm (Moore). The egg is released about 36 to 38 hours after the surge of a hormone, and it is not an explosion: the egg in its cloud of cells is slowly pushed out. That belongs to the next chapters.'),
            source: 'corpus note 12 §2.7',
          });
        }
        if (!tbl) {
          const rE = this.eggR ?? 8;
          out.push({
            id: 'egg', label: tr('The egg, waiting'), standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: Math.max(rE * 1.3, 8 / e.view.scale) },
            what: tr('The egg, stopped in the middle of its first division and waiting in the ovary. In the books a woman\'s egg waits about twelve to fifty years before it is released; over a whole life a few hundred are released, one in each cycle.'),
            setting: tr('embryology textbooks; the wait is not measured here, it is the books\' range'),
            how: tr('About twelve to fifty years of waiting (Carlson): the textbook\'s round figures; the medians measured in surveys are on the line of years. Counts disagree: at birth between 200,000 per ovary and about 2 million (Larsen, Sadler, Carlson, Moore, Singh; the one stated basis is Baker 1970); at puberty between about 40,000 and about 400,000; about 400 released over a life (Carlson, Moore, Singh) or fewer than 500 (Sadler). The egg does not move in this picture: it stays at the center, and the body around it changes with the years, which is our way of showing that it waits. No study shows that an egg carries any experience of the woman it came through.'),
            source: 'corpus note 12 §2.7',
          });
        }
        const G = this.sg;
        if (G && e.view.rungIndex < 4) {
          const [ax, ay] = e.toWorld(G.x0 - 30, G.top), [bx, by] = e.toWorld(G.x1 + 30, G.bottom);
          out.push({
            id: 'egg-count', label: tr('How many egg cells, at each age'), standing: 'animal', standingWords: tr('a fitted curve through counts in different women; not the count in any one woman'),
            shape: { type: 'rect', x0: Math.min(ax, bx), y0: Math.min(ay, by), x1: Math.max(ax, bx), y1: Math.max(ay, by) },
            what: tr('The number of egg cells in both of a woman\'s ovaries at the ages on the line: about 600,000 at birth, 360,000 at 13, 130,000 at 25, 70,000 at 30, 30,000 at 35, 20,000 at 40, and fewer than 2,000 at menopause. They are averages from a model, not the count in any one woman, and women differ widely.'),
            setting: tr('a model fitted to counts of resting egg cells in 325 ovaries, taken from different women at different ages, mostly after death at young ages and in surgery at older ages; nobody was followed through life'),
            how: tr('Where the numbers come from. Wallace and Kelsey (2010) pooled the counts of eight earlier studies (ages from 7 weeks after conception to 51 years, one ovary per count) and fitted one curve through them. Their averages are for one ovary: 295,000 at birth, 180,000 at 13, 65,000 at 25 and 16,000 at 35. For 30 and 40 they give only the share left of the highest number, 12 percent and 3 percent of 300,000, which is about 36,000 and 9,000. We doubled each for both ovaries and rounded, so the figures say "about." The paper does not give the count for both ovaries and does not give one for age 20. Menopause is defined in the model as fewer than 1,000 in one ovary, reached on average at 49.6 years. How far women differ: the model expects 95 percent of women to lie between 34,800 and 2,508,000 in one ovary at birth, between 21,300 and 1,512,000 at 13, 7,700 and 546,000 at 25, 1,900 and 135,000 at 35: about a factor of a hundred. Before birth: this line shows no number. The picture of the fetal ovary says "millions," which is the textbooks\' figure (nearly 7 million germ cells at the peak, Carlson; Larsen; Baker\'s count behind it was not read here). The model counts something narrower, resting egg cells, and puts its peak near 300,000 in one ovary (about 20 weeks after conception; women between 35,000 and 2,534,000), so about 600,000 in both. The two are counts of different things and are not set against each other here; that the difference lies in what is counted is a reading, which neither source states. At birth the textbooks give 600,000 to 2 million (Sadler 600,000 to 800,000, Larsen 700,000 to 2 million, Carlson and Moore about 2 million), the model about 600,000 and, for women, a range from about 70,000 to 5 million in both ovaries. At the first period the textbooks give 40,000 to 400,000; the model\'s 360,000 at 13 lies inside that. Released over a whole life: textbooks say about 400 (Carlson, Moore, Singh) or fewer than 500 (Sadler); there is no count, only arithmetic: about 450 in the United States with the assumptions of the early 1990s (first period 12.5, menopause 50.5, 13 cycles a year, less the cycles of pregnancy and nursing and about 20 without a release) and perhaps 160 for forager women (first period 16, menopause 47, six children, long nursing), both rough (Eaton and others 1994). The weeks before her birth are drawn wider than the years.'),
            source: 'corpus note 53, sections 2, 3, 7 and 11 (Wallace and Kelsey 2010; Eaton and others 1994); textbooks: Carlson, Larsen, Sadler, Moore, Singh',
          });
          const [fa, fb] = [e.toWorld(G.xa - 6, G.marksTop), e.toWorld(G.x1 + 6, G.y + 10)];
          out.push({
            id: 'fertile-years', label: tr('First period to menopause'), standing: 'animal', standingWords: tr('medians of groups of women; read from summaries in part, as the card says'),
            shape: { type: 'rect', x0: Math.min(fa[0], fb[0]), y0: Math.min(fa[1], fb[1]), x1: Math.max(fa[0], fb[0]), y1: Math.max(fa[1], fb[1]) },
            what: tr('The years in which an egg may be released, one in each cycle: from the first period to menopause. The line is heavier between the two marks, at the medians used here: a first period at about 12 to 13 and menopause at about 51. Menopause is the end of the periods.'),
            setting: tr('surveys of girls and women in Germany, the United States and many countries, and one model; the medians are for groups, not for any woman, and women vary by years either way'),
            how: tr('First period, the age at which half have had it (median). Germany: 12.8 years (KiGGS, a national health survey of children and young people; read from the summary only); it is 12.7, 12.9 and 13.0 for low, middle and high social status. United States: 12.43 years (NHANES III, 2,510 girls aged 8 to 20, read from the summary only; fewer than 1 in 10 before 11 and 9 in 10 by 13.75) and 11.9 years (NSFG 2013 to 2017, 10,590 women aged 15 to 44 who recalled their age; the mean is 12.5; about 1 in 10 had had it by 10 and 9 in 10 by 14). Three surveys, three methods and times: they show no trend between each other. In the first years the cycles often pass without an egg being released: in 622 New Zealand women, 48 percent of cycles in girls aged 10 to 14 were ones with a release, 72 percent at 20 to 24, 98 percent at 30 to 39 and 66 percent over 50 (Metcalf 1983, read from the summary only). Menopause, here 12 months without a period. United States: median 51.4 (SWAN, 14,620 women aged 40 to 55 of five ethnic groups; ages told by the women; read from the summary only). In a review of 46 studies from 24 countries, the mean over 36 of them is 48.8 (48.3 to 49.2), the studies\' own means running from 46 to 52 (Schoenaker 2014). The model of the egg counts reaches fewer than 1,000 in one ovary at 49.6 on average (women: 38.7 to 60.0); that is not an age anyone was seen at. The age at last birth, in six historical populations that did not limit births (58,051 women): median about 40 to 41 (Eijkemans 2014, read from the summary only). That is the last birth, not the last period; the two medians come from different populations and times, so the gap between them is not a measurement. The ages on the line are the woman\'s; the egg has waited a few months longer, since it formed before her birth. The heavier stretch of the line and the place of the marks are ours.'),
            source: 'corpus note 53, sections 4, 5 and 7 (KiGGS: Kahl 2007; NHANES III: Chumlea 2003; NSFG: Martinez 2020; Metcalf 1983; SWAN: Gold 2001; Schoenaker 2014; Wallace and Kelsey 2010; Eijkemans 2014)',
          });
        }
        if (tbl && this.tg) {
          const [ta, tb] = [e.toWorld(this.tg.x0, this.tg.y0), e.toWorld(this.tg.x1, this.tg.y1)];
          out.push({
            id: 'chance-table', label: tr('Chance of pregnancy by the woman\'s age'), standing: 'woman', standingWords: tr('measured in women: a study of women who planned a pregnancy, and a register'),
            shape: { type: 'rect', x0: Math.min(ta[0], tb[0]), y0: Math.min(ta[1], tb[1]), x1: Math.max(ta[0], tb[0]), y1: Math.max(ta[1], tb[1]) },
            what: tr('Two studies side by side. Danish women planning a pregnancy who became pregnant within twelve cycles of trying: 78% at 20 to 24, 83% at 25 to 29, 87% at 30 to 34, 72% at 35 to 40; none from 40, the study stops there. In Norway\'s pregnancies from 2009 to 2013, the share that ended in miscarriage: 11.3% at 20 to 24, 9.8% at 25 to 29, 10.8% at 30 to 34, 16.7% at 35 to 39, 32.2% at 40 to 44 and 53.6% at 45 and over.'),
            setting: tr('first column: 2,820 Danish women, general population, who planned a pregnancy and joined a web study from 2007; second column: all 421,201 pregnancies registered in Norway 2009 to 2013'),
            how: tr('The first column is Rothman and others 2013: women aged 18 to 40 trying for under three cycles when they joined, no known infertility, followed up to twelve cycles; pregnancies reported by the women; a life-table estimate that allows for women who left the study (466, 1,355, 791 and 208 women in the four age groups; 83% of all 2,820). They are women who chose to plan and to join, not all women, and the oldest group is small. A North American study of 2,962 couples (Wesselink 2017) reaches the 40s with another method: 55.5% within twelve cycles at 40 to 45, from 38 women (30.7 to 80.2); it is not in the table. The second column is Magnus and others 2019: 421,201 pregnancies, of which 43,803 ended in miscarriage, from registers of births, hospital contacts and induced abortions. A miscarriage is a loss before 20 weeks; the figures count induced abortions as if they would have carried the same risk (without that correction the figure at 40 to 44 is 33.2%). The lowest rate is at age 27, 9.5%; for all ages 12.8%. Losses before a pregnancy is recognized are in neither column, and the second depends on how early women recognize a pregnancy. The two columns are different studies in different groups of people and measure different things; they are not one woman\'s two chances. In the row 35 to 40 the first column covers 35 to 40 and the second 35 to 39. A figure per cycle is not shown: no single study read gives one from the early 20s to the 40s.'),
            source: 'corpus note 53, sections 6 and 8 (Rothman and others 2013, Fertility and Sterility 99; Magnus and others 2019, BMJ 364; Wesselink and others 2017)',
          });
        }
        if (!tbl && far && this.testisAt && B.faA > 0.15) out.push({
          id: 'testis', label: tr('Where sperm are made'), standing: 'invented',
          shape: { type: 'circle', x: this.testisAt[0], y: this.testisAt[1], r: 26 },
          what: tr('Sperm are made new, all the time, from puberty on: about 300 million a day, each over roughly two months before it is used. None of them was formed a generation earlier.'),
          setting: tr('embryology textbooks; position drawn from imagination'),
          how: tr('The time is given as 74 days (Larsen, Sadler), 64 days (Carlson, after Clermont 1963), 64 to 74 (Singh), around 64 (Webster) and about two months (Moore). Sadler gives about 300 million a day. No primary measurement was read.'),
          source: 'corpus note 12 §2',
        });
        // the ovary at cell scale: the sky of egg cells
        const W = this.win ?? { rx: 20, ry: 14 };
        const stopped = weekOf(this.Y) >= 12, wrapped = weekOf(this.Y) >= 20;
        if (e.view.rungIndex >= 2 && e.view.rungIndex <= 3) {
          out.push({
            id: 'ovary-cells', label: wrapped ? tr('Egg cells, each wrapped') : stopped ? tr('Egg cells, stopped mid-division') : tr('Germ cells, multiplying'),
            standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: W.rx * 1.05 },
            what: wrapped
              ? tr('By the fifth month each egg cell lies stopped in its first division and is wrapped in a single layer of cells.')
              : stopped
                ? tr('From week 12 each cell begins its first division and stops in the middle. It stays stopped for years.')
                : tr('The germ cells arrive between weeks 4 and 6 and multiply from the second to the fifth month, from a few thousand to millions.'),
            setting: tr('embryology textbooks, counted from the fertilization of the woman who was then a fetus; no image of a fetal ovary at cell scale is held; every shape here is drawn from imagination'),
            how: tr('The books agree on the sequence and not on the numbers: the peak, nearly 7 million, is placed at the fifth month (Larsen, Sadler, Carlson) or the sixth (Moore); the stop is "almost immediately" (Larsen) or "in the early months after birth" (Carlson). Most cells are lost again before birth, and only a few hundred are ever released. Here each point of light stands for about a thousand egg cells.'),
            source: 'corpus note 12 §2.7',
          });
          out.push({
            id: 'ovary-sky', label: tr('The points of light'), standing: 'invented',
            shape: { type: 'circle', x: 0, y: 0, r: W.rx * 0.78 },
            what: tr('Each point of light stands for about a thousand egg cells. Before birth the sky is at its densest, for the millions the books name; then it thins as the years pass, following the counts on the line below: about 600,000 egg cells at birth, 360,000 at 13, 130,000 at 25, fewer than 2,000 at menopause. The one lit light at the center is the egg this chapter follows.'),
            setting: tr('the counts are averages from a model fitted to counts in 325 ovaries (not the count in any one woman); the sky is our way of showing a number'),
            how: tr('A few hundred points stand for hundreds of thousands of cells, so no point is a counted cell and their places are ours. Between two ages on the line the number of points is a smooth fall between the two figures, drawn by us. Before birth, nothing here is a count: it is the textbooks\' "millions" shown as the densest sky. Most egg cells are lost without being released; that loss is what thins the sky.'),
            source: 'corpus note 53, sections 2 and 7 (Wallace and Kelsey 2010); corpus note 12 §2.7',
          });
          if (this.moonAt) out.push({
            id: 'moon', label: tr('The moon: one cycle'), standing: 'invented',
            shape: { type: 'circle', x: this.moonAt[0], y: this.moonAt[1], r: this.moonAt[2] * 2.6 },
            what: tr('The small moon stands for one cycle. From the first period to menopause it passes once in each cycle, and with each passage one light rises out of the sky: the one egg released in that cycle. In a whole life a few hundred are released.'),
            setting: tr('the cycle drawn as 28 days is ours; the textbooks give about 400 eggs released over a life (Carlson, Moore, Singh) or fewer than 500 (Sadler); the count is arithmetic, not a measured number'),
            how: tr('On the decades clock a cycle lasts a fraction of a second, so the moon only pulses softly; on the weeks clock it crosses the sky once in about nineteen seconds. The light that rises is not one of the points that thin out: most egg cells are lost without ever being released.'),
            source: 'corpus note 12 §2.7; corpus note 53, section 3 (Eaton and others 1994)',
          });
        }
        // the sperm in the making
        const [sx, sy] = SPERM_WORLD;
        out.push({
          id: 'sperm-steps', label: tr('A sperm in the making'), standing: 'invented',
          shape: { type: 'rect', x0: sx - 310, y0: sy - 130, x1: sx + 310, y1: sy + 90 },
          what: tr('One sperm, from a round cell to a finished sperm over about ten weeks. The steps are drawn in six, of our own.'),
          setting: tr('embryology textbooks; the steps and their shapes are drawn from imagination'),
          how: tr('The books give only the whole time, 64 to 74 days, and they disagree on the figure: 74 (Larsen, Sadler), 64 (Carlson, after Clermont 1963), 64 to 74 (Singh), around 64 (Webster), about two months (Moore). The finished sperm is drawn in pencil at about 3 times its size; the real one is about 55 micrometers long.'),
          source: 'corpus note 12 §2',
        });
        for (const id of ['egg', 'moon']) { const i = out.findIndex((o) => o.id === id); if (i >= 0) out.push(out.splice(i, 1)[0]); } // the egg and the moon lie on top
        return out;
      },

      // U is the position on the line; an older address gives her years as Y instead
      state() { return { ...grab(this, ['U', 'D']), tb: this.tb ? 1 : 0, r: (this.reachedY ? 1 : 0) | (this.reachedD ? 2 : 0) }; },
      restore(s) {
        if (s.U === undefined && Number.isFinite(s.Y)) this.Y = Math.max(0, s.Y);
        put(this, s, { U: [0, 1], D: [0, D_MAX] });
        const r = s.r | 0;
        this.reachedY = s.U !== undefined && !!(r & 1);
        this.reachedD = !!(r & 2);
        this.mark();
        this.tb = Number(s.tb) >= 0.5 ? 1 : 0;
        this.dragAt = -99;
      },

      describe(e) {
        const r = e.view.rungIndex;
        const y = Math.round(this.Y), W = Math.floor(weekOf(this.Y) + 1e-6), unborn = this.B <= 0;
        const when = unborn ? tr('Week {w} after the daughter\'s own fertilization.', { w: fmtNum(W) }) : this.B < 1 ? tr('Her birth.') : trn(y, 'Her age: {n} year.', 'Her age: {n} years.');
        if (r === 1) {
          if (this.B < 1) return `${when} ${tr('The womb of the mother\'s mother, and in it the daughter, unborn, curled up. In the daughter\'s ovary, at the centre of the picture, lie the cells that will be eggs; the egg this chapter follows is there.')} ${unborn ? capAt(W) : tr('The mother\'s mother moves aside; the egg stays where it is.')}`;
          return `${when} ${this.Y > 2.4 ? tr('The daughter, close, with her womb, her tubes and the ovary at the centre of the picture, where the egg waits.') : tr('The daughter, close; the egg waits in her ovary, at the centre of the picture.')} ${tr('The egg has not moved; the body round it has grown.')}`;
        }
        if (r === 2 || r === 3) {
          const intro = r === 3
            ? (W >= 12
              ? (W >= 20 ? tr('The one egg at the center of the ovary, drawn large: a cell stopped in the middle of its first division, wrapped in one layer of cells.') : tr('The one egg at the center of the ovary, drawn large: a cell stopped in the middle of its first division, not yet wrapped.'))
              : (W >= 20 ? tr('The one egg at the center of the ovary, drawn large: a germ cell, wrapped in one layer of cells.') : tr('The one egg at the center of the ovary, drawn large: a germ cell, not yet wrapped.')))
            : tr('The ovary as a night sky: each egg cell a point of light on a deep dusk-colored ground, one lit light at the center, this egg.');
          if (unborn) return `${intro} ${when} ${capAt(W)} ${tr('Drawn from imagination; each point stands for about a thousand egg cells, so a few hundred points stand for millions.')}`;
          const now = countWords(this.Y);
          const moon = this.Y >= Y_FIRST && this.Y < Y_MAX ? ' ' + tr('A small moon passes in each cycle, and one light rises out of the sky with each passage.') : '';
          return `${intro} ${now ? tr('At this age: {now}.', { now }) + ' ' : ''}${tr('The sky thins as the counts fall, from the densest before birth to a few points at menopause; each point stands for about a thousand egg cells.')}${moon}`;
        }
        if (r === 4) {
          const d = Math.round(this.D);
          return trn(d, 'One sperm in the making, in six steps of our own, {n} day in. The books give 64 or 74 days in all, and about 300 million begin each day.', 'One sperm in the making, in six steps of our own, {n} days in. The books give 64 or 74 days in all, and about 300 million begin each day.');
        }
        if (this.showTable(e)) return tr('A table, Chance of pregnancy by the woman\'s age, from two studies. Danish women planning a pregnancy, 2,820 of them: pregnant within twelve cycles of trying 78% at 20 to 24, 83% at 25 to 29, 87% at 30 to 34, 72% at 35 to 40, no data from 40. Norway, 421,201 registered pregnancies, 2009 to 2013: ended in miscarriage 11.3% at 20 to 24, 9.8% at 25 to 29, 10.8% at 30 to 34, 16.7% at 35 to 39, 32.2% at 40 to 44, 53.6% at 45 and over. Different studies, different groups, different things counted. The years stand still while the table shows.');
        const cnt = tr('Along the line of years, with the first period at a median of about 12 to 13 and menopause at about 51, stand the egg cells in both ovaries at each age, averages from a model fitted to counts in 325 ovaries: about 600,000 at birth, 360,000 at 13, 130,000 at 25, 70,000 at 30, 30,000 at 35, 20,000 at 40, fewer than 2,000 at menopause; women differ widely. A few hundred eggs are released in all.');
        const now = countWords(this.Y);
        const at = now ? tr('At this age: {now}.', { now }) + ' ' : '';
        const father = this.Y >= Y_FATHER[1] ? ' ' + tr('The father stands beside her; the sperm for this egg began about 64 to 74 days before it is released.') : '';
        if (unborn) return `${when} ${tr('The egg is at the centre of the picture and stays there. Around it the daughter, unborn, curled in the womb of her mother, the mother\'s mother, whose belly grows with the weeks.')} ${capAt(W)} ${cnt}`;
        if (this.B < 1) return `${when} ${tr('The egg stays where it is. The mother\'s mother moves aside, and the daughter, out of her, becomes the centre of the picture.')} ${at}${cnt}`;
        if (y < 12) return `${when} ${tr('The egg waits in mid-division at the centre of the picture; it does not move. The daughter has come out of her mother and grows round it.')} ${at}${cnt}`;
        if (y >= Y_MAX) return `${when} ${tr('The egg has waited her whole life, to about the age of menopause, when the periods end. It is still at the centre of the picture, in the body of the woman it formed in, who has grown older.')}${father} ${at}${cnt}`;
        return `${when} ${tr('The egg waits at the centre of the picture, in the body of the woman, grown. From the first period an egg may be released, one in each cycle.')}${father} ${at}${cnt}`;
      },

      done() { return this.reachedY || this.reachedD; },

      // ------------------------------------------------------------- play
      actions(e) {
        const r = e.view.rungIndex;
        if (r === 4) return [{ id: 'earlier', label: tr('Earlier'), disabled: this.D <= 0.01 }, { id: 'later', label: tr('Later'), disabled: this.D >= D_MAX - 0.01 }];
        const yrs = [{ id: 'earlier', label: tr('Earlier'), disabled: this.U <= 0.001 }, { id: 'later', label: tr('Later'), disabled: this.U >= 0.999 }];
        return r === 0 ? [...yrs, { id: 'numbers', label: tr('The numbers'), pressed: this.tb === 1 }] : yrs;
      },
      onAction(id, e) {
        const r = e.view.rungIndex;
        if (id === 'numbers') { this.tb = this.tb ? 0 : 1; return; }
        const step = (stops, cur, eps) => (id === 'later' ? (stops.find((x) => x > cur + eps) ?? stops[stops.length - 1]) : ([...stops].reverse().find((x) => x < cur - eps) ?? 0));
        if (r === 4) this.D = step([0, D_SHORT, D_MAX], this.D, 0.05);
        else this.U = step([0, uOfWeek(12), uOfWeek(20), uOfWeek(37.5), U_BORN, ...[6, 13, 25, 30, 35, 40].map(uOfAge), 1], this.U, 0.002);
        this.mark();
        this.dragAt = this.life + 1.5;
      },
      onDrag(p, e) {
        if (p.phase === 'end') { this.dragAt = this.life - 0.5; return; }
        this.dragAt = this.life;
        if (p.phase === 'start') return;
        const r = e.view.rungIndex;
        const d = (p.dx * p.scale) / (0.8 * e.width);
        if (r === 4) this.D = clamp(this.D + d * D_MAX, 0, D_MAX); else this.U = clamp(this.U + d, 0, 1);
        this.mark();
      },
    };
  },
};
export default SCENE;
