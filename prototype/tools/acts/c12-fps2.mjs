// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: frame rate of the second stage (the head's way, held at q = 0.35 and 0.84) on rungs 0, 1, 2, 3.
export default async (page) => {
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'The head’s way' }).click();
  for (const q of [0.35, 0.84]) for (const rung of [0, 1, 2, 3]) {
    await page.evaluate(([r, q]) => { const w = window.womb, i = w.S.inst; i.q = q; i.dragAt = i.life + 999; w.view.set(w.S.scene, r, i, true); }, [rung, q]);
    await page.waitForTimeout(500);
    const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(n / 2); }; requestAnimationFrame(f); }));
    console.log('q', q, 'rung', rung, 'fps', fps);
  }
};
