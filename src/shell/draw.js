// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The shell's picture: the ground, the scene, the layer of forces, the scale bar, the band line, the voices' margin and
// statement, the tap rings and the grain, in that order, once per frame that needs one.
//
// A frame is drawn only when something in it can have changed (due()): the scene runs, the camera or the free area
// glides, a voice fades, a tap ring or the scale bar fades, or the shell was told (markDirty) that state changed by hand,
// by the address, by a layout (a resize, a language, a panel) or by an input. Everything else would paint the same picture
// again (every scene's draw is a function of its state; measured: DEVELOPMENT.md, "Performance"). `?redraw=always` draws every frame.

import { drawForces, drawForcesLegend } from '../draw/forces.js';
import { drawTapRing, drawHoldRing, drawStroke, drawLabel } from '../draw/hand.js';
import { drawGround, drawGrain, PALETTE } from '../draw/paper.js';
import { rngFor } from '../draw/rng.js';
import { FORCES_UI } from './text.js';
import { drawBand } from './meta.js';
import { tr, fmtNum } from '../i18n/i18n.js';

/** A length on the scale bar: 1, 2 or 5 times a power of ten. */
function niceLength(um) {
  const e = Math.pow(10, Math.floor(Math.log10(um)));
  const m = um / e;
  return (m >= 5 ? 5 : m >= 2 ? 2 : 1) * e;
}

/**
 * `ctx` the canvas context, `env` the scene's env (width, height, dpr, view, free, regions, hand, seed), `S` the shell state
 * (inst, mode, strip, fItems, taps, layer, v, vFadeCss), `forcesNow()` the arrows to draw, `syncStripKey()` the keyboard
 * handle of the strip, `onVoiceFade(css)` the margin's opacity for the CSS, `reduced`, `always` (?redraw=always).
 * Returns {render, due, markDirty, resetBar}.
 */
export function createRenderer({ ctx, env, S, forcesNow, syncStripKey, onVoiceFade, reduced, always = false }) {
  let barAlpha = 0;
  let dirty = 8; // frames still to draw after the last change (by hand, or a frame of something moving): a memo of pictures a scene keeps (c10's labels: drawn directly the first time, as a picture from the second) must have settled, or the resting picture would differ from the one an every-frame drawing ends on
  const seen = new Float64Array(14); // camera and free area as last drawn
  let seenFade = -1;
  let seenOn = false;

  /** Something changed that no per-frame check below can see (state set by hand, by the address, a layout, an input). */
  const markDirty = () => { dirty = 8; };
  /** The scale bar is re-decided at the next draw, not faded by the number of frames (after a seek or a still). */
  const resetBar = () => { barAlpha = -1; markDirty(); };

  /** Run `fn` with the context in CSS pixels (no view transform). */
  function inScreen(fn) {
    ctx.save();
    ctx.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
    try { fn(); } finally { ctx.restore(); }
  }

  const barTarget = () => (S.mode === 'scene' && env.view.spanUm && env.view.settled ? 1 : 0);

  /** Does the next frame differ from the last one drawn? `running`: the scene's clock advances. */
  function due(running) {
    if (always) return true;
    if (dirty > 0) return true;
    // something moves on its own (the clock, a glide, a fade): the frames after the last such one are drawn too (see `dirty`)
    if (running || S.taps.length || S.holdAt || S.v.fade !== seenFade || (S.layer && S.v.fade < 1) || (S.inst && (barAlpha < 0 || barAlpha !== barTarget())) || viewMoved()) { dirty = 8; return true; }
    return false;
  }
  function viewMoved() {
    const v = env.view, f = env.free;
    return seen[0] !== v.x || seen[1] !== v.y || seen[2] !== v.scale || seen[3] !== v.cx || seen[4] !== v.cy || seen[5] !== v.span
      || seen[6] !== f.x0 || seen[7] !== f.y0 || seen[8] !== f.x1 || seen[9] !== f.y1 || seen[10] !== env.width || seen[11] !== env.height || seen[12] !== env.dpr
      || seenOn !== !!S.inst;
  }

  function drawScaleBar() {
    const v = env.view;
    const have = barTarget() === 1;
    if (barAlpha < 0) barAlpha = have ? 1 : 0; // after a seek or a still: no fade to depend on the frame count
    barAlpha += ((have ? 1 : 0) - barAlpha) * (reduced || env.still ? 1 : 0.2);
    if (Math.abs((have ? 1 : 0) - barAlpha) < 0.002) barAlpha = have ? 1 : 0; // arrived (a frame that is not drawn must not leave it short of its end)
    if (barAlpha < 0.02 || !v.spanUm) return;
    const pxPerUm = (v.scale * v.span) / v.spanUm;
    const um = niceLength((Math.min(env.width, env.height) * 0.2) / pxPerUm);
    const len = um * pxPerUm;
    const x0 = env.free.x0 + 22, y = env.free.y1 - 14;
    const r = rngFor(env.seed, 'bar');
    inScreen(() => {
      ctx.globalAlpha = barAlpha;
      // a measured size: firm ink
      drawStroke(ctx, r, [[x0, y], [x0 + len, y]], { standing: 'dish', scale: 1, tag: false, alpha: barAlpha });
      drawStroke(ctx, r, [[x0, y - 6], [x0, y + 6]], { standing: 'dish', scale: 1, tag: false, smooth: false, alpha: barAlpha });
      drawStroke(ctx, r, [[x0 + len, y - 6], [x0 + len, y + 6]], { standing: 'dish', scale: 1, tag: false, smooth: false, alpha: barAlpha });
      const label = um >= 1000 ? tr('{n} mm', { n: fmtNum(um / 1000) }) : tr('{n} µm', { n: fmtNum(um) });
      drawLabel(ctx, r, label, x0, y - 12, { scale: 1, size: 13, alpha: barAlpha });
    });
  }

  function drawTaps(now) {
    S.taps = S.taps.filter((t) => now - t.born < 1500);
    inScreen(() => { for (const t of S.taps) drawTapRing(ctx, rngFor(env.seed, 'ring', Math.floor(t.born)), t.x, t.y, (now - t.born) / 1500); });
    // a hold on something that answers it: the ring closes as the hold nears its end (shown after 120 ms, so a tap draws none)
    const h = S.holdAt;
    if (h && now - h.born > 120) inScreen(() => drawHoldRing(ctx, rngFor(env.seed, 'hold', Math.floor(h.born)), h.x, h.y, Math.min(1, (now - h.born) / h.ms)));
  }

  /** The voices' margin's own edge (a crayon stroke) and the statement in crayon handwriting. */
  function drawVoices() {
    const R = env.regions.voices;
    if (!S.layer || S.mode !== 'scene' || !R) return;
    inScreen(() => {
      const edge = R.mode === 'col' ? [[R.x1 + 9, R.y0 + 4], [R.x1 + 9, (R.y0 + R.y1) / 2], [R.x1 + 9, R.y1 - 4]] : [[R.x0 + 6, R.y0 - 4], [(R.x0 + R.x1) / 2, R.y0 - 4], [R.x1 - 6, R.y0 - 4]];
      drawStroke(ctx, rngFor(env.seed, 'voice-edge'), edge, { standing: 'lineage', scale: 1, tag: false, crayon: PALETTE.layer, alpha: 0.42, weight: 0.6, smooth: false });
      const g = S.v.geom, v = S.v.list[S.v.i] ?? null;
      if (g && v) {
        // the statement itself is text on the page (#voice-text, app.js placeVoices); the picture draws only the sign under it
        ctx.globalAlpha = S.v.fade * S.v.fade;
        if (v.invented) {
          // the "invented" hand (dotted pencil) under the statement: the picture's own sign for what we made up
          const yy = g.y + g.h - 1;
          drawStroke(ctx, rngFor(env.seed, 'voice-invented', v.id), [[g.x + 2, yy], [g.x + g.w / 2, yy + 1], [g.x + g.w - 2, yy]], { standing: 'invented', scale: 1, tag: false, alpha: S.v.fade * S.v.fade, weight: 0.9 });
        }
      }
    });
    const fade = String(Math.round(S.v.fade * 100) / 100);
    if (S.vFadeCss !== fade) { S.vFadeCss = fade; onVoiceFade(fade); }
  }

  /** The transform of the scene's world onto the canvas, for the camera in env.view. */
  function worldTransform() {
    const v = env.view, dpr = env.dpr;
    ctx.setTransform(dpr * v.scale, 0, 0, dpr * v.scale, dpr * (v.cx - v.x * v.scale), dpr * (v.cy - v.y * v.scale));
  }

  function render(now) {
    const dpr = env.dpr, W = env.width, H = env.height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGround(ctx, W, H);
    if (S.inst) {
      ctx.save();
      worldTransform();
      env.hand.begin();
      S.strip = null;
      try { S.inst.draw(ctx, env); } catch (err) { console.error(err); }
      env.hand.ahead(env);
      S.fItems = forcesNow(); // the layer of forces over the picture, in the same world transform
      if (S.fItems.length) { try { drawForces(env, S.fItems); } catch (err) { console.error(err); } }
      ctx.restore();
      if (S.fItems.length) { try { drawForcesLegend(env, S.fItems, FORCES_UI.signs); } catch (err) { console.error(err); } }
      syncStripKey();
      drawScaleBar();
      if (S.mode === 'scene' && S.inst.band) {
        let band = null;
        try { band = S.inst.band(env); } catch (err) { console.error(err); }
        if (band) inScreen(() => drawBand(ctx, env.seed, band, env.regions.band, W));
      }
    }
    drawVoices();
    drawTaps(now);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGrain(ctx, W, H);
    // what this picture was drawn from
    const v = env.view, f = env.free;
    seen[0] = v.x; seen[1] = v.y; seen[2] = v.scale; seen[3] = v.cx; seen[4] = v.cy; seen[5] = v.span;
    seen[6] = f.x0; seen[7] = f.y0; seen[8] = f.x1; seen[9] = f.y1; seen[10] = env.width; seen[11] = env.height; seen[12] = env.dpr;
    seenFade = S.v.fade; seenOn = !!S.inst;
    if (dirty > 0) dirty--;
  }

  return { render, due, markDirty, resetBar };
}
