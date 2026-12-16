// "The Laughter Epidemic" -- Tanganyika 1962 (60.9 s, 1828 frames @ 30 fps).
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
import * as THREE from './lib/three.module.js';
const FPS = 30, TOTAL0 = 1828;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); };
const lakeX = (z) => 1500 + 220 * Math.sin(z * 0.0017) + 120 * Math.sin(z * 0.0045 + 1);
const hY = (x, z) => { const r = Math.hypot(x, z); let y = 34 * Math.sin(x * 0.006 + 0.4) * Math.cos(z * 0.005) + 18 * Math.sin(x * 0.013 + z * 0.009) + 9 * Math.sin(x * 0.031 - z * 0.022) + 66;
  y *= sst(70, 260, r); const d = x - lakeX(z); if (d > -260) y = y * (1 - sst(-260, 0, d)) - 8 * sst(-40, 60, d); return y; };
const DESK = []; for (let r_ = 0; r_ < 3; r_++) for (let c = 0; c < 5; c++) DESK.push([-10 + c * 5, -36 - 1.6 + r_ * 2.4 + 0.8]);
const TREE = [12, 2];
const ROADC = new THREE.CatmullRomCurve3([[40, 0], [120, 30], [220, 10], [330, -60]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.3), ROADL = ROADC.getLength();
const onRoad = (s, o) => { o *= 1 - 0.45 * smooth(clamp(1 - Math.abs(s - 2.5) / 6)); if (s < 0) return [40 + s, 0.1, o]; const u = Math.min(1, s / ROADL), p = ROADC.getPointAt(u), t = ROADC.getTangentAt(u), x = p.x - t.z * o, z = p.z + t.x * o; return [x, s < 1.5 ? 0.1 + 0.1 * s / 1.5 : gY(x, z) + 0.03, z]; };

const gY = (x, z) => { const N = 280, S = 6000, c = S / N, fx = (x + S / 2) / c, fz = (z + S / 2) / c, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, X = (k) => -S / 2 + k * c;
  const y00 = hY(X(i), X(j)), y10 = hY(X(i + 1), X(j)), y01 = hY(X(i), X(j + 1)), y11 = hY(X(i + 1), X(j + 1));
  const m = u + v < 1 ? y00 + u * (y10 - y00) + v * (y01 - y00) : y11 + (1 - u) * (y01 - y11) + (1 - v) * (y10 - y11); return Math.max(m, hY(x, z) + 0.18); };

export const SHOTS = [
  { id: 'hook', a: 0, b: 168, light: 'day', sets: ['tz'] },
  { id: 'where', a: 169, b: 392, light: 'day', sets: ['tz'] },
  { id: 'three', a: 393, b: 493, light: 'day', sets: ['tz'] },
  { id: 'spread', a: 494, b: 663, light: 'day', sets: ['tz'] },
  { id: 'dur', a: 664, b: 792, light: 'day', sets: ['tz'] },
  { id: 'teach', a: 793, b: 909, light: 'day', sets: ['tz'] },
  { id: 'close', a: 910, b: 1012, light: 'day', sets: ['tz'] },
  { id: 'went', a: 1013, b: 1067, light: 'day', sets: ['tz'] },
  { id: 'jump', a: 1068, b: 1161, light: 'aer', sets: ['tz'] },
  { id: 'thous', a: 1162, b: 1319, light: 'aer', sets: ['tz'] },
  { id: 'doc', a: 1320, b: 1371, light: 'day', sets: ['tz'] },
  { id: 'twist', a: 1372, b: 1410, light: 'gold', sets: ['tz'] },
  { id: 'notl', a: 1411, b: 1473, light: 'gold', sets: ['tz'] },
  { id: 'sympt', a: 1474, b: 1588, light: 'dusk', sets: ['tz'] },
  { id: 'expl', a: 1589, b: 1827, light: 'dusk', sets: ['tz'] },
];
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => baseShot(f);
const DAY = { az: 120, el: 52, sky: '#a8c8ee', ground: '#6a5a3a', hemi: 1.0, hemiK: 0.14, env: 0.5, sun: '#fff0d0', sunI: 4.0, fog: '#b8cfe6', fogNear: 400, fogFar: 6000, skyTop: '#1d5ccc', skyHor: '#a8c9ee', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.15, gain: '#fffaf0', vig: 0.2, shadowExt: 40, bloom: 0.22, bloomT: 1.05, rim: 0.2, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0 };
export const LIGHTS = {
  day: DAY, aer: { ...DAY, fogNear: 1500, fogFar: 9000, sat: 1.32 },
  night: { ...DAY, az: 200, el: 40, sky: '#1a2a52', ground: '#1a1a2a', hemi: 0.55, sun: '#a8c0ff', sunI: 0.7, fog: '#14203a', fogFar: 2500, skyTop: '#060c22', skyHor: '#1a2a52', sunDisc: '#f0f4ff', sunSize: 0.004, stars: 1, gain: '#d8e4ff', sat: 1.05, vig: 0.4, hemiK: 0.3, bloom: 0.4, bloomT: 0.85, rimCol: '#8ab0ff' },
  gold: { ...DAY, az: 250, el: 12, sky: '#f0b890', sun: '#ffb070', sunI: 2.3, fog: '#e8c0a8', fogFar: 5000, skyTop: '#4a5ab0', skyHor: '#ffc890', sunDisc: '#ffe0b0', sunSize: 0.006, gain: '#fff2e4', rimCol: '#ffb070', rim: 0.45, bloom: 0.34, bloomT: 0.95, expo: 1.02, cloudTint: '#f0a8a0', hemiK: 0.18 },
  dusk: { ...DAY, az: 260, el: 16, sky: '#f0c8a8', ground: '#8a6a50', sun: '#ffc890', sunI: 2.4, fog: '#f0d0b8', fogFar: 4500, skyTop: '#5a6ab8', skyHor: '#ffd8b0', sunDisc: '#fff0d0', sunSize: 0.005, gain: '#fff4e8', rimCol: '#ffc890', rim: 0.4, bloom: 0.32, bloomT: 0.95, sat: 1.14, hemiK: 0.18 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
const lightFor = (S, f) => { const C = camAt(f); let L = { ...LIGHTS[S.light] };
  if (S.id === 'dur') { const k = smooth(ramp(f, 668, 702)) * (1 - smooth(ramp(f, 744, 780))); L = mixL(DAY, LIGHTS.night, k); }
  if (S.id === 'twist') L = mixL(DAY, LIGHTS.gold, smooth(ramp(f, 1372, 1392))); if (S.id === 'sympt' && f < 1500) L = mixL(LIGHTS.gold, LIGHTS.dusk, smooth(ramp(f, 1474, 1498)));
  if (S.light === 'day' || S.light === 'aer') { const kk = clamp(Math.log(Math.max(C.pos[1], 20) / 60) / Math.log(1500 / 60)); L.fogNear = lerp(400, 3000, kk); L.fogFar = lerp(6000, 16000, kk); }
  if (C.pos[1] > 300) L.cloudsOn = false;
  L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 10, 300); return L; };
// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const SEQS = [{ id: 'ALL', ids: SHOTS.map((x) => x.id), r: [0, TOTAL0 - 1], logy: true, k: [
  KS(0, [-0.7, 1.75, -31.3], [0, 1.55, -34.45], 44), KS(60, [-1.0, 2.2, -28.4], [0, 1.4, -35], 50), KS(118, [-1, 4, -14], [0, 2.0, -36], 52), KS(168, [-22, 30, 30], [0, 0, -10], 54),
  KS(240, [-150, 150, 250], [0, 10, 0], 50), KS(320, [-300, 240, 400], [150, 20, -60], 50), KS(388, [-330, 260, 420], [200, 20, -60], 50),
  KS(408, [-40, 60, 40], [12, 1.4, 2], 48), KS(426, [TREE[0] - 2.5, 1.7, TREE[1] - 6.0], [TREE[0], 1.35, TREE[1]], 46), KS(454, [TREE[0] + 1.5, 1.6, TREE[1] - 5.6], [TREE[0], 1.35, TREE[1]], 45), KS(480, [TREE[0] + 4.2, 1.6, TREE[1] - 3.6], [TREE[0], 1.35, TREE[1]], 44), KS(540, [24, 7, -10], [8, 1.2, 4], 52), KS(640, [32, 15, -18], [2, 0.8, 4], 54),
  KS(662, [5, 9.5, 14], [8, 1.6, 28.4], 48), KS(682, [9.4, 2.1, 22.4], [8, 1.6, 28.4], 46), KS(726, [8.6, 1.8, 23.4], [8, 1.6, 28.4], 45), KS(770, [7.6, 1.7, 24.4], [8, 1.6, 28.4], 44),
  KS(788, [6, 9, 6], [0.2, 2, -30], 50), KS(806, [-1.0, 2.9, -29.0], [0.2, 1.5, -40.5], 50), KS(900, [1.9, 2.7, -31.6], [0.2, 1.6, -40.5], 48), KS(907, [3.4, 2.9, -27.0], [2.0, 2.0, -40], 50), KS(913, [5.0, 3.4, -20.5], [2.4, 2.2, -40], 50),
  KS(923, [26, 12, -22], [60, 2, 0], 50), KS(930, [60, 10, -16], [52, 2, 8], 50), KS(946, [72, 3.6, 10], [40, 2.4, 0], 50), KS(1000, [74, 4.4, 12], [44, 2.2, 0], 50), KS(1020, [86, hY(86, 12) + 8, 14], [88, hY(88, 50) + 1, 50], 50), KS(1040, [96, hY(96, 8) + 7, 8], [126, hY(126, 24) + 1.5, 24], 52), KS(1067, [110, hY(110, 6) + 9, 6], [146, hY(146, 30) + 1.5, 30], 52),
  KS(1081, [98, 130, 70], [150, 10, 20], 50), KS(1100, [-200, 900, 1300], [160, 0, 0], 48), KS(1161, [-240, 1100, 1500], [160, 0, 0], 48), KS(1300, [-420, 1500, 1700], [200, 0, 60], 48),
  KS(1322, [-20, 120, 20], [-3, 1, -8], 50), KS(1340, [-1.4, 2.0, -4.0], [-3.1, 1.55, -10.8], 50), KS(1371, [-3.8, 1.85, -5.0], [-3.6, 1.55, -10.8], 48), KS(1386, [-5.6, 1.8, -6.6], [-8, 1.6, -12.2], 44), KS(1410, [-7.7, 1.7, -9.6], [-8, 1.62, -12.2], 38, { roll: 4 }), KS(1464, [-6.4, 2.0, -7.0], [-8, 1.6, -12], 46),
  KS(1482, [0, 4.5, -6], [0, 1.2, 8], 50), KS(1496, [6, 2.2, -2], [0, 1.2, 8], 50), KS(1588, [4, 2.0, -1], [0, 1.2, 8], 48), KS(1700, [10, 5, -10], [0, 1.4, 6], 52), KS(1760, [0, 4, -10], [-6, 6, 6], 50), KS(1827, [2, 3.2, -8], [-6, 7.8, 6], 48)] }];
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
const camRaw = (f) => { const c = camG(SEQS[0], f); const alt = c.pos[1]; const d = alt > 400 ? 2 : alt > 60 ? 0.4 : 0.015;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; c.far = alt > 300 ? 20000 : 8000; c.near = alt > 300 ? 2 : alt > 40 ? 0.3 : 0.05; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0) { const p = camRaw(f - KT), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = c.pos[1] > 30 ? 0.01 : 0.02; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); if (['hook', 'three', 'dur', 'teach', 'doc', 'twist', 'notl'].includes(S.id) && !(S.id === 'hook' && f > 110)) k = 3; return { focus, cinf: k, near: 1 }; };
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.05; W.mote = 0.006; W.moteBox = 12; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.3, 0.02, 0.1];
  W.gate = id === 'close' ? smooth(ramp(f, 972, 990)) : id === 'went' ? 1 : 0;
  if (id === 'hook') W.rip = [{ p: [0, -34.45], y: 0.25, r: 1 + 16 * ramp(f, 18, 80), a: 0.85 * (1 - ramp(f, 50, 80)) }, { p: [0, -34.45], y: 0.25, r: 1 + 18 * ramp(f, 54, 120), a: 0.85 * (1 - ramp(f, 90, 120)) }];
  if (id === 'three' || id === 'spread') { const u1 = ((f - 420) % 70) / 70, u2 = ((f - 455) % 70) / 70; W.rip = [{ p: TREE, r: 2 + 34 * u1, a: f > 420 ? 0.8 * (1 - u1) : 0 }, { p: TREE, r: 2 + 34 * u2, a: f > 455 ? 0.8 * (1 - u2) : 0 }]; }
  if (id === 'went' || (id === 'close' && f > 990)) { const k = clamp((f - 900) / 170 - 0.22), [x, gy, z] = onRoad(lerp(-5, 118, k), 0), C_ = camAt(f), cd = Math.hypot(C_.pos[0] - x, C_.pos[1] - gy, C_.pos[2] - z);
    const ring = (ph) => { const r = 3 + 9 * ph; return { p: [x, z], y: gy - 0.25, r, a: 0.75 * (1 - ph) * clamp((cd - r - 3) / 6) }; }; W.rip = [ring((f % 30) / 30), ring(((f + 15) % 30) / 30)]; }
  if (id === 'jump') { W.bk = f < 1110 ? 8 / 22 * smooth(ramp(f, 1076, 1108)) : 8 / 22 + 14 / 22 * smooth(ramp(f, 1116, 1150)); }
  if (id === 'thous') W.bk = 1;
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  if (id === 'where') { const k = smooth(ramp(f, 240, 258)) * (1 - smooth(ramp(f, 300, 316))); T3.ks = { k, p: [0, 46, 0], bill: true, pop: pk(k), ext: k }; }
  if (id === 'spread') { const k = smooth(ramp(f, 610, 626)) * (1 - smooth(ramp(f, 652, 663))); T3.n95 = { k, p: [8, 6.5, 6], bill: true, pop: pk(k), ext: k }; }
  if (id === 'thous') { const k = smooth(ramp(f, 1236, 1252)); T3.n14 = { k, p: [180, 260, 120], bill: true, pop: pk(k), ext: k }; }
  W.t3 = T3;
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.6 : 0.8) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.14) => q(Math.abs(Math.sin(f * 0.25 + ph)) * h, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const GIRLS = ['tzG1', 'tzG2', 'tzG3', 'tzG4', 'tzG5', 'tzG6'], VILL = ['tzVil1', 'tzVil2', 'tzVil3', 'tzVil4'];
const lp_ = (f, f0) => f >= f0; // laughing yet?
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 140) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  const laughPose = (i, on) => on ? { R: i % 3 === 0 ? 'belly' : i % 3 === 1 ? 'up' : 'cheek', tilt: q(Math.sin(f * 0.5 + i) * 6, 1), bob: q(Math.abs(Math.sin(f * 0.45 + i)) * 0.02, 3) } : { R: 'hang' };
  // classroom
  if (id === 'hook' || id === 'teach') DESK.forEach(([x, z], i) => { const d0 = Math.hypot(x - 0, z + 34.45), on = id === 'teach' ? i % 4 !== 1 : lp_(f, d0 < 0.1 ? -1 : 14 + d0 * 7); add(person(T, f, GIRLS[i % 6], 9000 + i, [x, 0.25, z], { ...laughPose(i, on), expr: on ? 'laugh' : 'smile', facing: 0.2 * Math.sin(i), kid: 1 }, { s: 0.66 })); });
  if (id === 'teach') { add(person(T, f, 'tzTeach1', 9100, [-1.5, 0.25, -40.3], { R: f < 850 ? 'point' : 'hip', L: 'hang', expr: f < 850 ? 'neutral' : 'stern', facing: 0.2 })); add(person(T, f, 'tzTeach2', 9101, [3.2, 0.25, -40.0], { R: 'carry', prop: 'book', expr: 'neutral', facing: -0.3 })); }
  // yard: three girls + spreading laughter
  if (id === 'three' || id === 'spread') { const r = RNG(31), P_ = []; for (let i = 0; i < 64; i++) { let x, z; if (i < 3) { x = TREE[0] - 1.0 + i * 1.0; z = TREE[1] + (i === 1 ? 0.5 : 0); P_.push([x, z]); } else { x = -28 + r() * 54; z = -20 + r() * 40; if (Math.hypot(x - TREE[0], z - TREE[1]) < 3 || Math.abs(x + 6) < 1 && Math.abs(z - 6) < 1 || P_.some(([a, b]) => Math.hypot(x - a, z - b) < 1.3)) continue; P_.push([x, z]); if (Math.hypot(x - C.pos[0], z - C.pos[2]) < 6) continue; }
      const d0 = i < 3 ? 0 : Math.hypot(x - TREE[0], z - TREE[1]); const on = i < 3 ? f > 395 : id === 'spread' && f > 500 + d0 * 4.2 && i % 8 !== 5; add(person(T, f, GIRLS[i % 6], 9200 + i, [x, 0.1, z], { ...laughPose(i, on), expr: on ? 'laugh' : i % 8 === 5 && f > 560 ? 'nervous' : 'smile', facing: 0.3 * (r() - 0.5), kid: 1 }, { s: 0.66 })); } }
  // one girl through the days
  if (id === 'dur') { add(person(T, f, 'tzG2', 9300, [8, 0.1, 28.4], { ...laughPose(2, true), expr: f > 760 ? 'pained' : 'laugh', kid: 1 }, { s: 0.66 })); add(person(T, f, 'tzG5', 9301, [6.4, 0.1, 29.2], { R: 'reach', expr: 'nervous', kid: 1, facing: 0.4 }, { s: 0.66 })); }
  // school closes: girls leave with bags
  if (id === 'close' || id === 'went') { for (let i = 0; i < 22; i++) { const k = clamp((f - 900) / 170 - i * 0.022), [x, gy, z] = onRoad(lerp(-5 - (i % 5) * 1.5 + (i % 3) * 1.2, 118, k), -2.4 + (i % 7) * 0.8); const on = i % 3 !== 2;
      add(person(T, f, GIRLS[i % 6], 9400 + i, [x, gy, z], { R: 'carry', prop: 'bag', L: on ? 'up' : 'hang', step: stepAt(f, 0.09, i * 0.3), expr: on ? 'laugh' : 'smile', facing: 0.6, kid: 1 }, { s: 0.66 }), 180); }
    if (id === 'close') add(person(T, f, 'tzTeach2', 9450, [38, 0.1, 6.5], { R: f > 940 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: 'nervous' }), 120); }
  // doctors
  if (id === 'doc' || id === 'twist' || id === 'notl') { add(person(T, f, 'tzDoc1', 9500, [-4.2, 0.1, -10.6], { R: 'carry', prop: 'clip', L: f > 1334 ? 'temple' : 'hang', expr: 'nervous', facing: 0.3 })); add(person(T, f, 'tzDoc2', 9501, [-2.0, 0.1, -11.2], { R: 'temple', expr: 'dazed', facing: -0.2 }));
    add(person(T, f, 'tzG2', 9502, [-8, 0.1, -12.2], { ...laughPose(1, true), expr: 'laugh', kid: 1 }, { s: 0.66 })); add(person(T, f, 'tzG4', 9503, [-9.6, 0.1, -12.8], { ...laughPose(4, true), expr: 'laugh', kid: 1 }, { s: 0.66 })); }
  // symptoms + explanation
  if (id === 'sympt' || id === 'expl') { const r = RNG(41); const S_ = [['tzG1', 'cry', [-1.5, 7]], ['tzG3', 'dizzy', [1.4, 7.6]], ['tzG6', 'nervous', [3.6, 6.6]]];
    S_.forEach(([who, ex, [x, z]], i) => { const faint = ex === 'dizzy' && f > 1531; add(person(T, f, who, 9600 + i, [x, faint ? 0.4 : 0.1, z], { R: ex === 'cry' ? 'cheek' : ex === 'nervous' ? 'temple' : 'hang', expr: ex, kid: 1, facing: 0.1 }, { s: 0.66, roll: faint ? -Math.PI / 2 * smooth(ramp(f, 1531, 1540)) : 0 })); });
    add(person(T, f, 'tzTeach3', 9610, [0.4, 0.1, 9.2], { R: 'reach', expr: 'nervous', facing: -0.3 }, { s: 0.82 }));
    for (let i = 0; i < 30; i++) { const x = -26 + r() * 50, z = -2 + r() * 22; if (Math.hypot(x - 1, z - 7) < 4 || Math.hypot(x + 6, z - 6) < 1.4 || Math.hypot(x - C.pos[0], z - C.pos[2]) < 6) continue; const on = id === 'expl' && f > 1676 + Math.hypot(x, z - 7) * 2.2; add(person(T, f, GIRLS[i % 6], 9620 + i, [x, 0.1, z], { R: on ? 'reach' : 'hang', expr: on ? ['nervous', 'pained', 'shock'][i % 3] : 'smile', kid: 1, facing: 0.3 * (r() - 0.5) }, { s: 0.66 })); } }
  if (id === 'hook' || id === 'where') { const r = RNG(51); for (let i = 0; i < 26; i++) { const x = -26 + r() * 52, z = -18 + r() * 36; add(person(T, f, GIRLS[i % 6], 9700 + i, [x, 0.1, z], { R: 'hang', expr: 'smile', kid: 1 }, { s: 0.66 }), 200); } }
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
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], cross: [0.2, 0.2, 0.47], cal: [0.27, 0.25, 0.32], ring: [0.27, 0.27, 0.45], pmap: [0.33, 0.33, 0.47], ball: [0.2, 0.2, 0.3], heart: [0.25, 0.25, 0.34], card: [0.33, 0.33, 0.47], pc: [0.27, 0.27, 0.42], nosun: [0.22, 0.22, 0.3], cmp: [0.25, 0.25, 0.47], sym: [0.33, 0.33, 0.3] };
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
  const ha = (key, pos, f0, f1, s = 0.3) => UI(key, (p) => T.fxSay(p, 'HA HA!'), f0, f1, { kind: 'say', at: pos, s, inF: 4, outF: 6 });
  // hook
  big('h1', 'A LAUGH', -1, 165, 0.7, 0.7, '#ffd84a', 'THAT CLOSED SCHOOLS', { inF: 1, outF: 6 });
  if (id === 'hook') { DESK.forEach(([x, z], i) => { const d0 = Math.hypot(x, z + 34.45), f0 = Math.round(14 + d0 * 7); if (f0 < 118 && i % 2 === 0) ha('ha' + i, [x, 2.2, z], f0, Math.min(f0 + 34, 120), 0.26); }); if (f > 124) stamp('sc', 'SCHOOLS CLOSED', 136, 168, 0, -0.2, '#e2363b', { outF: 3 }); days('yr', '1962', 'TANGANYIKA', '#ffd84a', '', 60, 130, -0.55, { inF: 5 }); }
  // where
  if (id === 'where') { UI('cal', (p) => T.fxCal(p, 'JAN 1962', '30', '#2f63e0'), 188, 268, { kind: 'cal', sy: -0.5, s: 0.5 }); plain('bs', "GIRLS' BOARDING SCHOOL", 250, 300, 0.74, 0.5, '#ffffff', '', { size: 100 });
    if (f > 272) UI('mp' + q(ramp(f, 276, 320), 1) + (f > 348 ? 'r' + q(ramp(f, 348, 362), 1) : ''), (p) => T.fxTzMap(p, ramp(f, 276, 320), ramp(f, 348, 362)), 274, 392, { kind: 'card', sy: -0.38, s: 0.56 }); }
  // three
  if (id === 'three') { days('n3', '3', 'GIRLS', '#ffd84a', 'STARTED LAUGHING', 400, 470, 0.6, { inF: 4 }); for (let i = 0; i < 3; i++) ha('h3' + i, [TREE[0] - 1.0 + i * 1.0, 1.95 + (i % 2) * 0.25, TREE[1]], 404 + i * 8, 493, 0.22); if (f > 466) stamp('cs', "COULDN'T STOP", 470, 493, 0, 0.6, '#e2363b', { outF: 2 }); }
  // spread
  if (id === 'spread') { const n = Math.round(lerp(3, 95, smooth(ramp(f, 540, 637)))); UI('dots' + n, (p) => T.fxTzDots(p, n, 159, 'STUDENTS AFFECTED'), 520, 663, { kind: 'card', sy: -0.38, s: 0.56 }); plain('ww', 'WITHIN WEEKS...', 500, 560, 0.74, 0.56, '#ffd84a', '', { size: 120 }); }
  // duration
  if (id === 'dur') { if (f < 735) days('hr', 'HOURS', 'SOME ATTACKS LASTED', '#ffd84a', '', 668, 735, 0.6, { inF: 4, outF: 6 }); else days('wk', '2+ WEEKS', 'OTHERS LASTED', '#ff9a5a', '', 735, 792, 0.6, { inF: 4, outF: 3 }); }
  // teachers
  if (id === 'teach') { hand('tf', 'teachers: totally fine', 806, 870, 0.7, 0.6); if (f > 872) stamp('ns', 'NOBODY COULD STUDY', 876, 909, 0, 0.55, '#e2363b', { outF: 2 }); }
  // close
  if (id === 'close') { UI('mar', (p) => T.fxCal(p, 'MARCH', '1962', '#e2363b'), 914, 966, { kind: 'cal', sy: 0.42, s: 0.5 }); if (f > 986) stamp('cl', 'SCHOOL CLOSED', 988, 1012, 0, -0.1, '#e2363b', { outF: 3 }); }
  if (id === 'went') plain('lw', 'THE LAUGHTER WENT TOO', 1016, 1067, 0.74, 0.54, '#ffd84a', '', { outF: 3, size: 110 });
  // jump + thousand
  if (id === 'jump') { label('vj', f < 1112 ? 'TO THEIR VILLAGES...' : '...THEN OTHER SCHOOLS', f < 1112 ? 1072 : 1112, f < 1112 ? 1111 : 1161, 0, 0.72, 0.58, '#ff9a5a', '#241726', '', { outF: 3, inF: 4 }); pin('ks', 'KASHASHA', 1076, 1161, [0, 30, 0], '#e8402a'); }
  if (id === 'thous') { const n = Math.round(lerp(0, 1000, smooth(ramp(f, 1166, 1212))) / 50) * 50; days('pp' + n, '~' + n.toLocaleString('en-US'), 'PEOPLE AFFECTED', '#ff9a5a', '', 1164, 1232, 0.6, { inF: 3, outF: 4 }); const sn = f < 1239 ? 0 : Math.min(14, 1 + Math.floor((f - 1239) / 4)); if (f > 1230) UI('sch' + sn, (p) => T.fxSchools(p, sn), 1232, 1319, { kind: 'card', sy: -0.3, s: 0.56 }); }
  // doctors
  if (id === 'doc') { plain('db', 'DOCTORS: BAFFLED', 1328, 1371, 0.74, 0.56, '#ffffff', '', { outF: 3, size: 120 }); if (f > 1336) { push(FX('q1', (p) => T.fxQ(p, t), [-4.2, 2.5, -10.6], 0.5, { face: 'cam' })); push(FX('q2', (p) => T.fxQ(p, t + 1), [-2.0, 2.5, -11.2], 0.5, { face: 'cam' })); } }
  big('tw', "HERE'S THE TWIST", 1374, 1410, 0.66, 0.66, '#ffd84a', '', { outF: 4 });
  if (id === 'notl') { ha('nh', [-8, 2.3, -12.2], 1412, 1473, 0.34); if (f > 1440) UI('nx' + q(ramp(f, 1444, 1452), 1), (p) => T.fxX(p, ramp(f, 1444, 1452)), 1444, 1473, { kind: 'stamp', at: [-8, 2.3, -12.2], s: 0.5, outF: 2 }); label('nl', "NOT REALLY ABOUT LAUGHING", 1416, 1473, 0, 0.72, 0.52, '#ffffff', '#241726', '', { outF: 3 }); }
  // symptoms
  if (id === 'sympt') { for (const [w, f0, sx] of [['cry', 1520, -0.55], ['faint', 1530, 0], ['panic', 1552, 0.55]]) if (f >= f0) UI('sy' + w, (p) => T.fxSymptom(p, w), f0, 1588, { kind: 'sym', sx, sy: 0.45, s: 0.44, outF: 10 }); }
  // explanation
  if (id === 'expl') { label('ms', 'MASS STRESS', 1592, 1690, 0, 0.72, 0.62, '#ff9a5a', '#241726', 'MASS PSYCHOGENIC ILLNESS'); if (f > 1676 && f < 1760) UI('net' + q(ramp(f, 1680, 1730), 1), (p) => T.fxNet(p, ramp(f, 1680, 1730)), 1676, 1760, { kind: 'card', sy: -0.38, s: 0.56, outF: 6 });
    if (f > 1762) UI('flag', (p) => T.fxTzFlag(p, 1), 1764, 1830, { kind: 'card', sy: -0.42, s: 0.56, outF: 1 }); if (f > 1700) label('jt', 'JUST BECOME INDEPENDENT', 1744, 1830, 0, 0.72, 0.55, '#7fd04a', '#241726', 'TANGANYIKA · 1961', { outF: 1 }); }
  return out; };

// ---------- playback at the sped-up voice ----------
const KT = 1.13; export const TOTAL = 1618; const g_ = (f) => Math.min(TOTAL0 - 0.1, f * KT);
export const DISS = [];
const shotAtN = (f) => shotAt(g_(f)), camAtN = (f) => camAt(g_(f)), dofAtN = (f) => dofAt(g_(f)), lightForN = (S, f) => lightFor(S, g_(f)), actorsAtN = (f, T) => actorsAt(g_(f), T), worldAtN = (f) => worldAt(g_(f)), fxAtN = (f, T) => fxAt(g_(f), T);
export { shotAtN as shotAt, camAtN as camAt, dofAtN as dofAt, lightForN as lightFor, actorsAtN as actorsAt, worldAtN as worldAt, fxAtN as fxAt, FPS };
