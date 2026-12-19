// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Runs the act scripts (tools/acts/*.mjs) one after another and prints a table: name, exit code, seconds. Each act says
// in its head what it needs, in one line:
//   // @act url=<address> size=<WxH> secs=<seconds it takes>        or    // @act node secs=<n>   (plain node, not a shot act)
// A shot act is run as `node tools/shot.mjs --script tools/acts/<name>.mjs` with that address and size (shot.mjs reads the same
// line). Acts that take more than 90 s are skipped unless --all; an act without the line is reported as "no header".
//   node tools/run-acts.mjs [--all] [--only a,b] [--size 390x844]
// Pictures go to shots/ (SHOTS_DIR to move them). Needs the headless browser (sandbox off); forces needs the corpus.
// Exit code 1 if any act that ran failed.

import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT, actHeader, parseArgs } from './lib/site.mjs';

const args = parseArgs(process.argv.slice(2), { flags: ['all'] });
const only = args.only ? args.only.split(',') : null;
const LIMIT = 90;
const rows = [];
for (const f of readdirSync(join(ROOT, 'tools/acts')).filter((f) => f.endsWith('.mjs')).sort()) {
  const name = f.replace(/\.mjs$/, '');
  if (only && !only.includes(name)) continue;
  const file = join(ROOT, 'tools/acts', f);
  const h = actHeader(file);
  if (!h) { rows.push([name, 'no header', '']); continue; }
  if (h.secs > LIMIT && !('all' in args)) { rows.push([name, `skipped (${h.secs} s)`, '']); continue; }
  const cmd = h.node
    ? [file]
    : [join(ROOT, 'tools/shot.mjs'), '--url', h.url, '--size', args.size ?? h.size, '--script', file, '--out', join(ROOT, `shots/act-${name}.png`)];
  const t0 = Date.now();
  const r = spawnSync(process.execPath, cmd, { cwd: ROOT, encoding: 'utf8' });
  const s = ((Date.now() - t0) / 1000).toFixed(1);
  rows.push([name, String(r.status), s]);
  if (r.status) console.error(`--- ${name}\n${(r.stderr || '').split('\n').slice(0, 12).join('\n')}`);
}
const w = Math.max(...rows.map((r) => r[0].length));
console.log('act'.padEnd(w) + '  exit              seconds');
for (const [n, e, s] of rows) console.log(n.padEnd(w) + '  ' + e.padEnd(16) + '  ' + s);
process.exit(rows.some((r) => /^\d+$/.test(r[1]) && r[1] !== '0') ? 1 : 0);
