// SPDX-License-Identifier: AGPL-3.0-or-later
// c0: the names at the start (the mother's mother), as a child (the daughter), mid-life and at the end (the mother, the father), with Go on; rung 1 and 2.
export default async (page, shot) => {
  const set = (Y) => page.evaluate((Y) => { const i = window.womb.S.inst; i.Y = Y; i.reachedY = Y >= 12; i.dragAt = i.life + 5; }, Y);
  const rung = (r) => page.evaluate((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), r);
  await page.waitForTimeout(500); await shot('c0-n-start');
  await set(6); await page.waitForTimeout(1500); await shot('c0-n-child');
  await set(30); await page.waitForTimeout(2500); await shot('c0-n-mid');
  await set(50); await page.waitForTimeout(2500); await shot('c0-n-goon');
  await rung(1); await page.waitForTimeout(1500); await shot('c0-n-r1');
  await rung(2); await page.waitForTimeout(1500); await shot('c0-n-r2');
};
