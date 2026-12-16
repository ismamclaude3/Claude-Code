// "Three Giant Malls" (113.55 s after 1.25x speed-up, 3407 frames @ 30 fps)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 3407;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const DK = (x, y, z) => [x + 20000, y, z], C = (x, y, z) => [x + 8000, y, z], Dh = (x, y, z) => [x - 8000, y, z];
// desk map projection (same as world)
const MX = (lo) => (lo - 80) * 0.034, MZ = (la) => -(la - 25) * 0.034 * 1.15;
const INSET = { tehran: [MX(51.4) + 0.16, 0.03, MZ(35.7) + 0.26], dongguan: [MX(113.75) - 0.04, 0.03, MZ(23.0) + 0.3], dhaka: [MX(90.4) + 0.04, 0.03, MZ(23.8) + 0.38] }, INSET_H = 0.32;
const alignI = (k, F0, fov) => { const P = DK(...INSET[k]), d = (INSET_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [P[0], P[1] + d, P[2] + d * 0.002], look: P.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
export const AER = { iran: { pos: [0, 200, 260], look: [0, 0, -150], fov: 50 }, china: { pos: C(0, 120, 160), look: C(0, 0, -40), fov: 50 }, dhaka: { pos: Dh(120, 150, 160), look: Dh(60, 0, -110), fov: 50 } };

export const SHOTS = [
  { id: 'desk1', a: 0, b: 358, light: 'desk', sets: ['desk'] },
  { id: 'iranAir', a: 359, b: 777, light: 'iranDay', sets: ['iran'] },
  { id: 'iranIn', a: 778, b: 1071, light: 'iranIn', sets: ['iran'] },
  { id: 'library', a: 1072, b: 1098, light: 'iranIn', sets: ['iran'] },
  { id: 'showroom', a: 1099, b: 1123, light: 'iranIn', sets: ['iran'] },
  { id: 'hotel', a: 1124, b: 1176, light: 'iranDay', sets: ['iran'] },
  { id: 'hospital', a: 1177, b: 1322, light: 'hosp', sets: ['iran'] },
  { id: 'iranEnd', a: 1323, b: 1345, light: 'iranDay', sets: ['iran'] },
  { id: 'desk2', a: 1346, b: 1403, light: 'desk', sets: ['desk'] },
  { id: 'china', a: 1404, b: 2408, light: 'cnDay', sets: ['china'] },
  { id: 'desk3', a: 2409, b: 2478, light: 'desk', sets: ['desk'] },
  { id: 'dhaka', a: 2479, b: 2754, light: 'bdDay', sets: ['dhaka'] },
  { id: 'dhakaIn', a: 2755, b: 3067, light: 'bdIn', sets: ['dhaka'] },
  { id: 'food', a: 3068, b: 3111, light: 'bdIn', sets: ['dhaka'] },
  { id: 'visa', a: 3112, b: 3169, light: 'bdIn', sets: ['dhaka'] },
  { id: 'power', a: 3170, b: 3230, light: 'bdDay', sets: ['dhaka'] },
  { id: 'desk4', a: 3231, b: 3406, light: 'desk', sets: ['desk'] },
];
// [a, b, B]: paper transitions (exact-aligned sketch <-> 3D) and moving dissolves
const DISS0 = [[350, 368, 359], [1066, 1078, 1072], [1093, 1105, 1099], [1117, 1129, 1124], [1170, 1182, 1177], [1316, 1328, 1323], [1337, 1355, 1346], [1395, 1413, 1404], [2400, 2418, 2409], [2470, 2488, 2479], [3062, 3074, 3068], [3106, 3118, 3112], [3164, 3176, 3170], [3222, 3240, 3231]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights (Spike-Effect look: deep blue sky, crisp sun, glossy reflections) ----------
const DAY = { az: 118, el: 30, sky: '#7aaee8', ground: '#5a5040', hemi: 1.0, hemiK: 0.17, env: 0.55, sun: '#ffe6c4', sunI: 5.2, fog: '#8fb6e2', fogNear: 900, fogFar: 8000, skyTop: '#0a36c4', skyHor: '#76b0ec', sunDisc: '#fffbe8', sunSize: 0.004,
  sat: 1.42, gain: '#fff0dc', vig: 0.32, shadowExt: 60, bloom: 0.3, bloomT: 1.0, rim: 0.42, rimCol: '#ffe2b8', ao: 0.9, expo: 0.86, ink: 0, cloudsOn: true, cloudTint: '#ffffff' };
const INDOOR = { ...DAY, az: 140, el: 55, sky: '#ffd8a8', ground: '#4a3a2c', hemiK: 0.36, env: 0.65, sunI: 1.2, fog: '#a88c6c', fogNear: 90, fogFar: 1000, skyTop: '#e8d8c0', skyHor: '#e8d8c0', sunSize: 0, cloudsOn: false, bloom: 0.46, bloomT: 0.78, vig: 0.36, gain: '#ffecd4', sat: 1.4, expo: 0.88 };
export const LIGHTS = {
  desk: { az: 125, el: 34, sky: '#f0e2cc', ground: '#6a4a30', hemi: 1.0, hemiK: 0.32, env: 0.5, sun: '#ffe8c8', sunI: 3.0, expo: 0.9, fog: '#e4d8c6', fogNear: 40, fogFar: 160, skyTop: '#e4d8c6', skyHor: '#e4d8c6', sunDisc: '#000000', sunSize: 0, sat: 1.28, gain: '#fff8ee', vig: 0.32, shadowExt: 3, bloom: 0.3, bloomT: 0.9, rim: 0.2, rimCol: '#fff0d8', ao: 0.5, expo: 1.0, ink: 0, cloudsOn: false },
  iranDay: DAY, iranIn: INDOOR, garden: { ...DAY, az: 160, el: 58, hemiK: 0.3, fogNear: 200, fogFar: 1500, bloom: 0.36, expo: 0.9 }, mirror: { ...INDOOR, sky: '#e8f0ff', ground: '#c8b8a0', hemiK: 0.7, gain: '#fbfcff', bloom: 0.55, bloomT: 0.7 },
  hosp: { ...INDOOR, sky: '#d0e4f6', ground: '#5a6a76', hemiK: 0.4, gain: '#eef6ff', fog: '#c8d8e4', fogNear: 40, fogFar: 260, skyTop: '#c8d8e4', skyHor: '#c8d8e4', sat: 1.22, bloom: 0.3, bloomT: 0.9, vig: 0.34 },
  cnDay: { ...DAY, az: 108, el: 32 }, cnGhost: { ...DAY, az: 100, el: 14, sun: '#c8c4c0', sunI: 1.4, sky: '#9aa4b0', ground: '#6a6a6a', hemiK: 0.5, skyTop: '#5a6474', skyHor: '#a8acb0', fog: '#9aa0a8', fogNear: 80, fogFar: 900, sat: 0.62, gain: '#e8ecf0', vig: 0.42, bloom: 0.25, cloudTint: '#8a9098' },
  cnDusk: { ...DAY, az: 260, el: 4, sun: '#ff8a50', sunI: 2.2, sky: '#6a5a8a', ground: '#3a3040', hemiK: 0.4, skyTop: '#1e1e4a', skyHor: '#e07a5a', fog: '#6a5068', fogNear: 120, fogFar: 1200, sat: 0.9, gain: '#e8e4ff', vig: 0.45, bloom: 0.55, bloomT: 0.7, cloudTint: '#8a6a8a' },
  cnGold: { ...DAY, az: 250, el: 14, sun: '#ffc070', sunI: 3.8, skyTop: '#2a5ac0', skyHor: '#ffd8a0', fog: '#f0d8b8', sat: 1.4, gain: '#fff2e0', bloom: 0.45, bloomT: 0.8, rim: 0.55, rimCol: '#ffd8a0', cloudTint: '#ffe8d0' },
  bdDay: { ...DAY, az: 132, el: 32, skyTop: '#0a3ac8', skyHor: '#7ab4ee', fog: '#94bae4', fogFar: 6000 }, bdIn: { ...INDOOR, sky: '#ffe0bc', ground: '#8e7656', hemiK: 0.36, expo: 0.8, gain: '#ffeedc', bloom: 0.46, bloomT: 0.78, sat: 1.4, vig: 0.36 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A_, B, k) => { const L = { ...A_ }; for (const key of Object.keys(B)) { const a = A_[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
const lightFor = (S, f) => { const id = S.id; let L = { ...LIGHTS[S.light] };
  if (id === 'iranAir' && f > 400 && f < 640) L.fogFar = 9000;
  if (id === 'iranIn') { if (f >= 892 && f < 962) L = mixL(LIGHTS.iranIn, LIGHTS.mirror, sm(f, 892, 904) * (1 - sm(f, 952, 964))); if (f >= 958) L = mixL(LIGHTS.iranIn, LIGHTS.garden, sm(f, 958, 975)); }
  if (id === 'china') { if (f >= 2040 && f < 2200) L = mixL(LIGHTS.cnDay, LIGHTS.cnGhost, sm(f, 2050, 2110)); if (f >= 2200 && f < 2258) L = mixL(LIGHTS.cnGhost, LIGHTS.cnDusk, sm(f, 2200, 2225)); if (f >= 2258) L = mixL(LIGHTS.cnDusk, LIGHTS.cnGold, sm(f, 2258, 2290)); if (f >= 2380) L = mixL(LIGHTS.cnGold, LIGHTS.cnDay, sm(f, 2380, 2400)); }
  const Cm = camAt(f); L.shadowExt = clamp(dist(Cm.pos, Cm.look) * 0.6, S.sets.includes('desk') ? 1.0 : 10, 200); return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KA = (f, c) => KS(f, c.pos, c.look, c.fov);
const KAf = (f, c, fov) => KS(f, c.pos, c.look, fov);
const SEQ = {
  desk1: [KS(0, DK(-1.95, 0.5, 2.45), DK(-1.62, 0, 1.5), 44), KS(44, DK(-0.82, 0.48, 2.5), DK(-0.52, 0, 1.56), 44), KS(88, DK(0.28, 0.5, 2.45), DK(0.6, 0, 1.52), 44), KS(126, DK(0.5, 0.95, 2.2), DK(0.3, 0, 0.9), 46),
    KS(165, DK(-0.55, 0.95, 0.75), DK(-0.95, 0.05, -0.35), 44), KS(228, DK(0.75, 1.05, 1.0), DK(1.1, 0.05, 0.05), 44), KS(300, DK(0.42, 0.68, 0.82), DK(0.36, 0.1, 0.05), 42), KAf(350, alignI('tehran', 50, 50), 50)],
  iranAir: [KAf(368, AER.iran, 36), KS(412, [110, 150, 250], [0, 14, -140], 44), KS(470, [60, 1200, 700], [0, 0, -260], 50), KS(548, [-60, 2150, 650], [0, 0, -320], 50), KS(604, [150, 240, 250], [0, 10, -130], 46),
    KS(660, [-110, 70, 110], [-20, 16, -30], 46), KS(712, [-46, 13, 74], [0, 6, 4], 48), KS(758, [0, 8.5, 42], [0, 11, -22], 50), KS(790, [0, 4.4, 6], [0, 4.4, -40], 54), KS(815, [0, 3.4, -36], [0, 3.2, -80], 56)],
  iranIn: [KS(790, [0, 4.4, 6], [0, 4.4, -40], 54), KS(815, [0, 3.4, -36], [0, 3.2, -80], 56), KS(852, [0.6, 3.0, -84], [2, 3, -130], 56), KS(892, [0, 3.2, -128], [0, 4, -160], 58), KS(926, [0, 3.5, -148], [3, 8.5, -166], 62), KS(958, [0, 4, -166], [0, 4, -200], 58),
    KS(992, [0, 5, -182], [0, 3, -232], 56), KS(1030, [5, 9, -205], [0, 10, -252], 56), KS(1078, [0, 15, -224], [0, 23, -256], 56)],
  library: [KS(1060, [-34, 3.2, -44], [-46, 3, -76], 60), KS(1105, [-40, 3.0, -52], [-52, 3.5, -82], 58)],
  showroom: [KS(1090, [50, 2.6, -45], [40, 1.0, -55], 52), KS(1130, [47, 1.9, -47], [40, 0.9, -55], 50)],
  hotel: [KS(1114, [330, 16, -100], [250, 30, -175], 50), KS(1184, [306, 76, -118], [250, 66, -175], 48)],
  hospital: [KS(1166, [84, 5.5, -30], [146, 1, -100], 56), KS(1250, [140, 5.2, -38], [162, 1, -110], 54), KS(1330, [198, 7, -56], [140, 1, -128], 54)],
  iranEnd: [KS(1312, [40, 320, 520], [0, 0, -150], 50), KAf(1337, AER.iran, 50)],
  desk2: [KAf(1346, alignI('tehran', 50, 36), 36), KAf(1355, alignI('tehran', 50, 36), 36), KS(1374, DK(0.1, 1.5, 0.75), DK(0.1, 0, -0.3), 48), KAf(1395, alignI('dongguan', 50, 50), 50)],
  china: [KAf(1413, AER.china, 36), KS(1462, C(42, 14, 142), C(20, 4, 100), 48), KS(1522, C(25, 2.7, 112), C(18, 2.3, 104), 44), KS(1576, C(14, 11, 118), C(0, 10, 70), 50), KS(1598, C(0, 7, 84), C(0, 8, 40), 52), KS(1620, C(0, 12, 30), C(0, 12, -60), 54),
    KS(1676, C(-60, 30, 40), C(-100, 12, -60), 54), KS(1706, C(-20, 26, 30), C(60, 12, -60), 54), KS(1736, C(-50, 30, 86), C(-82, 6, 40), 52), KS(1766, C(60, 30, 66), C(150, 8, 80), 52), KS(1784, C(0, 15, 130), C(0, 13, 70), 52),
    KS(1800, C(0, 5, 112), C(0, 12, 70), 52), KS(1828, C(-2, 16, 92), C(-40, 6, 60), 50), KS(1852, C(-40, 14, 92), C(-75, 6, 42), 50), KS(1890, C(-6, 14, -36), C(30, 2, -46), 52), KS(1916, C(24, 5, -44), C(48, 0, -48), 50),
    KS(1938, C(20, 30, -8), C(75, 15, 85), 56), KS(1966, C(20, 16, 150), C(85, 14, 180), 52), KS(1986, C(0, 7, 84), C(0, 7, 20), 52), KS(2004, C(4, 6, 20), C(0, 6, -50), 52), KS(2050, C(0, 4.2, 2), C(0, 6, -50), 52), KS(2100, C(0, 9, -10), C(0, 8, -60), 50),
    KS(2152, C(-38, 6, -20), C(-62, 6, -61), 52), KS(2210, C(4, 4, 8), C(0, 14, -60), 54), KS(2244, C(2, 3, 14), C(0, 15, -60), 56), KS(2302, C(0, 6, 22), C(0, 10, -60), 50), KS(2330, C(-8, 12, -12), C(-40, 14, -60), 52), KS(2352, C(-31, 5, -28), C(-62, 18, -61), 56),
    KS(2372, C(-31, 14, -24), C(-56, 22, -60), 56), KAf(2400, AER.china, 50)],
  desk3: [KAf(2409, alignI('dongguan', 50, 36), 36), KAf(2418, alignI('dongguan', 50, 36), 36), KS(2440, DK(0.95, 0.95, 1.0), DK(0.72, 0, 0.08), 46), KS(2456, DK(0.55, 0.62, 0.8), DK(0.38, 0.12, 0.14), 42), KAf(2470, alignI('dhaka', 50, 50), 50)],
  dhaka: [KAf(2488, AER.dhaka, 36), KS(2532, Dh(-52, 11, 30), Dh(-24, 18, 4), 46), KS(2566, Dh(-20, 30, 62), Dh(0, 25, -60), 50), KS(2612, Dh(170, 120, 210), Dh(0, 10, -120), 50), KS(2650, Dh(160, 110, 190), Dh(0, 10, -120), 50),
    KS(2702, Dh(-200, 92, 160), Dh(0, 10, -120), 50), KS(2744, Dh(-40, 16, 36), Dh(0, 6, -60), 50), KS(2768, Dh(0, 2.3, -40), Dh(0, 3.4, -100), 56)],
  dhakaIn: [KS(2744, Dh(-40, 16, 36), Dh(0, 6, -60), 50), KS(2768, Dh(0, 2.3, -40), Dh(0, 3.4, -100), 56), KS(2794, Dh(0, 2.5, -100), Dh(0, 12, -150), 62), KS(2828, Dh(0, -2, -124), Dh(14, -4, -165), 60), KS(2852, Dh(2, -3.4, -138), Dh(32, -4, -178), 58), KS(2867, Dh(1, 4, -133), Dh(18, 6, -172), 60),
    KS(2882, Dh(0, 14, -128), Dh(8, 22, -166), 62), KS(2902, Dh(22, 27.2, -126), Dh(46, 27, -176), 58), KS(2920, Dh(46, 27, -140), Dh(49, 27, -176), 58), KS(2966, Dh(80, 27.4, -114), Dh(85, 25.4, -186), 56),
    KS(3016, Dh(108, 27.6, -112), Dh(124, 26.5, -160), 58), KS(3050, Dh(136, 27.8, -112), Dh(152, 25.5, -150), 58), KS(3074, Dh(140, 27.8, -110), Dh(154, 25.5, -160), 58)],
  food: [KS(3060, Dh(-60, 4.0, -94), Dh(-100, 1.2, -150), 56), KS(3118, Dh(-82, 4.0, -100), Dh(-120, 1.8, -172), 56)],
  visa: [KS(3104, Dh(96, 3.6, -72), Dh(95, 2.4, -118), 56), KS(3176, Dh(78, 3.4, -77), Dh(110, 2.3, -118), 56)],
  power: [KS(3162, Dh(340, 26, -36), Dh(235, 24, -140), 50), KS(3200, Dh(300, 60, 40), Dh(150, 10, -120), 50), KAf(3222, AER.dhaka, 50)],
  desk4: [KAf(3231, alignI('dhaka', 50, 36), 36), KAf(3240, alignI('dhaka', 50, 36), 36), KS(3266, DK(-0.3, 1.32, 1.36), DK(-0.35, 0, 0.02), 46), KS(3406, DK(-0.3, 1.46, 1.5), DK(-0.35, 0, 0.0), 46)],
};
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A_ = K[i], B = K[i + 1], h = B.f - A_.f, u = (f - A_.f) / h, pa = get(A_), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0); const P = get(K[j - 1]), N = get(K[j + 1]); return P.map((v, m) => 0.92 * (N[m] - v) / (K[j + 1].f - K[j - 1].f)); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (K, f) => { const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
// paper transitions: [window a, b, desk inset, aerial, direction]
const PAPER = [[350, 368, 'tehran', 'iran'], [1337, 1355, 'tehran', 'iran'], [1395, 1413, 'dongguan', 'china'], [2400, 2418, 'dongguan', 'china'], [2470, 2488, 'dhaka', 'dhaka'], [3222, 3240, 'dhaka', 'dhaka']];
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.05, far: 9000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c = null;
  for (const [a, b, k, w] of PAPER) if (f >= a && f <= b) { const fov = fovZ(f, a, b, 50, 36); c = S.sets.includes('desk') ? alignI(k, 50, fov) : { ...AER[w], fov, roll: 0 }; }
  if (!c) c = camSmooth(SEQ[id], f);
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 }; const desk = S.sets.includes('desk'); c.near = desk ? 0.004 : 0.08; c.far = desk ? 80 : 9000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.8, my = dot(dF, U) / th * 0.5 * 0.8; const l = Math.hypot(mx, my), cap = (f >= 2400 && f <= 2754) ? 0.009 : 0.022; if (l > 0.003) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 80) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 70)); return c; };
const dofAt = (f) => { const S = shotAt(f), Cm = camAt(f); let k = 0; const focus = dist(Cm.pos, Cm.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if (S.sets.includes('desk') && f < 340) k = 1.8; if (S.id === 'china' && f > 1490 && f < 1560) k = 2.2; if (S.id === 'dhaka' && f > 2505 && f < 2555) k = 2.0; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const pop = (f, a, d = 10) => M.back(clamp((f - a) / d), 1.7);
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.04; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.2, 0.02, 0.05]; W.flagGlow = 0;
  if (S.sets.includes('desk')) { const D = { pins: {}, route: {}, mini: {} }; const all = f > 1300;
    D.pins.tehran = all ? 1 : pop(f, 136); D.pins.dongguan = all ? 1 : pop(f, 192); D.pins.dhaka = all ? 1 : pop(f, 274); D.bdflag = f < 1300 ? pop(f, 280, 12) : f > 2430 ? pop(f, 2436, 12) * (f > 3240 ? 1 - sm(f, 3240, 3256) : 1) : 0;
    if (f >= 2430 && f < 2475) W.flagGlow = 0.35 * Math.sin(clamp((f - 2430) / 45) * Math.PI); if (f >= 282 && f < 336) W.flagGlow = 0.3 * Math.sin(clamp((f - 282) / 54) * Math.PI);
    D.route.tc = f > 1356 ? sm(f, 1358, 1388) : 0; D.route.cd = f > 2418 ? sm(f, 2420, 2452) : 0; if (f > 2452) D.route.tc = 1; if (f >= 3222) { D.route.tc = 0; D.route.cd = 0; }
    if (f > 1356 && f < 1396) D.plane = { k: 'tc', u: sm(f, 1358, 1392) }; if (f > 2418 && f < 2462) D.plane = { k: 'cd', u: sm(f, 2420, 2456) };
    D.mini.tehran = f > 3236 ? pop(f, 3236, 12) * 1.3 : 0; D.mini.dongguan = f > 3278 ? pop(f, 3278, 12) * 1.3 : 0; D.mini.dhaka = f > 3321 ? pop(f, 3321, 12) * 1.3 : 0; W.desk = D; W.dust = 0.12; W.mote = 0.004; W.moteBox = 2; W.moteCol = '#fff4e0'; }
  if (S.sets.includes('iran')) W.iran = { pitch: f > 430 && f < 640 ? sm(f, 434, 540) * (1 - sm(f, 600, 630)) : 0 };
  if (S.sets.includes('china')) { const Cn = { low: 0.65, hi: [0.55, 0.5, 0.45, 0.4], shut: 0, sign: 0.75, ribbon: f < 2060 }; if (f < 1640) { const k = sm(f, 1584, 1650); Cn.low = 0.1 + 0.6 * k; Cn.hi = [0.1 + 0.45 * k, 0.1 + 0.4 * k, 0.1 + 0.35 * k, 0.1 + 0.3 * k]; }
    if (f >= 2060 && f < 2258) { const e = sm(f, 2060, 2110); Cn.low = 0.65 * (1 - e); Cn.hi = Cn.hi.map((v) => v * (1 - e)); Cn.shut = e > 0.5 ? 1 : 0; Cn.sign = 0.75 * (1 - e) + (f > 2200 ? 0.5 * (Math.sin(f * 1.7) > 0.3 ? 1 : 0) : 0); }
    if (f >= 2258) { const k = sm(f, 2262, 2300); Cn.low = 0.7 * k; Cn.hi = [0.6 * k, 0.55 * k, 0.03, 0.02]; Cn.shut = k < 0.5 ? 1 : 0; Cn.sign = 0.2 + 0.6 * k; }
    W.cn = Cn; if (f > 2100 && f < 2258) { W.dust = 0.5; W.mote = 0.02; W.moteBox = 20; W.moteCol = '#d8d0c0'; W.wind = [1.2, 0.05, 0.3]; } }
  if (S.sets.includes('dhaka')) { W.bd = { build: f >= 2647 && f < 2742 ? sm(f, 2652, 2735) : 1 }; if (f > 2486 && f < 2570) W.flagGlow = 0.22; }
  // 3D text
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  const t3 = (id_, a, b, p, extra = {}) => { if (f < a || f > b) return; const k = sm(f, a, a + 12) * (1 - sm(f, b - 10, b)); T3[id_] = { k, p, bill: true, pop: pk(k), ext: k, ...extra }; };
  if (id === 'iranAir') t3('irmall', 372, 760, [0, 43, -16.5], { bill: false, ry: 0, pop: 1, ext: 1, k: 1 });
  if (id === 'china') { t3('cnz1', 1672, 1716, C(-128, 36, -64)); t3('cnz2', 1680, 1716, C(-62, 38, -64)); t3('cnz3', 1700, 1744, C(60, 34, -64)); t3('cnz4', 1728, 1770, C(-80, 22, 40)); t3('cnz5', 1756, 1790, C(150, 22, 80)); t3('ghost', 2212, 2258, C(0, 34, -56)); }
  if (id === 'dhaka') t3('sa', 2544, 2612, Dh(0, 50, -62));
  if (id === 'power') t3('mw', 3176, 3222, Dh(235, 60, -150));
  if (id === 'desk4') { t3('big', 3240, 3406, DK(-0.35, 0.26, -0.55)); t3('emp', 3282, 3406, DK(-0.35, 0.24, 0.0)); t3('lng', 3325, 3406, DK(-0.35, 0.24, 0.55)); }
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 1, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const stepAt = (f, sp, ph) => q(Math.sin(f * sp * 2 * Math.PI / 2 + ph * 6.283) * 0.5 + 0.5, 2);
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return R(T, who, o2, pos, extra); };
const walker = (T, f, who, seed, p0, p1, f0, f1, o = {}) => { const k = clamp((f - f0) / (f1 - f0)); const p = [lerp(p0[0], p1[0], k), p0[1], lerp(p0[2], p1[2], k)]; return person(T, f, who, seed, p, { step: k > 0 && k < 1 ? stepAt(f, 0.08, seed * 0.1) : 0, ...o }); };
const IRW = ['irMan', 'irWoman', 'irMan2', 'irWoman2', 'irKid', 'irWoman3'], CNW = ['cnMan', 'cnWoman', 'cnKid', 'cnMan', 'cnWoman'], BDW = ['bdMan', 'bdWoman', 'bdBoy', 'bdGirl', 'bnCity', 'bnWoman', 'arG1', 'arB1'];
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), add = (a, far = 160) => { if (a && dist([a.x, a.y, a.z], Cm.pos) < far) out.push(a); };
  if (id === 'iranAir') { for (let i = 0; i < 12; i++) { const wx = (i % 2 ? 1 : -1) * (31 + (i >> 1) * 4.2); add(walker(T, f, IRW[i % 6], 300 + i, [wx, 0.06, 14 + (i % 3) * 2.2], [wx * 0.97, 0.06, -9 + (i % 3) * 1.2], 600 + i * 6, 800 + i * 6, { expr: 'smile', facing: (i % 2 ? 0.3 : -0.3) }), 120); } }
  if (id === 'iranIn') { const r = (i) => ((i * 37) % 11) / 11;
    for (let i = 0; i < 14; i++) { const z = -48 - i * 6.5, x = (i % 2 ? 1 : -1) * (2.2 + r(i) * 2.4); add(person(T, f, IRW[i % 6], 400 + i, [x, 0.02, z], { R: i % 4 === 0 ? 'point' : 'hang', prop: i % 3 === 1 ? 'sbag' : undefined, bagCol: '#c8302a', expr: i % 3 ? 'smile' : 'grin', facing: i % 2 ? -0.5 : 0.5 })); }
    for (let i = 0; i < 6; i++) add(person(T, f, 'irSeller', 420 + i, [(i % 2 ? 1 : -1) * 6.2, 0.02, -52 - i * 16], { R: 'wave', expr: 'grin', facing: i % 2 ? -0.7 : 0.7 }));
    for (let i = 0; i < 6; i++) add(person(T, f, IRW[(i + 2) % 6], 440 + i, [(i % 2 ? 1 : -1) * (4 + i), 0.04, -150 - i * 3], { R: i % 2 ? 'up' : 'point', expr: 'shock', facing: i % 2 ? -0.4 : 0.4 }));
    for (let i = 0; i < 10; i++) add(person(T, f, IRW[i % 6], 460 + i, [(i % 2 ? 1 : -1) * (i % 4 < 2 ? 5 : 18), 0.03, -186 - i * 6], { R: 'hang', prop: i % 4 === 0 ? 'phone' : undefined, expr: 'smile', facing: i % 2 ? -0.6 : 0.6 })); }
  if (id === 'library') for (let i = 0; i < 5; i++) add(person(T, f, IRW[i % 6], 500 + i, [-54 + i * 4, 0.04, i % 2 ? -48 : -58], { R: i % 2 ? 'hold' : 'hang', prop: 'dbook', bookText: 'ادب', bookCol: ['#8a2a2a', '#2a4a7a', '#2a6a4a'][i % 3], expr: 'smile', facing: 0.3 }));
  if (id === 'showroom') { add(person(T, f, 'irMan2', 520, [48, 0.04, -50], { R: 'point', expr: 'grin', facing: 0.4 })); add(person(T, f, 'irWoman2', 521, [52.5, 0.04, -48], { R: 'hang', expr: 'shock', facing: -0.2 })); }
  if (id === 'hospital') for (let i = 0; i < 9; i++) add(walker(T, f, i % 3 ? 'nurse' : 'doctor', 540 + i, [94 + i * 12, 0.04, -42 - (i % 3) * 21.6], [94 + i * 12 + 3, 0.04, -42 - (i % 3) * 21.6], 1180, 1320, { R: i % 2 ? 'hold' : 'hang', prop: i % 2 ? 'tablet' : undefined, expr: 'smile', facing: 0.4 }), 120);
  if (id === 'china') {
    if (f < 1600) { add(person(T, f, 'cnRich', 600, C(18, 0.02, 104), { R: f > 1450 ? 'hold' : 'hang', prop: 'noodle', L: f > 1500 ? 'up' : 'hang', expr: f > 1470 ? 'grin' : 'smile', facing: 0.35 })); }
    const crowd = f < 1990 ? 1 : f < 2096 ? 1 - sm(f, 2050, 2094) : f >= 2262 ? sm(f, 2266, 2300) : 0; const n = Math.round(crowd * 22);
    for (let i = 0; i < n; i++) { const x = -26 + (i % 11) * 5.2, z = -14 + Math.floor(i / 11) * 7 + ((i * 7) % 5) * 0.6; add(person(T, f, CNW[i % 5], 620 + i, C(x, 0.02, z), { R: f < 2100 && f > 1990 ? 'up' : 'hang', prop: i % 4 === 1 ? 'sbag' : undefined, bagCol: '#e2363b', expr: 'grin', facing: (i % 2 ? 0.3 : -0.3) }), 140); }
    if (f > 1990 && f < 2060) add(person(T, f, 'cnRich', 601, C(-3, 1.5, -44.5), { R: 'up', L: 'hang', expr: 'grin', facing: 0.1 }));
    if (f > 2190 && f < 2262) add(walker(T, f, 'cnGuard', 650, C(-16, 0.02, -24), C(6, 0.02, -26), 2196, 2258, { R: 'hang', expr: 'nervous', facing: 0.4 }));
    for (const i of [1, 3, 6]) { const x0 = i === 4 ? 16 : -150 + i * 37, x = x0 + Math.sin(f / 30 * 0.25 + i) * 5 + 3.8, z = -46 + (i % 2 ? 2.2 : -2.2); add(person(T, f, 'gondolier', 660 + i, C(x, 0.24 + Math.sin(f / 30 * 1.7 + i * 2) * 0.05, z), { R: 'up', expr: 'smile', facing: 0.2 }, { s: 0.9 }), 120); } }
  if (id === 'dhaka') { for (let i = 0; i < 10; i++) add(person(T, f, BDW[i % 8], 700 + i, Dh(-44 + i * 8.5, 0.02, -30 + (i % 3) * 3), { R: i % 3 === 0 ? 'up' : 'hang', prop: i % 3 === 1 ? 'sbag' : undefined, bagCol: '#1f8a4a', expr: 'grin', facing: i % 2 ? 0.4 : -0.4 }), 120); }
  if (id === 'dhakaIn') { for (let i = 0; i < 10; i++) add(person(T, f, BDW[i % 8], 720 + i, Dh((i % 2 ? 1 : -1) * (31.6 + (i % 3) * 1.2), 0.02, -96 - i * 7), { R: 'hang', prop: i % 2 ? 'sbag' : undefined, bagCol: '#e2363b', expr: 'smile', facing: i % 2 ? -0.6 : 0.6 }));
    for (let i = 0; i < 8; i++) add(person(T, f, BDW[(i + 3) % 8], 740 + i, Dh(44 + (i % 4) * 5, -6, -150 - Math.floor(i / 4) * 20), { R: 'hold', prop: i % 2 ? 'parcel' : 'sbag', bagCol: '#f2c230', expr: 'smile', facing: -0.4 }));
    for (let i = 0; i < 5; i++) add(person(T, f, BDW[i % 8], 760 + i, Dh(69 + i * 5.7, 25.02, -117.4), { R: i % 2 ? 'up' : 'hold', expr: 'grin', facing: 0.1 })); for (let i = 0; i < 4; i++) add(person(T, f, ['bdBoy', 'bdGirl'][i % 2], 770 + i, Dh(112 + i * 4, 25.02, -146 + (i % 2) * 3), { R: 'up', L: 'up', expr: 'laugh', facing: -0.2 })); add(person(T, f, 'bdGuard', 780, Dh(40, 25.02, -132), { R: 'hang', expr: 'smile', facing: 0.4 })); }
  if (id === 'food') for (let i = 0; i < 12; i++) add(person(T, f, BDW[i % 8], 800 + i, Dh(-130 + (i % 6) * 12 + 1.4, 0.02, -106 - Math.floor(i / 6) * 12), { R: i % 2 ? 'hold' : 'hang', prop: i % 3 ? 'mug' : undefined, expr: 'grin', facing: 0.3 }));
  if (id === 'visa') { for (let i = 0; i < 18; i++) add(person(T, f, BDW[i % 8], 820 + i, Dh(52 + i * 5, 0.02, -106.2), { R: i % 3 ? 'hang' : 'hold', prop: i % 3 ? undefined : 'card', expr: i % 4 ? 'smile' : 'neutral', facing: 0.9 })); add(person(T, f, 'bdGuard', 840, Dh(90, 0.02, -100), { R: 'point', expr: 'smile', facing: 0.2 })); }
  return out; };

// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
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
  const count = (key, n0, n1, lab, f0, f1, sy, col, fmt = (v) => Math.round(v).toLocaleString('en-US'), o = {}) => { const v = lerp(n0, n1, sm(f, f0 + 2, f0 + Math.min(40, (f1 - f0) * 0.7))); stat(key, fmt(v), lab, f0, f1, sy, col, o); };
  // ---- intro (desk)
  if (id === 'desk1') { label('pp', 'PERSIAN PALACE', 4, 46, 0, 0.72, 0.5, '#1f9ab8', '#ffffff'); label('vg', 'VENICE GONDOLAS', 46, 92, 0, 0.72, 0.5, '#e2363b', '#ffffff'); label('op', 'THEIR OWN POWER PLANT', 92, 130, 0, 0.72, 0.5, '#ffd84a', '#241726');
    stamp('bg', 'BIGGEST ON EARTH', 140, 186, 0, -0.55, '#1f9ab8'); plain('nc', 'ALMOST NOBODY CAME...', 196, 266, 0.74, 0.46, '#ff8a7a', '', { size: 104 });
    if (f > 276) UI('fl' + q((f % 60) / 60, 1), (p) => T.fxFlagBD(p, 1, f * 0.25), 278, 334, { kind: 'card', sx: 0.42, sy: 0.55, s: 0.42 }); label('sa', "SOUTH ASIA'S BIGGEST", 284, 336, 0, -0.62, 0.5, '#1f8a4a', '#ffffff'); hand('gi', "let's go inside", 338, 360, -0.66, 0.6); }
  // ---- Iran
  if (id === 'iranAir') { plain('fs', 'FIRST STOP', 378, 430, 0.76, 0.5, '#ffffff', 'TEHRAN, IRAN', { size: 120 }); count('pi', 0, 270, 'FOOTBALL PITCHES', 436, 552, 0.46, '#7fe07a');
    stat('m2', '≈2,000,000', 'SQUARE METRES', 560, 628, 0.5, '#ffd84a', { s: 0.5 }); hand('lk', 'by Chitgar Lake', 566, 628, -0.66, 0.6); stat('fl', '7', 'FLOORS', 632, 660, 0.5, '#ffffff'); count('sh', 0, 2500, 'SHOPS +', 662, 712, 0.5, '#ff9a5a'); count('ca', 0, 20000, 'PARKING SPACES', 714, 770, 0.5, '#7fc8ff'); }
  if (id === 'iranIn') { plain('in', 'INSIDE...', 780, 800, 0.76, 0.5, '#ffffff', '', { size: 120 }); label('bz', 'TRADITIONAL BAZAAR', 800, 892, 0, 0.72, 0.5, '#c8302a', '#fff6dc', 'LIKE ISFAHAN & SHIRAZ'); label('mh', 'MIRROR HALL', 900, 962, 0, 0.72, 0.52, '#e8f4ff', '#1f3a66', 'COPIED FROM GOLESTAN PALACE');
    label('mg', 'MAHAN GARDEN', 968, 1066, 0, 0.72, 0.52, '#2f8a4a', '#ffffff'); hand('gr', 'under a giant glass roof', 1000, 1066, -0.66, 0.6); }
  if (id === 'library') label('lb', 'LIBRARY', 1074, 1098, 0, 0.72, 0.52, '#6a3e22', '#fff6dc');
  if (id === 'showroom') label('cs', 'CAR SHOWROOM', 1100, 1123, 0, 0.72, 0.52, '#1e1e24', '#ffffff');
  if (id === 'hotel') stat('ht', '18', 'FLOOR HOTEL', 1128, 1172, 0.5, '#7fc8ff');
  if (id === 'hospital') { stat('yr', '2020', 'PANDEMIC', 1182, 1210, 0.52, '#ff7a6a'); stamp('3d', 'IN UNDER 3 DAYS', 1210, 1246, 0, 0.1, '#e2363b'); count('bd', 0, 3000, 'HOSPITAL BEDS', 1250, 1320, 0.5, '#7fd8ff'); }
  // ---- desk 2
  if (id === 'desk2') plain('nx', 'NEXT: DONGGUAN', 1358, 1402, 0.76, 0.5, '#ffffff', 'CHINA', { size: 120 });
  // ---- China
  if (id === 'china') { stat('nd', '$1.3 BILLION', 'NOODLE MONEY', 1420, 1576, 0.52, '#7fe07a', { s: 0.5 }); hand('in2', 'from instant noodles!', 1470, 1576, -0.66, 0.6); count('cs2', 0, 2350, 'SHOPS', 1586, 1656, 0.5, '#ff9a5a'); stat('z7', '7', 'THEMED ZONES', 1660, 1700, 0.52, '#ffd84a');
    label('ar', 'ARC DE TRIOMPHE', 1780, 1830, 0, 0.72, 0.5, '#efe4cc', '#241726', '25 METRES TALL'); label('sx', 'GIANT SPHINX', 1834, 1864, 0, 0.72, 0.5, '#d8b46a', '#241726'); label('cn', 'GONDOLAS', 1868, 1918, 0, 0.72, 0.5, '#1e1e24', '#ffffff', '2 KM CANAL');
    label('rc', 'ROLLER COASTER', 1922, 1946, 0, 0.72, 0.5, '#e2363b', '#ffffff'); label('im', 'IMAX CINEMA', 1950, 1982, 0, 0.72, 0.5, '#1e5aa8', '#ffffff'); stat('op', '2005', 'GRAND OPENING', 1990, 2036, 0.52, '#ffd84a'); plain('nb', '...ALMOST NOBODY CAME', 2046, 2100, 0.74, 0.46, '#c8d8e8', '', { size: 104 });
    if (f >= 2110 && f <= 2200) { const lv = sm(f, 2112, 2160) * 0.99; UI('ga' + q(lv, 2), (p) => T.fxGauge(p, lv, 'SHOPS EMPTY', Math.round(lv * 100) + '%', '#e2363b'), 2110, 2200, { kind: 'card', sy: 0.46, s: 0.5 }); stat('y8', '2008', '', 2110, 2160, -0.5, '#ffffff', { s: 0.36 }); }
    if (f >= 2262 && f <= 2340) { const lv = 0.99 - 0.9 * sm(f, 2266, 2320); UI('gb' + q(lv, 2), (p) => T.fxGauge(p, lv, 'SHOPS EMPTY', Math.round(lv * 100) + '%', '#2fae4a'), 2262, 2340, { kind: 'card', sy: 0.46, s: 0.5 }); hand('mk', 'after years of makeovers', 2266, 2340, -0.66, 0.6); }
    label('uf', 'UPPER FLOORS: STILL EMPTY', 2348, 2398, 0, 0.72, 0.48, '#3a4a5a', '#ffffff'); }
  // ---- desk 3
  if (id === 'desk3') { plain('fn', 'FINALLY: DHAKA', 2420, 2468, 0.76, 0.5, '#ffffff', 'BANGLADESH', { size: 120 }); if (f > 2440) UI('fl2' + q((f % 60) / 60, 1), (p) => T.fxFlagBD(p, 1, f * 0.25), 2442, 2476, { kind: 'card', sx: 0.42, sy: -0.5, s: 0.42 }); }
  // ---- Dhaka
  if (id === 'dhaka') { stamp('bd', 'BANGLADESH', 2490, 2540, -0.2, -0.55, '#1f8a4a'); count('sf', 0, 4100000, 'SQUARE FEET', 2572, 2642, 0.5, '#7fe07a'); if (f >= 2648 && f <= 2746) { const yr = Math.round(lerp(2002, 2013, sm(f, 2652, 2735))); stat('yy', String(yr), yr < 2013 ? 'UNDER CONSTRUCTION' : 'OPEN!', 2648, 2746, 0.5, yr < 2013 ? '#ffd84a' : '#7fe07a'); }
    stamp('11', '11 YEARS', 2700, 2746, 0.1, -0.5, '#e2363b'); }
  if (id === 'dhakaIn') { count('s5', 0, 500, 'SHOPS +', 2756, 2810, 0.5, '#ff9a5a'); label('wc', 'GIANT WHOLESALE CLUB', 2812, 2858, 0, 0.72, 0.48, '#e2363b', '#ffffff', 'IN THE BASEMENT'); plain('5f', '5TH FLOOR = FUN', 2862, 2902, 0.76, 0.5, '#ffd84a', '', { size: 120 });
    label('ci', '7-HALL CINEMA', 2904, 2934, 0, 0.72, 0.5, '#8a1a2a', '#fff6dc'); label('bw', '22-LANE BOWLING', 2938, 3000, 0, 0.72, 0.5, '#2a3aa8', '#fff6dc', '+ KARAOKE'); label('kp', "KIDS' THEME PARK", 3005, 3032, 0, 0.72, 0.5, '#2fae4a', '#ffffff'); label('pl', 'TWO SWIMMING POOLS', 3035, 3066, 0, 0.72, 0.5, '#1f8ab8', '#ffffff'); }
  if (id === 'food') label('fc', 'HUGE FOOD COURT', 3070, 3110, 0, 0.72, 0.5, '#f2902a', '#ffffff');
  if (id === 'visa') label('vc', "WORLD'S LARGEST", 3114, 3170, 0, 0.72, 0.5, '#ff9933', '#1e1e24', 'INDIAN VISA CENTRE');
  if (id === 'power') hand('op2', 'its own power plant', 3178, 3222, -0.66, 0.6);
  // ---- outro
  if (id === 'desk4') plain('wv', 'WHICH ONE WOULD YOU VISIT?', 3372, 3406, 0.78, 0.46, '#ffffff', '', { size: 100 });
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
