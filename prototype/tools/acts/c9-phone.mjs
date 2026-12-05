// SPDX-License-Identifier: AGPL-3.0-or-later
// Chapter 9 on a phone (run with --size 390x844): three days, and the end with "Go on".
export default async (page, shot) => {
  const set = async (d) => { await page.evaluate((x) => window.womb.S.inst.setDay(x), d); await page.waitForTimeout(250); };
  await set(26); await shot('c9-ph-d26');
  await set(36); await shot('c9-ph-d36');
  await set(49); await page.waitForTimeout(500); await shot('c9-ph-d49');
};
