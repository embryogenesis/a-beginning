// SPDX-License-Identifier: AGPL-3.0-or-later
// C7 second pass: one picture per day at the rung given by the url. Env: DAYS="6,6.6" PREFIX="c7-p2-x-" SETTLE=500
export default async (page, shot) => {
  const days = (process.env.DAYS ?? '6,7').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'c7-p2-x-';
  const settle = Number(process.env.SETTLE ?? 600);
  for (const d of days) {
    await page.evaluate((d) => { const i = window.womb.S.inst; i.D = d; i.dragAt = i.life + 60; i.update(0, i.e); }, d);
    await page.waitForTimeout(settle);
    await shot(prefix + String(d).replace('.', '_'));
  }
};
