// SPDX-License-Identifier: AGPL-3.0-or-later
// Writes the site as a plain set of files for any static web host:
//   node tools/build-static.mjs [out-dir] [--plain] [--base /path/]       default: dist/, base /
// Caching: the scripts and the stylesheet go into ONE folder named after a hash of all their contents (assets-<hash>/), and the pages
// point there. So a browser can keep that folder for good (the name changes whenever anything in it does), never mixes scripts of two
// versions after an update, and only the small pages are asked for again. Inside the folder nothing is renamed or rewritten, so the
// files stay the source as written. `_headers` (Netlify, Cloudflare Pages) and `.htaccess` (Apache) are written with the matching
// cache rules; other hosts need the same two rules set by hand: assets-*/ cached for a year as immutable, everything else revalidated.
// --plain keeps the folder named src/ and writes no cache rules.
// --base names the address of the site's folder on the host (default /, the web root). The pages need none (their addresses are
// relative), but the 404 page, `ErrorDocument` in .htaccess and the paths in _headers are read from the domain root and get it.
// The site needs no compiling: this copies index.html, the chapter directories and reflection/ (regenerated first), and src/, and nothing
// else (no tools, no tests, no pictures, no node_modules). The files are the readable source itself, as the licence (AGPL) asks; the
// licence text is copied beside them. It then follows every import from src/main.js and fails if a file is missing.
// To deploy: upload the contents of the out-dir to the web root, or to a sub-folder built with --base /sub-folder/. The host should serve
// index.html for a directory and send /3-the-egg to /3-the-egg/ (most do). No server code, no database, no cookies.
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve, isAbsolute } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { ROOT as root } from './lib/site.mjs';
import { rename } from 'node:fs/promises';

const argv = process.argv.slice(2);
const plain = argv.includes('--plain');
const bi = argv.indexOf('--base');
const baseArg = bi < 0 ? '/' : argv[bi + 1];
if (bi >= 0) argv.splice(bi, 2);
if (!baseArg || !/^\/[A-Za-z0-9._~\/-]*$/.test(baseArg) || baseArg.includes('//') || /(^|\/)\.\.?(\/|$)/.test(baseArg)) throw new Error('--base needs a path such as /a-beginning/, got: ' + baseArg);
const base = baseArg.endsWith('/') ? baseArg : baseArg + '/';
const unknown = argv.filter((a) => a.startsWith('--') && a !== '--plain');
if (unknown.length) throw new Error('unknown option: ' + unknown.join(' '));
const out = resolve(argv.find((a) => !a.startsWith('--')) ?? join(root, 'dist'));
// the out-dir is emptied first: inside the project only dist/ (and below it) may be written; anywhere outside is the caller's business
const rel = relative(root, out);
const up = relative(out, root); // out is the project itself or one of its parents
if (!(up.startsWith('..') || isAbsolute(up))) throw new Error('refusing to write over the source: ' + out);
if (!(rel.startsWith('..') || isAbsolute(rel)) && !(rel === 'dist' || rel.startsWith('dist/'))) throw new Error('refusing to write inside the project except dist/: ' + out);

execFileSync(process.execPath, [join(root, 'tools/gen-pages.mjs')], { stdio: 'inherit' });
execFileSync(process.execPath, [join(root, 'tools/i18n.mjs'), 'build'], { stdio: 'inherit' }); // the catalogs of the languages, from tools/i18n/<lang>/*.json
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const pages = (await readdir(root, { withFileTypes: true })).filter((d) => d.isDirectory() && existsSync(join(root, d.name, 'index.html')) && (/^\d+-/.test(d.name) || d.name === 'reflection')).map((d) => d.name);
for (const name of ['index.html', 'favicon.svg', 'favicon.png', 'apple-touch-icon.png', 'og-image.jpg', '404.html', '404.css', 'robots.txt', 'llms.txt', 'src', ...pages]) await cp(join(root, name), join(out, name), { recursive: true });
await cp(join(root, 'LICENSE'), join(out, 'LICENSE.txt'));
// the 404 page is shown at any address, so its links are root-absolute: point them into the site's folder
{
  const f = join(out, '404.html');
  const html = await readFile(f, 'utf8');
  const n = (html.match(/(href|src)="\//g) ?? []).length;
  if (n !== 3) throw new Error(`404.html: expected 3 root-absolute links (icon, stylesheet, start), found ${n}`);
  await writeFile(f, html.replace(/(href|src)="\//g, `$1="${base}`));
}
await writeFile(join(out, 'SOURCE.txt'), 'A Beginning: Journey to Here. Free software under the GNU Affero General Public License, version 3 or later (see LICENSE.txt).\nThese files are the complete, readable source of the site as served: index.html, the scripts and stylesheet (in src/ or assets-<hash>/, unchanged) and one directory per chapter.\nThe repository, with the tools and documentation: https://github.com/embryogenesis/a-beginning/\n');

// the version label: the day of the build, local time, as vYYYYMMDD (src/version.js says 'dev' in the working tree)
const now = new Date();
const version = 'v' + [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((x) => String(x).padStart(2, '0')).join('');
{
  const f = join(out, 'src/version.js');
  const js = await readFile(f, 'utf8');
  const stamped = js.replace(/export const VERSION = '[^']*';/, `export const VERSION = '${version}';`);
  if (stamped === js) throw new Error('src/version.js: no VERSION line to stamp');
  await writeFile(f, stamped);
}

// one folder named after the contents of everything in src/
let assets = 'src';
if (!plain) {
  const all = [];
  const list = async (dir) => { for (const d of (await readdir(dir, { withFileTypes: true })).sort((a, b) => (a.name < b.name ? -1 : 1))) { const f = join(dir, d.name); if (d.isDirectory()) await list(f); else all.push(f); } };
  await list(join(out, 'src'));
  const h = createHash('sha256');
  for (const f of all) { h.update(f.slice(out.length)); h.update('\0'); h.update(await readFile(f)); h.update('\0'); }
  assets = 'assets-' + h.digest('hex').slice(0, 12);
  await rename(join(out, 'src'), join(out, assets));
  for (const page of ['index.html', ...pages.map((p) => join(p, 'index.html'))]) {
    const f = join(out, page);
    let html = await readFile(f, 'utf8');
    const n = (html.match(/(href|src)="src\//g) ?? []).length; // the icons stay at the root: small, and asked for by name
    if (n !== 2) throw new Error(`${page}: expected the stylesheet and the script under src/, found ${n} references`);
    html = html.replace(/(href|src)="src\//g, `$1="${assets}/`);
    await writeFile(f, html);
  }
  // Security headers on every response. The policy allows only the site's own files: it keeps the promise in the About box
  // ("loads nothing from other sites"). Scripts set style properties (CSSOM), which style-src does not restrict; no inline
  // script, inline style attribute, eval, fetch, worker or data: URL is used.
  const SECURITY = [
    ['Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'"],
    ['X-Content-Type-Options', 'nosniff'],
    ['Referrer-Policy', 'no-referrer'],
    ['Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()'],
  ];
  const netlify = SECURITY.map(([k, v]) => `  ${k}: ${v}\n`).join('');
  const apache = SECURITY.map(([k, v]) => `  Header set ${k} "${v.replace(/"/g, '\\"')}"\n`).join('');
  await writeFile(join(out, '_headers'), `${base}${assets}/*\n  Cache-Control: public, max-age=31536000, immutable\n${base}*\n  Cache-Control: no-cache\n${netlify}`);
  await writeFile(join(out, '.htaccess'), `ErrorDocument 404 ${base}404.html\n<IfModule mod_headers.c>\n  Header set Cache-Control "no-cache"\n${apache}  <If "%{REQUEST_URI} =~ m#/assets-[0-9a-f]+/#">\n    Header set Cache-Control "public, max-age=31536000, immutable"\n  </If>\n</IfModule>\n`);
}

// every file the pages load must be there: follow the imports from the entry script, and the stylesheet
const seen = new Set();
const follow = async (file) => {
  if (seen.has(file)) return;
  if (!existsSync(file)) throw new Error('missing in the output: ' + file);
  seen.add(file);
  const text = await readFile(file, 'utf8');
  for (const m of text.matchAll(/(?:import|export)\s[^'"]*?from\s*['"](\.[^'"]+)['"]|import\s*['"](\.[^'"]+)['"]/g)) await follow(resolve(dirname(file), m[1] ?? m[2]));
};
await follow(join(out, assets, 'main.js'));
if (!existsSync(join(out, assets, 'style.css'))) throw new Error(`missing in the output: ${assets}/style.css`);
for (const p of pages) { const h = await readFile(join(out, p, 'index.html'), 'utf8'); if (!h.includes('<base href="../">')) throw new Error(p + '/index.html has no base'); }

let files = 0, bytes = 0;
const walk = async (dir) => { for (const d of await readdir(dir, { withFileTypes: true })) { const f = join(dir, d.name); if (d.isDirectory()) await walk(f); else { files++; bytes += (await stat(f)).size; } } };
await walk(out);
console.log(`wrote ${out} (${version}, base ${base}): ${files} files, ${(bytes / 1048576).toFixed(1)} MB; ${seen.size} scripts reached from ${assets}/main.js; ${pages.length} page directories`);
