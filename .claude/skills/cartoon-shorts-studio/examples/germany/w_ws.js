const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _E = new THREE.Euler();
const _col = new THREE.Color();
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // town: night windows + lamps, tram, posters, jar, coins, road works, hospital sign, clock
  { const nt = S.night ?? 0; DE.WIN.forEach(([a, b]) => { a.visible = nt < 0.5; b.visible = nt >= 0.5; }); GM.lamp.color.set(nt > 0.3 ? '#ffe8b0' : '#bdb8a8').multiplyScalar(nt > 0.3 ? 2.6 : 1.0); }
  DE.TRAM.visible = S.tram != null; if (S.tram != null) DE.TRAM.position.x = S.tram;
  DE.POSTERS.forEach((p) => { p.visible = !!S.posters; });
  { const J = S.jar; DE.JAR.visible = !!J && J.a > 0.01; if (DE.JAR.visible) { DE.JAR.scale.setScalar(Math.max(0.01, J.a)); const pile = DE.JAR.userData.pile; pile.scale.y = Math.max(0.02, (J.fill ?? 0) * 3.2); } }
  { const Pv = S.pave; DE.PAVE.visible = !!Pv; if (Pv) { DE.PAVE.userData.strip.scale.x = Math.max(0.01, Pv.k * 16); DE.PAVE.userData.roller.position.x = Pv.k * 16 + 0.6; } }
  { const IM = DE.COINS, n = IM.userData.n; let j = 0; for (const st of (S.coins || [])) { const m = st.n || 40; for (let i = 0; i < m && j < n; i++, j++) { const u = st.k * (1 + (st.spread ?? 1.2)) - i / m * (st.spread ?? 1.2); if (u <= 0 || u >= 1) { _S.setScalar(0.0001); _P.set(0, -50, 0); _M.compose(_P, _Q, _S); IM.setMatrixAt(j, _M); continue; }
        const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u, jit = (st.jit ?? 0.6) * Math.sin(i * 12.9898) , jit2 = (st.jit ?? 0.6) * Math.cos(i * 78.233);
        _P.set(a * st.p0[0] + b * st.p1[0] + c * st.p2[0] + jit * b, a * st.p0[1] + b * st.p1[1] + c * st.p2[1], a * st.p0[2] + b * st.p1[2] + c * st.p2[2] + jit2 * b);
        _E.set(t * 6 + i, i * 0.7, t * 4 + i * 1.3); _Q.setFromEuler(_E); _S.setScalar((st.s ?? 1) * (u < 0.08 ? u / 0.08 : 1)); _M.compose(_P, _Q, _S); IM.setMatrixAt(j, _M); } }
    for (; j < n; j++) { _S.setScalar(0.0001); _P.set(0, -50, 0); _M.compose(_P, _Q, _S); IM.setMatrixAt(j, _M); } _Q.identity(); IM.instanceMatrix.needsUpdate = true; IM.visible = (S.coins || []).length > 0; }
  DE.HSIGN.material.emissiveIntensity = 0.3 + (S.hglow ?? 0) * 1.2;
  DE.HANDS[0].rotation.z = -(t * 0.02 + 2.6); DE.HANDS[1].rotation.z = -(t * 0.24 + 0.3);
  // flat interior
  { const fl = S.flat || {}; GM.lampOff; DE.LAPTOP.visible = true; DE.FAIRY.forEach((m) => { m.visible = !!fl.lights; }); DE.PEND.visible = !!fl.lights;
    const pop = (G, k) => { G.visible = k > 0.01; G.scale.setScalar(Math.max(0.01, k)); }; pop(DE.LETTER, fl.letter ?? 0); pop(DE.BAG, fl.bag ?? 0); pop(DE.BOOK, fl.book ?? 0); if (fl.bookY != null) DE.BOOK.position.y = 0.8 + fl.bookY; }
  // desk map: per-state colour + lift; coin stacks
  if (SET.desk.visible) { const M = S.map || {}; for (const [k, o] of Object.entries(DE.ST)) { const d = (M.st || {})[k] || {}; _col.set(d.col || '#efe4c8'); o.m.color.copy(_col); o.m.emissive.set(d.glow ? (d.col || '#000000') : '#000000'); o.m.emissiveIntensity = (d.glow || 0) * 0.35; o.G.position.y = (d.lift || 0) * 0.06; }
    for (const [k, G] of Object.entries(DE.STACKS)) { const s = (M.stacks || {})[k] || 0; G.visible = s > 0.01; if (G.visible) { G.scale.set(1, Math.max(0.01, s), 1); if (DE.ST[k]) G.position.y = 0.05 + ((M.st || {})[k]?.lift || 0) * 0.06; } } }
  // 3D text (positions given in world coords)
  for (const [id, G] of Object.entries(DE.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
