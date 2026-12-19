// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 12 - Birth: the words, the small plans and the strip (split out of c12.js; its header there holds the sources).
// What belongs here: the methods that lay out and draw what stands beside and under the picture: the words of the step, the plans, chart,
// ruler, gauge, the page along the canal and the time strip. They are mixed into the scene object (`...PANELS` in c12.js create()), so `this`
// is the scene: they use this.G(), this.e, this.layout() and the like. Nothing here is state.

import { fmtNum, tr } from '../i18n/i18n.js';
import { fitRung, holdFor } from './state.js';
import { PALETTE } from '../draw/paper.js';
import { clamp, clamp01, lerp, smoothstep } from '../draw/geom.js';
import { crayonWords } from '../draw/hand.js';
import { joinLines, textWidth, thinLabels, wrapText } from '../draw/measure.js';
import { BONE_K, drawCanal, pelvisGeom, ringRel } from './figures-birth.js';
import { MONS, SEAT, offs, toW, wombPoly } from './c12-geom.js';
import { CM_H, PHASES, PH_Q, SIDE_ROWS, SUB, T_FULL, U_END, X_ADM, X_FULL, qOf, qsOfX, readLines, readTwo, readoutOf, uOf, xOfQs, xOfT, xOfU } from './c12-plan.js';

export const PANELS = {
  wrapWords(text, w, size, chars, hand) { return wrapText(text, w, size, { chars, hand }); },

  // ------------------------------------------------------------ the school's four steps: marks, words, places
  // where the block with the name of the step stands, and (layer of voices on) where its reading stands; in screen px
  phaseLayout(e, free, Lo) { return Lo.blk ? { blk: Lo.blk, read: Lo.read } : null; },

  // width of crayon words (measure.js memoizes it)
  measure(text, size) { return textWidth(text, size, 'crayon'); },
  // handwriting in crayon, written once per (text, size) and kept by hand.js (crayonWords): draw stays a function of the state
  crayonAt(g, e, key, text, x, y, size, alpha, align) {
    const c = crayonWords(e, 'c12', key, text, size);
    const x0 = align === 'center' ? x - c.w / 2 : align === 'right' ? x - c.w : x;
    g.save();
    g.globalAlpha = alpha;
    g.drawImage(c.cv, x0, y, c.w, c.h);
    g.restore();
    return { x: x0, y, w: c.w, h: c.h };
  },
  // the words of this moment, where the layout put them: the school's step (crayon), what happens now (plain), the reading (crayon)
  drawTexts(g, e, Lo, G) {
    const h = e.hand, T = Lo.text;
    if (T.title && T.title.plain) { // the first stage: its own title, in the plain hand
      const t = T.title;
      (t.lines || [t.name]).forEach((ln, i) => h.label(ln, t.x, t.y + t.size - 1 + i * t.lh, { key: i ? 'b0.' + i : 'b0', size: t.size, alpha: 0.95 }));
    } else if (T.title) {
      const t = T.title;
      if (t.small0) this.crayonAt(g, e, 'b1', t.small0.text, t.small0.x, t.small0.y, t.small0.size, 0.9, 'left');
      const nm = this.crayonAt(g, e, 'b2.' + t.n + '.' + t.size, t.name, t.x, t.y, t.size, 1, 'left');
      h.stroke([[t.x + 2, t.y + nm.h + 1], [t.x + nm.w * 0.9, t.y + nm.h + 2.5]], { key: 'b3', standing: 'lineage', weight: 0.3, alpha: 0.8, tag: false, smooth: false });
      if (t.own) this.crayonAt(g, e, 'b4.' + t.n + Lo.mode, t.own.text, t.own.x, t.own.y, t.own.size, 0.9, 'left');
      if (t.now) h.label(t.now.text, t.now.x, t.now.y, { key: 'b5', size: t.now.size, alpha: 0.85 });
    }
    T.cap.lines.forEach((ln, i) => h.label(ln, T.cap.x, T.cap.y + i * T.cap.lh, { key: 'cap' + (G.full ? 2 : 1) + '.' + i, size: T.cap.size, alpha: 0.9 }));
    const r = Lo.read;
    if (r) r.lines.forEach((ln, i) => this.crayonAt(g, e, 'rd' + G.ph + '.' + i + Lo.mode, ln, r.x, r.y + i * r.lh, r.size, 0.95, 'left'));
  },
  // the four steps on the line (in the second stage's part of it): a crayon tick at each beginning, the names between where all of
  // them fit, else the numbers alone, the current one larger (always the numbers on a phone)
  drawPhaseStrip(e, G, L, nr) {
    e.screen((g) => {
      const h = e.hand, cur = G.ph, X = (i) => L.xOf(xOfQs(PH_Q[i]));
      for (let i = 0; i < 5; i++) {
        const x = X(i);
        h.stroke([[x, L.y - 9], [x + 1.5, L.y + 9]], { key: 'pm' + i, standing: 'lineage', weight: 0.6, alpha: i === cur || i === cur + 1 ? 0.95 : 0.55, tag: false, smooth: false });
      }
      const fk = nr + '|' + Math.round(L.x0) + '|' + Math.round(L.x1);
      if (this._fitsK !== fk) { this._fitsK = fk; this._fits = !nr && [0, 1, 2, 3].every((i) => this.measure((i + 1) + '  ' + PHASES[i].name, 13) + 10 < X(i + 1) - X(i)); } // all names, or all numbers
      const fits = this._fits;
      for (let i = 0; i < 4; i++) {
        const xa = X(i), xb = X(i + 1);
        const on = i === cur;
        const long = (i + 1) + '  ' + PHASES[i].name;
        const t = fits ? long : String(i + 1);
        const w = this.crayonAt(g, e, 'pn' + i + (fits ? 'l' : 's'), t, (xa + xb) / 2, L.y + (nr && on ? 6 : 8), fits ? 13 : on ? 19 : 14, on ? 1 : 0.6, 'center');
        if (on && fits) h.stroke([[w.x + 1, L.y + 8 + w.h - 1], [w.x + w.w - 2, L.y + 8 + w.h - 0.5]], { key: 'pu' + i, standing: 'lineage', weight: 0.25, alpha: 0.8, tag: false, smooth: false });
      }
    });
  },

  // WHERE THINGS STAND (screen px); the plate, her body with the child, is the largest thing in the picture's area. Three ways:
  //   side   (a wide screen, rungs "Her body" and "The cord" in the opening and in the first three steps, where the plate is tall):
  //          the plate at the left as tall as the area, a column at its right with the step's name, the small plans, the line of
  //          what happens now and (layer of voices on) the school's reading;
  //   top    (a wide screen otherwise, where the plate is wide): the step's name, what happens now and the reading in a band over the
  //          whole width, the ruler at the band's right end, the small plan as an inset in the corner of the plate that lies furthest
  //          from the child's way and the bones;
  //   narrow (a phone): the step's name and one line of what happens over the plate, one small plan at a time as an inset in such a
  //          corner; the rest is in the cards.
  layout(free) {
    const G = this.G(), e = this.e;
    const voices = !!(e.regions && e.regions.voices), rung = e.view ? e.view.rungIndex : 0;
    const narrow = free.w < 600;
    const cap = this.caption(G), sub = G.full && G.ph === 3 && G.sub >= 0 ? SUB[G.sub] : null;
    const onPage = rung === 3;
    const mode = narrow ? 'n' : (rung === 0 || rung === 2) && !(G.full && G.ph === 3) ? 's' : 't';
    const want = onPage ? (narrow ? ['gauge'] : G.full ? ['ruler'] : []) : G.full ? (G.q >= 0.94 ? (narrow ? ['ruler'] : ['ruler', 'gauge']) : ['plan', 'ruler', 'gauge']) : G.T < 4.2 ? ['chart', 'gauge'] : ['gauge'];
    const fitK = this._fitKey || '';
    const key = [free.x0, free.y0, free.x1, free.y1, mode, G.stage, G.pre, G.ph, G.sub, cap, voices, rung, this.panelIx, want.join(), e.width, e.height, fitK].join('|');
    if (this._loKey === key) return this._lo;
    const ph = G.full ? PHASES[G.ph] : null;
    const ch = (n) => Math.ceil(n * 1.5); // the height of a crayon line of this size
    let Lo;
    if (mode === 's') {
      const cw = Math.min(300, Math.max(270, Math.round(free.w * 0.36))), cx = free.x1 - 8 - cw;
      const area = { x0: free.x0 + 8, x1: cx - 14, y0: free.y0 + 4, y1: free.y1 - 4 };
      const y0 = free.y0 + 8, avail = free.y1 - 4 - y0;
      let title = null, blk = null, y = y0;
      if (G.full) {
        title = { n: ph.n, name: ph.name, x: cx, y: y0 + 17, size: 21, small0: { text: tr('step {n} of the school’s four', { n: ph.n }), x: cx, y: y0, size: 12 }, own: { text: ph.own, x: cx, y: y0 + 21 + ch(21), size: 12.5 }, now: sub ? { text: tr('now: {name}', { name: sub.low }), x: cx + 2, y: y0 + 21 + ch(21) + ch(12.5) + 10, size: 12.5 } : null };
        blk = { x: cx, y: y0, w: cw, h: 80 };
        y = y0 + 92;
      } else { // the first stage: its own title, in the plain hand
        const name = this.openTitle(G), tl = this.wrapWords(name, cw, 19), more = (tl.length - 1) * 23; // (a long title takes a second line)
        title = { plain: true, name, lines: tl, lh: 23, x: cx, y: y0, size: 19 };
        blk = { x: cx, y: y0, w: cw, h: 28 + more };
        y = y0 + 38 + more;
      }
      const compact = avail - (y - y0) < 395;
      const H = compact ? { chart: 128, plan: 176, ruler: 62, gauge: 50 } : { chart: 132, plan: 190, ruler: 72, gauge: 58 };
      if (cw < 300) H.plan = 170; // a narrower column: the plan drawn smaller (kind 'side')
      H.ruler += this.rulerLines(cw).extra; // (a heading that takes two lines)
      const room = avail - (y - y0) - (G.full ? 72 + (voices ? 72 : 0) : 60);
      const w2 = want.slice(), sum = () => w2.reduce((a, id) => a + H[id] + (compact ? 6 : 16), 0);
      for (const id of ['gauge', 'ruler']) if (sum() > room && w2.length > 1 && w2.includes(id)) w2.splice(w2.indexOf(id), 1);
      let lines = this.wrapWords(cap, cw, 14, Math.floor(cw / 7.9)), csz = 14, clh = 17;
      const rLines = voices && G.full ? this.wrapWords(ph.reading, cw, 12.5, Math.floor(cw / 6), 'crayon') : null;
      // (words longer than the room kept for them, as in a longer language: the gauge, then the ruler give way)
      // (and if they still do not fit, what happens now is written a size smaller, 13 px)
      const words = () => 16 + (lines.length - 1) * clh + (rLines ? 4 + rLines.length * 17 : 0);
      for (const id of ['gauge', 'ruler']) if (sum() + words() > avail - (y - y0) && w2.length > 1 && w2.includes(id)) w2.splice(w2.indexOf(id), 1);
      if (sum() + words() > avail - (y - y0)) { csz = 13; clh = 16; lines = this.wrapWords(cap, cw, csz, Math.floor(cw / 7.3)); }
      const panels = [];
      for (const id of w2) { panels.push({ id, x: cx, y, w: cw, h: H[id], kind: cw < 300 ? 'side' : compact ? 'compact' : 'full' }); y += H[id] + (compact ? 6 : 16); }
      const cy = y + (panels.length ? (compact ? 12 : 4) : 10); // (compact: clear of the gauge's words, which reach the foot of its box)
      const capT = { lines, x: cx, y: cy, size: csz, lh: clh, w: cw };
      const read = rLines ? { x: cx, y: cy + lines.length * clh + 4, w: cw, lines: rLines, size: 12.5, lh: 17 } : null;
      Lo = { area, panels, blk, read, text: { title, cap: capT }, col: { x: cx, y: y0, w: cw, avail } };
    } else {
      // the band over the plate (top) or over the picture (narrow)
      const hx = free.x0 + 8, rulerOn = mode === 't' && want.includes('ruler'), rw = 280;
      // (in the opening the band is as narrow as it will be beside the ruler of the second stage, so that its height carries over)
      const hw = free.x1 - 8 - hx - (rulerOn || (mode === 't' && !G.full) ? rw + 16 : 0);
      const bandOf = (Gx) => {
        const phx = Gx.full ? PHASES[Gx.ph] : null, subx = Gx.full && Gx.ph === 3 && Gx.sub >= 0 ? SUB[Gx.sub] : null, capx = this.caption(Gx);
        let y = free.y0 + (narrow ? 2 : 4), title = null, blk = null;
        if (Gx.full) {
          const size = narrow ? 17 : 19, nmW = this.measure(phx.name, size) + 6;
          const ownT = narrow ? null : tr('step {n} of the school’s four  ·  {own}', { n: phx.n, own: phx.own }), ownW = ownT ? this.measure(ownT, 12) + 6 : 0;
          const same = ownT && nmW + 16 + ownW <= hw;
          title = { n: phx.n, name: phx.name, x: hx, y, size, small0: null, own: ownT ? { text: ownT, x: same ? hx + nmW + 16 : hx, y: same ? y + 8 : y + ch(size) + 4, size: 12 } : null, now: null };
          const th = ch(size) + (ownT && !same ? ch(12) + 4 : 0) + 4;
          blk = { x: hx, y, w: same ? nmW + 16 + ownW : Math.max(nmW, ownW), h: th };
          y += th;
        } else { // the first stage: its own title, in the plain hand
          const size = narrow ? 16 : 19, name = this.openTitle(Gx), tl = this.wrapWords(name, hw, size), lh = Math.round(size * 1.2);
          title = { plain: true, name, lines: tl, lh, x: hx, y, size };
          const th = ch(size) + 4 + (tl.length - 1) * lh;
          blk = { x: hx, y, w: Math.max(...tl.map((t) => Math.max(t.length * size * 0.5, textWidth(t, size)))) + 8, h: th };
          y += th;
        }
        let lines, size, lh;
        if (narrow) { const txt = subx ? tr('now: {name}. {cap}', { name: subx.low, cap: capx }) : capx; let all = this.wrapWords(txt, hw, 11.5, Math.floor(hw / 6.1)); if (all.length > 2) all = this.wrapWords(txt, hw - textWidth(' …', 11.5), 11.5, Math.floor(hw / 6.1)); lines = all.slice(0, 2); if (all.length > 2) lines[1] += ' …'; size = 11.5; lh = 14; } // the rest in the card
        else { lines = this.wrapWords(subx ? tr('{name}. {cap}', { name: subx.name, cap: capx }) : capx, hw, 13.5, Math.floor(hw / 6.9)); size = 13.5; lh = 17; }
        const capT = { lines, x: hx, y: y + size - 2, size, lh, w: hw };
        y += lines.length * lh + 2;
        let read = null;
        if (voices && Gx.full) {
          read = narrow ? { x: hx, y: y + 1, w: hw, lines: this.wrapWords(tr('a school’s reading of this step: hold the name'), hw, 11, 0, 'crayon'), size: 11, lh: 14 } : { x: hx, y: y + 2, w: hw, lines: this.wrapWords(phx.reading, hw, 12.5, Math.floor(hw / 6.1), 'crayon'), size: 12.5, lh: 16 };
          y += read.lines.length * read.lh + 4;
        }
        return { title, blk, capT, read, y };
      };
      const Bd = bandOf(G);
      // through the opening the band keeps the room the first step will need, so that the plate does not move where the two stages meet
      const yEnd = G.full ? Bd.y : Math.max(Bd.y, bandOf(this.G({ x: X_FULL })).y);
      const rx = mode === 't' ? this.rulerLines(rw).extra : 0; // (the ruler's heading in two lines)
      const top = Math.max(yEnd - free.y0 + 4, rulerOn || (mode === 't' && !G.full) ? 72 + rx : 0);
      const area = narrow ? { x0: free.x0 + 4, x1: free.x1 - 4, y0: free.y0 + top, y1: free.y1 - 4 } : { x0: free.x0 + 8, x1: free.x1 - 8, y0: free.y0 + top, y1: free.y1 - 4 };
      const panels = [];
      if (rulerOn) panels.push({ id: 'ruler', x: free.x1 - 8 - rw, y: free.y0 + 6, w: rw, h: 62 + rx, kind: 'full' });
      // the insets: the plan (or the chart) and the gauge, stacked in the freest corner of the plate
      const ins = narrow ? (want.length ? [want[this.panelIx % want.length]] : []) : want.filter((id) => id !== 'ruler' && (id !== 'gauge' || want.length === 1 || !G.full));
      const dims = narrow ? { chart: [150, 78], plan: [200, 84], ruler: [200, 74], gauge: [190, 52] } : { chart: [250, 128], plan: [262, 152], gauge: [230, 52] };
      if (ins.length) {
        const wI = Math.max(...ins.map((id) => dims[id][0])), hI = ins.reduce((a, id) => a + dims[id][1] + 6, -6);
        let c = this.freeCorner(area, wI, hI, G, rung, mode);
        if (narrow && c.kid > 0) { c = { x: area.x0 + 4, y: area.y0 + 2 }; area.y0 += hI + 6; } // no free corner on a phone: the plan over the picture
        let yy = c.y;
        for (const id of ins) { panels.push({ id, x: c.x, y: yy, w: dims[id][0], h: dims[id][1], kind: narrow ? 'narrow' : 'inset' }); yy += dims[id][1] + 6; }
      }
      Lo = { area, panels, blk: Bd.blk, read: Bd.read, text: { title: Bd.title, cap: Bd.capT }, col: { x: area.x1, y: area.y0, w: 0, avail: 0 } };
    }
    Lo.narrow = narrow; Lo.mode = mode;
    // what words and plans cover: the labels on the plate keep off it
    const T = Lo.text, R = [];
    if (Lo.blk) R.push([Lo.blk.x - 6, Lo.blk.y - 4, Lo.blk.x + Lo.blk.w + 4, Lo.blk.y + Lo.blk.h + 4]);
    if (T.cap.lines.length) R.push([T.cap.x - 6, T.cap.y - T.cap.size - 2, T.cap.x + Math.min(T.cap.w, Math.max(...T.cap.lines.map((l) => Math.max(l.length * T.cap.size * 0.52, textWidth(l, T.cap.size))))) + 6, T.cap.y + (T.cap.lines.length - 1) * T.cap.lh + 6]);
    if (Lo.read) R.push([Lo.read.x - 6, Lo.read.y - 2, Lo.read.x + Lo.read.w, Lo.read.y + Lo.read.lines.length * Lo.read.lh + 4]);
    for (const p of Lo.panels) R.push([p.x - 6, p.y - 4, p.x + p.w + 4, p.y + p.h + 4]);
    Lo.rects = R;
    Lo.id = this._loN = (this._loN || 0) + 1;
    this._loKey = key; this._lo = Lo;
    return Lo;
  },

  // the plans of this moment and their places: [{id, x, y, w, h, kind}] in screen px (see layout)
  panels(Lo) { return Lo.panels; },

  // the corner of the plate's area (a box w x h) that lies furthest from the child, the way it goes in this step and the bones; chosen
  // once per step and moment (and rung and screen), so that an inset never jumps while the course runs
  freeCorner(A, w, h, G, rung, mode) {
    const k = [A.x0, A.y0, A.x1, A.y1, w, h, G.stage, G.pre ? 1 : 0, G.ph, G.sub, rung, mode, G.full ? 0 : Math.floor(G.T / 2.5)].map((v) => (typeof v === 'number' ? Math.round(v) : v)).join('|');
    this._corners = this._corners || new Map();
    if (this._corners.has(k)) return this._corners.get(k);
    const f = this._fit && this._fit[rung];
    const m = 6, C = [{ x: A.x0 + m, y: A.y1 - m - h }, { x: A.x0 + m, y: A.y0 + m }, { x: A.x1 - m - w, y: A.y1 - m - h }, { x: A.x1 - m - w, y: A.y0 + m }];
    if (!f || !G.full) return C[0]; // in the first stage the corner in front of her lower belly is free
    const toS = (p) => { const q = toW(p); return [f.acx + (q[0] - f.bx) * f.sc, f.acy + (q[1] - f.by) * f.sc]; };
    // what must stay in view, as weighted points on the screen: the child over the whole of this step or moment (its beginning,
    // middle and end; the head most), the way ahead of the head, and the cut bones
    const span = !G.full ? [0, 0] : G.ph < 3 ? [PH_Q[G.ph], PH_Q[G.ph + 1]] : [qOf(SUB[Math.max(0, G.sub)].u0), qOf(G.sub + 1 < SUB.length ? SUB[G.sub + 1].u0 : U_END)];
    const pts = [];
    const add = (P, wt) => { for (const p of P) pts.push([...toS(p), wt]); };
    for (const t of [0, 0.5, 1]) {
      const Gk = G.full ? this.G({ x: xOfQs(lerp(span[0], span[1], t)) }) : G, B = this.geom(Gk).B;
      add(B.head, 4); add(B.trunk, 2); add([...B.legN.poly, ...B.legF.poly, ...B.legN.foot, ...B.armN.poly], 1);
      if (G.full && Gk.q < 0.958) { const way = []; for (let ds = 0; ds <= 160; ds += 8) way.push(offs(Gk.sC + ds, 0)); add(way, 4); }
    }
    const PGm = pelvisGeom();
    add([...PGm.sag.sac, ...PGm.sag.sym], 0.5);
    let best = C[0], bs = 1e18;
    C.forEach((c, i) => {
      let kid = 0, sc = i * 0.01;
      for (const [x, y, wt] of pts) if (x > c.x - 4 && x < c.x + w + 4 && y > c.y - 4 && y < c.y + h + 4) { sc += wt; if (wt > 1) kid += wt; }
      if (sc < bs) { bs = sc; best = { ...c, kid }; }
    });
    if (this._corners.size > 60) this._corners.clear();
    this._corners.set(k, best);
    return best;
  },

  // the picture's rungs, fitted to the area the shell leaves: each rung shows a box of her picture (world mm, chapter 13's frame)
  updateRungs(e) { this.fitRungs(e); },
  wbox(pts) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of pts) { const w = toW(p); x0 = Math.min(x0, w[0]); x1 = Math.max(x1, w[0]); y0 = Math.min(y0, w[1]); y1 = Math.max(y1, w[1]); } return [x0, x1, y0, y1]; },
  fitRungs(e) {
    const f = e.free;
    if (!f || !f.w) return;
    if (!this._boxes) {
      const P = pelvisGeom(), Cb = this.geom(this.G({ x: 1 }));
      const womb = wombPoly(1), pel = [...P.hip.out, ...P.sag.sac, ...P.sag.sym, ...P.up[3].body];
      this._boxes = {
        body: this.wbox([...womb, ...pel, ...SEAT.slice(0, 9), ...MONS, [-140, -40]]).map((v, i) => v + [-20, 20, -20, 20][i]),
        pelvis: this.wbox(pel).map((v, i) => v + [-14, 14, -10, 16][i]),
        head: (() => { const Ch = this.geom(this.G({ x: xOfU(0.78) })); return this.wbox([...pel, ...Ch.B.head, ...Ch.B.trunk]).map((v, i) => v + [-16, 16, -16, 16][i]); })(),
        born: this.wbox([...pel, ...Cb.B.head, ...Cb.B.trunk, ...Cb.B.legN.poly, ...Cb.B.legF.poly, ...Cb.B.legN.shank.poly, ...Cb.B.legF.shank.poly, ...Cb.B.legN.foot, ...Cb.B.legF.foot]).map((v, i) => v + [-16, 16, -16, 16][i]),
        cord: this.wbox([...womb.filter((p) => p[1] < -60), ...P.hip.out]).map((v, i) => v + [-10, 10, -10, 10][i]),
      };
      // the last picture: the child born and her lower body round it, the womb drawn in, the cord between
      this._boxes.end = this.wbox([...pel, ...womb.map((p) => this.shr(p, { born: 1 })), ...MONS, ...SEAT.slice(0, 9), ...Cb.B.head, ...Cb.B.trunk, ...Cb.B.legN.foot, ...Cb.B.legF.foot]).map((v, i) => v + [-20, 20, -20, 20][i]);
    }
    const BX = this._boxes;
    const q = this.x >= X_FULL ? uOf(qsOfX(this.x)) : 0;
    const kBorn = smoothstep(0.74, 0.93, q);
    const mix = (A1, B1, t) => A1.map((v, i) => lerp(v, B1[i], t));
    // the closer rung follows the head: the pelvis while it is in the bones (the whole opening and the first steps), then the pelvis
    // and the born child
    const r1 = mix(mix(mix(BX.pelvis, BX.head, smoothstep(0.64, 0.76, q)), BX.born, smoothstep(0.85, 0.94, q)), BX.end, smoothstep(0.945, U_END, q)); // and, as the feet come out, wide enough for her too
    const r0 = mix(mix(BX.body, [Math.min(BX.body[0], BX.born[0]), Math.max(BX.body[1], BX.born[1]), BX.body[2], Math.max(BX.body[3], BX.born[3])], kBorn), BX.end, smoothstep(0.945, U_END, q));
    const boxes = [r0, r1, BX.cord, BX.pelvis];
    let A = this.layout(f).area;
    // a very short free area (a phone with a card open, a long title in a longer language) can leave the plate no height at
    // all: then the plate takes the whole free area rather than a negative one (which made the view NaN)
    if (!(A.x1 - A.x0 > 20 && A.y1 - A.y0 > 20)) A = { x0: f.x0, x1: f.x1, y0: f.y0, y1: f.y1 };
    this._areaNow = A;
    const vcx = e.view.cx ?? f.cx, vcy = e.view.cy ?? f.cy, fit = [];
    boxes.forEach((box, i) => {
      const { sc, acx, acy } = fitRung(this.sceneRungs[i], box, A, f, vcx, vcy);
      fit.push({ bx: (box[0] + box[1]) / 2, by: (box[2] + box[3]) / 2, sc, acx, acy });
    });
    this._fit = fit; this._fitKey = '1';
  },

  // the title of the first stage (plain hand; the school's steps belong to the second)
  openTitle(G) { return G.pre ? tr('Labor begins: the first waves') : tr('First stage: the opening'); },

  caption(G) {
    if (G.pre) return G.x < X_ADM * 0.5 ? tr('The first waves, far apart and short at first (drawn by us). Nobody knows what starts labor in women.') : tr('The waves come closer. How long this lasts before admission is not measured; the hours are counted from admission.');
    if (!G.full) {
      const n = Math.floor(G.cm + 1e-6), at = CM_H.find((r) => r[1] === n);
      if (G.T < 0.05) return tr('On admission: the opening 2 to 2.5 cm (measured). From here the hours are counted.');
      if (G.T >= T_FULL - 0.01) return tr('Fully open, 10 cm. In the US records half of first labors had gotten here 8.4 hours after admission, one in twenty only after 20. The sac has opened.');
      if (G.rup > 0) return tr('The sac opens and the waters drain away. It is drawn near full opening; when it happens varies widely.');
      if (n < 3 || !at) return tr('The opening, about 2 to 3 cm. Its shape is drawn by us.');
      {
        const hrs = fmtNum(at[0], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        return n === 6 ? tr('About {n} cm: half of first labors had reached {n} cm {hrs} hours after admission (US records). The shape is drawn by us. Active labor often began only here or later.', { n, hrs })
          : tr('About {n} cm: half of first labors had reached {n} cm {hrs} hours after admission (US records). The shape is drawn by us.', { n, hrs });
      }
    }
    const q = G.q;
    if (q < 0.1) return tr('The head at the top of the pelvis, chin on the chest, the back of it toward her left front.');
    if (q < 0.2) return tr('It comes down past the promontory, the back of the head still toward her left front.');
    if (q < 0.4) return tr('Going down, the head turns; the back of it comes round toward her front.');
    if (q < 0.5) return tr('Low in the pelvis: the back of the head to her front, the face to her sacrum; the shoulders still slanted.');
    if (q < 0.66) return tr('The floor of the pelvis stretches into a funnel; the tailbone gives way.');
    if (q < 0.7) return tr('The back of the head reaches the lower edge of the pubic joint; the head begins to tip back.');
    if (q < 0.76) return tr('Under the pubic arch the head tips back: crown, forehead, face, chin come out.');
    if (G.end) return tr('Born: the child lies out of her, whole, the cord running back into her to the placenta. The placenta and the sac are still inside.');
    return ({
      head: tr('The head is born, face toward her back; the shoulders are still inside.'),
      turn: tr('The head turns back to the side it first lay, then on with the shoulders as they turn inside.'),
      shoulders: tr('The front shoulder comes under the pubic arch, then the back one over the perineum.'),
      body: tr('The body follows, bending up round the pubic joint; the cord comes with the belly.'),
      feet: tr('The hips, the legs, the feet last: the child is born, out of her, the cord running back into her.'),
    })[SUB[Math.max(0, G.sub)].id];
  },

  drawChart(h, x0, y, A, narrow) {
    const data = [['≤31', 2.4], ['32–36', 5.3], ['37', 5.1], ['38', 12.1], ['39', 25.4], ['40', 32.5], ['41', 16.2], ['42+', 0.9]];
    const bw = narrow ? 10 : 24, H = narrow ? 40 : 52;
    const mx = 32.5;
    if (narrow) {
      h.label(tr('Weeks in which labor'), x0, y + 9, { key: 'ch0', size: 10, alpha: 0.85 * A });
      h.label(tr('began by itself, England'), x0, y + 20, { key: 'ch1', size: 10, alpha: 0.85 * A });
    } else {
      h.label(tr('Weeks in which labor began by itself'), x0, y + 10, { key: 'ch0', size: 12, alpha: 0.85 * A });
      h.label(tr('England 2019–20, registry'), x0, y + 23, { key: 'ch1', size: 11, alpha: 0.7 * A });
    }
    const base = y + (narrow ? 38 : 62) + H;
    data.forEach(([lab, val], i) => {
      const x = x0 + i * (bw + (narrow ? 2 : 3)), hh = (val / mx) * H;
      h.contour([[x, base], [x + bw, base], [x + bw, base - hh], [x, base - hh]], { key: 'bar' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.5, alpha: A, weight: 0.9 });
      if (!narrow || i >= 2) h.label(lab, x + bw / 2, base + 12, { key: 'bl' + i, size: narrow ? 8.5 : 9.5, align: 'center', alpha: 0.75 * A });
    });
    const xd = x0 + 5 * (bw + (narrow ? 2 : 3));
    h.stroke([[xd, base - H - 8], [xd, base + 3]], { key: 'due', standing: 'woman', alpha: 0.8 * A, weight: 1, smooth: false });
    h.label(narrow ? tr('due date') : tr('the calculated date'), xd + 3, base - H - 5, { key: 'duel', size: narrow ? 9.5 : 10.5, alpha: 0.85 * A });
  },

  // the state of the view along the canal at this moment (all angles ours; the two measured ones are named on the card)
  planState(G) {
    const q = G.q, lv = 2 * smoothstep(0.02, 0.62, q);
    const born = q > 0.76;
    // after the head: the head (below the outlet, lighter), the shoulders turning in the outlet and passing it, the front one first
    // (Sills: the front shoulder, then the other), then the trunk's oval, then nothing: the child is out. The angles are ours.
    const front = 1 - smoothstep(0.862, 0.88, q), back = 1 - smoothstep(0.888, 0.905, q);
    return {
      lv, ang: -G.head, born, sub: G.sub,
      o: born ? { shoulders: -G.shoulders, shA: smoothstep(0.76, 0.8, q) * back, shEnds: [front, back], born: smoothstep(0.85, 0.9, q), headA: lerp(1, 0.7, smoothstep(0.76, 0.79, q)) * (1 - smoothstep(0.9, 0.93, q)), body: Math.sin(Math.PI * clamp01((q - 0.885) / 0.06)), mold: G.mold }
        : { mold: G.mold, shoulders: q > 0.5 ? -G.shoulders : null, shA: 0.5 * smoothstep(0.5, 0.6, q) },
    };
  },
  planLines(G, PS) {
    const lv = PS.lv;
    const lvName = lv < 0.7 ? tr('top of the pelvis') : lv < 1.5 ? tr('mid-pelvis') : tr('bottom of the pelvis');
    const tail = [tr('nobody has scanned this:'), tr('order taught; angles ours')];
    if (!G.full) return [tr('the head above the top'), tr('of the pelvis, the back'), tr('of it to her left front,'), tr('as in six of seven women'), tr('scanned at full opening;'), tr('angles drawn by us')];
    if (G.ph === 0 && this.e && this.e.free && this.e.free.w < 600) return this.sideLines('phone'); // step 1 on a phone: the two sides in words
    if (PS.born) return ({
      head: [tr('the head is out,'), tr('the face toward her back;'), tr('the shoulders, slanted,'), tr('still in the outlet'), ...tail],
      turn: [tr('turning back: the back'), tr('of the head to her left,'), tr('then the shoulders turn'), tr('front to back'), ...tail],
      shoulders: [tr('the front shoulder under'), tr('the pubic arch, then'), tr('the back one over'), tr('the perineum'), ...tail],
      body: [tr('the body follows'), tr('through the outlet,'), tr('the shoulders’ line'), tr('front to back'), ...tail],
      feet: [tr('the child is out;'), tr('the cord runs back'), tr('up the canal'), '', ...tail],
    })[SUB[Math.max(0, PS.sub)].id];
    return [tr('{level}:', { level: lvName }), tr('back of the head'), lv < 1.2 ? tr('to the front, her left') : tr('to the front'), tr('seven women, seen'), tr('from below; angles'), tr('drawn by us')];
  },
  drawPlan(h, p, G, narrow, e) {
    // the pelvis seen from below (from her feet), front up, her left on the right: the bone at the level the head is at (traced from one CT),
    // the head turning (angles are drawn by us). Sizes by the panel's kind: in the column (full, compact), an inset on the plate, a phone
    const x0 = p.x, y = p.y, kind = p.kind;
    const S = { narrow: [0.46, 46, 44, 52, 9.5, 11], compact: [0.92, 98, 82, 100, 10, 14], full: [1.05, 108, 92, 100, 10, 14], inset: [0.62, 70, 70, 74, 9.5, 12], side: [0.74, 80, 76, 84, 9.5, 13] }[kind] || [0.92, 98, 82, 100, 10, 14];
    const [k, dx, dy, dt, sz, lh] = S;
    const cx = x0 + dx, cy = y + dy;
    const PS = this.planState(G);
    if (kind === 'inset') { const g = h.ctx; g.save(); g.globalAlpha = 0.9; g.fillStyle = PALETTE.paper; g.fillRect(x0 - 4, y - 4, p.w + 8, p.h + 8); g.restore(); } // the inset lies on a sheet of its own
    const sides = G.full && G.ph === 0; // step 1: the other side drawn faint, the two shares beside
    drawCanal(e, cx, cy, k, PS.lv, PS.ang, { ...PS.o, ghost: sides ? { ang: -PS.ang, alpha: 0.8 } : null });
    const l = this.planLines(G, PS);
    const tx = cx + dt, top = narrow ? y - 4 : y + 6;
    if (!narrow) {
      const fh = kind === 'inset' || kind === 'side' ? p.h - 14 : kind === 'compact' ? 176 : 190;
      h.label(tr('front'), cx, y + 6, { key: 'pl-f', size: 9.5, align: 'center', alpha: 0.65 });
      h.label(tr('back (sacrum)'), cx, y + fh - 2, { key: 'pl-b', size: 9.5, align: 'center', alpha: 0.65 });
      h.label(tr('seen from her feet; her left on the right'), x0, y + fh + 10, { key: 'pl-s', size: 9, alpha: 0.6 });
    }
    if (sides && !narrow) { // four lines, the two bars, four smaller lines
      const L0 = this.sideLines('plan'), rw = x0 + p.w - tx, L = { a: this.fitLines(L0.a, rw, sz), b: this.fitLines(L0.b, rw, sz - 0.5) };
      let yy = top + 14;
      L.a.forEach((t, i) => { h.label(t, tx, yy, { key: 'pl-n' + i, size: sz, alpha: 0.9 }); yy += lh; });
      yy = this.sideBars(h, tx, yy, sz, x0 + p.w - tx, lh, 'pl');
      L.b.forEach((t, i) => { h.label(t, tx, yy, { key: 'pl-m' + i, size: sz - 0.5, alpha: 0.7 }); yy += lh; });
      return;
    }
    const rw = x0 + p.w - tx + (narrow ? 20 : 10), la = this.fitLines(l.slice(0, 4), rw, sz), lb = this.fitLines(l.slice(4), rw, sz - 0.5), n4 = la.length;
    [...la, ...lb].forEach((t, i) => h.label(t, tx, top + 14 + i * (narrow ? 11 : lh), { key: 'pl-n' + i, size: i >= n4 ? sz - 0.5 : sz, alpha: i >= n4 ? 0.7 : 0.9 }));
  },
  // lines written to be read one under the other: as they are where each fits in w px, else joined and broken again by width
  fitLines(lines, w, size) {
    if (lines.every((t) => textWidth(t, size) <= w)) return lines;
    return this.wrapWords(joinLines(lines), w, size);
  },
  // the words of the two sides (step 1): 'plan' (the small plan: a before the bars, b after), 'phone' (the plan on a phone, no bars),
  // 'page' (the page along the canal), 'pagePhone'
  sideLines(where) {
    return ({
      plan: { a: [tr('back of the head to'), tr('her left (drawn) or'), tr('to her right (faint);'), tr('in labor, about:')], b: [tr('ultrasound, 361 women'), tr('in two studies; by MRI'), tr('left in 6 of 7 women;'), tr('angles drawn by us')] },
      phone: [tr('back of the head to her'), tr('left (drawn) or right'), tr('(faint); in labor about'), tr('6 and 4 in 10 women'), tr('(ultrasound, 361);'), tr('MRI: left in 6 of 7')],
      page: { a: [tr('At the top of the pelvis the back of the head lies'), tr('toward her left, as drawn, or toward her right,'), tr('drawn faint. In labor, by ultrasound:')], b: [tr('two studies, 165 and 196 women, first stage'), tr('by MRI at full opening, another kind of evidence:'), tr('to her left in 6 of 7 women, none to her right'), tr('the angles are drawn by us')] },
      pagePhone: [tr('Back of the head to her left (drawn) or right (faint):'), tr('about 6 and 4 in 10 in labor (ultrasound, 361 women)')],
    })[where];
  },
  // the two shares as small bars (sourced figures, drawn; the look is ours): a word, the bar, its words; returns the next line's y
  sideBars(h, x, y, sz, room, lh, kp) {
    const longW = room >= 150, word = Math.max(Math.round(sz * 3.1), ...SIDE_ROWS.map((r) => Math.ceil(textWidth(r[0], sz)) + 5));
    const after = Math.max(longW ? sz * 6.4 : sz * 3.5, ...SIDE_ROWS.map((r) => textWidth(longW ? r[2] : r[3], sz) + sz * 0.45));
    const Lb = clamp(room - word - after - 10, 16, 130);
    SIDE_ROWS.forEach(([w, f, t, ts], i) => {
      const yy = y + i * (lh + 1), bx = x + word, bh = Math.max(5, sz * 0.62);
      h.label(w, x, yy, { key: kp + '-sw' + i, size: sz, alpha: 0.85 });
      h.contour([[bx, yy - bh - 1], [bx + f * Lb, yy - bh - 1], [bx + f * Lb, yy - 1], [bx, yy - 1]], { key: kp + '-sb' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.55, alpha: 0.9, weight: 0.8 });
      h.label(longW ? t : ts, bx + f * Lb + 3 + sz * 0.45, yy, { key: kp + '-st' + i, size: sz, alpha: 0.85 });
    });
    return y + 2 * (lh + 1) + 2;
  },

  // the large page of the view along the canal (the rung "Along the canal"): it covers the plate with paper and draws the bone big
  drawCanalPage(g, e, Lo, G, P) {
    const h = e.hand, narrow = Lo.narrow, last = P[P.length - 1] || { y: Lo.area.y0 - 4, h: 0 };
    const A = narrow && last.y < Lo.area.y0 + 60 ? { x0: Lo.area.x0, x1: Lo.area.x1, y0: last.y + last.h + 4, y1: Lo.area.y1 } : narrow ? { ...Lo.area, y1: last.y > Lo.area.y0 ? last.y - 4 : Lo.area.y1 } : Lo.area, aw = A.x1 - A.x0, ah = A.y1 - A.y0;
    g.save(); g.globalAlpha = 0.97; g.fillStyle = PALETTE.paper; g.fillRect(A.x0 - 6, A.y0 - 2, aw + 12, ah + 4); g.restore();
    const PS = this.planState(G);
    // a slim area (the layer of voices on): the drawing above, the words under it, so that nothing runs into the column of plans
    const slim = !narrow && aw < 600;
    const k = slim ? Math.min((aw * 0.66) / 215, (ah * 0.5) / 190) / BONE_K : Math.min((narrow ? aw * 0.74 : aw * 0.5) / 215, narrow ? (ah - 96) / 196 : ah * 0.74 / 190) / BONE_K;
    const cx = narrow || slim ? (A.x0 + A.x1) / 2 : A.x0 + aw * 0.36, cy = slim ? A.y0 + 30 + 104 * k * BONE_K : narrow ? A.y0 + 74 + 100 * k * BONE_K : A.y0 + ah * 0.5;
    const sides = G.full && G.ph === 0; // step 1: the other side drawn faint, the two shares in words and bars
    const HC = drawCanal(e, cx, cy, k, PS.lv, PS.ang, { ...PS.o, alpha: 1, ghost: sides ? { ang: -PS.ang, alpha: 0.75 } : null });
    const sz = narrow ? 11 : 13;
    if (sides && !narrow) { // a word at the back of each head: the one drawn, the other side
      const tagO = (p, text, key, al) => { const d = Math.hypot(p[0] - cx, p[1] - cy) || 1, ux = (p[0] - cx) / d, uy = (p[1] - cy) / d; h.label(text, p[0] + ux * 10, p[1] + uy * 10 + 4, { key, size: sz - 2, align: ux > 0 ? 'left' : 'right', alpha: al }); };
      if (HC.occ) tagO(HC.occ, tr('back of the head'), 'cp-o1', 0.85);
      if (HC.gOcc) tagO(HC.gOcc, tr('or here (faint)'), 'cp-o2', 0.7);
    }
    h.label(tr('front (pubic bone)'), cx, cy - 100 * k * BONE_K - 8, { key: 'cp-f', size: sz, align: 'center', alpha: 0.8 });
    h.label(tr('back (sacrum, tailbone)'), cx, cy + 82 * k * BONE_K + 14, { key: 'cp-b', size: sz, align: 'center', alpha: 0.8 });
    h.label(tr('her right'), cx - 108 * k * BONE_K - 6, cy - 4, { key: 'cp-r', size: sz - 1, align: 'right', alpha: 0.7 });
    h.label(tr('her left'), cx + 108 * k * BONE_K + 6, cy - 4, { key: 'cp-l', size: sz - 1, align: 'left', alpha: 0.7 });
    // the bony points of this level, each named where the traced bone has it (plain word first)
    const at = (lv, u, v) => { const r = ringRel(lv, u, v); return [cx + r[0] * k, cy + r[1] * k]; }; // ringRel is already enlarged
    const tagp = (text, p, dx, dy, key, align) => {
      h.stroke([[p[0], p[1]], [p[0] + dx + (align === 'left' ? -3 : align === 'right' ? 3 : 0), p[1] + dy - 12]], { key: 'cp-ld' + key, standing: 'invented', tag: false, alpha: 0.5, weight: 0.6, smooth: false });
      h.label(text, p[0] + dx, p[1] + dy, { key: 'cp-t' + key, size: sz - 1, align, alpha: 0.85 });
    };
    if (!narrow) {
      if (PS.lv > 0.7 && PS.lv < 1.3) { tagp(tr('ischial spine'), at(1, 58, -23), 70, -26, 'a', 'left'); tagp(tr('ischial spine'), at(1, -57, -26), -70, -26, 'b', 'right'); }
      else if (PS.lv >= 1.7) { tagp(tr('sitting bone'), at(2, 83, -15), 8, 54, 'a', 'center'); tagp(tr('sitting bone'), at(2, -81, -18), -8, 54, 'b', 'center'); tagp(tr('pubic arch'), at(2, 0, -73), -96, -26, 'c', 'right'); }
      else if (PS.lv < 0.3) { if (sides) tagp(tr('promontory'), at(0, 0, 28), -80, 30, 'a', 'right'); else tagp(tr('promontory'), at(0, 0, 28), 80, 24, 'a', 'left'); } // (step 1: to the other side, clear of the words of the two sides)
    }
    const lines = this.planLines(G, PS);
    const tx = narrow ? A.x0 + 10 : slim ? A.x0 + 12 : cx + 108 * k * BONE_K + 40, ty = narrow ? A.y0 + 30 : slim ? cy + 82 * k * BONE_K + 58 : A.y0 + ah * 0.14;
    h.label(tr('Looking up the canal, from her feet.'), tx, narrow ? ty - 17 : ty - 22, { key: 'cp-t', size: sz, alpha: 0.85 });
    if (sides) { // step 1: the two sides, the shares (bars), how each is known; the school's names in its own hand
      if (narrow) { this.sideLines('pagePhone').forEach((t, i) => h.label(t, tx, ty + i * 13, { key: 'cp-n' + i, size: 10.5, alpha: 0.85 })); return; }
      const L = this.sideLines('page'), s1 = slim ? 12.5 : 13, lh1 = slim ? 17 : 19, room = slim ? A.x1 - tx - 8 : Math.min(A.x1 - tx - 8, 360);
      let yy = ty;
      L.a.forEach((t, i) => { h.label(t, tx, yy, { key: 'cp-n' + i, size: s1, alpha: 0.9 }); yy += lh1; });
      yy = this.sideBars(h, tx, yy + 2, s1, room, lh1, 'cp');
      L.b.forEach((t, i) => { h.label(t, tx, yy, { key: 'cp-m' + i, size: s1 - 1.5, alpha: 0.72 }); yy += lh1 - 2; });
      this.crayonAt(g, e, 'cp-lie', tr('Emerson and Sills call them a left and a right birth lie'), tx, yy + 2, slim ? 12 : 13, 0.9, 'left');
      return;
    }
    if (slim) lines.forEach((t, i) => h.label(t, tx, ty + i * 17, { key: 'cp-n' + i, size: i >= 4 ? 11 : 12.5, alpha: i >= 4 ? 0.7 : 0.9 }));
    else if (!narrow) lines.forEach((t, i) => h.label(t, tx, ty + i * 19, { key: 'cp-n' + i, size: i >= 4 ? 11.5 : 13, alpha: i >= 4 ? 0.7 : 0.9 }));
    else this.wrapWords(joinLines(lines.slice(0, 4)), A.x1 - tx - 4, 10.5, 54).slice(0, 2).forEach((t, i) => h.label(t, tx, ty + i * 13, { key: 'cp-n' + i, size: 10.5, alpha: 0.85 }));
  },

  // the ruler's heading and its sub-line, broken to the panel's width (w; they may use the 8 px of margin beyond it); extra: the height
  // the second lines add
  rulerLines(w) {
    const t = this.wrapWords(tr('How long the second stage took, first babies'), w + 8, 12), s = this.wrapWords(tr('US records; a bar to the middle, a line to the 95th percentile'), w + 8, 10);
    return { t, s, extra: (t.length - 1) * 13 + (s.length - 1) * 11 };
  },
  drawRuler(h, x0, y, narrow, w) {
    const sc = narrow ? 24 : 40; // px per hour
    const rows = [[tr('no epidural'), 0.6, 2.8], [tr('with epidural'), 1.1, 3.6]];
    if (narrow) {
      h.label(tr('Second stage, first babies'), x0, y + 9, { key: 'ru0', size: 10, alpha: 0.85 });
      rows.forEach(([name, med, p95], i) => {
        const yy = y + 28 + i * 26;
        h.label(tr('{name} {med} h, {p95} h', { name, med: fmtNum(med), p95: fmtNum(p95) }), x0, yy - 3, { key: 'rn' + i, size: 9.5, alpha: 0.85 });
        h.contour([[x0, yy], [x0 + med * sc, yy], [x0 + med * sc, yy + 8], [x0, yy + 8]], { key: 'rb' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.5, weight: 0.9 });
        h.stroke([[x0 + med * sc, yy + 4], [x0 + p95 * sc, yy + 4]], { key: 'rl' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
        h.stroke([[x0 + p95 * sc, yy], [x0 + p95 * sc, yy + 8]], { key: 'rt' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
      });
      return;
    }
    const RL = this.rulerLines(w), dt = (RL.t.length - 1) * 13;
    RL.t.forEach((t, i) => h.label(t, x0, y + 10 + i * 13, { key: i ? 'ru0.' + i : 'ru0', size: 12, alpha: 0.85 }));
    RL.s.forEach((t, i) => h.label(t, x0, y + 23 + dt + i * 11, { key: i ? 'ru1.' + i : 'ru1', size: 10, alpha: 0.7 }));
    rows.forEach(([name, med, p95], i) => {
      const yy = y + 34 + RL.extra + i * 18;
      h.contour([[x0, yy], [x0 + med * sc, yy], [x0 + med * sc, yy + 9], [x0, yy + 9]], { key: 'rb' + i, standing: 'woman', tag: false, wash: PALETTE.apricot, washAlpha: 0.5, weight: 0.9 });
      h.stroke([[x0 + med * sc, yy + 4.5], [x0 + p95 * sc, yy + 4.5]], { key: 'rl' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
      h.stroke([[x0 + p95 * sc, yy], [x0 + p95 * sc, yy + 9]], { key: 'rt' + i, standing: 'woman', alpha: 0.8, weight: 1, smooth: false });
      h.label(tr('{name}: {med} h, {p95} h', { name, med: fmtNum(med), p95: fmtNum(p95) }), x0 + p95 * sc + 8, yy + 9, { key: 'rn' + i, size: 10.5, alpha: 0.85 });
    });
  },

  drawGauge(h, x0, y, G, narrow) {
    // pressure in the womb in a wave, on a line: the two cited ranges as boxes (the marker's place is drawn by us)
    const Wg = narrow ? 150 : 210;
    const X = (mm) => x0 + 4 + (mm / 64) * Wg;
    const yb = y + 26;
    h.label(tr('pressure in the womb, mmHg'), x0, y + 9, { key: 'gg4', size: narrow ? 9.5 : 10.5, alpha: 0.8 });
    h.stroke([[X(0), yb + 5], [X(64), yb + 5]], { key: 'gg0', standing: 'animal', alpha: 0.7, weight: 1, smooth: false, tag: false });
    h.contour([[X(8), yb], [X(14), yb], [X(14), yb + 10], [X(8), yb + 10]], { key: 'gg1', standing: 'animal', tag: false, wash: PALETTE.mist, washAlpha: 0.5, alpha: 0.8, weight: 0.8 });
    h.contour([[X(38), yb], [X(64), yb], [X(64), yb + 10], [X(38), yb + 10]], { key: 'gg2', standing: 'animal', tag: false, wash: PALETTE.rose, washAlpha: 0.4, alpha: 0.8, weight: 0.8 });
    const val = 11 + G.W * 40;
    h.blob(X(val), yb + 5, 4.5, 4.5, { key: 'gg3', standing: 'invented', tag: false, wash: PALETTE.apricot, washAlpha: 0.9, n: 8 });
    h.label(tr('resting 8–14'), X(11), yb + 24, { key: 'gg5', size: narrow ? 9 : 10, align: 'center', alpha: 0.75 });
    h.label(tr('a wave: 30–50 more'), X(51), yb + 24, { key: 'gg6', size: narrow ? 9 : 10, align: 'center', alpha: 0.75 });
  },

  // ONE LINE from the first wave to the child born: before admission dotted and broken (not measured, no hour on it), the opening by
  // the hours from admission with the centimetres of Table 3, the waters, full opening, then the school's four steps and the moments
  // of the fourth (crayon marks and names, drawPhaseStrip)
  drawStrip(e, G) {
    const nr = e.free.w < 600;
    const R = e.regions.strip;
    const two = readTwo(e.width); // (the row is 16 px taller: stripRows)
    const common = { x0: R.x0 + (nr ? 40 : 60), x1: R.x1 - (nr ? 30 : 110), y: R.line + (two ? 16 : 0) };
    const ticks = [
      { at: 0, label: '', up: true },
      { at: X_ADM, label: '', up: true },
      { at: xOfT(3.2), label: nr ? '' : tr('4 cm'), up: true },
      { at: xOfT(6.0), label: nr ? '' : tr('6 cm'), up: true },
      { at: xOfT(8.2), label: nr ? '' : tr('waters break'), up: false },
      { at: X_FULL, label: nr ? tr('fully open') : tr('fully open, 10 cm'), up: true },
      ...SUB.map((m) => ({ at: m.at >= U_END ? 1 : xOfU(m.at), label: nr ? '' : m.tick, up: true })),
    ];
    // the words over the line make room for each other (measured, at least 6 px apart): "first wave" moves left as far as the margin
    // allows, then "admitted" right; a tick's word that still runs into the one before is dropped (never "fully open" or the last)
    const xAt = (u) => common.x0 + (common.x1 - common.x0) * u, GAP = 6;
    const xa = xAt(0), xb = xAt(X_ADM), w0 = textWidth(tr('first wave'), 11), w1 = nr ? 0 : textWidth(tr('admitted, 2–2.5 cm'), 11);
    const fwX = xa - 4 + w0 + GAP <= xb + 4 || nr ? xa - 4 : Math.max(R.x0 + 4, xb + 4 - GAP - w0);
    const admX = Math.max(xb + 4, fwX + w0 + GAP);
    const up = ticks.filter((t) => t.up).map((t, i, A) => ({ t, x: xAt(t.at), label: t.label, keep: t.at === X_FULL || i === A.length - 1 }));
    thinLabels(up, 11, { gap: GAP, left: nr ? fwX + w0 : admX + w1 }).forEach((u) => { u.t.label = u.label; });
    const readL = readLines(this.readout(G, nr), e.width, nr);
    const L = e.strip({
      key: 'line', from: 0, to: 1, value: this.x, step: 0.01, ...common, ticks,
      unitLabel: tr('from the first wave to the child born'),
      readout: this.readout(G, nr), readoutLines: readL.length > 1 ? readL : null,
      standing: 'woman',
      onChange: (x, phase) => { this.x = clamp(x, 0, 1); holdFor(this, phase); if (this.x >= 0.9995) { this.x = 1; this.reached = true; } },
    });
    // the stretch before admission: the firm line covered with paper and drawn again dotted, broken in the middle, with its words
    e.screen((g) => {
      const h = e.hand, xa = L.xOf(0), xb = L.xOf(X_ADM), y = L.y;
      g.save(); g.fillStyle = PALETTE.paper; g.fillRect(xa - 3, y - 3.5, xb - xa + 2, 7); g.restore();
      const xm = (xa + xb) / 2;
      h.stroke([[xa, y], [xm - 5, y]], { key: 'pre.a', standing: 'invented', alpha: 0.75, weight: 0.9, tag: false, smooth: false });
      h.stroke([[xm + 5, y], [xb, y]], { key: 'pre.b', standing: 'invented', alpha: 0.75, weight: 0.9, tag: false, smooth: false });
      for (const d of [-4, 3]) h.stroke([[xm + d - 2, y + 5], [xm + d + 2, y - 5]], { key: 'pre.br' + d, standing: 'invented', alpha: 0.8, weight: 0.8, tag: false, smooth: false });
      for (const x of [xa, xb]) h.stroke([[x, y - 5], [x, y + 5]], { key: 'pre.t' + (x === xa ? 0 : 1), standing: 'woman', alpha: 0.7, weight: 0.8, tag: false, smooth: false });
      if (this.x < X_ADM) h.blob(L.xOf(this.x), y, 5, 5, { key: 'pre.now', standing: 'woman', wash: PALETTE.apricot, washAlpha: 0.7, tag: false, n: 8 });
      h.label(tr('first wave'), fwX, y - 11, { key: 'pre.l0', size: 11, align: 'left', alpha: 0.75 });
      if (!nr) h.label(tr('admitted, 2–2.5 cm'), admX, y - 11, { key: 'pre.l1', size: 11, align: 'left', alpha: 0.75 });
      h.label(tr('not measured'), xm, y + 20, { key: 'pre.l2', size: nr ? 9.5 : 10.5, align: 'center', alpha: 0.75 });
    });
    this.drawPhaseStrip(e, G, L, nr);
  },

  // the words over the line: where one is, in plain words; the hours only where they are measured, never on the first stretch
  readout(G, nr) { return readoutOf(G, nr); },

};
