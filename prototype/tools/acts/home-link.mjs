// SPDX-License-Identifier: AGPL-3.0-or-later
// The short name of the piece in the top bar links back to the front page, from a chapter and from Reflection.
//   node tools/shot.mjs --url "?scene=c9&nodialog=1" --script tools/acts/home-link.mjs --out shots/home-link-end.png
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const origin = new URL(page.url()).origin;
  for (const start of ['?scene=c9&nodialog=1', '9-found/', 'reflection/']) {
    await page.goto(origin + '/' + start);
    await page.waitForTimeout(700);
    for (const id of ['dlg-begin']) { const b = await page.$('#' + id); if (b && await b.isVisible()) { await b.click(); await page.waitForTimeout(300); } }
    const link = await page.$('#home-link');
    assert(link && await link.isVisible(), start + ': the link shows');
    assert((await link.textContent()) === 'A Beginning', start + ': it reads A Beginning');
    assert((await page.textContent('#scene-name')).length > 0, start + ': the chapter name follows it');
    await link.click();
    await page.waitForTimeout(800);
    assert(new URL(page.url()).pathname === '/' && !new URL(page.url()).search, start + ': the address is the front page: ' + page.url());
    assert(await page.isVisible('#arrival h1'), start + ': the front page shows');
    assert(!(await page.isVisible('#home-link')), start + ': no link on the front page itself');
  }
  console.log('home-link: ok');
};
