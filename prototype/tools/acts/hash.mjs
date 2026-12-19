// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=s3&t=12&still=1&seed=1&nodialog=1 size=1280x800 secs=1
// Prints a hash of the canvas pixels (determinism probe).
import { createHash } from 'node:crypto';
export default async (page) => {
  const d = await page.evaluate(() => document.getElementById('stage').toDataURL());
  console.log('canvas', createHash('md5').update(d).digest('hex'));
};
