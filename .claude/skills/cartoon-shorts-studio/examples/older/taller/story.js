// "You Can Get Taller by Leaving Earth" (70.1 s, 2103 frames @ 30 fps, voice already sped 1.25x)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 2103;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
// set offsets
const SP = (x, y, z) => [x, y, z - 8000], IS = (x, y, z) => [x, y, z - 12000], SN = (x, y, z) => [x + 8000, y, z], TW = (x, y, z) => [x - 8000, y, z], HM = (x, y, z) => TW(x + 6, y, z + 13);
// key places
const AST = [2.447, 0, 2.823], MED = [3.3, 0, 2.98], CAPP = [-1.6, 0.1, -1.2];
const AI = IS(0.6, -0.95, -0.15), CREW = IS(-5.2, -0.85, -0.35);
const P1 = TW(-12.3, 0.16, 5.4), P3 = TW(-3.0, 0.16, 5.88);
const BEDHEAD = HM(3.9, 3.76, -2.55), STANDP = HM(2.55, 3.0, -2.0), DOORP = HM(-0.72, 3.0, -1.55);
const capsPath = (f) => { const u = clamp((f - 1186) / 80); return SP(lerp(-60, -36, u), lerp(-36, -150, u * u * 0.6 + u * 0.4), lerp(40, 130, u)); };
const descY = (f) => f < 1300 ? lerp(150, 0.1, Math.pow(clamp((f - 1232) / 68), 0.85)) : 0.1;

export const SHOTS = [
  { id: 'hook', a: 0, b: 152, light: 'land', sets: ['land'] },
  { id: 'orbit', a: 153, b: 235, light: 'space', sets: ['space'] },
  { id: 'bones', a: 236, b: 289, light: 'iss', sets: ['iss'] },
  { id: 'secret', a: 290, b: 329, light: 'iss', sets: ['iss'] },
  { id: 'stack', a: 330, b: 523, light: 'body', sets: ['spine'] },
  { id: 'foot', a: 524, b: 612, light: 'body', sets: ['spine'] },
  { id: 'earth', a: 613, b: 760, light: 'town', sets: ['town'] },
  { id: 'paper', a: 761, b: 797, light: 'paper', sets: ['paper'] },
  { id: 'squeeze', a: 798, b: 851, light: 'body', sets: ['spine'] },
  { id: 'inspace', a: 852, b: 1047, light: 'bodyS', sets: ['spine'] },
  { id: 'great', a: 1048, b: 1123, light: 'iss', sets: ['iss'] },
  { id: 'pain', a: 1124, b: 1203, light: 'iss', sets: ['iss'] },
  { id: 'reentry', a: 1204, b: 1249, light: 'space', sets: ['space'] },
  { id: 'landing', a: 1250, b: 1339, light: 'land', sets: ['land'] },
  { id: 'back', a: 1340, b: 1435, light: 'land', sets: ['land'] },
  { id: 'twist', a: 1436, b: 1491, light: 'land', sets: ['land'] },
  { id: 'night', a: 1492, b: 1556, light: 'townN', sets: ['town'] },
  { id: 'sleep', a: 1557, b: 1707, light: 'roomN', sets: ['town'] },
  { id: 'wake', a: 1708, b: 1789, light: 'roomM', sets: ['town'] },
  { id: 'stand', a: 1790, b: 1939, light: 'roomM', sets: ['town'] },
  { id: 'end', a: 1940, b: 2102, light: 'roomM', sets: ['town'] },
];
// moving dissolves (both cameras keep travelling): [start, end, boundary]
const DISS0 = [[140, 166, 153], [224, 248, 236], [318, 342, 330], [600, 626, 613], [752, 770, 761], [790, 806, 798], [1036, 1060, 1048], [1192, 1216, 1204], [1238, 1262, 1250], [1480, 1504, 1492]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights ----------
const LANDL = { az: 140, el: 36, sky: '#a8c8ee', ground: '#8a7a50', hemi: 1.0, hemiK: 0.16, env: 0.5, sun: '#fff0d8', sunI: 4.0, fog: '#c4d6ec', fogNear: 300, fogFar: 4200, skyTop: '#2a64cc', skyHor: '#bcd6f0', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.12, gain: '#fffaf0', vig: 0.2, shadowExt: 30, bloom: 0.22, bloomT: 1.05, rim: 0.22, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0 };
const SPACEL = { ...LANDL, az: 30, el: 48, sky: '#3a4458', ground: '#101018', hemiK: 0.06, env: 0.22, sun: '#ffffff', sunI: 5.2, fog: '#000000', fogNear: 90000, fogFar: 200000, skyTop: '#010208', skyHor: '#040814', sunDisc: '#ffffff', sunSize: 0.004, stars: 1,
  sat: 1.12, vig: 0.32, bloom: 0.3, bloomT: 1.0, rim: 0.4, rimCol: '#bfd8ff', expo: 1.0, cloudsOn: false };
const ISSL = { ...SPACEL, az: 90, el: 8, sunI: 2.6, sun: '#fff4e0', sky: '#d8e6ff', ground: '#6a7080', hemiK: 0.3, env: 0.55, ao: 0.55, rim: 0.25, rimCol: '#cfe4ff', vig: 0.26, fog: '#1a2030', fogNear: 2000, fogFar: 9000,
  points: [{ p: IS(-5, 0.7, 0), c: '#e8f0ff', i: 1.3, r: 9 }, { p: IS(0, 0.8, -0.4), c: '#eef4ff', i: 1.5, r: 9 }, { p: IS(5, 0.7, 0), c: '#e8f0ff', i: 1.3, r: 9 }, { p: IS(0.5, -0.6, 0.9), c: '#9ad0ff', i: 1.4, r: 5 }] };
const BODY = { az: 120, el: 42, sky: '#ffd8c8', ground: '#8a3a4a', hemi: 1.0, hemiK: 0.32, env: 0.55, sun: '#fff0e0', sunI: 3.0, fog: '#9a4458', fogNear: 30, fogFar: 160, skyTop: '#3a0c26', skyHor: '#e0786a', sunDisc: '#000000', sunSize: 0,
  sat: 1.12, gain: '#fff6f0', vig: 0.32, shadowExt: 14, bloom: 0.34, bloomT: 0.95, rim: 0.6, rimCol: '#ffd0b0', ao: 0.5, expo: 1.0, ink: 0, cloudsOn: false };
const BODYS = { ...BODY, sky: '#b8c8ff', ground: '#101830', fog: '#0a1236', skyTop: '#03051a', skyHor: '#1c2c70', stars: 1, sun: '#dfe8ff', gain: '#eef2ff', rimCol: '#7fd8ff', sat: 1.15 };
const TOWNL = { ...LANDL, az: 230, el: 40, ground: '#6a7a5a', fog: '#c8d8ec', fogNear: 120, fogFar: 1600, shadowExt: 24, sat: 1.14 };
const TOWNN = { ...TOWNL, az: 300, el: 32, sky: '#2a3a6a', ground: '#1a1a2a', hemi: 0.6, hemiK: 0.3, env: 0.35, sun: '#a8c0ff', sunI: 0.8, fog: '#14203a', fogNear: 60, fogFar: 900, skyTop: '#050a20', skyHor: '#1a2a58', sunDisc: '#f0f4ff', sunSize: 0.004, stars: 1, moon: 1,
  gain: '#dce6ff', sat: 1.08, vig: 0.4, bloom: 0.42, bloomT: 0.82, rimCol: '#8ab0ff', cloudsOn: false, points: [{ p: [3.9 + 6 - 8000, 4.15, -3.75 + 13], c: '#ffc070', i: 3.2, r: 7, decay: 1.4 }, { p: [2.0 + 6 - 8000, 5.6, -1.4 + 13], c: '#6a8ad8', i: 0.9, r: 8 }] };
const ROOMN = { ...TOWNN, az: 270, el: 22, sunI: 0.7, hemi: 0.55, hemiK: 0.22, env: 0.3, ao: 0.55, shadowExt: 10, vig: 0.38, fogNear: 200, fogFar: 2000,
  points: [{ p: HM(3.9, 4.15, -3.75), c: '#ffc070', i: 3.2, r: 7, decay: 1.4 }, { p: HM(2.0, 5.6, -1.4), c: '#6a8ad8', i: 0.9, r: 8 }, { p: HM(2.0, 4.6, -4.0), c: '#8ab0ff', i: 1.1, r: 5 }] };
const ROOMM = { ...TOWNL, az: 268, el: 14, sun: '#ffd4a0', sunI: 3.4, sky: '#ffe8d0', ground: '#a88a6a', hemi: 0.9, hemiK: 0.3, env: 0.45, skyTop: '#5a8ae0', skyHor: '#ffd8b0', sunDisc: '#fff0d0', sunSize: 0.006, gain: '#fff4e8', rim: 0.4, rimCol: '#ffc890', bloom: 0.34, bloomT: 0.92, shadowExt: 10, beams: 1.0, beamCol: '#ffe2b0',
  points: [{ p: HM(2.0, 3.4, -1.6), c: '#ffc890', i: 1.2, r: 7 }, { p: HM(1.0, 5.4, -1.0), c: '#ffe8d0', i: 0.8, r: 8 }] };
const PAPERL = { ...TOWNL, az: 100, el: 35, sky: '#fff0dc', ground: '#a88a6a', hemi: 1.0, hemiK: 0.55, env: 0.4, sun: '#ffe8c8', sunI: 1.6, fog: '#e8d8c0', fogNear: 50, fogFar: 200, skyTop: '#e8d8c0', skyHor: '#e8d8c0', sunSize: 0, shadowExt: 4, vig: 0.28, bloom: 0.2, ao: 0.4, cloudsOn: false,
  points: [{ p: [20000 + 1.6, 0.9, 0.9], c: '#ffd8a0', i: 1.4, r: 6 }] };
export const LIGHTS = { paper: PAPERL, land: LANDL, space: SPACEL, iss: ISSL, body: BODY, bodyS: BODYS, town: TOWNL, townN: TOWNN, roomN: ROOMN, roomM: ROOMM };
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; }
  if (A.points || B.points) { L.points = [...(A.points || []).map((x) => ({ ...x, i: x.i * (1 - k) })), ...(B.points || []).map((y) => ({ ...y, i: y.i * k }))].slice(0, 6); }
  if (!A.stars && B.stars) L.stars = B.stars * k; if (A.stars && !B.stars) L.stars = A.stars * (1 - k); return L; };
LANDL.cloudTint = '#ffffff';
const DUSKL = { ...LANDL, az: 250, el: 4, sun: '#ff9a5a', sunI: 2.0, sky: '#f0a890', skyTop: '#3a3a8a', skyHor: '#ffa070', fog: '#e8a890', sunDisc: '#ffd8a0', sunSize: 0.008, gain: '#fff0e4', rimCol: '#ffa070', rim: 0.5, bloom: 0.36 };
const NIGHTL = { ...TOWNN, fogNear: 300, fogFar: 4000, moon: 0, cloudsOn: true, cloudTint: '#3a4468', points: undefined };
const lightFor = (S, f) => { let L = { ...LIGHTS[S.light] };
  if (S.id === 'twist') { const k1 = sm(f, 1440, 1462), k2 = sm(f, 1462, 1488); L = k2 > 0 ? mixL(DUSKL, NIGHTL, k2) : mixL(LANDL, DUSKL, k1); }
  if (S.id === 'inspace') L = mixL(BODY, BODYS, sm(f, 852, 880));
  if (S.id === 'wake') L = mixL(ROOMN, ROOMM, sm(f, 1704, 1736));
  if (S.id === 'reentry') L.bloom = 0.3 + 0.2 * sm(f, 1210, 1250);
  const C = camAt(f); L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 6, 60); if (S.id === 'orbit' || S.id === 'reentry') L.shadowExt = 60;
  if (S.sets.includes('land') && C.pos[1] > 40) L.shadows = C.pos[1] < 400; return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const CA_P = TW(-3.45, 1.2, 3.0), CA_L = TW(-3.0, 0.95, 5.88), CS_P = SN(5.6, 7.6, 9.4), CS_L = SN(0, 7.2, 0);
const fovA = (f) => 44 - 12 * smooth(ramp(f, 752, 770)), fovS = (f) => 46 - 8 * smooth(ramp(f, 790, 806));
const PG = [[20000 - 0.6, 1.6, 0.03], [20000 + 0.6, 1.6, 0.03]], alignP = (i, fov0, fov) => { const d = 0.8 / Math.tan(fov0 * Math.PI / 360), c = PG[i]; return { pos: [c[0], c[1], c[2] + d], look: [c[0], c[1], c[2]], fov, roll: 0 }; };
const PSEQ = { id: 'PP', r: [770, 790], logy: false, k: [KS(770, alignP(0, 44, 32).pos, alignP(0, 44, 32).look, 32), KS(780, [20000 + 0.05, 1.62, 3.1], [20000, 1.58, 0], 46), KS(790, alignP(1, 46, 46).pos, alignP(1, 46, 46).look, 46)] };
const SEQS = [
  { id: 'L1', ids: ['hook'], r: [0, 166], logy: true, k: [KS(0, [1.85, 1.78, 4.5], [2.43, 1.72, 2.82], 38), KS(40, [1.45, 1.9, 5.5], [2.35, 1.6, 2.8], 44), KS(82, [4.8, 2.5, 7.6], [1.4, 1.5, 1.0], 48), KS(118, [9.5, 7.5, 14.5], [-1, 2.5, -2], 52), KS(150, [15, 120, 22], [2, 190, -50], 60), KS(166, [15, 180, 22], [2, 260, -40], 62)] },
  { id: 'O1', ids: ['orbit'], r: [140, 248], logy: false, k: [KS(140, SP(70, 70, 170), SP(0, -10, 0), 52), KS(190, SP(34, 5, 22), SP(-3, -2, 0), 50), KS(224, SP(-5, 1.6, 12), SP(-4, 0, 0), 46), KS(248, SP(-4.1, 0.3, 2.75), SP(-4, 0.1, 0), 46)] },
  { id: 'I1', ids: ['bones', 'secret'], r: [224, 342], logy: false, k: [KS(224, IS(0.15, 0.1, 2.6), IS(0.2, 0, -1), 56), KS(238, IS(0.35, 0.05, 0.55), IS(0.5, -0.05, -0.15), 54), KS(254, IS(2.6, 0.2, 0.75), IS(0.6, -0.05, -0.15), 52), KS(289, IS(3.3, 0.05, 0.45), IS(0.6, -0.05, -0.15), 48), KS(318, IS(2.1, 0.1, 0.15), IS(0.6, 0.05, -0.15), 46), KS(342, IS(1.15, 0.05, -0.1), IS(0.6, 0.05, -0.15), 42)] },
  { id: 'P1', ids: ['stack', 'foot'], r: [318, 626], logy: false, k: [KS(318, SN(9, 6, 20), SN(0, 5, 0), 50), KS(343, SN(4.6, 2.0, 6.6), SN(0, 2.6, 0), 48), KS(408, SN(4.4, 13, 6.4), SN(0, 12.6, 0), 48), KS(450, SN(2.2, 8.4, 2.8), SN(0, 8.1, 0.1), 44),
    KS(500, SN(1.8, 7.6, 2.6), SN(0, 7.4, 0.1), 42), KS(540, SN(8, 8.5, 16), SN(1.4, 7.6, 0), 50), KS(600, SN(9.5, 9.2, 20), SN(1.6, 7.6, 0), 50), KS(626, SN(11.5, 10, 27), SN(1.6, 7.8, 0), 52)] },
  { id: 'T1', ids: ['earth'], r: [600, 782], logy: false, k: [KS(600, TW(-11.9, 1.32, 4.55), TW(-12.3, 1.3, 5.4), 44), KS(640, TW(-7, 7, -7), TW(-10.5, 1.5, 4.5), 52), KS(690, TW(-12.4, 2.0, 0.6), TW(-13.0, 1.4, 5.4), 48), KS(718, TW(-9.4, 2.0, 0.8), TW(-8.4, 1.3, 5.0), 48),
    KS(736, TW(-4.0, 1.6, 2.4), TW(-3.0, 0.95, 5.88), 45), KS(750, CA_P, CA_L, 44)] },
  { id: 'P2', ids: ['squeeze', 'inspace'], r: [790, 1060], logy: false, k: [KS(806, CS_P, CS_L, 38), KS(830, SN(5.2, 5.6, 6.8), SN(0, 5.6, 0), 46), KS(852, SN(6.8, 7, 9), SN(0, 7.2, 0), 50),
    KS(910, SN(7.5, 11, 12), SN(0, 9, 0), 52), KS(970, SN(4.2, 7.6, 5.8), SN(0, 7.4, 0), 46), KS(1000, SN(6.4, 7.5, 10.5), SN(0, 8.4, 0), 50), KS(1040, SN(6.6, 15.5, 11), SN(0, 14.2, 0), 50), KS(1060, SN(7, 19, 13), SN(0, 16, 0), 52)] },
  { id: 'I2', ids: ['great', 'pain'], r: [1036, 1216], logy: false, k: [KS(1036, IS(1.15, 0.05, -0.1), IS(0.6, 0.05, -0.15), 42), KS(1060, IS(2.9, 0.1, 0.35), IS(0.6, 0.0, -0.15), 50), KS(1094, IS(3.1, 0.15, 0.6), IS(0.6, 0.0, -0.15), 50), KS(1110, IS(2.6, 0.1, 0.45), IS(0.6, 0.05, -0.15), 46, { roll: 3 }),
    KS(1150, IS(3.2, 0.05, -0.5), IS(0.6, 0.0, -0.1), 50), KS(1182, IS(2.7, 0.05, 0.45), IS(0.6, 0.0, -0.1), 50), KS(1200, IS(1.0, 0.1, 0.6), IS(0.25, -0.4, 3.0), 52), KS(1216, IS(0.25, 0.05, 1.7), IS(0.1, -0.6, 4.0), 52)] },
  { id: 'O2', ids: ['reentry'], r: [1192, 1262], logy: false, k: [KS(1192, add3(capsPath(1192), [10, 14, -22]), capsPath(1192), 50), KS(1230, add3(capsPath(1230), [7, 9, -15]), capsPath(1230), 50), KS(1262, add3(capsPath(1262), [5, 6, -10]), add3(capsPath(1262), [0, -2, 0]), 52)] },
  { id: 'L2', ids: ['landing', 'back', 'twist'], r: [1238, 1504], logy: true, k: [KS(1238, [34, 240, 50], [0, 120, 0], 54), KS(1262, [28, 160, 42], [-1.6, 100, -1.2], 52), KS(1278, [24, 64, 36], [-1.6, 58, -1.2], 54), KS(1292, [17, 20, 26], [-1.6, 22, -1.2], 54), KS(1306, [12, 6, 16], [-1.6, 3.5, -1.2], 52), KS(1322, [9, 4.6, 11], [-1.2, 1.6, -1.2], 50),
    KS(1350, [7, 2.8, 8.6], [2.4, 1.4, 2.4], 48), KS(1400, [3.8, 1.95, 5.6], [2.45, 1.66, 2.82], 42), KS(1436, [3.3, 1.9, 5.1], [2.45, 1.7, 2.82], 40), KS(1462, [6, 6, 12], [1, 6, -6], 50), KS(1492, [8, 60, 30], [0, 150, -200], 58), KS(1504, [8, 90, 34], [0, 190, -220], 60)] },
  { id: 'T2', ids: ['night', 'sleep', 'wake', 'stand', 'end'], r: [1480, 2102], logy: false, k: [KS(1480, TW(5, 44, -40), TW(7, 110, 60), 58), KS(1512, TW(6.5, 16, -16), TW(8, 5, 9), 50), KS(1538, TW(8.0, 5.0, 5.2), TW(8.0, 4.75, 9), 46), KS(1556, TW(8.0, 4.75, 8.3), TW(9.2, 4.3, 10.6), 50),
    KS(1580, TW(7.0, 4.45, 10.7), TW(9.9, 4.0, 10.85), 50), KS(1700, TW(7.4, 4.6, 10.2), TW(9.9, 4.0, 10.9), 48), KS(1760, TW(7.0, 4.4, 10.6), TW(9.9, 4.0, 10.6), 46), KS(1800, TW(6.4, 4.4, 9.8), TW(8.6, 4.1, 11.0), 50), KS(1930, TW(6.1, 4.3, 10.9), TW(8.6, 4.0, 11.0), 48),
    KS(1960, TW(7.4, 4.3, 10.6), TW(5.3, 4.1, 11.45), 46), KS(2040, TW(7.0, 4.25, 11.1), TW(5.3, 4.3, 11.45), 42), KS(2066, TW(7.9, 4.8, 9.0), TW(8.0, 5.2, 5), 50), KS(2080, TW(8.0, 5.0, 6.4), TW(9.6, 5.6, 2.0), 50), KS(2091, TW(6.2, 6.8, 4.2), TW(11, 8, 9), 50), KS(2102, TW(6.4, 7.6, 3.2), TW(8.0, 9.3, 12.0), 50)] },
];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const LG = (Dq, p) => Dq.logy ? [p[0], Math.log(Math.max(p[1], 0.5)), p[2]] : p, UL = (Dq, p) => Dq.logy ? [p[0], Math.exp(p[1]), p[2]] : p;
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => LG(Dq, k.pos)), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const P = UL(Dq, pos), dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos: P, look: add3(P, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camG = (Dq, f) => { const [a, b] = Dq.r, R = 12, sg = 4.6; let w = 0; const acc = { pos: [0, 0, 0], dir: [0, 0, 0], ld: 0, fov: 0, roll: 0 };
  for (let j = -R; j <= R; j++) { const g = f + j; if (g < a || g > b) continue; const k = Math.exp(-(j * j) / (2 * sg * sg)), c = camSmooth(Dq, g), p = LG(Dq, c.pos), d = sub(c.look, c.pos), l = Math.hypot(...d); w += k;
    for (let i = 0; i < 3; i++) { acc.pos[i] += p[i] * k; acc.dir[i] += d[i] / l * k; } acc.ld += Math.log(l) * k; acc.fov += c.fov * k; acc.roll += c.roll * k; }
  const P = UL(Dq, acc.pos.map((v) => v / w)); return { pos: P, look: add3(P, mul(norm(acc.dir), Math.exp(acc.ld / w))), fov: acc.fov / w, roll: acc.roll / w }; };
const camRaw = (f) => { const S = shotAt(f);
  if (S.id === 'paper') { const c = f <= 770 ? alignP(0, 44, fovA(f)) : f >= 790 ? alignP(1, 46, fovS(f)) : camSmooth(PSEQ, f); c.far = 300; c.near = 0.02; return c; }
  if (S.id === 'earth' && f >= 750) return { pos: CA_P.slice(), look: CA_L.slice(), fov: fovA(f), roll: 0, far: 5000, near: 0.05 };
  if (S.id === 'squeeze' && f <= 806) return { pos: CS_P.slice(), look: CS_L.slice(), fov: fovS(f), roll: 0, far: 5000, near: 0.03 };
  const Dq = seqOf(S.id), c = camG(Dq, f); const inner = ['iss', 'spine'].includes(S.sets[0]) || ['sleep', 'wake', 'stand', 'end'].includes(S.id) || (S.id === 'night' && f > 1530);
  const d = inner ? 0.006 : S.sets[0] === 'space' ? 0.05 : c.pos[1] > 60 ? 0.4 : 0.015; c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)];
  const bl = (P, L, fv, w) => { if (w <= 0) return; c.pos = c.pos.map((v, i) => lerp(v, P[i], w)); c.look = c.look.map((v, i) => lerp(v, L[i], w)); c.fov = lerp(c.fov, fv, w); c.roll *= 1 - w; };
  if (S.id === 'earth' && f >= 730) bl(CA_P, CA_L, 44, sm(f, 730, 750)); if (S.id === 'squeeze' && f < 824) bl(CS_P, CS_L, 38, 1 - sm(f, 806, 824));
  const sp = S.sets[0] === 'space'; c.far = sp ? 12000 : S.sets[0] === 'iss' ? 4000 : c.pos[1] > 100 ? 9000 : 5000; c.near = sp ? 0.2 : inner ? 0.03 : c.pos[1] > 60 ? 0.3 : 0.05; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = 0.015; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 40) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 30)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); if (['bones', 'secret', 'great', 'pain', 'sleep', 'wake', 'stand', 'end'].includes(S.id) || (S.id === 'hook' && f < 70) || (S.id === 'back' && f > 1370)) k = 3; if (S.id === 'stack' && f > 430) k = 2.5; return { focus, cinf: k, near: 1 }; };

// ---------- spine state ----------
const spineState = (f, id) => { const o = { k: 1, wob: 0, glow: 0, cnt: -1, foot: 0, arrows: { y: 0, a: 0 }, drops: null };
  if (id === 'stack' || id === 'foot') { o.cnt = lerp(0, 24.5, ramp(f, 343, 406)); o.cntA = 1 - 0.7 * sm(f, 420, 450); o.wob = sm(f, 414, 430) * (1 - sm(f, 518, 530)) * (1 + 1.4 * sm(f, 484, 492)); o.glow = 0.35 * sm(f, 414, 430) * (1 - sm(f, 470, 490)) + sm(f, 524, 548); o.foot = ramp(f, 532, 588); }
  if (id === 'squeeze') { const a = sm(f, 804, 814); o.arrows = { y: lerp(7, 0, sm(f, 804, 822)) - 0.35 * sm(f, 816, 828) + 0.1 * Math.sin(f * 0.5) * a, a, pulse: 1 }; o.k = lerp(1, 0.66, sm(f, 814, 836)); o.drops = f > 824 ? { mode: 'leak', k: sm(f, 824, 834) } : null; o.wob = 0.3 * sm(f, 814, 828); }
  if (id === 'inspace') { const up = sm(f, 878, 908); o.arrows = { y: -0.35 + 12 * up * up, a: 1 - sm(f, 890, 912) }; o.k = 0.66; if (f >= 918) o.drops = { mode: 'soak', k: sm(f, 918, 930) * (1 - sm(f, 970, 984)) };
    const pu = ramp(f, 958, 992); o.k = lerp(0.66, 1.18, M.back(pu, 1.6)); o.k = lerp(o.k, 1.32, sm(f, 994, 1036)); o.wob = 0.8 * sm(f, 958, 966) * (1 - sm(f, 990, 1000)); o.glow = 0.4 * sm(f, 960, 975) * (1 - sm(f, 1000, 1020)); }
  return o; };
const holoState = (f, id) => { if (!['sleep', 'wake', 'stand', 'end'].includes(id)) return {};
  if (id === 'sleep' || id === 'wake') { const a = sm(f, 1588, 1606) * (1 - (id === 'wake' ? sm(f, 1770, 1788) : 0)); const k = lerp(0.72, 1.12, M.back(ramp(f, 1650, 1700), 1.4));
    return { hsp: { a, p: [3.9, 4.68, -1.42], rx: -Math.PI / 2, k, wob: 0.5 * sm(f, 1650, 1660) * (1 - sm(f, 1690, 1700)) }, harrows: { a: (1 - sm(f, 1600, 1640)) * a, y: 0.9 * sm(f, 1600, 1640) }, hdrops: f > 1646 && f < 1706 ? { mode: 'soak', k: sm(f, 1646, 1656) * (1 - sm(f, 1694, 1706)) } : null }; }
  if (id === 'stand') { const a = sm(f, 1800, 1816), k = lerp(1.12, 0.86, sm(f, 1826, 1850) * 0.5 + sm(f, 1870, 1928) * 0.5);
    return { hsp: { a, p: [2.84, 3.15, -2.55], rx: 0, k, wob: 0.3 * sm(f, 1826, 1834) * (1 - sm(f, 1850, 1860)) }, harrows: { a: a * sm(f, 1814, 1826), y: lerp(1.0, 0, sm(f, 1814, 1832)) }, hdrops: f > 1832 ? { mode: 'leak', k: sm(f, 1832, 1846) } : null }; }
  return {}; };
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.1, 0.02, 0.05];
  // land
  W.bar = 1.91; if (id === 'hook') W.bar = lerp(1.91, 1.96, M.back(ramp(f, 56, 74), 1.8)); if (id === 'back') W.bar = lerp(1.96, 1.91, sm(f, 1380, 1418)); if (id === 'landing') W.bar = 1.96;
  if (id === 'hook') W.cloudsP = sm(f, 120, 140); if (id === 'landing') W.cloudsP = 1 - sm(f, 1262, 1276);
  if (id === 'landing') { const y = descY(f), u = sm(f, 1294, 1302); W.desc = f < 1303 ? { p: [lerp(-1.6, -1.6, u), y, lerp(-1.2, -1.2, u)], rx: 0.18 * u, ry: 0.6, rz: -0.1 * u, chute: 1 - 0.8 * sm(f, 1296, 1303) } : null; W.capOn = f >= 1303; }
  if (id === 'back') W.larrow = { a: sm(f, 1372, 1384) * (1 - sm(f, 1426, 1435)), p: [AST[0], 2.4 + 0.9 * (1 - sm(f, 1372, 1392)) - 0.12 * sm(f, 1392, 1400) + 0.05 * Math.sin(f * 0.5), AST[2]] };
  if (S.sets.includes('land')) { W.dust = 0.12; W.mote = 0.01; W.moteCol = '#fff4d8'; }
  // space
  if (id === 'reentry' || (id === 'pain' && false)) { const p = capsPath(f); W.caps = { p: sub(p, [0, 0, -8000]), g: sm(f, 1200, 1226), rx: 0.4, rz: -0.25 }; }
  // spine
  if (S.sets.includes('spine')) { W.spine = spineState(f, id); W.dust = 0.5; W.mote = 0.03; W.moteBox = 22; W.moteCol = id === 'inspace' && f > 866 ? '#bfe0ff' : '#ffd8c8'; W.fall = 0.01; }
  // town
  W.night = ['night', 'sleep'].includes(id) || (id === 'wake' && f < 1720); W.cstars = ['night', 'sleep'].includes(id) ? 0.9 : id === 'wake' ? 0.9 * (1 - sm(f, 1708, 1730)) : 0; W.lampOn = W.night; W.alarm = id === 'wake' && f > 1712 && f < 1764; W.doorOpen = 1;
  if (id === 'earth') { const k = (f0) => sm(f, f0, f0 + 10) * (1 - sm(f, 758, 768)); W.tarrows = [{ a: k(696), p: [P1[0], 2.6 - 0.15 * Math.abs(Math.sin(f * 0.25)), P1[2]] }, { a: k(718), p: [walkerAt(f)[0], 2.6 - 0.15 * Math.abs(Math.sin(f * 0.25 + 1)), walkerAt(f)[2]] }, { a: k(740), p: [P3[0], 2.3 - 0.15 * Math.abs(Math.sin(f * 0.25 + 2)), P3[2]] }]; }
  Object.assign(W, holoState(f, id));
  // 3D text
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  if (id === 'hook') { const k = sm(f, 62, 74) * (1 - sm(f, 112, 124)); T3.p5 = { k, p: [1.3, 2.75, 2.4], bill: true, pop: pk(k), ext: k }; }
  if (id === 'stack') { const k = sm(f, 404, 416) * (1 - sm(f, 440, 452)); T3.n33 = { k, p: SN(0.6, 17.6, 0.6), bill: true, pop: pk(k), ext: k }; }
  if (id === 'foot') { const k = sm(f, 560, 572); T3.foot = { k, p: SN(3.6, 5.6, 0.6), bill: true, pop: pk(k), ext: k }; }
  if (id === 'landing') { const k = sm(f, 1268, 1280) * (1 - sm(f, 1326, 1338)); T3.x4 = { k, p: [-9, Math.max(descY(f), 3) + 7 + 0.3 * Math.sin(f * 0.1), -6], bill: true, pop: pk(k), ext: k }; }
  if (id === 'back') { const k = sm(f, 1400, 1410) * (1 - sm(f, 1428, 1435)); T3.m5 = { k, p: [1.75, 2.35, 2.75], bill: true, pop: pk(k), ext: k }; }
  W.t3 = T3;
  return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.8, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const PS = 1.1; const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? PS }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const walkerAt = (f) => TW(lerp(-10.5, -5.2, ramp(f, 690, 768)), 0.16, 5.0);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 160) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  // landing site
  if (S.sets.includes('land')) { const there = id !== 'landing' || f > 1318; const ex = id === 'hook' ? (f > 60 ? 'grin' : 'smile') : id === 'back' ? (f > 1388 ? 'pained' : 'nervous') : 'smile';
    if (there && id !== 'twist') add(person(T, f, 'astro', 101, [AST[0], 0.02, AST[2]], { R: id === 'hook' && f > 64 && f < 120 ? 'thumb' : id === 'back' && f > 1394 ? 'temple' : 'hang', L: 'hang', expr: ex, facing: 0.15 }));
    if (id === 'twist') add(person(T, f, 'astro', 101, [AST[0], 0.02, AST[2]], { R: 'hang', expr: 'smile', facing: 0.15 }));
    add(person(T, f, 'medic', 102, [MED[0], 0.02, MED[2]], { R: 'reach', L: 'carry', prop: 'clip', expr: id === 'hook' && f > 62 ? 'shock' : 'neutral', facing: -0.35 }));
    for (const [who, seed, x, z, R_] of [['worker', 103, -3.6, 1.0, 'hip'], ['worker', 104, -0.6, -3.9, 'hang'], ['sci', 105, 5.4, 0.9, 'carry'], ['worker', 106, 9.5, -6, 'wave']]) add(person(T, f, who, seed, [x, 0.02, z], { R: R_, prop: R_ === 'carry' ? 'clip' : undefined, wv: q(f * 0.3, 1), expr: 'smile', facing: 0.2 }), 120); }
  // ISS interior
  if (S.sets.includes('iss')) { const fl = (ph) => 0.05 * Math.sin(f * 0.06 + ph), ex = id === 'great' ? (f > 1096 ? 'pained' : 'grin') : id === 'pain' ? 'pained' : id === 'secret' ? 'smile' : 'smile';
    const Rp = id === 'great' && f < 1096 ? 'thumb' : id === 'pain' ? 'hip' : id === 'bones' ? 'point' : 'wave', Lp = id === 'pain' ? 'temple' : 'hang';
    add(person(T, f, 'astro', 201, [AI[0], AI[1] + fl(0), AI[2]], { R: Rp, L: Lp, wv: q(f * 0.25, 1), expr: ex, facing: 0.1 }, { roll: 0.06 * Math.sin(f * 0.04), blob: false, shadow: false }));
    add(person(T, f, 'astro2', 202, [CREW[0], CREW[1] + fl(2), CREW[2]], { R: id === 'pain' ? 'hip' : 'type', expr: id === 'pain' ? 'pained' : 'neutral', facing: 0.4 }, { roll: -0.08 + 0.05 * Math.sin(f * 0.05), blob: false, shadow: false })); }
  // town (day)
  if (id === 'earth') { add(person(T, f, 'officeguy', 301, P1, { R: 'carry', prop: 'bag', expr: f > 698 && f < 760 ? 'pained' : 'neutral', facing: 0.2 }));
    const wp = walkerAt(f); add(person(T, f, 'girl', 302, wp, { R: 'hang', step: stepAt(f, 0.08), expr: f > 720 ? 'pained' : 'smile', facing: 0.7 }));
    add(person(T, f, 'dad', 303, P3, { R: 'hang', L: 'hang', sit: 1, expr: f > 742 ? 'pained' : 'smile', facing: 0.1 }));
    const r = RNG(77); for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, x0 = -40 + r() * 70, dir = r() < 0.5 ? 1 : -1, x = x0 + dir * (f - 600) * 0.045, z = side * 5.6 + (r() - 0.5) * 1.2; if (Math.abs(x - P1[0] - 8000) < 1.2 && side > 0) continue;
      add(person(T, f, ['mom', 'kidM', 'worker', 'nurse', 'trav', 'lady'][i % 6], 320 + i, TW(x, 0.16, z), { R: 'hang', step: stepAt(f, 0.08, i * 0.3), expr: 'smile', facing: 0.6 * dir }, { s: i % 6 === 1 ? 0.8 : PS }), 90); } }
  // bedroom
  if (['sleep', 'wake'].includes(id) || (id === 'stand' && f < 1806)) { const up = id === 'stand' ? sm(f, 1790, 1806) : 0, L0 = [BEDHEAD[0] - 0.03, 4.0, BEDHEAD[2] + 1.85], pos = [lerp(L0[0], STANDP[0], up), lerp(L0[1], STANDP[1], up) + 0.5 * Math.sin(Math.PI * up), lerp(L0[2], STANDP[2], up)];
    const ex = id === 'sleep' ? 'snore' : id === 'wake' ? (f > 1716 ? 'shock' : 'snore') : 'grin'; const C = camAt(f), yw = (-Math.PI / 2 - Math.atan2(C.pos[0] - pos[0], C.pos[2] - pos[2])) * (1 - up), bl = q(1 - sm(f, 1788, 1798), 1);
    const P_ = person(T, f, 'pjsY', 401, pos, { R: 'hang', L: 'hang', expr: ex, facing: 0 }, { roll: Math.PI / 2 * (1 - up), yaw: yw, blob: up > 0.5, shadow: up > 0.5 }); const d0 = P_.draw; add({ ...P_, key: P_.key + 'bl' + bl, draw: (p) => { d0(p); T.fxBlanket(p, bl); } }); }
  if (id === 'stand' && f >= 1806) add(person(T, f, 'pjsY', 401, STANDP, { R: f > 1868 ? 'temple' : 'up', L: 'hang', expr: f > 1868 ? 'nervous' : 'grin', facing: 0.2 }));
  if (id === 'end') { const k = sm(f, 1940, 1960); add(person(T, f, 'pjsY', 401, [lerp(STANDP[0], DOORP[0], k), DOORP[1], lerp(STANDP[2], DOORP[2], k)], { R: f > 1972 ? 'up' : 'hang', L: 'hang', step: f < 1960 ? stepAt(f, 0.09) : 0, expr: 'grin', facing: -0.2 })); }
  return out; };

// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const hud = (C, sx, sy, d, s) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const th = Math.tan(C.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return C.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const UID = (C) => Math.max(3, (C.near || 0.05) * 2.5);
const OV = (key, draw, C, sx, sy, s, extra = {}) => { const d = UID(C), k = d / 3; return FX(key, draw, hud(C, sx, sy, d, s * k), s * k, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra }); };
const proj = (C, p) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const v = sub(p, C.pos), d = dot(v, fw); if (d < 0.2) return null;
  const th = Math.tan(C.fov * Math.PI / 360); return [dot(v, rt) / (d * th * 0.5625), dot(v, up) / (d * th)]; };
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], card: [0.33, 0.33, 0.47], pc: [0.27, 0.27, 0.42], ring: [0.27, 0.27, 0.45] };
const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 12 } = o; let { sx = 0, sy = 0 } = o;
    if (o.at) { const pr = proj(C, o.at); if (!pr) return; [sx, sy] = pr; sy += o.dy || 0; }
    const th = 3 * Math.tan(C.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, C, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const big = (key, text, f0, f1, sy, s, col = '#ffd84a', sb = '', o = {}) => UI(key, (p) => T.fxBig(p, text, col, 210, '#241726', sb), f0, f1, { kind: 'big', sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 10, ...o });
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sb = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sb), f0, f1, { kind: 'plain', sy, s, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const pin = (key, text, f0, f1, pos, col = '#e8402a', sb = '', o = {}) => UI(key, (p) => T.fxMapPin(p, text, col, sb), f0, f1, { kind: 'pin', at: pos, s: 0.42, ...o });
  const days = (key, n, lab, col, sb, f0, f1, sy, o = {}) => UI(key + n, (p) => T.fxDays(p, n, lab, col, sb), f0, f1, { kind: 'counter', sy, s: 0.5, ...o });
  const say = (key, text, pos, f0, f1, s = 0.3, o = {}) => UI(key, (p) => T.fxSay(p, text), f0, f1, { kind: 'say', at: pos, s, inF: 4, outF: 6, ...o });
  // hook
  if (id === 'hook') { plain('bk', 'BACK FROM SPACE...', 4, 60, 0.74, 0.52, '#ffffff', '', { size: 110, outF: 6 }); label('ta', 'TALLER!', 76, 132, 0, 0.72, 0.56, '#7fe08a', '#16301c', 'UP TO 5 CM', { outF: 8 }); }
  // orbit
  if (id === 'orbit') { UI('g' + q(sm(f, 186, 214), 2), (p) => T.fxGauge(p, 0.18 + 0.6 * sm(f, 186, 214), 'HEIGHT', '+' + Math.round(3 * sm(f, 186, 214)) + '%', '#7fe08a'), 182, 235, { kind: 'counter', sy: 0.55, s: 0.48, outF: 6 });
    const n = Math.max(1, Math.min(6, Math.ceil(6 * ramp(f, 200, 222)))); if (f > 198) UI('mo' + n, (p) => T.fxMonths(p, n), 198, 235, { kind: 'counter', sy: -0.5, s: 0.48, outF: 6 }); }
  // bones
  if (id === 'bones') { plain('bn', "BUT THE BONES?", 238, 289, 0.76, 0.5, '#ffd84a', '', { size: 110 }); if (f > 254) stamp('b0', '+0 MM', 256, 289, 0, -0.45, '#e2363b', { outF: 4 }); }
  // secret: x-ray spine on the astronaut's chest
  if (id === 'secret' || (id === 'bones' && f > 280)) { const a = sm(f, 284, 300); push(FX('xr' + q(f % 30, 0), (p) => T.fxSpineX(p, a, t), [AI[0] + 0.32, AI[1] + 0.05 * Math.sin(f * 0.06) + 0.72, AI[2] + 0.06], 0.34, { face: 'cam', alpha: a, order: 7 })); hand('sc', 'the secret? your back', 294, 329, 0.74, 0.55); }
  if (id === 'great' && f < 1070) { const a = 1 - sm(f, 1048, 1066); push(FX('xr2' + q(f % 30, 0), (p) => T.fxSpineX(p, a, t), [AI[0] + 0.32, AI[1] + 0.05 * Math.sin(f * 0.06) + 0.72, AI[2] + 0.06], 0.34, { face: 'cam', alpha: a, order: 7 })); }
  // spine
  if (id === 'stack') { const n = Math.max(1, Math.min(33, Math.round(33 * ramp(f, 343, 406)))); if (f < 414) days('cn', String(n), 'BONES', '#ffd84a', 'IN YOUR SPINE', 343, 414, 0.6, { inF: 4, outF: 5 });
    if (f > 416) pin('dsc', 'DISC', 418, 482, SN(0.9, 8.1, 0.4), '#2f9ae0', 'SOFT + SQUISHY', { s: 0.42 }); if (f > 484) hand('wb', 'like little water balloons!', 486, 523, 0.72, 0.6); }
  if (id === 'foot') { plain('ft', 'DISCS = ~25% OF YOUR SPINE', 528, 600, 0.76, 0.5, '#7fe0ff', '', { size: 96, outF: 8 }); }
  if (id === 'earth') { plain('oe', 'DOWN HERE ON EARTH...', 618, 690, 0.76, 0.52, '#ffffff', '', { size: 104, outF: 6 }); label('gv', 'GRAVITY: 24/7', 646, 694, 0, -0.62, 0.5, '#ffc93a', '#3a2408', 'NEVER TAKES A DAY OFF', { outF: 6 });
    pin('st', 'STAND', 698, 721, add3(P1, [0, 2.0, 0]), '#ffc93a', '', { s: 0.36, outF: 6 }); pin('wk', 'WALK', 722, 743, add3(walkerAt(f), [0, 2.0, 0]), '#ffc93a', '', { s: 0.36, outF: 6 }); pin('si', 'SIT', 744, 758, add3(P3, [0.62, 0.95, 0.1]), '#ffc93a', '', { s: 0.3, outF: 6 }); }
  if (id === 'earth' && f < 640) { const a = 1 - sm(f, 606, 630); push(FX('xr4' + q(f % 30, 0), (p) => T.fxSpineX(p, a, t), [P1[0], P1[1] + 0.95, P1[2] - 0.08], 0.34, { face: 'cam', alpha: a, order: 7 })); }
  if (id === 'squeeze') { if (f > 812) stamp('sq', 'SQUEEZED', 814, 840, 0, 0.62, '#ff8a3a', { outF: 6 }); if (f > 824) plain('lk', 'WATER LEAKS OUT', 826, 851, -0.7, 0.5, '#7fe0ff', '', { size: 104, outF: 6 }); }
  if (id === 'inspace') { plain('is', 'IN SPACE...', 856, 912, 0.76, 0.52, '#bfe0ff', '', { size: 110, outF: 6 }); label('sk', 'SOAK', 920, 958, 0, -0.62, 0.5, '#5ac8ff', '#08283a', 'DISCS FILL WITH WATER', { outF: 5 }); say('pf', 'PUFF!', SN(0.6, 9.0, 0.6), 962, 992, 0.32);
    UI('g2' + q(sm(f, 998, 1032), 2), (p) => T.fxGauge(p, 0.18 + 0.6 * sm(f, 998, 1032), 'HEIGHT', '+' + Math.round(3 * sm(f, 998, 1032)) + '%', '#7fe08a'), 996, 1047, { kind: 'counter', sy: -0.58, s: 0.48, outF: 6 }); }
  // great / pain
  if (id === 'great') { say('sw', 'SWEET!', add3(AI, [0.2, 2.0, 0]), 1058, 1094, 0.3); if (f > 1094) stamp('nq', 'NOT QUITE', 1096, 1123, 0, -0.5, '#e2363b', { outF: 4 }); }
  if (id === 'pain') { const n = Math.min(6, Math.floor(ramp(f, 1134, 1170) * 6.99)); UI('pp' + n, (p) => T.fxPeople(p, n, 10, 'GET BACK PAIN IN SPACE', 'MORE THAN HALF'), 1128, 1196, { kind: 'card', sy: -0.38, s: 0.5, outF: 6 });
    for (let i = 0; i < 2; i++) { const u = ((f - 1126 + i * 12) % 24) / 24; if (f > 1126) push(FX('pr' + i + q(u, 1), (p) => T.fxPing(p, u, '255,90,70'), [AI[0] + 0.3, AI[1] + 0.62 + 0.05 * Math.sin(f * 0.06), AI[2] + 0.05], 0.3, { face: 'cam', order: 7 })); } }
  // reentry / landing
  if (id === 'reentry') plain('al', 'AND AFTER THEY LAND...', 1206, 1249, 0.76, 0.52, '#ffd8a0', '', { size: 104, outF: 4 });
  if (id === 'landing' && f > 1286) UI('sl' + q(sm(f, 1290, 1312), 1), (p) => T.fxSlip(p, sm(f, 1290, 1312), t), 1286, 1339, { kind: 'card', sy: -0.4, s: 0.5, outF: 6 });
  if (id === 'landing' && f > 1300) { const u = ramp(f, 1300, 1318); push(FX('dp' + q(u, 1), (p) => T.fxDust(p, u, '#d8c8a0'), [-1.6, 0.1, -0.2], 1.8, { face: 'cam', alpha: 1 - u })); }
  // back
  if (id === 'back') { plain('eh', 'THE EXTRA HEIGHT?', 1342, 1372, 0.76, 0.52, '#ffffff', '', { size: 104, outF: 4 }); if (f > 1372) label('gt', 'GRAVITY TAKES IT BACK', 1374, 1435, 0, 0.72, 0.56, '#ffc93a', '#3a2408', '', { outF: 4 }); }
  if (id === 'twist') big('tw', "HERE'S THE TWIST", 1438, 1478, 0.62, 0.66, '#ffd84a', '', { outF: 6 });
  if (id === 'night') { plain('nm', 'A TINY SPACE MISSION', 1500, 1556, 0.76, 0.52, '#bfe0ff', 'EVERY SINGLE NIGHT', { size: 100, outF: 6 }); }
  // bedroom
  if (id === 'sleep' || (id === 'wake' && f < 1716)) { push(FX('zz' + q((f % 45) / 45, 2), (p) => T.fxZ(p, (f % 45) / 45), add3(BEDHEAD, [-0.15, 0.78, -0.3]), 0.36, { face: 'cam' })); }
  if (id === 'sleep') { if (f > 1596) label('ns', 'NO SQUEEZE', 1598, 1646, 0, 0.72, 0.52, '#7fe0ff', '#08283a', 'GRAVITY IS SIDEWAYS', { outF: 5 }); if (f > 1648) hand('dr', 'discs drink the water back in', 1650, 1707, 0.72, 0.58); }
  if (id === 'wake') { say('bp', 'BEEP BEEP!', HM(4.48, 4.2, -3.75), 1714, 1764, 0.26); UI('h1' + q(sm(f, 1722, 1740), 2), (p) => T.fxHeight(p, '+1 CM', 1, '#7fe08a', 'WHEN YOU WAKE UP'), 1720, 1789, { kind: 'pc', sy: -0.45, s: 0.46, outF: 6 }); }
  if (id === 'stand') { if (f > 1814) stamp('sq2', 'SQUEEZE AGAIN', 1816, 1862, 0, 0.66, '#ff8a3a', { outF: 6 }); const hh = 7, mm = Math.round(60 * sm(f, 1872, 1926)); if (f > 1866) UI('ck' + mm, (p) => T.fxClock(p, mm >= 60 ? 8 : hh, mm % 60), 1866, 1939, { kind: 'ring', sx: -0.5, sy: -0.5, s: 0.34, outF: 6 });
    if (f > 1890) UI('h2', (p) => T.fxHeight(p, '−0.5 CM', 1, '#ff6a5a', 'IN THE FIRST HOUR'), 1892, 1939, { kind: 'pc', sx: 0.42, sy: -0.48, s: 0.4, outF: 6 }); }
  if (id === 'end') { if (f > 1976) { const k = sm(f, 1978, 1990); push(FX('mk' + q(k, 1), (p) => T.fxGlow(p, k, '127,224,138'), HM(-0.98, 3.0 + 1.55, -1.5), 0.25, { face: 'cam', alpha: k })); stamp('tl', 'TALLEST!', 1990, 2046, 0.25, -0.3, '#2fae4a', { outF: 6 }); }
    if (f > 2000) hand('am', 'measure the moment you wake up', 2004, 2050, -0.66, 0.6);
    if (f > 2056) { const aw = f > 2086 ? 1 : 0; push(FX('gv' + aw + q((f % 45) / 45, 2), (p) => T.fxGrav(p, aw ? 1 : 0, (f % 45) / 45), HM(2.0, 9.3, -1.0), 1.6 * (1 + 0.15 * M.back(ramp(f, 2086, 2094), 2) * aw), { face: 'cam', alpha: sm(f, 2056, 2068) })); } }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
