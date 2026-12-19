// SPDX-License-Identifier: AGPL-3.0-or-later
//
// OWNER: dev sheet, no scene (importers: index.js)
// ?scene=hands - a developer's test sheet, not part of the journey. The same
// blob and the same stroke in all seven hands, side by side, with labels, so
// that the hands can be compared at a glance.

import { PALETTE } from '../draw/paper.js';
import { STANDINGS, STANDING_INFO } from '../draw/hand.js';

const SHORT = {
  woman: 'woman — measured in women',
  dish: 'dish — measured in a dish',
  animal: 'animal — seen in animals',
  specimen: 'specimen — preserved specimens',
  invented: 'invented — made up',
  unseen: 'unseen — nobody has seen it',
  lineage: 'lineage — a school\'s reading',
};

export default {
  id: 'hands',
  title: 'The seven hands',
  blurb: 'Developer test sheet',
  built: true,
  dev: true,
  clocks: [{ id: 'real', label: 'As it happens', rate: 1, sentence: 'Nothing moves.' }],
  defaultClock: 'real',
  rungs: [{ id: 'sheet', label: 'The sheet', x: 0, y: 0, span: 1000, spanUm: null }],
  defaultRung: 0,
  factoids: [],
  hard: [],
  invented: ['the whole sheet is a test'],
  create() {
    return {
      update() {},
      draw(g, env) {
        const h = env.hand;
        const colW = 400, rowH = 330;
        STANDINGS.forEach((st, i) => {
          const col = i % 4, row = Math.floor(i / 4);
          const x0 = (col - 1.5) * colW, y0 = (row - 0.5) * rowH * 1.3;
          const blob = h.blobPoints(x0, y0 - 40, 125, 92, { key: 'tb', irregular: 0.12, n: 12 });
          h.contour(blob, { key: 'b' + st, standing: st, wash: PALETTE.apricot, washAlpha: 0.28, scale: env.view.scale, tag: true });
          const wave = [];
          for (let k = 0; k <= 10; k++) wave.push([x0 - 120 + k * 24, y0 + 110 + Math.sin(k * 0.9) * 22]);
          h.stroke(wave, { key: 's' + st, standing: st, tag: false });
          h.label(SHORT[st], x0, y0 + 168, { size: 14, align: 'center', key: 'l' + st });
          h.label(STANDING_INFO[st].manner, x0, y0 + 188, { size: 11, align: 'center', key: 'm' + st, color: '#7d756a' });
        });
      },
      elements() { return []; },
      describe() { return 'A test sheet: one blob and one wavy stroke drawn in each of the seven hands, with their names beneath.'; },
      done() { return false; },
    };
  },
};
