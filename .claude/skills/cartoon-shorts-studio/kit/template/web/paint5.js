// Microwave painters: 1940s radar lab, factory, station, kitchen, micro world. Flat colour, dark seams, lots of detail.
import { rng } from './paint.js';
export const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const speck = (g, W, H, n, cols, r, smin = 1, smax = 3) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; const s = smin + r() * (smax - smin); g.fillRect(r() * W, r() * H, s, s); } };
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const shade = (h, k) => { const n = parseInt(h.slice(1), 16); const f = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const vgrad = (g, W, H, a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H); };

// running-bond brick, 1024 px = 8 bricks across, 32 courses; soot fades from the top
export const brick = (seed = 1, base = '#a2482f', soot = 0.25, W = 1024, H = 1024) => { const [c, g] = cv(W, H), r = rng(seed); g.fillStyle = '#b8ab98'; g.fillRect(0, 0, W, H);
  const bw = W / 8, bh = H / 32, m = 5;
  for (let row = 0; row < 32; row++) { const off = row % 2 ? bw / 2 : 0; for (let i = -1; i < 9; i++) { const x = i * bw + off, y = row * bh; const k = 0.82 + r() * 0.32; g.fillStyle = shade(base, k * (r() < 0.05 ? 0.7 : 1));
      g.fillRect(x + m / 2, y + m / 2, bw - m, bh - m); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + m / 2, y + m / 2, bw - m, 3); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + m / 2, y + bh - m / 2 - 3, bw - m, 3);
      if (r() < 0.25) { g.fillStyle = 'rgba(30,20,15,.12)'; g.fillRect(x + m + r() * bw * 0.6, y + m, 6 + r() * 20, bh - 2 * m); } } }
  speck(g, W, H, 5000, ['rgba(0,0,0,.08)', 'rgba(255,240,220,.07)', 'rgba(60,30,20,.08)'], r, 1, 3);
  if (soot > 0) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(30,22,20,${soot})`); gr.addColorStop(0.5, 'rgba(30,22,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  return c; };
// painted interior brick (cream upper, green dado)
export const paintedBrick = (seed = 2, top = '#e8e0cc', dado = '#5f8a72') => { const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = top; g.fillRect(0, 0, 1024, 1024);
  const bw = 128, bh = 32; for (let row = 0; row < 32; row++) { const off = row % 2 ? 64 : 0, y = row * bh; g.fillStyle = 'rgba(80,70,50,.18)'; g.fillRect(0, y, 1024, 3); for (let i = -1; i < 9; i++) g.fillRect(i * bw + off, y, 3, bh); }
  for (let i = 0; i < 1024; i += 2) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.03})`; g.fillRect(0, i, 1024, 1); }
  g.fillStyle = dado; g.fillRect(0, 700, 1024, 324); g.fillStyle = shade(dado, 0.7); g.fillRect(0, 692, 1024, 12);
  for (let row = 22; row < 32; row++) { const off = row % 2 ? 64 : 0, y = row * bh; g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, y, 1024, 3); for (let i = -1; i < 9; i++) g.fillRect(i * bw + off, y, 3, bh); }
  speck(g, 1024, 1024, 2500, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.06)'], r, 1, 3);
  for (let i = 0; i < 8; i++) { const x = r() * 1024; const gr = g.createLinearGradient(0, 704, 0, 1024); gr.addColorStop(0, 'rgba(40,30,20,.0)'); gr.addColorStop(1, 'rgba(40,30,20,.25)'); g.fillStyle = gr; g.fillRect(x, 704, 30 + r() * 80, 320); }
  return c; };
// end-grain wood-block / oak plank factory floor with oil stains
export const plankFloor = (seed = 3, base = '#9a6a42') => { const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  const pw = 64; for (let i = 0; i < 16; i++) { let y = -r() * 400; while (y < 1024) { const L = 220 + r() * 300, k = 0.78 + r() * 0.36; g.fillStyle = shade(base, k); g.fillRect(i * pw + 2, y + 2, pw - 4, L - 4);
      for (let s = 0; s < 6; s++) { g.strokeStyle = `rgba(50,30,15,${0.08 + r() * 0.1})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const x0 = i * pw + 6 + r() * (pw - 12); g.moveTo(x0, y + 4); g.bezierCurveTo(x0 + (r() - 0.5) * 16, y + L * 0.3, x0 + (r() - 0.5) * 16, y + L * 0.7, x0 + (r() - 0.5) * 8, y + L - 4); g.stroke(); }
      g.fillStyle = 'rgba(30,18,10,.55)'; g.fillRect(i * pw, y, pw, 3); y += L; } g.fillStyle = 'rgba(30,18,10,.6)'; g.fillRect(i * pw, 0, 3, 1024); }
  for (let i = 0; i < 9; i++) { const x = r() * 1024, y = r() * 1024, R = 30 + r() * 90; const gr = g.createRadialGradient(x, y, 2, x, y, R); gr.addColorStop(0, 'rgba(25,18,12,.32)'); gr.addColorStop(1, 'rgba(25,18,12,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  speck(g, 1024, 1024, 3000, ['rgba(0,0,0,.08)', 'rgba(255,230,200,.06)'], r, 1, 3); return c; };
// riveted steel plate
export const steelPlate = (seed = 4, base = '#8d969e', cells = 2) => { const [c, g] = cv(512, 512), r = rng(seed); vgrad(g, 512, 512, shade(base, 1.08), shade(base, 0.9));
  for (let i = 0; i < 512; i += 2) { g.fillStyle = `rgba(255,255,255,${r() * 0.04})`; g.fillRect(0, i, 512, 1); }
  const s = 512 / cells; for (let i = 0; i <= cells; i++) { g.fillStyle = 'rgba(20,24,30,.55)'; g.fillRect(i * s - 2, 0, 4, 512); g.fillRect(0, i * s - 2, 512, 4); }
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) for (let k = 0; k < 6; k++) for (const [dx, dy] of [[k / 5, 0], [k / 5, 1], [0, k / 5], [1, k / 5]]) { const x = i * s + 14 + dx * (s - 28), y = j * s + 14 + dy * (s - 28);
    g.fillStyle = 'rgba(20,24,30,.5)'; g.beginPath(); g.arc(x + 1.5, y + 1.5, 5, 0, 7); g.fill(); g.fillStyle = shade(base, 1.25); g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = r() * 512; const gr = g.createLinearGradient(0, r() * 300, 0, 512); gr.addColorStop(0, 'rgba(110,70,40,0)'); gr.addColorStop(1, 'rgba(110,70,40,.22)'); g.fillStyle = gr; g.fillRect(x, 0, 4 + r() * 12, 512); }
  return c; };
// green chalkboard with equations and a waveguide sketch
export const chalkboard = (seed = 5) => { const [c, g] = cv(1024, 512), r = rng(seed); g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; g.beginPath(); g.ellipse(r() * 1024, r() * 512, 60 + r() * 160, 20 + r() * 40, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(240,240,230,.85)'; g.fillStyle = 'rgba(240,240,230,.88)'; g.lineWidth = 4; g.font = '52px "Comic Relief", "DejaVu Sans"';
  g.fillText('λ = c / f', 40, 90); g.fillText('f ≈ 3 000 000 000 Hz', 40, 170); g.fillText('E = h·ν', 40, 250); g.font = '40px "Comic Relief", "DejaVu Sans"'; g.fillText('P = V·I', 60, 330); g.fillText('10 cm  →  radar!', 40, 420);
  g.beginPath(); for (let x = 560; x < 980; x += 4) g.lineTo(x, 120 + 50 * Math.sin((x - 560) / 30)); g.stroke();
  g.strokeRect(600, 230, 160, 160); g.beginPath(); g.arc(680, 310, 50, 0, 7); g.stroke(); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.beginPath(); g.moveTo(680 + Math.cos(a) * 50, 310 + Math.sin(a) * 50); g.lineTo(680 + Math.cos(a) * 75, 310 + Math.sin(a) * 75); g.stroke(); }
  g.beginPath(); g.moveTo(760, 310); g.lineTo(950, 310); g.lineTo(950, 260); g.stroke(); g.font = '34px "Comic Relief", "DejaVu Sans"'; g.fillText('magnetron', 610, 440); g.fillText('?!', 940, 230);
  g.fillStyle = '#6a4a2a'; g.fillRect(0, 490, 1024, 22); g.fillStyle = '#f4f2ea'; g.fillRect(200, 482, 30, 8); g.fillRect(260, 484, 22, 7); return c; };
// propaganda-style factory poster (original wording)
export const poster = (title = 'BUILD RADAR', sub = 'EVERY TUBE COUNTS', bg = '#c0392b', fg = '#f6eed8', seed = 6) => { const [c, g] = cv(512, 720), r = rng(seed); g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, 512, 720);
  g.fillStyle = bg; g.fillRect(20, 20, 472, 680); g.fillStyle = '#1f3a66'; g.beginPath(); g.arc(256, 330, 150, 0, 7); g.fill();
  g.strokeStyle = fg; g.lineWidth = 10; for (let k = 1; k <= 3; k++) { g.beginPath(); g.arc(256, 400, 60 + k * 45, -2.4, -0.74); g.stroke(); }
  g.fillStyle = fg; g.beginPath(); g.moveTo(200, 430); g.lineTo(312, 430); g.lineTo(256, 380); g.fill(); g.fillRect(246, 420, 20, 60);
  g.font = '92px Anton'; g.textAlign = 'center'; g.fillText(title, 256, 150); g.font = '46px Anton'; g.fillText(sub, 256, 600);
  speck(g, 512, 720, 900, ['rgba(0,0,0,.08)', 'rgba(255,255,255,.08)'], r, 1, 4); return c; };
export const blueprint = (seed = 7) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#244a8a'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1; for (let i = 0; i < 512; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
  g.strokeStyle = 'rgba(240,248,255,.85)'; g.lineWidth = 3; g.strokeRect(80, 120, 220, 220); g.beginPath(); g.arc(190, 230, 70, 0, 7); g.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(190 + Math.cos(a) * 70, 230 + Math.sin(a) * 70); g.lineTo(190 + Math.cos(a) * 100, 230 + Math.sin(a) * 100); g.stroke(); }
  g.beginPath(); g.moveTo(300, 230); g.lineTo(450, 230); g.lineTo(450, 160); g.stroke(); g.font = '26px "DejaVu Sans Mono"'; g.fillStyle = 'rgba(240,248,255,.85)'; g.fillText('CAVITY MAGNETRON', 80, 400); g.fillText('2450 Mc/s', 80, 440); return c; };
// checker floor
export const checker = (a = '#f2ede2', b = '#2a3a4a', n = 8, seed = 8) => { const [c, g] = cv(512, 512), r = rng(seed), s = 512 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? b : a; g.fillRect(i * s, j * s, s, s); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(i * s + 4, j * s + 4, s - 8, 6); }
  g.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i <= n; i++) { g.fillRect(i * s - 1, 0, 2, 512); g.fillRect(0, i * s - 1, 512, 2); } speck(g, 512, 512, 1500, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.05)'], r, 1, 3); return c; };
// glossy subway tile
export const subway = (base = '#f4f2ec', grout = '#b8b2a6', seed = 9) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = grout; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) for (let i = -1; i < 5; i++) { const x = i * 128 + (row % 2 ? 64 : 0) + 3, y = row * 32 + 3; const gr = g.createLinearGradient(0, y, 0, y + 26); gr.addColorStop(0, shade(base, 1.04)); gr.addColorStop(1, shade(base, 0.92)); g.fillStyle = gr; g.fillRect(x, y, 122, 26); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 6, y + 3, 50 + r() * 40, 3); }
  return c; };
// polished marble / terrazzo floor with a border pattern
export const marble = (seed = 10, base = '#e6dccb', vein = '#b8a88e') => { const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = shade(base, 0.92 + r() * 0.12); g.fillRect(i * 256 + 3, j * 256 + 3, 250, 250);
    for (let v = 0; v < 3; v++) { g.strokeStyle = hexA(vein, 0.25 + r() * 0.3); g.lineWidth = 1 + r() * 3; g.beginPath(); let x = i * 256 + r() * 256, y = j * 256; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 70; y += 32; g.lineTo(Math.max(i * 256, Math.min(i * 256 + 256, x)), y); } g.stroke(); } }
  g.fillStyle = 'rgba(60,50,40,.35)'; for (let i = 0; i <= 4; i++) { g.fillRect(i * 256 - 2, 0, 4, 1024); g.fillRect(0, i * 256 - 2, 1024, 4); }
  g.fillStyle = 'rgba(140,70,50,.5)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.save(); g.translate(i * 256 + 128, j * 256 + 128); g.rotate(Math.PI / 4); g.fillRect(-16, -16, 32, 32); g.restore(); }
  speck(g, 1024, 1024, 4000, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.08)', hexA(vein, 0.15)], r, 1, 3); return c; };
// limestone ashlar wall
export const ashlar = (seed = 11, base = '#d8ccb2') => { const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = shade(base, 0.7); g.fillRect(0, 0, 1024, 1024);
  for (let row = 0; row < 8; row++) { let x = row % 2 ? -100 : 0; while (x < 1024) { const w = 180 + r() * 140; g.fillStyle = shade(base, 0.9 + r() * 0.16); g.fillRect(x + 4, row * 128 + 4, w - 8, 120); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 4, row * 128 + 4, w - 8, 6); x += w; } }
  speck(g, 1024, 1024, 6000, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.07)', 'rgba(120,100,70,.08)'], r, 1, 3); return c; };
// riveted pipe interior (wet, rust streaks), tiles along the length
export const pipeIn = (seed = 12) => { const [c, g] = cv(512, 512), r = rng(seed); vgrad(g, 512, 512, '#5a5248', '#3e3832');
  for (let i = 0; i < 512; i += 128) { g.fillStyle = 'rgba(20,16,12,.6)'; g.fillRect(i, 0, 6, 512); for (let y = 8; y < 512; y += 32) { g.fillStyle = '#7a7064'; g.beginPath(); g.arc(i + 16, y, 5, 0, 7); g.fill(); } }
  for (let i = 0; i < 40; i++) { const x = r() * 512; g.fillStyle = `rgba(150,80,40,${0.1 + r() * 0.2})`; g.fillRect(x, 0, 3 + r() * 10, 512); }
  speck(g, 512, 512, 2000, ['rgba(255,255,255,.08)', 'rgba(0,0,0,.12)'], r, 1, 3); return c; };
// tar-paper roof
export const tarRoof = (seed = 13) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#4a4648'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 64) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y, 512, 4); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(0, y + 4, 512, 3); }
  speck(g, 512, 512, 4000, ['rgba(0,0,0,.15)', 'rgba(255,255,255,.08)', 'rgba(120,110,100,.15)'], r, 1, 3); return c; };
// cabinet wood (warm, vertical grain)
export const woodGrain = (seed = 14, base = '#8a5a34') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(40,22,10,${0.05 + r() * 0.12})`; g.lineWidth = 1 + r() * 3; g.beginPath(); const x0 = r() * 512; g.moveTo(x0, 0); g.bezierCurveTo(x0 + (r() - 0.5) * 40, 170, x0 + (r() - 0.5) * 40, 340, x0 + (r() - 0.5) * 20, 512); g.stroke(); }
  speck(g, 512, 512, 1200, ['rgba(0,0,0,.06)', 'rgba(255,220,180,.06)'], r, 1, 3); return c; };
export const asphalt = (seed = 15, base = '#4a4a4e') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); speck(g, 512, 512, 9000, ['rgba(0,0,0,.18)', 'rgba(255,255,255,.08)', 'rgba(120,110,100,.14)'], r, 1, 3);
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(20,20,20,.35)'; g.lineWidth = 2; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 60; y += (r() - 0.5) * 60; g.lineTo(x, y); } g.stroke(); } return c; };
export const grass = (seed = 16, base = '#6a9a3e') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 50; i++) { const x = r() * 512, y = r() * 512, R = 30 + r() * 70; const gr = g.createRadialGradient(x, y, 2, x, y, R); gr.addColorStop(0, r() < 0.5 ? 'rgba(40,80,20,.25)' : 'rgba(200,220,90,.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  for (let i = 0; i < 5000; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(40,80,20,.35)' : 'rgba(170,210,90,.3)'; g.lineWidth = 1.2; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - 4 - r() * 6); g.stroke(); } return c; };
export const leaves = (seed = 17, base = '#c8782a') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = ['#e8a030', '#b8521e', '#d8902a', '#8a3a1a', '#f2c040'][Math.floor(r() * 5)]; g.beginPath(); g.ellipse(r() * 512, r() * 512, 6 + r() * 8, 4 + r() * 5, r() * 3, 0, 7); g.fill(); } return c; };
export const water = (seed = 18) => { const [c, g] = cv(512, 512), r = rng(seed); vgrad(g, 512, 512, '#3f6f9a', '#2f5a80'); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(220,240,255,${0.1 + r() * 0.3})`; g.fillRect(r() * 512, r() * 512, 20 + r() * 60, 2 + r() * 2); } return c; };
// kitchen wall paint with a faint pattern
export const wallPaint = (seed = 19, base = '#dfe8e4', accent = '#cfdcd6') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); g.fillStyle = accent; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 24, 512); speck(g, 512, 512, 900, ['rgba(0,0,0,.03)', 'rgba(255,255,255,.05)'], r, 1, 3); return c; };
// countertop (speckled stone)
export const counter = (seed = 20, base = '#3a3a40') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); speck(g, 512, 512, 7000, ['rgba(255,255,255,.18)', 'rgba(0,0,0,.25)', 'rgba(200,180,150,.15)'], r, 1, 4); return c; };
// clapboard siding (houses / schoolhouse)
export const siding = (seed = 21, base = '#c8d8e0') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) { const gr = g.createLinearGradient(0, y, 0, y + 32); gr.addColorStop(0, shade(base, 0.8)); gr.addColorStop(0.2, shade(base, 1.05)); gr.addColorStop(1, shade(base, 0.95)); g.fillStyle = gr; g.fillRect(0, y, 512, 32); }
  speck(g, 512, 512, 1500, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.06)'], r, 1, 3); return c; };
export const shingle = (seed = 22, base = '#5a4a48') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = shade(base, 0.6); g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) { const off = row % 2 ? 32 : 0; for (let i = -1; i < 9; i++) { g.fillStyle = shade(base, 0.85 + r() * 0.3); g.fillRect(i * 64 + off + 2, row * 32 + 2, 60, 30); } } return c; };
// metal box interior with wave-scorch rings (prototype oven)
export const cavity = (seed = 23) => { const [c, g] = cv(512, 512), r = rng(seed); vgrad(g, 512, 512, '#b8c0c8', '#8a929a'); for (let i = 0; i < 512; i += 3) { g.fillStyle = `rgba(255,255,255,${r() * 0.05})`; g.fillRect(0, i, 512, 1); }
  for (let y = 40; y < 512; y += 60) for (let x = 40; x < 512; x += 60) { g.fillStyle = 'rgba(30,34,40,.35)'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } g.strokeStyle = 'rgba(40,40,46,.6)'; g.lineWidth = 6; g.strokeRect(3, 3, 506, 506); return c; };
// vending machine front
export const vending = () => { const [c, g] = cv(512, 1024); vgrad(g, 512, 1024, '#c0392b', '#8a2420'); g.fillStyle = '#f6eed8'; g.fillRect(30, 30, 452, 190); g.fillStyle = '#c0392b'; g.textAlign = 'center'; g.font = '110px Anton'; g.fillText('HOT DOGS', 256, 150); g.font = '44px Anton'; g.fillStyle = '#1f3a66'; g.fillText('COOKED BY RADAR!', 256, 205);
  g.fillStyle = '#2a2a30'; g.fillRect(60, 280, 392, 300); g.fillStyle = '#f2c230'; g.fillRect(70, 290, 372, 280); g.fillStyle = '#2a2a30'; g.fillRect(80, 300, 352, 260); // window frame (lit in 3D)
  g.fillStyle = '#e8dcc0'; g.fillRect(60, 640, 392, 60); g.fillStyle = '#2a2a30'; g.font = '40px Anton'; g.fillText('INSERT COIN', 256, 685); g.fillStyle = '#d4a84a'; g.beginPath(); g.arc(256, 760, 34, 0, 7); g.fill(); g.fillStyle = '#2a2a30'; g.fillRect(246, 740, 20, 40);
  g.fillStyle = '#1a1a1e'; g.fillRect(140, 840, 232, 100); g.strokeStyle = '#d4a84a'; g.lineWidth = 8; g.strokeRect(140, 840, 232, 100); return c; };
// giant early oven cabinet front
export const ovenFront = () => { const [c, g] = cv(512, 1024); vgrad(g, 512, 1024, '#c8ccd0', '#9aa0a8'); for (let i = 0; i < 1024; i += 3) { g.fillStyle = `rgba(255,255,255,${0.03 + (i % 9 ? 0 : 0.04)})`; g.fillRect(0, i, 512, 1); }
  g.fillStyle = '#2a2e34'; g.fillRect(40, 40, 432, 120); g.fillStyle = '#e8c45a'; g.textAlign = 'center'; g.font = '84px Anton'; g.fillText('RADAR OVEN', 256, 130);
  g.fillStyle = '#6a7078'; g.fillRect(60, 220, 392, 330); g.fillStyle = '#3a3e46'; g.fillRect(76, 236, 360, 298);
  for (let k = 0; k < 4; k++) { g.fillStyle = '#2a2e34'; g.beginPath(); g.arc(120 + k * 90, 640, 30, 0, 7); g.fill(); g.fillStyle = '#e8e4da'; g.beginPath(); g.arc(120 + k * 90, 640, 20, 0, 7); g.fill(); g.strokeStyle = '#c0392b'; g.lineWidth = 5; g.beginPath(); g.moveTo(120 + k * 90, 640); g.lineTo(120 + k * 90 + 14 * Math.cos(k), 640 - 14 * Math.sin(k + 1)); g.stroke(); }
  for (let y = 720; y < 980; y += 22) { g.fillStyle = 'rgba(30,34,40,.5)'; g.fillRect(70, y, 372, 8); } return c; };
// modern microwave front
export const microFront = () => { const [c, g] = cv(1024, 512); g.fillStyle = '#2a2c30'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#3a3e44'; g.fillRect(16, 16, 992, 480);
  g.fillStyle = '#121418'; g.fillRect(40, 40, 700, 432); g.fillStyle = '#1a1c20'; g.fillRect(780, 40, 210, 432); g.fillStyle = '#5aff9a'; g.font = '64px "DejaVu Sans Mono"'; g.textAlign = 'center'; g.fillText('0:42', 885, 130);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { g.fillStyle = '#4a4e56'; g.fillRect(800 + j * 64, 180 + i * 64, 52, 48); } g.fillStyle = '#c0c4ca'; g.fillRect(800, 440, 180, 20); return c; };
// food textures
export const sausage = (seed = 24) => { const [c, g] = cv(256, 256), r = rng(seed); vgrad(g, 256, 256, '#d0644a', '#a8402e'); speck(g, 256, 256, 400, ['rgba(255,230,200,.15)', 'rgba(80,20,10,.15)'], r, 1, 3); return c; };
// school slate / small chalk sign
export const slate = (text = 'SCHOOL', seed = 25) => { const [c, g] = cv(512, 256); g.fillStyle = '#6a4a2a'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#2a3430'; g.fillRect(18, 18, 476, 220); g.fillStyle = 'rgba(240,240,230,.9)'; g.font = '96px "Comic Relief", "DejaVu Sans"'; g.textAlign = 'center'; g.fillText(text, 256, 160); return c; };
