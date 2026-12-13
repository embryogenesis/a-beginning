// SPDX-License-Identifier: AGPL-3.0-or-later
// S2: the "Show it ripe" choice on the close rung survives the address: set it, read the address, load it afresh, compare the canvas.
// Run: node tools/shot.mjs --url "?scene=s2&nodialog=1&t=100&rung=3" --script tools/acts/s2-permalink.mjs   (sandbox off)
import { createHash } from 'node:crypto';
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const md5 = async () => createHash('md5').update(await page.evaluate(() => document.getElementById('stage').toDataURL())).digest('hex');
  await page.waitForTimeout(800);
  const before = await page.evaluate(() => window.womb.S.inst.ripeView());
  await page.getByRole('button', { name: 'Show it ripe' }).click();
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => window.womb.S.inst.ripeView());
  assert(before !== after, 'the button changes the form');
  try { await page.getByRole('button', { name: 'Pause' }).click({ timeout: 1500 }); } catch (e) { /* already paused */ }
  await page.waitForTimeout(500);
  const url = await page.evaluate(() => location.href);
  console.log('address', url);
  const a = await md5();
  await page.goto(url);
  await page.waitForFunction(() => window.womb && window.womb.S && window.womb.S.inst, null, { timeout: 15000 });
  await page.waitForTimeout(1200);
  const re = await page.evaluate(() => window.womb.S.inst.ripeView());
  assert(re === after, 'the choice is restored');
  console.log('ripe before', before, 'after', after, 'restored', re, 'same canvas', a === (await md5()));
};
