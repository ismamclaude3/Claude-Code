// "On Venus, a Day Is Longer Than a Year" (67.03 s after 1.25x speed-up, voice 0–2005, TOTAL 2025 @ 30 fps)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 2025;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const bell = (f, a, b, c, d) => sm(f, a, b) * (1 - sm(f, c, d));
const SX = 6000, RX = 12000;
const S_ = (x, y, z) => [x + SX, y, z], R_ = (x, y, z) => [x + RX, y, z], DK = (x, y, z) => [x + 20000, y, z];
const INSET = { race: [-1.0, 0.012, 0.75], sun: [1.0, 0.012, 0.55], v4: [-0.3, 0.012, 1.0] }, INSET_H = 0.64;
const alignI = (k, F0, fov) => { const P = DK(...INSET[k]), d = (INSET_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [P[0], P[1] + d, P[2] + d * 0.002], look: P.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
export const AER = {
  race: { pos: [110, 8, 500], look: [0, 0, 400], fov: 50 },
  sun: { pos: S_(2.6, 1.3, 9.4), look: S_(-6, 2.8, 8.6), fov: 50 },
  v4: { pos: [9, 7, 32], look: [0, -1, 0], fov: 50 },
};

export const SHOTS = [
  { id: 'hook', a: 0, b: 104, light: 'vDawn', sets: ['surf'] },
  { id: 'roof', a: 105, b: 175, light: 'roof', sets: ['roof'] },
  { id: 'size', a: 176, b: 251, light: 'space', sets: ['space'] },
  { id: 'slow', a: 252, b: 319, light: 'space', sets: ['space'] },
  { id: 'race', a: 320, b: 603, light: 'orb', sets: ['space'] },
  { id: 'desk1', a: 604, b: 769, light: 'desk', sets: ['desk'] },
  { id: 'sun', a: 770, b: 1074, light: 'vDyn', sets: ['surf'] },
  { id: 'cut', a: 1075, b: 1154, light: 'spaceC', sets: ['space'] },
  { id: 'hot', a: 1155, b: 1364, light: 'vDay', sets: ['surf'] },
  { id: 'clouds4', a: 1365, b: 1531, light: 'space', sets: ['space'] },
  { id: 'desk2', a: 1532, b: 1596, light: 'deskD', sets: ['desk'] },
  { id: 'crash', a: 1597, b: 1681, light: 'space', sets: ['space'] },
  { id: 'brake', a: 1682, b: 1828, light: 'space', sets: ['space'] },
  { id: 'end', a: 1829, b: 2024, light: 'vEnd', sets: ['surf'] },
];
const DISS0 = [[98, 112, 105], [168, 184, 176], [246, 258, 252], [314, 326, 320], [596, 612, 604], [762, 778, 770], [1068, 1082, 1075], [1148, 1162, 1155], [1358, 1372, 1365], [1524, 1540, 1532], [1590, 1604, 1597], [1822, 1836, 1829]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- sun on the Venus plain (shared by light + the glow under the clouds) ----------
// west = -x (az 180). Time-lapse: rises 805, sets 895 in the east (az 360), night, rises again ~1000.
const sunPath = (f) => { if (f < 805) return { az: 180, el: 2 + 4 * sm(f, 0, 110), day: 0.25 + 0.25 * sm(f, 0, 110) };
  if (f < 900) { const k = sm(f, 805, 897); return { az: 180 + 104 * k, el: 6 + 35 * Math.sin(Math.PI * k) - 6 * k, day: 0.5 + 0.3 * Math.min(1, 2 * k) }; }
  if (f < 995) return { az: 360, el: -4, day: 0 };
  return { az: 180, el: 1 + 10 * sm(f, 995, 1060), day: 0.35 * sm(f, 995, 1040) }; };

const BASE = { hemi: 1.0, env: 0.6, sunDisc: '#000000', sunSize: 0, shadowExt: 60, ink: 0, cloudsOn: false, cloudTint: '#ffffff', ao: 0.95, rim: 0.6, rimCol: '#ffc890' };
export const LIGHTS = {
  vDawn: { ...BASE, env: 0.5, az: 180, el: 6, sun: '#ffb070', sunI: 5.0, sky: '#c07040', ground: '#1e0e08', hemiK: 0.14, skyTop: '#5a2412', skyHor: '#ff9a50', fog: '#b0602e', fogNear: 160, fogFar: 1700, sat: 1.42, gain: '#fff0dc', vig: 0.42, bloom: 0.44, bloomT: 0.82, rim: 0.95, rimCol: '#ffb060', expo: 0.88 },
  vDay: { ...BASE, env: 0.5, az: 205, el: 38, sun: '#ffd8a0', sunI: 4.6, sky: '#c88450', ground: '#24120a', hemiK: 0.14, skyTop: '#7a3e1c', skyHor: '#ffb060', fog: '#b86e36', fogNear: 160, fogFar: 1800, sat: 1.35, gain: '#fff2e0', vig: 0.38, bloom: 0.36, bloomT: 0.88, rim: 0.7, rimCol: '#ffc070', expo: 0.86 },
  vDusk: { ...BASE, env: 0.5, az: 0, el: 5, sun: '#ff8a4a', sunI: 4.6, sky: '#a05a3a', ground: '#1a0a08', hemiK: 0.14, skyTop: '#3e160e', skyHor: '#ff8a4a', fog: '#8a4428', fogNear: 70, fogFar: 1300, sat: 1.38, gain: '#fff0dc', vig: 0.45, bloom: 0.44, bloomT: 0.82, rim: 0.95, rimCol: '#ff9a50', expo: 0.86 },
  vNight: { ...BASE, env: 0.4, az: 300, el: 30, sun: '#ff6a3a', sunI: 0.5, sky: '#5a2a20', ground: '#1a0806', hemiK: 0.24, skyTop: '#1e0c0a', skyHor: '#5a2416', fog: '#3a160e', fogNear: 40, fogFar: 900, sat: 1.3, gain: '#ffe8d8', vig: 0.5, bloom: 0.5, bloomT: 0.75, rim: 0.5, rimCol: '#ff7040', expo: 0.92 },
  roof: { ...BASE, az: 197, el: 4, sun: '#ff9a5a', sunI: 3.4, sky: '#6a78b8', ground: '#2a2028', hemiK: 0.22, skyTop: '#1a2464', skyHor: '#ff9a60', fog: '#b87a78', fogNear: 90, fogFar: 1100, sat: 1.36, gain: '#fff0e4', vig: 0.42, bloom: 0.42, bloomT: 0.82, rim: 0.95, rimCol: '#ffb070', expo: 0.86, stars: 0.25,
    points: [{ p: R_(-6, 2.4, -11.3), c: '#ffc87a', i: 1.6, r: 9 }, { p: R_(4, 2.4, -11.3), c: '#ffc87a', i: 1.6, r: 9 }] },
  space: { ...BASE, az: 150, el: 15, sun: '#fff0d8', sunI: 5.2, sky: '#2a3048', ground: '#06070c', hemiK: 0.07, skyTop: '#010104', skyHor: '#05060e', fog: '#000000', fogNear: 6000, fogFar: 30000, stars: 0.55, sat: 1.38, gain: '#fff4e8', vig: 0.48, bloom: 0.5, bloomT: 0.8, rim: 0.9, rimCol: '#ffd0a0', expo: 0.9 },
  desk: { ...BASE, az: 125, el: 38, sky: '#3a3028', ground: '#140e0a', hemiK: 0.16, sun: '#ffd8a8', sunI: 3.4, expo: 0.82, fog: '#1e1a16', fogNear: 30, fogFar: 120, skyTop: '#1e1a16', skyHor: '#1e1a16', sat: 1.32, gain: '#fff0dc', vig: 0.5, bloom: 0.38, bloomT: 0.85, rim: 0.4,
    points: [{ p: DK(3.05, 1.2, -1.4), c: '#ffd8a0', i: 1.4, r: 6 }] },
};
LIGHTS.orb = { ...LIGHTS.space, sunI: 0.7, hemiK: 0.05, points: [{ p: [0, 0, 400], c: '#ffd8a0', i: 9, r: 600, decay: 0.35 }] };
LIGHTS.spaceC = { ...LIGHTS.space, az: 120, el: 25 };
LIGHTS.deskD = { ...LIGHTS.desk, az: 110, el: 30, sun: '#d8dcff', sunI: 2.8, sat: 1.2, gain: '#eef0f8', vig: 0.55 };
LIGHTS.vEnd = { ...LIGHTS.vDusk, az: 175, el: 9, sunI: 4.6, spots: [{ p: S_(0, 6.6, -3.2), t: S_(-0.4, 0.8, 2.4), c: '#ffe0b0', i: 26, r: 22, ang: 0.75, pen: 0.7 }] };
const NUM = ['az', 'el', 'sunI', 'hemiK', 'fogNear', 'fogFar', 'sat', 'vig', 'bloom', 'bloomT', 'rim', 'expo'], COL = ['sun', 'sky', 'ground', 'skyTop', 'skyHor', 'fog', 'gain', 'rimCol'];
const hx = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixC = (a, b, k) => '#' + hx(a).map((v, i) => Math.round(lerp(v, hx(b)[i], k)).toString(16).padStart(2, '0')).join('');
const mixL = (A, B, k) => { const L = { ...A }; for (const n of NUM) L[n] = lerp(A[n], B[n], k); for (const c of COL) L[c] = mixC(A[c], B[c], k); return L; };
const surfLight = (f) => { const P = sunPath(f); let L;
  if (f < 805) L = { ...LIGHTS.vDawn }; else if (f < 900) L = f < 880 ? mixL(LIGHTS.vDawn, LIGHTS.vDay, sm(f, 805, 852)) : mixL(LIGHTS.vDay, LIGHTS.vDusk, sm(f, 880, 897));
  else if (f < 995) L = mixL(LIGHTS.vDusk, LIGHTS.vNight, sm(f, 897, 918)); else L = mixL(LIGHTS.vNight, LIGHTS.vDawn, sm(f, 995, 1030));
  L.az = P.az; L.el = Math.max(P.el, f >= 900 && f < 995 ? 30 : 2);
  const glare = bell(f, 810, 824, 856, 872); if (glare > 0) { L.sunI *= 1 - 0.55 * glare; L.env *= 1 - 0.5 * glare; L.bloom *= 1 - 0.35 * glare; L.expo *= 1 - 0.08 * glare; } // camera faces the sun: tame glare on the glossy ground
  const nightK = f >= 897 && f < 1030 ? bell(f, 897, 918, 995, 1030) : 0; if (nightK > 0) L.spots = [{ p: S_(0, 6.6, -3.2), t: S_(0.5, 0.4, 3.0), c: '#ffe0b0', i: 30 * nightK, r: 24, ang: 0.8, pen: 0.7 }];
  return L; };
const lightFor = (S, f) => { const L = S.light === 'vDyn' ? surfLight(f) : { ...LIGHTS[S.light] }; const Cm = camAt(f);
  L.shadowExt = clamp(dist(Cm.pos, Cm.look) * 0.6, S.sets.includes('desk') ? 1.2 : 8, S.sets.includes('space') ? 90 : 120); return L; };

// ---------- orrery (desk) ----------
const ORR = { mer: [0.4, 0.5, 0.42, 1.08], ven: [2.15, 0.22, 0.72, 1.14], ear: [0.9, 0.15, 1.05, 1.105], mar: [5.3, 0.08, 1.38, 1.03] };
const orrA = (k, f) => ORR[k][0] + ORR[k][1] * (f - 604) / 30;
const orrP = (k, f) => { const a = orrA(k, f), R = ORR[k][2]; return DK(R * Math.cos(a), ORR[k][3], -1.2 - R * Math.sin(a)); };

// ---------- orbit model (race) ----------
const spinK = (f) => (f < 418 ? sm(f, 352, 412) : f < 424 ? 1 : 0.926 * sm(f, 458, 506));
const orbU = (f) => sm(f, 458, 506);

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KAf = (f, c, fov) => KS(f, c.pos, c.look, fov);

// camera keys that track the rising sun (826-850): look along the sun direction, pitched 10 deg below it
const sunFollow = () => [826, 838, 850].map((f, i) => { const P = sunPath(f), az = P.az * Math.PI / 180, el = (P.el - 10) * Math.PI / 180; const pos = [S_(1.6, 0.9, 11.4), S_(0.2, 0.7, 13.4), S_(-1.4, 0.6, 15.0)][i];
  return KS(f, pos, add3(pos, [Math.cos(az) * Math.cos(el) * 10, Math.sin(el) * 10, Math.sin(az) * Math.cos(el) * 10]), 56); });
const SEQ = {
  hook: [KS(0, S_(2.6, 0.55, 7.4), S_(-6, 1.9, 6.4), 42), KS(50, S_(1.5, 1.0, 7.3), S_(-6, 2.3, 6.3), 43), KS(112, S_(0.6, 2.0, 7.8), S_(-6.5, 3.0, 6.0), 46)],
  roof: [KS(98, R_(3.6, 0.4, 5.6), R_(-1.0, 1.3, 0.6), 44), KS(128, R_(1.8, 1.2, 3.4), R_(-0.8, 1.2, 0.5), 44), KS(150, R_(0.5, 1.35, 1.6), R_(-1.0, 1.2, 0.66), 42), KS(168, R_(-0.72, 1.17, 0.76), R_(-1.5, 1.4, 0.45), 40), KS(176, R_(-0.88, 1.12, 0.70), R_(-1.9, 1.5, 0.38), 36)],
  size: [KS(168, [1.5, 3, 24], [0, 0.5, 0], 38), KS(205, [5, -1, 40], [0, -6, 1], 42), KS(258, [15, -11, 74], [1.5, -12.5, 2], 46)],
  slow: [KS(246, [66, 7, -258], [48, 0, -300], 44), KS(285, [24, 6, -264], [10, 0, -300], 44), KS(326, [-14, 5, -266], [-24, 0.5, -300], 44)],
  race: [KS(314, [24, 60, 438], [0, 48, 400], 44), KS(350, [18, 55, 424], [0, 48.5, 400], 42), KS(412, [12, 52, 416], [0, 48.5, 400], 40), KS(446, [60, 40, 480], [6, 26, 400], 46), KS(470, [104, 10, 506], [7.4, 2, 395.8], 56), KS(560, [108, 9, 502], [5, 0.5, 396.2], 54), KAf(596, AER.race, 50)],
  desk1: () => [KAf(612, alignI('race', 50, 36), 36), KS(628, DK(-1.0, 1.65, 2.25), DK(-0.7, 0.15, -0.05), 44), KS(654, DK(0.5, 0.55, 1.3), DK(0.1, 0.65, -0.9), 44), KS(690, DK(1.2, 0.5, 0.75), DK(0.1, 0.7, -0.9), 44), KS(722, add3(orrP('ven', 722), [0.5, 0.1, 0.75]), orrP('ven', 722), 42), KS(743, add3(orrP('ven', 743), [0.35, 0.1, 0.5]), orrP('ven', 743), 40), KS(751, DK(0.55, 1.45, 0.3), DK(0.95, 0.0, 0.55), 46), KAf(762, alignI('sun', 50, 50), 50)],
  sun: [KAf(778, AER.sun, 36), KS(810, S_(2.2, 1.2, 9.6), S_(-6, 3.4, 8.4), 44), ...sunFollow(), KS(866, S_(-2.6, 0.5, 16.0), S_(-3.0, 6.3, 4.0), 62), KS(890, S_(-2.6, 0.5, 16.0), S_(-2.2, 6.0, 4.0), 62), KS(906, S_(-2.4, 0.7, 15.4), S_(-2.0, 3.6, 4.0), 56),
    KS(940, S_(1.76, 1.9, 13.1), S_(-1.4, 1.6, 8.45), 44), KS(990, S_(1.5, 1.8, 12.9), S_(-1.5, 1.5, 8.45), 42), KS(1020, S_(1.4, 1.5, 10.4), S_(-5.8, 2.8, 7.7), 44), KS(1046, S_(1.0, 2.4, 10.4), S_(-8, 7.7, 8.6), 50), KS(1082, S_(0.8, 70, 8), S_(0.6, 140, -8), 56)],
  cut: [KS(1068, [-398, 6, 20], [-401, 3.5, 2], 40), KS(1110, [-393, 5, 32], [-400, 0.5, 0], 44), KS(1160, [-390, 3, 40], [-400, 0, 0], 46)],
  hot: [KS(1148, S_(5.4, 12, 12), S_(5.2, 0.8, 4.0), 48), KS(1195, S_(5.2, 1.9, 9.2), S_(5.2, 1.15, 3.2), 46), KS(1240, S_(5.6, 1.5, 5.7), S_(4.9, 0.95, 3.6), 36), KS(1278, S_(5.3, 1.8, 10.0), S_(5.3, 1.1, 4.0), 44), KS(1330, S_(5.3, 2.1, 11.8), S_(5.3, 1.3, 4.2), 46), KS(1372, S_(5.3, 9, 12), S_(5.2, 30, 0), 52)],
  clouds4: [KS(1358, [2, 12.5, 6], [-6, 11, -4], 46), KS(1400, [3, 8, 24], [0, 0.5, 0], 44), KS(1460, [10, 6, 30], [0, 1, 0], 44), KS(1531, AER.v4.pos, AER.v4.look, 50)],
};
SEQ.desk2 = () => { const V = (f) => orrP('ven', f); const K = [KAf(1540, alignI('v4', 50, 36), 36), KS(1554, DK(-0.3, 1.45, 2.3), DK(-0.1, 0.35, 0.0), 44)]; const P = V(1590), c = DK(0.6, 1.5, 0.9), d = norm(sub(c, P));
  K.push(KS(1578, add3(V(1578), mul(norm(sub(c, V(1578))), 0.9)), V(1578), 42)); K.push(KS(1596, add3(P, mul(d, 0.3)), P, 44)); return K; };
SEQ.crash = [KS(1590, [0.5, 2.8, 28], [0, 0, 0], 44), KS(1625, [10, 6, 34], [2, 1, 0], 46), KS(1660, [8, 5, 40], [0, 0, 0], 46), KS(1700, [-6, 6, 40], [0, 0, 0], 46), KS(1760, [-14, 8, 36], [0, 1, 0], 46), KS(1828, [-10, 14, 30], [0, 2, 0], 46)];
SEQ.brake = SEQ.crash;
SEQ.end = [KS(1822, S_(-8, 96, 58), S_(0, 2, 0), 50), KS(1870, S_(-4, 20, 22), S_(-0.4, 1.4, 1.8), 48), KS(1915, S_(-1.2, 3.2, 11.2), S_(-0.4, 1.5, 1.8), 46), KS(1960, S_(-0.5, 2.3, 9.6), S_(-0.4, 1.5, 1.6), 48), KS(2024, S_(0.2, 3.8, 12.5), S_(-0.3, 2.0, 0.6), 48)];
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A_ = K[i], B = K[i + 1], h = B.f - A_.f, u = (f - A_.f) / h, pa = get(A_), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0); const P = get(K[j - 1]), N = get(K[j + 1]); return P.map((v, m) => 0.92 * (N[m] - v) / (K[j + 1].f - K[j - 1].f)); };
  const lim = (m) => m.map((v, k) => { const d = (pb[k] - pa[k]) / h; if (d * v < 0 || Math.abs(d) < 1e-9) return 0; return Math.sign(v) * Math.min(Math.abs(v), 3 * Math.abs(d)); });
  const ma = lim(tan(i)), mb = lim(tan(i + 1)), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (K, f) => { const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
const PAPER = [[596, 612, 'race', 'race'], [762, 778, 'sun', 'sun'], [1524, 1540, 'v4', 'v4']];
const IMPACT = 1640;
const shake = (f) => { const k = f >= IMPACT ? Math.exp(-(f - IMPACT) / 9) * (f < IMPACT + 40 ? 1 : 0) : 0; return [Math.sin(f * 2.1) * 0.9 * k, Math.sin(f * 2.9 + 1) * 0.7 * k, Math.sin(f * 1.7 + 2) * 0.5 * k]; };
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.05, far: 12000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c = null;
  for (const [a, b, k, w] of PAPER) if (f >= a && f <= b) { const fov = fovZ(f, a, b, 50, 36); c = S.sets.includes('desk') ? alignI(k, 50, fov) : { ...AER[w], fov, roll: 0 }; }
  if (!c) { const K = typeof SEQ[id] === 'function' ? SEQ[id]() : SEQ[id]; c = camSmooth(K, f); }
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 };
  if (id === 'crash' || id === 'brake') { const s = shake(f); c.pos = add3(c.pos, s); c.roll = s[0] * 1.5; }
  const desk = S.sets.includes('desk'); c.near = desk ? 0.004 : (id === 'roof' && f > 150 ? 0.01 : id === 'desk2' ? 0.004 : 0.1); c.far = desk ? 80 : 12000; return c; };
const camAt = (f) => { const c = camRaw(f), S = shotAt(f), id = S.id; c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0]; c.glitch = 0;
  if (id === 'roof') c.iris = sm(f, 158, 176); if (id === 'size') c.iris = 1 - sm(f, 180, 204);
  if (id === 'crash') { c.flash = f >= IMPACT ? 0.9 * Math.exp(-(f - IMPACT) / 4) : 0; c.zb = f >= IMPACT ? 0.8 * Math.exp(-(f - IMPACT) / 6) : 0; }
  if (id === 'sun' && f > 1050) c.zb = 0.5 * sm(f, 1050, 1074); if (id === 'end' && f < 1850) c.zb = 0.5 * (1 - sm(f, 1829, 1850));
  if (id === 'hot' && f > 1345) c.zb = 0.4 * sm(f, 1345, 1364); if (id === 'clouds4' && f < 1385) c.zb = 0.4 * (1 - sm(f, 1365, 1385));
  if (f > 0 && shotAt(f - 1).id === id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.8, my = dot(dF, U) / th * 0.5 * 0.8; const l = Math.hypot(mx, my), cap = 0.016; if (l > 0.003) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 40)); return c; };
const dofAt = (f) => { const S = shotAt(f), Cm = camAt(f); let k = 0; const focus = dist(Cm.pos, Cm.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if (S.sets.includes('desk')) k = 1.1; if (S.id === 'hook' && f < 60) k = 0.8; if (S.id === 'roof' && f < 145) k = 0.9; if (S.id === 'hot' && f > 1215 && f < 1270) k = 0.9; if (S.id === 'end' && f > 1910) k = 0.8; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }, t = f / 30; W.dust = 0; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffe0b0'; W.fall = 0.02; W.wind = [0.6, 0.05, 0.1];
  if (S.sets.includes('surf')) { const P = id === 'sun' ? sunPath(f) : id === 'hook' ? sunPath(f) : id === 'hot' ? { az: 205, el: 6 } : { az: 175, el: 3 };
    const U = { sunAz: P.az, sunEl: P.el, sunOn: P.el > -2 ? 1 : 0, lead: sm(f, 1244, 1275), can: sm(f, 1300, 1318), party: id === 'end', cal: 1, done: id === 'end' && f > 1935, ceil: t * 0.006 };
    if (id === 'sun' && f > 897 && f < 1000) U.sunOn = 0; W.surf = U; W.dust = 0.18; W.mote = 0.014; W.moteBox = 12; W.moteCol = '#ffc890'; W.fall = -0.02; W.wind = [0.5, 0.06, 0.12]; }
  if (S.sets.includes('roof')) { W.roof = {}; W.dust = 0.08; W.mote = 0.01; W.moteBox = 10; W.moteCol = '#ffe0c0'; }
  if (S.sets.includes('space')) { const P = { vis: { V: ['size', 'clouds4', 'crash', 'brake'].includes(id), LU: id === 'slow', ORB: id === 'race', CUT: id === 'cut' }, earth: id === 'size', vSpin: -t * 0.03, cloudRot: -t * 0.12, cloudOp: 1, flag: 0, arrowG: 0, arrowR: 0, halves: 0, flip: 0, imp: null, boom: 0, deb: 0, lineT: t, orb: { u: 0, spin: 0, dial: 0, trail: 0 } };
    if (id === 'slow') { P.lineT = t; }
    if (id === 'race') { P.orb = { u: orbU(f), spin: spinK(f), dial: f < 418 ? bell(f, 336, 350, 412, 420) : bell(f, 446, 456, 2000, 2001), trail: orbU(f) }; }
    if (id === 'clouds4') { P.cloudOp = 0.62; P.flag = 1; P.vSpin = -0.004 * (f - 1365) / 30; P.cloudRot = -(f - 1365) / 30 * 1.1 * sm(f, 1440, 1470) - 0.02 * (f - 1365) / 30; }
    if (id === 'crash' || id === 'brake') { const ti = clamp((f - 1600) / (IMPACT - 1600)); P.imp = f < IMPACT ? { p: [lerp(70, 7.5, ti * ti), lerp(46, 5.2, ti * ti), lerp(30, 3.4, ti * ti)], k: 1 } : null; P.boom = f >= IMPACT ? bell(f, IMPACT, IMPACT + 2, IMPACT + 5, IMPACT + 13) : 0; P.deb = f >= IMPACT ? (f - IMPACT) / 30 : 0;
      P.flip = sm(f, IMPACT + 2, IMPACT + 40); P.arrowG = f < 1690 ? sm(f, 1606, 1618) * (1 - sm(f, 1684, 1690)) : 0; P.arrowR = sm(f, 1788, 1800);
      const spinV = f < 1747 ? 0.6 : f < 1780 ? 0.6 * (1 - sm(f, 1747, 1776)) : -0.6 * sm(f, 1786, 1815); P.vSpinRate = spinV;
      P.halves = bell(f, 1690, 1725, 1800, 1826); P.flag = id === 'brake' ? 1 : 0; }
    W.sp = P; W.dust = 0; }
  if (S.sets.includes('desk')) { const D = { orr: {}, ar: {} }; for (const k of Object.keys(ORR)) D.orr[k] = orrA(k, f); D.spin = t * 1.5;
    if (id === 'desk1') { const pop = (a) => M.back(clamp((f - a) / 10), 1.7); D.ar = { E: pop(668), M: pop(676), R: pop(684), V: pop(728) }; }
    if (id === 'desk2') D.ar = { V: 1 }; W.desk = D; W.dust = 0.12; W.mote = 0.004; W.moteBox = 2; W.moteCol = '#ffe8c8'; }
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  const Cm = camAt(f), fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), th = Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625;
  const inFrame = (p, half) => { const d = sub(p, Cm.pos), z = dot(d, fw); if (z < 0.05) return 0; const x = Math.abs(dot(d, rt) / (z * tw)) + half / (z * tw), y = Math.abs(dot(d, up) / (z * th)) + 0.4 * half / (z * th); return (1 - sm(x, 0.82, 0.92)) * (1 - sm(y, 0.84, 0.94)); };
  const t3 = (id_, a, b, p, extra = {}) => { if (f < a || f > b) return; const half = (extra.half ?? 10); const k = sm(f, a, a + 12) * (1 - sm(f, b - 10, b)) * inFrame(p, half); if (k < 0.002) return; T3[id_] = { k, p, bill: true, pop: pk(k), ext: k, ...extra }; };
  if (id === 'size') { t3('venus', 196, 252, [0, 14.2, 0], { half: 11 }); t3('earth', 206, 252, [3, -38.6, 4], { half: 11 }); }
  if (id === 'slow') t3('slow', 266, 320, [-24, 12.5, -300], { half: 14 });
  if (id === 'cut') t3('acid', 1088, 1155, [-400, 16.2, 3], { half: 13 });
  if (id === 'hot') t3('hot', 1166, 1240, S_(5.0, 2.95, 3.6), { half: 1.6 });
  if (id === 'clouds4') t3('four', 1458, 1531, [0, 15.5, 0], { half: 10 });
  if (id === 'desk2') t3('why', 1546, 1590, add3(orrP('ven', f), [0, 0.3, 0]), { half: 0.35 });
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 1, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const stepAt = (f, sp, ph) => q(Math.sin(f * sp * 2 * Math.PI / 2 + ph * 6.283) * 0.5 + 0.5, 2);
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return R(T, who, o2, pos, extra); };
const walker = (T, f, who, seed, p0, p1, f0, f1, o = {}, extra = {}) => { const k = smooth(clamp((f - f0) / (f1 - f0))); const p = [lerp(p0[0], p1[0], k), p0[1], lerp(p0[2], p1[2], k)]; return person(T, f, who, seed, p, { step: k > 0 && k < 1 ? stepAt(f, 0.09, seed * 0.1) : 0, ...o }, extra); };
const GY = 0.02;
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), add = (a, far = 200) => { if (a && dist([a.x, a.y, a.z], Cm.pos) < far) out.push(a); };
  if (id === 'hook') { const sh = f < 40; add(person(T, f, 'vA', 501, S_(-3.8, GY, 7.0), { R: 'point', L: f > 46 ? 'wave' : 'hang', expr: sh ? 'shock' : 'grin', facing: -0.7 }));
    add(walker(T, f, 'vB', 502, S_(-1.4, GY, 5.2), S_(-2.39, GY, 6.48), 6, 56, { R: f > 58 ? 'point' : 'hang', L: f > 64 ? 'up' : 'hang', expr: f < 58 ? 'nervous' : 'laugh', facing: -0.6 })); }
  if (id === 'roof') { const aside = sm(f, 132, 150); add(person(T, f, 'vKid', 511, [lerp(RX - 0.36, RX - 0.15, aside), GY, lerp(0.8, -0.65, aside)], { R: f > 146 ? 'point' : 'hold', L: f > 150 ? 'up' : 'hang', expr: f > 140 ? 'laugh' : 'smile', facing: f > 146 ? -0.5 : -0.8, step: aside > 0.02 && aside < 0.98 ? stepAt(f, 0.1, 0) : 0 }, { s: 0.78 }));
    add(person(T, f, 'vDad', 512, R_(-0.89, GY, -0.63), { R: f > 118 ? 'point' : 'hip', expr: 'smile', facing: -0.5 })); }
  if (id === 'size') add(person(T, f, 'vB', 521, [9 + Math.sin(f / 30) * 0.4, -5 + Math.sin(f / 22) * 0.5, 44], { R: 'wave', L: 'up', expr: 'grin', facing: -0.3 }, { s: 1.0, face: 'cam', roll: 0.18 + Math.sin(f / 40) * 0.08, blob: false }), 400);
  if (id === 'desk1') { add(person(T, f, 'vA', 531, DK(0.56, 0.0, -0.03), { R: f > 668 ? 'point' : 'hang', L: f > 728 ? 'up' : 'hip', expr: f > 728 ? 'shock' : 'smile', facing: -0.6 }, { s: 0.2 }), 20);
    add(person(T, f, 'vB', 532, DK(0.63, 0.0, -0.29), { R: f > 728 ? 'shrug' : 'hang', L: f > 728 ? 'shrug' : 'point', expr: f > 728 ? 'nervous' : 'grin', facing: 0.6 }, { s: 0.2 }), 20); }
  if (id === 'desk2') add(person(T, f, 'vA', 541, DK(0.3, 0.0, -0.1), { R: 'scratch', expr: 'nervous', facing: -0.5 }, { s: 0.2 }), 20);
  if (id === 'sun') { const night = f > 905 && f < 1000, wake = f >= 1000;
    add(person(T, f, 'vA', 551, S_(-2.2, 0.3, 8.8), { sit: 1, R: night ? 'cheek' : wake ? 'point' : 'hang', L: wake ? 'up' : 'hang', expr: night ? 'snore' : wake ? 'shock' : 'smile', facing: night ? 0 : -0.5 }, { seat: true }));
    const look = f < 905 ? lerp(-0.8, 0.8, sm(f, 805, 897)) : -0.6; add(person(T, f, 'vB', 552, S_(-1.0, GY, 8.4), { R: f < 905 ? 'point' : night ? 'cross' : 'up', L: night ? 'cross' : 'hang', expr: night ? 'dazed' : f >= 1000 ? 'laugh' : 'grin', facing: look }));
    add(person(T, f, 'vC', 553, S_(-4.6, GY, 8.0), { R: f > 840 && f < 900 ? 'shield' : 'hang', expr: night ? 'neutral' : 'smile', facing: 0.3 })); }
  if (id === 'hot') { add(person(T, f, 'vA', 561, S_(4.2, GY, 1.9), { R: 'temple', L: f > 1244 ? 'point' : 'hang', expr: f > 1244 && f < 1290 ? 'shock' : 'pained', facing: 0.5 }));
    const sq = 1 - 0.24 * bell(f, 1285, 1300, 1350, 1362); add(person(T, f, 'vB', 562, S_(6.5, GY, 1.9), { R: f > 1285 ? 'shield' : 'hang', L: f > 1285 ? 'shield' : 'hip', expr: f > 1285 ? 'pained' : 'nervous', facing: -0.5 }, { sy: sq }));
    add(person(T, f, 'vC', 563, S_(5.6, GY, 0.9), { R: 'hold', expr: 'nervous', facing: 0.6 })); }
  if (id === 'end') { const ch = f > 1890; add(person(T, f, 'vA', 571, S_(-1.62, GY, 2.5), { R: ch ? 'up' : 'wave', L: ch ? 'up' : 'hang', expr: ch ? 'laugh' : 'grin', facing: 0.5 }));
    add(person(T, f, 'vB', 572, S_(0.8, GY, 2.6), { R: ch ? 'up' : 'point', L: ch && f > 1940 ? 'up' : 'hang', expr: ch ? 'laugh' : 'smile', facing: -0.5 }));
    add(person(T, f, 'vC', 573, S_(-0.4, GY, 1.2), { R: f > 1940 ? 'point' : 'up', L: 'up', expr: f > 1940 ? 'shock' : 'laugh', facing: 0.2 })); }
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
  const count = (key, n0, n1, lab, f0, f1, sy, col, fmt = (v) => Math.round(v).toLocaleString('en-US'), o = {}) => { const v = lerp(n0, n1, sm(f, f0 + 2, f0 + Math.min(o.dur || 40, (f1 - f0) * 0.7))); stat(key, fmt(v), lab, f0, f1, sy, col, o); };
  const gauge = (key, lv, title, val, f0, f1, sy, col) => { if (f < f0 || f > f1) return; UI(key + q(lv, 2) + val, (p) => T.fxGauge(p, lv, title, val, col), f0, f1, { kind: 'card', sy, s: 0.48 }); };
  const thermo = (key, lv, txt, f0, f1, sy, sx = 0) => { if (f < f0 || f > f1) return; UI(key + q(lv, 2), (p) => T.fxThermo(p, lv, txt), f0, f1, { kind: 'card', sx, sy, s: 0.5 }); };
  if (id === 'hook') { stamp('dy', '1 DAY > 1 YEAR', 16, 62, 0, 0.5, '#e2363b'); plain('sw', 'THE SUN RISES', 64, 108, 0.62, 0.46, '#ffffff', 'IN THE WEST', { size: 120 }); }
  if (id === 'roof') { hand('nb', 'our next-door neighbour', 110, 172, -0.64, 0.6); }
  if (id === 'size') label('sz', 'ALMOST THE SAME SIZE', 208, 250, 0, 0.74, 0.46, '#1e2430', '#ffd84a', 'VENUS 12,104 km  •  EARTH 12,742 km');
  if (id === 'slow') label('sl', 'SPINS SLOWER THAN', 258, 318, 0, -0.7, 0.44, '#e2363b', '#ffffff', 'ANY OTHER PLANET');
  if (id === 'race') { count('sp', 0, 243, 'EARTH DAYS TO SPIN ONCE', 330, 420, 0.66, '#ff6a8a', undefined, { dur: 82, s: 0.5 }); count('yr', 0, 225, 'EARTH DAYS TO CIRCLE THE SUN', 434, 510, 0.66, '#ffd84a', undefined, { dur: 72, s: 0.5 });
    stamp('dy', 'DAY > YEAR', 514, 596, 0, -0.52, '#e2363b'); hand('nt', 'not even one full turn yet', 530, 594, 0.7, 0.5); }
  if (id === 'desk1') { label('ww', 'IT SPINS THE WRONG WAY', 612, 660, 0, 0.74, 0.46, '#e2363b', '#ffffff'); label('eo', 'EVERY OTHER PLANET', 668, 722, 0, 0.74, 0.46, '#2f8a4a', '#ffffff', 'TURNS THIS WAY'); stamp('bk', 'BACKWARDS!', 728, 766, 0, -0.5, '#e2363b'); }
  if (id === 'sun') { hand('st', 'stand on Venus...', 774, 806, -0.64, 0.56); label('w', 'SUNRISE: WEST', 808, 850, 0, 0.74, 0.44, '#e86a2a', '#ffffff'); label('e', 'SUNSET: EAST', 858, 900, 0, 0.74, 0.44, '#1f6ab8', '#ffffff');
    plain('sl', '...SLOWLY', 876, 904, -0.62, 0.42, '#ffd84a', '', { size: 110 }); count('117', 0, 117, 'EARTH DAYS: SUNRISE TO SUNRISE', 910, 1016, 0.74, '#ffd84a', undefined, { dur: 80, s: 0.5 });
    plain('ny', "NOT THAT YOU'D SEE IT", 1024, 1072, 0.74, 0.42, '#ffffff', '', { size: 110 }); if (f > 905 && f < 995) push(FX('z' + (Math.floor(f / 8) % 3), (p) => T.fxZ(p, (f % 24) / 24), S_(-1.95, 1.75, 8.9), 0.55, { face: 'cam' })); }
  if (id === 'cut') label('ac', 'THICK CLOUDS', 1082, 1150, 0, -0.72, 0.44, '#e8c048', '#241726', 'HIDE THE SKY');
  if (id === 'hot') { thermo('th', sm(f, 1160, 1215), f > 1200 ? '465°C' : '', 1158, 1240, 0.5, 0.55); stamp('ml', 'MELTS LEAD!', 1244, 1278, 0, -0.62, '#e2363b');
    gauge('pr', sm(f, 1282, 1320), 'AIR PRESSURE', f > 1305 ? '90× EARTH' : '', 1280, 1362, 0.5, '#e2363b');
    if (f > 1170 && f < 1300) push(FX('sw' + (Math.floor(f / 6) % 2), (p) => T.fxSweat(p), S_(5.05, 1.85 - ((f % 18) / 18) * 0.25, 5.9), 0.5, { face: 'cam' }));
    if (f > 1240 && f < 1300) push(FX('st' + q(((f - 1240) % 30) / 30, 1), (p) => T.fxSteam(p, ((f - 1240) % 30) / 30), S_(4.9, 1.2, 3.7), 0.9, { face: 'cam', alpha: 0.8 })); }
  if (id === 'clouds4') { plain('sa', 'STRANGEST OF ALL', 1370, 1400, 0.74, 0.42, '#ffd84a', '', { size: 110 }); label('pt', 'PLANET: 243 DAYS', 1404, 1452, 0, -0.66, 0.44, '#e86a2a', '#ffffff', 'TO TURN ONCE'); label('cl', 'CLOUDS: 4 DAYS', 1456, 1528, 0, -0.66, 0.44, '#1f6ab8', '#ffffff', 'TO RACE AROUND'); }
  if (id === 'desk2') plain('wh', 'WHY BACKWARDS?', 1540, 1594, 0.74, 0.46, '#ffd84a', '', { size: 120 });
  if (id === 'crash') { label('t1', 'IDEA 1: A GIANT CRASH', 1604, 1648, 0, 0.74, 0.44, '#e2363b', '#ffffff'); stamp('fl', 'FLIPPED!', 1652, 1684, 0, -0.5, '#e8a030');
  }
  if (id === 'brake') { label('t2', 'IDEA 2: HEAVY AIR', 1686, 1745, 0, 0.74, 0.44, '#1f6ab8', '#ffffff', 'WORKS LIKE A BRAKE'); const sp = f < 1780 ? 1 - sm(f, 1747, 1776) : sm(f, 1786, 1815);
    gauge('sp', sp, 'SPIN', f < 1750 ? 'FORWARD' : f < 1784 ? 'STOPPED' : 'BACKWARDS', 1747, 1826, -0.58, f < 1784 ? '#2fae4a' : '#e2363b'); }
  if (id === 'end') { hand('nk', 'nobody knows for sure...', 1842, 1880, 0.66, 0.56); stamp('bd', 'BIRTHDAY FIRST!', 1938, 2020, 0, -0.74, '#e2363b', { s: 0.5 }); }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
