// =====================================================================================
// ---------- world ----------  "Your Glass of Water Is Older Than the Sun"
// SET.kit  (0,0,0)       sunny kitchen: island + hero glass, window with garden and the Sun, family
// SET.neb  (-6000,0,0)   bright nebula (the cloud before the Sun): astronaut rock, icy dust, hero dust grain, thermometer, icy chunk
// SET.sol  (6000,0,0)    the cloud collapses, the Sun ignites, the disk flattens, planets form; astronaut rock
// SET.ear  (12000,0,0)   young lava Earth, icy asteroids, impacts, oceans fill; astronaut moonlet
// SET.lab  (-12000,0,0)  bright lab: H2O model (heavy-water cutaway), balance scale, seawater tank, comparison tubes
// SET.mol  (-18000,0,0)  sea of water molecules, one golden heavy one
// SET.desk (18000,0,0)   corkboard with two pinned sketches (the one paper transition)
// SET.bch  (24000,0,0)   sunny beach: family + scientist, half the sea glows gold
// =====================================================================================
const KX = 0, NX = -6000, SX = 6000, EX = 12000, LX = -12000, QX = -18000, DX = 18000, BX = 24000;
const fresnel = (col, k = 1.6, p = 3.0, side = THREE.BackSide) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(col) }, uK: { value: k } },
  vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 uC; uniform float uK; varying vec3 vN; varying vec3 vV; void main(){ float k = pow(1. - abs(dot(vN, vV)), ${p.toFixed(1)}); gl_FragColor = vec4(uC*k*uK, 1.); }` });
const signT = (lines, bg = '#1f6ab8', fg = '#ffffff', W = 1024, H = 256) => { const [c, g] = cvs(W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach(([t, y, s, font = 'Anton']) => { let k = s; g.font = `900 ${k}px ${font}`; while (g.measureText(t).width > W - 60 && k > 12) { k -= 4; g.font = `900 ${k}px ${font}`; } g.fillText(t, W / 2, y); }); return c; };
const crackNet = (g, W, H, r, n, col, lw, seg = 7) => { g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < n; i++) { let x = r() * W, y = r() * H, a = r() * 6.28; g.lineWidth = lw * (0.5 + r()); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < seg; k++) { a += (r() - 0.5) * 1.2; const L = 20 + r() * 60; x += Math.cos(a) * L; y += Math.sin(a) * L; g.lineTo(x, y); } g.stroke(); } };
const ss = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const basic = (map, o = {}) => { const m = new THREE.MeshBasicMaterial({ map, fog: false, ...o }); return m; };
const nd = (m) => { m.userData.ndSkip = true; return m; };
// ---------------- painters ----------------
const radial = (g, x, y, R, rgb, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); };
const nebSkyT = (seed = 3, base = ['#0e0a2e', '#1a1048'], pal = ['255,80,170', '140,90,255', '40,210,220', '255,150,80', '90,140,255']) => { const W = 2048, H = 1024, [c, g] = cvs(W, H), r = P.rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, base[0]); gr.addColorStop(0.5, base[1]); gr.addColorStop(1, base[0]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = r() * W, y = H * (0.2 + 0.6 * r()), R = 120 + r() * 380; radial(g, x, y, R, pick(r, pal), 0.12 + r() * 0.16); if (x < R) radial(g, x + W, y, R, pal[0], 0); }
  for (let i = 0; i < 260; i++) { const x = r() * W, y = H * (0.15 + 0.7 * r()), R = 30 + r() * 110; radial(g, x, y, R, pick(r, pal), 0.08 + r() * 0.12); }
  for (let i = 0; i < 90; i++) { const x = r() * W, y = H * (0.25 + 0.5 * r()), R = 40 + r() * 140; radial(g, x, y, R, '10,6,30', 0.35); }
  for (let i = 0; i < 5200; i++) { const a = r(); g.fillStyle = `rgba(255,255,255,${0.25 + a * 0.7})`; g.fillRect(r() * W, r() * H, a > 0.97 ? 3 : a > 0.8 ? 2 : 1, a > 0.97 ? 3 : a > 0.8 ? 2 : 1); }
  for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H; radial(g, x, y, 10 + r() * 10, '220,235,255', 0.8); } return c; };
const puffT = (seed, rgb, rgb2) => { const W = 512, [c, g] = cvs(W, W), r = P.rng(seed); g.clearRect(0, 0, W, W);
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = r() * 150, R = 60 + r() * 110; radial(g, W / 2 + Math.cos(a) * d, W / 2 + Math.sin(a) * d * 0.7, R, r() < 0.3 ? rgb2 : rgb, 0.14 + r() * 0.12); }
  for (let i = 0; i < 18; i++) { const a = r() * 6.28, d = r() * 120; radial(g, W / 2 + Math.cos(a) * d, W / 2 + Math.sin(a) * d * 0.7, 30 + r() * 50, '255,255,255', 0.06 + r() * 0.06); }
  const m = g.getImageData(0, 0, W, W); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const d = Math.hypot(x - W / 2, y - W / 2) / (W / 2), k = Math.max(0, 1 - Math.pow(d, 2.2)); m.data[(y * W + x) * 4 + 3] *= k; } g.putImageData(m, 0, 0); return c; };
const rockyT = (base, seed) => { const W = 1024, H = 512, [c, g] = cvs(W, H), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, H); blotches(g, W, H, r, 80, '0,0,0', 0.25); blotches(g, W, H, r, 50, '255,255,255', 0.14);
  for (let i = 0; i < 200; i++) { const x = r() * W, y = r() * H, R = 3 + r() * 16; g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x - 1, y - 1, R, 3.6, 5.8); g.stroke(); } noiseOver(g, W, H, r, 20000, 0.08); return c; };
const wrap3 = (g, W, fg) => { for (const dx of [-W, 0, W]) { g.save(); g.translate(dx, 0); fg(g); g.restore(); } };
const lavaPair = (seed = 3) => { const W = 2048, H = 1024, out = [];
  for (const glow of [false, true]) { const [c, g] = cvs(W, H); g.fillStyle = glow ? '#000' : '#2e1c18'; g.fillRect(0, 0, W, H);
    wrap3(g, W, (g) => { const rb = P.rng(seed + 50), r = P.rng(seed); if (!glow) { blotches(g, W, H, rb, 140, '14,8,6', 0.45); blotches(g, W, H, rb, 90, '92,58,44', 0.3); }
      for (let i = 0; i < 26; i++) { const x = r() * W, y = H * (0.12 + 0.76 * r()), rad = 60 + r() * 170; radial(g, x, y, rad * 1.5, '255,70,10', glow ? 0.55 : 0.5); radial(g, x, y, rad, '255,130,30', glow ? 0.95 : 0.85); radial(g, x, y, rad * 0.45, '255,220,110', glow ? 0.9 : 0.8); }
      crackNet(g, W, H, r, 55, glow ? 'rgba(255,120,30,.95)' : 'rgba(255,110,30,.9)', 6, 8); crackNet(g, W, H, r, 30, glow ? 'rgba(255,210,100,.9)' : 'rgba(255,200,90,.8)', 3, 6); });
    if (!glow) noiseOver(g, W, H, P.rng(seed + 9), 50000, 0.08); out.push(c); } return out; };
const lavaT = (seed = 3) => lavaPair(seed)[0]; const lavaGlowT = (seed = 3) => lavaPair(seed)[1];
const oceanT = (seed = 5) => { const W = 2048, H = 1024, [c, g] = cvs(W, H); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0c3c8c'); gr.addColorStop(0.5, '#0a5ab4'); gr.addColorStop(1, '#0c3c8c'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  wrap3(g, W, (g) => { const r = P.rng(seed); blotches(g, W, H, r, 120, '20,60,140', 0.35); blotches(g, W, H, r, 80, '60,170,220', 0.3);
  for (let i = 0; i < 16; i++) { const cx = r() * W, cy = H * (0.2 + 0.6 * r()), n = 5 + (r() * 9 | 0), B = []; for (let k = 0; k < n; k++) B.push([cx + (r() - 0.5) * 140, cy + (r() - 0.5) * 70, 8 + r() * 26]);
    for (const [x, y, R] of B) radial(g, x, y, R * 2.2, '70,200,230', 0.5); g.fillStyle = '#8a6a44'; for (const [x, y, R] of B) { g.beginPath(); g.ellipse(x, y, R, R * 0.7, 0, 0, 7); g.fill(); } g.fillStyle = '#4a8a3a'; for (const [x, y, R] of B) { g.beginPath(); g.ellipse(x - R * 0.15, y - R * 0.1, R * 0.6, R * 0.42, 0, 0, 7); g.fill(); } }
  for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.12})`; g.fillRect(r() * W, r() * H, 3 + r() * 30, 2); } }); return c; };
const spiralT = () => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(9); g.clearRect(0, 0, W, W); const cx = W / 2;
  for (let i = 0; i < 2600; i++) { const arm = i % 3, t = r(), a = arm * 2.09 + t * 7 + (r() - 0.5) * 0.5, d = 30 + t * 450; const x = cx + Math.cos(a) * d, y = cx + Math.sin(a) * d; radial(g, x, y, 14 + r() * 30, t < 0.25 ? '255,200,120' : t < 0.6 ? '255,120,170' : '150,120,255', 0.1 + r() * 0.08); }
  radial(g, cx, cx, 200, '255,220,150', 0.5); return c; };
const waterTopT = (stars = false) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(stars ? 7 : 3); const gr = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2);
  if (!stars) { gr.addColorStop(0, '#9ae0ff'); gr.addColorStop(0.7, '#5ab8f0'); gr.addColorStop(1, '#2f8ad8'); } else { gr.addColorStop(0, '#3a2a8a'); gr.addColorStop(0.6, '#1a1050'); gr.addColorStop(1, '#0a0828'); }
  g.fillStyle = gr; g.fillRect(0, 0, W, W);
  if (stars) { for (let i = 0; i < 30; i++) radial(g, r() * W, r() * W, 80 + r() * 200, pick(r, ['255,90,170', '120,100,255', '60,220,230']), 0.25); for (let i = 0; i < 900; i++) { const a = r(); g.fillStyle = `rgba(255,255,255,${0.4 + a * 0.6})`; g.fillRect(r() * W, r() * W, a > 0.9 ? 4 : 2, a > 0.9 ? 4 : 2); } }
  else { for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(255,255,255,${0.15 + r() * 0.25})`; g.lineWidth = 2 + r() * 4; g.beginPath(); const x = r() * W, y = r() * W; g.ellipse(x, y, 20 + r() * 80, 6 + r() * 14, r() * 3, 0, 3); g.stroke(); } }
  for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * W, L = 8 + r() * 10; radial(g, x, y, L * 2.2, '180,200,255', 0.35); radial(g, x, y, L * 0.7, '255,255,255', 0.95); } return c; };
const gardenT = () => { const W = 2048, H = 1024, [c, g] = cvs(W, H), r = P.rng(11); const gr = g.createLinearGradient(0, 0, 0, H * 0.62); gr.addColorStop(0, '#3a8ae8'); gr.addColorStop(1, '#bfe6ff'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const x = r() * W, y = H * (0.08 + r() * 0.3); for (let k = 0; k < 6; k++) radial(g, x + (r() - 0.5) * 160, y + (r() - 0.5) * 30, 50 + r() * 60, '255,255,255', 0.35); }
  g.fillStyle = '#7ac85a'; g.beginPath(); g.moveTo(0, H * 0.62); for (let x = 0; x <= W; x += 32) g.lineTo(x, H * 0.6 - 40 * Math.sin(x / 300) - 20 * Math.sin(x / 90)); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  g.fillStyle = '#5aae4a'; g.beginPath(); g.moveTo(0, H * 0.7); for (let x = 0; x <= W; x += 32) g.lineTo(x, H * 0.68 - 30 * Math.sin(x / 220 + 1)); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  for (let i = 0; i < 16; i++) { const x = r() * W, y = H * (0.6 + r() * 0.06), s = 50 + r() * 60; g.fillStyle = '#6a4a2a'; g.fillRect(x - 6, y, 12, s * 0.9); for (let k = 0; k < 5; k++) { g.fillStyle = pick(r, ['#3f9a3a', '#4fae42', '#2f8a3a']); g.beginPath(); g.arc(x + (r() - 0.5) * s * 0.8, y - (r()) * s * 0.6, s * 0.45, 0, 7); g.fill(); } }
  g.fillStyle = '#f4f0e6'; for (let x = 0; x < W; x += 40) g.fillRect(x, H * 0.8, 14, 90); g.fillRect(0, H * 0.82, W, 10); g.fillRect(0, H * 0.87, W, 10);
  for (let i = 0; i < 300; i++) { g.fillStyle = pick(r, ['#ff6a8a', '#ffd84a', '#ffffff', '#ff9a3a']); g.beginPath(); g.arc(r() * W, H * (0.9 + r() * 0.1), 4 + r() * 5, 0, 7); g.fill(); } return c; };
const cabT = (base = '#5ab8a8') => { const W = 512, [c, g] = cvs(W, W), r = P.rng(13); g.fillStyle = base; g.fillRect(0, 0, W, W); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 6; for (const x of [0, 256]) { g.strokeRect(x + 14, 14, 228, W - 28); g.strokeStyle = 'rgba(255,255,255,.25)'; g.strokeRect(x + 34, 34, 188, W - 68); g.strokeStyle = 'rgba(0,0,0,.18)'; }
  g.fillStyle = '#e8ecf0'; g.fillRect(226, 60, 10, 90); g.fillRect(276, 60, 10, 90); noiseOver(g, W, W, r, 6000, 0.05); return c; };
const labViewT = () => { const W = 2048, H = 1024, [c, g] = cvs(W, H), r = P.rng(17); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#4a9ae8'); gr.addColorStop(0.7, '#d8f0ff'); gr.addColorStop(1, '#e8f6ff'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) { const x = r() * W, y = H * (0.1 + r() * 0.3); for (let k = 0; k < 5; k++) radial(g, x + (r() - 0.5) * 160, y, 50 + r() * 50, '255,255,255', 0.4); }
  for (let i = 0; i < 40; i++) { const x = r() * W, w = 50 + r() * 110, h = 120 + r() * 380; g.fillStyle = pick(r, ['#9ab8d8', '#b8cce0', '#8aa8c8', '#c8d8e8']); g.fillRect(x, H * 0.85 - h, w, h + 200); g.fillStyle = 'rgba(255,255,255,.5)'; for (let y = H * 0.85 - h + 12; y < H * 0.85; y += 22) for (let xx = x + 8; xx < x + w - 10; xx += 18) g.fillRect(xx, y, 8, 10); }
  g.fillStyle = '#6ab85a'; g.fillRect(0, H * 0.86, W, H * 0.14); return c; };
const sandT = (seed = 21, base = '#f2d8a8') => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, W); blotches(g, W, W, r, 80, '220,180,120', 0.3); blotches(g, W, W, r, 50, '255,245,220', 0.3);
  for (let i = 0; i < 60000; i++) { g.fillStyle = pick(r, ['rgba(180,140,90,.5)', 'rgba(255,255,255,.6)', 'rgba(140,110,80,.4)']); g.fillRect(r() * W, r() * W, 2, 2); }
  for (let i = 0; i < 70; i++) { g.strokeStyle = 'rgba(200,160,110,.35)'; g.lineWidth = 3; g.beginPath(); const y = r() * W; g.moveTo(0, y); for (let x = 0; x < W; x += 40) g.lineTo(x, y + 8 * Math.sin(x / 60 + i)); g.stroke(); } return c; };
const seaT = (seed = 23) => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(seed); const gr = g.createLinearGradient(0, 0, 0, W); gr.addColorStop(0, '#1aa8c8'); gr.addColorStop(1, '#1590b8'); g.fillStyle = gr; g.fillRect(0, 0, W, W); blotches(g, W, W, r, 60, '40,200,210', 0.3); blotches(g, W, W, r, 40, '10,90,150', 0.25);
  for (let i = 0; i < 700; i++) { g.strokeStyle = `rgba(255,255,255,${0.12 + r() * 0.3})`; g.lineWidth = 2 + r() * 3; const x = r() * W, y = r() * W, L = 20 + r() * 70; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 5, x + L, y); g.stroke(); } return c; };
const corkT = () => { const W = 1024, [c, g] = cvs(W, W), r = P.rng(29); g.fillStyle = '#c89a62'; g.fillRect(0, 0, W, W); for (let i = 0; i < 40000; i++) { g.fillStyle = pick(r, ['rgba(120,80,40,.5)', 'rgba(230,190,140,.5)', 'rgba(90,60,30,.4)']); g.fillRect(r() * W, r() * W, 2 + r() * 3, 2 + r() * 3); } return c; };
const noteCardT = (title, sub, bg, fg, draw) => { const W = 512, H = 384, [c, g] = cvs(W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.textAlign = 'center'; g.font = '900 64px Anton'; g.fillText(title, W / 2, 90); g.font = 'italic 700 40px Cardo, Georgia, serif'; g.fillText(sub, W / 2, 330); if (draw) draw(g, W, H); return c; };
const thermoT = () => { const W = 256, H = 1024, [c, g] = cvs(W, H); g.fillStyle = '#f6f8fa'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a3a5a'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '900 44px Anton';
  const lab = [['+20', 0.08], ['0', 0.2], ['-100', 0.45], ['-200', 0.7], ['-260', 0.86]]; for (const [t, y] of lab) { g.fillRect(10, y * H - 3, 60, 6); g.fillText(t + '°', 84, y * H); }
  for (let i = 0; i < 40; i++) g.fillRect(10, 40 + i * 24, i % 5 ? 26 : 44, 3); g.fillStyle = '#e2363b'; g.font = '900 56px Anton'; g.fillText('°C', 90, 0.96 * H); return c; };
// ---------------- materials ----------------
const WM = {
  floor: tiled(S5.plankFloor(3, '#c8945a'), 5, 4, 0.06, '#ffffff', { roughness: 0.2, envK: 1.6 }),
  wall: tiled(S5.wallPaint(19, '#9cc8de', '#90bed6'), 3, 2, 0.02, '#ffffff', { roughness: 0.6, envK: 1.1 }),
  tile: tiled(S5.subway('#f8f8f4', '#c8c4ba'), 6, 1, 0.05, '#ffffff', { roughness: 0.1, envK: 1.7 }),
  marble: tiled(S5.marble(10, '#3e4b58', '#9aa8b6'), 2, 1, 0.02, '#ffffff', { roughness: 0.08, envK: 1.6 }),
  cab: tiled(cabT(), 2, 1, 0.03, '#ffffff', { roughness: 0.28, envK: 1.4 }), cabU: tiled(cabT('#f4f0e6'), 3, 1, 0.03, '#ffffff', { roughness: 0.3, envK: 1.3 }),
  wood: tiled(S5.woodGrain(14, '#b07a48'), 1, 1, 0.05, '#ffffff', { roughness: 0.25, envK: 1.3 }),
  steel: shiny({ color: '#d8dee4', roughness: 0.14 }), steelD: shiny({ color: '#6a7078', roughness: 0.25 }), white: toon({ color: '#fbfbf8', roughness: 0.3, envK: 1.2 }),
  glass: new THREE.MeshStandardMaterial({ color: '#eaf8ff', roughness: 0.02, metalness: 0.15, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }),
  water: new THREE.MeshStandardMaterial({ color: '#1e8ee8', roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.78, depthWrite: false, emissive: new THREE.Color('#0a50a0'), emissiveIntensity: 0.35 }),
  leaf: toon({ color: '#4aae4a', roughness: 0.4, envK: 1.1 }), leafD: toon({ color: '#2f8a3a', roughness: 0.4 }), pot: toon({ color: '#e07a4a', roughness: 0.35 }),
  orange: toon({ color: '#ff9a2a', roughness: 0.3, envK: 1.2 }), apple: toon({ color: '#e2363b', roughness: 0.2, envK: 1.4 }), lemon: toon({ color: '#ffe04a', roughness: 0.3 }),
  rock: tiled(rockyT('#7a6a8a', 5), 2, 1, 0.15, '#ffffff', { roughness: 0.55, envK: 1.0 }), rockB: tiled(rockyT('#8a7a6a', 9), 2, 1, 0.15, '#ffffff', { roughness: 0.6, envK: 1.0 }),
  ice: tiled(S6.ice(4), 2, 1, 0.05, '#ffffff', { roughness: 0.06, metalness: 0.1, envK: 2.2, transparent: true, opacity: 0.88, emissive: new THREE.Color('#5ab0ff'), emissiveIntensity: 0.18 }),
  iceS: toon({ color: '#d8f0ff', roughness: 0.05, metalness: 0.1, envK: 2.4, emissive: new THREE.Color('#6ac0ff'), emissiveIntensity: 0.35 }),
  gold: shiny({ color: '#ffc830', roughness: 0.15, metalness: 0.85, emissive: new THREE.Color('#ffa010'), emissiveIntensity: 0.55 }),
  O: toon({ color: '#e8333a', roughness: 0.12, envK: 1.6 }), H: toon({ color: '#f6f8fa', roughness: 0.12, envK: 1.6 }),
};
const sphere = (r, a = 32, b = 16) => new THREE.SphereGeometry(r, a, b);
const noisy = (geo, amp, fr, seed, keepTop = null) => { const p = geo.attributes.position, r = P.rng(seed), ph = [r() * 9, r() * 9, r() * 9]; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (keepTop !== null && y > keepTop) continue;
  const n = Math.sin(x * fr + ph[0]) * Math.cos(z * fr * 1.1 + ph[1]) + 0.5 * Math.sin((x + y) * fr * 2.3 + ph[2]) + 0.25 * Math.cos((z - y) * fr * 4.1); const l = Math.hypot(x, y, z) || 1; const k = 1 + amp * n / l; p.setXYZ(i, x * k, keepTop !== null ? y : y * k, z * k); } geo.computeVertexNormals(); return geo; };
// a floating rock with a flat walkable top at y = 0
const perch = (R, H, seed, mat, parent, x, y, z) => { const g = new THREE.CylinderGeometry(R, R * 0.35, H, 36, 6); g.translate(0, -H / 2, 0); noisy(g, R * 0.12, 0.9, seed, -0.02); const m = add(g, mat, x, y, z, parent); const r = P.rng(seed);
  for (let i = 0; i < 7; i++) { const a = r() * 6.28, d = R * (0.6 + r() * 0.3); add(new THREE.DodecahedronGeometry(0.2 + r() * 0.3, 0), mat, x + Math.cos(a) * d, y + 0.05, z + Math.sin(a) * d, parent); } return m; };
// starfield as points
const starPts = (parent, n, R0, R1, seed, size = 2.0) => { const g = new THREE.BufferGeometry(), sp = new Float32Array(n * 3), cl = new Float32Array(n * 3), r = P.rng(seed); for (let i = 0; i < n; i++) { const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(R0 + r() * (R1 - R0)); sp.set([v.x, v.y, v.z], i * 3); const w = 0.7 + r() * 0.3; cl.set(r() < 0.2 ? [w, w * 0.85, 0.7] : r() < 0.4 ? [0.7, 0.8, w] : [w, w, w], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(sp, 3)); g.setAttribute('color', new THREE.BufferAttribute(cl, 3)); const st = new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, fog: false })); st.userData.ndSkip = true; st.frustumCulled = false; parent.add(st); return st; };
const skySphere = (parent, canvas, R = 2600) => { const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; const m = add(sphere(R, 64, 32), basic(t, { side: THREE.BackSide, depthWrite: false }), 0, 0, 0, parent, { cast: false }); m.userData.ndSkip = true; m.receiveShadow = false; m.renderOrder = -5; return m; };
const sprite = (canvas, op = 1, add_ = false) => { const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; return nd(basic(t, { transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, blending: add_ ? THREE.AdditiveBlending : THREE.NormalBlending })); };
const glowSpr = (() => { const W = 256, [c, g] = cvs(W, W); radial(g, W / 2, W / 2, W / 2, '255,255,255', 1); return c; })();
MK.BILL = []; // camera-facing billboards (worldState turns them)
const bill = (mat, s, x, y, z, parent) => { const m = add(new THREE.PlaneGeometry(1, 1), mat, x, y, z, parent, { cast: false }); m.scale.set(s, s, 1); m.receiveShadow = false; m.userData.ndSkip = true; MK.BILL.push(m); return m; };
// molecule geometry (O + 2 H), vertex coloured; gold = heavy
const molGeo = (det = 1, gold = false) => { const parts = [], cols = []; const ang = 104.5 / 2 * Math.PI / 180; const pieces = [[0, 0, 0, 0.5, gold ? [1, 0.7, 0.1] : [0.85, 0.08, 0.12]], [Math.sin(ang) * 0.62, Math.cos(ang) * 0.62, 0, 0.32, gold ? [1, 0.92, 0.55] : [0.97, 0.97, 0.98]], [-Math.sin(ang) * 0.62, Math.cos(ang) * 0.62, 0, 0.32, gold ? [1, 0.92, 0.55] : [0.97, 0.97, 0.98]]];
  for (const [x, y, z, r, c] of pieces) { const g = new THREE.IcosahedronGeometry(r, det); g.translate(x, y - 0.2, z); parts.push(g); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); cols.push(a); }
  let n = 0; for (const g of parts) n += g.attributes.position.count; const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col_ = new Float32Array(n * 3); let o = 0; parts.forEach((g, i) => { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col_.set(cols[i], o * 3); o += g.attributes.position.count; });
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('color', new THREE.BufferAttribute(col_, 3)); return m; };
const molM = toon({ vertexColors: true, roughness: 0.14, envK: 1.3 }), molGoldM = toon({ vertexColors: true, roughness: 0.12, metalness: 0.5, envK: 1.8, emissive: new THREE.Color('#ffb020'), emissiveIntensity: 0.6 });
// =====================================================================================
// KITCHEN
// =====================================================================================
const KIT = group(KX, 0, 0); SET.kit = KIT; MK.K = {};
{ wb(-7, 7, -0.1, 0, -4.4, 8, WM.floor, KIT);
  const WL = WM.wall; wb(-7, -1.7, 0, 4.2, -4.4, -4.2, WL, KIT); wb(1.7, 7, 0, 4.2, -4.4, -4.2, WL, KIT); wb(-1.7, 1.7, 0, 1.25, -4.4, -4.2, WL, KIT); wb(-1.7, 1.7, 3.0, 4.2, -4.4, -4.2, WL, KIT);
  wb(-7.2, -7, 0, 4.2, -4.4, 8, WL, KIT); wb(7, 7.2, 0, 4.2, -4.4, 8, WL, KIT); wb(-7.2, 7.2, 4.2, 4.3, -4.4, 8, WM.white, KIT); wb(-7, 7, 3.9, 4.2, -4.2, -4.0, WM.white, KIT);
  // window frame + sill + mullions
  for (const [x0, x1, y0, y1] of [[-1.8, -1.6, 1.2, 3.1], [1.6, 1.8, 1.2, 3.1], [-1.8, 1.8, 2.95, 3.1], [-0.04, 0.04, 1.25, 3.0], [-1.7, 1.7, 2.1, 2.16]]) wb(x0, x1, y0, y1, -4.42, -4.18, WM.white, KIT);
  wb(-1.9, 1.9, 1.2, 1.27, -4.45, -3.95, WM.white, KIT);
  // back counter, sink, faucet, tiles, upper cabinets
  wb(-7, 7, 0.1, 0.88, -4.2, -3.5, WM.cab, KIT); wb(-7, 7, 0, 0.1, -4.2, -3.6, WM.steelD, KIT); wb(-7, 7, 0.88, 0.95, -4.2, -3.42, WM.marble, KIT);
  wb(-7, -1.7, 0.95, 1.75, -4.2, -4.18, WM.tile, KIT); wb(1.7, 7, 0.95, 1.75, -4.2, -4.18, WM.tile, KIT);
  wb(-0.7, 0.7, 0.951, 0.955, -4.05, -3.6, WM.steel, KIT); const FC = group(0, 0.95, -4.05, KIT); add(cyl(0.035, 0.04, 0.5, 14), WM.steel, 0, 0.25, 0, FC); add(new THREE.TorusGeometry(0.18, 0.03, 10, 24, Math.PI), WM.steel, 0, 0.5, 0.18, FC).rotation.y = Math.PI / 2;
  wb(-7, -2.2, 1.85, 2.95, -4.2, -3.75, WM.cabU, KIT); wb(2.2, 7, 1.85, 2.95, -4.2, -3.75, WM.cabU, KIT);
  // fridge, kettle, plants on the sill, shelf with jars, clock
  wb(4.6, 6.4, 0, 2.5, -4.2, -3.3, WM.steel, KIT); wb(4.68, 4.74, 1.1, 2.0, -3.3, -3.24, WM.steelD, KIT); wb(4.68, 4.74, 0.3, 0.9, -3.3, -3.24, WM.steelD, KIT); wb(4.6, 6.4, 1.04, 1.06, -3.31, -3.29, WM.steelD, KIT);
  const KT = group(-3.2, 0.95, -3.85, KIT); add(new THREE.SphereGeometry(0.2, 24, 16), toon({ color: '#e2363b', roughness: 0.12, envK: 1.8 }), 0, 0.18, 0, KT).scale.set(1, 1.1, 1); add(cyl(0.14, 0.16, 0.05, 20), WM.steelD, 0, 0.02, 0, KT);
  for (const x of [-1.25, -0.6, 0.7, 1.3]) { const Pp = group(x, 1.27, -4.2, KIT); add(cyl(0.11, 0.08, 0.2, 16), WM.pot, 0, 0.1, 0, Pp); const r = P.rng(Math.round(x * 100 + 9)); for (let k = 0; k < 6; k++) add(new THREE.SphereGeometry(0.08 + r() * 0.06, 12, 8), k % 2 ? WM.leaf : WM.leafD, (r() - 0.5) * 0.18, 0.28 + r() * 0.2, (r() - 0.5) * 0.12, Pp); }
  wb(-7, -6.7, 2.0, 2.05, -2.5, 1.5, WM.wood, KIT); const jr = P.rng(31); for (let i = 0; i < 6; i++) { const z = -2.2 + i * 0.6; add(cyl(0.1, 0.1, 0.24 + jr() * 0.1, 16), new THREE.MeshStandardMaterial({ color: pick(jr, ['#ffd8a0', '#d8f0ff', '#ffe0e8']), roughness: 0.05, transparent: true, opacity: 0.7 }), -6.85, 2.17, z, KIT); }
  const CL = group(-6.98, 3.1, 0.5, KIT); const cf = add(new THREE.CircleGeometry(0.32, 32), toon({ map: clampTex(signT([['12', 40, 50], ['3     9', 128, 46], ['6', 216, 50]], '#ffffff', '#2a3a5a', 256, 256)), roughness: 0.4 }), 0.02, 0, 0, CL, { cast: false }); cf.rotation.y = Math.PI / 2;
  add(new THREE.TorusGeometry(0.33, 0.03, 10, 32), WM.steelD, 0.02, 0, 0, CL).rotation.y = Math.PI / 2;
  // island + hero glass + fruit bowl
  wb(-1.6, 1.6, 0.06, 0.88, -0.55, 0.55, WM.cab, KIT); wb(-1.6, 1.6, 0, 0.06, -0.5, 0.5, WM.steelD, KIT); wb(-1.72, 1.72, 0.88, 0.95, -0.67, 0.67, WM.marble, KIT); col(-1.72, 1.72, 0, 0.95, -0.67, 0.67);
  const GL = group(0.35, 0.95, 0.1, KIT); MK.K.glass = GL; MK.K.glassP = [0.35, 0.95, 0.1];
  add(new THREE.CylinderGeometry(0.115, 0.1, 0.32, 48, 1, true), WM.glass, 0, 0.16, 0, GL, { cast: false }); add(cyl(0.1, 0.1, 0.025, 40), WM.glass, 0, 0.0125, 0, GL, { cast: false }); add(new THREE.TorusGeometry(0.115, 0.004, 8, 64), shiny({ color: '#ffffff', roughness: 0.05, envK: 2.5 }), 0, 0.32, 0, GL, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.106, 0.095, 0.225, 48), WM.water, 0, 0.025 + 0.1125, 0, GL, { cast: false });
  const wt = add(new THREE.CircleGeometry(0.106, 64), toon({ map: clampTex(waterTopT(false)), roughness: 0.02, metalness: 0.1, envK: 2.4, transparent: true, opacity: 0.92, emissive: new THREE.Color('#ffffff'), emissiveMap: clampTex(waterTopT(false)), emissiveIntensity: 0.25 }), 0, 0.251, 0, GL, { cast: false }); wt.rotation.x = -Math.PI / 2; MK.K.wt = wt;
  const ws = add(new THREE.CircleGeometry(0.106, 64), basic(clampTex(waterTopT(true)), { color: new THREE.Color(0.78, 0.78, 0.82), transparent: true, opacity: 0, depthWrite: false }), 0, 0.2515, 0, GL, { cast: false }); ws.rotation.x = -Math.PI / 2; ws.userData.ndSkip = true; MK.K.wStars = ws;
  const sunG = add(new THREE.CircleGeometry(0.003, 32), nd(basic(null, { color: new THREE.Color('#fff2b0').multiplyScalar(2.2), transparent: true, opacity: 0, depthWrite: false })), 0, 0.252, 0, GL, { cast: false }); sunG.rotation.x = -Math.PI / 2; MK.K.wSun = sunG;
  { const r = P.rng(77); const sp = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.006, 0), glowM('#e8f8ff', 2.4), 26); sp.castShadow = false; sp.frustumCulled = false; GL.add(sp); MK.K.spark = sp; MK.K.sparkV = Array.from({ length: 26 }, () => [(r() - 0.5) * 0.15, 0.04 + r() * 0.2, (r() - 0.5) * 0.15, r() * 6]); }
  const BW = group(-0.85, 0.95, -0.15, KIT); add(new THREE.SphereGeometry(0.26, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: '#2f8ad8', roughness: 0.15, envK: 1.6, side: THREE.DoubleSide }), 0, 0.24, 0, BW);
  const fr = P.rng(41); for (let i = 0; i < 6; i++) { const a = i * 1.05, d = i ? 0.13 : 0; add(new THREE.SphereGeometry(0.075, 18, 12), [WM.orange, WM.apple, WM.lemon][i % 3], Math.cos(a) * d, 0.14 + (i ? 0 : 0.06) + fr() * 0.02, Math.sin(a) * d, BW); }
  const CB = group(1.05, 0.95, -0.2, KIT, 0.3); wb(-0.25, 0.25, 0, 0.03, -0.17, 0.17, WM.wood, CB); add(new THREE.SphereGeometry(0.07, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), WM.lemon, 0.05, 0.03, 0, CB);
  // pendant lamps
  for (const x of [-0.85, 0.85]) { add(cyl(0.006, 0.006, 1.5, 6), WM.steelD, x, 3.45, 0, KIT); const sh = add(new THREE.ConeGeometry(0.22, 0.24, 24, 1, true), toon({ color: '#2f6a5a', roughness: 0.25, side: THREE.DoubleSide, envK: 1.3 }), x, 2.6, 0, KIT); add(new THREE.SphereGeometry(0.06, 12, 8), glowM('#fff2d0', 2.6), x, 2.5, 0, KIT, { cast: false }); }
  // window view: garden + the Sun
  const gv = add(new THREE.PlaneGeometry(48, 24), basic(clampTex(gardenT())), 0, 3.6, -17, KIT, { cast: false }); gv.userData.ndSkip = true; gv.receiveShadow = false;
  const sun = add(new THREE.CircleGeometry(0.75, 40), nd(basic(null, { color: new THREE.Color('#fff6c8').multiplyScalar(2.6) })), -2.3, 4.0, -16.8, KIT, { cast: false }); MK.K.sun = sun;
  const sh2 = add(new THREE.PlaneGeometry(5, 5), sprite(glowSpr, 0.65, true), -2.3, 4.0, -16.7, KIT, { cast: false }); sh2.material.color = new THREE.Color('#ffd890');
}
// =====================================================================================
// NEBULA: the cold cloud before the Sun
// =====================================================================================
const NEB = group(NX, 0, 0); SET.neb = NEB; MK.N = {};
{ skySphere(NEB, nebSkyT(3)); starPts(NEB, 3000, 1800, 2300, 5, 2.2);
  const PAL = [['255,110,190', '160,120,255'], ['120,130,255', '80,220,230'], ['70,210,220', '140,255,220'], ['255,160,110', '255,110,170'], ['180,110,255', '255,140,200']];
  const PM = PAL.map(([a, b], i) => sprite(puffT(11 + i, a, b), 0.85)); const r = P.rng(19);
  const path = [[0, 6, 60], [0, 2, 8], [-4, 4.5, -30], [-14, 4, -70], [30, 6, -130]];
  const dSeg = (p) => { let best = 1e9; for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1], ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ap = [p[0] - a[0], p[1] - a[1], p[2] - a[2]]; const t = Math.max(0, Math.min(1, (ab[0] * ap[0] + ab[1] * ap[1] + ab[2] * ap[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2))); best = Math.min(best, Math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t)); } return best; };
  for (let i = 0; i < 64; i++) { let p; do { p = [(r() - 0.5) * 700, (r() - 0.45) * 320, -60 - (r() - 0.5) * 760]; } while (dSeg(p) < 90); bill(PM[i % PM.length], 120 + r() * 220, p[0], p[1], p[2], NEB); }
  for (let i = 0; i < 26; i++) { let p; do { p = [(r() - 0.5) * 220, (r() - 0.4) * 110, -40 - (r() - 0.5) * 260]; } while (dSeg(p) < 40); bill(PM[(i + 2) % PM.length], 35 + r() * 50, p[0], p[1], p[2], NEB); }
  // icy dust (parallax)
  const N = 1700, D = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), toon({ color: '#d8ecff', roughness: 0.3, envK: 1.6, emissive: new THREE.Color('#6a8ad8'), emissiveIntensity: 0.25 }), N); D.castShadow = false; let n = 0; const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  for (let k = 0; k < N * 4 && n < N; k++) { const p = [(r() - 0.5) * 90, (r() - 0.4) * 50, 70 - r() * 230]; const dd = dSeg(p); if (dd < 4 || Math.hypot(p[0], p[1], p[2]) < 9 || Math.hypot(p[0] + 14, p[1] - 3, p[2] + 70) < 8) continue; const s = (0.04 + r() * r() * 0.4) * (dd < 10 ? 0.6 : 1);
    M4.compose(new THREE.Vector3(...p), Q.setFromEuler(E.set(r() * 6, r() * 6, r() * 6)), new THREE.Vector3(s, s * (0.6 + r() * 0.5), s)); D.setMatrixAt(n++, M4); } D.count = n; D.instanceMatrix.needsUpdate = true; NEB.add(D);
  // astronaut rock
  perch(5.2, 3.4, 23, WM.rock, NEB, 0, 0, 0); col(-4.5, 4.5, -3, 0, -4.5, 4.5, NX);
  // thermometer (cold shot)
  const TH = group(2.9, 0, -0.5, NEB); MK.N.thermo = TH; add(cyl(0.34, 0.42, 0.18, 24), WM.steelD, 0, 0.09, 0, TH); const tb = add(new THREE.PlaneGeometry(0.5, 2.0), toon({ map: clampTex(thermoT()), roughness: 0.5 }), 0, 1.55, -0.14, TH, { cast: false });
  add(cyl(0.12, 0.12, 2.3, 20), WM.glass, 0, 1.45, 0, TH, { cast: false }); add(new THREE.SphereGeometry(0.24, 24, 16), glowM('#4ac0ff', 1.6), 0, 0.42, 0, TH, { cast: false }); const liq = add(cyl(0.07, 0.07, 1, 12), glowM('#4ac0ff', 1.6), 0, 0.6, 0, TH, { cast: false }); liq.geometry.translate(0, 0.5, 0); MK.N.liq = liq; TH.visible = false;
  col(2.5, 3.3, 0, 2.6, -0.9, -0.1, NX);
  // hero dust grain: rock core + ice mantle (two halves for the exploded view) + crystals + heavy molecules
  const G = group(-14, 3, -70, NEB); MK.N.grain = G; MK.N.grainP = [-14, 3, -70];
  add(noisy(sphere(2.6, 128, 64), 0.16, 1.3, 7), WM.rockB, 0, 0, 0, G);
  const half = (top) => { const H = group(0, 0, 0, G); add(new THREE.SphereGeometry(3.15, 72, 24, 0, Math.PI * 2, top ? 0 : Math.PI / 2, Math.PI / 2), WM.ice, 0, 0, 0, H, { cast: true });
    add(new THREE.RingGeometry(2.62, 3.15, 72), toon({ color: '#bfe4ff', roughness: 0.1, envK: 1.8, side: THREE.DoubleSide, emissive: new THREE.Color('#4a9ae8'), emissiveIntensity: 0.3 }), 0, 0, 0, H, { cast: false }).rotation.x = Math.PI / 2;
    const n_ = 46, C = new THREE.InstancedMesh(cyl(0.16, 0.2, 0.36, 6), WM.iceS, n_), Gm = new THREE.InstancedMesh(molGeo(1, true), molGoldM, 30); C.castShadow = false; Gm.castShadow = false; H.add(C); H.add(Gm); const rr = P.rng(top ? 3 : 4); const V = [], VG = [];
    for (let i = 0; i < n_; i++) { let v; do { v = new THREE.Vector3(rr() - 0.5, rr() - 0.5, rr() - 0.5).normalize(); } while ((top ? v.y : -v.y) < 0.08 || (top && v.y > 0.86)); V.push([v, 0.5 + rr() * 0.6, rr() * 6]); }
    for (let i = 0; i < 30; i++) { let v; do { v = new THREE.Vector3(rr() - 0.5, rr() - 0.5, rr() - 0.5).normalize(); } while ((top ? v.y : -v.y) < 0.1 || (top && v.y > 0.85)); VG.push([v, rr() * 6]); }
    return { H, C, Gm, V, VG }; };
  MK.N.top = half(true); MK.N.bot = half(false);
  // icy chunk that drifts away at the end of the cold shot (camera follows it)
  const CH = group(0, 0, 0, NEB); MK.N.chunk = CH; add(noisy(sphere(1.5, 64, 32), 0.22, 1.6, 31), WM.rockB, 0, 0, 0, CH); add(noisy(sphere(1.75, 64, 32), 0.2, 1.4, 32), WM.ice, 0, 0, 0, CH, { cast: false });
  { const rr = P.rng(9); const Gm = new THREE.InstancedMesh(molGeo(1, true), molGoldM, 14); Gm.castShadow = false; for (let i = 0; i < 14; i++) { const v = new THREE.Vector3(rr() - 0.5, rr() - 0.5, rr() - 0.5).normalize().multiplyScalar(1.85); M4.compose(v, Q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()), new THREE.Vector3(0.28, 0.28, 0.28)); Gm.setMatrixAt(i, M4); } CH.add(Gm); MK.N.chunkG = Gm; }
  CH.visible = false;
}
// =====================================================================================
// SOLAR NEBULA: collapse, ignition, disk, planets
// =====================================================================================
const SOL = group(SX, 0, 0); SET.sol = SOL; MK.S = {};
{ skySphere(SOL, nebSkyT(8, ['#080620', '#120c34'], ['120,90,255', '255,90,170', '60,180,230'])); starPts(SOL, 3000, 1800, 2300, 8, 2.0);
  const N = 4200, r = P.rng(5), PT = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#ffffff' }), N); PT.castShadow = false; PT.frustumCulled = false; PT.userData.ndSkip = true; SOL.add(PT); MK.S.pts = PT;
  MK.S.pv = Array.from({ length: N }, () => { const u = r(); const r0 = 18 + 122 * Math.pow(u, 0.75); const lim = Math.sqrt(Math.max(0, 1 - (r0 / 145) ** 2)); return { r0, th: r() * 6.283, y0: (r() - 0.5) * 2 * lim * 95 * (0.4 + 0.6 * r()), s: 0.16 + r() * r() * 0.55, hue: r(), w: Math.pow(40 / r0, 0.9) }; });
  const g1 = add(new THREE.PlaneGeometry(360, 360), sprite(spiralT(), 0, true), 0, 0, 0, SOL, { cast: false }); g1.rotation.x = -Math.PI / 2; MK.S.disk = g1;
  const GP = [['255,90,170', '150,90,255'], ['110,120,255', '60,200,230'], ['200,90,255', '255,120,190']].map(([a, b], i) => sprite(puffT(61 + i, a, b), 0.5)); MK.S.gas = []; for (let i = 0; i < 9; i++) { const a = i * 0.7, el = (r() - 0.5) * 1.2; const m = bill(GP[i % 3], 1, 0, 0, 0, SOL); MK.S.gas.push([m, a, el, 60 + r() * 45, 110 + r() * 60]); }
  const core = add(sphere(1, 48, 24), new THREE.MeshBasicMaterial({ color: '#ff7a3a' }), 0, 0, 0, SOL, { cast: false }); core.userData.ndSkip = true; MK.S.core = core;
  const halo = add(new THREE.PlaneGeometry(1, 1), sprite(glowSpr, 0.9, true), 0, 0, 0, SOL, { cast: false }); MK.BILL.push(halo); MK.S.halo = halo;
  const fl = add(sphere(1, 32, 16), nd(new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c0').multiplyScalar(1.5), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })), 0, 0, 0, SOL, { cast: false }); MK.S.flash = fl;
  const ring = add(new THREE.RingGeometry(0.93, 1, 120), nd(new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: new THREE.Color('#ffd890').multiplyScalar(2), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })), 0, 0, 0, SOL, { cast: false }); ring.rotation.x = Math.PI / 2; MK.S.ring = ring; MK.BILL.push(ring);
  const PLs = [[34, 1.7, toon({ map: clampTex(rockyT('#a8988a', 3)), roughness: 0.6 }), 0.3], [50, 2.3, toon({ map: clampTex(oceanT(2)), roughness: 0.3, envK: 1.3 }), 2.4], [70, 1.6, toon({ map: clampTex(rockyT('#c8603a', 5)), roughness: 0.6 }), 4.1], [104, 5.2, toon({ map: clampTex((() => { const W = 1024, H = 512, [c, g] = cvs(W, H), rr = P.rng(6); let y = 0; while (y < H) { const h = 10 + rr() * 40; g.fillStyle = pick(rr, ['#d8b890', '#b88a5a', '#f0dcc0', '#a8744a', '#e8c8a0']); g.fillRect(0, y, W, h); y += h; } return c; })()), roughness: 0.5, envK: 1.1 }), 5.6]];
  MK.S.pl = PLs.map(([R, s, m, a0]) => { const G = group(0, 0, 0, SOL); const p = add(sphere(1, 48, 24), m, 0, 0, 0, G); const o = add(new THREE.TorusGeometry(R, 0.06, 6, 240), nd(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd8a0').multiplyScalar(1.3), transparent: true, opacity: 0, depthWrite: false })), 0, 0, 0, SOL, { cast: false }); o.rotation.x = Math.PI / 2; return { G, p, o, R, s, a0 }; });
  // astronaut rock (watching from the edge)
  perch(6, 3.6, 41, WM.rock, SOL, 68, -34, 178); col(62.5, 73.5, -38, -34, 172.5, 183.5, SX);
  MK.S.pt = PT;
}
// =====================================================================================
// YOUNG EARTH + ICY ASTEROIDS
// =====================================================================================
const EAR = group(EX, 0, 0); SET.ear = EAR; MK.E = {};
{ skySphere(EAR, nebSkyT(12, ['#04040e', '#0a0a22'], ['80,90,200', '160,80,180', '40,120,180'])); starPts(EAR, 3500, 1800, 2300, 12, 2.0);
  const sunS = add(sphere(70, 32, 16), nd(basic(null, { color: new THREE.Color('#fff4d0').multiplyScalar(2.4) })), 160, 650, 1780, EAR, { cast: false }); const sh = add(new THREE.PlaneGeometry(1, 1), sprite(glowSpr, 0.8, true), 160, 650, 1780, EAR, { cast: false }); sh.scale.set(520, 520, 1); MK.BILL.push(sh); sh.material.color = new THREE.Color('#ffd890');
  const R = 30, E = group(0, 0, 0, EAR); MK.E.E = E; const lv = clampTex(lavaGlowT(4));
  const land = add(sphere(R, 160, 80), toon({ map: clampTex(lavaT(3)), roughness: 0.7, envK: 0.5, emissive: new THREE.Color('#ff8a3a'), emissiveMap: lv, emissiveIntensity: 1.6 }), 0, 0, 0, E); MK.E.land = land; land.receiveShadow = false; land.castShadow = false;
  const oc = add(sphere(R * 1.004, 160, 80), toon({ map: clampTex(oceanT(5)), roughness: 0.32, metalness: 0.05, envK: 0.7, transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, E, { cast: false }); MK.E.ocean = oc;
  const cl = add(sphere(R * 1.02, 96, 48), new THREE.MeshLambertMaterial({ map: clampTex((() => { const W = 2048, H = 1024, [c, g] = cvs(W, H); wrap3(g, W, (g) => { const r = P.rng(19); for (let i = 0; i < 70; i++) { const x = r() * W, y = H * (0.15 + 0.7 * r()), L = 40 + r() * 160; for (let k = 0; k < 7; k++) radial(g, x + (k - 3) * L / 7, y + (r() - 0.5) * 14, 10 + r() * 22, '255,255,255', 0.5); } }); return c; })()), transparent: true, opacity: 0.25, depthWrite: false }), 0, 0, 0, E, { cast: false }); cl.userData.ndSkip = true; MK.E.cloud = cl;
  const atm = add(sphere(R * 1.08, 64, 32), fresnel('#ff9a4a', 1.6, 2.6), 0, 0, 0, E, { cast: false }); atm.userData.ndSkip = true; MK.E.atm = atm; const atm2 = add(sphere(R * 1.08, 64, 32), fresnel('#58b0ff', 1.8, 2.6), 0, 0, 0, E, { cast: false }); atm2.userData.ndSkip = true; MK.E.atm2 = atm2; E.traverse(o => { o.receiveShadow = false; o.castShadow = false; });
  // asteroids: [start, impact dir, t0, t1, size]
  const r = P.rng(8); const AST = [[[-196, 58, 372], [-0.42, 0.3, 0.86], 1150, 1272, 3.6]];
  const dirs = [[0.3, 0.5, 0.81], [-0.75, -0.1, 0.65], [0.62, -0.2, 0.76], [-0.2, -0.55, 0.81], [0.8, 0.35, 0.48], [-0.6, 0.62, 0.5]];
  dirs.forEach((d, i) => { const v = new THREE.Vector3(...d).normalize(); const st = v.clone().multiplyScalar(260).add(new THREE.Vector3((r() - 0.5) * 140, (r() - 0.3) * 90, 60 + r() * 80)); AST.push([st.toArray(), v.toArray(), 1230 + i * 10, 1284 + i * 9, 2.2 + r() * 1.6]); });
  const TAILG = (() => { const [c, g] = cvs(8, 256); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#606060'); gr.addColorStop(1, '#000000'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); return clampTex(c); })();
  MK.E.ast = AST.map(([s, d, t0, t1, sz], i) => { const G = group(0, 0, 0, EAR); const m = add(noisy(sphere(sz, 48, 24), sz * 0.2, 1.2 / sz, 50 + i), WM.rockB, 0, 0, 0, G); add(noisy(sphere(sz * 1.03, 48, 24), sz * 0.2, 1.4 / sz, 70 + i), WM.ice, 0, 0, 0, G, { cast: false });
    const tail = add(new THREE.ConeGeometry(sz * 0.9, sz * 7, 40, 1, true), nd(new THREE.MeshBasicMaterial({ map: TAILG, color: new THREE.Color('#9ad8ff').multiplyScalar(1.3), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })), 0, 0, 0, EAR, { cast: false });
    const fl = add(sphere(1, 24, 12), nd(new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0c0').multiplyScalar(1.6), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })), 0, 0, 0, EAR, { cast: false });
    const rg = add(new THREE.TorusGeometry(1, 0.12, 8, 64), nd(new THREE.MeshBasicMaterial({ color: new THREE.Color('#cfefff').multiplyScalar(1.6), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })), 0, 0, 0, EAR, { cast: false });
    const puffs = []; for (let k = 0; k < 5; k++) { const pm = add(new THREE.PlaneGeometry(1, 1), sprite(puffT(90 + i * 5 + k, '240,246,255', '200,220,240'), 0), 0, 0, 0, EAR, { cast: false }); MK.BILL.push(pm); puffs.push(pm); }
    const hit = new THREE.Vector3(...d).normalize().multiplyScalar(R + sz * 0.3); return { G, tail, fl, rg, puffs, s: new THREE.Vector3(...s), hit, t0, t1, sz, d: new THREE.Vector3(...d).normalize() }; });
  MK.E.astPos = (i, f) => { const A = MK.E.ast[i]; const u = Math.max(0, Math.min(1, (f - A.t0) / (A.t1 - A.t0))); const e = u * u * (0.35 + 0.65 * u) / 1; return A.s.clone().lerp(A.hit, Math.min(1, e / 1)); };
  // astronaut moonlet
  perch(5.5, 3.4, 61, WM.rock, EAR, -190, 41, 337); col(-195, -185, 37, 41, 332, 342, EX);
}
// =====================================================================================
// LAB
// =====================================================================================
const LAB = group(LX, 0, 0); SET.lab = LAB; MK.L = {};
{ const FL = tiled(S5.checker('#dfe6ee', '#2f6a8a', 8), 6, 5, 0.03, '#ffffff', { roughness: 0.08, envK: 2.0 }), WLL = tiled(S5.wallPaint(23, '#cfe8ec', '#c2dfe4'), 3, 2, 0.02, '#ffffff', { roughness: 0.6 });
  const TEAL = toon({ color: '#2fb8a8', roughness: 0.3, envK: 1.3 }), BENCH = toon({ color: '#ffffff', roughness: 0.15, envK: 1.6 }), DARK = toon({ color: '#2a3a4a', roughness: 0.25, envK: 1.4 });
  wb(-8, 8, -0.1, 0, -6.2, 7, FL, LAB); wb(-8.2, -8, 0, 4.6, -6.2, 7, WLL, LAB); wb(8, 8.2, 0, 4.6, -6.2, 7, WLL, LAB);
  // back wall with three tall windows
  const wins = [[-6.2, -3.4], [-1.6, 1.6], [3.4, 6.2]]; let x = -8; for (const [a, b] of wins) { wb(x, a, 0, 4.6, -6.2, -6.0, WLL, LAB); wb(a, b, 0, 0.9, -6.2, -6.0, WLL, LAB); wb(a, b, 3.9, 4.6, -6.2, -6.0, WLL, LAB); for (const [x0, x1, y0, y1] of [[a, a + 0.1, 0.9, 3.9], [b - 0.1, b, 0.9, 3.9], [a, b, 0.9, 1.0], [a, b, 3.8, 3.9], [(a + b) / 2 - 0.04, (a + b) / 2 + 0.04, 0.9, 3.9]]) wb(x0, x1, y0, y1, -6.22, -5.98, DARK, LAB); x = b; } wb(x, 8, 0, 4.6, -6.2, -6.0, WLL, LAB);
  const lv = add(new THREE.PlaneGeometry(60, 26), basic(clampTex(labViewT())), 0, 4, -24, LAB, { cast: false }); lv.userData.ndSkip = true;
  wb(-8, 8, 1.15, 1.3, -6.0, -5.96, TEAL, LAB); wb(-7.98, -7.94, 1.15, 1.3, -6, 7, TEAL, LAB); wb(7.94, 7.98, 1.15, 1.3, -6, 7, TEAL, LAB);
  // left wall shelves with flasks
  for (const y of [1.6, 2.4]) { wb(-8, -7.5, y, y + 0.05, -4.5, 2.5, BENCH, LAB); const rr = P.rng(y * 10); for (let i = 0; i < 9; i++) { const z = -4.2 + i * 0.75, c = pick(rr, ['#ff6a8a', '#4ac0ff', '#7ad85a', '#ffd84a', '#b88aff']); add(cyl(0.08, 0.16, 0.34, 16), new THREE.MeshStandardMaterial({ color: c, roughness: 0.05, transparent: true, opacity: 0.75 }), -7.72, y + 0.22, z, LAB); add(cyl(0.05, 0.05, 0.14, 10), WM.glass, -7.72, y + 0.45, z, LAB, { cast: false }); } }
  // ceiling light panels (seen at the top of wides)
  for (const z of [-3, 1, 5]) add(new THREE.PlaneGeometry(3, 0.5), glowM('#ffffff', 1.6), 0, 4.58, z, LAB, { cast: false }).rotation.x = Math.PI / 2;
  // H2O display: pedestal + molecule (O at centre, H atoms) — the right H opens up as a cutaway
  const PD = group(0, 0, -0.5, LAB); add(cyl(0.7, 0.8, 0.9, 40), BENCH, 0, 0.45, 0, PD); add(cyl(0.72, 0.72, 0.06, 40), TEAL, 0, 0.92, 0, PD); col(-0.8, 0.8, 0, 0.95, -1.3, 0.3, LX);
  const MOLG = group(0, 1.75, 0, PD); MK.L.mol = MOLG; const ang = 104.5 / 2 * Math.PI / 180, dH = 0.78;
  add(sphere(0.5, 48, 24), WM.O, 0, 0, 0, MOLG); const HL = group(-Math.sin(ang) * dH, 0, Math.cos(ang) * dH * 0 - 0, MOLG); HL.position.set(-Math.sin(ang) * dH, Math.cos(ang) * dH - 0.3, 0); add(sphere(0.32, 40, 20), WM.H, 0, 0, 0, HL);
  const HR = group(Math.sin(ang) * dH, Math.cos(ang) * dH - 0.3, 0, MOLG); MK.L.HR = HR; const hrS = add(sphere(0.32, 40, 20), WM.H, 0, 0, 0, HR); MK.L.hrS = hrS;
  const hrG = add(sphere(0.32, 40, 20), new THREE.MeshStandardMaterial({ color: '#dff4ff', roughness: 0.02, metalness: 0.1, transparent: true, opacity: 0.25, depthWrite: false }), 0, 0, 0, HR, { cast: false }); MK.L.hrG = hrG; hrG.visible = false;
  const prot = add(sphere(0.09, 24, 12), toon({ color: '#ff4a5a', roughness: 0.2, envK: 1.4, emissive: new THREE.Color('#ff2a3a'), emissiveIntensity: 0.4 }), 0, 0, 0, HR); MK.L.prot = prot; prot.visible = false;
  const neut = add(sphere(0.09, 24, 12), toon({ color: '#9aa4b0', roughness: 0.2, envK: 1.4, emissive: new THREE.Color('#ffd84a'), emissiveIntensity: 0 }), 0, 0, 0, MOLG); MK.L.neut = neut; neut.visible = false;
  const orb = add(new THREE.TorusGeometry(0.26, 0.008, 6, 64), glowM('#7ad8ff', 1.8), 0, 0, 0, HR, { cast: false }); orb.rotation.x = 1.2; MK.L.orb = orb; orb.visible = false; const el = add(sphere(0.03, 12, 8), glowM('#7ad8ff', 2.4), 0, 0, 0, HR, { cast: false }); MK.L.el = el; el.visible = false;
  for (const g of [HL, HR]) { const v = g.position.clone(), L = v.length(); const b = add(cyl(0.07, 0.07, L, 12), toon({ color: '#d8dde2', roughness: 0.2, envK: 1.3 }), v.x / 2, v.y / 2, 0, MOLG); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); }
  // balance scale on a bench
  wb(1.5, 3.3, 0.86, 0.92, -1.25, -0.25, BENCH, LAB); for (const [x_, z_] of [[1.6, -1.15], [3.2, -1.15], [1.6, -0.35], [3.2, -0.35]]) wb(x_ - 0.04, x_ + 0.04, 0, 0.86, z_ - 0.04, z_ + 0.04, WM.steel, LAB); col(1.5, 3.3, 0, 0.92, -1.25, -0.25, LX);
  const SC = group(2.4, 0.92, -0.75, LAB); MK.L.scale = SC; add(cyl(0.26, 0.3, 0.06, 24), WM.gold, 0, 0.03, 0, SC); add(cyl(0.035, 0.035, 0.9, 12), WM.gold, 0, 0.48, 0, SC); const BM = group(0, 0.92, 0, SC); MK.L.beam = BM; add(new THREE.BoxGeometry(1.5, 0.05, 0.05), WM.gold, 0, 0, 0, BM);
  MK.L.pans = [-0.72, 0.72].map((px, i) => { const PG = group(px, 0, 0, BM); for (const a of [0, 2.09, 4.19]) line3([0, 0, 0], [Math.cos(a) * 0.2, -0.42, Math.sin(a) * 0.2], 0.006, WM.steelD, PG); const PN = group(0, -0.44, 0, PG); add(new THREE.CylinderGeometry(0.24, 0.2, 0.04, 24), WM.gold, 0, 0, 0, PN);
    const m = add(molGeo(2, i === 1), i === 1 ? molGoldM : molM, 0, 0.22, 0, PN); m.scale.setScalar(0.26); return { PG, PN }; });
  // seawater tank on the right wall (camera pushes into its front glass, looking +x)
  wb(4.7, 7.6, 0, 0.85, -3.0, 0.6, TEAL, LAB); col(4.7, 7.6, 0, 0.85, -3.0, 0.6, LX); const TK = group(0, 0, 0, LAB); MK.L.tank = TK;
  for (const [y0, y1, z0, z1] of [[0.85, 2.45, -2.95, -2.85], [0.85, 2.45, 0.45, 0.55], [2.38, 2.46, -2.95, 0.55], [0.85, 0.93, -2.95, 0.55]]) wb(4.76, 4.84, y0, y1, z0, z1, DARK, TK); const tw = add(new THREE.BoxGeometry(2.66, 1.4, 3.36), new THREE.MeshStandardMaterial({ color: '#0e6ec8', roughness: 0.3, envMapIntensity: 0.25, transparent: true, opacity: 0.86, depthWrite: false, emissive: new THREE.Color('#1a7ac8'), emissiveIntensity: 0.4 }), 6.15, 1.55, -1.2, TK, { cast: false });
  wb(4.85, 7.45, 0.85, 0.98, -2.85, 0.45, tiled(sandT(31), 2, 2, 0.05, '#ffffff', { roughness: 0.7 }), TK); wb(4.78, 7.52, 2.42, 2.5, -2.92, 0.52, DARK, TK);
  { const rr = P.rng(51); for (let i = 0; i < 7; i++) { const z = -2.6 + i * 0.45, h = 0.4 + rr() * 0.6; add(new THREE.ConeGeometry(0.06, h, 6), toon({ color: pick(rr, ['#3fae5a', '#7ad85a', '#2f8a6a']), roughness: 0.4 }), 6.6 + (rr() - 0.5) * 1.2, 0.98 + h / 2, z, TK); }
    const B = new THREE.InstancedMesh(sphere(1, 10, 8), new THREE.MeshStandardMaterial({ color: '#e8f8ff', roughness: 0.02, transparent: true, opacity: 0.6 }), 40); B.castShadow = false; TK.add(B); MK.L.bub = B; MK.L.bubV = Array.from({ length: 40 }, () => [5.0 + rr() * 2.3, -2.7 + rr() * 3.0, rr(), 0.012 + rr() * 0.03]);
    const FISH = (x, y, z, c, s) => { const F = group(x, y, z, TK); add(sphere(0.12, 16, 10), toon({ color: c, roughness: 0.2, envK: 1.5 }), 0, 0, 0, F).scale.set(1, 0.7, 1.6); add(new THREE.ConeGeometry(0.08, 0.14, 8), toon({ color: c }), 0, 0, -0.22, F).rotation.x = -Math.PI / 2; F.scale.setScalar(s); return F; };
    MK.L.fish = [FISH(5.6, 1.7, -1.6, '#ff8a2a', 1), FISH(6.4, 1.4, -0.4, '#ffd84a', 0.8), FISH(5.4, 1.95, -0.2, '#4ab0ff', 0.9)]; }
  const tl = add(new THREE.PlaneGeometry(1.4, 0.36), toon({ map: clampTex(signT([['SEAWATER', 128, 150]], '#1f6ab8', '#ffffff', 1024, 256)), roughness: 0.4, emissive: new THREE.Color('#ffffff'), emissiveMap: clampTex(signT([['SEAWATER', 128, 150]], '#1f6ab8', '#ffffff', 1024, 256)), emissiveIntensity: 0.15 }), 4.68, 0.5, -1.2, LAB, { cast: false }); tl.rotation.y = -Math.PI / 2;
  // comparison tubes against the back wall: OCEANS vs YOUNG SOLAR SYSTEM (gold = heavy water)
  const TUBEG = new THREE.MeshStandardMaterial({ color: '#f0faff', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.1, depthWrite: false }); MK.L.tubes = [[3.4, 'OCEANS', '#1f6ab8'], [1.8, 'YOUNG SOLAR SYSTEM', '#6a3ab8']].map(([x_, t, c]) => { const G = group(x_, 0, -4.9, LAB); add(cyl(0.5, 0.56, 0.24, 32), DARK, 0, 0.12, 0, G); add(new THREE.CylinderGeometry(0.4, 0.4, 2.7, 40, 1, true), TUBEG, 0, 1.6, 0, G, { cast: false }); add(new THREE.TorusGeometry(0.4, 0.03, 8, 40), WM.steel, 0, 2.95, 0, G).rotation.x = Math.PI / 2;
    const wtr = add(cyl(0.37, 0.37, 1, 32), new THREE.MeshStandardMaterial({ color: '#5ac0f4', roughness: 0.05, transparent: true, opacity: 0.5, depthWrite: false }), 0, 0, 0, G, { cast: false }); wtr.geometry.translate(0, 0.5, 0); wtr.position.y = 0.26;
    const gd = add(cyl(0.375, 0.375, 1, 32), toon({ color: '#ffa800', roughness: 0.25, metalness: 0.1, envK: 0.6, emissive: new THREE.Color('#ff9400'), emissiveIntensity: 1.15 }), 0, 0, 0, G, { cast: false }); gd.geometry.translate(0, 0.5, 0); gd.position.y = 0.26;
    const lp = add(new THREE.PlaneGeometry(1.2, 0.3), toon({ map: clampTex(signT([[t, 128, 130]], c, '#ffffff', 1024, 256)), roughness: 0.4 }), 0, 0.12, 0.57, G, { cast: false });
    const lim = add(new THREE.TorusGeometry(0.43, 0.035, 8, 48), glowM('#ff4a4a', 2.0), 0, 1, 0, G, { cast: false }); lim.rotation.x = Math.PI / 2; lim.visible = false; col(x_ - 0.56, x_ + 0.56, 0, 3, -5.46, -4.34, LX); return { G, wtr, gd, lim }; });
}
// =====================================================================================
// MOLECULE SEA
// =====================================================================================
const MOL = group(QX, 0, 0); SET.mol = MOL; MK.Q = {};
{ const N = 2400, r = P.rng(71), IM = new THREE.InstancedMesh(molGeo(1, false), molM, N); IM.castShadow = false; IM.frustumCulled = false; MOL.add(IM); MK.Q.im = IM;
  MK.Q.v = []; for (let k = 0; MK.Q.v.length < N && k < N * 5; k++) { const p = [(r() - 0.5) * 34, (r() - 0.45) * 26, 28 - r() * 160]; const dx = p[0] - 0.4, dy = p[1] - 2.2; const tube = Math.hypot(dx, dy); if (tube < (p[2] > -40 ? 2.2 : 1.6) && p[2] > -60) continue; if (Math.hypot(p[0] - 0.6, p[1] - 2.3, p[2] + 52) < 2.2) continue; MK.Q.v.push([p, r() * 6, r() * 6, r() * 6, 0.6 + r() * 0.5, 0.2 + r() * 0.6]); }
  IM.count = MK.Q.v.length;
  const GM = add(molGeo(3, true), molGoldM, 0.6, 2.3, -52, MOL, { cast: false }); MK.Q.gold = GM; const gh = add(new THREE.PlaneGeometry(1, 1), sprite(glowSpr, 0.7, true), 0.6, 2.3, -52, MOL, { cast: false }); gh.scale.set(4, 4, 1); gh.material.color = new THREE.Color('#ffc040'); MK.BILL.push(gh); MK.Q.gh = gh;
  const B = new THREE.InstancedMesh(sphere(1, 12, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.02, metalness: 0.2, transparent: true, opacity: 0.5, envMapIntensity: 1 }), 160); B.castShadow = false; B.frustumCulled = false; MOL.add(B); MK.Q.bub = B; MK.Q.bubV = Array.from({ length: 160 }, () => [(r() - 0.5) * 30, r() * 30, 26 - r() * 120, 0.03 + r() * 0.09, r()]);
}
// =====================================================================================
// DESK: corkboard with the two pinned sketches (taller-style paper slide)
// =====================================================================================
const DESK = group(DX, 0, 0); SET.desk = DESK; MK.DK = {};
{ wb(-6, 6, -0.5, 5, -0.2, -0.1, tiled(S5.wallPaint(31, '#f2e8d6', '#ece0c8'), 3, 2, 0.02), DESK); wb(-2.6, 2.6, 0.3, 2.9, -0.1, -0.04, tiled(corkT(), 3, 2, 0.08, '#ffffff', { roughness: 0.8 }), DESK);
  for (const [x0, x1, y0, y1] of [[-2.7, 2.7, 2.9, 3.0], [-2.7, 2.7, 0.2, 0.3], [-2.7, -2.6, 0.2, 3.0], [2.6, 2.7, 0.2, 3.0]]) wb(x0, x1, y0, y1, -0.1, -0.02, WM.wood, DESK);
  MK.PG = [[-0.6, 1.6, 0.0], [0.6, 1.6, 0.0]];
  for (const [i, k] of [[0, 'lab'], [1, 'cold']]) { const im = await loadImg(`tex/in_${k}.jpg`); const [x, y, z] = MK.PG[i]; wb(x - 0.47, x + 0.47, y - 0.84, y + 0.84, -0.04, -0.03, toon({ color: '#fbf8f0', roughness: 0.9 }), DESK); add(new THREE.PlaneGeometry(0.9, 1.6), toon({ map: imTex(im), roughness: 0.95, envK: 0.3 }), x, y, z - 0.025, DESK, { cast: false });
    add(sphere(0.035, 12, 8), toon({ color: i ? '#2f8ad8' : '#e2363b', roughness: 0.2, envK: 1.5 }), x, y + 0.76, z + 0.01, DESK); }
  const cards = [[-1.85, 2.3, '1 IN 3,000', 'heavy water', '#fff4b0', '#2a3a6a'], [-1.9, 1.1, 'H₂O', 'vs  D₂O', '#d8f0ff', '#1f3a8a'], [1.85, 2.25, '−260°C', 'the cold cloud', '#ffe0e8', '#8a1a3a'], [1.9, 1.05, '4.5 BYA', 'before the Sun', '#e0ffd8', '#2a6a2a']];
  for (const [x, y, t, s, bg, fg] of cards) { add(new THREE.PlaneGeometry(0.62, 0.46), toon({ map: clampTex(noteCardT(t, s, bg, fg)), roughness: 0.8 }), x, y, -0.03, DESK, { cast: false }).rotation.z = (x > 0 ? 1 : -1) * 0.05; add(sphere(0.025, 10, 6), toon({ color: '#ffd84a', roughness: 0.2 }), x, y + 0.2, -0.01, DESK); }
  line3([-1.85, 2.5, -0.01], [-0.6, 2.4, -0.01], 0.006, toon({ color: '#e2363b' }), DESK); line3([0.6, 2.4, -0.01], [1.85, 2.45, -0.01], 0.006, toon({ color: '#e2363b' }), DESK);
  wb(-3.5, 3.5, -0.4, -0.3, -0.1, 1.6, WM.wood, DESK);
}
// =====================================================================================
// BEACH
// =====================================================================================
const BCH = group(BX, 0, 0); SET.bch = BCH; MK.B = {};
{ const SAND = tiled(sandT(21, '#f0c890'), 40, 40, 0.08, '#ffffff', { roughness: 0.85 }); const sg = add(new THREE.PlaneGeometry(400, 260), SAND, 0, 0, 100, BCH, { cast: false }); sg.rotation.x = -Math.PI / 2;
  const wet = add(new THREE.PlaneGeometry(400, 5), toon({ map: tx(sandT(22, '#c8a878'), 60, 1), roughness: 0.05, metalness: 0.15, envK: 2.2 }), 0, 0.004, -6.5, BCH, { cast: false }); wet.rotation.x = -Math.PI / 2;
  const seaTex = tx(seaT(23), 30, 30); const sea = add(new THREE.PlaneGeometry(1600, 1600), toon({ map: seaTex, roughness: 0.04, metalness: 0.2, envK: 2.3 }), 0, 0.02, -809, BCH, { cast: false }); sea.rotation.x = -Math.PI / 2; MK.B.sea = sea; MK.B.seaTex = seaTex;
  const foam = add(new THREE.PlaneGeometry(400, 1.2), nd(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7, depthWrite: false })), 0, 0.03, -8.6, BCH, { cast: false }); foam.rotation.x = -Math.PI / 2; MK.B.foam = foam;
  const goldT = (() => { const [c, g] = cvs(256, 512); for (let x = 0; x < 256; x++) for (let y = 0; y < 512; y += 4) { const u = x / 255, v = 1 - y / 511; const a = Math.min(1, (1 - u) / 0.12) * Math.min(1, v / 0.05) * (1 - 0.6 * v); g.fillStyle = `rgba(255,${170 + 40 * v | 0},40,${a.toFixed(3)})`; g.fillRect(x, y, 1, 4); } return clampTex(c); })();
  const gold = add(new THREE.PlaneGeometry(800, 1590), nd(new THREE.MeshBasicMaterial({ map: goldT, transparent: true, opacity: 0, depthWrite: false })), -395, 0.03, -805, BCH, { cast: false }); gold.rotation.x = -Math.PI / 2; MK.B.gold = gold;
  { const r = P.rng(81), N = 260, G = new THREE.InstancedMesh((() => { const sh = new THREE.Shape(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 2, rr = k % 2 ? 0.2 : 1; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr); } return new THREE.ShapeGeometry(sh); })(), nd(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe070').multiplyScalar(2.2), side: THREE.DoubleSide, transparent: true, depthWrite: false })), N); G.castShadow = false; G.frustumCulled = false; G.userData.ndSkip = true; BCH.add(G); MK.B.glint = G; MK.B.glintV = Array.from({ length: N }, () => [-r() * 50 - 2, -9.5 - Math.pow(r(), 1.3) * 70, r() * 6, 0.16 + r() * 0.3]); }
  palmTree(-9, -1, 1.4, BCH); palmTree(11, 1.5, 1.3, BCH); palmTree(-15, 5, 1.5, BCH); palmTree(17, -2, 1.35, BCH); palmTree(-22, 2, 1.3, BCH); col(-9.5, -8.5, 0, 6, -1.5, -0.5, BX); col(10.5, 11.5, 0, 6, 1, 2, BX);
  const UM = group(5.2, 0, 2.4, BCH); add(cyl(0.04, 0.04, 2.4, 8), WM.white, 0, 1.2, 0, UM); const cv = (() => { const W = 512, [c, g] = cvs(W, W); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e2363b'; g.beginPath(); g.moveTo(W / 2, W / 2); g.arc(W / 2, W / 2, W / 2, i * Math.PI / 4, (i + 1) * Math.PI / 4); g.fill(); } return c; })();
  const can = add(new THREE.ConeGeometry(1.4, 0.5, 8, 1, true), toon({ map: clampTex(cv), roughness: 0.4, side: THREE.DoubleSide }), 0, 2.35, 0, UM); col(5.1, 5.3, 0, 2.4, 2.3, 2.5, BX);
  const tw = add(new THREE.PlaneGeometry(1.0, 1.9), toon({ map: clampTex((() => { const W = 256, H = 512, [c, g] = cvs(W, H); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#2fb8d8' : '#ffd84a'; g.fillRect(0, i * 64, W, 64); } return c; })()), roughness: 0.8 }), 4.2, 0.01, 3.4, BCH, { cast: false }); tw.rotation.x = -Math.PI / 2; tw.rotation.z = 0.3;
  const ball = add(sphere(0.22, 24, 16), toon({ map: clampTex(cv), roughness: 0.25, envK: 1.4 }), -4.6, 0.22, 2.8, BCH); const bk = group(2.6, 0, 3.2, BCH); add(new THREE.CylinderGeometry(0.16, 0.12, 0.26, 20), toon({ color: '#2f8ad8', roughness: 0.3, envK: 1.3 }), 0, 0.13, 0, bk);
  const isl = add(new THREE.SphereGeometry(30, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), toon({ color: '#4a9a4a', roughness: 0.6 }), -90, -2, -420, BCH, { cast: false }); isl.scale.set(2.2, 0.35, 1);
  const sh = add(new THREE.SphereGeometry(30, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon({ color: '#3a7a8a', roughness: 0.7 }), 160, -2, -600, BCH, { cast: false }); sh.scale.set(3.5, 0.3, 1);
}
// 3D text infographics
text3d('old', 'OLDER THAN THE SUN?', { size: 0.13, face: '#ffd84a', side: '#6a3a0a', glow: 0.5 }, KIT);
text3d('gas', 'GAS + DUST', { size: 1.6, face: '#e8f4ff', side: '#2a3a8a', glow: 0.6 }, NEB); text3d('ice', 'ICE', { size: 1.1, face: '#bfe8ff', side: '#1a4a8a', glow: 0.7 }, NEB);
text3d('bya', '4.5 BILLION YEARS AGO', { size: 9, face: '#ffd84a', side: '#6a2a0a', glow: 0.6 }, SOL); text3d('sun', 'THE SUN', { size: 7, face: '#fff2c0', side: '#8a3a0a', glow: 0.8 }, SOL);
text3d('h2o', 'H₂O', { size: 0.42, face: '#ffffff', side: '#1f3a8a', glow: 0.4 }, LAB); text3d('d', 'HEAVY!', { size: 0.3, face: '#ffd84a', side: '#6a3a0a', glow: 0.6 }, LAB);
text3d('cold', '−260 °C', { size: 1.0, face: '#bfe8ff', side: '#1a3a7a', glow: 0.7 }, NEB);
text3d('half', 'UP TO 50%', { size: 6, face: '#ffd84a', side: '#6a3a0a', glow: 0.7 }, BCH);
flushInst(KIT);
