// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: where the draw's milliseconds go. Wraps the instance's own parts (paintClose, paintLining, drawChild, drawLabels, drawLedger, drawFar, drawFilm)
// and times each with a canvas flush; the rest of draw() is the lining. Env: DAYS="5.5,6.5,7,9,12" RUNGS="0,1,2,3" N=60.
// Run: node tools/shot.mjs --url "?scene=c7&nodialog=1" --script tools/acts/c7-prof.mjs --out shots/c7-prof.png
const DAYS = (process.env.DAYS ?? '5.5,6.5,7,9,12').split(',').map(Number);
const RUNGS = (process.env.RUNGS ?? '1').split(',').map(Number);
const N = Number(process.env.N ?? 60);
export default async (page) => {
  for (const r of RUNGS) for (const d of DAYS) {
    const res = await page.evaluate(([r, d, N]) => {
      const w = window.womb, I = w.S.inst, env = w.env, sc = w.S.scene;
      I.D = d; I.dragAt = I.life + 1e6; w.view.set(sc, r, I, true);
      const cv = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0], ctx = cv.getContext('2d'), dpr = cv.width / env.width;
      const flush = () => ctx.getImageData(0, 0, 1, 1), now = () => performance.now();
      const T = {}, names = ['paintClose', 'paintLining', 'drawChild', 'drawLabels', 'drawLedger', 'drawFar', 'drawFilm'];
      const orig = {};
      for (const n of names) { orig[n] = I[n]; I[n] = function (...a) { const t = now(); const q = orig[n].apply(this, a); flush(); T[n] = (T[n] || 0) + now() - t; return q; }; }
      let tot = 0;
      for (let i = 0; i < N; i++) {
        const v = env.view;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); flush();
        const a = now();
        ctx.save();
        ctx.setTransform(dpr * v.scale, 0, 0, dpr * v.scale, dpr * (v.cx - v.x * v.scale), dpr * (v.cy - v.y * v.scale));
        env.hand.begin(); I.draw(ctx, env); flush(); ctx.restore();
        tot += now() - a;
        env.boil += (i % 70 === 69) ? 1 : 0;
      }
      for (const n of names) I[n] = orig[n];
      const o = { total: tot / N };
      for (const n of names) if (T[n]) o[n] = T[n] / N;
      return o;
    }, [r, d, N]);
    console.log(`rung ${r} day ${d}: ` + Object.entries(res).map(([k, v]) => `${k} ${v.toFixed(2)}`).join('  '));
  }
};
