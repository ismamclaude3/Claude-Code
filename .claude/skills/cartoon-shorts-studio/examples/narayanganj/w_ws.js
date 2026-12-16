function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // eras
  const era = S.era || 'today'; NJ.MOD.visible = !['old', 'port'].includes(era); NJ.OLD.visible = era === 'old'; NJ.PORT.visible = era === 'port';
  NJ.MILL.visible = era === 'mill' || era === 'silent'; NJ.EPZ.visible = era === 'today'; NJ.EMPTY.visible = era === 'empty';
  { const nt = S.night ?? 0; NJ.WIN.forEach(([a, b]) => { a.visible = nt < 0.5; b.visible = nt >= 0.5; }); NM.lamp.color.set(nt > 0.3 ? '#ffe8b0' : '#bdb8a8').multiplyScalar(nt > 0.3 ? 2.6 : 1.0); NM.sky.color.set(era === 'silent' ? '#3a3a40' : '#e8f4ff').multiplyScalar(era === 'silent' ? 1 : 1.1); }
  // boats bob, launches drift, rickshaws roll
  NJ.BOATS.forEach((b, i) => { b.rotation.z = 0.025 * Math.sin(t * 1.3 + i); b.position.y = (b.userData.y0 ??= b.position.y) + 0.05 * Math.sin(t * 1.1 + i * 2); });
  NJ.RICK.forEach((R, i) => { const sp = (i % 2 ? 1 : -1) * (1.6 + (i % 3) * 0.4), z = ((i * 61 + sp * t * 3) % 300 + 450) % 300 - 150; R.position.set(i % 2 ? 28.5 : 31.5, 1.0, z - 80 * (i % 3 === 0)); R.rotation.y = sp > 0 ? 0 : Math.PI; });
  NJ.GATE.forEach((L, i) => { L.rotation.y = (i ? -1 : 1) * 1.35 * (S.gate ?? 0); });
  if (NJ.STEAMER) NJ.STEAMER.position.z = -20 + (S.steam ?? 0);
  // crane + cargo
  { const c = S.crane ?? 0; NJ.BOOM.rotation.y = -0.4 + 1.2 * (0.5 - 0.5 * Math.cos(c * Math.PI * 2)); NJ.CARGO.visible = Math.sin(c * Math.PI * 2) > -0.2; NJ.HOOK.position.y = -1.5 * Math.abs(Math.sin(c * Math.PI * 2)); }
  { const n = Math.round((S.sacks ?? 0) * NJ.SACKS.length); NJ.SACKS.forEach((m, i) => { m.visible = i < n; }); NJ.HOLD.visible = (S.hold ?? 1) > 0.5;
    const k = S.plast ?? 0; NJ.PLAST.forEach((m, i) => { const [x, y, z, ry, d] = m.userData.p, u = Math.max(0, Math.min(1, k * 1.6 - d * 0.6 - i / NJ.PLAST.length * 0.0)); m.visible = u > 0.001; if (m.visible) { m.position.set(x, y + (1 - u) * (1 - u) * 14, z); m.rotation.set((1 - u) * 2, ry + (1 - u) * 3, (1 - u)); } }); }
  // loom hall
  if (SET.loom.visible) { const on = S.loomOn ?? 1; NJ.SHUTTLES.forEach((m, i) => { m.position.x = on * 1.3 * Math.sin(t * 9 + i * 1.7); }); NJ.SHAFTS.forEach((m) => { m.rotation.x = on * t * 6; }); NJ.LLAMPS.forEach((m) => { m.visible = on > 0.5; }); }
  // field
  if (SET.field.visible) { const r = S.ret ?? 0; NJ.BUNDLES.forEach((G, i) => { G.position.y = 0.1 - 0.35 * r - 0.05 * Math.sin(t * 2 + i); }); NJ.RACKS.forEach((m, i) => { m.visible = (S.racks ?? 1) > 0.5; m.rotation.y = 0.06 * Math.sin(t * 2.2 + i); });
    const B = S.fboat; if (B) { NJ.FBOAT.position.set(60, 0.05, B.z); } }
  // desk: pins + routes
  if (SET.desk.visible) { const P_ = S.pins || {}; for (const [k, G] of Object.entries(NJ.PINS)) { const v = P_[k] ?? 0; G.visible = v > 0.01; G.scale.setScalar(Math.max(0.01, v)); }
    const rk = S.routes ?? 0; NJ.ROUTES.forEach((m, i) => { const u = Math.max(0, Math.min(1, rk * 1.5 - i * 0.1)); m.visible = u > 0.001; m.geometry.setDrawRange(0, Math.floor(u * m.userData.n / 3) * 3); }); }
  // 3D text (positions given in world coords)
  for (const [id, G] of Object.entries(NJ.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
  if (NJ.SHOPX) { NJ.SHOPX.visible = !!S.shops; if (!NJ._winSet) NJ._winSet = new Set(NJ.WIN.flat()); for (const o of NJ.SHOPHIDE) { if (S.shops) o.visible = false; else if (!NJ._winSet.has(o)) o.visible = o.userData.v0; } }
}
