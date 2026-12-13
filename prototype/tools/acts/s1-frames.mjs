// SPDX-License-Identifier: AGPL-3.0-or-later
// Frame times of s1 over 3 s at each rung, with the clock running at the time given in the address: mean, worst, and how many frames took over 20 ms.
export default async (page) => {
  for (const rung of [0, 1]) {
    await page.evaluate((r) => { window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true); }, rung);
    const res = await page.evaluate(() => new Promise((done) => {
      const d = []; let last = performance.now(); const t0 = last;
      const f = (t) => { d.push(t - last); last = t; if (t - t0 < 3000) requestAnimationFrame(f); else done(d); };
      requestAnimationFrame(f);
    }));
    const mean = res.reduce((a, b) => a + b, 0) / res.length;
    console.log('rung', rung, 'frames', res.length, 'mean ms', mean.toFixed(2), 'worst', Math.max(...res).toFixed(1), '>20ms', res.filter((x) => x > 20).length);
  }
};
