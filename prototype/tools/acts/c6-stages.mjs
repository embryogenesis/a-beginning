// SPDX-License-Identifier: AGPL-3.0-or-later
// C6: one picture per described hour after the injection. Env: HOURS="30,45,60,..." PREFIX="c6-h" SETTLE=500
// Run: node tools/shot.mjs --url "?scene=c6&rung=1&still=1&nodialog=1" --script tools/acts/c6-stages.mjs
export default async (page, shot) => {
  const hours = (process.env.HOURS ?? '24,30,38.8,45,56,75,95,106,112,116').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'c6-h';
  const settle = Number(process.env.SETTLE ?? 600);
  for (const T of hours) {
    await page.evaluate((T) => { const i = window.womb.S.inst; i.T = T; i.dragAt = i.life + 60; i.update(0, i.e); }, T);
    await page.waitForTimeout(settle);
    await shot(prefix + String(T).replace('.', '_'));
  }
};
