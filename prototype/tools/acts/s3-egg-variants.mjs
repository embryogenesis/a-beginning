// SPDX-License-Identifier: AGPL-3.0-or-later
// Test sheet for src/scenes/figures-egg.js: four eggs with the later moments' parameters, drawn on top of s3 at its egg rung
// (unit 0.5 so that four fit). Use with:  node tools/shot.mjs --url "?scene=s3&rung=2&t=5&still=1&nodialog=1" --script tools/acts/s3-egg-variants.mjs --out shots/s3-egg-variants.png
export default async (page) => {
  await page.evaluate(async () => {
    const m = await import('/src/scenes/figures-egg.js');
    const inst = window.womb.S.inst;
    const orig = inst.draw;
    const [fx, fy] = (() => { const p = inst.focus(); return [p.x, p.y]; })();
    inst.draw = function (g, e) {
      orig.call(this, g, e);
      const h = e.hand;
      g.save();
      g.fillStyle = '#f1e8d7'; g.globalAlpha = 0.97;
      g.fillRect(fx - 400, fy - 260, 800, 520);
      g.restore();
      const U = 0.5, dx = 128, dy = 112;
      const base = { unit: U, life: 3, loosen: 0 };
      m.drawEgg(e, { ...base, x: fx - dx, y: fy - dy, key: 'v1', pb2: 1, spindle: 0.3, granules: 1, release: 0.55, releaseFrom: -1.45, corona: 1, processes: 0.3 });
      m.drawEgg(e, { ...base, x: fx + dx, y: fy - dy, key: 'v2', standing: 'unseen', corona: 0.7 });
      m.drawEgg(e, { ...base, x: fx - dx, y: fy + dy, key: 'v3', pb2: 1, spindle: 0.95, granules: 1, release: 1, zonaChange: 1, organelles: 1, corona: 0.5, loosen: 0.5, pn: { f: { x: -20, y: -8, r: 11 }, m: { x: 12, y: 4, r: 13 }, nucleoli: 1, align: 1 } });
      m.drawEgg(e, { ...base, x: fx + dx, y: fy + dy, key: 'v4', pb2: 1, spindle: 0.62, corona: 0.3, loosen: 1, processes: 0, microvilli: true });
    };
    window.__v = true;
  });
  await page.waitForTimeout(600);
};
