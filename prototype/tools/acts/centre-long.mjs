// SPDX-License-Identifier: AGPL-3.0-or-later
// A picture of the centring sheet with a long text, scrolled half-way. The long text is made here, in the page, by repeating the
// paragraphs of the placeholder; the data file is not touched.
//   node tools/shot.mjs --url "?scene=s3&nodialog=1&still=1&panel=centre" --script tools/acts/centre-long.mjs --out shots/centre-long.png
export default async (page) => {
  await page.evaluate(() => {
    const t = document.getElementById('centre-text');
    const ps = [...t.children];
    for (let k = 0; k < 4; k++) ps.forEach((p) => t.appendChild(p.cloneNode(true)));
    const s = document.getElementById('centre-page');
    s.scrollTop = (s.scrollHeight - s.clientHeight) / 2;
  });
  await page.waitForTimeout(200);
  const r = await page.evaluate(() => { const s = document.getElementById('centre-page'); return [s.scrollHeight, s.clientHeight, s.scrollTop]; });
  if (!(r[0] > r[1] && r[2] > 0)) throw new Error('assert: the long text scrolls ' + r);
};
