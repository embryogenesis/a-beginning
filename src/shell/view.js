// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The camera. Moves smoothly between the scene's rungs (named zoom levels).
// A rung says where to look (x, y), how much world to show (span, across the
// shorter side of the free area) and optionally `follow` (0..1): how far the
// centre is pulled to the instance's focus() point (so the view can be
// carried along with something that moves).

const DURATION = 1.5; // seconds
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

export class View {
  constructor() {
    this.cur = { x: 0, y: 0, ls: Math.log(1000) };
    this.from = null;
    this.p = 1;
    this.rung = null;
    this.rungIndex = 0;
  }

  target(inst) {
    const r = this.rung;
    let x = r.x, y = r.y;
    const f = r.follow ?? 0;
    if (f > 0 && inst && inst.focus) {
      const p = inst.focus();
      x = x + (p.x - x) * f;
      y = y + (p.y - y) * f;
    }
    return { x, y, ls: Math.log(r.span) };
  }

  /** Go to rung `index`. `instant` skips the glide (reduced motion, URL state). */
  set(scene, index, inst, instant) {
    this.rungIndex = Math.max(0, Math.min(scene.rungs.length - 1, index));
    this.rung = scene.rungs[this.rungIndex];
    const t = this.target(inst);
    if (instant || !this.cur) {
      this.cur = t;
      this.from = null;
      this.p = 1;
    } else {
      this.from = { ...this.cur };
      this.p = 0;
    }
  }

  update(dt, inst) {
    const t = this.target(inst);
    if (this.p < 1) {
      this.p = Math.min(1, this.p + dt / DURATION);
      const e = ease(this.p);
      const f = this.from;
      this.cur = { x: f.x + (t.x - f.x) * e, y: f.y + (t.y - f.y) * e, ls: f.ls + (t.ls - f.ls) * e };
    } else {
      this.cur = t;
    }
  }

  get settled() { return this.p >= 1; }
}
