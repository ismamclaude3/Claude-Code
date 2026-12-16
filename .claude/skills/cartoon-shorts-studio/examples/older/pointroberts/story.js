// "The American Town You Can't Drive To From America" -- Point Roberts (40.4 s, 1213 frames @ 30 fps).
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
export const FPS = 30, TOTAL = 1213;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); };
const D = (x, y, z) => [40000 + x, y, z]; const RY = 4.25; // road surface height at the flat spots
// route (same points as w_pr.js ROADS[0]) for the map icons
const ROUTE = [[0, 2100], [0, 900], [0, 200], [0, -200], [0, -1500], [0, -2750], [500, -3050], [3000, -3150], [5600, -3050], [6400, -2800], [6500, -1500], [6500, -200], [6500, 200], [6600, 600], [6800, 700]];
const RL = (() => { const L = [0]; for (let i = 1; i < ROUTE.length; i++) L.push(L[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1])); return L; })();
const routeAt = (u) => { const s = clamp(u) * RL[RL.length - 1]; let i = 0; while (i < RL.length - 2 && s > RL[i + 1]) i++; const k = (s - RL[i]) / (RL[i + 1] - RL[i]); const a = ROUTE[i], b = ROUTE[i + 1]; return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, yaw: Math.atan2(b[0] - a[0], b[1] - a[1]) }; };
const uC1 = RL[3] / RL[RL.length - 1] - 0.012, uC2 = RL[12] / RL[RL.length - 1] - 0.03;
export const SHOTS = [
  { id: 'hook', a: 0, b: 155, light: 'day', sets: ['pr'] },
  { id: 'welcome', a: 156, b: 288, light: 'day', sets: ['pr'] },
  { id: 'desk', a: 289, b: 493, light: 'desk', sets: ['desk'] },
  { id: 'cut', a: 494, b: 562, light: 'day', sets: ['pr'] },
  { id: 'people', a: 563, b: 708, light: 'day', sets: ['pr'] },
  { id: 'drive', a: 709, b: 806, light: 'day', sets: ['pr'] },
  { id: 'bus1', a: 807, b: 868, light: 'day', sets: ['pr'] },
  { id: 'bus2', a: 869, b: 905, light: 'day', sets: ['pr'] },
  { id: 'school', a: 906, b: 930, light: 'day', sets: ['pr'] },
  { id: 'bus3', a: 931, b: 1025, light: 'day', sets: ['pr'] },
  { id: 'twist', a: 1026, b: 1068, light: 'gold', sets: ['pr'] },
  { id: 'canada', a: 1069, b: 1150, light: 'gold', sets: ['pr'] },
  { id: 'town', a: 1151, b: 1212, light: 'gold', sets: ['pr'] },
];
// match-dissolves (rendered twice: variant a = outgoing, b = incoming; comp.py cross-fades): [start, end, boundary]
export const DISS = [[280, 300, 289], [484, 502, 494]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const dissAt = (f) => { for (const [a, b, B] of DISS) if (f >= a && f <= b) return { a, b, B, w: smooth(ramp(f, a, b)) }; return null; };
export const shotAt = (f) => { const d = dissAt(f); if (d) return baseShot(VAR() === 'b' ? Math.max(f, d.B) : Math.min(f, d.B - 1)); return baseShot(f); };
const DAY = { az: 215, el: 38, sky: '#a8c8ee', ground: '#5a6a4a', hemi: 1.0, hemiK: 0.14, env: 0.5, sun: '#fff1dc', sunI: 4.0, fog: '#b4cfec', fogNear: 250, fogFar: 5000, skyTop: '#1d5ccc', skyHor: '#a8c9ee', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.16, gain: '#fffaf0', vig: 0.2, shadowExt: 40, bloom: 0.22, bloomT: 1.05, rim: 0.2, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0 };
export const LIGHTS = {
  day: DAY,
  desk: { ...DAY, az: 150, el: 40, sky: '#4a3424', ground: '#3a2418', hemi: 1.0, hemiK: 0.35, env: 0.25, envGround: '#3a2418', sun: '#ffd8a0', sunI: 3.0, fog: '#2a1a12', fogNear: 30, fogFar: 140, skyTop: '#2a1a10', skyHor: '#5a3a24', sunSize: 0, gain: '#fff0dc', lift: '#080503', vig: 0.4, bloom: 0.5, bloomT: 0.85, rimCol: '#ffc880', rim: 0.35, ao: 0.6 },
  gold: { ...DAY, az: 262, el: 13, sky: '#f0b890', ground: '#6a5a3a', sun: '#ffb070', sunI: 3.4, fog: '#e8c0a8', skyTop: '#3a56b0', skyHor: '#ffc890', sunDisc: '#ffe0b0', sunSize: 0.006, gain: '#fff2e4', rimCol: '#ffb070', rim: 0.45, bloom: 0.34, bloomT: 0.95, expo: 1.02, cloudTint: '#f0a8a0', hemiK: 0.18 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
export const lightFor = (S, f) => { const C = camAt(f); let L = { ...LIGHTS[S.light] };
  if (S.light !== 'desk') { if (f >= 1000) L = mixL(DAY, LIGHTS.gold, smooth(ramp(f, 1034, 1062)));
    const alt = C.pos[1], k = clamp(Math.log(Math.max(alt, 20) / 60) / Math.log(12000 / 60)); L.fogNear = lerp(L.fogNear, 9000, k); L.fogFar = lerp(L.fogFar, 60000, k); L.sat = (L.sat || 1) + 0.06 * k; if (alt > 300) L.cloudsOn = false; }
  L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 12, 300); return L; };
// ---------- vehicles ----------
const BUSY = RY;
const hookZ = (f) => f < 66 ? -2.7 : f < 91 ? -2.7 - 0.012 * (f - 66) ** 2 : -10.2 - 0.6 * (f - 91);
export const busAt = (f) => { const id = shotAt(f).id;
  if (id === 'hook' || id === 'welcome') return f < 200 ? { p: [4.2, BUSY, hookZ(f)], yaw: Math.PI, stop: f < 62 ? 1 : 0 } : null;
  if (id === 'bus1') return { p: [4.2, BUSY, 21 - 0.45 * (f - 807)], yaw: Math.PI };
  if (id === 'bus2') return { p: [6495.8, BUSY, -6 + 0.55 * (f - 869)], yaw: 0 };
  if (id === 'school') return { p: [6886, BUSY, 744.5], yaw: Math.PI / 2, stop: 1 };
  return null; };
// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const SC = 0.00046875, toDesk = (p) => [40000 + p[0] * SC, 0.962 + p[1] * SC, -0.265625 + p[2] * SC], toWorld = (p) => [(p[0] - 40000) / SC, (p[1] - 0.962) / SC, (p[2] + 0.265625) / SC];
const DK = (f, pw, lw, fov) => KS(f, toDesk(pw), toDesk(lw), fov);
const A_TAIL = [KS(262, [0, 4700, 1500], [0, 0, 680], 52), KS(300, [0, 6400, 800], [0, 0, 700], 52), KS(326, [0, 6150, 780], [0, 0, 690], 52)];
const B_TAIL = [KS(486, [500, 5600, 3600], [0, 0, 900], 50), KS(504, [440, 5000, 3400], [0, 0, 820], 50), KS(526, [320, 3800, 2950], [0, 0, 660], 50)];
const SEQS = [
  { id: 'A', ids: ['hook', 'welcome'], r: [0, 326], k: [KS(0, [-3.6, 7.0, 4.6], [3.6, 6.3, -2.0], 46), KS(40, [-3.4, 6.95, 3.6], [3.6, 6.3, -2.8], 46), KS(72, [-3.0, 7.3, 2.6], [4.0, 6.0, -10], 46),
    KS(100, [-6.5, 9.0, -3.5], [4.2, 5.6, -22], 47), KS(128, [-11, 19, -10], [4, 5, -38], 50), KS(156, [-16, 46, -14], [2, 3, -40], 52),
    KS(190, [-30, 420, 700], [0, 0, -100], 52), KS(228, [-20, 2200, 2600], [0, 0, 600], 52), ...A_TAIL] },
  { id: 'B', ids: ['desk'], r: [280, 526], k: [...A_TAIL.map((k) => DK(k.f, k.pos, k.look, k.fov)), KS(352, D(0, 3.3, 3.5), D(0, 1.15, -1.3), 48), KS(374, D(-3.3, 2.05, 1.7), D(-3.5, 0.98, -0.25), 44),
    KS(410, D(3.1, 2.05, 1.7), D(3.6, 0.98, -0.25), 44), KS(446, D(0, 4.9, 3.7), D(0, 0.96, -0.35), 46), KS(468, D(0.2, 4.0, 2.4), D(0, 0.962, 0.3), 48), ...B_TAIL.map((k) => DK(k.f, k.pos, k.look, k.fov))] },
  { id: 'CD', ids: ['cut', 'people', 'drive', 'bus1'], r: [484, 868], logy: true, k: [...B_TAIL, KS(556, [120, 1300, 1600], [0, 0, 400], 50), KS(578, [-8, 60, 420], [0, 4, 250], 50),
    KS(600, [-4, 12, 300], [0, 5, 236], 48), KS(624, [-2.5, 7.3, 267], [0, 5.6, 229], 46), KS(642, [1.5, 7.7, 259], [0, 5.4, 226], 46), KS(664, [8, 42, 305], [0, 2, 165], 52), KS(700, [0, 2600, 3600], [0, 0, 500], 54),
    KS(744, [2000, 8200, 700], [2900, 0, -500], 55), KS(800, [3400, 10600, -200], [3400, 0, -1400], 55), KS(815, [400, 2400, 60], [0, 0, -150], 52), KS(826, [-6, 160, 60], [2, 4, 0], 50), KS(838, [-9, 15, 44], [4, 5, 8], 48),
    KS(846, [-3.6, 7.8, 19], [4.0, 5.8, 3.0], 46), KS(868, [-2.6, 7.0, -2], [4.2, 5.8, -12], 46)] },
  { id: 'E', ids: ['bus2'], r: [869, 905], k: [KS(869, [6489.8, 6.6, -14], [6496, 6.0, 2], 46), KS(905, [6490.2, 6.8, 2.5], [6496, 6.0, 20], 46)] },
  { id: 'F', ids: ['school', 'bus3', 'twist', 'canada', 'town'], r: [906, 1212], logy: true, k: [KS(906, [6912, 6.3, 741], [6894, 5.8, 754], 48), KS(930, [6915, 9.5, 737], [6898, 6.0, 754], 48),
    KS(952, [6500, 1600, 260], [6300, 0, 80], 54), KS(984, [3800, 10600, -150], [3500, 0, -1350], 55), KS(1024, [3400, 11600, -250], [3400, 0, -1500], 55),
    KS(1040, [3150, 9200, -290], [3100, 0, -1400], 54), KS(1053, [600, 1100, -500], [0, 0, -190], 52), KS(1059, [-6, 120, -150], [-4, 5, -60], 50), KS(1065, [-9, 16, -86], [-4, 5, -34], 48), KS(1078, [-9.5, 9.5, -62], [-4.2, 5, -20], 46),
    KS(1100, [-11.5, 7.6, -22], [-4.5, 5.4, 12], 46), KS(1130, [-12, 7.6, 26], [-7, 5, 62], 46), KS(1152, [-11.5, 8.0, 68], [-24, 5.2, 104], 46), KS(1178, [-10.5, 7.2, 90], [-28, 5.4, 108], 46), KS(1212, [-3.5, 7.2, 112], [28, 6, 126], 48)] },
];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const expandK = (K) => K;
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const LG = (Dq, p) => Dq.logy ? [p[0], Math.log(Math.max(p[1], 0.5)), p[2]] : p, UL = (Dq, p) => Dq.logy ? [p[0], Math.exp(p[1]), p[2]] : p;
// look is stored relative to the camera (direction * distance) so fast dives keep a stable heading
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => LG(Dq, k.pos)), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const P = UL(Dq, pos), dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos: P, look: add3(P, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camG = (Dq, f) => { const [a, b] = Dq.r, R = 14, sg = 5.2; let w = 0; const acc = { pos: [0, 0, 0], dir: [0, 0, 0], ld: 0, fov: 0, roll: 0 };
  for (let j = -R; j <= R; j++) { const g = f + j; if (g < a || g > b) continue; const k = Math.exp(-(j * j) / (2 * sg * sg)), c = camSmooth(Dq, g), p = LG(Dq, c.pos), d = sub(c.look, c.pos), l = Math.hypot(...d); w += k;
    for (let i = 0; i < 3; i++) { acc.pos[i] += p[i] * k; acc.dir[i] += d[i] / l * k; } acc.ld += Math.log(l) * k; acc.fov += c.fov * k; acc.roll += c.roll * k; }
  const P = UL(Dq, acc.pos.map((v) => v / w)); return { pos: P, look: add3(P, mul(norm(acc.dir), Math.exp(acc.ld / w))), fov: acc.fov / w, roll: acc.roll / w }; };
const camSeq = (id, f) => camG(SEQS.find((s) => s.id === id), f);
const mixCam = (A, B, k) => { const pa = A.pos, pb = B.pos, da = sub(A.look, A.pos), db = sub(B.look, B.pos); const P = pa.map((v, i) => lerp(v, pb[i], k)), Dd = norm(da.map((v, i) => lerp(v / Math.hypot(...da), db[i] / Math.hypot(...db), k))), L = lerp(Math.hypot(...da), Math.hypot(...db), k);
  return { pos: P, look: add3(P, mul(Dd, L)), fov: lerp(A.fov, B.fov, k), roll: lerp(A.roll || 0, B.roll || 0, k) }; };
// whip pans (hidden cuts): [boundary frame (first frame of the new shot), direction]
const WHIPS = [[869, 1], [906, 1]], WN = 5, WANG = 75;
const camRaw = (f) => { const S = shotAt(f), Dq = seqOf(S.id); let c = camG(Dq, f);
  if (Dq.id === 'B' && f < 330) c = mixCam({ ...c, pos: toDesk(camSeq('A', f).pos), look: toDesk(camSeq('A', f).look), fov: camSeq('A', f).fov }, c, smooth(ramp(f, 300, 326)));
  if (Dq.id === 'CD' && f < 528) { const b = camSeq('B', f); c = mixCam({ pos: toWorld(b.pos), look: toWorld(b.look), fov: b.fov, roll: 0 }, c, smooth(ramp(f, 502, 526))); }
  // whip yaw offsets
  c.whip = 0; for (const [B, dir] of WHIPS) { let a = 0; if (f >= B - WN && f < B) a = dir * WANG * Math.pow((f - (B - WN - 1)) / (WN + 1), 2.2); else if (f >= B && f < B + WN) a = -dir * WANG * Math.pow(1 - (f - B + 1) / (WN + 1), 2.2); if (a) { const d = sub(c.look, c.pos), r = a * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r); c.look = add3(c.pos, [d[0] * cs - d[2] * sn, d[1], d[0] * sn + d[2] * cs]); c.whip = a; } }
  const alt = c.pos[1]; const d = alt > 400 ? 1.2 : alt > 60 ? 0.3 : 0.012;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)];
  const desk = Dq.id === 'B'; c.far = desk ? 200 : alt > 3000 ? 60000 : alt > 300 ? 20000 : 6000; c.near = desk ? 0.01 : alt > 3000 ? 15 : alt > 300 ? 2 : alt > 40 ? 0.3 : 0.05; return c; };
export const camAt = (f) => { const S = shotAt(f), c = camRaw(f);
  c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && seqOf(shotAt(f - 1).id) === seqOf(S.id) || c.whip) { const p = c.whip && f > 0 && seqOf(shotAt(f - 1).id) !== seqOf(S.id) ? camRaw(f + 1) : camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = c.whip ? 0.09 : c.pos[1] > 30 ? 0.008 : 0.02; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); const alt = C.pos[1];
  if (S.id === 'desk') k = 2.4; if (alt < 12 && S.light !== 'desk') k = 1.6; if (S.id === 'hook' && f < 80) { k = 2.2; focus = dist(C.pos, [3.5, 6.3, -2.0]); } return { focus, cinf: k, near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.03; W.mote = 0.006; W.moteBox = 12; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.3, 0.02, 0.1];
  const C = camAt(f); W.near = C.pos[1] < 220;
  const b = busAt(f); if (b) W.bus = b;
  W.bars = [['twist', 'canada', 'town'].includes(id) ? 1 : 0, id === 'hook' ? smooth(ramp(f, 56, 72)) : (id === 'bus1' || id === 'welcome') ? 1 : 0, id === 'bus2' ? 1 : 0, 0];
  if (id === 'desk') { W.mapk = sst(374, 410, f); W.maptip = f > 462 ? 0.55 + 0.2 * Math.sin(f * 0.4) : 0; }
  if (id === 'desk' && f > 452) W.mapk = 1;
  if (id === 'cut') { W.bline = 1; W.tip = (0.45 + 0.2 * Math.sin(f * 0.35)) * smooth(ramp(f, 494, 508)) * (1 - smooth(ramp(f, 548, 566))); }
  if (id === 'welcome' && f > 230) { W.tip = 0.25 * smooth(ramp(f, 230, 260)); W.bline = smooth(ramp(f, 250, 280)); }
  if (id === 'people' && f > 660) { W.bline = 1; W.tip = 0.3 * smooth(ramp(f, 662, 690)); }
  if (id === 'drive') { W.route = smooth(ramp(f, 715, 796)); W.bline = 1; W.tip = 0.3 * (1 - smooth(ramp(f, 709, 730))); }
  if (id === 'bus1') { W.route = 1 - smooth(ramp(f, 806, 818)); W.bline = 1 - smooth(ramp(f, 806, 822)); }
  if (id === 'bus3') { W.route = 1; W.bline = 1; }
  if (id === 'twist') { W.route = 1 - smooth(ramp(f, 1040, 1050)); W.bline = 1 - smooth(ramp(f, 1040, 1052)); }
  const cars = [];
  if (['twist', 'canada', 'town'].includes(id)) { for (let i = 0; i < 20; i++) { const z = -178 + i * 8.6 + (f - 1026) * 0.32; if (z > 40) continue; cars.push({ p: [-4.2, RY, z], yaw: 0 }); }
    [[-24, 105, -1], [-34, 105, 1], [-24, 111, 1], [-34, 111, -1], [-24, 99, -1], [-34, 117, 1]].forEach(([x, z, d]) => cars.push({ p: [x, 4.3, z], yaw: d * Math.PI / 2 }));
    for (let i = 0; i < 9; i++) cars.push({ p: [21, 4.3, 105.5 + i * 6], yaw: (i % 2 ? 1 : -1) * Math.PI / 2, flag: i % 3 !== 1 }); }
  if (id === 'people' || id === 'cut') { [[-12.5, 182, 0], [11.5, 214, Math.PI], [-12.5, 262, Math.PI]].forEach(([x, z, y]) => cars.push({ p: [x, 4.15, z], yaw: y, flag: false })); }
  W.cars = cars;
  // 3D extruded text
  const T3 = {}, FLAT = -Math.PI / 2, hi = ['welcome', 'cut', 'drive', 'bus3'].includes(id) || (id === 'people' && f > 670) || (id === 'bus1' && f < 822) || (id === 'twist' && f < 1052);
  if (hi) { const ka = (id === 'welcome' || (id === 'cut' && f < 536)) ? 1 : smooth(ramp(C.pos[1], 1500, 2700)); const kp = (id === 'welcome' ? smooth(ramp(f, 172, 196)) : 1) * ka, kc = (id === 'welcome' ? smooth(ramp(f, 214, 236)) : 1) * ka;
    T3.pr = { k: kp, p: [0, 24, 1150], rx: FLAT, pop: 0.6 + 0.4 * M.back(clamp(kp), 1.6), ext: kp }; T3.ca = { k: kc, p: [0, 26, -1500], rx: FLAT, pop: 0.6 + 0.4 * M.back(clamp(kc), 1.6), ext: kc }; }
  if (id === 'cut') { const k = smooth(ramp(f, 506, 520)) * (1 - smooth(ramp(f, 556, 566))); T3.still = { k, p: [0, 40, 1820], rx: FLAT, pop: 0.5 + 0.5 * M.back(clamp(k), 1.8), ext: k }; }
  if (id === 'people' && f < 652) { const k = smooth(ramp(f, 572, 588)) * (1 - smooth(ramp(f, 640, 652))), n = Math.round(lerp(0, 1200, M.easeOut(ramp(f, 576, 612))) / 50) * 50;
    T3.n1200 = { k, p: [0, 12.6, 221], text: '~' + n.toLocaleString('en-US'), pop: 0.4 + 0.6 * M.back(clamp(k), 1.8), ext: k }; const k2 = smooth(ramp(f, 600, 614)) * (1 - smooth(ramp(f, 640, 652))); T3.amer = { k: k2, p: [0, 10.0, 221.2], pop: k2, ext: k2 }; }
  if (id === 'desk') { const k = smooth(ramp(f, 414, 428)) * (1 - smooth(ramp(f, 470, 484))); T3.n49 = { k, p: [0.6, 0.962, -0.62], rx: -0.55, pop: 0.4 + 0.6 * M.back(clamp(k), 1.8), ext: k }; }
  if (id === 'canada' || (id === 'twist' && f > 1060)) { const k = smooth(ramp(f, 1072, 1086)) * (1 - smooth(ramp(f, 1092, 1099))); T3.thou = { k, p: [-4.2, 13, -10], ry: Math.PI, pop: 0.4 + 0.6 * M.back(clamp(k), 1.8), ext: k }; }
  W.t3 = T3;
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.6 : 0.8) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.14) => q(Math.abs(Math.sin(f * 0.25 + ph)) * h, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const KIDS = ['prK1', 'prK2', 'prK3', 'prK4'], RES = ['prA', 'prB', 'prC', 'prD'], CAN = ['caA', 'caB', 'caC'];
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (a && dist([a.x, a.y, a.z], C.pos) < 140 && dist([a.x, a.y, a.z], C.pos) > 0.6) out.push(a); };
  const b = busAt(f); if (b && id !== 'school') { const cs = Math.cos(b.yaw), sn = Math.sin(b.yaw), W_ = (lx, ly, lz) => [b.p[0] + lx * cs + lz * sn, b.p[1] + ly, b.p[2] - lx * sn + lz * cs];
    add(person(T, f, 'prDriver', 6000, W_(0.62, 0.72, 3.15), { R: 'hang', expr: 'smile', facing: 0 }, { s: 0.66, blob: false, shadow: false, pen: false }));
    for (let i = 0; i < 11; i++) { const side = i < 7 ? 1 : -1, wi = i < 7 ? i : (i - 7) * 2, lz = -4.8 + wi * 1.1125, lx = side * 0.72;
      add(person(T, f, KIDS[i % 4], 6010 + i, W_(lx, 1.3, lz), { R: (i + Math.floor(f / 18)) % 3 === 0 ? 'wave' : (i % 3 === 1 ? 'up' : 'hang'), wv: q(f * 0.3 + i, 1), expr: ['laugh', 'grin', 'smile'][i % 3], kid: 1 }, { s: 0.58, blob: false, shadow: false, pen: false })); } }
  if (id === 'hook' || (id === 'welcome' && f < 200)) add(person(T, f, 'prOffCA', 6100, [7.1, 4.45, -6.0], { R: f > 50 ? 'wave' : 'hang', L: 'hang', wv: q(f * 0.3, 1), expr: f > 50 ? 'grin' : 'stern', facing: -0.3 }));
  if (id === 'bus1') add(person(T, f, 'prOffCA', 6101, [7.1, 4.45, -6.0], { R: 'wave', wv: q(f * 0.3, 1), expr: 'grin', facing: -0.3 }));
  if (id === 'bus2') add(person(T, f, 'prOff', 6200, [6492.9, 4.45, 5.2], { R: f > 880 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: 'grin', facing: 0.3 }));
  if (id === 'school' || (id === 'bus3' && f < 960)) { for (let i = 0; i < 12; i++) { const k = clamp((f - 904) / 30 - (i % 4) * 0.06 - Math.floor(i / 6) * 0.09), sx = 6884 + (i % 6) * 1.1, sz = 747.6 + Math.floor(i / 6) * 0.9, ex = 6898 + ((i % 3) - 1) * 1.2, ez = 758.4 - Math.floor(i / 6) * 0.8;
      add(person(T, f, KIDS[i % 4], 6210 + i, [lerp(sx, ex, io(k)), 4.36 + (k < 1 && k > 0 ? hop(f, i, 0.12) : 0), lerp(sz, ez, io(k))], { R: i % 3 === 0 ? 'up' : 'wave', wv: q(f * 0.3 + i, 1), step: stepAt(f, 0.09, i * 0.3), expr: ['laugh', 'grin', 'smile'][i % 3], kid: 1, prop: i % 4 === 2 ? 'book' : undefined }));
      }
    add(person(T, f, 'prB', 6230, [6904.5, 4.36, 758.8], { R: 'wave', wv: q(f * 0.3, 1), expr: 'smile', facing: -0.2 })); }
  if (id === 'people' || (id === 'cut' && f > 540)) { const r = RNG(71); let n = 0; for (let k = 0; k < 9; k++) { const cnt = 4 + k, w = 3.6 + 0.9 * k; for (let i = 0; i < cnt; i++) { const x = lerp(-w, w, i / (cnt - 1)) + (r() - 0.5) * 0.7, z = 246 - 2.6 * k + (r() - 0.5) * 0.9, kid = (n % 5) === 3;
      if (Math.abs(Math.abs(x) - 6.1) < 0.45) continue; const gy = Math.abs(x) < 6 ? 4.25 : Math.abs(x) < 8.6 ? 4.4 : 4.12;
      add(person(T, f, kid ? KIDS[n % 4] : RES[n % 4], 6300 + n, [x, gy + (kid ? hop(f, n) : 0), z], { R: n % 3 ? 'wave' : 'up', wv: q(f * 0.3 + n, 1), expr: ['laugh', 'grin', 'smile'][n % 3], facing: 0.25 * (r() - 0.5), kid, prop: n % 7 === 2 ? 'flagUS' : undefined })); n++; } } }
  if (id === 'town' || (id === 'canada' && f > 1130)) { [[-29, 103.3, 'carry'], [-29, 112.8, 'wave'], [-24.5, 96.6, 'up'], [-34.5, 118.6, 'carry']].forEach(([x, z, R_], i) => add(person(T, f, CAN[i % 3], 6500 + i, [x, 4.3, z], { R: R_, prop: R_ === 'carry' ? 'bag' : undefined, wv: q(f * 0.3 + i, 1), expr: ['laugh', 'grin', 'smile'][i % 3] })));
    const r = RNG(81); for (let i = 0; i < 12; i++) { const x = 26.5 + r() * 2.6, z = 108 + r() * 34; add(person(T, f, CAN[i % 3], 6600 + i, [x, 4.3, z + (i % 3 === 0 ? (f - 1151) * 0.03 : 0)], { R: i % 2 ? 'carry' : 'wave', prop: i % 2 ? 'bag' : undefined, wv: q(f * 0.3 + i, 1), step: i % 3 === 0 ? stepAt(f, 0.08, i * 0.3) : 0, expr: ['grin', 'laugh', 'smile'][i % 3] })); } }
  if (id === 'desk') { const shake = f > 462 && f < 492; add(person(T, f, 'dipGB', 6400, D(-1.3, 0, -3.4), { R: shake ? 'reach' : 'hang', L: f > 300 && f < 340 ? 'hip' : 'hang', expr: shake ? 'laugh' : f > 410 ? 'grin' : 'smile', facing: 0.3, look: shake ? 0.6 : 0 }, { s: 1.0 }));
    add(person(T, f, 'dipUS', 6401, D(1.3, 0, -3.4), { L: shake ? 'reach' : 'hang', R: f > 412 && f < 450 ? 'thumb' : 'hang', expr: shake ? 'laugh' : 'grin', facing: -0.3, look: shake ? -0.6 : 0 }, { s: 1.0 })); }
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
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], pin: [0.05, 0.16, 0.47], label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], cross: [0.2, 0.2, 0.47] };
export const fxAt = (f, T) => {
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
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sub = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sub), f0, f1, { kind: 'plain', sy, s, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const pin = (key, text, f0, f1, pos, col = '#e8402a', sub = '', o = {}) => UI(key, (p) => T.fxMapPin(p, text, col, sub), f0, f1, { kind: 'pin', at: pos, s: 0.42, ...o });
  const crossN = (key, n, f0, f1, sy, lab = 'BORDER CHECKS', o = {}) => UI(key + n, (p) => T.fxCross(p, n, lab), f0, f1, { kind: 'cross', sy, s: 0.5, ...o });
  // hook
  big('h1', '4 BORDERS', -1, 152, 0.68, 0.72, '#ffd84a', 'JUST TO GET TO SCHOOL', { inF: 1 });
  if (id === 'hook') crossN('c', f < 66 ? 0 : f < 113 ? 1 : Math.min(4, 1 + Math.floor((f - 113) / 7)), -1, 155, -0.6, 'EVERY SCHOOL DAY', { inF: 1 });
  // welcome
  if (id === 'welcome') { plain('wa', 'WASHINGTON, USA', 180, 280, -0.66, 0.5, '#8adcff', '', { size: 90 }); }
  // 1846 desk
  if (id === 'desk') { stamp('yr', '1846', 296, 362, 0, -0.38, '#c0392b'); hand('sl', 'one straight line', 376, 416, 0.7, 0.62); plain('49p', 'THE 49TH PARALLEL', 420, 460, 0.72, 0.5, '#ffd84a', '', { size: 100 });
    plain('nn', 'NOBODY NOTICED...', 462, 493, 0.7, 0.56, '#ffffff', '', { size: 110 }); }
  if (id === 'cut') { stamp('co', 'CUT OFF!', 508, 562, 0, 0.12, '#2a6ab8');   }
  // people
  if (id === 'people') {
    if (f > 650) { wlabel('s1', 'CANADA', 652, 708, [0, 100, -600], '#ff9a9a', '#241726', '', { s: 0.42 }); wlabel('s2', 'SEA', 676, 708, [-2200, 30, 1000], '#8adcff', '#241726', '', { s: 0.42 }); wlabel('s3', 'SEA', 682, 708, [2300, 30, 1300], '#8adcff', '#241726', '', { s: 0.42 }); } }
  // drive map
  if (id === 'drive' || id === 'bus3') { pin('d0', 'POINT ROBERTS', 712, 1025, [0, 50, 1500], '#2a6ab8', 'USA'); wlabel('d1', 'CANADA', 716, 1025, [3000, 50, -3600], '#ff9a9a', '#241726', '', { s: 0.42 }); pin('d2', 'BLAINE', 722, 1025, [6800, 50, 1200], '#2a6ab8', 'USA'); }
  if (id === 'drive') { plain('dr', 'DRIVING TO THE USA?', 716, 806, 0.74, 0.56, '#ffd84a', '', { size: 110 }); stamp('tc', 'THROUGH CANADA', 776, 806, 0, -0.05, '#e2363b', { outF: 3 });
    const r = routeAt(smooth(ramp(f, 715, 796))); push(FX('caricon', (p) => T.fxGlow(p, 1, '90,220,255'), [r.x, 90, r.z], 160, { face: 'cam', ndSkip: true, over: true })); }
  // bus montage
  if (id === 'bus1') crossN('b1', f < 846 ? 0 : 1, 809, 868, -0.6, 'BORDER CHECK #1', { outF: 2 });
  if (id === 'bus2') crossN('b2', f < 884 ? 1 : 2, 869, 905, -0.6, 'BORDER CHECK #2', { inF: 1, outF: 2 });
  if (id === 'school') { crossN('b2s', 2, 906, 930, -0.6, 'BORDER CHECK #2', { inF: 1, outF: 2 }); plain('sb', 'SCHOOL IN BLAINE!', 907, 930, 0.72, 0.58, '#ffd84a', 'USA', { outF: 3, size: 110 }); }
  if (id === 'bus3') { const u = ramp(f, 934, 975); crossN('b3', u < 0.03 ? 2 : u < 0.97 ? 3 : 4, 931, 1025, f > 988 ? 0.3 : -0.6, '...AND BACK', { inF: 1, outF: 4 }); const r = routeAt(1 - smooth(u)); push(FX('busicon', (p) => T.fxGlow(p, 1, '255,214,80'), [r.x, 90, r.z], 170, { face: 'cam', ndSkip: true, over: true }));
    UI('wk' + q(ramp(f, 992, 1018), 1), (p) => T.fxWeek(p, ramp(f, 992, 1018)), 990, 1025, { kind: 'map', sy: -0.18, s: 0.5, outF: 3 }); plain('ev', 'EVERY SCHOOL DAY', 990, 1025, 0.74, 0.56, '#ffd84a', '', { size: 110 }); }
  // twist + Canadians
  big('tw', "HERE'S THE TWIST", 1028, 1068, -0.42, 0.66, '#ffd84a', '', { outF: 4 });
  if (id === 'canada') { plain('th', 'OF CANADIANS', 1078, 1150, 0.74, 0.56, '#ff9a9a', 'CROSS THE OTHER WAY', { outF: 4, size: 110 }); pin('us2', 'POINT ROBERTS', 1104, 1146, [-4, 12, 46], '#2a6ab8', 'USA', { outF: 4 }); }
  if (id === 'town') { UI('ch' + q(ramp(f, 1160, 1185), 1), (p) => T.fxCheaper(p, ramp(f, 1160, 1185)), 1152, 1215, { kind: 'map', sy: -0.5, s: 0.56, outF: 1 }); }
  return out; };
