// "The Island That Looks Like Another Planet" — Socotra (49.21 s after 1.25x speed-up; voice 0–1476, TOTAL 1500 story frames @ 30;
// rendered at 60 fps: output frame i = story time i/2)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 1500;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const bell = (f, a, b, c, d) => sm(f, a, b) * (1 - sm(f, c, d));
const MX = -20000, DXX = 20000;
const MP = (x, y, z) => [x + MX, y, z], DK = (x, y, z) => [x + DXX, y, z];
const INSET = { hk: [-0.5, 0.012, 0.45], map: [0.5, 0.012, -0.5], sp: [-0.5, 0.012, 0.45], tr: [0.5, 0.012, -0.5] }, INSET_H = 0.64;
const abv = (k, f, hk, off, fov) => { const P = DK(...INSET[k]), d = (INSET_H / 2) / Math.tan(25 * Math.PI / 180); return KS(f, [P[0], P[1] + d * hk, P[2] + d * off], P.slice(), fov); }; // above an inset, already facing its final way (no spin near vertical)
const alignI = (k, F0, fov) => { const P = DK(...INSET[k]), d = (INSET_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [P[0], P[1] + d, P[2] + d * 0.002], look: P.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
// Socotra on the map: home (39.2, 14.9); joined to Arabia 20 Mya at offset JOIN
const SO_HOME = [39.2, 14.9], JOIN = [-3, -36.5];
export const AER = {
  hk: { pos: [0.62, 2.12, -2.75], look: [0.0, 1.98, -0.55], fov: 50 },
  map: { pos: MP(10, 205, 245), look: MP(6, 0, 8), fov: 50 },
  sp: { pos: [1.05, 1.7, 2.5], look: [0.05, 1.44, 0.56], fov: 50 },
  tr: { pos: [10, 9, 24], look: [38, 3, -10], fov: 50 },
};

export const SHOTS = [
  { id: 'hook', a: 0, b: 179, light: 'dawn', sets: ['isl'] },
  { id: 'desk1', a: 180, b: 257, light: 'desk', sets: ['desk'] },
  { id: 'map', a: 258, b: 444, light: 'mapL', sets: ['map'] },
  { id: 'count', a: 445, b: 650, light: 'day', sets: ['isl'] },
  { id: 'tree', a: 651, b: 1002, light: 'treeDyn', sets: ['isl'] },
  { id: 'sap', a: 1003, b: 1124, light: 'treeDyn', sets: ['isl'] },
  { id: 'desk2', a: 1125, b: 1239, light: 'deskD', sets: ['desk'] },
  { id: 'trouble', a: 1240, b: 1399, light: 'stormDyn', sets: ['isl'] },
  { id: 'goats', a: 1400, b: 1499, light: 'stormDyn', sets: ['isl'] },
];
const DISS0 = [[174, 186, 180], [251, 265, 258], [438, 452, 445], [645, 657, 651], [1118, 1132, 1125], [1233, 1247, 1240]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- light ----------
const BASE = { hemi: 1.0, env: 0.6, sunDisc: '#ffe8c0', sunSize: 0.012, shadowExt: 60, ink: 0, cloudsOn: false, cloudTint: '#ffffff', ao: 0.95, rim: 0.6, rimCol: '#ffd8a0' };
export const LIGHTS = {
  dawn: { ...BASE, az: 105, el: 7, sun: '#ffb27a', sunI: 4.6, sky: '#a8b4cc', ground: '#3a2e22', hemiK: 0.2, skyTop: '#2e4a7a', skyHor: '#ffbe86', fog: '#b08a74', fogNear: 80, fogFar: 1500, sat: 1.42, gain: '#fff0e0', vig: 0.42, bloom: 0.46, bloomT: 0.8, rim: 1.0, rimCol: '#ffb070', expo: 0.88, cloudTint: '#ffd8c0' },
  day: { ...BASE, az: 150, el: 42, sun: '#fff0d8', sunI: 4.7, sky: '#8ab4e0', ground: '#3a3226', hemiK: 0.22, skyTop: '#2464b0', skyHor: '#c4e0f0', fog: '#a8c4dc', fogNear: 120, fogFar: 1700, sat: 1.34, gain: '#fff6ec', vig: 0.36, bloom: 0.34, bloomT: 0.88, rim: 0.65, expo: 0.85, sunSize: 0.008 },
  mistM: { ...BASE, az: 70, el: 16, sun: '#ffd8a8', sunI: 4.0, sky: '#9aacc4', ground: '#2a2a26', hemiK: 0.24, skyTop: '#4a6a98', skyHor: '#e8d4c0', fog: '#8e9ca8', fogNear: 40, fogFar: 760, sat: 1.36, gain: '#f6f4ff', vig: 0.46, bloom: 0.48, bloomT: 0.8, rim: 0.95, rimCol: '#ffd8a8', expo: 0.84, cloudTint: '#f4f4f4' },
  harsh: { ...BASE, az: 205, el: 68, sun: '#fff4e2', sunI: 4.3, sky: '#98bce4', ground: '#4a4030', hemiK: 0.17, skyTop: '#1c58a6', skyHor: '#d8e8f2', fog: '#c4d6e6', fogNear: 150, fogFar: 1800, sat: 1.4, gain: '#fff4e4', vig: 0.36, bloom: 0.36, bloomT: 0.86, rim: 0.5, expo: 0.66, sunSize: 0.008 },
  aft: { ...BASE, az: 250, el: 26, sun: '#ffd49a', sunI: 4.7, sky: '#a0b6d6', ground: '#3a3024', hemiK: 0.2, skyTop: '#3466ae', skyHor: '#ffd6ac', fog: '#c8b6a4', fogNear: 90, fogFar: 1400, sat: 1.38, gain: '#fff0e0', vig: 0.42, bloom: 0.42, bloomT: 0.83, rim: 0.9, rimCol: '#ffc888', expo: 0.86 },
  storm: { ...BASE, az: 255, el: 12, sun: '#d0bcb0', sunI: 1.7, sky: '#5a6070', ground: '#1e1c1a', hemiK: 0.34, skyTop: '#262a36', skyHor: '#7a7270', fog: '#58585e', fogNear: 50, fogFar: 640, sat: 1.18, gain: '#eef0f8', vig: 0.52, bloom: 0.32, bloomT: 0.85, rim: 0.55, rimCol: '#c8c8d8', expo: 0.95, sunSize: 0, cloudTint: '#9a9aa4' },
  dusk: { ...BASE, az: 262, el: 6, sun: '#ff9a54', sunI: 4.6, sky: '#8a6a74', ground: '#2a1e18', hemiK: 0.2, skyTop: '#2a2c5a', skyHor: '#ff9a5c', fog: '#a87062', fogNear: 70, fogFar: 1100, sat: 1.42, gain: '#fff0e0', vig: 0.44, bloom: 0.46, bloomT: 0.8, rim: 1.0, rimCol: '#ffa060', expo: 0.88, cloudTint: '#ffb89a' },
  desk: { ...BASE, az: 125, el: 38, sky: '#3a3028', ground: '#140e0a', hemiK: 0.16, sun: '#ffd8a8', sunI: 3.4, expo: 0.82, fog: '#1e1a16', fogNear: 30, fogFar: 120, skyTop: '#1e1a16', skyHor: '#1e1a16', sat: 1.32, gain: '#fff0dc', vig: 0.5, bloom: 0.38, bloomT: 0.85, rim: 0.4, cloudsOn: false, sunSize: 0,
    points: [{ p: DK(3.05, 1.2, -1.4), c: '#ffd8a0', i: 1.4, r: 6 }] },
  mapL: { ...BASE, az: 130, el: 38, sun: '#fff0d8', sunI: 3.8, sky: '#3a4a64', ground: '#0a0c10', hemiK: 0.2, skyTop: '#05070e', skyHor: '#18263a', fog: '#0e1620', fogNear: 320, fogFar: 1400, stars: 0.35, sat: 1.18, gain: '#fff4e8', vig: 0.48, bloom: 0.42, bloomT: 0.82, rim: 0.8, rimCol: '#ffd0a0', expo: 0.88, cloudsOn: false, sunSize: 0 },
};
LIGHTS.deskD = { ...LIGHTS.desk, az: 110, el: 30, sun: '#ffd0a0', sunI: 3.1, sat: 1.3, vig: 0.54, points: [{ p: DK(3.05, 1.2, -1.4), c: '#ffc890', i: 1.6, r: 6 }] };
const NUM = ['az', 'el', 'sunI', 'hemiK', 'fogNear', 'fogFar', 'sat', 'vig', 'bloom', 'bloomT', 'rim', 'expo', 'sunSize'], COL = ['sun', 'sky', 'ground', 'skyTop', 'skyHor', 'fog', 'gain', 'rimCol', 'cloudTint'];
const hx = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixC = (a, b, k) => '#' + hx(a).map((v, i) => Math.round(lerp(v, hx(b)[i], k)).toString(16).padStart(2, '0')).join('');
const mixL = (A, B, k) => { const L = { ...A }; for (const n of NUM) L[n] = lerp(A[n] ?? 0, B[n] ?? 0, k); for (const c of COL) L[c] = mixC(A[c] || '#ffffff', B[c] || '#ffffff', k); return L; };
const dynLight = (id, f) => { if (id === 'treeDyn') { if (f < 1003) return mixL(LIGHTS.mistM, LIGHTS.harsh, sm(f, 928, 952)); return mixL(LIGHTS.harsh, LIGHTS.aft, sm(f, 1003, 1040)); }
  if (id === 'stormDyn') return mixL(LIGHTS.storm, LIGHTS.dusk, sm(f, 1418, 1470)); return { ...LIGHTS[id] }; };
const lightFor = (S, f) => { const L = dynLight(S.light, f); const Cm = camAt(f); const d = dist(Cm.pos, Cm.look);
  L.shadowExt = S.sets.includes('map') ? 190 : clamp(d * 0.6, S.sets.includes('desk') ? 1.2 : 9, 120); return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KAf = (f, c, fov) => KS(f, c.pos, c.look, fov);
const SO = (f) => { const so = soOff(f); return [MX + SO_HOME[0] + so[0], 0, SO_HOME[1] + so[1]]; };
const soOff = (f) => { const back = sm(f, 284, 318), go = M.easeOut(clamp((f - 330) / 52)); const k = back * (1 - go); return [JOIN[0] * k, JOIN[1] * k]; };
const LEDGE = (lx, ly, lz) => { const c = Math.cos(0.35), s = Math.sin(0.35); return [-21 + lx * c + lz * s, ly, 16 - lx * s + lz * c]; };
const SEQ = {
  hook: [KS(0, [44, 30, 74], [2, 5, 2], 46), KS(48, [24, 13, 40], [0, 5, 0], 46), KS(92, [-6, 5.2, 16], [0, 4.5, 0], 48), KS(124, [-8.4, 3.0, -6.6], [0, 3.0, -0.6], 46), KS(150, [-1.6, 2.3, -3.6], [0.0, 2.05, -0.6], 46), KAf(174, AER.hk, 50)],
  desk1: () => [KAf(186, alignI('hk', 50, 36), 36), abv('hk', 194, 1.3, 0.28, 40), KS(206, DK(-0.35, 1.45, 2.1), DK(-0.15, 0.05, -0.25), 44), KS(230, DK(1.15, 0.8, 0.55), DK(0.45, 0.05, -0.5), 42), abv('map', 242, 1.35, 0.3, 50), KAf(251, alignI('map', 50, 50), 50)],
  map: [KAf(265, AER.map, 36), KS(292, MP(16, 170, 200), MP(10, 0, 4), 48), KS(330, MP(34, 74, 82), MP(32, 0, -6), 46), KS(372, MP(46, 30, 46), MP(38, 0, 12), 44), KS(410, MP(44, 13, 30), MP(39, 1.5, 15), 44), KS(444, MP(40.5, 6.5, 21.5), MP(39.2, 2.0, 15.2), 46)],
  count: [KS(438, [0, 46, 66], [0, 0, 30], 50), KS(470, [0, 15, 60], [0, 0, 34], 46), KS(512, [0, 7.5, 10.5], [0, 1.0, 30], 46), KS(560, [9, 5.5, 9.5], [-1, 1.4, 28], 46), KS(596, LEDGE(0.9, 2.5, 4.4), LEDGE(0, 1.1, 0), 46), KS(650, LEDGE(-0.5, 2.1, 3.4), LEDGE(-0.4, 1.15, 0), 44)],
  tree: [KS(645, [-15, 1.6, 13], [0, 5.5, 0], 48), KS(690, [-7.5, 1.3, 11.5], [0, 5.8, 0], 50), KS(724, [-2, 3.2, 17.5], [0, 6.2, 0], 50), KS(790, [1.5, 3.6, 18.5], [0, 6.4, 0], 50), KS(830, [6.6, 7.4, 10.2], [2.8, 7.6, 1.6], 44), KS(860, [4.6, 5.2, 18.5], [0.6, 5.6, 0], 48), KS(900, [0.5, 5.0, 22.0], [0, 5.4, 0], 50), KS(935, [3.5, 4.2, 18.5], [1, 3.8, 0], 50), KS(965, [9.5, 3.4, 13.5], [2.2, 1.0, 1.5], 50), KS(1000, [7.6, 3.0, 11.0], [1.8, 1.2, 1.4], 48)],
  sap: [KS(1000, [7.6, 3.0, 11.0], [1.8, 1.2, 1.4], 48), KS(1030, [2.9, 1.95, 4.9], [0.3, 1.45, 0.6], 46), KS(1070, [2.0, 1.8, 3.8], [0.1, 1.4, 0.6], 44), KS(1100, [1.35, 1.72, 2.95], [0.05, 1.42, 0.57], 46), KAf(1118, AER.sp, 50)],
  desk2: () => [KAf(1132, alignI('sp', 50, 36), 36), abv('sp', 1140, 1.3, 0.28, 40), KS(1154, DK(0.3, 1.95, -2.9), DK(0.3, 1.85, -5.7), 46), KS(1172, DK(-0.95, 0.8, 2.15), DK(-1.4, 0.2, 0.9), 42), KS(1194, DK(0.55, 0.8, 2.45), DK(0.1, 0.22, 1.15), 42), KS(1212, DK(2.2, 0.8, 2.0), DK(1.85, 0.2, 0.75), 42), abv('tr', 1224, 1.35, 0.3, 50), KAf(1233, alignI('tr', 50, 50), 50)],
  trouble: [KAf(1247, AER.tr, 36), KS(1280, [16, 6.5, 16], [40, 3, -12], 46), KS(1310, [22, 3.4, 9.5], [42, 2.6, -12], 46), KS(1345, [29, 1.8, 3.2], [40, 1.6, -9], 46), KS(1372, [34.6, 1.6, 2.2], [38.4, 0.7, -3.4], 44), KS(1399, [37.0, 1.5, 3.6], [41, 0.7, -2.2], 46)],
  goats: [KS(1399, [37.0, 1.5, 3.6], [41, 0.7, -2.2], 46), KS(1420, [41, 1.7, 13.5], [47, 0.8, 6], 46), KS(1445, [44.6, 1.25, 10.6], [47.2, 0.55, 6.8], 42), KS(1468, [42, 3.5, 16], [47, 1.0, 6], 46), KS(1499, [30, 11, 30], [46, 1.5, 3], 50)],
};
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A_ = K[i], B = K[i + 1], h = B.f - A_.f, u = (f - A_.f) / h, pa = get(A_), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0); const P = get(K[j - 1]), N = get(K[j + 1]); return P.map((v, m) => 0.92 * (N[m] - v) / (K[j + 1].f - K[j - 1].f)); };
  const lim = (m) => m.map((v, k) => { const d = (pb[k] - pa[k]) / h; if (d * v < 0 || Math.abs(d) < 1e-9) return 0; return Math.sign(v) * Math.min(Math.abs(v), 3 * Math.abs(d)); });
  const ma = lim(tan(i)), mb = lim(tan(i + 1)), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (K, f) => { const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
const PAPER = [[174, 186, 'hk', 'hk'], [251, 265, 'map', 'map'], [1118, 1132, 'sp', 'sp'], [1233, 1247, 'tr', 'tr']];
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.05, far: 12000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c = null;
  for (const [a, b, k, w] of PAPER) if (f >= a && f <= b) { const fov = window.__AERSNAP ? 50 : fovZ(f, a, b, 50, 36); c = S.sets.includes('desk') ? alignI(k, 50, fov) : { ...AER[w], fov, roll: 0 }; }
  if (!c) { const K = typeof SEQ[id] === 'function' ? SEQ[id]() : SEQ[id]; c = camSmooth(K, f); }
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 };
  const desk = S.sets.includes('desk'); c.near = desk ? 0.004 : (id === 'hook' && f > 140) || id === 'sap' ? 0.02 : 0.1; c.far = desk ? 80 : 12000; return c; };
const STEP = () => (typeof window !== 'undefined' && window.__STEP) || 1;
const camAt = (f) => { const c = camRaw(f), S = shotAt(f), id = S.id; c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0]; c.glitch = 0;
  if (id === 'map') c.zb = 0.35 * bell(f, 326, 332, 340, 356);
  if (id === 'sap') c.flash = f >= 1012 ? 0.35 * Math.exp(-(f - 1012) / 3) * (f < 1030 ? 1 : 0) : 0;
  const st = STEP(); if (f - st >= 0 && shotAt(f - st).id === id) { const p = camRaw(f - st), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.8, my = dot(dF, U) / th * 0.5 * 0.8; const l = Math.hypot(mx, my), cap = 0.016 * st; if (l > 0.003 * st) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 40)); return c; };
const dofAt = (f) => { const S = shotAt(f), Cm = camAt(f); let k = 0; const focus = dist(Cm.pos, Cm.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if (S.sets.includes('desk')) k = 1.1; if (S.id === 'hook' && f > 140) k = 0.8; if (S.id === 'sap' && f > 1035) k = 0.8; if (S.id === 'count' && f > 600) k = 0.7; if (S.id === 'goats' && f > 1425 && f < 1462) k = 0.7; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }, t = f / 30; W.dust = 0; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#fff0d8'; W.fall = 0.02; W.wind = [0.5, 0.05, 0.1];
  if (S.sets.includes('isl')) { const U = { mist: 0.3, bank: 0.7 };
    if (id === 'hook') { U.mist = 0.5 - 0.3 * sm(f, 60, 150); U.oldOoze = sm(f, 110, 160); W.dust = 0.12; W.moteCol = '#ffe0c0'; }
    if (id === 'count') { U.mist = 0.12; U.bank = 0.45; U.grid = { show: sm(f, 448, 505), gold: sm(f, 520, 546) * (1 - sm(f, 600, 640)), rise: bell(f, 528, 552, 598, 630), dim: 0.55 * bell(f, 520, 546, 600, 640) }; W.dust = 0.08; W.moteCol = '#ffffe0'; }
    if (id === 'tree' || id === 'sap') { const mistK = id === 'tree' ? 0.35 + 0.65 * bell(f, 796, 830, 926, 958) : 0; U.mist = mistK; U.bank = 0.8 - 0.4 * sm(f, 930, 960);
      if (id === 'tree') { U.umb = { k: bell(f, 722, 734, 794, 808), drop: sm(f, 768, 790), flip: sm(f, 740, 766) }; U.drops = { bead: sm(f, 818, 858), flow: sm(f, 872, 926) }; if (f > 930) U.drops = null; U.lift = bell(f, 856, 880, 926, 946);
        U.wet = sm(f, 940, 962); U.dry = sm(f, 946, 980); }
      if (id === 'sap') { U.wet = 1 - sm(f, 1003, 1030); U.dry = 1 - sm(f, 1003, 1030); U.cut = sm(f, 1008, 1018); U.ooze = sm(f, 1028, 1104); }
      W.dust = 0.2 * bell(f, 800, 830, 926, 950); W.mote = 0.016; W.moteBox = 10; W.moteCol = '#e8f4ff'; W.fall = 0.05; W.wind = [0.25, 0.02, 0.05]; }
    if (id === 'trouble' || id === 'goats') { U.mist = 0.18; U.bank = 0.9; U.twigs = true; if (id === 'goats') U.sap = { s: sm(f, 1404, 1418) * (1 - 0.92 * sm(f, 1440, 1462)) }; W.dust = 0.22; W.mote = 0.01; W.moteCol = '#e0d8c8'; W.wind = [2.4, 0.1, 0.4]; W.fall = 0.1; }
    W.isl = U; }
  if (S.sets.includes('map')) { const so = soOff(f); W.map = { so, soRot: 0.12 * (Math.abs(so[1]) / 36.5), rift: bell(f, 316, 326, 346, 372), dust: f > 326 && f < 400 ? (f - 326) / 74 : -1, mini: sm(f, 372, 432) }; }
  if (S.sets.includes('desk')) { W.desk = { uses: id === 'desk2', ins: id === 'desk1' ? ['hk', 'map'] : ['sp', 'tr'] }; W.dust = 0.12; W.mote = 0.004; W.moteBox = 2; W.moteCol = '#ffe8c8'; }
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  const Cm = camAt(f), fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), th = Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625;
  const inFrame = (p, half) => { const d = sub(p, Cm.pos), z = dot(d, fw); if (z < 0.05) return 0; const x = Math.abs(dot(d, rt) / (z * tw)) + half / (z * tw), y = Math.abs(dot(d, up) / (z * th)) + 0.4 * half / (z * th); return (1 - sm(x, 0.82, 0.92)) * (1 - sm(y, 0.84, 0.94)); };
  const t3 = (id_, a, b, p, extra = {}) => { if (f < a || f > b) return; const half = (extra.half ?? 10); const k = sm(f, a, a + 12) * (1 - sm(f, b - 10, b)) * inFrame(p, half); if (k < 0.002) return; T3[id_] = { k, p, bill: true, pop: pk(k), ext: k, ...extra }; };
  if (id === 'map') { t3('yemen', 262, 340, MP(-22, 7, -30), { half: 18 }); t3('somalia', 268, 330, MP(-18, 7, 50), { half: 16 }); t3('socotra', 262, 420, add3(SO(f), [0, 8.5, 0]), { half: 12 }); }
  if (id === 'count') { t3('n825', 470, 520, [0, 3.2, 48.5], { half: 4.4 }); t3('only', 528, 596, [0, 4.2, 40], { half: 4.8 }); }
  if (id === 'tree') { t3('dbt', 662, 716, [0, 11.2, 0], { half: 2.4 }); t3('mist', 814, 856, [6.8, 8.2, 3.2], { half: 2.8 }); }
  if (id === 'trouble') t3('zero', 1352, 1396, [40.4, 1.6, -5.2], { half: 2.2 });
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 1, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const stepAt = (f, sp, ph) => q(((f * sp + ph) % 1 + 1) % 1, 2);
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return R(T, who, o2, pos, extra); };
const walker = (T, f, who, seed, p0, p1, f0, f1, o = {}, extra = {}) => { const k = smooth(clamp((f - f0) / (f1 - f0))); const p = [lerp(p0[0], p1[0], k), p0[1], lerp(p0[2], p1[2], k)]; return person(T, f, who, seed, p, { step: k > 0.001 && k < 0.999 ? stepAt(f, 0.045, seed * 0.1) : 0, ...o }, extra); };
const goat = (T, f, seed, pos, o = {}, extra = {}) => { const g = { col: '#f2ede4', patch: '#5a3b2a', ...o, blink: blinkAt(f, seed) }; return { key: 'goat' + JSON.stringify(g), draw: (p) => T.fxGoat(p, g), x: pos[0], y: pos[1], z: pos[2], s: 1.15, pen: false, ...extra }; };
const goatWalk = (T, f, seed, p0, p1, f0, f1, o = {}, extra = {}) => { const k = M.easeOut(clamp((f - f0) / (f1 - f0))); const p = [lerp(p0[0], p1[0], k), 0.02, lerp(p0[2], p1[2], k)]; const mv = k > 0.001 && k < 0.995;
  return goat(T, f, seed, p, { step: mv ? stepAt(f, 0.07, seed * 0.13) : 0, ...o }, { flip: p1[0] < p0[0], ...extra }); };
const lizard = (T, f, i, pos, o = {}) => { const k = { col: o.col || ['#5fb04a', '#4aa06a', '#7ac04a'][i % 3], col2: o.col2 || ['#e8902a', '#d8603a', '#f2c230'][i % 3], k: o.k ?? 0, gold: o.gold }; return { key: 'liz' + JSON.stringify(k), draw: (p) => T.fxLizard(p, k), x: pos[0], y: pos[1], z: pos[2], s: 0.55, pen: false, ground: pos[1], flip: !!o.flip }; };
const GY = 0.02;
const actorsAt = (f, T) => { if (typeof window !== 'undefined' && window.NOACT) return []; const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), add = (a, far = 220) => { if (a && dist([a.x, a.y, a.z], Cm.pos) < far) out.push(a); };
  if (id === 'hook') { const sh = f > 118; add(walker(T, f, 'sA', 601, [-6.0, GY, -6.4], [-2.1, GY, -3.3], 10, 96, { R: sh ? 'point' : f > 96 ? 'wave' : 'hang', L: sh ? 'shield' : 'hang', expr: sh ? 'shock' : 'grin', facing: 0.55 }));
    add(walker(T, f, 'sB', 602, [5.4, GY, -7.0], [2.0, GY, -3.2], 20, 100, { R: f > 100 ? 'carry' : 'hang', L: f > 128 ? 'up' : 'hang', prop: f > 100 ? 'glass' : undefined, expr: f > 128 ? 'laugh' : 'smile', facing: -0.55 }));
    add(person(T, f, 'sC', 603, [0.5, GY, -5.6], { R: f > 60 ? 'palm' : 'wave', L: 'hip', expr: 'grin', facing: 0.1 })); }
  if (id === 'desk1') { add(person(T, f, 'sA', 611, DK(0.05, 0.004, 0.05), { R: f > 222 ? 'point' : 'wave', L: f > 196 ? 'up' : 'hip', expr: f > 222 ? 'grin' : 'laugh', facing: 0.5 }, { s: 0.2, ground: 0.004 }), 20);
    add(person(T, f, 'sB', 612, DK(1.05, 0.004, -0.05), { R: 'carry', prop: 'clip', L: 'hang', expr: 'smile', facing: -0.6 }, { s: 0.2, ground: 0.004 }), 20); }
  if (id === 'count') { const ledge = f > 580;
    if (!ledge) { add(person(T, f, 'sA', 621, [-4.2, GY, 20.2], { R: 'carry', prop: 'clip', L: f > 520 ? 'point' : 'hang', expr: f > 520 ? 'shock' : 'smile', facing: 0.3 }));
      add(person(T, f, 'sB', 622, [3.4, GY, 20.0], { R: f > 525 ? 'up' : 'carry', L: f > 525 ? 'up' : 'hang', prop: f > 525 ? undefined : 'glass', expr: f > 525 ? 'laugh' : 'smile', facing: -0.3 }));
      add(person(T, f, 'sC', 623, [8.6, GY, 19.6], { R: 'point', L: 'hip', expr: 'grin', facing: -0.6 })); add(person(T, f, 'sK', 624, [-9.4, GY, 19.8], { R: 'up', L: f > 530 ? 'up' : 'hang', expr: 'laugh', facing: 0.5 }, { s: 0.78 })); }
    else { for (let i = 0; i < 10; i++) { const lx = -3.6 + i * 0.8, endem = i !== 6; const g = endem ? sm(f, 600 + i * 2, 612 + i * 2) : 0; add(lizard(T, f, i, LEDGE(lx, 1.0, 0.1 + (i % 2) * 0.25), { k: q(g, 1), gold: g > 0.5, flip: i % 3 === 0, col: endem ? undefined : '#8a8a80', col2: endem ? undefined : '#6a6a60' })); }
      add(person(T, f, 'sB', 625, LEDGE(4.9, GY, 1.6), { R: 'carry', prop: 'glass', L: 'hip', expr: f > 610 ? 'shock' : 'smile', facing: -0.6 })); add(person(T, f, 'sK', 626, LEDGE(-5.4, GY, 1.7), { R: 'point', L: 'up', expr: 'laugh', facing: 0.6 }, { s: 0.78 })); } }
  if (id === 'tree') { const shade = f > 936, mist = f > 806 && f < 936;
    if (!shade) { add(person(T, f, 'sA', 631, [3.1, GY, 6.4], { R: f > 700 ? 'up' : 'point', L: mist ? 'palm' : 'hang', expr: f > 724 && f < 800 ? 'shock' : 'grin', facing: -0.4 }));
      add(person(T, f, 'sB', 632, [-2.9, GY, 6.8], { R: mist ? 'palm' : 'shield', L: f > 860 && f < 936 ? 'up' : 'hang', expr: f > 856 ? 'laugh' : 'shock', facing: 0.4 }));
      add(person(T, f, 'sC', 633, [0.4, GY, 8.6], { R: 'palm', L: f > 740 ? 'point' : 'hip', expr: 'grin', facing: 0.05 })); }
    else { add(person(T, f, 'sA', 634, [1.6, GY, 3.4], { R: 'cross', L: 'cross', expr: 'smile', facing: 0.4 }));
      add(person(T, f, 'sB', 635, [7.8, GY, 4.6], { R: 'temple', L: 'shield', expr: 'pained', facing: -0.6 })); add(person(T, f, 'sC', 636, [3.6, GY, 2.2], { R: 'wave', L: 'hip', expr: 'grin', facing: 0.2 })); } }
  if (id === 'sap') { const oz = f > 1030; add(person(T, f, 'sC', 641, [1.05, GY, 1.25], { R: 'palm', prop: f < 1060 ? 'knife' : undefined, L: f > 1060 ? 'point' : 'hip', expr: oz ? 'grin' : 'neutral', facing: -0.7 }));
    add(person(T, f, 'sA', 642, [-1.35, GY, 1.65], { R: oz ? 'shield' : 'hang', L: oz ? 'temple' : 'hip', expr: oz ? 'shock' : 'nervous', facing: 0.6 })); add(person(T, f, 'sB', 643, [-0.25, GY, 2.65], { R: f > 1074 ? 'carry' : 'hang', prop: f > 1074 ? 'jar' : undefined, L: 'hang', expr: oz ? 'laugh' : 'smile', facing: 0.2 })); }
  if (id === 'desk2') { add(person(T, f, 'sA', 651, DK(-0.85, 0.0, 1.55), { R: f > 1160 && f < 1185 ? 'point' : 'wave', L: 'hip', expr: 'grin', facing: -0.5 }, { s: 0.2 }), 20);
    add(person(T, f, 'sB', 652, DK(1.15, 0.0, 1.25), { R: f > 1200 ? 'point' : 'hang', L: 'hang', expr: f > 1200 ? 'laugh' : 'smile', facing: 0.5 }, { s: 0.2 }), 20); }
  if (id === 'trouble') { const sad = f > 1300; add(walker(T, f, 'sA', 661, [24, GY, -3.6], [33.6, GY, -3.9], 1248, 1330, { R: sad ? 'shrug' : 'point', L: sad ? 'shrug' : 'hang', expr: sad ? 'pained' : 'nervous', facing: 0.5 }));
    add(walker(T, f, 'sB', 662, [21, GY, -4.4], [38.6, GY, -4.4], 1250, 1352, { R: 'carry', prop: 'glass', L: 'hang', expr: f > 1360 ? 'shock' : 'nervous', facing: 0.4 }));
    add(walker(T, f, 'sC', 663, [27, GY, -5.2], [41.6, GY, -4.6], 1262, 1356, { R: f > 1356 ? 'point' : 'hang', L: 'hip', expr: f > 1356 ? 'pained' : 'neutral', facing: -0.2 })); }
  if (id === 'goats') { const eat = sm(f, 1432, 1440) * (1 - sm(f, 1460, 1466)), chew = f > 1440 && f < 1470 ? q(Math.abs(Math.sin(f * 0.6)), 1) : 0;
    add(goatWalk(T, f, 701, [56, 0, 7.4], [47.55, 0, 7.1], 1404, 1432, { eat: q(eat, 2), chew, leaf: f > 1456 && f < 1476, expr: f > 1450 ? 'happy' : undefined }));
    const herd = [[702, [60, 0, 4], [51.2, 0, 4.4], 1410, 1450, '#3a2e28', '#f2ede4'], [703, [62, 0, 10.5], [52.4, 0, 9.8], 1416, 1456, '#c8a070', '#f2ede4'], [704, [64, 0, 2], [55.5, 0, 2.2], 1424, 1470, '#f2ede4', '#2a2220'], [705, [66, 0, 12], [56.8, 0, 11.6], 1430, 1478, '#6a4a30', '#2a2220'], [706, [70, 0, 6.5], [58.5, 0, 6.8], 1436, 1490, '#e8e0d0', '#8a5a3a']];
    for (const [sd, a, b, f0, f1, c, pt] of herd) add(goatWalk(T, f, sd, a, b, f0, f1, { col: c, patch: pt, eat: f > f1 ? q(0.8 * sm(f, f1, f1 + 8), 2) : 0 }));
    add(person(T, f, 'sA', 671, [42.6, GY, 9.6], { R: f > 1446 ? 'temple' : 'point', L: f > 1446 ? 'shield' : 'hang', expr: f > 1446 ? 'pained' : 'shock', facing: 0.5 }));
    add(person(T, f, 'sB', 672, [41.0, GY, 7.2], { R: f > 1446 ? 'shrug' : 'carry', prop: f > 1446 ? undefined : 'glass', L: f > 1446 ? 'shrug' : 'hang', expr: f > 1446 ? 'nervous' : 'shock', facing: 0.6 }));
    add(walker(T, f, 'sK', 673, [38.2, GY, 11.8], [45.0, GY, 10.6], 1450, 1490, { R: 'wave', L: 'up', expr: 'laugh', facing: 0.6 }, { s: 0.78 })); add(person(T, f, 'sC', 674, [44.2, GY, 3.4], { R: 'wave', L: 'hip', expr: 'pained', facing: 0.4 })); }
  return out; };

// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, fx: true, pen: false, ...extra });
const hud = (Cm, sx, sy, d, s) => { const fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw); const th = Math.tan(Cm.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return Cm.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const UID = (Cm) => Math.max(3, (Cm.near || 0.05) * 2.5);
const OV = (key, draw, Cm, sx, sy, s, extra = {}) => { const d = UID(Cm), k = d / 3; return FX(key, draw, hud(Cm, sx, sy, d, s * k), s * k, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra }); };
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], label: [0.19, 0.08, 0.48], stamp: [0.13, 0.13, 0.45], card: [0.3, 0.3, 0.47] };
const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 10 } = o; let { sx = 0, sy = 0 } = o;
    const th = 3 * Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, Cm, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 8, ...o });
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sb = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sb), f0, f1, { kind: 'plain', sy, s: s * 1.3, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const stat = (key, big, lab, f0, f1, sy, col = '#ffd84a', o = {}) => { const k = clamp((f - f0) / 12); UI(key + big + q(k, 2), (p) => T.fxStat(p, big, lab, col, k), f0, f1, { kind: 'card', sy, s: o.s ?? 0.62, inF: 4, outF: 8, ...o }); };
  const count = (key, n0, n1, lab, f0, f1, sy, col, fmt = (v) => Math.round(v).toLocaleString('en-US'), o = {}) => { const v = lerp(n0, n1, sm(f, f0 + 2, f0 + Math.min(o.dur || 40, (f1 - f0) * 0.7))); stat(key, fmt(v), lab, f0, f1, sy, col, o); };
  const gauge = (key, lv, title, val, f0, f1, sy, col) => { if (f < f0 || f > f1) return; UI(key + q(lv, 2) + val, (p) => T.fxGauge(p, lv, title, val, col), f0, f1, { kind: 'card', sy, s: 0.48 }); };
  if (id === 'hook') { stat('th', '1 IN 3', 'PLANTS: NOWHERE ELSE ON EARTH', 36, 104, 0.66, '#7ad85a', { s: 0.52 }); stamp('bl', 'IT BLEEDS!', 140, 176, 0, -0.62, '#e2363b'); }
  if (id === 'desk1') { plain('wl', 'WELCOME TO SOCOTRA', 188, 218, 0.72, 0.44, '#ffd84a', '', { size: 120 }); hand('ym', 'off the coast of Yemen', 222, 250, -0.66, 0.56); }
  if (id === 'map') { count('my', 0, 20, 'MILLION YEARS AGO', 274, 322, -0.66, '#ffd84a', undefined, { dur: 30, s: 0.5 }); stamp('br', 'BROKE AWAY!', 336, 366, 0, -0.62, '#e8602a');
    label('al', 'EVOLVING ALONE', 374, 436, 0, -0.68, 0.44, '#2f8a4a', '#ffffff', 'EVER SINCE'); }
  if (id === 'count') { count('n', 0, 825, 'PLANT SPECIES', 452, 514, 0.7, '#ffffff', undefined, { dur: 46, s: 0.5 }); count('e', 0, 307, 'EXIST ONLY HERE', 520, 580, 0.7, '#ffd84a', undefined, { dur: 34, s: 0.5 });
    stat('r', '9 / 10', 'REPTILES: ONLY HERE', 594, 648, 0.7, '#7ad85a', { s: 0.5 }); }
  if (id === 'tree') { label('um', 'UPSIDE-DOWN UMBRELLA', 744, 800, 0, 0.78, 0.42, '#1e2430', '#9af0ff'); label('mi', 'CATCHES MIST', 820, 866, 0, -0.74, 0.42, '#1f6ab8', '#ffffff', 'EVERY MORNING');
    label('wr', 'WATER → ROOTS', 878, 930, 0, -0.74, 0.42, '#2a9ad8', '#ffffff'); label('sh', 'SHADE KEEPS SOIL WET', 950, 1000, 0, 0.76, 0.42, '#2f8a4a', '#ffffff');
    if (f > 950 && f < 1002) push(FX('sw' + (Math.floor(f / 6) % 2), (p) => T.fxSweat(p), [7.85, 2.02 - ((f % 18) / 18) * 0.25, 4.7], 0.45, { face: 'cam' })); }
  if (id === 'sap') { stamp('cb', 'CUT!', 1010, 1028, 0.3, -0.5, '#e8a030', { s: 0.48 }); stamp('lb', 'LOOKS LIKE BLOOD!', 1062, 1116, 0, -0.66, '#c8202a');
    if (f > 1010 && f < 1026) for (let i = 0; i < 6; i++) { const k = (f - 1010) / 16, a = i * 1.05; push(FX('ch' + i + q(k, 1), (p) => T.fxLeafBit(p, a + k * 4, '#d8a888'), [0.05 + Math.cos(a) * k * 0.5, 1.64 + Math.sin(a) * k * 0.35 - k * k * 0.5, 0.66 + k * 0.2], 0.1, { face: 'cam' })); } }
  if (id === 'desk2') { hand('an', 'since ancient times...', 1136, 1160, 0.7, 0.56); label('dy', 'DYE', 1162, 1186, -0.3, 0.72, 0.46, '#c8202a', '#ffffff'); label('va', 'VARNISH', 1186, 1208, 0.25, 0.72, 0.46, '#7a1410', '#ffe8c0'); label('md', 'MEDICINE', 1208, 1232, 0, 0.72, 0.46, '#2f8a4a', '#ffffff'); }
  if (id === 'trouble') { stamp('tr', 'IN TROUBLE', 1250, 1300, 0, 0.66, '#e2363b'); label('ol', 'OLD TREES: STILL STANDING', 1312, 1348, 0, 0.74, 0.42, '#3a3a44', '#ffffff');
    gauge('yt', 0.02, 'YOUNG TREES', 'NONE', 1352, 1398, -0.62, '#e2363b'); }
  if (id === 'goats') { stamp('gt', 'EATEN!', 1450, 1490, 0, 0.62, '#e2363b', { s: 0.5 });
    if (f > 1442 && f < 1470) for (let i = 0; i < 5; i++) { const k = ((f - 1442) / 20 + i * 0.2) % 1, a = i * 1.3; push(FX('lf' + i + q(k, 1), (p) => T.fxLeafBit(p, a + k * 5), [47 + Math.cos(a) * k * 0.6, 0.35 + k * 0.5 - k * k * 0.6, 7.1 + Math.sin(a) * k * 0.3 + 0.2], 0.09, { face: 'cam' })); } }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
