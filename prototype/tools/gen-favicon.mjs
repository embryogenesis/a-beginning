// SPDX-License-Identifier: AGPL-3.0-or-later
// Draws favicon.png (32 px) and apple-touch-icon.png (180 px) from favicon.svg, for browsers that do not take an SVG icon.
//   node tools/gen-favicon.mjs        (needs the headless browser, as tools/shot.mjs does)
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT as root, launch } from './lib/site.mjs';
const svg = await readFile(join(root, 'favicon.svg'), 'utf8');
const browser = await launch();
for (const [name, px] of [['favicon.png', 32], ['apple-touch-icon.png', 180]]) {
  const page = await browser.newPage({ viewport: { width: px, height: px }, deviceScaleFactor: 1 });
  await page.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${px}" height="${px}" `)}</body>`);
  await page.screenshot({ path: join(root, name), omitBackground: true });
  await page.close();
  console.log('wrote', name);
}
await browser.close();
