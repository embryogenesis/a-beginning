// SPDX-License-Identifier: AGPL-3.0-or-later
// Frame-rate probe over all scenes at CPU throttling rates (Chromium only). Env: RATES="1,4,6" SCENES="c0,s1,..."
// Prints frames a second (2 s window, playing) and the longest gap between two frames in ms.
export default async (page) => {
  const rates = (process.env.RATES || '1,4,6').split(',').map(Number);
  const scenes = (process.env.SCENES || 'c0,s1,s2,s3,s4,s5,s6,s7,c6,c7,c8,c9,c10,c11,c12,c13').split(',');
  const cdp = await page.context().newCDPSession(page);
  const base = page.url().split('?')[0];
  for (const rate of rates) {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    const row = [];
    for (const s of scenes) {
      const t0 = Date.now();
      await page.goto(`${base}?scene=${s}&nodialog=1`);
      await page.waitForFunction(() => window.womb && window.womb.S && window.womb.S.inst);
      const load = Date.now() - t0;
      await page.waitForTimeout(600);
      const r = await page.evaluate(() => new Promise((res) => {
        let n = 0, last = performance.now(), worst = 0; const t0 = last;
        const f = () => { const t = performance.now(); worst = Math.max(worst, t - last); last = t; n++; if (t - t0 < 2000) requestAnimationFrame(f); else res([n / 2, Math.round(worst)]); };
        requestAnimationFrame(f);
      }));
      row.push(`${s} ${r[0]}fps/${r[1]}ms/load${load}`);
    }
    console.log(`x${rate}: ` + row.join('  '));
  }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
};
