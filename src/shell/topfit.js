// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The top bar fitted to its words. Pure DOM measuring: it reads and writes the style classes of the frame and the
// chips, and knows nothing of the scene or the canvas. Called by the shell's layout().

/**
 * The top bar fitted to its words, not to a width chosen for English: up to 1180 px wide the chapters are the compact form
 * ([‹] [chapter ▾] [›]); wider, the chapter chips lose their names (all but the current one) when the row does not fit,
 * and give way to the compact form when even that does not;
 * the tools lose the picker's language name when they do not fit one row. Measured anew on every layout (a resize,
 * another chapter), from the full form down.
 * `frame` is #frame (it carries the fit-* classes), `chips` the chapter chips' row, `tools` the row of tools.
 */
export function fitTop(frame, chips, tools) {
  const f = frame;
  f.classList.remove('fit-chips', 'fit-compact', 'fit-tools', 'fit-wrap');
  const shown = (e) => [...e.children].filter((c) => c.offsetParent !== null);
  // a row that breaks onto a second line, or an item whose own words break (taller than the tallest single-line one may be)
  const broken = (e, tall) => {
    const k = shown(e);
    return k.length > 0 && (k.some((c) => c.offsetTop > k[0].offsetTop + 8) || k.some((c) => c.offsetHeight > tall));
  };
  // too many chapter names for one row: names only near the current chapter (the widest window round it that fits, up to
  // seven, the chapters ahead preferred), numbers for the rest; still too wide, the compact switch
  const cs = [...chips.querySelectorAll('.chip.chap:not(.refl)')], cur = cs.findIndex((c) => c.hasAttribute('aria-current'));
  cs.forEach((c) => c.classList.remove('near'));
  // up to 1180 px wide (a phone, a small window) the chapters are always the compact switch with its list
  if (matchMedia('(max-width: 1180px)').matches) f.classList.add('fit-compact');
  else if (broken(chips, 46)) f.classList.add('fit-chips');
  if (f.classList.contains('fit-chips')) {
    if (cur >= 0) {
      // k names in a row round the current one (one more ahead than behind when k is even), moved inward at either end
      for (let k = Math.min(7, cs.length); k >= 2; k--) {
        const a = Math.max(0, Math.min(cs.length - k, cur - Math.floor((k - 1) / 2)));
        cs.forEach((c, i) => c.classList.toggle('near', i >= a && i < a + k));
        if (!broken(chips, 46)) break;
        cs.forEach((c) => c.classList.remove('near'));
      }
    }
    if (broken(chips, 46)) f.classList.add('fit-compact');
  }
  // on a phone the tools are the menu's dropdown, one per row: nothing to fit there
  const menu = document.getElementById('t-menu');
  if (menu && menu.offsetParent !== null) return;
  if (broken(tools, 44)) f.classList.add('fit-tools');
  // a tool name broken into three lines or more (a long name in a narrow phone column), or a Japanese or Chinese name broken
  // at all (it breaks between any two characters): the tools go on two rows instead, each name on one line. English, with
  // two-line names at most, keeps its single row. Lines are counted from the text's line boxes (a button's height hides
  // them: its min-height holds two lines).
  const lines = (c) => { const r = document.createRange(); r.selectNodeContents(c); return new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size; };
  const cjk = /^(ja|zh)/.test(document.documentElement.lang);
  if (shown(tools).some((c) => c.classList.contains('link') && lines(c) >= (cjk ? 2 : 3))) f.classList.add('fit-wrap', 'fit-tools');
}
