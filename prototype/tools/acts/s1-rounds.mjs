// SPDX-License-Identifier: AGPL-3.0-or-later
// s1: both rungs at eight times across the scene (rest, rise, top of the rise, the white moment, the pool, the gel, the loosening, the end),
// one picture each: node tools/acts/s1-rounds.mjs <prefix> [desktop|phone|both]   (run it outside the command sandbox: it starts the headless browser)
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const [prefix = 's1-round', which = 'both'] = process.argv.slice(2);
const times = [['1rest', 'real', 2], ['2rise', 'real', 20], ['3top', 'real', 37], ['4white', 'real', 41.5], ['5pool', 'real', 52], ['6gel', 'real', 110], ['7loose', 'gel', 62], ['8end', 'hours', 75]];
const sets = [which !== 'phone' && ['d', null], which !== 'desktop' && ['p', '390x844']].filter(Boolean);
let bad = 0;
for (const [tag, size] of sets) for (const rung of [0, 1]) for (const [name, clock, t] of times) {
  const args = ['tools/shot.mjs', '--url', `?scene=s1&t=${t}&clock=${clock}&still=1&nodialog=1&rung=${rung}`, ...(size ? ['--size', size] : []), '--out', `shots/${prefix}-${tag}-r${rung}-${name}.png`];
  const r = spawnSync('node', args, { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) { bad++; console.log('FAIL', tag, rung, name, (r.stderr || '').split('\n')[0]); }
}
console.log(bad ? bad + ' failed' : 'done');
