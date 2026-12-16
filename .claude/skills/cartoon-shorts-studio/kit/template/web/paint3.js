// Painted textures for "The Island That Was Never There". Deterministic, flat-with-dark-seams style, high res.
import { rng } from './paint.js';
export const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const blot = (g, r, w, h, n, col, rad = [4, 30]) => { for (let i = 0; i < n; i++) { g.fillStyle = col(r()); g.beginPath(); g.ellipse(r() * w, r() * h, rad[0] + r() * rad[1], rad[0] + r() * rad[1] * 0.7, r() * 3, 0, 7); g.fill(); } };
const fitFont = (g, text, maxW, size, font) => { let s = size; g.font = `${s}px "${font}"`; while (g.measureText(text).width > maxW && s > 10) { s -= 2; g.font = `${s}px "${font}"`; } return s; };

// ---------------- geography (lon E, lat S) ----------------
export const GEO = {
  lon0: 140, lon1: 172, lat0: 6, lat1: 30,
  aus: [[140, 32], [140, 17.4], [140.8, 17.4], [141.5, 16.2], [141.6, 13.6], [141.8, 12.4], [142.1, 11.1], [142.5, 10.7], [142.8, 11.0], [143.3, 12.3], [143.6, 13.8], [144.4, 14.3], [145.3, 14.9], [145.4, 16.3], [145.9, 17.2], [146.1, 18.3], [146.4, 19.0], [147.6, 19.4], [148.6, 20.1], [149.3, 21.0], [149.8, 22.2], [150.7, 22.5], [151.2, 23.6], [152.1, 24.6], [152.9, 25.3], [153.2, 26.3], [153.5, 27.6], [153.6, 28.9], [153.2, 30.4], [153.0, 32]],
  png: [[140, 4], [140, 9.1], [141.6, 9.2], [142.8, 9.3], [143.6, 8.6], [144.4, 7.6], [145.4, 7.9], [146.3, 8.6], [147.0, 9.3], [147.8, 10.1], [149.0, 10.4], [150.4, 10.6], [150.9, 10.3], [150.1, 9.4], [151, 4]],
  ncal: [[163.95, 20.05], [164.6, 20.3], [165.4, 20.9], [166.2, 21.45], [166.9, 22.0], [167.15, 22.4], [166.8, 22.62], [166.2, 22.3], [165.4, 21.8], [164.6, 21.15], [164.1, 20.75], [163.85, 20.4]],
  loyal: [[[167.3, 20.7], [167.6, 20.9], [167.4, 21.1]], [[167.8, 21.3], [168.2, 21.5], [167.9, 21.7]], [[166.4, 20.4], [166.6, 20.6], [166.45, 20.75]]],
  vanu: [[166.6, 14.9, 0.5], [167.2, 15.4, 0.35], [167.9, 16.2, 0.3], [168.2, 17.7, 0.35], [169.2, 18.8, 0.3], [169.3, 19.5, 0.25], [167.5, 13.8, 0.25]],
  solom: [[[155.3, 6], [156.6, 6.8], [157.3, 8.2], [156.2, 7.4]], [[158.3, 8.0], [159.8, 8.8], [160.5, 9.6], [159.4, 9.0]], [[160.0, 9.2], [161.0, 9.7], [161.4, 10.4], [160.4, 10.0]], [[161.3, 9.4], [162.3, 10.4], [161.8, 10.6]]],
  chest: [158.4, 19.9], sandy: [159.93, 19.22],
};
export const proj = (lon, lat, W, H) => [(lon - GEO.lon0) / (GEO.lon1 - GEO.lon0) * W, (lat - GEO.lat0) / (GEO.lat1 - GEO.lat0) * H];
// Sandy Island shape (as charted): a long thin N-S sliver ~25 x 5 km. In degrees around its centre.
export const SANDY = (() => { const pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); pts.push([0.026 * c * (1 + 0.25 * s), 0.115 * s + 0.01 * c * c]); } return pts; })();
const path = (g, pts, W, H, close = true) => { g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = proj(lo, la, W, H); i ? g.lineTo(x, y) : g.moveTo(x, y); }); if (close) g.closePath(); };
const sandyPath = (g, W, H, k = 1) => { g.beginPath(); SANDY.forEach(([a, b], i) => { const [x, y] = proj(GEO.sandy[0] + a * k, GEO.sandy[1] + b * k, W, H); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); };

// ---------------- paper & parchment ----------------
export function parchment(seed = 1, w = 1024, h = 1024, base = [40, 48, 82]) {
  const [c, g] = cv(w, h), r = rng(seed);
  g.fillStyle = hsl(...base); g.fillRect(0, 0, w, h);
  blot(g, r, w, h, 260, (k) => hsl(base[0] - 4 + k * 8, base[1], base[2] - 6 + k * 8, 0.12), [20, 120]);
  blot(g, r, w, h, 40, () => hsl(30, 45, 55, 0.1), [30, 90]);
  for (let i = 0; i < 2200; i++) { g.fillStyle = hsl(32, 30, 40 + r() * 30, 0.18); g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
  const v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
  v.addColorStop(0, 'rgba(90,60,20,0)'); v.addColorStop(1, 'rgba(90,55,20,.45)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
  return c;
}
const compassRose = (g, x, y, R, col = '#5a3a1e', acc = '#a8322c') => {
  g.save(); g.translate(x, y); g.strokeStyle = col; g.lineWidth = R * 0.012;
  for (const rr_ of [R, R * 0.94, R * 0.55]) { g.beginPath(); g.arc(0, 0, rr_, 0, 7); g.stroke(); }
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, L = i % 8 === 0 ? R : i % 4 === 0 ? R * 0.75 : i % 2 === 0 ? R * 0.6 : R * 0.45, wd = i % 8 === 0 ? 0.12 : 0.07;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.lineTo(Math.cos(a + s * wd) * L * 0.25, Math.sin(a + s * wd) * L * 0.25); g.closePath(); g.fillStyle = (s > 0) === (i % 2 === 0) ? col : (i % 8 === 0 ? acc : '#e8d6a8'); g.fill(); g.stroke(); } }
  g.font = `bold ${R * 0.2}px "Cardo"`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', 0, -R * 1.13);
  g.restore();
};
const rhumbs = (g, x, y, W, H, col) => { g.save(); g.strokeStyle = col; g.lineWidth = 1.6; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * W * 2, y + Math.sin(a) * W * 2); g.stroke(); } g.restore(); };
const hatchCoast = (g, pts, W, H, col, n = 4, step = 9) => { g.save(); for (let k = 1; k <= n; k++) { g.strokeStyle = col.replace('A', String(0.5 / k)); g.lineWidth = 2; g.setLineDash([]); path(g, pts, W, H); g.translate(0, 0); g.lineWidth = 2 + k * step; g.globalAlpha = 0.18 / k; g.stroke(); } g.restore(); };

/** Old 1800s chart of the Coral Sea. st: {island: 0..1 (1 = fully drawn), ring: 0..1 red circle, glow:0..1, label:bool, copies:int, frame:bool} */
export function drawOldChart(c, st = {}) {
  const g = c.getContext('2d'), W = c.width, H = c.height;
  g.drawImage(parchment(11, W, H), 0, 0);
  const ink = '#4a2e16';
  // graticule
  g.strokeStyle = 'rgba(74,46,22,.35)'; g.lineWidth = 2;
  for (let lo = 140; lo <= 172; lo += 5) { const [x] = proj(lo, 0, W, H); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let la = 10; la <= 30; la += 5) { const [, y] = proj(0, la, W, H); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  rhumbs(g, ...proj(156, 24.5, W, H), W, H, 'rgba(120,60,30,.16)');
  // land
  for (const poly of [GEO.aus, GEO.png, GEO.ncal]) {
    for (let k = 6; k >= 1; k--) { path(g, poly, W, H); g.strokeStyle = `rgba(74,46,22,${0.05 + 0.02 * (6 - k)})`; g.lineWidth = k * W / 260; g.stroke(); }
    path(g, poly, W, H); g.fillStyle = '#d9c28a'; g.fill(); g.strokeStyle = ink; g.lineWidth = W / 500; g.stroke();
  }
  for (const poly of [...GEO.loyal, ...GEO.solom]) { path(g, poly, W, H); g.fillStyle = '#d9c28a'; g.fill(); g.strokeStyle = ink; g.lineWidth = W / 700; g.stroke(); }
  for (const [lo, la, rad] of GEO.vanu) { const [x, y] = proj(lo, la, W, H); g.beginPath(); g.ellipse(x, y, rad * W / 32 * 0.4, rad * W / 32, 0.3, 0, 7); g.fillStyle = '#d9c28a'; g.fill(); g.strokeStyle = ink; g.stroke(); }
  // hachured hills on land
  const r = rng(4); g.strokeStyle = 'rgba(74,46,22,.55)'; g.lineWidth = W / 900;
  for (let i = 0; i < 90; i++) { const lo = 141 + r() * 11, la = 15 + r() * 15; if (lo > 145 + (la - 15) * 0.5) continue; const [x, y] = proj(lo, la, W, H); g.beginPath(); g.arc(x, y + 8, W / 160, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  // reefs (dotted)
  g.fillStyle = 'rgba(74,46,22,.7)'; for (let la = 11; la < 24; la += 0.18) { const lo = 144.2 + (la - 11) * 0.42 + 0.5 * Math.sin(la * 3), [x, y] = proj(lo, la, W, H); g.beginPath(); g.arc(x, y, W / 600, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const [x, y] = proj(GEO.chest[0] + Math.cos(i) * 0.5 * (i % 3) / 2, GEO.chest[1] + Math.sin(i * 1.7) * 0.6, W, H); g.beginPath(); g.arc(x, y, W / 700, 0, 7); g.fill(); }
  // soundings
  g.font = `${W / 95}px "Crimson Text"`; g.fillStyle = 'rgba(74,46,22,.75)'; g.textAlign = 'center';
  for (let i = 0; i < 70; i++) { const lo = 150 + r() * 20, la = 9 + r() * 20, [x, y] = proj(lo, la, W, H); if (Math.hypot(lo - 159.9, la - 19.2) < 1.2) continue; g.fillText(String(500 + Math.floor(r() * 30) * 50), x, y); }
  // labels
  const lab = (t, lo, la, sz, it = true, sp = 0.12) => { const [x, y] = proj(lo, la, W, H); g.font = `${it ? 'italic ' : ''}${sz * W / 1000}px "Cardo"`; g.letterSpacing = `${sp * sz}px`; g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); g.letterSpacing = '0px'; };
  lab('AUSTRALIA', 143.0, 23.0, 34, false, 0.3); lab('NEW GUINEA', 145.2, 7.0, 24, false, 0.25); lab('CORAL  SEA', 154.5, 14.0, 44, true, 0.4);
  lab('New Caledonia', 165.0, 23.6, 22); lab('Chesterfield Is.', 158.2, 21.0, 15); lab('New Hebrides', 168.2, 13.0, 18); lab('Solomon Is.', 158.5, 11.6, 18);
  compassRose(g, ...proj(150.5, 25.8, W, H), W * 0.085);
  // cartouche
  { const x = W * 0.66, y = H * 0.8, w = W * 0.3, h = H * 0.14; g.fillStyle = 'rgba(240,226,190,.9)'; rr(g, x, y, w, h, 18); g.fill(); g.strokeStyle = ink; g.lineWidth = 5; g.stroke(); g.lineWidth = 2; rr(g, x + 10, y + 10, w - 20, h - 20, 12); g.stroke();
    g.fillStyle = ink; g.textAlign = 'center'; g.font = `bold ${W * 0.026}px "Cardo"`; g.fillText('A CHART OF THE', x + w / 2, y + h * 0.33); g.font = `bold ${W * 0.036}px "Cardo"`; g.fillText('CORAL SEA', x + w / 2, y + h * 0.62); g.font = `italic ${W * 0.018}px "Cardo"`; g.fillText('surveyed & corrected  MDCCCLXXIX', x + w / 2, y + h * 0.85); }
  // scale bar
  { const [x0, y0] = proj(148, 28.6, W, H), L = W * 0.12; g.fillStyle = ink; for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#f0e2be' : ink; g.fillRect(x0 + i * L / 5, y0, L / 5, 10); } g.strokeStyle = ink; g.strokeRect(x0, y0, L, 10); g.font = `${W * 0.013}px "Cardo"`; g.fillStyle = ink; g.fillText('Nautical Leagues', x0 + L / 2, y0 + 34); }
  // the island
  const isl = st.island ?? 1;
  if (isl > 0) {
    const [sx, sy] = proj(...GEO.sandy, W, H);
    if (st.glow) { const gr = g.createRadialGradient(sx, sy, 2, sx, sy, W * 0.06); gr.addColorStop(0, `rgba(255,214,120,${0.7 * st.glow})`); gr.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = gr; g.fillRect(sx - W * 0.07, sy - W * 0.07, W * 0.14, W * 0.14); }
    g.save(); g.globalAlpha = Math.min(1, isl * 1.2);
    if (isl < 1) { g.beginPath(); g.rect(0, sy - W * 0.03 + (1 - isl) * W * 0.06, W, W); g.clip(); }
    for (let k = 4; k >= 1; k--) { sandyPath(g, W, H, 1 + k * 0.25); g.strokeStyle = `rgba(74,46,22,${0.09})`; g.lineWidth = 2; g.stroke(); }
    sandyPath(g, W, H); g.fillStyle = '#e3c88a'; g.fill(); g.strokeStyle = ink; g.lineWidth = W / 420; g.stroke();
    g.restore();
    if (st.label !== false && isl > 0.6) { g.save(); g.translate(sx + W * 0.012, sy); g.rotate(-1.35); g.font = `italic ${W * 0.017}px "Cardo"`; g.fillStyle = ink; g.textAlign = 'center'; g.fillText('Sandy I.', 0, -W * 0.012); g.restore(); }
  }
  if (st.ring) { const [sx, sy] = proj(...GEO.sandy, W, H); g.strokeStyle = '#c0281e'; g.lineWidth = W / 140; g.lineCap = 'round'; g.beginPath(); g.ellipse(sx, sy, W * 0.034, W * 0.06, 0.1, -1.6, -1.6 + st.ring * Math.PI * 2.1); g.stroke(); }
  if (st.stamp) { g.save(); g.translate(W * 0.25, H * 0.12); g.rotate(-0.12); g.globalAlpha = st.stamp; g.strokeStyle = '#a3222a'; g.fillStyle = '#a3222a'; g.lineWidth = 8; rr(g, -W * 0.16, -H * 0.05, W * 0.32, H * 0.1, 10); g.stroke(); g.font = `bold ${W * 0.04}px "Archivo Black"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(st.stamp_t || 'COPY', 0, 4); g.restore(); }
  // border
  g.strokeStyle = ink; g.lineWidth = W / 120; g.strokeRect(W * 0.02, H * 0.02, W * 0.96, H * 0.96); g.lineWidth = W / 400; g.strokeRect(W * 0.033, H * 0.033, W * 0.934, H * 0.934);
  for (let lo = 145; lo <= 170; lo += 5) { const [x] = proj(lo, 0, W, H); g.font = `${W * 0.012}px "Cardo"`; g.fillStyle = ink; g.textAlign = 'center'; g.fillText(lo + '°E', x, H * 0.028); }
  return c;
}

/** modern hydrographic (navy) chart: white sea, blue shallows, magenta compass, soundings */
export function navyChart(W = 2048, H = 1536) {
  const [c, g] = cv(W, H), r = rng(77);
  g.fillStyle = '#f4f6f2'; g.fillRect(0, 0, W, H);
  // depth tint bands
  for (const [lo0, col] of [[0.8, '#cfe6f2'], [0.35, '#a9d2ea']]) for (const poly of [GEO.aus, GEO.ncal]) { path(g, poly, W, H); g.strokeStyle = col; g.lineWidth = lo0 * W / 18; g.lineJoin = 'round'; g.stroke(); }
  for (const poly of [GEO.aus, GEO.png, GEO.ncal, ...GEO.loyal, ...GEO.solom]) { path(g, poly, W, H); g.fillStyle = '#f2df9c'; g.fill(); g.strokeStyle = '#1e1e1e'; g.lineWidth = 3; g.stroke(); }
  // contours
  g.strokeStyle = 'rgba(40,90,150,.5)'; g.lineWidth = 2; g.setLineDash([14, 8]);
  for (let k = 0; k < 9; k++) { g.beginPath(); for (let i = 0; i <= 60; i++) { const la = 7 + i * 0.4, lo = 147 + k * 2.4 + Math.sin(la * 0.6 + k) * 0.8, [x, y] = proj(lo, la, W, H); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.setLineDash([]);
  g.strokeStyle = 'rgba(30,30,30,.12)'; g.lineWidth = 2; for (let lo = 140; lo <= 172; lo += 2) { const [x] = proj(lo, 0, W, H); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let la = 6; la <= 30; la += 2) { const [, y] = proj(0, la, W, H); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.font = `${W / 120}px "DejaVu Sans"`; g.fillStyle = '#2a3a5a'; g.textAlign = 'center';
  for (let i = 0; i < 160; i++) { const lo = 149 + r() * 21, la = 8 + r() * 21, [x, y] = proj(lo, la, W, H); if (Math.hypot(lo - 159.9, la - 19.2) < 0.6) continue; g.fillText(String(1000 + Math.floor(r() * 40) * 50), x, y); }
  { const [x, y] = proj(159.75, 19.0, W, H); g.font = `bold ${W / 80}px "DejaVu Sans"`; g.fillStyle = '#1a3a7a'; g.fillText('1400', x - 40, y - 50); }
  // magenta compass
  { const [x, y] = proj(152, 24, W, H), R = W * 0.09; g.strokeStyle = '#b0307a'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, R * 0.82, 0, 7); g.stroke();
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, L = i % 9 === 0 ? 0.82 : 0.92; g.beginPath(); g.moveTo(x + Math.cos(a) * R, y + Math.sin(a) * R); g.lineTo(x + Math.cos(a) * R * L, y + Math.sin(a) * R * L); g.stroke(); }
    g.fillStyle = '#b0307a'; g.beginPath(); g.moveTo(x, y - R * 1.15); g.lineTo(x - 14, y - R * 0.95); g.lineTo(x + 14, y - R * 0.95); g.fill(); }
  sandyPath(g, W, H); g.fillStyle = '#f2df9c'; g.fill(); g.strokeStyle = '#1e1e1e'; g.lineWidth = 3; g.stroke();
  { const [x, y] = proj(...GEO.sandy, W, H); g.save(); g.translate(x + 26, y); g.rotate(-Math.PI / 2); g.font = `italic bold ${W / 70}px "DejaVu Serif"`; g.fillStyle = '#1e1e1e'; g.textAlign = 'center'; g.fillText('Sandy I.', 0, 0); g.restore(); }
  g.font = `bold ${W / 40}px "DejaVu Serif"`; g.fillStyle = '#1a3a7a'; g.textAlign = 'left'; g.fillText('CORAL SEA', W * 0.42, H * 0.3);
  g.font = `bold ${W / 60}px "DejaVu Sans"`; g.fillText('HYDROGRAPHIC CHART  No. 2763', W * 0.05, H * 0.95);
  g.strokeStyle = '#1e1e1e'; g.lineWidth = 8; g.strokeRect(12, 12, W - 24, H - 24);
  return c;
}

/** big painted relief map for the flyover (sea, shallows, land colours) */
export function reliefMap(W = 4096, H = 3072) {
  const [c, g] = cv(W, H), r = rng(5);
  const sea = g.createLinearGradient(0, 0, W, H); sea.addColorStop(0, '#2f7fb8'); sea.addColorStop(0.5, '#23639e'); sea.addColorStop(1, '#1c4f86'); g.fillStyle = sea; g.fillRect(0, 0, W, H);
  // bathymetry blotches
  blot(g, r, W, H, 160, (k) => `rgba(${20 + k * 20},${60 + k * 40},${120 + k * 40},.18)`, [60, 300]);
  // shallow shelves
  for (const poly of [GEO.aus, GEO.png, GEO.ncal, ...GEO.loyal, ...GEO.solom]) for (const [w, col] of [[110, 'rgba(70,170,200,.35)'], [60, 'rgba(110,210,215,.55)'], [26, 'rgba(160,232,220,.8)']]) { path(g, poly, W, H); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); }
  for (const [lo, la, rad] of GEO.vanu) { const [x, y] = proj(lo, la, W, H); g.fillStyle = 'rgba(140,225,220,.7)'; g.beginPath(); g.ellipse(x, y, rad * 60 + 30, rad * 140 + 30, 0.3, 0, 7); g.fill(); }
  // reef chain
  for (let la = 10.8; la < 24; la += 0.05) { const lo = 144.0 + (la - 11) * 0.45 + 0.4 * Math.sin(la * 3), [x, y] = proj(lo + r() * 0.4, la, W, H); g.fillStyle = `rgba(150,235,225,${0.4 + r() * 0.4})`; g.beginPath(); g.ellipse(x, y, 8 + r() * 14, 5 + r() * 8, r() * 3, 0, 7); g.fill(); }
  { const [x, y] = proj(...GEO.chest, W, H); g.fillStyle = 'rgba(150,235,225,.75)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(x + (r() - 0.5) * 120, y + (r() - 0.5) * 180, 10 + r() * 16, 6 + r() * 10, r() * 3, 0, 7); g.fill(); } }
  // wave hatch
  g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 3; for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.arc(x, y, 14, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
  // land
  for (const poly of [GEO.aus, GEO.png, GEO.ncal, ...GEO.loyal, ...GEO.solom]) { path(g, poly, W, H); g.fillStyle = '#c9b072'; g.fill(); }
  for (const [lo, la, rad] of GEO.vanu) { const [x, y] = proj(lo, la, W, H); g.fillStyle = '#7fa25a'; g.beginPath(); g.ellipse(x, y, rad * 40, rad * 110, 0.3, 0, 7); g.fill(); }
  g.save(); path(g, GEO.aus, W, H); g.clip(); blot(g, r, W, H, 220, (k) => k < 0.5 ? `rgba(100,140,70,${0.3 + k * 0.4})` : `rgba(180,140,80,${0.2 + k * 0.2})`, [40, 200]);
  const gr = g.createLinearGradient(...proj(146, 0, W, H), ...proj(140, 0, W, H)); gr.addColorStop(0, 'rgba(70,120,60,.7)'); gr.addColorStop(1, 'rgba(200,150,80,.5)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  for (const poly of [GEO.png, GEO.ncal]) { g.save(); path(g, poly, W, H); g.clip(); g.fillStyle = 'rgba(70,120,60,.8)'; g.fillRect(0, 0, W, H); blot(g, r, W, H, 80, () => 'rgba(40,90,50,.4)', [20, 80]); g.restore(); }
  for (const poly of [GEO.aus, GEO.png, GEO.ncal]) { path(g, poly, W, H); g.strokeStyle = '#3a3020'; g.lineWidth = 5; g.stroke(); }
  // graticule
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; for (let lo = 140; lo <= 172; lo += 5) { const [x] = proj(lo, 0, W, H); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let la = 10; la <= 30; la += 5) { const [, y] = proj(0, la, W, H); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  // labels painted on the sea
  const lab = (t, lo, la, sz, col = 'rgba(255,255,255,.55)', sp = 0.3) => { const [x, y] = proj(lo, la, W, H); g.font = `${sz}px "Cardo"`; g.letterSpacing = `${sp * sz}px`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); g.letterSpacing = '0px'; };
  lab('CORAL  SEA', 154.5, 13.2, 150); lab('Chesterfield Islands', 158.0, 21.2, 52); lab('Great Barrier Reef', 148.2, 16.2, 56, 'rgba(255,255,255,.5)', 0.1); lab('Solomon Islands', 159.3, 7.3, 60); lab('Vanuatu', 168.9, 16.5, 60);
  return c;
}

/** dark-UI satellite map app screen (generic; no brand). st: {zoom 0..1, splotch:0..1, search:'..', erase:0..1, gone:bool, cursor:[x,y], msg} */
export function drawEarthApp(c, st = {}) {
  const g = c.getContext('2d'), W = c.width, H = c.height, r = rng(9);
  const z = st.zoom ?? 1, cx = GEO.sandy[0], cy = GEO.sandy[1];
  const spanLo = 34 * Math.pow(0.022, z), spanLa = spanLo * H / W;
  const pj = (lo, la) => [(lo - (cx - spanLo / 2)) / spanLo * W, (la - (cy - spanLa / 2)) / spanLa * H];
  const sea = g.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, '#0f3d6e'); sea.addColorStop(1, '#0a2c55'); g.fillStyle = sea; g.fillRect(0, 0, W, H);
  blot(g, r, W, H, 120, (k) => `rgba(${30 + k * 30},${80 + k * 50},${140 + k * 40},.18)`, [30, 200]);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; g.fillRect(r() * W, r() * H, 2 + r() * 6, 1); }
  for (const poly of [GEO.aus, GEO.png, GEO.ncal]) { g.beginPath(); poly.forEach(([lo, la], i) => { const [x, y] = pj(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = '#5c7a3c'; g.fill(); g.strokeStyle = 'rgba(160,230,220,.6)'; g.lineWidth = 8; g.stroke(); }
  // the black splotch (how the phantom island showed up)
  const sp = st.splotch ?? 1;
  if (sp > 0 && !st.gone) {
    const pts = SANDY.map(([a, b]) => pj(cx + a * 1.15, cy + b * 1.05));
    g.save(); g.globalAlpha = sp;
    if (st.erase) { g.beginPath(); g.rect(0, 0, W, H); const ey = pts.reduce((m, p) => Math.min(m, p[1]), 1e9), ey1 = pts.reduce((m, p) => Math.max(m, p[1]), -1e9); g.rect(0, ey + (ey1 - ey) * st.erase, W, -1e5); g.clip('evenodd'); }
    g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = '#050608'; g.fill();
    g.strokeStyle = '#e0302a'; g.lineWidth = 4; g.stroke(); g.restore();
  }
  // grid / coords
  g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2; for (let x = 0; x < W; x += W / 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  // UI chrome
  g.fillStyle = 'rgba(20,24,30,.92)'; g.fillRect(0, 0, W, H * 0.085);
  rr(g, W * 0.03, H * 0.017, W * 0.55, H * 0.052, H * 0.026); g.fillStyle = '#f2f4f6'; g.fill();
  g.font = `${H * 0.03}px "DejaVu Sans"`; g.fillStyle = '#222'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(st.search ?? 'Sandy Island', W * 0.06, H * 0.044);
  if (st.caret) g.fillRect(W * 0.06 + g.measureText(st.search ?? '').width + 4, H * 0.026, 3, H * 0.036);
  g.strokeStyle = '#555'; g.lineWidth = 4; g.beginPath(); g.arc(W * 0.55, H * 0.042, H * 0.014, 0, 7); g.stroke(); g.beginPath(); g.moveTo(W * 0.56, H * 0.054); g.lineTo(W * 0.567, H * 0.062); g.stroke();
  for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(240,240,240,.85)'; rr(g, W * 0.93, H * (0.3 + i * 0.08), W * 0.05, H * 0.06, 10); g.fill(); }
  g.fillStyle = '#333'; g.font = `bold ${H * 0.04}px "DejaVu Sans"`; g.textAlign = 'center'; g.fillText('+', W * 0.955, H * 0.33); g.fillText('−', W * 0.955, H * 0.41);
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, H * 0.95, W, H * 0.05); g.font = `${H * 0.022}px "DejaVu Sans Mono"`; g.fillStyle = '#d8dde2'; g.textAlign = 'left';
  g.fillText(`19°13'S  159°56'E   alt ${Math.round(2000 * Math.pow(0.022, z) * 10) / 10 * 1000 | 0} m`, W * 0.02, H * 0.975);
  if (st.msg) { const a = st.msgA ?? 1; g.globalAlpha = a; g.fillStyle = 'rgba(25,28,34,.95)'; rr(g, W * 0.25, H * 0.8, W * 0.5, H * 0.08, 18); g.fill(); g.fillStyle = '#fff'; g.font = `${H * 0.032}px "DejaVu Sans"`; g.textAlign = 'center'; g.fillText(st.msg, W * 0.5, H * 0.84); g.globalAlpha = 1; }
  if (st.cursor) { const [x, y] = st.cursor; g.save(); g.translate(x * W, y * H); if (st.eraser) { g.fillStyle = '#f2a0b8'; g.strokeStyle = '#222'; g.lineWidth = 4; g.rotate(-0.6); rr(g, -30, -60, 60, 110, 10); g.fill(); g.stroke(); g.fillStyle = '#3a6ab0'; g.fillRect(-30, -10, 60, 60); g.strokeRect(-30, -10, 60, 60); }
    else { g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 64); g.lineTo(16, 50); g.lineTo(28, 76); g.lineTo(38, 70); g.lineTo(26, 46); g.lineTo(46, 46); g.closePath(); g.fill(); g.stroke(); } g.restore(); }
  return c;
}

/** ship echo-sounder / nav display. mode 'depth' | 'nav' | 'radar' | 'sonar'. st.t time, st.v value */
export function drawShipScreen(c, mode, st = {}) {
  const g = c.getContext('2d'), W = c.width, H = c.height, t = st.t || 0;
  g.fillStyle = '#04121a'; g.fillRect(0, 0, W, H);
  const glow = (col, b = 18) => { g.shadowColor = col; g.shadowBlur = b; };
  g.strokeStyle = 'rgba(80,200,220,.12)'; g.lineWidth = 2; for (let x = 0; x < W; x += W / 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += H / 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.font = `bold ${H * 0.07}px "DejaVu Sans Mono"`; g.textBaseline = 'middle';
  if (mode === 'depth') {
    const dep = st.v ?? 1400;
    // scrolling seabed trace
    glow('#40e0ff'); g.strokeStyle = '#7ef0ff'; g.lineWidth = 6; g.beginPath();
    for (let x = 0; x <= W; x += 8) { const k = x / W, d = 0.55 + 0.25 * (dep / 1400) + 0.03 * Math.sin(k * 9 + t * 2) + 0.015 * Math.sin(k * 31 + t * 5); x ? g.lineTo(x, d * H) : g.moveTo(x, d * H); } g.stroke();
    g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fillStyle = 'rgba(120,80,40,.35)'; g.fill(); g.shadowBlur = 0;
    g.fillStyle = 'rgba(64,224,255,.12)'; g.fillRect(0, 0, W, H * 0.16);
    g.fillStyle = '#9ff6ff'; g.textAlign = 'left'; g.font = `bold ${H * 0.06}px "DejaVu Sans Mono"`; g.fillText('DEPTH', W * 0.04, H * 0.08);
    glow('#ffdf5a', 26); g.fillStyle = '#ffe680'; g.textAlign = 'center'; g.font = `bold ${H * 0.2}px "DejaVu Sans Mono"`; g.fillText(`${Math.round(dep).toLocaleString('en-US')} m`, W * 0.5, H * 0.34); g.shadowBlur = 0;
    for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(160,240,255,.6)'; g.font = `${H * 0.035}px "DejaVu Sans Mono"`; g.textAlign = 'left'; g.fillText(`${k * 400}`, W * 0.01, H * (0.2 + k * 0.18)); }
  } else if (mode === 'nav') {
    const cx = W * 0.5, cy = H * 0.52, z = 260;
    g.fillStyle = '#0a2a3a'; g.fillRect(0, 0, W, H);
    // depth contours
    g.strokeStyle = 'rgba(110,190,230,.35)'; g.lineWidth = 3; for (let k = 0; k < 7; k++) { g.beginPath(); for (let i = 0; i <= 40; i++) { const y = i / 40 * H, x = W * (0.1 + k * 0.14) + Math.sin(i * 0.4 + k) * 30; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    g.font = `${H * 0.04}px "DejaVu Sans Mono"`; g.fillStyle = 'rgba(180,220,240,.7)'; g.textAlign = 'center'; for (const [x, y, d] of [[0.2, 0.3, 1380], [0.7, 0.2, 1420], [0.3, 0.75, 1450], [0.8, 0.7, 1390], [0.55, 0.42, 1400]]) g.fillText(String(d), x * W, y * H);
    // island ghost outline (from the other map)
    const ia = st.island ?? 1; if (ia > 0) { g.save(); g.globalAlpha = ia * (0.6 + 0.4 * Math.sin(t * 6)); g.setLineDash([16, 12]); g.strokeStyle = '#ff5a4a'; g.lineWidth = 6; g.beginPath(); SANDY.forEach(([a, b], i) => { const x = cx + a * z * 30, y = cy - 0.05 * H + b * z * 9; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.stroke(); g.setLineDash([]); g.font = `bold ${H * 0.05}px "DejaVu Sans Mono"`; g.fillStyle = '#ff7a6a'; g.fillText('SANDY I. ?', cx + W * 0.2, cy - H * 0.32); g.restore(); }
    // route + ship
    const p = st.v ?? 0.3; g.setLineDash([20, 14]); g.strokeStyle = '#ffd84a'; g.lineWidth = 5; g.beginPath(); g.moveTo(W * 0.1, H * 0.95); g.quadraticCurveTo(W * 0.2, H * 0.6, cx, cy); g.stroke(); g.setLineDash([]);
    const sx = W * 0.1 + (cx - W * 0.1) * p, sy = H * 0.95 + (cy - H * 0.95) * p - Math.sin(p * Math.PI) * H * 0.12;
    glow('#7ef0ff'); g.fillStyle = '#7ef0ff'; g.beginPath(); g.moveTo(sx, sy - 26); g.lineTo(sx + 14, sy + 18); g.lineTo(sx - 14, sy + 18); g.closePath(); g.fill(); g.shadowBlur = 0;
    g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, W, H * 0.1); g.fillStyle = '#9ff6ff'; g.textAlign = 'left'; g.font = `bold ${H * 0.05}px "DejaVu Sans Mono"`; g.fillText('ECDIS  CHART   19°13S 159°56E', W * 0.03, H * 0.05);
  } else if (mode === 'radar' || mode === 'sonar') {
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.45, a = t * (mode === 'radar' ? 2.2 : 1.6);
    g.strokeStyle = 'rgba(90,255,160,.35)'; g.lineWidth = 3; for (let k = 1; k <= 4; k++) { g.beginPath(); g.arc(cx, cy, R * k / 4, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(cx - R, cy); g.lineTo(cx + R, cy); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke();
    for (let i = 0; i < 40; i++) { const b = a - i * 0.025; g.strokeStyle = `rgba(90,255,160,${0.5 * (1 - i / 40)})`; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(b) * R, cy + Math.sin(b) * R); g.stroke(); }
    if (mode === 'sonar') { const rr_ = ((t * 0.7) % 1) * R; g.strokeStyle = `rgba(140,255,200,${1 - rr_ / R})`; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, rr_, 0, 7); g.stroke(); }
    glow('#5aff9a'); g.fillStyle = '#b8ffd8'; g.beginPath(); g.arc(cx, cy, 10, 0, 7); g.fill(); g.shadowBlur = 0;
    g.fillStyle = '#7affb0'; g.textAlign = 'left'; g.font = `bold ${H * 0.06}px "DejaVu Sans Mono"`; g.fillText(mode === 'radar' ? 'RADAR  12 NM' : 'NO CONTACT', W * 0.04, H * 0.08);
  }
  return c;
}

// ---------------- surfaces ----------------
export function sand(seed = 51, light = 1) {
  const [c, g] = cv(1024, 1024), r = rng(seed);
  g.fillStyle = hsl(42, 58, 74 * light); g.fillRect(0, 0, 1024, 1024);
  blot(g, r, 1024, 1024, 160, (k) => hsl(38 + k * 8, 50, (66 + k * 14) * light, 0.25), [20, 90]);
  for (let i = 0; i < 9000; i++) { g.fillStyle = hsl(36 + r() * 14, 40, (55 + r() * 35) * light, 0.5); g.fillRect(r() * 1024, r() * 1024, 2, 2); }
  g.strokeStyle = hsl(36, 40, 62 * light, 0.35); g.lineWidth = 4; for (let k = 0; k < 40; k++) { g.beginPath(); const y = k * 26 + r() * 10; for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + 8 * Math.sin(x * 0.012 + k)); g.stroke(); }
  return c;
}
export function cobbles(seed = 52) {
  const [c, g] = cv(1024, 1024), r = rng(seed);
  g.fillStyle = '#5a5248'; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 52) for (let x = (y / 52) % 2 ? -32 : 0; x < 1024; x += 64) {
    const l = 52 + r() * 22, h = 24 + r() * 10; g.fillStyle = hsl(28 + r() * 14, 10 + r() * 10, l * 0.9); rr(g, x + 4, y + 4, 56, 44, 16); g.fill();
    g.fillStyle = 'rgba(255,255,255,.12)'; rr(g, x + 10, y + 8, 34, 12, 6); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; rr(g, x + 6, y + 36, 52, 10, 6); g.fill(); }
  return c;
}
export function wharf(seed = 53) {
  const [c, g] = cv(1024, 1024), r = rng(seed);
  for (let i = 0; i < 8; i++) { const y = i * 128; g.fillStyle = hsl(30, 22 + r() * 10, 38 + r() * 10); g.fillRect(0, y, 1024, 128);
    for (let k = 0; k < 30; k++) { g.strokeStyle = hsl(28, 25, 26 + r() * 10, 0.5); g.lineWidth = 2; g.beginPath(); const yy = y + r() * 128; g.moveTo(0, yy); g.bezierCurveTo(300, yy + r() * 8, 700, yy - r() * 8, 1024, yy); g.stroke(); }
    g.fillStyle = '#2a1e14'; g.fillRect(0, y, 1024, 6); const sx = r() * 900; g.fillRect(sx, y, 6, 128);
    for (const nx of [sx - 20, sx + 26]) { g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(nx, y + 30, 5, 0, 7); g.arc(nx, y + 98, 5, 0, 7); g.fill(); } }
  return c;
}
export function hullWood(seed = 54) {
  const [c, g] = cv(1024, 512), r = rng(seed);
  for (let i = 0; i < 16; i++) { const y = i * 32; g.fillStyle = hsl(24, 30, 22 + r() * 8); g.fillRect(0, y, 1024, 32); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, y + 30, 1024, 2);
    for (let x = r() * 200; x < 1024; x += 160 + r() * 120) g.fillRect(x, y, 2, 32); }
  // white ports band + black gunports
  g.fillStyle = '#e8e2d0'; g.fillRect(0, 96, 1024, 52); g.fillStyle = '#1c1612'; for (let x = 40; x < 1024; x += 128) g.fillRect(x, 104, 44, 36);
  g.fillStyle = '#6a2e22'; g.fillRect(0, 448, 1024, 64); // red copper/anti-fouling bottom
  blot(g, r, 1024, 512, 60, () => 'rgba(0,0,0,.12)', [6, 30]);
  return c;
}
export function hullSteel(seed = 55, col = '#f2f2ee', band = '#1f4f86') {
  const [c, g] = cv(1024, 512), r = rng(seed);
  g.fillStyle = col; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = band; g.fillRect(0, 300, 1024, 212); g.fillStyle = '#a83228'; g.fillRect(0, 470, 1024, 42);
  g.fillStyle = 'rgba(0,0,0,.08)'; for (let x = 0; x < 1024; x += 128) g.fillRect(x, 0, 2, 512); for (let y = 0; y < 512; y += 96) g.fillRect(0, y, 1024, 2);
  for (let i = 0; i < 22; i++) { const x = r() * 1024, y = r() * 200, gr = g.createLinearGradient(x, y, x, y + 120 + r() * 120); gr.addColorStop(0, 'rgba(150,80,40,.35)'); gr.addColorStop(1, 'rgba(150,80,40,0)'); g.fillStyle = gr; g.fillRect(x, y, 3 + r() * 4, 240); }
  return c;
}
export function steelDeck(seed = 56) {
  const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#7d8a86'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? 40 : 200},${r() < 0.5 ? 50 : 210},${50},${0.08})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
  g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; for (let x = 0; x < 512; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  return c;
}
export function sailcloth(seed = 57) {
  const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#efe6cf'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 3; for (let x = 0; x < 512; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  blot(g, r, 512, 512, 30, () => 'rgba(150,120,80,.08)', [10, 60]); g.fillStyle = 'rgba(200,180,140,.5)'; g.fillRect(300, 120, 70, 60); g.strokeStyle = 'rgba(120,100,70,.5)'; g.strokeRect(300, 120, 70, 60);
  return c;
}
export function pumice(seed = 58) {
  const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#b9b2a2'; g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 80, (k) => hsl(40, 8, 55 + k * 25, 0.4), [8, 40]);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(60,55,50,${0.3 + r() * 0.4})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 1 + r() * 4, 1 + r() * 3, r() * 3, 0, 7); g.fill(); }
  return c;
}
export function plaster(seed = 59, col = [40, 30, 86]) { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = hsl(...col); g.fillRect(0, 0, 512, 512); blot(g, r, 512, 512, 90, (k) => hsl(col[0], col[1], col[2] - 4 + k * 6, 0.25), [20, 80]); return c; }
export function carpet(seed = 60, col = [210, 14, 34]) { const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = hsl(...col); g.fillRect(0, 0, 512, 512); for (let i = 0; i < 6000; i++) { g.fillStyle = hsl(col[0], col[1], col[2] - 6 + r() * 12, 0.4); g.fillRect(r() * 512, r() * 512, 2, 2); } return c; }
export function stoneWall(seed = 61) {
  const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = '#6a645a'; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 96) for (let x = (y / 96) % 2 ? -90 : 0; x < 1024; x += 180) { g.fillStyle = hsl(34 + r() * 10, 10 + r() * 8, 52 + r() * 16); rr(g, x + 4, y + 4, 172, 88, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 10, y + 8, 150, 10); }
  return c;
}
export function gravestone(seed = 62) {
  const [c, g] = cv(512, 640), r = rng(seed); g.fillStyle = '#9c9a94'; g.fillRect(0, 0, 512, 640);
  blot(g, r, 512, 640, 80, (k) => hsl(60, 4, 52 + k * 20, 0.35), [10, 50]); blot(g, r, 512, 640, 20, () => 'rgba(90,120,60,.25)', [10, 40]);
  const eng = (t, y, sz, font = 'Cardo') => { g.font = `bold ${sz}px "${font}"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillText(t, 258, y + 3); g.fillStyle = '#3a3834'; g.fillText(t, 256, y); };
  eng('R.I.P.', 150, 60); eng('SANDY', 270, 86); eng('ISLAND', 360, 86); eng('1876 – 2012', 470, 56); g.strokeStyle = '#4a4844'; g.lineWidth = 3; g.beginPath(); g.moveTo(120, 535); g.lineTo(392, 535); g.stroke();
  g.font = 'italic 34px "Cardo"'; g.fillStyle = '#3a3834'; g.fillText('never was', 256, 580);
  return c;
}
export function logbook(t = 1) {
  const [c, g] = cv(1024, 768), r = rng(63); g.drawImage(parchment(63, 1024, 768, [42, 50, 84]), 0, 0);
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(506, 0, 12, 768);
  g.strokeStyle = 'rgba(80,90,140,.25)'; g.lineWidth = 2; for (let y = 120; y < 740; y += 44) { g.beginPath(); g.moveTo(30, y); g.lineTo(990, y); g.stroke(); }
  g.font = 'italic 44px "Cardo"'; g.fillStyle = '#3a2412'; g.textAlign = 'left'; g.fillText('Ship Velocity', 60, 80); g.fillText('— 1876', 330, 80);
  const lines = ['Lat 19°S  Long 160°E', 'Fresh breeze, clear sky.', 'Heavy breakers seen', 'to the westward.'];
  lines.forEach((s, i) => { g.font = 'italic 38px "Cardo"'; g.fillText(s, 60, 160 + i * 88); });
  // the fateful line (written progressively)
  const msg = 'Sandy Islets', k = Math.max(0, Math.min(1, t)); g.save(); g.beginPath(); g.rect(540, 200, 460 * k, 200); g.clip(); g.font = 'italic bold 78px "Cardo"'; g.fillStyle = '#2a160a'; g.fillText(msg, 556, 320); g.restore();
  if (k > 0.98) { g.strokeStyle = '#2a160a'; g.lineWidth = 5; g.beginPath(); g.moveTo(556, 345); g.bezierCurveTo(700, 360, 850, 330, 990, 350); g.stroke(); }
  for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(58,36,18,.6)'; g.lineWidth = 3; g.beginPath(); const y = 470 + i * 60; g.moveTo(556, y); for (let x = 556; x < 960; x += 20) g.lineTo(x, y + 6 * Math.sin(x * 0.2 + i)); g.stroke(); }
  return c;
}
export function obituary(t = 1) {
  const [c, g] = cv(1024, 1400), r = rng(64); g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, 1024, 1400);
  g.fillStyle = '#1c2a44'; g.fillRect(0, 0, 1024, 110); g.font = 'bold 52px "DejaVu Serif"'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('EARTH SCIENCE  NEWS', 50, 58);
  g.fillStyle = '#9a2a2a'; g.font = 'bold 40px "DejaVu Sans"'; g.fillText('OBITUARY', 50, 180);
  g.fillStyle = '#111'; g.font = 'bold 92px "DejaVu Serif"'; g.fillText('Sandy Island', 50, 290); g.font = '64px "DejaVu Serif"'; g.fillText('(1876 – 2012)', 50, 380);
  g.fillStyle = '#ccc'; g.fillRect(50, 430, 924, 3);
  const n = Math.floor(18 * Math.min(1, t)); for (let i = 0; i < 18; i++) { const y = 480 + i * 46, w = i % 6 === 5 ? 500 : 860 + r() * 60; if (i >= n) break; g.fillStyle = '#4a4a4a'; for (let x = 50; x < 50 + w; x += 30 + r() * 60) { const ww = 20 + r() * 70; g.fillRect(x, y, Math.min(ww, 50 + w - x), 14); } }
  g.strokeStyle = '#333'; g.lineWidth = 4; g.strokeRect(560, 980, 400, 340); g.fillStyle = '#dfe9f2'; g.fillRect(562, 982, 396, 336);
  g.fillStyle = '#bfa66a'; g.beginPath(); SANDY.forEach(([a, b], i) => { const x = 760 + a * 2400, y = 1150 + b * 1200; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); g.strokeStyle = '#a3222a'; g.lineWidth = 8; g.beginPath(); g.moveTo(640, 1030); g.lineTo(880, 1270); g.moveTo(880, 1030); g.lineTo(640, 1270); g.stroke();
  return c;
}
export function departures(t = 0) {
  const [c, g] = cv(1024, 1024), r = rng(65); g.fillStyle = '#1e2a22'; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = '#c8a44a'; g.lineWidth = 14; g.strokeRect(10, 10, 1004, 1004);
  g.font = 'bold 70px "Cardo"'; g.fillStyle = '#f0d98a'; g.textAlign = 'center'; g.fillText('SAILINGS', 512, 100);
  const rows = [['SYDNEY', 'MON'], ['HOBART', 'TUE'], ['NOUMEA', 'THU'], ['AUCKLAND', 'FRI'], ['FIJI', 'SAT'], ['SANDY ISLAND', '—  NONE  —']];
  rows.forEach(([a, b], i) => { const y = 210 + i * 130, last = i === rows.length - 1; g.fillStyle = last ? 'rgba(200,60,50,.25)' : 'rgba(255,255,255,.05)'; g.fillRect(40, y - 60, 944, 110);
    g.font = `bold ${last ? 66 : 60}px "Cardo"`; g.textAlign = 'left'; g.fillStyle = last ? '#ff8a7a' : '#f4ecd2'; g.fillText(a, 70, y + 18); g.textAlign = 'right'; g.fillText(b, 960, y + 18); });
  return c;
}
export function calendar(day = 22, month = 'NOVEMBER 2012') {
  const [c, g] = cv(512, 640); g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = '#c0302a'; g.fillRect(0, 0, 512, 150); g.font = 'bold 46px "DejaVu Sans"'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(month, 256, 78);
  g.fillStyle = '#222'; g.font = 'bold 300px "DejaVu Sans"'; g.fillText(String(day), 256, 400);
  g.fillStyle = '#999'; for (const x of [140, 256, 372]) { g.beginPath(); g.arc(x, 20, 12, 0, 7); g.fill(); }
  return c;
}
export function atlasCover() {
  const [c, g] = cv(768, 1024), r = rng(66); g.fillStyle = '#5a1e22'; g.fillRect(0, 0, 768, 1024); blot(g, r, 768, 1024, 80, () => 'rgba(0,0,0,.12)', [10, 60]);
  g.strokeStyle = '#d9b45a'; g.lineWidth = 10; g.strokeRect(40, 40, 688, 944); g.lineWidth = 3; g.strokeRect(60, 60, 648, 904);
  g.fillStyle = '#e8c870'; g.font = 'bold 90px "Cardo"'; g.textAlign = 'center'; g.fillText('THE', 384, 260); g.font = 'bold 120px "Cardo"'; g.fillText('WORLD', 384, 390); g.fillText('ATLAS', 384, 520);
  g.strokeStyle = '#e8c870'; g.lineWidth = 6; g.beginPath(); g.arc(384, 740, 120, 0, 7); g.stroke(); g.beginPath(); g.ellipse(384, 740, 50, 120, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(264, 740); g.lineTo(504, 740); g.stroke();
  return c;
}
export function pageText(seed = 67) { const [c, g] = cv(512, 768), r = rng(seed); g.drawImage(parchment(seed, 512, 768, [44, 40, 88]), 0, 0); for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(60,40,20,.45)'; for (let x = 40; x < 470; x += 20 + r() * 40) g.fillRect(x, 60 + i * 26, 14 + r() * 30, 8); } return c; }
export function cityNight(seed = 68) {
  const [c, g] = cv(2048, 1024), r = rng(seed); const sk = g.createLinearGradient(0, 0, 0, 1024); sk.addColorStop(0, '#0c1438'); sk.addColorStop(1, '#3a3a78'); g.fillStyle = sk; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 70; i++) { const w = 60 + r() * 140, h = 200 + r() * 600, x = r() * 2048; g.fillStyle = hsl(230, 25, 14 + r() * 10); g.fillRect(x, 1024 - h, w, h); for (let y = 1024 - h + 14; y < 1010; y += 26) for (let xx = x + 8; xx < x + w - 10; xx += 20) if (r() < 0.35) { g.fillStyle = r() < 0.8 ? '#ffd27a' : '#bfe0ff'; g.fillRect(xx, y, 9, 13); } }
  return c;
}
export function harbourView(seed = 69) {
  const [c, g] = cv(2048, 1024), r = rng(seed); const sk = g.createLinearGradient(0, 0, 0, 640); sk.addColorStop(0, '#7aa0d0'); sk.addColorStop(1, '#f6d2a0'); g.fillStyle = sk; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = '#3f6f9a'; g.fillRect(0, 640, 2048, 384); g.fillStyle = 'rgba(255,240,200,.25)'; for (let i = 0; i < 200; i++) g.fillRect(r() * 2048, 650 + r() * 370, 20 + r() * 40, 3);
  for (let i = 0; i < 5; i++) { const x = 200 + i * 400 + r() * 100; g.fillStyle = '#3a2a1e'; g.fillRect(x - 120, 600, 240, 50); for (const dx of [-60, 0, 60]) { g.fillRect(x + dx - 3, 300, 6, 300); } g.fillStyle = '#efe6cf'; for (const dx of [-60, 0, 60]) { g.fillRect(x + dx - 50, 340, 100, 60); g.fillRect(x + dx - 45, 420, 90, 60); } }
  return c;
}
export function palmFrond() {
  const [c, g] = cv(512, 256); g.clearRect(0, 0, 512, 256);
  g.strokeStyle = '#4a6a2a'; g.lineWidth = 8; g.beginPath(); g.moveTo(10, 128); g.quadraticCurveTo(260, 100, 500, 140); g.stroke();
  for (let i = 0; i < 26; i++) { const t = i / 26, x = 10 + t * 490, y = 128 - 28 * Math.sin(t * 3) * (1 - t) + t * 12, L = 110 * Math.sin(Math.PI * (0.1 + t * 0.9)) + 20;
    for (const s of [-1, 1]) { g.fillStyle = i % 2 ? '#5e9a3a' : '#4f8a32'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y + s * L * 0.6, x + 34, y + s * L); g.lineTo(x + 18, y + s * L * 0.9); g.closePath(); g.fill(); g.strokeStyle = '#2f4a1e'; g.lineWidth = 2; g.stroke(); } }
  return c;
}
export function bark() { const [c, g] = cv(256, 512), r = rng(70); g.fillStyle = '#8a6a44'; g.fillRect(0, 0, 256, 512); for (let y = 0; y < 512; y += 22) { g.fillStyle = 'rgba(60,40,20,.5)'; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(128, y + 14, 256, y); g.lineTo(256, y + 5); g.quadraticCurveTo(128, y + 19, 0, y + 5); g.fill(); } return c; }
export function rope() { const [c, g] = cv(64, 256); g.fillStyle = '#b89a62'; g.fillRect(0, 0, 64, 256); g.strokeStyle = '#7a5e34'; g.lineWidth = 6; for (let y = -64; y < 320; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y + 40); g.stroke(); } return c; }
export function seabed(seed = 71) { const [c, g] = cv(1024, 1024), r = rng(seed); g.drawImage(sand(seed, 0.75), 0, 0); blot(g, r, 1024, 1024, 60, () => 'rgba(60,70,60,.25)', [10, 60]); return c; }
export function sign(text, sub = '', bg = '#e9dfc4', fg = '#3a2412', font = 'Cardo') {
  const [c, g] = cv(1024, 512); g.fillStyle = bg; g.fillRect(0, 0, 1024, 512); g.strokeStyle = fg; g.lineWidth = 16; g.strokeRect(16, 16, 992, 480);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; fitFont(g, text, 900, 170, font); g.fillText(text, 512, sub ? 210 : 256); if (sub) { fitFont(g, sub, 860, 110, font); g.fillText(sub, 512, 380); }
  return c;
}
export function shipName(text = 'SOUTHERN SURVEYOR') { const [c, g] = cv(2048, 256); g.clearRect(0, 0, 2048, 256); g.font = 'bold 150px "DejaVu Sans"'; g.fillStyle = '#1b2a44'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 1024, 130); return c; }
export function screenUI(seed = 72) { // generic dim desktop with windows (for copy montage)
  const [c, g] = cv(1024, 640), r = rng(seed); g.fillStyle = '#1c2632'; g.fillRect(0, 0, 1024, 640); return c;
}
