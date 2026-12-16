// "The Town Where The Sun Never Shines" -- Rjukan (62.2 s, 1866 frames @ 30 fps).
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30, TOTAL0 = 1866;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); };
const halfW = (x) => 150 + 30 * Math.sin(x * 0.002);
const valY = (x, z) => { const w = halfW(x), dn = -z - w, ds = z - w; let y = 0;
  if (dn > 0) { const H = 1050 + 120 * Math.sin(x * 0.0017 + 1); y = -Math.log(Math.exp(-0.012 * dn * 1.6) + Math.exp(-0.012 * H)) / 0.012; }
  if (ds > 0) { const H = 1000 + 100 * Math.sin(x * 0.0021); y = -Math.log(Math.exp(-0.012 * ds * 1.75) + Math.exp(-0.012 * H)) / 0.012; }
  const d = Math.max(dn, ds); y += 28 * Math.sin(x * 0.013 + z * 0.004) * Math.cos(z * 0.011) * sst(0, 120, d) + 60 * Math.sin(x * 0.0041 - z * 0.003) * sst(200, 600, d);
  y += 1050 * Math.exp(-((x - 2600) ** 2 + (z - 1800) ** 2) / (2 * 560 * 560)); const rz = -30 + 20 * Math.sin(x * 0.004); y -= 2.2 * Math.max(0, 1 - Math.abs(z - rz) / 9); return y; };
const findZ = (x, yT) => { let z = -halfW(x); while (valY(x, z) < yT && z > -3000) z -= 1; return z; };
const SQ = [0, -60], VX = 30000, VSQ = [0, -18];
const vY = (x, z) => { const w = 55, dn = -z - w, ds = z - w; let y = 0; if (dn > 0) y = 900 * (1 - Math.exp(-dn * 1.4 / 900)); if (ds > 0) y = 850 * (1 - Math.exp(-ds * 1.5 / 850)); y += 20 * Math.sin(x * 0.02) * Math.cos(z * 0.017) * sst(0, 60, Math.max(dn, ds)); y += Math.max(0, 6 - Math.abs(z + 10)) * -0.5 + (x * 0.04); return y; };
const CAB = (() => { const z0 = -halfW(-320) - 8, z1 = findZ(-320, 620) - 30, P_ = []; for (let i = 0; i <= 8; i++) { const z = z0 + (z1 - z0) * i / 8; P_.push([-321.6, valY(-320, z) + (i === 0 || i === 8 ? 14 : 24), z]); }
  return (t) => { const n = P_.length - 1, u = Math.max(0, Math.min(0.9999, t)) * n, i = Math.floor(u), k = u - i; return P_[i].map((v, j) => v + (P_[i + 1][j] - v) * k); }; })();
const MZ = findZ(0, 452), MY = valY(0, MZ), MIRP = [0, MY, MZ];
const SY = (x, z) => valY(x, z);
export const SHOTS = [
  { id: 'hook', a: 0, b: 121, light: 'shade', sets: ['rj'] },
  { id: 'intro', a: 122, b: 273, light: 'shade', sets: ['rj'] },
  { id: 'block', a: 274, b: 417, light: 'shade', sets: ['rj'] },
  { id: 'peaks', a: 418, b: 546, light: 'shade', sets: ['rj'] },
  { id: 'idea', a: 547, b: 763, light: 'hist', sets: ['rj'], era: 1913 },
  { id: 'cable', a: 764, b: 1007, light: 'hist', sets: ['rj'], era: 1913 },
  { id: 'revive', a: 1008, b: 1143, light: 'shade', sets: ['rj'], era: 2012 },
  { id: 'heli', a: 1144, b: 1323, light: 'shade', sets: ['rj'] },
  { id: 'beam', a: 1324, b: 1469, light: 'shade', sets: ['rj'] },
  { id: 'sun', a: 1470, b: 1616, light: 'shade', sets: ['rj'] },
  { id: 'twist', a: 1617, b: 1657, light: 'gold', sets: ['rj'] },
  { id: 'first', a: 1658, b: 1708, light: 'gold', sets: ['rj'] },
  { id: 'vig', a: 1709, b: 1865, light: 'vig', sets: ['vig'] },
];
// time dissolves (now -> 1913, 1928 -> 2012, Rjukan -> Viganella): rendered twice, comp.py cross-fades. [start, end, boundary] in story frames
const DISS0 = [[538, 562, 547], [998, 1022, 1008], [1698, 1722, 1709]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
const SHADE = { az: 90, el: 7, sky: '#a4c2ea', ground: '#8a9ab8', hemi: 1.0, hemiK: 0.32, env: 0.6, sun: '#ffe2b0', sunI: 2.6, fog: '#c0d2ea', fogNear: 900, fogFar: 9500, skyTop: '#2c62cc', skyHor: '#d8e6f6', sunDisc: '#fff4d8', sunSize: 0.006,
  sat: 1.14, gain: '#f4f8ff', vig: 0.22, shadowExt: 60, bloom: 0.22, bloomT: 1.1, rim: 0.2, rimCol: '#cfe0ff', ao: 0.6, expo: 0.8, ink: 0, env: 0.45 };
export const LIGHTS = {
  shade: SHADE, warm: { ...SHADE, hemiK: 0.36, sky: '#ffe6c0', ground: '#c8b090', sunI: 3.4, gain: '#fff4e4', sat: 1.18, rimCol: '#ffd8a0', rim: 0.45, bloom: 0.4, bloomT: 0.92 },
  hist: { ...SHADE, sat: 0.6, gain: '#fbebd2', lift: '#120a04', vig: 0.38, sky: '#d8c8b0', ground: '#9a8a70', fog: '#e0d4c0', skyHor: '#efe2c8', skyTop: '#8a9ab0', bloom: 0.3, rimCol: '#ffd8a0' },
  gold: { ...SHADE, sky: '#f0c8a8', ground: '#a89078', fog: '#f0d0b8', skyTop: '#4a52b0', skyHor: '#ffd0a0', gain: '#fff0e4', rimCol: '#ffb070', rim: 0.5, bloom: 0.42, bloomT: 0.9, sat: 1.16, hemiK: 0.36 },
  vig: { ...SHADE, hemiK: 0.3, sky: '#c8dcf0', sunI: 3.0, gain: '#fff8ee', sat: 1.16, fogFar: 6000 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
const lightFor = (S, f) => { const C = camAt(f); let L = { ...LIGHTS[S.light] };
  if (S.id === 'cable') { if (f > 840) L = mixL(LIGHTS.hist, SHADE, 0.35); if (f > 950) L = mixL(L, LIGHTS.warm, smooth(ramp(f, 950, 990)) * 0.6); }
  if ((S.id === 'beam' && f > 1400) || S.id === 'sun') L = mixL(SHADE, LIGHTS.warm, S.id === 'sun' ? 0.25 : smooth(ramp(f, 1400, 1460)) * 0.25);
  if (S.id === 'twist') L = mixL(mixL(SHADE, LIGHTS.warm, 0.25), LIGHTS.gold, smooth(ramp(f, 1617, 1647)));
  if (C.pos[1] > 900) L.cloudsOn = false;
  L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 12, 260); return L; };
// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const G_ = (x, h, z) => [x, valY(x, z) + h, z]; // h above ground
const cabAt = (f) => smooth(ramp(f, 896, 990));
const cabCam = (f) => { const p = CAB(cabAt(f)); return KS(f, [p[0] + 42, p[1] + 3, p[2] + 12], [p[0], p[1] - 3, p[2] - 2], 46); };
const heliAt = (f) => { const k = smooth(ramp(f, 1150, 1282)); const A = [-60, 90, -120], B = [8, MY + 34, MZ + 6]; const p = A.map((a, i) => lerp(a, B[i], k)); p[1] += Math.sin(f * 0.07) * 0.8; if (f > 1282) { p[0] += 14 * Math.sin((f - 1282) * 0.05); } return { p, yaw: Math.atan2(B[0] - A[0], B[2] - A[2]), pitch: 0.12 * (1 - k), carry: f < 1290 }; };
const VMZ = (() => { let z = -55; while (vY(10, z) < 360 && z > -1500) z -= 1; return z; })(), VMY = vY(10, VMZ), VY0 = vY(VSQ[0], VSQ[1]);
const SEQS = [
  { id: 'RJ', ids: SHOTS.filter((x) => x.id !== 'vig').map((x) => x.id), r: [0, 1722], logy: true, k: [
    KS(0, [-760, 170, 90], [100, 230, -220], 56), KS(70, [-610, 205, 50], [120, 230, -230], 56), KS(121, [-470, 240, 10], [160, 210, -220], 56), KS(190, [-360, 320, 200], [200, 150, -160], 54), KS(273, [-620, 430, 120], [300, 140, -100], 52),
    KS(390, [-520, 260, 30], [300, 110, -80], 52), KS(420, [-60, 70, -80], [0, 5, -50], 50), KS(446, [4, 2.6, -22], [0, 3.2, -58], 50), KS(470, [4.5, 2.6, -26], [0, 60, -160], 52), KS(492, [5, 2.8, -30], [0, 470, -520], 54), KS(514, [5, 2.9, -33], [0, 420, -520], 54), KS(536, [5, 2.6, -38], [0, 3, -60], 50),
    KS(566, [3.6, 2.3, -51.0], [0, 2.2, -57], 46), KS(604, [7.2, 2.4, -53.0], [0, 2.3, -57], 45), KS(640, [8.8, 2.6, -55.2], [0, 2.4, -57], 44), KS(700, [10, 14, -30], [0, 300, -470], 54), KS(763, [14, 30, -18], [0, 430, -500], 54),
    KS(830, [-250, 40, -60], [-320, 40, -200], 52), cabCam(896), cabCam(930), cabCam(960), cabCam(990), KS(1007, [CAB(1)[0] + 60, CAB(1)[1] + 2, CAB(1)[2] + 22], [CAB(1)[0] + 10, CAB(1)[1] - 8, CAB(1)[2] - 4], 50),
    KS(1030, [-120, 120, -150], [0, 5, -57], 50), KS(1054, [8, 3.2, -46], [-2, 2.4, -57], 46), KS(1100, [3.5, 2.4, -50.5], [-2, 2.5, -57], 44), KS(1143, [-1.2, 2.3, -52.2], [-2, 2.6, -57], 42), KS(1158, [-20, 34, -56], [-60, 70, -120], 48),
    KS(1176, [-120, 66, -40], [-60, 80, -120], 52), KS(1210, [-60, 170, -180], [-20, 230, -300], 52), KS(1260, [-50, MY + 40, MZ + 80], [4, MY + 25, MZ + 4], 52), KS(1323, [-40, MY + 30, MZ + 60], [0, MY + 6, MZ], 50),
    KS(1380, [-24, MY + 26, MZ + 34], [0, MY + 4, MZ], 48), KS(1405, [-230, MY - 60, (MZ + SQ[1]) / 2 - 60], [0, MY / 2, (MZ + SQ[1]) / 2], 54), KS(1460, [-200, 240, -150], [0, 20, -60], 54),
    KS(1478, [4, 46, 30], [2, 6, -50], 54), KS(1488, [5, 22, -38], [1, 2.6, -62], 53), KS(1497, [9, 3.2, -38], [0, 2.2, -60], 52), KS(1556, [9.5, 6, -44], [0, 1.6, -62], 50), KS(1616, [6, 10, -40], [0, 1.2, -62], 48), KS(1657, [6, 3.0, -44], [0, 150, -300], 52, { roll: 3 }), KS(1708, [4, 3.4, -46], [0, MY, MZ], 50), KS(1722, [4, 3.5, -46.5], [0, MY, MZ], 50)] },
  { id: 'VG', ids: ['vig'], r: [1698, 1865], logy: true, k: [KS(1698, [VX + 6, VY0 + 3.4, VSQ[1] + 12], [VX + 10, VMY, VMZ], 50), KS(1722, [VX + 10, VY0 + 12, VSQ[1] + 18], [VX + 10, VMY - 40, VMZ], 50), KS(1744, [VX + 50, 80, 50], [VX + 5, 40, -50], 51),
    KS(1766, [VX + 120, 170, 150], [VX + 0, 40, -60], 52), KS(1812, [VX + 50, 72, 80], [VX + 0, 10, -24], 50), KS(1865, [VX + 20, 10, 26], [VX + 0, 5, -18], 46)] },
];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const LG = (Dq, p) => Dq.logy ? [p[0], Math.log(Math.max(p[1] - (Dq.base || 0), 0.5)), p[2]] : p, UL = (Dq, p) => Dq.logy ? [p[0], Math.exp(p[1]) + (Dq.base || 0), p[2]] : p;
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => LG(Dq, k.pos)), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const P = UL(Dq, pos), dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos: P, look: add3(P, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camG = (Dq, f) => { const [a, b] = Dq.r, R = 14, sg = 5.2; let w = 0; const acc = { pos: [0, 0, 0], dir: [0, 0, 0], ld: 0, fov: 0, roll: 0 };
  for (let j = -R; j <= R; j++) { const g = f + j; if (g < a || g > b) continue; const k = Math.exp(-(j * j) / (2 * sg * sg)), c = camSmooth(Dq, g), p = LG(Dq, c.pos), d = sub(c.look, c.pos), l = Math.hypot(...d); w += k;
    for (let i = 0; i < 3; i++) { acc.pos[i] += p[i] * k; acc.dir[i] += d[i] / l * k; } acc.ld += Math.log(l) * k; acc.fov += c.fov * k; acc.roll += c.roll * k; }
  const P = UL(Dq, acc.pos.map((v) => v / w)); return { pos: P, look: add3(P, mul(norm(acc.dir), Math.exp(acc.ld / w))), fov: acc.fov / w, roll: acc.roll / w }; };
const camRaw = (f) => { const S = shotAt(f), Dq = seqOf(S.id); const c = camG(Dq, f); const alt = c.pos[1] - (Dq.id === 'VG' ? VY0 : 0); const d = alt > 400 ? 2 : alt > 60 ? 0.4 : 0.015;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; c.far = 16000; c.near = alt > 300 ? 2 : alt > 40 ? 0.3 : 0.05; return c; };
const camAt = (f) => { const S = shotAt(f), c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && seqOf(shotAt(f - KT).id) === seqOf(S.id)) { const p = camRaw(f - KT), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = c.pos[1] > 60 ? 0.01 : 0.02; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); if ((S.id === 'idea' && f < 690) || S.id === 'revive') k = 3; if (S.id === 'peaks' && (f < 436 || f > 520)) k = 2; if (S.id === 'sun' && f < 1600) k = 2; return { focus, cinf: k, near: 1 }; };
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.era = S.era ?? 2014; W.dust = 0.08; W.mote = 0.012; W.moteBox = 18; W.moteCol = '#ffffff'; W.fall = 0.5; W.wind = [0.4, 0, 0.1];
  if (id === 'idea') { W.ghost = smooth(ramp(f, 690, 716)); }
  if (id === 'cable') { W.ghost = f < 800 ? 1 - smooth(ramp(f, 795, 812)) * (0.5 + 0.5 * Math.sin(f * 2)) : 0; W.era = f >= 840 ? 1928 : 1913; W.cab = cabAt(f); }
  if (id === 'revive') W.cab = 0.02;
  if (id === 'heli') { W.heli = heliAt(f); W.mirN = f < 1206 ? 0 : f < 1240 ? 1 : f < 1290 ? 2 : 3; W.mirT = f / 30; }
  if (id === 'beam') { W.mirN = 3; W.mirT = f / 30 + (f > 1349 && f < 1386 ? Math.sin((f - 1349) * 0.17) * 0.8 : 0); W.glint = smooth(ramp(f, 1380, 1395)); W.beam = smooth(ramp(f, 1388, 1412)); W.patch = smooth(ramp(f, 1405, 1420)); }
  if (id === 'sun' || id === 'twist' || id === 'first') { W.mirN = 3; W.glint = 1; W.beam = 1; W.beamA = id === 'sun' ? 0.3 : 0.3 + 0.3 * smooth(ramp(f, 1617, 1647)); W.patch = 1; W.mirT = f / 30; W.dust = 0.05; W.moteCol = '#fff0c8'; }
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8), C3 = camAt(f);
  if (id === 'intro') { const k = smooth(ramp(f, 232, 248)); T3.rj = { k, p: [60, 150, -60], bill: true, pop: pk(k), ext: k }; }
  if (id === 'block' && f < 300) { const k = 1 - smooth(ramp(f, 276, 296)); T3.rj = { k, p: [60, 150, -60], bill: true, pop: k, ext: k }; }
  if (id === 'peaks') { const k = smooth(ramp(f, 480, 496)) * (1 - smooth(ramp(f, 520, 534))); T3.sunup = { k, p: [0, 600, -560], bill: true, pop: pk(k), ext: k }; }
  if (id === 'revive') { const k = smooth(ramp(f, 1014, 1030)) * (1 - smooth(ramp(f, 1078, 1092))), y = Math.round(lerp(1913, 2013, smooth(ramp(f, 1018, 1066)))); T3.yr = { k, p: [-1, 6.4, -60], bill: true, text: String(y), pop: pk(k), ext: k }; }
  if (id === 'sun') { const k = smooth(ramp(f, 1500, 1516)) * (1 - smooth(ramp(f, 1600, 1614))); T3.sunsq = { k, p: [-5, 8.2, -69], bill: true, pop: pk(k), ext: k }; }
  if (id === 'vig') { const k = smooth(ramp(f, 1744, 1760)) * (1 - smooth(ramp(f, 1800, 1816))); T3.vig = { k, p: [VX + 0, VY0 + 30, VSQ[1] - 10], bill: true, pop: pk(k), ext: k }; }
  W.t3 = T3;
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.6 : 0.8) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.14) => q(Math.abs(Math.sin(f * 0.25 + ph)) * h, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const TOWN = ['rjA', 'rjB', 'rjC', 'rjD', 'rjE', 'rjF', 'oyMom', 'oyMan', 'oyWork1', 'trav', 'trav2', 'commuterR', 'babushka'], KIDS = ['oyKid1', 'oyKid3'];
const inPatch = (x, z) => ((x - SQ[0]) / (15 * 1.25)) ** 2 + ((z - SQ[1]) / 15) ** 2 < 1;
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 160) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  const shadeT = { tint: '#c4d2ee' }, sunT = { tint: '#fff2dc', glow: 1.12 };
  const townCrowd = (n, seed, mood, look = false, patch = false) => { const r = RNG(seed), pl = []; for (let i = 0; i < n; i++) { let x, z, tr = 0; do { x = SQ[0] - 30 + r() * 60; z = SQ[1] - 18 + r() * 34; tr++; } while (tr < 15 && pl.some(([a, b]) => Math.hypot(a - x, b - z) < 1.1)); pl.push([x, z]); const kid = r() < 0.2, lit = patch && inPatch(x, z); if ((Math.abs(x - 4) < 6 && z > -56) || Math.hypot(x - 14, z + 38) < 6 || (id === 'revive' && z > -60)) continue;
      add(person(T, f, kid ? KIDS[i % 2] : TOWN[i % TOWN.length], seed * 100 + i, [x, 0.08 + (lit && kid ? hop(f, i) : 0), z], { R: lit ? (i % 3 ? 'up' : 'wave') : look && i % 2 ? 'point' : 'hang', wv: q(f * 0.3 + i, 1), expr: lit ? ['laugh', 'grin', 'smile'][i % 3] : mood[i % mood.length], facing: 0.3 * (r() - 0.5), kid, look: look ? -0.6 : 0 }, lit ? sunT : shadeT)); } };
  if (id === 'hook') townCrowd(26, 11, ['nervous', 'stern', 'dazed'], true);
  if (id === 'peaks') townCrowd(30, 12, f < 500 ? ['shock', 'smile', 'nervous'] : ['pained', 'stern', 'nervous'], true);
  if (id === 'idea') { add(person(T, f, 'rjFounder', 9000, [0, 0.08, -57], { R: f > 650 ? 'point' : 'carry', prop: f > 650 ? undefined : 'scroll', expr: f > 650 ? 'laugh' : 'grin', look: f > 650 ? -0.6 : 0, facing: 0.2 }, { s: 0.86, ...shadeT })); townCrowd(14, 13, ['dazed', 'shock', 'smile'], f > 690); }
  if (id === 'revive') { add(person(T, f, 'rjArtist', 9100, [-2, 0.08, -57], { R: 'carry', prop: 'clip', expr: f > 1110 ? 'laugh' : 'grin', facing: 0.3 }, { s: 0.84, ...shadeT })); if (f > 1108) add({ ...FX('bulb', (p) => T.fxBulb(p, ramp(f, 1108, 1130)), [-2, 2.6, -57], 0.9, { face: 'cam' }) }); townCrowd(10, 14, ['smile', 'dazed', 'stern']); }
  if (id === 'cable' && f > 975) { const p = CAB(1); for (let i = 0; i < 6; i++) add(person(T, f, TOWN[i], 9200 + i, [p[0] + 12 + i * 2.2, valY(p[0] + 12 + i * 2.2, p[2] - 6) + 0.05, p[2] - 6 - (i % 2) * 2], { R: 'up', expr: 'laugh' }, sunT), 200); }
  if (id === 'heli' && f > 1250) for (let i = 0; i < 3; i++) add(person(T, f, 'oyWork1', 9300 + i, [-14 + i * 14 + 5, MY + 0.2, MZ + 7], { R: 'wave', wv: q(f * 0.3 + i, 1), expr: 'grin' }, { s: 0.8 }), 200);
  if (id === 'beam' && f > 1430) townCrowd(30, 15, ['shock', 'laugh', 'grin'], false, true);
  if (id === 'sun' || id === 'twist' || id === 'first') townCrowd(44, 16, ['laugh', 'grin', 'smile'], false, true);
  if (id === 'vig') { const r = RNG(17); const y0 = vY(VSQ[0], VSQ[1]); const pl = []; for (let i = 0; i < 16; i++) { let x, z, tr = 0; do { x = VSQ[0] - 9 + r() * 18; z = VSQ[1] - 7 + r() * 13; tr++; } while (tr < 20 && ((x < -3 && z < -19) || pl.some(([a, b]) => Math.hypot(a - x, b - z) < 1.0))); pl.push([x, z]); add(person(T, f, ['vgA', 'vgB', 'vgC', 'oyKid1'][i % 4], 9400 + i, [VX + x, y0 + 0.08, z], { R: i % 3 ? 'up' : 'wave', wv: q(f * 0.3 + i, 1), expr: ['laugh', 'grin', 'smile'][i % 3], kid: i % 4 === 3 }, sunT), 200); } }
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
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], cross: [0.2, 0.2, 0.47], cal: [0.27, 0.25, 0.32], ring: [0.27, 0.27, 0.45], pmap: [0.33, 0.33, 0.47], ball: [0.2, 0.2, 0.3], heart: [0.25, 0.25, 0.34], card: [0.33, 0.33, 0.47], pc: [0.27, 0.27, 0.42], nosun: [0.22, 0.22, 0.3], cmp: [0.25, 0.25, 0.47] };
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
  // hook: glow behind the south ridge + headline
  if (id === 'hook') { push(FX('ridgeglow', (p) => T.fxGlow(p, 1, '255,214,140'), [0, 1080, 1250], 1400, { face: 'cam', add: true, fog: false })); UI('ns' + q(ramp(f, 30, 50), 1), (p) => T.fxRjNoSun(p, ramp(f, 30, 50)), 22, 121, { kind: 'nosun', sy: -0.5, s: 0.5, outF: 6 }); }
  big('h1', 'NO SUN', -1, 118, 0.7, 0.72, '#ffd84a', 'FOR HALF THE YEAR', { inF: 1, outF: 6 });
  // intro
  if (id === 'intro') { UI('nm' + q(ramp(f, 166, 210), 1), (p) => T.fxNorMap(p, ramp(f, 166, 210)), 160, 236, { kind: 'card', sy: -0.42, s: 0.56, outF: 6 });
    if (f > 236) plain('st', 'STEEP MOUNTAINS', 238, 273, -0.6, 0.56, '#ffffff', 'ON BOTH SIDES', { outF: 3, size: 110 }); }
  // block
  if (id === 'block') { plain('mo', 'LATE SEPT - MID-MARCH', 278, 417, 0.74, 0.54, '#ffd84a', '', { outF: 4, size: 100 }); UI('vl' + q(1 - smooth(ramp(f, 290, 345)), 1), (p) => T.fxValley(p, 0.85 * (1 - smooth(ramp(f, 290, 345))), 0), 280, 417, { kind: 'card', sy: -0.2, s: 0.58, outF: 4 });
    if (f > 352) stamp('bk', 'BLOCKED!', 356, 417, 0, -0.62, '#e2363b', { outF: 4 }); }
  // peaks
  if (id === 'peaks') {  if (f > 508) stamp('nt', 'NOT DOWN HERE', 512, 546, 0, 0.55, '#2f63e0', { outF: 3 }); }
  // 1913 idea
  if (id === 'idea') { stamp('yr', '1913', 590, 650, 0, 0.6, '#8a4a1a'); pin('fo', 'SAM EYDE', 620, 690, [0, 2.9, -57], '#8a4a1a', "TOWN'S FOUNDER"); if (f > 652) hand('ci', 'crazy idea: giant mirrors!', 656, 763, 0.7, 0.62, { outF: 4 }); }
  // cable
  if (id === 'cable') { if (f < 830) stamp('ny', 'NOT POSSIBLE YET', 796, 834, 0, -0.1, '#e2363b', { outF: 4 }); if (f > 850) stamp('y28', '1928', 854, 900, 0, 0.6, '#8a4a1a'); if (f > 900) label('cc', 'CABLE CAR', 904, 960, 0, 0.72, 0.6, '#ffffff', '#241726', 'TO THE SUNNY SLOPES');
    if (f > 962) stamp('is', 'INTO THE SUN!', 966, 1007, 0, 0.55, '#e8a010', { outF: 3 }); }
  // revive
  if (id === 'revive') { plain('hy', '+100 YEARS', 1016, 1086, -0.6, 0.56, '#ffd84a', '', { size: 110, outF: 4 }); if (f > 1090) pin('la', 'MARTIN ANDERSEN', 1096, 1143, [-2, 2.9, -57], '#e8a010', 'LOCAL ARTIST', { outF: 3 }); }
  // heli
  if (id === 'heli') { stamp('y13', '2013', 1158, 1214, 0, 0.6, '#2f63e0'); const n = f < 1206 ? 0 : f < 1240 ? 1 : f < 1290 ? 2 : 3; if (f > 1180) days('mn', String(Math.max(n, f > 1183 ? 1 : 0, f > 1192 ? 2 : 0, f > 1200 ? 3 : 0)), 'HUGE MIRRORS', '#ffd84a', 'BY HELICOPTER', 1182, 1323, 0.62, { inF: 3, outF: 10 }); }
  // beam
  if (id === 'beam') { if (f < 1392) UI('pc' + q(t * 2, 1), (p) => T.fxRjPC(p, t), 1328, 1392, { kind: 'pc', sy: 0.42, s: 0.56, outF: 6 }); if (f > 1436) pin('tsq', 'TOWN SQUARE', 1438, 1469, [SQ[0], 12, SQ[1]], '#e8a010', '', { outF: 2 }); }
  // sun
  if (id === 'sun') { plain('ws', 'FOR THE FIRST TIME', 1484, 1616, 0.74, 0.56, '#ffffff', '', { outF: 12, size: 110 }); if (f > 1566) stamp('it', 'WITHOUT LEAVING TOWN', 1568, 1616, 0, -0.55, '#e8a010', { outF: 10 }); }
  big('tw', "HERE'S THE TWIST", 1619, 1657, 0.66, 0.66, '#ffd84a', '', { outF: 4 });
  if (id === 'first') stamp('nf', 'NOT THE FIRST!', 1676, 1708, 0, 0.3, '#e2363b', { outF: 2 });
  // Viganella
  if (id === 'vig') { if (f < 1800) UI('eu' + q(ramp(f, 1712, 1760), 1), (p) => T.fxEuMap(p, ramp(f, 1712, 1760)), 1710, 1800, { kind: 'card', sy: -0.38, s: 0.56, outF: 6 }); plain('vi', 'ITALY, 2006', 1762, 1865, 0.74, 0.54, '#7fd04a', 'ONE MIRROR, 7 YEARS EARLIER', { size: 110 });
    if (f > 1798) UI('cmp' + q(ramp(f, 1802, 1846), 1), (p) => T.fxRjCompare(p, ramp(f, 1802, 1846)), 1798, 1870, { kind: 'cmp', sy: -0.42, s: 0.56, outF: 1 }); }
  return out; };

// ---------- playback at the sped-up voice ----------
const KT = 1.13; export const TOTAL = 1651; const g_ = (f) => Math.min(1865.9, f * KT);
export const DISS = DISS0.map(([a, b]) => [Math.floor(a / KT), Math.ceil(b / KT)]);
const shotAtN = (f) => shotAt(g_(f)), camAtN = (f) => camAt(g_(f)), dofAtN = (f) => dofAt(g_(f)), lightForN = (S, f) => lightFor(S, g_(f)), actorsAtN = (f, T) => actorsAt(g_(f), T), worldAtN = (f) => worldAt(g_(f)), fxAtN = (f, T) => fxAt(g_(f), T);
export { shotAtN as shotAt, camAtN as camAt, dofAtN as dofAt, lightForN as lightFor, actorsAtN as actorsAt, worldAtN as worldAt, fxAtN as fxAt, FPS };
