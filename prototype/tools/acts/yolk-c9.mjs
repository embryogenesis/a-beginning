// SPDX-License-Identifier: AGPL-3.0-or-later
// c9: its last frame (day 49 of her count) at the whole rung and the closer one, to read beside c10's first frame.
export default async (page, shot) => {
  for (const [d, r] of [[49, 0], [49, 1], [44, 0]]) {
    await page.evaluate(([x, rr]) => { window.womb.S.inst.setDay(x); window.womb.view.set(window.womb.S.scene, rr, window.womb.S.inst, true); }, [d, r]);
    await page.waitForTimeout(900);
    await shot(`yolk-c9-d${d}-r${r}`);
  }
};
