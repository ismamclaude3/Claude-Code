// =====================================================================================
// ---------- world ----------  "The Island That Looks Like Another Planet" (Socotra)
// SET.isl  (0,0,0)        Diksam-style limestone plateau: hero dragon's blood tree at the origin (lifts out with its
//                         root plug for the exploded view), forest of dragon's blood + bottle trees, escarpment at z -70
//                         dropping to the coastal plain and the sea (y -150), granite peaks behind, mist sheets,
//                         825-plant infographic grid (z 22..46), lizard ledge, sapling for the goat beat
// SET.map  (-20000,0,0)   giant relief-map slab: Arabia, Horn of Africa, Socotra (moves for the break-away)
// SET.desk (20000,0,0)    explorer's desk: old map, compass, magnifier, resin jar, dye / varnish / medicine, insets
// =====================================================================================
const MX = -20000, DX = 20000;
const fresnel = (col, k = 1.6, p = 3.0) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(col) }, uK: { value: k } },
  vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 uC; uniform float uK; varying vec3 vN; varying vec3 vV; void main(){ float k = pow(1. - abs(dot(vN, vV)), ${p.toFixed(1)}); gl_FragColor = vec4(uC*k*uK, 1.); }` });
const signT = (lines, bg = '#1f6ab8', fg = '#ffffff', W = 1024, H = 256) => { const [c, g] = cvs(W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach(([t, y, s, font = 'Anton']) => { let k = s; g.font = `900 ${k}px ${font}`; while (g.measureText(t).width > W - 60 && k > 12) { k -= 4; g.font = `900 ${k}px ${font}`; } g.fillText(t, W / 2, y); }); return c; };
const crackNet = (g, W, H, r, n, col, lw, seg = 7) => { g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < n; i++) { let x = r() * W, y = r() * H, a = r() * 6.28; g.lineWidth = lw * (0.5 + r()); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < seg; k++) { a += (r() - 0.5) * 1.2; const L = 20 + r() * 60; x += Math.cos(a) * L; y += Math.sin(a) * L; g.lineTo(x, y); } g.stroke(); } };
const ss = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// ---------------- painters ----------------
const limeT = (seed = 3, W = 2048) => { const [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#9c8e78'; g.fillRect(0, 0, W, W);
  blotches(g, W, W, r, 140, '120,104,86', 0.35); blotches(g, W, W, r, 90, '226,214,190', 0.3); blotches(g, W, W, r, 60, '150,78,46', 0.22); blotches(g, W, W, r, 40, '90,96,70', 0.2);
  // karst pavement: blocky clints + deep grikes
  for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * W, w = 80 + r() * 220, h = 60 + r() * 180; g.fillStyle = `rgba(${pick(r, ['236,226,204', '200,188,164', '170,156,134'])},${0.18 + r() * 0.2})`; g.beginPath(); g.roundRect(x, y, w, h, 18); g.fill(); }
  crackNet(g, W, W, r, W > 1500 ? 110 : 30, 'rgba(46,36,28,.5)', 4, 6); crackNet(g, W, W, r, W > 1500 ? 90 : 25, 'rgba(250,240,220,.2)', 2, 5);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${pick(r, ['232,150,40', '240,236,210', '110,120,80', '60,50,40'])},${0.25 + r() * 0.5})`; g.beginPath(); g.arc(r() * W, r() * W, 1 + r() * 5, 0, 7); g.fill(); } // lichen + grit
  noiseOver(g, W, W, r, 90000, 0.1); return c; };
const plainT = (seed = 5) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#c8a87a'; g.fillRect(0, 0, W, W); blotches(g, W, W, r, 120, '150,110,70', 0.35); blotches(g, W, W, r, 60, '90,110,60', 0.3); blotches(g, W, W, r, 60, '240,220,180', 0.25); noiseOver(g, W, W, r, 40000, 0.1); return c; };
const graniteT = (seed = 7) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#8a7c70'; g.fillRect(0, 0, W, W); blotches(g, W, W, r, 120, '50,44,40', 0.4); blotches(g, W, W, r, 80, '200,180,160', 0.25); blotches(g, W, W, r, 60, '70,100,60', 0.3);
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(30,26,24,${0.2 + r() * 0.3})`; g.lineWidth = 2 + r() * 6; g.beginPath(); const x = r() * W; g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 200, W); g.stroke(); } noiseOver(g, W, W, r, 40000, 0.1); return c; };
const barkT = (seed = 11) => { const W = 1024, H = 1024, [c, g] = cvs(W, H), r = P.rng(seed); g.fillStyle = '#a8a29a'; g.fillRect(0, 0, W, H); blotches(g, W, H, r, 90, '120,112,104', 0.35); blotches(g, W, H, r, 60, '210,204,194', 0.3);
  for (let y = 0; y < H; y += 40 + r() * 70) { g.strokeStyle = `rgba(70,62,56,${0.1 + r() * 0.16})`; g.lineWidth = 1.5 + r() * 2.5; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 64) g.lineTo(x, y + (r() - 0.5) * 8); g.stroke(); g.strokeStyle = 'rgba(240,236,228,.12)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y + 4); g.lineTo(W, y + 4); g.stroke(); }
  for (let i = 0; i < 90; i++) { const x = r() * W; g.strokeStyle = `rgba(80,72,64,${0.08 + r() * 0.12})`; g.lineWidth = 3 + r() * 6; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= H; y += 64) g.lineTo(x + Math.sin(y * 0.01 + i) * 14, y); g.stroke(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${pick(r, ['220,160,60', '190,200,160', '240,240,230'])},${0.2 + r() * 0.4})`; g.beginPath(); g.arc(r() * W, r() * H, 2 + r() * 8, 0, 7); g.fill(); } noiseOver(g, W, H, r, 40000, 0.08); return c; };
const crownT = (seed = 13) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#1f4a26'; g.fillRect(0, 0, W, W); blotches(g, W, W, r, 120, '10,30,14', 0.4);
  for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * W, a = r() * 6.28, L = 20 + r() * 50; g.strokeStyle = pick(r, ['#3f8a3a', '#2f6a2e', '#5aa04a', '#244f28', '#7ab85a']); g.lineWidth = 3 + r() * 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  noiseOver(g, W, W, r, 30000, 0.08); return c; };
const faceT = () => { const W = 1024, H = 512, [c, g] = cvs(W, H), r = P.rng(17); const bands = [[0, '#7a4a2a'], [0.07, '#9a5a32'], [0.3, '#b87a4a'], [0.55, '#8a5a3a'], [0.8, '#6a4a32']];
  bands.forEach(([y, col], i) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, y * H); for (let x = 0; x <= W; x += 32) g.lineTo(x, y * H + Math.sin(x * 0.02 + i) * 8); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill(); });
  for (let i = 0; i < 260; i++) { const x = r() * W, y = H * (0.1 + r() * 0.9), R = 4 + r() * 22; g.fillStyle = pick(r, ['#c8b8a0', '#a89880', '#e0d4bc']); g.beginPath(); g.ellipse(x, y, R, R * 0.7, r() * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,30,20,.5)'; g.lineWidth = 2; g.stroke(); }
  noiseOver(g, W, H, r, 40000, 0.12); g.strokeStyle = 'rgba(30,18,10,.8)'; g.lineWidth = 10; g.strokeRect(0, 0, W, H); return c; };
const dryT = () => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(23); g.clearRect(0, 0, W, W); g.fillStyle = 'rgba(214,190,150,.55)'; g.fillRect(0, 0, W, W); crackNet(g, W, W, r, 260, 'rgba(70,46,28,.85)', 5, 6); blotches(g, W, W, r, 60, '250,236,200', 0.25); return c; };
const mistT = (seed = 29) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.clearRect(0, 0, W, W);
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * W, R = 50 + r() * 150, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(255,255,255,${0.25 + r() * 0.3})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, R * 1.8, R, 0, 0, 7); g.fill(); } return c; };
const mapLandT = (seed = 31, base = '#c89a5e') => { const W = 2048, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, W); blotches(g, W, W, r, 160, '110,80,50', 0.4); blotches(g, W, W, r, 90, '80,104,56', 0.35); blotches(g, W, W, r, 80, '220,196,150', 0.25);
  for (let i = 0; i < 500; i++) { const x = r() * W, y = r() * W, L = 30 + r() * 120, a = r() * 3; g.strokeStyle = `rgba(80,50,30,${0.15 + r() * 0.2})`; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L, y + Math.sin(a) * L * 0.4, x + Math.cos(a) * L * 2, y + Math.sin(a + 0.4) * L); g.stroke(); }
  noiseOver(g, W, W, r, 60000, 0.1); return c; };
const strataT = () => { const W = 1024, H = 256, [c, g] = cvs(W, H), r = P.rng(37); const cols = ['#3a2a22', '#5a3a28', '#7a5034', '#9a6a42', '#5a4a3a', '#2e2420']; let y = 0; while (y < H) { const h = 12 + r() * 40; g.fillStyle = pick(r, cols); g.fillRect(0, y, W, h); y += h; }
  for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 18, 3 + r() * 6, 0, 0, 7); g.fill(); } noiseOver(g, W, H, r, 20000, 0.1); return c; };
const oldMapT = () => { const W = 1024, H = 1536, [c, g] = cvs(W, H), r = P.rng(41); g.fillStyle = '#e8d6a8'; g.fillRect(0, 0, W, H); blotches(g, W, H, r, 80, '170,130,70', 0.25); blotches(g, W, H, r, 30, '120,80,40', 0.2);
  g.fillStyle = 'rgba(110,150,170,.35)'; g.fillRect(40, 40, W - 80, H - 80);
  const isl = [[0.12, 0.42], [0.3, 0.33], [0.55, 0.3], [0.78, 0.33], [0.9, 0.42], [0.84, 0.55], [0.6, 0.6], [0.36, 0.6], [0.16, 0.54]];
  g.fillStyle = '#d8c08a'; g.strokeStyle = '#5a3a1e'; g.lineWidth = 8; g.beginPath(); isl.forEach(([x, y], i) => { const X = x * W, Y = y * H + 200; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 40; i++) { const x = W * (0.2 + r() * 0.6), y = H * (0.36 + r() * 0.2) + 200; g.fillStyle = '#4a6a3a'; g.beginPath(); g.ellipse(x, y, 16, 8, 0, 0, 7); g.fill(); g.strokeStyle = '#5a3a1e'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); }
  g.fillStyle = '#3a2410'; g.textAlign = 'center'; g.font = 'italic 700 110px Cardo, Georgia, serif'; g.fillText('Socotra', W / 2, 300); g.font = 'italic 60px Cardo, Georgia, serif'; g.fillText('Arabian Sea', W / 2, 1300);
  // compass rose
  g.save(); g.translate(W - 190, H - 360); g.strokeStyle = '#5a3a1e'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 90, 0, 7); g.stroke(); g.fillStyle = '#8a2a1e'; g.beginPath(); g.moveTo(0, -120); g.lineTo(20, 0); g.lineTo(0, 120); g.lineTo(-20, 0); g.closePath(); g.fill(); g.fillStyle = '#3a2410'; g.font = '700 46px Cardo, Georgia, serif'; g.fillText('N', 0, -132); g.restore();
  g.strokeStyle = 'rgba(90,58,30,.5)'; g.lineWidth = 3; for (let x = 140; x < W; x += 180) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, H - 40); g.stroke(); } for (let y = 140; y < H; y += 180) { g.beginPath(); g.moveTo(40, y); g.lineTo(W - 40, y); g.stroke(); }
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 14; g.strokeRect(30, 30, W - 60, H - 60); noiseOver(g, W, H, r, 40000, 0.08); return c; };
const scrollT = () => { const W = 1024, H = 640, [c, g] = cvs(W, H), r = P.rng(43); g.fillStyle = '#e6cf9a'; g.fillRect(0, 0, W, H); blotches(g, W, H, r, 60, '160,110,50', 0.25);
  g.strokeStyle = '#4a2a14'; g.lineWidth = 6; g.lineCap = 'round'; // a trading ship + jars, ink sketch
  g.beginPath(); g.moveTo(200, 420); g.quadraticCurveTo(420, 520, 640, 420); g.stroke(); g.beginPath(); g.moveTo(200, 420); g.lineTo(640, 420); g.stroke(); g.beginPath(); g.moveTo(420, 420); g.lineTo(420, 160); g.stroke();
  g.fillStyle = 'rgba(160,40,30,.85)'; g.beginPath(); g.moveTo(430, 170); g.quadraticCurveTo(560, 260, 430, 390); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { const x = 740 + i * 80; g.fillStyle = '#8a1a14'; g.beginPath(); g.ellipse(x, 420, 30, 46, 0, 0, 7); g.fill(); g.stroke(); }
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(120 + i * 140, 560); g.quadraticCurveTo(160 + i * 140, 530, 200 + i * 140, 560); g.stroke(); }
  g.fillStyle = '#4a2a14'; g.font = 'italic 700 64px Cardo, Georgia, serif'; g.textAlign = 'center'; g.fillText('cinnabar of the isle', W / 2, 90); noiseOver(g, W, H, r, 30000, 0.08); return c; };
const woolT = () => { const W = 512, [c, g] = cvs(W, W), r = P.rng(47); g.fillStyle = '#8a0e14'; g.fillRect(0, 0, W, W); for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? '200,40,40' : '70,6,10'},.6)`; g.lineWidth = 3 + r() * 3; const y = r() * W; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 20, W * 0.6, y - 20, W, y); g.stroke(); } return c; };
const labelT = (t, sub, bg = '#f2ead8', fg = '#3a2410') => { const W = 512, H = 256, [c, g] = cvs(W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic 700 92px Cardo, Georgia, serif'; g.fillText(t, W / 2, sub ? 100 : H / 2); if (sub) { g.font = '40px Cardo, Georgia, serif'; g.fillText(sub, W / 2, 190); } return c; };
// ---------------- materials ----------------
const SM = {
  lime: tiled(limeT(3), 14, 14, 0.14, '#ffffff', { roughness: 0.46, metalness: 0.03, envK: 1.25 }),
  limeR: tiled(limeT(5, 1024), 3, 3, 0.2, '#ffffff', { roughness: 0.32, metalness: 0.05, envK: 1.4 }),
  plain: tiled(plainT(5), 30, 30, 0.08, '#ffffff', { roughness: 0.7, envK: 0.8 }),
  granite: tiled(graniteT(7), 80, 80, 0.1, '#ffffff', { roughness: 0.6, envK: 0.9, side: THREE.DoubleSide }),
  bark: toon({ map: tx(barkT(11), 1, 1), bumpMap: tx(barkT(11), 1, 1), bumpScale: 0.12, roughness: 0.5, metalness: 0.03, envK: 0.95 }),
  barkD: toon({ map: tx(barkT(19), 1, 1), roughness: 0.4, color: '#c8c0b8', envK: 1.2 }),
  crown: toon({ map: tx(crownT(13), 1, 1), roughness: 0.3, metalness: 0.05, envK: 1.3, side: THREE.DoubleSide }), crownU: toon({ map: tx(crownT(14), 1, 1), color: '#6a8a5a', roughness: 0.5, envK: 0.8, side: THREE.DoubleSide }),
  blade: toon({ color: '#3f8a3e', roughness: 0.22, metalness: 0.05, envK: 1.5, side: THREE.DoubleSide }),
  bladeD: toon({ color: '#2a6a30', roughness: 0.25, envK: 1.4, side: THREE.DoubleSide }),
  bottle: toon({ map: tx(barkT(31), 1, 1), color: '#e8d0c4', roughness: 0.3, envK: 1.3 }),
  pink: toon({ color: '#ff5aa0', roughness: 0.3, emissive: new THREE.Color('#ff3a8a'), emissiveIntensity: 0.25 }), pinkL: toon({ color: '#ffd0e4', roughness: 0.3 }),
  shrub: toon({ color: '#4a6a32', roughness: 0.5, envK: 1.0 }), shrubD: toon({ color: '#36522a', roughness: 0.5 }), grass: toon({ color: '#c8a85a', roughness: 0.5, side: THREE.DoubleSide }),
  sap: shiny({ color: '#6a0408', roughness: 0.04, metalness: 0.25, emissive: new THREE.Color('#5a0006'), emissiveIntensity: 0.35, envK: 2.2 }),
  sapDry: toon({ color: '#5a0a0c', roughness: 0.5 }),
  wound: toon({ color: '#d8a888', roughness: 0.6 }),
  soil: tiled(faceT(), 6.3, 3.2, 0.05, '#ffffff', { roughness: 0.8 }), soilTop: tiled(limeT(9, 1024), 4, 4, 0.1, '#ffffff', { roughness: 0.5 }), root: toon({ color: '#c8a888', roughness: 0.5, envK: 1.1 }),
  water: glowM('#7ad8ff', 2.0), drop: shiny({ color: '#bfeaff', roughness: 0.02, metalness: 0.2, transparent: true, opacity: 0.9, emissive: new THREE.Color('#5ab8ff'), emissiveIntensity: 0.5, envK: 2.5 }),
  sea: toon({ color: '#0f4a66', roughness: 0.05, metalness: 0.4, envK: 1.6 }),
  wet: toon({ color: '#4a4034', roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0, envK: 2.4, depthWrite: false }),
  dry: new THREE.MeshStandardMaterial({ map: clampTex(dryT()), transparent: true, opacity: 0, depthWrite: false, roughness: 0.9 }),
  mist: new THREE.MeshBasicMaterial({ map: (() => { const t = new THREE.CanvasTexture(mistT()); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.colorSpace = THREE.SRGBColorSpace; return t; })(), transparent: true, opacity: 0.5, depthWrite: false, fog: true, side: THREE.DoubleSide }),
  gold: shiny({ color: '#e0a830', roughness: 0.2, metalness: 0.9 }), steel: shiny({ color: '#c4cad2', roughness: 0.2 }), steelD: shiny({ color: '#4a5058', roughness: 0.3 }), black: toon({ color: '#1c1c20', roughness: 0.4 }),
  wood: tiled(S5.woodGrain(14, '#6a4026'), 2, 2, 0.1, '#ffffff', { roughness: 0.3, envK: 1.3 }), red: toon({ color: '#d8302a', roughness: 0.35 }),
  token: toon({ color: '#ffffff', roughness: 0.3, envK: 1.2 }), pot: toon({ color: '#b8643a', roughness: 0.45, envK: 1.0 }),
};
SM.plain.map.repeat.set(1, 1);
const signM2 = (canvas, glow = 0.18) => { const t = clampTex(canvas); return toon({ map: t, emissive: new THREE.Color('#ffffff'), emissiveMap: t, emissiveIntensity: glow, roughness: 0.4, side: THREE.DoubleSide }); };
// geometry helpers
const mergeG = (list) => { const gs = list.map((g) => (g.index ? g.toNonIndexed() : g)); let n = 0; for (const g of gs) n += g.attributes.position.count; const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let o = 0;
  for (const g of gs) { pos.set(g.attributes.position.array, o * 3); if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3); if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2); o += g.attributes.position.count; }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return m; };
// a rosette of stiff sword leaves pointing up/out (V-folded blades)
const rosetteGeo = (n = 9, L = 0.62, w = 0.05, seed = 1) => { const r = P.rng(seed), parts = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * 0.3, tilt = 0.25 + r() * 0.75, l = L * (0.75 + r() * 0.4);
    const g = new THREE.BufferGeometry(); const v = [0, 0, -w, l, 0, 0, 0, 0.02, 0, 0, 0, w, 0, 0.02, 0, l, 0, 0]; g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 0.5, 0, 1, 0, 0.5, 1, 0], 2)); g.computeVertexNormals();
    g.rotateZ(Math.PI / 2 - tilt * 1.2); g.rotateY(a); parts.push(g); } return mergeG(parts); };
const ROS = [rosetteGeo(9, 0.62, 0.05, 1), rosetteGeo(8, 0.55, 0.05, 2)];
// big dense umbrella crown: solid lathe body + many leaf clumps on the top and the rim, vertex-shaded (bright glossy top, dark underside)
SM.crownV = toon({ map: tx(crownT(15), 1, 1), roughness: 0.46, metalness: 0.04, envK: 1.2, side: THREE.DoubleSide }); SM.crownV.vertexColors = true; SM.crownV.emissive = new THREE.Color('#0c200d');
const crownGeo = (seed, cr, yb, Hc, hq = false, lo = false) => { const r = P.rng(seed); const Ht = Hc, Hb = Hc * 0.42, ph = [r() * 6, r() * 6, r() * 6, r() * 6];
  // one solid umbrella mass: an oblate sphere (domed top, shallow rounded belly) sitting on the branch tips, with soft organic lumps
  const geo = new THREE.SphereGeometry(1, hq ? 128 : (lo ? 28 : 44), hq ? 64 : (lo ? 14 : 22)); const P3 = geo.attributes.position;
  const lump = (x, z, y) => 0.5 * Math.sin(x * 3.3 + ph[0]) * Math.cos(z * 2.9 + ph[1]) + 0.3 * Math.sin(x * 7.1 + z * 5.3 + ph[2]) + 0.2 * Math.cos(z * 9.7 - x * 6.1 + y * 4 + ph[3]);
  const L = new Float32Array(P3.count);
  for (let k = 0; k < P3.count; k++) { const nx = P3.getX(k), ny = P3.getY(k), nz = P3.getZ(k), h = Math.hypot(nx, nz); const sq = ny > 0 ? Math.pow(ny, 0.75) : -Math.pow(-ny, 1.25); const l = lump(nx, nz, ny); L[k] = l;
    const R = cr * Math.pow(h, 0.9) * (1 + 0.035 * l), d = cr * h; P3.setXYZ(k, nx / Math.max(h, 1e-6) * R, yb(Math.min(d, cr)) + Hb + sq * (ny > 0 ? Ht : Hb) * (1 + 0.1 * l), nz / Math.max(h, 1e-6) * R); }
  geo.computeVertexNormals(); { const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * (hq ? 14 : 8), uv.getY(k) * (hq ? 7 : 4)); }
  const N3 = geo.attributes.normal, C = new Float32Array(P3.count * 3);
  for (let k = 0; k < P3.count; k++) { const ny = N3.getY(k), kk = Math.min(1, Math.max(0, 0.62 + 0.48 * ny + 0.1 * L[k])); const m = 0.62 + 0.95 * kk; C[k * 3] = m * (0.78 + 0.26 * kk); C[k * 3 + 1] = m * 1.04; C[k * 3 + 2] = m * (0.7 + 0.1 * kk); }
  geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.computeBoundingSphere();
  const top = (d) => yb(Math.min(d, cr)) + Hb + Ht * Math.pow(Math.max(0, 1 - Math.pow(d / cr, 1 / 0.9 * 2)), 0.375), th = (d) => top(d) - yb(d);
  const tops = [], rim = []; for (let i = 0; i < (hq ? 120 : 10); i++) { const d = cr * Math.sqrt(r()) * 0.8, a = r() * 6.283; tops.push([Math.cos(a) * d, top(d) - 0.02 * cr, Math.sin(a) * d]); }
  const nRim = hq ? 70 : (lo ? 14 : 26); for (let i = 0; i < nRim; i++) { const a = i / nRim * 6.283 + r() * 0.15, d = cr * 0.97; rim.push([Math.cos(a) * d, yb(cr) + Hb * (0.9 + r() * 0.4), Math.sin(a) * d, a]); }
  return { geo, tops, rim, top, th }; };
// background crown variants at unit radius (slightly drooping umbrella)
const CGV = [0, 1, 2, 3].map((v) => crownGeo(500 + v, 1, (d) => 0.04 - 0.08 * d * d, 0.34 + v * 0.025)), CGL = [0, 1].map((v) => crownGeo(600 + v, 1, (d) => 0.04 - 0.08 * d * d, 0.35, false, true));
const rosM = (x, y, z, a, tilt, sc) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -a, tilt, 'YXZ')), new THREE.Vector3(sc, sc * 0.9, sc));
// ground height (plateau 0, escarpment at z -70 down to the plain, plain to the sea at y -150, hills rising behind)
const PLAT = (x, z) => { const d = Math.hypot(x, z); const far = ss(d, 70, 180); return far * (1.4 * Math.sin(x * 0.04 + 1.3) * Math.cos(z * 0.05) + 0.6 * Math.sin(x * 0.11 + z * 0.07)) + ss(z, 160, 700) * 60 * (0.6 + 0.4 * Math.sin(x * 0.006)); };
const hgt = (x, z) => { const zc = -70 + 6 * Math.sin(x * 0.03) + 4 * Math.sin(x * 0.011 + 2); const k = ss(z, zc - 26, zc); const below = -132 - 20 * ss(-z, -zc + 30, -zc + 520) + 2 * Math.sin(x * 0.05) * Math.cos(z * 0.04); return lerp(below, PLAT(x, z), k); };
const lerp = (a, b, t) => a + (b - a) * t;
const ISL = group(0, 0, 0); SET.isl = ISL; MK.I = {};
{ // ground: non-uniform grid (dense near the camp + the escarpment)
  const axis = (A, B, steps) => { const o = []; for (let i = 0; i < steps.length - 1; i++) { const [a, b, n] = [steps[i][0], steps[i + 1][0], steps[i][1]]; for (let k = 0; k < n; k++) o.push(a + (b - a) * k / n); } o.push(steps[steps.length - 1][0]); return o.filter((v) => v >= A && v <= B); };
  const xs = axis(-1600, 1600, [[-1600, 30], [-300, 60], [-80, 80], [80, 60], [300, 30], [1600, 1]]);
  const zs = axis(-1600, 1600, [[-1600, 20], [-500, 30], [-120, 60], [-60, 70], [80, 60], [300, 30], [1600, 1]]);
  const NX = xs.length, NZ = zs.length, pos = new Float32Array(NX * NZ * 3), uv = new Float32Array(NX * NZ * 2), idx = [];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = xs[i], z = zs[j], k = j * NX + i; pos.set([x, hgt(x, z), z], k * 3); uv.set([x / 14, -z / 14], k * 2); }
  for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i, b = a + 1, c = a + NX, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  SM.lime.map.repeat.set(1, 1); if (SM.lime.bumpMap) SM.lime.bumpMap.repeat.set(1, 1);
  // blend: plateau limestone vs. plain (by height) via two meshes sharing the geometry, the plain one only below the cliff
  const m = add(g, SM.lime, 0, 0, 0, ISL, { cast: true }); m.receiveShadow = true; MK.I.ground = m;
  const sea = add(new THREE.PlaneGeometry(9000, 9000), SM.sea, 0, -150, 0, ISL, { cast: false }); sea.rotation.x = -Math.PI / 2; MK.I.sea = sea;
  // surf line along the coast (where the plain meets the sea), soft foam ribbon
  const fg = new THREE.PlaneGeometry(4000, 14, 200, 1); const fp = fg.attributes.position; for (let i = 0; i < fp.count; i++) { const x = fp.getX(i); let zz = -560; for (let k = 0; k < 40; k++) { const h = hgt(x, zz); if (h < -150) break; zz -= 8; } fp.setZ(i, fp.getY(i) + zz); fp.setY(i, -149.6); } fg.computeVertexNormals();
  const foam = add(fg, new THREE.MeshBasicMaterial({ color: '#e8f4f8', transparent: true, opacity: 0.55, depthWrite: false, fog: true }), 0, 0, 0, ISL, { cast: false }); foam.userData.ndSkip = true;
}
// granite peaks (Hajhir) behind the plateau + headlands along the coast
{ const r = P.rng(51); for (let i = 0; i < 26; i++) { const a = -0.2 + r() * (Math.PI + 0.4), d = 700 + r() * 700, x = Math.cos(a) * d * 1.3, z = Math.sin(a) * d * 0.9 + 300, h = 160 + r() * 360, rad = 160 + r() * 260;
    const v = add(new THREE.ConeGeometry(rad, h, 9, 5, true), SM.granite, x, hgt(x, z) + h / 2 - 20, z, ISL, { cast: false }); v.rotation.y = r() * 3; v.scale.z = 0.6 + r() * 0.6;
    const p = v.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const yy = p.getY(k); if (yy > -h / 2 + 1) { p.setX(k, p.getX(k) * (0.85 + r() * 0.3)); p.setZ(k, p.getZ(k) * (0.85 + r() * 0.3)); p.setY(k, yy + (r() - 0.5) * h * 0.12); } } v.geometry.computeVertexNormals(); } }
// ---------- trees ----------
// dragon's blood tree: trunk + dichotomous branches + dome + leaf rosettes. Returns tips (with branch chains) for the hero.
const dbtBuild = (G, s, seed, hero = false) => { const D0 = hero ? 6 : 5; const r = P.rng(seed); const trunkH = (2.5 + r() * 0.8) * s, R0 = (0.42 + r() * 0.12) * s, out = { tips: [], top: trunkH, crownR: 0, crownY: 0, R0 };
  const trunk = add(cyl(R0 * 0.82, R0, trunkH, hero ? 28 : 12), SM.bark, 0, trunkH / 2, 0, G); trunk.material = SM.bark;
  { const bg = new THREE.CylinderGeometry(R0 * 0.95, R0 * 1.35, 0.5 * s, hero ? 28 : 12, 1, true); const uv = bg.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) * 0.5 * s / trunkH); add(bg, SM.bark, 0, 0.25 * s, 0, G); } // flared base
  const segs = []; const grow = (p, dir, len, rad, depth, chain) => { const e = [p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len]; segs.push([p, e, rad]); const ch = [...chain, e];
    if (depth === 0) { out.tips.push({ p: e, chain: ch }); return; }
    const n = depth === D0 ? 3 : 2, base = r() * 6.28; for (let k = 0; k < n; k++) { const az = base + k * 6.283 / n + (r() - 0.5) * 0.5; const spread = depth === D0 ? 1.05 : (hero ? 0.36 : 0.42) + r() * 0.12;
      let dx = dir[0] + Math.cos(az) * spread, dz = dir[2] + Math.sin(az) * spread, dy = dir[1] * (depth > 2 ? 0.95 : 0.7) + 0.12; const l = Math.hypot(dx, dy, dz); grow(e, [dx / l, dy / l, dz / l], (depth === D0 ? (hero ? 1.05 : 1.25) * s : len * (hero ? 0.86 : 0.84 + r() * 0.06)), rad * 0.72, depth - 1, ch); } };
  grow([0, trunkH, 0], [0, 1, 0], 0.35 * s, R0 * 0.9, D0, [[0, 0, 0], [0, trunkH, 0]]);
  let maxR = 0, maxY = 0, sy = 0; for (const t of out.tips) { maxR = Math.max(maxR, Math.hypot(t.p[0], t.p[2])); maxY = Math.max(maxY, t.p[1]); sy += t.p[1]; }
  out.crownR = maxR; out.crownY = maxY; out.avgY = sy / out.tips.length; return { out, segs }; };
// background dragon's blood trees: instanced branches / domes / rosettes
const BR = new THREE.CylinderGeometry(0.72, 1, 1, 7); BR.translate(0, 0.5, 0);
const DOME = new THREE.SphereGeometry(1, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), DOMEU = new THREE.SphereGeometry(1, 24, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
const _mA = new THREE.Matrix4(), _vA = new THREE.Vector3(), _vB = new THREE.Vector3(), _qA = new THREE.Quaternion(), _sA = new THREE.Vector3();
const segM = (p, e, rad, off) => { _vA.set(e[0] - p[0], e[1] - p[1], e[2] - p[2]); const L = _vA.length(); _qA.setFromUnitVectors(_vB.set(0, 1, 0), _vA.normalize()); return new THREE.Matrix4().compose(new THREE.Vector3(p[0] + off[0], p[1] + off[1], p[2] + off[2]), _qA, _sA.set(rad, L, rad)); };
MK.I.trees = []; MK.I.old = [];
const TREES = []; { const r = P.rng(61); const keep = (x, z) => { if (Math.hypot(x, z) < 13) return false; if (x > -22 && x < 22 && z > 14 && z < 54) return false; if (x > -30 && x < -12 && z > 8 && z < 24) return false; if (x > 36 && x < 56 && z > -2 && z < 18) return false; if (z < -64) return false; for (const t of TREES) if (Math.hypot(t[0] - x, t[1] - z) < 9) return false; return true; };
  const fixed = [[26, -8, 1.1], [34, 4, 1.05], [42, -14, 1.15], [52, -22, 1.0], [60, -6, 1.1], [24, 20, 0.95], [-18, -16, 1.1], [-30, -2, 1.0], [-14, -40, 1.2], [16, -34, 1.0], [-36, 34, 1.05], [30, 44, 1.0], [-42, -30, 1.1], [62, 22, 1.0]];
  for (const [x, z, s] of fixed) TREES.push([x, z, s]);
  for (let i = 0; i < 900 && TREES.length < 120; i++) { const a = r() * 6.28, d = 16 + Math.pow(r(), 0.8) * 340, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.9 + 20; if (!keep(x, z)) continue; TREES.push([x, z, 0.8 + r() * 0.45]); } }
for (const [x, z, s] of TREES) { const seed = Math.round(x * 31 + z * 17) & 0xffff; const { out, segs } = dbtBuild(new THREE.Group(), s, seed, false); const y = hgt(x, z), off = [x, y, z], r = P.rng(seed + 3);
  // trunk+base were added to a throwaway group: rebuild them instanced instead
  const trunkH = out.top; inst('dTr', BR, SM.bark, 0, 0, 0, 0, 1, 1, 1, 0, 0, segM([0, -0.3, 0], [0, trunkH + 0.05, 0], (0.42 + 0.1) * s, off));
  for (const [p, e, rad] of segs) inst('dBr', BR, SM.barkD, 0, 0, 0, 0, 1, 1, 1, 0, 0, segM(p, e, rad, off));
  const far = Math.hypot(x, z - 10) > 110, cy = out.avgY - 0.12 * s, cr = out.crownR * 1.3 + 0.45 * s, v = far ? 4 + seed % 2 : seed % 4, ry = r() * 6.28, CG = far ? CGL[v - 4] : CGV[v]; const cq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0));
  inst('dCrown' + v, CG.geo, SM.crownV, 0, 0, 0, 0, 1, 1, 1, 0, 0, new THREE.Matrix4().compose(new THREE.Vector3(x, y + cy, z), cq, new THREE.Vector3(cr, cr, cr)));
  const tw = (p) => { const c = Math.cos(ry), sn = Math.sin(ry); return [x + (p[0] * c + p[2] * sn) * cr, y + cy + p[1] * cr, z + (-p[0] * sn + p[2] * c) * cr]; };
  for (let k = 0; k < CG.rim.length; k += 2) { const p = tw(CG.rim[k]); inst('dRosR' + (k % 4 ? 1 : 0), ROS[k % 4 ? 1 : 0], k % 4 ? SM.bladeD : SM.blade, 0, 0, 0, 0, 1, 1, 1, 0, 0, rosM(p[0], p[1], p[2], CG.rim[k][3] - ry, -0.9, 0.75 * s)); }
  MK.I.trees.push([x, z, cr, y + cy]); col(x - 0.6 * s, x + 0.6 * s, y, y + 5, z - 0.6 * s, z + 0.6 * s); }
// bottle trees (desert rose): fat lathe trunk, stubby arms, pink flowers
const BOT = []; { const r = P.rng(71); const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector2(0.18 + 0.95 * Math.pow(1 - t, 1.6) * (1 + 0.25 * Math.sin(t * 7)), t * 2.6)); } const LG = new THREE.LatheGeometry(pts, 16);
  const spots = [[-9, 9, 1.0], [11, -6, 0.9], [-14, -8, 1.1], [18, 9, 0.85], [-6, -22, 1.0], [9, 22, 0.8]]; for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = 30 + r() * 220; spots.push([Math.cos(a) * d, Math.sin(a) * d * 0.9 + 20, 0.7 + r() * 0.6]); }
  for (const [x, z, s] of spots) { if (z < -62 || (x > -22 && x < 22 && z > 14 && z < 54) || (x > -30 && x < -12 && z > 8 && z < 24) || (x > 36 && x < 56 && z > -2 && z < 18)) continue; if (TREES.some((t) => Math.hypot(t[0] - x, t[1] - z) < 5)) continue; const y = hgt(x, z); BOT.push([x, z, s]);
    inst('bT', LG, SM.bottle, x, y - 0.05, z, r() * 6, s, s * (0.9 + r() * 0.3), s); const n = 3 + Math.floor(r() * 3);
    for (let k = 0; k < n; k++) { const a = r() * 6.28, L = (0.5 + r() * 0.6) * s; const p = [x, y + 2.4 * s, z], e = [x + Math.cos(a) * L, y + (2.4 + 0.5 + r() * 0.5) * s, z + Math.sin(a) * L]; inst('bA', BR, SM.bottle, 0, 0, 0, 0, 1, 1, 1, 0, 0, segM(p, e, 0.14 * s, [0, 0, 0]));
      inst('bL', new THREE.IcosahedronGeometry(1, 0), SM.shrub, e[0], e[1] + 0.12 * s, e[2], r() * 6, 0.32 * s, 0.2 * s, 0.32 * s); for (let q = 0; q < 4; q++) inst('bF', new THREE.IcosahedronGeometry(1, 1), SM.pink, e[0] + (r() - 0.5) * 0.5 * s, e[1] + 0.25 * s + r() * 0.1, e[2] + (r() - 0.5) * 0.5 * s, 0, 0.09 * s, 0.06 * s, 0.09 * s); }
    col(x - 0.9 * s, x + 0.9 * s, y, y + 3, z - 0.9 * s, z + 0.9 * s); } }
// rocks, shrubs, grass tufts
{ const r = P.rng(81); const rg = new THREE.DodecahedronGeometry(1, 1); const sh = new THREE.IcosahedronGeometry(1, 1); const tuft = mergeG(Array.from({ length: 7 }, (_, i) => { const c = new THREE.ConeGeometry(0.025, 0.45, 3); c.translate(0, 0.22, 0); c.rotateZ((r() - 0.5) * 0.7); c.rotateY(i * 0.9); return c; }));
  const clear = (x, z) => (Math.hypot(x, z) < 11) || (x > -22 && x < 22 && z > 14 && z < 54) || (x > -30 && x < -12 && z > 8 && z < 24) || (x > 38 && x < 54 && z > 0 && z < 14) || TREES.some((t) => Math.hypot(t[0] - x, t[1] - z) < 1.4) || BOT.some((t) => Math.hypot(t[0] - x, t[1] - z) < 1.6);
  const walk = (x, z) => (Math.abs(z - 6) < 2.6 && x > -8 && x < 64) || (Math.abs(z + 4) < 2.6 && x > 18 && x < 70); // keep character paths clear
  for (let i = 0; i < 1400; i++) { const a = r() * 6.28, d = 6 + Math.pow(r(), 1.3) * 380, x = Math.cos(a) * d, z = Math.sin(a) * d + 10; if (z < -66 || clear(x, z) || walk(x, z)) continue; const s = 0.12 + Math.pow(r(), 2) * (d < 40 ? 0.9 : 2.4); const y = hgt(x, z);
    inst('rk', rg, SM.limeR, x, y + s * 0.15, z, r() * 3, s * (1 + r()), s * (0.45 + r() * 0.4), s * (1 + r()), r() * 0.3, r() * 0.3, null, ISL); if (s > 0.5) col(x - s, x + s, y, y + s * 0.8, z - s, z + s); }
  for (let i = 0; i < 900; i++) { const a = r() * 6.28, d = 5 + Math.pow(r(), 1.2) * 300, x = Math.cos(a) * d, z = Math.sin(a) * d + 10; if (z < -64 || clear(x, z) || walk(x, z)) continue; const s = 0.25 + r() * 0.6, y = hgt(x, z);
    inst(r() < 0.5 ? 'sh' : 'shD', sh, r() < 0.5 ? SM.shrub : SM.shrubD, x, y + s * 0.3, z, r() * 3, s * 1.2, s * 0.7, s * 1.1, 0, 0, null, ISL); }
  for (let i = 0; i < 2600; i++) { const a = r() * 6.28, d = 3 + Math.pow(r(), 1.1) * 160, x = Math.cos(a) * d, z = Math.sin(a) * d + 8; if (z < -64 || clear(x, z) || walk(x, z)) continue; const s = 0.6 + r() * 0.8; inst('gt', tuft, SM.grass, x, hgt(x, z) - 0.02, z, r() * 6, s, s, s, 0, 0, null, ISL); } }
// ---------- hero dragon's blood tree (origin) ----------
{ const HT = group(0, 0, 0, ISL); MK.I.hero = HT; const LIFT = group(0, 0, 0, HT); MK.I.lift = LIFT; const T = group(0, 0, 0, LIFT);
  const { out, segs } = dbtBuild(T, 1.22, 4242, true); MK.I.heroOut = out;
  for (const [p, e, rad] of segs) line3(p, e, rad, SM.barkD, T);
  for (const [p, e, rad] of segs) { const m = add(new THREE.SphereGeometry(rad * 0.9, 10, 8), SM.barkD, e[0], e[1], e[2], T); } // knuckles at the forks
  // crown underside follows the branch tips (they grow up into it); radius well beyond the branch spread
  const NB = 6, bm = new Array(NB + 1).fill(1e9); for (const t of out.tips) { const d = Math.hypot(t.p[0], t.p[2]), i = Math.min(NB, Math.round(d / out.crownR * NB)); bm[i] = Math.min(bm[i], t.p[1]); }
  for (let i = 0; i <= NB; i++) if (bm[i] > 1e8) bm[i] = i ? bm[i - 1] : Math.min(...bm.filter((v) => v < 1e8)); for (let i = 1; i <= NB; i++) bm[i] = Math.min(bm[i], bm[i - 1] + 0.15);
  const cr = out.crownR * 1.3 + 0.5, cy = bm[0] - 0.3; MK.I.heroCrown = [cy, cr];
  const ybH = (d) => { const u = Math.min(NB, d / out.crownR * NB), i = Math.floor(u), f = u - i; const v = i >= NB ? bm[NB] - (d - out.crownR) * 0.25 : bm[i] * (1 - f) + bm[i + 1] * f; return v - 0.3; };
  const HC = crownGeo(4243, cr, ybH, cr * 0.3, true); const crown = add(HC.geo, SM.crownV, 0, 0, 0, T); MK.I.crown = crown;
  const r = P.rng(4243); MK.I.rosTips = [];
  const im = new THREE.InstancedMesh(ROS[0], SM.blade, HC.tops.length + HC.rim.length), im2 = new THREE.InstancedMesh(ROS[1], SM.bladeD, HC.tops.length + HC.rim.length); let n1 = 0, n2 = 0;
  HC.tops.forEach(([x, yy, z], k) => { MK.I.rosTips.push([x, yy + 0.06, z]); });
  HC.rim.forEach(([x, yy, z, a], k) => { const M = rosM(x, yy, z, a, -0.95, 0.95); if (k % 2) im2.setMatrixAt(n2++, M); else im.setMatrixAt(n1++, M); });
  im.count = n1; im2.count = n2; for (const m of [im, im2]) { m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); T.add(m); }
  // old resin wound on the back (-z) with dried + fresh drips (hook tease)
  const R0 = out.R0, wy = 2.1, Rw = R0 * (1 - 0.18 * wy / out.top); const WG = group(0, wy, 0, T); WG.rotation.z = 0.25; const w1 = add(new THREE.TorusGeometry(Rw + 0.002, 0.026, 6, 32, 0.62), SM.wound, 0, 0, 0, WG, { cast: false }); w1.rotation.set(Math.PI / 2, 0, -Math.PI / 2 - 0.31); w1.scale.z = 0.5;
  MK.I.oldDrips = []; for (let i = 0; i < 5; i++) { const x = -0.2 + i * 0.1, L = 0.25 + (i % 3) * 0.22; const zz = -Math.sqrt(Rw * Rw - x * x) - 0.006; const d = add(new THREE.CapsuleGeometry(0.014, 1, 4, 10), SM.sap, x, wy - 0.06, zz, T); d.rotation.y = Math.atan2(x, zz); d.userData.L = L; d.userData.x = x; MK.I.oldDrips.push(d); }
  // new cut on the front (+z) for the "cut the bark" beat: slash + growing drips
  const cutY = 1.62, Rc = R0 * (1 - 0.18 * cutY / out.top); const SL = group(0, cutY, 0, T); SL.rotation.z = -0.22; const slash = add(new THREE.TorusGeometry(Rc + 0.004, 0.014, 6, 24, 0.02), SM.sapDry, 0, 0, 0, SL, { cast: false }); slash.rotation.x = Math.PI / 2; slash.userData.Rc = Rc; slash.scale.x = 0.01; MK.I.slash = slash;
  MK.I.drips = []; for (let i = 0; i < 6; i++) { const xx = -0.12 + i * 0.05, zz = Math.sqrt(Rc * Rc - xx * xx) + 0.006; const d = add(new THREE.CapsuleGeometry(0.011 + (i % 2) * 0.005, 1, 4, 10), SM.sap, xx, cutY, zz, T); d.rotation.y = Math.atan2(xx, zz); d.visible = false; d.userData = { x: -0.12 + i * 0.05, L: [0.42, 0.18, 0.7, 0.3, 0.55, 0.12][i], d0: [0, 5, 2, 8, 4, 10][i] }; d.scale.x = 0.8; MK.I.drips.push(d); }
  MK.I.cut = [0, cutY, Rc]; MK.I.R0 = Rc;
  // root plug (cut away at z = 0.6, facing the camera) + roots on the cut face + soil top
  const PR = 3.2, PH = 3.2, zc = 0.6, th0 = Math.acos(zc / PR); const plug = group(0, 0, 0, LIFT); MK.I.plug = plug;
  add(new THREE.CylinderGeometry(PR, PR * 0.9, PH, 48, 1, true, th0, Math.PI * 2 - 2 * th0), toon({ map: tx(strataT(), 1, 1), roughness: 0.8, side: THREE.DoubleSide }), 0, -PH / 2, 0, plug);
  const hw = Math.sqrt(PR * PR - zc * zc); const face = add(new THREE.PlaneGeometry(hw * 2, PH), toon({ map: clampTex(faceT()), roughness: 0.75, emissive: new THREE.Color('#3a2010'), emissiveIntensity: 0.2 }), 0, -PH / 2, zc, plug, { cast: false });
  { const pts = []; for (let i = 0; i <= 48; i++) { const th = th0 + i / 48 * (2 * Math.PI - 2 * th0); pts.push(new THREE.Vector2(PR * Math.sin(th), -PR * Math.cos(th))); } const sh = new THREE.Shape(pts); const tg = new THREE.ShapeGeometry(sh); tg.rotateX(-Math.PI / 2);
    const top = add(tg, SM.soilTop, 0, -0.03, 0, plug, { cast: false }); const bg = tg.clone(); const bot = add(bg, toon({ color: '#4a3020', side: THREE.DoubleSide }), 0, -PH, 0, plug, { cast: false }); MK.I.plugTop = top; }
  MK.I.roots = []; const rr = P.rng(91); for (let i = 0; i < 9; i++) { const a = -1.25 + i / 8 * 2.5, pts = [[0, -0.2, zc + 0.03]]; let x = 0, y = -0.2; for (let k = 0; k < 5; k++) { x += Math.sin(a) * (0.32 + rr() * 0.2); y -= 0.42 + rr() * 0.2; pts.push([Math.max(-hw + 0.2, Math.min(hw - 0.2, x)), Math.max(-PH + 0.25, y), zc + 0.03]); }
    for (let k = 0; k < pts.length - 1; k++) line3(pts[k], pts[k + 1], 0.09 * (1 - k / 6), SM.root, plug); MK.I.roots.push(pts); }
  plug.visible = false;
  // glowing outline ring where the plug sits (shown while lifted)
  const ring = add(new THREE.RingGeometry(PR - 0.06, PR + 0.06, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ad8ff').multiplyScalar(1.8), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }), 0, 0.03, 0, HT, { cast: false }); ring.rotation.x = -Math.PI / 2; ring.userData.ndSkip = true; MK.I.ring = ring;
  // droplets (mist -> leaves -> branches -> trunk -> roots)
  const dim = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), SM.drop, 140); dim.castShadow = false; dim.frustumCulled = false; LIFT.add(dim); MK.I.dropIM = dim; dim.visible = false;
  const dr = P.rng(93); MK.I.dropV = Array.from({ length: 140 }, (_, i) => { const tip = out.tips[Math.floor(dr() * out.tips.length)], ros = MK.I.rosTips[Math.floor(dr() * MK.I.rosTips.length)]; const root = MK.I.roots[i % MK.I.roots.length];
    const path = [ros, [tip.p[0], tip.p[1], tip.p[2]], ...tip.chain.slice().reverse().slice(1).map((q) => (Math.hypot(q[0], q[2]) < 0.01 ? [0, q[1], R0 * 1.04] : q)), [0, 0.05, R0 * 1.04], ...root.map((q) => [q[0], q[1], q[2] + 0.04])]; return { path, ph: dr(), s: 0.05 + dr() * 0.05 }; });
  // ghost umbrella (infographic): canopy cone + ribs + shaft + hook handle
  const U = group(0, 0, 0, HT); MK.I.umb = U; const UM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#9af0ff').multiplyScalar(1.3), transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }); const UR = glowM('#bff6ff', 2.2);
  const CAN = group(0, 2.0, 0, U); MK.I.umbCan = CAN; const can = add(new THREE.ConeGeometry(5.6, 2.0, 48, 1, true), UM, 0, -1.0, 0, CAN, { cast: false }); can.userData.ndSkip = true;
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; const m = line3([0, 0, 0], [Math.cos(a) * 5.6, -2.0, Math.sin(a) * 5.6], 0.05, UR, CAN); m.castShadow = false; m.userData.ndSkip = true; }
  const rim = add(new THREE.TorusGeometry(5.6, 0.05, 6, 96), UR, 0, -2.0, 0, CAN, { cast: false }); rim.rotation.x = Math.PI / 2; rim.userData.ndSkip = true;
  const shf = line3([0, 2.5, 0], [0, -3.4, 0], 0.06, UR, U); shf.castShadow = false; shf.userData.ndSkip = true; const hk = add(new THREE.TorusGeometry(0.45, 0.06, 8, 24, Math.PI), UR, 0.45, -3.4, 0, U, { cast: false }); hk.rotation.z = Math.PI; hk.userData.ndSkip = true;
  U.visible = false;
  // shade beat: wet disc under the crown + dry cracked ring outside
  const wet = add(new THREE.CircleGeometry(cr * 0.92, 64), SM.wet, 0, 0.025, 0, HT, { cast: false }); wet.rotation.x = -Math.PI / 2; wet.userData.ndSkip = true; MK.I.wet = wet;
  const dryG = new THREE.RingGeometry(cr * 0.95, 26, 96, 4); const dp = dryG.attributes.position, duv = dryG.attributes.uv; for (let i = 0; i < dp.count; i++) duv.setXY(i, dp.getX(i) / 6, dp.getY(i) / 6); SM.dry.map.wrapS = SM.dry.map.wrapT = THREE.RepeatWrapping;
  const dry = add(dryG, SM.dry, 0, 0.03, 0, HT, { cast: false }); dry.rotation.x = -Math.PI / 2; dry.userData.ndSkip = true; MK.I.dry = dry;
  col(-0.75, 0.75, 0, 5, -0.75, 0.75);
}
// mist sheets (drift; opacity driven per shot)
{ MK.I.mist = []; for (let i = 0; i < 7; i++) { const m = add(new THREE.PlaneGeometry(700, 700), SM.mist.clone(), 0, 1.4 + i * 1.5, 0, ISL, { cast: false }); m.rotation.x = -Math.PI / 2; m.userData.ndSkip = true; m.renderOrder = 4; m.material.map = SM.mist.map.clone(); m.material.map.needsUpdate = true; m.material.map.repeat.set(3 + i * 0.3, 3 + i * 0.3); MK.I.mist.push(m); }
  MK.I.bank = []; for (let i = 0; i < 6; i++) { const b = add(new THREE.PlaneGeometry(900, 60), new THREE.MeshBasicMaterial({ map: SM.mist.map, transparent: true, opacity: 0.6, depthWrite: false, fog: true }), (i - 2.5) * 260, -95, -180 - i * 40, ISL, { cast: false }); b.userData.ndSkip = true; MK.I.bank.push(b); } } // cloud sea below the cliffs
// ---------- 825-plant infographic grid (z 22..46) ----------
{ const G = group(0, 0, 0, ISL); MK.I.grid = G; G.visible = false; const NC = 33, NR = 25, x0 = -16, z0 = 22, sp = 1.0; const potG = new THREE.CylinderGeometry(0.2, 0.15, 0.24, 10); potG.translate(0, 0.12, 0); const lfG = new THREE.IcosahedronGeometry(0.27, 1); lfG.translate(0, 0.5, 0);
  const pots = new THREE.InstancedMesh(potG, SM.pot, NC * NR), lfs = new THREE.InstancedMesh(lfG, SM.token, NC * NR); pots.castShadow = lfs.castShadow = true; pots.receiveShadow = lfs.receiveShadow = true;
  const r = P.rng(101), ids = Array.from({ length: NC * NR }, (_, i) => i); for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } const endemic = new Set(ids.slice(0, 307));
  MK.I.gridP = []; const C = new THREE.Color(); for (let j = 0; j < NR; j++) for (let i = 0; i < NC; i++) { const k = j * NC + i, x = x0 + i * sp, z = z0 + j * sp; MK.I.gridP.push({ x, z, e: endemic.has(k), col: pick(r, ['#3f8a3a', '#5aa04a', '#2f6a2e', '#7ab85a', '#4a7a3a']), d: Math.hypot(x, z - 34) });
    lfs.setColorAt(k, C.set(MK.I.gridP[k].col)); pots.setMatrixAt(k, new THREE.Matrix4().makeTranslation(x, 0, z)); lfs.setMatrixAt(k, new THREE.Matrix4().makeTranslation(x, 0, z)); }
  lfs.instanceColor.needsUpdate = true; G.add(pots); G.add(lfs); MK.I.pots = pots; MK.I.lfs = lfs; MK.I.gridN = [NC, NR];
  // gold halo discs under the endemic ones (instanced, scaled in by state)
  const halo = new THREE.InstancedMesh(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd84a').multiplyScalar(1.6), transparent: true, opacity: 0.7, depthWrite: false }), 307); halo.userData.ndSkip = true; halo.castShadow = false; G.add(halo); MK.I.halo = halo;
  const frame = add(new THREE.BoxGeometry(34.6, 0.12, 26.6), toon({ color: '#3a2a20', roughness: 0.4 }), 0, 0.02, 34, G, { cast: false }); }
// ---------- lizard ledge ----------
{ const G = group(-21, 0, 16, ISL, 0.35); MK.I.ledge = G; wb(-4.2, 4.2, 0, 1.0, -0.8, 0.8, SM.limeR, G);   MK.OCOL.push([-21, 16, 4.3, 1.2, 0.35, 0, 1.0]); }
// ---------- sapling (goat beat) ----------
{ const G = group(47, 0, 7, ISL); MK.I.sap = G; const st = line3([0, 0, 0], [0, 0.32, 0], 0.025, SM.barkD, G); const rs = add(ROS[1], SM.blade, 0, 0.3, 0, G); rs.scale.setScalar(0.42); add(new THREE.CircleGeometry(0.3, 16), toon({ color: '#5a4030', roughness: 0.7 }), 0, 0.012, 0, G, { cast: false }).rotation.x = -Math.PI / 2; G.visible = false; }
// stumps of browsed saplings for the trouble shot (bare twigs)
{ MK.I.twigs = group(0, 0, 0, ISL); const r = P.rng(111); for (let i = 0; i < 14; i++) { const x = 18 + r() * 40, z = -2 - r() * 18; if (TREES.some((t) => Math.hypot(t[0] - x, t[1] - z) < 2)) continue; line3([x, 0, z], [x + (r() - 0.5) * 0.08, 0.14 + r() * 0.1, z], 0.012, SM.barkD, MK.I.twigs); } }

// =====================================================================================
// MAP: relief slab of the Gulf of Aden region (x = (lon-50)*10, z = -(lat-14)*10)
// =====================================================================================
const MAP = group(MX, 0, 0); SET.map = MAP; MK.M = {};
const LL = (lon, lat) => [(lon - 50) * 10, -(lat - 14) * 10];
const landMesh = (pts, mat, depth, parent, side) => { const s = new THREE.Shape(pts.map(([lo, la]) => { const [x, z] = LL(lo, la); return new THREE.Vector2(x, -z); })); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.5, bevelSize: 0.6, bevelSegments: 2, curveSegments: 4 }); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 60, p.getZ(i) / 60); return add(g, [mat, side || mat], 0, 0, 0, parent); };
{ const LAND = toon({ map: tx(mapLandT(31, '#a88a62'), 1, 1), color: '#d8c8b0', roughness: 0.5, envK: 1.0 }), AFR = toon({ map: tx(mapLandT(33, '#9a7c58'), 1, 1), color: '#d8c8b0', roughness: 0.5, envK: 1.0 }), SIDE = toon({ color: '#e8d4a0', roughness: 0.6 });
  LAND.map.wrapS = LAND.map.wrapT = AFR.map.wrapS = AFR.map.wrapT = THREE.RepeatWrapping;
  // slab with strata sides + glossy sea
  const ST = toon({ map: tx(strataT(), 1, 1), roughness: 0.7 }); ST.map.wrapS = ST.map.wrapT = THREE.RepeatWrapping; ST.map.repeat.set(4, 1);
  const SL = 130, SLz = 110; for (const [w, d, x, z, ry] of [[SL * 2, 0, 0, SLz, 0], [SL * 2, 0, 0, -SLz, Math.PI], [SLz * 2, 0, SL, 0, Math.PI / 2], [SLz * 2, 0, -SL, 0, -Math.PI / 2]]) { const m = add(new THREE.PlaneGeometry(w, 14), ST, x, -7.2, z, MAP, { cast: false }); m.rotation.y = ry; }
  const seaM = toon({ color: '#1a6a8a', roughness: 0.04, metalness: 0.35, envK: 1.7 }); const sea = add(new THREE.PlaneGeometry(SL * 2, SLz * 2, 1, 1), seaM, 0, -0.2, 0, MAP, { cast: false }); sea.rotation.x = -Math.PI / 2; MK.M.sea = sea;
  const deep = add(new THREE.PlaneGeometry(SL * 2, SLz * 2), toon({ color: '#0a2a3a' }), 0, -14, 0, MAP, { cast: false }); deep.rotation.x = -Math.PI / 2;
  // shallow-water halos (lighter sea) around coasts
  const ARAB = [[42.6, 24], [42.2, 20], [42.9, 16.5], [43.1, 14.2], [43.4, 12.7], [44.2, 12.6], [45.0, 12.8], [46.5, 13.3], [47.8, 13.9], [49.1, 14.5], [50.4, 15.0], [51.6, 15.3], [52.2, 15.6], [53.2, 16.4], [54.2, 17.0], [55.4, 17.6], [56.6, 18.0], [57.6, 18.9], [58.5, 20.4], [59.4, 21.6], [60.5, 23.5], [62.5, 24.2], [62.5, 25.5], [42.6, 25.5]];
  const AFRI = [[37.5, 15.5], [38.6, 18.0], [39.7, 15.4], [41.2, 14.0], [42.7, 12.6], [43.3, 11.6], [43.6, 10.9], [44.6, 10.4], [45.8, 10.8], [47.2, 11.2], [48.6, 11.3], [49.9, 11.5], [51.0, 11.9], [51.3, 11.8], [51.1, 10.4], [50.8, 9.0], [50.2, 7.6], [49.5, 6.2], [48.6, 4.8], [47.6, 3.6], [37.5, 3.6]];
  const SOC0 = [[53.30, 12.60], [53.55, 12.72], [53.85, 12.70], [54.10, 12.68], [54.35, 12.62], [54.53, 12.52], [54.45, 12.40], [54.20, 12.33], [53.90, 12.30], [53.60, 12.32], [53.38, 12.40], [53.30, 12.50]];
  const SOCC = [53.92, 12.51], SOC = SOC0.map(([lo, la]) => [SOCC[0] + (lo - SOCC[0]) * 2.6, SOCC[1] + (la - SOCC[1]) * 2.8]); // exaggerated for the infographic
  const clipP = (pts) => pts.map(([lo, la]) => [Math.max(37.1, Math.min(62.9, lo)), Math.max(3.1, Math.min(24.9, la))]);
  const A = group(0, 0, 0, MAP); MK.M.ar = A; landMesh(clipP(ARAB), LAND, 1.6, A, SIDE);
  const F = group(0, 0, 0, MAP); MK.M.af = F; landMesh(clipP(AFRI), AFR, 1.6, F, SIDE);
  const S = group(...(() => { const [x, z] = LL(...SOCC); return [x, 0, z]; })(), MAP); MK.M.so = S; MK.M.soHome = S.position.clone(); { const m = landMesh(SOC.map(([lo, la]) => [lo - SOCC[0] + 50, la - SOCC[1] + 14]), toon({ map: LAND.map, color: '#d8b880', roughness: 0.5, envK: 1.1 }), 2.2, S, SIDE); }
  // mountains: Yemen highlands, Ethiopian plateau edge, Hajhir on Socotra
  const MT = toon({ map: tx(graniteT(9), 1, 1), color: '#c8a888', roughness: 0.6, envK: 1.0 }); const r = P.rng(121);
  for (let i = 0; i < 26; i++) { const lo = 43.5 + r() * 6, la = 14 + r() * 3.5; const [x, z] = LL(lo, la); add(new THREE.ConeGeometry(2 + r() * 3, 1.5 + r() * 2.5, 14), MT, x, 2.2, z, A); }
  for (let i = 0; i < 18; i++) { const lo = 38.5 + r() * 5, la = 8 + r() * 5; const [x, z] = LL(lo, la); if (lo > 43 && la > 11) continue; add(new THREE.ConeGeometry(2 + r() * 3, 1.5 + r() * 2.5, 14), MT, x, 2.2, z, F); }
  for (let i = 0; i < 5; i++) add(new THREE.ConeGeometry(1.0 + r() * 0.8, 1.0 + r() * 0.8, 14), MT, -5 + i * 2.4 + r(), 3.0, (r() - 0.5) * 2, S);
  // tiny dragon's blood trees that pop up on the island (evolving alone)
  MK.M.mini = []; for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.sqrt(r()); const x = Math.cos(a) * d * 14, z = Math.sin(a) * d * 4.6; const G = group(x, 2.3, z, S); line3([0, 0, 0], [0, 0.72, 0], 0.07, SM.barkD, G); for (let k = 0; k < 3; k++) { const a = k * 2.09 + r(); line3([0, 0.66, 0], [Math.cos(a) * 0.28, 0.86, Math.sin(a) * 0.28], 0.04, SM.barkD, G); } const c = add(CGL[i % 2].geo, SM.crownV, 0, 0.82, 0, G); c.scale.setScalar(0.62); G.scale.setScalar(0.01); MK.M.mini.push(G); }
  // rift glow + dust/spray particles along the break line
  const rift = add(new THREE.BoxGeometry(34, 0.4, 1.2), glowM('#ff8a3a', 2.6), 0, 0.4, -6.6, S, { cast: false }); rift.userData.ndSkip = true; rift.visible = false; MK.M.rift = rift;
  const DP = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), toon({ color: '#e8d4b0', roughness: 0.7 }), 120); DP.frustumCulled = false; DP.castShadow = false; MAP.add(DP); MK.M.dust = DP; DP.visible = false; MK.M.dustV = Array.from({ length: 120 }, () => [r() - 0.5, r(), r() - 0.5, 0.3 + r() * 0.8, r()]);
  // compass rose + scale bar on the slab corner
  const cr = add(new THREE.CircleGeometry(9, 40), toon({ map: clampTex(signT([['N', 128, 150]], '#f2ead8', '#3a2410', 256, 256)), roughness: 0.5 }), 106, 0.3, 84, MAP, { cast: false }); cr.rotation.x = -Math.PI / 2;
}
// =====================================================================================
// DESK: explorer's desk (map, compass, magnifier, jars, dye / varnish / medicine, sketch insets)
// =====================================================================================
const DESK = group(DX, 0, 0); SET.desk = DESK; MK.DK = {};
{ const WOOD = tiled(S5.woodGrain(14, '#5a3018'), 2, 2, 0.1, '#ffffff', { roughness: 0.2, metalness: 0.05, envK: 1.7 }); wb(-4.6, 4.6, -0.3, 0, -2.8, 2.8, WOOD, DESK); wb(-14, 14, -2, 7, -6.0, -5.8, tiled(S5.wallPaint(31, '#3a3a2e', '#30302a'), 3, 3, 0.02), DESK);
  // old map flat on the desk (the inset sketches sit on top of it)
  const om = add(new THREE.PlaneGeometry(1.5, 2.25), toon({ map: clampTex(oldMapT()), roughness: 0.8, envK: 0.4 }), -0.15, 0.004, -0.4, DESK, { cast: false }); om.rotation.x = -Math.PI / 2; om.rotation.z = 0.06;
  // brass compass
  const C = group(1.25, 0, -0.9, DESK); add(cyl(0.2, 0.21, 0.06, 32), SM.gold, 0, 0.03, 0, C); add(new THREE.CircleGeometry(0.17, 32), toon({ color: '#f2ead8', roughness: 0.4 }), 0, 0.062, 0, C, { cast: false }).rotation.x = -Math.PI / 2; const nd = add(new THREE.BoxGeometry(0.02, 0.01, 0.28), SM.red, 0, 0.068, 0, C, { cast: false }); nd.rotation.y = 0.5; MK.DK.needle = nd;
  add(new THREE.CircleGeometry(0.18, 32), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.02, metalness: 0.2, transparent: true, opacity: 0.25 }), 0, 0.075, 0, C, { cast: false }).rotation.x = -Math.PI / 2;
  // magnifying glass
  const MG = group(-1.35, 0, 0.35, DESK, 0.7); add(new THREE.TorusGeometry(0.17, 0.02, 10, 40), SM.gold, 0, 0.022, 0, MG).rotation.x = Math.PI / 2; add(new THREE.CircleGeometry(0.16, 32), new THREE.MeshStandardMaterial({ color: '#dff4ff', roughness: 0.02, metalness: 0.3, transparent: true, opacity: 0.35 }), 0, 0.024, 0, MG, { cast: false }).rotation.x = -Math.PI / 2; add(cyl(0.022, 0.025, 0.36, 10), SM.wood, 0.36, 0.022, 0, MG).rotation.z = Math.PI / 2;
  // specimen jar with red resin tears + loose tears
  const J = group(1.35, 0, -1.85, DESK); add(cyl(0.2, 0.2, 0.42, 28), new THREE.MeshStandardMaterial({ color: '#e8f4f8', roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.35 }), 0, 0.21, 0, J, { cast: false }); add(cyl(0.21, 0.21, 0.06, 28), SM.wood, 0, 0.45, 0, J);
  const rr = P.rng(131); for (let i = 0; i < 22; i++) add(new THREE.DodecahedronGeometry(0.045 + rr() * 0.03, 0), SM.sap, (rr() - 0.5) * 0.26, 0.04 + rr() * 0.14, (rr() - 0.5) * 0.26, J);
  for (let i = 0; i < 9; i++) add(new THREE.DodecahedronGeometry(0.035 + rr() * 0.025, 0), SM.sap, 0.9 + (rr() - 0.5) * 0.4, 0.03, -1.35 + (rr() - 0.5) * 0.3, DESK);
  // notebook + pencil, books, lamp
  wb(-2.6, -1.8, 0, 0.04, -1.9, -1.3, toon({ color: '#6a2a1e', roughness: 0.5 }), DESK); add(new THREE.PlaneGeometry(0.74, 0.54), toon({ map: clampTex(labelT('Dracaena', 'cinnabari  ·  1880', '#f6f0e0', '#2a3a6a')), roughness: 0.7 }), -2.2, 0.042, -1.6, DESK, { cast: false }).rotation.x = -Math.PI / 2;
  const BK = toon({ map: tx(booksT(9), 1, 1), roughness: 0.6 }); wb(-4.2, -2.9, 0, 0.5, -2.6, -2.1, BK, DESK); add(cyl(0.16, 0.14, 0.32, 20), toon({ color: '#2f6ab8', roughness: 0.2, envK: 1.4 }), -3.2, 0.16, -1.2, DESK);
  const L = group(3.2, 0, -2.0, DESK); add(cyl(0.22, 0.26, 0.06, 18), SM.steelD, 0, 0.03, 0, L); add(cyl(0.025, 0.025, 1.3, 8), SM.steelD, 0.05, 0.68, 0.15, L).rotation.x = 0.25; const sh = add(new THREE.ConeGeometry(0.3, 0.38, 18, 1, true), toon({ color: '#1f5a4a', side: THREE.DoubleSide }), -0.1, 1.34, 0.55, L); sh.rotation.x = 0.7; add(new THREE.SphereGeometry(0.08, 10, 8), glowM('#ffe0a8', 3.0), -0.1, 1.26, 0.6, L);
  // pinned scroll on the wall (ancient trade) + a botanical print
  const sc = add(new THREE.PlaneGeometry(2.2, 1.38), toon({ map: clampTex(scrollT()), roughness: 0.8, emissive: new THREE.Color('#ffffff'), emissiveMap: clampTex(scrollT()), emissiveIntensity: 0.06 }), 0.3, 1.9, -5.7, DESK, { cast: false }); sc.rotation.z = -0.02;
  for (const x of [-0.75, 1.35]) add(cyl(0.05, 0.05, 1.5, 12), SM.wood, x, 1.9, -5.68, DESK);
  // ---- desk2 props: DYE / VARNISH / MEDICINE ----
  const U = group(0, 0, 0, DESK); MK.DK.uses = U;
  { const D = group(-1.6, 0, 0.9, U); add(new THREE.TorusGeometry(0.2, 0.09, 12, 32), toon({ map: clampTex(woolT()), roughness: 0.7 }), 0, 0.09, 0, D).rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(0.16, 0.08, 12, 32), toon({ map: clampTex(woolT()), roughness: 0.7 }), 0.05, 0.24, 0.02, D).rotation.x = Math.PI / 2 + 0.2;
    const bowl = add(new THREE.SphereGeometry(0.22, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: '#c8b8a0', roughness: 0.3, side: THREE.DoubleSide }), 0.55, 0.22, 0.05, D); add(new THREE.CircleGeometry(0.2, 24), SM.sap, 0.55, 0.16, 0.05, D, { cast: false }).rotation.x = -Math.PI / 2; MK.DK.dye = [-1.6 + 0.25, 0.3, 0.9]; }
  { const V = group(0.1, 0, 1.15, U, -0.2); const VB = shiny({ color: '#7a1410', roughness: 0.05, metalness: 0.15, envK: 2.4 }); wb(-0.36, 0.36, 0, 0.28, -0.22, 0.22, VB, V); wb(-0.38, 0.38, 0.28, 0.34, -0.24, 0.24, VB, V); add(new THREE.SphereGeometry(0.03, 10, 8), SM.gold, 0, 0.2, 0.225, V);
    const tin = add(cyl(0.11, 0.11, 0.2, 20), SM.steel, 0.62, 0.1, 0.1, V); add(new THREE.PlaneGeometry(0.2, 0.12), toon({ map: clampTex(labelT('Varnish', '', '#7a1410', '#f2ead8')), roughness: 0.5 }), 0.62, 0.1, 0.212, V, { cast: false }); const br = line3([0.4, 0.02, -0.1], [0.85, 0.06, -0.3], 0.018, SM.wood, V); MK.DK.varn = [0.1, 0.4, 1.15]; }
  { const Mx = group(1.75, 0, 0.75, U); add(cyl(0.12, 0.14, 0.34, 20), new THREE.MeshStandardMaterial({ color: '#5a2a10', roughness: 0.04, metalness: 0.2, transparent: true, opacity: 0.85 }), 0, 0.17, 0, Mx); add(cyl(0.06, 0.06, 0.08, 12), toon({ color: '#d8c8a0' }), 0, 0.38, 0, Mx);
    add(new THREE.PlaneGeometry(0.2, 0.14), toon({ map: clampTex(labelT('Rx', 'sanguis', '#f2ead8', '#3a2410')), roughness: 0.6 }), 0, 0.18, 0.13, Mx, { cast: false });
    const mo = add(new THREE.CylinderGeometry(0.16, 0.11, 0.16, 24, 1, true), toon({ color: '#d8d0c4', roughness: 0.4, side: THREE.DoubleSide }), 0.45, 0.08, 0.1, Mx); add(new THREE.CircleGeometry(0.15, 24), toon({ color: '#9a1a14', roughness: 0.8 }), 0.45, 0.12, 0.1, Mx, { cast: false }).rotation.x = -Math.PI / 2; line3([0.45, 0.1, 0.1], [0.6, 0.34, 0.0], 0.025, toon({ color: '#d8d0c4' }), Mx); MK.DK.med = [1.75, 0.45, 0.75]; }
  U.visible = false;
  col(-0.4, 0.4, 0, 0.3, -2.1, -1.6, DX); }
MK.INSET_H = 0.64; MK.INSET = { hk: [-0.5, 0.012, 0.45], map: [0.5, 0.012, -0.5], sp: [-0.5, 0.012, 0.45], tr: [0.5, 0.012, -0.5] };
for (const k of Object.keys(MK.INSET)) { const im = await loadImg(`tex/in_${k}.jpg`); const [x, y, z] = MK.INSET[k]; const g = group(x, 0, z, DESK); MK.DK['in_' + k] = g; wb(-0.2, 0.2, 0.004, y - 0.002, -0.34, 0.34, toon({ color: '#fbf8f0' }), g); const m = add(new THREE.PlaneGeometry(0.36, 0.64), toon({ map: imTex(im), roughness: 0.95, envK: 0.3 }), 0, y, 0, g, { cast: false }); m.rotation.x = -Math.PI / 2; }

// 3D text infographics
text3d('dbt', "DRAGON'S BLOOD TREE", { size: 1.0, face: '#ffe8d8', side: '#6a0a10', glow: 0.5 }, ISL); text3d('only', 'ONLY HERE', { size: 2.4, face: '#ffd84a', side: '#5a3a10', glow: 0.6 }, ISL);
text3d('n825', '825 SPECIES', { size: 2.2, face: '#ffffff', side: '#1e3a2a', glow: 0.4 }, ISL);
text3d('yemen', 'YEMEN', { size: 9, face: '#fff2d8', side: '#5a3a1a', glow: 0.4 }, MAP); text3d('somalia', 'SOMALIA', { size: 8, face: '#fff2d8', side: '#5a3a1a', glow: 0.4 }, MAP); text3d('socotra', 'SOCOTRA', { size: 6, face: '#ffd84a', side: '#6a2a0a', glow: 0.6 }, MAP);
text3d('mist', 'MIST', { size: 1.4, face: '#d8f4ff', side: '#1a4a6a', glow: 0.7 }, ISL); text3d('zero', 'BABIES: 0', { size: 1.1, face: '#ffffff', side: '#6a0a10', glow: 0.5 }, ISL);
flushInst(ISL);
