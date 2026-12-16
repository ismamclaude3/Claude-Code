const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _E = new THREE.Euler(), _Z = new THREE.Matrix4().makeScale(0, 0, 0);
const arcGeo = (m, R, r, arc, rs = 8, ts = 160) => { const a = Math.max(0.001, arc); if (Math.abs((m.userData.arc ?? -1) - a) < 0.004) return; m.userData.arc = a; m.geometry.dispose(); m.geometry = new THREE.TorusGeometry(R, r, rs, ts, a); };
const BASE_FLAMES = [];
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // ---- Venus plain ----
  if (SET.surf.visible) { const U = S.surf || {}, Sf = MK.SURF;
    const az = (U.sunAz ?? 180) * Math.PI / 180, el = Math.max(1, U.sunEl ?? 4) * Math.PI / 180, Rh = Math.min(420, Math.max(40, 104 / Math.tan(el))), y = Math.min(104, Rh * Math.tan(el)) + 4; Sf.sunG.position.set(Math.cos(az) * Rh, y, Math.sin(az) * Rh); Sf.sunG.scale.setScalar(0.45 * Math.hypot(Rh, y) / 420); Sf.sunG.visible = (U.sunOn ?? 1) > 0;
    Sf.ceilT.offset.set(U.ceil ?? 0, (U.ceil ?? 0) * 0.4);
    const lk = U.lead ?? 0; Sf.bar.scale.set(1 + 0.25 * lk, Math.max(0.04, 1 - 0.95 * lk), 1 + 0.35 * lk); Sf.barLbl.visible = lk < 0.35; Sf.pud.scale.setScalar(Math.max(0.01, lk * 1.25)); Sf.pud.visible = lk > 0.02;
    Sf.drip.visible = lk > 0.3 && lk < 0.98; if (Sf.drip.visible) { Sf.drip.scale.y = 0.4 + lk; Sf.drip.position.y = 0.6 - 0.2 * lk; }
    VM.leadHot.emissiveIntensity = 0.25 + 1.6 * lk;
    const ck = U.can ?? 0; Sf.can.scale.set(1 + 0.3 * ck, Math.max(0.15, 1 - 0.78 * ck), 1 + 0.3 * ck); Sf.can.rotation.z = 0.12 * ck;
    Sf.party.visible = !!U.party; Sf.flames.forEach((fl, i) => { fl.scale.set(1 + 0.15 * Math.sin(t * 17 + i), 1.7 + 0.35 * Math.sin(t * 23 + i * 2), 1); });
    Sf.calDraw(U.cal ?? 1, !!U.done); }
  // ---- space ----
  if (SET.space.visible) { const P = S.sp || {}, Sp = MK.SP; const vs = P.vis || {}; Sp.V.G.visible = !!vs.V; Sp.LU.visible = !!vs.LU; Sp.ORB.visible = !!vs.ORB; Sp.CUT.visible = !!vs.CUT;
    Sp.E.G.visible = !!P.earth; Sp.V.spin.rotation.y = P.vSpinRate != null ? spinInt(f) : (P.vSpin ?? 0);
    Sp.cloud.rotation.y = P.cloudRot ?? 0; Sp.cloud.material.opacity = P.cloudOp ?? 1; Sp.cloud.material.depthWrite = (P.cloudOp ?? 1) > 0.99; Sp.cloud.visible = (P.halves ?? 0) < 0.01;
    const hk = P.halves ?? 0; Sp.halves.forEach((h, i) => { h.visible = hk >= 0.01; h.position.y = (i ? -1 : 1) * hk * 9; h.rotation.y = P.cloudRot ?? 0; });
    Sp.vglow.visible = hk < 0.01; Sp.flag.visible = !!P.flag;
    Sp.V.G.rotation.z = Math.PI * (P.flip ?? 0); Sp.V.G.rotation.x = 0.4 * Math.sin(Math.PI * (P.flip ?? 0));
    Sp.arrowG.visible = (P.arrowG ?? 0) > 0.01; Sp.arrowG.scale.setScalar(Math.max(0.01, P.arrowG ?? 0)); Sp.arrowG.rotation.y = Sp.V.spin.rotation.y;
    Sp.arrowR.visible = (P.arrowR ?? 0) > 0.01; Sp.arrowR.scale.setScalar(Math.max(0.01, P.arrowR ?? 0)); Sp.arrowR.rotation.y = Sp.V.spin.rotation.y; Sp.arrowR.rotation.z = -Math.PI * (P.flip ?? 0);
    // lineup: each planet spins its own way (Venus slow + backwards)
    const lt = P.lineT ?? t; Sp.line.forEach((p) => { const w = { mercury: 0.5, venus: -0.12, earth: 1.4, mars: 1.3, jupiter: 2.6 }[p.k]; p.spin.rotation.y = lt * w; });
    // orbit model
    const O = P.orb || {}; const a = Math.PI / 2 + (O.u ?? 0) * Math.PI * 2; Sp.ov.G.position.set(48 * Math.cos(a), 0, -48 * Math.sin(a)); Sp.ov.spin.rotation.y = -(O.spin ?? 0) * Math.PI * 2 + Math.PI / 2;
    arcGeo(Sp.trail, 48, 0.35, Math.PI * 2 * (O.trail ?? 0)); Sp.trail.visible = (O.trail ?? 0) > 0.002;
    arcGeo(Sp.spinDial, 6.2, 0.16, Math.PI * 2 * (O.spin ?? 0), 6, 100); Sp.spinDial.visible = (O.dial ?? 0) > 0.01 && (O.spin ?? 0) > 0.002; Sp.spinDial.scale.setScalar(Math.max(0.01, O.dial ?? 0)); Sp.spinDial.rotation.set(Math.PI / 2, 0, Math.PI / 2 - (O.spin ?? 0) * Math.PI * 2);
    // impactor, flash, debris
    Sp.imp.visible = Sp.impTail.visible = !!P.imp; if (P.imp) { Sp.imp.position.set(...P.imp.p); Sp.imp.rotation.set(t * 2, t * 1.3, 0); const d = new THREE.Vector3(...P.imp.p).normalize(); Sp.impTail.position.copy(Sp.imp.position).addScaledVector(d, 11); Sp.impTail.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d); }
    Sp.boom.visible = (P.boom ?? 0) > 0.01; if (Sp.boom.visible) { Sp.boom.position.set(7.2, 5.0, 3.3); Sp.boom.scale.setScalar(2 + 9 * (P.boom ?? 0)); Sp.boom.material.opacity = P.boom; }
    const dk = P.deb ?? 0; Sp.deb.visible = dk > 0 && dk < 4; if (Sp.deb.visible) { for (let i = 0; i < Sp.debV.length; i++) { const [x, y, z, sp, s, r0] = Sp.debV[i], dd = sp * dk * (1 - 0.12 * dk), n = new THREE.Vector3(7.2, 5.0, 3.3).normalize();
        _P.set(7.2 + (x + n.x * 1.2) * dd, 5.0 + (y + n.y * 1.2) * dd, 3.3 + (z + n.z * 1.2) * dd); _M.compose(_P, _Q.setFromEuler(_E.set(r0 + dk * 3, r0 * 2 + dk * 2, 0)), _S.setScalar(s * Math.max(0.01, 1 - dk * 0.3))); Sp.deb.setMatrixAt(i, _M); } Sp.deb.instanceMatrix.needsUpdate = true; } }
  // ---- desk: orrery ----
  if (SET.desk.visible) { const D = S.desk || {}, Dk = MK.DK; for (const k of ['mer', 'ven', 'ear', 'mar']) { const o = Dk[k]; o.A.rotation.y = (D.orr || {})[k] ?? 0; o.sp.rotation.y = (k === 'ven' ? -0.2 : 1) * (D.spin ?? 0); }
    for (const [k, G] of [['V', Dk.arV], ['E', Dk.arE], ['M', Dk.arM], ['R', Dk.arR]]) { const v = (D.ar || {})[k] ?? 0; G.visible = v > 0.01; G.scale.setScalar(Math.max(0.01, v)); } }
  // ---- 3D text ----
  for (const [id, G] of Object.entries(MK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
// integrated spin angle for the brake sequence (rate in rad/s: 0.6 → 0 → -0.6), continuous by construction
function spinInt(f) { let a = 0; for (let i = 1597; i < f; i++) { const r = i < 1747 ? 0.6 : i < 1780 ? 0.6 * (1 - M_smooth(Math.max(0, Math.min(1, (i - 1747) / 29)))) : -0.6 * M_smooth(Math.max(0, Math.min(1, (i - 1786) / 29))); a += r / 30; } return a; }
function M_smooth(x) { return x * x * (3 - 2 * x); }
window.colCheck = (f) => { const out = []; const A = actorsAt(f, T); const W_ = worldAt(f); const party = W_.surf && W_.surf.party; const OC = party ? [...MK.OCOL, ...MK.SURF.partyCol] : MK.OCOL;
  for (const a of A) { if (a.seat || a.face === 'cam') continue; const r = 0.22 * (a.s || 1); for (const b of MK.COL) { if (a.x + r > b[0] && a.x - r < b[1] && a.z + r * 0.6 > b[4] && a.z - r * 0.6 < b[5] && a.y + 0.05 < b[3] && a.y + 1.8 * (a.s || 1) > b[2] && !(a.y >= b[3] - 0.08)) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: b }); break; } }
    for (const [cx, cz, hw, hd, ry, y0, y1] of [...OC, MK.SEAT]) { const dx = a.x - cx, dz = a.z - cz, c = Math.cos(ry), s = Math.sin(ry); const lx = dx * c - dz * s, lz = dx * s + dz * c; if (Math.abs(lx) < hw + r && Math.abs(lz) < hd + r * 0.6 && a.y < y1 && a.y + 1.8 > y0) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: [cx, cz, hw, hd] }); break; } } } return out; };
