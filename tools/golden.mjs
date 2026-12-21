// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Regression pictures: every scene, at three rungs, frozen at a fixed moment and seed, on a wide screen and a phone,
// in English and German, written to a directory; a second run with --compare lists every picture that differs from
// the first. A refactor that is meant to change nothing must leave every picture the same, byte for byte.
//   node tools/golden.mjs --out /tmp/golden-before
//   node tools/golden.mjs --out /tmp/golden-after --compare /tmp/golden-before
// --only c6,c12   only these scenes      --perf   also time 3 s of free running per scene (frames, longest frame, script and task time per frame)
// --memo  instead of pictures, check the label memo (src/draw/hand.js), which frozen pictures never use: each scene and rung
//         is drawn with the memo on (?memo=1) until its labels come from kept pictures, then with it off, and the two canvases
//         are compared. A kept picture may differ from a direct label at glyph edges by a few levels; a label drawn wrong
//         (lighter, moved, another size) differs on many pixels by much more. Fails when more than MEMO_BAD pixels differ by
//         more than MEMO_LEVELS levels in any picture.
// Exit code 1 if a page threw or logged an error, or (with --compare) any picture differs.
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ROOT as root, ORIGIN as origin, SCENE_IDS, attachSite, collectErrors, launch, parseArgs, ready } from './lib/site.mjs';

const args = parseArgs(process.argv.slice(2), { flags: ['perf', 'memo'] });
const arg = (k) => args[k] ?? null;
const outDir = resolve(arg('out') ?? join(root, 'shots/golden'));
const against = arg('compare') ? resolve(arg('compare')) : null;
const only = arg('only') ? String(arg('only')).split(',') : null;
const perf = 'perf' in args;
const memo = 'memo' in args;
const MEMO_LEVELS = 8, MEMO_BAD = 100;

const SCENES = SCENE_IDS.filter((s) => !only || only.includes(s));
const CONFIGS = [
  { name: 'en-wide', lang: 'en', w: 1280, h: 800 },
  { name: 'en-phone', lang: 'en', w: 390, h: 844 },
  { name: 'de-wide', lang: 'de', w: 1280, h: 800 },
];
const RUNGS = [0, 1, 2];

const browser = await launch();
await mkdir(outDir, { recursive: true });

const errors = [], differ = [], timing = [], memoRows = [];
// frames for the shell to settle (it draws 8 frames after a change), read the main canvas
const settle = (page) => page.evaluate(() => new Promise((done) => { let n = 0; const f = () => (++n < 20 ? requestAnimationFrame(f) : done()); requestAnimationFrame(f); }));
async function memoCheck(page, c, s, r) {
  await page.goto(`${origin}/index.html?lang=${c.lang}&scene=${s}&rung=${r}&t=12&seed=1&still=1&nodialog=1&memo=1`, { waitUntil: 'load' }); await ready(page);
  await page.evaluate(() => document.fonts.ready);
  await settle(page);
  // a change marks the frame dirty: the second round of frames draws every label seen in the first from its picture
  await page.evaluate(() => window.dispatchEvent(new Event('pointercancel')));
  await settle(page);
  return page.evaluate(async ({ levels }) => {
    const cv = document.querySelector('canvas'), g = cv.getContext('2d');
    const a = g.getImageData(0, 0, cv.width, cv.height).data;
    const used = window.womb.env.hand.memoStats()?.fromPictures ?? 0; // labels of the last frame drawn from a picture
    window.womb.env.hand.memo = false;
    window.dispatchEvent(new Event('pointercancel'));
    await new Promise((done) => { let n = 0; const f = () => (++n < 20 ? requestAnimationFrame(f) : done()); requestAnimationFrame(f); });
    const b = g.getImageData(0, 0, cv.width, cv.height).data;
    let differ = 0, bad = 0, worst = 0;
    for (let i = 0; i < a.length; i += 4) {
      const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
      if (d) { differ++; if (d > levels) bad++; if (d > worst) worst = d; }
    }
    return { differ, bad, worst, used };
  }, { levels: MEMO_LEVELS });
}
for (const c of CONFIGS) {
  const page = await browser.newPage({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: 1 });
  collectErrors(page, errors);
  await attachSite(page, { site: root, origin, errors });
  for (const s of SCENES) {
    if (memo) {
      for (const r of RUNGS) memoRows.push({ name: `${c.name}-${s}-r${r}`, ...(await memoCheck(page, c, s, r)) });
      continue;
    }
    for (const r of RUNGS) {
      const name = `${c.name}-${s}-r${r}.png`;
      await page.goto(`${origin}/index.html?lang=${c.lang}&scene=${s}&rung=${r}&t=12&seed=1&still=1&nodialog=1`, { waitUntil: 'load' }); await ready(page);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      const png = await page.screenshot();
      await writeFile(join(outDir, name), png);
      if (against) {
        const prev = join(against, name);
        if (!existsSync(prev)) differ.push(name + ' (no picture to compare)');
        else if (!readFileSync(prev).equals(png)) differ.push(name);
      }
    }
    if (perf && c.name === 'en-wide') {
      await page.goto(`${origin}/index.html?lang=en&scene=${s}&seed=1&nodialog=1`, { waitUntil: 'load' }); await ready(page);
      await page.waitForTimeout(500);
      const cdp = await page.context().newCDPSession(page); await cdp.send('Performance.enable');
      const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
      const m0 = await m();
      const t = await page.evaluate(() => new Promise((done) => {
        const gaps = []; let last = performance.now(); const end = last + 3000;
        const tick = (now) => { gaps.push(now - last); last = now; if (now < end) requestAnimationFrame(tick); else done({ frames: gaps.length, worst: Math.max(...gaps), heap: performance.memory ? performance.memory.usedJSHeapSize : 0 }); };
        requestAnimationFrame(tick);
      }));
      const m1 = await m();
      // main-thread time spent in script, and in layout and paint, per frame (ms): what a slower machine would feel
      t.script = ((m1.ScriptDuration - m0.ScriptDuration) * 1000) / t.frames;
      t.task = ((m1.TaskDuration - m0.TaskDuration) * 1000) / t.frames;
      t.heap = m1.JSHeapUsedSize;
      await cdp.detach();
      timing.push({ scene: s, ...t });
    }
  }
  await page.close();
}
await browser.close();
if (memo) {
  console.log(`picture              from pictures  pixels differing  over ${MEMO_LEVELS} levels  worst`);
  for (const m of memoRows) {
    const flag = m.bad > MEMO_BAD ? '  BAD' : '';
    if (m.differ || !m.used) console.log(`${m.name.padEnd(20)} ${String(m.used).padStart(13)} ${String(m.differ).padStart(16)} ${String(m.bad).padStart(15)} ${String(m.worst).padStart(6)}${flag}`);
    if (flag) differ.push(m.name + ' (label memo)');
  }
  console.log(`${memoRows.length} memo checks, ${memoRows.filter((m) => m.differ).length} with any difference, ${memoRows.filter((m) => !m.used).length} without a label from a picture`);
}
if (perf) {
  console.log('scene  frames/3s  worst ms  script ms/frame  task ms/frame  heap MB');
  for (const t of timing) console.log(`${t.scene.padEnd(6)} ${String(t.frames).padStart(9)} ${t.worst.toFixed(0).padStart(9)} ${t.script.toFixed(2).padStart(16)} ${t.task.toFixed(2).padStart(14)} ${(t.heap / 1e6).toFixed(1).padStart(8)}`);
  await writeFile(join(outDir, 'perf.json'), JSON.stringify(timing, null, 1));
}
if (!memo) console.log(`${SCENES.length * RUNGS.length * CONFIGS.length} pictures in ${outDir}`);
if (memo && differ.length) console.log(`LABEL MEMO WRONG (${differ.length}):\n  ` + differ.join('\n  '));
if (against) console.log(differ.length ? `DIFFER (${differ.length}):\n  ` + differ.join('\n  ') : 'all pictures the same');
if (errors.length) console.error([...new Set(errors)].join('\n'));
process.exit(errors.length || differ.length ? 1 : 0);
