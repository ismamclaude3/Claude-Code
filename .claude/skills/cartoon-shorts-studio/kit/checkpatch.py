# Glitch checker injected into main.js: window.checkFrame(f) sets the frame's world state and returns a list of problems:
#  cam_close  - camera within MIN m of visible geometry (clipping / camera inside objects)
#  cam_inside - camera enclosed by back faces (inside a solid)
#  card_pen   - a visible solid cuts through a character card's body (person walking through things), only if that spot is visible
#  card_sunk  - the ground/floor is above a card's feet (feet buried) or far below (floating)
#  card_merge - two characters overlap on screen at almost the same depth (they mush together)
CHECK = r"""
// ---------------- glitch checker ----------------
const _rc = new THREE.Raycaster(); _rc.firstHitOnly = false;
const _dirs = []; for (let i = 0; i < 40; i++) { const y = 1 - (i + 0.5) / 40 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; _dirs.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)); }
const solidList = () => { const L = []; scene.traverse((o) => { if (!(o.isMesh || o.isInstancedMesh)) return; let v = o; while (v) { if (!v.visible) return; v = v.parent; }
  if (o === sky || o.userData.sky || o.userData.ndSkip || o.geometry === cardGeo || o.isPoints) return; const m = o.material; if (m && !Array.isArray(m) && ((m.transparent && (m.opacity ?? 1) < 0.9) || m.blending === THREE.AdditiveBlending)) return; if (clouds.includes(o)) return; L.push(o); }); return L; };
const withDouble = (fn) => { const saved = []; scene.traverse((o) => { if (o.material && !Array.isArray(o.material)) { saved.push([o.material, o.material.side]); o.material.side = THREE.DoubleSide; } else if (Array.isArray(o.material)) o.material.forEach((m) => { saved.push([m, m.side]); m.side = THREE.DoubleSide; }); }); try { return fn(); } finally { for (const [m, s] of saved) m.side = s; } };
window.checkFrame = (f, MIN = 0.3) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f); applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0)); camera.fov = C.fov; camera.near = C.near || 0.05; camera.far = C.far || 5000; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f, C); scene.updateMatrixWorld(true);
  const out = []; const solids = solidList(); const cp = camera.position.clone();
  withDouble(() => {
    // camera proximity / inside
    let minD = 1e9, back = 0, hits = 0, near = null; _rc.near = 0; _rc.far = 40;
    for (const d of _dirs) { _rc.set(cp, d); const h = _rc.intersectObjects(solids, false)[0]; if (!h) continue; hits++; if (h.distance < minD) { minD = h.distance; near = h; } const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : null; if (n && n.dot(d) > 0.05) back++; }
    const lim = Math.max(MIN, (C.near || 0.05) * 3); if (minD < lim) out.push({ t: 'cam_close', d: +minD.toFixed(3), obj: near && near.object.material && near.object.material.color ? '#' + near.object.material.color.getHexString() : '?', at: near ? near.point.toArray().map((v) => +v.toFixed(1)) : null });
    if (hits >= 36 && back >= 30) out.push({ t: 'cam_inside', back });
    { _rc.set(cp, new THREE.Vector3(0, 1, 0)); _rc.far = 3000; const hu = _rc.intersectObjects(solids, false)[0]; _rc.set(cp, new THREE.Vector3(0, -1, 0)); const hd = _rc.intersectObjects(solids, false)[0];
      if (hu && hu.face) { const n = hu.face.normal.clone().transformDirection(hu.object.matrixWorld); if (n.y < -0.2 && !hd) out.push({ t: 'cam_under', d: +hu.distance.toFixed(1) }); } }
    // cards
    const acts = actorsAt(f, T).filter((a) => !a.ui && !a.fx && a.pen !== false);
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd); const rects = [];
    for (const a of acts) { const s = a.s || 1, H = 2.25 * s * (a.sy || 1), base = new THREE.Vector3(a.x, a.y, a.z); const toC = cp.clone().sub(base); toC.y = 0; toC.normalize(); const side = new THREE.Vector3(-toC.z, 0, toC.x);
      // body region: half width 0.2*H, from 0.12H to 0.9H
      for (const hk of [0.18, 0.45, 0.72]) { const c0 = base.clone().addScaledVector(new THREE.Vector3(0, 1, 0), hk * H);
        for (const sg of [-1, 1]) { _rc.set(c0, side.clone().multiplyScalar(sg)); _rc.near = 0; _rc.far = 0.17 * H; const h = _rc.intersectObjects(solids, false)[0]; if (!h) continue;
          // visible from camera?
          const v = h.point.clone().sub(cp), dd = v.length(); _rc.set(cp, v.normalize()); _rc.far = dd + 0.5; const hv = _rc.intersectObjects(solids, false)[0]; if (hv && hv.distance < dd - 0.08) continue;
          const pr = h.point.clone().project(camera); if (Math.abs(pr.x) > 1 || Math.abs(pr.y) > 1 || pr.z > 1) continue;
          out.push({ t: 'card_pen', who: a.key.slice(0, 14), at: [+a.x.toFixed(2), +a.y.toFixed(2), +a.z.toFixed(2)], hk, obj: h.object.material && h.object.material.color ? '#' + h.object.material.color.getHexString() : '?' }); break; } }
      // feet vs floor
      if (a.blob !== false && a.ground === undefined) { _rc.set(base.clone().add(new THREE.Vector3(0, 0.6, 0)), new THREE.Vector3(0, -1, 0)); _rc.near = 0; _rc.far = 3; const h = _rc.intersectObjects(solids, false)[0];
        if (h) { const gap = base.y - h.point.y; if (gap < -0.05 || gap > (a.kidHop ? 0.2 : 0.12)) { const pr = base.clone().project(camera); if (Math.abs(pr.x) < 1.05 && Math.abs(pr.y) < 1.05 && pr.z < 1) out.push({ t: 'card_sunk', who: a.key.slice(0, 14), gap: +gap.toFixed(3), at: [+a.x.toFixed(2), +a.z.toFixed(2)] }); } } }
      // screen rect
      const p0 = base.clone().project(camera), p1 = base.clone().add(new THREE.Vector3(0, H * 0.9, 0)).project(camera); if (p0.z > 1 || p0.z < -1) continue; const hw = Math.abs(p1.y - p0.y) * 0.22 * (1920 / 1080) * 1.0;
      rects.push({ x0: p0.x - hw * 0.5625, x1: p0.x + hw * 0.5625, y0: p0.y, y1: p1.y, d: base.distanceTo(cp), who: a.key.slice(0, 10), at: [a.x, a.z] }); }
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) { const A = rects[i], B = rects[j]; const ox = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0), oy = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0); if (ox <= 0 || oy <= 0) continue;
      const ar = Math.min((A.x1 - A.x0) * (A.y1 - A.y0), (B.x1 - B.x0) * (B.y1 - B.y0)); if (ox * oy > 0.35 * ar && Math.abs(A.d - B.d) < 0.3 && Math.max(Math.abs(A.x0), Math.abs(B.x0)) < 1) out.push({ t: 'card_merge', a: A.who, b: B.who, at: A.at.map((v) => +v.toFixed(1)) }); }
  });
  return out; };
window.probe = (f, nx = 0, ny = 0) => { window.checkFrame(f); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx, ny), camera); const L = []; scene.traverse((o) => { if (!(o.isMesh || o.isInstancedMesh)) return; let v = o; while (v) { if (!v.visible) return; v = v.parent; } if (o === sky) return; L.push(o); });
  return { cam: camera.position.toArray().map((v) => +v.toFixed(2)), hits: rc.intersectObjects(L, false).slice(0, 4).map((h) => ({ d: +h.distance.toFixed(2), card: h.object.geometry === cardGeo, key: String(h.object.userData.key || h.object.name || '').slice(0, 40), col: h.object.material && h.object.material.color ? '#' + h.object.material.color.getHexString() : '', p: h.point.toArray().map((v) => +v.toFixed(2)), g: h.object.geometry.type, bb: (() => { const b = new THREE.Box3().setFromObject(h.object); return [b.min.toArray().map((v) => +v.toFixed(1)), b.max.toArray().map((v) => +v.toFixed(1))]; })(), par: h.object.parent && h.object.parent.position.toArray().map((v) => +v.toFixed(1)) })) }; };
"""
def patch(out):
    a = "window.TOTAL = TOTAL;"
    assert out.count(a) == 1
    return out.replace(a, CHECK + "\n" + a)
