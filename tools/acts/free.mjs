// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=s3&nodialog=1&still=1 size=1280x800 secs=14
// Prints the size of the picture's own area (env.free) in every scene, with the layer of voices off and on.
//   node tools/shot.mjs --url "?scene=s3&nodialog=1&still=1" --size 390x844 --script tools/acts/free.mjs --out shots/free.png
import { SCENE_IDS, tool, toolShown } from '../lib/site.mjs';
export default async (page) => {
  const ids = SCENE_IDS;
  const read = () => page.evaluate(() => { const f = window.womb.env.free; return `${Math.round(f.w)}x${Math.round(f.h)}`; });
  for (const id of ids) {
    await page.evaluate((i) => { window.womb.goScene(i); window.womb.simulate(5); }, id);
    await page.waitForTimeout(150);
    const was = await page.evaluate(() => window.womb.S.layer); // on at the start on a wide screen, off on a phone
    const first = await read();
    await tool(page, '#t-voices');
    await page.waitForTimeout(250);
    const note = await page.isVisible('#panel');
    if (note) await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    const second = await read();
    await tool(page, '#t-voices');
    const [off, on] = was ? [second, first] : [first, second];
    console.log(`${id}: free ${off} -> with voices ${on}`);
  }
};
