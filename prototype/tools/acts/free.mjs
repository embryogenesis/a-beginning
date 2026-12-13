// SPDX-License-Identifier: AGPL-3.0-or-later
// Prints the size of the picture's own area (env.free) in every scene, with the layer of voices off and on.
//   node tools/shot.mjs --url "?scene=s3&nodialog=1&still=1" --size 390x844 --script tools/acts/free.mjs --out shots/free.png
export default async (page) => {
  const ids = ['c0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'];
  const read = () => page.evaluate(() => { const f = window.womb.env.free; return `${Math.round(f.w)}x${Math.round(f.h)}`; });
  for (const id of ids) {
    await page.evaluate((i) => { window.womb.goScene(i); window.womb.simulate(5); }, id);
    await page.waitForTimeout(150);
    const was = await page.evaluate(() => window.womb.S.layer); // on at the start on a wide screen, off on a phone
    const first = await read();
    await page.click('#t-voices');
    await page.waitForTimeout(250);
    const note = await page.isVisible('#panel');
    if (note) await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    const second = await read();
    await page.click('#t-voices');
    const [off, on] = was ? [second, first] : [first, second];
    console.log(`${id}: free ${off} -> with voices ${on}`);
  }
};
