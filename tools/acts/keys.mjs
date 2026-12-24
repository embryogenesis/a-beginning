// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?x=1 size=1280x800 secs=8
// Keyboard only: Tab / Enter / Space from the arrival screen through the dialog into a
// scene, then every control, the elements list (In words), a card, the action buttons. No mouse.
//   node tools/shot.mjs --url "?x=1" --script tools/acts/keys.mjs --out shots/keys-end.png
import { tool, toolShown } from '../lib/site.mjs';
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  const key = (k) => page.keyboard.press(k);
  const focused = () => page.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.dataset.action || a.dataset.scene || a.dataset.clock || a.className || a.tagName) + '|' + (a.textContent || '').trim().slice(0, 24) : null; });
  const visible = (s) => page.isVisible(s);

  // arrival -> dialog -> the very beginning
  assert((await focused()).startsWith('begin'), 'Begin has focus on arrival: ' + (await focused()));
  await key('Enter');
  assert(await visible('#dialog'), 'Enter on Begin opens the dialog');
  assert((await focused()).startsWith('dlg-begin'), 'the dialog takes focus: ' + (await focused()));
  await key('Tab');
  assert((await focused()).startsWith('dlg-no'), 'Tab reaches "Not now"');
  // Tab stays in the dialog (Begin, Not now and its language picker, round again)
  {
    const ring = [];
    for (let i = 0; i < 4; i++) { await key('Tab'); ring.push(await page.evaluate(() => !!document.activeElement.closest('#dialog'))); }
    assert(ring.every(Boolean), 'Tab stays inside the dialog: ' + JSON.stringify(ring));
    await page.focus('#dlg-no');
  }
  // Escape before the journey, from the front page: back to the front page, focus on Begin; Enter opens the dialog again
  await key('Escape');
  assert(!(await visible('#dialog')) && (await visible('#arrival')), 'Escape in the dialog returns to the front page');
  assert((await focused()).startsWith('begin'), 'focus is back on Begin: ' + (await focused()));
  await key('Enter');
  assert(await visible('#dialog'), 'Enter on Begin opens the dialog again');
  await page.focus('#dlg-no');
  await key('Enter');
  assert(await visible('#centre'), '"Not now" opens the meditation');
  assert((await page.textContent('#centre-text')).includes('below, above'), 'the full text is shown before the journey');
  await key('Escape');
  assert(!(await visible('#centre')) && (await visible('#dialog')), 'closing it returns to "Before you begin"');
  assert((await focused()).startsWith('dlg-no'), 'focus returns to "Not now"');
  await key('Shift+Tab');
  await key('Space');
  await page.waitForTimeout(400);
  assert(await visible('#frame'), 'Space on Begin in the dialog enters the journey');
  assert(await page.evaluate(() => window.womb.S.scene.id === 'c0'), 'the journey starts at the very beginning');
  await page.evaluate(() => window.womb.goScene('s1')); // the rest of this pass runs in S1
  await page.waitForTimeout(400);
  assert(await visible('#frame'), 'the scene is up');

  // every control in the frame, in Tab order
  const seen = [];
  for (let i = 0; i < 40; i++) {
    await key('Tab');
    const f = await focused();
    if (seen.includes(f)) break;
    seen.push(f);
  }
  console.log('tab order in S1:', seen.join(' , '));
  // the first stop is the way to Pause, seen while it has the focus
  assert(seen[0].startsWith('skip-pause'), 'the first Tab stop of a chapter is "Skip to Pause": ' + seen[0]);
  {
    await page.focus('#skip-pause');
    const onScreen = await page.evaluate(() => { const b = document.getElementById('skip-pause').getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight && b.width > 20; });
    assert(onScreen, '"Skip to Pause" is visible while focused');
    await key('Enter');
    assert((await focused()).startsWith('b-pause'), 'Enter on it moves the focus to Pause: ' + (await focused()));
  }
  // (Step back is disabled at the first rung, so it is rightly not in the order)
  for (const need of ['t-words', 't-legend', 't-stories', 't-hard', 't-voices', 't-centre', 'b-pause', 'b-closer']) {
    assert(seen.some((s) => s.startsWith(need)), 'Tab reaches ' + need);
  }
  assert(seen.filter((s) => /chip chap/.test(s) || /^\d+$/.test(s.split('|')[0]) || s.startsWith('chip')).length >= 6 || seen.length > 12, 'the chapter chips are in the Tab order');

  // the Pause button is at the right end of the control bar, and the last of the bar in the Tab order
  {
    const geo = await page.evaluate(() => {
      const r = (e) => e.getBoundingClientRect();
      const bs = [...document.querySelectorAll('#controls button')].filter((b) => !b.hidden && r(b).width);
      const p = document.getElementById('b-pause');
      return { pauseRight: r(p).right, maxOther: Math.max(...bs.filter((b) => b !== p).map((b) => r(b).right)), last: bs[bs.length - 1] === p, vw: window.innerWidth };
    });
    assert(geo.pauseRight >= geo.maxOther && geo.pauseRight > geo.vw - 40, 'Pause is at the right end of the control bar');
    assert(geo.last, 'Pause is the last control in the Tab order of the bar');
  }

  // Space on Pause presses it (and only once)
  await page.focus('#b-pause');
  const p0 = await page.evaluate(() => window.womb.S.paused);
  await key('Space');
  assert((await page.evaluate(() => window.womb.S.paused)) === !p0, 'Space on Pause toggles pause once');
  await key('Enter');
  assert((await page.evaluate(() => window.womb.S.paused)) === p0, 'Enter on Pause toggles it back');

  // Centre: reachable by Tab, opens with Enter, pauses the journey, the arrows step, Escape closes, the journey stays paused
  {
    await page.focus('#b-pause');
    const wasPaused = await page.evaluate(() => window.womb.S.paused);
    await page.focus('#t-centre');
    await key('Enter');
    assert(await visible('#centre'), 'Enter on Centre opens the sheet');
  assert((await page.textContent('#centre-text')).startsWith('Pause.'), 'the short form is shown during the journey');
    assert(await page.evaluate(() => window.womb.S.paused), 'opening Centre pauses the journey');
    assert((await page.textContent('#centre-note')).includes('write it down'), 'the notebook reminder is the last paragraph');
    assert(await page.evaluate(() => { const s = document.getElementById('centre-page'); return getComputedStyle(s).overflowY === 'scroll'; }), 'the sheet scrolls');
    assert(await page.evaluate(() => document.activeElement.id === 'centre-page'), 'the text has focus, so the keys scroll it');
    await key('Space');
    assert(await page.evaluate(() => window.womb.S.paused), 'Space on the sheet does not toggle the pause');
    await key('Tab');
    assert(await page.evaluate(() => document.activeElement === document.querySelector('#centre .lang-slot select')), 'Tab reaches the language list in the corner');
    await key('Tab');
    assert((await focused()).startsWith('centre-close'), 'Tab reaches Return to the journey');
    await key('Tab');
    assert((await focused()).startsWith('centre-page'), 'Tab stays on the sheet');
    await page.waitForTimeout(300);
    assert(await page.evaluate(() => window.womb.S.paused), 'the journey stays paused while the sheet is open');
    await key('Escape');
    assert(!(await visible('#centre')), 'Escape closes the sheet');
    assert(await page.evaluate(() => window.womb.S.paused), 'closing leaves the journey paused');
    assert((await page.getAttribute('#b-pause', 'data-paused')) === 'true' && !(await page.getAttribute('#b-pause', 'aria-pressed')) && (await page.textContent('#b-pause')) === 'Resume', 'Pause shows its paused state');
    assert((await focused()).startsWith('t-centre'), 'focus returns to Centre');
    if (!wasPaused) { await page.focus('#b-pause'); await key('Space'); }
  }

  // In words: Enter opens, focus moves into the panel, Tab reaches the elements, Enter opens a card, Escape closes
  await page.focus('#t-words');
  await key('Enter');
  assert(await visible('#panel'), 'In words opens by Enter');
  await key('Tab');
  const inPanel = await page.evaluate(() => document.getElementById('panel').contains(document.activeElement));
  assert(inPanel, 'focus stays inside the panel');
  let n = 0;
  while (n++ < 30 && !(await focused()).includes('btn')) await key('Tab');
  await key('Enter');
  assert((await page.textContent('#panel h2')).length > 0, 'an element card opened by Enter');
  await shot('keys-card');
  await key('Escape');
  assert(!(await visible('#panel')), 'Escape closes the card');

  // scenes with action buttons: S5 (turn the page, another crossing), S6 (one wave), S7 (earlier, later)
  for (const [id, acts] of [['s5', ['page', 'again']], ['s6', ['wave']], ['s7', ['later', 'earlier']]]) {
    await page.evaluate((i) => { window.womb.goScene(i); window.womb.simulate(i === 's6' ? 14 : 3); }, id);
    await page.waitForTimeout(300);
    for (const a of acts) {
      await page.focus(`#actions [data-action="${a}"]`);
      const before = await page.evaluate(() => JSON.stringify([window.womb.S.inst.foldTarget, window.womb.S.inst.T, !!window.womb.S.inst.demo, window.womb.S.inst.runIdx]));
      await key('Space');
      await page.waitForTimeout(100);
      const after = await page.evaluate(() => JSON.stringify([window.womb.S.inst.foldTarget, window.womb.S.inst.T, !!window.womb.S.inst.demo, window.womb.S.inst.runIdx]));
      assert(before !== after, `${id}: Space on "${a}" does something (${before} -> ${after})`);
      assert(!(await page.evaluate(() => window.womb.S.paused)), `${id}: Space on a button does not pause`);
    }
  }

  // a later chapter with a strip and actions: c7 (days; Space on a button), c8 (stages; the arrow keys on the strip)
  await page.evaluate(() => { window.womb.goScene('c7'); window.womb.simulate(3); });
  await page.waitForTimeout(300);
  {
    await page.focus('#actions [data-action="later"]');
    const before = await page.evaluate(() => window.womb.S.inst.D);
    await key('Space');
    assert((await page.evaluate(() => window.womb.S.inst.D)) > before, 'c7: Space on "Later day" moves the day');
    assert(!(await page.evaluate(() => window.womb.S.paused)), 'c7: Space on a button does not pause');
  }
  await page.evaluate(() => { window.womb.goScene('c8'); window.womb.simulate(3); });
  await page.waitForTimeout(300);
  {
    const s0 = await page.evaluate(() => window.womb.S.inst.s);
    await page.focus('#strip-kbd');
    await key('ArrowRight'); await key('ArrowRight');
    assert((await page.evaluate(() => window.womb.S.inst.s)) > s0, 'c8: the arrow keys move the stage along the strip');
    await key('End');
    assert((await page.evaluate(() => window.womb.S.inst.s)) >= 12.99, 'c8: End goes to the last stage');
    // the one quiet marker takes the keyboard too: Enter opens its list, Escape closes it
    await page.evaluate(() => window.womb.simulate(40));
    await page.focus('#markers .marker');
    await key('Enter');
    assert(await visible('#panel .elist .btn'), 'c8: Enter on the story marker opens the list');
    await key('Escape');
  }

  // the layer of voices: the switch, "Another voice", the card, all by keyboard
  await page.evaluate(() => { window.womb.goScene('c12'); window.womb.simulate(3); });
  await page.waitForTimeout(300);
  const defOn = page.viewportSize().width >= 1000; // the layer starts on on a wide screen, off on a phone
  assert((await visible('#voices')) === defOn, 'the voices margin shows at the start exactly on a wide screen');
  if (!defOn) {
    await page.focus('#t-voices');
    await key('Enter');
    await page.waitForTimeout(300);
    assert(await page.evaluate(() => window.womb.S.layer), 'Enter on the switch turns the layer on');
  }
  assert((await page.getAttribute('#t-voices', 'aria-pressed')) === 'true', 'the switch says it is on');
  assert(!(await visible('#panel')), 'the note on what the voices are does not come up by itself');
  await page.focus('#v-about');
  await key('Enter');
  assert((await page.textContent('#panel h2')) === 'What these voices are', 'Enter on "About these" opens the note');
  await key('Escape');
  assert(await visible('#voices'), 'the margin shows');
  const vid = () => page.evaluate(() => document.getElementById('voice-text').dataset.id);
  const v0 = await vid();
  await page.focus('#v-next');
  await key('Space');
  await page.waitForTimeout(200);
  assert((await vid()) !== v0, 'Space on "Another voice" steps to another voice');
  assert(!(await page.evaluate(() => window.womb.S.paused)), 'Space on "Another voice" does not pause');
  await key('Enter');
  await page.waitForTimeout(200);
  const v2 = await vid();
  await page.focus('#v-back');
  await key('Enter');
  await page.waitForTimeout(200);
  assert((await vid()) !== v2, 'the back button steps back');
  const vb = await vid();
  await page.focus('#t-words');
  await key('v');
  await page.waitForTimeout(200);
  assert((await vid()) !== vb, 'the key v steps to another voice even with a button focused');
  await page.focus('#voice-text');
  await key('Enter');
  assert(await visible('#panel'), 'Enter on the voice opens its card');
  assert((await page.textContent('#panel h2')) === 'A voice', 'the card is the voice card');
  await shot('keys-voice-card');
  await key('Escape');
  await page.focus('#v-all');
  await key('Enter');
  assert((await page.textContent('#panel h2')) === 'All voices here', 'Enter on "All voices here" opens the list');
  await key('Tab');
  let m = 0;
  while (m++ < 40 && !(await focused()).includes('vitem')) await key('Tab');
  await key('Enter');
  assert((await page.textContent('#panel h2')) === 'A voice', 'a statement in the list opens by Enter');
  await key('Escape');
  await page.focus('#t-voices');
  await key('Space');
  await page.waitForTimeout(200);
  assert(!(await page.evaluate(() => window.womb.S.layer)), 'Space on the switch turns the layer off again');
  assert(!(await visible('#voices')), 'the margin is gone');

  // the layer of forces: on by default; the switch comes after Voices in the Tab order, Enter turns it off, Space on again; the note opens only from its button
  await page.evaluate(() => { window.womb.goScene('c8'); window.womb.simulate(3); });
  await page.waitForTimeout(300);
  assert(await toolShown(page, '#t-forces'), 'the Forces switch is in the top bar in c8');
  assert(await page.evaluate(() => window.womb.S.forces), 'the layer of forces starts on');
  assert(!(await visible('#panel')), 'the note does not open by itself');
  await page.focus('#t-voices');
  await key('Tab');
  assert((await focused()).startsWith('t-forces'), 'Tab from Voices reaches Forces: ' + (await focused()));
  await key('Enter');
  await page.waitForTimeout(300);
  assert(!(await page.evaluate(() => window.womb.S.forces)), 'Enter on the switch turns the layer of forces off');
  assert((await page.getAttribute('#t-forces', 'aria-pressed')) === 'false', 'the switch says it is off');
  assert(!(await visible('#forces-line')), 'the line under the hint is gone');
  await page.focus('#t-forces');
  await key('Space');
  await page.waitForTimeout(200);
  assert(await page.evaluate(() => window.womb.S.forces), 'Space on the switch turns the layer of forces on again');
  assert(!(await visible('#panel')), 'the note does not open when the switch is used');
  assert(await visible('#forces-line'), 'the line under the hint shows');
  await page.focus('#f-about');
  await key('Enter');
  assert((await page.textContent('#panel h2')) === 'About these arrows', 'Enter on "About these arrows" opens the note');
  await key('Escape');

  // the shortcuts (docs/DEVELOPMENT.md, "The keyboard"), with the focus off any field: on the picture's region
  const sceneId = () => page.evaluate(() => window.womb.S.scene.id);
  const chapterOf = () => page.evaluate(() => window.womb.S.scene.chapter);
  const offFields = () => page.evaluate(() => { document.activeElement && document.activeElement.blur(); });
  await page.evaluate(() => window.womb.goScene('c8'));
  await page.waitForTimeout(400);
  await offFields();
  const ch0 = await chapterOf();
  await key('ArrowRight'); await page.waitForTimeout(400);
  assert((await chapterOf()) === ch0 + 1, '→ goes to the next chapter: ' + (await chapterOf()));
  await key('p'); await page.waitForTimeout(400);
  assert((await chapterOf()) === ch0, 'P goes back a chapter');
  await key('n'); await page.waitForTimeout(400);
  assert((await chapterOf()) === ch0 + 1, 'N goes on a chapter');
  await key('ArrowLeft'); await page.waitForTimeout(400);
  assert((await chapterOf()) === ch0, '← goes back a chapter');
  // the strip keeps its arrows
  await page.focus('#strip-kbd');
  await key('ArrowRight'); await page.waitForTimeout(300);
  assert((await chapterOf()) === ch0, 'with the focus on the strip the arrows stay in the chapter');
  await offFields();
  // from chapter 13 on to Reflection, and back by P
  await page.evaluate(() => window.womb.goScene('c13')); await page.waitForTimeout(400);
  await offFields();
  await key('n'); await page.waitForTimeout(600);
  assert((await page.evaluate(() => window.womb.S.mode)) === 'reflection', 'N from chapter 13 opens Reflection');
  await offFields();
  await key('p'); await page.waitForTimeout(600);
  assert((await sceneId()) === 'c13' && (await page.evaluate(() => window.womb.S.mode)) === 'scene', 'P from Reflection returns to chapter 13');
  await offFields();
  // 0-9: that chapter, from a scene and from Reflection
  await key('6'); await page.waitForTimeout(500);
  assert((await chapterOf()) === 6, '6 opens chapter 6: ' + (await chapterOf()));
  await offFields();
  await key('0'); await page.waitForTimeout(500);
  assert((await chapterOf()) === 0, '0 opens chapter 0');
  await page.evaluate(() => window.womb.goScene('c13')); await page.waitForTimeout(400);
  await offFields();
  await key('n'); await page.waitForTimeout(600);
  assert((await page.evaluate(() => window.womb.S.mode)) === 'reflection', 'on Reflection again');
  await offFields();
  await key('3'); await page.waitForTimeout(600);
  assert((await page.evaluate(() => window.womb.S.mode)) === 'scene' && (await chapterOf()) === 3, '3 from Reflection opens chapter 3');
  await page.evaluate(() => window.womb.goScene('c13')); await page.waitForTimeout(400);
  await offFields();
  // Space pauses with the focus off the buttons
  const q0 = await page.evaluate(() => window.womb.S.paused);
  await key('Space');
  assert((await page.evaluate(() => window.womb.S.paused)) === !q0, 'Space pauses / resumes');
  // W, H, S open and close their panels
  for (const [k, kind] of [['w', 'words'], ['h', 'legend'], ['k', 'stories']]) {
    await offFields();
    await key(k); await page.waitForTimeout(200);
    assert((await page.evaluate(() => window.womb.panel.kind)) === kind, k.toUpperCase() + ' opens ' + kind);
    await key('Escape'); await page.waitForTimeout(150);
    assert(!(await visible('#panel')), 'Escape closes ' + kind);
    assert(!(await visible('#centre')), 'Escape that closes ' + kind + ' opens nothing else');
  }
  // Shift alone opens the centring sheet; Shift with another key does not; Escape closes it
  await offFields();
  await key('Shift+KeyA'); await page.waitForTimeout(200);
  assert(!(await visible('#centre')), 'Shift with another key does not open the sheet');
  await key('Shift'); await page.waitForTimeout(300);
  assert(await visible('#centre'), 'Shift alone opens the centring sheet');
  assert(await page.evaluate(() => window.womb.S.paused), 'the sheet pauses the journey');
  const chC = await chapterOf();
  await key('ArrowRight');
  assert((await chapterOf()) === chC, 'the arrows do not change the chapter behind the sheet');
  await key('Escape'); await page.waitForTimeout(200);
  assert(!(await visible('#centre')), 'Escape closes the centring sheet');
  await key('Shift'); await page.waitForTimeout(300); // reopened and closed again: Shift works more than once
  assert(await visible('#centre'), 'Shift opens the sheet again');
  await key('Escape'); await page.waitForTimeout(200);
  // Escape with nothing open opens it too, Escape again closes it; Escape that closes the chapter list opens nothing
  await offFields();
  await key('Escape'); await page.waitForTimeout(300);
  assert(await visible('#centre'), 'Escape with nothing open opens the centring sheet');
  await key('Escape'); await page.waitForTimeout(200);
  assert(!(await visible('#centre')), 'Escape again closes it');
  // opened by a key, the sheet gives the focus to no button on closing: Space resumes, it does not reopen the sheet
  assert(await page.evaluate(() => document.activeElement === document.body), 'closing a sheet opened by a key leaves the focus on the page, not on Center: ' + (await focused()));
  assert(await page.evaluate(() => window.womb.S.paused), 'the sheet left the journey paused');
  await key(' '); await page.waitForTimeout(200);
  assert(!(await visible('#centre')) && !(await page.evaluate(() => window.womb.S.paused)), 'Space after closing resumes the journey and opens nothing');
  await key(' '); await page.waitForTimeout(150);
  await offFields();
  await key('c'); await page.waitForTimeout(200);
  if (await visible('#chapter-list')) {
    await key('Escape'); await page.waitForTimeout(200);
    assert(!(await visible('#chapter-list')) && !(await visible('#centre')), 'Escape closes the chapter list and opens nothing else');
  }
  // Up and Down move the time strip (chapter 0 has one): Up later, Down earlier, Shift five steps; not while a panel is open
  await page.evaluate(() => window.womb.goScene('c0')); await page.waitForTimeout(600);
  await offFields();
  const sv = () => page.evaluate(() => window.womb.S.strip && window.womb.S.strip.spec.value);
  const sv0 = await sv();
  assert(typeof sv0 === 'number', 'chapter 0 has a time strip');
  await key('ArrowUp'); await page.waitForTimeout(250);
  const sv1 = await sv();
  assert(sv1 > sv0, 'Up moves the strip later: ' + sv0 + ' -> ' + sv1);
  await key('ArrowDown'); await page.waitForTimeout(250);
  assert(Math.abs((await sv()) - sv0) < 1e-6, 'Down moves it back');
  await key('Shift+ArrowUp'); await page.waitForTimeout(250);
  const sv5 = await sv();
  assert(Math.abs((sv5 - sv0) - 5 * (sv1 - sv0)) < 1e-6, 'Shift+Up moves five steps');
  assert(!(await visible('#centre')), 'Shift with Up does not open the sheet');
  await page.focus('#b-pause');
  await key('ArrowDown'); await page.waitForTimeout(250);
  assert((await sv()) < sv5, 'with the focus on a button Down still moves the strip');
  await key('w'); await page.waitForTimeout(200);
  const vp = await sv();
  await key('ArrowUp'); await page.waitForTimeout(250);
  assert((await sv()) === vp, 'with a panel open Up leaves the strip alone');
  await key('Escape');
};
