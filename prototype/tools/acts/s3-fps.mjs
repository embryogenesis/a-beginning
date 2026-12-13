// SPDX-License-Identifier: AGPL-3.0-or-later
// s3: frame rate and where the time goes, at each rung, early (T about 30: the egg in the follicle) and late (T 600: held).
//   node tools/shot.mjs --url "?scene=s3&nodialog=1" --script tools/acts/s3-fps.mjs --out shots/s3-fps.png
export default async (page) => {
  for (const T of [30, 600]) {
    for (const rung of [0, 1, 2, 3, 4]) {
      await page.evaluate(([r, t]) => {
        const w = window.womb;
        w.view.set(w.S.scene, r, w.S.inst, true); w.S.openingDone = true;
        w.S.inst.t = t; w.S.inst.lp = t >= 540 ? 10 : 0;
        const b = document.getElementById('b-pause'); if (b && b.textContent === 'Resume') b.click();
        w.S.inst.update = (function (u) { return function (dt, e) { const t0 = this.t; u.call(this, dt, e); this.t = t0; }; })(w.S.inst.update);
      }, [rung, T]);
      const out = await page.evaluate(() => new Promise((res) => {
        const inst = window.womb.S.inst, h = window.womb.env.hand; const Tm = (window.__Tm = {});
        const wrap = (o, n, tag) => { const f = o[n]; if (!f || f.__w) return; const g = function (...a) { const t = performance.now(); const r = f.apply(this, a); const M = window.__Tm; M[tag] = (M[tag] || 0) + performance.now() - t; return r; }; g.__w = 1; o[n] = g; };
        for (const n of ['draw', 'drawOvary', 'drawTube', 'drawLining', 'drawFimbriae', 'drawFlecks', 'wayLabels', 'drawStrip', 'nearLabels']) wrap(inst, n, n);
        for (const n of ['wash', 'contour', 'stroke', 'blob', 'label']) wrap(h, n, 'hand.' + n);
        let n = 0; const t0 = performance.now();
        const loop = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(loop); else { for (const k in Tm) Tm[k] = +(Tm[k] / n).toFixed(2); res({ fps: +(n / 1.5).toFixed(1), ms: Tm }); } };
        requestAnimationFrame(loop);
      }));
      console.log('T', T, 'rung', rung, JSON.stringify(out));
    }
  }
};
