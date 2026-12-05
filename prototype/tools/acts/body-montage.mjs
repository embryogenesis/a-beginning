// SPDX-License-Identifier: AGPL-3.0-or-later
// A helper for looking at pictures: crops each PNG and lays them side by side in one PNG (needs ImageMagick).
//   node tools/acts/body-montage.mjs OUT.png WxH+X+Y a.png b.png ...     (crop is applied to each; "-" = no crop)
import { execFileSync } from 'node:child_process';
const [out, crop, ...files] = process.argv.slice(2);
const args = [];
for (const f of files) { args.push('('); args.push(f); if (crop !== '-') args.push('-crop', crop, '+repage'); args.push(')'); }
args.push('+append', out);
execFileSync('magick', args);
console.log('wrote ' + out);
