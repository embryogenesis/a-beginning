// SPDX-License-Identifier: AGPL-3.0-or-later
// C7 second pass: from the far rung, click "Go closer" three times (and "Step back" once), a picture of the picture area during and after each
// move, as a contact sheet shots/<NAME>.png. Env: DAYS="6,9" (one sheet per day) NAME=c7-p2-zoom COLS=4 SCALE=0.45
// Run: node tools/shot.mjs --url "?scene=c7&rung=0&still=1&nodialog=1" --script tools/acts/c7-p2-zoom.mjs --out shots/c7-p2-tmp.png
import { writeFileSync } from 'node:fs';
export default async (page) => {
  const days = (process.env.DAYS ?? '6').split(',').map(Number);
  const name = process.env.NAME ?? 'c7-p2-zoom', cols = Number(process.env.COLS ?? 4), scale = Number(process.env.SCALE ?? 0.45);
  const vp = page.viewportSize();
  const clip = { x: 270, y: 140, width: vp.width - 270, height: 405 };
  for (const d of days) {
    await page.evaluate((d) => { const w = window.womb, i = w.S.inst; i.D = d; i.dragAt = i.life + 600; w.view.set(w.S.scene, 0, i, true); }, d);
    await page.waitForTimeout(600);
    const imgs = [];
    const snap = async (t) => { imgs.push({ t, src: 'data:image/png;base64,' + (await page.screenshot({ clip })).toString('base64') }); };
    await snap('rung 0');
    for (const b of ['Go closer', 'Go closer', 'Go closer', 'Step back']) {
      await page.getByRole('button', { name: b }).click();
      await page.waitForTimeout(250); await snap(b + ' +0.25s');
      await page.waitForTimeout(1600); await snap(b + ' settled');
    }
    const ctx2 = await page.context().browser().newContext(); const p2 = await ctx2.newPage();
    const w = Math.round(clip.width * scale), h = Math.round(clip.height * scale);
    await p2.setViewportSize({ width: (w + 4) * cols, height: Math.ceil(imgs.length / cols) * (h + 18) + 4 });
    await p2.setContent(`<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:4px;font:12px sans-serif">${imgs.map((q) => `<div style="width:${w}px"><div style="color:#fff;height:14px">day ${d}: ${q.t}</div><img width="${w}" height="${h}" src="${q.src}"></div>`).join('')}</body>`);
    await p2.waitForTimeout(300);
    writeFileSync(new URL('../../shots/' + name + '-' + String(d).replace('.', '_') + '.png', import.meta.url), await p2.screenshot({ fullPage: true }));
    await ctx2.close();
  }
};
