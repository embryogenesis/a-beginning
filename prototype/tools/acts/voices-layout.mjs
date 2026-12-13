// SPDX-License-Identifier: AGPL-3.0-or-later
// Layout of c6, c7, c10, s1 with the layer of voices on: walks a scene's own time in steps, at the chosen rungs, saves pictures and
// prints whether the voices column (env.regions.voices) is clear of what the scene reports (nothing automatic about the labels:
// LOOK at the pictures). Pictures are cut to the left part of the window (the column and 200 px beyond) unless FULL=1.
//   VL_SCENE=c6 VL_RUNGS=0,1 VL_STEPS=8 [VL_LAYER=none|voices] [FULL=1] [VL_TAG=a] [VL_EXTRA='{"bodyT":42}']
//   node tools/shot.mjs --url "?x=1" --size 1280x800 --script tools/acts/voices-layout.mjs --out shots/vl-end.png
const SPEC = {
  c6: { rungs: 4, key: 'T', from: 20, to: 120, extra: {} },
  c7: { rungs: 4, key: 'D', from: 5, to: 13, extra: {} },
  c10: { rungs: 4, key: 'D', from: 28, to: 58, extra: {} },
  s1: { rungs: 2, key: 'T', from: 0, to: 3600, extra: { bodyT: 50 } },
};
export default async (page, shot) => {
  const scene = process.env.VL_SCENE ?? 'c6';
  const sp = SPEC[scene];
  const rungs = (process.env.VL_RUNGS ?? [...Array(sp.rungs).keys()].join(',')).split(',').map(Number);
  const steps = Number(process.env.VL_STEPS ?? 8);
  const layer = process.env.VL_LAYER ?? '';
  const tag = process.env.VL_TAG ?? '';
  const extra = { ...sp.extra, ...JSON.parse(process.env.VL_EXTRA ?? '{}') }; // e.g. VL_EXTRA='{"bodyT":42}'
  const vp = page.viewportSize();
  for (const r of rungs) {
    await page.goto(`http://womb.local/index.html?scene=${scene}&rung=${r}&still=1&nodialog=1${layer ? '&layer=' + layer : ''}`, { waitUntil: 'load' });
    await page.waitForTimeout(500);
    for (let i = 0; i < steps; i++) {
      const v = sp.from + ((sp.to - sp.from) * i) / Math.max(1, steps - 1);
      const info = await page.evaluate(({ key, v, extra }) => {
        const w = window.womb, inst = w.S.inst;
        const s = { ...inst.state(), ...extra, [key]: v };
        inst.restore(s, w.env);
        inst.update(0, w.env);
        const vr = w.env.regions.voices;
        return { vr: vr ? [Math.round(vr.x0), Math.round(vr.x1)] : null, free: [Math.round(w.env.free.x0), Math.round(w.env.free.x1)] };
      }, { key: sp.key, v, extra });
      await page.waitForTimeout(450);
      const clip = process.env.FULL || !info.vr ? undefined : { x: 0, y: 0, width: Math.min(vp.width, info.vr[1] + 220), height: vp.height };
      const name = `vl-${scene}${tag}-${vp.width}-r${r}-s${i}`;
      await page.screenshot({ path: new URL(`../../shots/${name}.png`, import.meta.url).pathname, clip });
      console.log(`${name} ${sp.key}=${v.toFixed(1)} voices=${JSON.stringify(info.vr)} free=${JSON.stringify(info.free)}`);
    }
  }
};
