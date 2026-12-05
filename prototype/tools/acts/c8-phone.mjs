// SPDX-License-Identifier: AGPL-3.0-or-later
// c8 on a phone (run with --size 390x844): the first rung at two stages, then each other rung.
export default async (page, shot) => {
  const set = (s, r) => page.evaluate(([s, r]) => { const w = window.womb; w.S.inst.s = s; w.S.inst.dragAt = 1e9; w.view.set(w.S.scene, r, w.S.inst, true); }, [s, r]);
  for (const [s, r, n] of [[6, 0, 'a'], [13, 0, 'b'], [13, 1, 'c'], [10.4, 2, 'd'], [12, 3, 'e']]) {
    await set(s, r);
    await page.waitForTimeout(2500);
    await shot('c8-phone-' + n);
  }
};
