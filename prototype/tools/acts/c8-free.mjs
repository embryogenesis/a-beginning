// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: print env.free (and goOn region) at the stage 13 end and at stage 6.
export default async (page) => {
  for (const s of [6, 13]) {
    const r = await page.evaluate((s) => { const w = window.womb; const i = w.S.inst; i.s = s; i.dragAt = 1e9; i.reached = s >= 13; w.view.set(w.S.scene, 0, i, true); return JSON.stringify({ free: w.env.free, goOn: w.env.regions.goOn, strip: w.env.regions.strip, meta: w.env.regions.meta }); }, s);
    console.log('stage', s, r);
    await page.waitForTimeout(1500);
  }
};
