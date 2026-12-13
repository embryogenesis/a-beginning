// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: a place on the one line comes back from the address. For chosen stops of "Later step" (before admission, the opening, step 1
// to 4, the end), with the layer of voices off and on, it opens the chapter, steps there, pauses, saves the canvas and the address,
// reloads the address and compares (mean difference under 1 of 255). Then an older address that kept the page ("stage", "T", "q")
// opens at the same place.
//   node tools/shot.mjs --url "/" --script tools/acts/c12-permalink.mjs --out shots/c12-permalink-end.png   (add --size 390x844 for the phone)
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const origin = new URL(page.url()).origin;
  const ev = (f, a) => page.evaluate(f, a);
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
    for (const k of [1, 3, 5, 6, 7, 8, 12]) { // stops: admission, 6 cm, full opening = step 1, step 2, step 3, head out, the end
      await load('/12-birth/?nodialog=1' + (layer ? '#voices=1' : ''));
      assert((await ev(() => window.womb.S.scene.id)) === 'c12', 'the path opens c12');
      await page.click('#b-pause'); // the link opened it paused: this resumes
      await page.waitForTimeout(300);
      for (let j = 0; j < k; j++) await page.getByRole('button', { name: 'Later step' }).click();
      await page.waitForTimeout(200);
      if (!(await ev(() => window.womb.S.paused))) await page.click('#b-pause');
      await page.waitForTimeout(500);
      const href = await ev(() => location.href);
      const x = await ev(() => window.womb.S.inst.x);
      const a = await canvas();
      const u = new URL(href);
      await load(u.pathname + u.search + u.hash);
      const x2 = await ev(() => window.womb.S.inst.x);
      const b = await canvas();
      const d = meanDiff(a, b);
      console.log(`stop ${k}, layer ${layer ? 'on' : 'off'}: x ${x.toFixed(4)} -> ${x2.toFixed(4)}; canvas mean difference ${d.toFixed(3)} of 255; ${u.pathname}${u.hash}`);
      assert(Math.abs(x2 - x) < 1e-6, 'the place comes back');
      assert(d < 1.0, 'the canvas is the same for stop ' + k + (layer ? ' with the layer' : '') + ': ' + d);
    }
  }
  // older addresses that named the page with its hours ("c12=1:T") or its place along the second stage ("c12=2:q")
  const D = await ev(() => { const d = window.womb.S.scene._dbg; return { a: d.xOfT(4), b: d.xOfQs(0.5) }; });
  for (const [st, want] of [[{ stage: 1, T: 4 }, D.a], [{ stage: 2, q: 0.5 }, D.b]]) {
    await load('/12-birth/?nodialog=1&c12=' + (st.stage === 2 ? '2:' + st.q : '1:' + st.T));
    const x = await ev(() => window.womb.S.inst.x);
    console.log('old address', JSON.stringify(st), '->', x.toFixed(4));
    assert(Math.abs(x - want) < 0.02, 'an old page address opens at its place: ' + x + ' vs ' + want);
  }
};
