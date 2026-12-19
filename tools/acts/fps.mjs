// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c0&nodialog=1 size=1280x800 secs=7
// Frame-rate probe: counts animation frames over 2 s at each rung. Prints to stdout.
export default async (page) => {
  for (const rung of [0, 1, 2]) {
    await page.evaluate((r) => { window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true); }, rung);
    const fps = await page.evaluate(() => new Promise((res) => {
      let n = 0; const t0 = performance.now();
      const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(n / 2); };
      requestAnimationFrame(f);
    }));
    console.log('rung', rung, 'fps', fps);
  }
};
