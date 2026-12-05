// SPDX-License-Identifier: AGPL-3.0-or-later
// Frame-rate probe for c6/c7: counts animation frames over 2 s at every rung of the scene, at a late and an early state.
// Run: node tools/shot.mjs --url "?scene=c7&nodialog=1" --script tools/acts/c6-fps.mjs   (also ?scene=c6)
export default async (page) => {
  const n = await page.evaluate(() => window.womb.S.scene.rungs.length);
  const late = await page.evaluate(() => (window.womb.S.scene.id === 'c7' ? 12.5 : 112));
  for (const [label, v] of [['late', late], ['mid', await page.evaluate(() => (window.womb.S.scene.id === 'c7' ? 9 : 70))]]) {
    for (let rung = 0; rung < n; rung++) {
      await page.evaluate(([r, v]) => { const i = window.womb.S.inst; if (window.womb.S.scene.id === 'c7') i.D = v; else i.T = v; i.dragAt = i.life + 999; window.womb.view.set(window.womb.S.scene, r, i, true); }, [rung, v]);
      await page.waitForTimeout(400);
      const fps = await page.evaluate(() => new Promise((res) => {
        let k = 0; const t0 = performance.now();
        const f = () => { k++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(k / 2); };
        requestAnimationFrame(f);
      }));
      console.log(label, 'rung', rung, 'fps', fps);
    }
  }
};
