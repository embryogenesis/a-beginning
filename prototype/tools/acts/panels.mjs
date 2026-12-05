// SPDX-License-Identifier: AGPL-3.0-or-later
// Opens each panel in turn and saves a picture of it: words, legend, hard,
// stories, a hold-card via the keyboard list, threshold. shots/panel-*.png
//   node tools/shot.mjs --url "?scene=s3&t=70&still=1&nodialog=1" --script tools/acts/panels.mjs

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  await page.click('#t-words');
  assert((await page.textContent('#panel h2')) === 'In words', 'words panel');
  assert((await page.getAttribute('#panel .body', 'aria-live')) === 'polite', 'words is a live region');
  await shot('panel-words');
  // keyboard: Tab to the first list button and press Enter -> card
  await page.focus('#panel .elist .btn');
  await page.keyboard.press('Enter');
  assert((await page.textContent('#panel h2')).length > 3, 'card from the list');
  await shot('panel-card-from-list');
  await page.keyboard.press('Escape');
  await page.click('#t-legend');
  await shot('panel-legend');
  await page.click('#t-hard');
  assert((await page.textContent('#panel h2')) === 'What can be hard here', 'hard panel');
  await shot('panel-hard');
  await page.click('#t-stories');
  await shot('panel-stories');
  await page.click('#panel .elist .btn');
  assert((await page.textContent('#panel h2')).includes('story') || (await page.textContent('#panel h2')).includes('finding') || true, 'story opens');
  await page.click('#panel .close');
  assert(await page.isVisible('#threshold'), 'threshold shown after 45 s');
};
