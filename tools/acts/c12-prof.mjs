// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c12&nodialog=1&still=1 size=1280x800 secs=57
// C12: where the time of one frame goes. Wraps the scene's draw parts and the hand's calls (grouped by key) in the page and prints
// ms per frame, averaged over N frames, for each place on the line and each rung.
//   XS="0.03,0.2,0.42,0.6,0.9,1" RUNGS="0,1,2,3" N=120 node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-prof.mjs --out shots/c12-prof-end.png
//   (--size 390x844 for the phone; TOP=14 lines of hand keys per case; FPS=1 also measures frames a second, 1.5 s each;
//    STALE=1 resizes the window and switches the layer of voices, comparing the cached layers with direct drawing after each;
//    RUN=1 times the parts with the line running (not held);
//    PLAY=1 lets the line run (open without still=1) and reports fps, p95 and slowest frame over 4 s;
//    DIFF=1 compares the cached layers with the same state drawn directly (pixels differing, largest step per channel);
//    FLUSH=1 waits for the raster after each coarse part, FLUSH=2 also after each hand call (the canvas is rasterised late, the plain times leave that out))
// Times are the CPU time the scene spends submitting a frame (nested parts are counted in the part that holds them).
import { tool, toolShown } from '../lib/site.mjs';
export default async (page) => {
  await page.waitForTimeout(500);
  const xs = (process.env.XS || '0.03,0.2,0.42,0.6,0.9,1').split(',').map(Number);
  const rungs = (process.env.RUNGS || '0,1,2,3').split(',').map(Number);
  const N = +(process.env.N || 120), TOP = +(process.env.TOP || 8);
  const vp = await page.viewportSize();
  console.log('viewport', vp.width + 'x' + vp.height, 'voices', await page.evaluate(() => !!window.womb.S.layer));
  if (process.env.STALE) { // resize the window and switch the layer of voices mid-run: the cached layers must follow (compared with the same frame drawn directly)
    const cmp = async (label) => {
      await page.waitForTimeout(700);
      await page.evaluate(() => { const c = document.getElementById('stage'); window.__a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; window.womb.S.inst.noTile = true; window.__m0 ??= window.womb.env.hand.memo; window.womb.env.hand.memo = false; });
      await page.waitForTimeout(400);
      const d = await page.evaluate(() => { const c = document.getElementById('stage'), a = window.__a, b = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0, big = 0, mx = 0; for (let i = 0; i < a.length; i += 4) { const m = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (m) n++; if (m > 40) big++; if (m > mx) mx = m; } window.womb.S.inst.noTile = false; window.womb.env.hand.memo = window.__m0 ?? window.womb.env.hand.memo; return { n, big, mx, w: c.width, h: c.height, v: !!window.womb.S.layer }; });
      console.log(label, d.w + 'x' + d.h, 'voices', d.v, 'differing', d.n, 'steps over 40:', d.big, 'largest', d.mx);
    };
    await page.evaluate(() => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.x = 0.6; i.dragAt = i.life + 1e6; w.view.set(w.S.scene, 1, i, true); });
    await cmp('start');
    await page.setViewportSize({ width: 1100, height: 700 }); await cmp('resized 1100x700');
    await tool(page, '#t-voices'); await cmp('voices toggled');
    await page.setViewportSize({ width: 390, height: 844 }); await cmp('phone size');
    await page.setViewportSize({ width: 1280, height: 800 }); await cmp('back');
    await tool(page, '#t-voices'); await cmp('voices toggled again');
    return;
  }
  const FLOOR = !!process.env.FLOOR; // FLOOR=1: both pictures direct, to see what differs between two frames of one state
  if (process.env.DIFF) { // the cached layers against the same state drawn directly (inst.noTile): pixels that differ, the largest step, where
    const snap = () => page.evaluate(() => { const c = document.getElementById('stage'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; window.__snap = d; return d.length; });
    for (const x of xs) for (const r of rungs) {
      await page.evaluate(([r, x, FLOOR]) => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.noTile = FLOOR; window.__m0 ??= w.env.hand.memo; w.env.hand.memo = FLOOR ? false : window.__m0; i.x = x; i.dragAt = i.life + 1e6; w.view.set(w.S.scene, r, i, true); }, [r, x, FLOOR]);
      await page.waitForTimeout(500);
      await snap(); await page.evaluate(() => { window.__a = window.__snap; window.womb.S.inst.noTile = true; window.__m0 ??= window.womb.env.hand.memo; window.womb.env.hand.memo = false; });
      await page.waitForTimeout(400); await snap();
      const d = await page.evaluate(() => { const a = window.__a, b = window.__snap; let n = 0, mx = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; const W = document.getElementById('stage').width; for (let i = 0; i < a.length; i += 4) { const m = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (m) { n++; if (m > mx) mx = m; const p = i / 4, px = p % W, py = (p / W) | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } } window.womb.S.inst.noTile = false; window.womb.env.hand.memo = window.__m0 ?? window.womb.env.hand.memo; const cells = {}; for (let i = 0; i < a.length; i += 4) { const m = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (m > 8) { const p = i / 4, k = (((p % W) / 40) | 0) * 40 + ',' + ((((p / W) | 0) / 40) | 0) * 40; cells[k] = (cells[k] || 0) + 1; } } return { n, mx, box: [x0, y0, x1, y1], cells: Object.entries(cells).sort((u, v) => v[1] - u[1]).slice(0, 8).map((c) => c.join(':')).join(' ') }; });
      console.log('x', x, 'rung', r, 'differing pixels', d.n, 'largest step', d.mx, 'box', d.box.join(','), d.cells ? 'cells>8: ' + d.cells : '');
    }
    return;
  }
  if (process.env.PLAY) { // the line running (no still=1 in the address: the lines re-seed with the boil): frames a second, the slowest frame, the 95th percentile
    for (const x of xs) for (const r of rungs) {
      await page.evaluate(([r, x]) => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.x = x; i.dragAt = -99; w.view.set(w.S.scene, r, i, true); }, [r, x]);
      await page.waitForTimeout(400);
      const d = await page.evaluate(() => new Promise((res) => { const dts = []; let last = performance.now(); const t0 = last; const f = () => { const t = performance.now(); dts.push(t - last); last = t; if (t - t0 < 4000) requestAnimationFrame(f); else { const s = dts.slice(1).sort((a, b) => a - b); res({ fps: 1000 / (s.reduce((a, b) => a + b, 0) / s.length), max: s[s.length - 1], p95: s[Math.floor(s.length * 0.95)], x: window.womb.S.inst.x }); } }; requestAnimationFrame(f); }));
      console.log('x', x, 'rung', r, 'running: fps', d.fps.toFixed(1), 'p95', d.p95.toFixed(1), 'max', d.max.toFixed(1), 'ms; now at', d.x.toFixed(3));
    }
    return;
  }
  for (const x of xs) for (const r of rungs) {
    await page.evaluate(([r, x, run]) => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.x = x; i.dragAt = run ? -99 : i.life + 1e6; w.view.set(w.S.scene, r, i, true); }, [r, x, !!process.env.RUN]);
    await page.waitForTimeout(300);
    const res = await page.evaluate(async ([N, FLUSH]) => {
      const w = window.womb, I = w.S.inst, e = I.e, h = e.hand;
      const acc = { parts: {}, keys: {} };
      const add = (o, k, dt) => { const a = o[k] || (o[k] = [0, 0]); a[0] += dt; a[1]++; };
      const undo = [];
      const flush = (bucket, keyed) => { if (FLUSH && (!keyed || FLUSH === 2)) h.ctx.getImageData(0, 0, 1, 1); }; // FLUSH: wait for the raster of each coarse part
      const wrap = (obj, name, label, bucket, keyed) => {
        const f = obj[name]; if (typeof f !== 'function') return;
        obj[name] = function (...a) {
          flush(bucket, keyed); const t0 = performance.now(); const r = f.apply(this, a); flush(bucket, keyed); const dt = performance.now() - t0;
          if (keyed) { const o = a[{ wash: 1, stroke: 1, contour: 1, blob: 4, label: 3, mark: 2 }[name]]; const kk = (o && o.key) || '?'; add(acc.keys, label + ':' + String(kk).replace(/\d+$/, '#'), dt); } else add(acc[bucket], label, dt);
          return r;
        };
        undo.push(() => { obj[name] = f; });
      };
      for (const m of FLUSH ? ['drawOverlay', 'drawStrip', 'drawTexts', 'drawChart', 'drawPlan', 'drawRuler', 'drawGauge', 'drawCanalPage'] : ['geom', 'layout', 'drawOverlay', 'drawStrip', 'drawPhaseStrip', 'drawTexts', 'drawChart', 'drawPlan', 'drawRuler', 'drawGauge', 'drawCanalPage', 'body', 'sacGeom', 'canalWalls', 'cordCurve', 'G', 'freeCorner', 'fitRungs', 'herHead', 'crayonImg']) wrap(I, m, m, 'parts');
      if (FLUSH !== 1) for (const m of ['wash', 'stroke', 'contour', 'blob', 'mark', 'label']) wrap(h, m, m, 'keys', 'first');
      const drawF = I.draw; let drawT = 0, frames = 0;
      I.draw = function (...a) { const t0 = performance.now(); const r = drawF.apply(this, a); flush(); drawT += performance.now() - t0; frames++; return r; };
      undo.push(() => { I.draw = drawF; });
      const t0 = performance.now();
      await new Promise((res) => { let n = 0; const f = () => { if (++n < N) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      const wall = performance.now() - t0;
      undo.forEach((u) => u());
      const fin = (o) => Object.entries(o).map(([k, [t, c]]) => [k, t / Math.max(1, frames), c / Math.max(1, frames)]).sort((a, b) => b[1] - a[1]);
      return { draw: drawT / Math.max(1, frames), frames, wall: wall / N, parts: fin(acc.parts), keys: fin(acc.keys) };
    }, [N, +(process.env.FLUSH || 0)]);
    console.log(`x ${x} rung ${r}: draw ${res.draw.toFixed(2)} ms, frame ${res.wall.toFixed(2)} ms (${res.frames} draws in ${N} frames)`);
    console.log('  parts: ' + res.parts.filter((p) => p[1] > 0.02).map((p) => `${p[0]} ${p[1].toFixed(2)}${p[2] > 1.01 ? 'x' + p[2].toFixed(0) : ''}`).join(', '));
    console.log('  keys: ' + res.keys.slice(0, TOP).map((p) => `${p[0]} ${p[1].toFixed(2)}`).join(', '));
    if (process.env.FPS) {
      const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else res(n / 1.5); }; requestAnimationFrame(f); }));
      console.log('  fps', fps.toFixed(1));
    }
  }
};
