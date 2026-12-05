// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Seeded random numbers. Same seed, same sequence, on every machine.

/** 32-bit string hash (FNV-1a). */
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * A seeded generator. `r()` gives [0,1). Extras: r.range(a,b), r.int(n),
 * r.pick(array), r.gauss() (about N(0,1)), r.sign().
 * @param {number|string} seed
 */
export function makeRng(seed) {
  let a = (typeof seed === 'string' ? hashStr(seed) : seed >>> 0) || 1;
  const r = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (lo, hi) => lo + (hi - lo) * r();
  r.int = (n) => Math.floor(r() * n);
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  r.gauss = () => (r() + r() + r() + r() - 2) * 1.7320508;
  r.sign = () => (r() < 0.5 ? -1 : 1);
  return r;
}

/** A generator for a combination of parts, e.g. rngFor(seed, 'egg', boilIndex). */
export function rngFor(...parts) {
  return makeRng(hashStr(parts.join('|')));
}

/** Smooth 0..1 step. */
export const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
