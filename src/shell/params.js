// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Address-bar state. Every scene state that can be checked by eye must be
// reachable from here:
//   ?scene=s3&t=20&clock=hours&rung=1&still=1&nodialog=1&seed=7&reduced=1&card=egg
// scene   scene id (s1..s7, hands). Without it the page opens at the arrival screen.
// t       run the scene deterministically, in fixed steps, to this many seconds
// clock   a clock id of the scene ("real", "hours", ...)
// rung    index or id of a rung
// still   1 = freeze after setup: nothing moves, nothing boils
// nodialog 1 = skip the dialog before the journey (and the arrival)
// seed    integer; the same seed and t give the same picture
// reduced 1 = behave as under prefers-reduced-motion
// card    an element id of the scene, or a factoid id: opens its card (card=voice: the voice on show)
// panel   words | legend | hard | stories | voices | note | centre: opens that panel (voices = "All voices here", note = what the voices are, centre = the centring meditation)
// layer   voices | none = the layer of voices on | off (without it: on on a wide screen, off on a phone; the viewer's switch writes it here, in both states)
// forces  1 | 0 = the layer of forces (arrows) on | off (without it: on; the viewer's switch writes it here, in both states)
// redraw  always = draw every animation frame (the default draws only when something changed: src/shell/draw.js)
// nomemo  1 = no pictures of labels kept (hand.memo = false): every label drawn glyph by glyph, to compare against the memo
// memo    1 = keep pictures of labels even in a frozen picture (still=1), to check the memo against direct drawing (tools/golden.mjs --memo)
// voice   a voice id (voice.12.3) or a number from 1: which voice of the scene shows first (with the layer of voices on)

export function readParams(search = location.search) {
  const q = new URLSearchParams(search);
  // a number that is finite (not '', ' ', 'Infinity' or 'NaN'): else the default
  const num = (k, d) => { const v = q.get(k)?.trim(); const n = v ? Number(v) : NaN; return Number.isFinite(n) ? n : d; };
  return {
    scene: q.get('scene'),
    t: Math.max(0, num('t', 0)),
    clock: q.get('clock'),
    rung: q.get('rung'),
    still: q.get('still') === '1',
    nodialog: q.get('nodialog') === '1',
    seed: Math.floor(num('seed', 1)),
    reduced: q.get('reduced') === '1',
    card: q.get('card'),
    panel: q.get('panel'),
    layer: q.get('layer') === 'voices' ? 'voices' : q.get('layer') === 'none' ? 'none' : null, // null = the screen's default
    forces: q.get('forces') === '1' ? true : q.get('forces') === '0' ? false : null, // null = the default (on)
    voice: q.get('voice'),
    nomemo: q.get('nomemo') === '1',
    memo: q.get('memo') === '1',
    redraw: q.get('redraw'), // 'always': draw every frame, whether or not anything changed (to compare against the on-demand drawing)
  };
}
