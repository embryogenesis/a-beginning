// SPDX-License-Identifier: AGPL-3.0-or-later
// c11 second pass on her body: pictures and numbers. Start: ?scene=c11&nodialog=1. Env: WEEKS="10,20,40" RUNGS="0" PREFIX="c11-m2-x" DIAG=1 (print the free area, the scale and the room numbers);
// ROOM=1 (what room the child's poses need against the room drawn), CONTACT=1 (feet on the wall and the hand under the stroke, distance in mm)
export default async (page, shot) => {
  if (process.env.CONTACT || process.env.ROOM) { const r = process.env.CONTACT ? await contactProbe(page) : await roomProbe(page); for (const x of r) console.log(JSON.stringify(x)); return; }
  const weeks = (process.env.WEEKS ?? '10,20,30,40').split(',').map(Number);
  const rungs = (process.env.RUNGS ?? '0').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'c11-m2-x';
  const I = (fn, a) => page.evaluate(fn, a);
  for (const r of rungs) {
    await I((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), r);
    for (const w of weeks) {
      await I((w) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e6; s.touching = false; }, w);
      await page.waitForTimeout(Number(process.env.WAIT ?? 700));
      if (process.env.DIAG) {
        const d = await I(() => {
          const s = window.womb.S.inst, e = window.womb.env, G = s.geo(e);
          return { free: e.free, scale: e.view.scale, span: e.view.span, a: G.a, b: G.b, wt: G.wt, cx: G.cx, cy: G.cy, tilt: G.tilt, fd: G.her.fd, hy: G.hy, F: G.her.F, roomIn: [Math.round(2 * G.a), Math.round(2 * G.b)], roomOut: [Math.round(2 * (G.a + G.wt)), Math.round(2 * (G.b + G.wt))], poleOuter: [Math.round(G.her.F[0] + 0), Math.round(G.her.F[1] + G.wt)], wombFront: Math.round(Math.max(...Array.from({ length: 90 }, (_, i) => { const t = i / 90 * 6.2832, x = (G.b + G.wt) * Math.cos(t), y = (G.a + G.wt) * Math.sin(t); return G.cx + x * Math.cos(G.tilt) - y * Math.sin(G.tilt); }))), skinFront: Math.round(Math.max(...G.her.front.map((p) => p[0]))), skinBack: Math.round(Math.min(...G.her.back.map((p) => p[0]))), tapeMm: G.her.tape ? Math.round(G.her.tape.mm) : null };
        });
        console.log(`w${w} r${r} ` + JSON.stringify(d));
      }
      await shot(`${prefix}-w${w}-r${r}`);
    }
  }
};

// For weeks (WEEKS): the smallest half height a of an ellipse of the width/height ratio RATIO that holds the child over the poses of 120 s (every 3 s): median and maximum,
// and what the room the scene has now (amRx, amRy) leaves over: the worst radius after the child is shifted in (1 = touching the wall; above 1 = outside the water)
export const roomProbe = async (page) => page.evaluate(async ({ weeks, ratios }) => {
  const mod = await import('/src/scenes/figures-womb.js');
  const s = window.womb.S.inst, e = window.womb.env;
  const out = [];
  const ptsOf = (B) => {
    const pts = [];
    for (let i = 0; i < B.trunk.length; i += 2) pts.push(B.trunk[i]);
    for (const p of B.headPts) pts.push(p);
    for (const sd of ['N', 'F']) { const r = B.d.thigh * 0.2; for (const j of B.legJ[sd]) pts.push([j[0], j[1] + r]); for (const j of B.armJ[sd]) pts.push(j); pts.push(B.pieces['leg' + sd].toeTip); }
    return pts;
  };
  const worstFor = (B, pts, ell) => { const [dx, dy] = mod.fitInside(B, ell, 0); let worst = 0; for (const p of pts) worst = Math.max(worst, Math.hypot((p[0] + dx) / ell.rx, (p[1] + dy) / ell.ry)); return worst; };
  for (const w of weeks) {
    s.w = w; s.dragAt = s.life + 1e6; s.touching = false;
    const res = { w, crl: Math.round(s.geo(e).crl), a: 0, b: 0, now: { med: 0, max: 0 }, need: {} };
    const samples = {}; ratios.forEach((r) => (samples[r] = []));
    const nows = [];
    for (let t = 3; t < 123; t += 3) {
      s.life = t; s._gk = null;
      const G = s.geo(e), B = G.B, pts = ptsOf(B);
      res.a = Math.round(G.a); res.b = Math.round(G.b);
      nows.push(worstFor(B, pts, { cx: 0, cy: 0, rx: G.amRx - 1.5, ry: G.amRy - 1.5 }));
      for (const rho of ratios) {
        let lo = 20, hi = 500;
        for (let k = 0; k < 24; k++) { const a = (lo + hi) / 2; if (worstFor(B, pts, { cx: 0, cy: 0, rx: rho * a, ry: a }) <= 1.001) hi = a; else lo = a; }
        samples[rho].push(hi);
      }
    }
    nows.sort((x, y) => x - y);
    res.now = { med: +nows[nows.length >> 1].toFixed(3), max: +nows[nows.length - 1].toFixed(3) };
    for (const r of ratios) { const v = samples[r].sort((x, y) => x - y); res.need[r] = [Math.round(v[v.length >> 1]), Math.round(v[Math.floor(v.length * 0.9)]), Math.round(v[v.length - 1])]; }
    out.push(res);
  }
  return out;
}, { weeks: (process.env.WEEKS ?? '16,20,24,28,32,36,40').split(',').map(Number), ratios: (process.env.RATIOS ?? '0.55,0.65,0.75,0.85').split(',').map(Number) });

// CONTACT: at weeks (WEEKS) over 150 scene seconds: when the feet are braced (M.brace > 0.5) how far the nearer sole lies from the water's edge (mm; 0 = touching, + inside, - outside),
// and, with the belly stroked (from 26 weeks), how far the touching hand's palm lies from the wall point it is sent to.
export const contactProbe = async (page) => page.evaluate(({ weeks }) => {
  const s = window.womb.S.inst, e = window.womb.env, out = [];
  for (const w of weeks) {
    s.w = w; s.dragAt = s.life + 1e9; s.touching = false; s.stroking = false; s.touchAmt = 0;
    const res = { w, brace: [], hand: [] };
    for (let t = 1; t < 151; t += 1) {
      s.life = t; s._gk = null; s.touchAmt = 0;
      const G = s.geo(e), B = G.B;
      if (G.M.brace > 0.5) {
        let best = 1e9;
        for (const sd of ['N', 'F']) { const p = B.pieces['leg' + sd].sole; const r = Math.hypot((p[0] - G.sox) / (G.amRx), (p[1] - G.soy) / G.amRy); best = Math.min(best, Math.abs(1 - r) * Math.min(G.amRx, G.amRy)); }
        res.brace.push(best);
      }
      if (w >= 26) {
        s.touchAmt = 1; s.touching = true; s.touchY = G.cy; s._gk = null;
        const G2 = s.geo(e);
        if (G2.touchedWall) { const h = G2.B.armJ.N[3], d = Math.hypot(h[0] - G2.touchedWall[0], h[1] - G2.touchedWall[1]); res.hand.push(d); }
        s.touching = false; s.touchAmt = 0;
      }
    }
    const st = (a) => (a.length ? { n: a.length, med: +a.sort((x, y) => x - y)[a.length >> 1].toFixed(1), max: +a[a.length - 1].toFixed(1) } : null);
    out.push({ w, brace: st(res.brace), hand: st(res.hand) });
  }
  return out;
}, { weeks: (process.env.WEEKS ?? '14,20,26,32,38').split(',').map(Number) });
