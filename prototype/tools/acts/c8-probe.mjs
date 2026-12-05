// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: prints the free area and the view, to place the drawings.
export default async (page) => {
  const r = await page.evaluate(() => {
    const w = window.womb;
    const e = w.S.env ?? w.env;
    return JSON.stringify({ keys: Object.keys(w), free: e && e.free, view: e && e.view && { x: e.view.x, y: e.view.y, scale: e.view.scale, cx: e.view.cx, cy: e.view.cy, span: e.view.span }, ins: e && e.insets, W: e && [e.width, e.height] });
  });
  console.log(r);
};
