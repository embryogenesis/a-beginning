// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: frame rate at each rung, at a stage where everything is drawn (stage 12.5).
export default async (page) => {
  await page.evaluate(() => { window.womb.S.inst.s = 12.5; window.womb.S.inst.dragAt = 1e9; });
  for (const rung of [0, 1, 2, 3, 4]) {
    await page.evaluate((r) => { window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true); }, rung);
    const fps = await page.evaluate(() => new Promise((res) => {
      let n = 0; const t0 = performance.now();
      const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(n / 2); };
      requestAnimationFrame(f);
    }));
    console.log('rung', rung, 'fps', fps);
  }
};
