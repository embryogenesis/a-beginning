// SPDX-License-Identifier: AGPL-3.0-or-later
// S2 frame rates: every rung (the close one too) at t=20 (carrying) and t=100 (waiting in the tube), 2 s each.
// Run: node tools/shot.mjs --url "?scene=s2&nodialog=1&still=1" --script tools/acts/s2-fps.mjs   (sandbox off)
export default async (page) => {
  const origin = new URL(page.url()).origin;
  for (const t of [20, 100]) {
    for (const rung of [0, 1, 2, 3]) {
      await page.goto(`${origin}/?scene=s2&nodialog=1&t=${t}&rung=${rung}`);
      await page.waitForFunction(() => window.womb && window.womb.S && window.womb.S.inst, null, { timeout: 15000 });
      await page.waitForTimeout(1500);
      const fps = await page.evaluate(() => new Promise((res) => {
        let n = 0; const t0 = performance.now();
        const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(n / 2); };
        requestAnimationFrame(f);
      }));
      console.log('t', t, 'rung', rung, 'fps', fps);
    }
  }
};
