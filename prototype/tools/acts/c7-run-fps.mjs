// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: frames a second with the clock stopped (STOP=1, the days held by a far-off drag stamp) and with the days running, at each rung and a few days.
// Env: DAYS="7.5,9,11,12.5" RUNGS="0,1,2,3" STOP=1 SECS=3 CLOCK=week|quick|slow; NOBUCKET=1 holds the days (so the picture is drawn at the exact day) and moves D by hand each frame
// at the clock's rate: the cost of running days without the two-picture blend
// Run: node tools/shot.mjs --url "?scene=c7&nodialog=1" --script tools/acts/c7-run-fps.mjs --out shots/c7-run-fps.png
const DAYS = (process.env.DAYS ?? '7.5,9,11,12.5').split(',').map(Number);
const RUNGS = (process.env.RUNGS ?? '0,1,2,3').split(',').map(Number);
const SECS = Number(process.env.SECS ?? 3);
export default async (page) => {
  if (process.env.CLOCK) await page.evaluate((c) => { document.querySelector(`#clock-btns [data-clock="${c}"]`)?.click(); }, process.env.CLOCK);
  for (const r of RUNGS) for (const d of DAYS) {
    await page.evaluate(([r, d, stop, nb]) => {
      const w = window.womb, I = w.S.inst;
      I.D = d; I.dragAt = stop || nb ? I.life + 1e6 : -99; w.view.set(w.S.scene, r, I, true);
    }, [r, d, !!process.env.STOP, !!process.env.NOBUCKET]);
    await page.waitForTimeout(1500);
    const fps = await page.evaluate(([secs, nb]) => new Promise((res) => {
      let n = 0; const t0 = performance.now(), d0 = window.womb.S.inst.D; let tl = t0;
      const f = () => { n++; if (nb) { const I = window.womb.S.inst, t = performance.now(); I.D += ((t - tl) / 1000) * I.e.clock.rate / 86400; tl = t; } if (performance.now() - t0 < secs * 1000) requestAnimationFrame(f); else res({ fps: n / secs, moved: window.womb.S.inst.D - d0 }); };
      requestAnimationFrame(f);
    }), [SECS, !!process.env.NOBUCKET]);
    console.log(`rung ${r} day ${d}: ${fps.fps.toFixed(1)} fps${process.env.STOP ? ' (stopped)' : ' (running, days moved ' + fps.moved.toFixed(3) + ')'}`);
  }
};
