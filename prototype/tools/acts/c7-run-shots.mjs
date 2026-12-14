// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: pictures taken while the days run (the blend of two pictures a tenth of a day apart, the kept pictures mapped to the moving camera), to be looked at
// beside the exact ones. Env: DAYS="8.04,9.04,11.04,12.04,12.54" RUNG=1 CLOCK=quick PREFIX="c7-run" WAIT=900
// Run: node tools/shot.mjs --url "?scene=c7&nodialog=1" --script tools/acts/c7-run-shots.mjs --out shots/c7-run-end.png
export default async (page, shot) => {
  const days = (process.env.DAYS ?? '8.04,9.04,11.04,12.04,12.54').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'c7-run';
  if (process.env.CLOCK) await page.evaluate((c) => { document.querySelector(`#clock-btns [data-clock="${c}"]`)?.click(); }, process.env.CLOCK);
  for (const d of days) {
    await page.evaluate(([d, r]) => { const w = window.womb, I = w.S.inst; I.D = d; I.dragAt = -99; w.view.set(w.S.scene, r, I, true); }, [d, Number(process.env.RUNG ?? 1)]);
    await page.waitForTimeout(Number(process.env.WAIT ?? 900));
    const D = await page.evaluate(() => window.womb.S.inst.D);
    console.log('day now', D.toFixed(3));
    await shot(prefix + '-' + String(d).replace('.', '_'));
  }
};
