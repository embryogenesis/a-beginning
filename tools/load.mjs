// SPDX-License-Identifier: AGPL-3.0-or-later
//
// How long the page takes to come up on a slow connection, and how much it fetches. Serves the site (or a built copy) over
// real HTTP with gzip, as a host does, and opens it in headless Chrome with the network and the processor slowed down.
//   node tools/load.mjs [--site dist] [--lang en,de,ja] [--path /,/3-the-egg/] [--fast]
// Prints, per page and language: seconds until the page answers (the front page's Begin, or a chapter's picture with its words),
// the bytes that went over the wire (compressed), the number of requests, and the bytes fetched after that moment (what loads
// on in the background). --fast leaves the throttling out. Exit 1 on a console error or a failed request.
// Throttling (Chrome DevTools "Slow 4G"-like, as measured 2026-12-19): 1.6 Mbit/s down, 750 kbit/s up, 150 ms latency, 4x CPU.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { join, resolve } from 'node:path';
import { ROOT, resolveRequest, launch, parseArgs } from './lib/site.mjs';

const A = parseArgs(process.argv.slice(2), { flags: ['fast'] });
const site = A.site ? resolve(ROOT, A.site) : ROOT;
const langs = (A.lang ?? 'en,de,ja').split(',');
const paths = (A.path ?? '/,/3-the-egg/').split(',');

const server = createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  const r = resolveRequest(site, u.pathname, { redirectDirs: true });
  if (r.status === 301) { res.writeHead(301, { location: r.location + u.search }); return res.end(); }
  if (!r.file) { res.writeHead(404); return res.end('not found'); }
  try {
    const body = await readFile(r.file);
    const zip = /text|javascript|json|svg|css/.test(r.type) && /gzip/.test(req.headers['accept-encoding'] ?? '');
    res.writeHead(200, { 'content-type': r.type, 'cache-control': 'no-store', ...(zip ? { 'content-encoding': 'gzip' } : {}) });
    res.end(zip ? gzipSync(body) : body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await launch();
let bad = 0;
const rows = [];
for (const path of paths) for (const lang of langs) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  if (!A.fast) {
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  const got = new Map(); let ready = null, bytesAtReady = 0, reqAtReady = 0;
  cdp.on('Network.loadingFinished', (e) => got.set(e.requestId, e.encodedDataLength));
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push('failed: ' + r.url()));
  const sum = () => [...got.values()].reduce((a, b) => a + b, 0);
  const t0 = Date.now();
  await page.goto(`${origin}${path}?lang=${lang}${path === '/' ? '' : '&nodialog=1'}`, { waitUntil: 'commit' });
  // ready: the front page's Begin can be pressed (the app has filled the arrival screen), a chapter's picture is up with its
  // words, or the page Reflection shows its text
  await page.waitForFunction(() => {
    if (window.womb?.S?.inst && document.getElementById('scene-name')?.textContent) return true;
    if (window.womb?.S?.mode === 'reflection' && document.getElementById('reflection')?.textContent.length > 1000) return true;
    const a = document.getElementById('arrival');
    return !!(a && !a.hidden && window.womb);
  }, null, { timeout: 120000, polling: 50 }).catch((e) => errors.push('never ready: ' + e.message.split('\n')[0]));
  ready = (Date.now() - t0) / 1000; bytesAtReady = sum(); reqAtReady = got.size;
  await page.waitForTimeout(A.fast ? 1500 : 8000); // what goes on loading in the background
  rows.push({ path, lang, ready, kb: bytesAtReady / 1024, req: reqAtReady, laterKb: (sum() - bytesAtReady) / 1024 });
  if (errors.length) { bad++; console.error(path, lang, errors.slice(0, 5).join('\n  ')); }
  await ctx.close();
}
await browser.close();
server.close();
console.log((A.fast ? 'unthrottled' : '1.6 Mbit/s, 150 ms, 4x CPU') + (A.site ? `, site ${A.site}` : ', working tree'));
for (const r of rows) console.log(`${r.path.padEnd(14)} ${r.lang.padEnd(8)} ready ${r.ready.toFixed(1).padStart(5)} s   ${r.kb.toFixed(0).padStart(5)} KB in ${String(r.req).padStart(3)} requests   then ${r.laterKb.toFixed(0)} KB more`);
process.exit(bad ? 1 : 0);
