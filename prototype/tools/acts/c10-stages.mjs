// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c10&nodialog=1&still=1 size=1280x800 secs=25
// c10 (days 28-58, stages 11-23): set the day and the rung, take a picture of each. Usage: --script tools/acts/c10-stages.mjs
// (env C10_LIST = "day:rung,day:rung" overrides the default list)
const LIST = (process.env.C10_LIST || '28:1,29:1,30:1,33:1,35:1,37:1,40:1,42:1,45:1,47:1,50:1,52:1,55:1,58:1,28:0,36:0,44:0,52:0,58:0,32:2,40:2,48:2,56:2,35:3,42:3,50:3,57:3').split(',').map((s) => s.split(':').map(Number));
export default async (page, shot) => {
  for (const [d, r] of LIST) {
    await page.evaluate(([dd, rr]) => {
      const w = window.womb;
      w.S.inst.D = dd; w.dirty();
      w.S.inst.dragAt = -99;
      w.S.inst.setSpans(w.env);
      w.view.set(w.S.scene, rr, w.S.inst, true);
      w.S.inst.update(1, w.env); // snaps the label fade
      w.S.inst.D = dd; w.dirty();
    }, [d, r]);
    await page.waitForTimeout(400);
    await page.evaluate(() => { const w = window.womb; const d = w.S.inst.D; w.S.inst.update(1, w.env); w.S.inst.D = d; });
    await page.waitForTimeout(300);
    await shot(`c10-d${d}-r${r}`);
  }
};
