// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the child alone, large, on a plain sheet, in the poses of the keys (for drawing it right). POSES="flex,turn,body,fold;..." (rad, deg for turns),
// the canal here is a straight line down. Writes shots/c12-child-<n>.png.
export default async (page, shot) => {
  await page.waitForTimeout(300);
  const poses = (process.env.POSES || '0.85,45,45,1;0.85,0,0,1;0,0,0,1;-1.1,0,0,0.8;0.12,45,60,0.55').split(';');
  for (let n = 0; n < poses.length; n++) {
    const [fl, th, bt, fo] = poses[n].split(',').map(Number);
    await page.evaluate(async ([fl, th, bt, fo]) => {
      const { createHand } = await import('./src/draw/hand.js');
      const { childGeom, drawChild } = await import('./src/scenes/figures-birth.js');
      let cv = document.getElementById('c12child');
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'c12child'; cv.width = 640; cv.height = 900; cv.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;width:640px;height:900px;background:#f1e8d7'; document.body.appendChild(cv); }
      const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#f1e8d7'; ctx.fillRect(0, 0, 640, 900);
      const S = 2.1; ctx.setTransform(-S, 0, 0, S, 330, 40);
      const hand = createHand(ctx, () => ({ seed: 7, boil: 0, scale: S }));
      const pt = (r) => [0, 60 + r * 0.9 * 0 + 0 + r * 1.0]; // canal straight down; bow toward the back
      const bow = (r) => (r <= 118 ? 0 : -34 * Math.sin(Math.PI * Math.min(1, (r - 118) / 228)));
      const P = (r) => [bow(r), 30 + (r <= 118 ? r : 118 + (r - 118) * 0.84)];
      const B = childGeom({ pt: P, flex: fl, turn: (th * Math.PI) / 180, body: (bt * Math.PI) / 180, fold: fo, mold: 0 });
      drawChild({ hand }, B, { key: 'k' });
    }, [fl, th, bt, fo]);
    await page.waitForTimeout(150);
    await shot('c12-child-' + n);
  }
};
