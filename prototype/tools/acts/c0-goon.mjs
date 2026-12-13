// SPDX-License-Identifier: AGPL-3.0-or-later
// c0: the end of the years, with the "Go on" box showing.
export default async (page, shot) => {
  await page.evaluate(() => { const i = window.womb.S.inst; i.Y = 50; i.reachedY = true; i.dragAt = i.life + 5; });
  await page.waitForTimeout(2500);
  await shot('c0-eggs-goon');
};
