// SPDX-License-Identifier: AGPL-3.0-or-later
// c10: frame rate at days 36, 50, 58 (env DAYS) at rungs 0 and 1, with the yolk sac, the stalk and the inset drawn.
export default async (page) => {
  const days = (process.env.DAYS ?? '36,50,58').split(',').map(Number);
  for (const d of days) for (const r of [0, 1]) {
    await page.evaluate(([dd, rr]) => { const s = window.womb.S.inst; s.D = dd; s.dragAt = s.life + 1e9; window.womb.view.set(window.womb.S.scene, rr, s, true); }, [d, r]);
    await page.waitForTimeout(700);
    const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2500) requestAnimationFrame(f); else res(n / 2.5); }; requestAnimationFrame(f); }));
    console.log('day', d, 'rung', r, 'fps', fps.toFixed(1));
  }
};
