// SPDX-License-Identifier: AGPL-3.0-or-later
// C7 hand-over: chapter 8's first frame (stage 6) at each of its rungs, to be set beside chapter 7's day 13 (shots/c7-i-c8first-r*.png).
// Run: node tools/shot.mjs --url "?scene=c8&nodialog=1&still=1" --script tools/acts/c7-i-c8first.mjs --out shots/c7-i-c8first-end.png
export default async (page, shot) => {
  const n = await page.evaluate(() => window.womb.S.scene.rungs.length);
  for (let r = 0; r < n; r++) {
    await page.evaluate((r) => { const w = window.womb, I = w.S.inst; I.s = 6; I.dragAt = I.life + 60; w.view.set(w.S.scene, r, I, true); }, r);
    await page.waitForTimeout(700);
    await shot('c7-i-c8first-r' + r);
  }
};
