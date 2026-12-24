// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Looks at the site without a person at the screen: loads the page in a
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
// --dpr     device pixel ratio, default 1 (3 for a close look at small figures)
// --locale  browser language, default en-US (WebKit otherwise takes the system's)
// --wait    milliseconds to wait after load before acting (default 300)
// --script  a module exporting `default async (page, shot) => {}`; `shot(name)`
//           saves an extra picture to shots/<name>.png (or $SHOTS_DIR/<name>.png)
// Without --url, the address in the act's header line (`// @act url=...`, see tools/run-acts.mjs) is used.
// Exit code 1 if the page threw or logged an error, or the script failed (the picture is still written).

import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT as root, ORIGIN as origin, actHeader, attachSite, collectErrors, launch, parseArgs, ready } from './lib/site.mjs';

const args = parseArgs(process.argv.slice(2));
const header = args.script ? actHeader(resolve(root, args.script)) : null;
const [w, h] = (args.size ?? header?.size ?? '1280x800').split('x').map(Number);
const out = resolve(root, args.out ?? 'shots/out.png');
// --site <dir>: serve that directory instead of the site's own (e.g. the output of tools/build-static.mjs: --site dist)
const site = args.site ? resolve(root, args.site) : root;

const browser = await launch();
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: Number(args.dpr ?? 1), locale: args.locale ?? 'en-US' });
const errors = [];
collectErrors(page, errors);
await attachSite(page, { site, origin, errors });

let url = args.url ?? header?.url ?? '';
if (!url.startsWith('/')) url = '/index.html' + url;
await page.goto(origin + url, { waitUntil: 'load' });
await ready(page, { all: !args.lazy }); // --lazy: leave the scenes to load as they are entered, as on the site
await page.waitForTimeout(Number(args.wait ?? 300));
const shot = async (name) => page.screenshot({ path: resolve(root, process.env.SHOTS_DIR || 'shots', name + '.png') }); // SHOTS_DIR: elsewhere (a walk in another language)
let failed = null;
try {
  if (args.script) {
    const mod = await import(pathToFileURL(resolve(root, args.script)).href);
    await mod.default(page, shot);
  }
} catch (e) { failed = e; }
await page.screenshot({ path: out }).catch(() => {}); // also after a failed script: the state at the failure
await browser.close();
console.log('wrote ' + out);
if (failed) errors.unshift('script failed: ' + (failed.stack || failed.message || failed));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
