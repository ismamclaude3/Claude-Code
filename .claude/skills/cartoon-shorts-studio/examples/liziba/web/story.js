// "The Train That Goes Through an Apartment" (63.9 s after 1.25x speed-up, 1917 frames @ 30 fps)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 1917;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const eo2 = (k) => 1 - (1 - k) * (1 - k), eo3 = (k) => 1 - Math.pow(1 - k, 3);
const DK = (x, y, z) => [x + 20000, y, z];
const INSET = { hook: [-1.4, 0.012, -0.9], end: [1.4, 0.012, -0.9] }, INSET_H = 0.64;
const alignI = (k, F0, fov) => { const P = DK(...INSET[k]), d = (INSET_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [P[0], P[1] + d, P[2] + d * 0.002], look: P.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
export const AER = { hook: { pos: [-118, 34, 52], look: [-42, 18, -6], fov: 50 }, end: { pos: [-132, 66, 162], look: [0, 27, 0], fov: 50 } };
const PY = 18.4, ROOMY = 25.6;

export const SHOTS = [
  { id: 'desk1', a: 0, b: 68, light: 'desk', sets: ['desk'] },
  { id: 'cq1', a: 69, b: 399, light: 'dusk', sets: ['cq'] },
  { id: 'past', a: 400, b: 622, light: 'golden', sets: ['cq'] },
  { id: 'build', a: 623, b: 750, light: 'golden', sets: ['cq'] },
  { id: 'floors', a: 751, b: 940, light: 'blue', sets: ['cq'] },
  { id: 'station', a: 941, b: 1175, light: 'stIn', sets: ['cq'] },
  { id: 'desk2', a: 1176, b: 1405, light: 'desk', sets: ['desk'] },
  { id: 'quiet', a: 1406, b: 1645, light: 'night', sets: ['cq'] },
  { id: 'crowd', a: 1646, b: 1765, light: 'night', sets: ['cq'] },
  { id: 'end', a: 1766, b: 1892, light: 'night', sets: ['cq'] },
  { id: 'desk3', a: 1893, b: 1916, light: 'desk', sets: ['desk'] },
];
// [a, b, B]: paper transitions (exact-aligned sketch <-> 3D) and moving dissolves
const DISS0 = [[60, 78, 69], [392, 408, 400], [1168, 1184, 1176], [1398, 1414, 1406], [1884, 1902, 1893]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights: darker, glossy, lit focal points ----------
const BASE = { hemi: 1.0, env: 0.6, sunDisc: '#fff4d8', sunSize: 0.004, shadowExt: 60, ink: 0, cloudsOn: true, cloudTint: '#ffffff', ao: 0.95, rim: 0.45, rimCol: '#ffd8b0' };
export const LIGHTS = {
  desk: { ...BASE, az: 125, el: 38, sky: '#3a3028', ground: '#140e0a', hemiK: 0.16, sun: '#ffd8a8', sunI: 3.4, expo: 0.8, fog: '#1e1a16', fogNear: 30, fogFar: 120, skyTop: '#1e1a16', skyHor: '#1e1a16', sunDisc: '#000000', sunSize: 0, sat: 1.3, gain: '#fff0dc', vig: 0.5, bloom: 0.42, bloomT: 0.82, rim: 0.3, cloudsOn: false },
  dusk: { ...BASE, az: 252, el: 9, sun: '#ff9a58', sunI: 3.8, sky: '#6a6aa0', ground: '#3a2a26', hemiK: 0.2, skyTop: '#16246a', skyHor: '#ff9468', fog: '#8a6a86', fogNear: 300, fogFar: 2800, sat: 1.42, gain: '#ffe8d8', vig: 0.4, bloom: 0.52, bloomT: 0.78, rim: 0.62, rimCol: '#ffb070', expo: 0.84, cloudTint: '#ffb49c', sunDisc: '#ffd8a0', sunSize: 0.006 },
  golden: { ...BASE, az: 236, el: 22, sun: '#ffd49a', sunI: 4.8, sky: '#7a9ad8', ground: '#4a3a2c', hemiK: 0.18, skyTop: '#1640b8', skyHor: '#ffd4a8', fog: '#c0aa98', fogNear: 500, fogFar: 3600, sat: 1.38, gain: '#fff0dc', vig: 0.36, bloom: 0.34, bloomT: 0.95, expo: 0.84, cloudTint: '#fff0dc' },
  blue: { ...BASE, az: 270, el: 3, sun: '#ff7a52', sunI: 1.5, sky: '#3a4890', ground: '#16141e', hemiK: 0.26, skyTop: '#081040', skyHor: '#5a58a8', fog: '#34386a', fogNear: 220, fogFar: 2400, sat: 1.36, gain: '#e8eaff', vig: 0.42, bloom: 0.3, bloomT: 0.92, rim: 0.5, rimCol: '#9ab0ff', expo: 0.92, cloudTint: '#6a6aa8', sunDisc: '#ff9a6a' },
  stIn: { ...BASE, az: 140, el: 60, sun: '#f0f6ff', sunI: 0.5, sky: '#e8f2ff', ground: '#3a4048', hemiK: 0.42, skyTop: '#1a2030', skyHor: '#1a2030', fog: '#2a3038', fogNear: 60, fogFar: 420, sat: 1.32, gain: '#f2f6ff', vig: 0.4, bloom: 0.3, bloomT: 0.9, rim: 0.3, expo: 0.84, sunSize: 0, cloudsOn: false },
  night: { ...BASE, az: 205, el: 34, sun: '#9ab4ff', sunI: 0.85, sky: '#26386a', ground: '#14120e', hemiK: 0.2, skyTop: '#030716', skyHor: '#1c2652', fog: '#18203e', fogNear: 220, fogFar: 2600, sat: 1.3, gain: '#e2e8ff', vig: 0.44, bloom: 0.26, bloomT: 0.96, rim: 0.42, rimCol: '#9ab8ff', expo: 0.94, sunDisc: '#dfe8ff', sunSize: 0.003, cloudsOn: false, stars: 1 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A_, B, k) => { const L = { ...A_ }; for (const key of Object.keys(B)) { const a = A_[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
const lightFor = (S, f) => { const id = S.id; let L = { ...LIGHTS[S.light] };
  if (id === 'build') { const k = sm(f, 640, 748); L = k < 0.5 ? mixL(LIGHTS.golden, LIGHTS.dusk, k * 2) : mixL(LIGHTS.dusk, LIGHTS.blue, (k - 0.5) * 2); L.az = 236 + 40 * k; }
  if (id === 'floors' && f > 918) L = mixL(LIGHTS.blue, LIGHTS.stIn, sm(f, 922, 948));
  if (id === 'station' && f < 960) L = mixL(LIGHTS.blue, LIGHTS.stIn, sm(f, 922, 948));
  const Cm = camAt(f); L.shadowExt = clamp(dist(Cm.pos, Cm.look) * 0.55, S.sets.includes('desk') ? 1.0 : 8, 180); return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KAf = (f, c, fov) => KS(f, c.pos, c.look, fov);
const CQ1 = [KAf(78, AER.hook, 36), KS(118, [-94, 31, 54], [-30, 19, 0], 44), KS(160, [-72, 25, 36], [-30, 20, 0], 48), KS(206, [-96, 64, 132], [-6, 28, -30], 52), KS(262, [-250, 196, 420], [10, 30, -190], 50), KS(330, [380, 250, 520], [60, 10, -300], 46), KS(408, [300, 150, 300], [0, 20, -80], 46)];
const PAST = [KS(392, [-214, 22, -24], [-150, 18.6, -27.5], 52), KS(440, [-178, 21.5, -21], [-110, 18.6, -22.4], 50), KS(490, [-150, 34, -52], [-70, 18, -10], 50), KS(540, [-118, 40, -40], [-20, 24, 0], 50), KS(600, [-92, 46, 48], [0, 30, 0], 50), KS(650, [96, 62, 128], [0, 28, 0], 50), KS(700, [140, 76, 20], [0, 30, 0], 50), KS(752, [40, 20, 82], [0, 14, 10], 50),
  KS(792, [6, 4.4, 30.6], [0, 7.2, 12], 56), KS(835, [6, 19.5, 33], [0, 21, 12], 52), KS(880, [6, 41, 44], [0, 42, 12], 54), KS(912, [-58, 30, 40], [-34, 21, 2], 52), KS(940, [-44, 20.8, 2.4], [-26, 20.6, 2.4], 56), KS(968, [-27, 20.6, 3.5], [-10, 20.0, 3.2], 58),
  KS(1010, [-18, 20.1, 4.4], [-34, 19.6, 1.2], 52), KS(1060, [-12, 20.0, 4.6], [-26, 19.4, 1.4], 50), KS(1100, [-8, 20.1, 4.9], [-12, 19.3, 2.2], 48), KS(1140, [-4, 20.2, 4.6], [16, 19.6, 1.0], 52), KS(1184, [2, 20.4, 3.6], [30, 19.8, 0.8], 56)];
const DESK2 = [KS(1168, DK(-1.25, 0.55, 1.15), DK(-0.3, 0.28, 0.1), 42), KS(1215, DK(-0.85, 0.48, 1.05), DK(-0.1, 0.26, 0.1), 42), KS(1262, DK(0.2, 0.75, 1.3), DK(0.15, 0.1, 0.2), 44), KS(1292, DK(-0.5, 0.75, 1.55), DK(-0.05, 0.3, 0.1), 42),
  KS(1330, DK(0.0, 2.7, 2.3), DK(0.0, 0, 1.75), 48), KS(1370, DK(0.0, 2.35, 1.95), DK(0.0, 0, 1.74), 48), KS(1410, DK(0.06, 0.55, 1.5), DK(0.08, 0, 1.4), 46)];
const NIGHT = [KS(1398, [-86, 16.9, -21.6], [-74, 16.8, -12.6], 50), KS(1450, [-84, 16.5, -20.4], [-78, 17.1, -15.6], 46), KS(1500, [-80, 16.8, -19.8], [-70, 17.2, -12.4], 48), KS(1518, [-79, 25.5, -21], [-58, 23, -6], 50), KS(1538, [-60, 29, -2], [-30, 22, 4], 52), KS(1560, [-24, 23.5, 30], [-6, 22.5, 4], 52), KS(1590, [-6, 25.0, 25], [-6, 24.2, 8], 50),
  KS(1640, [-6, 26, 36], [-6, 24, 4], 50), KS(1676, [-93, 2.7, 44.4], [-40, 15, -2], 52), KS(1720, [-90, 4.6, 43.8], [-36, 18, 0], 50), KS(1768, [-40, 22, 34], [-14, 29, 10], 50), KS(1800, [-18, 28.6, 24], [-12, 29.4, 12.4], 52),
  KS(1840, [-24, 31, 34], [-12, 29, 10], 50), KS(1884, AER.end.pos, AER.end.look, 50)];
const DESK1 = [KS(0, DK(-0.95, 0.95, 0.15), DK(-1.38, 0, -0.82), 44), KS(40, DK(-1.4, 0.92, -0.62), DK(-1.4, 0, -0.9), 47), KS(50, DK(-1.4, 0.79, -0.84), DK(-1.4, 0, -0.9), 48.8), KAf(60, alignI('hook', 50, 50), 50)];
const DESK3 = [KAf(1902, alignI('end', 50, 36), 36), KS(1916, DK(1.25, 1.05, -0.2), DK(1.4, 0, -0.9), 44)];
const SEQ = { desk1: DESK1, cq1: CQ1, past: PAST, build: PAST, floors: PAST, station: PAST, desk2: DESK2, quiet: NIGHT, crowd: NIGHT, end: NIGHT, desk3: DESK3 };
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A_ = K[i], B = K[i + 1], h = B.f - A_.f, u = (f - A_.f) / h, pa = get(A_), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0); const P = get(K[j - 1]), N = get(K[j + 1]); return P.map((v, m) => 0.92 * (N[m] - v) / (K[j + 1].f - K[j - 1].f)); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (K, f) => { const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
const PAPER = [[60, 78, 'hook', 'hook'], [1884, 1902, 'end', 'end']];
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.05, far: 9000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c = null;
  for (const [a, b, k, w] of PAPER) if (f >= a && f <= b) { const fov = fovZ(f, a, b, 50, 36); c = S.sets.includes('desk') ? alignI(k, 50, fov) : { ...AER[w], fov, roll: 0 }; }
  if (!c) c = camSmooth(SEQ[id], f);
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 }; const desk = S.sets.includes('desk'); c.near = desk ? 0.004 : 0.08; c.far = desk ? 80 : 9000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.8, my = dot(dF, U) / th * 0.5 * 0.8; const l = Math.hypot(mx, my), cap = 0.016; if (l > 0.003) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 80) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 70)); return c; };
const dofAt = (f) => { const S = shotAt(f), Cm = camAt(f); let k = 0; const focus = dist(Cm.pos, Cm.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if (S.sets.includes('desk')) k = 1.8; if (S.id === 'station' && f > 990) k = 1.6; if (S.id === 'quiet' && f < 1515) k = 2.0; if (S.id === 'end' && f > 1780 && f < 1850) k = 1.4; if (S.id === 'crowd') k = 1.2; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const TS = (x) => (typeof window !== 'undefined' && window.trainS) ? window.trainS(x) : x + 460;
const STOP = 22.7;
const trainAt = (f, id) => {
  if (id === 'cq1' || (id === 'desk1' && f > 40)) return { s: TS(lerp(-100, STOP, eo3(ramp(f, 55, 175)))) };
  if (id === 'past') return { s: TS(-200 + 24 * (f - 400) / 30) };
  if (id === 'station' || (id === 'floors' && f > 930)) { if (f < 1112) return { s: TS(lerp(-140, STOP, eo2(ramp(f, 941, 1060)))), open: sm(f, 1064, 1074) * (1 - sm(f, 1100, 1110)) }; const t = (f - 1112) / 30; return { s: TS(STOP) + 16 * (t - 0.6 * (1 - Math.exp(-t / 0.6))) }; }
  if (id === 'quiet') return { s: TS(-120 + 16 * (f - 1406) / 30) };
  if (id === 'crowd' || id === 'end') return { s: TS(lerp(-60, STOP, eo2(ramp(f, 1646, 1846)))) };
  return null; };
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.05; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#fff0dc'; W.fall = 0.02; W.wind = [0.2, 0.02, 0.05];
  if (S.sets.includes('desk')) { const D = {}; if (id === 'desk2') { D.toyOn = 1; const fwd = clamp((f - 1187) / 30 * 0.9, 0, 2.4); const rw = sm(f, 1270, 1294); D.toy = f < 1270 ? fwd : lerp(Math.min(2.4, (1270 - 1187) / 30 * 0.9), 0, rw); D.blue = sm(f, 1300, 1340); }
    W.desk = D; W.dust = 0.12; W.mote = 0.004; W.moteBox = 2; W.moteCol = '#ffe8c8'; }
  if (S.sets.includes('cq')) { const Q = { build: 1, night: 0, holo: 0, cut: 0, traffic: 1 };
    if (id === 'cq1') Q.night = 0.45; if (id === 'past') { Q.build = 0; Q.holo = sm(f, 548, 570); } if (id === 'build') { Q.build = sm(f, 636, 744); Q.holo = 1 - sm(f, 626, 650); Q.night = sm(f, 700, 750) * 0.62; }
    if (id === 'floors' || id === 'station') Q.night = 0.62; if (['quiet', 'crowd', 'end'].includes(id)) Q.night = 0.62; if (id === 'quiet') { Q.cut = 1; Q.pl = 1; }
    Q.train = trainAt(f, id); W.cq = Q; if (id === 'past') W.dust = 0.08; if (['quiet', 'crowd', 'end'].includes(id)) { W.dust = 0.06; W.moteCol = '#c8d8ff'; } }
  // 3D text (world space infographics)
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  const Cm = camAt(f), fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), th = Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625;
  const inFrame = (p, half) => { const d = sub(p, Cm.pos), z = dot(d, fw); if (z < 1) return 0; const x = Math.abs(dot(d, rt) / (z * tw)) + half / (z * tw), y = Math.abs(dot(d, up) / (z * th)) + 0.4 * half / (z * th); return (1 - sm(x, 0.82, 0.92)) * (1 - sm(y, 0.84, 0.94)); };
  const t3 = (id_, a, b, p, extra = {}) => { if (f < a || f > b) return; const half = (extra.half ?? 10); let k = sm(f, a, a + 12) * (1 - sm(f, b - 10, b)) * inFrame(p, half); if (k < 0.002) return; T3[id_] = { k, p, bill: true, pop: pk(k), ext: k, ...extra }; };
  const tA = (id_, a, b, sx, sy, d, extra = {}) => { const p = Cm.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw * d + up[i] * sy * th * d); t3(id_, a, b, p, { half: 0, ...extra }); };
  if (id === 'cq1') { t3('lz', 196, 392, [0, 86, 0], { half: 40 }); t3('jl', 244, 320, [0, 30, 230], { half: 50 }); t3('yz', 260, 330, [900, 40, -400], { half: 150 }); }
  if (id === 'floors') { tA('f15', 766, 812, 0.42, -0.05, 14); tA('f68', 818, 880, 0.42, -0.05, 14); tA('f919', 888, 930, 0.42, -0.05, 14); }
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 1, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const stepAt = (f, sp, ph) => q(Math.sin(f * sp * 2 * Math.PI / 2 + ph * 6.283) * 0.5 + 0.5, 2);
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return R(T, who, o2, pos, extra); };
const walker = (T, f, who, seed, p0, p1, f0, f1, o = {}) => { const k = smooth(clamp((f - f0) / (f1 - f0))); const p = [lerp(p0[0], p1[0], k), p0[1], lerp(p0[2], p1[2], k)]; return person(T, f, who, seed, p, { step: f > f0 && f < f1 ? stepAt(f, 0.08, seed * 0.1) : 0, ...o }); };
const CQW = ['cqA', 'cqB', 'cqC', 'cqD', 'cqE', 'cqF', 'cqKid', 'cqGran'];
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), add = (a, far = 160) => { if (a && dist([a.x, a.y, a.z], Cm.pos) < far) out.push(a); };
  if (id === 'build') for (let i = 0; i < 6; i++) add(person(T, f, 'worker', 300 + i, [-24 + i * 9.4, 0.13, 13.8], { R: i % 2 ? 'point' : 'hang', expr: 'smile', facing: i % 2 ? 0.4 : -0.4 }), 200);
  if (id === 'floors') for (let i = 0; i < 12; i++) { const x = -30 + i * 5.3 + (i % 3) * 0.6; if (Math.abs(((x + 440) % 16) - 0) < 0.6) continue; add(walker(T, f, CQW[i % 8], 320 + i, [x, 0.13, 13.3 + (i % 2) * 1.2], [x + (i % 2 ? 2.4 : -2.4), 0.13, 13.3 + (i % 2) * 1.2], 760, 900, { R: i % 4 === 1 ? 'hold' : 'hang', prop: i % 4 === 1 ? 'sbag' : undefined, bagCol: '#e2363b', expr: 'smile', facing: i % 2 ? 0.5 : -0.5 }), 140); }
  if (id === 'station' || (id === 'floors' && f > 930)) { const wait = f < 1066;
    for (let i = 0; i < 9; i++) { const x = -26 + i * 6.1 + (i % 2) * 1.3; if ([-13, 0, 13, -26, 26].some((c) => Math.abs(c - x) < 1.0)) continue; add(person(T, f, CQW[i % 8], 400 + i, [x, PY, 3.1], { R: i % 3 === 0 ? 'hold' : 'hang', prop: i % 3 === 0 ? 'phone' : undefined, expr: wait ? 'smile' : 'grin', facing: -0.5 }), 90); }
    if (f >= 1068) { const doors = [-20.66, -5.26, 10.14, 19.87]; doors.forEach((dx, i) => add(walker(T, f, CQW[(i + 3) % 8], 420 + i, [dx, PY, 2.05], [dx + (i % 2 ? 1.6 : -1.6), PY, 3.6], 1068 + i * 3, 1110 + i * 3, { R: 'hang', prop: i % 2 ? 'sbag' : undefined, bagCol: '#1f9a5a', expr: 'smile', facing: 0.6 }), 90)); }
    add(person(T, f, CQW[1], 430, [7.4, PY + 0.48, 4.42], { sit: 1, R: 'hold', prop: 'phone', expr: 'smile', facing: 0.3 }), 90); add(person(T, f, 'cqStaff', 431, [-2.4, PY, 8.2], { R: f > 1060 && f < 1110 ? 'wave' : 'hang', expr: 'smile', facing: 0.2 }), 90); }
  if (id === 'quiet') { const y = ROOMY + 0.5; add(person(T, f, 'cqGpa', 450, [-7.9, y, 6.55], { sit: 1, R: 'hang', expr: 'snore', facing: 0.1 })); add(person(T, f, 'cqKid', 451, [-6.2, y, 6.55], { sit: 1, R: 'hang', expr: 'snore', facing: -0.1 }, { s: 0.82 })); }
  if (id === 'crowd') for (let i = 0; i < 16; i++) { const x = -108 + (i % 8) * 4.4 + (i >> 3) * 2.0, z = 35.2 + (i >> 3) * 2.4 + (i % 3) * 0.4; add(person(T, f, CQW[i % 8], 470 + i, [x, 0.6, z], { R: i % 3 === 2 ? 'point' : 'up', prop: i % 3 === 2 ? undefined : 'phone', expr: f > 1690 ? 'shock' : 'grin', facing: -0.6 }), 160); }
  if (id === 'end') { add(person(T, f, 'cqGran', 490, [-12, 9 * 3.2 + 0.14, 12.62], { R: f > 1780 ? 'wave' : 'hang', expr: 'grin', facing: 0.2 }), 120); add(person(T, f, 'cqKid', 491, [-13.1, 9 * 3.2 + 0.14, 12.58], { R: f > 1792 ? 'wave' : 'hang', expr: 'laugh', facing: 0.3 }, { s: 0.8 }), 120); }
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
  const gauge = (key, lv, title, val, f0, f1, sy, col) => { if (f < f0 || f > f1) return; UI(key + q(lv, 2), (p) => T.fxGauge(p, lv, title, val, col), f0, f1, { kind: 'card', sy, s: 0.48 }); };
  if (id === 'desk1') { plain('ic', 'IN CHINA...', 2, 40, 0.76, 0.5, '#ffffff', '', { size: 120 }); }
  if (id === 'cq1') { stat('19', '19', 'FLOOR APARTMENT BLOCK', 84, 128, 0.52, '#ffd84a'); stamp('si', 'IT STOPS INSIDE!', 130, 172, 0, -0.5, '#e2363b');
    plain('cq', 'CHONGQING', 178, 238, 0.76, 0.5, '#ffffff', 'THE MOUNTAIN CITY', { size: 124 }); hand('2r', 'steep hills between two rivers', 244, 304, -0.66, 0.62); gauge('fl', 0.06 * sm(f, 312, 340), 'FLAT LAND', 'ALMOST NONE', 310, 390, 0.46, '#e2363b'); }
  if (id === 'past' || (id === 'cq1' && f > 392)) { if (f <= 420) UI('rw' + q((f - 390) / 30, 2), (p) => T.fxRewind(p, (f - 390) / 30), 390, 420, { kind: 'card', sy: 0.0, s: 0.4 }); stat('yr', '2004', 'BUILDING LINE 2', 404, 462, 0.52, '#7fe0c8'); stamp('m1', "CHINA'S 1ST MONORAIL", 414, 466, 0, -0.52, '#1f9a5a'); hand('sq', 'squeezing through the hillside', 472, 536, -0.66, 0.6); label('np', 'NEW BUILDING PLANNED', 548, 612, 0, 0.72, 0.5, '#1e6a5a', '#ffffff', 'RIGHT IN THE TRACK\'S PATH'); }
  if (id === 'build') { plain('bb', 'THEY BUILT BOTH', 662, 704, 0.76, 0.5, '#ffd84a', '', { size: 120 }); plain('tg', 'TOGETHER.', 706, 748, 0.76, 0.5, '#7affc0', '', { size: 120 }); count('nf', 0, 19, 'FLOORS', 630, 748, -0.5, '#ffffff', (v) => String(Math.round(Math.min(19, v))), { s: 0.46 }); }
  if (id === 'floors') { label('sh', 'SHOPS', 764, 810, -0.4, 0.72, 0.5, '#e2363b', '#ffffff', 'FLOORS 1–5'); label('st', 'TRAIN STATION', 816, 880, -0.4, 0.72, 0.5, '#1f9a5a', '#ffffff', 'FLOORS 6–8'); label('hm', 'HOMES', 886, 930, -0.4, 0.72, 0.5, '#f2902a', '#ffffff', 'FLOORS 9–19'); }
  if (id === 'station') { stat('ev', 'EVERY FEW', 'MINUTES', 950, 992, 0.52, '#7affc0', { s: 0.5 }); hand('gl', 'glides in...', 998, 1050, -0.66, 0.6); stamp('st2', 'STOPS', 1086, 1128, 0, 0.18, '#1f9a5a'); hand('out', '...and out the other side', 1136, 1170, -0.66, 0.6); }
  if (id === 'desk2') { label('my', 'SMASHED THROUGH LATER?', 1190, 1264, 0, 0.72, 0.48, '#3a3a44', '#ffffff'); if (f >= 1268 && f <= 1296) UI('rw2' + q((f - 1268) / 28, 2), (p) => T.fxRewind(p, (f - 1268) / 28), 1268, 1296, { kind: 'card', sy: 0.42, s: 0.4 }); stamp('myth', 'MYTH', 1276, 1322, 0, -0.42, '#e2363b');
    label('dt', 'DESIGNED TOGETHER', 1326, 1396, 0, -0.74, 0.5, '#1d4a8c', '#ffffff', 'ONE STRUCTURE'); }
  if (id === 'quiet') { plain('qt', 'QUIETER THAN YOU THINK', 1410, 1446, 0.76, 0.44, '#c8e0ff', '', { size: 100 }); label('rt', 'RUBBER TYRES', 1452, 1502, 0, 0.72, 0.5, '#1e1e24', '#ffffff', 'NO METAL-ON-METAL SCREECH'); label('np2', 'NOISE-REDUCING PANELS', 1506, 1574, 0, 0.72, 0.48, '#2a5a8a', '#ffffff');
    gauge('nz', 0.22 + 0.04 * Math.sin(f * 0.3), 'NOISE UPSTAIRS', 'QUIET', 1580, 1642, -0.5, '#2fae4a'); if (f > 1582) for (let k = 0; k < 2; k++) { const ph = ((f - 1582) / 40 + k * 0.5) % 1; push(FX('z' + k + q(ph, 2), (p) => T.fxZ(p, ph), [-7.9 + k * 1.7 + ph * 0.3, ROOMY + 1.9 + ph * 0.6, 6.7], 0.35, { face: 'cam', alpha: Math.sin(ph * Math.PI) })); } }
  if (id === 'crowd') { label('vp', 'VIEWING PLATFORM', 1650, 1700, 0, 0.72, 0.5, '#1e2a36', '#ffd890'); hand('ww', 'just to watch a train...', 1704, 1762, -0.66, 0.6); }
  if (id === 'end') { hand('mv', 'most people move away from trains', 1774, 1840, -0.66, 0.58); plain('hr', 'HERE,', 1846, 1862, 0.76, 0.5, '#ffd84a', '', { size: 120 }); plain('mi', 'THEY MOVED IN ON TOP', 1862, 1892, 0.76, 0.46, '#ffffff', '', { size: 104 }); }
  if (id === 'desk3') plain('wl', 'WOULD YOU LIVE HERE?', 1896, 1916, 0.78, 0.46, '#ffffff', '', { size: 100 });
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
