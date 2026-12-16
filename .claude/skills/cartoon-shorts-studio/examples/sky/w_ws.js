const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3();
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // desk: beam + rainbow fan
  if (SET.desk.visible) { SK.BEAM.visible = (S.beam ?? 0) > 0.01; SK.BEAM.scale.y = 0.26 * Math.max(0.01, S.beam ?? 0); const fk = S.fan ?? 0; SK.FAN.forEach((m, i) => { m.visible = fk > 0.01; m.scale.x = 0.5 * Math.max(0.001, Math.min(1, fk * 1.3 - i * 0.04)); }); }
  // air photons
  if (SET.air.visible) { const A = S.air || {}, IM = SK.PH, D = IM.userData.d, n = D.length, show = Math.floor((A.n ?? 1) * n), dv = [1, -0.22, 0], dl = Math.hypot(...dv);
    for (let i = 0; i < n; i++) { const d = D[i]; if (i >= show) { _S.setScalar(0.0001); _P.set(0, -100, 0); _M.compose(_P, _Q, _S); IM.setMatrixAt(i, _M); continue; }
      const s = (t * 0.22 * (A.sp ?? 1) + d.o) % 1, L = 130, x0 = -70, y0 = d.y0 + 14, z0 = d.z0; let px = x0 + dv[0] / dl * L * s, py = y0 + dv[1] / dl * L * s, pz = z0;
      if (d.k <= 2 && (A.scatter ?? 0) > 0 && s > d.hit) { const hx = x0 + dv[0] / dl * L * d.hit, hy = y0 + dv[1] / dl * L * d.hit, hz = z0; let dir = d.dir; if ((A.conv ?? 0) > 0 && i % 2 === 0) dir = [-hx, 1.5 - hy, -hz]; const l = Math.hypot(...dir) || 1, u = (s - d.hit) * L * ((A.conv ?? 0) > 0 && i % 2 === 0 ? Math.min(1, l / L / (1 - d.hit)) : 0.8);
        px = hx + dir[0] / l * u; py = hy + dir[1] / l * u; pz = hz + dir[2] / l * u; }
      _S.setScalar(d.k <= 2 && s > d.hit && (A.scatter ?? 0) > 0 ? 1.25 : 1); _P.set(px, py, pz); _M.compose(_P, _Q, _S); IM.setMatrixAt(i, _M); }
    IM.instanceMatrix.needsUpdate = true; }
  // globe photons
  if (SET.globe.visible) { const G = S.globe || {}, IM = SK.GPH, D = IM.userData.d; SK.PATHN.visible = (G.noon ?? 1) > 0.5; SK.PATHS.visible = (G.sunset ?? 1) > 0.5; SK.EARTH.rotation.y = t * 0.02;
    D.forEach((d, i) => { const u = (t * 0.32 + d.o) % 1; let p; if (d.path === 0) { p = [-90 + u * 49.6, 0, 0]; if (!(G.noon ?? 1)) p = [0, -300, 0]; }
      else { p = [-90 + u * 90, 40.4, 0]; if ((G.scatter ?? 0) > 0 && d.k <= 3) { const ua = 0.75 + d.at * 0.25 - 0.25; if (u > ua) { const b = [-90 + ua * 90, 40.4, 0], w = (u - ua) * 60; p = [b[0] + d.out[0] * w, b[1] + d.out[1] * w, b[2] + d.out[2] * w]; } } }
      _S.setScalar(1); _P.set(...p); _M.compose(_P, _Q, _S); IM.setMatrixAt(i, _M); }); IM.instanceMatrix.needsUpdate = true; }
  // 3D text (positions given in world coords)
  for (const [id, G] of Object.entries(SK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
