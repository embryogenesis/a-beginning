// SPDX-License-Identifier: AGPL-3.0-or-later
// Prints the camera and the free area (a helper for looking at layouts).
export default async (page) => {
  const o = await page.evaluate(() => {
    const w = window.womb, e = w.env, s = w.S.inst;
    return { free: e.free, cx: e.view.cx, cy: e.view.cy, scale: e.view.scale, vx: e.view.x, vy: e.view.y, span: e.view.span, rung: w.S.scene.rungs[w.view.rungIndex], lay: s.layout ? s.layout(e.free) : null };
  });
  console.log(JSON.stringify(o));
};
