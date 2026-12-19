// SPDX-License-Identifier: AGPL-3.0-or-later
//
// OWNER: dev sheet, no scene (importers: index.js)
// ?scene=figures - a developer's test sheet for the shared figures
// (figures.js): the sperm at three sizes and in two wave phases, the egg with
// its optional extras, the cloud loosened 0, 0.5 and 1; then (figures2.js) the conceptus of days 1-6, the whole
// child at three moments, and the side-view silhouette at several curls.

import { PALETTE } from '../draw/paper.js';
import { drawEgg, drawCloud, drawSperm, makeCloudCells, PERIVITELLINE_GAP } from './figures.js';
import { drawConceptus, drawWholeChild, drawFetusSide } from './figures2.js';
import { drawBody, drawCord, cordRoute, drawPlacentaSection, drawPlacentaDisc, bodyGeometry } from './body.js';

export default {
  id: 'figures',
  title: 'The shared figures',
  blurb: 'Developer test sheet',
  built: true,
  dev: true,
  clocks: [{ id: 'real', label: 'As it happens', rate: 1, sentence: 'Nothing moves.' }],
  defaultClock: 'real',
  rungs: [
    { id: 'sperm', label: 'Sperm', x: 0, y: -300, span: 2400, spanUm: null },
    { id: 'egg', label: 'Egg and cloud', x: 100, y: 100, span: 1500, spanUm: null },
    { id: 'conceptus', label: 'Days 1 to 6', x: 0, y: 0, span: 780, spanUm: null },
    { id: 'child', label: 'The whole child', x: 20, y: 40, span: 1150, spanUm: null },
    { id: 'side', label: 'Side view', x: 0, y: 0, span: 900, spanUm: null },
    { id: 'body', label: 'The body, six ages', x: 0, y: 0, span: 1500, spanUm: null },
    { id: 'poses', label: 'The body, poses', x: 0, y: 0, span: 1000, spanUm: null },
    { id: 'periphery', label: 'Cord and placenta', x: 0, y: 0, span: 900, spanUm: null },
  ],
  defaultRung: 0,
  factoids: [],
  hard: [],
  invented: ['the whole sheet is a test'],
  create(env) {
    const cells = makeCloudCells(env.rng);
    return {
      update() {},
      draw(g, e) {
        const h = e.hand, sc = e.view.scale;
        const lab = (t, x, y) => h.label(t, x, y, { size: 12, align: 'center', key: 'l' + t });
        const px = (n) => n / sc / 54.5; // magnification giving n px of sperm length
        const ri = e.view.rungIndex;
        if (ri >= 5) { this.drawBodySheet(e, ri - 5); return; }
        if (ri === 2) {
          const L2 = (txt, x, y) => h.label(txt, x, y, { size: 12, align: 'center', key: 'cl' + txt });
          const row = [['egg', 'one cell'], ['cells2', '2 cells'], ['cells4', '4 cells'], ['cells8', '8 cells']];
          row.forEach(([s, n], i) => { drawConceptus(e, { x: -285 + i * 190, y: -150, stage: s, key: 'a' + s, tag: i === 1 ? true : false }); L2(n, -285 + i * 190, -150 + 100); });
          [['morula', 'morula', 0], ['blastocyst', 'blastocyst', 0], ['hatching', 'hatching, begun', 0.3], ['hatching', 'hatching, nearly out', 0.85]].forEach(([s, n, hv], i) => {
            drawConceptus(e, { x: -285 + i * 190, y: 140, stage: s, key: 'b' + i, hatch: hv, tag: false });
            L2(n, -285 + i * 190, 140 + 100);
          });
        } else if (ri === 3) {
          const L3 = (txt, x, y) => h.label(txt, x, y, { size: 12, align: 'center', key: 'wl' + txt });
          // week 6: sac 19 mm, embryo 3.5 mm, yolk sac 3.7 mm (living, IVF-dated, weeks from the last period; note 31 s3a)
          drawWholeChild(e, { x: -400, y: -40, unit: 11, sacMm: 19, embryoMm: 3.5, yolkMm: 3.7, curl: 0.95, headFrac: 0.45, tail: true, standing: 'woman', key: 'w6' });
          L3('week 6: sac 19 mm, embryo 3.5 mm, yolk sac 3.7 mm', -400, 120);
          L3('(drawn 11 times as large; standing passed as woman, to see the line)', -400, 140);
          // week 10: sac 46.5 mm, embryo 34.5 mm, yolk sac 5.3 mm; the amnion size is a figure of this sheet's own (invented)
          drawWholeChild(e, { x: 0, y: -40, unit: 5.2, sacMm: 46.5, embryoMm: 34.5, yolkMm: 5.3, amnionMm: 40, amnionInvented: true, curl: 0.55, headFrac: 0.4, limbs: 'arms', eye: true, key: 'w10' });
          L3('week 10: sac 46.5 mm, embryo 34.5 mm, yolk sac 5.3 mm;', 0, 220);
          L3('amnion size invented; drawn 5.2 times as large', 0, 240);
          // term: placenta about 200 mm across, thickness about 30 mm, crown-rump 355 mm, cord about 600 mm (note 31 s4c; note 07 s2f; note 23 s3)
          drawWholeChild(e, { x: 420, y: -20, unit: 0.85, embryoMm: 355, placentaMm: 200, placentaThickMm: 30, cordMm: 600, curl: 0.5, headFrac: 0.27, limbs: 'full', eye: true, placentaAngle: -0.9, key: 'wt' });
          L3('term: placenta 200 mm, fetus 355 mm, cord 600 mm;', 420, 300);
          L3('no sac size is drawn; drawn 0.85 times', 420, 320);
        } else if (ri === 4) {
          const L4 = (txt, x, y) => h.label(txt, x, y, { size: 12, align: 'center', key: 'sl' + txt });
          [[0.95, 0.45, false, 'curl 0.95, head 0.45'], [0.7, 0.4, 'buds', 'curl 0.7, buds'], [0.5, 0.34, 'arms', 'curl 0.5, arms'], [0.3, 0.28, 'full', 'curl 0.3, full limbs']].forEach(([cu, hf, lm, n], i) => {
            drawFetusSide(e, { x: -330 + i * 220, y: -80, length: 150, curl: cu, headFrac: hf, limbs: lm, tail: i < 2, eye: i > 1, key: 'f' + i });
            L4(n, -330 + i * 220, 40);
          });
          drawFetusSide(e, { x: -110, y: 200, length: 150, curl: 0.6, headFrac: 0.36, limbs: 'arms', standing: 'woman', eye: true, key: 'fw' });
          L4('the same, standing passed as woman', -110, 330);
          drawFetusSide(e, { x: 190, y: 200, length: 150, curl: 0.6, headFrac: 0.36, limbs: 'arms', angle: -0.6, flip: true, eye: true, key: 'ff' });
          L4('turned and mirrored', 190, 330);
        } else if (ri === 0) {
          // sperm at about 6, 60 and 300 px long, two wave phases each
          [[-1650, 6], [-1250, 60], [-450, 300]].forEach(([x, n], i) => {
            const mag = px(n);
            [0, 0.4].forEach((ph, j) => drawSperm(e, { x: x + (n > 100 ? 1000 : 0), y: -650 + j * (n > 100 ? 230 : 90), angle: 0, phase: ph, key: 's' + i + j, mag }));
            lab(`${n} px long`, x + (n > 100 ? 600 : 0), -780);
          });
          // the same sperm in other hands (about 110 px long)
          ['woman', 'invented', 'lineage'].forEach((st, i) => {
            drawSperm(e, { x: -1500 + i * 700 + 400, y: 150, angle: 0, phase: 0.2, key: 'h' + st, mag: px(110), standing: st });
            lab(st, -1500 + i * 700 + 200, 300);
          });
        } else {
          drawEgg(e, { x: -600, y: -250, key: 'e1', tag: true });
          drawEgg(e, { x: -300, y: -250, key: 'e2', gap: PERIVITELLINE_GAP, polarBody: true, tag: false });
          drawEgg(e, { x: 0, y: -250, key: 'e3', zonaTint: { color: PALETTE.clay, amount: 1 }, tag: false });
          lab('plain', -600, -130); lab('gap + polar body', -300, -130); lab('zona tinted', 0, -130);
          [0, 0.5, 1].forEach((lo, i) => {
            const x = -450 + i * 450;
            drawCloud(e, { x, y: 250, cells, life: 0, loosen: lo, key: 'c' + i });
            drawEgg(e, { x, y: 250, key: 'ce' + i, tag: false });
            lab('loosen ' + lo, x, 520);
          });
        }
      },
      // the shared body (body.js): six ages, the poses, the cord and the placenta
      drawBodySheet(e, page) {
        const h = e.hand;
        const lab = (t, x, y, o = {}) => h.label(t, x, y, { size: 12, align: 'center', key: 'bl' + t + x + y, ...o });
        if (page === 0) {
          // weeks since fertilisation; lengths: chapter 10's day 58 (28.8 mm, preserved specimens) and chapter 11's crown-rump line
          const ages = [[8.3, 28.8, 'day 58, 28.8 mm'], [10, 65, '10 weeks, 65 mm'], [16, 130, '16 weeks, 130 mm'], [22, 213, '22 weeks, 213 mm'], [30, 287, '30 weeks, 287 mm'], [38, 355, '38 weeks, 355 mm']];
          let x = -700;
          ages.forEach(([w, L, t], i) => {
            drawBody(e, { x, y: -240, lengthMm: L, weeks: w, pose: i < 4 ? 'curled' : 'term', key: 'a' + i });
            lab(t, x, -240 + Math.max(L * 0.75, 40) + 8);
            x += Math.max(L * 0.8, 70) + 80 + (i < 5 ? Math.max(ages[i + 1][1] * 0.4, 30) : 0);
          });
          lab('true relative sizes (crown to rump), weeks since fertilisation', 0, -440);
          // each at the same height
          ages.forEach(([w, L, t], i) => {
            const sc = 230 / L;
            drawBody(e, { x: -625 + i * 250, y: 200, lengthMm: L, scale: sc, weeks: w, pose: i < 4 ? 'curled' : 'term', key: 'b' + i });
            lab(w + ' weeks', -625 + i * 250, 380);
          });
          lab('each drawn at the same height', 0, 430);
        } else if (page === 1) {
          const poses = [['curled', 'curled, floating'], ['term', 'curled, at term'], ['descend', 'chin on chest'], ['extend', 'head tipping back'], ['born', 'born'], ['prone', 'lying prone, knees drawn up']];
          poses.forEach(([p, t], i) => {
            const cx = -420 + (i % 3) * 420, cy = -200 + Math.floor(i / 3) * 400;
            drawBody(e, { x: cx, y: cy, lengthMm: 300, weeks: 38, pose: p, key: 'p' + i, angle: p === 'born' ? 0 : 0 });
            lab(t, cx, cy + 215);
          });
        } else {
          // a section: term child, the cord, the placenta on a curved wall with its membranes
          const wall = [];
          for (let i = 0; i <= 14; i++) { const a = Math.PI + 0.9 + (i / 14) * 0.9; wall.push([Math.cos(a) * 330, Math.sin(a) * 280]); }
          const rest = [];
          for (let i = 15; i <= 40; i++) { const a = Math.PI + 0.9 + 0.9 + ((i - 14) / 26) * 4.2; rest.push([Math.cos(a) * 330, Math.sin(a) * 280]); }
          const memA = [wall[0]].concat(rest.slice().reverse().slice(0, 14)).map(([x, y]) => [x * 0.985, y * 0.985]);
          const memB = [wall[wall.length - 1]].concat(rest.slice(0, 14)).map(([x, y]) => [x * 0.985, y * 0.985]);
          h.stroke(wall.concat(rest), { key: 'wallA', standing: 'invented', alpha: 0.5, tag: false });
          const pl = drawPlacentaSection(e, { wall, centre: [0, 0], thickness: 34, cordAt: 0.5, key: 'sp', membranes: [memA.slice(0, 12), memB.slice(0, 12)] });
          const B = drawBody(e, { x: 40, y: 20, lengthMm: 330, weeks: 38, pose: 'term', angle: 1.2, mirror: true, key: 'sb' });
          const path = cordRoute(B.belly, pl.insertion, { dirA: B.bellyN, dirB: [-pl.inward[0], -pl.inward[1]], length: 600, maxR: 70 });
          drawCord(e, path, { width: 12, key: 'sc', pitch: 50 });
          lab('the child, its cord and the placenta with the membranes, in section', 0, -330);
          drawPlacentaDisc(e, { x: 520, y: 60, r: 130, tilt: 0.62, rot: 0.2, key: 'sd', cool: 0.2 });
          lab('the placenta as born, fetal face up', 520, 210);
        }
      },
      elements() { return []; },
      describe() { return 'A test sheet (the later pages show the conceptus of days one to six, the whole child at three moments and the side-view silhouette) of the shared figures: sperm at three sizes, the egg with optional extras, and the cloud at three degrees of loosening.'; },
      done() { return false; },
    };
  },
};
