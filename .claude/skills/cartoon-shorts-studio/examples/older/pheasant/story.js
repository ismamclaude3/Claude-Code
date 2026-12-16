// "The Island That Changes Country" -- Pheasant Island (47.9 s, 1436 frames @ 30 fps).
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30, TOTAL0 = 1436;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); };
const ZC = -4, ISLY = 1.7;
const zN = (x) => -46 - 4 * Math.sin(x * 0.012) - Math.max(0, x - 500) * 0.35, zS = (x) => 54 + 5 * Math.sin(x * 0.01 + 1) + Math.max(0, x - 500) * 0.3;
export const SHOTS = [
  { id: 'hook', a: 0, b: 153, light: 'day', sets: ['ph'] },
  { id: 'intro', a: 154, b: 317, light: 'day', sets: ['ph'] },
  { id: 'size', a: 318, b: 480, light: 'day', sets: ['ph'] },
  { id: 'treaty', a: 481, b: 631, light: 'hist', sets: ['ph'], hist: true },
  { id: 'share', a: 632, b: 782, light: 'aer', sets: ['ph'] },
  { id: 'months', a: 783, b: 957, light: 'day', sets: ['ph'] },
  { id: 'tennis', a: 958, b: 1111, light: 'day', sets: ['ph'] },
  { id: 'twist', a: 1112, b: 1153, light: 'gold', sets: ['ph'] },
  { id: 'wed', a: 1154, b: 1260, light: 'wed', sets: ['ph'], hist: true },
  { id: 'bye', a: 1261, b: 1347, light: 'wed', sets: ['ph'], hist: true },
  { id: 'cross', a: 1348, b: 1435, light: 'wed', sets: ['ph'], hist: true },
];
// time-dissolves (modern <-> 1659/1660): rendered twice (variant a = outgoing, b = incoming), comp.py cross-fades. [start, end, boundary] in story frames
const DISS0 = [[466, 490, 481], [612, 634, 632], [1146, 1172, 1154]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
const DAY = { az: 145, el: 38, sky: '#a8c8ee', ground: '#5a6a4a', hemi: 1.0, hemiK: 0.14, env: 0.5, sun: '#fff1dc', sunI: 4.0, fog: '#b4cfec', fogNear: 400, fogFar: 6000, skyTop: '#1d5ccc', skyHor: '#a8c9ee', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.16, gain: '#fffaf0', vig: 0.2, shadowExt: 60, bloom: 0.22, bloomT: 1.05, rim: 0.2, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0 };
export const LIGHTS = {
  day: DAY, aer: { ...DAY, fogNear: 1500, fogFar: 12000, sat: 1.2 },
  hist: { ...DAY, az: 230, el: 26, sky: '#e0c098', ground: '#6a5a40', sun: '#ffd8a0', sunI: 3.6, fog: '#d8c4a0', fogFar: 4500, skyTop: '#4a74b0', skyHor: '#f0d4a8', sunDisc: '#fff0c8', gain: '#fff2e0', lift: '#0a0603', sat: 1.1, vig: 0.3, bloom: 0.3, bloomT: 0.98, rimCol: '#ffd090', rim: 0.35, cloudTint: '#f0c8a0', hemiK: 0.18 },
  gold: { ...DAY, az: 262, el: 12, sky: '#f0b890', ground: '#6a5a3a', sun: '#ffb070', sunI: 3.4, fog: '#e8c0a8', fogFar: 7000, skyTop: '#3a56b0', skyHor: '#ffc890', sunDisc: '#ffe0b0', sunSize: 0.006, gain: '#fff2e4', rimCol: '#ffb070', rim: 0.45, bloom: 0.34, bloomT: 0.95, expo: 1.02, cloudTint: '#f0a8a0', hemiK: 0.18 },
  wed: { ...DAY, az: 250, el: 18, sky: '#f0c0b0', ground: '#7a6048', sun: '#ffc8a0', sunI: 3.5, fog: '#e8c8b8', fogFar: 5000, skyTop: '#5a62c0', skyHor: '#ffd0b8', sunDisc: '#fff0d8', sunSize: 0.005, gain: '#fff2ec', sat: 1.14, vig: 0.28, bloom: 0.34, bloomT: 0.95, rimCol: '#ffc0a0', rim: 0.4, cloudTint: '#f4b0b8', hemiK: 0.18 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
const lightFor = (S, f) => { const C = camAt(f); let L = { ...LIGHTS[S.light] };
  if (S.id === 'share') L = mixL(LIGHTS.aer, DAY, smooth(ramp(f, 760, 782)));
  if (S.id === 'twist') L = mixL(DAY, LIGHTS.gold, smooth(ramp(f, 1112, 1132)));
  if (C.pos[1] > 300) L.cloudsOn = false;
  L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 12, 260); return L; };
// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const I = (x, y, z) => [x, y, ZC + z]; // island-relative
const bargeAt = (f) => { const k = io(ramp(f, 1350, 1414)); return { p: [8, 0, lerp(ZC - 25, zN(8) + 6.6, k)], yaw: Math.PI }; };
const SEQS = [{ id: 'ALL', ids: SHOTS.map((x) => x.id), r: [0, 1435], logy: true, k: [
  KS(0, I(-72, 74, 138), I(0, 24, 0), 46), KS(80, I(-22, 80, 150), I(0, 24, 0), 46), KS(153, I(50, 78, 138), I(0, 22, 0), 46), KS(200, I(150, 30, 60), I(20, 6, -4), 50), KS(250, I(60, 22, 50), I(-20, 5, -2), 50), KS(300, I(-120, 70, 120), I(0, 0, -8), 50), KS(317, I(-170, 64, 70), I(0, 0, -4), 50),
  KS(344, I(-215, 56, 28), I(0, 0, 0), 48), KS(405, I(-205, 50, 22), I(10, 2, 0), 48), KS(440, I(-60, 30, 34), I(0, 2, 0), 50),
  KS(468, I(14, 12, 22), I(10, 3, 0), 50), KS(492, I(27, 5.2, 3.0), I(8.5, 3.4, 0), 50), KS(560, I(22, 4.3, 1.6), I(8.5, 3.3, 0), 50), KS(604, I(19, 4.0, 1.2), I(8.5, 3.3, 0), 48),
  KS(626, I(5, 40, 12), I(0, 0, 0), 50), KS(650, I(-24, 250, 0), I(0, 0, 0), 50), KS(760, I(-20, 232, 2), I(2, 0, 2), 50),
  KS(778, [-4, 60, zN(0) - 70], I(0, 12, 0), 50), KS(796, [-2, 16, zN(0) - 46], I(0, 18, 0), 50), KS(860, [3, 15.4, zN(0) - 42], I(0, 18, 0), 50), KS(884, I(62, 54, 2), I(0, 18, 0), 54), KS(908, [8, 16, zS(0) + 46], I(0, 18, 0), 50), KS(950, [3, 16, zS(0) + 48], I(0, 18, 0), 50),
  KS(975, [6, 22, 120], [0, 16, -10], 54), KS(1100, [4, 24, 114], [0, 17, -12], 54),
  KS(1126, I(46, 12, 34), I(0, 6, 0), 48), KS(1150, I(10, 5.4, 10), I(0, 6.2, 0), 44, { roll: 4 }),
  KS(1188, I(90, 46, 110), I(-6, 4, 2), 48), KS(1222, I(60, 22, 64), I(0, 4, 2), 48), KS(1260, I(24, 4.0, 12), I(17, 3.3, 3.8), 44),
  KS(1334, I(21.5, 3.8, 9.5), I(17, 3.3, 3.4), 42), KS(1352, [19, 4.8, -20], [8, 2.6, -30], 50), KS(1414, [18, 5.0, -31], [8, 3.6, -44], 50), KS(1435, [15.5, 5.0, -35], [8, 4.2, -47], 46)] }];
const seqOf = () => SEQS[0];
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const LG = (Dq, p) => Dq.logy ? [p[0], Math.log(Math.max(p[1], 0.5)), p[2]] : p, UL = (Dq, p) => Dq.logy ? [p[0], Math.exp(p[1]), p[2]] : p;
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => LG(Dq, k.pos)), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const P = UL(Dq, pos), dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos: P, look: add3(P, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camG = (Dq, f) => { const [a, b] = Dq.r, R = 14, sg = 5.2; let w = 0; const acc = { pos: [0, 0, 0], dir: [0, 0, 0], ld: 0, fov: 0, roll: 0 };
  for (let j = -R; j <= R; j++) { const g = f + j; if (g < a || g > b) continue; const k = Math.exp(-(j * j) / (2 * sg * sg)), c = camSmooth(Dq, g), p = LG(Dq, c.pos), d = sub(c.look, c.pos), l = Math.hypot(...d); w += k;
    for (let i = 0; i < 3; i++) { acc.pos[i] += p[i] * k; acc.dir[i] += d[i] / l * k; } acc.ld += Math.log(l) * k; acc.fov += c.fov * k; acc.roll += c.roll * k; }
  const P = UL(Dq, acc.pos.map((v) => v / w)); return { pos: P, look: add3(P, mul(norm(acc.dir), Math.exp(acc.ld / w))), fov: acc.fov / w, roll: acc.roll / w }; };
const camRaw = (f) => { const Dq = SEQS[0]; const c = camG(Dq, f); const alt = c.pos[1]; const d = alt > 400 ? 2 : alt > 60 ? 0.4 : 0.015;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; c.far = alt > 3000 ? 30000 : alt > 300 ? 16000 : 6000; c.near = alt > 3000 ? 20 : alt > 300 ? 3 : alt > 40 ? 0.3 : 0.05; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0) { const p = camRaw(f - KT), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = c.pos[1] > 30 ? 0.01 : 0.02; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); if (S.id === 'treaty' || S.id === 'bye') k = 3; if (S.id === 'months' && (f < 870 || f > 900)) k = 2; return { focus, cinf: k, near: 1 }; };
// ownership timeline: 0 = France, 1 = Spain
const ownAt = (f) => { if (f < 100) return 0; if (f < 118) return smooth(ramp(f, 100, 118)); if (f < 783) return 1; if (f < 870) return 0; if (f < 958) return smooth(ramp(f, 870, 884));
  if (f < 1112) { const z = ballAt(f).p[2]; return sst(ZC - 10, ZC + 10, z); } return 1; };
const BALLK = [[962, -1], [1018, 1], [1078, -1], [1111, 1]];
const ballAt = (f) => { let i = 0; while (i < BALLK.length - 2 && f > BALLK[i + 1][0]) i++; const [f0, s0] = BALLK[i], [f1, s1] = BALLK[i + 1], u = clamp((f - f0) / (f1 - f0)); const PA = [-8, 36, zN(-12) - 10], PB = [17, 23, zS(14) + 10], A = s0 < 0 ? PA : PB, B = s1 < 0 ? PA : PB;
  return { p: [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * 26, lerp(A[2], B[2], u)], s: 2.6 }; };
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets, hist: !!S.hist }; W.dust = 0.03; W.mote = 0.006; W.moteBox = 12; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.3, 0.02, 0.1];
  W.own = ownAt(f);
  if (id === 'hook') { W.tint = 1; W.holo = 1; W.flip = smooth(ramp(f, 100, 118)); W.wave = f >= 100 ? (f - 100) / 26 : -1; }
  if (id === 'intro') { W.tint = 1 - smooth(ramp(f, 160, 200)); W.holo = 1 - smooth(ramp(f, 156, 180)); W.flip = 1; }
  if (id === 'size') { W.meas = smooth(ramp(f, 344, 405)) * (1 - smooth(ramp(f, 424, 438))); }
  if (id === 'share') { W.split = smooth(ramp(f, 645, 655)) * (1 - smooth(ramp(f, 668, 680))); W.tint = smooth(ramp(f, 700, 715)); W.own = lerp(0.5 + 0.5 * Math.sin((f - 700) * 0.12), 0, smooth(ramp(f, 756, 782))); }
  if (id === 'months') { W.tint = 1; W.holo = smooth(ramp(f, 783, 802)) * (1 - smooth(ramp(f, 934, 956))); W.flip = smooth(ramp(f, 870, 884)); W.wave = f >= 870 && f < 900 ? (f - 870) / 26 : f >= 783 && f < 805 ? (f - 783) / 22 : -1; }
  if (id === 'tennis') { W.tint = 1 - smooth(ramp(f, 1094, 1111)); W.ball = { ...ballAt(f), s: 2.6 * (1 - smooth(ramp(f, 1098, 1111))) + 0.001 }; W.holo = 0; let last = -100; for (const c of [990, 1048, 1094.5]) if (f >= c) last = c; W.wave = f - last < 22 ? (f - last) / 22 : -1; W.waveMax = 92; }
  if (id === 'twist') { W.tint = 0; }
  if (id === 'cross' || id === 'bye') W.barge = bargeAt(f);
  if (id === 'wed') W.barge = bargeAt(f);
  // 3D extruded text
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  if (id === 'intro') { const k = smooth(ramp(f, 160, 176)) * (1 - smooth(ramp(f, 262, 276))); T3.isl = { k, p: I(0, 30, 0), bill: true, pop: pk(k), ext: k };
    const kf = smooth(ramp(f, 280, 294)), ke = smooth(ramp(f, 292, 306)); T3.fr = { k: kf, p: [-14, 22, zN(-14) - 46], bill: true, pop: pk(kf), ext: kf }; T3.es = { k: ke, p: [24, 22, zS(24) + 44], bill: true, pop: pk(ke), ext: ke }; }
  if (id === 'size' && f < 336) { const k = 1 - smooth(ramp(f, 318, 334)); T3.fr = { k, p: [-14, 22, zN(-14) - 46], bill: true, pop: k, ext: k }; T3.es = { k, p: [24, 22, zS(24) + 44], bill: true, pop: k, ext: k }; }
  if (id === 'size') { const k = smooth(ramp(f, 346, 360)) * (1 - smooth(ramp(f, 414, 428))), n = Math.round(lerp(0, 200, smooth(ramp(f, 344, 405))) / 10) * 10; T3.n200 = { k, p: I(0, 24, 0), bill: true, text: '~' + n + ' m', pop: pk(k), ext: k }; }
  if (id === 'tennis') { const k = smooth(ramp(f, 966, 984)) * (1 - smooth(ramp(f, 1092, 1106))), y = Math.round(lerp(1659, 2026, smooth(ramp(f, 966, 1090)))); T3.yr = { k, p: [2, 44, ZC], bill: true, text: String(y), pop: pk(k), ext: k }; }
  W.t3 = T3;
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.6 : 0.8) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.14) => q(Math.abs(Math.sin(f * 0.25 + ph)) * h, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const FR = ['phFrA', 'phFrB', 'phFrC', 'phFrD', 'parisA', 'parisB', 'parisC'], ES = ['phEsA', 'phEsB', 'phEsC', 'phEsD', 'civB'], FRH = ['frNob1', 'frNob2', 'frNob3', 'frLady', 'frSold'], ESH = ['esNob1', 'esNob2', 'esNob3', 'esLady', 'esSold'];
const crowd = (T, f, add, list, n, x0, x1, side, o0, o1, seed, o = {}) => { const r = RNG(seed), placed = []; for (let i = 0; i < n; i++) { let x, oo, z, tries = 0; do { x = x0 + r() * (x1 - x0); oo = o0 + r() * (o1 - o0); z = (side < 0 ? zN(x) : zS(x)) + side * oo; tries++; } while (tries < 12 && placed.some(([a, b]) => Math.hypot(a - x, b - z) < 0.9)); placed.push([x, z]); const kid = r() < 0.15;
    const fl = o.flag && r() < 0.55; add(person(T, f, list[i % list.length], seed * 100 + i, [x, 3.0 + (o.hop && kid ? hop(f, i) : 0), z], { R: fl ? 'carry' : (i % 3 ? 'wave' : 'up'), prop: fl ? o.flag : undefined, wv: q(f * 0.3 + i, 1), expr: o.expr ? o.expr[i % o.expr.length] : ['laugh', 'grin', 'smile'][i % 3], facing: 0.2 * (r() - 0.5), kid }, o.s ? { s: o.s } : {})); } };
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 150) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  if (id === 'size' && f > 330) { const fa = (a) => { if (!a) return; const d = dist([a.x, a.y, a.z], C.pos); a.alpha = clamp((150 - d) / 40); if (a.alpha > 0.01) add(a); }; crowd(T, f, fa, FR, 14, -30, 40, -1, 2, 9, 31, { expr: ['shock', 'grin', 'smile'] }); crowd(T, f, fa, ES, 14, -30, 40, 1, 2, 9, 32, { expr: ['shock', 'grin', 'smile'] }); }
  if (id === 'treaty') { const sign = f > 560 && f < 604, cheer = f > 604;
    for (const [side, list, lead, pr] of [[-1, FRH, 'frNob1', 'quill'], [1, ESH, 'esNob1', 'scroll']]) for (let i = 0; i < 6; i++) { const x = [10.5, 8.6, 12.4, 7.0, 10.0, 13.6][i], z = ZC + side * [1.9, 2.6, 2.8, 3.6, 4.2, 3.9][i];
      add(person(T, f, i === 0 ? lead : list[i % 5], 7000 + (side > 0 ? 100 : 0) + i, [x, ISLY, z], { R: i === 0 && sign ? 'carry' : cheer ? 'up' : i % 2 ? 'hang' : 'wave', prop: i === 0 && sign ? pr : undefined, L: 'hang', wv: q(f * 0.25 + i, 1), expr: cheer ? 'laugh' : i === 0 ? (side < 0 ? 'grin' : 'stern') : 'smile', facing: -side * 0.3 })); }
    for (let i = 0; i < 8; i++) add(person(T, f, i % 2 ? 'frSold' : 'esSold', 7200 + i, [1.2 + Math.floor(i / 2) * 3.2, ISLY, ZC + (i % 2 ? -6.5 : 6.5)], { R: 'carry', prop: i % 2 ? 'flagFR' : 'flagES', expr: cheer ? 'laugh' : 'stern' })); }
  if (id === 'months' || id === 'tennis') { crowd(T, f, add, FR, 40, -16, 16, -1, 1.5, 11, 41, { flag: 'flagFR', hop: 1, expr: f > 840 && f < 884 ? ['laugh', 'grin'] : ['grin', 'smile'] }); crowd(T, f, add, ES, 40, -14, 18, 1, 1.5, 11, 42, { flag: 'flagES', hop: 1, expr: f > 915 && f < 958 ? ['laugh', 'grin'] : ['grin', 'smile'] }); }
  if (id === 'tennis') { const b = ballAt(f), hitFR = BALLK.some(([ff, s]) => s < 0 && Math.abs(f - ff) < 6), hitES = BALLK.some(([ff, s]) => s > 0 && Math.abs(f - ff) < 6);
    add(person(T, f, 'frTen', 7300, [-12, 3.0, zN(-12) - 12], { R: 'carry', prop: 'racket', expr: hitFR ? 'laugh' : 'grin', facing: 0.3, tilt: q(Math.sin(f * 0.08) * 3, 1) }, { s: 14 }), 900); add(person(T, f, 'esTen', 7301, [14, 3.0, zS(14) + 12], { R: 'carry', prop: 'racket', expr: hitES ? 'laugh' : 'grin', facing: -0.3, tilt: q(Math.sin(f * 0.08 + 1) * 3, 1) }, { s: 8 }), 900); }
  if (id === 'wed' || id === 'bye' || id === 'cross') { // courts on the island + crowds on both banks
    crowd(T, f, add, FRH, 26, -40, 30, -1, 2, 12, 51, { expr: ['laugh', 'grin', 'smile'] }); crowd(T, f, add, ESH, 26, -30, 40, 1, 2, 12, 52, { expr: ['laugh', 'grin', 'smile'] });
    const pr = f < 1346 ? [16, ISLY, ZC + 3.2 - (f > 1330 ? (f - 1330) * 0.12 : 0)] : null; if (id !== 'cross' && pr) { add(person(T, f, 'infanta', 7400, pr, { R: f > 1296 && f < 1330 ? 'wave' : 'hang', L: f > 1316 ? 'reach' : 'hang', prop: 'fan', wv: q(f * 0.25, 1), expr: f > 1300 ? 'nervous' : 'smile', facing: 0.4 }));
      add(person(T, f, 'esKing', 7401, [18.4, ISLY, ZC + 4.4], { R: f > 1300 ? 'wave' : 'hang', L: f > 1316 ? 'reach' : 'hang', wv: q(f * 0.2, 1), expr: f > 1294 ? 'pained' : 'grin', facing: -0.4 }));
      for (let i = 0; i < 5; i++) add(person(T, f, ESH[i], 7410 + i, [13 + i * 2.4, ISLY, ZC - 0.5 - (i % 2) * 1.4], { R: i % 2 ? 'wave' : 'hang', wv: q(f * 0.25 + i, 1), expr: f > 1300 ? 'nervous' : 'smile' })); }
    if (f >= 1346) { const b = bargeAt(f), bz = b.p[2]; add(person(T, f, 'infanta', 7400, [8, 1.0, bz - 1.2], { R: 'wave', prop: 'fan', wv: q(f * 0.3, 1), expr: f > 1400 ? 'laugh' : 'smile', facing: 0.2 }, { blob: false, s: 0.9 }));
      for (let i = 0; i < 4; i++) add(person(T, f, 'oarsman', 7420 + i, [8 + (i % 2 ? 1.0 : -1.0), 0.8, bz + 1.4 + Math.floor(i / 2) * 1.6], { R: 'carry', prop: 'oar', expr: 'grin', facing: 0 }, { s: 0.7, blob: false })); }
    add(person(T, f, 'frKing', 7430, [8.2, 3.0, zN(8) - 1.3], { R: f > 1380 ? 'wave' : 'hang', L: f > 1405 ? 'reach' : 'hang', wv: q(f * 0.3, 1), expr: f > 1400 ? 'laugh' : 'grin', facing: 0 }, { s: 0.95 }), 200);
    for (let i = 0; i < 6; i++) add(person(T, f, FRH[i % 5], 7440 + i, [0 + i * 3.2 + (i > 2 ? 3 : 0), 3.0, zN(8) - 4.5 - (i % 2) * 1.6], { R: i % 2 ? 'wave' : 'up', wv: q(f * 0.3 + i, 1), expr: 'laugh' }), 200);
    if (id === 'wed') for (let i = 0; i < 6; i++) add(person(T, f, i < 3 ? FRH[i] : ESH[i - 3], 7460 + i, [-24 + i * 3, ISLY, ZC + (i < 3 ? -9 : 9)], { R: 'wave', wv: q(f * 0.3 + i, 1), expr: 'laugh' })); }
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
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], cross: [0.2, 0.2, 0.47], cal: [0.27, 0.25, 0.32], ring: [0.27, 0.27, 0.45], pmap: [0.33, 0.33, 0.47], ball: [0.2, 0.2, 0.3], heart: [0.25, 0.25, 0.34] };
const fxAt = (f, T) => {
  const S = baseShot(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 14 } = o; let { sx = 0, sy = 0 } = o;
    if (o.at) { const pr = proj(C, o.at); if (!pr) return; [sx, sy] = pr; sy += o.dy || 0; }
    const th = 3 * Math.tan(C.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, C, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const wlabel = (key, text, f0, f1, pos, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { at: pos, s: 0.5, ...o });
  const big = (key, text, f0, f1, sy, s, col = '#ffd84a', sb = '', o = {}) => UI(key, (p) => T.fxBig(p, text, col, 210, '#241726', sb), f0, f1, { kind: 'big', sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 10, ...o });
  const crossN = (key, n, f0, f1, sy, lab = 'BORDER CHECKS', o = {}) => UI(key + n, (p) => T.fxCross(p, n, lab), f0, f1, { kind: 'cross', sy, s: 0.5, ...o });
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sub = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sub), f0, f1, { kind: 'plain', sy, s, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const pin = (key, text, f0, f1, pos, col = '#e8402a', sub = '', o = {}) => UI(key, (p) => T.fxMapPin(p, text, col, sub), f0, f1, { kind: 'pin', at: pos, s: 0.42, ...o });
  const days = (key, n, lab, col, sub, f0, f1, sy, o = {}) => UI(key + n, (p) => T.fxDays(p, n, lab, col, sub), f0, f1, { kind: 'counter', sy, s: 0.5, ...o });
  const cal = (mon, day, flip, f0, f1, sy, o = {}) => UI('cal' + mon + day + q(flip, 1), (p) => T.fxPCal(p, mon, day, mon === 'FEB' ? '#e2363b' : '#2f63e0', flip), f0, f1, { kind: 'cal', sy, s: 0.5, ...o });
  const ring = (k, mode, f0, f1, sy, o = {}) => UI('ring' + q(k, 1) + mode, (p) => T.fxMonths(p, k, mode), f0, f1, { kind: 'ring', sy, s: 0.5, ...o });
  // hook
  big('h1', 'THIS ISLAND', -1, 150, 0.7, 0.62, '#ffffff', 'SWITCHES COUNTRIES', { inF: 1 });
  if (id === 'hook') { const fl = ramp(f, 80, 96); cal(fl < 0.5 ? 'JAN' : 'FEB', fl < 0.5 ? 31 : 1, fl, -1, 153, -0.56, { inF: 1, outF: 6 });
    stamp('fr', 'FRENCH', 28, 98, 0.0, -0.22, '#2f63e0', { outF: 6 }); stamp('es', 'SPANISH!', 124, 156, 0.0, -0.22, '#e2363b', { outF: 4 }); }
  // intro
  if (id === 'intro') { UI('pm' + q(ramp(f, 204, 250), 1), (p) => T.fxPHMap(p, ramp(f, 204, 250)), 200, 276, { kind: 'pmap', sy: -0.42, s: 0.56 });
    }
  // size
  if (id === 'size') { if (f > 360 && f < 446) plain('tn', 'TINY!', 362, 446, -0.6, 0.6, '#ffd84a', 'SHORTER THAN 2 FOOTBALL PITCHES', { size: 130 });
    if (f > 446) { plain('pop', 'POPULATION: 0', 448, 486, 0.7, 0.58, '#ffffff', '', { size: 120, outF: 4 }); stamp('nb', 'NOBODY!', 458, 486, 0, -0.3, '#e2363b', { outF: 4 }); } }
  // treaty
  if (id === 'treaty') { stamp('yr', '1659', 488, 552, 0, 0.55, '#8a4a1a'); hand('pt', 'Treaty of the Pyrenees', 562, 626, 0.7, 0.62, { outF: 6 }); if (f > 600) stamp('wo', 'WAR OVER!', 606, 631, 0, -0.45, '#3a9a4a', { outF: 2 });
    pin('frside', 'FRANCE', 500, 600, I(9, 6.0, -3.6), '#2f63e0'); pin('esside', 'SPAIN', 506, 600, I(9, 6.0, 3.6), '#e2363b'); }
  // share
  if (id === 'share') { if (f > 640 && f < 700) { plain('sp', 'SPLIT IT?', 646, 690, 0.72, 0.6, '#ffffff', '', { size: 140 }); if (f > 662) UI('x' + q(ramp(f, 663, 672), 1), (p) => T.fxX(p, ramp(f, 663, 672)), 663, 690, { kind: 'stamp', sy: 0.05, s: 0.6 }); }
    pin('frl2', 'FRANCE', 652, 782, [-60, 6, zN(-60) - 12], '#2f63e0', '', { outF: 4 }); pin('esl2', 'SPAIN', 658, 782, [-60, 6, zS(-60) + 12], '#e2363b', '', { outF: 4 });
    if (f > 700) label('sh', 'SHARE IT!', 704, 782, 0, 0.72, 0.62, '#ffd84a', '#241726', 'BUT NOT AT THE SAME TIME', { outF: 4 }); if (f > 730) ring(-1, 'both', 734, 782, -0.5, { outF: 3 });
    }
  // months
  if (id === 'months') { if (f < 872) ring(7 + 5 * smooth(ramp(f, 790, 846)), 'fr', 783, 872, -0.5, { inF: 2, outF: 3 }); else ring(1 + 5 * smooth(ramp(f, 878, 922)), 'es', 872, 957, -0.5, { inF: 2, outF: 4 });
    if (f > 840 && f < 872) stamp('mf', 'FRENCH', 846, 872, 0, 0.62, '#2f63e0', { outF: 3 }); if (f > 922) stamp('me', 'SPANISH', 926, 957, 0, 0.62, '#e2363b', { outF: 4 }); }
  // tennis
  if (id === 'tennis') { const y = Math.round(lerp(1659, 2026, smooth(ramp(f, 962, 1100)))); plain('bf', 'BACK AND FORTH', 966, 1060, 0.74, 0.54, '#ffffff', '', { size: 110 }); if (f > 1060) label('sl', 'VERY SLOW TENNIS', 1066, 1111, 0, -0.62, 0.56, '#d4ec3a', '#241726', '6 MONTHS PER SHOT', { outF: 3 }); }
  // twist
  big('tw', "HERE'S THE TWIST", 1114, 1153, -0.42, 0.66, '#ffd84a', '', { outF: 4 });
  // royal wedding
  if (id === 'wed') { stamp('y60', '1660', 1158, 1220, 0, 0.55, '#8a2a4a'); UI('cr' + q(ramp(f, 1226, 1246), 1), (p) => T.fxCrowns(p, ramp(f, 1226, 1246)), 1222, 1262, { kind: 'pmap', sy: -0.45, s: 0.5, outF: 3 }); }
  if (id === 'bye') { pin('pp', 'SPANISH PRINCESS', 1278, 1347, I(16, 4.6, 3.2), '#e2363b', 'MARIA THERESA', { outF: 3 }); if (f > 1298) UI('sy', (p) => T.fxSay(p, 'GOODBYE, FATHER!'), 1300, 1347, { kind: 'say', at: I(17, 5.6, 3.6), s: 0.4, outF: 3 }); }
  if (id === 'cross') { if (f < 1405) plain('cr', 'CROSSING TO FRANCE...', 1354, 1408, 0.72, 0.56, '#8ab4ff', '', { size: 110, outF: 4 }); wlabel('kf', 'KING OF FRANCE', 1406, 1438, [8.2, 7.4, zN(8) - 1.3], '#ffd84a', '#241726', '', { s: 0.46 });
    if (f > 1418) UI('ht' + q(ramp(f, 1420, 1432), 1), (p) => T.fxPHeart(p, ramp(f, 1420, 1432)), 1420, 1440, { kind: 'heart', sy: -0.25, s: 0.5, outF: 1, inF: 2 }); }
  return out; };

// ---------- playback at the sped-up voice: new frame f maps to story frame f * KT ----------
const KT = 1.13; export const TOTAL = 1273; const g_ = (f) => Math.min(1435.9, f * KT);
export const DISS = DISS0.map(([a, b]) => [Math.floor(a / KT), Math.ceil(b / KT)]);
const shotAtN = (f) => shotAt(g_(f)), camAtN = (f) => camAt(g_(f)), dofAtN = (f) => dofAt(g_(f)), lightForN = (S, f) => lightFor(S, g_(f)), actorsAtN = (f, T) => actorsAt(g_(f), T), worldAtN = (f) => worldAt(g_(f)), fxAtN = (f, T) => fxAt(g_(f), T);
export { shotAtN as shotAt, camAtN as camAt, dofAtN as dofAt, lightForN as lightFor, actorsAtN as actorsAt, worldAtN as worldAt, fxAtN as fxAt, FPS };
