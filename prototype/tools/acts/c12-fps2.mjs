// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: frame rate along the one line (held at x = 0.03 before admission, 0.2 in the opening, 0.6 and 0.9 in the second stage) on rungs 0, 1, 2, 3.
export default async (page) => {
  await page.waitForTimeout(400);
  for (const q of (process.env.XS || '0.03,0.2,0.6,0.9').split(',').map(Number)) for (const rung of [0, 1, 2, 3]) {
    await page.evaluate(([r, q]) => { const w = window.womb, i = w.S.inst; i.x = q; i.dragAt = i.life + 999; w.view.set(w.S.scene, r, i, true); }, [rung, q]);
    await page.waitForTimeout(500);
    const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(n / 2); }; requestAnimationFrame(f); }));
    console.log('x', q, 'rung', rung, 'fps', fps);
  }
};
