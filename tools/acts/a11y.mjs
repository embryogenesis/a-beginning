// SPDX-License-Identifier: AGPL-3.0-or-later
// Accessibility audit with axe-core (a dev dependency) on the states a viewer meets: the front page, the dialog before the
// journey, a scene with "In words" open, the About box, the page Reflection. Prints every finding; fails on any finding
// axe rates serious or critical. The canvas itself is not audited (it carries no text; every scene says in words what it
// shows). Run: node tools/shot.mjs --url "?x=1" --script tools/acts/a11y.mjs --out shots/a11y.png
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tool, toolShown } from '../lib/site.mjs';

const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

export default async (page, shot) => {
  const bad = [];
  const audit = async (name) => {
    await page.waitForTimeout(400);
    if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: AXE });
    const r = await page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'] }));
    for (const v of r.violations) {
      const where = v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ');
      console.log(`${name}: [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}): ${where}`);
      if (v.impact === 'serious' || v.impact === 'critical') bad.push(`${name}: ${v.id}`);
    }
    if (!r.violations.length) console.log(`${name}: no findings`);
    await shot(`a11y-${name}`);
  };
  await audit('front');
  await page.click('#begin');
  await audit('dialog');
  await page.click('#dlg-begin');
  await page.evaluate(() => window.womb.goScene('c6'));
  await page.waitForTimeout(600);
  await audit('scene');
  await tool(page, '#t-words');
  await audit('in-words');
  await page.keyboard.press('Escape');
  await page.click('#about-link');
  await audit('about');
  await page.click('#about-close');
  await page.evaluate(() => window.womb.goScene('reflection'));
  await page.waitForTimeout(600);
  await audit('reflection');
  if (bad.length) throw new Error('serious or critical: ' + bad.join('; '));
};
