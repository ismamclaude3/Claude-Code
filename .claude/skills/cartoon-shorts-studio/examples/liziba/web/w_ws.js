const _V = new THREE.Vector3(), _V2 = new THREE.Vector3();
// arc-length helpers for the monorail path
const ARC = (() => { const P0 = MK.PATH, L = P0.getLength(), N = 2000, xs = []; for (let i = 0; i <= N; i++) xs.push(P0.getPointAt(i / N).x); return { L, uOfX: (x) => { let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] < x) lo = m; else hi = m; } const k = (x - xs[lo]) / Math.max(1e-6, xs[hi] - xs[lo]); return (lo + k) / N; } }; })();
MK.ARC = ARC; window.trainS = (x) => ARC.uOfX(x) * ARC.L;
// toy smash physics (deterministic, re-simulated from t = 0 each frame so it can be scrubbed / rewound)
const toySim = (tp) => { const T = MK.TOY, out = []; const g = -9.8, dt = 1 / 240, IMP = 0.55;
  for (let i = 0; i < T.chunks.length; i++) { const ch = T.chunks[i], h = ch.home; const r = P.rng(1000 + i * 17); let p = h.slice(), rot = [0, 0, 0];
    if (tp > IMP) { const dx = h[0] + 0.32, dy = h[1] - 0.3, dz = h[2] - T.z0; const d = Math.hypot(dx, dy, dz) + 0.05; const hit = Math.max(0, 1 - d / 0.9);
      let v = [1.1 * hit + 0.35 + dx / d * 0.5 + (r() - 0.5) * 0.4, 0.6 + 1.6 * hit * r() + (h[1] > 0.3 ? 0.4 : 0), dz / d * (0.8 + r()) + (r() - 0.5) * 0.6], w = [(r() - 0.5) * 14 * hit, (r() - 0.5) * 10, (r() - 0.5) * 14 * hit];
      const delay = Math.max(0, (h[0] + 0.25) * 0.35); let t = IMP + delay; const half = ch.s[1] / 2;
      while (t < tp) { const s = Math.min(dt, tp - t); v[1] += g * s; p = [p[0] + v[0] * s, p[1] + v[1] * s, p[2] + v[2] * s]; rot = rot.map((a, k) => a + w[k] * s);
        if (p[1] < half) { p[1] = half; if (v[1] < 0) v[1] = -v[1] * 0.28; v[0] *= 0.82; v[2] *= 0.82; w = w.map((a) => a * 0.7); if (Math.abs(v[1]) < 0.05) v[1] = 0; rot[0] = Math.round(rot[0] / (Math.PI / 2)) * (Math.PI / 2) * 0.3 + rot[0] * 0.7; rot[2] = Math.round(rot[2] / (Math.PI / 2)) * (Math.PI / 2) * 0.3 + rot[2] * 0.7; }
        t += s; } }
    out.push([p, rot]); } return out; };
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  skyU.uTs.value = t;
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  // ---- desk ----
  if (SET.desk.visible) { const D = S.desk || {}; const tp = D.toy ?? 0; MK.TOYG.visible = !!D.toyOn; if (MK.TOYG.visible) { const st = toySim(tp); MK.TOY.chunks.forEach((ch, i) => { ch.g.position.set(...st[i][0]); ch.g.rotation.set(...st[i][1]); }); MK.TOYTRAIN.position.x = -1.5 + Math.min(tp, 1.1) * 1.45; }
    MK.BLUE.visible = (D.blue ?? 0) > 0.002; MK.BLUE.scale.set(1, 1, Math.max(0.001, D.blue ?? 0)); MK.BLUE.position.z = 1.75 - (1 - (D.blue ?? 0)) * 1.0; }
  // ---- chongqing ----
  if (SET.cq.visible) { const Q = S.cq || {};
    const nk = Q.night ?? 0; for (const m of MK.NIGHT) m.emissiveIntensity = nk * (m.userData.nightK ?? 1); for (const m of MK.NEON) m.emissiveIntensity = 0.3 + 0.45 * nk;
    // construction time-lapse: floors appear one by one, the newest one grows
    const b = Q.build ?? 1, nf = b * 19; MK.FLG.forEach((G, i) => { const k = Math.max(0, Math.min(1, nf - i)); G.visible = k > 0.001; G.scale.y = 1; if (k < 1 && k > 0) { G.scale.y = Math.max(0.02, k); G.position.y = G.userData.y0 * (1 - G.scale.y); } else G.position.y = 0; });
    MK.CRANE.visible = b > 0.001 && b < 0.999; MK.CRANEJ.rotation.y = t * 0.6; MK.SCAF.visible = b > 0.01 && b < 0.995; MK.SCAF.scale.y = Math.max(0.02, b); MK.FENCE.visible = b < 0.999;
    MK.HOLO.visible = (Q.holo ?? 0) > 0.002; if (MK.HOLO.visible) { const [lm, fm] = MK.HOLO.userData.mats; lm.opacity = Q.holo * (0.75 + 0.25 * Math.sin(t * 5)); fm.opacity = 0.08 * Q.holo; }
    for (const m of MK.CUT) m.visible = !Q.cut; for (const L of MK.PL) L.visible = !!Q.pl;
    // monorail train: s = arc length of the lead car centre; cars trail behind (towards -x)
    const tr = Q.train; for (const car of MK.TRAIN) car.visible = !!tr; if (tr) { MK.TRAIN.forEach((car, k) => { const s = tr.s - k * 15.4, u = Math.min(0.999, Math.max(0.001, s / ARC.L)); const p = MK.PATH.getPointAt(u), tg = MK.PATH.getTangentAt(u); car.position.set(p.x, p.y, p.z); car.rotation.set(0, Math.atan2(-tg.z, tg.x), 0); });
      for (const { T, s } of MK.TYRES) T.rotation.y = -s * tr.s / 0.42; const o = tr.open ?? 0; for (const d of MK.DOORS) { d.way.visible = o > 0.05; d.L1.visible = d.L2.visible = o > 0.01; d.L1.position.x = d.x - 0.24 - o * 0.48; d.L2.position.x = d.x + 0.24 + o * 0.48; } }
    // traffic
    for (const G of MK.CARS) { const u = G.userData, dir = u.lane < 2 ? 1 : -1, z = [18.4, 21, 23.2, 25.8][u.lane], x = ((u.off * 900 + dir * t * u.sp * 12) % 900 + 900) % 900 - 450; G.position.set(x, 0.02, z); G.rotation.y = dir > 0 ? 0 : Math.PI; G.visible = (Q.traffic ?? 1) > 0.5; } }
  // ---- 3D text (world coords) ----
  for (const [id, G] of Object.entries(MK.T3)) { const d = (S.t3 || {})[id]; G.visible = !!d && d.k > 0.001; if (!G.visible) continue; const k = d.k, po = G.userData.parentOff;
    if (d.text && d.text !== G.userData.text) { G.userData.text = d.text; G.userData.draw(d.text); }
    G.position.set(d.p[0] - po[0], d.p[1] - po[1], d.p[2] - po[2]); const ry = d.bill ? Math.atan2(C.pos[0] - d.p[0], C.pos[2] - d.p[2]) : (d.ry || 0); G.rotation.set(d.rx || 0, ry, d.rz || 0, 'YXZ'); const pop = d.pop ?? k; G.scale.set(pop, pop, Math.max(0.02, d.ext ?? k)); }
  shaftU.uT.value = t; shaftS.uT.value = t;
}
function visibleUp(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
// collision check for characters (world AABBs from MK.COL): returns list of actors whose footprint is inside a solid box
window.colCheck = (f) => { const out = []; const A = actorsAt(f, T); for (const a of A) { const r = 0.22; for (const b of MK.COL) { if (a.x + r > b[0] && a.x - r < b[1] && a.z + r * 0.6 > b[4] && a.z - r * 0.6 < b[5] && a.y + 0.05 < b[3] && a.y + 1.8 > b[2] && !(a.y >= b[3] - 0.08)) { out.push({ key: a.key.slice(0, 30), x: +a.x.toFixed(2), y: +a.y.toFixed(2), z: +a.z.toFixed(2), box: b }); break; } } } return out; };
