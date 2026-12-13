// SPDX-License-Identifier: AGPL-3.0-or-later
// Looks at part of the plate of s1 at a closer span (for checking by eye): S1_X, S1_Y, S1_SPAN in the environment.
export default async (page) => {
  const x = Number(process.env.S1_X ?? -34), y = Number(process.env.S1_Y ?? -70), span = Number(process.env.S1_SPAN ?? 200);
  await page.evaluate(([x, y, span]) => {
    const w = window.womb, sc = w.S.scene;
    const rg = sc.rungs ?? w.S.scene.rungs;
    rg[0].x = x; rg[0].y = y; rg[0].span = span;
    w.view.set(w.S.scene, 0, w.S.inst, true);
  }, [x, y, span]);
  await page.waitForTimeout(400);
};
