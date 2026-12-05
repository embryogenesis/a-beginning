// SPDX-License-Identifier: AGPL-3.0-or-later
// The contact sheet: the sixteen desktop pictures of the walk (shots/walk-<id>.png), in the order of the journey,
// with the chapter names, on one page: shots/contact.html. With --png it also opens the page in the headless
// browser and saves shots/contact.png (needs the browser, so the sandbox must be off).
//   node tools/shot.mjs --url "?x=1" --script tools/acts/walk.mjs --out shots/walk-end.png   (makes the pictures)
//   node tools/contact.mjs [--png]
import { writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { ORDER, chapterOf } = await import(pathToFileURL(join(root, 'src/scenes/index.js')).href);

const cards = ORDER.map((s) => {
  const c = chapterOf(s.id);
  return `<figure><img src="walk-${s.id}.png" alt="${s.title}" loading="lazy"><figcaption><b>${c ? c.n : ''}</b> ${c ? c.title : ''}${c && c.scenes.length > 1 ? ' · ' + s.title : ''}</figcaption></figure>`;
}).join('\n');
const html = `<!doctype html>
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<html lang="en"><head><meta charset="utf-8"><title>A Beginning: the whole journey</title>
<style>
body{margin:0;padding:24px;background:#f1e8d7;color:#2a2119;font-family:Georgia,"Iowan Old Style",serif}
h1{font-weight:normal;font-style:italic;margin:0 0 4px}
p{margin:0 0 18px;color:#6b6258;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
figure{margin:0}
img{width:100%;display:block;border:1px solid #2a2119;border-radius:6px}
figcaption{font-size:13px;margin-top:4px}
</style></head><body>
<h1>The whole journey</h1>
<p>One picture from each of the sixteen scenes, in order, at a telling moment (desktop, 1280 × 800).</p>
<div class="grid">
${cards}
</div></body></html>
`;
await writeFile(join(root, 'shots/contact.html'), html);
console.log('wrote shots/contact.html');
if (process.argv.includes('--png')) {
  const { chromium } = await import('playwright');
  const { existsSync } = await import('node:fs');
  const shell = join(root, '.browsers/chrome-headless-shell-mac-arm64/chrome-headless-shell');
  const browser = await chromium.launch(existsSync(shell) ? { executablePath: shell } : {});
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  await page.goto(pathToFileURL(join(root, 'shots/contact.html')).href);
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(root, 'shots/contact.png'), fullPage: true });
  await browser.close();
  console.log('wrote shots/contact.png');
}
