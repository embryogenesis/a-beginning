// SPDX-License-Identifier: AGPL-3.0-or-later
// c10: walk the stages at every rung and save pictures shots/c10-b<stage>-r<rung>.png.
// env C10_STAGES = "13,14,..." (default: all 11..23 at their start day), C10_RUNGS = "1,2,3" (default 1,2,3), C10_PORT=1 does nothing special (use --size 390x844 in the shot call).
const START = { 11: 28, 12: 29.2, 13: 30.5, 14: 33.5, 15: 35.5, 16: 37.5, 17: 40.5, 18: 42.5, 19: 45.5, 20: 47.5, 21: 50.5, 22: 52.5, 23: 56 };
const STAGES = (process.env.C10_STAGES || '11,12,13,14,15,16,17,18,19,20,21,22,23').split(',').map(Number);
const RUNGS = (process.env.C10_RUNGS || '1,2,3').split(',').map(Number);
export default async (page, shot) => {
  for (const r of RUNGS) {
    for (const st of STAGES) {
      const d = START[st];
      await page.evaluate(([dd, rr]) => {
        const w = window.womb;
        w.S.inst.D = dd; w.S.inst.dragAt = -99;
        w.S.inst.setSpans(w.env);
        w.view.set(w.S.scene, rr, w.S.inst, true);
        w.S.inst.update(1, w.env); w.S.inst.D = dd;
      }, [d, r]);
      await page.waitForTimeout(350);
      await page.evaluate((dd) => { const w = window.womb; w.S.inst.update(1, w.env); w.S.inst.D = dd; }, d);
      await page.waitForTimeout(250);
      await shot(`c10-b${st}-r${r}`);
    }
  }
};
