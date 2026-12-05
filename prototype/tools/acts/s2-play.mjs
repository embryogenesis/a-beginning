// SPDX-License-Identifier: AGPL-3.0-or-later
// S2 play: drag a few sperm, they come back; the carrier goes on regardless.
export default async (page, shot) => {
  const info = () => page.evaluate(() => {
    const i = window.womb.S.inst, v = window.womb.env.view;
    return { sc: i.sc, scale: v.scale, cx: v.cx, cy: v.cy, vx: v.x, vy: v.y, few: [0, 1, 2, 3].map((k) => [i.px[k], i.py[k]]), pull: i.pull.slice(0, 4).map((p) => Math.hypot(p[0], p[1])) };
  });
  const a = await info();
  const sx = a.cx + (a.few[0][0] - a.vx) * a.scale, sy = a.cy + (a.few[0][1] - a.vy) * a.scale;
  console.log('before', JSON.stringify({ sc: a.sc, pull: a.pull }));
  await shot('s2-play-before');
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  for (let k = 1; k <= 14; k++) await page.mouse.move(sx + k * 14, sy - k * 9);
  await page.waitForTimeout(200);
  const b = await info();
  console.log('during', JSON.stringify({ sc: b.sc, pull: b.pull }));
  await shot('s2-play-during');
  await page.mouse.up();
  await page.waitForTimeout(3500);
  const c = await info();
  console.log('after', JSON.stringify({ sc: c.sc, pull: c.pull }));
  await shot('s2-play-after');
};
