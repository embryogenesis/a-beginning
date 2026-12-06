// SPDX-License-Identifier: AGPL-3.0-or-later
// figures-egg.js at the skin rung with the moment of the first polar body going out and the granules emptying.
export default async (page) => {
  await page.evaluate(async () => {
    const m = await import('/src/scenes/figures-egg.js');
    const inst = window.womb.S.inst;
    const orig = inst.draw;
    const p = inst.focus();
    const ex = p.x - Math.cos(2.3) * 63, ey = p.y - Math.sin(2.3) * 63;
    inst.draw = function (g, e) {
      orig.call(this, g, e);
      g.save(); g.fillStyle = '#f1e8d7'; g.globalAlpha = 1; g.fillRect(ex - 200, ey - 200, 400, 400); g.restore();
      m.drawEgg(e, { x: ex, y: ey, key: 'w1', life: 3, pb2: 1, spindle: 0.4, granules: 1, release: 0.5, releaseFrom: 2.0, corona: 1, processes: 0.5 });
    };
  });
  await page.waitForTimeout(600);
};
