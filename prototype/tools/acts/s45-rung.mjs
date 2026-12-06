// SPDX-License-Identifier: AGPL-3.0-or-later
// Sets a rung instantly (the scene's opening glide would otherwise override ?rung=) and waits a moment.
//   RUNG=3 node tools/shot.mjs --url "?scene=s4&t=100&still=1&nodialog=1" --script tools/acts/s45-rung.mjs --out shots/x.png
export default async (page) => {
  const r = Number(process.env.RUNG ?? 0);
  await page.evaluate((r) => { window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true); }, r);
  await page.waitForTimeout(Number(process.env.WAIT ?? 500));
};
