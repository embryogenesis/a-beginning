// SPDX-License-Identifier: AGPL-3.0-or-later
// c0: hold cards on the mother's mother, the egg and the father; a factoid.
export default async (page, shot) => {
  const hold = async (x, y, name) => {
    await page.mouse.move(x, y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot(name); await page.mouse.up(); await page.waitForTimeout(200);
  };
  await page.waitForTimeout(400);
  await hold(430, 330, 'c0-card-womb');
  await hold(850, 340, 'c0-card-father');
  await page.keyboard.press('Escape');
};
