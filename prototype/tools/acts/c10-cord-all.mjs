// SPDX-License-Identifier: AGPL-3.0-or-later
// c10: every stage 11-23 (the day each stage starts, plus 0.5 in) at the rung in C10_RUNG (default 0 and 1), plus half-way times. Names c10-cord-<tag>-d<day>-r<rung>.
const D = [28, 29, 30, 33, 35, 37, 40, 42, 45, 47, 50, 52, 55, 58];
const HALF = [28.5, 31.5, 34, 38.5, 41, 43.5, 46, 48.5, 51, 53.5, 56.5];
const days = (process.env.C10_DAYS ? process.env.C10_DAYS.split(',').map(Number) : D.concat(HALF).sort((a, b) => a - b));
const rungs = (process.env.C10_RUNG || '0,1').split(',').map(Number);
const TAG = process.env.C10_TAG || 'all';
export default async (page, shot) => {
  for (const r of rungs) for (const d of days) {
    await page.evaluate(([dd, rr]) => {
      const w = window.womb;
      w.S.inst.D = dd; w.S.inst.dragAt = -99; w.S.inst.setSpans(w.env);
      w.view.set(w.S.scene, rr, w.S.inst, true);
      w.S.inst.update(1, w.env); w.S.inst.D = dd;
    }, [d, r]);
    await page.waitForTimeout(120);
    await page.evaluate(() => { const w = window.womb; const d = w.S.inst.D; w.S.inst.update(1, w.env); w.S.inst.D = d; });
    await page.waitForTimeout(90);
    await shot(`c10-cord-${TAG}-d${d}-r${r}`);
  }
};
