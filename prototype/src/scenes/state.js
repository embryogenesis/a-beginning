// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Helpers for a scene's `state()` / `restore(s, env)` (README, "Scene state in the address").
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
