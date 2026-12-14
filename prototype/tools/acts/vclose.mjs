// SPDX-License-Identifier: AGPL-3.0-or-later
// The small cross in the corner of the voices' box closes the layer as the switch "Voices" does: the box goes, the switch reads off,
// the address says so, and focus lands on the switch.   node tools/shot.mjs --url "?scene=c9&nodialog=1&layer=voices" --script tools/acts/vclose.mjs --out shots/vclose-end.png [--size 390x844]
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  await page.waitForTimeout(700);
  assert(await page.isVisible('#voices'), 'the voices show');
  assert(await page.isVisible('#v-close'), 'the cross shows');
  assert((await page.getAttribute('#v-close', 'aria-label')) === 'Close the voices', 'it is named');
  await page.click('#v-close');
  await page.waitForTimeout(400);
  assert(!(await page.isVisible('#voices')), 'the box is gone');
  assert((await page.getAttribute('#t-voices', 'aria-pressed')) === 'false', 'the switch reads off');
  assert(await page.evaluate(() => !window.womb.S.layer), 'the layer is off');
  assert(/layer=none|voices=0/.test(page.url()), 'the address says off: ' + page.url());
  assert(await page.evaluate(() => document.activeElement && document.activeElement.id === 't-voices'), 'focus is on the switch');
  await page.click('#t-voices');
  await page.waitForTimeout(400);
  assert(await page.isVisible('#voices') && await page.isVisible('#v-close'), 'the switch brings both back');
  console.log('vclose: ok');
};
