const _M = new THREE.Matrix4(), _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _E = new THREE.Euler(), _Z = new THREE.Matrix4().makeScale(0, 0, 0);
const setMine = (m) => { const M_ = MK.MINE; if (Math.abs(m - M_.last) < 1e-4) return; M_.last = m; const L = M_.list;
  for (const c of M_.cells) { const mined = m >= c.mineAt, edge = Math.max(0, Math.min(1, (m - c.mineAt) / 0.04));
    if (!mined) { const [x, y, z] = L.j[c.j]; _M.makeTranslation(x, y, z); M_.J.setMatrixAt(c.j, _M); } else M_.J.setMatrixAt(c.j, _Z);
    for (const [ti, k, tri] of c.t) { if (!mined) { const [x, y, z, s] = L.t[ti][k]; _M.compose(_P.set(x, y, z), _Q.identity(), _S.set(s, s * 0.9, s)); M_.T[ti].setMatrixAt(k, _M); const [a, b, cc, s2] = L.tr[tri]; _M.compose(_P.set(a, b, cc), _Q.identity(), _S.set(s2, s2, s2)); M_.TR.setMatrixAt(tri, _M); } else { M_.T[ti].setMatrixAt(k, _Z); M_.TR.setMatrixAt(tri, _Z); } }
    for (const k of c.p) { if (mined) { const [x, y, z, w, h, ry] = L.p[k]; const hh = h * edge; _M.compose(_P.set(x, y - h / 2 + hh / 2, z), _Q.setFromEuler(_E.set(0, ry, 0)), _S.set(w, Math.max(0.001, hh), w)); M_.P.setMatrixAt(k, _M); } else M_.P.setMatrixAt(k, _Z); } }
  M_.J.instanceMatrix.needsUpdate = true; M_.T.forEach((t) => (t.instanceMatrix.needsUpdate = true)); M_.TR.instanceMatrix.needsUpdate = true; M_.P.instanceMatrix.needsUpdate = true; };
const ringPos = (u, r) => { const a = u * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r, a]; };
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  for (const m of MK.FLAGS) { if (!m.parent || !visibleUp(m)) continue; const a = m.geometry.attributes.position, b = m.userData.base, w = m.userData.w; for (let i = 0; i < a.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], u = x / w; a.setZ(i, Math.sin(u * 7 - t * 6 + y * 0.6 / w) * w * 0.07 * u + Math.sin(u * 3 - t * 3.1) * w * 0.03 * u); a.setY(i, y - u * u * w * 0.03); } a.needsUpdate = true; a.needsUpdate = true; m.geometry.computeVertexNormals(); }
  // ---- desk ----
  if (SET.desk.visible) { const D = S.desk || {}; for (const [k, G] of Object.entries(MK.PINS)) G.scale.setScalar(Math.max(0.001, (D.pins || {})[k] ?? 0));
    Object.entries(MK.ROUTES).forEach(([k, R], i) => { const v = (D.route || {})[k] ?? 0; R.segs.children.forEach((m) => { m.visible = m.userData.u < v; }); const sh = MK.SHIPS[i]; sh.visible = v > 0.05 && v < 1.6; if (sh.visible) { const u = Math.min(0.999, Math.max(0.001, ((t * 0.18 + i * 0.3) % 1))), p = R.cu.getPointAt(u), q = R.cu.getPointAt(Math.min(1, u + 0.01)); sh.position.set(p.x, 0.012, p.z); sh.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); } });
    const fill = D.coins ?? 0, drain = D.drain ?? 0, n = MK.COINS.length; for (let i = 0; i < n; i++) { const [x, y, z, rx, rz] = MK.COINS[i]; const on = i < fill * n; if (!on) { MK.COINIM.setMatrixAt(i, _Z); continue; } const fallK = Math.max(0, Math.min(1, drain * 1.6 - (1 - i / n) * 0.6)); const yy = y - fallK * (y + 0.4); const sc = fallK > 0.95 ? 0 : 1;
      _M.compose(_P.set(x * (1 - fallK * 0.8), Math.max(-0.5, yy), z), _Q.setFromEuler(_E.set(rx + fallK * 6, 0, rz)), _S.set(sc, sc, sc)); MK.COINIM.setMatrixAt(i, _M); } MK.COINIM.instanceMatrix.needsUpdate = true; MK.CRACK.visible = drain > 0.05; MK.SAFE.visible = (D.safe ?? 0) > 0.5;
    MK.POD.visible = (D.pod ?? 0) > 0.001; MK.BARS.forEach((b, i) => { b.G.scale.y = Math.max(0.001, b.h * Math.max(0, Math.min(1, (D.pod ?? 0) * 1.4 - i * 0.2))); }); }
  // ---- island ----
  if (SET.isl.visible) { const I = S.isl || {}; setMine(I.mine ?? 0);
    MK.DIG.forEach((d, k) => { d.G.visible = !!I.dig; if (!d.G.visible) return; const a = 0.4 + k * 0.9, rr = 120 + (k % 3) * 60; d.G.position.set(Math.cos(a) * rr, PLY - 6, Math.sin(a) * rr); d.G.rotation.y = -a + Math.sin(t * 0.4 + k); d.A.rotation.z = 0.25 + 0.3 * Math.sin(t * 2.2 + k); d.A2.rotation.z = -0.4 + 0.5 * Math.sin(t * 2.2 + k + 1); });
    MK.TRUCKS.forEach((T, k) => { T.visible = !!I.dig; if (!T.visible) return; const u = (t * 0.035 + T.userData.off) % 1, [x, z, a] = ringPos(u, 200 + (k % 2) * 70); T.position.set(x, PLY - 6, z); T.rotation.y = -a - Math.PI; });
    for (const G of MK.CARS) { const u = ((G.userData.off + t * 0.004 * G.userData.sp * (G.userData.lane ? 1 : -1)) % 1 + 1) % 1, rr = G.userData.lane ? 386 : 382, [x, z, a] = ringPos(u, rr); G.position.set(x, 0.42, z); G.rotation.y = -a + (G.userData.lane ? -Math.PI / 2 : Math.PI / 2); G.visible = I.traffic !== 0; }
    MK.HERO.visible = I.hero != null; if (MK.HERO.visible) { const [x, z, a] = ringPos(I.hero, 386); MK.HERO.position.set(x, 0.42, z); MK.HERO.rotation.y = -a - Math.PI / 2; }
    MK.HOLD.scale.y = 0.05 + (I.hold ?? 0); MK.HOLD.position.y = 5.5 + 0.25 * (I.hold ?? 0) * 8; MK.OSIGN2.visible = !!I.nauruCo; MK.OSIGN.visible = !I.nauruCo; const fl = I.flag ?? 1; MK.NFLAG.userData.cloth.position.y = 6 * 0.5 + (6 * 0.5 + 7 * 0.3) * fl; }
  // ---- lab ----
  if (SET.lab.visible) { const L = S.lab || {}; const h = Math.max(0.02, (L.layer ?? 0) * 9); MK.LAYER.scale.y = h; MK.LABTOP.position.y = 10.15 + h; const k = L.harden ?? 0; MK.LAYERM.color.setRGB(1 - 0.12 * k, 1 - 0.2 * k, 1 - 0.42 * k); }
  // ---- 3D text ----
  for (const [id, G] of Object.entries(MK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
function visibleUp(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
window.colCheck = (f) => { const out = []; const A = actorsAt(f, T); for (const a of A) { const r = 0.22; for (const b of MK.COL) { if (a.x + r > b[0] && a.x - r < b[1] && a.z + r * 0.6 > b[4] && a.z - r * 0.6 < b[5] && a.y + 0.05 < b[3] && a.y + 1.8 > b[2] && !(a.y >= b[3] - 0.08)) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: b }); break; } } for (const [cx, cz, hw, hd, ry, y0, y1] of MK.OCOL) { const dx = a.x - cx, dz = a.z - cz, c = Math.cos(ry), s = Math.sin(ry); const lx = dx * c - dz * s, lz = dx * s + dz * c; if (Math.abs(lx) < hw + r && Math.abs(lz) < hd + r * 0.6 && a.y < y1 && a.y + 1.8 > y0) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: [cx, cz, hw, hd] }); break; } } } return out; };
