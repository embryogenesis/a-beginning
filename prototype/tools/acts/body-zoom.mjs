// SPDX-License-Identifier: AGPL-3.0-or-later
// Helper for pictures of the figures sheet: BODY_RUNG, BODY_X, BODY_Y, BODY_SPAN move the camera of one rung.
export default async (page) => {
  const a = { r: +process.env.BODY_RUNG, x: +process.env.BODY_X, y: +process.env.BODY_Y, sp: +process.env.BODY_SPAN };
  await page.evaluate((a) => {
    const w = window.womb, s = w.S.scene, r = s.rungs[a.r];
    r.x = a.x; r.y = a.y; r.span = a.sp;
    w.view.set(s, a.r, w.S.inst, true);
  }, a);
  await page.waitForTimeout(600);
};
