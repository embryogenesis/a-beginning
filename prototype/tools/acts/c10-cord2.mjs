// SPDX-License-Identifier: AGPL-3.0-or-later
// c10 cord check: C10_LIST="day:rung,..." ; names shots c10-cord-<tag>-d<day>-r<rung>. env C10_TAG
const LIST = (process.env.C10_LIST || '33:0,50:0,52:0,33:1,50:1,52:1').split(',').map((s) => s.split(':').map(Number));
const TAG = process.env.C10_TAG || 'x';
export default async (page, shot) => {
  for (const [d, r] of LIST) {
    await page.evaluate(([dd, rr]) => {
      const w = window.womb;
      w.S.inst.D = dd; w.S.inst.dragAt = -99; w.S.inst.setSpans(w.env);
      w.view.set(w.S.scene, rr, w.S.inst, true);
      w.S.inst.update(1, w.env); w.S.inst.D = dd;
    }, [d, r]);
    await page.waitForTimeout(350);
    await page.evaluate(() => { const w = window.womb; const d = w.S.inst.D; w.S.inst.update(1, w.env); w.S.inst.D = d; });
    await page.waitForTimeout(250);
    await shot(`c10-cord2-${TAG}-d${d}-r${r}`);
  }
};
