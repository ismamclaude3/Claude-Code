// =====================================================================================
// ---------- world ----------  "On Venus, a Day Is Longer Than a Year"
// SET.space (0,0,0)      Venus (surface + cloud shell + glow), Earth, planet lineup, orbit model, cutaway, impactor
// SET.surf  (6000,0,0)   Venus plain: glossy basalt, base camp (lander, calendar, signposts, lead rock, cake), cloud ceiling
// SET.roof  (12000,0,0)  Earth rooftop at golden dusk after rain: puddles, telescope, skyline
// SET.desk  (20000,0,0)  dark desk: brass orrery, pinned note, sketch insets
// =====================================================================================
const SX = 6000, RX = 12000;
const colS = (x0, x1, y0, y1, z0, z1) => col(x0, x1, y0, y1, z0, z1, SX), colR = (x0, x1, y0, y1, z0, z1) => col(x0, x1, y0, y1, z0, z1, RX);
const signT = (lines, bg = '#1f6ab8', fg = '#ffffff', W = 1024, H = 256) => { const [c, g] = cvs(W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach(([t, y, s, font = 'Anton']) => { let k = s; g.font = `900 ${k}px ${font}`; while (g.measureText(t).width > W - 60 && k > 12) { k -= 4; g.font = `900 ${k}px ${font}`; } g.fillText(t, W / 2, y); }); return c; };
const grime = (g, W, H, r, n = 26, a = 0.16) => { for (let i = 0; i < n; i++) { const x = r() * W, w = 6 + r() * 40, h = H * (0.2 + r() * 0.8); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, `rgba(40,34,28,${a * (0.5 + r())})`); gr.addColorStop(1, 'rgba(40,34,28,0)'); g.fillStyle = gr; g.fillRect(x, r() * H * 0.3, w, h); } };
const crackNet = (g, W, H, r, n, col, lw, seg = 7) => { g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < n; i++) { let x = r() * W, y = r() * H, a = r() * 6.28; g.lineWidth = lw * (0.5 + r()); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < seg; k++) { a += (r() - 0.5) * 1.2; const L = 20 + r() * 60; x += Math.cos(a) * L; y += Math.sin(a) * L; g.lineTo(x, y); } g.stroke(); } };
// ---------------- painters ----------------
const basaltT = (seed = 3) => { const W = 2048, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#2e221e'; g.fillRect(0, 0, W, W);
  blotches(g, W, W, r, 120, '12,8,6', 0.4); blotches(g, W, W, r, 70, '150,100,70', 0.22); blotches(g, W, W, r, 40, '200,130,80', 0.12);
  // flow lobes (pahoehoe ropes)
  for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * W, R = 30 + r() * 120; g.strokeStyle = `rgba(${r() < 0.5 ? '25,16,12' : '140,96,70'},${0.15 + r() * 0.2})`; g.lineWidth = 2 + r() * 3; g.beginPath(); g.ellipse(x, y, R, R * (0.3 + r() * 0.4), r() * 3, 0, Math.PI * (1 + r())); g.stroke(); }
  // polygonal cooling cracks
  crackNet(g, W, W, r, 420, 'rgba(14,8,6,.75)', 4); crackNet(g, W, W, r, 300, 'rgba(160,110,80,.25)', 2);
  noiseOver(g, W, W, r, 90000, 0.1); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${pick(r, ['230,170,120', '20,14,12', '110,80,64'])},${0.3 + r() * 0.5})`; g.beginPath(); g.arc(r() * W, r() * W, 1 + r() * 4, 0, 7); g.fill(); } return c; };
const lavaGlowT = (seed = 4) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#000'; g.fillRect(0, 0, W, W); crackNet(g, W, W, r, 70, 'rgba(255,110,30,.9)', 3, 9); crackNet(g, W, W, r, 40, 'rgba(255,190,80,.7)', 1.5, 6); return c; };
const venusMapT = () => { const W = 2048, H = 1024, [c, g] = cvs(W, H), r = P.rng(21); g.fillStyle = '#b8743e'; g.fillRect(0, 0, W, H);
  blotches(g, W, H, r, 160, '90,46,22', 0.4); blotches(g, W, H, r, 90, '240,190,120', 0.25); blotches(g, W, H, r, 60, '60,30,18', 0.3);
  for (let i = 0; i < 120; i++) { const x = r() * W, y = H * (0.1 + 0.8 * r()), R = 6 + r() * 26; g.fillStyle = 'rgba(60,30,16,.45)'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.strokeStyle = 'rgba(250,210,150,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x - 2, y - 2, R, 3.6, 5.8); g.stroke(); }
  crackNet(g, W, H, r, 160, 'rgba(70,34,18,.5)', 3, 10); noiseOver(g, W, H, r, 60000, 0.09); return c; };
const vCloudT = (seed = 22, base = '#f0d79a') => { const W = 2048, H = 1024, [c, g] = cvs(W, H), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 6) { const k = Math.sin(y / H * Math.PI); g.fillStyle = `rgba(${r() < 0.5 ? '190,140,70' : '255,248,220'},${(0.05 + r() * 0.12) * k})`; g.fillRect(0, y, W, 4 + r() * 8); }
  // the dark "Y" feature: chevrons pointing west
  for (let i = 0; i < 26; i++) { const cx = r() * W, cy = H * (0.35 + r() * 0.3), L = 200 + r() * 500; g.strokeStyle = `rgba(150,96,40,${0.12 + r() * 0.16})`; g.lineWidth = 16 + r() * 40; g.beginPath(); g.moveTo(cx + L, cy - L * 0.45); g.quadraticCurveTo(cx + L * 0.3, cy - 20, cx, cy); g.quadraticCurveTo(cx + L * 0.3, cy + 20, cx + L, cy + L * 0.45); g.stroke(); }
  for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * H, R = 20 + r() * 90; const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(255,250,230,${0.12 + r() * 0.15})`); gr.addColorStop(1, 'rgba(255,250,230,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, R * 2.2, R * 0.6, 0, 0, 7); g.fill(); }
  noiseOver(g, W, H, r, 30000, 0.05); return c; };
const bandsT = (cols, seed = 5) => { const W = 1024, H = 512, [c, g] = cvs(W, H), r = P.rng(seed); let y = 0; while (y < H) { const h = 8 + r() * 40; g.fillStyle = pick(r, cols); g.fillRect(0, y, W, h); y += h; } for (let i = 0; i < 400; i++) { const x = r() * W, yy = r() * H; g.fillStyle = `rgba(255,255,255,${r() * 0.1})`; g.beginPath(); g.ellipse(x, yy, 30 + r() * 80, 3 + r() * 6, 0, 0, 7); g.fill(); }
  if (cols.spot) { g.fillStyle = cols.spot; g.beginPath(); g.ellipse(W * 0.6, H * 0.64, 60, 30, 0, 0, 7); g.fill(); } noiseOver(g, W, H, r, 12000, 0.06); return c; };
const rockyT = (base, seed) => { const W = 1024, H = 512, [c, g] = cvs(W, H), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, H); blotches(g, W, H, r, 80, '0,0,0', 0.25); blotches(g, W, H, r, 50, '255,255,255', 0.12);
  for (let i = 0; i < 200; i++) { const x = r() * W, y = r() * H, R = 3 + r() * 16; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x - 1, y - 1, R, 3.6, 5.8); g.stroke(); } noiseOver(g, W, H, r, 20000, 0.08); return c; };
const layerFaceT = () => { const W = 1024, [c, g] = cvs(W, W); const R = W / 2; const cx = W / 2, cy = W / 2;
  const ring = (r0, col) => { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r0 * R, 0, 2 * Math.PI); g.closePath(); g.fill(); };
  ring(1, '#7a3a20'); ring(0.97, '#c25a28'); ring(0.6, '#e8902e'); ring(0.32, '#ffd060'); const r = P.rng(3); for (let i = 0; i < 8000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.08})`; g.fillRect(r() * W, r() * W, 3, 3); }
  g.strokeStyle = 'rgba(40,16,8,.6)'; g.lineWidth = 6; for (const k of [0.97, 0.6, 0.32]) { g.beginPath(); g.arc(cx, cy, k * R, 0, 2 * Math.PI); g.stroke(); } return c; };
const airFaceT = () => { const W = 1024, H = 512, [c, g] = cvs(W, H); // ring from r=10 (bottom) to r=13 (top): radial gradient mapped on RingGeometry via uv: we paint concentric bands
  const cx = W / 2, cy = H, R0 = H * 10 / 13, R1 = H; const band = (a, b, col) => { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, R0 + (R1 - R0) * b, Math.PI, 2 * Math.PI); g.arc(cx, cy, R0 + (R1 - R0) * a, 2 * Math.PI, Math.PI, true); g.closePath(); g.fill(); };
  band(0, 0.28, 'rgba(214,120,52,.95)'); band(0.28, 0.48, 'rgba(232,160,80,.85)'); band(0.48, 0.74, 'rgba(250,214,120,.95)'); band(0.74, 1, 'rgba(255,240,200,.55)');
  const r = P.rng(8); for (let i = 0; i < 260; i++) { const a = Math.PI + r() * Math.PI, rr = R0 + (R1 - R0) * (0.5 + r() * 0.22); g.fillStyle = 'rgba(255,255,230,.35)'; g.beginPath(); g.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 10 + r() * 16, 4, a + Math.PI / 2, 0, 7); g.fill(); } return c; };
const calendarT = (day, done = false) => { const W = 512, H = 640, [c, g] = cvs(W, H); g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, W, H); g.fillStyle = '#d8302a'; g.fillRect(0, 0, W, 150); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '64px "Anton"'; g.fillText('VENUS', W / 2, 60); g.font = '40px "Anton"'; g.fillText('ONE FULL TURN = 1 DAY', W / 2, 118);
  for (const x of [90, 200, 312, 422]) { g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(x, 16, 12, 0, 7); g.fill(); }
  g.fillStyle = '#241726'; g.font = '70px "Anton"'; g.fillText('DAY', W / 2, 230); g.font = '250px "Anton"'; g.fillText(String(day), W / 2, 420);
  g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 2; for (let y = 560; y < 630; y += 20) { g.beginPath(); g.moveTo(40, y); g.lineTo(W - 40, y); g.stroke(); }
  if (done) { g.save(); g.translate(W / 2, 430); g.rotate(-0.25); g.strokeStyle = '#2f8a4a'; g.lineWidth = 14; g.strokeRect(-200, -70, 400, 140); g.fillStyle = '#2f8a4a'; g.font = '96px "Anton"'; g.fillText('STILL!', 0, 6); g.restore(); } return c; };
const deckT = (seed) => { const W = 2048, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#9a5228'; g.fillRect(0, 0, W, W);
  for (let i = 0; i < 1400; i++) { const x = r() * W, y = r() * W, R = 60 + r() * 260, gr = g.createRadialGradient(x, y, 0, x, y, R); const lit = r() < 0.55; gr.addColorStop(0, lit ? `rgba(255,${170 + r() * 50 | 0},${90 + r() * 40 | 0},${0.22 + r() * 0.25})` : `rgba(40,14,8,${0.2 + r() * 0.25})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  return c; };
const noteT = () => { const W = 640, H = 480, [c, g] = cvs(W, H), r = P.rng(4); g.fillStyle = '#fff4b0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(150,120,40,${r() * 0.06})`; g.fillRect(r() * W, r() * H, 3, 3); }
  g.strokeStyle = 'rgba(80,120,200,.35)'; g.lineWidth = 2; for (let y = 90; y < H; y += 56) { g.beginPath(); g.moveTo(20, y); g.lineTo(W - 20, y); g.stroke(); }
  g.fillStyle = '#1f3a8a'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = 'italic 700 58px Cardo, Georgia, serif'; g.fillText('Every planet:', 40, 70); g.fillText('Venus:', 40, 300);
  const arc = (x, y, cw, col) => { g.strokeStyle = col; g.lineWidth = 10; g.beginPath(); g.arc(x, y, 50, cw ? 3.6 : 0.3, cw ? 0.3 + 6.28 : 3.6 - 0.0, !cw); g.stroke(); const a = cw ? 0.3 : 3.6, ex = x + Math.cos(a) * 50, ey = y + Math.sin(a) * 50; g.fillStyle = col; g.beginPath(); g.moveTo(ex - 20, ey - 14); g.lineTo(ex + 20, ey - 14); g.lineTo(ex, ey + 18); g.closePath(); g.fill(); };
  g.font = '52px "Anton"'; g.fillStyle = '#2f8a4a'; g.fillText('THIS WAY', 300, 160); arc(190, 160, false, '#2f8a4a'); g.fillStyle = '#d8302a'; g.fillText('BACKWARDS!', 300, 390); arc(190, 390, true, '#d8302a');
  g.strokeStyle = '#d8302a'; g.lineWidth = 6; g.beginPath(); g.ellipse(430, 390, 190, 50, -0.05, 0, 7); g.stroke(); return c; };
const bannerT = () => { const W = 2048, H = 320, [c, g] = cvs(W, H); const cols = ['#e2363b', '#f2c230', '#2f8ad8', '#2fae4a', '#ff7ac8']; g.textAlign = 'center'; g.textBaseline = 'middle'; const T = 'HAPPY BIRTHDAY!'; const n = T.length, w = W / n;
  for (let i = 0; i < n; i++) { const x = i * w + w / 2, y = 40 + Math.sin(i / (n - 1) * Math.PI) * 30; g.fillStyle = cols[i % 5]; g.beginPath(); g.moveTo(x - w * 0.46, y); g.lineTo(x + w * 0.46, y); g.lineTo(x, y + 250); g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 5; g.stroke();
    if (T[i] !== ' ') { g.fillStyle = '#ffffff'; g.font = '120px "Anton"'; g.fillText(T[i], x, y + 95); } }
  g.strokeStyle = '#f4f0e6'; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = i / 40 * W, y = 40 + Math.sin(i / 40 * Math.PI) * 30; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); return c; };
const arrowSignT = (text, col, dir = 1) => { const W = 1024, H = 256, [c, g] = cvs(W, H); g.save(); if (dir < 0) { g.translate(W, 0); g.scale(-1, 1); } g.fillStyle = col; g.beginPath(); g.moveTo(10, 30); g.lineTo(W - 180, 30); g.lineTo(W - 10, H / 2); g.lineTo(W - 180, H - 30); g.lineTo(10, H - 30); g.closePath(); g.fill(); g.strokeStyle = '#fff6e0'; g.lineWidth = 12; g.stroke(); g.restore();
  g.fillStyle = '#ffffff'; g.font = '150px "Anton"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, dir > 0 ? W * 0.43 : W * 0.57, H / 2 + 6); return c; };
const tarT = (seed = 5) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = '#4a4a50'; g.fillRect(0, 0, W, W); for (let i = 0; i < 70000; i++) { g.fillStyle = pick(r, ['rgba(200,196,188,.5)', 'rgba(20,20,24,.5)', 'rgba(150,140,130,.4)']); g.fillRect(r() * W, r() * W, 2 + r() * 2, 2 + r() * 2); }
  blotches(g, W, W, r, 40, '20,20,26', 0.25); g.strokeStyle = 'rgba(20,20,24,.6)'; g.lineWidth = 5; for (let x = 0; x <= W; x += 256) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, W); g.stroke(); } return c; };
// ---------------- materials ----------------
const VM = {
  basalt: tiled(basaltT(3), 9, 9, 0.12, '#ffffff', { roughness: 0.55, metalness: 0.04, envK: 1.0, emissive: new THREE.Color('#ff6a20'), emissiveIntensity: 0.0 }),
  basaltR: tiled(basaltT(5), 4, 4, 0.18, '#ffffff', { roughness: 0.42, metalness: 0.08, envK: 1.3 }),
  hill: tiled(basaltT(7), 60, 60, 0.05, '#d8a070', { roughness: 0.6, envK: 1.0, side: THREE.DoubleSide }),
  gold: shiny({ color: '#e0a830', roughness: 0.22, metalness: 0.92 }), foil: shiny({ color: '#d8b050', roughness: 0.35, metalness: 0.8 }), steel: shiny({ color: '#c4cad2', roughness: 0.2 }), steelD: shiny({ color: '#4a5058', roughness: 0.3 }),
  white: toon({ color: '#f2f0ea', roughness: 0.35, envK: 1.2 }), panel: toon({ map: tx(S5.steelPlate(9, '#1f3a8a', 4), 1, 1), roughness: 0.15, metalness: 0.6, envK: 1.6 }), red: toon({ color: '#d8302a', roughness: 0.35 }), black: toon({ color: '#1c1c20', roughness: 0.4 }),
  lead: shiny({ color: '#8a929c', roughness: 0.12, metalness: 0.95 }), leadHot: shiny({ color: '#b8c0c8', roughness: 0.05, metalness: 0.95, emissive: new THREE.Color('#ff7a2a'), emissiveIntensity: 0.0 }),
  can: shiny({ color: '#d8302a', roughness: 0.15, metalness: 0.7 }), wood: tiled(S5.woodGrain(14, '#6a4026'), 2, 2, 0.1, '#ffffff', { roughness: 0.3, envK: 1.3 }),
  cake: toon({ color: '#ffe8f0', roughness: 0.5 }), cakeB: toon({ color: '#ff7ab8', roughness: 0.45 }), choc: toon({ color: '#5a2e1c', roughness: 0.4 }), candle: toon({ color: '#7ac8ff' }), flame: glowM('#ffc040', 3.0), lampW: glowM('#fff2c8', 2.6), ledR: glowM('#ff3a2a', 2.4), ledG: glowM('#3aff6a', 2.2),
};
const signM2 = (canvas, glow = 0.18) => { const t = clampTex(canvas); return toon({ map: t, emissive: new THREE.Color('#ffffff'), emissiveMap: t, emissiveIntensity: glow, roughness: 0.4, side: THREE.DoubleSide }); };

// =====================================================================================
// SURF: Venus plain + base camp
// =====================================================================================
const fresnel = (col, k = 1.6, p = 3.0) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(col) }, uK: { value: k } },
  vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 uC; uniform float uK; varying vec3 vN; varying vec3 vV; void main(){ float k = pow(1. - abs(dot(vN, vV)), ${p.toFixed(1)}); gl_FragColor = vec4(uC*k*uK, 1.); }` });
const SURF = group(SX, 0, 0); SET.surf = SURF; MK.SURF = {};
{ // ground: flat near camp, rolling plains + ridges further out
  const N = 220, Wd = 3200, g = new THREE.PlaneGeometry(Wd, Wd, N, N); g.rotateX(-Math.PI / 2); const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); const far = THREE.MathUtils.smoothstep(d, 60, 260);
    const h = far * (6 * Math.sin(x * 0.011 + 1.3) * Math.cos(z * 0.013) + 3 * Math.sin(x * 0.031 + z * 0.02) + 14 * THREE.MathUtils.smoothstep(d, 500, 1500) * Math.sin(Math.atan2(z, x) * 5 + d * 0.004)) + 0.25 * Math.sin(x * 0.6) * Math.sin(z * 0.5) * THREE.MathUtils.smoothstep(d, 14, 40);
    p.setY(i, h); uv.setXY(i, x / 9, z / 9); }
  g.computeVertexNormals(); const m = add(g, VM.basalt, 0, 0, 0, SURF, { cast: false }); m.receiveShadow = true; MK.SURF.ground = m;
  // glowing lava cracks far out (restrained), on a separate decal layer
  const lg = add(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshBasicMaterial({ map: (() => { const t = new THREE.CanvasTexture(lavaGlowT(4)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 8); t.colorSpace = THREE.SRGBColorSpace; return t; })(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55 }), 0, 0.05, -900, SURF, { cast: false }); lg.rotation.x = -Math.PI / 2; lg.userData.ndSkip = true;
  // volcano cones on the horizon (one smoking)
  const r = P.rng(31); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + r() * 0.2, d = 700 + r() * 900, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 60 + r() * 160, rad = 200 + r() * 260;
    const v = add(new THREE.ConeGeometry(rad, h, 24, 6, true), VM.hill, x, h / 2 - 4, z, SURF, { cast: false }); v.scale.z = 0.7 + r() * 0.5; v.rotation.y = r() * 3;
    const top = add(new THREE.CylinderGeometry(rad * 0.12, rad * 0.16, 6, 18), VM.hill, x, h - 2, z, SURF, { cast: false }); }
  MK.SURF.volc = [-1100, 160, -500];
  { const v = add(new THREE.ConeGeometry(420, 260, 32, 8, true), VM.hill, -1100, 126, -500, SURF, { cast: false }); add(new THREE.CircleGeometry(40, 24), glowM('#ff7a2a', 1.4), -1100, 255.5, -500, SURF, { cast: false }).rotation.x = -Math.PI / 2; }
  // scattered rocks (instanced), keep the camp (r < 16) and the paths clear
  const rg = new THREE.DodecahedronGeometry(1, 1); for (let i = 0; i < 700; i++) { const a = r() * 6.28, d = 9 + Math.pow(r(), 1.6) * 260, x = Math.cos(a) * d, z = Math.sin(a) * d; if (d < 18 && (z > -14 && z < 14)) continue; const s = 0.15 + r() * (d < 40 ? 0.7 : 2.6);
    inst('srk', rg, VM.basaltR, x, s * 0.25, z, r() * 3, s * (1 + r()), s * (0.5 + r() * 0.5), s * (1 + r()), r() * 0.4, r() * 0.4, null, SURF); }
  // flat slabs / pressure ridges near camp for foreground detail
  for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 12 + r() * 30, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 16 && z > -16 && z < 16) continue; inst('slab', new THREE.BoxGeometry(1, 1, 1), VM.basaltR, x, 0.05, z, r() * 3, 2 + r() * 4, 0.25 + r() * 0.3, 1.5 + r() * 3, (r() - 0.5) * 0.15, (r() - 0.5) * 0.15, null, SURF); }
  // cloud ceiling (seen from below): a low, thick deck
  const ct = new THREE.CanvasTexture(deckT(41)); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(9, 9); ct.colorSpace = THREE.SRGBColorSpace;
  const ceil = add(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshBasicMaterial({ map: ct, color: new THREE.Color('#ffffff'), side: THREE.DoubleSide, fog: true }), 0, 140, 0, SURF, { cast: false }); ceil.rotation.x = Math.PI / 2; ceil.userData.ndSkip = true; MK.SURF.ceil = ceil; MK.SURF.ceilT = ct;
  const ceil2 = add(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshBasicMaterial({ map: ct, color: new THREE.Color('#ffffff'), transparent: true, opacity: 0.45, side: THREE.DoubleSide, fog: true, depthWrite: false }), 0, 118, 0, SURF, { cast: false }); ceil2.rotation.x = Math.PI / 2; ceil2.userData.ndSkip = true; MK.SURF.ceil2 = ceil2;
}
// sun glow under the cloud deck (moves with the time-lapse; worldState places it)
{ const G = group(0, 0, 0, SURF); MK.SURF.sunG = G; G.scale.setScalar(0.45); const d = add(new THREE.SphereGeometry(26, 32, 16), glowM('#fff2c8', 1.6), 0, 0, 0, G, { cast: false }); d.material.fog = false; d.userData.ndSkip = true;
  const h = add(new THREE.SphereGeometry(62, 32, 16), fresnel('#ffb060', 1.1, 1.6), 0, 0, 0, G, { cast: false }); h.material.side = THREE.FrontSide; h.userData.ndSkip = true; }
VM.hill.map.wrapS = VM.hill.map.wrapT = THREE.RepeatWrapping; VM.hill.map.repeat.set(14, 3); VM.basalt.map.wrapS = VM.basalt.map.wrapT = THREE.RepeatWrapping; if (VM.basalt.bumpMap) VM.basalt.bumpMap.wrapS = VM.basalt.bumpMap.wrapT = THREE.RepeatWrapping;
// ---- base camp ----
{ const L = group(0, 0, -7, SURF); MK.SURF.lander = L;
  // legs + feet
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { line3([sx * 1.6, 2.4, sz * 1.6], [sx * 3.0, 0.15, sz * 3.0], 0.12, VM.steel, L); line3([sx * 1.1, 1.9, sz * 1.1], [sx * 2.4, 0.9, sz * 2.4], 0.07, VM.steel, L); add(cyl(0.5, 0.6, 0.16, 16), VM.steelD, sx * 3.0, 0.08, sz * 3.0, L); }
  // octagonal gold-foil body, white top module, dish, panels
  add(cyl(2.3, 2.3, 2.2, 8), VM.foil, 0, 3.3, 0, L); add(cyl(2.36, 2.36, 0.14, 8), VM.steel, 0, 2.2, 0, L); add(cyl(2.36, 2.36, 0.14, 8), VM.steel, 0, 4.4, 0, L);
  add(cyl(1.4, 1.9, 1.6, 16), VM.white, 0, 5.25, 0, L); add(new THREE.SphereGeometry(1.4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), VM.white, 0, 6.05, 0, L);
  for (const a of [0.4, 2.2, 4.0]) add(new THREE.CircleGeometry(0.26, 18), new THREE.MeshStandardMaterial({ color: '#1a2a3a', roughness: 0.05, metalness: 0.6 }), Math.cos(a) * 1.72, 5.3, Math.sin(a) * 1.72, L, { cast: false }).rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
  const dish = add(new THREE.SphereGeometry(1.1, 24, 10, 0, Math.PI * 2, 0, 0.9), VM.white, 0.6, 7.6, 0.3, L); dish.rotation.set(-0.7, 0.4, 0.3); line3([0.2, 6.5, 0.1], [0.6, 7.3, 0.3], 0.06, VM.steel, L);
  for (const s of [-1, 1]) { const arm = group(s * 2.3, 3.8, 0, L); add(new THREE.BoxGeometry(2.6, 0.06, 1.5), VM.panel, s * 1.6, 0, 0, arm); add(new THREE.BoxGeometry(0.2, 0.08, 0.2), VM.steel, s * 0.2, 0, 0, arm); arm.rotation.z = s * 0.35; }
  add(new THREE.SphereGeometry(0.09, 10, 8), VM.ledR, 0, 6.9, 0, L, { cast: false }); add(new THREE.SphereGeometry(0.07, 10, 8), VM.ledG, 1.4, 4.0, 1.7, L, { cast: false });
  // ladder + hatch
  for (const s of [-0.3, 0.3]) line3([s, 0, 3.0], [s, 2.25, 1.9], 0.04, VM.steel, L); for (let k = 1; k < 6; k++) { const t = k / 6; line3([-0.3, t * 2.25, 3.0 - t * 1.1], [0.3, t * 2.25, 3.0 - t * 1.1], 0.03, VM.steel, L); }
  wb(-0.7, 0.7, 2.4, 4.0, 1.85, 1.95, toon({ color: '#3a4250', roughness: 0.3, metalness: 0.5 }), L);
  const lab = add(new THREE.BoxGeometry(3.2, 0.5, 0.04), signM2(signT([['VENUS BASE', 128, 140]], '#1e2430', '#ffd84a', 1024, 256)), 0, 4.0, 2.1, L, { cast: false }); lab.position.set(0, 4.95, 2.02); lab.rotation.x = -0.25;
  colS(-3.4, 3.4, 0, 7.5, -10.4, -3.6);
}
// calendar on a post (in-world text, changes with the days)
{ const G = group(4.2, 0, -2.6, SURF, -0.35); MK.SURF.cal = G; add(cyl(0.06, 0.07, 2.4, 8), VM.steel, 0, 1.2, -0.04, G); add(cyl(0.3, 0.36, 0.12, 12), VM.steelD, 0, 0.06, 0, G);
  const [c, g] = cvs(512, 640); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = toon({ map: t, roughness: 0.6, emissive: new THREE.Color('#ffffff'), emissiveMap: t, emissiveIntensity: 0.12 });
  add(new THREE.BoxGeometry(1.0, 1.25, 0.03), toon({ color: '#2a2a30' }), 0, 2.0, 0, G); const face = add(new THREE.PlaneGeometry(0.94, 1.18), m, 0, 2.0, 0.017, G, { cast: false });
  MK.SURF.calDraw = (day, done) => { const k = day + '|' + done; if (MK.SURF.calKey === k) return; MK.SURF.calKey = k; g.drawImage(calendarT(day, done), 0, 0); t.needsUpdate = true; }; MK.SURF.calDraw(1, false);
  // flipping page (rotates up over the top)
  const pg = group(0, 2.59, 0.02, G); MK.SURF.page = pg; const pm = toon({ color: '#fbf7ec', side: THREE.DoubleSide, roughness: 0.7 }); const pp = add(new THREE.PlaneGeometry(0.94, 1.18), pm, 0, -0.59, 0.005, pg, { cast: false }); pg.visible = false;
  MK.OCOL.push([SX + 4.2, -2.6, 0.55, 0.12, -0.35, 0, 2.7]); }
// WEST / EAST signpost (west = -x: the sun rises here)
{ const G = group(-5.6, 0, 5.8, SURF); MK.SURF.sign = G; add(cyl(0.08, 0.1, 3.6, 10), VM.steel, 0, 1.8, 0, G); add(cyl(0.35, 0.4, 0.14, 12), VM.steelD, 0, 0.07, 0, G);
  const w = add(new THREE.BoxGeometry(2.2, 0.55, 0.05), [VM.black, VM.black, VM.black, VM.black, signM2(arrowSignT('WEST', '#e2363b', -1), 0.25), signM2(arrowSignT('WEST', '#e2363b', 1), 0.25)], -0.95, 3.0, 0, G);
  const e = add(new THREE.BoxGeometry(2.0, 0.5, 0.05), [VM.black, VM.black, VM.black, VM.black, signM2(arrowSignT('EAST', '#1f6ab8', 1), 0.25), signM2(arrowSignT('EAST', '#1f6ab8', -1), 0.25)], 0.85, 2.35, 0, G);
  const sun = add(new THREE.CircleGeometry(0.28, 20), glowM('#ffd060', 1.5), -2.25, 3.0, 0.04, G, { cast: false }); colS(-5.75, -5.45, 0, 3.6, 5.65, 5.95); }
// lead-bar rock + soda can (heat + pressure demos)
{ const G = group(5.2, 0, 3.6, SURF); MK.SURF.rock = G; const rk = add(new THREE.DodecahedronGeometry(1, 1), VM.basaltR, 0, 0.25, 0, G); rk.scale.set(1.3, 0.75, 1.0); add(new THREE.BoxGeometry(1.9, 0.12, 1.3), VM.basaltR, 0, 0.78, 0, G);
  const bar = group(-0.3, 0.84, 0, G); MK.SURF.bar = bar; const bm = add(new THREE.BoxGeometry(0.8, 0.22, 0.34), VM.leadHot, 0, 0.11, 0, bar); const lbl = add(new THREE.PlaneGeometry(0.42, 0.12), signM2(signT([['Pb  LEAD', 128, 150]], '#3a3a44', '#ffffff', 1024, 256), 0.1), 0, 0.12, 0.175, bar, { cast: false }); MK.SURF.barLbl = lbl;
  const pd = add(new THREE.CircleGeometry(0.5, 32), VM.leadHot, -0.3, 0.845, 0, G, { cast: false }); pd.rotation.x = -Math.PI / 2; pd.scale.setScalar(0.01); MK.SURF.pud = pd;
  const drip = add(new THREE.CylinderGeometry(0.05, 0.03, 0.5, 8), VM.leadHot, -1.0, 0.55, 0.2, G); drip.visible = false; MK.SURF.drip = drip;
  const can = group(0.55, 0.84, 0.1, G); MK.SURF.can = can; add(cyl(0.12, 0.12, 0.36, 18), VM.can, 0, 0.18, 0, can); add(cyl(0.11, 0.12, 0.02, 18), VM.steel, 0, 0.37, 0, can);
  MK.OCOL.push([SX + 5.2, 3.6, 1.35, 1.0, 0, 0, 1.0]); }
// supply crate (A sits on it while waiting for the sunrise)
{ const G = group(-2.2, 0, 8.8, SURF); MK.SURF.crate = G; wb(-0.36, 0.36, 0, 0.46, -0.26, 0.26, tiled(S5.woodGrain(5, '#a8783a'), 1, 1, 0.1, '#ffffff', { roughness: 0.55 }), G); wb(-0.37, 0.37, 0.18, 0.26, -0.27, 0.27, toon({ color: '#e86a2a', roughness: 0.4 }), G);
  MK.SEAT = [SX - 2.2, 8.8, 0.4, 0.3, 0, 0, 0.46]; }
// birthday table + cake + banner (ending only)
{ const G = group(-0.4, 0, 2.2, SURF); MK.SURF.party = G; wb(-0.9, 0.9, 0.86, 0.94, -0.5, 0.5, VM.wood, G); for (const [x, z] of [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]]) add(cyl(0.04, 0.04, 0.86, 8), VM.steel, x, 0.43, z, G);
  add(cyl(0.42, 0.42, 0.26, 32), VM.cake, 0, 1.07, 0, G); add(cyl(0.44, 0.44, 0.04, 32), VM.cakeB, 0, 1.2, 0, G); add(cyl(0.3, 0.3, 0.2, 32), VM.cakeB, 0, 1.31, 0, G); add(cyl(0.31, 0.31, 0.03, 32), VM.choc, 0, 1.42, 0, G);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; add(new THREE.SphereGeometry(0.035, 8, 6), toon({ color: pick(P.rng(i), ['#e2363b', '#f2c230', '#2f8ad8', '#2fae4a']) }), Math.cos(a) * 0.42, 1.22, Math.sin(a) * 0.42, G); }
  MK.SURF.flames = []; for (const x of [-0.08, 0.08]) { add(cyl(0.02, 0.02, 0.16, 8), VM.candle, x, 1.51, 0, G); const fl = add(new THREE.SphereGeometry(0.035, 10, 8), VM.flame, x, 1.62, 0, G, { cast: false }); fl.scale.set(1, 1.7, 1); MK.SURF.flames.push(fl); }
  const bn = group(0, 0, -1.6, G); for (const x of [-2.9, 2.9]) add(cyl(0.05, 0.06, 3.4, 8), VM.steel, x, 1.7, 0, bn); const bg = new THREE.PlaneGeometry(5.6, 0.9, 30, 1); const bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i); bp.setY(i, bp.getY(i) - 0.25 * Math.cos(x / 5.6 * Math.PI)); } bg.computeVertexNormals();
  const bt = clampTex(bannerT()); add(bg, toon({ map: bt, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, emissive: new THREE.Color('#ffffff'), emissiveMap: bt, emissiveIntensity: 0.15 }), 0, 2.95, 0, bn, { cast: true });
  G.visible = false; MK.SURF.partyCol = [[SX - 0.4, 2.2, 0.95, 0.55, 0, 0, 1.6], [SX - 3.3, 0.6, 0.12, 0.12, 0, 0, 3.4], [SX + 2.5, 0.6, 0.12, 0.12, 0, 0, 3.4]]; }

// =====================================================================================
// ROOF: Earth, golden dusk after rain
// =====================================================================================
const ROOF = group(RX, 0, 0); SET.roof = ROOF; MK.ROOF = {};
{ const TAR = tiled(tarT(5), 4, 4, 0.1, '#ffffff', { roughness: 0.22, metalness: 0.1, envK: 1.8 });
  wb(-12, 12, -0.4, 0, -12, 12, TAR, ROOF, { cast: false });
  // puddles: mirror-like
  const PUD = new THREE.MeshStandardMaterial({ color: '#2a3040', roughness: 0.02, metalness: 0.9 }); PUD.userData.envK = 2.4; MATS.push(PUD);
  const r = P.rng(12); for (const [x, z, a, b] of [[1.5, 3.2, 2.2, 1.3], [-3.2, 1.0, 1.6, 0.9], [3.8, -1.8, 1.4, 1.0], [-1.0, 5.5, 1.8, 0.8], [5.6, 4.6, 1.2, 0.7], [-5.5, -3.5, 2.0, 1.1]]) { const s = new THREE.Shape(); for (let i = 0; i <= 24; i++) { const t = i / 24 * 6.28, k = 0.82 + 0.25 * Math.sin(t * 3 + x) + 0.1 * r(); (i ? s.lineTo : s.moveTo).call(s, Math.cos(t) * a * k, Math.sin(t) * b * k); } const m = add(new THREE.ShapeGeometry(s), PUD, x, 0.008, z, ROOF, { cast: false }); m.rotation.x = -Math.PI / 2; }
  // parapet + railing
  const CON = tiled(S4.concrete(6, '#b8b0a4'), 2, 2, 0.1, '#ffffff', { roughness: 0.5, envK: 1.2 });
  wb(-12, 12, 0, 0.9, -12.4, -12, CON, ROOF); wb(-12, 12, 0, 0.9, 12, 12.4, CON, ROOF); wb(-12.4, -12, 0, 0.9, -12.4, 12.4, CON, ROOF); wb(12, 12.4, 0, 0.9, -12.4, 12.4, CON, ROOF);
  for (let x = -11.5; x <= 11.6; x += 1.15) { add(cyl(0.025, 0.025, 0.7, 6), VM.steel, x, 1.25, -12.2, ROOF); add(cyl(0.025, 0.025, 0.7, 6), VM.steel, -12.2, 1.25, x, ROOF); }
  { const rl = add(new THREE.BoxGeometry(24, 0.06, 0.06), VM.steel, 0, 1.6, -12.2, ROOF); const rl2 = add(new THREE.BoxGeometry(0.06, 0.06, 24), VM.steel, -12.2, 1.6, 0, ROOF); }
  colR(-12.4, 12.4, 0, 1.6, -12.4, -12); colR(-12.4, -12, 0, 1.6, -12.4, 12.4); colR(-12.4, 12.4, 0, 1.0, 12, 12.4); colR(12, 12.4, 0, 1.0, -12.4, 12.4);
  // water tank on legs, AC boxes, vent pipes, string lights
  const TK = group(7, 0, -7, ROOF); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(cyl(0.08, 0.1, 2.6, 8), VM.steelD, x, 1.3, z, TK); const WOODT = tiled(S5.woodGrain(22, '#7a4a2a'), 1.5, 1.5, 0.1, '#ffffff', { roughness: 0.5 });
  add(cyl(1.6, 1.6, 3.2, 24), WOODT, 0, 4.2, 0, TK); add(new THREE.ConeGeometry(1.75, 1.0, 24), VM.steelD, 0, 6.3, 0, TK); for (const y of [3.0, 4.2, 5.4]) add(new THREE.TorusGeometry(1.62, 0.04, 6, 32), VM.steelD, 0, y, 0, TK).rotation.x = Math.PI / 2; colR(5, 9, 0, 6.8, -9, -5);
  const ACM = toon({ map: tx(S5.steelPlate(3, '#c8ccd0', 3), 1, 1), roughness: 0.35, metalness: 0.4 }); for (const [x, z] of [[-8, -8], [-6, -8]]) { wb(x - 0.7, x + 0.7, 0, 1.1, z - 0.6, z + 0.6, ACM, ROOF); add(cyl(0.45, 0.45, 0.04, 20), VM.steelD, x, 1.12, z, ROOF); colR(x - 0.7, x + 0.7, 0, 1.1, z - 0.6, z + 0.6); }
  for (const [x, z] of [[-9.5, 6], [9.3, 4.5]]) { add(cyl(0.18, 0.18, 1.4, 12), VM.steel, x, 0.7, z, ROOF); add(new THREE.ConeGeometry(0.3, 0.3, 12), VM.steel, x, 1.55, z, ROOF); colR(x - 0.2, x + 0.2, 0, 1.6, z - 0.2, z + 0.2); }
  for (let i = 0; i < 22; i++) { const t = i / 21, x = -11 + t * 22, y = 2.6 - Math.sin(t * Math.PI) * 0.5; add(new THREE.SphereGeometry(0.06, 8, 6), glowM(pick(P.rng(i + 5), ['#ffd27a', '#ffe8b0', '#ff9a6a']), 2.2), x, y, -11.8, ROOF, { cast: false }); }
  for (const x of [-11, 11]) add(cyl(0.04, 0.04, 2.6, 6), VM.steel, x, 1.3, -11.8, ROOF);
  // telescope on a tripod, pointing up at Venus (west, -x, low in the sky)
  const TS = group(-1.5, 0, 0.5, ROOF); MK.ROOF.scope = TS; for (const a of [0, 2.1, 4.2]) line3([Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55], [0, 1.25, 0], 0.03, VM.steelD, TS);
  const tube = group(0, 1.35, 0, TS); tube.rotation.set(0, -0.3047, -0.3385, 'YXZ'); MK.ROOF.tube = tube; add(cyl(0.13, 0.11, 1.5, 20), VM.white, -0.25, 0, 0, tube).rotation.z = Math.PI / 2; add(cyl(0.15, 0.15, 0.2, 20), VM.steelD, -1.0, 0, 0, tube).rotation.z = Math.PI / 2;
  const lens = add(new THREE.CircleGeometry(0.12, 20), new THREE.MeshStandardMaterial({ color: '#203050', roughness: 0.02, metalness: 0.7 }), -1.1, 0, 0, tube, { cast: false }); lens.rotation.y = -Math.PI / 2;
  add(cyl(0.035, 0.035, 0.22, 12), VM.black, 0.55, 0, 0, tube).rotation.z = Math.PI / 2; MK.ROOF.eye = [RX - 1.005, 1.167, 0.656]; colR(-2.3, -0.7, 0, 1.6, -0.3, 1.3);
  // skyline beyond the parapet (lit windows at dusk) + Venus, the bright "evening star"
  skyline(ROOF, 33, -40, ['#3a3e4a', '#4a4250', '#2e3440', '#4a4a52']);
  { const r2 = P.rng(9); for (let i = 0; i < 60; i++) { const a = r2() * 6.28, d = 60 + r2() * 300; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > -40 && Math.abs(x) < 50) continue; const h = 10 + r2() * 60, w = 10 + r2() * 20; add(new THREE.BoxGeometry(w, h, w), toon({ map: tx(S6.winTex(i, pick(r2, ['#3a3e4a', '#4a4250', '#2e3440']), 0.4), 1, 1), roughness: 0.5, emissive: new THREE.Color('#ffd890'), emissiveMap: tx(S6.winTex(i, '#000000', 0.4), 1, 1), emissiveIntensity: 0.35 }), x, h / 2 - 20, z, ROOF, { cast: false }); } }
  const vs = add(new THREE.SphereGeometry(4, 16, 12), glowM('#fff6dc', 3.2), -700, 260, -220, ROOF, { cast: false }); vs.userData.ndSkip = true; MK.ROOF.venus = vs;
}

// =====================================================================================
// SPACE
// =====================================================================================
const SPACE = group(0, 0, 0); SET.space = SPACE; MK.SP = {};
const VSURF = toon({ map: clampTex(venusMapT()), roughness: 0.8 }); const VCLM = toon({ map: clampTex(vCloudT(22)), roughness: 0.55, envK: 0.8, transparent: true, opacity: 1 });
const planet = (R, mat, parent, x = 0, y = 0, z = 0, seg = 96) => { const G = group(x, y, z, parent); const spin = group(0, 0, 0, G); const m = add(new THREE.SphereGeometry(R, seg, seg / 2), mat, 0, 0, 0, spin); return { G, spin, m }; };
// stars + the Sun
{ const sg = new THREE.BufferGeometry(), N = 5000, sp = new Float32Array(N * 3), r = P.rng(7); for (let i = 0; i < N; i++) { const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(2600 + r() * 300); sp.set([v.x, v.y, v.z], i * 3); }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); const st = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false })); st.userData.ndSkip = true; st.frustumCulled = false; SPACE.add(st); MK.SP.stars = st;
  const S = group(-2350, 730, 1350, SPACE); MK.SP.sun = S; const sm = add(new THREE.SphereGeometry(150, 48, 24), glowM('#fff0c0', 3.2), 0, 0, 0, S, { cast: false }); sm.userData.ndSkip = true; const halo = add(new THREE.SphereGeometry(240, 48, 24), fresnel('#ffb050', 2.2, 1.5), 0, 0, 0, S, { cast: false }); halo.material.side = THREE.FrontSide; halo.userData.ndSkip = true; }
// main Venus (r 10) with cloud shell, glow, spin flag
{ const V = planet(10, VSURF, SPACE); MK.SP.V = V; const cl = add(new THREE.SphereGeometry(10.35, 96, 48), VCLM, 0, 0, 0, V.G, { cast: false }); MK.SP.cloud = cl; const glow = add(new THREE.SphereGeometry(11.2, 64, 32), fresnel('#ffc070', 1.8, 2.6), 0, 0, 0, V.G, { cast: false }); glow.userData.ndSkip = true; MK.SP.vglow = glow;
  // exploded cloud halves (brake shot)
  const top = add(new THREE.SphereGeometry(10.4, 96, 24, 0, Math.PI * 2, 0, Math.PI / 2), toon({ map: VCLM.map, roughness: 0.55, side: THREE.DoubleSide }), 0, 0, 0, V.G, { cast: true }); const bot = add(new THREE.SphereGeometry(10.4, 96, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ map: VCLM.map, roughness: 0.55, side: THREE.DoubleSide }), 0, 0, 0, V.G, { cast: true });
  top.visible = bot.visible = false; MK.SP.halves = [top, bot];
  // surface marker flag (shows the rotation) – on the spin group, at the equator facing +z
  const F = group(0, 0, 10, V.spin); F.rotation.x = Math.PI / 2; add(cyl(0.08, 0.08, 3.2, 8), VM.steel, 0, 1.6, 0, F); const fm = add(new THREE.PlaneGeometry(1.6, 1.0), toon({ color: '#e2363b', side: THREE.DoubleSide, emissive: new THREE.Color('#e2363b'), emissiveIntensity: 0.4 }), 0.8, 2.7, 0, F); MK.SP.flag = F; F.visible = false;
  // spin arrow ring around the equator (rotates with the planet)
  const ring = (R, col, dir) => { const G = group(0, 0, 0, V.G); const t = add(new THREE.TorusGeometry(R, 0.22, 10, 80, Math.PI * 1.5), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.5, roughness: 0.3 }), 0, 0, 0, G, { cast: false }); t.rotation.x = Math.PI / 2;
    const cone = add(new THREE.ConeGeometry(0.7, 1.6, 16), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.5 }), 0, 0, 0, G, { cast: false }); const a = Math.PI * 1.5; cone.position.set(R * Math.cos(a), 0, -R * Math.sin(a)); cone.rotation.set(0, 0, dir > 0 ? Math.PI / 2 : -Math.PI / 2); cone.rotation.y = -a; G.visible = false; return G; };
  MK.SP.arrowR = ring(13.2, '#e2363b', -1); MK.SP.arrowG = ring(13.2, '#2fae4a', 1); }
// Earth next to Venus (size compare)
{ const E = planet(10.55, toon({ map: clampTex(S6.worldMap()), roughness: 0.55, envK: 1.2 }), SPACE, 3, -25, 4); MK.SP.E = E; const ec = add(new THREE.SphereGeometry(10.7, 64, 32), new THREE.MeshLambertMaterial({ map: clampTex(S6.cloudMap()), transparent: true, opacity: 0.6, depthWrite: false }), 0, 0, 0, E.spin, { cast: false }); ec.userData.ndSkip = true;
  const eg = add(new THREE.SphereGeometry(11.6, 64, 32), fresnel('#58a8ff', 1.8, 2.8), 0, 0, 0, E.G, { cast: false }); eg.userData.ndSkip = true; E.G.rotation.z = 0.41; }
// planet lineup (z = -300): Mercury, Venus, Earth, Mars, Jupiter – each with a spin arrow
{ const LU = group(0, 0, -300, SPACE); MK.SP.LU = LU; MK.SP.line = [];
  const defs = [['mercury', 3.0, toon({ map: clampTex(rockyT('#9a948c', 3)), roughness: 0.8 }), -46, '#2fae4a'], ['venus', 7.2, toon({ map: VCLM.map, roughness: 0.55 }), -24, '#e2363b'], ['earth', 7.6, toon({ map: clampTex(S6.worldMap()), roughness: 0.55 }), 0, '#2fae4a'], ['mars', 4.0, toon({ map: clampTex(rockyT('#c2582e', 5)), roughness: 0.8 }), 20, '#2fae4a'], ['jupiter', 14, toon({ map: clampTex(bandsT(Object.assign(['#d8b890', '#b88a5a', '#f0dcc0', '#a8744a', '#e8c8a0'], { spot: '#c25a3a' }))), roughness: 0.6 }), 48, '#2fae4a']];
  for (const [k, R, m, x, col] of defs) { const p = planet(R, m, LU, x, 0, 0, 64); const t = add(new THREE.TorusGeometry(R * 1.35, R * 0.05, 8, 60, Math.PI * 1.5), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.6, roughness: 0.3 }), 0, 0, 0, p.spin, { cast: false }); t.rotation.x = Math.PI / 2;
    const cone = add(new THREE.ConeGeometry(R * 0.16, R * 0.36, 14), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.6 }), R * 1.35 * Math.cos(Math.PI * 1.5), 0, -R * 1.35 * Math.sin(Math.PI * 1.5), p.spin, { cast: false }); cone.rotation.set(0, Math.PI * 1.5 * -1, k === 'venus' ? -Math.PI / 2 : Math.PI / 2, 'YXZ');
    if (k === 'venus') add(new THREE.SphereGeometry(R * 1.12, 48, 24), fresnel('#ffc070', 1.6, 2.6), 0, 0, 0, p.G, { cast: false }).userData.ndSkip = true;
    if (k === 'earth') add(new THREE.SphereGeometry(R * 1.1, 48, 24), fresnel('#58a8ff', 1.6, 2.8), 0, 0, 0, p.G, { cast: false }).userData.ndSkip = true;
    if (k === 'jupiter') p.G.rotation.z = 0.05; MK.SP.line.push({ k, ...p, R }); } }
// orbit model (z = +400): small Sun + Venus on a ring with its flag
{ const O = group(0, 0, 400, SPACE); O.rotation.x = Math.PI / 2; MK.SP.ORB = O; const s = add(new THREE.SphereGeometry(9, 48, 24), glowM('#ffe4a0', 3.0), 0, 0, 0, O, { cast: false }); s.userData.ndSkip = true; const h = add(new THREE.SphereGeometry(15, 48, 24), fresnel('#ffb050', 2.0, 1.6), 0, 0, 0, O, { cast: false }); h.material.side = THREE.FrontSide; h.userData.ndSkip = true;
  const rg = add(new THREE.TorusGeometry(48, 0.22, 6, 200), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd890').multiplyScalar(1.4), transparent: true, opacity: 0.7 }), 0, 0, 0, O, { cast: false }); rg.rotation.x = Math.PI / 2; rg.userData.ndSkip = true;
  const trail = add(new THREE.TorusGeometry(48, 0.35, 8, 200, 0.01), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a3a').multiplyScalar(2.0) }), 0, 0, 0, O, { cast: false }); trail.rotation.x = -Math.PI / 2; trail.rotation.z = Math.PI / 2; trail.userData.ndSkip = true; MK.SP.trail = trail;
  const vp = planet(4.2, toon({ map: VCLM.map, roughness: 0.55 }), O, 48, 0, 0, 64); MK.SP.ov = vp; add(new THREE.SphereGeometry(4.7, 32, 16), fresnel('#ffc070', 1.6, 2.6), 0, 0, 0, vp.G, { cast: false }).userData.ndSkip = true;
  const F = group(0, 0, 4.2, vp.spin); F.rotation.x = Math.PI / 2; add(cyl(0.06, 0.06, 2.4, 8), VM.steel, 0, 1.2, 0, F); add(new THREE.PlaneGeometry(1.2, 0.7), toon({ color: '#e2363b', side: THREE.DoubleSide, emissive: new THREE.Color('#e2363b'), emissiveIntensity: 0.5 }), 0.6, 2.05, 0, F);
  const dial = (R, col) => { const t = add(new THREE.TorusGeometry(R, 0.1, 6, 100, 0.01), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.8) }), 0, 0, 0, vp.G, { cast: false }); t.rotation.x = Math.PI / 2; t.userData.ndSkip = true; return t; }; MK.SP.spinDial = dial(6.2, '#ff5a7a'); }
// cutaway Venus (x = -400): wedge removed, layers + atmosphere bands
{ const C = group(-400, 0, 0, SPACE); MK.SP.CUT = C; const ph = Math.PI * 0.5; // removed wedge: phi in [0, ph]
  add(new THREE.SphereGeometry(10, 96, 48, ph, Math.PI * 2 - ph), VSURF, 0, 0, 0, C); const LF = toon({ map: clampTex(layerFaceT()), roughness: 0.7, side: THREE.DoubleSide, emissive: new THREE.Color('#ff8a3a'), emissiveIntensity: 0.25, emissiveMap: clampTex(layerFaceT()) });
  for (const a of [0, ph]) { const f = add(new THREE.CircleGeometry(10, 64, Math.PI / 2, Math.PI), LF, 0, 0, 0, C, { cast: false }); f.rotation.y = a; } // half-discs in the cut planes
  const AF = toon({ map: clampTex(airFaceT()), transparent: true, roughness: 0.6, side: THREE.DoubleSide, depthWrite: false });
  for (const a of [0, ph]) { const f = add(new THREE.RingGeometry(10, 13, 64, 1, Math.PI / 2, Math.PI), AF, 0, 0, 0, C, { cast: false }); f.rotation.y = a; f.userData.ndSkip = true; f.renderOrder = 3;
    const g = f.geometry, uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) { const x = p.getX(i), y = p.getY(i), rr = Math.hypot(x, y), th = Math.atan2(-x, y); uv.setXY(i, 0.5 + 0.5 * (rr / 13) * Math.cos(th), (rr / 13) * Math.sin(th)); } }
  const shell = (R, col, op) => { const m = add(new THREE.SphereGeometry(R, 96, 48, ph, Math.PI * 2 - ph), toon({ map: VCLM.map, color: col, transparent: true, opacity: op, depthWrite: false, roughness: 0.6, side: THREE.DoubleSide }), 0, 0, 0, C, { cast: false }); m.userData.ndSkip = true; return m; };
  MK.SP.cutShells = [shell(11.6, '#ffe0a0', 0.55), shell(12.3, '#fff0c8', 0.35)]; add(new THREE.SphereGeometry(13.4, 64, 32), fresnel('#ffc070', 1.4, 2.4), 0, 0, 0, C, { cast: false }).userData.ndSkip = true; C.rotation.y = 0.6; }
// impactor + debris
{ const I = add(new THREE.DodecahedronGeometry(3.2, 1), toon({ map: clampTex(rockyT('#6a5a50', 9)), roughness: 0.8 }), 0, 0, 0, SPACE); I.visible = false; MK.SP.imp = I; const it = add(new THREE.ConeGeometry(2.6, 22, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a3a').multiplyScalar(1.6), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), 0, 0, 0, SPACE, { cast: false }); it.userData.ndSkip = true; it.visible = false; MK.SP.impTail = it;
  const D = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), toon({ color: '#7a5a46', roughness: 0.8, emissive: new THREE.Color('#ff6a20'), emissiveIntensity: 0.6 }), 90); D.castShadow = false; D.frustumCulled = false; SPACE.add(D); D.visible = false; MK.SP.deb = D;
  const r = P.rng(55); MK.SP.debV = Array.from({ length: 90 }, () => { const v = new THREE.Vector3(r() - 0.5, r() - 0.2, r() - 0.5).normalize(); return [v.x, v.y, v.z, 4 + r() * 14, 0.2 + r() * 0.9, r() * 6]; });
  const fl = add(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc070').multiplyScalar(1.6), transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, 0, SPACE, { cast: false }); fl.userData.ndSkip = true; fl.visible = false; MK.SP.boom = fl; }

// =====================================================================================
// DESK: brass orrery, pinned note, insets, toy figures
// =====================================================================================
const DESK = group(20000, 0, 0); SET.desk = DESK; MK.DK = {};
{ const WOOD = tiled(S5.woodGrain(14, '#5a3018'), 2, 2, 0.1, '#ffffff', { roughness: 0.22, metalness: 0.05, envK: 1.6 }); wb(-4.6, 4.6, -0.3, 0, -2.8, 2.8, WOOD, DESK); wb(-14, 14, -2, 7, -6.0, -5.8, tiled(S5.wallPaint(31, '#3a3446', '#302a3a'), 3, 3, 0.02), DESK);
  // cork board with the pinned note + a star chart
  const CORK = tiled((() => { const [c, g] = cvs(512, 512), r = P.rng(3); g.fillStyle = '#b8864e'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { g.fillStyle = pick(r, ['#8a5a2e', '#d8a868', '#6a4220']); g.fillRect(r() * 512, r() * 512, 2, 2); } return c; })(), 1, 1, 0.1, '#ffffff', { roughness: 0.9 });
  wb(-1.6, 1.6, 0.6, 2.6, -5.8, -5.7, CORK, DESK); wb(-1.68, 1.68, 0.52, 2.68, -5.82, -5.78, VM.wood, DESK);
  const note = add(new THREE.PlaneGeometry(1.2, 0.9), toon({ map: clampTex(noteT()), roughness: 0.8, emissive: new THREE.Color('#ffffff'), emissiveMap: clampTex(noteT()), emissiveIntensity: 0.08 }), 0.6, 1.55, -5.68, DESK, { cast: false }); note.rotation.z = -0.05; MK.DK.note = note;
  add(new THREE.SphereGeometry(0.05, 10, 8), toon({ color: '#e2363b', roughness: 0.3 }), 0.6, 1.97, -5.64, DESK);
  const chart = add(new THREE.PlaneGeometry(1.1, 1.4), toon({ map: clampTex((() => { const [c, g] = cvs(512, 640), r = P.rng(8); g.fillStyle = '#14203a'; g.fillRect(0, 0, 512, 640); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,240,${0.3 + r() * 0.7})`; g.beginPath(); g.arc(r() * 512, r() * 640, r() * 2.5, 0, 7); g.fill(); } g.strokeStyle = 'rgba(200,220,255,.4)'; g.lineWidth = 2; g.beginPath(); g.arc(256, 320, 200, 0, 7); g.stroke(); g.beginPath(); g.arc(256, 320, 130, 0, 7); g.stroke(); g.fillStyle = '#ffd060'; g.beginPath(); g.arc(256, 320, 20, 0, 7); g.fill(); g.fillStyle = '#f0d79a'; g.beginPath(); g.arc(386, 320, 10, 0, 7); g.fill(); g.fillStyle = '#58a8ff'; g.beginPath(); g.arc(256, 120, 11, 0, 7); g.fill(); return c; })()), roughness: 0.8 }), -0.8, 1.6, -5.68, DESK, { cast: false }); chart.rotation.z = 0.04;
  // desk lamp
  const L = group(3.2, 0, -2.0, DESK); add(cyl(0.22, 0.26, 0.06, 18), VM.steelD, 0, 0.03, 0, L); add(cyl(0.025, 0.025, 1.3, 8), VM.steelD, 0.05, 0.68, 0.15, L).rotation.x = 0.25; const sh = add(new THREE.ConeGeometry(0.3, 0.38, 18, 1, true), toon({ color: '#1f5a4a', side: THREE.DoubleSide }), -0.1, 1.34, 0.55, L); sh.rotation.x = 0.7; add(new THREE.SphereGeometry(0.08, 10, 8), glowM('#ffe0a8', 3.0), -0.1, 1.26, 0.6, L);
  // books + mug
  const BK = toon({ map: tx(booksT(9), 1, 1), roughness: 0.6 }); wb(-4.2, -2.9, 0, 0.5, -2.6, -2.1, BK, DESK); add(cyl(0.16, 0.14, 0.32, 20), toon({ color: '#2f6ab8', roughness: 0.2, envK: 1.4 }), -2.6, 0.16, -1.6, DESK);
  // brass orrery at (0, 0, -1.2)
  const O = group(0, 0, -1.2, DESK); MK.DK.orr = O; const BR = VM.gold; add(cyl(0.5, 0.6, 0.08, 32), VM.wood, 0, 0.04, 0, O); add(cyl(0.035, 0.05, 0.9, 12), BR, 0, 0.5, 0, O);
  const sunB = add(new THREE.SphereGeometry(0.16, 32, 16), glowM('#ffd27a', 1.5), 0, 0.98, 0, O, { cast: false }); add(new THREE.SphereGeometry(0.24, 32, 16), fresnel('#ffb050', 0.7, 1.8), 0, 0.98, 0, O, { cast: false }).material.side = THREE.FrontSide;
  const arm = (R, y, rp, mat, name, ring = true) => { const A = group(0, y, 0, O); add(new THREE.BoxGeometry(R, 0.018, 0.018), BR, R / 2, 0, 0, A); add(cyl(0.012, 0.012, 0.18, 8), BR, R, 0.09, 0, A); const sp = group(R, 0.18 + rp, 0, A); add(new THREE.SphereGeometry(rp, 32, 16), mat, 0, 0, 0, sp);
    if (ring) { const t = add(new THREE.TorusGeometry(R, 0.006, 6, 120), new THREE.MeshBasicMaterial({ color: new THREE.Color('#d8a838').multiplyScalar(1.2), transparent: true, opacity: 0.5 }), 0, 0.18 + rp, 0, O, { cast: false }); t.rotation.x = Math.PI / 2; t.position.y = y + 0.18 + rp; t.userData.ndSkip = true; }
    MK.DK[name] = { A, sp }; return sp; };
  arm(0.42, 0.9, 0.05, toon({ map: clampTex(rockyT('#9a948c', 3)), roughness: 0.7 }), 'mer'); const vsp = arm(0.72, 0.86, 0.1, toon({ map: VCLM.map, roughness: 0.4, envK: 1.3 }), 'ven'); arm(1.05, 0.82, 0.105, toon({ map: clampTex(S6.worldMap(1024, 512)), roughness: 0.4, envK: 1.3 }), 'ear'); arm(1.38, 0.78, 0.07, toon({ map: clampTex(rockyT('#c2582e', 5)), roughness: 0.7 }), 'mar');
  // spin arrows on the orrery balls (green = normal, red = Venus)
  const sArrow = (sp, R, col, dir) => { const G = group(0, 0, 0, sp); add(new THREE.TorusGeometry(R, R * 0.07, 8, 48, Math.PI * 1.5), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.6 }), 0, 0, 0, G, { cast: false }).rotation.x = Math.PI / 2; const cn = add(new THREE.ConeGeometry(R * 0.2, R * 0.45, 12), toon({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.6 }), 0, 0, R, G, { cast: false }); cn.rotation.set(0, 0, dir > 0 ? Math.PI / 2 : -Math.PI / 2); G.visible = false; return G; };
  MK.DK.arV = sArrow(vsp, 0.17, '#e2363b', -1); MK.DK.arE = sArrow(MK.DK.ear.sp, 0.18, '#2fae4a', 1); MK.DK.arM = sArrow(MK.DK.mar.sp, 0.12, '#2fae4a', 1); MK.DK.arR = sArrow(MK.DK.mer.sp, 0.09, '#2fae4a', 1);
  col(-0.6, 0.6, 0, 1.2, -1.8, -0.6, 20000); }
MK.INSET_H = 0.64; MK.INSET = { race: [-1.0, 0.012, 0.75], sun: [1.0, 0.012, 0.55], v4: [-0.3, 0.012, 1.0] };
for (const k of Object.keys(MK.INSET)) { const im = await loadImg(`tex/in_${k}.jpg`); const [x, y, z] = MK.INSET[k]; wb(x - 0.2, x + 0.2, 0.004, y - 0.002, z - 0.34, z + 0.34, toon({ color: '#fbf8f0' }), DESK); const m = add(new THREE.PlaneGeometry(0.36, 0.64), toon({ map: imTex(im), roughness: 0.95, envK: 0.3 }), x, y, z, DESK, { cast: false }); m.rotation.x = -Math.PI / 2; }

// 3D text infographics
text3d('venus', 'VENUS', { size: 4.2, face: '#ffe0a0', side: '#5a2a10', glow: 0.6 }, SPACE); text3d('earth', 'EARTH', { size: 4.2, face: '#bfe4ff', side: '#10305a', glow: 0.6 }, SPACE);
text3d('slow', 'SLOWEST SPIN', { size: 5, face: '#ffffff', side: '#5a1a1a', glow: 0.6 }, SPACE); text3d('acid', 'SULFURIC ACID CLOUDS', { size: 2.2, face: '#fff2b0', side: '#5a3a10', glow: 0.7 }, SPACE); text3d('hot', '465°C', { size: 1.6, face: '#ffd040', side: '#5a1a08', glow: 0.8 }, SURF);
text3d('why', '?', { size: 0.6, face: '#ffd84a', side: '#3a2a10', glow: 0.8 }, DESK); text3d('four', '4 DAYS', { size: 4.0, face: '#ffffff', side: '#1a3a5a', glow: 0.6 }, SPACE);
flushInst(SURF);
