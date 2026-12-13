// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: a picture at chosen weeks and rungs. Env: WAIT=ms after setting a week (default 700), WEEKS="10,20,30,40" RUNGS="0,1,2" PREFIX="c11-x" BURST=n (frames per week, 3 s apart).
export default async (page, shot) => {
  const weeks = (process.env.WEEKS ?? '10,20,30,40').split(',').map(Number);
  const rungs = (process.env.RUNGS ?? '0,1,2').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'c11-x';
  const burst = Number(process.env.BURST ?? 1);
  const I = (fn, a) => page.evaluate(fn, a);
  for (const r of rungs) {
    await I((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), r);
    for (const w of weeks) {
      await I((w) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e6; s.touching = false; }, w);
      await page.waitForTimeout(Number(process.env.WAIT ?? 700));
      for (let k = 0; k < burst; k++) {
        await shot(`${prefix}-w${w}-r${r}${burst > 1 ? '-' + k : ''}`);
        if (burst > 1) await page.waitForTimeout(3000);
      }
    }
  }
};
