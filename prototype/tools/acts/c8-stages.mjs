// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: every stage at every rung, in three variants that must show the same framing.
//   C8_MODE=glide    the plain page: the rung is entered with the glide (view.set not instant) and the shot waits C8_WAIT ms (default 2800)
//   C8_MODE=reduced  run the shot with ?scene=c8&reduced=1&nodialog=1: the camera jumps; C8_WAIT default 500
//   C8_MODE=still    ignores the page it was started on and loads ?scene=c8&still=1&nodialog=1&rung=N&t=T for each stage and rung
//                    (T seconds on the 'weeks' clock: stage = 6 + T * 0.0146604), C8_WAIT default 500
// Env: C8_STAGES (default 6..13), C8_RUNGS (default 0..4; 0 all, 1 body/whole, 2 plan, 3 section, 4 side), C8_TAG (file name part, default the mode),
//      C8_DONE=1 marks the scene done first (the "Go on" box is up: the free area is smaller).
// Pictures: shots/c8-<tag>-st<stage>-r<rung>.png; one line of JSON per picture with the share of the free area the drawing takes.
const fill = (page) => page.evaluate(() => { const w = window.womb, i = w.S.inst; return JSON.stringify(i.fillInfo ? i.fillInfo(w.env) : {}); });
export default async (page, shot) => {
  const stages = (process.env.C8_STAGES || '6,7,8,9,10,11,12,13').split(',').map(Number);
  const rungs = (process.env.C8_RUNGS || '0,1,2,3,4').split(',').map(Number);
  const mode = process.env.C8_MODE || 'glide';
  const tag = process.env.C8_TAG || mode;
  const wait = Number(process.env.C8_WAIT || (mode === 'glide' ? 2800 : 500));
  const done = process.env.C8_DONE === '1';
  const base = new URL(page.url());
  for (const r of rungs) for (const s of stages) {
    if (mode === 'still') {
      const T = Math.round(((s - 6) / 0.0146604) * 10) / 10;
      await page.goto(`${base.origin}${base.pathname}?scene=c8&nodialog=1&still=1&rung=${r}&t=${T}`, { waitUntil: 'load' });
      if (done) await page.evaluate(() => { window.womb.S.inst.reached = true; });
      await page.waitForTimeout(wait + 400);
    } else {
      await page.evaluate(([v, r, d, instant]) => {
        const w = window.womb, i = w.S.inst;
        i.s = v; i.dragAt = 1e9; i.reached = d;
        w.view.set(w.S.scene, r, i, instant);
      }, [s, r, done, mode !== 'glide']);
      await page.waitForTimeout(wait);
    }
    console.log(`st${s} r${r} ${tag} ${await fill(page)}`);
    await shot(`c8-${tag}-st${s}-r${r}`);
  }
};
