// SPDX-License-Identifier: AGPL-3.0-or-later
// C7 second pass: a contact sheet of the picture area, one cell per day, written to shots/<NAME>.png.
// Env: DAYS="6.9,6.92" NAME=c7-p2-sheet-x COLS=4 CLIP="270,140,1010,405" (x,y,w,h on the page) SCALE=0.5 SETTLE=500
// Run: node tools/shot.mjs --url "?scene=c7&rung=1&still=1&nodialog=1" --script tools/acts/c7-p2-sheet.mjs --out shots/c7-p2-sheet-tmp.png
import { writeFileSync } from 'node:fs';
export default async (page) => {
  const days = (process.env.DAYS ?? '6.9,7').split(',').map(Number);
  const name = process.env.NAME ?? 'c7-p2-sheet';
  const cols = Number(process.env.COLS ?? 4), scale = Number(process.env.SCALE ?? 0.5), settle = Number(process.env.SETTLE ?? 450);
  const vp = page.viewportSize();
  const [cx, cy, cw, ch] = (process.env.CLIP ?? `270,140,${vp.width - 270},405`).split(',').map(Number);
  const imgs = [];
  for (const d of days) {
    await page.evaluate((d) => { const i = window.womb.S.inst; i.D = d; i.dragAt = i.life + 60; i.update(0, i.e); }, d);
    await page.waitForTimeout(settle);
    const b = await page.screenshot({ clip: { x: cx, y: cy, width: cw, height: ch } });
    imgs.push({ d, src: 'data:image/png;base64,' + b.toString('base64') });
  }
  const ctx2 = await page.context().browser().newContext(); const p2 = await ctx2.newPage();
  const w = Math.round(cw * scale), h = Math.round(ch * scale);
  await p2.setViewportSize({ width: w * cols + 4 * cols, height: Math.ceil(imgs.length / cols) * (h + 18) + 4 });
  await p2.setContent(`<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:4px 4px;font:12px sans-serif">${imgs.map((q) => `<div style="width:${w}px"><div style="color:#fff;height:14px">day ${q.d}</div><img width="${w}" height="${h}" src="${q.src}"></div>`).join('')}</body>`);
  await p2.waitForTimeout(300);
  writeFileSync(new URL('../../shots/' + name + '.png', import.meta.url), await p2.screenshot({ fullPage: true }));
  await ctx2.close();
};
