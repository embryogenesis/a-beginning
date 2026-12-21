// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Entry point: no logic here. The language comes first (src/i18n/i18n.js): its catalog is loaded and the data put into
// it before any module of the app is evaluated, so every word is in the viewer's language from the start. See
// src/shell/app.js.

import { detectLang, loadLang } from './i18n/i18n.js';
import { localizeData } from './i18n/data.js';

await loadLang(detectLang().code);
await localizeData();
const { start } = await import('./shell/app.js');
await start();
