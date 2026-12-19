// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Helpers for a scene's `state()` / `restore(s, env)` (DEVELOPMENT.md, "Scene state in the address").
// state() returns a small plain object of numbers (or short strings) that the shell writes into the anchor of the
// address once the viewer has changed something by hand; restore(s, env) takes the same object back (every value may
// be missing or wrong: it comes from an address anyone can edit) and runs after the shell has played the scene to the
// address's time, so only what that replay cannot know needs to be in it.

/** The finite numbers (and booleans, as 0 or 1) among `keys` of `o`. */
export function grab(o, keys) {
  const out = {};
  for (const k of keys) {
    const v = o[k];
    if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    else if (typeof v === 'boolean') out[k] = v ? 1 : 0;
  }
  return out;
}

/** Put back the numbers of `s` named in `ranges` ({key: [lo, hi]}) into `o`, kept inside their range; the rest is left alone. */
export function put(o, s, ranges) {
  for (const [k, [lo, hi]] of Object.entries(ranges)) {
    const v = s[k];
    if (typeof v === 'number' && Number.isFinite(v)) o[k] = Math.max(lo, Math.min(hi, v));
  }
}

// The clock hold of a scene with a time strip. While the viewer moves the strip, the scene's own clock stands still;
// `inst.dragAt` is the wall second (`inst.life`) the hold is measured from. The clock runs again once `life` is more
// than 0.5 s past it: a drag holds for 0.5 s after its last event, a key press or an Earlier/Later action for 2.0 s
// (`life + 1.5`), a release ('end') lets go at once (`life - 0.5`).

/** Set the hold for a strip event of `phase` ('end', 'key', or any other: still moving). */
export function holdFor(inst, phase) {
  inst.dragAt = phase === 'end' ? inst.life - 0.5 : phase === 'key' ? inst.life + 1.5 : inst.life;
}

/** The hold of an Earlier/Later action: two seconds. */
export function holdKey(inst) { inst.dragAt = inst.life + 1.5; }

/** True when the clock may run (the hold has run out). */
export function clockFree(inst) { return inst.life - inst.dragAt > 0.5; }

/** No hold (restore from an address). */
export function holdReset(inst) { inst.dragAt = -99; }

// The `reached` latch: once the clock has been at the end of its line, `inst.reached` stays true. It travels in the
// address as the bit `r` of state().

/** Latch `inst.reached` when `atEnd` (the scene's own end test) holds. */
export function latchReached(inst, atEnd) { if (atEnd) inst.reached = true; }

/** The `r` value for state(). */
export function reachedBit(inst) { return inst.reached ? 1 : 0; }

/** The latch for restore(s): the stored bit, or the clock is at the end. */
export function reachedFrom(s, atEnd) { return !!(s.r | 0) || atEnd; }

// Fitting a picture box to the area the shell leaves free (the scenes' rungs, `SCENE.rungs[i]`).

/** The scale at which the box `[x0, x1, y0, y1]` just fits the area `A`, and the `span` a rung of free box `f` has at that scale. */
export function spanFor(f, sc) { return Math.min(f.w, f.h) / sc; }

/**
 * Point rung `r` at `box` so that it fills the area `A` (`{x0, x1, y0, y1}`) of the free box `f`, seen from the view centre
 * (`vcx`, `vcy`). Sets `r.span`, `r.x`, `r.y`; returns `{ sc, acx, acy }` (scale and centre of the area).
 */
export function fitRung(r, [x0, x1, y0, y1], A, f, vcx, vcy) {
  const sc = Math.min((A.x1 - A.x0) / (x1 - x0), (A.y1 - A.y0) / (y1 - y0));
  r.span = spanFor(f, sc);
  const acx = (A.x0 + A.x1) / 2, acy = (A.y0 + A.y1) / 2;
  r.x = (x0 + x1) / 2 - (acx - vcx) / sc;
  r.y = (y0 + y1) / 2 - (acy - vcy) / sc;
  return { sc, acx, acy };
}
