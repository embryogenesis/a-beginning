// SPDX-License-Identifier: AGPL-3.0-or-later
// c10: prints the free area and insets of the page (layout probe)
export default async (page) => {
  const o = await page.evaluate(() => { const e = window.womb.env; return { free: e.free, insets: e.insets, w: e.width, h: e.height }; });
  console.log(JSON.stringify(o));
};
