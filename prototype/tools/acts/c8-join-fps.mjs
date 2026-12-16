// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: frame rate at each rung at the opening (6a, 6.1, 6b) and at stage 12.5, for the before / after of the opening's change.
// Run: node tools/shot.mjs --url "?scene=c8&nodialog=1" --script tools/acts/c8-join-fps.mjs --out shots/c8-join-fps.png   (--site dist for the older build)
export default async (page) => {
  for (const s of [6, 6.1, 6.4, 12.5]) {
    await page.evaluate((s) => { window.womb.S.inst.s = s; window.womb.S.inst.dragAt = 1e9; }, s);
    const out = [];
    for (const rung of [0, 1, 2, 3, 4]) {
      await page.evaluate((r) => { window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true); }, rung);
      await page.waitForTimeout(300);
      out.push(await page.evaluate(() => new Promise((res) => {
        let n = 0; const t0 = performance.now();
        const f = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else res(Math.round(n / 1.5)); };
        requestAnimationFrame(f);
      })));
    }
    console.log('s', s, 'fps by rung', out.join(' '));
  }
};
