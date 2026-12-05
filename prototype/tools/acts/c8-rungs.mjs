// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: each rung, at a stage where it shows something (stage 12.5 for the body, 7 for the streak).
export default async (page, shot) => {
  const set = (s, r) => page.evaluate(([s, r]) => { const w = window.womb; w.S.inst.s = s; w.S.inst.dragAt = 1e9; w.view.set(w.S.scene, r, w.S.inst, true); }, [s, r]);
  for (const [s, r, n] of [[12.6, 1, 'whole'], [10.4, 2, 'plan'], [10.4, 3, 'section'], [7, 3, 'section7'], [7, 2, 'plan7']]) {
    await set(s, r);
    await page.waitForTimeout(1500);
    await shot('c8-rung-' + n);
  }
};
