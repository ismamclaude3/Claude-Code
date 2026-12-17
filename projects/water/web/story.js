// "Your Glass of Water Is Older Than the Sun" (54.33 s after 1.25x; voice 0–1625; TOTAL 1650 @ 30)
// camera system = "taller": SEQS whose ranges run through the moving dissolves, harmonic Hermite + Gaussian smoothing
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 1650;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const bell = (f, a, b, c, d) => sm(f, a, b) * (1 - sm(f, c, d));
const off = (ox) => (x, y, z) => [x + ox, y, z];
const N = off(-6000), S_ = off(6000), E_ = off(12000), L = off(-12000), Q = off(-18000), D = off(18000), B = off(24000);

export const SHOTS = [
  { id: 'hook', a: 0, b: 101, light: 'kit', sets: ['kit'] },
  { id: 'cloud', a: 102, b: 255, light: 'neb', sets: ['neb'] },
  { id: 'grain', a: 256, b: 351, light: 'neb', sets: ['neb'] },
  { id: 'collapse', a: 352, b: 537, light: 'sol', sets: ['sol'] },
  { id: 'disk', a: 538, b: 631, light: 'sol', sets: ['sol'] },
  { id: 'lab', a: 632, b: 881, light: 'lab', sets: ['lab'] },
  { id: 'mol', a: 882, b: 989, light: 'mol', sets: ['mol'] },
  { id: 'comp', a: 990, b: 1095, light: 'lab', sets: ['lab'] },
  { id: 'paper', a: 1096, b: 1125, light: 'paper', sets: ['desk'] },
  { id: 'cold', a: 1126, b: 1212, light: 'nebC', sets: ['neb'] },
  { id: 'impact', a: 1213, b: 1356, light: 'ear', sets: ['ear'] },
  { id: 'beach', a: 1357, b: 1493, light: 'bch', sets: ['bch'] },
  { id: 'sip', a: 1494, b: 1649, light: 'kit', sets: ['kit'] },
];
// moving dissolves (both cameras keep travelling): [start, end, boundary]
const DISS0 = [[92, 112, 102], [342, 362, 352], [622, 642, 632], [874, 890, 882], [982, 998, 990], [1088, 1104, 1096], [1118, 1134, 1126], [1204, 1222, 1213], [1348, 1366, 1357], [1486, 1502, 1494]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B_] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B_) : Math.min(f, B_ - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights (clean + bright) ----------
const BASE = { az: 140, el: 40, sky: '#cfe4ff', ground: '#a89070', hemi: 1.0, hemiK: 0.24, env: 0.55, sun: '#fff4e4', sunI: 3.8, fog: '#c4d6ec', fogNear: 300, fogFar: 4000, skyTop: '#2a64cc', skyHor: '#bcd6f0', sunDisc: '#000000', sunSize: 0,
  sat: 1.14, gain: '#fffaf2', vig: 0.2, shadowExt: 20, bloom: 0.24, bloomT: 1.0, rim: 0.3, rimCol: '#fff0d8', ao: 0.6, expo: 1.0, ink: 0, cloudsOn: false };
const SPACE = { ...BASE, sky: '#c8c0ff', ground: '#3a2a6a', hemiK: 0.36, env: 0.45, sun: '#ffffff', sunI: 4.2, fog: '#000000', fogNear: 90000, fogFar: 200000, skyTop: '#05040f', skyHor: '#0c0a24', sat: 1.16, vig: 0.24, bloom: 0.32, bloomT: 0.95, rim: 0.7, rimCol: '#c8d8ff', expo: 1.0, shadowExt: 14 };
export const LIGHTS = {
  kit: { ...BASE, az: 150, el: 34, sky: '#fff4e0', ground: '#c8a07a', hemiK: 0.3, env: 0.6, sun: '#fff0d8', sunI: 3.6, fog: '#f4e8d8', fogNear: 60, fogFar: 400, skyTop: '#7ab0e8', skyHor: '#e8f2ff', sat: 1.16, gain: '#fff6ea', vig: 0.22, bloom: 0.18, bloomT: 1.05, rim: 0.35, rimCol: '#ffe8c8', ao: 0.6, expo: 0.92,
    points: [{ p: [-0.85, 2.45, 0], c: '#ffe8c8', i: 1.2, r: 6 }, { p: [0.85, 2.45, 0], c: '#ffe8c8', i: 1.2, r: 6 }] },
  neb: { ...SPACE, az: 60, el: 30, sun: '#fff4f8', sunI: 4.4 },
  nebC: { ...SPACE, az: 40, el: 26, sun: '#e8f2ff', sunI: 4.2, sky: '#b8d8ff', ground: '#2a3a7a', rimCol: '#a8d8ff' },
  sol: { ...SPACE, az: 230, el: 22, sun: '#ffe8d0', sunI: 3.6, sky: '#d8c8ff', ground: '#4a2a5a', hemiK: 0.4 },
  ear: { ...SPACE, az: 85, el: 20, shadowExt: 160, sun: '#fff2dc', sunI: 2.6, sky: '#a8b8e8', ground: '#2a2030', hemiK: 0.12, env: 0.25, rim: 0.4, bloom: 0.22 },
  lab: { ...BASE, az: 165, el: 38, sky: '#f4faff', ground: '#8aa0b0', hemiK: 0.34, env: 0.6, sun: '#fffaf0', sunI: 3.2, fog: '#eef6ff', fogNear: 60, fogFar: 300, skyTop: '#6aa8e8', skyHor: '#e8f4ff', sat: 1.16, gain: '#fbfdff', vig: 0.22, bloom: 0.16, bloomT: 1.05, rim: 0.3, rimCol: '#e8f4ff', ao: 0.6, expo: 0.92,
    points: [{ p: L(0, 4.2, 1), c: '#ffffff', i: 1.4, r: 10 }, { p: L(5.5, 3.2, -1.2), c: '#9ad8ff', i: 1.0, r: 5 }] },
  mol: { ...BASE, az: 120, el: 60, sky: '#d8f0ff', ground: '#1a4a90', hemiK: 0.4, env: 0.5, sun: '#ffffff', sunI: 3.6, fog: '#14509a', fogNear: 18, fogFar: 110, skyTop: '#062a6a', skyHor: '#1a62b0', sat: 1.16, vig: 0.24, bloom: 0.3, bloomT: 0.95, rim: 0.5, rimCol: '#d8f4ff', expo: 1.0, shadowExt: 10 },
  paper: { ...BASE, az: 100, el: 35, sky: '#fff0dc', ground: '#a88a6a', hemiK: 0.55, env: 0.4, sun: '#ffe8c8', sunI: 1.8, fog: '#e8d8c0', fogNear: 50, fogFar: 200, skyTop: '#e8d8c0', skyHor: '#e8d8c0', shadowExt: 4, vig: 0.26, bloom: 0.2, ao: 0.4,
    points: [{ p: D(1.6, 2.4, 1.6), c: '#ffd8a0', i: 1.2, r: 6 }] },
  bch: { ...BASE, az: 200, el: 30, sky: '#a8d0ff', ground: '#c8a070', hemiK: 0.2, env: 0.6, sun: '#fff2dc', sunI: 4.0, fog: '#8cc4f0', fogNear: 900, fogFar: 7000, skyTop: '#145ad0', skyHor: '#8cc8f4', sunDisc: '#fffbe8', sunSize: 0.006, sat: 1.24, vig: 0.22, bloom: 0.18, bloomT: 1.05, rim: 0.35, expo: 0.9, cloudsOn: true, cloudTint: '#ffffff' },
};
const lightFor = (S, f) => { const L_ = { ...LIGHTS[S.light] }; const C = camAt(f); L_.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 4, 40);
  if (S.id === 'collapse' || S.id === 'disk') { const ig = sm(f, 505, 520); L_.az = 230; L_.sunI = 2.4 + 2.2 * ig; L_.sun = ig > 0.5 ? '#fff0c8' : '#ffc8a0'; L_.shadowExt = 30; }
  if (S.id === 'impact') L_.shadowExt = 60; if (S.id === 'mol') L_.shadows = false; return L_; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
// paper: two pinned sketches (image half-height 0.8)
const PG = [D(-0.6, 1.6, 0.0), D(0.6, 1.6, 0.0)], alignP = (i, fov0, fov) => { const d = 0.8 / Math.tan(fov0 * Math.PI / 360), c = PG[i]; return { pos: [c[0], c[1], c[2] + d], look: c.slice(), fov, roll: 0 }; };
export const AER = { lab: { pos: L(2.6, 1.72, -0.2), look: L(2.6, 1.52, -4.9), fov: 44 }, cold: { pos: N(0.9, 2.4, 9.4), look: N(0.8, 1.3, 0), fov: 46 } };
const fovA = (f) => window.__AERSNAP ? 44 : 44 - 12 * sm(f, 1088, 1104), fovS = (f) => window.__AERSNAP ? 46 : 46 - 8 * sm(f, 1118, 1134);
const PSEQ = { r: [1104, 1118], k: [KS(1104, alignP(0, 44, 32).pos, alignP(0, 44, 32).look, 32), KS(1111, D(0.03, 1.62, 3.0), D(0, 1.58, 0), 46), KS(1118, alignP(1, 46, 46).pos, alignP(1, 46, 46).look, 46)] };
// moving things the camera follows
const CHUNK = (f) => { const u = clamp((f - 1166) / 100), e = u * u * (0.5 + 0.5 * u); return N(lerp(3.0, 40, e), lerp(3.4, 10, e), lerp(-5.5, -170, e)); };
const AST0 = (f) => { const s = [-196, 58, 372], d = norm([-0.42, 0.3, 0.86]), h = mul(d, 30 + 3.6 * 0.3), u = clamp((f - 1150) / 122), e = u * u * (0.35 + 0.65 * u); return E_(lerp(s[0], h[0], e), lerp(s[1], h[1], e), lerp(s[2], h[2], e)); };
const GLASS = [0.35, 1.201, 0.1];
const SEQS = [
  { id: 'K1', ids: ['hook'], r: [0, 112], k: [KS(0, [0.3, 1.66, 6.6], [0.0, 1.28, 0.4], 46), KS(34, [0.95, 1.56, 4.1], [-0.25, 1.42, -2], 44), KS(62, [0.95, 1.42, 1.8], [0.28, 1.12, 0.05], 42), KS(84, [0.56, 1.42, 0.64], [0.36, 1.19, 0.12], 40), KS(100, [0.37, 1.3, 0.16], [0.35, 1.19, 0.1], 40), KS(112, [0.356, 1.236, 0.116], [0.35, 1.18, 0.1], 40)] },
  { id: 'N1', ids: ['cloud', 'grain'], r: [92, 362], k: [KS(92, N(1.5, 9, 95), N(0, 3, 0), 54), KS(112, N(1.2, 7.2, 70), N(0, 2.2, 0), 52), KS(150, N(1.6, 1.95, 6.6), N(0.2, 1.15, 0.8), 46), KS(190, N(4.0, 2.5, 5.6), N(-0.6, 1.6, -3), 46),
    KS(226, N(1.2, 5.4, -16), N(-10, 5.0, -62), 50), KS(262, N(-7.4, 6.2, -56), N(-14, 5.4, -70), 46), KS(300, N(-9.4, 6.8, -62.4), N(-14, 6.0, -70), 42), KS(330, N(-5.4, 7.8, -57.5), N(-14, 5.2, -70), 46), KS(362, N(2, 13, -42), N(-14, 4.5, -70), 52)] },
  { id: 'S1', ids: ['collapse', 'disk'], r: [342, 642], k: [KS(342, S_(71, -30.8, 194), S_(60, -27.5, 154), 52), KS(362, S_(70, -31.6, 190), S_(60, -28, 150), 50), KS(400, S_(66, -22, 176), S_(10, -2, 30), 50), KS(440, S_(56, -6, 150), S_(0, 0, 0), 50), KS(480, S_(44, 8, 118), S_(0, 0, 0), 48),
    KS(510, S_(38, 12, 100), S_(0, 0, 0), 50), KS(545, S_(56, 14, 92), S_(0, 0, 0), 52), KS(580, S_(96, 10, 44), S_(0, 0, -6), 54), KS(612, S_(36, 100, 40), S_(0, 0, 0), 52), KS(642, S_(0, 170, 34), S_(0, 0, 0), 50)] },
  { id: 'L1', ids: ['lab'], r: [622, 890], k: [KS(622, L(0, 6.95, 0.53), L(0, 1.75, -0.5), 50), KS(642, L(0, 5.6, 0.29), L(0, 1.75, -0.5), 50), KS(672, L(1.4, 3.3, 4.8), L(0, 1.45, -0.4), 48), KS(720, L(-1.4, 2.3, 4.4), L(0, 1.6, -0.5), 44), KS(760, L(0.9, 2.05, 2.3), L(0.25, 1.85, -0.5), 40),
    KS(800, L(1.6, 2.1, 1.9), L(0.5, 1.8, -0.5), 40), KS(840, L(1.3, 2.0, 1.4), L(0.55, 1.76, -0.5), 38), KS(862, L(1.7, 1.75, 1.3), L(2.4, 1.3, -0.75), 44), KS(876, L(3.0, 1.66, 0.2), L(4.8, 1.65, -1.1), 44), KS(890, L(4.5, 1.65, -1.05), L(5.6, 1.62, -1.2), 44)] },
  { id: 'Q1', ids: ['mol'], r: [874, 998], k: [KS(874, Q(0.4, 2.2, 34), Q(0.4, 2.2, 0), 46), KS(890, Q(0.4, 2.2, 26), Q(0.4, 2.2, -10), 46), KS(930, Q(0.3, 2.3, -14), Q(0.55, 2.3, -52), 46), KS(965, Q(0.55, 2.4, -46.0), Q(0.6, 2.3, -52), 42), KS(998, Q(0.3, 2.6, -38), Q(0.6, 2.3, -52), 46)] },
  { id: 'L2', ids: ['comp'], r: [982, 1104], k: [KS(982, L(4.5, 1.65, -1.05), L(5.6, 1.62, -1.2), 44), KS(998, L(3.5, 1.75, -0.5), L(5.6, 1.6, -1.3), 46), KS(1030, L(0.9, 2.1, 2.6), L(2.9, 1.5, -3.6), 46), KS(1062, L(2.2, 1.85, 0.9), L(2.6, 1.5, -4.9), 44), KS(1088, AER.lab.pos, AER.lab.look, 44)] },
  { id: 'N2', ids: ['cold'], r: [1134, 1222], k: [KS(1134, AER.cold.pos, AER.cold.look, 38), KS(1160, N(3.8, 2.1, 3.8), N(2.7, 1.7, -0.5), 42), KS(1186, N(4.0, 3.2, 2.8), CHUNK(1192), 46), KS(1204, add3(CHUNK(1204), [-3.2, 2.0, 12]), CHUNK(1212), 46), KS(1222, add3(CHUNK(1222), [-3.0, 1.8, 11]), CHUNK(1232), 46)] },
  { id: 'E1', ids: ['impact'], r: [1204, 1366], k: [KS(1204, E_(-188.8, 43.6, 350), AST0(1214), 50), KS(1222, E_(-186.5, 44.6, 346), AST0(1236), 50), KS(1248, add3(AST0(1248), [-6, 7, 26]), AST0(1262), 50), KS(1272, E_(-48, 30, 118), E_(-12, 9, 26), 50),
    KS(1300, E_(6, 28, 96), E_(0, 0, 0), 50), KS(1330, E_(52, 26, 112), E_(0, 0, 0), 50), KS(1348, E_(46, 22, 102), E_(0, 1, 0), 50), KS(1366, E_(43, 20, 96), E_(0, 2, 0), 50)] },
  { id: 'B1', ids: ['beach'], r: [1348, 1502], k: [KS(1348, B(0, 46, 34), B(0, 0, -40), 54), KS(1366, B(0.5, 30, 28), B(0, 0, -30), 52), KS(1398, B(1.5, 5.5, 13.5), B(0, 2, -20), 48), KS(1430, B(-2.5, 3.0, 8.5), B(-6, 1.6, -20), 46), KS(1458, B(3.4, 2.2, 6.6), B(0, 1.2, 0.2), 44),
    KS(1486, B(-1.6, 1.6, -3.6), B(-4.5, 0.6, -24), 44), KS(1502, B(-2.0, 0.85, -7.2), B(-3.4, 0.05, -14), 42)] },
  { id: 'K2', ids: ['sip'], r: [1486, 1650], k: [KS(1486, [0.356, 1.236, 0.116], [0.35, 1.18, 0.1], 40), KS(1502, [0.37, 1.32, 0.2], [0.35, 1.19, 0.1], 40), KS(1526, [0.95, 1.5, 3.5], [-0.3, 1.1, 0.9], 42), KS(1556, [0.6, 1.55, 3.9], [-0.4, 1.15, 0.7], 44),
    KS(1582, [0.55, 1.5, 0.95], [0.35, 1.16, 0.1], 42), KS(1612, [0.375, 1.35, 0.19], [0.35, 1.19, 0.1], 40), KS(1650, [0.356, 1.30, 0.125], [0.35, 1.19, 0.1], 40)] },
];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B_ = K[i + 1], h = B_.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B_);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), Nx = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (Nx[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), Ln = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, Ln)), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
const camG = (Dq, f) => { const [a, b] = Dq.r, R = 12, sg = 4.6; let w = 0; const acc = { pos: [0, 0, 0], dir: [0, 0, 0], ld: 0, fov: 0 };
  for (let j = -R; j <= R; j++) { const g = f + j; if (g < a || g > b) continue; const k = Math.exp(-(j * j) / (2 * sg * sg)), c = camSmooth(Dq, g), d = sub(c.look, c.pos), l = Math.hypot(...d); w += k;
    for (let i = 0; i < 3; i++) { acc.pos[i] += c.pos[i] * k; acc.dir[i] += d[i] / l * k; } acc.ld += Math.log(l) * k; acc.fov += c.fov * k; }
  const P = acc.pos.map((v) => v / w); return { pos: P, look: add3(P, mul(norm(acc.dir), Math.exp(acc.ld / w))), fov: acc.fov / w, roll: 0 }; };
const nearFor = (id, c) => { if (id === 'hook' || id === 'sip') return dist(c.pos, GLASS) < 0.5 ? 0.004 : 0.03; if (id === 'paper') return 0.02; if (id === 'lab' || id === 'comp') return 0.02; if (id === 'mol') return 0.05; return 0.08; };
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.02, far: 12000, ...window.__CAM }; const S = shotAt(f);
  if (S.id === 'paper') { const c = f <= 1104 ? alignP(0, 44, fovA(f)) : f >= 1118 ? alignP(1, 46, fovS(f)) : camSmooth(PSEQ, f); c.far = 300; c.near = 0.02; return c; }
  if (S.id === 'comp' && f >= 1088) return { pos: AER.lab.pos.slice(), look: AER.lab.look.slice(), fov: fovA(f), roll: 0, far: 400, near: 0.02 };
  if (S.id === 'cold' && f <= 1134) return { pos: AER.cold.pos.slice(), look: AER.cold.look.slice(), fov: fovS(f), roll: 0, far: 6000, near: 0.08 };
  const Dq = seqOf(S.id), c = camG(Dq, f); const close = (S.id === 'hook' || S.id === 'sip') && dist(c.pos, GLASS) < 0.5;
  const dr = close ? 0.0008 : ['lab', 'comp', 'hook', 'sip'].includes(S.id) ? 0.006 : ['collapse', 'disk', 'impact'].includes(S.id) ? 0.06 : 0.015; c.pos = [c.pos[0] + dr * Math.sin(f * 0.07), c.pos[1] + dr * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + dr * Math.cos(f * 0.061)];
  const bl = (P, Lk, fv, w) => { if (w <= 0) return; c.pos = c.pos.map((v, i) => lerp(v, P[i], w)); c.look = c.look.map((v, i) => lerp(v, Lk[i], w)); c.fov = lerp(c.fov, fv, w); };
  if (S.id === 'comp' && f >= 1070) bl(AER.lab.pos, AER.lab.look, 44, sm(f, 1070, 1088)); if (S.id === 'cold' && f < 1150) bl(AER.cold.pos, AER.cold.look, 38, 1 - sm(f, 1134, 1150));
  c.near = nearFor(S.id, c); c.far = ['kit', 'lab', 'desk'].includes(S.sets[0]) ? 400 : 12000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0]; c.glitch = 0;
  if (shotAt(f).id === 'collapse') c.flash = 0.22 * Math.exp(-Math.max(0, f - 505) / 4) * (f >= 505 ? 1 : 0);
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = 0.015; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 40) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 30)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0; const focus = dist(C.pos, C.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if (S.id === 'lab' && f > 780 && f < 850) k = 1.2; if (S.id === 'mol' && f > 940) k = 1.0; if (S.id === 'sip' && f > 1515 && f < 1570) k = 1.0; if (S.id === 'beach' && f > 1440 && f < 1475) k = 0.8; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }, t = f / 30; W.dust = 0; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.2, 0.02, 0.1];
  if (id === 'hook' || id === 'sip') { W.kit = { spark: 0.35 + (id === 'sip' ? 0.6 * sm(f, 1560, 1600) - 0.96 * sm(f, 1588, 1604) : 0.3 * sm(f, 60, 100)), stars: id === 'sip' ? sm(f, 1562, 1598) * 0.9 : 0, sun: id === 'sip' ? sm(f, 1600, 1618) : 0 }; const dk = id === 'sip' ? 1 - sm(f, 1576, 1600) : 1; W.dust = 0.06 * dk; W.mote = 0.004 * dk; W.moteBox = 3; W.moteCol = '#fff4dc'; }
  if (S.sets.includes('neb')) { const U = {}; if (id === 'cloud') U.ice = 0; if (id === 'grain') { U.ice = sm(f, 300, 336); U.lift = bell(f, 322, 338, 400, 410); }
    if (id === 'cold') { U.ice = 1; U.thermo = true; U.temp = 1 - sm(f, 1140, 1178); U.gold = sm(f, 1168, 1196); U.chunk = CHUNK(f).map((v, i) => i === 0 ? v + 6000 : v); } W.neb = U; W.dust = 0.25; W.mote = 0.02; W.moteBox = 16; W.moteCol = '#d8e8ff'; W.fall = 0.01; W.wind = [0.4, 0.1, 0.3]; }
  if (S.sets.includes('sol')) W.sol = { col: sm(f, 380, 470), heat: sm(f, 470, 505), ign: sm(f, 505, 512), flash: 0.7 * bell(f, 503, 506, 508, 522), wave: clamp((f - 505) / 70), flat: sm(f, 530, 600), form: sm(f, 575, 625) };
  if (S.sets.includes('ear')) W.ear = { ocean: sm(f, 1296, 1326), steam: sm(f, 1275, 1330) };
  if (S.sets.includes('lab')) { const spin = f < 760 ? -0.045 * (760 - f) * (1 - sm(f, 690, 760)) : 0; W.lab = { spin, tilt: -Math.PI / 2 * (1 - sm(f, 640, 700)), cut: sm(f, 788, 802), neut: clamp((f - 822) / 18), tip: sm(f, 852, 868),
    noScale: id === 'comp', tubes: id === 'comp' ? [1.55 * sm(f, 1006, 1050), 0.75 * sm(f, 1006, 1036), sm(f, 1060, 1068)] : [0, 0, 0] }; }
  if (S.sets.includes('mol')) W.mol = { glow: 0.4 + 0.6 * sm(f, 930, 960) };
  if (S.sets.includes('bch')) W.bch = { gold: sm(f, 1392, 1430) };
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  const Cm = camAt(f), fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), th = Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625;
  const inFrame = (p, half) => { const d = sub(p, Cm.pos), z = dot(d, fw); if (z < 0.05) return 0; const x = Math.abs(dot(d, rt) / (z * tw)) + half / (z * tw), y = Math.abs(dot(d, up) / (z * th)) + 0.4 * half / (z * th); return (1 - sm(x, 0.82, 0.92)) * (1 - sm(y, 0.84, 0.94)); };
  const t3 = (id_, a, b, p, extra = {}) => { if (f < a || f > b) return; const half = (extra.half ?? 10); const k = sm(f, a, a + 12) * (1 - sm(f, b - 10, b)) * inFrame(p, half); if (k < 0.002) return; T3[id_] = { k, p, bill: true, pop: pk(k), ext: k, ...extra }; };
  if (id === 'cloud') t3('gas', 170, 250, N(-7, 7.5, -26), { half: 7 }); if (id === 'grain') t3('ice', 304, 336, N(-14, 9.6, -66), { half: 1.5 });
  if (id === 'collapse') { t3('bya', 362, 436, S_(0, 52, 0), { half: 50 }); t3('sun', 514, 537, S_(0, 22, 0), { half: 25 }); } if (id === 'disk') t3('sun', 538, 566, S_(0, 22, 0), { half: 25 });
  if (id === 'lab') { t3('h2o', 748, 784, L(0, 2.75, -0.5), { half: 0.6 }); t3('d', 856, 880, L(0.55, 2.35, -0.5), { half: 0.5 }); }
  if (id === 'cold') t3('cold', 1140, 1196, N(2.9, 3.1, -0.5), { half: 1.6 }); if (id === 'beach') t3('half', 1392, 1484, B(-12, 8, -46), { half: 18 });
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 1, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const shiver = (f, seed) => ({ tilt: q(0.04 * Math.sin(f * 1.7 + seed), 2), headTilt: q(0.03 * Math.sin(f * 2.3 + seed), 2), bob: 0, blink: blinkAt(f, seed) });
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return R(T, who, o2, pos, extra); };
const GY = 0.0;
const actorsAt = (f, T) => { if (typeof window !== 'undefined' && window.NOACT) return []; const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), add = (a, far = 260) => { if (a && dist([a.x, a.y, a.z], Cm.pos) < far) out.push(a); };
  if (id === 'hook') { const pt = f > 44 && f < 90; add(person(T, f, 'wK', 801, [-0.35, GY, 1.3], { R: pt ? 'point' : 'wave', L: f > 20 ? 'hip' : 'hang', expr: f > 50 ? 'shock' : 'grin', facing: 0.45 }, { s: 0.78 }));
    add(person(T, f, 'wG', 802, [-1.15, GY, 1.0], { R: f > 50 ? 'temple' : 'wave', L: 'hip', expr: f > 50 ? 'shock' : 'laugh', facing: 0.5 }, { s: 0.86 }));
    add(person(T, f, 'wD', 803, [1.2, GY, 1.0], { R: 'carry', prop: 'mug', L: f > 56 ? 'scratch' : 'hang', expr: f > 56 ? 'nervous' : 'smile', facing: -0.55 })); }
  if (id === 'sip') { const sip = f > 1518 && f < 1560; add(person(T, f, 'wK', 811, [-0.3, GY, 1.3], { R: sip ? 'carry' : 'thumb', prop: sip ? 'sip' : undefined, L: 'hip', expr: sip ? 'relief' : f > 1560 ? 'shock' : 'grin', facing: 0.3 }, { s: 0.78 }));
    add(person(T, f, 'wG', 812, [-1.1, GY, 1.0], { R: f > 1570 ? 'point' : 'wave', L: 'hang', expr: f > 1570 ? 'shock' : 'laugh', facing: 0.5 }, { s: 0.86 }));
    add(person(T, f, 'wD', 813, [1.15, GY, 1.0], { R: 'carry', prop: 'mug', L: f > 1570 ? 'up' : 'hang', expr: f > 1570 ? 'laugh' : 'smile', facing: -0.5 })); }
  if (id === 'cloud') { const r = (seed, p, o) => add(person(T, f, o.who, seed, p, { ...shiver(f, seed), ...o.o }));
    r(821, N(-1.5, GY, 1.0), { who: 'wA1', o: { R: f > 196 ? 'point' : 'cross', L: 'cross', expr: 'nervous', facing: 0.4 } }); r(822, N(0.5, GY, 1.9), { who: 'wA2', o: { R: 'cross', L: 'cross', expr: f > 176 ? 'shock' : 'nervous', facing: -0.1 } });
    r(823, N(2.1, GY, 0.4), { who: 'wA3', o: { R: f > 206 ? 'wave' : 'cross', L: 'cross', expr: 'grin', facing: -0.4 } }); }
  if (id === 'grain') { const ice = sm(f, 300, 336), lift = bell(f, 322, 338, 400, 410); add(person(T, f, 'wA1', 831, N(-14.2, 3 + 2.6 + 0.55 * ice + 2.6 * lift - 0.04, -69.6), { R: f > 312 ? 'up' : 'point', L: f > 312 ? 'up' : 'hip', expr: f > 300 ? 'shock' : 'grin', facing: 0.3 }, { ground: 3 + 2.6 + 0.55 * ice + 2.6 * lift - 0.04 })); }
  if (id === 'collapse' || id === 'disk') { const ig = f > 503 && f < 560; const P3 = [[66.4, 179.6, 'wA1', 0.3], [68.6, 181.0, 'wA2', 0.1], [70.6, 179.2, 'wA3', -0.2]];
    P3.forEach(([x, z, who, fc], i) => add(person(T, f, who, 841 + i, S_(x, -34, z), { R: ig ? 'shield' : i === 0 ? 'point' : f > 440 ? 'up' : 'hang', L: ig ? 'shield' : i === 2 ? 'wave' : 'hang', expr: ig ? 'shock' : f > 440 ? 'shock' : 'grin', facing: fc }, { ground: -34 }), 400)); }
  if (id === 'lab') { add(person(T, f, 'wS1', 851, L(-1.35, GY, 0.15), { R: f < 694 ? 'scratch' : f > 780 ? 'point' : 'palm', L: 'hip', expr: f < 694 ? 'nervous' : f > 830 ? 'shock' : 'grin', facing: 0.5 }));
    add(person(T, f, 'wS2', 852, L(-1.0, GY, -1.95), { R: 'carry', prop: 'clipW', L: f > 720 ? 'point' : 'hang', expr: f > 852 ? 'laugh' : 'smile', facing: -0.6 }));
    add(person(T, f, 'wK', 853, L(-0.7, GY, 1.35), { R: f > 634 && f < 690 ? 'scratch' : f > 852 ? 'up' : 'hip', L: f > 852 ? 'up' : 'hang', prop: 'goggles', expr: f > 836 ? 'shock' : 'grin', facing: 0.25 }, { s: 0.78 })); }
  if (id === 'comp') { add(person(T, f, 'wS1', 861, L(0.55, GY, -3.6), { R: f > 1040 ? 'point' : 'palm', L: 'hip', expr: f > 1050 ? 'shock' : 'grin', facing: 0.5 }));
    add(person(T, f, 'wS2', 862, L(4.5, GY, -3.9), { R: 'carry', prop: 'clipW', L: f > 1060 ? 'temple' : 'hang', expr: f > 1060 ? 'shock' : 'smile', facing: -0.5 }));
    add(person(T, f, 'wK', 863, L(1.0, GY, -2.2), { R: f > 1066 ? 'up' : 'point', L: f > 1066 ? 'up' : 'hang', prop: 'goggles', expr: f > 1060 ? 'laugh' : 'grin', facing: 0.35 }, { s: 0.78 })); }
  if (id === 'cold') { const r = (seed, p, o) => add(person(T, f, o.who, seed, p, { ...shiver(f, seed), ...o.o }));
    r(871, N(-1.3, GY, 1.0), { who: 'wA1', o: { R: 'cross', L: 'cross', expr: 'pained', facing: 0.4 } }); r(872, N(0.2, GY, 1.6), { who: 'wA2', o: { R: f > 1150 ? 'point' : 'cross', L: 'cross', expr: 'nervous', facing: 0.3 } });
    r(873, N(1.5, GY, 0.9), { who: 'wA3', o: { R: f > 1176 ? 'up' : 'cross', L: 'cross', expr: f > 1176 ? 'shock' : 'nervous', facing: -0.3 } }); }
  if (id === 'impact') { const P3 = [[-191.6, 338.4, 'wA1', 0.3], [-189.4, 340.0, 'wA2', 0.05], [-187.4, 337.8, 'wA3', -0.3]];
    P3.forEach(([x, z, who, fc], i) => add(person(T, f, who, 881 + i, E_(x, 41, z), { R: i === 1 ? 'up' : 'point', L: i === 1 ? 'up' : 'hip', expr: i === 2 ? 'shock' : 'laugh', facing: fc }, { ground: 41 }), 300)); }
  if (id === 'beach') { add(person(T, f, 'wK', 891, B(-1.4, GY, 1.3), { R: f > 1420 ? 'point' : 'wave', L: 'hip', expr: f > 1400 ? 'shock' : 'grin', facing: -0.2 }, { s: 0.78 }));
    add(person(T, f, 'wG', 892, B(-3.0, GY, 0.5), { R: f > 1440 ? 'up' : 'palm', L: f > 1440 ? 'up' : 'hang', expr: 'laugh', facing: 0.1 }, { s: 0.86 }));
    add(person(T, f, 'wD', 893, B(1.6, GY, 1.0), { R: f > 1410 ? 'shield' : 'carry', prop: f > 1410 ? undefined : 'mug', L: 'hang', expr: f > 1430 ? 'shock' : 'smile', facing: -0.3 }));
    add(person(T, f, 'wS1', 894, B(3.4, GY, 0.1), { R: 'point', L: 'carry', prop: 'clipW', expr: 'grin', facing: -0.5 })); }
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
  const gauge = (key, lv, title, val, f0, f1, sy, col) => { if (f < f0 || f > f1) return; UI(key + q(lv, 2) + val, (p) => T.fxGauge(p, lv, title, val, col), f0, f1, { kind: 'card', sy, s: 0.48 }); };
  if (id === 'hook') { plain('ol', 'OLDER THAN THE SUN?!', 44, 98, 0.74, 0.44, '#ffd84a', '', { size: 120 }); }
  if (id === 'cloud') { label('bs', 'BEFORE THE SUN', 104, 150, 0, 0.74, 0.46, '#2a2a6a', '#ffd84a', '4.6 BILLION YEARS AGO'); hand('fc', 'a huge, freezing cloud', 172, 244, -0.7, 0.56);
    if (f > 150 && f < 250) for (let i = 0; i < 3; i++) { const k = ((f - 150) / 26 + i * 0.37) % 1; const P = [N(-1.5, 1.62, 1.3), N(0.5, 1.62, 2.2), N(2.1, 1.62, 0.7)][i]; push(FX('br' + i + q(k, 1), (p) => T.fxBreath(p, k), add3(P, [0.12, 0.1 * k, 0.1]), 0.26, { face: 'cam' })); } }
  if (id === 'grain') { label('dg', 'TINY DUST GRAIN', 262, 302, 0, 0.76, 0.42, '#3a2a6a', '#ffffff'); stamp('ic', 'ICE!', 308, 336, 0, -0.62, '#2f8ad8'); label('ro', 'ROCK CORE + ICE COAT', 330, 352, 0, -0.74, 0.42, '#1f6ab8', '#ffffff'); }
  if (id === 'collapse') { stat('by', (4.5 * sm(f, 366, 404)).toFixed(1), 'BILLION YEARS AGO', 362, 438, 0.7, '#ffd84a', { s: 0.5 }); stamp('cl', 'COLLAPSE!', 440, 470, 0, -0.62, '#e8602a'); label('hot', 'SO HOT IT LIT UP', 484, 512, 0, -0.72, 0.44, '#e8602a', '#ffffff'); }
  if (id === 'disk') { label('dk', 'LEFTOVERS → FLAT DISK', 550, 590, 0, 0.76, 0.42, '#2a2a6a', '#ffffff'); stamp('pl', 'PLANETS!', 600, 628, 0, -0.62, '#2fae4a'); }
  if (id === 'lab') { if (f > 638 && f < 690) push(FX('qm' + q((f - 638) / 52, 1), (p) => T.fxQ(p, (f - 638) / 52), L(-1.05, 2.25, 0.3), 0.38, { face: 'cam' }));
    label('hv', 'HEAVY WATER', 700, 744, 0, 0.76, 0.46, '#1f6ab8', '#ffffff'); label('pr', 'HYDROGEN: 1 PROTON', 790, 826, 0, -0.74, 0.42, '#e2363b', '#ffffff'); label('nt', '+1 NEUTRON', 828, 858, 0, -0.74, 0.46, '#4a5260', '#ffd84a', 'EXTRA PARTICLE'); }
  if (id === 'mol') { stat('n', '1 IN 3,000', 'IS HEAVY WATER', 914, 984, 0.68, '#ffd84a', { s: 0.52 }); label('sw', 'IN SEAWATER', 888, 914, 0, 0.74, 0.44, '#1f6ab8', '#ffffff'); }
  if (id === 'comp') { label('oc', 'OUR OCEANS', 1004, 1030, 0, 0.76, 0.44, '#1f6ab8', '#ffffff'); label('ys', 'YOUNG SOLAR SYSTEM: MAX', 1044, 1074, 0, 0.76, 0.4, '#6a3ab8', '#ffffff'); stamp('tm', 'TOO MUCH!', 1066, 1092, 0, -0.62, '#e2363b'); }
  if (id === 'cold') { stamp('ce', 'COLD ENOUGH!', 1176, 1208, 0, -0.62, '#2f8ad8'); hand('mk', 'heavy water forms on the ice', 1150, 1200, 0.74, 0.5); }
  if (id === 'impact') { label('la', 'LATER...', 1222, 1252, 0, 0.76, 0.46, '#2a2a3a', '#ffffff'); stamp('cr', 'CRASH!', 1266, 1292, 0, -0.62, '#e8602a'); label('aw', 'ANCIENT WATER DELIVERED', 1306, 1346, 0, -0.74, 0.42, '#1f6ab8', '#ffffff'); }
  if (id === 'beach') { gauge('g', 0.5 * sm(f, 1396, 1428), 'OLDER THAN THE SUN', 'UP TO 50%', 1394, 1484, -0.66, '#ffc830'); }
  if (id === 'sip') { plain('ns', 'YOUR NEXT SIP...', 1508, 1552, 0.74, 0.46, '#ffffff'); stamp('is', 'ICE FROM SPACE!', 1560, 1600, 0, -0.62, '#2f8ad8'); plain('ot', 'OLDER THAN THE SUN', 1606, 1650, 0.74, 0.46, '#ffd84a'); }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
