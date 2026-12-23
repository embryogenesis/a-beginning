// SPDX-License-Identifier: AGPL-3.0-or-later
//
// What the tools share: where the site and the corpus are, how a page is handed to the headless browser straight from
// disk (one route, one table of file types), how the browser is started, how console errors are collected, how a command
// line is read, and the list of scene ids. Nothing here opens a port or writes a file.

import { readFile } from 'node:fs/promises';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/** The site directory (the repository root, the folder that holds index.html). */
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * The corpus (the notes the data files quote), a sibling of the repository, not part of it: a clone of the repository
 * does not have it. $CORPUS_DIR overrides. The notes are CORPUS_DIR/notes/.
 */
export const CORPUS_DIR = resolve(process.env.CORPUS_DIR ?? join(ROOT, '../prenatal-psychology-corpus'));
export const corpusNote = (file) => join(CORPUS_DIR, 'notes', file);
/** For the tools that read the corpus: say so and stop when it is not there. `soft`: exit 0 (a gate that cannot run here is not a failure). */
export function requireCorpus({ soft = false } = {}) {
  if (existsSync(join(CORPUS_DIR, 'notes'))) return;
  console.error(`corpus not found: ${join(CORPUS_DIR, 'notes')}\n  set CORPUS_DIR to the corpus directory (the one that holds notes/), or pass the note files as arguments.`);
  if (soft) console.error('  skipped: this check needs the corpus and is for the maintainer.');
  process.exit(soft ? 0 : 2);
}

/** One table of file types for every way the site is served. */
export const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};

/**
 * Where a request path goes in `site`: {file, type}, or {status: 301, location}, 403 (outside the site) or 404.
 * A directory without its closing slash is answered with 301 when `redirectDirs` (as a static host does), else with 404.
 */
export function resolveRequest(site, pathname, { redirectDirs = false } = {}) {
  let p;
  try { p = normalize(decodeURIComponent(pathname)); } catch { return { status: 404, path: pathname }; }
  const asked = p;
  if (p.endsWith('/')) p += 'index.html';
  const file = join(site, p);
  const rel = relative(site, file);
  if (rel.startsWith('..') || isAbsolute(rel)) return { status: 403, path: asked };
  let st = null;
  try { st = statSync(file); } catch { /* missing */ }
  if (!st) return { status: 404, path: asked };
  if (st.isDirectory()) return redirectDirs ? { status: 301, location: asked + '/', path: asked } : { status: 404, path: asked };
  return { file, type: TYPES[extname(file)] ?? 'application/octet-stream', path: asked };
}

/** Starts the browser: $BROWSER=webkit or firefox (Playwright's own, installed with
 *  PLAYWRIGHT_BROWSERS_PATH=.browsers npx playwright install webkit firefox); otherwise Chromium: $CHROME_PATH, else the
 *  headless shell in .browsers/ if there is one, else Playwright's own. */
export async function launch() {
  const pw = await import('playwright');
  const engine = process.env.BROWSER;
  if (engine === 'webkit' || engine === 'firefox') {
    // Playwright fixes its browser folder when it is loaded, so the path into .browsers/ is given here
    const def = pw[engine].executablePath();
    const m = /[\\/](webkit|firefox)-\d+[\\/].*$/.exec(def);
    const local = m ? join(ROOT, '.browsers', m[0].slice(1)) : null;
    return pw[engine].launch(local && existsSync(local) ? { executablePath: local } : {});
  }
  const { chromium } = pw;
  let executablePath = process.env.CHROME_PATH;
  if (!executablePath) {
    const dir = join(ROOT, '.browsers');
    if (existsSync(dir)) for (const d of readdirSync(dir)) {
      const f = join(dir, d, 'chrome-headless-shell');
      if (d.startsWith('chrome-headless-shell') && existsSync(f)) { executablePath = f; break; }
    }
  }
  return chromium.launch(executablePath ? { executablePath } : {});
}

export const ORIGIN = 'http://womb.local';

/**
 * Waits until the page has started (window.womb is set once the first scene is in; scenes load when entered). With
 * `all`, every scene's code is loaded too, so that a check can go from scene to scene without waiting on the network.
 */
export async function ready(page, { all = false } = {}) {
  await page.waitForFunction(() => !!window.womb, null, { timeout: 30000 });
  if (all) await page.evaluate(() => window.womb.loadAll());
}

/**
 * Hands the files of `site` to the page under a made-up address; a request for a file that is not there, or to another
 * origin, is recorded in `errors` and refused.
 */
export async function attachSite(page, { site = ROOT, origin = ORIGIN, errors = [] } = {}) {
  await page.route('**/*', async (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== origin) { errors.push('outside request: ' + u.href); return route.abort(); }
    const r = resolveRequest(site, u.pathname);
    if (!r.file) { errors.push('missing file: ' + r.path); return route.fulfill({ status: 404, body: 'not found' }); }
    return route.fulfill({ status: 200, body: await readFile(r.file), contentType: r.type });
  });
  return errors;
}

/** Every console error and thrown error of the page goes into `errors`, with the address (scene and moment) and the first lines of the stack. */
export function collectErrors(page, errors = []) {
  page.on('console', async (m) => {
    if (m.type() !== 'error') return;
    const stack = await m.args()[0]?.evaluate((e) => (e && e.stack ? e.stack.split('\n').slice(1, 4).join(' | ') : '')).catch(() => '');
    errors.push('console: ' + m.text() + '  @ ' + page.url().replace(/^.*?\?/, '?') + (stack ? '  ' + stack : ''));
  });
  page.on('pageerror', (e) => errors.push('thrown: ' + (e.stack || e.message)));
  return errors;
}

/**
 * `--key value --flag`: a token that starts with "--" is a key; the next token is its value unless that is missing or is
 * itself a key (then the key is the string 'true'). Values may contain "--" and spaces. `flags` lists keys that never take a value.
 */
export function parseArgs(argv, { flags = [] } = {}) {
  const args = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const k = a.slice(2);
    const next = argv[i + 1];
    if (flags.includes(k) || next === undefined || next.startsWith('--')) args[k] = 'true';
    else { args[k] = next; i++; }
  }
  args._ = rest;
  return args;
}

/**
 * The line `// @act url=<address> size=<WxH> secs=<n>` in the head of an act script (see tools/run-acts.mjs): the address the act
 * needs (a query string, or a path starting with /), the viewport, the seconds it takes, and `node` when it is plain node, not a shot act.
 */
export function actHeader(file) {
  const m = /^\/\/ @act ([^\n]*)$/m.exec(readFileSync(file, 'utf8').split('\n').slice(0, 30).join('\n'));
  if (!m) return null;
  const h = { node: false, secs: 0, size: '1280x800', url: '' };
  for (const t of m[1].trim().split(/\s+/)) {
    if (t === 'node') h.node = true;
    else { const i = t.indexOf('='); if (i > 0) h[t.slice(0, i)] = t.slice(i + 1); }
  }
  h.secs = Number(h.secs);
  return h;
}

/** The scene ids in the order of the journey: from src/scenes/index.js (ORDER) when node can load it, else this list. */
const FALLBACK_SCENE_IDS = ['c0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'];
export const SCENE_IDS = await import(pathToFileURL(join(ROOT, 'src/scenes/index.js')).href).then((m) => m.ORDER.map((s) => s.id), () => FALLBACK_SCENE_IDS);

/** A tool of the top bar (In words … Center, Voices, Forces): on a phone it sits in the menu, which `tool` opens first.
 *  `toolShown` says whether the tool is offered in this scene, wherever it sits (in the bar, or in the closed menu). */
export async function tool(page, sel) {
  const inMenu = await page.evaluate(() => { const m = document.getElementById('t-menu'); return !!m && m.offsetParent !== null && !document.getElementById('frame').classList.contains('menu-open'); });
  if (inMenu) await page.click('#t-menu');
  await page.click(sel);
}
export function toolShown(page, sel) {
  return page.evaluate((s) => {
    const e = document.querySelector(s); if (!e || e.hidden) return false;
    if (e.offsetParent !== null) return true;
    const m = document.getElementById('t-menu'); // in the closed menu: shown as soon as the menu opens
    return !!m && m.offsetParent !== null && !document.getElementById('frame').hidden && getComputedStyle(e).display !== 'none' && !!e.closest('#tools');
  }, sel);
}
