// SPDX-License-Identifier: AGPL-3.0-or-later
// s3: where does a frame's time go? Wraps the scene's draw pieces with timers for 2 s at each rung and prints ms per frame.
export default async (page) => {
  for (const rung of [0, 1, 2, 3]) {
    await page.evaluate((r) => { window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true); }, rung);
    const out = await page.evaluate(() => new Promise((res) => {
      const inst = window.womb.S.inst;
      const T = {};
      for (const n of ['draw', 'drawOvary', 'drawTube', 'drawLining', 'drawFimbriae', 'drawFlecks']) {
        const f = inst[n];
        if (!f) continue;
        inst[n] = function (...a) { const t = performance.now(); const r = f.apply(this, a); T[n] = (T[n] || 0) + performance.now() - t; return r; };
      }
      let n = 0; const t0 = performance.now();
      const loop = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(loop); else { for (const k in T) T[k] = +(T[k] / n).toFixed(2); res({ fps: n / 2, ms: T }); } };
      requestAnimationFrame(loop);
    }));
    console.log('rung', rung, JSON.stringify(out));
  }
};
