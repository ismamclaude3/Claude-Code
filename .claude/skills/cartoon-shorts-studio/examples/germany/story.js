// "Why University in Germany Is (Almost) Free" (56.37 s, 1691 frames @ 30 fps, voice sped 1.25x)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 1691;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const D = (x, y, z) => [x + 20000, y, z];
// map projection (must match w_de.js)
const MK = 0.26, MX = (lo) => (lo - 10.3) * 0.63 * MK, MZ = (la) => -(la - 51.1) * MK;
const MP = (lo, la, y = 0.04) => D(MX(lo), y, MZ(la));
// key places (town)
const LENA0 = [1.5, 0, -12.0], LENA1 = [3.8, 0.02, 17.0], LENAF = [19.7, 3.06, 36.0], JAR = [-14, 0, 6];
const AER = { pos: [10, 118, 62], look: [0, 0, 2] };
const INSET = [MX(9.93) + 20000, 0.065, MZ(51.53)], INSET_H = 0.32;
const PHOTO = [-2.505 + 20000, 0.012, 0.37285], PHOTO_H = 0.7217;
const alignOn = (c, H, F0, fov) => { const d = (H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [c[0], c[1] + d, c[2] + d * 0.002], look: [c[0], c[1], c[2]], fov, roll: 0 }; };
const alignI = (F0, fov) => alignOn(INSET, INSET_H, F0, fov), alignN = (F0, fov) => alignOn(PHOTO, PHOTO_H, F0, fov);
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));

export const SHOTS = [
  { id: 'hook', a: 0, b: 112, light: 'day', sets: ['town'] },
  { id: 'uni', a: 113, b: 195, light: 'day', sets: ['town'] },
  { id: 'fee', a: 196, b: 392, light: 'day', sets: ['town'] },
  { id: 'news', a: 393, b: 568, light: 'desk', sets: ['desk'] },
  { id: 'protest', a: 569, b: 694, light: 'y06', sets: ['town'] },
  { id: 'map2', a: 695, b: 948, light: 'desk', sets: ['desk'] },
  { id: 'taxes', a: 949, b: 1150, light: 'noon', sets: ['town'] },
  { id: 'intl', a: 1151, b: 1270, light: 'noon', sets: ['town'] },
  { id: 'map3', a: 1271, b: 1496, light: 'desk', sets: ['desk'] },
  { id: 'night', a: 1497, b: 1690, light: 'eve', sets: ['town'] },
];
// exact-aligned "world <-> paper" dissolves: [start, end, boundary]
const DISS0 = [[384, 402, 393], [560, 578, 569], [686, 704, 695], [940, 958, 949], [1262, 1280, 1271], [1488, 1506, 1497]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights ----------
const DAY = { az: 125, el: 34, sky: '#a8c8ee', ground: '#7a7a5a', hemi: 1.0, hemiK: 0.2, env: 0.5, sun: '#fff0d8', sunI: 3.8, fog: '#c8d8ec', fogNear: 160, fogFar: 2600, skyTop: '#2f6ad0', skyHor: '#c4dcf2', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.12, gain: '#fffaf0', vig: 0.22, shadowExt: 30, bloom: 0.24, bloomT: 1.02, rim: 0.26, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0, cloudsOn: true, cloudTint: '#ffffff' };
const NOON = { ...DAY, az: 170, el: 52, sunI: 4.0, sat: 1.14 };
const Y06 = { ...DAY, az: 210, el: 58, sun: '#e8ecf0', sunI: 1.7, sky: '#c8d0d8', ground: '#6a6a62', hemiK: 0.42, env: 0.55, fog: '#b8c0c8', fogNear: 120, fogFar: 1600, skyTop: '#8a98a8', skyHor: '#c8ccd0', sunDisc: '#000000', sunSize: 0, sat: 0.9, gain: '#f2f4f6', vig: 0.3, bloom: 0.16, rim: 0.12, cloudTint: '#b8bcc4' };
const EVE = { ...DAY, az: 295, el: 9, sun: '#ffa060', sunI: 3.0, sky: '#f0b8a8', ground: '#5a4a58', hemi: 1.0, hemiK: 0.36, fog: '#c890a0', fogNear: 150, fogFar: 2200, skyTop: '#2a2a6a', skyHor: '#ffa878', sunDisc: '#ffd8a0', sunSize: 0.008, gain: '#fff0e8', sat: 1.1, rim: 0.5, rimCol: '#ffa070', bloom: 0.4, bloomT: 0.88, cloudTint: '#ffb0a0',
  points: [{ p: [19.0, 5.1, 35.0], c: '#ffc888', i: 2.6, r: 8, decay: 1.4 }, { p: [20.0, 5.5, 41.6], c: '#ffd890', i: 1.4, r: 7 }, { p: [19.0, 4.8, 31.6], c: '#8aa0e0', i: 0.8, r: 5 }] };
const FLAT = { ...EVE, el: 4, sunI: 1.0, hemi: 0.6, hemiK: 0.3, env: 0.35, ao: 0.6, shadowExt: 8, vig: 0.34, fogNear: 300, fogFar: 3000, bloom: 0.42, bloomT: 0.85 };
const DESKL = { az: 120, el: 40, sky: '#fff2e0', ground: '#8a6a4a', hemi: 1.0, hemiK: 0.5, env: 0.45, sun: '#ffeed8', sunI: 2.2, fog: '#e8dcc4', fogNear: 40, fogFar: 140, skyTop: '#e8dcc4', skyHor: '#e8dcc4', sunDisc: '#000000', sunSize: 0,
  sat: 1.1, gain: '#fff8ee', vig: 0.3, shadowExt: 4, bloom: 0.22, bloomT: 1.0, rim: 0.2, rimCol: '#fff0d8', ao: 0.45, expo: 1.0, ink: 0, cloudsOn: false, points: [{ p: D(2.78, 1.25, -0.95), c: '#ffd8a0', i: 1.4, r: 6 }] };
export const LIGHTS = { day: DAY, noon: NOON, y06: Y06, eve: EVE, flat: FLAT, desk: DESKL };
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; }
  if (A.points || B.points) { L.points = [...(A.points || []).map((x) => ({ ...x, i: x.i * (1 - k) })), ...(B.points || []).map((y) => ({ ...y, i: y.i * k }))].slice(0, 6); } return L; };
const lightFor = (S, f) => { let L = { ...LIGHTS[S.light] };
  if (S.id === 'night') L = mixL(EVE, FLAT, sm(f, 1546, 1566));
  const C = camAt(f); L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, S.sets.includes('desk') ? 1.2 : 6, 60); if (S.sets.includes('town') && C.pos[1] > 40) L.shadowExt = 80; return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KA = (f, c) => KS(f, c.pos, c.look, c.fov);
const CA1 = { pos: [1.6, 1.75, 14.4], look: [3.8, 1.55, 17.0], fov: 40 };
const SEQ = {
  town1: { logy: true, k: [KS(0, [46, 64, 84], [0, 2, -6], 52), KS(40, [20, 22, 36], [1, 3, -10], 50), KS(72, [6, 4.2, 4], [1.5, 1.7, -12], 42), KS(112, [3.4, 1.9, -6.0], [1.5, 1.65, -12], 36), KS(150, [-1.5, 2.6, -5], [0, 9, -16], 48),
    KS(195, [-6, 6, 0], [0, 14, -14], 52), KS(238, [2, 7, 8], [5, 1.5, 17], 50), KS(282, [1.0, 2.0, 12.8], [3.8, 1.5, 17.0], 44), KS(330, [0.6, 1.7, 14.0], [6, 2.0, 19.5], 46), KS(372, CA1.pos, CA1.look, 40), KS(384, CA1.pos, CA1.look, 40)] },
  news: { logy: false, k: [KA(402, alignN(40, 30)), KS(426, D(-2.5, 1.6, 1.65), D(-2.58, 0, 0.12), 44), KS(450, D(-1.5, 1.95, 2.0), D(-1.3, 0, 0.0), 46), KS(474, D(-0.05, 1.75, 1.55), D(0, 0, -0.08), 46), KS(522, D(0.12, 1.6, 1.25), D(0, 0, -0.12), 46), KA(560, alignI(44, 44))] },
  protest: { logy: true, k: [KA(578, { ...AER, fov: 30 }), KS(608, [3, 24, 30], [0, 2, 4], 46), KS(636, [4, 3.0, 17], [-2, 1.8, 2], 44), KS(658, [-8.6, 2.5, 9.2], [-11, 2.6, 13.9], 42), KS(668, [-8.9, 2.6, 9.6], [-11, 2.6, 13.9], 42), KS(678, [-4, 40, 13], [0, 0, 4], 40), KA(686, { ...AER, fov: 30 })] },
  map2: { logy: false, k: [KA(704, alignI(44, 50)), KS(728, D(0.05, 1.7, 1.2), D(0, 0, -0.08), 46), KS(800, D(0.0, 1.6, 1.05), D(0, 0, -0.05), 44), KS(852, D(-0.1, 1.15, 0.38), D(-0.18, 0, -0.39), 44), KS(880, D(-0.12, 1.05, 0.3), D(-0.18, 0, -0.39), 42), KS(912, D(0.05, 1.7, 1.2), D(0, 0, -0.08), 48), KA(940, alignI(44, 50))] },
  town2: { logy: true, k: [KA(958, { ...AER, fov: 30 }), KS(986, [-2, 14, 26], [-12, 2.5, 4], 48), KS(1012, [-4, 7.5, 12], [-14, 3, 5], 46), KS(1046, [-20, 9.0, 14], [-26, 1, 24], 46), KS(1068, [-30, 8.5, 15.5], [-42, 5, 32], 48), KS(1081, [-15, 12, 14], [-6, 4, -6], 48), KS(1094, [-8, 3, -2], [0, 3, -13], 46),
    KS(1120, [-3, 2.2, -5.5], [0, 4.5, -13], 48), KS(1148, [-1, 3.4, 2.5], [0, 12.5, -11.5], 52), KS(1176, [3, 2.6, 8], [11.5, 1.6, 17.5], 46), KS(1214, [4.5, 2.0, 9.5], [12.6, 1.6, 15.8], 42), KS(1232, [8.4, 1.75, 11.0], [12.4, 1.6, 14.9], 34), KS(1242, [8.5, 1.8, 11.1], [12.4, 1.65, 14.9], 32), KS(1252, [9, 38, 13], [2, 0, 4], 36), KA(1262, { ...AER, fov: 30 })] },
  map3: { logy: false, k: [KA(1280, alignI(44, 50)), KS(1304, D(-0.12, 1.45, 1.55), D(-0.15, 0, 0.45), 44), KS(1384, D(-0.1, 1.4, 1.5), D(-0.15, 0, 0.45), 42), KS(1414, D(0.18, 1.3, 1.6), D(0.2, 0, 0.6), 42), KS(1462, D(0.16, 1.35, 1.62), D(0.2, 0, 0.6), 42), KA(1488, alignI(44, 50))] },
  night: { logy: true, k: [KA(1506, { ...AER, fov: 30 }), KS(1532, [14, 30, 8], [19, 5, 30.6], 46), KS(1550, [18.8, 6.2, 23.5], [19.0, 4.8, 31], 44), KS(1564, [19.0, 4.82, 29.6], [19.1, 4.5, 34], 46), KS(1582, [19.1, 4.85, 32.0], [19.4, 4.0, 35.6], 44),
    KS(1640, [18.7, 4.7, 32.4], [19.4, 4.0, 35.6], 42), KS(1668, [18.9, 4.65, 32.8], [19.5, 4.15, 35.8], 40), KS(1690, [19.0, 4.6, 33.3], [19.55, 4.25, 35.9], 34)] },
};
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const LG = (Dq, p) => Dq.logy ? [p[0], Math.log(Math.max(p[1], 0.5)), p[2]] : p, UL = (Dq, p) => Dq.logy ? [p[0], Math.exp(p[1]), p[2]] : p;
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => LG(Dq, k.pos)), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const P = UL(Dq, pos), dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos: P, look: add3(P, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camRaw = (f) => { const S = shotAt(f), id = S.id; let c;
  if (id === 'hook' || id === 'uni' || id === 'fee') c = f >= 384 ? { pos: CA1.pos.slice(), look: CA1.look.slice(), fov: fovZ(f, 384, 402, 40, 30), roll: 0 } : camSmooth(SEQ.town1, f);
  else if (id === 'news') c = f <= 402 ? alignN(40, fovZ(f, 384, 402, 40, 30)) : f >= 560 ? alignI(44, fovZ(f, 560, 578, 44, 30)) : camSmooth(SEQ.news, f);
  else if (id === 'protest') c = f <= 578 ? { ...AER, fov: fovZ(f, 560, 578, 44, 30), roll: 0 } : f >= 686 ? { ...AER, fov: fovZ(f, 686, 704, 30, 50), roll: 0 } : camSmooth(SEQ.protest, f);
  else if (id === 'map2') c = f <= 704 ? alignI(44, fovZ(f, 686, 704, 30, 50)) : f >= 940 ? alignI(44, fovZ(f, 940, 958, 50, 30)) : camSmooth(SEQ.map2, f);
  else if (id === 'taxes' || id === 'intl') c = f <= 958 ? { ...AER, fov: fovZ(f, 940, 958, 50, 30), roll: 0 } : f >= 1262 ? { ...AER, fov: fovZ(f, 1262, 1280, 30, 50), roll: 0 } : camSmooth(SEQ.town2, f);
  else if (id === 'map3') c = f <= 1280 ? alignI(44, fovZ(f, 1262, 1280, 30, 50)) : f >= 1488 ? alignI(44, fovZ(f, 1488, 1506, 50, 30)) : camSmooth(SEQ.map3, f);
  else c = f <= 1506 ? { ...AER, fov: fovZ(f, 1488, 1506, 50, 30), roll: 0 } : camSmooth(SEQ.night, f);
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 };
  const desk = S.sets.includes('desk'), inner = id === 'night' && f > 1556; c.near = desk ? 0.01 : inner ? 0.03 : c.pos[1] > 60 ? 0.3 : 0.06; c.far = desk ? 80 : 4000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = 0.009; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 40) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 30)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if ((S.id === 'hook' && f > 80) || (S.id === 'fee' && f > 270) || (S.id === 'intl' && f > 1200) || (S.id === 'night' && f > 1570)) k = 2.6; if (S.sets.includes('desk')) k = 1.8; } return { focus, cinf: k, near: 1 }; };

// ---------- map state ----------
const FEE = ['NW', 'NI', 'BY', 'BW', 'HH', 'HE', 'SL'], RED = { NW: 474, NI: 482, BY: 490, BW: 498, HH: 506, HE: 514, SL: 522 }, GRN = { HE: 748, SL: 778, NW: 787, HH: 796, BW: 805, BY: 814, NI: 905 };
const CREAM = '#fbf4e2', REDC = '#e2483e', GRNC = '#5cc860', ORNG = '#f0962a';
const mapState = (f, id) => { const st = {}, stacks = {};
  if (id === 'map3') { for (const k of Object.keys(RED).concat(['SH', 'MV', 'HB', 'BE', 'BB', 'ST', 'SN', 'TH', 'RP'])) st[k] = { col: hexMix(GRNC, CREAM, 0.35) }; const b = sm(f, 1292, 1302); st.BW = { col: hexMix(hexMix(GRNC, CREAM, 0.35), ORNG, b), lift: 0.6 * M.back(ramp(f, 1292, 1304), 2) * (1 - 0.4 * sm(f, 1400, 1420)), glow: b * (0.6 + 0.4 * Math.sin(f * 0.3)) * (1 - 0.6 * sm(f, 1400, 1420)) };
    stacks.BW2 = sm(f, 1300, 1318); stacks.MUC = sm(f, 1412, 1430); if (f > 1404) st.BY = { col: hexMix(st.BY.col, ORNG, 0.35 * sm(f, 1406, 1416)), glow: 0.3 * sm(f, 1406, 1416) }; return { st, stacks }; }
  for (const k of FEE) { const r = RED[k], g = GRN[k], kr = sm(f, r, r + 6), kg = f >= g ? sm(f, g, g + 6) : 0; let col = hexMix(CREAM, REDC, kr); col = hexMix(col, GRNC, kg); const pop = (a) => Math.sin(Math.PI * clamp((f - a) / 10)) * 0.8;
    st[k] = { col, lift: (f > r && f < r + 10 ? pop(r) : 0) + (f > g && f < g + 10 ? pop(g) : 0) + (k === 'NI' && f > 852 && f < 905 ? 0.25 * (0.5 + 0.5 * Math.sin(f * 0.4)) : 0), glow: (f > g - 2 && f < g + 14 ? 1 - Math.abs(f - g - 4) / 10 : 0) + (k === 'HE' && f > 706 && f < 748 ? 0.5 + 0.5 * Math.sin(f * 0.5) : 0) };
    stacks[k] = sm(f, r + 2, r + 12) * (1 - sm(f, g - 2, g + 6)); }
  if (f > 905) for (const k of Object.keys(DE_ALL)) { const w = 0.5 * Math.max(0, 1 - Math.abs(f - 916) / 14); st[k] = st[k] || { col: CREAM }; st[k].col = FEE.includes(k) ? st[k].col : hexMix(CREAM, hexMix(GRNC, CREAM, 0.35), sm(f, 905, 918)); st[k].glow = (st[k].glow || 0) + w; }
  return { st, stacks }; };
const DE_ALL = { SH: 1, HH: 1, MV: 1, NI: 1, HB: 1, BE: 1, BB: 1, ST: 1, SN: 1, TH: 1, HE: 1, NW: 1, RP: 1, SL: 1, BW: 1, BY: 1 };
// ---------- coin streams (taxes) ----------
const JTOP = [JAR[0], 4.2, JAR[2]];
const arc = (a, b, h) => [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + h, (a[2] + b[2]) / 2];
const SRC = [[-26, 10, -6], [-31, 9, 8], [26, 9, -4], [31, 9, 8], [-20, 9, 30], [10, 9, 32]];
const coinsAt = (f) => { const out = []; SRC.forEach((p, i) => { const k = ramp(f, 986 + i * 4, 1034 + i * 4); if (k > 0 && k < 1) out.push({ p0: p, p1: arc(p, JTOP, 6), p2: JTOP, k, n: 22, spread: 1.4, s: 1.7 }); });
  for (const [a, b, to, n] of [[1040, 1072, [-22, 0.3, 24.2], 30], [1056, 1088, [-42, 3, 32.2], 30], [1070, 1100, [0, 4.5, -13.2], 30]]) { const k = ramp(f, a, b); if (k > 0 && k < 1) out.push({ p0: JTOP, p1: arc(JTOP, to, 7), p2: to, k, n, spread: 1.3, s: 1.7 }); } return out; };
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.06; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.1, 0.02, 0.05];
  W.night = id === 'night' ? 1 : 0;
  if (id === 'fee' || id === 'hook' || id === 'uni') W.tram = f >= 290 ? lerp(-90, 9, M.easeOut(ramp(f, 290, 350))) : null;
  if (id === 'intl' || (id === 'taxes' && f > 1120)) W.tram = f >= 1138 ? lerp(-90, 9, M.easeOut(ramp(f, 1138, 1182))) : null;
  if (id === 'night') W.tram = null;
  W.posters = id === 'protest';
  if (id === 'taxes') { W.jar = { a: M.back(ramp(f, 962, 980), 1.6), fill: 0.9 * sm(f, 992, 1044) - 0.25 * sm(f, 1044, 1100) }; W.coins = coinsAt(f); W.pave = { k: sm(f, 1048, 1082) }; W.hglow = sm(f, 1066, 1076) * (1 - sm(f, 1098, 1110)) * (0.7 + 0.3 * Math.sin(f * 0.5)); }
  if (id === 'intl') { W.jar = { a: 1, fill: 0.65 }; W.pave = { k: 1 }; }
  if (id === 'night') W.flat = { lights: true, letter: M.back(ramp(f, 1594, 1604), 1.8), bag: M.back(ramp(f, 1612, 1622), 1.8), book: f >= 1630 ? 1 : 0, bookY: f >= 1630 ? Math.max(0, 0.7 * (1 - ramp(f, 1630, 1637) ** 2)) + (f > 1637 && f < 1643 ? 0.04 * Math.sin(Math.PI * (f - 1637) / 6) : 0) : 0 };
  if (S.sets.includes('desk')) W.map = mapState(f, id);
  if (S.sets.includes('town')) { W.dust = id === 'protest' ? 0.02 : 0.1; W.moteCol = '#fff4d8'; }
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  if (id === 'uni') { const k = sm(f, 122, 136); T3.zero = { k, p: [0, 18.2, -11.6], pop: pk(k), ext: k }; }
  if (id === 'taxes' && f > 1100) { const k = sm(f, 1106, 1120); T3.strong = { k, p: [0, 17.8, -10.8], pop: pk(k), ext: k }; }
  if (id === 'map2' && f > 838 && f < 912) { const k = sm(f, 840, 852) * (1 - sm(f, 900, 910)); T3.y2014 = { k, p: D(-0.18, 0.14, -0.34), rx: -0.7, pop: pk(k), ext: k }; }
  if (id === 'map2' && f > 904 && f < 936) { const k = sm(f, 906, 918) * (1 - sm(f, 922, 934)); T3.free = { k, p: D(0.0, 0.2, 0.05), rx: -0.75, pop: pk(k), ext: k }; }
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.8, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const PS = 1.1; const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? PS }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const SIGNS = ['BILDUNG|FÜR ALLE', 'KEINE|GEBÜHREN!', '500 €?|NEIN!', 'NO FEES!', 'STUDIEREN|DARF NICHT|KOSTEN', 'BILDUNG IST|KEINE WARE'];
const PROT = ['deProt1', 'deProt2', 'deProt3', 'deProt4', 'deProt5', 'deJonas', 'deMia', 'deTom'];
const LANES = [-6.6, -3.0, 9.0, 11.6]; const walkers = (T, f, add, seed, n, f0, box, cast) => { const r = RNG(seed); for (let i = 0; i < n; i++) { const x0 = box[0] + r() * (box[1] - box[0]), z = LANES[i % 4] + (r() - 0.5) * 0.8, dir = r() < 0.5 ? 1 : -1, sp = 0.035 + r() * 0.02, x = x0 + dir * (f - f0) * sp;
    if (x < box[0] - 6 || x > box[1] + 6) continue; add(person(T, f, cast[i % cast.length], 500 + seed + i, [x, 0.02, z], { R: 'hang', step: stepAt(f, 0.08, i * 0.37), expr: 'smile', facing: 0.6 * dir }), 120); } };
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 160) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  const CAST = ['deJonas', 'deMia', 'deTom', 'dePriya', 'deKwame', 'deMei', 'deMateo', 'deProt2'];
  if (id === 'hook' || id === 'uni') { add(person(T, f, 'deLena', 601, LENA0, { R: f > 40 && f < 112 ? 'carry' : 'hang', prop: f > 40 && f < 112 ? 'phone' : undefined, expr: f > 62 ? 'grin' : 'smile', facing: 0.1 }));
    walkers(T, f, add, 11, 12, 0, [-20, 20, -8, 12], CAST); }
  if (id === 'fee') { const atStop = f > 250; if (atStop) add(person(T, f, 'deLena', 601, LENA1, { R: f > 300 ? 'carry' : 'hang', prop: f > 300 ? 'card' : undefined, expr: f > 350 ? 'grin' : 'smile', facing: 0.2 }));
    add(person(T, f, 'deJonas', 602, [0.4, 0.02, 17.2], { R: 'hold', L: 'hold', prop: 'dbook', bookText: 'MATHE', expr: 'neutral', facing: 0.3 })); add(person(T, f, 'deMia', 603, [12.6, 0.02, 16.8], { R: 'carry', prop: 'phone', expr: 'smile', facing: -0.3 }));
    walkers(T, f, add, 12, 10, 196, [-20, 20, -6, 12], CAST); }
  if (id === 'protest') { const r = RNG(77); for (let i = 0; i < 26; i++) { const x = -1.4 + (i % 6) * 3.0 + (r() - 0.5) * 1.0, z0 = 1.5 + Math.floor(i / 6) * 3.0 + (r() - 0.5) * 1.2, z = z0 - (f - 578) * 0.028; const sign = i % 3 !== 2;
      add(person(T, f, PROT[i % PROT.length], 700 + i, [x, 0.02, z], { R: sign ? 'lift' : 'up', L: sign ? 'lift' : 'hang', prop: sign ? 'sign' : undefined, signText: SIGNS[i % SIGNS.length], signCol: ['#f6f2e6', '#ffd84a', '#ffffff'][i % 3], step: stepAt(f, 0.07, i * 0.31), expr: i % 4 === 0 ? 'laugh' : 'stern', facing: -0.1 + (r() - 0.5) * 0.3 }), 140); } }
  if (id === 'taxes') { add(person(T, f, 'deWorker', 801, [-19.5, 0.02, 26.3], { R: 'point', expr: 'grin', facing: -0.3 })); add(person(T, f, 'deDoc', 802, [-40.2, 0.02, 31.6], { R: f > 1068 ? 'thumb' : 'hang', expr: 'smile', facing: 0.2 }));
    const throwK = (i) => ramp(f, 1100 + i * 2, 1108 + i * 2); ['deJonas', 'deMia', 'dePriya', 'deKwame', 'deMei', 'deTom'].forEach((w, i) => { const x = -6.2 + i * 2.5, up = f > 1100 + i * 2; add(person(T, f, w, 810 + i, [x, 0.02, -12.4], { R: up ? 'up' : 'hang', L: up ? 'up' : 'hang', grad: f < 1100 + i * 2 ? 1 : 0, expr: up ? 'laugh' : 'grin', facing: (i - 2.5) * 0.12 })); });
    walkers(T, f, add, 13, 10, 949, [-24, 20, -4, 12], CAST); }
  if (id === 'intl') { ['dePriya', 'deKwame', 'deMei', 'deMateo'].forEach((w, i) => { const t0 = 1184 + i * 6, k = ramp(f, t0, t0 + 70), x = lerp(12.6 + i * 1.0, 12.0 + i * 0.8, k), z = lerp(18.9, 14.6 - (i % 2) * 0.6, k), cy = z > 17.33 && z < 17.47 ? 0.15 : 0.02;
      if (f >= t0 - 2) add(person(T, f, w, 900 + i, [x, cy, z], { R: 'hang', prop: 'suitcase', caseCol: ['#2f6fae', '#e8403a', '#f2c230', '#3a8a3a'][i], step: k > 0 && k < 1 ? stepAt(f, 0.08, i * 0.4) : 0, expr: f > 1232 ? 'nervous' : 'grin', facing: 0.1 * (i - 1.5) })); });
    walkers(T, f, add, 14, 8, 1151, [-20, 20, -6, 10], CAST); }
  if (id === 'night' && f > 1540) add(person(T, f, 'deLena', 601, LENAF, { R: f > 1640 ? 'temple' : f > 1594 ? 'hip' : 'hang', L: 'hang', expr: f > 1668 ? 'shock' : f > 1594 ? 'nervous' : 'smile', facing: -0.1 }));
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
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], card: [0.3, 0.3, 0.47], tag: [0.5, 0.27, 0.4], ticket: [0.17, 0.17, 0.43] };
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
  // hook / uni / fee
  if (id === 'hook') { plain('ig', 'IN GERMANY...', 4, 56, 0.76, 0.52, '#ffffff', '', { size: 116, outF: 6 }); const k = sm(f, 72, 96); card('sc' + q(k, 2), (p) => T.fxScale(p, k), 50, 112, 0, -0.42, 0.5, { outF: 6 }); }
  if (id === 'uni') { hand('mp', 'at most public universities', 140, 195, -0.7, 0.6, { outF: 6 }); }
  if (id === 'fee') { const k = sm(f, 206, 250); card('rc' + q(k, 2), (p) => T.fxReceipt(p, k), 200, 296, 0.3, 0.02, 0.5, { outF: 8 });
    if (f > 318) { const k2 = sm(f, 342, 360); UI('tk' + q(k2, 2), (p) => T.fxTicket(p, k2), 320, 380, { kind: 'ticket', sx: 0.1, sy: 0.56, s: 0.5, outF: 6 }); } }
  // newspaper + map
  if (id === 'news') { if (f > 406) label('y6', 'BACK IN 2006...', 408, 466, 0, 0.74, 0.5, '#ffd84a', '#241726', '', { outF: 6 });
    if (f > 488) UI('tg', (p) => T.fxTag(p, '€500', 'PER SEMESTER', '#ff6a5a', -0.1), 490, 558, { kind: 'tag', sx: 0.42, sy: 0.5, s: 0.36, outF: 6 });
    if (f > 476) { const n = Math.max(1, Math.min(7, 1 + Math.floor(ramp(f, 474, 524) * 6.99))); days('cn', String(n), 'STATES', '#ff6a5a', 'STARTED CHARGING', 478, 558, -0.62, { outF: 6 }); } }
  if (id === 'protest') { plain('mr', 'STUDENTS MARCHED', 584, 640, 0.76, 0.52, '#ffffff', '', { size: 110, outF: 6 }); if (f > 620) label('ng', 'NEW GOVERNMENTS:', 622, 684, 0, -0.62, 0.5, '#ffd84a', '#241726', '"WE\'LL SCRAP THE FEES!"', { outF: 6 }); }
  if (id === 'map2') { if (f > 704) { const k = ramp(f, 706, 740), g = sm(f, 744, 754); UI('yr' + q(k, 2) + q(g, 1), (p) => T.fxYear(p, k, g), 704, 768, { kind: 'card', sx: 0.38, sy: 0.5, s: 0.42, outF: 6 }); }
    if (f > 704 && f < 742) pin('he', 'HESSE', 706, 742, MP(9.0, 50.6, 0.06), '#e2363b', '', { s: 0.34, outF: 4 });
    if (f > 770 && f < 836) { const n = 6 - Math.min(5, Math.floor(ramp(f, 776, 820) * 5.99)); days('cn2', String(n), n === 1 ? 'STATE' : 'STATES', '#ff6a5a', 'STILL CHARGING', 772, 836, -0.62, { outF: 6 }); }
    if (f > 852) pin('ni', 'LOWER SAXONY', 854, 902, MP(9.3, 52.6, 0.06), '#2f9a4a', 'THE LAST ONE', { s: 0.38, outF: 6 }); }
  // taxes
  if (id === 'taxes') { plain('tx', 'PAID FOR BY TAXES', 988, 1040, 0.76, 0.5, '#ffd84a', '', { size: 108, outF: 6 }); pin('rd', 'ROADS', 1046, 1072, [-22, 2.2, 24.2], '#3a8ac8', '', { s: 0.4, outF: 6 }); pin('hs', 'HOSPITALS', 1064, 1090, [-42, 7.5, 32.4], '#e2363b', '', { s: 0.4, outF: 6 });
    pin('un', 'UNIVERSITIES', 1080, 1104, [0, 6.5, -13.2], '#2f9a4a', '', { s: 0.4, outF: 6 });
    for (let i = 0; i < 6; i++) { const u = ramp(f, 1100 + i * 2, 1150); if (u > 0 && u < 1) { const x = -6.2 + i * 2.5, y = 2.1 + 9 * u - 7 * u * u + 2.2 * u, z = -12.4 + 1.2 * u; push(FX('cap' + i + q(u * 4 % 1, 1), (p) => T.fxCap(p, u * 3 + i * 0.17), [x + 0.6 * Math.sin(i + u * 3), y, z], 0.28, { face: 'cam' })); } } }
  if (id === 'intl') { const k = sm(f, 1158, 1206); card('ar' + q(k, 2), (p) => T.fxArrivals(p, k), 1154, 1228, 0, 0.42, 0.46, { outF: 6 }); if (f > 1232) stamp('mo', 'MOSTLY', 1234, 1262, 0, -0.42, '#e2a020', { outF: 4 }); if (f > 1231) plain('wl', 'WELL...', 1231, 1258, 0.74, 0.5, '#ffffff', '', { size: 120, outF: 4 }); }
  if (id === 'map3') { if (f > 1294) UI('bw', (p) => T.fxTag(p, '€1,500', 'PER SEMESTER', '#ffb030', -0.08), 1296, 1396, { kind: 'tag', sx: -0.38, sy: 0.5, s: 0.36, outF: 6 });
    if (f > 1300) label('ne', 'BADEN-WÜRTTEMBERG', 1302, 1396, 0, -0.62, 0.48, '#ffb030', '#3a2408', 'STUDENTS FROM OUTSIDE THE EU', { outF: 6 });
    if (f > 1404) pin('tm', 'TU MUNICH', 1406, 1486, MP(11.58, 48.14, 0.07), '#ffb030', 'NON-EU FEES TOO', { s: 0.4, outF: 6 }); }
  // the flat
  if (id === 'night') { plain('sf', 'SO... IS IT FREE?', 1500, 1552, 0.76, 0.52, '#ffd84a', '', { size: 110, outF: 6 }); const n = f < 1594 ? 1 : f < 1612 ? 2 : f < 1630 ? 3 : 4; if (f > 1556) card('nf' + n, (p) => T.fxNotFree(p, n), 1558, 1690, 0, 0.42, 0.46, { outF: 0 });
    if (f > 1670) stamp('nt', 'NOT FREE', 1672, 1690, 0, -0.5, '#e2363b', { outF: 0 }); }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
