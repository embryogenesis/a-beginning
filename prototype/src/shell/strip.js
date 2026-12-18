// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The time strip: a line with labelled ticks and a mark that can be dragged
// (or moved with the arrow keys). First made for S7's hours of the first day;
// shared so that days 1-5, weeks 9-38 or the hours of labour can use it.
// A scene calls it from draw():
//
//   env.strip({ from: 0, to: 28.9, value: this.T,
//               ticks: [{ at: 3.4, label: 'second polar body', up: true }, ...],
//               unitLabel: 'hours after the injection, in a dish',
//               standing: 'dish', onChange: (v, phase) => {...} })
//
// The shell draws it in screen pixels (so it never zooms with the scene),
// takes drags that start on it (before they reach the scene's onDrag) and
// keeps one invisible slider element over it for the keyboard and for
// screen readers (arrow keys, Home, End, PageUp, PageDown).

import { tr, fmtNum } from '../i18n/i18n.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/**
 * Where the strip lies, in CSS px: spec.x0/x1/y if given, else in the shell's strip row (regions.strip: the row the
 * shell keeps for a scene's time strip, under the picture and above the band and the controls).
 */
export function layoutStrip(spec, free, regions) {
  const row = regions && regions.strip;
  const x0 = spec.x0 ?? (row ? row.x0 : free.x0) + 28;
  const x1 = spec.x1 ?? (row ? row.x1 : free.x1) - 28;
  const y = spec.y ?? (row ? row.line : free.y1 - 64);
  const max = spec.max ?? spec.to;
  return { x0, x1, y, max };
}

/** value -> screen x; x -> value (clamped to from..max). */
export const stripX = (spec, L, v) => L.x0 + ((L.x1 - L.x0) * (v - spec.from)) / (spec.to - spec.from);
export const stripValue = (spec, L, x) => clamp(spec.from + ((x - L.x0) / (L.x1 - L.x0)) * (spec.to - spec.from), spec.from, L.max);

/** Draw it. `h` is the hand (in screen mode: scale 1, CSS px). */
export function drawStrip(h, spec, L, PALETTE) {
  const A = spec.alpha ?? 1;
  if (A <= 0.01) return;
  const st = spec.standing ?? 'dish';
  const key = spec.key ?? 'strip';
  const until = spec.until ?? spec.to;
  const X = (v) => stripX(spec, L, v);
  const P = (x, y) => [x, y];
  // the whole span, faint; the part that has passed, firm
  const base = [0, 0.5, 1].map((u) => P(X(spec.from) + (X(until) - X(spec.from)) * u, L.y));
  h.stroke(base, { key: key + '.line', standing: st, alpha: 0.55 * A, weight: 0.8, tag: false, smooth: false });
  const nowX = X(clamp(spec.value, spec.from, until));
  if (nowX - X(spec.from) > 3) {
    const passed = [0, 0.5, 1].map((u) => P(X(spec.from) + (nowX - X(spec.from)) * u, L.y));
    h.stroke(passed, { key: key + '.pass', standing: st, alpha: A, weight: 1.5, tag: false, smooth: false });
  }
  for (const t of spec.ticks ?? []) {
    const x = X(t.at);
    h.stroke([P(x, L.y - 5), P(x, L.y + 5)], { key: key + '.tick' + t.at, standing: st, alpha: 0.7 * A, weight: 0.8, tag: false, smooth: false });
    if (t.label) h.label(t.label, x, t.up ? L.y - 11 : L.y + 20, { key: key + '.cl' + t.at, size: 11, align: 'center', alpha: 0.75 * A });
  }
  h.blob(nowX, L.y, 5, 5, { key: key + '.now', standing: st, wash: PALETTE.apricot, washAlpha: 0.7, alpha: A, tag: false, n: 8 });
  // spec.readoutLines (optional): the readout broken into lines by the scene, the last where the one line stands, the others above it
  // (the scene keeps the room for them); the slider's words stay spec.readout
  const read = spec.readoutLines ?? [stripReadout(spec)];
  read.forEach((t, i) => { if (t) h.label(t, L.x0, L.y - 32 - (read.length - 1 - i) * 14, { key: key + '.read' + (i ? '.' + i : ''), size: 12, alpha: 0.85 * A }); });
}

/** The words that say where the mark is: spec.readout, else "<unitLabel>: <value>". */
export function stripReadout(spec) {
  if (spec.readout) return spec.readout;
  if (!spec.unitLabel) return '';
  const v = spec.value;
  return tr('{unit}: {value}', { unit: spec.unitLabel, value: fmtNum(Math.abs(v - Math.round(v)) < 0.05 ? Math.round(v) : Number(v.toFixed(1))) });
}
