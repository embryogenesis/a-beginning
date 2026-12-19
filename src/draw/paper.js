// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The ground (warm paper with a faint grain) and the small warm palette.
// Colour belongs to the scene, never to the standing: a scene picks washes
// from PALETTE; the line manner of a standing (hand.js) never changes with it.

import { makeRng } from './rng.js';

export const PALETTE = {
  paper: '#f1e8d7',
  ink: '#2a2119',
  graphite: '#5b554e',
  rose: '#d79b8f',
  blush: '#e6b8b0',
  apricot: '#e8b789',
  ochre: '#d9b25f',
  cream: '#f3e2bd',
  clay: '#bf7f62',
  sage: '#a7ae87',
  mist: '#b9c7c2',
  dusk: '#9a98b3',
  plum: '#7d4f6b',
  brick: '#b24f38',
  // the ultramarine of the crayon hand: used only for what is not biology (a school's reading, the voices layer)
  layer: '#34559d',
};

let tile = null;
function grainTile() {
  if (tile) return tile;
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const r = makeRng(90210);
  g.fillStyle = '#fff';
  g.fillRect(0, 0, S, S);
  // fine speckle, dark and light
  for (let i = 0; i < 2600; i++) {
    const v = r() < 0.7 ? 60 + r() * 60 : 235;
    g.fillStyle = `rgba(${v},${v - 6},${v - 18},${0.035 + r() * 0.07})`;
    g.fillRect(r() * S, r() * S, 1 + r() * 1.3, 1 + r() * 1.3);
  }
  // a few short fibres
  g.lineWidth = 0.6;
  for (let i = 0; i < 70; i++) {
    const x = r() * S, y = r() * S, a = r() * 6.28, l = 6 + r() * 14;
    g.strokeStyle = `rgba(120,100,70,${0.05 + r() * 0.06})`;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + r() * 3, y + Math.sin(a) * l * 0.5 + r() * 3, x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  tile = c;
  return c;
}

// The ground depends only on the canvas size and the pixel ratio, so it is painted once and kept as a copy of the canvas's own
// pixels, then laid down 1:1 each frame (a copy, where the gradient fill costs 2.5 ms a frame in the headless raster:
// measured, DEVELOPMENT.md "Performance"). The copy is taken from the canvas, not painted into a canvas of its own: the gradient
// is dithered by the canvas that paints it, and only its own pixels come back identical.
let ground = null, groundKey = '';

function paintGround(ctx, w, h) {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.62);
  g.addColorStop(0, 'rgba(255,250,235,0.0)');
  g.addColorStop(1, 'rgba(150,120,80,0.16)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

/** Paper colour and a quiet vignette. Call with the transform of CSS px (scale = the pixel ratio), before anything else is drawn. */
export function drawGround(ctx, w, h) {
  const m = ctx.getTransform();
  const cv = ctx.canvas;
  if (m.b !== 0 || m.c !== 0 || m.a !== m.d || !cv || cv.width < 1) { paintGround(ctx, w, h); return; }
  const key = `${w}|${h}|${cv.width}|${cv.height}|${m.a}|${m.e}|${m.f}`;
  if (ground && groundKey === key) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(ground, 0, 0);
    ctx.restore();
    return;
  }
  paintGround(ctx, w, h);
  groundKey = key;
  if (!ground) ground = document.createElement('canvas');
  ground.width = cv.width; ground.height = cv.height;
  ground.getContext('2d').drawImage(cv, 0, 0);
}

// the grain's pattern object belongs to a context; made once for each
const patterns = new WeakMap();

/** The grain, laid over everything last so that washes sit in the paper. */
export function drawGrain(ctx, w, h) {
  let pat = patterns.get(ctx);
  if (!pat) { pat = ctx.createPattern(grainTile(), 'repeat'); patterns.set(ctx, pat); }
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
