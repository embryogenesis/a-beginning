// SPDX-License-Identifier: AGPL-3.0-or-later
// Walks the journey: arrival -> dialog -> the very beginning -> the egg -> hold on
// the egg (card) -> step closer -> pause. Asserts as it goes; shot.mjs fails
// on any console error. Pictures: shots/journey-*.png
//   node tools/shot.mjs --url "?x=1" --script tools/acts/journey.mjs --out shots/journey-end.png

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  assert(await page.isVisible('#arrival'), 'arrival visible');
  assert(await page.isVisible('#begin'), 'begin button');
  await shot('journey-1-arrival');
  await page.click('#begin');
  assert(await page.isVisible('#dialog'), 'dialog visible');
  await shot('journey-2-dialog');
  await page.click('#dlg-begin');
  assert(!(await page.isVisible('#dialog')), 'dialog closed');
  await page.waitForTimeout(400);
  await page.evaluate(() => window.womb.goScene('s3'));
  await page.waitForTimeout(600);
  assert(await page.isVisible('#frame'), 'frame visible');
  assert((await page.textContent('#scene-title')).includes('egg'), 'scene is the egg');
  await shot('journey-4-egg');

  // a tap only points: a ring, no card
  await page.mouse.click(160, 300);
  await page.waitForTimeout(150);
  assert(!(await page.isVisible('#panel')), 'a tap opens nothing');
  await shot('journey-5-tap');

  // a hold on empty paper asks nothing
  await page.mouse.move(120, 600);
  await page.mouse.down();
  await page.waitForTimeout(700);
  await page.mouse.up();
  assert(!(await page.isVisible('#panel')), 'a hold on nothing opens nothing');

  // hold on the egg
  const pos = await page.evaluate(() => {
    const { S, env } = window.womb;
    const e = S.inst.elements(env).find((x) => x.id === 'egg');
    const v = env.view;
    return { x: (e.shape.x - v.x) * v.scale + v.cx, y: (e.shape.y - v.y) * v.scale + v.cy };
  });
  await page.mouse.move(pos.x, pos.y);
  await page.mouse.down();
  await page.waitForTimeout(700);
  await page.mouse.up();
  assert(await page.isVisible('#panel'), 'card opens on hold');
  assert((await page.textContent('#panel h2')) === 'The egg', 'card is the egg card');
  await shot('journey-6-card');
  await page.keyboard.press('Escape');
  assert(!(await page.isVisible('#panel')), 'escape closes the card');

  await page.click('#b-closer');
  await page.waitForTimeout(1800);
  assert((await page.textContent('#rung-name')).includes('egg'), 'closer reached the egg rung');
  await shot('journey-7-closer');

  await page.click('#b-pause');
  assert((await page.getAttribute('#b-pause', 'aria-pressed')) === 'true', 'paused');
  const t0 = await page.evaluate(() => window.womb.S.t);
  await page.waitForTimeout(700);
  const t1 = await page.evaluate(() => window.womb.S.t);
  assert(t0 === t1, 'nothing advances while paused');
  await page.keyboard.press('Space');
  assert((await page.getAttribute('#b-pause', 'aria-pressed')) === 'false', 'space resumes');
  await page.keyboard.press('Space');
  assert((await page.getAttribute('#b-pause', 'aria-pressed')) === 'true', 'space pauses');
  await shot('journey-8-paused');
};
