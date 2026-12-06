// SPDX-License-Identifier: AGPL-3.0-or-later
// s6/s7: sets T and rung, holds at (X, Y), takes a picture of the card.  T=1500 RUNG=3 X=685 Y=365 PREFIX=s6-card
export default async (page, shot) => {
  const T = Number(process.env.T), r = Number(process.env.RUNG), x = Number(process.env.X), y = Number(process.env.Y);
  await page.evaluate(([r, t]) => { const w = window.womb; w.S.inst.T = t; w.view.set(w.S.scene, r, w.S.inst, true); }, [r, T]);
  await page.waitForTimeout(400);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(900);
  await shot(process.env.PREFIX || 'card');
  await page.mouse.up();
};
