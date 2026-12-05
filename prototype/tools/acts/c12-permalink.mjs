// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the step of the head's way comes back from the address. For each step (1 to 4), with the layer of voices off and on,
// it opens the chapter, goes to the head's way, steps to it, pauses, saves the canvas and the address, reloads the address and compares (mean difference under 1 of 255).
//   node tools/shot.mjs --url "/" --script tools/acts/c12-permalink.mjs --out shots/c12-permalink-end.png   (add --size 390x844 for the phone)
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const origin = new URL(page.url()).origin;
  const ev = (f, a) => page.evaluate(f, a);
  // the canvas at a quarter of its size, as brightness (the address keeps the seconds to 0.01, so a replay may differ by a hair, as in permalink.mjs)
  const canvas = () => ev(() => {
    const c = document.getElementById('stage'), w = Math.round(c.width / 4), h = Math.round(c.height / 4);
    const o = document.createElement('canvas'); o.width = w; o.height = h;
    const g = o.getContext('2d'); g.drawImage(c, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, out = [];
    for (let i = 0; i < d.length; i += 4) out.push(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11);
    return out;
  });
  const meanDiff = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length;
  const load = async (url) => { await page.goto(origin + url, { waitUntil: 'load' }); await page.waitForTimeout(600); };
  for (const layer of [false, true]) {
    for (let k = 1; k <= 4; k++) {
      await load('/12-birth/?nodialog=1' + (layer ? '#voices=1' : ''));
      assert((await ev(() => window.womb.S.scene.id)) === 'c12', 'the path opens c12');
      await page.click('#b-pause'); // the link opened it paused: this resumes
      await page.waitForTimeout(300);
      await page.getByRole('button', { name: 'The head’s way' }).click();
      for (let j = 1; j < k; j++) await page.getByRole('button', { name: 'Later step' }).click();
      await page.waitForTimeout(200);
      if (!(await ev(() => window.womb.S.paused))) await page.click('#b-pause');
      await page.waitForTimeout(500);
      const href = await ev(() => location.href);
      const ph = await ev(() => window.womb.S.inst.G().ph);
      assert(ph === k - 1, 'step ' + k + ' is on: ' + ph);
      const a = await canvas();
      const u = new URL(href);
      await load(u.pathname + u.search + u.hash);
      const ph2 = await ev(() => window.womb.S.inst.G().ph);
      const b = await canvas();
      const d = meanDiff(a, b);
      console.log(`step ${k}, layer ${layer ? 'on' : 'off'}: canvas mean difference ${d.toFixed(3)} of 255; step ${ph2 + 1}; ${u.pathname}${u.hash}`);
      assert(ph2 === ph, 'the step comes back');
      assert(d < 1.0, 'the canvas is the same for step ' + k + (layer ? ' with the layer' : '') + ': ' + d);
    }
  }
};
