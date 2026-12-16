// =====================================================================================
// ---------- world ----------  "Why the Sky Is Blue but Sunsets Are Red"
// SET.meadow (0,0,0)        hilltop meadow, lake, trees, kid on a picnic blanket, painter on a giant ladder
// SET.desk   (20000,0,0)    notebook with the sketch, glass prism, torch beam, rainbow fan
// SET.air    (8000,0,0)     zoomed-in air: molecules + photon streams, observer on a little meadow disc
// SET.globe  (-8000,0,0)    earth + atmosphere shell, sun, noon vs sunset light paths
// SET.mars   (16000,0,0)    red desert, rover, butterscotch sky
// =====================================================================================
const SK = {}; window.SK = SK;
const COLS = ['#8a3ad8', '#3a5ae8', '#3ab8e8', '#3ac85a', '#f2d23a', '#f2902a', '#e2363b'];
const gp = (w, d, mat, x, y, z, tu, parent) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, parent, { cast: false }); m.rotation.x = -Math.PI / 2; const u = m.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / tu, u.getY(i) * d / tu); return m; };
const flowersT = (seed = 3, base = '#3f6a2e') => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5000; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(120,170,80,.45)' : 'rgba(30,60,25,.45)'; g.lineWidth = 2; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - 6 - r() * 6); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = pick(r, ['#ffffff', '#ffe04a', '#e86ab8', '#8ab8ff']); g.beginPath(); g.arc(r() * 512, r() * 512, 2.6, 0, 7); g.fill(); } return c; };
const linedT = () => { const [c, g] = cvs(1024, 1024); g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = 'rgba(80,120,200,.35)'; g.lineWidth = 3; for (let y = 120; y < 1024; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); } g.strokeStyle = 'rgba(220,60,60,.45)'; g.beginPath(); g.moveTo(110, 0); g.lineTo(110, 1024); g.stroke(); return c; };
const pageRT = () => { const c = linedT(), g = c.getContext('2d'); g.strokeStyle = '#2a2a40'; g.lineWidth = 6; g.beginPath(); g.moveTo(420, 520); g.lineTo(560, 300); g.lineTo(700, 520); g.closePath(); g.stroke(); g.fillStyle = '#2a2a40'; g.font = 'italic 56px "Comic Relief"'; g.fillText('white light =', 170, 200); g.fillText('every colour!', 520, 900);
  COLS.forEach((col, i) => { g.strokeStyle = col; g.lineWidth = 10; g.beginPath(); g.moveTo(640, 440); g.lineTo(980, 560 + i * 40); g.stroke(); }); g.strokeStyle = '#d8d0b0'; g.lineWidth = 12; g.beginPath(); g.moveTo(140, 400); g.lineTo(480, 430); g.stroke(); return c; };
const marsT = (seed = 4) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = '#b8643a'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '90,40,20' : '230,150,100'},${r() * 0.14})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 1 + r() * 10, 1 + r() * 5, r() * 3, 0, 7); g.fill(); } return c; };
const earthT = () => { const W = 2048, H = 1024, [c, g] = cvs(W, H), r = P.rng(17); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1d4f96'); gr.addColorStop(0.5, '#2373be'); gr.addColorStop(1, '#1d4f96'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const X = (lo) => (lo + 180) / 360 * W, Y = (la) => (90 - la) / 180 * H; for (const k in S6.LAND) { const pts = S6.LAND[k]; g.beginPath(); pts.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); g.closePath(); g.fillStyle = '#4f8a3e'; g.fill(); }
  g.fillStyle = 'rgba(244,248,255,.95)'; g.fillRect(0, 0, W, 60); g.fillRect(0, H - 80, W, 80); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.4})`; g.beginPath(); g.ellipse(r() * W, r() * H, 20 + r() * 60, 8 + r() * 20, 0, 0, 7); g.fill(); } return c; };
const SM = {
  grass: tiled(flowersT(3), 4, 4, 0.2), grassD: tiled(flowersT(4, '#355a28'), 30, 30, 0.1), water: shiny({ color: '#4a8ac0', roughness: 0.06, emissive: new THREE.Color('#1a4a7a'), emissiveIntensity: 0.15 }), trunk: toon({ color: '#5a4636' }), leaf: toon({ color: '#2f5a28' }), leafD: toon({ color: '#264a22' }), leafL: toon({ color: '#3a6a30' }),
  blanket: toon({ map: tx((() => { const [c, g] = cvs(256, 256); for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) { g.fillStyle = ((x + y) / 32) % 2 ? '#e2363b' : '#f6f2ea'; g.fillRect(x, y, 32, 32); } return c; })()) }), alu: shiny({ color: '#c8ccd4' }), bucket: shiny({ color: '#3a7ad8' }), white: toon({ color: '#f4f2ec' }), black: toon({ color: '#1e1e22' }),
  desk: tiled(S5.woodGrain(14, '#7a4a2a'), 2, 2, 0.1), page: toon({ map: tx(linedT()) }), pageR: toon({ map: tx(pageRT()) }), cover: toon({ color: '#2f5a9c' }),
  prism: new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: 0.42, roughness: 0.02, metalness: 0, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), beam: new THREE.MeshBasicMaterial({ color: new THREE.Color('#fffaf0').multiplyScalar(2.2), transparent: true, opacity: 0.85, depthWrite: false }),
  mars: tiled(marsT(4), 6, 6, 0.3), marsD: tiled(marsT(5), 40, 40, 0.2), rock: toon({ color: '#8a4a2e' }), rover: toon({ color: '#e8e4dc' }), roverD: toon({ color: '#4a4a52' }), solar: toon({ color: '#2a3a7a' }),
  earth: toon({ map: clampTex(earthT()), roughness: 0.85 }), atm: new THREE.MeshBasicMaterial({ color: new THREE.Color('#6ab8ff').multiplyScalar(1.2), transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }), sunM: glowM('#fff4c8', 3.2), path: new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0c8').multiplyScalar(1.6), transparent: true, opacity: 0.55, depthWrite: false }),
  molN: toon({ color: '#9ab0d8', emissive: new THREE.Color('#3a4a7a'), emissiveIntensity: 0.4 }), molO: toon({ color: '#e87a6a', emissive: new THREE.Color('#6a2a2a'), emissiveIntensity: 0.4 }),
};
// ---------------- 3D text ----------------
SK.T3 = {};
const text3d = (id, text, o, parent) => { const [c, g] = cvs(o.cw || 2048, o.ch || 512); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const draw = (t) => { g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = c.height * 0.86; g.font = `900 ${s}px "Anton", sans-serif`;
    while (g.measureText(t).width > c.width * 0.96 && s > 20) { s -= 8; g.font = `900 ${s}px "Anton", sans-serif`; } g.fillText(t, c.width / 2, c.height * 0.54); tex.needsUpdate = true; };
  draw(text); const G = group(0, 0, 0, parent); const H = o.size, Wd = H * c.width / c.height, N = o.layers || 18, dep = o.depth ?? H * 0.22;
  const faceM = toon({ map: tex, color: o.face || '#ffffff', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.35, metalness: 0.1, envK: 1.2, emissive: new THREE.Color(o.face || '#ffffff'), emissiveIntensity: o.glow ?? 0.25, emissiveMap: tex });
  const sideM = toon({ map: tex, color: o.side || '#20243a', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.5 });
  const depthM = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 }); const geo = new THREE.PlaneGeometry(Wd, H);
  for (let i = 0; i < N; i++) { const m = add(geo, i === N - 1 ? faceM : sideM, 0, 0, dep * (i / (N - 1) - 1), G, { cast: true }); m.customDepthMaterial = depthM; }
  G.visible = false; G.userData = { draw, text, H, parentOff: parent.position.toArray() }; SK.T3[id] = G; return G; };
const tree = (x, z, y0, s, parent) => { const G = group(x, y0, z, parent); G.scale.setScalar(s); add(cyl(0.22, 0.32, 3.4, 7), SM.trunk, 0, 1.7, 0, G); const r = P.rng(Math.round(x * 3 + z * 7)); for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = 0.6 + r() * 1.2; add(new THREE.IcosahedronGeometry(1.3 + r() * 0.8, 1), [SM.leaf, SM.leafD, SM.leafL][i % 3], Math.cos(a) * d, 4.4 + r() * 1.6, Math.sin(a) * d, G); } return G; };
// =====================================================================================
// MEADOW
// =====================================================================================
const MEADOW = group(0, 0, 0); SET.meadow = MEADOW;
const mY0 = (x, z) => { const r = Math.hypot(x, z); return (r > 14 ? -(r - 14) * 0.03 : 0) + 30 * Math.max(0, Math.min(1, (r - 300) / 600)) * (0.5 + 0.5 * Math.sin(x * 0.006) * Math.cos(z * 0.007)); };
const LAKE = [-60, -140], LAKE_Y = mY0(-60, -140) - 0.4; const mY = (x, z) => { const e = Math.hypot((x - LAKE[0]) / 48, (z - LAKE[1]) / 30); const b = mY0(x, z); return e < 1.25 ? Math.min(b, LAKE_Y - 0.6 + Math.max(0, e - 1) * 12) * (e < 1 ? 1 : 1) + (e >= 1 ? 0 : 0) : b; };
{ const N = 140, S = 3000, pos = [], uv = [], idx = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, v = j / N * 2 - 1, x = Math.sign(u) * u * u * S / 2, z = Math.sign(v) * v * v * S / 2; pos.push(x, mY(x, z), z); uv.push(x / 6, z / 6); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; idx.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = toon({ map: tx(flowersT(3), 1, 1) }); m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; add(g, m, 0, 0, 0, MEADOW, { cast: false }); }
{ const L = add(new THREE.CircleGeometry(30, 48), SM.water, LAKE[0], LAKE_Y, LAKE[1], MEADOW, { cast: false }); L.rotation.x = -Math.PI / 2; L.scale.set(1.6, 1, 1); }
{ const r = P.rng(9); for (let i = 0; i < 70; i++) { const a = r() * 6.283, d = 30 + r() * 260; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 16 && z < 0 && z > -60) continue; if (Math.hypot((x - LAKE[0]) / 52, (z - LAKE[1]) / 34) < 1) continue; tree(x, z, mY(x, z), 0.9 + r() * 0.9, MEADOW); } }
// picnic blanket, basket, the giant ladder + paint bucket
wb(-1.4, 1.4, 0, 0.02, -1.0, 1.0, SM.blanket, MEADOW, { cast: false }); wb(1.6, 2.2, 0, 0.4, -0.7, -0.2, toon({ color: '#b8864a' }), MEADOW);
SK.LADDER = (() => { const G = group(4.2, 0, -4.0, MEADOW); G.rotation.x = -0.08; for (const s of [-1, 1]) add(cyl(0.05, 0.05, 13, 8), SM.alu, s * 0.45, 6.5, 0, G); for (let y = 0.4; y < 12.8; y += 0.42) add(cyl(0.03, 0.03, 0.9, 6), SM.alu, 0, y, 0, G).rotation.z = Math.PI / 2; return G; })();
{ const B = group(5.4, 0, -3.2, MEADOW); add(cyl(0.22, 0.2, 0.36, 16), SM.bucket, 0, 0.18, 0, B); add(new THREE.PlaneGeometry(0.36, 0.2), toon({ map: tx(signTex(['SKY BLUE'], '#ffffff', '#2f5aa8', 256, 140)) }), 0, 0.2, 0.215, B, { cast: false }); add(cyl(0.21, 0.21, 0.01, 16), toon({ color: '#4a8ae8' }), 0, 0.36, 0, B); }
text3d('np', 'NOT PAINT!', { size: 2.2, depth: 0.5, face: '#ff6a5a', side: '#5a1a14', layers: 18, cw: 2048, glow: 0.35 }, MEADOW);
// =====================================================================================
// DESK: notebook, sketch, prism, torch, beam, rainbow
// =====================================================================================
const DESK = group(20000, 0, 0); SET.desk = DESK;
{ wb(-3, 3, -0.3, 0, -2, 2, SM.desk, DESK); wb(-12, 12, -2, 6, -6.0, -5.8, tiled(S5.wallPaint(31, '#dfe6ee', '#cfd8e2'), 3, 3, 0.02), DESK);
  wb(-0.62, 0.62, 0, 0.012, -0.42, 0.42, SM.cover, DESK); const pl = add(new THREE.PlaneGeometry(0.58, 0.8), SM.page, -0.3, 0.014, 0, DESK, { cast: false }); pl.rotation.x = -Math.PI / 2; const pr = add(new THREE.PlaneGeometry(0.58, 0.8), SM.pageR, 0.3, 0.014, 0, DESK, { cast: false }); pr.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 8; i++) add(new THREE.TorusGeometry(0.018, 0.004, 6, 12), SM.alu, 0, 0.016, -0.35 + i * 0.1, DESK).rotation.y = Math.PI / 2; }
SK.PHOTO_P = [-0.3 + 20000, 0.016, -0.02]; SK.PHOTO_H = 0.48;
const loadImg = async (src) => { try { const im = new Image(); im.src = src; await im.decode(); return im; } catch (e) { const [c, g] = cvs(540, 960); g.fillStyle = '#e8e0cc'; g.fillRect(0, 0, 540, 960); return c; } };
const PHOTO_IM = await loadImg('tex/photo.jpg');
{ const t = new THREE.Texture(PHOTO_IM); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; const m = add(new THREE.PlaneGeometry(0.27, 0.48), toon({ map: t, roughness: 0.95, envK: 0.3 }), -0.3, 0.016, -0.02, DESK, { cast: false }); m.rotation.x = -Math.PI / 2; }
SK.PRISM = (() => { const s = new THREE.Shape(); s.moveTo(-0.06, 0); s.lineTo(0.06, 0); s.lineTo(0, 0.104); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }); g.translate(0, 0, -0.06); const m = add(g, SM.prism, 0.32, 0.014, -0.06, DESK, { cast: false }); m.rotation.y = Math.PI / 2; return m; })();
{ const T = group(0.75, 0.04, -0.12, DESK); T.rotation.y = 0.15; const b = add(cyl(0.028, 0.028, 0.2, 14), SM.black, 0, 0, 0, T); b.rotation.z = Math.PI / 2; add(cyl(0.038, 0.03, 0.05, 14), SM.alu, -0.12, 0, 0, T).rotation.z = Math.PI / 2; add(new THREE.CircleGeometry(0.034, 14), glowM('#fffaf0', 2.6), -0.146, 0, 0, T, { cast: false }).rotation.y = -Math.PI / 2; }
SK.BEAM = (() => { const g = cyl(0.012, 0.012, 1, 10); g.translate(0, 0.5, 0); const m = add(g, SM.beam, 0.61, 0.045, -0.1, DESK, { cast: false }); m.rotation.z = Math.PI / 2 - 0.02; m.rotation.y = 0.04; m.scale.y = 0.26; m.userData.ndSkip = true; return m; })();
SK.FAN = COLS.map((col, i) => { const g = new THREE.PlaneGeometry(1, 0.012); g.translate(-0.5, 0, 0); const m = add(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.6), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }), 0.31, 0.05, -0.08, DESK, { cast: false }); m.rotation.set(-Math.PI / 2 + 0.25, 0, 0.18 + i * 0.045); m.scale.x = 0.0; m.userData.ndSkip = true; return m; });
// =====================================================================================
// AIR: molecules + photons + observer disc
// =====================================================================================
const AIR = group(8000, 0, 0); SET.air = AIR;
{ const sky = add(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ color: '#0e1640', side: THREE.BackSide, fog: false }), 0, 0, 0, AIR, { cast: false }); sky.userData.ndSkip = true;
  const disc = add(cyl(14, 13, 2, 48), toon({ map: tx(flowersT(5)) }), 0, -1, 0, AIR); for (let i = 0; i < 5; i++) tree(Math.cos(i * 1.3) * 10, Math.sin(i * 1.3) * 10, 0, 0.6, AIR);
  const r = P.rng(21), sph = new THREE.SphereGeometry(0.42, 14, 10), bond = cyl(0.12, 0.12, 0.7, 8); SK.MOL = []; for (let i = 0; i < 420; i++) { const x = (r() - 0.5) * 90, y = 8 + r() * 60, z = (r() - 0.5) * 70; const a = r() * 3, b = r() * 3, o = r() < 0.22, mat = o ? SM.molO : SM.molN;
    const dx = Math.cos(a) * Math.cos(b) * 0.38, dy = Math.sin(b) * 0.38, dz = Math.sin(a) * Math.cos(b) * 0.38; inst('molA', sph, mat, x + dx, y + dy, z + dz, 0, 1, 1, 1, 0, 0, null, AIR); inst('molB', sph, mat, x - dx, y - dy, z - dz, 0, 1, 1, 1, 0, 0, null, AIR); SK.MOL.push([x, y, z]); }
  SK.HITM = [1, 34, 0]; }
SK.PH = (() => { const N = 900, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), N); const c = new THREE.Color(), r = P.rng(33); m.userData.d = [];
  for (let i = 0; i < N; i++) { const k = i % 7; c.set(COLS[k]).multiplyScalar(1.8); m.setColorAt(i, c); m.userData.d.push({ k, o: r(), y0: 10 + r() * 60, z0: (r() - 0.5) * 60, hit: 0.25 + r() * 0.6, dir: [r() - 0.5, r() - 0.5, r() - 0.5], sp: 0.9 + r() * 0.3 }); }
  m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.userData.ndSkip = true; AIR.add(m); return m; })();
text3d('blue', 'BLUE', { size: 4, depth: 0.8, face: '#5a8aff', side: '#0a1a5a', layers: 18, cw: 1536, glow: 0.5 }, AIR);
text3d('red', 'RED', { size: 4, depth: 0.8, face: '#ff5a4a', side: '#5a0a0a', layers: 18, cw: 1536, glow: 0.5 }, AIR);
// =====================================================================================
// GLOBE
// =====================================================================================
const GLOBE = group(-8000, 0, 0); SET.globe = GLOBE;
{ const sky = add(new THREE.SphereGeometry(1500, 32, 16), new THREE.MeshBasicMaterial({ color: '#02040e', side: THREE.BackSide, fog: false }), 0, 0, 0, GLOBE, { cast: false }); sky.userData.ndSkip = true;
  SK.EARTH = add(new THREE.SphereGeometry(40, 64, 32), SM.earth, 0, 0, 0, GLOBE); const atm = add(new THREE.SphereGeometry(46, 64, 32), SM.atm, 0, 0, 0, GLOBE, { cast: false }); atm.userData.ndSkip = true;
  SK.SUN = add(new THREE.SphereGeometry(24, 32, 16), SM.sunM, -420, 0, 0, GLOBE, { cast: false });
  // the two light paths: noon (sun overhead at (-40,0,0)) and sunset (grazing to (0,40,0))
  const tube = (a, b) => { const g = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(...a), new THREE.Vector3(...b)), 8, 0.35, 8, false); const m = add(g, SM.path, 0, 0, 0, GLOBE, { cast: false }); m.userData.ndSkip = true; return m; };
  SK.PATHN = tube([-90, 0, 0], [-40.4, 0, 0]); SK.PATHS = tube([-90, 40.4, 0], [0, 40.4, 0]);
  for (const p of [[-40.2, 0, 0]]) add(new THREE.SphereGeometry(0.8, 12, 10), toon({ color: '#ffd84a', emissive: new THREE.Color('#ffb020'), emissiveIntensity: 0.6 }), ...p, GLOBE); }
SK.GPH = (() => { const N = 240, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), N); const c = new THREE.Color(), r = P.rng(44); m.userData.d = [];
  for (let i = 0; i < N; i++) { const k = i % 7; c.set(COLS[k]).multiplyScalar(1.8); m.setColorAt(i, c); m.userData.d.push({ k, o: r(), path: i % 2, out: [r() - 0.3, 0.6 + r(), r() - 0.5], at: 0.15 + r() * 0.7 }); } m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.userData.ndSkip = true; GLOBE.add(m); return m; })();
text3d('more', 'MORE AIR', { size: 6, depth: 1.2, face: '#ffd84a', side: '#6a4a10', layers: 18, cw: 2048, glow: 0.4 }, GLOBE);
// =====================================================================================
// MARS
// =====================================================================================
const MARS = group(16000, 0, 0); SET.mars = MARS;
{ const N = 120, S = 3000, pos = [], uv = [], idx = []; const hY = (x, z) => 0.4 * Math.sin(x * 0.07) * Math.cos(z * 0.06) + 40 * Math.max(0, Math.min(1, (Math.hypot(x, z) - 200) / 800)) * (0.5 + 0.5 * Math.sin(x * 0.005) * Math.cos(z * 0.004));
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, v = j / N * 2 - 1, x = Math.sign(u) * u * u * S / 2, z = Math.sign(v) * v * v * S / 2; pos.push(x, hY(x, z), z); uv.push(x / 6, z / 6); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; idx.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = toon({ map: tx(marsT(4), 1, 1) }); m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; add(g, m, 0, 0, 0, MARS, { cast: false });
  const r = P.rng(7); for (let i = 0; i < 160; i++) { const a = r() * 6.283, d = 4 + r() * 200, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 3 && Math.abs(z) < 5) continue; const k = add(new THREE.IcosahedronGeometry(0.2 + r() * (d > 40 ? 3 : 0.8), 0), SM.rock, x, 0, z, MARS); k.scale.y = 0.5 + r() * 0.4; k.rotation.y = r() * 3; }
  // rover (generic)
  const R = group(-4, 0, -3, MARS); R.rotation.y = 0.6; wb(-1.1, 1.1, 0.8, 1.4, -0.7, 0.7, SM.rover, R); for (const x of [-0.9, 0, 0.9]) for (const s of [-1, 1]) { const w = add(cyl(0.32, 0.32, 0.24, 14), SM.roverD, x, 0.32, s * 0.85, R); w.rotation.x = Math.PI / 2; }
  add(cyl(0.05, 0.05, 1.2, 8), SM.roverD, 0.7, 2.0, 0.3, R); wb(0.5, 0.9, 2.5, 2.8, 0.1, 0.5, SM.rover, R); wb(-1.0, 0.4, 1.4, 1.46, -0.8, 0.8, SM.solar, R); }
text3d('blues', 'BLUE SUNSETS', { size: 1.2, depth: 0.3, face: '#7fc8ff', side: '#0a2a5a', layers: 18, cw: 2560, glow: 0.45 }, MARS);
SK.X = {};
flushInst();
