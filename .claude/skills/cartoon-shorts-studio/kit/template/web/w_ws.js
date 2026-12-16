const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _E = new THREE.Euler();
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // flags wave
  for (const m of MK.FLAGS) { if (!m.parent || !visibleUp(m)) continue; const a = m.geometry.attributes.position, b = m.userData.base, w = m.userData.w; for (let i = 0; i < a.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], u = x / w; a.setZ(i, Math.sin(u * 7 - t * 6 + y * 0.6 / w) * w * 0.07 * u + Math.sin(u * 3 - t * 3.1) * w * 0.03 * u); a.setY(i, y - u * u * w * 0.03); } a.needsUpdate = true; m.geometry.computeVertexNormals(); }
  FLAG_M.emissiveIntensity = S.flagGlow ?? 0;
  for (const sp of MK.SPIN) { if (sp.kind === 'jet') sp.m.scale.y = 0.85 + 0.15 * Math.sin(t * 9 + sp.m.position.z); else if (sp.kind === 'turn') sp.m.rotation.y = t * sp.sp; else if (sp.kind === 'wheel') sp.m.rotation.z = t * sp.sp; }
  // ---- desk ----
  if (SET.desk.visible) { const D = S.desk || {}; for (const [k, G] of Object.entries(MK.PINS)) G.scale.setScalar(Math.max(0.001, (D.pins || {})[k] ?? 0)); MK.BDPIN.scale.setScalar(Math.max(0.001, D.bdflag ?? 0));
    for (const [k, R] of Object.entries(MK.ROUTES)) { const v = (D.route || {})[k] ?? 0; R.segs.children.forEach((m) => { m.visible = m.userData.u < v; }); }
    const pl = D.plane; MK.PLANE.visible = !!pl; if (pl) { const R = MK.ROUTES[pl.k].cu, u = Math.min(0.999, Math.max(0.001, pl.u)), p = R.getPointAt(u), q = R.getPointAt(Math.min(1, u + 0.01)); MK.PLANE.position.set(p.x, p.y + 0.02, p.z); MK.PLANE.lookAt(q.x + DESK.position.x, q.y + 0.02, q.z); MK.PLANE.rotateY(Math.PI); }
    for (const [k, G] of Object.entries(MK.MINI)) G.scale.setScalar(Math.max(0.001, (D.mini || {})[k] ?? 0)); }
  // ---- iran ----
  if (SET.iran.visible) { const I = S.iran || {}, P_ = MK.PITCH, d = P_.userData.d, pk = I.pitch ?? 0; P_.visible = pk > 0.001; if (P_.visible) { for (let i = 0; i < d.length; i++) { const [x, z, r] = d[i], k = Math.max(0, Math.min(1, pk * 1.6 - r / 1400)), s = k < 1 ? 1 - Math.pow(1 - k, 3) * (1 + 1.2 * 0) : 1; const pop = k <= 0 ? 0.0001 : s; _P.set(x, 40 + (1 - pop) * 20, z); _E.set(-Math.PI / 2, 0, 0); _Q.setFromEuler(_E); _S.set(pop * 0.98, pop * 0.98, 1); _M.compose(_P, _Q, _S); P_.setMatrixAt(i, _M); } P_.instanceMatrix.needsUpdate = true; } }
  // ---- china ----
  if (SET.china.visible) { const Cn = S.cn || {}; MK.CNM.low.emissiveIntensity = Cn.low ?? 0.6; for (const p of MK.CNHI) { const v = (Cn.hi || [0.5, 0.5, 0.5, 0.5])[p.userData.fl]; p.material.emissiveIntensity = v; p.material.color.setScalar(0.35 + 0.65 * Math.min(1, v * 1.6)); }
    for (const sh of MK.CNSHUT) sh.visible = (Cn.shut ?? 0) > 0.5; MK.CNSIGN.material.emissiveIntensity = Cn.sign ?? 0.7; MK.RIBBON.visible = !!Cn.ribbon;
    const cu = MK.COASTER; MK.TRAIN.forEach((T, k) => { const u = ((t * 0.045 - k * 0.012) % 1 + 1) % 1, p = cu.getPointAt(u), q = cu.getPointAt((u + 0.004) % 1); T.position.set(p.x, p.y, p.z); T.lookAt(q.x + CHINA.position.x, q.y, q.z); });
    MK.GOND.forEach((G, i) => { G.rotation.z = Math.sin(t * 1.3 + i) * 0.006; G.position.y = -0.75 + Math.sin(t * 1.7 + i * 2) * 0.05; G.userData.x0 ??= G.position.x; G.position.x = G.userData.x0 + Math.sin(t * 0.25 + i) * 5; }); }
  // ---- dhaka ----
  if (SET.dhaka.visible) { const B = S.bd || {}, bk = B.build ?? 1; MK.MALLD.scale.y = Math.max(0.02, bk); MK.MALLD.visible = bk > 0.015; MK.SCAF.visible = bk < 0.995 && bk > 0.01; MK.SCAF.scale.y = HB * bk + 2; MK.SCAF.position.y = (HB * bk + 2) / 2;
    for (const c of MK.CRANES) { c.C.visible = bk < 0.97; c.J.rotation.y = t * 0.3 + c.C.position.x * 0.01; }
    for (const T of MK.TRAFFIC) { const u = T.userData; if (u.fly) { const tt = ((t * u.sp * 0.03 + u.off) % 1 + 1) % 1, dir = u.lane % 2 ? 1 : -1, s = dir > 0 ? tt : 1 - tt, p = MK.FLY.getPointAt(s), q = MK.FLY.getPointAt(Math.min(0.999, Math.max(0.001, s + dir * 0.002))), sd = new THREE.Vector3(-(q.z - p.z), 0, q.x - p.x).normalize(); T.position.set(p.x + sd.x * dir * 4, p.y, p.z + sd.z * dir * 4); T.lookAt(q.x + sd.x * dir * 4 + DHAKA.position.x, q.y, q.z + sd.z * dir * 4); }
      else { const dir = u.lane < 2 ? 1 : -1, z = [33, 37, 43, 47][u.lane], x = ((u.off * 400 + dir * t * u.sp * 30) % 400 + 400) % 400 - 200; T.position.set(x, 0, z); T.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2; } } }
  // ---- 3D text (world coords) ----
  for (const [id, G] of Object.entries(MK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
function visibleUp(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
