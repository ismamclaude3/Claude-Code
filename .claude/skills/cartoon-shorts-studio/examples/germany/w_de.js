// =====================================================================================
// ---------- world ----------  "Why University in Germany Is (Almost) Free"
// SET.town  (0,0,0)        old university town: Universitätsplatz, university main building, tram street,
//                          half-timbered houses, linden trees, hospital, student housing with a real interior flat
// SET.desk  (20000,0,0)    big drawing desk: 3D map of Germany (16 state tiles), 2006 newspaper, inset town sketch
// =====================================================================================
const DE = {}; window.DE = DE;
const sst = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// ---------------- painters ----------------
const cobbleT = (seed = 3) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = '#4e4a44'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) for (let x = -(y / 32 % 2) * 16; x < 512; x += 32) { g.fillStyle = pick(r, ['#8a847a', '#968e82', '#7a746c', '#a0978a', '#827a72', '#8e8070']); g.beginPath(); g.roundRect(x + 2, y + 2, 28, 28, 8); g.fill();
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 6, y + 5, 14, 4); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + 4, y + 24, 22, 4); } return c; };
const paveT = () => { const [c, g] = cvs(256, 256), r = P.rng(4); g.fillStyle = '#bcb4a6'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.06})`; g.fillRect(r() * 256, r() * 256, 3, 3); }
  g.strokeStyle = 'rgba(70,60,50,.35)'; g.lineWidth = 3; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } return c; };
const fachT = (seed, plaster = '#f2ead8', wood = '#4a2e1e') => { const [c, g] = cvs(512, 384), r = P.rng(seed); g.fillStyle = plaster; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,100,70' : '255,255,255'},${r() * 0.06})`; g.beginPath(); g.ellipse(r() * 512, r() * 384, 2 + r() * 10, 2 + r() * 6, 0, 0, 7); g.fill(); }
  g.fillStyle = wood; g.fillRect(0, 0, 512, 22); g.fillRect(0, 362, 512, 22); g.fillRect(0, 186, 512, 16); for (let x = 0; x <= 512; x += 128) g.fillRect(x - 9, 0, 18, 384);
  g.strokeStyle = wood; g.lineWidth = 15; g.lineCap = 'butt'; for (let x = 0; x < 512; x += 256) { g.beginPath(); g.moveTo(x + 6, 200); g.lineTo(x + 122, 364); g.moveTo(x + 250, 200); g.lineTo(x + 134, 364); g.moveTo(x + 134, 20); g.lineTo(x + 250, 186); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.18)'; for (let x = 0; x <= 512; x += 128) g.fillRect(x + 6, 0, 3, 384); return c; };
const tileRoofT = (seed, base = [168, 72, 46]) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = `rgb(${base[0] * 0.55 | 0},${base[1] * 0.55 | 0},${base[2] * 0.55 | 0})`; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) for (let x = -(y / 32 % 2) * 16; x < 512; x += 32) { const v = 0.82 + r() * 0.3; const gr = g.createLinearGradient(x, 0, x + 30, 0); gr.addColorStop(0, `rgb(${base[0] * v * 0.8 | 0},${base[1] * v * 0.8 | 0},${base[2] * v * 0.8 | 0})`); gr.addColorStop(0.5, `rgb(${base[0] * v | 0},${base[1] * v | 0},${base[2] * v | 0})`); gr.addColorStop(1, `rgb(${base[0] * v * 0.7 | 0},${base[1] * v * 0.7 | 0},${base[2] * v * 0.7 | 0})`);
    g.fillStyle = gr; g.beginPath(); g.roundRect(x + 1, y + 1, 30, 31, [2, 2, 14, 14]); g.fill(); if (r() < 0.06) { g.fillStyle = 'rgba(60,80,40,.35)'; g.fillRect(x + 4, y + 18, 20, 10); } } return c; };
const plasterT = (seed, base) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.05})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 2 + r() * 14, 2 + r() * 8, 0, 0, 7); g.fill(); } return c; };
const paperT = (seed = 5, base = '#efe6d0') => { const [c, g] = cvs(1024, 1024), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,100,60' : '255,255,255'},${r() * 0.05})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 3, 1 + r() * 2); } return c; };
// map paper: sea in the north, neighbour outlines, grid, compass rose (covers lon 4.5..16.5, lat 46.5..55.8)
const MAPB = { lo0: 4.0, lo1: 16.6, la0: 46.2, la1: 56.0 };
const mapPaperT = () => { const W = 2048, H = 2048, [c, g] = cvs(W, H), r = P.rng(21); g.fillStyle = '#d6c8a4'; g.fillRect(0, 0, W, H);
  const X = (lo) => (lo - MAPB.lo0) / (MAPB.lo1 - MAPB.lo0) * W, Y = (la) => (MAPB.la1 - la) / (MAPB.la1 - MAPB.la0) * H;
  g.fillStyle = '#a8cfe0'; g.beginPath(); g.moveTo(X(4.0), Y(56)); g.lineTo(X(4.0), Y(53.0)); g.lineTo(X(5.0), Y(53.35)); g.lineTo(X(7.0), Y(53.75)); g.lineTo(X(8.6), Y(53.95)); g.lineTo(X(8.3), Y(54.9)); g.lineTo(X(8.6), Y(55.4)); g.lineTo(X(8.1), Y(56)); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(X(10.0), Y(56)); g.lineTo(X(10.6), Y(54.9)); g.lineTo(X(11.0), Y(54.45)); g.lineTo(X(12.2), Y(54.25)); g.lineTo(X(13.2), Y(54.6)); g.lineTo(X(14.3), Y(54.15)); g.lineTo(X(16.6), Y(54.5)); g.lineTo(X(16.6), Y(56)); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(40,90,120,.35)'; g.lineWidth = 3; for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(X(4.0), Y(53.0 + k * 0.5)); g.lineTo(X(8.0), Y(53.8 + k * 0.4)); g.stroke(); }
  g.strokeStyle = 'rgba(90,70,40,.18)'; g.lineWidth = 2; for (let lo = 5; lo <= 16; lo++) { g.beginPath(); g.moveTo(X(lo), 0); g.lineTo(X(lo), H); g.stroke(); } for (let la = 47; la <= 55; la++) { g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(W, Y(la)); g.stroke(); }
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,90,50' : '255,255,255'},${r() * 0.05})`; g.fillRect(r() * W, r() * H, 3, 2); }
  g.save(); g.translate(X(15.6), Y(47.2)); g.fillStyle = '#7a5a3a'; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, -70); g.lineTo(12, 0); g.lineTo(-12, 0); g.closePath(); g.fill(); } g.font = 'bold 40px "Cardo"'; g.textAlign = 'center'; g.fillText('N', 0, -80); g.restore();
  g.fillStyle = 'rgba(80,60,40,.5)'; g.font = 'italic 54px "Cardo"'; g.textAlign = 'center'; g.fillText('Nordsee', X(6.0), Y(54.6)); g.fillText('Ostsee', X(14.0), Y(55.1)); return c; };
const newsT = (photo) => { const W = 1400, H = 2000, [c, g] = cvs(W, H), r = P.rng(31); g.fillStyle = '#ede6d4'; g.fillRect(0, 0, W, H); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(120,100,60,${r() * 0.05})`; g.fillRect(r() * W, r() * H, 3, 2); }
  g.fillStyle = '#1e1a16'; g.textAlign = 'center'; g.font = '900 150px "Cardo"'; g.fillText('Tageblatt', W / 2, 170); g.fillRect(60, 200, W - 120, 6); g.font = '36px "Cardo"'; g.fillText('MITTWOCH, 2006 · AUSGABE 214 · 1,20 €', W / 2, 250); g.fillRect(60, 275, W - 120, 3);
  g.font = '900 104px "Anton"'; g.fillText('STUDIENGEBÜHREN:', W / 2, 400); g.fillStyle = '#b8241e'; g.font = '900 132px "Anton"'; g.fillText('500 € PRO SEMESTER', W / 2, 540); g.fillStyle = '#1e1a16'; g.font = 'italic 44px "Cardo"'; g.fillText('Studierende protestieren in vielen Städten', W / 2, 615);
  // photo slot: x 760..1340, y 660..1691 (9:16)
  const PX = 760, PY = 660, PW = 580, PH = 1031; if (photo) g.drawImage(photo, PX, PY, PW, PH); else { g.fillStyle = '#c8c0b0'; g.fillRect(PX, PY, PW, PH); } g.strokeStyle = '#1e1a16'; g.lineWidth = 4; g.strokeRect(PX, PY, PW, PH);
  g.font = 'italic 30px "Cardo"'; g.textAlign = 'left'; g.fillText('Am Universitätsplatz: kein Geld für Gebühren', PX, PY + PH + 44);
  g.fillStyle = 'rgba(30,26,22,.55)'; for (let col = 0; col < 2; col++) for (let y = 690; y < 1900; y += 34) { const x0 = 60 + col * 340, w = 300 - (r() < 0.12 ? 120 * r() : 0); if (y % 340 < 34) { g.fillStyle = '#1e1a16'; g.fillRect(x0, y - 8, w * 0.9, 18); g.fillStyle = 'rgba(30,26,22,.55)'; continue; } g.fillRect(x0, y, w, 9); }
  for (let y = 1790; y < 1940; y += 34) g.fillRect(760, y, 560, 9); return { c, PX, PY, PW, PH, W, H }; };
// ---------------- materials ----------------
const GM = {
  cob: tiled(cobbleT(3), 1.0, 1.0, 0.3), pave: tiled(paveT(), 1.6, 1.6, 0.15), road: tiled(S5.asphalt(15, '#4a4a50'), 6, 6, 0.1), roadN: tiled(S5.asphalt(16, '#2a2a2e'), 6, 6, 0.1), grass: tiled(S5.grass(16, '#3f6a2e'), 6, 6, 0.2), field: tiled(S5.grass(17, '#4a6a34'), 40, 40, 0.1),
  sand: tiled(S5.ashlar(11, '#d6b88a'), 3, 3, 0.25), sandD: tiled(S5.ashlar(12, '#b8986c'), 3, 3, 0.25), sandL: toon({ color: '#e2c89a' }), col: toon({ color: '#e8d4ae' }),
  f1: tiled(fachT(1, '#f2ead8', '#4a2e1e'), 4, 3, 0.15), f2: tiled(fachT(2, '#f4e2c0', '#5a3420'), 4, 3, 0.15), f3: tiled(fachT(3, '#eef0ea', '#3a2a22'), 4, 3, 0.15),
  p1: tiled(plasterT(4, '#e8c890'), 3, 3, 0.05), p2: tiled(plasterT(5, '#d8e0d0'), 3, 3, 0.05), p3: tiled(plasterT(6, '#e8b8a0'), 3, 3, 0.05), p4: tiled(plasterT(7, '#f0eadc'), 3, 3, 0.05), p5: tiled(plasterT(8, '#c8d8e4'), 3, 3, 0.05),
  roofR: tiled(tileRoofT(9, [168, 72, 46]), 2, 2, 0.25), roofO: tiled(tileRoofT(10, [188, 96, 52]), 2, 2, 0.25), roofD: tiled(tileRoofT(11, [110, 60, 50]), 2, 2, 0.25), roofS: tiled(S5.shingle(12, '#4a4a54'), 2, 2, 0.2), copper: toon({ color: '#5a9a84' }),
  white: toon({ color: '#f6f4ee' }), trim: toon({ color: '#f4efe2' }), glass: shiny({ color: '#3a4e66', roughness: 0.12 }), glassL: glowM('#ffd890', 1.5), black: toon({ color: '#1e1e22' }), grey: toon({ color: '#8a8e96' }), greyD: toon({ color: '#4a4e56' }), steel: shiny({ color: '#c8ccd4' }),
  wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4a3020' }), doorG: toon({ color: '#2f5a3a' }), doorR: toon({ color: '#8a2a22' }), doorB: toon({ color: '#2a4a7a' }),
  trunk: toon({ color: '#5a4636' }), lind: toon({ color: '#2f5a28' }), lindD: toon({ color: '#264a22' }), lindL: toon({ color: '#3a6a30' }), hedge: toon({ color: '#2a4a26' }),
  tramY: toon({ color: '#f2c230' }), tramW: toon({ color: '#f4f4f0' }), tramG: shiny({ color: '#2a3a4a', roughness: 0.1 }), rail: shiny({ color: '#b8bcc4' }), wire: toon({ color: '#2a2a2e' }),
  water: shiny({ color: '#5aa0c8', roughness: 0.05, emissive: new THREE.Color('#1a4a6a'), emissiveIntensity: 0.2 }), lamp: glowM('#ffe8b0', 2.6), lampOff: toon({ color: '#d8d4c8' }),
  hosp: tiled(S6.winTex(9, '#e8ecf0', 0.3, 512, 512, 6, 6), 6, 6, 0.05), hospBlue: toon({ color: '#2f6fd8' }), hGlow: glowM('#ffffff', 1.6),
  dorm: tiled(plasterT(14, '#e8e2d6'), 3, 3, 0.05), balc: [toon({ color: '#e86a2a' }), toon({ color: '#3aa0c8' }), toon({ color: '#f2c230' }), toon({ color: '#6ac85a' })],
  floor: tiled(S5.plankFloor(28, '#b07a4a'), 2, 2, 0.1), wallIn: tiled(S5.wallPaint(19, '#f4ead8', '#ecdcc4'), 2, 2, 0.02), ceil: toon({ color: '#f6f2ea' }), table: toon({ color: '#d8b88a' }), sofa: toon({ color: '#3a6aa8' }), rugM: toon({ color: '#d8704a' }),
  desk: tiled(S5.woodGrain(14, '#8a5a34'), 2, 2, 0.1), paper: toon({ map: tx(paperT(5)) }), mapP: toon({ map: clampTex(mapPaperT()), roughness: 0.9 }), base: toon({ color: '#6a5038' }),
  coin: shiny({ color: '#e8b040', roughness: 0.25, metalness: 0.6, emissive: new THREE.Color('#6a4410'), emissiveIntensity: 0.25 }), jar: new THREE.MeshPhysicalMaterial({ color: '#d8f0ff', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0, depthWrite: false, side: THREE.DoubleSide }),
  asph: toon({ color: '#26262a' }), roller: toon({ color: '#f2c230' }), cone: toon({ color: '#f06a24' }), poster: toon({ color: '#ffffff' }),
};
// ---------------- 3D text ----------------
DE.T3 = {};
const text3d = (id, text, o, parent) => { const [c, g] = cvs(o.cw || 2048, o.ch || 512); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const draw = (t) => { g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = c.height * 0.86; g.font = `900 ${s}px "Anton", sans-serif`;
    while (g.measureText(t).width > c.width * 0.96 && s > 20) { s -= 8; g.font = `900 ${s}px "Anton", sans-serif`; } g.fillText(t, c.width / 2, c.height * 0.54); tex.needsUpdate = true; };
  draw(text); const G = group(0, 0, 0, parent); const H = o.size, Wd = H * c.width / c.height, N = o.layers || 18, dep = o.depth ?? H * 0.22;
  const faceM = toon({ map: tex, color: o.face || '#ffffff', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.35, metalness: 0.1, envK: 1.2, emissive: new THREE.Color(o.face || '#ffffff'), emissiveIntensity: o.glow ?? 0.25, emissiveMap: tex });
  const sideM = toon({ map: tex, color: o.side || '#20243a', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.5 });
  const depthM = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 }); const geo = new THREE.PlaneGeometry(Wd, H);
  for (let i = 0; i < N; i++) { const m = add(geo, i === N - 1 ? faceM : sideM, 0, 0, dep * (i / (N - 1) - 1), G, { cast: true }); m.customDepthMaterial = depthM; }
  G.visible = false; G.userData = { draw, text, H, parentOff: parent.position.toArray() }; DE.T3[id] = G; return G; };

// =====================================================================================
// TOWN
// =====================================================================================
const TOWN = group(0, 0, 0); SET.town = TOWN;
const gplane = (w, d, mat, x, y, z, tu, parent = TOWN) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, parent, { cast: false }); m.rotation.x = -Math.PI / 2; const u = m.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / tu, u.getY(i) * d / tu); return m; };
// ground: fields + hills, the square (x -30..30, z -16..16), tram street (z 17..27), side streets
{ const N = 120, S = 3000, pos = [], uv = [], idx = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, v = j / N * 2 - 1, x = Math.sign(u) * u * u * S / 2, z = Math.sign(v) * v * v * S / 2, rr = Math.hypot(x, z);
    const y = -0.08 + sst(260, 900, rr) * (30 + 26 * Math.sin(x * 0.004 + 1) * Math.cos(z * 0.005)); pos.push(x, y, z); uv.push(x / 40, z / 40); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; idx.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = toon({ map: tx(S5.grass(18, '#355a2a'), 1, 1) }); m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; add(g, m, 0, 0, 0, TOWN, { cast: false }); }
gplane(64, 34, GM.cob, 0, 0.0, 0, 1.0); gplane(420, 10, GM.road, 0, 0.01, 22, 6); for (const z of [16.2, 27.8]) gplane(420, 2.4, GM.pave, 0, 0.02, z, 1.6);
for (const z of [17.4, 26.6]) wb(-210, 210, 0, 0.14, z - 0.07, z + 0.07, GM.grey, TOWN, { cast: false });
gplane(8, 120, GM.road, -38, 0.008, -40, 6); gplane(8, 120, GM.road, 38, 0.008, -40, 6); gplane(8, 80, GM.road, -8, 0.008, 70, 6); gplane(8, 80, GM.road, 60, 0.008, 70, 6);
gplane(200, 90, GM.pave, 0, 0.004, -70, 1.6);
// tram rails (two tracks, z 20.6 / 23.4) + overhead wires
DE.RAILZ = [20.6, 23.4]; for (const z of DE.RAILZ) for (const d of [-0.72, 0.72]) wb(-210, 210, 0.01, 0.06, z + d - 0.05, z + d + 0.05, GM.rail, TOWN, { cast: false });
for (let x = -200; x <= 200; x += 25) { for (const z of [18.2, 25.8]) add(cyl(0.09, 0.12, 6.6, 8), GM.greyD, x, 3.3, z, TOWN); wb(x - 0.05, x + 0.05, 6.1, 6.2, 18.2, 25.8, GM.greyD, TOWN); }
for (const z of DE.RAILZ) wb(-200, 200, 5.95, 5.98, z - 0.015, z + 0.015, GM.wire, TOWN, { cast: false });

// ---------------- houses ----------------
const FACH = [GM.f1, GM.f2, GM.f3], PLAS = [GM.p1, GM.p2, GM.p3, GM.p4, GM.p5], ROOFS = [GM.roofR, GM.roofO, GM.roofD, GM.roofR], DOORS = [GM.doorG, GM.doorR, GM.doorB];
DE.WIN = []; // [dayMesh, litMesh] pairs for night
// house: front faces +z of local group; width w (x), depth d, wall height h; gable roof (ridge along x), optional street-facing gable
DE.FP = []; const house = (x, z, ry, w, d, h, k, opt = {}) => { const G = group(x, 0, z, opt.parent || TOWN, ry); { const c = Math.cos(ry), s_ = Math.sin(ry), P = [[-w / 2, 0], [w / 2, 0], [-w / 2, -d], [w / 2, -d]].map(([a, b]) => [x + a * c + b * s_, z - a * s_ + b * c]); DE.FP.push([Math.min(...P.map((p) => p[0])), Math.max(...P.map((p) => p[0])), Math.min(...P.map((p) => p[1])), Math.max(...P.map((p) => p[1])), k]); } const mat = opt.mat || (k % 3 === 0 ? FACH[k % 3] : (k % 2 ? PLAS[k % 5] : FACH[(k >> 1) % 3]));
  wb(-w / 2, w / 2, 0, h, -d, 0, mat, G); wb(-w / 2 - 0.05, w / 2 + 0.05, 0, 0.6, -d - 0.05, 0.05, GM.sandD, G);
  const roof = opt.roof || ROOFS[k % 4], gableFront = opt.gable ?? (k % 3 === 1);
  if (gableFront) { const rh = w * 0.75; const R = prism(d + 0.5, w + 0.6, rh, roof, 0, h, -d / 2, G); R.rotation.y = Math.PI / 2; const gs = new THREE.Shape(); gs.moveTo(-w / 2, 0); gs.lineTo(w / 2, 0); gs.lineTo(0, rh * (w / (w + 0.6))); gs.lineTo(-w / 2, 0); const gg = new THREE.ExtrudeGeometry(gs, { depth: 0.1, bevelEnabled: false }); add(gg, [mat, mat], 0, h, -0.1, G);
    wb(-0.5, 0.5, h + 1.0, h + 2.1, -0.02, 0.06, GM.trim, G); wb(-0.4, 0.4, h + 1.08, h + 2.02, 0.06, 0.08, GM.glass, G, { cast: false }); }
  else { const rh = d * 0.55; const R = prism(w + 0.4, d + 0.8, rh, roof, 0, h, -d / 2, G); R.rotation.y = 0; if (k % 2 === 0) { const dm = group(0, h + rh * 0.3, -0.6, G); wb(-0.7, 0.7, 0, 1.3, -1.2, 0.2, mat, dm); const r2 = prism(1.6, 1.8, 0.8, roof, 0, 1.3, -0.5, dm); r2.rotation.y = Math.PI / 2; wb(-0.45, 0.45, 0.2, 1.1, 0.2, 0.26, GM.glass, dm, { cast: false }); } }
  const dx = opt.dx ?? (k % 2 ? -w / 2 + 1.3 : w / 2 - 1.3); wb(dx - 0.6, dx + 0.6, 0, 2.4, 0.0, 0.1, GM.trim, G); wb(dx - 0.48, dx + 0.48, 0, 2.28, 0.1, 0.14, DOORS[k % 3], G); wb(dx - 0.7, dx + 0.7, 0, 0.16, 0.1, 0.5, GM.grey, G);
  const floors = Math.max(1, Math.floor((h - 0.4) / 3.0)), nWin = Math.max(1, Math.floor((w - 0.8) / 1.7));
  for (let fl = 0; fl < floors; fl++) for (let i = 0; i < nWin; i++) { const wx = -w / 2 + (i + 0.5) * w / nWin; if (!fl && Math.abs(wx - dx) < 1.1) continue; const wy = 0.95 + fl * 3.0;
    wb(wx - 0.52, wx + 0.52, wy - 0.1, wy + 1.55, 0.0, 0.06, GM.trim, G); const lit = (k * 7 + i * 3 + fl) % 3 === 0; const a = wb(wx - 0.42, wx + 0.42, wy, wy + 1.45, 0.06, 0.08, GM.glass, G, { cast: false }); const b = wb(wx - 0.42, wx + 0.42, wy, wy + 1.45, 0.06, 0.08, GM.glassL, G, { cast: false }); b.visible = false; if (lit) DE.WIN.push([a, b]);
    wb(wx - 0.02, wx + 0.02, wy, wy + 1.45, 0.08, 0.1, GM.trim, G, { cast: false }); wb(wx - 0.42, wx + 0.42, wy + 0.95, wy + 0.99, 0.08, 0.1, GM.trim, G, { cast: false });
    if ((k + i + fl) % 4 === 0) { wb(wx - 0.5, wx + 0.5, wy - 0.18, wy - 0.02, 0.06, 0.32, GM.woodD, G); for (let q = -2; q <= 2; q++) add(new THREE.SphereGeometry(0.11, 6, 5), q % 2 ? GM.lindL : toon({ color: pick(P.rng(k + i), ['#e8403a', '#f2c230', '#e86ab8']) }), wx + q * 0.2, wy + 0.02, 0.2, G, { cast: false }); } }
  return G; };
// rows around the square: west side (x -34, facing +x), east side (x 34, facing -x), south side of the street (z 30+, facing -z), north (behind university)
{ const r = P.rng(17); let k = 0;
  const row = (axis, fixed, from, to, ry, skip = []) => { let s = from; while (s < to) { const w = 6 + Math.floor(r() * 4); const c = s + w / 2; s += w + 0.15; if (skip.some(([a, b]) => c > a && c < b)) continue; const h = 6.4 + Math.floor(r() * 3) * 3.0 * 0.5 + r() * 0.6;
      if (axis === 'z') house(fixed, c, ry, w - 0.1, 10, h, k++, {}); else house(c, fixed, ry, w - 0.1, 10, h, k++, {}); } };
  row('z', -33.2, -11, 15.6, Math.PI / 2); row('z', 33.2, -11, 15.6, -Math.PI / 2);
  row('x', 30.2, -200, 200, Math.PI, [[-54, -30], [12, 32]]);   // south side of tram street (hospital + dorm gaps)
  row('x', 17.0, -200, -46, 0); row('x', 17.0, 46, 200, 0);         // north side of the street, outside the square
  for (const zz of [-48, -64, -80]) row('x', zz, -120, 120, 0);
  for (const zz of [46, 62, 78]) row('x', zz, -150, 150, Math.PI, [[-56, -28], [10, 34]]); }
// ---------------- university main building (north side of the square, front faces +z at z = -18) ----------------
DE.UNI = (() => { const G = group(0, 0, -18, TOWN); const W = 52, D = 18, H = 15;
  wb(-W / 2, W / 2, 0, H, -D, 0, GM.sand, G); wb(-W / 2 - 0.2, W / 2 + 0.2, 0, 1.2, -D - 0.2, 0.2, GM.sandD, G); wb(-W / 2 - 0.3, W / 2 + 0.3, H - 0.1, H + 0.7, -D - 0.3, 0.3, GM.sandL, G); wb(-W / 2 - 0.1, W / 2 + 0.1, 5.6, 6.0, 0, 0.25, GM.sandL, G);
  const R = prism(W + 0.6, D + 1.2, 6, GM.roofS, 0, H + 0.7, -D / 2, G); R.rotation.y = 0;
  // windows (two storeys) with round arches on the upper floor
  for (let i = 0; i < 14; i++) { const x = -W / 2 + 2.2 + i * ((W - 4.4) / 13); if (Math.abs(x) < 8.5) continue; for (const [y, hh] of [[1.8, 2.8], [7.2, 4.2]]) { wb(x - 0.85, x + 0.85, y - 0.2, y + hh + 0.2, 0, 0.12, GM.sandL, G); const a = wb(x - 0.7, x + 0.7, y, y + hh, 0.12, 0.14, GM.glass, G, { cast: false }); const b = wb(x - 0.7, x + 0.7, y, y + hh, 0.12, 0.14, GM.glassL, G, { cast: false }); b.visible = false; DE.WIN.push([a, b]);
      wb(x - 0.03, x + 0.03, y, y + hh, 0.14, 0.17, GM.trim, G, { cast: false }); } add(new THREE.CylinderGeometry(0.85, 0.85, 0.24, 16, 1, false, 0, Math.PI), GM.sandL, x, 11.4, 0.0, G).rotation.set(Math.PI / 2, 0, Math.PI / 2); }
  // central portico: 6 columns, steps, pediment, frieze text
  wb(-9, 9, 0, 0.3, 0, 4.6, GM.sandD, G); wb(-9, 9, 0.3, 0.6, 0, 3.8, GM.sandD, G); wb(-9, 9, 0.6, 0.9, 0, 3.0, GM.sandD, G); wb(-8.6, 8.6, 0.9, 1.1, -0.2, 2.6, GM.sandL, G);
  for (let i = 0; i < 6; i++) { const x = -7 + i * 2.8; add(cyl(0.5, 0.58, 9.4, 18), GM.col, x, 5.8, 1.9, G); wb(x - 0.75, x + 0.75, 1.1, 1.4, 1.15, 2.65, GM.sandL, G); wb(x - 0.75, x + 0.75, 10.5, 10.9, 1.15, 2.65, GM.sandL, G); }
  wb(-8.6, 8.6, 10.9, 12.6, -0.2, 2.7, GM.sand, G); const ps = new THREE.Shape(); ps.moveTo(-9, 0); ps.lineTo(9, 0); ps.lineTo(0, 3.4); ps.lineTo(-9, 0); const pg = new THREE.ExtrudeGeometry(ps, { depth: 3.1, bevelEnabled: false }); add(pg, [GM.sandL, GM.sand], 0, 12.6, -0.3, G);
  const fr = add(new THREE.PlaneGeometry(15.5, 1.3), toon({ map: tx(signTex(['UNIVERSITÄT'], '#d6b88a', '#4a3424', 2048, 172)), transparent: false }), 0, 11.75, 2.72, G, { cast: false });
  wb(-1.9, 1.9, 1.1, 5.4, -0.02, 0.12, GM.woodD, G); wb(-1.6, 1.6, 1.1, 5.1, 0.12, 0.16, GM.wood, G); wb(-0.03, 0.03, 1.1, 5.1, 0.16, 0.2, GM.woodD, G);
  // clock tower + copper dome
  wb(-4, 4, H, H + 9, -12, -4, GM.sand, G); wb(-4.3, 4.3, H + 8.6, H + 9.4, -12.3, -3.7, GM.sandL, G); const cl = add(new THREE.CircleGeometry(2.0, 32), GM.white, 0, H + 5.5, -3.98, G, { cast: false }); add(new THREE.RingGeometry(1.9, 2.15, 32), GM.woodD, 0, H + 5.5, -3.96, G, { cast: false });
  DE.HANDS = [0, 1].map((i) => { const h = group(0, H + 5.5, -3.94, G); wb(-0.06, 0.06, 0, i ? 1.6 : 1.1, -0.01, 0.01, GM.black, h, { cast: false }); return h; });
  const dm = add(new THREE.SphereGeometry(3.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), GM.copper, 0, H + 9.4, -8, G); add(cyl(0.2, 0.05, 3.2, 8), GM.copper, 0, H + 14.4, -8, G);
  return G; })();
// side wings closing the square's north corners
house(-30, -16, Math.PI / 2, 8, 8, 12, 3, { mat: GM.sandD, roof: GM.roofS, gable: false }); house(30, -16, -Math.PI / 2, 8, 8, 12, 4, { mat: GM.sandD, roof: GM.roofS, gable: false });
// ---------------- square furniture: fountain, linden trees, benches, bikes, lamps ----------------
{ const F = group(-6, 0, 4, TOWN); add(cyl(3.2, 3.4, 0.7, 28), GM.sandD, 0, 0.35, 0, F); const w = add(cyl(2.95, 2.95, 0.06, 28), GM.water, 0, 0.62, 0, F, { cast: false }); add(cyl(0.5, 0.7, 1.6, 12), GM.sandL, 0, 1.3, 0, F); add(cyl(1.2, 0.3, 0.3, 16), GM.sandL, 0, 2.2, 0, F); add(cyl(0.18, 0.22, 1.4, 8), GM.sandL, 0, 3.0, 0, F); DE.FOUNT = F; }
DE.TREES = []; const linden = (x, z, s = 1, parent = TOWN) => { const G = group(x, 0, z, parent); G.scale.setScalar(s); add(cyl(0.22, 0.32, 3.6, 8), GM.trunk, 0, 1.8, 0, G);
  const r = P.rng(Math.round(x * 7 + z * 13)); for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = 0.6 + r() * 1.0; add(new THREE.IcosahedronGeometry(1.3 + r() * 0.8, 1), [GM.lind, GM.lindD, GM.lindL][i % 3], Math.cos(a) * d, 4.8 + r() * 1.8, Math.sin(a) * d, G); } add(new THREE.IcosahedronGeometry(2.0, 1), GM.lind, 0, 5.6, 0, G); DE.TREES.push(G); return G; };
for (const x of [-26, -18, 18, 26]) for (const z of [-10, 0, 10]) linden(x, z, 0.95 + ((x * z) % 3) * 0.05);
for (let x = -190; x < 190; x += 14) { if (Math.abs(x) < 34 || Math.abs(x + 42) < 12 || Math.abs(x - 22) < 12) continue; linden(x, 28.6, 0.8); }
for (let i = 0; i < 160; i++) { const r = P.rng(900 + i); const x = (r() - 0.5) * 1100, z = (r() - 0.5) * 900; if (Math.abs(x) < 220 && Math.abs(z) < 110) continue; linden(x, z, 1.4 + r() * 1.6); }
const bench = (x, z, ry) => { const G = group(x, 0, z, TOWN, ry); wb(-1, 1, 0.42, 0.48, -0.25, 0.25, GM.wood, G); wb(-1, 1, 0.55, 0.9, 0.22, 0.28, GM.wood, G); for (const s of [-1, 1]) wb(s * 0.85 - 0.04, s * 0.85 + 0.04, 0, 0.42, -0.2, 0.2, GM.black, G); };
bench(-22, -5, Math.PI / 2); bench(-22, 5, Math.PI / 2); bench(22, -5, -Math.PI / 2); bench(22, 5, -Math.PI / 2);
const bike = (x, z, ry, col) => { const G = group(x, 0, z, TOWN, ry); const m = toon({ color: col }); for (const zz of [-0.55, 0.55]) { const w = add(new THREE.TorusGeometry(0.33, 0.03, 6, 18), GM.black, 0, 0.36, zz, G); w.rotation.y = Math.PI / 2; }
  line3([0, 0.36, -0.55], [0, 0.85, 0.05], 0.025, m, G); line3([0, 0.85, 0.05], [0, 0.36, 0.55], 0.025, m, G); line3([0, 0.36, -0.55], [0, 0.4, 0.0], 0.025, m, G); line3([0, 0.85, 0.05], [0, 1.0, 0.45], 0.025, m, G); wb(-0.25, 0.25, 0.98, 1.02, 0.42, 0.48, GM.black, G); wb(-0.08, 0.08, 0.86, 0.9, -0.15, 0.1, GM.black, G); };
{ const cols = ['#c8302a', '#2f5a9c', '#1e1e22', '#e0a820', '#2f8a5a', '#f4f0e4', '#8a4aa8']; let i = 0; for (let x = -24; x <= -12; x += 0.75) bike(x, -12.5, Math.PI / 2 + 0.08 * ((i % 3) - 1), cols[i++ % 7]); for (let x = 12; x <= 24; x += 0.75) bike(x, -12.5, Math.PI / 2 + 0.08 * ((i % 3) - 1), cols[i++ % 7]); }
DE.LAMPS = []; const lamp = (x, z) => { add(cyl(0.06, 0.09, 4.2, 8), GM.black, x, 2.1, z, TOWN); wb(x - 0.22, x + 0.22, 4.2, 4.3, z - 0.22, z + 0.22, GM.black, TOWN); const L = add(new THREE.CylinderGeometry(0.16, 0.24, 0.5, 6), GM.lamp, x, 4.5, z, TOWN, { cast: false }); add(new THREE.ConeGeometry(0.32, 0.3, 6), GM.black, x, 4.9, z, TOWN); DE.LAMPS.push(L); };
for (const x of [-28, -14, 0, 14, 28]) for (const z of [-14, 14]) { if (z > 0 && x === 0) continue; lamp(x + (z > 0 ? 3 : 0), z); } for (let x = -180; x < 180; x += 22) { if (Math.abs(x - 22) < 9) continue; lamp(x, 27.4); }
// tram stop (south-east of the square) + timetable sign
{ const S = group(8, 0, 17.9, TOWN); for (const x of [-3, 3]) add(cyl(0.05, 0.05, 2.6, 6), GM.steel, x, 1.3, -0.4, S); wb(-3.3, 3.3, 2.6, 2.7, -1.2, 0.2, GM.steel, S); wb(-3.2, 3.2, 0.3, 2.5, -1.2, -1.14, GM.glass, S, { cast: false }); wb(-2, 0.4, 0.45, 0.52, -1.05, -0.75, GM.wood, S);
  add(new THREE.PlaneGeometry(1.4, 0.5), toon({ map: tx(signTex(['UNIVERSITÄT'], '#f2c230', '#1e1e22', 512, 180)) }), 2.2, 3.05, -0.3, S, { cast: false }); add(cyl(0.04, 0.04, 3.3, 6), GM.steel, 2.2, 1.65, -0.32, S); add(new THREE.CircleGeometry(0.3, 20), toon({ color: '#2a8a3a' }), 2.2, 3.55, -0.3, S, { cast: false }); }
// ---------------- the tram (moves along x on track z = 20.6; front = +x) ----------------
DE.TRAM = (() => { const G = group(0, 0, 20.6, TOWN); const seg = (x0, x1, front) => { wb(x0, x1, 0.45, 3.35, -1.25, 1.25, GM.tramW, G); wb(x0, x1, 0.4, 1.15, -1.27, 1.27, GM.tramY, G); wb(x0, x1, 3.05, 3.4, -1.27, 1.27, GM.tramY, G); wb(x0 + 0.3, x1 - 0.3, 1.45, 2.85, -1.29, 1.29, GM.tramG, G, { cast: false });
    for (let x = x0 + 2.6; x < x1 - 0.5; x += 2.6) wb(x - 0.05, x + 0.05, 1.45, 2.85, -1.31, 1.31, GM.tramW, G, { cast: false }); wb(x0 + 1.0, x0 + 2.4, 0.5, 2.9, -1.3, 1.3, toon({ color: '#d8a020' }), G, { cast: false }); };
  seg(-13, -4.6); seg(-4.4, 4.4); seg(4.6, 12.4); const nose = add(new THREE.SphereGeometry(1.27, 18, 12, 0, Math.PI, 0, Math.PI), GM.tramY, 12.4, 1.9, 0, G); nose.scale.set(0.7, 1.15, 1); nose.rotation.y = -Math.PI / 2;
  wb(12.2, 13.15, 1.7, 2.9, -1.0, 1.0, GM.tramG, G, { cast: false }); const nose2 = add(new THREE.SphereGeometry(1.27, 18, 12, 0, Math.PI, 0, Math.PI), GM.tramY, -13, 1.9, 0, G); nose2.scale.set(0.7, 1.15, 1); nose2.rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(1.6, 0.36), toon({ map: tx(signTex(['3 · UNIVERSITÄT'], '#1e1e22', '#ffb020', 512, 116)) }), 12.9, 3.1, 0, G, { cast: false }).rotation.y = Math.PI / 2;
  line3([0, 3.4, 0], [1.2, 5.95, 0], 0.04, GM.black, G); line3([1.2, 5.95, 0], [-0.4, 5.95, 0], 0.03, GM.black, G); for (const x of [-10, -2, 7]) wb(x - 1, x + 1, 0.05, 0.45, -1.1, 1.1, GM.black, G);
  for (const x of [8.0, 12.6]) { add(new THREE.SphereGeometry(0.12, 8, 6), GM.lamp, 13.05, 0.9, x === 8 ? -0.8 : 0.8, G, { cast: false }); } return G; })();
// ---------------- hospital (south side, x -54..-30, faces -z) ----------------
DE.HOSP = (() => { const G = group(-42, 0, 36, TOWN, Math.PI); wb(-11, 11, 0, 16, -14, 0, GM.hosp, G); wb(-11.3, 11.3, 16, 16.6, -14.3, 0.3, GM.white, G); wb(-4, 4, 0, 3.6, 0, 3.5, GM.white, G); wb(-3.6, 3.6, 0.2, 3.0, 0.1, 0.14, GM.glass, G, { cast: false });
  const sg = add(new THREE.PlaneGeometry(7, 1.2), toon({ map: tx(signTex(['KLINIKUM'], '#ffffff', '#2f6fd8', 1024, 176)) }), 0, 4.3, 3.52, G, { cast: false }); const hb = add(new THREE.PlaneGeometry(2.6, 2.6), toon({ map: tx(signTex(['H'], '#2f6fd8', '#ffffff', 256, 256)), emissive: new THREE.Color('#2f6fd8'), emissiveIntensity: 0.3 }), 8.5, 13.2, 0.06, G, { cast: false }); DE.HSIGN = hb;
  return G; })();
// ---------------- student housing (south side, x 12..32, faces -z) with the hero flat on floor 2 ----------------
// building local: front at z = 0 (faces -z in world after ry = PI), width x -10..10, depth 12, 4 floors of 3.0 m; hero window local x 2.0..4.0, y 4.0..5.6 (floor 2 at y 3.0)
DE.DORM = (() => { const G = group(22, 0, 30.6, TOWN, Math.PI); const M = GM.dorm, H = 12.6;
  wb(-10, 10, 0, 3.0, -12, 0, M, G); // ground floor
  wb(-10, 1.9, 3.0, 6.0, -0.3, 0, M, G); wb(4.1, 10, 3.0, 6.0, -0.3, 0, M, G); wb(1.9, 4.1, 3.0, 4.0, -0.3, 0, M, G); wb(1.9, 4.1, 5.6, 6.0, -0.3, 0, M, G); // floor-2 front wall with hole
  wb(-10, -4.6, 3.0, 6.0, -12, -0.3, M, G); wb(7.6, 10, 3.0, 6.0, -12, -0.3, M, G); wb(-10, 10, 3.0, 6.0, -12, -11.7, M, G); // floor-2 rest (closed volumes beside the room)
  wb(-10, 10, 6.0, H, -12, 0, M, G); const R = prism(20.6, 12.8, 3.5, GM.roofD, 0, H, -6, G); R.rotation.y = 0;
  for (let fl = 0; fl < 4; fl++) for (let i = 0; i < 6; i++) { const wx = -8.3 + i * 3.3; if (fl === 1 && i === 3) continue; const wy = 0.9 + fl * 3.0 + (fl ? 0.1 : 0);
    wb(wx - 0.75, wx + 0.75, wy - 0.1, wy + 1.7, 0, 0.06, GM.trim, G); const a = wb(wx - 0.65, wx + 0.65, wy, wy + 1.6, 0.06, 0.08, GM.glass, G, { cast: false }); const b = wb(wx - 0.65, wx + 0.65, wy, wy + 1.6, 0.06, 0.08, GM.glassL, G, { cast: false }); b.visible = false; if ((i + fl) % 2 === 0) DE.WIN.push([a, b]);
    if (fl > 0) { wb(wx - 1.1, wx + 1.1, wy - 0.95, wy - 0.85, 0.06, 1.1, GM.white, G); wb(wx - 1.1, wx + 1.1, wy - 0.85, wy - 0.05, 1.04, 1.1, GM.balc[(i + fl) % 4], G); } }
  wb(1.7, 4.3, 3.9, 4.0, 0, 0.4, GM.white, G); wb(1.8, 1.9, 4.0, 5.6, 0, 0.12, GM.trim, G); wb(4.1, 4.2, 4.0, 5.6, 0, 0.12, GM.trim, G); wb(1.8, 4.2, 5.6, 5.7, 0, 0.12, GM.trim, G); // hero window frame (open, no glass)
  add(new THREE.PlaneGeometry(4.6, 0.8), toon({ map: tx(signTex(['STUDENTENWOHNHEIM'], '#2f5a9c', '#ffffff', 1024, 176)) }), 0, 2.6, 0.08, G, { cast: false }); wb(-1, 1, 0, 2.4, 0, 0.12, GM.doorB, G);
  // ---- interior room (local x -4.6..7.6, z -11.7..-0.3, floor y 3.0, ceiling 5.9) ----
  const I = group(0, 0, 0, G); wb(-4.6, 7.6, 3.0, 3.06, -11.7, -0.3, GM.floor, I, { cast: false }); wb(-4.6, 7.6, 5.84, 5.9, -11.7, -0.3, GM.ceil, I, { cast: false });
  wb(-4.6, -4.54, 3.06, 5.84, -11.7, -0.3, GM.wallIn, I); wb(7.54, 7.6, 3.06, 5.84, -11.7, -0.3, GM.wallIn, I); wb(-4.6, 7.6, 3.06, 5.84, -11.7, -11.64, GM.wallIn, I); wb(-4.6, 1.9, 3.06, 5.84, -0.36, -0.3, GM.wallIn, I); wb(4.1, 7.6, 3.06, 5.84, -0.36, -0.3, GM.wallIn, I); wb(1.9, 4.1, 3.06, 4.0, -0.36, -0.3, GM.wallIn, I); wb(1.9, 4.1, 5.6, 5.84, -0.36, -0.3, GM.wallIn, I);
  // kitchen table (local x 3.0, z -4.4), chairs, shelf, bed, fairy lights, poster, laptop, rent letter, grocery bag, German book
  const T = group(3.0, 3.06, -4.4, I); wb(-1.0, 1.0, 0.74, 0.79, -0.6, 0.6, GM.table, T); for (const [x, z] of [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]]) wb(x - 0.04, x + 0.04, 0, 0.74, z - 0.04, z + 0.04, GM.wood, T);
  wb(-0.45, 0.1, 0.79, 0.81, -0.35, 0.05, GM.black, T); const scr = add(new THREE.PlaneGeometry(0.55, 0.34), glowM('#9ad8ff', 1.1), -0.17, 0.98, -0.37, T, { cast: false }); scr.rotation.x = -0.25; DE.LAPTOP = scr;
  DE.LETTER = group(0.12, 0.8, 0.4, T); add(new THREE.PlaneGeometry(0.3, 0.42), toon({ map: tx(signTex(['MIETE', 'RENT'], '#f8f4ea', '#b8241e', 256, 360)) }), 0, 0.004, 0, DE.LETTER, { cast: false }).rotation.x = -Math.PI / 2;
  DE.BAG = group(-0.86, 0.79, 0.34, T); add(cyl(0.2, 0.17, 0.46, 12), toon({ color: '#c8a06a' }), 0, 0.23, 0, DE.BAG); for (const [x, c] of [[-0.08, '#3a8a3a'], [0.06, '#e8c040'], [0.0, '#d8401e']]) add(new THREE.SphereGeometry(0.08, 10, 8), toon({ color: c }), x, 0.5, (x * 7) % 0.1, DE.BAG); add(cyl(0.03, 0.03, 0.3, 6), toon({ color: '#f4f4ee' }), -0.05, 0.58, 0.05, DE.BAG).rotation.z = 0.3;
  DE.BOOK = group(0.34, 0.8, 0.02, T); wb(-0.18, 0.18, 0, 0.14, -0.25, 0.25, toon({ color: '#c8302a' }), DE.BOOK); add(new THREE.PlaneGeometry(0.3, 0.4), toon({ map: tx(signTex(['DEUTSCH', 'A1-C1'], '#c8302a', '#ffd84a', 256, 340)) }), 0, 0.142, 0, DE.BOOK, { cast: false }).rotation.x = -Math.PI / 2;
  for (const x of [2.1, 3.9]) { const C = group(x, 3.06, -3.4, I); wb(-0.22, 0.22, 0.45, 0.5, -0.22, 0.22, GM.wood, C); wb(-0.22, 0.22, 0.5, 0.95, 0.18, 0.22, GM.wood, C); for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) wb(a - 0.02, a + 0.02, 0, 0.45, b - 0.02, b + 0.02, GM.wood, C); }
  wb(-4.5, -2.6, 3.06, 3.5, -11.5, -8.6, GM.wood, I); wb(-4.45, -2.65, 3.5, 3.72, -11.45, -8.65, toon({ color: '#f4f0e6' }), I); wb(-4.45, -2.65, 3.72, 3.78, -10.4, -8.65, toon({ color: '#5a8ac8' }), I);
  wb(-4.54, -4.3, 3.9, 5.3, -7.6, -3.2, GM.woodD, I); for (let k = 0; k < 4; k++) wb(-4.5, -4.2, 4.0 + k * 0.33, 4.04 + k * 0.33, -7.5, -3.3, GM.wood, I); for (let k = 0; k < 18; k++) { const r = P.rng(k + 40); wb(-4.48, -4.3, 4.06 + (k % 4) * 0.33, 4.3 + (k % 4) * 0.33 - r() * 0.06, -7.4 + Math.floor(k / 4) * 0.9 + r() * 0.3, -7.3 + Math.floor(k / 4) * 0.9 + r() * 0.3 + 0.12, toon({ color: pick(r, ['#c8302a', '#2f5a9c', '#e0a820', '#3a8a3a', '#f4f0e4']) }), I); }
  add(new THREE.PlaneGeometry(1.1, 1.5), toon({ map: tx(signTex(['BERLIN', '2026'], '#1e2a4a', '#ffd84a', 300, 400)) }), 5.5, 4.6, -11.62, I, { cast: false });
  DE.FAIRY = []; for (let k = 0; k < 26; k++) { const x = -4.4 + k * 0.46, y = 5.65 - 0.18 * Math.sin(k / 25 * Math.PI * 3) ** 2; DE.FAIRY.push(add(new THREE.SphereGeometry(0.04, 6, 5), glowM('#ffd890', 2.2), x, y, -11.55, I, { cast: false })); }
  wb(-4.0, -1.5, 3.06, 3.08, -6.0, -2.4, GM.rugM, I, { cast: false }); add(cyl(0.012, 0.012, 0.5, 4), GM.black, 3.0, 5.6, -4.4, I); DE.PEND = add(new THREE.SphereGeometry(0.2, 14, 10), glowM('#ffe0a0', 2.2), 3.0, 5.25, -4.4, I, { cast: false });
  return G; })();
DE.DORMW = (lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); DE.DORM.localToWorld(v); return v.toArray(); };
// ---------------- taxes: giant jar on the square, road works on the tram street ----------------
DE.JAR = (() => { const G = group(-14, 0, 6, TOWN); add(cyl(1.6, 1.8, 0.4, 24), GM.sandD, 0, 0.2, 0, G); add(new THREE.CylinderGeometry(1.5, 1.5, 3.6, 32, 1, true), GM.jar, 0, 2.2, 0, G, { cast: false }); add(new THREE.TorusGeometry(1.5, 0.08, 8, 32), GM.steel, 0, 4.0, 0, G).rotation.x = Math.PI / 2;
  const pile = add(cyl(1.42, 1.42, 1, 28), GM.coin, 0, 0.4, 0, G); pile.geometry.translate(0, 0.5, 0); G.userData.pile = pile;
  const lab = add(new THREE.PlaneGeometry(2.6, 0.8), toon({ map: tx(signTex(['STEUERN', 'TAXES'], '#1e2a4a', '#ffd84a', 512, 160)) }), 0, 2.4, 1.56, G, { cast: false }); G.visible = false; return G; })();
DE.PAVE = (() => { const G = group(-30, 0, 24.2, TOWN); const strip = add(new THREE.BoxGeometry(1, 0.06, 2.4), GM.asph, 0, 0.04, 0, G, { cast: false }); strip.geometry.translate(0.5, 0, 0); G.userData.strip = strip; const RL = group(0, 0, 0, G); add(cyl(0.55, 0.55, 2.2, 18), GM.roller, 0, 0.55, 0, RL).rotation.x = Math.PI / 2; wb(-1.6, -0.4, 0.4, 1.6, -0.9, 0.9, GM.roller, RL); wb(-1.5, -0.6, 1.6, 2.4, -0.8, 0.8, GM.glass, RL); wb(-1.7, -0.3, 2.4, 2.5, -0.95, 0.95, GM.roller, RL); G.userData.roller = RL;
  for (const x of [-3, 14]) for (const z of [-1.2, 1.2]) add(new THREE.ConeGeometry(0.2, 0.6, 10), GM.cone, x, 0.3, z, G); G.visible = false; return G; })();
DE.COINS = (() => { const N = 360, g = cyl(0.18, 0.18, 0.04, 16), m = new THREE.InstancedMesh(g, GM.coin, N); m.castShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.userData.n = N; TOWN.add(m); return m; })();
// election posters (2006) on the lamp posts of the square
DE.POSTERS = []; { const txt = [['GEBÜHREN', 'WEG!'], ['BILDUNG', 'FÜR ALLE'], ['KEINE', 'GEBÜHREN'], ['STUDIUM', 'GRATIS!']]; let i = 0;
  for (const x of [-28, -14, 0, 14, 28]) for (const z of [-14, 14]) { if (z > 0 && x === 0) continue; const xx = x + (z > 0 ? 3 : 0); const p = add(new THREE.PlaneGeometry(1.0, 1.4), toon({ map: tx(signTex(txt[i % 4], ['#c8302a', '#2f5a9c', '#e8a020', '#2f8a5a'][i % 4], '#ffffff', 300, 420)), side: THREE.DoubleSide }), xx, 2.6, z + (z > 0 ? -0.12 : 0.12), TOWN, { cast: false }); p.rotation.y = z > 0 ? Math.PI : 0; p.visible = false; DE.POSTERS.push(p); i++; } }
// 3D text in town
text3d('zero', '€0 TUITION', { size: 2.2, depth: 0.5, face: '#ffd84a', side: '#6a4a10', layers: 18, cw: 2048, glow: 0.35 }, TOWN);
text3d('strong', 'STRONGER COUNTRY', { size: 1.5, depth: 0.32, face: '#7fe08a', side: '#1a4a2a', layers: 18, cw: 2560, glow: 0.35 }, TOWN);

// =====================================================================================
// DESK: 3D map of Germany, newspaper, inset town sketch
// =====================================================================================
const DESK = group(20000, 0, 0); SET.desk = DESK;
{ wb(-4.2, 4.2, -0.3, 0, -2.6, 2.6, GM.desk, DESK); wb(-12, 12, -2, 6, -6.0, -5.8, tiled(S5.wallPaint(31, '#e8dcc4', '#dccca8'), 3, 3, 0.02), DESK); wb(-12, 12, -2.5, -2.4, -6, 8, GM.floor, DESK, { cast: false });
  // desk lamp (back right), mug, pencils, glasses, books
  const L = group(3.3, 0, -1.9, DESK); add(cyl(0.22, 0.26, 0.06, 18), GM.greyD, 0, 0.03, 0, L); line3([0, 0.06, 0], [0.1, 1.2, 0.3], 0.03, GM.greyD, L); line3([0.1, 1.2, 0.3], [-0.5, 1.5, 0.9], 0.03, GM.greyD, L); const sh = add(new THREE.ConeGeometry(0.28, 0.36, 18, 1, true), toon({ color: '#2f6a5a', side: THREE.DoubleSide }), -0.5, 1.38, 0.9, L); sh.rotation.x = 0.6; add(new THREE.SphereGeometry(0.1, 10, 8), GM.lamp, -0.52, 1.28, 0.95, L, { cast: false });
  add(cyl(0.14, 0.12, 0.3, 18), toon({ color: '#e8e4dc' }), 3.4, 0.15, 1.6, DESK); add(cyl(0.12, 0.12, 0.01, 18), toon({ color: '#3a2418' }), 3.4, 0.29, 1.6, DESK); add(new THREE.TorusGeometry(0.08, 0.02, 6, 12), toon({ color: '#e8e4dc' }), 3.55, 0.15, 1.6, DESK);
  for (const [x, z, a, c] of [[2.6, 1.9, 0.4, '#ffc93a'], [2.7, 2.0, 0.6, '#3a8ac8'], [-3.6, 2.0, -0.3, '#e8403a']]) add(cyl(0.012, 0.012, 0.36, 6), toon({ color: c }), x, 0.012, z, DESK).rotation.set(0, a, Math.PI / 2);
  for (let k = 0; k < 3; k++) wb(-3.9, -2.9, k * 0.09, k * 0.09 + 0.085, -2.3 + k * 0.03, -1.6 + k * 0.03, toon({ color: ['#2f5a9c', '#c8302a', '#3a7a3a'][k] }), DESK); }
// map paper sheet (lon 4..16.6, lat 46.2..56) mapped to x/z; K metres per degree of latitude
const MK = 0.26, MLO = 10.3, MLA = 51.1, MX = (lo) => (lo - MLO) * 0.63 * MK, MZ = (la) => -(la - MLA) * MK; DE.MX = MX; DE.MZ = MZ;
{ const x0 = MX(MAPB.lo0), x1 = MX(MAPB.lo1), z0 = MZ(MAPB.la1), z1 = MZ(MAPB.la0); const m = add(new THREE.PlaneGeometry(x1 - x0, z1 - z0), GM.mapP, (x0 + x1) / 2, 0.004, (z0 + z1) / 2, DESK, { cast: false }); m.rotation.x = -Math.PI / 2; }
const STATES = {
  SH: [[8.6, 54.9], [9.4, 54.83], [10.0, 54.65], [11.0, 54.45], [11.1, 54.0], [10.8, 53.9], [10.6, 53.4], [10.1, 53.45], [9.8, 53.55], [8.9, 53.9], [8.6, 54.3], [8.3, 54.6]],
  HH: [[9.75, 53.62], [10.2, 53.72], [10.3, 53.45], [9.85, 53.4]],
  MV: [[10.6, 53.4], [10.8, 53.9], [11.1, 54.0], [12.2, 54.2], [13.0, 54.45], [13.7, 54.6], [14.3, 53.9], [14.4, 53.3], [13.4, 53.25], [12.3, 53.2], [11.3, 53.1]],
  NI: [[6.7, 53.6], [7.3, 53.7], [8.0, 53.7], [8.5, 53.6], [8.9, 53.9], [9.8, 53.55], [10.6, 53.4], [11.3, 53.1], [11.6, 52.9], [11.0, 52.5], [10.95, 52.05], [10.6, 51.65], [10.0, 51.4], [9.6, 51.4], [9.4, 51.65], [9.0, 52.1], [8.5, 52.5], [8.0, 52.4], [7.6, 52.35], [7.0, 52.25], [6.95, 52.6], [7.05, 53.2]],
  HB: [[8.55, 53.2], [8.95, 53.15], [8.95, 52.98], [8.6, 53.02]],
  BE: [[13.1, 52.65], [13.7, 52.68], [13.75, 52.4], [13.1, 52.38]],
  BB: [[11.3, 53.1], [12.3, 53.2], [13.4, 53.25], [14.4, 53.3], [14.15, 52.9], [14.6, 52.5], [14.7, 52.0], [15.0, 51.45], [14.0, 51.4], [13.2, 51.4], [12.3, 51.9], [11.6, 52.9]],
  ST: [[11.0, 52.5], [11.6, 52.9], [12.3, 51.9], [12.2, 51.4], [12.1, 51.0], [11.5, 51.0], [11.0, 51.4], [10.6, 51.65], [10.95, 52.05]],
  SN: [[12.2, 51.4], [13.2, 51.4], [14.0, 51.4], [15.0, 51.45], [14.85, 50.85], [14.3, 50.85], [13.5, 50.6], [12.5, 50.3], [12.15, 50.3], [12.1, 51.0]],
  TH: [[10.0, 51.4], [10.6, 51.65], [11.0, 51.4], [11.5, 51.0], [12.1, 51.0], [12.15, 50.3], [11.5, 50.4], [10.7, 50.25], [10.1, 50.55], [9.9, 51.0]],
  HE: [[9.6, 51.4], [10.0, 51.4], [9.9, 51.0], [10.1, 50.55], [9.6, 50.2], [9.0, 49.55], [8.6, 49.4], [8.4, 49.6], [8.2, 50.0], [7.8, 50.35], [8.1, 50.7], [8.6, 51.0], [8.9, 51.4], [9.4, 51.65]],
  NW: [[6.0, 51.85], [6.7, 52.0], [7.0, 52.25], [7.6, 52.35], [8.0, 52.4], [8.5, 52.5], [9.0, 52.1], [9.4, 51.65], [8.9, 51.4], [8.6, 51.0], [8.1, 50.7], [7.2, 50.6], [6.4, 50.3], [6.0, 50.75], [5.9, 51.05], [6.2, 51.4]],
  RP: [[6.4, 50.3], [7.2, 50.6], [8.1, 50.7], [7.8, 50.35], [8.2, 50.0], [8.4, 49.6], [8.2, 49.0], [7.6, 49.05], [7.3, 49.15], [7.1, 49.6], [6.6, 49.6], [6.4, 49.5], [6.1, 49.9], [6.2, 50.15]],
  SL: [[6.4, 49.5], [6.6, 49.6], [7.1, 49.6], [7.3, 49.15], [7.0, 49.15]],
  BW: [[8.2, 49.0], [8.4, 49.6], [8.6, 49.4], [9.0, 49.55], [9.6, 49.75], [10.15, 49.4], [10.45, 48.95], [10.3, 48.5], [10.1, 47.6], [9.6, 47.55], [8.6, 47.65], [7.6, 47.6], [7.5, 48.1], [7.8, 48.6]],
  BY: [[9.6, 50.2], [10.1, 50.55], [10.7, 50.25], [11.5, 50.4], [12.15, 50.3], [12.5, 50.3], [12.1, 50.0], [12.55, 49.6], [13.4, 49.1], [13.85, 48.75], [13.4, 48.5], [13.0, 47.7], [12.8, 47.55], [12.2, 47.7], [11.2, 47.4], [10.5, 47.5], [10.1, 47.6], [10.3, 48.5], [10.45, 48.95], [10.15, 49.4], [9.6, 49.75], [9.0, 49.55]],
};
DE.ST = {}; DE.STC = {};
{ const MAP = group(0, 0, 0, DESK); DE.MAP = MAP;
  for (const [k, pts] of Object.entries(STATES)) { let cx = 0, cz = 0; pts.forEach(([lo, la]) => { cx += MX(lo); cz += MZ(la); }); cx /= pts.length; cz /= pts.length; DE.STC[k] = [cx, cz];
    const mk = (sc, dep, mat, y) => { const s = new THREE.Shape(); pts.forEach(([lo, la], i) => { const x = cx + (MX(lo) - cx) * sc, z = cz + (MZ(la) - cz) * sc; i ? s.lineTo(x, -z) : s.moveTo(x, -z); }); const g = new THREE.ExtrudeGeometry(s, { depth: dep, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1 }); g.rotateX(-Math.PI / 2); return add(g, mat, 0, y, 0, MAP); };
    mk(1.0, 0.012, GM.base, 0.004); const G = group(0, 0, 0, MAP); const m = toon({ color: '#fbf4e2', roughness: 0.7, emissive: new THREE.Color('#000000'), emissiveIntensity: 0 }); const t = mk(0.965, 0.045, [m, m], 0.0); MAP.remove(t); G.add(t); DE.ST[k] = { G, m }; } }
// inset town sketch (9:16, lies flat, top = north) at the hero town's spot (~Göttingen area, Lower Saxony)
DE.INSET_P = [MX(9.93), 0.065, MZ(51.53)]; DE.INSET_H = 0.32;
const loadImg = async (src) => { try { const im = new Image(); im.src = src; await im.decode(); return im; } catch (e) { const [c, g] = cvs(540, 960); g.fillStyle = '#e8e0cc'; g.fillRect(0, 0, 540, 960); return c; } };
const INSET_IM = await loadImg('tex/inset.jpg'), PHOTO_IM = await loadImg('tex/photo.jpg');
{ const [x, y, z] = DE.INSET_P; wb(x - 0.1, x + 0.1, 0.05, y - 0.002, z - 0.172, z + 0.172, toon({ color: '#fbf8f0' }), DESK, { cast: true }); const t = new THREE.Texture(INSET_IM); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
  const m = add(new THREE.PlaneGeometry(0.18, 0.32), toon({ map: t, roughness: 0.95, envK: 0.3 }), x, y, z, DESK, { cast: false }); m.rotation.x = -Math.PI / 2; DE.INSET = m;
  add(new THREE.SphereGeometry(0.014, 10, 8), toon({ color: '#e2363b' }), x, y + 0.012, z - 0.15, DESK); }
// newspaper (0.98 x 1.4 m) left of the map, with the 9:16 photo slot exactly at DE.PHOTO_P (photo 0.406 x 0.722)
{ const N = newsT(PHOTO_IM), w = 0.98, h = w * N.H / N.W, nx = -2.75, nz = 0.25, t = new THREE.Texture(N.c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
  const m = add(new THREE.PlaneGeometry(w, h), toon({ map: t, roughness: 0.95, envK: 0.3 }), nx, 0.012, nz, DESK, { cast: false }); m.rotation.x = -Math.PI / 2;
  wb(nx - w / 2 + 0.01, nx + w / 2 + 0.01, 0.0, 0.01, nz - h / 2 + 0.01, nz + h / 2 + 0.01, toon({ color: '#d8d0bc' }), DESK);
  const pcx = N.PX + N.PW / 2, pcy = N.PY + N.PH / 2; DE.PHOTO_P = [nx - w / 2 + pcx / N.W * w, 0.012, nz - h / 2 + pcy / N.H * h]; DE.PHOTO_H = N.PH / N.H * h; }
// coin stacks per state (fee states) + 3D labels on the map
DE.STACKS = {}; for (const k of ['NI', 'NW', 'BY', 'BW', 'HE', 'HH', 'SL']) { const G = group(DE.STC[k][0], 0.035, DE.STC[k][1], DESK); for (let i = 0; i < 6; i++) add(cyl(0.045, 0.045, 0.012, 18), GM.coin, (i % 2) * 0.004, 0.006 + i * 0.013, 0, G); G.visible = false; DE.STACKS[k] = G; G.position.y = 0.05; }
DE.STACKS.BW2 = (() => { const G = group(DE.STC.BW[0] + 0.07, 0.035, DE.STC.BW[1] + 0.05, DESK); for (let i = 0; i < 16; i++) add(cyl(0.05, 0.05, 0.012, 18), GM.coin, (i % 3) * 0.004, 0.006 + i * 0.013, 0, G); G.visible = false; return G; })();
DE.MUC = [MX(11.58), 0.04, MZ(48.14)]; DE.STACKS.MUC = (() => { const G = group(DE.MUC[0] + 0.06, 0.035, DE.MUC[2], DESK); for (let i = 0; i < 10; i++) add(cyl(0.04, 0.04, 0.012, 18), GM.coin, (i % 2) * 0.004, 0.006 + i * 0.013, 0, G); G.visible = false; return G; })();
for (const [lo, la] of [[13.4, 52.52], [10.0, 53.55], [11.58, 48.14], [9.18, 48.78], [9.73, 52.37], [8.68, 50.11], [6.96, 50.94], [12.37, 51.34], [13.74, 51.05]]) add(cyl(0.012, 0.012, 0.012, 12), toon({ color: '#2a2a30' }), MX(lo), 0.04, MZ(la), DESK);
text3d('free', 'FREE!', { size: 0.2, depth: 0.08, face: '#7fe08a', side: '#1a4a2a', layers: 16, cw: 1536, glow: 0.35 }, DESK);
text3d('y2014', '2014', { size: 0.13, depth: 0.03, face: '#ffd84a', side: '#6a4a10', layers: 16, cw: 1024, glow: 0.35 }, DESK);
DE.X = {};
{ const F = DE.FP.concat([[-26, 26, -36, -18, 'UNI'], [-53, -31, 36, 50, 'HOSP'], [12, 32, 30.6, 42.6, 'DORM'], [-38, -30, -20, -12, 'WW'], [30, 38, -20, -12, 'WE']]); const o = []; for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i], b = F[j]; const ox = Math.min(a[1], b[1]) - Math.max(a[0], b[0]), oz = Math.min(a[3], b[3]) - Math.max(a[2], b[2]); if (ox > 0.05 && oz > 0.05) o.push([a, b, ox.toFixed(2), oz.toFixed(2)]); } window.__ov = o; }
flushInst();
