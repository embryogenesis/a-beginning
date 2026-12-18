// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Looks at the prototype without a person at the screen: loads the page in a
// headless browser, optionally acts on it, saves a picture, and reports every
// console error. No port is opened; the files are handed to the browser
// straight from disk under a made-up address.
//
//   node tools/shot.mjs --url "?scene=s3&t=12&still=1" --out shots/s3.png
//   node tools/shot.mjs --url "?scene=s4" --size 1024x768 --wait 500 \
//        --script tools/acts/s4-hold.mjs --out shots/s4-hold.png
//
// --url     query string (appended to index.html), or a path that starts with / ("/3-the-egg/#t=20": the chapter
//           directories made by tools/gen-pages.mjs; an unknown path is a 404 and counts as an error)
// --out     PNG to write (default shots/out.png)
// --size    viewport, default 1280x800
// --wait    milliseconds to wait after load before acting (default 300)
// --script  a module exporting `default async (page, shot) => {}`; `shot(name)`
//           saves an extra picture to shots/<name>.png (or $SHOTS_DIR/<name>.png)
// Exit code 1 if the page threw or logged an error.

import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(
  process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map((s) => {
    const i = s.indexOf(' ');
    return i < 0 ? [s, 'true'] : [s.slice(0, i), s.slice(i + 1).trim()];
  }),
);
const [w, h] = (args.size ?? '1280x800').split('x').map(Number);
const out = resolve(root, args.out ?? 'shots/out.png');
// --site <dir>: serve that directory instead of the prototype's own (e.g. the output of tools/build-static.mjs: --site dist)
const site = args.site ? resolve(root, args.site) : root;
const origin = 'http://womb.local';
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
};

const shell = join(root, '.browsers/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch(existsSync(shell) ? { executablePath: shell } : {});
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', async (m) => {
  if (m.type() !== 'error') return;
  // where it happened: the address (the scene and moment) and, for an Error object, the first lines of its stack
  const stack = await m.args()[0]?.evaluate((e) => (e && e.stack ? e.stack.split('\n').slice(1, 4).join(' | ') : '')).catch(() => '');
  errors.push('console: ' + m.text() + '  @ ' + page.url().replace(/^.*?\?/, '?') + (stack ? '  ' + stack : ''));
});
page.on('pageerror', (e) => errors.push('thrown: ' + (e.stack || e.message)));
await page.route('**/*', async (route) => {
  const u = new URL(route.request().url());
  if (u.origin !== origin) { errors.push('outside request: ' + u.href); return route.abort(); }
  let p = normalize(decodeURIComponent(u.pathname));
  if (p.endsWith('/')) p += 'index.html';
  const file = join(site, p);
  if (!file.startsWith(site) || !existsSync(file) || statSync(file).isDirectory()) {
    errors.push('missing file: ' + p);
    return route.fulfill({ status: 404, body: 'not found' });
  }
  return route.fulfill({
    status: 200, body: await readFile(file),
    contentType: types[extname(file)] ?? 'application/octet-stream',
  });
});

let url = args.url ?? '';
if (!url.startsWith('/')) url = '/index.html' + url;
await page.goto(origin + url, { waitUntil: 'load' });
await page.waitForTimeout(Number(args.wait ?? 300));
const shot = async (name) => page.screenshot({ path: resolve(root, process.env.SHOTS_DIR || 'shots', name + '.png') }); // SHOTS_DIR: elsewhere (a walk in another language)
if (args.script) {
  const mod = await import(pathToFileURL(resolve(root, args.script)).href);
  await mod.default(page, shot);
}
await page.screenshot({ path: out });
await browser.close();
console.log('wrote ' + out);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
