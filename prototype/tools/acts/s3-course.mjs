// SPDX-License-Identifier: AGPL-3.0-or-later
// s3: walks the egg's course from release to held, one picture per station, at the rung and clock named by the
// environment (S3_RUNG=2 S3_CLOCK=way S3_TS="15,60,..." in world seconds; S3_TAG for the file names).
//   S3_RUNG=2 node tools/shot.mjs --url "?x=1" --script tools/acts/s3-course.mjs --out shots/s3-course-end.png
const RATE = { real: 12, life: 1, hours: 1200 };
export default async (page, shot) => {
  const rung = Number(process.env.S3_RUNG ?? 2);
  const clock = process.env.S3_CLOCK ?? 'real';
  const ts = (process.env.S3_TS ?? '15,60,110,160,220,280,380,520,600').split(',').map(Number);
  const tag = process.env.S3_TAG ?? `r${rung}`;
  const vp = page.viewportSize();
  const ph = vp.width < 500 ? 'phone-' : '';
  await page.evaluate(() => { document.querySelector('#begin')?.click(); });
  await page.waitForTimeout(200);
  await page.evaluate(() => { document.querySelector('#dlg-begin')?.click(); });
  await page.waitForTimeout(300);
  for (const T of ts) {
    await page.evaluate(() => { const b = document.getElementById('b-pause'); if (b && b.textContent === 'Resume') b.click(); });
    await page.evaluate(([c, r, s]) => { window.womb.goScene('s3', { clock: c, rung: r }); window.womb.simulate(s); { const w = window.womb; w.view.set(w.S.scene, r, w.S.inst, true); w.S.openingDone = true; } const b = document.getElementById('b-pause'); if (b && b.textContent === 'Pause') b.click(); }, [clock, rung, T / RATE[clock]]);
    await page.waitForTimeout(1700);
    const got = await page.evaluate(() => window.womb.S.inst.t);
    console.log(tag, 'T asked', T, 'got', Math.round(got));
    await shot(`s3-${ph}${tag}-${clock}-${String(T).padStart(5, '0')}`);
  }
};
