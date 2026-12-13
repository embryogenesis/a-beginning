// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: frame rate at weeks 10, 25, 37 (env WEEKS) at every rung. Start: ?scene=c11&t=1&nodialog=1
export default async (page) => {
  const weeks = (process.env.WEEKS ?? '10,25,37').split(',').map(Number);
  for (const w of weeks) for (const rung of [0, 1, 2]) {
    await page.evaluate(([r, w]) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e9; window.womb.view.set(window.womb.S.scene, r, s, true); }, [rung, w]);
    await page.waitForTimeout(600);
    const fps = await page.evaluate(() => new Promise((res) => {
      let n = 0; const t0 = performance.now();
      const f = () => { n++; if (performance.now() - t0 < 2500) requestAnimationFrame(f); else res(n / 2.5); };
      requestAnimationFrame(f);
    }));
    console.log('week', w, 'rung', rung, 'fps', fps.toFixed(1));
  }
};
