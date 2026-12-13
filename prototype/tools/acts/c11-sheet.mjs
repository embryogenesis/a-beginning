// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: the pose sheet of the jointed child, drawn alone, large, one cell per (week, pose). Start: ?scene=c11&t=1&nodialog=1&still=1
// Env: MODE=week (one picture per week, all poses; default) or MODE=pose (one picture per pose, all weeks);
//      WEEKS="10,12,..." POSES="rest,stretch,..." PREFIX="c11-sheet"
export default async (page, shot) => {
  const weeks = (process.env.WEEKS ?? '10,12,14,16,20,24,28,32,36,40').split(',').map(Number);
  const poses = (process.env.POSES ?? 'rest,stretch,startle,face,thumb,knees,brace,cord,yawn,curled').split(',');
  const mode = process.env.MODE ?? 'week';
  const prefix = process.env.PREFIX ?? 'c11-sheet';
  await page.evaluate(() => { const s = window.womb.S.inst; s.dragAt = s.life + 1e9; });
  const groups = mode === 'week' ? weeks.map((w) => ({ id: 'w' + w, cells: poses.map((p) => [w, p]) })) : poses.map((p) => ({ id: p, cells: weeks.map((w) => [w, p]) }));
  const per = Number(process.env.PER ?? 3);
  const pages = [];
  for (const g of groups) for (let i = 0; i < g.cells.length; i += per) pages.push({ id: g.id + (g.cells.length > per ? 'p' + (i / per + 1) : ''), cells: g.cells.slice(i, i + per) });
  for (const g of pages) {
    await page.evaluate(async ({ cells, process_zoom }) => {
      const F = await import('/src/scenes/figures-womb.js');
      const B = await import('/src/scenes/body.js');
      const s = window.womb.S.inst;
      const CRL = [[10.5, 34.5], [12.5, 65], [16.5, 115], [20.5, 170], [24.5, 215], [28.5, 255], [32.5, 290], [36.5, 325], [40, 355]];
      const interp = (nodes, w) => { if (w <= nodes[0][0]) return nodes[0][1]; for (let i = 1; i < nodes.length; i++) if (w <= nodes[i][0]) { const [a, va] = nodes[i - 1], [b, vb] = nodes[i]; return va + (vb - va) * (w - a) / (b - a); } return nodes[nodes.length - 1][1]; };
      const P = F.WOMB_POSES;
      const build = (w, name) => {
        const base = F.basePose(w);
        let pose = base, o = { angle: 0, reach: [], jaw: 0 }, M = { brow: 0, lid: 0, smile: 0, t: 1 };
        const near = (to, extra = {}) => ({ hand: 'N', to, k: 1, ...extra });
        if (name === 'stretch') pose = B.blendPose(base, P.STRETCH, 1);
        else if (name === 'startle') pose = B.blendPose(base, P.STARTLE, 0.95);
        else if (name === 'face') o.reach = [near('cheek', { contact: 'palm', curl: 0.35 })];
        else if (name === 'thumb') { o.reach = [near('mouth', { contact: 'thumb', curl: 0.9, thumb: 1 })]; o.jaw = 0.18; }
        else if (name === 'knees') { pose = B.blendPose(base, P.SIT, 1); o.reach = [near('knee', { contact: 'palm', curl: 0.3 }), { hand: 'F', to: 'kneeF', k: 1, contact: 'palm', curl: 0.3 }]; }
        else if (name === 'brace') pose = B.blendPose(B.blendPose(base, P.BRACE, 0.9), P.PUSH, 0.5);
        else if (name === 'cord') { o.cordReach = true; }
        else if (name === 'yawn') { o.jaw = 1; M.brow = w >= 25 ? 1 : 0; pose = B.blendPose(base, { ...base, neck: base.neck - 0.35 }, 1); }
        else if (name === 'curled') { pose = B.blendPose(base, 'term', 1); o.angle = 2.5; }
        else if (name === 'eye') o.reach = [near('eye', { contact: 'knuckle', curl: 0.9 })];
        else if (name === 'temple') o.reach = [near('temple', { contact: 'palm', curl: 0.3 })];
        return { pose: F.poseFromOld(pose, {}), o, M };
      };
      s.draw = (g, e) => {
        e.screen((g2, f) => {
          const h = e.hand;
          const cols = cells.length, rows = 1;
          const X0 = f.x0, X1 = f.x1, Y0 = f.y0 + 14, Y1 = f.y1;
          const cw = (X1 - X0) / cols, ch = (Y1 - Y0) / rows;
          cells.forEach(([w, name], i) => {
            const cx = X0 + (i % cols + 0.5) * cw, cy = Y0 + (Math.floor(i / cols) + 0.5) * ch;
            const crl = interp(CRL, w);
            const { pose, o, M } = build(w, name);
            const look = F.skinLook(w);
            let rig = F.childRig(w, pose, { crl, k: 1, x: 0, y: 0, angle: o.angle, jaw: o.jaw, fat: look.fat });
            const pts = [].concat(rig.trunk, rig.headPts, rig.armJ.N, rig.armJ.F, rig.legJ.N, rig.legJ.F, [rig.pieces.legN.toeTip, rig.pieces.legF.toeTip]);
            const bx = pts.map((p) => p[0]), by = pts.map((p) => p[1]);
            const bw = Math.max(...bx) - Math.min(...bx), bh = Math.max(...by) - Math.min(...by);
            const zoom = process_zoom;
            let k = Math.min(cw * 0.8 / bw, (ch - 40) * 0.8 / bh);
            let ox = 0, oy = 0;
            if (zoom) {
              const r0 = F.childRig(w, pose, { crl, k: 1, x: 0, y: 0, angle: o.angle, jaw: o.jaw, fat: look.fat, reach: o.reach, curls: { N: 0.3, F: 0.3 } });
              if (zoom === 'hand') { k = Math.min(cw, ch) * 0.34 / r0.d.hand; }
              else { k = Math.min(cw, ch) * 0.7 / (r0.d.D * 1.3); }
              const r1 = F.childRig(w, pose, { crl, k, x: 0, y: 0, angle: o.angle, jaw: o.jaw, fat: look.fat, reach: o.reach, curls: { N: 0.3, F: 0.3 } });
              const c = zoom === 'hand' ? r1.armJ.N[3] : r1.headC;
              ox = cx - c[0]; oy = cy - c[1];
            }
            const reach = o.reach.slice();
            if (o.cordReach) reach.push({ hand: 'N', to: [rig.belly[0] * k + 0, 0], k: 0 });
            const mk = (x, y, reachList) => F.childRig(w, pose, { crl, k, x, y, angle: o.angle, jaw: o.jaw, fat: look.fat, reach: reachList, curls: { N: 0.3, F: 0.3 } });
            rig = mk(zoom ? ox : cx, zoom ? oy : cy, []);
            let reachL = reach;
            if (o.cordReach) { const b = rig.belly, bn = rig.bellyN; const T = [b[0] + bn[0] * crl * k * 0.2, b[1] + bn[1] * crl * k * 0.2]; reachL = [{ hand: 'N', to: T, k: 1, contact: 'palm', curl: 0.85 }]; o.cordPt = T; o.cordFrom = b; }
            rig = mk(zoom ? ox : cx, zoom ? oy : cy, reachL);
            const dd = { ...o };
            const wl = F.drawChild(e, rig, look, M, { sc: 1, key: 'sh' + i });
            void wl; void dd;
            if (o.cordPt) { const a = o.cordFrom, b = o.cordPt; h.stroke([a, [(a[0] + b[0]) / 2 + 10, (a[1] + b[1]) / 2], b], { key: 'shc' + i, standing: 'invented', weight: 3, alpha: 0.5, tag: false }); }
            h.label(`week ${w}  ${name}`, cx - cw / 2 + 6, cy - ch / 2 + 14, { key: 'shl' + i, size: 12, align: 'left', alpha: 0.9 });
          });
        });
      };
    }, { cells: g.cells, process_zoom: process.env.ZOOM ?? '' });
    await page.waitForTimeout(500);
    await shot(`${prefix}-${g.id}`);
  }
};
