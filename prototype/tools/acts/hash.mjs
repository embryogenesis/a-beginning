// SPDX-License-Identifier: AGPL-3.0-or-later
// Prints a hash of the canvas pixels (determinism probe).
import { createHash } from 'node:crypto';
export default async (page) => {
  const d = await page.evaluate(() => document.getElementById('stage').toDataURL());
  console.log('canvas', createHash('md5').update(d).digest('hex'));
};
