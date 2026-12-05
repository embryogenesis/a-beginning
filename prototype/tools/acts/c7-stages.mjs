// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: one picture per described day. Env: DAYS="5,6,7,8,9,10,11,12,13" PREFIX="c7-day" SETTLE=500
// Run: node tools/shot.mjs --url "?scene=c7&rung=1&still=1&nodialog=1" --script tools/acts/c7-stages.mjs
export default async (page, shot) => {
  const days = (process.env.DAYS ?? '5,6,7,8,9,10,11,12,13').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'c7-day';
  const settle = Number(process.env.SETTLE ?? 700);
  for (const d of days) {
    await page.evaluate((d) => { const i = window.womb.S.inst; i.D = d; i.dragAt = i.life + 60; i.update(0, i.e); }, d);
    await page.waitForTimeout(settle);
    await shot(prefix + String(d).replace('.', '_'));
  }
};
