const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _E = new THREE.Euler(), _C = new THREE.Color();
const _ss = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// position along a polyline at u in [0,1] (by length)
const polyAt = (pts, u) => { if (!pts._L) { let L = 0; pts._c = [0]; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); pts._c.push(L); } pts._L = L; }
  const d = Math.max(0, Math.min(1, u)) * pts._L; let i = 1; while (i < pts.length - 1 && pts._c[i] < d) i++; const a = pts[i - 1], b = pts[i], seg = (pts._c[i] - pts._c[i - 1]) || 1, k = Math.max(0, Math.min(1, (d - pts._c[i - 1]) / seg)); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; };
let SAPF = null; const GOLD = new THREE.Color('#ffc830'), DIMC = new THREE.Color('#5a5a50');
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // ---- island ----
  if (SET.isl.visible) { const U = S.isl || {}, I = MK.I;
    const mk = U.mist ?? 0.3; I.mist.forEach((m, i) => { m.visible = mk > 0.01; m.material.opacity = mk * (0.22 - i * 0.022); m.material.map.offset.set(t * 0.004 * (1 + i * 0.3) + i * 0.13, t * 0.0015 * (i % 2 ? 1 : -1) + i * 0.27); });
    const bk = U.bank ?? 0.6; I.bank.forEach((b, i) => { b.visible = bk > 0.01; b.material.opacity = bk * 0.55; b.position.x = (i - 2.5) * 260 + Math.sin(t * 0.05 + i) * 20; });
    // grid of 825 plants
    const G = U.grid; I.grid.visible = !!G; if (G) { let h = 0; const sc = G.show ?? 1;
      for (let k = 0; k < I.gridP.length; k++) { const P_ = I.gridP[k]; const pop = _ss(sc * 1.35 - P_.d / 40, 0, 0.35); const g = P_.e ? (G.gold ?? 0) : 0, rise = P_.e ? (G.rise ?? 0) : 0;
        const s = Math.max(0.001, pop) * (1 + 0.35 * g), y = rise * (0.45 + 0.25 * Math.sin(k * 1.7 + t * 2)); _M.compose(_P.set(P_.x, y, P_.z), _Q.identity(), _S.set(s, s, s)); I.pots.setMatrixAt(k, _M); I.lfs.setMatrixAt(k, _M);
        _C.set(P_.col); if (g > 0) _C.lerp(GOLD, g); else if ((G.dim ?? 0) > 0) _C.lerp(DIMC, G.dim); I.lfs.setColorAt(k, _C);
        if (P_.e && h < 307) { const hs = Math.max(0.001, g * pop); _M.compose(_P.set(P_.x, 0.035, P_.z), _Q.identity(), _S.set(hs, 1, hs)); I.halo.setMatrixAt(h++, _M); } }
      I.pots.instanceMatrix.needsUpdate = true; I.lfs.instanceMatrix.needsUpdate = true; I.lfs.instanceColor.needsUpdate = true; I.halo.instanceMatrix.needsUpdate = true; I.halo.visible = (G.gold ?? 0) > 0.01; }
    // hero tree: lift (exploded view), droplets, umbrella, shade, cut + sap
    const lift = U.lift ?? 0; I.lift.position.y = 4.4 * lift; I.plug.visible = lift > 0.002; I.ring.material.opacity = 0.9 * _ss(lift, 0, 0.3); I.ring.visible = lift > 0.002;
    const D = U.drops; I.dropIM.visible = !!D; if (D) { let n = 0; for (const v of I.dropV) { const bead = _ss(D.bead ?? 0, v.ph * 0.5, v.ph * 0.5 + 0.5), u = (D.flow ?? 0) * 1.25 - v.ph * 0.25;
        const p = u <= 0 ? v.path[0] : polyAt(v.path, u); const sc = v.s * (u >= 1 ? Math.max(0, 1 - (u - 1) * 6) : bead) * (1 + 0.3 * Math.sin(t * 6 + v.ph * 9)); _M.compose(_P.set(p[0], p[1], p[2]), _Q.identity(), _S.setScalar(Math.max(0.0001, sc))); I.dropIM.setMatrixAt(n++, _M); }
      I.dropIM.count = n; I.dropIM.instanceMatrix.needsUpdate = true; }
    const Um = U.umb; I.umb.visible = !!Um && (Um.k ?? 0) > 0.01; if (I.umb.visible) { const [cy, cr] = I.heroCrown; const sc = (cr / 5.6) * (0.6 + 0.4 * Um.k), top = I.heroOut.top; I.umbCan.scale.set(1, Math.cos(Math.PI * (Um.flip ?? 0)) || 0.001, 1); I.umb.position.set(0, lerpW(top + 7, top - 2.0 * sc, Um.drop ?? 0), 0); I.umb.scale.setScalar(sc);
      I.umb.traverse((o) => { if (o.material) { const m = o.material; if (m.userData.op0 === undefined) m.userData.op0 = m.transparent ? m.opacity : 1; m.transparent = true; m.opacity = m.userData.op0 * Um.k; } }); }
    I.wet.material.opacity = 0.75 * (U.wet ?? 0); I.wet.visible = (U.wet ?? 0) > 0.01; I.dry.material.opacity = U.dry ?? 0; I.dry.visible = (U.dry ?? 0) > 0.01;
    const ck = U.cut ?? 0; I.slash.visible = ck > 0.01; { const arc = Math.max(0.02, 0.62 * ck); if (Math.abs((I.slash.userData.arc ?? -1) - arc) > 0.004) { I.slash.userData.arc = arc; I.slash.geometry.dispose(); I.slash.geometry = new THREE.TorusGeometry(I.slash.userData.Rc + 0.004, 0.014, 6, 24, arc); I.slash.rotation.set(Math.PI / 2, 0, Math.PI / 2 - arc / 2 + 0.05); } } const oz = U.ooze ?? 0;
    I.drips.forEach((d) => { const k = _ss(oz * 40 - d.userData.d0, 0, 30); d.visible = k > 0.01; const TS = window.THUMBSAP || 1; const L = Math.max(0.02, k * d.userData.L) * TS; d.scale.set(0.8 * Math.sqrt(TS), L, 0.45); d.position.y = I.cut[1] - 0.02 - L / 2; });
    const od = U.oldOoze ?? 1; I.oldDrips.forEach((d, i) => { const L = d.userData.L * (0.85 + 0.15 * od) + 0.04 * Math.sin(t * 1.3 + i); d.scale.set(1, L, 0.45); d.position.y = 2.1 - 0.06 - L / 2; });
    // falling sap drops from the fresh cut
    if (!SAPF) { SAPF = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), I.drips[0].material, 12); SAPF.frustumCulled = false; SAPF.castShadow = false; I.lift.add(SAPF); }
    SAPF.visible = false; if (SAPF.visible) { for (let i = 0; i < 12; i++) { const per = 1.1 + (i % 4) * 0.25, ph = ((t + i * 0.37) % per) / per, x = -0.12 + (i % 6) * 0.05, y0 = I.cut[1] - 0.5 - (i % 3) * 0.12, y = y0 * (1 - ph * ph), sc = (0.016 + (i % 3) * 0.005) * (ph < 0.9 ? _ss(ph, 0, 0.08) : 0);
        _M.compose(_P.set(x, Math.max(0.03, y), I.R0 + 0.05 + ph * 0.18), _Q.identity(), _S.set(sc, sc * (1 + ph * 0.8), sc)); SAPF.setMatrixAt(i, _M); } SAPF.instanceMatrix.needsUpdate = true; }
    I.sap.visible = !!U.sap; if (U.sap) I.sap.scale.setScalar(Math.max(0.01, U.sap.s));
    I.twigs.visible = !!U.twigs; }
  // ---- map ----
  if (SET.map.visible) { const P = S.map || {}, Mm = MK.M; const so = P.so || [0, 0], af = P.af || [0, 0];
    Mm.so.position.set(Mm.soHome.x + so[0], 0, Mm.soHome.z + so[1]); Mm.so.rotation.y = P.soRot ?? 0; Mm.af.position.set(af[0], 0, af[1]);
    Mm.rift.visible = (P.rift ?? 0) > 0.01; Mm.rift.scale.set(1, 1, Math.max(0.05, P.rift ?? 0)); Mm.rift.material.color.set('#ff8a3a').multiplyScalar(2.6 * Math.max(0.05, P.rift ?? 0));
    Mm.mini.forEach((G, i) => { const k = _ss((P.mini ?? 0) * 1.6 - (i % 23) / 23 * 0.6, 0, 0.4); G.scale.setScalar(Math.max(0.01, k * 0.8)); G.visible = k > 0.005; });
    const dk = P.dust ?? -1; Mm.dust.visible = dk > 0 && dk < 1; if (Mm.dust.visible) { const c = Mm.so.position; for (let i = 0; i < Mm.dustV.length; i++) { const [x, y, z, sp, s0] = Mm.dustV[i]; const e = dk * sp; _M.compose(_P.set(c.x - MX * 0 + x * 34, 0.6 + y * 6 * e + 3 * e, c.z - 6.6 + z * 8 + (z > 0 ? 1 : -1) * e * 6), _Q.setFromEuler(_E.set(e * 5 + s0, e * 3, 0)), _S.setScalar(Math.max(0.01, (0.25 + s0 * 0.6) * (1 - dk)))); Mm.dust.setMatrixAt(i, _M); } Mm.dust.instanceMatrix.needsUpdate = true; } }
  // ---- desk ----
  if (SET.desk.visible) { const D = S.desk || {}, Dk = MK.DK; Dk.uses.visible = !!D.uses; for (const k of Object.keys(MK.INSET)) Dk['in_' + k].visible = (D.ins || []).includes(k); Dk.needle.rotation.y = 0.5 + 0.12 * Math.sin(t * 1.7); }
  // ---- 3D text ----
  for (const [id, G] of Object.entries(MK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
function lerpW(a, b, k) { return a + (b - a) * k; }
window.colCheck = (f) => { const out = []; const A = actorsAt(f, T);
  for (const a of A) { if (a.seat || a.face === 'cam' || a.fx || a.nocol) continue; const r = 0.22 * (a.s || 1); for (const b of MK.COL) { if (a.x + r > b[0] && a.x - r < b[1] && a.z + r * 0.6 > b[4] && a.z - r * 0.6 < b[5] && a.y + 0.05 < b[3] && a.y + 1.8 * (a.s || 1) > b[2] && !(a.y >= b[3] - 0.08)) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: b }); break; } }
    for (const [cx, cz, hw, hd, ry, y0, y1] of MK.OCOL) { const dx = a.x - cx, dz = a.z - cz, c = Math.cos(ry), s = Math.sin(ry); const lx = dx * c - dz * s, lz = dx * s + dz * c; if (Math.abs(lx) < hw + r && Math.abs(lz) < hd + r * 0.6 && a.y < y1 - 0.08 && a.y + 1.8 > y0) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: [cx, cz, hw, hd] }); break; } } } return out; };
