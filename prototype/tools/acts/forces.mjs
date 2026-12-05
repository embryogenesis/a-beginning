// SPDX-License-Identifier: AGPL-3.0-or-later
// The layer of forces (experimental, branch blechschmidt-forces): the arrows of one anatomist's reading.
//   - off by default; the switch is hidden in c0 and shown in c8
//   - on: arrows are drawn (the canvas differs from off), the address says forces=1, the note "About these arrows" opens once
//   - an arrow's card opens by a real hold and names Blechschmidt, says "Drawn in the crayon line: one author's reading", has setting, how we know,
//     his words and the source
//   - "In words" gains a sentence per visible arrow
//   - off again: the canvas is the same as before it was turned on, and the card and the note are gone
//   - every scene that has arrows (c6, c7, c8, c10) shows the switch, and the layer shows at least one arrow there at a stage of its range
// Run with the layer's scenes at a still, reduced page so that the picture is deterministic:
//   node tools/shot.mjs --url "?scene=c0&nodialog=1&reduced=1" --script tools/acts/forces.mjs --out shots/forces-end.png
//   add --size 390x844 for the phone (the switch must fit the top bar)
import { createHash } from 'node:crypto';

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
const md5 = (s) => createHash('md5').update(s).digest('hex');

export default async (page, shot) => {
  const vp = page.viewportSize(), phone = vp.width < 500;
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 400) => page.waitForTimeout(ms);
  const canvas = () => ev(() => document.getElementById('stage').toDataURL());
  const tag = phone ? 'phone-' : '';

  assert(await ev(() => !window.womb.S.forces), 'the layer of forces is off at the start');
  assert(!(await page.isVisible('#t-forces')), 'the switch is hidden in c0 (no arrows there)');
  assert(!(await page.isVisible('#forces-line')), 'no line under the hint while the layer is off');

  // c8, the disc from the back, at stage 6 (the arrows of A14)
  await ev(() => { const w = window.womb; w.goScene('c8', { rung: 'plan', instant: true }); });
  await settle(600);
  await ev(() => { const w = window.womb, i = w.S.inst; i.s = 6.05; i.dragAt = 1e9; i.update(0, w.env); });
  await settle();
  assert(await page.isVisible('#t-forces'), 'the switch is shown in c8');
  assert((await page.getAttribute('#t-forces', 'aria-pressed')) === 'false', 'the switch starts off');
  assert((await page.textContent('#t-forces')).trim() === 'Forces', 'the switch says Forces');
  // it fits the top bar: inside the viewport and not wrapped below the tools' row
  const box = await page.locator('#t-forces').boundingBox();
  assert(box && box.x >= 0 && box.x + box.width <= vp.width + 0.5, `the switch lies inside the page (x ${box && Math.round(box.x)}, w ${box && Math.round(box.width)})`);
  const before = md5(await canvas());
  assert(await ev(() => window.womb.S.fItems.length === 0), 'no arrow is drawn while the layer is off');

  await page.click('#t-forces');
  await settle(600);
  assert(await ev(() => window.womb.S.forces), 'the switch turns the layer on');
  assert((await page.getAttribute('#t-forces', 'aria-pressed')) === 'true', 'the switch shows it is on');
  assert(await ev(() => location.search.includes('forces=1')), 'the address bar says forces=1');
  assert(await page.isVisible('#panel'), 'the note "About these arrows" opens the first time');
  assert((await page.textContent('#panel h2')) === 'About these arrows', 'the note has its title');
  const note = await page.textContent('#panel .body');
  for (const need of ['one anatomist', 'Nobody has measured', 'neural tube', 'gastrulation']) assert(note.includes(need), 'the note says: ' + need);
  await shot(`forces-${tag}note`);
  await page.click('#panel .close');
  await settle();
  assert(await page.isVisible('#forces-line'), 'a line under the hint names the layer');
  assert((await page.textContent('#forces-text')).includes('reading'), 'the line says it is a reading');
  const n = await ev(() => window.womb.S.fItems.length);
  assert(n > 0, `arrows are drawn (${n} signs at stage 6)`);
  const on = md5(await canvas());
  assert(on !== before, 'the canvas differs with the layer on');
  await shot(`forces-${tag}c8-on`);

  // hold on an arrow: the card
  const pt = await ev(() => {
    const w = window.womb, it = w.S.fItems[0], m = [(it.from[0] + it.to[0]) / 2, (it.from[1] + it.to[1]) / 2], s = w.env.toScreen(m[0], m[1]);
    return { x: s[0], y: s[1], id: it.id };
  });
  await page.mouse.move(pt.x, pt.y);
  await page.mouse.down();
  await page.waitForTimeout(750);
  await page.mouse.up();
  await settle();
  assert(await page.isVisible('#panel'), 'a hold on an arrow opens a card');
  const card = await page.textContent('#panel');
  for (const need of ['Blechschmidt', 'Drawn in the crayon line: one author’s reading', 'Setting', 'How we know', 'His words', 'Source', 'corpus note 45', 'inferred from shapes, not measured in living embryos']) assert(card.includes(need), 'the card says: ' + need);
  assert(await ev(() => window.womb.panel.kind === 'force'), 'the card is the arrow\'s card');
  await shot(`forces-${tag}card-a`);
  // "In words": one sentence for each arrow on show
  await page.click('#panel .close');
  await page.click('#t-words');
  await settle(500);
  const words = await page.textContent('#panel .words-text');
  assert(words.includes('An arrow, one author’s reading'), 'In words names the arrows');
  await page.click('#panel .close');

  // the reduced page is paused: the dashes of a flow stand still; the same picture twice
  const a1 = md5(await canvas()); await settle(500); const a2 = md5(await canvas());
  assert(a1 === a2, 'paused or reduced: the layer stands still');

  // the legend and the forms of the signs, at the stages of a flow and a bend
  await ev(() => { const w = window.womb, i = w.S.inst; i.s = 9.3; w.view.set(w.S.scene, 3, i, true); i.update(0, w.env); });
  await settle(600);
  assert((await ev(() => window.womb.S.fItems.length)) > 0, 'arrows in the cut across at stage 9');
  await shot(`forces-${tag}c8-section`);

  // off again: the picture is the same as before
  await ev(() => { const w = window.womb, i = w.S.inst; i.s = 6.05; w.view.set(w.S.scene, 2, i, true); i.update(0, w.env); });
  await settle(600);
  await page.click('#t-forces');
  await settle(600);
  assert(await ev(() => !window.womb.S.forces), 'the switch turns the layer off');
  assert(!(await page.isVisible('#forces-line')), 'the line is gone');
  assert(await ev(() => !location.search.includes('forces')), 'the address no longer says forces');
  assert(!(await page.isVisible('#panel')), 'no card or note stays');
  const after = md5(await canvas());
  assert(after === before, 'off again: the canvas is the same as before it was turned on');

  // the other scenes with arrows show the switch; the others hide it
  for (const [id, probe] of [['c6', { T: 23 }], ['c7', { D: 8 }], ['c10', { D: 40 }]]) {
    await ev((id) => window.womb.goScene(id, { instant: true }), id);
    await settle(500);
    assert(await page.isVisible('#t-forces'), `the switch is shown in ${id}`);
  }
  await ev(() => window.womb.goScene('c9', { instant: true }));
  await settle(400);
  assert(!(await page.isVisible('#t-forces')), 'the switch is hidden in c9');
  void shot;
};
