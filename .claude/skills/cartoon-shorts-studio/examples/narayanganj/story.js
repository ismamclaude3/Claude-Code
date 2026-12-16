// "Narayanganj: The City That Wrapped the World in Jute" (75.08 s, 2252 frames @ 30 fps, voice sped 1.25x)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 2252;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const D = (x, y, z) => [x + 20000, y, z], FD = (x, y, z) => [x - 6000, y, z], LM = (x, y, z) => [x + 6000, y, z];
const MX = (lo) => (lo - 42.5) * 0.034, MZ = (la) => -(la - 33.5) * 0.034 * 1.15, MP = (lo, la, y = 0.2) => D(MX(lo), y, MZ(la));
const AER = { pos: [-70, 290, -10], look: [115, 0, -10] };
const INSET = [MX(90.5) + 0.15 + 20000, 0.06, MZ(23.62) + 0.23], INSET_H = 0.32;
const alignI = (F0, fov) => { const d = (INSET_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [INSET[0], INSET[1] + d, INSET[2] + d * 0.002], look: INSET.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
const GATE_P = [-38, 1.0, -83.6], SAGE = [21, 1.0, 1.5];

export const SHOTS = [
  { id: 'hook', a: 0, b: 48, light: 'gold', sets: ['city'], era: 'mill' },
  { id: 'map1', a: 49, b: 204, light: 'desk', sets: ['desk'] },
  { id: 'lane', a: 205, b: 407, light: 'day', sets: ['city'], era: 'today' },
  { id: 'old', a: 408, b: 637, light: 'old', sets: ['city'], era: 'old' },
  { id: 'field', a: 638, b: 815, light: 'field', sets: ['field'] },
  { id: 'port', a: 816, b: 876, light: 'port', sets: ['city'], era: 'port' },
  { id: 'map2', a: 877, b: 933, light: 'desk', sets: ['desk'] },
  { id: 'mill', a: 934, b: 1058, light: 'gold', sets: ['city'], era: 'mill' },
  { id: 'loom', a: 1059, b: 1222, light: 'loom', sets: ['loom'] },
  { id: 'dundee', a: 1223, b: 1304, light: 'gold', sets: ['city'], era: 'mill' },
  { id: 'workers', a: 1305, b: 1375, light: 'gold', sets: ['city'], era: 'mill' },
  { id: 'sacks', a: 1376, b: 1479, light: 'gold', sets: ['city'], era: 'mill' },
  { id: 'decline', a: 1480, b: 1689, light: 'grey', sets: ['city'], era: 'mill' },
  { id: 'silent', a: 1690, b: 1771, light: 'dusk', sets: ['city'], era: 'silent' },
  { id: 'land', a: 1772, b: 1845, light: 'grey', sets: ['city'], era: 'empty' },
  { id: 'epz', a: 1846, b: 2099, light: 'day', sets: ['city'], era: 'today' },
  { id: 'end', a: 2100, b: 2251, light: 'sunset', sets: ['city'], era: 'today' },
];
const DISS0 = [[40, 58, 49], [196, 214, 205], [398, 418, 408], [628, 648, 638], [806, 826, 816], [868, 886, 877], [925, 943, 934], [1050, 1068, 1059], [1214, 1232, 1223], [1762, 1782, 1772], [1836, 1856, 1846]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights ----------
const DAY = { az: 120, el: 40, sky: '#a8c8ee', ground: '#8a8a86', hemi: 1.0, hemiK: 0.2, env: 0.5, sun: '#fff0d8', sunI: 3.8, fog: '#c8d8e4', fogNear: 220, fogFar: 2600, skyTop: '#3a74d0', skyHor: '#cfe0ee', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.12, gain: '#fffaf0', vig: 0.22, shadowExt: 30, bloom: 0.24, bloomT: 1.02, rim: 0.26, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0, cloudsOn: true, cloudTint: '#ffffff' };
const GOLD = { ...DAY, az: 95, el: 16, sun: '#ffc888', sunI: 3.6, sky: '#f0d0b0', fog: '#e8c8a8', skyTop: '#4a78c8', skyHor: '#ffd8a8', sunDisc: '#fff0c8', sunSize: 0.006, gain: '#fff4e4', rim: 0.45, rimCol: '#ffc890', bloom: 0.32, sat: 1.14, cloudTint: '#ffe0c0' };
const OLDL = { ...GOLD, az: 250, el: 22, sat: 0.9, gain: '#fff0d8', fog: '#d8c8a8', skyHor: '#f0d8b0', skyTop: '#7a9ac0', vig: 0.34, bloom: 0.34, cloudTint: '#f0e0c8' };
const FIELDL = { ...DAY, az: 140, el: 50, sunI: 4.0, sat: 1.16 };
const PORTL = { ...GOLD, az: 230, el: 26, sat: 0.95, fog: '#d8ccb8', gain: '#fff2e0', skyHor: '#f0dcc0' };
const GREY = { ...DAY, az: 200, el: 55, sun: '#e8ecf0', sunI: 1.6, sky: '#c8d0d8', hemiK: 0.42, env: 0.55, fog: '#b8c0c8', fogNear: 160, fogFar: 2000, skyTop: '#8a98a8', skyHor: '#c8ccd0', sunDisc: '#000000', sunSize: 0, sat: 0.88, gain: '#f2f4f6', vig: 0.32, bloom: 0.16, rim: 0.12, cloudTint: '#b8bcc4' };
const DUSK = { ...DAY, az: 280, el: 4, sun: '#ff8a5a', sunI: 2.2, sky: '#c89aa8', ground: '#3a3040', hemi: 0.8, hemiK: 0.3, fog: '#9a7a90', fogNear: 180, fogFar: 2200, skyTop: '#22265a', skyHor: '#e8907a', sunDisc: '#ffc8a0', sunSize: 0.008, gain: '#f4e6ec', sat: 0.95, rim: 0.4, rimCol: '#ff9a70', bloom: 0.3, cloudTint: '#c890a0' };
const SUNSET = { ...DAY, az: 285, el: 8, sun: '#ffa060', sunI: 3.0, sky: '#f0b8a8', ground: '#5a4a58', hemiK: 0.34, fog: '#e8b0a0', skyTop: '#3a4a9a', skyHor: '#ffb078', sunDisc: '#ffe0b0', sunSize: 0.008, gain: '#fff0e4', sat: 1.12, rim: 0.5, rimCol: '#ffa070', bloom: 0.38, bloomT: 0.9, cloudTint: '#ffc0a0' };
const LOOML = { ...DAY, az: 140, el: 62, sunI: 2.6, sun: '#fff4e0', hemi: 0.8, hemiK: 0.35, env: 0.4, ao: 0.6, fog: '#5a4a3a', fogNear: 20, fogFar: 140, skyTop: '#e8dcc4', skyHor: '#e8dcc4', sunSize: 0, shadowExt: 30, vig: 0.36, bloom: 0.3, cloudsOn: false, beams: 1.0, beamCol: '#fff0d0',
  points: [{ p: LM(-20, 6.5, -2), c: '#ffe0a0', i: 2.0, r: 22 }, { p: LM(10, 6.5, 2), c: '#ffe0a0', i: 2.0, r: 22 }] };
const DESKL = { az: 120, el: 40, sky: '#fff2e0', ground: '#8a6a4a', hemi: 1.0, hemiK: 0.5, env: 0.45, sun: '#ffeed8', sunI: 2.2, fog: '#e8dcc4', fogNear: 40, fogFar: 140, skyTop: '#e8dcc4', skyHor: '#e8dcc4', sunDisc: '#000000', sunSize: 0,
  sat: 1.1, gain: '#fff8ee', vig: 0.3, shadowExt: 4, bloom: 0.22, bloomT: 1.0, rim: 0.2, rimCol: '#fff0d8', ao: 0.45, expo: 1.0, ink: 0, cloudsOn: false, points: [{ p: D(2.78, 1.25, -0.95), c: '#ffd8a0', i: 1.4, r: 6 }] };
export const LIGHTS = { day: DAY, gold: GOLD, old: OLDL, field: FIELDL, port: PORTL, grey: GREY, dusk: DUSK, sunset: SUNSET, loom: LOOML, desk: DESKL };
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; }
  if (A.points || B.points) { L.points = [...(A.points || []).map((x) => ({ ...x, i: x.i * (1 - k) })), ...(B.points || []).map((y) => ({ ...y, i: y.i * k }))].slice(0, 6); } return L; };
const lightFor = (S, f) => { let L = { ...LIGHTS[S.light] };
  if (S.id === 'decline') L = mixL(GOLD, GREY, sm(f, 1480, 1530));
  if (S.id === 'silent') L = mixL(GREY, DUSK, sm(f, 1690, 1720));
  if (S.id === 'land') L = mixL(DUSK, GREY, sm(f, 1772, 1800));
  if (S.id === 'end') L = mixL(DAY, SUNSET, sm(f, 2100, 2140));
  const C = camAt(f); L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, S.sets.includes('desk') ? 1.2 : 6, 80); if (S.sets.includes('city') && C.pos[1] > 60) L.shadowExt = 160; return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KA = (f, c) => KS(f, c.pos, c.look, c.fov);
const SEQ = {
  hook: { logy: true, k: [KS(0, [206, 76, -48], [250, 72, -60], 40), KS(22, [150, 72, -6], [250, 40, -30], 48), KA(40, { ...AER, fov: 44 })] },
  map1: { logy: false, k: [KA(58, alignI(44, 60)), KS(74, D(-1.45, 0.85, -0.22), D(-1.546, 0, -0.9), 44), KS(94, D(0.1, 1.6, 0.9), D(0, 0, -0.1), 50), KS(112, D(1.5, 0.8, 1.15), D(1.56, 0, 0.43), 44), KS(150, D(1.66, 0.6, 1.0), D(1.63, 0, 0.39), 42), KS(178, D(1.72, 0.66, 1.2), D(1.7, 0, 0.5), 44), KA(196, alignI(44, 44))] },
  lane: { logy: true, k: [KA(214, { ...AER, fov: 30 }), KS(240, [36, 30, -80], [-30, 3, -82], 46), KS(254, [32, 9, -80], [-30, 3, -83], 45), KS(266, [22, 4.0, -79.5], [-38, 2.6, -84], 44), KS(292, [-27, 2.4, -76.6], [-38, 7, -86], 56), KS(335, [-31.5, 2.1, -77.2], [-39.5, 4.6, -84], 52),
    KS(350, [-29, 28, -79], [-38, 10, -86], 50), KS(366, [-10, 40, -70], [40, 4, -60], 48), KS(380, [18, 38, -55], [110, 0, -20], 50), KS(398, [44, 18, -30], [100, 2, 0], 50), KS(418, [48, 12, -20], [20, 4, 0], 48), KS(460, [42, 6, -10], [18, 3, 4], 44), KS(520, [40, 5, 8], [16, 3, 0], 42), KS(580, [44, 9, 20], [14, 6, 0], 44), KS(628, [52, 16, 30], [10, 10, 0], 48), KS(648, [56, 22, 40], [10, 14, 0], 50)] },
  field: { logy: false, k: [KS(628, FD(-40, 4.6, -40), FD(-30, 2.8, -20), 50), KS(660, FD(-30, 5.0, -47), FD(-30, 2.6, -10), 48), KS(690, FD(-10, 6, -30), FD(-25, 1, 10), 48), KS(720, FD(8, 3.2, -6), FD(20, 0.2, 8), 44), KS(746, FD(12, 2.8, 22), FD(3, 1.6, 34), 44), KS(770, FD(8, 2.4, 25), FD(-2, 1.6, 34), 42),
    KS(790, FD(45, 3, 18), FD(60, 1, 30), 44), KS(806, FD(50, 4, 0), FD(60, 2, 40), 46), KS(826, FD(52, 5, 10), FD(60, 2, 50), 46)] },
  port: { logy: true, k: [KS(806, [78, 9, -78], [18, 4, -34], 46), KS(846, [82, 13, -46], [18, 3, 6], 48), KA(868, { ...AER, fov: 30 })] },
  map2: { logy: false, k: [KA(886, alignI(44, 60)), KS(900, D(0.1, 2.9, 1.9), D(0.05, 0, -0.1), 52), KS(912, D(0.2, 2.8, 1.85), D(0.1, 0, -0.1), 52), KA(925, alignI(44, 44))] },
  mill: { logy: true, k: [KA(943, { ...AER, fov: 30 }), KS(972, [120, 40, 60], [195, 6, 0], 46), KS(1002, [160, 6, 18], [192, 6, 0], 44), KS(1030, [176, 3.2, 6], [200, 4, 0], 42), KS(1050, [184, 3.0, 2], [210, 3, 0], 44), KS(1068, [188, 3.0, 1], [220, 3, 0], 46)] },
  loom: { logy: false, k: [KS(1050, LM(-38, 3.5, -6.75), LM(-20, 2, -6.75), 50), KS(1100, LM(-20, 3.0, -6.75), LM(0, 1.6, -5), 46), KS(1160, LM(4, 4.5, -0.25), LM(20, 1.4, -4), 46), KS(1232, LM(26, 6, -0.25), LM(38, 3, -0.25), 48)] },
  city2: { logy: true, k: [KS(1214, [138, 22, 56], [200, 24, 0], 50), KS(1260, [150, 26, 46], [200, 28, 0], 52), KS(1305, [168, 3.0, 22], [186, 2.0, 0], 44), KS(1350, [166, 4, -10], [186, 2, 8], 44), KS(1380, [197, 17, 38], [168, 1, 76], 50), KS(1440, [196, 15, 42], [166, 1, 78], 48),
    KS(1480, [197, 16, 40], [170, 0, 74], 48), KS(1545, [198, 17, 38], [172, 0, 72], 50), KS(1610, [150, 12, 30], [190, 4, 40], 48), KS(1690, [110, 30, 20], [220, 15, 0], 50), KS(1762, [60, 70, 40], [250, 0, 0], 50), KS(1800, [30, 120, 80], [250, 0, 0], 52), KS(1846, [60, 80, 60], [220, 0, 0], 50),
    KS(1880, [150, 20, 30], [196, 4, 0], 46), KS(1930, [172, 3.2, 14], [190, 2.5, 0], 44), KS(1990, [168, 5, -20], [200, 4, 10], 46), KS(2040, [150, 40, -60], [300, 0, 0], 52), KS(2100, [70, 25, -30], [30, 3, -10], 50), KS(2140, [41, 2.5, -11], [33.5, 1.9, -18], 44), KS(2200, [40.5, 2.4, -8.5], [33.6, 1.8, -14], 40), KS(2251, [62, 22, 12], [200, 10, 0], 50)] },
};
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const LG = (Dq, p) => Dq.logy ? [p[0], Math.log(Math.max(p[1], 0.5)), p[2]] : p, UL = (Dq, p) => Dq.logy ? [p[0], Math.exp(p[1]), p[2]] : p;
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => LG(Dq, k.pos)), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const P = UL(Dq, pos), dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos: P, look: add3(P, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.08, far: 5000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c;
  if (id === 'hook') c = f >= 40 ? { ...AER, fov: fovZ(f, 40, 58, 44, 60), roll: 0 } : camSmooth(SEQ.hook, f);
  else if (id === 'map1') c = f <= 58 ? alignI(44, fovZ(f, 40, 58, 44, 60)) : f >= 196 ? alignI(44, fovZ(f, 196, 214, 44, 30)) : camSmooth(SEQ.map1, f);
  else if (id === 'lane' || id === 'old') c = f <= 214 ? { ...AER, fov: fovZ(f, 196, 214, 44, 30), roll: 0 } : camSmooth(SEQ.lane, f);
  else if (id === 'field') c = camSmooth(SEQ.field, f);
  else if (id === 'port') c = f >= 868 ? { ...AER, fov: fovZ(f, 868, 886, 30, 60), roll: 0 } : camSmooth(SEQ.port, f);
  else if (id === 'map2') c = f <= 886 ? alignI(44, fovZ(f, 868, 886, 30, 60)) : f >= 925 ? alignI(44, fovZ(f, 925, 943, 44, 30)) : camSmooth(SEQ.map2, f);
  else if (id === 'mill') c = f <= 943 ? { ...AER, fov: fovZ(f, 925, 943, 44, 30), roll: 0 } : camSmooth(SEQ.mill, f);
  else if (id === 'loom') c = camSmooth(SEQ.loom, f);
  else c = camSmooth(SEQ.city2, f);
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 };
  const desk = S.sets.includes('desk'), inner = id === 'loom'; c.near = desk ? 0.01 : inner ? 0.05 : c.pos[1] > 60 ? 0.4 : 0.08; c.far = desk ? 80 : 5000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = 0.009; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if ((S.id === 'lane' && f > 270 && f < 345) || (S.id === 'end' && f > 2120 && f < 2230) || (S.id === 'workers') || (S.id === 'epz' && f > 1910 && f < 1990)) k = 2.4; if (S.sets.includes('desk')) k = 1.8; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets, era: S.era, shops: S.id === 'end' }; W.dust = 0.06; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.1, 0.02, 0.05];
  W.night = id === 'silent' ? 0 : 0; W.gate = id === 'lane' ? sm(f, 228, 248) : 1;
  if (id === 'port' || id === 'old') W.steam = (f - 816) * 0.12;
  W.crane = id === 'sacks' || (id === 'decline' && f < 1500) ? ((f - 1376) / 50) % 1 : 0; W.sacks = id === 'sacks' ? ramp(f, 1384, 1470) : ['decline', 'silent'].includes(id) ? 1 : 0; W.plast = ['decline', 'silent'].includes(id) ? ramp(f, 1484, 1546) : 0;
  W.loomOn = id === 'loom' ? 1 : 1; W.ret = id === 'field' ? sm(f, 716, 744) : 0; W.fboat = id === 'field' ? { z: 30 + Math.max(0, f - 790) * 0.5 } : null;
  if (S.sets.includes('desk')) { W.pins = id === 'map1' ? { dundee: M.back(ramp(f, 60, 70), 2), kolkata: M.back(ramp(f, 96, 106), 2), nj: M.back(ramp(f, 128, 140), 2) } : { nj: 1, dundee: 1, kolkata: 1 }; W.routes = id === 'map2' ? ramp(f, 886, 918) : 0; }
  if (S.sets.includes('city')) { W.dust = id === 'land' || id === 'decline' ? 0.03 : 0.1; W.moteCol = '#fff4d8'; }
  if (S.sets.includes('loom')) { W.dust = 0.5; W.mote = 0.02; W.moteBox = 18; W.moteCol = '#fff0d0'; W.fall = 0.01; }
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  if (id === 'hook') { const k = sm(f, 6, 16); T3.big = { k, p: [192, 36, -8], ry: -Math.PI / 2, pop: pk(k), ext: k }; }
  if (id === 'lane' && f > 368) { const k = sm(f, 372, 384); T3.river = { k, p: [104, 9, -6], ry: Math.atan2(-(104 - 44), 0) * 0 - Math.PI / 2 + Math.PI, pop: pk(k), ext: k, bill: true }; }
  if (id === 'old' && f > 590) { const k1 = sm(f, 594, 604), k2 = sm(f, 606, 616); T3.name1 = { k: k1, p: [21, 13.5, 0], ry: Math.PI / 2, pop: pk(k1), ext: k1 }; T3.name2 = { k: k2, p: [21, 10.8, 0], ry: Math.PI / 2, pop: pk(k2), ext: k2 }; }
  if (id === 'dundee') { const k = sm(f, 1228, 1242); T3.dundee = { k, p: [196, 22, -4], ry: -Math.PI / 2, pop: pk(k), ext: k }; }
  if (id === 'epz' && f > 1920) { const k = sm(f, 1924, 1938) * (1 - sm(f, 2030, 2040)); T3.epz = { k, p: [196, 16, 0], ry: -Math.PI / 2, pop: pk(k), ext: k }; }
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.8, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const PS = 1.1; const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? PS }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const STU = ['arG1', 'arB1', 'arG2', 'arB2'];
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 180) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  if (id === 'lane') { for (let i = 0; i < 8; i++) { const t0 = 236 + i * 7, k = ramp(f, t0, t0 + 60), x = lerp(-38 + (i % 3 - 1) * 0.4, -38 + (i % 2 ? 6 : -7) + (i % 4) * 1.2, smooth(clamp((k - 0.35) / 0.65))), z = lerp(-84.4, -79.6 - (i % 3) * 0.9, Math.min(1, k * 1.6));
      if (f >= t0) add(person(T, f, STU[i % 4], 1001 + i, [x, 1.0, z], { R: i === 0 && f > 300 ? 'point' : 'hang', prop: i === 3 ? 'dbook' : undefined, bookText: 'ENGLISH', L: i === 3 ? 'hold' : 'hang', step: k > 0 && k < 1 ? stepAt(f, 0.085, i * 0.3) : 0, expr: i === 0 && f > 300 ? 'grin' : 'smile', facing: i === 0 && f > 300 ? 0.6 : 0.1 * (i % 3 - 1) })); }
    for (let i = 0; i < 6; i++) { const x = [18, 8, -2, -12, 14, 4][i] - 0.05 * (f - 214); add(person(T, f, ['bnCity', 'bnCity2', 'bnWoman'][i % 3], 1100 + i, [x, 1.0, -82.8 - (i % 2) * 0.4], { R: 'hang', step: stepAt(f, 0.08, i * 0.2), expr: 'smile', facing: -0.6 })); } }
  if (id === 'old') { add(person(T, f, 'bnSage', 1201, SAGE, { R: f > 470 ? 'palm' : 'hang', L: 'hang', expr: 'smile', facing: 0.3 }));
    const r = RNG(12); for (let i = 0; i < 12; i++) { const z = -50 + i * 8.5 + (r() - 0.5) * 2, x = 19 + (i % 3) * 2.2; if (Math.abs(z - SAGE[2]) < 3 && Math.abs(x - SAGE[0]) < 2) continue; add(person(T, f, ['bnMerch', 'bnFarmer', 'bnWoman', 'bnBoat'][i % 4], 1210 + i, [x, 1.0, z], { R: i % 3 ? 'carry' : 'hang', prop: i % 3 === 1 ? 'sack' : undefined, step: stepAt(f, 0.06, i * 0.3) * (i % 2), expr: 'smile', facing: (r() - 0.5) * 0.6 })); } }
  if (id === 'field') { add(person(T, f, 'bnFarmer', 1301, FD(-24, 0, -32), { R: 'reach', expr: 'smile', facing: 0.3 })); add(person(T, f, 'bnFarmer2', 1302, FD(14, 0, -1.6), { R: 'lift', L: 'lift', expr: 'grin', facing: -0.2 })); add(person(T, f, 'bnWoman', 1303, FD(-1, 0, 36.6), { R: 'reach', expr: 'smile', facing: 0.2 }));
    add(person(T, f, 'bnFarmer', 1304, FD(53, 0, 27), { R: 'carry', prop: 'sack', expr: 'grin', facing: 0.4, step: stepAt(f, 0.07) })); add(person(T, f, 'bnBoat', 1305, FD(60, 0.9, 33.6 + Math.max(0, f - 790) * 0.5), { R: 'hang', expr: 'smile', facing: 0 }, { blob: false })); }
  if (id === 'port') for (let i = 0; i < 8; i++) { const z = -60 + i * 9, x = 20.4 + (i % 2) * 1.6; add(person(T, f, ['bnBoat', 'bnFarmer', 'bnMerch'][i % 3], 1401 + i, [x, 1.0, z + ((f * 0.04) % 4)], { R: 'carry', prop: 'sack', step: stepAt(f, 0.07, i * 0.2), expr: 'smile', facing: 0.5 })); }
  if (id === 'mill' && f > 990) for (let i = 0; i < 10; i++) { const z = -5 + i * 1.1, x = 183 + ((f * 0.04 + i * 3.7) % 6); add(person(T, f, ['bnMill', 'bnMill2', 'bnMill3'][i % 3], 1501 + i, [x, 1.0, z], { R: 'hang', step: stepAt(f, 0.08, i * 0.3), expr: 'smile', facing: 0.6 })); }
  if (id === 'loom') { for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { if ((row + i) % 2) continue; const x = -34 + i * 8, z = -10 + row * 6.5 - 1.3; add(person(T, f, ['bnMill', 'bnMill2', 'bnMill3'][(row + i) % 3], 1600 + row * 9 + i, LM(x + 0.4, 0, z), { R: 'type', L: 'type', ty: Math.sin(f * 0.6 + i) > 0 ? 1 : 0, expr: 'neutral', facing: 0 })); } }
  if (id === 'workers' || id === 'dundee') { const r = RNG(31); for (let i = 0; i < 30; i++) { const t0 = 1290, k = ramp(f, t0, t0 + 140), x = 177 - Math.floor(i / 6) * 1.1 + 10 * k + (i % 2) * 0.4, z = -5 + (i % 6) * 2.0 + (r() - 0.5) * 0.3; if (id === 'dundee' && f < 1280) continue; add(person(T, f, ['bnMill', 'bnMill2', 'bnMill3'][i % 3], 1700 + i, [x, 1.0, z], { R: 'hang', step: k > 0 && k < 1 ? stepAt(f, 0.08, i * 0.27) : 0, expr: 'smile', facing: 0.6 }), 120); } }
  if (id === 'sacks' || id === 'decline') { for (let i = 0; i < 5; i++) add(person(T, f, ['bnMill', 'bnMill2'][i % 2], 1801 + i, [175 + i * 2.4, 1.1, 41.5 + (i % 2) * 1.6], { R: 'carry', prop: id === 'sacks' ? 'sack' : undefined, expr: id === 'decline' && f > 1556 ? 'pained' : 'smile', facing: 0.3 })); }
  if (id === 'epz') { const r = RNG(41); for (let i = 0; i < 35; i++) { const t0 = 1880, k = ramp(f, t0, t0 + 160), x = 178 - Math.floor(i / 7) * 1.2 + 11 * k + (i % 2) * 0.4, z = -6 + (i % 7) * 2.0 + (r() - 0.5) * 0.3; add(person(T, f, ['bnEpz1', 'bnEpz2', 'bnEpz3'][i % 3], 1900 + i, [x, 1.0, z], { R: 'hang', step: k > 0 && k < 1 ? stepAt(f, 0.08, i * 0.23) : 0, expr: 'smile', facing: 0.6 }), 120); } }
  if (id === 'end') { const k = ramp(f, 2100, 2252); for (let i = 0; i < 2; i++) add(person(T, f, ['arG1', 'arB1'][i], 2001 + i, [33.2 + i * 1.3, 1.015, lerp(-22, -12, k) + i * 0.4], { R: 'hang', prop: 'sbag', bagCol: ['#1f9a4a', '#c8172e'][i], step: stepAt(f, 0.08, i * 0.5), expr: 'grin', facing: 0.4 - i * 0.8 })); }
  return out; };

// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const hud = (C, sx, sy, d, s) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const th = Math.tan(C.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return C.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const UID = (C) => Math.max(3, (C.near || 0.05) * 2.5);
const OV = (key, draw, C, sx, sy, s, extra = {}) => { const d = UID(C), k = d / 3; return FX(key, draw, hud(C, sx, sy, d, s * k), s * k, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra }); };
const proj = (C, p) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const v = sub(p, C.pos), d = dot(v, fw); if (d < 0.02) return null;
  const th = Math.tan(C.fov * Math.PI / 360); return [dot(v, rt) / (d * th * 0.5625), dot(v, up) / (d * th)]; };
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], card: [0.3, 0.3, 0.47], cal: [0.27, 0.27, 0.36], x: [0.25, 0.25, 0.25] };
const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 12 } = o; let { sx = 0, sy = 0 } = o;
    if (o.at) { const pr = proj(C, o.at); if (!pr) return; [sx, sy] = pr; sy += o.dy || 0; }
    const th = 3 * Math.tan(C.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, C, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 10, ...o });
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sb = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sb), f0, f1, { kind: 'plain', sy, s, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const pin = (key, text, f0, f1, pos, col = '#e8402a', sb = '', o = {}) => UI(key, (p) => T.fxMapPin(p, text, col, sb), f0, f1, { kind: 'pin', at: pos, s: 0.42, ...o });
  const days = (key, n, lab, col, sb, f0, f1, sy, o = {}) => UI(key + n, (p) => T.fxDays(p, n, lab, col, sb), f0, f1, { kind: 'counter', sy, s: 0.5, ...o });
  const card = (key, draw, f0, f1, sx, sy, s, o = {}) => UI(key, draw, f0, f1, { kind: 'card', sx, sy, s, ...o });
  const smoke = (key, base, n = 4, col = '#d8d4cc', sc = 10) => { for (let i = 0; i < n; i++) { const u = ((t * 0.25 + i / n) % 1); push(FX(key + i + q(u, 1), (p) => T.fxSmoke(p, u, col), [base[0] + u * 10, base[1] + u * 22, base[2] + u * 4], sc * (0.6 + u), { face: 'cam', alpha: (1 - u) * 0.85, order: 4 })); } };
  // chimneys + steamer smoke
  if (S.era === 'mill' && S.sets.includes('city') && !(id === 'decline' && f > 1650)) { smoke('sA', [250, 72, -60]); smoke('sB', [250, 72, 60]); }
  if (id === 'decline' && f > 1650 && f < 1690) { const a = 1 - ramp(f, 1650, 1690); for (const [k, z] of [['sC', -60], ['sD', 60]]) { const u = 0.3; push(FX(k + q(a, 1), (p) => T.fxSmoke(p, u, '#d8d4cc'), [252, 76, z], 10, { face: 'cam', alpha: a * 0.7 })); } }
  if (id === 'port') smoke('sS', [70, 11.5, -22 + (f - 816) * 0.12], 4, '#5a5560', 4);
  // hook + map1
  if (id === 'hook') stamp('wb', 'JUTE MILL', 18, 48, 0, -0.5, '#e8b84a', { outF: 4 });
  if (id === 'map1') { if (f > 60) pin('dd', 'DUNDEE', 62, 92, MP(-2.97, 56.46, 0.2), '#7aa0d8', 'SCOTLAND', { s: 0.4, outF: 6 }); if (f > 74) stamp('x1', 'NOT HERE', 76, 92, 0, -0.45, '#e2363b', { outF: 4 });
    if (f > 98) pin('kk', 'KOLKATA', 100, 126, MP(88.36, 22.57, 0.2), '#e8903a', 'INDIA', { s: 0.4, outF: 6 }); if (f > 104) stamp('x2', 'NOT HERE', 106, 124, 0, -0.45, '#e2363b', { outF: 4 });
    if (f > 130) pin('nj', 'NARAYANGANJ', 132, 196, MP(90.5, 23.62, 0.2), '#2fae4a', 'BANGLADESH', { s: 0.44, outF: 6 }); if (f > 150) stamp('rh', 'RIGHT HERE!', 152, 194, 0, -0.5, '#2fae4a', { outF: 6 }); }
  // lane: Arribs cameo
  if (id === 'lane') { if (f > 214) pin('ar', 'ARRIBS INTERNATIONAL', 222, 300, add3(GATE_P, [0, 4.6, 0.2]), '#2f5a9c', 'SCHOOL & COLLEGE', { s: 0.4, outF: 8 }); if (f > 345) plain('rv', 'THE RIVER', 349, 398, 0.76, 0.52, '#7fe0ff', '', { size: 116, outF: 6 }); }
  if (id === 'old') { if (f > 412) label('y1', '1766', 414, 470, 0, 0.74, 0.56, '#ffd84a', '#241726', '', { outF: 6 }); if (f > 470) pin('sg', 'LAKSHMI NARAYAN THAKUR', 472, 560, add3(SAGE, [0, 2.9, 0]), '#e8902a', 'RELIGIOUS LEADER', { s: 0.38, outF: 6 });
    if (f > 520) hand('gv', 'the markets → for the god Narayan', 522, 588, -0.68, 0.6, { outF: 6 }); }
  if (id === 'field') { if (f > 640) plain('jt', 'JUTE: THE GOLDEN FIBRE', 646, 712, 0.76, 0.5, '#ffd84a', '', { size: 100, outF: 6 }); if (f > 718) label('sk', 'SOAKED', 720, 746, 0, -0.62, 0.48, '#5ac8ff', '#08283a', '', { outF: 4 }); if (f > 746) label('st', 'STRIPPED', 748, 772, 0, -0.62, 0.48, '#ffd84a', '#3a2408', '', { outF: 4 }); if (f > 772) label('ld', 'LOADED', 774, 806, 0, -0.62, 0.48, '#7fe08a', '#16301c', '', { outF: 4 }); }
  if (id === 'port') label('y8', '1800s', 822, 866, 0, 0.74, 0.56, '#ffd84a', '#241726', 'SHIPPED WORLDWIDE', { outF: 6 });
  if (id === 'map2') plain('sw', 'ALL OVER THE WORLD', 888, 925, 0.76, 0.5, '#ffd84a', '', { size: 104, outF: 4 });
  if (id === 'mill') { if (f > 944) label('y5', '1951', 946, 1000, 0, 0.74, 0.56, '#ffd84a', '#241726', '', { outF: 6 }); if (f > 1016) plain('aj', 'ADAMJEE JUTE MILL', 1018, 1058, 0.76, 0.5, '#ffd84a', '', { size: 104, outF: 4 }); }
  if (id === 'loom') { const k = sm(f, 1064, 1180); card('rc' + q(k, 2), (p) => T.fxMillRace(p, k), 1062, 1218, 0, 0.42, 0.48, { outF: 6 }); }
  if (id === 'workers') { const n = Math.round(25000 * sm(f, 1310, 1352) / 500) * 500; days('wk', n.toLocaleString('en-US'), 'WORKERS', '#ffd84a', 'AT ITS PEAK', 1308, 1375, -0.6, { outF: 6 }); }
  if (id === 'sacks') { const n = f < 1430 ? 0 : f < 1446 ? 1 : f < 1460 ? 2 : 3; if (f > 1392) card('sk' + n, (p) => T.fxSacks(p, n), 1394, 1479, 0, 0.5, 0.46, { outF: 6 }); if (f > 1378) plain('ws', "SACKS FOR THE WORLD", 1380, 1428, 0.76, 0.48, '#ffd84a', '', { size: 96, outF: 6 }); }
  if (id === 'decline') { if (f > 1484) plain('pl', 'CHEAP PLASTIC SACKS', 1486, 1548, 0.76, 0.48, '#7fe0ff', '', { size: 96, outF: 6 }); const k = sm(f, 1558, 1608); if (f > 1554) card('cd' + q(k, 2), (p) => T.fxChartDown(p, k), 1556, 1620, 0, 0.42, 0.44, { outF: 6 });
    if (f > 1584) stamp('ls', 'LOSSES', 1586, 1620, 0, -0.45, '#e2363b', { outF: 6 }); if (f > 1620) UI('cal', (p) => T.fxCal(p, 'JUN', '30', '#e2363b', '2002'), 1622, 1689, { kind: 'cal', sy: 0.42, s: 0.42, outF: 6 }); }
  if (id === 'silent') { if (f > 1694) stamp('sl', 'SILENT', 1696, 1762, 0, -0.45, '#5a5a66', { outF: 6 }); }
  if (id === 'land') { if (f > 1776) plain('wh', 'WHAT HAPPENED TO THE LAND?', 1778, 1842, 0.76, 0.48, '#ffffff', '', { size: 92, outF: 6 }); }
  if (id === 'epz') { if (f > 1848) label('ep', 'ADAMJEE EPZ', 1850, 1916, 0, 0.74, 0.56, '#2f6fd8', '#ffffff', 'EXPORT PROCESSING ZONE', { outF: 6 }); const n = f < 1960 ? 1 : f < 1990 ? 2 : f < 2010 ? 3 : 4; if (f > 1924) card('pr' + n, (p) => T.fxProducts(p, n), 1926, 2040, 0, 0.42, 0.46, { outF: 6 });
    if (f > 2044) days('bn', '$1B+', 'EVERY YEAR', '#7fe08a', 'IN EXPORTS', 2046, 2099, 0.0, { outF: 6 }); }
  if (id === 'end') { if (f > 2106) plain('sk2', "ONCE: THE WORLD'S SACKS", 2108, 2168, 0.76, 0.48, '#ffd84a', '', { size: 92, outF: 6 }); const k = M.back(ramp(f, 2176, 2192), 1.6); if (f > 2174) card('bg' + q(k, 1), (p) => T.fxBag(p, k), 2176, 2251, 0, 0.4, 0.46, { outF: 0 }); }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
