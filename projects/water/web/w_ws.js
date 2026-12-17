const BCH_X = 24000, _Q2 = new THREE.Quaternion(), _Z1 = new THREE.Vector3(0, 0, 1);
const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _E = new THREE.Euler(), _C = new THREE.Color(), _V = new THREE.Vector3(), _UP = new THREE.Vector3(0, 1, 0);
const _ss = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const HOTC = new THREE.Color(1, 0.5, 0.12); let _A = null; // accumulated spin phase of the solar nebula (so speed changes never jump)
const solSpeed = (f) => 0.0035 + 0.022 * _ss(f, 380, 470) + 0.012 * _ss(f, 520, 600);
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  for (const b of MK.BILL) { if (!b.visible) continue; b.getWorldPosition(_V); b.lookAt(C.pos[0], C.pos[1], C.pos[2]); }
  // ---- kitchen ----
  if (SET.kit.visible) { const U = S.kit || {}, K = MK.K; const sk_ = Math.min(1, (U.stars ?? 0) / 0.9); K.wStars.material.opacity = sk_; K.wStars.material.transparent = sk_ < 0.999; K.wStars.material.depthWrite = sk_ >= 0.999; K.wt.visible = sk_ < 0.999; K.wSun.material.opacity = U.sun ?? 0; K.wSun.scale.setScalar(0.4 + 1.1 * (U.sun ?? 0));
    const sk = U.spark ?? 0.3; K.spark.visible = sk > 0.01; for (let i = 0; i < K.sparkV.length; i++) { const [x, y, z, ph] = K.sparkV[i]; const s = sk * Math.max(0, Math.sin(t * 3 + ph * 7)) ** 3; _M.compose(_P.set(x, y, z), _Q.setFromEuler(_E.set(0, t + ph, 0)), _S.setScalar(Math.max(0.0001, s))); K.spark.setMatrixAt(i, _M); } K.spark.instanceMatrix.needsUpdate = true; }
  // ---- nebula ----
  if (SET.neb.visible) { const U = S.neb || {}, N = MK.N; const ice = U.ice ?? 1, lift = U.lift ?? 0, gold = U.gold ?? 0; const sc = 0.83 + 0.17 * ice;
    for (const [h, sgn] of [[N.top, 1], [N.bot, -1]]) { h.H.scale.setScalar(sc); h.H.position.y = sgn * lift * 2.6; h.H.children[0].visible = ice > 0.02; h.H.children[1].visible = lift > 0.01;
      for (let i = 0; i < h.V.length; i++) { const [v, L, ph] = h.V[i]; const g = _ss(ice * 1.6 - (ph / 6) * 0.6, 0, 0.5); const p = _P.copy(v).multiplyScalar(3.05); _Q.setFromUnitVectors(_UP, v); _M.compose(p, _Q, _S.set(g, Math.max(0.001, g * L), g)); h.C.setMatrixAt(i, _M); } h.C.instanceMatrix.needsUpdate = true; h.C.visible = ice > 0.02;
      for (let i = 0; i < h.VG.length; i++) { const [v, ph] = h.VG[i]; const g = _ss(gold * 1.5 - (ph / 6) * 0.5, 0, 0.5) * 0.36; const p = _P.copy(v).multiplyScalar(3.2 + 0.05 * Math.sin(t * 2 + ph)); _Q.setFromUnitVectors(_UP, v); _M.compose(p, _Q, _S.setScalar(Math.max(0.0001, g))); h.Gm.setMatrixAt(i, _M); } h.Gm.instanceMatrix.needsUpdate = true; h.Gm.visible = gold > 0.01; }
    N.grain.rotation.y = 0.05 * t; N.thermo.visible = !!U.thermo; if (U.thermo) { const lv = U.temp ?? 1; N.liq.scale.set(1, Math.max(0.02, 0.05 + 1.85 * lv), 1); N.liq.material.color.set(lv > 0.5 ? '#ff6a4a' : '#4ac0ff').multiplyScalar(1.6); }
    N.chunk.visible = !!U.chunk; if (U.chunk) { N.chunk.position.set(...U.chunk); N.chunk.rotation.set(t * 0.3, t * 0.45, 0); N.chunkG.visible = (U.gold ?? 0) > 0.2; } }
  // ---- solar nebula ----
  if (SET.sol.visible) { const U = S.sol || {}, Sx = MK.S; if (!_A) { _A = [0]; for (let k = 1; k < 2000; k++) _A.push(_A[k - 1] + solSpeed(k)); } const A = _A[Math.max(0, Math.min(1999, Math.floor(f)))] + (f % 1) * solSpeed(f);
    const c = U.col ?? 0, fl = U.flat ?? 0, heat = U.heat ?? 0, form = U.form ?? 0;
    for (let i = 0; i < Sx.pv.length; i++) { const v = Sx.pv[i]; const rC = v.r0 * (1 - 0.68 * c), rF = 14 + v.r0 * 0.8, rr = rC + (rF - rC) * fl; const th = v.th + A * v.w * 6; const y = v.y0 * (1 - 0.6 * c) * (1 - 0.96 * fl);
      let s = v.s * (1 + 0.3 * c * (1 - fl)); for (const p of Sx.pl) { const d = Math.abs(rF - p.R); if (d < 7) s *= 1 - 0.85 * form * (1 - d / 7); }
      _M.compose(_P.set(Math.cos(th) * rr, y, Math.sin(th) * rr), _Q.identity(), _S.setScalar(Math.max(0.01, s))); Sx.pts.setMatrixAt(i, _M);
      const hot = Math.max(0, 1 - rr / (6 + 8 * heat + 14 * fl)) * (0.3 + 0.7 * heat); if (v.hue < 0.33) _C.setRGB(0.95, 0.22, 0.55); else if (v.hue < 0.66) _C.setRGB(0.45, 0.28, 0.95); else _C.setRGB(0.12, 0.62, 0.95); _C.lerp(HOTC, Math.min(1, hot)); _C.multiplyScalar(0.8 + 0.3 * Math.min(1, hot)); Sx.pts.setColorAt(i, _C); }
    Sx.pts.instanceMatrix.needsUpdate = true; Sx.pts.instanceColor.needsUpdate = true;
    Sx.disk.material.opacity = 0.08 * c + 0.2 * fl; for (const [m, a, el, R0, sz] of Sx.gas) { const rr = R0 * (1 - 0.65 * c); m.position.set(Math.cos(a + A * 2) * rr, Math.sin(el) * rr * (1 - 0.8 * fl), Math.sin(a + A * 2) * rr); m.scale.set(sz * (1 - 0.5 * c), sz * (1 - 0.5 * c), 1); m.material.opacity = 0.45 * (1 - fl); m.visible = fl < 0.98; } Sx.disk.rotation.z = -A * 1.2; Sx.disk.scale.setScalar(1 - 0.45 * c + 0.2 * fl);
    const ig = U.ign ?? 0; const cr = 1.5 + 4 * heat + 3 * ig; Sx.core.scale.setScalar(cr); Sx.core.material.color.set(ig > 0 ? '#fff2c0' : '#ff6a2a').lerp(new THREE.Color('#ffe0a0'), Math.min(1, heat)).multiplyScalar(1.2 + 1.6 * heat + 1.2 * ig);
    Sx.halo.scale.set(cr * (3 + 2 * ig), cr * (3 + 2 * ig), 1); Sx.halo.material.opacity = 0.25 + 0.25 * heat + 0.15 * ig; Sx.halo.material.color.set(ig > 0.3 ? '#ffe8a0' : '#ff9a5a');
    const fk = U.flash ?? 0; Sx.flash.visible = fk > 0.005; Sx.flash.scale.setScalar(8 + 50 * (U.wave ?? 0)); Sx.flash.material.opacity = fk * 0.6; const wv = U.wave ?? 0; Sx.ring.visible = wv > 0.001 && wv < 0.999; Sx.ring.scale.setScalar(10 + 220 * wv); Sx.ring.material.opacity = (1 - wv) * 0.9;
    for (const [i, p] of Sx.pl.entries()) { const g = _ss(form * 1.3 - i * 0.1, 0, 0.6); p.G.visible = g > 0.01; const a = p.a0 + A * Math.pow(40 / p.R, 1.5) * 6; p.G.position.set(Math.cos(a) * p.R, 0, Math.sin(a) * p.R); p.p.scale.setScalar(Math.max(0.01, p.s * g)); p.p.rotation.y = t * 0.5; p.o.material.opacity = 0.35 * g; p.o.visible = g > 0.01; } }
  // ---- young Earth ----
  if (SET.ear.visible) { const U = S.ear || {}, Ex = MK.E, oc = U.ocean ?? 0; Ex.E.rotation.y = 0.6 + t * 0.02; Ex.ocean.material.opacity = oc; Ex.land.material.emissiveIntensity = 1.6 * (1 - 0.85 * oc); Ex.cloud.material.opacity = 0.35 + 0.4 * (U.steam ?? 0); Ex.cloud.rotation.y = t * 0.03;
    Ex.atm.material.uniforms.uK.value = 1.6 * (1 - oc); Ex.atm2.material.uniforms.uK.value = 1.8 * oc;
    Ex.ast.forEach((A, i) => { const pre = f < A.t1, p = Ex.astPos(i, f); A.G.visible = pre && f > A.t0 - 30; A.G.position.copy(p); A.G.rotation.set(t * 0.5 + i, t * 0.7, 0); const dir = _V.copy(A.hit).sub(A.s).normalize();
      A.tail.visible = A.G.visible && Math.hypot(C.pos[0] - 12000 - p.x, C.pos[1] - p.y, C.pos[2] - p.z) > Math.max(45, A.sz * 14); if (A.tail.visible) { A.tail.position.copy(p).addScaledVector(dir, -A.sz * 3.6); A.tail.quaternion.setFromUnitVectors(_UP, dir.clone().negate()); A.tail.rotateX(Math.PI); }
      const k = (f - A.t1) / 16; A.fl.visible = k > 0 && k < 1; if (A.fl.visible) { const hp = A.d.clone().multiplyScalar(30.3); A.fl.position.copy(hp); A.fl.scale.setScalar(1 + A.sz * 2 * Math.sqrt(k)); A.fl.material.opacity = (1 - k) * 0.75;
        A.rg.visible = true; A.rg.position.copy(hp); A.rg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), A.d); A.rg.scale.setScalar(2 + A.sz * 6 * k); A.rg.material.opacity = (1 - k) * 0.8; } else A.rg.visible = false;
      const pk = (f - A.t1) / 50; A.puffs.forEach((pm, j) => { pm.visible = pk > 0 && pk < 1; if (!pm.visible) return; const hp = A.d.clone().multiplyScalar(30.6 + 9 * pk * (0.6 + j * 0.15)); const off = new THREE.Vector3(Math.cos(j * 2.4), Math.sin(j * 1.7), Math.sin(j * 2.4)).multiplyScalar(2.5 * pk);
        pm.position.copy(hp).add(off); pm.scale.setScalar(2.5 + A.sz * 2.2 * pk); pm.material.opacity = 0.55 * Math.sin(Math.PI * pk); }); }); }
  // ---- lab ----
  if (SET.lab.visible) { const U = S.lab || {}, L = MK.L; L.mol.rotation.set(U.tilt ?? 0, U.spin ?? 0, 0, 'YXZ'); const cut = U.cut ?? 0, nk = U.neut ?? 0;
    L.hrS.visible = cut < 0.5; L.hrG.visible = cut >= 0.5; L.prot.visible = cut > 0.3; L.orb.visible = cut > 0.3; L.el.visible = cut > 0.3; if (cut > 0.3) { const a = t * 5; L.el.position.set(0.26 * Math.cos(a), 0.26 * Math.sin(a) * Math.cos(1.2), 0.26 * Math.sin(a) * Math.sin(1.2)); }
    L.HR.scale.setScalar(1 + 0.35 * cut); L.neut.visible = nk > 0.001; if (nk > 0.001) { const hp = L.HR.position, st = new THREE.Vector3(2.2, 1.4, 1.2); const k = Math.min(1, nk); const e = k * k * (3 - 2 * k); L.neut.position.set(lerpW(st.x, hp.x + 0.07, e), lerpW(st.y, hp.y + 0.04, e), lerpW(st.z, hp.z + 0.05, e)); L.neut.material.emissiveIntensity = 0.6 * (1 - k) + 0.3; }
    L.prot.position.set(-0.05, -0.02, 0);
    L.scale.visible = !U.noScale; L.beam.rotation.z = -(U.tip ?? 0) * 0.32; for (const p of L.pans) p.PG.rotation.z = (U.tip ?? 0) * 0.32;
    for (let i = 0; i < L.bubV.length; i++) { const [x, z, ph, s] = L.bubV[i]; const y = 0.98 + ((ph + t * 0.12) % 1) * 1.3; _M.compose(_P.set(x, y, z), _Q.identity(), _S.setScalar(s)); L.bub.setMatrixAt(i, _M); } L.bub.instanceMatrix.needsUpdate = true;
    L.fish.forEach((F, i) => { const a = t * (0.4 + i * 0.1) + i * 2; F.position.z = -1.2 + 1.1 * Math.sin(a); F.position.x = 6.0 + 0.5 * Math.cos(a * 0.7 + i); F.rotation.y = Math.cos(a) > 0 ? 0 : Math.PI; });
    const T = U.tubes || [0, 0, 0]; L.tubes.forEach((tb, i) => { const h = i === 0 ? T[0] : T[1]; tb.gd.scale.y = Math.max(0.002, h); tb.wtr.position.y = 0.26 + h; tb.wtr.scale.y = Math.max(0.002, 2.45 - h); tb.lim.visible = i === 1 && (T[2] ?? 0) > 0.01; tb.lim.position.y = 0.26 + 0.75; }); }
  // ---- molecule sea ----
  if (SET.mol.visible) { const Q_ = MK.Q; for (let i = 0; i < Q_.v.length; i++) { const [p, a, b, c, s, sp] = Q_.v[i]; _M.compose(_P.set(p[0] + 0.3 * Math.sin(t * 0.5 + a), p[1] + 0.3 * Math.sin(t * 0.4 + b), p[2]), _Q.setFromEuler(_E.set(a + t * sp, b + t * sp * 0.7, c)), _S.setScalar(s)); Q_.im.setMatrixAt(i, _M); } Q_.im.instanceMatrix.needsUpdate = true;
    Q_.gold.rotation.set(t * 0.4, t * 0.6, 0.3); const gk = (S.mol || {}).glow ?? 1; Q_.gh.material.opacity = 0.25 + 0.5 * gk; Q_.gold.material.emissiveIntensity = 0.3 + 0.6 * gk;
    for (let i = 0; i < Q_.bubV.length; i++) { const [x, y0, z, s, ph] = Q_.bubV[i]; const y = -6 + ((y0 + t * 1.2 + ph * 9) % 30); _M.compose(_P.set(x + 0.3 * Math.sin(t * 2 + ph * 9), y, z), _Q.identity(), _S.setScalar(s)); Q_.bub.setMatrixAt(i, _M); } Q_.bub.instanceMatrix.needsUpdate = true; }
  // ---- beach ----
  if (SET.bch.visible) { const U = S.bch || {}, B = MK.B, gk = U.gold ?? 0; B.seaTex.offset.set(t * 0.004, t * 0.01); B.foam.position.z = -8.4 + 0.5 * Math.sin(t * 1.2); B.foam.material.opacity = 0.45 + 0.25 * Math.sin(t * 1.2 + 1);
    B.gold.material.opacity = 0.62 * gk; B.glint.visible = gk > 0.01; if (B.glint.visible) { for (let i = 0; i < B.glintV.length; i++) { const [x, z, ph, s] = B.glintV[i]; const k = Math.max(0, Math.sin(t * 4 + ph * 5)) ** 2 * gk * (1 + Math.abs(z) / 40); _P.set(x, 0.25, z); _M.lookAt(_V.set(C.pos[0] - BCH_X, C.pos[1], C.pos[2]), _P, _UP); _Q.setFromRotationMatrix(_M); _Q.multiply(_Q2.setFromAxisAngle(_Z1, t * 0.8 + ph)); _M.compose(_P, _Q, _S.set(s * k * 1.4, s * k * 1.4, 1)); B.glint.setMatrixAt(i, _M); } B.glint.instanceMatrix.needsUpdate = true; } }
  // ---- 3D text ----
  for (const [id, G] of Object.entries(MK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
function lerpW(a, b, k) { return a + (b - a) * k; }
window.colCheck = (f) => { const out = []; const A = actorsAt(f, T);
  for (const a of A) { if (a.seat || a.face === 'cam' || a.fx || a.nocol) continue; const r = 0.22 * (a.s || 1); for (const b of MK.COL) { if (a.x + r > b[0] && a.x - r < b[1] && a.z + r * 0.6 > b[4] && a.z - r * 0.6 < b[5] && a.y + 0.05 < b[3] && a.y + 1.8 * (a.s || 1) > b[2] && !(a.y >= b[3] - 0.08)) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: b }); break; } } } return out; };
