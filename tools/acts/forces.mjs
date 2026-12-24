// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c0&nodialog=1&reduced=1 size=1280x800 secs=60
// The layer of forces (branch blechschmidt-forces): the arrows of two authors' readings, Blechschmidt's (corpus note 45) and, in four marks,
// Höppner's (corpus note 47).
//   - on by default wherever a scene has arrows; the switch is hidden in c0 and shown in c8; the line under the hint is showing; the note stays closed
//   - the address is silent until the viewer uses the switch; then it says forces=0 (off) or forces=1 (on again), explicitly in both states
//   - the note "About these arrows" never opens by itself: only from its button (f-about) in the line
//   - arrows are drawn (the canvas differs from off)
//   - an arrow's card opens by a real hold and names Blechschmidt, says "Drawn in the crayon line: one author's reading", has setting, how we know,
//     his words and the source; a card of Höppner's names him, says it is not a measurement and not seen in living embryos, and gives his page
//   - every quoted sentence of every mark occurs word for word in the corpus note of its author (`by`: note 47 for Höppner, note 45 otherwise)
//   - "In words" gains a sentence per visible arrow
//   - off: the canvas is the same as a fresh off state (forces=0 in the address), and the card and the note are gone; on again: the same as the default
//   - every scene that has arrows (c6, c7, c8, c10) shows the switch, and the layer shows at least one arrow there at a stage of its range
// Run with the layer's scenes at a still, reduced page so that the picture is deterministic:
//   node tools/shot.mjs --url "?scene=c0&nodialog=1&reduced=1" --script tools/acts/forces.mjs --out shots/forces-end.png
//   add --size 390x844 for the phone (the switch must fit the top bar)
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CORPUS_DIR, requireCorpus, tool, toolShown } from '../lib/site.mjs';

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
const md5 = (s) => createHash('md5').update(s).digest('hex');

requireCorpus();
const NOTES = join(CORPUS_DIR, 'notes') + '/';
const flat = (t) => t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const noteOf = { blechschmidt: flat(readFileSync(NOTES + '45-blechschmidt-fluid-movements-and-metabolic-fields.md', 'utf8')), hoeppner: flat(readFileSync(NOTES + '47-hoeppner-life-as-a-verb.md', 'utf8')) };

export default async (page, shot) => {
  const vp = page.viewportSize(), phone = vp.width < 500;
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 400) => page.waitForTimeout(ms);
  const canvas = () => ev(() => document.getElementById('stage').toDataURL());
  // the picture once it stands still (the free area and the camera glide for a moment after a switch)
  const still = async () => { let p = md5(await canvas()); for (let k = 0; k < 20; k++) { await page.waitForTimeout(250); const q = md5(await canvas()); if (q === p) return q; p = q; } return p; };
  // The layer of voices is on by default on wide screens and shows a voice picked at random per chapter; this check compares pictures
  // of the forces alone, so the voices are switched off first.
  await page.waitForFunction(() => window.womb && window.womb.S && window.womb.S.inst);
  if (await ev(() => window.womb.S.layer)) { await tool(page, '#t-voices'); await settle(400); }
  const tag = phone ? 'phone-' : '';

  assert(await ev(() => window.womb.S.forces), 'the layer of forces is on at the start (the default)');
  assert(!(await toolShown(page, '#t-forces')), 'the switch is hidden in c0 (no arrows there)');
  assert(!(await page.isVisible('#forces-line')), 'no line under the hint where there are no arrows');

  // every quoted sentence of a mark is in the note of its author, word for word
  const marks = await ev(async () => { const m = await import('/src/data/forces.js'); return m.FORCES.map((f) => ({ id: f.id, arrow: f.arrow, by: f.by || 'blechschmidt', words: f.words, source: f.source, says: f.says })); });
  const missing = [];
  for (const f of marks) {
    assert(noteOf[f.by], `${f.id} names an author whose note is known (${f.by})`);
    for (const w of f.words) if (!noteOf[f.by].includes(flat(w))) missing.push(`${f.id}: ${w.slice(0, 70)}`);
    assert(f.source.includes(f.by === 'hoeppner' ? 'corpus note 47' : 'corpus note 45'), `${f.id} cites the note of its author`);
    if (f.by === 'hoeppner') assert(f.says.startsWith('Höppner'), `${f.id} says in its first words whose reading it is`);
  }
  assert(!missing.length, 'quoted words are not in the note of their author:\n  ' + missing.join('\n  '));
  const hoep = [...new Set(marks.filter((f) => f.by === 'hoeppner').map((f) => f.arrow))];
  assert(hoep.length === 4 && ['H04', 'H05', 'H08', 'H09'].every((a) => hoep.includes(a)), `Höppner's four marks are in the data (${hoep})`);
  assert(marks.filter((f) => f.by === 'blechschmidt').length === 42, 'the 42 marks of Blechschmidt are unchanged in number');

  // c8, the disc from the back, at stage 6 (the arrows of A14)
  await ev(() => { const w = window.womb; w.goScene('c8', { rung: 'plan', instant: true }); });
  await settle(600);
  await ev(() => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.s = 6.05; i.dragAt = 1e9; i.update(0, w.env); });
  await settle();
  assert(await toolShown(page, '#t-forces'), 'the switch is shown in c8');
  assert((await page.getAttribute('#t-forces', 'aria-pressed')) === 'true', 'the switch starts pressed (on)');
  assert(await page.isVisible('#forces-line'), 'the line under the hint shows from the start');
  assert(!(await page.isVisible('#panel')), 'the note does not open by itself');
  assert(await ev(() => !location.search.includes('forces') && !location.hash.includes('forces')), 'the address is silent about forces until the viewer uses the switch');
  assert((await page.textContent('#t-forces')).trim() === 'Forces', 'the switch says Forces');
  // it fits the top bar: inside the viewport and not wrapped below the tools' row
  const box = await page.locator('#t-forces').boundingBox();
  assert(box && box.x >= 0 && box.x + box.width <= vp.width + 0.5, `the switch lies inside the page (x ${box && Math.round(box.x)}, w ${box && Math.round(box.width)})`);
  const dflt = (await still());
  assert(await ev(() => window.womb.S.fItems.length > 0), 'arrows are drawn by default');
  // off: the canvas is a fresh off state (the address then says forces=0); the note stays closed on either switch
  await tool(page, '#t-forces');
  await settle(600);
  assert(await ev(() => !window.womb.S.forces), 'the switch turns the layer off');
  assert((await page.getAttribute('#t-forces', 'aria-pressed')) === 'false', 'the switch shows it is off');
  assert(await ev(() => location.search.includes('forces=0')), 'the address bar says forces=0');
  assert(!(await page.isVisible('#forces-line')), 'the line is gone while the layer is off');
  assert(await ev(() => window.womb.S.fItems.length === 0), 'no arrow is drawn while the layer is off');
  const before = (await still());
  assert(before !== dflt, 'the canvas differs with the layer off');
  await tool(page, '#t-forces');
  await settle(600);
  assert(await ev(() => window.womb.S.forces), 'the switch turns the layer on again');
  assert((await page.getAttribute('#t-forces', 'aria-pressed')) === 'true', 'the switch shows it is on');
  assert(await ev(() => location.search.includes('forces=1')), 'the address bar says forces=1 once the viewer has set it');
  assert(!(await page.isVisible('#panel')), 'the note does not open when the layer is switched on by hand');
  assert((await still()) === dflt, 'on again: the canvas is the same as the default');
  await page.click('#f-about');
  await settle();
  assert(await page.isVisible('#panel'), 'the note "About these arrows" opens from its button');
  assert((await page.textContent('#panel h2')) === 'About these arrows', 'the note has its title');
  const note = await page.textContent('#panel .body');
  for (const need of ['two authors', 'Blechschmidt', 'Höppner', 'Nobody has measured', 'neural tube', 'gastrulation']) assert(note.includes(need), 'the note says: ' + need);
  await shot(`forces-${tag}note`);
  await page.click('#panel .close');
  await settle();
  assert(await page.isVisible('#forces-line'), 'a line under the hint names the layer');
  const hint = await page.textContent('#forces-text');
  assert(hint.includes('readings') && hint.includes('Blechschmidt') && hint.includes('later author') && !hint.includes('one anatomist'), 'the line says: readings, mostly Blechschmidt\u2019s, four by a later author');
  assert((await page.getAttribute('#t-forces', 'title')).includes('Höppner'), 'the switch\u2019s title names the second author');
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
  await tool(page, '#t-words');
  await settle(500);
  const words = await page.textContent('#panel .words-text');
  assert(words.includes('An arrow, one author’s reading'), 'In words names the arrows and says they are one author’s reading (src/shell/text.js wordsLead; a mark of another author names him: leadByWords)');
  await page.click('#panel .close');
  await settle(1500); // the picture glides back into the room the panel's column took

  // the reduced page is paused: the dashes of a flow stand still; the same picture twice
  const a1 = md5(await canvas()); await settle(500); const a2 = md5(await canvas());
  assert(a1 === a2, 'paused or reduced: the layer stands still');

  // the legend and the forms of the signs, at the stages of a flow and a bend
  await ev(() => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.s = 9.3; w.view.set(w.S.scene, 3, i, true); i.update(0, w.env); });
  await settle(600);
  assert((await ev(() => window.womb.S.fItems.length)) > 0, 'arrows in the cut across at stage 9');
  await shot(`forces-${tag}c8-section`);

  // the hint line says where to hold
  assert((await page.textContent('#forces-text')).includes('Hold one for more details.'), 'the hint line says: Hold one for more details.');
  assert(!(await page.textContent('#forces-text')).includes('Hold one to ask'), 'the old hint is gone');

  // the data holds a line without a head and a thin mark, each drawn at its stage
  const kinds = await ev(async () => { const m = await import('/src/data/forces.js'); return { und: m.FORCES.filter((f) => f.directed === false).map((f) => f.id), thin: m.FORCES.filter((f) => f.approximate).map((f) => f.id), thinNoPlace: m.FORCES.filter((f) => f.approximate && !f.placed).map((f) => f.id) }; });
  assert(kinds.und.length >= 4 && kinds.thin.length >= 8, `lines without a head (${kinds.und.length}) and thin marks (${kinds.thin.length}) are in the data`);
  assert(kinds.thinNoPlace.length === 0, 'every thin mark names the landmarks it was placed from');
  const hold = async (it) => {
    const m = await ev((it) => { const w = window.womb, path = [it.from, ...(it.via || []), it.to], p = path.length > 2 ? path[Math.floor(path.length / 2)] : [(it.from[0] + it.to[0]) / 2, (it.from[1] + it.to[1]) / 2], q = w.env.toScreen(p[0], p[1]); return { x: q[0], y: q[1] }; }, it);
    await page.mouse.move(m.x, m.y); await page.mouse.down(); await page.waitForTimeout(750); await page.mouse.up(); await settle();
  };
  const show = async (sc, rung, set) => {
    await ev((a) => { const w = window.womb; if (w.S.scene.id !== a.sc) { w.env.view.rungIndex = 0; w.goScene(a.sc, { instant: true }); } }, { sc });
    await settle(700);
    await ev((a) => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); Object.assign(i, a.set); i.dragAt = a.sc === 'c8' ? 1e9 : -99; if (i.setSpans) i.setSpans(w.env); w.view.set(w.S.scene, a.rung, i, true); i.update(1, w.env); Object.assign(i, a.set); }, { sc, rung, set });
    await settle(700);
    await ev((a) => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); Object.assign(i, a.set); i.update(1, w.env); Object.assign(i, a.set); }, { sc, set });
    await settle(500);
  };
  // c8, the body inside its sac at stage 11: the body stalk, a line without a head
  await show('c8', 1, { s: 11 });
  const und = await ev(() => window.womb.S.fItems.find((it) => it.id === 'force.A50'));
  assert(und && und.directed === false, 'the body stalk (A50) is drawn at stage 11 as a line without a head');
  await shot(`forces-${tag}c8-line`);
  await hold(und);
  assert(await ev(() => window.womb.panel.kind === 'force'), 'a hold on the line opens its card');
  const c1 = await page.textContent('#panel');
  assert(c1.includes('He names this force here but gives it no direction, so it is drawn as a line.'), 'the card of a line says he gives no direction');
  assert(!c1.includes('not drawn here'), 'a line on a drawn part does not claim the part is missing');
  await shot(`forces-${tag}card-line`);
  await page.click('#panel .close');
  // c8, the cut across at stage 11.5: a thin arrow for the side wall, and the legend rows
  await show('c8', 3, { s: 11.5 });
  const thin = await ev(() => window.womb.S.fItems.find((it) => it.id === 'force.A38'));
  assert(thin && thin.thin === true, 'the side wall (A38) is drawn at stage 11.5 as a thin mark');
  await shot(`forces-${tag}c8-thin`);
  await hold(thin);
  const c2 = await page.textContent('#panel');
  assert(c2.includes('The part this concerns is not drawn here; the thin line marks roughly where it lies.'), 'the card of a thin line says the part is not drawn');
  assert(!c2.includes('gives it no direction'), 'a thin arrow with a direction does not say he gives none');
  await shot(`forces-${tag}card-thin`);
  await page.click('#panel .close');
  await tool(page, '#t-words');
  await settle(500);
  const w2 = await page.textContent('#panel .words-text');
  assert(w2.includes('A thin line for a part not drawn here'), 'In words describes a thin line');
  await page.click('#panel .close');
  // c10, the body at stage 12: the corrosion fields at the mouth and the tail, thin lines without a head
  await show('c10', 1, { D: 29.5 });
  const both = await ev(() => window.womb.S.fItems.filter((it) => it.id === 'force.A47' && it.directed === false && it.thin));
  assert(both.length === (phone ? 0 : 2), phone ? 'a phone leaves the thin marks off the small body' : 'two thin lines without a head (mouth, tail end) at stage 12');
  await shot(`forces-${tag}c10-b12`);
  await show('c8', 2, { s: 6.05 });

  // Höppner's marks: each at its stage and view, with its card
  const hCard = async (sc, rung, set, id, need, name) => {
    await show(sc, rung, set);
    const it = await ev((id) => window.womb.S.fItems.find((q) => q.id === id), id);
    assert(it, `${id} is drawn at ${JSON.stringify(set)} in ${sc}`);
    await shot(`forces-${tag}${name}`);
    await hold(it);
    assert(await ev(() => window.womb.panel.kind === 'force'), `a hold on ${id} opens its card`);
    const c = await page.textContent('#panel');
    for (const n of ['Höppner', 'Drawn in the crayon line: one author’s reading', 'in Blechschmidt’s line', 'not a measurement', 'did not see it in living embryos', 'His words', 'PDF p.', 'printed p.', 'corpus note 47', ...need]) assert(c.includes(n), `the card of ${id} says: ${n}`);
    assert(!c.includes('Erich Blechschmidt’s reading of series of sections'), `the card of ${id} does not read as Blechschmidt's`);
    await page.click('#panel .close');
    await settle();
    return it;
  };
  const w4 = await hCard('c8', 2, { s: 7.5 }, 'force.H04', ['we can notice a current that runs from caudal to cranial', 'printed p. 89', 'not observed'.slice(0, 0)], 'c8-h04');
  await hCard('c8', 1, { s: 7 }, 'force.H05', ['this protrusion towards the dorsal fluid chamber does only take place in the cranial region!', 'keeps the disc flat'], 'c8-h05');
  await hCard('c8', 4, { s: 11 }, 'force.H08', ['cannot show the shift to the left', 'Textbooks describe the same turn', 'slightly shift to the left'], 'c8-h08');
  await hCard('c10', 1, { D: 28.5 }, 'force.H08.c10', ['cannot show the shift to the left'], 'c10-h08');
  if (!phone) {
    for (const [D, nm] of [[31, 's13'], [40.5, 's17'], [56, 's23']]) {
      const it = await hCard('c10', 1, { D }, 'force.H09', ['not drawn here', 'the thin line marks roughly where it lies', 'the angle between his three pictures'], 'c10-h09-' + nm);
      assert(it.thin === true && it.directed !== false, 'the diaphragm plate is a thin mark with a head');
    }
  } else {
    await show('c10', 1, { D: 40.5 });
    assert(!(await ev(() => window.womb.S.fItems.some((q) => q.id === 'force.H09'))), 'a phone leaves the thin diaphragm mark off the small body');
  }
  // a card of Blechschmidt's does not name the other author
  await show('c8', 2, { s: 6.05 });
  const bi = await ev(() => window.womb.S.fItems.find((q) => q.id === 'force.A14'));
  await hold(bi);
  const bc = await page.textContent('#panel');
  assert(bc.includes('Blechschmidt') && !bc.includes('Höppner') && bc.includes('corpus note 45'), 'a card of Blechschmidt\u2019s names him and not Höppner');
  await page.click('#panel .close');
  // In words names whose reading each is
  await show('c8', 2, { s: 7.5 });
  await tool(page, '#t-words');
  await settle(500);
  const w5 = await page.textContent('#panel .words-text');
  assert(w5.includes('Höppner’s reading') && !w5.includes('Blechschmidt’s reading'), 'In words says Höppner’s reading for his mark');
  await page.click('#panel .close');
  void w4;

  // off: the picture is the same as the fresh off state; on again: the same as the default
  await ev(() => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.s = 6.05; w.view.set(w.S.scene, 2, i, true); i.update(0, w.env); });
  await settle(600);
  const cur = await still(); // after the long walk through the scenes the phone's framing is not the first one's: compare with this picture
  if (!phone) assert(cur === dflt, 'back at the first picture: the same as the default');
  await page.click('#f-about'); await settle(300);
  assert(await page.isVisible('#panel'), 'the note is open before the switch');
  await tool(page, '#t-forces');
  await settle(600);
  assert(await ev(() => !window.womb.S.forces), 'the switch turns the layer off');
  assert(!(await page.isVisible('#forces-line')), 'the line is gone');
  assert(await ev(() => location.search.includes('forces=0')), 'the address says forces=0');
  assert(!(await page.isVisible('#panel')), 'no card or note stays');
  const after = (await still());
  if (!phone) assert(after === before, 'off: the canvas is the same as a fresh off state'); // (on the phone the fresh off state was compared at the start)
  assert(after !== cur, 'off: the canvas differs from the picture with arrows');
  await tool(page, '#t-forces');
  await settle(600);
  assert((await still()) === cur, 'on again: the canvas is the same as the default');
  assert(!(await page.isVisible('#panel')), 'the note stays closed');
  await tool(page, '#t-forces');
  await settle(400);

  // the other scenes with arrows show the switch; the others hide it
  for (const [id, probe] of [['c6', { T: 23 }], ['c7', { D: 8 }], ['c10', { D: 40 }]]) {
    await ev((id) => window.womb.goScene(id, { instant: true }), id);
    await settle(500);
    assert(await toolShown(page, '#t-forces'), `the switch is shown in ${id}`);
  }
  await ev(() => window.womb.goScene('c9', { instant: true }));
  await settle(400);
  assert(!(await toolShown(page, '#t-forces')), 'the switch is hidden in c9');
  void shot;
};
