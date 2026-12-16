// Whittier painters: snow, tower facade (+ lit-window emissive), concrete, asphalt, tunnel rock, rooms, signs.
import { rng } from './paint.js';
export const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const speck = (g, W, H, n, cols, r, smin = 1, smax = 3) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; const s = smin + r() * (smax - smin); g.fillRect(r() * W, r() * H, s, s); } };

export const snow = (seed = 3) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#eef3f8'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, rx = 30 + r() * 90, ry = 10 + r() * 30; const gr = g.createRadialGradient(x, y, 2, x, y, rx); gr.addColorStop(0, r() < 0.5 ? 'rgba(200,215,235,.45)' : 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, r() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 900, ['#ffffff', '#dfe8f2', '#d0dceb'], r, 1, 3); return c; };
export const concrete = (seed = 5, base = '#d9d2c2') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  speck(g, 512, 512, 2600, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.08)', 'rgba(90,80,70,.08)'], r, 1, 4);
  g.strokeStyle = 'rgba(60,50,40,.25)'; g.lineWidth = 3; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let i = 0; i < 14; i++) { const x = r() * 512, y = r() * 512; const gr = g.createLinearGradient(x, y, x, y + 90); gr.addColorStop(0, 'rgba(80,70,60,.14)'); gr.addColorStop(1, 'rgba(80,70,60,0)'); g.fillStyle = gr; g.fillRect(x, y, 6 + r() * 10, 90); } return c; };
export const asphalt = (seed = 7) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#3c3f46'; g.fillRect(0, 0, 512, 512); speck(g, 512, 512, 4000, ['#2c2f35', '#4c5058', '#555a62'], r, 1, 3);
  g.fillStyle = 'rgba(240,245,250,.55)'; for (let i = 0; i < 40; i++) g.fillRect(r() * 512, r() < 0.5 ? r() * 40 : 472 + r() * 40, 20 + r() * 40, 4 + r() * 8); return c; };
export const tunnelRock = (seed = 9) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#6a6258'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 140; i++) { const x = r() * 512, y = r() * 512, s = 20 + r() * 60; g.fillStyle = ['#7a7266', '#5a5248', '#867c6e', '#625a50'][Math.floor(r() * 4)]; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28, d = s * (0.6 + r() * 0.5); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(30,24,20,.35)'; g.lineWidth = 2; g.stroke(); }
  speck(g, 512, 512, 1500, ['rgba(0,0,0,.15)', 'rgba(255,240,220,.1)'], r, 1, 3); return c; };
export const blocks = (seed = 11, base = '#f2e6c8', line = 'rgba(120,100,70,.35)') => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  speck(g, 512, 512, 1600, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.12)'], r, 1, 3); g.strokeStyle = line; g.lineWidth = 4;
  for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64) % 2 ? 64 : 0; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } return c; };
export const wallPaper = (seed, a, b) => { const [c, g] = cv(256, 256), r = rng(seed); g.fillStyle = a; g.fillRect(0, 0, 256, 256); g.fillStyle = b; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 10, 256);
  speck(g, 256, 256, 400, ['rgba(0,0,0,.04)', 'rgba(255,255,255,.08)'], r, 1, 3); return c; };
export const kidArt = (seed = 4) => { const [c, g] = cv(1024, 256), r = rng(seed); g.fillStyle = '#f7d36a'; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 9; i++) { const x = 20 + i * 112, y = 30 + r() * 40; g.fillStyle = '#ffffff'; g.fillRect(x, y, 90, 120); g.strokeStyle = '#3a2a20'; g.lineWidth = 3; g.strokeRect(x, y, 90, 120);
    const col = ['#e74c3c', '#2f6fae', '#3f9a5a', '#8e44ad', '#f39c12'][i % 5]; g.fillStyle = col; g.beginPath(); g.arc(x + 45, y + 50, 24, 0, 7); g.fill(); g.fillRect(x + 40, y + 72, 10, 36); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(x + 75, y + 18, 10, 0, 7); g.fill(); }
  return c; };
export const poBoxes = () => { const [c, g] = cv(512, 256); g.fillStyle = '#8a6a3a'; g.fillRect(0, 0, 512, 256); for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) { const X = 8 + x * 50, Y = 8 + y * 62; g.fillStyle = '#d4a84a'; g.fillRect(X, Y, 44, 54); g.fillStyle = '#5a4020'; g.fillRect(X + 6, Y + 8, 32, 26); g.fillStyle = '#2a1a0a'; g.font = '14px "DejaVu Sans"'; g.fillText(String(100 + y * 10 + x), X + 8, Y + 50); } return c; };
export const shelfFront = (seed = 13) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#e8e4da'; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 4; row++) { const y0 = row * 128; g.fillStyle = '#9aa1a8'; g.fillRect(0, y0 + 112, 512, 16); let x = 6; while (x < 500) { const w = 18 + r() * 34, h = 40 + r() * 60; g.fillStyle = ['#e74c3c', '#2f6fae', '#f2c230', '#3f9a5a', '#ff7a1a', '#8e44ad', '#f4f1ea', '#c0392b'][Math.floor(r() * 8)]; g.fillRect(x, y0 + 112 - h, w, h); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 3, y0 + 112 - h + 6, w - 6, 6); g.strokeStyle = 'rgba(30,20,20,.5)'; g.lineWidth = 2; g.strokeRect(x, y0 + 112 - h, w, h); x += w + 3; } }
  return c; };
export const stained = (seed = 17) => { const [c, g] = cv(256, 512), r = rng(seed); g.fillStyle = '#241726'; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 40; i++) { g.fillStyle = ['#e74c3c', '#2f6fae', '#f2c230', '#3f9a5a', '#8e44ad', '#5fd0e0'][Math.floor(r() * 6)]; const x = 16 + Math.floor(r() * 7) * 32, y = 16 + Math.floor(r() * 15) * 32; g.fillRect(x, y, 28, 28); }
  g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.moveTo(10, 512); g.lineTo(10, 128); g.arc(128, 128, 118, Math.PI, 0); g.lineTo(246, 512); g.fill(); return c; };
export const textSign = (text, bg = '#2c3e5c', fg = '#ffffff', w = 1024, h = 256, font = 'Anton', sub = '') => { const [c, g] = cv(w, h); g.fillStyle = bg; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 26); g.fill(); g.strokeStyle = fg; g.lineWidth = 10; g.beginPath(); g.roundRect(20, 20, w - 40, h - 40, 18); g.stroke();
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = h * (sub ? 0.42 : 0.56); g.font = `${s}px "${font}"`; while (g.measureText(text).width > w - 90) { s -= 4; g.font = `${s}px "${font}"`; } g.fillText(text, w / 2, h * (sub ? 0.4 : 0.52)); if (sub) { g.font = `${h * 0.2}px "${font}"`; g.fillText(sub, w / 2, h * 0.75); } return c; };
/** Front facade of the tower (24 m x 46 m): 14 floors x 12 windows; returns [colour, emissive] canvases. */
export const facade = (seed = 21) => { const W = 1200, H = 2300, [c, g] = cv(W, H), [e, ge] = cv(W, H), r = rng(seed); const ppm = 50;
  const cg = g.createLinearGradient(0, 0, 0, H); cg.addColorStop(0, '#efe7d6'); cg.addColorStop(1, '#ddd3be'); g.fillStyle = cg; g.fillRect(0, 0, W, H); ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);
  speck(g, W, H, 9000, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.1)', 'rgba(120,100,80,.07)'], r, 1, 4);
  const top = H - 14 * 3.2 * ppm; // floors measured from bottom
  for (let k = 0; k < 14; k++) { const y1 = H - k * 3.2 * ppm, y0 = y1 - 3.2 * ppm;
    g.fillStyle = '#8a6a52'; g.fillRect(0, y1 - 14, W, 14); // floor band
    for (let i = 0; i < 12; i++) { const x0 = 18 + i * 100, wx = 64, wy = 86, yy = y0 + 42; g.fillStyle = '#6a5a4a'; g.fillRect(x0 - 5, yy - 5, wx + 10, wy + 14);
      const lit = r() < 0.86, warm = ['#ffd27a', '#ffc864', '#ffe6a8', '#ffb35a'][Math.floor(r() * 4)];
      const gg = g.createLinearGradient(0, yy, 0, yy + wy); gg.addColorStop(0, '#9fb6cc'); gg.addColorStop(1, '#5a7088'); g.fillStyle = gg; g.fillRect(x0, yy, wx, wy); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x0 + 6, yy + 6, 10, wy - 20);
      g.fillStyle = '#efe7d6'; g.fillRect(x0 + wx / 2 - 3, yy, 6, wy); g.fillStyle = '#f4efe4'; g.fillRect(x0 - 8, yy + wy + 4, wx + 16, 8);
      if (lit) { ge.fillStyle = warm; ge.fillRect(x0, yy, wx, wy); ge.fillStyle = 'rgba(0,0,0,.35)'; ge.fillRect(x0 + wx / 2 - 3, yy, 6, wy); if (r() < 0.5) { ge.fillStyle = 'rgba(60,30,10,.45)'; ge.fillRect(x0, yy, wx * (0.2 + r() * 0.3), wy); } }
    } }
  g.fillStyle = '#7a2c26'; g.fillRect(0, 0, W, top + 30); return [c, e]; };
/** Facade for the far wings / other buildings: generic dark windows */
export const ruinFacade = (seed = 23) => { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#9a9690'; g.fillRect(0, 0, 512, 512); speck(g, 512, 512, 3000, ['rgba(0,0,0,.1)', 'rgba(255,255,255,.08)', 'rgba(90,60,40,.12)'], r, 1, 5);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = '#2a2a2e'; g.fillRect(24 + x * 128, 30 + y * 128, 80, 70); }
  for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(60,40,30,.25)'; g.fillRect(r() * 512, r() * 512, 4 + r() * 6, 60 + r() * 100); } return c; };
export const houseWall = (seed, base) => { const [c, g] = cv(256, 256), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 3; for (let y = 0; y < 256; y += 21) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  speck(g, 256, 256, 500, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.1)'], r, 1, 3); return c; };
