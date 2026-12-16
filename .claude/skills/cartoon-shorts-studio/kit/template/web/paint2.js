// High-res painted textures + sign faces for "The Secret Code Hidden in Stop Signs". Deterministic, flat-with-dark-seams style.
import { rng } from './paint.js';
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

/** brick wall: 2 m x 2 m tile, 9 bricks per row, 26 courses */
export function bricks(seed = 21, H = 12, S = 52, L = 42) {
  const [c, g] = cv(1024, 1024), r = rng(seed), rows = 26, cols = 9, bh = 1024 / rows, bw = 1024 / cols;
  g.fillStyle = hsl(35, 18, 70); g.fillRect(0, 0, 1024, 1024);
  for (let row = 0; row < rows; row++) for (let col = -1; col <= cols; col++) {
    const x = col * bw + (row % 2) * bw / 2, y = row * bh, l = L - 6 + r() * 12, h = H + r() * 8 - 4;
    g.fillStyle = hsl(h, S, l); rr(g, x + 3, y + 3, bw - 6, bh - 6, 4); g.fill();
    g.fillStyle = hsl(h, S, l + 9, .55); g.fillRect(x + 6, y + 5, bw - 12, 4);
    g.fillStyle = hsl(h, S, l - 12, .6); g.fillRect(x + 5, y + bh - 9, bw - 10, 4);
    if (r() < 0.25) { g.fillStyle = hsl(h, S - 10, l - 14, .5); g.beginPath(); g.ellipse(x + r() * bw, y + bh / 2, 6 + r() * 10, 4, 0, 0, 7); g.fill(); }
    for (let k = 0; k < 3; k++) { g.fillStyle = hsl(h, S, l - 10, .45); g.fillRect(x + 8 + r() * (bw - 20), y + 8 + r() * (bh - 18), 3, 3); }
  }
  // soot / weathering streaks
  for (let i = 0; i < 26; i++) { const x = r() * 1024; const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, 'rgba(30,20,15,.10)'); gr.addColorStop(1, 'rgba(30,20,15,0)'); g.fillStyle = gr; g.fillRect(x, 0, 10 + r() * 30, 1024); }
  return c;
}
/** painted clapboard / plaster */
export function clapboard(seed = 22, H = 200, S = 30, L = 70) {
  const [c, g] = cv(512, 512), r = rng(seed), n = 16, h = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = hsl(H, S, L - r() * 4); g.fillRect(0, i * h, 512, h);
    g.fillStyle = hsl(H, S, L - 18, .8); g.fillRect(0, i * h + h - 5, 512, 5);
    g.fillStyle = hsl(H, S, L + 8, .6); g.fillRect(0, i * h, 512, 3);
  }
  for (let i = 0; i < 60; i++) { g.fillStyle = hsl(H, S, L - 10, .25); g.fillRect(r() * 512, r() * 512, 2 + r() * 30, 2); }
  return c;
}
/** brick street paving (herringbone-ish running bond), 4 m tile */
export function paving(seed = 23) {
  const [c, g] = cv(1024, 1024), r = rng(seed), bw = 1024 / 16, bh = 1024 / 40;
  g.fillStyle = '#5b4a42'; g.fillRect(0, 0, 1024, 1024);
  for (let row = 0; row < 40; row++) for (let col = -1; col <= 16; col++) {
    const x = col * bw + (row % 2) * bw / 2, y = row * bh, l = 44 + r() * 12;
    g.fillStyle = hsl(14 + r() * 10, 26, l); rr(g, x + 2, y + 2, bw - 4, bh - 4, 3); g.fill();
    g.fillStyle = hsl(20, 20, l + 10, .4); g.fillRect(x + 4, y + 3, bw - 8, 3);
  }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(40,30,25,${0.08 + r() * 0.12})`; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 40 + r() * 120, 20 + r() * 60, r() * 3, 0, 7); g.fill(); }
  return c;
}
/** concrete sidewalk slabs, 2 m tile with 4 slabs */
export function sidewalk(seed = 24) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#c9c2b4'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 300; i++) { g.fillStyle = hsl(40, 8, 66 + r() * 16, .5); g.fillRect(r() * 512, r() * 512, 2 + r() * 4, 2 + r() * 4); }
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(80,70,60,${0.05 + r() * 0.08})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 20 + r() * 60, 10 + r() * 30, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#8b8477'; g.lineWidth = 5; for (const v of [0, 256, 512]) { g.beginPath(); g.moveTo(v, 0); g.lineTo(v, 512); g.moveTo(0, v); g.lineTo(512, v); g.stroke(); }
  g.strokeStyle = '#7b7468'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(120, 300); g.lineTo(170, 350); g.lineTo(160, 420); g.stroke();
  return c;
}
export function asphaltDirt(seed = 25) {
  const [c, g] = cv(1024, 1024), r = rng(seed);
  g.fillStyle = '#b39468'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) { g.fillStyle = hsl(32 + r() * 8, 28, 44 + r() * 26, .5); g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 2 + r() * 9, 2 + r() * 6, r() * 3, 0, 7); g.fill(); }
  // wheel ruts along v
  for (const x of [300, 380, 640, 720]) { g.fillStyle = 'rgba(90,64,40,.25)'; g.fillRect(x - 14 + r() * 6, 0, 28, 1024); }
  return c;
}
export function gravel(seed = 26) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#6d665e'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2200; i++) { const l = 30 + r() * 45; g.fillStyle = hsl(30, 6, l); g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 6, 2 + r() * 5, r() * 3, 0, 7); g.fill(); }
  return c;
}
/** crop rows (u across rows) */
export function crops(seed = 27, H = 52) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = hsl(36, 40, 46); g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) {
    const x = i * 32 + 6;
    g.fillStyle = hsl(H + r() * 10, 55, 34 + r() * 6); g.fillRect(x, 0, 20, 512);
    for (let k = 0; k < 60; k++) { g.fillStyle = hsl(H + 8 + r() * 14, 60, 40 + r() * 16); g.beginPath(); g.ellipse(x + 10 + r() * 10 - 5, r() * 512, 6 + r() * 6, 4 + r() * 4, r() * 3, 0, 7); g.fill(); }
  }
  return c;
}
export function wallpaper(seed = 28) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#d9c9a0'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(160,120,70,.18)'; g.fillRect(i * 64 + 26, 0, 12, 512); }
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const cx = x * 64 + (y % 2) * 32, cy = y * 64 + 32;
    g.fillStyle = 'rgba(120,80,60,.35)'; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; g.ellipse(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8, 6, 3, a, 0, 7); } g.fill();
  }
  return c;
}
export function woodPanel(seed = 29) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#6a3f24'; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 60; k++) { g.strokeStyle = hsl(22, 45, 18 + r() * 12, .45); g.lineWidth = 1 + r() * 3; g.beginPath(); const x = r() * 512; g.moveTo(x, 0); g.bezierCurveTo(x + 10, 170, x - 10, 340, x + r() * 10, 512); g.stroke(); }
  for (const x of [0, 128, 256, 384]) {
    g.strokeStyle = '#3a2112'; g.lineWidth = 6; g.strokeRect(x + 14, 24, 100, 464);
    g.strokeStyle = 'rgba(255,210,160,.25)'; g.lineWidth = 3; g.strokeRect(x + 20, 30, 88, 452);
  }
  return c;
}
/** sky-reflecting glass */
export function glass(seed = 30, tint = '#9ec4dc') {
  const [c, g] = cv(256, 256), r = rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, tint); gr.addColorStop(0.55, '#3d566a'); gr.addColorStop(1, '#22303c');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(40, 0); g.lineTo(90, 0); g.lineTo(20, 256); g.lineTo(-30, 256); g.fill();
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(120, 0); g.lineTo(135, 0); g.lineTo(65, 256); g.lineTo(50, 256); g.fill();
  return c;
}
/** striped canvas awning */
export function awning(c1 = '#c0392b', c2 = '#f3ead6') {
  const [c, g] = cv(256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect(i * 32, 0, 32, 256); }
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 200, 256, 56);
  return c;
}
/** shop fascia board with lettering */
export function fascia(text, bg = '#1f3b2c', fg = '#f1d27a', font = 'Archivo Black') {
  const [c, g] = cv(1024, 192);
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 192);
  g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(14, 14, 996, 164);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = 110; g.font = `${s}px "${font}"`; while (g.measureText(text).width > 900 && s > 30) { s -= 4; g.font = `${s}px "${font}"`; }
  g.fillText(text, 512, 100);
  return c;
}
/** carved stone date block */
export function datestone(text) {
  const [c, g] = cv(512, 256), r = rng(31);
  g.fillStyle = '#d8cdb4'; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 200; i++) { g.fillStyle = hsl(40, 15, 62 + r() * 16, .5); g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.strokeStyle = '#8f8570'; g.lineWidth = 10; g.strokeRect(14, 14, 484, 228);
  g.font = 'bold 150px "DejaVu Serif"'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#f6efdc'; g.fillText(text, 259, 138); g.fillStyle = '#4b4334'; g.fillText(text, 256, 134);
  return c;
}
/** cloth street banner */
export function streetBanner(text, sub) {
  const [c, g] = cv(1024, 256);
  g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, 1024, 256);
  g.fillStyle = '#b8282b'; g.fillRect(0, 0, 1024, 26); g.fillRect(0, 230, 1024, 26);
  g.fillStyle = '#23324a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '96px "Anton"'; g.fillText(text, 512, 112);
  if (sub) { g.font = '40px "Archivo Black"'; g.fillStyle = '#b8282b'; g.fillText(sub, 512, 190); }
  return c;
}

// ---------------- sign faces (square canvases; ShapeGeometry UVs are mapped by the caller) ----------------
const oct = (g, cx, cy, R) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g[i ? 'lineTo' : 'moveTo'](cx + R * Math.cos(a), cy + R * Math.sin(a)); } g.closePath(); };
export function stopFace(wear = 0) {
  const [c, g] = cv(1024, 1024), r = rng(41);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1024, 1024);
  oct(g, 512, 512, 470); g.fillStyle = '#c8202a'; g.fill();
  const gr = g.createRadialGradient(380, 320, 40, 512, 512, 560); gr.addColorStop(0, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(0,0,0,.18)');
  oct(g, 512, 512, 470); g.fillStyle = gr; g.fill();
  oct(g, 512, 512, 430); g.strokeStyle = '#ffffff'; g.lineWidth = 26; g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '330px "Anton"';
  g.save(); g.translate(512, 530); g.scale(1.25, 1); g.fillText('STOP', 0, 0); g.restore();
  for (let i = 0; i < 40 * wear; i++) { g.fillStyle = 'rgba(80,20,20,.25)'; g.beginPath(); g.arc(r() * 1024, r() * 1024, 2 + r() * 6, 0, 7); g.fill(); }
  return c;
}
/** the 1915 sign: small white square, black letters, enamel chips */
export function square1915() {
  const [c, g] = cv(1024, 1024), r = rng(42);
  g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = '#1b1b1b'; g.lineWidth = 34; g.strokeRect(50, 50, 924, 924);
  g.fillStyle = '#1b1b1b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 330px "DejaVu Serif"'; g.fillText('STOP', 512, 520);
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(70,60,50,.35)'; g.beginPath(); g.arc(r() * 1024, r() * 1024, 3 + r() * 9, 0, 7); g.fill(); }
  for (const [x, y] of [[100, 100], [924, 100], [100, 924], [924, 924]]) { g.fillStyle = '#7a7a7a'; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); }
  return c;
}
/** what the driver "sees" from down the road */
export function grocery() {
  const [c, g] = cv(1024, 1024), r = rng(43);
  g.fillStyle = '#f7f3e3'; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = 'rgba(80,120,190,.5)'; g.lineWidth = 4; for (let y = 200; y < 1000; y += 110) { g.beginPath(); g.moveTo(40, y); g.lineTo(984, y); g.stroke(); }
  g.strokeStyle = 'rgba(200,60,60,.6)'; g.beginPath(); g.moveTo(150, 0); g.lineTo(150, 1024); g.stroke();
  g.fillStyle = '#2b2b33'; g.font = 'bold 92px "Comic Relief"'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText('GROCERIES', 180, 150);
  ['eggs', 'milk', 'bread', 'butter', 'apples', 'STOP?'].forEach((t, i) => { g.font = `${i === 5 ? 'bold ' : ''}78px "Comic Relief"`; g.fillText('- ' + t, 190, 290 + i * 110); });
  g.strokeStyle = '#2b2b33'; g.lineWidth = 6; g.beginPath(); g.moveTo(190, 302); g.lineTo(440, 280); g.stroke();
  return c;
}
/** rectangular information sign */
export function rectFace() {
  const [c, g] = cv(1024, 1024);
  g.fillStyle = '#f5f2e8'; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = '#1d1d1d'; g.lineWidth = 26; g.strokeRect(40, 160, 944, 704);
  g.fillStyle = '#1d1d1d'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '120px "Anton"'; g.fillText('SPEED LIMIT', 512, 330);
  g.font = '330px "Anton"'; g.fillText('20', 512, 640);
  return c;
}
export function townFace() {
  const [c, g] = cv(1024, 1024);
  g.fillStyle = '#2e6a46'; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = '#f2f0e6'; g.lineWidth = 22; g.strokeRect(60, 300, 904, 424);
  g.fillStyle = '#f2f0e6'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '130px "Archivo Black"'; g.fillText('DETROIT', 512, 450);
  g.font = '100px "Archivo Black"'; g.fillText('12 MI  →', 512, 610);
  return c;
}
/** round railroad advance warning sign: yellow disc, black X, two R's */
export function rrFace(glow = 0) {
  const [c, g] = cv(1024, 1024);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1024, 1024);
  g.beginPath(); g.arc(512, 512, 490, 0, 7); g.fillStyle = '#1a1a1a'; g.fill();
  g.beginPath(); g.arc(512, 512, 465, 0, 7); g.fillStyle = glow ? '#ffd83a' : '#f6c41a'; g.fill();
  const gr = g.createRadialGradient(380, 330, 30, 512, 512, 520); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(120,70,0,.18)'); g.fillStyle = gr; g.fill();
  g.save(); g.translate(512, 512); g.lineCap = 'butt'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 80;
  for (const a of [Math.PI / 4, -Math.PI / 4]) { g.beginPath(); g.moveTo(Math.cos(a) * 430, Math.sin(a) * 430); g.lineTo(-Math.cos(a) * 430, -Math.sin(a) * 430); g.stroke(); }
  g.fillStyle = '#1a1a1a'; g.font = '270px "Anton"'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('R', -245, 15); g.fillText('R', 245, 15); g.restore();
  return c;
}
/** crossbuck board */
export function crossbuck(word) {
  const [c, g] = cv(1024, 160);
  g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, 1024, 160);
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.strokeRect(8, 8, 1008, 144);
  g.fillStyle = '#1a1a1a'; g.font = '108px "Anton"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, 512, 84);
  return c;
}
export function blueprint(seed = 44) {
  const [c, g] = cv(1024, 768), r = rng(seed);
  g.fillStyle = '#1f4f8f'; g.fillRect(0, 0, 1024, 768);
  g.strokeStyle = 'rgba(200,225,255,.22)'; g.lineWidth = 1; for (let x = 0; x < 1024; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 768); g.stroke(); } for (let y = 0; y < 768; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  g.strokeStyle = '#e8f2ff'; g.lineWidth = 4;
  // intersection plan + sign shapes
  g.strokeRect(80, 300, 864, 170); g.strokeRect(430, 60, 170, 650);
  g.setLineDash([18, 12]); g.beginPath(); g.moveTo(80, 385); g.lineTo(430, 385); g.moveTo(600, 385); g.lineTo(944, 385); g.stroke(); g.setLineDash([]);
  oct(g, 330, 210, 60); g.stroke(); g.beginPath(); g.moveTo(780, 150); g.lineTo(840, 230); g.lineTo(720, 230); g.closePath(); g.stroke();
  g.beginPath(); g.arc(780, 600, 60, 0, 7); g.stroke(); g.strokeRect(220, 560, 120, 80);
  g.fillStyle = '#e8f2ff'; g.font = '30px "Courier"'; g.fillText('FIG. 1  SIGN SHAPES', 70, 740); g.fillText('MISS. VALLEY ASSN. 1923', 600, 740);
  return c;
}
export function calendar1923() {
  const [c, g] = cv(512, 640);
  g.fillStyle = '#f6f1e2'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = '#b8282b'; g.fillRect(0, 0, 512, 150);
  g.fillStyle = '#ffffff'; g.font = '110px "Anton"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1923', 256, 80);
  g.fillStyle = '#222'; g.font = '44px "Archivo Black"'; g.fillText('OCTOBER', 256, 200);
  g.font = '26px "Fira Sans"';
  for (let d = 0; d < 31; d++) { const x = 60 + (d % 7) * 66, y = 270 + Math.floor(d / 7) * 72; g.fillText(String(d + 1), x, y); }
  g.strokeStyle = '#b8282b'; g.lineWidth = 6; g.beginPath(); g.arc(60 + 3 * 66, 270 + 2 * 72, 28, 0, 7); g.stroke();
  return c;
}
export function bookSpines(seed = 45) {
  const [c, g] = cv(512, 256), r = rng(seed);
  let x = 0; while (x < 512) { const w = 14 + r() * 26; g.fillStyle = hsl(r() * 360, 40, 30 + r() * 25); g.fillRect(x, 20 + r() * 30, w - 2, 256); g.fillStyle = 'rgba(255,230,160,.6)'; g.fillRect(x + 3, 80, w - 8, 4); g.fillRect(x + 3, 200, w - 8, 4); x += w; }
  return c;
}
/** painted outside view for the office window */
export function windowView() {
  const [c, g] = cv(1024, 512), r = rng(46);
  const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, '#6ea2dd'); sky.addColorStop(1, '#f3d9b0'); g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 14; i++) { const x = i * 80 + r() * 30, w = 60 + r() * 50, h = 120 + r() * 220; g.fillStyle = hsl(14 + r() * 20, 30, 34 + r() * 18); g.fillRect(x, 512 - h, w, h);
    for (let yy = 512 - h + 16; yy < 500; yy += 34) for (let xx = x + 8; xx < x + w - 12; xx += 18) { g.fillStyle = r() < 0.3 ? '#f7d58c' : '#2b3442'; g.fillRect(xx, yy, 9, 16); } }
  g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(100 + i * 220, 70 + r() * 40, 70, 24, 0, 0, 7); g.fill(); }
  return c;
}
export function wallMapBase() {
  const [c, g] = cv(1024, 640);
  g.fillStyle = '#e9dcb8'; g.fillRect(0, 0, 1024, 640);
  g.strokeStyle = '#7a6a4a'; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 626);
  return c;
}
// rough contiguous-USA outline in map px (1024 x 640 canvas)
export const USA = [[120, 150], [210, 120], [330, 132], [470, 140], [600, 150], [690, 170], [760, 150], [830, 120], [905, 105], [930, 150], [880, 210], [860, 260], [870, 300], [820, 360], [790, 420], [760, 470], [790, 540], [770, 560], [720, 480], [650, 470], [600, 480], [560, 500], [520, 560], [470, 520], [420, 470], [360, 450], [300, 440], [240, 400], [170, 350], [130, 290], [110, 220]];
