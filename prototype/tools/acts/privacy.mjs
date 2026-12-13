// SPDX-License-Identifier: AGPL-3.0-or-later
// Privacy probe: opens every chapter and the Reflection page, turns the layers on, and records every request the page
// makes, every cookie and every stored item. Fails if a request leaves the page's own origin, or anything is stored.
//   node tools/shot.mjs --url "?x=1" --script tools/acts/privacy.mjs --out shots/privacy-end.png
export default async (page) => {
  const origin = new URL(page.url()).origin;
  const seen = new Map(); const foreign = [];
  page.on('request', (r) => { const u = new URL(r.url()); const k = u.protocol === 'data:' || u.protocol === 'blob:' ? u.protocol : u.origin; seen.set(k, (seen.get(k) ?? 0) + 1); if (k !== origin) foreign.push(r.url().slice(0, 120)); });
  page.on('websocket', (w) => foreign.push('websocket ' + w.url()));
  const base = origin + '/';
  const paths = ['', ...'c0,s1,s2,s3,s4,s5,s6,s7,c6,c7,c8,c9,c10,c11,c12,c13'.split(',').map((s) => `?scene=${s}`), 'reflection/', '12-birth/', '?scene=c11&voices=1', '?scene=c9&forces=1'];
  for (const p of paths) {
    await page.goto(base + p);
    await page.waitForTimeout(700);
    for (const id of ['dlg-begin', 'begin']) { const b = await page.$('#' + id); if (b && await b.isVisible()) { await b.click(); await page.waitForTimeout(300); } }
    for (const b of await page.$$('button')) { try { if (await b.isVisible()) { const t = (await b.textContent()) ?? ''; if (/Voices|Forces|Another voice|About|Sources|More/i.test(t)) { await b.click({ timeout: 500 }); await page.waitForTimeout(150); } } } catch { /* covered or gone */ } }
    // the About box (matched by /About/ above) may be open: close it; its two links to the association's site are never followed
    if (await page.isVisible('#about')) await page.click('#about-close');
    await page.waitForTimeout(500);
  }
  const cookies = await page.context().cookies();
  await page.goto(base); await page.waitForTimeout(800);
  const store = await page.evaluate(async () => {
    const safe = async (f) => { try { return await f(); } catch (e) { return 'n/a'; } };
    return { cookie: document.cookie, local: await safe(() => localStorage.length), session: await safe(() => sessionStorage.length),
      dbs: await safe(async () => (await indexedDB.databases()).length), caches: await safe(async () => (await caches.keys()).length),
      sw: await safe(async () => (await navigator.serviceWorker.getRegistrations()).length) };
  });
  console.log('requests by origin:', JSON.stringify([...seen]));
  console.log('cookies:', cookies.length, 'stored:', JSON.stringify(store));
  if (foreign.length) { console.log('FOREIGN', foreign.slice(0, 10)); throw new Error('a request left the origin'); }
  if (cookies.length || store.cookie || store.local || store.session || [store.dbs, store.caches, store.sw].some((v) => v !== 'n/a' && v)) throw new Error('something was stored');
  console.log('privacy: ok');
};
