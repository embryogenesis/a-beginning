// SPDX-License-Identifier: AGPL-3.0-or-later
// c10: where the yolk sac lies, day by day (world units): prints day, stage, sac centre, radius, gap to the body (mm), distance to the chorion wall (mm). env STEP (days), FROM, TO.
export default async (page) => {
  const step = Number(process.env.STEP ?? 0.25), from = Number(process.env.FROM ?? 28), to = Number(process.env.TO ?? 58);
  await page.evaluate(() => { window.womb.view.set(window.womb.S.scene, 0, window.womb.S.inst, true); });
  for (let d = from; d <= to + 1e-9; d += step) {
    const r = await page.evaluate((dd) => new Promise((res) => {
      const w = window.womb, s = w.S.inst;
      s.D = dd; s.dragAt = s.life + 1e6; s.setSpans(w.env);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const y = s._per.yolk, G = s.G(w.env);
        const wall = G.rWall(Math.atan2(y.c[1], y.c[0])) - Math.hypot(y.c[0], y.c[1]) - y.r;
        res({ S: G.S, c: y.c, r: y.r, gap: y.gapMm, wall: wall / 10, yMm: G.yolkMm });
      }));
    }), d);
    console.log(`d${d.toFixed(2)} S${r.S.toFixed(2)} c(${(r.c[0] / 10).toFixed(1)},${(r.c[1] / 10).toFixed(1)}) mm  yolk ${r.yMm.toFixed(2)} mm  gap ${r.gap.toFixed(2)} mm  wall ${r.wall.toFixed(2)} mm`);
  }
};
