// =====================================================================================
// ---------- world ----------  "Narayanganj: The City That Wrapped the World in Jute"
// SET.city  (0,0,0)       the Shitalakshya (x 40..170, flowing along z); west bank: Narayanganj city (modern) with the Arribs lane,
//                         or the 1766 riverside market, or the 1800s jute port; east bank: Adamjee Jute Mill / empty land / Adamjee EPZ
// SET.field (-6000,0,0)   jute fields, retting pond, drying racks, canal with a country boat
// SET.loom  (6000,0,0)    the mill's loom hall
// SET.desk  (20000,0,0)   antique world map (Dundee, Kolkata, Narayanganj), routes, inset town sketch
// =====================================================================================
const NJ = {}; window.NJ = NJ;
const sst = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gp = (w, d, mat, x, y, z, tu, parent) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, parent, { cast: false }); m.rotation.x = -Math.PI / 2; const u = m.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / tu, u.getY(i) * d / tu); return m; };
// ---------------- painters ----------------
const riverT = (seed = 3) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = '#4a7a7e'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,140,100' : '40,80,96'},${0.14 + r() * 0.14})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 40 + r() * 90, 8 + r() * 18, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 220; i++) { const x = r() * 512, y = r() * 512, l = 8 + r() * 24; g.strokeStyle = `rgba(220,235,210,${0.18 + r() * 0.3})`; g.lineWidth = 1.5 + r() * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3, x + l, y); g.stroke(); } return c; };
const concT = (seed, base) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.6 ? '60,50,40' : '255,255,255'},${r() * 0.07})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 2 + r() * 16, 2 + r() * 10, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(70,60,50,${0.05 + r() * 0.08})`; const x = r() * 512; g.fillRect(x, r() * 300, 6 + r() * 20, 120 + r() * 200); } return c; };
const tinT = (col) => { const [c, g] = cvs(256, 256), r = P.rng(5); g.fillStyle = col; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 16) { g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x, 0, 4, 256); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 8, 0, 4, 256); } for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(140,70,30,${r() * 0.25})`; g.beginPath(); g.ellipse(r() * 256, r() * 256, 4 + r() * 20, 2 + r() * 8, 0, 0, 7); g.fill(); } return c; };
const juteT = (seed = 4) => { const [c, g] = cvs(256, 256), r = P.rng(seed); g.fillStyle = '#c8a058'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? '255,230,160' : '130,90,40'},${0.25 + r() * 0.3})`; g.lineWidth = 1 + r() * 2; const x = r() * 256; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 10, 256); g.stroke(); } return c; };
const hessT = (seed = 5) => { const [c, g] = cvs(256, 256); g.fillStyle = '#b08a52'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 6) { g.fillStyle = 'rgba(80,50,20,.25)'; g.fillRect(i, 0, 2, 256); g.fillRect(0, i, 256, 2); } return c; };
const plasT = () => { const [c, g] = cvs(256, 256); g.fillStyle = '#e8eef4'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 8) { g.fillStyle = 'rgba(90,120,160,.18)'; g.fillRect(i, 0, 3, 256); g.fillRect(0, i, 256, 3); } g.fillStyle = '#3a6ad8'; g.fillRect(0, 100, 256, 26); g.fillRect(0, 140, 256, 10); return c; };
const brickT = (seed, base) => S5.brick(seed, base, 0.3);
const sawT = () => { const [c, g] = cvs(512, 512); g.fillStyle = '#7a7e86'; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 16) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, 0, 4, 512); } return c; };
const bnSignT = (bn, en, bg, fg, w = 1024, h = 256) => { const [c, g] = cvs(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = h * (en ? 0.46 : 0.6); g.font = `bold ${s}px FreeSans`; while (g.measureText(bn).width > w * 0.92 && s > 10) { s -= 4; g.font = `bold ${s}px FreeSans`; } g.fillText(bn, w / 2, en ? h * 0.36 : h * 0.52);
  if (en) { let s2 = h * 0.26; g.font = `${s2}px "Anton"`; while (g.measureText(en).width > w * 0.9 && s2 > 8) { s2 -= 2; g.font = `${s2}px "Anton"`; } g.fillText(en, w / 2, h * 0.76); } return c; };
const gateT = () => { const [c, g] = cvs(512, 512); g.fillStyle = '#e8e2d6'; g.fillRect(0, 0, 512, 512); const tri = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  for (let k = 0; k < 2; k++) { const y0 = k * 256; tri([[0, y0], [256, y0], [0, y0 + 256]], '#6a4a38'); tri([[256, y0 + 256], [512, y0 + 256], [512, y0]], '#6a4a38'); tri([[128, y0 + 60], [200, y0 + 128], [128, y0 + 196], [56, y0 + 128]], '#2a2420'); tri([[384, y0 + 60], [456, y0 + 128], [384, y0 + 196], [312, y0 + 128]], '#e8e2d6'); }
  g.strokeStyle = '#2a2420'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 502); g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.stroke(); return c; };
const posterWallT = () => { const [c, g] = cvs(512, 512), r = P.rng(8); g.fillStyle = '#8a5a3a'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '40,30,20' : '200,150,100'},${r() * 0.2})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 4 + r() * 30, 3 + r() * 20, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 9; i++) { g.fillStyle = pick(r, ['#f4f0e4', '#ffe8a0', '#dfe8f0']); const x = r() * 440, y = 120 + r() * 300; g.fillRect(x, y, 60 + r() * 40, 80 + r() * 40); g.fillStyle = 'rgba(30,30,30,.6)'; for (let k = 0; k < 4; k++) g.fillRect(x + 8, y + 12 + k * 16, 50, 6); } return c; };
const mapT = () => { const W = 4096, H = 2048, [c, g] = cvs(W, H), r = P.rng(11); const L0 = -15, L1 = 100, A0 = 5, A1 = 62; const X = (lo) => (lo - L0) / (L1 - L0) * W, Y = (la) => (A1 - la) / (A1 - A0) * H;
  g.fillStyle = '#b8d0c8'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '90,110,100' : '255,255,255'},${r() * 0.05})`; g.fillRect(r() * W, r() * H, 3, 2); }
  for (const k in S6.LAND) { const pts = S6.LAND[k]; g.beginPath(); pts.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); g.closePath(); g.fillStyle = '#e8d8b0'; g.fill(); g.strokeStyle = '#8a6a44'; g.lineWidth = 5; g.stroke(); }
  for (const k of ['caspian']) { const pts = S6.LAND[k] || S6.SEAS?.[k]; if (!pts) continue; }
  g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '150,120,70' : '200,190,140'},${0.06 + r() * 0.08})`; g.beginPath(); g.ellipse(r() * W, r() * H, 20 + r() * 90, 10 + r() * 40, r() * 3, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(90,70,40,.25)'; g.lineWidth = 3; for (let lo = -10; lo <= 100; lo += 10) { g.beginPath(); g.moveTo(X(lo), 0); g.lineTo(X(lo), H); g.stroke(); } for (let la = 10; la <= 60; la += 10) { g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(W, Y(la)); g.stroke(); }
  g.fillStyle = 'rgba(80,60,40,.55)'; g.font = 'italic 64px "Cardo"'; g.textAlign = 'center'; g.fillText('Indian Ocean', X(75), Y(10)); g.fillText('Atlantic', X(-8), Y(40)); g.font = 'italic 44px "Cardo"'; g.fillText('Bay of Bengal', X(89), Y(16));
  g.save(); g.translate(X(-6), Y(12)); g.fillStyle = '#7a5a3a'; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, -110); g.lineTo(18, 0); g.lineTo(-18, 0); g.closePath(); g.fill(); } g.restore(); return c; };
const paperT = (seed = 5, base = '#efe6d0') => { const [c, g] = cvs(1024, 1024), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,100,60' : '255,255,255'},${r() * 0.05})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 3, 1 + r() * 2); } return c; };
// ---------------- materials ----------------
const NM = {
  river: tiled(riverT(3), 30, 30, 0), mud: tiled(S6.dirt(5, '#7a6448'), 6, 6, 0.3), grass: tiled(S5.grass(16, '#3a6a2e'), 6, 6, 0.2), field: tiled(S5.grass(17, '#4a7a34'), 30, 30, 0.1), road: tiled(S5.asphalt(15, '#55555a'), 6, 6, 0.1), conc: tiled(concT(3, '#a8a296'), 4, 4, 0.1), embank: tiled(concT(4, '#8a8478'), 3, 3, 0.2),
  b: ['#e8d8b8', '#f0e0c8', '#d8e4e0', '#f4d8c8', '#e0d0e8', '#f2ecd8', '#cfe0c8', '#f6e4b0', '#e8c8b0', '#d8d8d8'].map((col, i) => tiled(concT(10 + i, col), 3, 3, 0.05)),
  white: toon({ color: '#f4f2ec' }), railW: toon({ color: '#f2f0ea', side: THREE.DoubleSide }), whiteW: tiled((() => { const [c, g] = cvs(512, 512), r = P.rng(30); g.fillStyle = '#f0ede6'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < 0.6 ? '90,80,70' : '255,255,255'},${r() * 0.04})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 2 + r() * 14, 2 + r() * 8, 0, 0, 7); g.fill(); } for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(90,80,70,.05)'; g.fillRect(r() * 512, r() * 200, 4 + r() * 8, 100 + r() * 150); } return c; })(), 3, 3, 0.03), maroon: toon({ color: '#7a2a24' }), glass: shiny({ color: '#3a4e66', roughness: 0.12 }), glassL: glowM('#ffd890', 1.5), black: toon({ color: '#1e1e22' }), grey: toon({ color: '#8a8e96' }), greyD: toon({ color: '#4a4e56' }), steel: shiny({ color: '#c8ccd4' }),
  wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4a3020' }), bamboo: toon({ color: '#c8a868' }), thatch: tiled(S6.dirt(9, '#b8964e'), 2, 2, 0.3), tank: toon({ color: '#2a2a30' }), tankB: toon({ color: '#3a7ab8' }),
  brick: tiled(brickT(1, '#9a4a32'), 3, 3, 0.25), brickD: tiled(brickT(2, '#7a3a2a'), 3, 3, 0.25), tin: tiled(tinT('#8a9098'), 2, 2, 0.2), tinR: tiled(tinT('#a85a3a'), 2, 2, 0.2), saw: tiled(sawT(), 3, 3, 0.1), sky: glowM('#e8f4ff', 1.1),
  jute: tiled(juteT(4), 1, 1, 0.2), juteG: toon({ color: '#5a8a3a' }), juteGD: toon({ color: '#3a6a2a' }), hess: tiled(hessT(5), 1, 1, 0.2), plastic: tiled(plasT(), 1, 1, 0.1), coin: shiny({ color: '#e8b040', roughness: 0.25, metalness: 0.6 }),
  hull: toon({ color: '#6a4a30' }), hullB: toon({ color: '#2f5aa8' }), hullR: toon({ color: '#c83a2a' }), hullW: toon({ color: '#f2f2ee' }), sail: toon({ color: '#f0e4c8', side: THREE.DoubleSide }), funnel: toon({ color: '#1e1e22' }), funnelR: toon({ color: '#c83a2a' }),
  palm: toon({ color: '#3f7a32' }), palmD: toon({ color: '#2f6228' }), trunk: toon({ color: '#6a4a32' }), banyan: toon({ color: '#2f5a28' }), banyanD: toon({ color: '#264a22' }),
  epz: tiled(concT(40, '#eef2f6'), 4, 4, 0.04), epzB: toon({ color: '#2f6fd8' }), epzG: toon({ color: '#3aa060' }), cont: [toon({ color: '#c83a2a' }), toon({ color: '#2f6fd8' }), toon({ color: '#e8a020' }), toon({ color: '#2a8a5a' })],
  gateW: toon({ map: tx(gateT()) }), postW: tiled(posterWallT(), 3, 3, 0.05), temple: tiled(brickT(3, '#b85a3a'), 2, 2, 0.25), lamp: glowM('#ffe8b0', 2.6), smoke: toon({ color: '#d8d4cc', transparent: true, opacity: 0.85 }),
  desk: tiled(S5.woodGrain(14, '#7a4a2a'), 2, 2, 0.1), mapM: toon({ map: clampTex(mapT()), roughness: 0.9 }), paper: toon({ map: tx(paperT(5)) }),
  loomF: toon({ color: '#3a3a40' }), loomW: toon({ color: '#8a6a44' }), cloth: tiled(hessT(7), 0.5, 0.5, 0.1), belt: toon({ color: '#2a2420' }), floorL: tiled(concT(50, '#7a7468'), 4, 4, 0.1), wallL: tiled(brickT(4, '#8a4a34'), 3, 3, 0.2), shaftC: shiny({ color: '#8a8e96' }),
};
NM.river.map.wrapS = NM.river.map.wrapT = THREE.RepeatWrapping;
// ---------------- 3D text ----------------
NJ.T3 = {};
const text3d = (id, text, o, parent) => { const [c, g] = cvs(o.cw || 2048, o.ch || 512); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const draw = (t) => { g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = c.height * 0.86; g.font = `900 ${s}px "Anton", sans-serif`;
    while (g.measureText(t).width > c.width * 0.96 && s > 20) { s -= 8; g.font = `900 ${s}px "Anton", sans-serif`; } g.fillText(t, c.width / 2, c.height * 0.54); tex.needsUpdate = true; };
  draw(text); const G = group(0, 0, 0, parent); const H = o.size, Wd = H * c.width / c.height, N = o.layers || 18, dep = o.depth ?? H * 0.22;
  const faceM = toon({ map: tex, color: o.face || '#ffffff', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.35, metalness: 0.1, envK: 1.2, emissive: new THREE.Color(o.face || '#ffffff'), emissiveIntensity: o.glow ?? 0.25, emissiveMap: tex });
  const sideM = toon({ map: tex, color: o.side || '#20243a', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.5 });
  const depthM = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 }); const geo = new THREE.PlaneGeometry(Wd, H);
  for (let i = 0; i < N; i++) { const m = add(geo, i === N - 1 ? faceM : sideM, 0, 0, dep * (i / (N - 1) - 1), G, { cast: true }); m.customDepthMaterial = depthM; }
  G.visible = false; G.userData = { draw, text, H, parentOff: parent.position.toArray() }; NJ.T3[id] = G; return G; };
const palm = (x, z, y0, s, parent) => { const G = group(x, y0, z, parent); const h = 7 * s; for (let i = 0; i < 6; i++) add(cyl(0.18 * s, 0.22 * s, h / 6 + 0.05, 6), NM.trunk, Math.sin(i * 0.5) * 0.3 * s, h / 12 + i * h / 6, 0, G);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const l = add(new THREE.SphereGeometry(1, 8, 4), i % 2 ? NM.palm : NM.palmD, Math.cos(a) * 1.4 * s, h + 0.1, Math.sin(a) * 1.4 * s, G); l.scale.set(1.8 * s, 0.18 * s, 0.5 * s); l.rotation.y = -a; l.rotation.z = -0.35; } return G; };
const tree = (x, z, y0, s, parent) => { const G = group(x, y0, z, parent); G.scale.setScalar(s); add(cyl(0.3, 0.45, 3.4, 7), NM.trunk, 0, 1.7, 0, G); const r = P.rng(Math.round(x * 3 + z * 7)); for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = 0.8 + r() * 1.4; add(new THREE.IcosahedronGeometry(1.6 + r() * 0.9, 1), i % 2 ? NM.banyan : NM.banyanD, Math.cos(a) * d, 4.6 + r() * 1.6, Math.sin(a) * d, G); } return G; };
// boats
const loftHull = (L, B, D) => { const NS = 24, prof = [[1, 1], [0.95, 0.5], [0.7, 0.15], [0.3, 0.0], [0, 0]], pts = [], idx = [], NP = 9;
  for (let i = 0; i <= NS; i++) { const u = i / NS * 2 - 1, z = u * L / 2, w = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.55) * B / 2, sh = D * (1 + 0.5 * u * u * u * u);
    for (let j = 0; j < NP; j++) { const k = j < 5 ? j : 8 - j, sg = j < 5 ? -1 : 1; pts.push(sg * prof[k][0] * w, prof[k][1] * sh, z); } }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NP - 1; j++) { const a = i * NP + j, b = a + NP; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
NJ.BOATS = [];
const countryBoat = (parent, L = 9, cargo = 'jute', sail = false) => { const G = group(0, 0, 0, parent); add(loftHull(L, L * 0.24, 0.7), NM.hull, 0, -0.15, 0, G); wb(-L * 0.1, L * 0.1, 0.32, 0.38, -L * 0.3, L * 0.3, NM.wood, G);
  if (cargo === 'jute') for (let i = 0; i < 6; i++) wb(-0.55, 0.55, 0.38 + (i % 2) * 0.5, 0.86 + (i % 2) * 0.5, -L * 0.28 + Math.floor(i / 2) * 1.0, -L * 0.28 + Math.floor(i / 2) * 1.0 + 0.9, NM.jute, G);
  if (cargo === 'hood') { const h = add(new THREE.CylinderGeometry(0.9, 0.9, L * 0.35, 12, 1, true, -Math.PI / 2, Math.PI), NM.thatch, 0, 0.5, 0, G); h.rotation.x = -Math.PI / 2; h.material.side = THREE.DoubleSide; }
  if (sail) { add(cyl(0.05, 0.06, 5, 6), NM.wood, 0, 2.8, L * 0.1, G); const s = add(new THREE.PlaneGeometry(2.4, 3.4, 4, 4), NM.sail, 0, 3.2, L * 0.1 + 0.05, G, { cast: false }); s.rotation.y = Math.PI / 2; const p = s.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.3 * Math.sin((p.getY(i) + 1.7) / 3.4 * Math.PI)); s.geometry.computeVertexNormals(); }
  NJ.BOATS.push(G); return G; };
const launch = (parent, col = NM.hullB) => { const G = group(0, 0, 0, parent); const L = 34, B = 7; add(loftHull(L, B, 1.6), col, 0, -0.6, 0, G); add(loftHull(L * 0.99, B * 1.01, 0.5), NM.hullW, 0, 0.9, 0, G);
  for (let d = 0; d < 3; d++) { const y = 1.4 + d * 2.4, w = B * 0.42 - d * 0.3, l = L * 0.36 - d * 3; wb(-w, w, y, y + 2.2, -l, l, NM.hullW, G); wb(-w - 0.02, w + 0.02, y + 0.9, y + 1.6, -l + 0.4, l - 0.4, NM.glass, G, { cast: false }); for (let k = -l + 1; k < l - 0.5; k += 1.6) wb(-w - 0.04, w + 0.04, y + 0.9, y + 1.6, k - 0.05, k + 0.05, [NM.hullR, toon({ color: '#2f8a5a' })][d % 2], G, { cast: false }); wb(-w - 0.1, w + 0.1, y + 2.2, y + 2.35, -l - 0.3, l + 0.3, [NM.hullR, toon({ color: '#2f8a5a' }), NM.hullB][d], G); }
  add(new THREE.PlaneGeometry(8, 1.1), toon({ map: tx(bnSignT('এম.ভি. শীতলক্ষ্যা', '', '#ffffff', '#c8302a', 1024, 140)) }), 0, 6.2, L * 0.36 - 6 + 0.02, G, { cast: false }).rotation.y = 0; return G; };
const steamer = (parent) => { const G = group(0, 0, 0, parent); const L = 40, B = 7; add(loftHull(L, B, 1.8), NM.hullD || toon({ color: '#2a2a30' }), 0, -0.7, 0, G); wb(-B * 0.42, B * 0.42, 1.1, 3.4, -L * 0.3, L * 0.25, NM.hullW, G); wb(-B * 0.42 - 0.05, B * 0.42 + 0.05, 2.2, 2.8, -L * 0.3, L * 0.25, NM.glass, G, { cast: false });
  for (const s of [-1, 1]) { const p = add(new THREE.CylinderGeometry(2.6, 2.6, 1.0, 16, 1, false, 0, Math.PI), NM.hullR, s * (B / 2 + 0.6), 1.0, 0, G); p.rotation.z = s * Math.PI / 2; }
  add(cyl(0.9, 0.9, 9, 14), NM.funnel, 0, 7.4, -2, G); add(cyl(0.95, 0.95, 1.2, 14), NM.funnelR, 0, 10.5, -2, G); G.userData.smoke = [0, 11.5, -2]; return G; };
// =====================================================================================
// CITY + RIVER
// =====================================================================================
const CITY = group(0, 0, 0); SET.city = CITY;
const WATER = add(new THREE.PlaneGeometry(130, 4000), NM.river, 105, 0.2, 0, CITY, { cast: false }); WATER.rotation.x = -Math.PI / 2; NJ.WATER = WATER;
gp(3000, 4000, NM.field, -1460, 1.0, 0, 30, CITY); gp(3000, 4000, NM.field, 1670, 1.0, 0, 30, CITY);
for (const [x0, x1] of [[38, 40], [170, 172]]) wb(x0, x1, -0.4, 1.0, -2000, 2000, NM.embank, CITY, { cast: false });
add(new THREE.PlaneGeometry(400, 4000), NM.mud, 105, -0.4, 0, CITY, { cast: false }).rotation.x = -Math.PI / 2;
// distant palm horizon on both sides
{ const r = P.rng(41); for (let i = 0; i < 140; i++) { const side = i % 2 ? -1 : 1, x = side > 0 ? 700 + r() * 900 : -500 - r() * 900, z = (r() - 0.5) * 3000; palm(x, z, 1.0, 1.2 + r() * 0.8, CITY); } }
// ---- MODERN west bank (Narayanganj city) ----
const MOD = group(0, 0, 0, CITY); NJ.MOD = MOD;
gp(8, 3000, NM.road, 30, 1.01, 0, 6, MOD); gp(4, 3000, NM.conc, 36, 1.015, 0, 4, MOD);
NJ.WIN = []; NJ.BLD = [];
const building = (x0, x1, z0, z1, floors, k, parent = MOD, opt = {}) => { const G = group(0, 1.0, 0, parent); const H = floors * 3.0 + 0.4, mat = opt.mat || NM.b[k % NM.b.length]; wb(x0, x1, 0, H, z0, z1, mat, G);
  wb(x0 - 0.1, x1 + 0.1, H, H + 0.9, z0 - 0.1, z0 + 0.1, mat, G); wb(x0 - 0.1, x1 + 0.1, H, H + 0.9, z1 - 0.1, z1 + 0.1, mat, G); wb(x0 - 0.1, x0 + 0.1, H, H + 0.9, z0, z1, mat, G); wb(x1 - 0.1, x1 + 0.1, H, H + 0.9, z0, z1, mat, G);
  const r = P.rng(k * 13 + 7); if (r() < 0.8) { const tx_ = x0 + 1.5 + r() * (x1 - x0 - 3), tz = z0 + 1.5 + r() * (z1 - z0 - 3); add(cyl(0.7, 0.7, 1.5, 12), r() < 0.5 ? NM.tank : NM.tankB, tx_, H + 0.75, tz, G); }
  // windows on the facade that faces +x (river) or the chosen face
  const face = opt.face || 'x'; const len = face === 'x' ? z1 - z0 : x1 - x0, n = Math.max(1, Math.floor(len / 2.6));
  for (let fl = 0; fl < floors; fl++) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, y = 0.9 + fl * 3.0; const lit = (k * 5 + i * 3 + fl) % 3 === 0;
    if (face === 'x') { const z = z0 + u * len; const a = wb(x1, x1 + 0.06, y, y + 1.5, z - 0.6, z + 0.6, NM.glass, G, { cast: false }); const b = wb(x1, x1 + 0.06, y, y + 1.5, z - 0.6, z + 0.6, NM.glassL, G, { cast: false }); b.visible = false; if (lit) NJ.WIN.push([a, b]); wb(x1, x1 + 0.4, y - 0.15, y - 0.05, z - 0.8, z + 0.8, NM.white, G); if (fl > 0 && (i + fl + k) % 3 === 0) wb(x1, x1 + 1.0, y - 0.3, y + 0.6, z - 1.0, z + 1.0, NM.white, G); }
    else { const x = x0 + u * len, zz = face === 'z+' ? z1 : z0, s = face === 'z+' ? 1 : -1; const a = wb(x - 0.6, x + 0.6, y, y + 1.5, Math.min(zz, zz + s * 0.06), Math.max(zz, zz + s * 0.06), NM.glass, G, { cast: false }); const b = wb(x - 0.6, x + 0.6, y, y + 1.5, Math.min(zz, zz + s * 0.06), Math.max(zz, zz + s * 0.06), NM.glassL, G, { cast: false }); b.visible = false; if (lit) NJ.WIN.push([a, b]);
      if (fl > 0 && (i + fl + k) % 3 === 0) wb(x - 1.0, x + 1.0, y - 0.3, y + 0.6, Math.min(zz, zz + s * 1.0), Math.max(zz, zz + s * 1.0), NM.white, G); } }
  // shop sign on the ground floor
  if (opt.sign) { const sg = add(new THREE.PlaneGeometry(Math.min(8, (face === 'x' ? z1 - z0 : x1 - x0) * 0.8), 1.0), toon({ map: tx(bnSignT(opt.sign[0], opt.sign[1] || '', opt.sign[2] || '#c8302a', '#ffffff', 1024, 160)) }), 0, 0, 0, G, { cast: false });
    if (face === 'x') { sg.position.set(x1 + 0.08, 2.9, (z0 + z1) / 2); sg.rotation.y = Math.PI / 2; } else { sg.position.set((x0 + x1) / 2, 2.9, face === 'z+' ? z1 + 0.08 : z0 - 0.08); sg.rotation.y = face === 'z+' ? 0 : Math.PI; } }
  NJ.BLD.push([x0, x1, z0, z1]); return G; };
const SHOPS = [['মা জুয়েলার্স'], ['রহমান ফার্মেসি'], ['বিসমিল্লাহ হোটেল'], ['নিউ মডেল টেইলার্স'], ['শাপলা স্টোর'], ['মিতালী বস্ত্রালয়'], ['আল-আমিন ট্রেডার্স']];
{ const r = P.rng(5); let k = 0; // riverside row (x 8..26) facing the river, z -400..400, gap at the lane (z -84..-76) and the ghat (z -8..8)
  for (let z = -400; z < 400;) { const d = 9 + Math.floor(r() * 7); if ((z < -76 && z + d > -84) || (z < 10 && z + d > -10)) { z += 3; continue; } building(8 + r() * 3, 25.6, z, z + d - 0.4, 3 + Math.floor(r() * 6), k, MOD, { sign: r() < 0.6 ? SHOPS[k % SHOPS.length] : null }); k++; z += d; }
  for (let bx = -10; bx > -320; bx -= 26) for (let z = -400; z < 400;) { const d = 10 + Math.floor(r() * 9); if (bx === -10 && z < -76 && z + d > -84) { z = -76; continue; } if (z < -76 && z + d > -100 && bx > -70) { z += 3; continue; } building(bx - 20 + r() * 2, bx - 1, z, z + d - 0.6, 3 + Math.floor(r() * 7), k++, MOD); z += d; } }
// ghat: steps down to the river + pontoon + moored launches
{ for (let i = 0; i < 8; i++) wb(36 + i * 0.5, 40.5, 0.2, 1.0 - i * 0.1, -8, 8, NM.conc, MOD); wb(44, 54, 0.15, 0.55, -10, 10, NM.greyD, MOD); for (const z of [-9.5, 9.5]) for (let x = 44.5; x < 54; x += 2) add(cyl(0.05, 0.05, 1.0, 6), NM.steel, x, 1.0, z, MOD);
  wb(40, 44, 0.9, 1.0, -1.2, 1.2, NM.steel, MOD); const L1 = launch(MOD); L1.position.set(62, 0.2, -6); const L2 = launch(MOD, NM.hullR); L2.position.set(66, 0.2, 40); L2.rotation.y = 0.05; NJ.LAUNCH = L1; }
// ---- the Arribs lane (z -84..-76, from the road x 26 into the city) ----
NJ.LANE = { z: -80 };
{ gp(70, 8, NM.conc, -9, 1.012, -80, 4, MOD); wb(-44, 26, 1.0, 1.016, -83.9, -83.5, NM.grey, MOD, { cast: false });
  // Arribs International School & College (matched to the user's photos): front on the lane at z = -84, facing +z
  const A = group(-38, 1.0, -84, MOD); NJ.ARRIBS = A;
  // left: the neighbour's old brown wall with posters + an overhanging tree
  wb(-12, -1.9, 0, 3.1, -0.3, 0, NM.postW, A); wb(-12, -1.9, 3.1, 3.25, -0.35, 0.05, NM.greyD, A); tree(-6, -3.5, 0, 1.0, A);
  // pillars (painted brick) + globe lamp on the left pillar
  for (const s of [-1, 1]) { wb(s * 1.65 - 0.25, s * 1.65 + 0.25, 0, 3.35, -0.4, 0.08, NM.whiteW, A); wb(s * 1.65 - 0.3, s * 1.65 + 0.3, 3.35, 3.45, -0.45, 0.12, NM.white, A); }
  add(cyl(0.05, 0.05, 0.35, 8), NM.black, -1.65, 3.62, -0.15, A); NJ.GLOBE = add(new THREE.SphereGeometry(0.3, 16, 12), toon({ color: '#f6f4ee', emissive: new THREE.Color('#fff0d0'), emissiveIntensity: 0.25 }), -1.65, 4.0, -0.15, A);
  // gate leaves: brown / cream triangles, dark diamonds, two round emblems
  const lv = []; for (const s of [-1, 1]) { const L = group(s * 1.4, 0, -0.12, A); const x0 = s > 0 ? -1.38 : 0, x1 = s > 0 ? 0 : 1.38; wb(x0, x1, 0.05, 2.7, -0.04, 0.04, NM.gateW, L);
    const em = add(new THREE.CircleGeometry(0.17, 20), toon({ color: '#2f6a5a', emissive: new THREE.Color('#1a3a30'), emissiveIntensity: 0.2 }), (x0 + x1) / 2, 1.55, 0.05, L, { cast: false }); add(new THREE.RingGeometry(0.17, 0.21, 20), NM.white, (x0 + x1) / 2, 1.55, 0.051, L, { cast: false }); lv.push(L); } NJ.GATE = lv;
  // black calligraphy band over the gate
  wb(-1.9, 1.9, 2.72, 3.3, -0.3, 0.1, NM.black, A); 
  // sign board on top of the gate (white, dark frame, leaning forward a little), logo on its left
  const SB = group(2.8, 3.35, 0.15, A); SB.rotation.x = -0.1; wb(-4.75, 4.75, 0, 1.35, -0.06, 0.0, NM.black, SB); add(new THREE.PlaneGeometry(9.3, 1.18), toon({ map: tx(bnSignT('এরিবস্ ইন্টারন্যাশনাল স্কুল এন্ড কলেজ', '', '#f4f2ec', '#1e1a18', 2048, 260)) }), 0.45, 0.675, 0.005, SB, { cast: false });
  add(new THREE.CircleGeometry(0.5, 28), toon({ map: tx((() => { const [c, g] = cvs(256, 256); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#2a2420'; g.lineWidth = 7; g.beginPath(); g.arc(128, 128, 114, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 128, 84, 0, 7); g.stroke();
    g.fillStyle = '#c8302a'; g.beginPath(); g.moveTo(128, 70); g.quadraticCurveTo(156, 118, 128, 146); g.quadraticCurveTo(100, 118, 128, 70); g.fill(); g.fillStyle = '#2a2420'; g.font = 'bold 26px "Anton"'; g.textAlign = 'center'; g.fillText('ARRIBS', 128, 182); return c; })()) }), -4.0, 0.675, 0.006, SB, { cast: false });
  // right: boundary wall, maroon lower half + white upper, coping
  wb(1.9, 16, 0, 1.25, -0.25, 0, NM.maroon, A); wb(1.9, 16, 1.25, 2.95, -0.25, 0, NM.whiteW, A); wb(1.9, 16, 2.95, 3.1, -0.3, 0.05, NM.white, A);
  // the school building (white, 6 floors + roof): front at local z -1.8, x -5..13; arched-window tower on the left, curved stacked balconies
  const Bd = group(4, 0, -1.8, A); const BW = 9;
  wb(-BW, BW, 0, 20.2, -14, 0, NM.whiteW, Bd); wb(-BW - 0.1, BW + 0.1, 20.2, 20.6, -14.1, 0.1, NM.white, Bd);
  const tw = group(-BW + 2.4, 0, 0, Bd); wb(-2.4, 2.4, 0, 21.6, -1.2, 0.9, NM.whiteW, tw); wb(-2.5, 2.5, 21.6, 22.0, -1.3, 1.0, NM.white, tw);
  for (let fl = 1; fl < 7; fl++) { const y = 0.4 + fl * 3.0; for (const x of [-1.2, 1.2]) { const a = wb(x - 0.55, x + 0.55, y, y + 1.6, 0.9, 0.96, NM.glass, tw, { cast: false }); const b = wb(x - 0.55, x + 0.55, y, y + 1.6, 0.9, 0.96, NM.glassL, tw, { cast: false }); b.visible = false; NJ.WIN.push([a, b]);
      const arch = add(new THREE.CircleGeometry(0.55, 16, 0, Math.PI), NM.glass, x, y + 1.6, 0.96, tw, { cast: false }); add(new THREE.RingGeometry(0.55, 0.68, 16, 1, 0, Math.PI), NM.white, x, y + 1.6, 0.97, tw, { cast: false }); wb(x - 0.68, x + 0.68, y - 0.12, y, 0.9, 1.05, NM.white, tw); } }
  for (let fl = 0; fl < 6; fl++) { const y = 2.2 + fl * 3.0; for (const [cx, w] of [[1.8, 6.4], [6.6, 4.4]]) { const bal = add(new THREE.CylinderGeometry(w / 2, w / 2, 0.24, 28, 1, false, -Math.PI / 2, Math.PI), NM.white, cx, y, 0, Bd); bal.scale.z = 0.42; const rail = add(new THREE.CylinderGeometry(w / 2, w / 2, 1.0, 28, 1, true, -Math.PI / 2, Math.PI), NM.whiteW, cx, y + 0.62, 0, Bd); rail.scale.z = 0.42; rail.material = NM.railW; }
    for (const x of [-0.4, 3.0, 5.6, 7.8]) { const a = wb(x - 0.7, x + 0.7, y + 0.5, y + 2.4, 0.0, 0.06, NM.glass, Bd, { cast: false }); const b = wb(x - 0.7, x + 0.7, y + 0.5, y + 2.4, 0.0, 0.06, NM.glassL, Bd, { cast: false }); b.visible = false; NJ.WIN.push([a, b]); wb(x - 0.72, x + 0.72, y + 0.5, y + 2.4, 0.06, 0.09, toon({ color: '#3a4048', wireframe: false, transparent: true, opacity: 0.0 }), Bd, { cast: false }); } }
  for (let k = 0; k < 9; k++) add(cyl(0.012, 0.012, 1.9, 4), NM.black, -0.4 + (k % 3) * 0.3 - 0.3, 2.2 + 0.5 + 0.95 + Math.floor(k / 3) * 3.0, 0.08, Bd).visible = true;
  const ban = add(new THREE.PlaneGeometry(8.2, 1.5), toon({ map: tx(bnSignT('এরিবস্ ইন্টারন্যাশনাল স্কুল এন্ড কলেজ', 'বাংলা মিডিয়াম · ইংলিশ ভার্সন · ডে-কেয়ার · EIIN 112428', '#1a2440', '#ffffff', 2048, 380)) }), 4.0, 6.0, 1.05, Bd, { cast: false }); wb(-0.15, 8.15, 5.2, 6.8, 0.9, 1.03, NM.black, Bd);
  add(new THREE.PlaneGeometry(1.6, 0.5), toon({ map: tx(bnSignT('স্থাপিত', '', '#f4f2ec', '#1a2440', 512, 160)) }), 6.4, 9.6, 0.05, Bd, { cast: false });
  // water tank + rooftop parapet
  add(cyl(0.9, 0.9, 1.6, 14), NM.tank, 5, 21.4, -6, Bd); tree(-14, -2, 0, 0.9, A); }
{ let k = 40; for (let x = 20; x > -80; x -= 11) { building(x - 10.4, x, -75.6, -66, 3 + (k % 5), k, MOD, { face: 'z-', sign: k % 2 ? SHOPS[k % SHOPS.length] : null }); k++; }
  for (const [x0, x1] of [[-23, 8], [-76, -50]]) { building(x0, x1, -98, -84.3, 4 + (k % 4), k, MOD, { face: 'z+' }); k++; }
  // wires across the lane
  for (let x = 18; x > -70; x -= 7) for (let w = 0; w < 3; w++) line3([x, 6.2 + w * 0.3, -84], [x - 3, 6.0 + w * 0.35, -76], 0.02, NM.black, MOD); }
// rickshaws on the riverside road
NJ.RICK = []; const rickshaw = (parent) => { const G = group(0, 1.0, 0, parent); for (const s of [-1, 1]) { const w = add(new THREE.TorusGeometry(0.33, 0.03, 6, 18), NM.black, s * 0.55, 0.36, -0.4, G); w.rotation.y = Math.PI / 2; } add(new THREE.TorusGeometry(0.3, 0.03, 6, 18), NM.black, 0, 0.32, 1.0, G).rotation.y = Math.PI / 2;
  wb(-0.6, 0.6, 0.6, 0.66, -0.7, -0.1, NM.hullR, G); wb(-0.6, 0.6, 0.66, 1.1, -0.7, -0.62, toon({ color: '#2f8a5a' }), G); const hood = add(new THREE.CylinderGeometry(0.65, 0.65, 0.7, 12, 1, true, -Math.PI / 2, Math.PI), toon({ color: '#c8302a', side: THREE.DoubleSide }), 0, 1.15, -0.45, G); hood.rotation.z = Math.PI / 2;
  line3([0, 0.5, -0.1], [0, 0.95, 0.9], 0.03, NM.steel, G); wb(-0.3, 0.3, 0.95, 1.0, 0.85, 0.95, NM.black, G); NJ.RICK.push(G); return G; };
for (let i = 0; i < 9; i++) rickshaw(MOD);
// ---- OLD (1766) west bank: riverside market (haat) + Lakshmi Narayan temple + banyan ----
const OLD = group(0, 0, 0, CITY); NJ.OLD = OLD;
{ gp(40, 400, NM.mud, 20, 1.01, 0, 6, OLD); const r = P.rng(66); const stall = (x, z, ry, k) => { const G = group(x, 1.0, z, OLD, ry); for (const [a, b] of [[-1.4, -1.0], [1.4, -1.0], [-1.4, 1.0], [1.4, 1.0]]) add(cyl(0.06, 0.07, 2.4, 6), NM.bamboo, a, 1.2, b, G);
    const R = prism(3.4, 2.8, 1.0, NM.thatch, 0, 2.4, 0, G); R.rotation.y = 0; wb(-1.3, 1.3, 0.5, 0.6, -0.9, 0.9, NM.bamboo, G); for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.16, 8, 6), toon({ color: pick(r, ['#e86a2a', '#f2c230', '#8ac84a', '#e2363b', '#c8a060']) }), -0.9 + i * 0.36, 0.72, (r() - 0.5) * 0.8, G); return G; };
  let k = 0; for (let z = -60; z <= 60; z += 6.5) for (const x of [16, 26]) { if (Math.abs(z) < 7 && x === 26) continue; stall(x + (r() - 0.5), z + (r() - 0.5), x === 16 ? Math.PI / 2 : -Math.PI / 2, k++); }
  // temple (west of the market)
  const T = group(4, 1.0, 0, OLD); wb(-3.5, 3.5, 0, 1.0, -3.5, 3.5, NM.temple, T); wb(-2.4, 2.4, 1.0, 5.0, -2.4, 2.4, NM.temple, T); for (let i = 0; i < 6; i++) { const s = 2.4 - i * 0.35; wb(-s, s, 5 + i * 0.9, 5.9 + i * 0.9, -s, s, NM.temple, T); }
  add(new THREE.ConeGeometry(0.5, 1.6, 8), toon({ color: '#e8b84a' }), 0, 11.2, 0, T); wb(-0.8, 0.8, 1.0, 3.4, 2.38, 2.45, NM.woodD, T); NJ.TEMPLE = T;
  tree(-14, -18, 1.0, 1.7, OLD); tree(-12, 22, 1.0, 1.5, OLD); for (let i = 0; i < 40; i++) palm(-20 - r() * 200, (r() - 0.5) * 400, 1.0, 0.9 + r() * 0.6, OLD);
  for (let i = 0; i < 8; i++) { const b = countryBoat(OLD, 8, i % 2 ? 'hood' : 'jute', i % 3 === 0); b.position.set(46 + (i % 2) * 6, 0.2, -50 + i * 13); b.rotation.y = 0.1 * (i % 3); }
  OLD.visible = false; }
// ---- PORT (1800s) west bank: brick godowns, jute bales, steamer ----
const PORT = group(0, 0, 0, CITY); NJ.PORT = PORT;
{ gp(40, 600, NM.mud, 20, 1.01, 0, 6, PORT); for (let i = 0; i < 9; i++) { const z = -120 + i * 28; const G = group(10, 1.0, z, PORT); wb(-8, 8, 0, 6.5, -11, 11, i % 2 ? NM.brick : NM.brickD, G); const R = prism(23, 17, 3, NM.tinR, 0, 6.5, 0, G); R.rotation.y = Math.PI / 2;
    wb(7.95, 8.05, 0, 4, -2.4, 2.4, NM.woodD, G); add(new THREE.PlaneGeometry(9, 1.2), toon({ map: tx(signTex(['JUTE GODOWN ' + (i + 1)], '#f0e4c8', '#3a2418', 1024, 140)) }), 8.06, 5.3, 0, G, { cast: false }).rotation.y = Math.PI / 2; }
  for (let i = 0; i < 60; i++) { const z = -110 + (i % 15) * 15, x = 24 + Math.floor(i / 15) * 3.2; for (let k = 0; k < 2 + (i % 3); k++) wb(x - 0.8, x + 0.8, 1.0 + k * 0.9, 1.88 + k * 0.9, z - 1.2, z + 1.2, NM.jute, PORT); }
  const S = steamer(PORT); S.position.set(70, 0.2, -20); NJ.STEAMER = S;
  for (let i = 0; i < 10; i++) { const b = countryBoat(PORT, 9, 'jute', i % 2 === 0); b.position.set(48 + (i % 3) * 7, 0.2, 10 + i * 12); b.rotation.y = 0.08 * (i % 4); }
  for (let i = 0; i < 30; i++) palm(-30 - (i % 6) * 18, -200 + i * 14, 1.0, 1.0 + (i % 4) * 0.2, PORT); PORT.visible = false; }
// ---- EAST bank: Adamjee Jute Mill ----
const MILL = group(0, 0, 0, CITY); NJ.MILL = MILL; NJ.SMOKE = [];
{ gp(20, 3000, NM.road, 182, 1.01, 0, 6, MILL); const hall = (x0, x1, z0, z1) => { const G = group(0, 1.0, 0, MILL); wb(x0, x1, 0, 9, z0, z1, NM.brick, G); const n = Math.floor((x1 - x0) / 6);
    for (let i = 0; i < n; i++) { const x = x0 + i * 6; const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(6, 0); s.lineTo(6, 3.2); s.lineTo(0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); add(g, [NM.saw, NM.saw], x, 9, z0, G); wb(x + 5.92, x + 6.0, 9, 12.2, z0, z1, NM.sky, G, { cast: false }); }
    for (let z = z0 + 3; z < z1 - 2; z += 5) wb(x0 - 0.06, x0, 2, 6.5, z - 1.3, z + 1.3, NM.glass, G, { cast: false }); return G; };
  hall(200, 320, -200, -40); hall(200, 320, 40, 200); hall(330, 430, -150, 150); wb(200, 320, 1.0, 10, -36, 36, NM.brickD, MILL);
  for (const z of [-60, 60]) { const C = group(250, 1.0, z, MILL); add(cyl(2.4, 3.4, 70, 16), NM.brick, 0, 35, 0, C); add(cyl(2.6, 2.6, 2, 16), NM.brickD, 0, 70, 0, C); NJ.SMOKE.push([250, 72, z]); }
  const WT = group(190, 1.0, 120, MILL); for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) add(cyl(0.15, 0.15, 14, 6), NM.greyD, a, 7, b, WT); add(cyl(3, 3, 4, 16), NM.greyD, 0, 16, 0, WT);
  // gate on the river road (faces -x)
  const Gt = group(192, 1.0, 0, MILL); for (const s of [-1, 1]) wb(-1, 1, 0, 7, s * 7 - 1, s * 7 + 1, NM.brickD, Gt); wb(-1, 1, 6, 8, -8, 8, NM.brickD, Gt); const gs = add(new THREE.PlaneGeometry(13, 1.6), toon({ map: tx(signTex(['ADAMJEE JUTE MILLS'], '#f0e4c8', '#7a1e18', 2048, 250)) }), -1.02, 7.0, 0, Gt, { cast: false }); gs.rotation.y = -Math.PI / 2;
  const gl = add(new THREE.PlaneGeometry(1.2, 0.8), toon({ map: tx(bnSignT('আদমজী', '', '#f0e4c8', '#7a1e18', 300, 200)) }), -1.03, 5.6, 0, Gt, { cast: false }); gl.rotation.y = -Math.PI / 2; NJ.MGATE = Gt;
  // jetty + crane + cargo ship (in the river at x 150..168)
  wb(172, 190, 0.6, 1.1, 40, 100, NM.conc, MILL); const CR = group(176, 1.1, 70, MILL); for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) add(cyl(0.18, 0.18, 12, 6), NM.funnelR, a, 6, b, CR); wb(-2, 2, 12, 13, -2, 2, NM.funnelR, CR); const boom = group(0, 12.5, 0, CR); wb(-16, 2, -0.3, 0.3, -0.3, 0.3, NM.funnelR, boom); NJ.BOOM = boom; NJ.HOOK = group(-14, 0, 0, boom); line3([0, 0, 0], [0, -7, 0], 0.03, NM.black, NJ.HOOK); NJ.CARGO = group(0, -8, 0, NJ.HOOK); wb(-1, 1, -0.6, 0.6, -1, 1, NM.hess, NJ.CARGO);
  const ship = group(160, 0.2, 72, MILL); add(loftHull(60, 11, 4), toon({ color: '#2a3a4a' }), 0, -2, 0, ship).rotation.y = 0; wb(-4.6, 4.6, 2.1, 6, 18, 27, NM.hullW, ship); add(cyl(1.0, 1.0, 5, 12), NM.funnel, 0, 8.5, 23, ship); wb(-4.5, 4.5, 1.9, 2.3, -26, 16, toon({ color: '#8a2a22' }), ship); NJ.SHIP = ship;
  NJ.HOLD = group(0, 2.2, -6, ship); for (let i = 0; i < 40; i++) wb(-1, 1, Math.floor(i / 10) * 0.8, Math.floor(i / 10) * 0.8 + 0.7, -12 + (i % 10) * 2.2, -12 + (i % 10) * 2.2 + 2.0, NM.hess, NJ.HOLD).position.x = ((i % 4) - 1.5) * 2.1;
  // worker housing + trees
  for (let i = 0; i < 24; i++) { const x = 450 + (i % 6) * 16, z = -150 + Math.floor(i / 6) * 70; const G = group(x, 1.0, z, MILL); wb(-6, 6, 0, 3.2, -20, 20, NM.brickD, G); const R = prism(41, 13, 2, NM.tin, 0, 3.2, 0, G); R.rotation.y = Math.PI / 2; }
  for (let i = 0; i < 26; i++) palm(178 + (i % 2) * 6, -260 + i * 20, 1.0, 1.1, MILL); }
// sacks piling on the mill jetty (hessian) and the plastic flood (decline)
NJ.SACKS = []; NJ.PLAST = []; { const r = P.rng(71); for (let i = 0; i < 70; i++) { const m = wb(-0.55, 0.55, 0, 0.45, -0.35, 0.35, NM.hess, MILL); m.position.set(178 + r() * 10, 1.1 + Math.floor(i / 25) * 0.45, 46 + r() * 48); m.rotation.y = r() * 3; m.visible = false; NJ.SACKS.push(m); }
  for (let i = 0; i < 160; i++) { const m = wb(-0.55, 0.55, 0, 0.42, -0.36, 0.36, NM.plastic, MILL); m.userData.p = [176 + r() * 14, 1.1 + Math.floor(i / 50) * 0.42, 44 + r() * 52, r() * 3, r()]; m.visible = false; NJ.PLAST.push(m); } }
// ---- EAST bank today: Adamjee EPZ ----
const EPZ = group(0, 0, 0, CITY); NJ.EPZ = EPZ;
{ gp(20, 3000, NM.road, 182, 1.01, 0, 6, EPZ); const blk = (x0, x1, z0, z1, h, k) => { const G = group(0, 1.0, 0, EPZ); wb(x0, x1, 0, h, z0, z1, NM.epz, G); wb(x0 - 0.05, x1 + 0.05, h - 1.4, h - 0.6, z0 - 0.05, z1 + 0.05, k % 2 ? NM.epzB : NM.epzG, G); for (let y = 2; y < h - 2; y += 3.2) wb(x0 - 0.06, x0, y, y + 1.6, z0 + 1, z1 - 1, NM.glass, G, { cast: false }); return G; };
  let k = 0; for (let x = 200; x < 440; x += 60) for (let z = -220; z < 220; z += 70) blk(x, x + 48, z, z + 56, 14 + (k % 3) * 4, k++);
  const Gt = group(192, 1.0, 0, EPZ); for (const s of [-1, 1]) wb(-1, 1, 0, 6, s * 8 - 0.8, s * 8 + 0.8, NM.white, Gt); wb(-1.2, 1.2, 6, 7.6, -9, 9, NM.epzB, Gt); const gs = add(new THREE.PlaneGeometry(15, 1.4), toon({ map: tx(signTex(['ADAMJEE EPZ'], '#2f6fd8', '#ffffff', 2048, 190)) }), -1.22, 6.8, 0, Gt, { cast: false }); gs.rotation.y = -Math.PI / 2; NJ.EGATE = Gt;
  for (let i = 0; i < 6; i++) { const T = group(186 + (i % 2) * 6, 1.0, (i % 2 ? 1 : -1) * (26 + Math.floor(i / 2) * 16), EPZ); wb(-1.2, 1.2, 0.5, 3.2, -4, 4, NM.cont[i % 4], T); wb(-1.1, 1.1, 0.3, 2.4, 4.1, 6, NM.hullW, T); }
  for (let i = 0; i < 30; i++) palm(176 + (i % 2) * 18, -280 + i * 19, 1.0, 1.0, EPZ); EPZ.visible = false; }
// ---- empty land (2002–2006) ----
const EMPTY = group(0, 0, 0, CITY); NJ.EMPTY = EMPTY; { const r = P.rng(81); for (let i = 0; i < 50; i++) { const m = add(new THREE.IcosahedronGeometry(1.5 + r() * 3, 0), NM.brickD, 200 + r() * 230, 1.0, -200 + r() * 400, EMPTY); m.scale.y = 0.35; } for (let i = 0; i < 26; i++) palm(178 + (i % 2) * 6, -260 + i * 20, 1.0, 1.1, EMPTY); EMPTY.visible = false; }
// 3D text in the city
text3d('big', "WORLD'S BIGGEST", { size: 7, depth: 1.4, face: '#ffd84a', side: '#6a4a10', layers: 18, cw: 2560, glow: 0.35 }, CITY);
text3d('river', 'SHITALAKSHYA', { size: 5, depth: 1.0, face: '#7fe0ff', side: '#0a3a5a', layers: 18, cw: 2560, glow: 0.35 }, CITY);
text3d('name1', 'NARAYAN', { size: 2.6, depth: 0.5, face: '#ffd84a', side: '#6a4a10', layers: 18, cw: 2048, glow: 0.35 }, CITY);
text3d('name2', '+ GANJ (MARKET)', { size: 1.6, depth: 0.35, face: '#ffffff', side: '#3a2418', layers: 18, cw: 2560, glow: 0.3 }, CITY);
text3d('dundee', 'DUNDEE OF THE EAST', { size: 6, depth: 1.2, face: '#ffd84a', side: '#6a4a10', layers: 18, cw: 2560, glow: 0.35 }, CITY);
text3d('epz', '80,000 WORKERS', { size: 5, depth: 1.0, face: '#7fe08a', side: '#1a4a2a', layers: 18, cw: 2560, glow: 0.35 }, CITY);
// =====================================================================================
// FIELD: jute fields, retting pond, drying racks, canal + boat
// =====================================================================================
const FIELD = group(-6000, 0, 0); SET.field = FIELD;
{ gp(3000, 3000, NM.field, 0, 0, 0, 30, FIELD); const pond = add(new THREE.PlaneGeometry(40, 24), NM.river, 20, 0.05, 10, FIELD, { cast: false }); pond.rotation.x = -Math.PI / 2; add(new THREE.PlaneGeometry(14, 600), NM.river, 60, 0.05, 0, FIELD, { cast: false }).rotation.x = -Math.PI / 2;
  // jute plants (instanced stalks + leaf tufts) in plots
  const stalk = cyl(0.025, 0.035, 3.0, 5), tuft = new THREE.IcosahedronGeometry(0.2, 0); const r = P.rng(5);
  for (const [cx, cz, w, d] of [[-30, -20, 36, 50], [-30, 50, 36, 40], [-80, 0, 40, 90], [-10, -70, 50, 30]]) for (let i = 0; i < w * d * 0.9; i++) { const x = cx + (r() - 0.5) * w, z = cz + (r() - 0.5) * d, s = 0.85 + r() * 0.3; inst('stk', stalk, NM.juteGD, x, 1.5 * s, z, 0, s, s, s, (r() - 0.5) * 0.1, (r() - 0.5) * 0.1, null, FIELD); inst('tft', tuft, r() < 0.5 ? NM.juteG : NM.juteGD, x, 3.05 * s, z, r() * 3, s, s * 2.2, s, 0, 0, null, FIELD); inst('tft2', tuft, NM.juteG, x + 0.08, 2.5 * s, z, r() * 3, s * 0.8, s * 1.2, s * 0.8, 0, 0, null, FIELD); }
  // retting bundles in the pond
  NJ.BUNDLES = []; for (let i = 0; i < 18; i++) { const G = group(10 + (i % 6) * 3.4, 0.1, 2 + Math.floor(i / 6) * 3.6, FIELD); for (let k = 0; k < 6; k++) { const m = add(cyl(0.12, 0.12, 2.6, 5), NM.juteGD, (k % 3) * 0.24 - 0.24, 0.12 + Math.floor(k / 3) * 0.2, 0, G); m.rotation.x = Math.PI / 2; } NJ.BUNDLES.push(G); }
  // drying racks with golden fibre
  NJ.RACKS = []; for (let i = 0; i < 5; i++) { const G = group(-6 + i * 5, 0, 34, FIELD); for (const s of [-1, 1]) add(cyl(0.06, 0.07, 2.8, 6), NM.bamboo, s * 2, 1.4, 0, G); add(cyl(0.05, 0.05, 4.4, 6), NM.bamboo, 0, 2.6, 0, G).rotation.z = Math.PI / 2;
    const f = add(new THREE.PlaneGeometry(4.0, 2.2, 8, 1), toon({ map: tx(juteT(10 + i)), side: THREE.DoubleSide, transparent: false }), 0, 1.5, 0, G, { cast: true }); NJ.RACKS.push(f); }
  // canal boat being loaded
  NJ.FBOAT = countryBoat(FIELD, 10, 'jute', true); NJ.FBOAT.position.set(60, 0.05, 30);
  for (let i = 0; i < 6; i++) { const G = group(-20 + i * 9, 0, -2 + (i % 2) * 4, FIELD); add(cyl(0.12, 0.2, 2.4, 6), NM.trunk, 0, 1.2, 0, G); }
  { const r2 = P.rng(9); for (let i = 0; i < 70; i++) { const a = r2() * 6.283, d = 140 + r2() * 600; palm(Math.cos(a) * d, Math.sin(a) * d, 0, 1.0 + r2() * 0.8, FIELD); } } }
// =====================================================================================
// LOOM HALL
// =====================================================================================
const LOOM = group(6000, 0, 0); SET.loom = LOOM; NJ.SHUTTLES = []; NJ.SHAFTS = [];
{ wb(-40, 40, -0.1, 0, -14, 14, NM.floorL, LOOM, { cast: false }); wb(-40, 40, 0, 9, -14.3, -14, NM.wallL, LOOM); wb(-40, 40, 0, 9, 14, 14.3, NM.wallL, LOOM); wb(-40.3, -40, 0, 9, -14, 14, NM.wallL, LOOM); wb(40, 40.3, 0, 9, -14, 14, NM.wallL, LOOM);
  for (let i = 0; i < 13; i++) { const x = -39 + i * 6; const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(6, 0); s.lineTo(6, 3); s.lineTo(0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 28, bevelEnabled: false }); add(g, [NM.saw, NM.saw], x, 9, -14, LOOM); wb(x + 5.92, x + 6.0, 9, 12, -14, 14, NM.sky, LOOM, { cast: false }); }
  for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { const x = -34 + i * 8, z = -10 + row * 6.5; const G = group(x, 0, z, LOOM); wb(-1.6, 1.6, 0, 0.3, -1.0, 1.0, NM.loomF, G); for (const s of [-1, 1]) wb(s * 1.6 - 0.15, s * 1.6 + 0.15, 0.3, 1.9, -1.0, 1.0, NM.loomF, G); wb(-1.6, 1.6, 1.8, 2.0, -0.9, 0.9, NM.loomF, G);
    add(cyl(0.18, 0.18, 3.0, 10), NM.cloth, 0, 0.6, 0.7, G).rotation.z = Math.PI / 2; const c = add(new THREE.PlaneGeometry(3.0, 1.0), NM.cloth, 0, 1.0, 0.25, G, { cast: false }); c.rotation.x = -1.1; add(cyl(0.12, 0.12, 3.0, 10), NM.loomW, 0, 1.6, -0.7, G).rotation.z = Math.PI / 2;
    const sh = wb(-0.15, 0.15, 1.18, 1.28, 0.0, 0.12, NM.loomW, G); NJ.SHUTTLES.push(sh); line3([1.2, 2.0, 0], [1.2, 7.4, 0], 0.03, NM.belt, G); }
  for (let row = 0; row < 4; row++) { const sh = add(cyl(0.1, 0.1, 76, 8), NM.shaftC, 0, 7.4, -10 + row * 6.5, LOOM); sh.rotation.z = Math.PI / 2; NJ.SHAFTS.push(sh); }
  for (let i = 0; i < 12; i++) { const G = group(-36 + i * 6.5, 0, 12.4, LOOM); for (let k = 0; k < 5; k++) wb(-0.55, 0.55, k * 0.45, k * 0.45 + 0.42, -0.35, 0.35, NM.hess, G); }
  NJ.LLAMPS = []; for (let i = 0; i < 10; i++) for (const z of [-7, 3]) { add(cyl(0.01, 0.01, 1.5, 4), NM.black, -36 + i * 8, 8.2, z, LOOM); NJ.LLAMPS.push(add(new THREE.ConeGeometry(0.4, 0.3, 12, 1, true), NM.lamp, -36 + i * 8, 7.4, z, LOOM, { cast: false })); } }
// =====================================================================================
// DESK: antique world map (lon -15..100, lat 5..62), pins, routes, inset sketch
// =====================================================================================
const DESK = group(20000, 0, 0); SET.desk = DESK;
const MKX = 0.034, ML0 = -15, ML1 = 100, MA0 = 5, MA1 = 62, MXc = 42.5, MZc = 33.5; const MX = (lo) => (lo - MXc) * MKX, MZ = (la) => -(la - MZc) * MKX * 1.15; NJ.MX = MX; NJ.MZ = MZ;
{ wb(-4.2, 4.2, -0.3, 0, -2.6, 2.6, NM.desk, DESK); wb(-12, 12, -2, 6, -6.0, -5.8, tiled(S5.wallPaint(31, '#e8dcc4', '#dccca8'), 3, 3, 0.02), DESK);
  const x0 = MX(ML0), x1 = MX(ML1), z0 = MZ(MA1), z1 = MZ(MA0); const m = add(new THREE.PlaneGeometry(x1 - x0, z1 - z0), NM.mapM, (x0 + x1) / 2, 0.006, (z0 + z1) / 2, DESK, { cast: false }); m.rotation.x = -Math.PI / 2; wb(x0 - 0.02, x1 + 0.02, 0, 0.005, z0 - 0.02, z1 + 0.02, toon({ color: '#c8b48a' }), DESK);
  const L = group(3.3, 0, -1.9, DESK); add(cyl(0.22, 0.26, 0.06, 18), NM.greyD, 0, 0.03, 0, L); line3([0, 0.06, 0], [0.1, 1.2, 0.3], 0.03, NM.greyD, L); line3([0.1, 1.2, 0.3], [-0.5, 1.5, 0.9], 0.03, NM.greyD, L); const sh = add(new THREE.ConeGeometry(0.28, 0.36, 18, 1, true), toon({ color: '#2f6a5a', side: THREE.DoubleSide }), -0.5, 1.38, 0.9, L); sh.rotation.x = 0.6;
  add(cyl(0.14, 0.12, 0.3, 18), toon({ color: '#e8e4dc' }), 3.4, 0.15, 1.6, DESK); add(cyl(0.12, 0.12, 0.01, 18), toon({ color: '#3a2418' }), 3.4, 0.29, 1.6, DESK);
  for (const [x, z, a, c] of [[-3.0, 1.9, 0.4, '#ffc93a'], [-3.1, 2.0, 0.6, '#3a8ac8']]) add(cyl(0.012, 0.012, 0.36, 6), toon({ color: c }), x, 0.012, z, DESK).rotation.set(0, a, Math.PI / 2); }
NJ.PINS = {}; for (const [k, lo, la, col] of [['dundee', -2.97, 56.46, '#7aa0d8'], ['kolkata', 88.36, 22.57, '#e8903a'], ['nj', 90.5, 23.62, '#2fae4a']]) { const G = group(MX(lo), 0, MZ(la), DESK); add(cyl(0.006, 0.006, 0.16, 6), NM.steel, 0, 0.08, 0, G); add(new THREE.SphereGeometry(0.028, 14, 10), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.2 }), 0, 0.17, 0, G); G.visible = false; NJ.PINS[k] = G; }
// routes from Narayanganj (1800s jute trade) as tubes revealed with drawRange
NJ.ROUTES = []; { const S0 = [MX(90.5), 0.03, MZ(23.62)]; const dests = [[-3.0, 56.4], [-0.1, 51.5], [10, 53.5], [31.2, 30.0], [72.8, 19.0], [55, 25]];
  for (const [lo, la] of dests) { const E = [MX(lo), 0.03, MZ(la)], M = [(S0[0] + E[0]) / 2, 0.35, (S0[2] + E[2]) / 2 + 0.15]; const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...S0), new THREE.Vector3(...M), new THREE.Vector3(...E)); const g = new THREE.TubeGeometry(curve, 64, 0.008, 6, false);
    const m = add(g, toon({ color: '#c8302a', emissive: new THREE.Color('#c8302a'), emissiveIntensity: 0.3 }), 0, 0, 0, DESK, { cast: false }); m.userData.n = g.index.count; g.setDrawRange(0, 0); NJ.ROUTES.push(m); } }
// inset sketch (9:16, flat, top = north) at Narayanganj
NJ.INSET_P = [MX(90.5) + 0.15, 0.06, MZ(23.62) + 0.23]; NJ.INSET_H = 0.32;
const loadImg = async (src) => { try { const im = new Image(); im.src = src; await im.decode(); return im; } catch (e) { const [c, g] = cvs(540, 960); g.fillStyle = '#e8e0cc'; g.fillRect(0, 0, 540, 960); return c; } };
const INSET_IM = await loadImg('tex/inset.jpg');
{ const [x, y, z] = NJ.INSET_P; wb(x - 0.1, x + 0.1, 0.045, y - 0.002, z - 0.172, z + 0.172, toon({ color: '#fbf8f0' }), DESK); const t = new THREE.Texture(INSET_IM); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
  const m = add(new THREE.PlaneGeometry(0.18, 0.32), toon({ map: t, roughness: 0.95, envK: 0.3 }), x, y, z, DESK, { cast: false }); m.rotation.x = -Math.PI / 2; add(new THREE.SphereGeometry(0.014, 10, 8), toon({ color: '#e2363b' }), x, y + 0.012, z - 0.15, DESK); }

// ---- ending cameo: two real shops on the riverside street (shown only in the end shot) ----
NJ.SHOPX = group(0, 0, 0, MOD);
{ const SX = 25.6, Y0 = 1.0;
  const signT = (name, sub, bn, bg, fg, acc) => { const [c, g] = cvs(1536, 384); g.fillStyle = bg; g.fillRect(0, 0, 1536, 384); g.fillStyle = acc; g.fillRect(0, 344, 1536, 40); g.fillRect(0, 0, 1536, 18);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 210; g.font = `${s}px Anton`; while (g.measureText(name).width > 1000 && s > 40) { s -= 6; g.font = `${s}px Anton`; } g.fillText(name, 600, 150);
    g.font = 'bold 66px FreeSans'; g.fillText(bn, 600, 290); g.font = '54px Anton'; g.fillStyle = fg; let t = sub; g.save(); g.translate(1290, 190); g.textAlign = 'center';
    t.split('|').forEach((ln, i, a) => g.fillText(ln, 0, (i - (a.length - 1) / 2) * 72)); g.restore(); g.strokeStyle = fg; g.globalAlpha = 0.5; g.lineWidth = 6; g.beginPath(); g.moveTo(1060, 60); g.lineTo(1060, 320); g.stroke(); return c; };
  const bladeT = (name, bg, fg) => { const [c, g] = cvs(256, 768); g.fillStyle = bg; g.fillRect(0, 0, 256, 768); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(128, 384); g.rotate(-Math.PI / 2); let s = 150; g.font = `${s}px Anton`; while (g.measureText(name).width > 700 && s > 30) { s -= 6; g.font = `${s}px Anton`; } g.fillText(name, 0, 8); g.restore(); return c; };
  const glassT = (warm, seed) => { const [c, g] = cvs(512, 512), r = P.rng(seed); const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, warm); gr.addColorStop(1, '#3a2a24'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,.10)'; g.beginPath(); g.moveTo(40 + i * 90, 0); g.lineTo(80 + i * 90, 0); g.lineTo(20 + i * 90, 512); g.lineTo(-20 + i * 90, 512); g.fill(); } g.fillStyle = 'rgba(255,250,235,.85)'; for (let i = 0; i < 4; i++) g.fillRect(30 + i * 125, 20, 70, 10); return c; };
  const shop = (z0, z1, o) => { const G = group(0, 0, 0, NJ.SHOPX), zc = (z0 + z1) / 2, w = z1 - z0;
    // frontage frame + glass + door
    wb(SX, SX + 0.25, Y0, Y0 + 3.2, z0, z0 + 0.3, o.frameM, G); wb(SX, SX + 0.25, Y0, Y0 + 3.2, z1 - 0.3, z1, o.frameM, G); wb(SX, SX + 0.25, Y0, Y0 + 0.5, z0, z1, o.frameM, G);
    const gl = add(new THREE.PlaneGeometry(w - 0.6, 2.7), toon({ map: tx(glassT(o.warm, o.seed)), emissive: new THREE.Color(o.warm), emissiveIntensity: 0.35, emissiveMap: tx(glassT(o.warm, o.seed)) }), SX + 0.12, Y0 + 1.85, zc, G, { cast: false }); gl.rotation.y = Math.PI / 2;
    wb(SX + 0.1, SX + 0.2, Y0 + 0.5, Y0 + 3.2, zc + w * 0.18, zc + w * 0.18 + 0.08, o.frameM, G);
    // awning
    const aw = wb(SX, SX + 1.6, Y0 + 3.2, Y0 + 3.42, z0 - 0.1, z1 + 0.1, o.awnM, G); for (let z = z0 + 0.2; z < z1; z += 0.9) wb(SX + 1.6, SX + 1.66, Y0 + 3.0, Y0 + 3.42, z, z + 0.45, o.stripeM, G);
    // facade sign box
    wb(SX + 1.3, SX + 1.6, Y0 + 3.42, Y0 + 5.2, z0 - 0.1, z1 + 0.1, o.frameM, G); for (const zz of [z0 + 0.3, z1 - 0.3]) wb(SX, SX + 1.3, Y0 + 4.9, Y0 + 5.0, zz - 0.05, zz + 0.05, NM.steel, G); const sg = add(new THREE.PlaneGeometry(w, 1.66), toon({ map: tx(o.sign), emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.22, emissiveMap: tx(o.sign) }), SX + 1.61, Y0 + 4.31, zc, G, { cast: false }); sg.rotation.y = Math.PI / 2;
    // blade sign sticking out (readable from the street)
    // sandwich board on the pavement
    const sb = group(SX + 1.0, Y0, zc - w * 0.25, G); sb.rotation.y = Math.PI / 2; for (const sgn of [1, -1]) { const p = add(new THREE.PlaneGeometry(0.6, 0.95), toon({ map: tx(o.board), side: THREE.DoubleSide }), 0, 0.5, sgn * 0.16, sb, { cast: true }); p.rotation.x = sgn * 0.2; }
    o.extra && o.extra(G, zc, w); return G; };
  const pinkM = toon({ color: '#1f9a4a' }), pinkL = toon({ color: '#d6f2dc' }), whiteM = toon({ color: '#fbf7f2' }), redM = toon({ color: '#c8172e' }), creamM = toon({ color: '#fff1cf' }), brownM = toon({ color: '#6a3a22' });
  const boardT = (lines, bg, fg) => { const [c, g] = cvs(256, 400); g.fillStyle = '#2a2a2e'; g.fillRect(0, 0, 256, 400); g.fillStyle = bg; g.fillRect(14, 14, 228, 372); g.fillStyle = fg; g.textAlign = 'center'; lines.forEach((l, i) => { g.font = (i ? '40px' : '56px') + ' Anton'; g.fillText(l, 128, 80 + i * 70); }); return c; };
  // ChaJoy: boba tea + soft-serve ice cream
  shop(-30.5, -23.4, { frameM: whiteM, awnM: pinkM, stripeM: whiteM, warm: '#e2ffe6', seed: 3, bladeZ: -30.9,
    sign: signT('ChaJoy', 'ICE CREAM|& TEA', 'চা জয়', '#1f9a4a', '#ffffff', '#d6f2dc'), blade: bladeT('ChaJoy', '#1f9a4a', '#ffffff'), board: boardT(['BOBA', 'MILK TEA', 'FRUIT TEA', 'SUNDAE', 'CONES'], '#e6f7ea', '#157a3a'),
    extra: (G, zc) => { const C = group(SX + 1.45, Y0 + 5.2, zc - 1.9, G); add(new THREE.ConeGeometry(0.28, 0.75, 14), toon({ color: '#d9a45a' }), 0, 0.37, 0, C).rotation.x = Math.PI; for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.3 - i * 0.07, 16, 12), whiteM, 0, 0.82 + i * 0.26, 0, C);
      add(new THREE.ConeGeometry(0.1, 0.22, 12), whiteM, 0, 1.62, 0, C); const K = group(SX + 1.45, Y0 + 5.2, zc + 1.9, G); add(cyl(0.26, 0.2, 0.8, 16), toon({ color: '#c99a6a' }), 0, 0.4, 0, K); add(cyl(0.28, 0.28, 0.05, 16), pinkM, 0, 0.82, 0, K); add(cyl(0.035, 0.035, 0.5, 8), pinkM, 0.06, 1.0, 0, K).rotation.z = -0.25;
      for (let i = 0; i < 8; i++) add(new THREE.SphereGeometry(0.045, 8, 6), toon({ color: '#3a2418' }), Math.cos(i) * 0.12, 0.1 + (i % 3) * 0.05, Math.sin(i) * 0.12, K); } });
  // Tasty Treat: cakes, pastries, fast food
  shop(-22.4, -15.6, { frameM: redM, awnM: redM, stripeM: creamM, warm: '#ffe8b8', seed: 4, bladeZ: -15.2,
    sign: signT('Tasty Treat', 'CAKES|BAKERY', 'টেস্টি ট্রিট', '#c8172e', '#ffffff', '#ffd23a'), blade: bladeT('Tasty Treat', '#c8172e', '#ffffff'), board: boardT(['TODAY', 'CAKES', 'PASTRY', 'BURGER', 'PIZZA'], '#fff1cf', '#c8172e'),
    extra: (G, zc) => { const K = group(SX + 0.55, Y0 + 0.5, zc - 1.2, G); wb(-0.25, 0.25, 0, 0.5, -0.6, 0.6, whiteM, K); [[0.42, '#fff1cf'], [0.32, '#f2a6b8'], [0.22, '#fff1cf']].forEach(([r, col], i) => add(cyl(r, r, 0.22, 20), toon({ color: col }), 0, 0.61 + i * 0.22, 0, K));
      add(new THREE.SphereGeometry(0.06, 8, 6), redM, 0, 1.24, 0, K); for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.035, 6, 5), redM, Math.cos(i * 1.26) * 0.38, 0.73, Math.sin(i * 1.26) * 0.38, K); const K2 = group(SX + 0.55, Y0 + 0.5, zc + 1.4, G); wb(-0.25, 0.25, 0, 0.5, -0.6, 0.6, whiteM, K2); for (let i = 0; i < 3; i++) { add(cyl(0.16, 0.16, 0.14, 14), brownM, 0, 0.57, -0.36 + i * 0.36, K2); add(cyl(0.16, 0.16, 0.04, 14), creamM, 0, 0.66, -0.36 + i * 0.36, K2); } } });
  NJ.SHOPX.visible = false;
  // anything of the existing facades that would poke into the shopfronts (ground-floor windows, sills, old signs, balconies) is hidden while the shops show
  NJ.SHOPHIDE = []; MOD.updateMatrixWorld(true); const bb = new THREE.Box3();
  MOD.traverse((o) => { if (!o.isMesh || o.isInstancedMesh) return; let p = o; while (p) { if (p === NJ.SHOPX) return; p = p.parent; } bb.setFromObject(o);
    if (bb.min.x >= 25.55 && bb.max.x <= 27.6 && bb.max.y > 1.05 && bb.min.y < 6.4 && bb.max.z > -30.8 && bb.min.z < -15.3 && bb.max.x - bb.min.x < 4 && bb.max.z - bb.min.z < 9) { o.userData.v0 = o.visible; NJ.SHOPHIDE.push(o); } });
  console.log('shophide', NJ.SHOPHIDE.length); }
NJ.X = {};
flushInst();
