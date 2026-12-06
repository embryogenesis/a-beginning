// SPDX-License-Identifier: AGPL-3.0-or-later
// s6/s7: sets the scene's T and the rung, takes a picture of each (own check script).
//   MOMENTS="-2,4,600" RUNGS="0,1,2" PREFIX=s6-before node tools/shot.mjs --url "?scene=s6&still=1&nodialog=1" --script tools/acts/s67-moments.mjs
export default async (page, shot) => {
  const ms = (process.env.MOMENTS || '0').split(',').map(Number);
  const rs = (process.env.RUNGS || '1').split(',').map(Number);
  const pre = process.env.PREFIX || 'm';
  for (const r of rs) {
    for (const t of ms) {
      await page.evaluate(([r, t]) => { const w = window.womb; w.S.inst.T = t; w.view.set(w.S.scene, r, w.S.inst, true); }, [r, t]);
      await page.waitForTimeout(350);
      await shot(`${pre}-r${r}-t${String(t).replace('.', 'p').replace('-', 'm')}`);
    }
  }
};
