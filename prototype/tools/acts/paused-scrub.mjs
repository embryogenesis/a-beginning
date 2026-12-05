// SPDX-License-Identifier: AGPL-3.0-or-later
// Pause means that nothing moves by itself; it does not mean the viewer's own hand is locked. In each scene with a
// time strip, pauses, then: drags the strip, presses the arrow keys and Home/End on it, presses Earlier / Later (or the
// stage buttons of c12) and Go closer / Step back, and asserts that the picture changed each time, the scene is still
// paused, and that after the hand lets go nothing moves on its own.
//   node tools/shot.mjs --url "?scene=c0&nodialog=1" --script tools/acts/paused-scrub.mjs --out shots/paused-scrub.png
//   node tools/shot.mjs --url "?scene=c0&nodialog=1" --size 390x844 --script tools/acts/paused-scrub.mjs --out shots/paused-scrub-phone.png
// PAUSED_ONLY=c8,c11 limits the scenes. Pictures: shots/paused-<id>.png (after the moves, still paused).

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  const vp = page.viewportSize();
  const phone = vp.width < 500;
  const only = (process.env.PAUSED_ONLY || '').split(',').filter(Boolean);
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 250) => page.waitForTimeout(ms);
  const sig = () => ev(() => { const d = document.getElementById('stage').toDataURL(); let h = 0; for (let i = 0; i < d.length; i += 7) h = (h * 31 + d.charCodeAt(i)) | 0; return h; });
  const paused = () => ev(() => window.womb.S.paused);
  const stripValue = () => ev(() => { const s = window.womb.S.strip; return s ? s.spec.value : null; });

  const ids = ['c0', 's7', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'];
  for (const id of ids) {
    if (only.length && !only.includes(id)) continue;
    await ev((i) => { window.womb.goScene(i); window.womb.simulate(4); }, id);
    await settle(400);
    if (!(await paused())) await page.click('#b-pause');
    await settle(300);
    assert(await paused(), `${id}: paused`);
    // pause stops everything: the picture is the same a moment later
    const a0 = await sig();
    await settle(500);
    assert((await sig()) === a0, `${id}: a paused scene stands still`);

    // the strip, by a real drag
    const L = await ev(() => { const s = window.womb.S.strip; return s && s.L && s.spec.interactive !== false ? { x0: s.L.x0, x1: s.L.x1, y: s.L.y } : null; });
    assert(L, `${id}: the scene has a time strip in reach`);
    const v0 = await stripValue();
    let before = await sig();
    await page.mouse.move(L.x0 + (L.x1 - L.x0) * 0.1, L.y);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(L.x0 + (L.x1 - L.x0) * (0.1 + 0.035 * i), L.y + (i % 2));
    await page.mouse.up();
    await settle(300);
    const v1 = await stripValue();
    assert(v1 !== v0, `${id}: dragging the strip while paused moves its mark (${v0} -> ${v1})`);
    assert((await sig()) !== before, `${id}: the picture redraws at the new moment after a drag on the strip`);
    assert(await paused(), `${id}: moving the strip does not un-pause`);
    await settle(900); // the free area glides for a moment when a line of words changes length
    const settled = await sig();
    await settle(500);
    assert((await sig()) === settled, `${id}: after the hand lets go nothing moves on its own`);

    // the keys on the strip
    await page.focus('#strip-kbd');
    before = await sig();
    await page.keyboard.press('Home');
    await settle(250);
    assert((await stripValue()) !== v1 || (await sig()) !== before, `${id}: Home moves the strip while paused`);
    const vHome = await stripValue();
    before = await sig();
    await page.keyboard.press('PageUp');
    await settle(250);
    assert((await stripValue()) > vHome, `${id}: PageUp moves the strip on while paused`);
    assert((await sig()) !== before, `${id}: the picture follows the key`);
    before = await sig();
    await page.keyboard.press('End');
    await settle(250);
    assert((await sig()) !== before, `${id}: End goes to the end of the strip while paused`);
    await page.keyboard.press('Home');
    await settle(250);
    assert(await paused(), `${id}: the keys do not un-pause`);

    // Earlier / Later (stage, day, hour), or the two stages of c12
    const later = await page.$('#actions [data-action="later"]:not([disabled])');
    if (later) {
      before = await sig();
      await later.click();
      await settle(300);
      assert((await sig()) !== before, `${id}: "Later" while paused redraws`);
      const later2 = await page.$('#actions [data-action="later"]:not([disabled])');
      if (later2) { await later2.click(); await settle(300); } // two stops on, so that Earlier has somewhere to go
      const earlier = await page.$('#actions [data-action="earlier"]:not([disabled])');
      if (earlier) {
        before = await sig();
        await earlier.click();
        await settle(300);
        assert((await sig()) !== before, `${id}: "Earlier" while paused redraws`);
      }
      assert(await paused(), `${id}: the buttons do not un-pause`);
    }
    if (id === 'c12') {
      before = await sig();
      await page.click('#actions [data-action="s2"]');
      await settle(400);
      assert((await sig()) !== before, 'c12: "The head\'s way" while paused redraws');
      assert(await paused(), 'c12: still paused');
    }

    // Go closer / Step back
    const rung0 = await ev(() => window.womb.view.rungIndex);
    const closer = await page.$('#b-closer:not([disabled])');
    if (closer) {
      before = await sig();
      await closer.click();
      await settle(1200);
      assert((await ev(() => window.womb.view.rungIndex)) !== rung0, `${id}: Go closer works while paused`);
      assert((await sig()) !== before, `${id}: the picture follows Go closer while paused`);
      before = await sig();
      await page.click('#b-back');
      await settle(1200);
      assert((await ev(() => window.womb.view.rungIndex)) === rung0, `${id}: Step back works while paused`);
    }
    assert(await paused(), `${id}: still paused at the end`);
    await shot(`paused-${phone ? 'phone-' : ''}${id}`);
  }
};
