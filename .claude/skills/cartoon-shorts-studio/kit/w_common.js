// =====================================================================================
// ---------- world ----------  "The Coldest Town on Earth" (Oymyakon, Yakutia)
// sets: winter (+6000x) the village at -50 °C · spring (+12000x) reindeer herders at the hot spring (1920s) · summer (+18000x) same village in July
// =====================================================================================
const SET = {};
const tiled = (canvas, tu, tv, bump = 0, color = '#ffffff', extra = {}) => { const t = tx(canvas, 1, 1); const m = toon({ map: t, color, ...(bump ? { bumpMap: t, bumpScale: bump } : {}), ...extra }); m.userData.tile = [tu, tv]; return m; };
const wb = (x0, x1, y0, y1, z0, z1, mats, parent = scene, opts = {}) => {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2, g = box(w, h, d), pos = g.attributes.position, uv = g.attributes.uv, nrm = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) { const f = Math.floor(i / 4), m = Array.isArray(mats) ? mats[f] : mats, [tu, tv] = (m && m.userData.tile) || [2, 2];
    const X = pos.getX(i) + cx + (opts.uo || 0), Y = pos.getY(i) + cy, Z = pos.getZ(i) + cz + (opts.uo || 0), ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i));
    if (ax > 0.5) uv.setXY(i, Z / tu, Y / tv); else if (ay > 0.5) uv.setXY(i, X / tu, Z / tv); else uv.setXY(i, X / tu, Y / tv); }
  return add(g, mats, cx, cy, cz, parent, opts); };
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
// ---------------- painters ----------------
const snowT = (seed = 3, base = '#f2f6fa') => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.6 ? `rgba(150,180,220,${r() * 0.14})` : `rgba(255,255,255,${r() * 0.5})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 1 + r() * 7, 1 + r() * 3, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(160,190,230,${0.05 + r() * 0.06})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + r() * 90, 12 + r() * 30, r() * 3, 0, 7); g.fill(); } return c; };
const grassT = (seed = 3, base = '#6aa040') => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 4200; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(150,210,90,.5)' : 'rgba(40,80,30,.4)'; g.lineWidth = 2; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - 6 - r() * 6); g.stroke(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = pick(r, ['#ffffff', '#ffe04a', '#e86ab8']); g.beginPath(); g.arc(r() * 512, r() * 512, 2.5, 0, 7); g.fill(); } return c; };
const logsT = (seed = 5, base = [138, 98, 62]) => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = '#3a2618'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) { const v = 0.8 + r() * 0.35, gr = g.createLinearGradient(0, y, 0, y + 30); gr.addColorStop(0, `rgb(${base[0] * v * 0.75 | 0},${base[1] * v * 0.75 | 0},${base[2] * v * 0.75 | 0})`); gr.addColorStop(0.4, `rgb(${base[0] * v | 0},${base[1] * v | 0},${base[2] * v | 0})`); gr.addColorStop(1, `rgb(${base[0] * v * 0.6 | 0},${base[1] * v * 0.6 | 0},${base[2] * v * 0.6 | 0})`);
    g.fillStyle = gr; g.fillRect(0, y + 1, 512, 30); for (let k = 0; k < 6; k++) { g.strokeStyle = 'rgba(40,24,12,.25)'; g.lineWidth = 1.5; const x = r() * 512; g.beginPath(); g.moveTo(x, y + 6 + r() * 18); g.lineTo(x + 40 + r() * 80, y + 6 + r() * 18); g.stroke(); } } return c; };
const metalT = (col = '#3f7a5a') => { const [c, g] = cvs(256, 256); g.fillStyle = col; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 16) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, 0, 4, 256); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x + 8, 0, 4, 256); } return c; };
const plankT = (seed = 6, base = [150, 120, 84]) => { const [c, g] = cvs(512, 512), r = P.rng(seed); for (let x = 0; x < 512; x += 42) { const v = 0.8 + r() * 0.35; g.fillStyle = `rgb(${base[0] * v | 0},${base[1] * v | 0},${base[2] * v | 0})`; g.fillRect(x, 0, 40, 512); g.fillStyle = 'rgba(40,24,12,.35)'; g.fillRect(x + 40, 0, 2, 512); } return c; };
const rockT = (seed = 7, base = '#7a7470') => { const [c, g] = cvs(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.12})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 20, 2 + r() * 10, r() * 3, 0, 7); g.fill(); } return c; };
const signTex = (lines, bg, fg, w = 512, h = 256) => { const [c, g] = cvs(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, h * 0.05); g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length;
  lines.forEach((t, i) => { let s = (h / n) * (i === 0 ? 0.62 : 0.46); g.font = `bold ${s}px "Anton", sans-serif`; while (g.measureText(t).width > w * 0.86 && s > 10) { s -= 2; g.font = `bold ${s}px "Anton", sans-serif`; } g.fillText(t, w / 2, h * (i + 0.5) / n + 4); }); return c; };
// ---------------- materials ----------------
const OM = {
  snow: tiled(snowT(3), 8, 8, 0.25), snowB: tiled(snowT(4, '#eef3f9'), 4, 4, 0.3), ice: tiled(snowT(5, '#cfe4f2'), 10, 10, 0.1, '#ffffff'), road: tiled(snowT(6, '#d6dde6'), 6, 6, 0.2, '#e8ecf0'),
  grass: tiled(grassT(3), 6, 6, 0.3), grassD: tiled(grassT(4, '#5a8a38'), 10, 10, 0.2), gravel: tiled(rockT(8, '#a89a84'), 4, 4, 0.3), sand: tiled(rockT(9, '#d8c8a0'), 4, 4, 0.2), water: toon({ color: '#3a8ac8' }), waterS: toon({ color: '#2f7ab8' }),
  rock: tiled(rockT(7), 30, 30, 0.4), rockS: tiled(rockT(10, '#8a8078'), 30, 30, 0.4), hillG: tiled(grassT(11, '#5a7a40'), 40, 40, 0.2),
  logs: tiled(logsT(5), 3, 3, 0.4), logsG: tiled(logsT(6, [120, 110, 100]), 3, 3, 0.4), logsR: tiled(logsT(7, [150, 92, 60]), 3, 3, 0.4), plank: tiled(plankT(6), 2, 2, 0.3), plankG: tiled(plankT(12, [130, 130, 124]), 2, 2, 0.3),
  roofG: tiled(metalT('#3f7a5a'), 2, 2, 0.2), roofR: tiled(metalT('#a83a2e'), 2, 2, 0.2), roofB: tiled(metalT('#2f5a8c'), 2, 2, 0.2), roofS: tiled(metalT('#8a9098'), 2, 2, 0.2),
  schoolW: tiled(plankT(13, [230, 196, 92]), 2, 2, 0.2), white: toon({ color: '#f4f4f0' }), frame: toon({ color: '#f2f2ee' }), black: toon({ color: '#1e1e22' }), steel: toon({ color: '#b8bcc4' }), steelD: toon({ color: '#5a5e66' }), foil: toon({ color: '#d8dce2' }),
  wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4a3020' }), red: toon({ color: '#c0392b' }), blue: toon({ color: '#2f6fae' }), yellow: toon({ color: '#f2c230' }), green: toon({ color: '#3f7a3a' }), bark: toon({ color: '#5a4636' }), larch: toon({ color: '#5a8a3a' }), larchD: toon({ color: '#3f6a2e' }),
  hide: toon({ color: '#b89a70' }), hideD: toon({ color: '#8a6a48' }), fur: toon({ color: '#8a6a4a' }), furL: toon({ color: '#e8e0d0' }), antler: toon({ color: '#d8c8a8' }), cart: toon({ color: '#6a5a4a' }),
  win: glowM('#ffd890', 1.7), winD: toon({ color: '#2a3446' }), lamp: glowM('#ffe0a0', 2.8), coal: glowM('#ff6a1a', 2.6), coalD: toon({ color: '#2a2220' }), pit: toon({ color: '#3a2a22' }), led: glowM('#ff3a2a', 2.2), headL: glowM('#fff4c8', 2.4), tail: glowM('#ff3030', 2.0),
  car1: toon({ color: '#d8d0b0' }), car2: toon({ color: '#3a6a4a' }), car3: toon({ color: '#c8c8cc' }), car4: toon({ color: '#8a2a2a' }), tyre: toon({ color: '#1a1a1c' }), glass: toon({ color: '#9ab0c4' }), quilt: toon({ color: '#5a4a7a' }),
};
const prism = (len, w, h, mat, x, y, z, parent, ry = 0) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0); const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }); g.translate(0, 0, -len / 2); g.rotateY(Math.PI / 2);
  const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 2.5, u.getY(i) / 2.5); const m = add(g, [mat, mat], x, y, z, parent); m.rotation.y = ry; return m; };
// mountains (cones with snow caps in winter)
const mountains = (parent, winter) => { const r = P.rng(31); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + r() * 0.1, d = 700 + r() * 500, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 160 + r() * 260, rad = 260 + r() * 200;
    const m = add(new THREE.ConeGeometry(rad, h, 9, 1), winter ? OM.rockS : OM.hillG, x, h / 2 - 6, z, parent, { cast: false }); m.rotation.y = r() * 3; m.scale.z = 0.8 + r() * 0.4;
    const cap = add(new THREE.ConeGeometry(rad * (winter ? 0.75 : 0.28), h * (winter ? 0.75 : 0.28), 9, 1), OM.snow, x, h - h * (winter ? 0.75 : 0.28) / 2 - 5, z, parent, { cast: false }); cap.rotation.y = m.rotation.y; cap.scale.z = m.scale.z; } };
const larch = (x, z, s, parent, winter) => { add(cyl(0.12 * s, 0.22 * s, 7 * s, 6), OM.bark, x, 3.5 * s, z, parent); if (winter) { for (let k = 0; k < 5; k++) { const y = (2.5 + k * 0.9) * s, l = (1.6 - k * 0.25) * s; for (const a of [0, 2.1, 4.2]) { const b = add(cyl(0.03 * s, 0.03 * s, l, 4), OM.bark, x + Math.cos(a + k) * l * 0.45, y, z + Math.sin(a + k) * l * 0.45, parent, { cast: false }); b.rotation.set(Math.sin(a + k) * 1.2, 0, -Math.cos(a + k) * 1.2); } } }
  else add(new THREE.ConeGeometry(1.7 * s, 5.6 * s, 8), OM.larch, x, 4.6 * s, z, parent); };
