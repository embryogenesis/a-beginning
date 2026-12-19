// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c0&nodialog=1 size=1280x800 secs=45
// Frame rate with the layer of forces off and on (c8 and c10 at every rung, at a stage that has arrows). Prints to stdout.
//   node tools/shot.mjs --url "?scene=c0&nodialog=1" --script tools/acts/forces-fps.mjs --out shots/forces-fps.png
const fpsNow = (page) => page.evaluate(() => new Promise((res) => {
  let n = 0; const t0 = performance.now();
  const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(n / 2); };
  requestAnimationFrame(f);
}));
export default async (page) => {
  const set = (id, key, val, rung) => page.evaluate(([id, key, val, rung]) => {
    const w = window.womb; w.env.view.rungIndex = 0; w.goScene(id, { rung: 0, instant: true });
    w.S.inst[key] = val; w.dirty(); w.S.inst.dragAt = 1e9; if (w.S.inst.setSpans) w.S.inst.setSpans(w.env);
    w.view.set(w.S.scene, rung, w.S.inst, true);
  }, [id, key, val, rung]);
  const forces = (on) => page.evaluate((on) => { const b = document.getElementById('t-forces'); if (window.womb.S.forces !== on) b.click(); const w = window.womb; if (w.panel.isOpen()) w.panel.hide(); }, on);
  for (const [id, key, val, rungs] of [['c8', 's', 12.2, [0, 1, 2, 3, 4]], ['c10', 'D', 40.5, [0, 1, 2, 3]]]) {
    for (const r of rungs) {
      await set(id, key, val, r);
      await page.waitForTimeout(500);
      await forces(false);
      const off = await fpsNow(page);
      await forces(true);
      await page.waitForTimeout(300);
      const n = await page.evaluate(() => window.womb.S.fItems.length);
      const on = await fpsNow(page);
      await forces(false);
      console.log(`${id} rung ${r}: off ${off} fps, on ${on} fps (${n} signs)`);
    }
  }
};
