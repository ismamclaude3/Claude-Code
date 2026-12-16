// "The World's Shortest Flight" -- Westray -> Papa Westray, Orkney (35.3 s, 1060 frames @ 30 fps).
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
export const FPS = 30, TOTAL = 1060;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// ---------- route geometry (mirrors w_ork.js) ----------
const RL = Math.hypot(2720, 380), RU = [2720 / RL, -380 / RL], RN = [-RU[1], RU[0]], RA = [-220 * RU[0], -220 * RU[1]], STR = 7.06, RYAW = Math.atan2(RU[0], RU[1]), WSs = 220, PSs = 220 + RL;
const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const routeH = (s) => s < 330 ? 0 : s < 1000 ? 42 * sst(330, 1000, s) : s < 2350 ? 42 : s < 2830 ? 42 * (1 - sst(2350, 2830, s)) : 0;
const R2 = (s, n = 0, y = STR) => [RA[0] + RU[0] * s + RN[0] * n, y, RA[1] + RU[1] * s + RN[1] * n];
const PSOCK = (() => { const [x, , z] = R2(PSs - 205, -40); return [x, 6.98 + 6.3 * 1.25, z]; })();
const pose = (s, o = {}) => { const h = routeH(s), dh = (routeH(s + 4) - routeH(s - 4)) / 8, rev = !!o.rev;
  return { p: R2(s, o.n || 0, STR + h), yaw: RYAW + (rev ? Math.PI : 0), pitch: (rev ? -1 : 1) * Math.atan(dh) * 0.8 + (o.flare || 0), roll: o.roll || 0, ph: o.ph, spin: o.spin ?? 1, sc: o.sc || 1 }; };
const E = (x, y, z) => [60000 + x, y, z];
const io = (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); };

export const SHOTS = [
  { id: 'hook', a: 0, b: 110, light: 'day', sets: ['ork'] },
  { id: 'short', a: 111, b: 288, light: 'aer', sets: ['ork'] },
  { id: 'cab', a: 289, b: 412, light: 'cab', sets: ['cab'] },
  { id: 'sched', a: 413, b: 483, light: 'day', sets: ['ork'] },
  { id: 'race', a: 484, b: 567, light: 'aer', sets: ['ork'] },
  { id: 'log', a: 568, b: 670, light: 'day', sets: ['ork'] },
  { id: 'teach', a: 671, b: 748, light: 'day', sets: ['ork'] },
  { id: 'sock', a: 749, b: 888, light: 'clear', sets: ['ork'] },
  { id: 'twist', a: 889, b: 940, light: 'twist', sets: ['ork'] },
  { id: 'edi', a: 941, b: 1059, light: 'edi', sets: ['edi'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const DAY = { az: 205, el: 36, sky: '#c4def2', ground: '#7a9a5a', hemi: 0.98, sun: '#fff0d4', sunI: 2.8, fog: '#d2e4f0', fogNear: 700, fogFar: 5200, skyTop: '#2f6fd0', skyHor: '#e2eef6', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.24, gain: '#fffcf2', vig: 0.24, shadowExt: 60, bloom: 0.55, bloomT: 0.82, rim: 0.8, rimCol: '#fff0d8', ao: 0.42, expo: 1.04 };
export const LIGHTS = {
  day: DAY,
  aer: { ...DAY, fogNear: 2600, fogFar: 15000, fog: '#cfe2f0', sat: 1.26, vig: 0.26 },
  clear: { ...DAY, fogNear: 3200, fogFar: 14000, sat: 1.25 },
  cab: { ...DAY, az: 230, el: 40, fogNear: 400, fogFar: 3200, bloom: 0.6 },
  gold: { ...DAY, az: 250, el: 9, sky: '#e8b08a', sun: '#ffb070', sunI: 2.2, fog: '#e0b8a0', skyTop: '#4a5aa8', skyHor: '#ffc890', sunDisc: '#ffe0b0', sunSize: 0.006, gain: '#fff2e4', rimCol: '#ffb070', rim: 1.1, bloom: 0.8, bloomT: 0.72, expo: 1.06, cloudTint: '#f0a8a0' },
  twist: { az: 250, el: 13, sky: '#d09a96', ground: '#4a4a60', hemi: 0.86, sun: '#ffa070', sunI: 2.1, fog: '#a8788a', fogNear: 2600, fogFar: 15000, skyTop: '#1c2462', skyHor: '#ff9a6a', sunDisc: '#ffd8a0', sunSize: 0.006, stars: 0.3,
    sat: 1.22, gain: '#fff0e8', lift: '#08040e', vig: 0.4, shadowExt: 80, bloom: 1.0, bloomT: 0.66, rim: 1.0, rimCol: '#ffa070', ao: 0.4, expo: 1.06, cloudTint: '#e898a0' },
  edi: { ...DAY, az: 215, el: 34, fogNear: 2400, fogFar: 14000, fog: '#d8e2ec', skyTop: '#3a76d0', sat: 1.22 },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
export const lightFor = (S, f) => { const C = camAt(f); let L = { ...LIGHTS[S.light] };
  if (S.id === 'log' && f > 572) { const k = 0.5 - 0.5 * Math.cos((f - 572) / 46 * Math.PI * 2); L = mixL(LIGHTS.day, LIGHTS.gold, k * 0.85); L.az = 205 + (f - 572) * 3.2; }
  if (S.id === 'twist') L = mixL(LIGHTS.aer, LIGHTS.twist, smooth(ramp(f, 889, 905)));
  if (C.pos[1] > 320 && S.id !== 'short') L.cloudsOn = false; if (S.id === 'short' && f > 190) L.cloudsOn = false;
  L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 12, 300); return L; };
// ---------- plane motion ----------
const sHook = (f) => f <= 78 ? 2830 - 2.1 * (78 - f) : (() => { const u = Math.min(f - 78, 100); return 2830 + 2.1 * u - 0.0105 * u * u; })();
const phHook = (f) => f < 150 ? f / 30 * 42 : 210 + 14 * (1 - Math.exp(-(f - 150) / 15));
const sRec = (f) => 40 + 2900 * io((f - 484) / 64), sGh = (f) => 40 + 2900 * io((f - 484) / 108.7);
const HOP = 23; const sLog = (f) => { const u = Math.max(0, f - 572) / HOP, k = Math.floor(u), t = u - k, e = io(t); return k % 2 === 0 ? { s: 2935 - 2800 * e, rev: true } : { s: 135 + 2800 * e, rev: false }; };
const cabY = (f) => 7.41 + 32.6 * (1 - sst(289, 392, f)) + (f > 392 && f < 408 ? 0.24 * Math.abs(Math.sin((f - 392) * 0.55)) * Math.exp(-(f - 392) / 5) : 0);
const cabIsl = (f) => f <= 392 ? -130 + 2.6 * (392 - f) : (() => { const u = Math.min(f - 392, 20); return -130 - (2.6 * u - 0.065 * u * u); })();
const eX = (f) => f < 958 ? 60 : 60 + 2420 * io((f - 958) / 88), eH = (x) => 34 * sst(300, 760, x) * (1 - sst(1900, 2360, x));
const plAt = (f) => { const S = shotAt(f), id = S.id;
  if (id === 'hook' || id === 'short' || id === 'twist' || id === 'teach') return id === 'twist' || id === 'teach' ? pose(2935, { spin: 0, ph: 1.2 }) : pose(sHook(f), { flare: 0.075 * sst(46, 72, f) * (1 - sst(80, 94, f)), ph: phHook(f), spin: f < 160 ? 1 : 0 });
  if (id === 'sched' || id === 'sock') return pose(205, { ph: f / 30 * (id === 'sock' && f > 862 ? 46 : 30), spin: 1 });
  if (id === 'race') return pose(sRec(f), { sc: 9, ph: f });
  if (id === 'log') { if (f < 572) return pose(2935, { spin: 0, ph: 1.2 }); const L = sLog(f); return pose(L.s, { rev: L.rev, ph: f }); }
  return null; };
const P0 = (f) => plAt(f).p;
// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const fb = (s, a, n) => [RU[0] * s + RN[0] * n, a, RU[1] * s + RN[1] * n]; // offset in route basis (fwd, up, left)
const lerpK = (keys, f) => { let i = 0; while (i < keys.length - 2 && f > keys[i + 1][0]) i++; const [fa, ...A] = keys[i], [fb_, ...B] = keys[i + 1]; const u = smooth(ramp(f, fa, fb_)); return A.map((v, j) => Array.isArray(v) ? v.map((w, m) => w + (B[j][m] - w) * u) : v + (B[j] - v) * u); };
const follow = (f0, f1, step, offs, fovs) => { const out = []; for (let f = f0; f <= f1; f += step) { const [o, l, fv] = lerpK(offs, f); const p = P0(f); out.push(KS(f, add3(p, fb(...o)), add3(p, fb(...l)), fv)); } return out; };
const cabW = (f, x, y, z) => [30000 + x, cabY(f) + y, z];
const cabKeys = () => { const B = [[289, [2.3, 3.0, 4.7], [-0.4, 0.95, 2.3], 44], [318, [2.5, 3.3, 4.5], [-0.3, 0.9, 2.0], 46], [342, [3.6, 4.6, 5.4], [0, 0.4, -0.6], 54], [358, [2.4, 2.7, 1.0], [0.45, 0.95, -1.3], 46],
    [376, [2.2, 2.6, 0.5], [0.45, 0.95, -1.3], 44], [394, [8.6, 5.6, 9.6], [0, 0.0, -0.8], 56], [412, [9.4, 5.0, 8.8], [0, 0.0, -1.0], 56]]; const out = [];
  for (let f = 289; f <= 412; f += 4) { const [p, l, fv] = lerpK(B.map((b) => [b[0], b[1], b[2], b[3]]), f); out.push(KS(f, cabW(f, ...p), cabW(f, ...l), fv)); } return out; };
const raceKeys = () => [KS(484, R2(1420, -60, 2750), R2(1500, -20, 0), 58), KS(567, R2(1520, -40, 2550), R2(1600, -10, 0), 58)];
const ediKeys = () => { const out = [KS(941, E(-950, 760, -70), E(1300, 0, -40), 50), KS(970, E(-700, 470, -60), E(1000, 0, -30), 48)];
  for (let f = 990; f <= 1046; f += 8) { const x = eX(f), k = smooth(ramp(f, 990, 1046)); out.push(KS(f, E(x - lerp(300, 140, k), lerp(150, 34, k), lerp(-170, -110, k)), E(x + lerp(220, 60, k), lerp(14, 8, k), lerp(0, 30, k)), 50)); }
  out.push(KS(1059, E(2390, 20, -62), E(2492, 8, 36), 48)); return out; };
const SEQS = [
  { ids: ['hook', 'short'], k: [...follow(0, 104, 8, [[0, [-26, 12, -14], [8, 2, 0], 46], [30, [-22, 9, -18], [6, 2, 0], 46], [60, [-14, 5, -22], [3, 1.5, 0], 46], [80, [-9, 3.4, -24], [1, 1.6, 0], 46], [104, [-16, 9, -32], [0, 2, 4], 48]]),
    KS(150, R2(2700, -150, 300), R2(2950, 20, 7), 50), KS(200, R2(2050, -300, 1250), R2(2300, 0, 0), 54), KS(246, R2(1300, -60, 2950), R2(1520, 0, 0), 56), KS(288, R2(1330, -80, 3900), R2(1560, 0, 0), 58)] },
  { ids: ['cab'], k: cabKeys() },
  { ids: ['sched'], k: [KS(413, R2(228.6, 13.6, 9.2), R2(228, 19, 9.2), 50), KS(436, R2(229, 12.6, 9.3), R2(228, 19, 9.1), 48), KS(462, R2(232, 20, 10.8), R2(210, 3, 8.6), 50), KS(483, R2(230, 21, 10.4), R2(207, 1, 8.6), 48)] },
  { ids: ['race'], k: raceKeys() },
  { ids: ['log'], k: [KS(568, R2(2971.6, 27.8, 9.3), R2(2974.6, 23.6, 8.5), 42), KS(590, R2(2971.2, 28.6, 9.4), R2(2974.4, 23.6, 8.5), 44), KS(625, R2(2992, 48, 24), R2(2960, 10, 10), 52), KS(670, R2(3045, 105, 70), R2(2850, 0, 7), 56)] },
  { ids: ['teach'], k: [KS(671, R2(2952, 18, 9.3), R2(2937, 3, 8.4), 32), KS(704, R2(2950, 17, 9.2), R2(2937, 4.2, 8.4), 32), KS(714, R2(2944, 22, 9.3), R2(2920, 40, 8.8), 46), KS(724, R2(2902, 52, 9.0), R2(2901, 72, 8.9), 48), KS(748, R2(2901, 54, 9.1), R2(2901, 74, 9.2), 46)] },
  { ids: ['sock'], k: [KS(749, R2(156, 37, 9.4), PSOCK, 42), KS(796, R2(160, 36, 9.3), PSOCK, 42), KS(862, R2(160, 36, 9.3), PSOCK, 44), KS(870, R2(162, 37.5, 9.6), R2(700, -8, 9.4), 46), KS(881, R2(168, 40, 10.6), R2(206, 3, 8.6), 48), KS(888, R2(171, 40, 10.8), R2(206, 3, 8.6), 47)] },
  { ids: ['twist'], k: [KS(889, R2(-700, -260, 1500), R2(1500, 0, 0), 54), KS(940, R2(-150, -180, 900), R2(1500, 0, 140), 50, { roll: 7 })] },
  { ids: ['edi'], k: ediKeys() },
];
const FLASH = [[289, 7, 0.7], [413, 6, 0.6], [484, 6, 0.6], [568, 6, 0.5], [671, 6, 0.5], [749, 6, 0.5], [889, 7, 0.7], [941, 8, 0.85]];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0) { const N = get(K[1]), C_ = get(K[0]); return C_.map((v, m) => (N[m] - v) / (K[1].f - K[0].f) * (K.free0 ? 1 : 0)); } if (j === n - 1) { const P = get(K[n - 2]), C_ = get(K[n - 1]); return C_.map((v, m) => (v - P[m]) / (K[n - 1].f - K[n - 2].f) * 0.5); }
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); if (!K.mono) return (N[m] - v) / (K[j + 1].f - K[j - 1].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (D, f) => { const K = D.k; K.mono = true; K.free0 = true; return { pos: herm(K, f, (k) => k.pos), look: herm(K, f, (k) => k.look), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camRaw = (f) => { const S = shotAt(f), D = seqOf(S.id); const c = camSmooth(D, f); const tele = S.id === 'sock' && f > 794 && f < 866;
  const d = tele ? 0 : ['cab', 'log', 'teach', 'sched'].includes(S.id) ? 0.01 : S.id === 'race' || S.id === 'short' && f > 140 ? 0.6 : 0.04;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)];
  if (S.id === 'sock') { const zi = sst(800, 826, f), zo = sst(851, 864, f), lf = Math.log(42) + (Math.log(0.3) - Math.log(42)) * zi; c.fov = f < 851 ? Math.exp(lf) : Math.exp(Math.log(0.3) + (Math.log(c.fov) - Math.log(0.3)) * zo); }
  const far = ['short', 'race', 'twist', 'edi'].includes(S.id) || S.id === 'sock' ? 16000 : 6000; c.far = far; c.near = c.fov < 5 ? 6 : far > 9000 ? (S.id === 'edi' && f > 990 ? 0.5 : 2) : 0.05; return c; };
export const camAt = (f) => { const S = shotAt(f), c = camRaw(f);
  c.flash = 0; for (const [a, n, k] of FLASH) if (f >= a && f < a + n) c.flash = Math.max(c.flash, k * (1 - (f - a) / n)); c.zb = 0; c.iris = 0;
  c.mb = [0, 0]; if (f > 0 && seqOf(shotAt(f - 1).id) === seqOf(S.id)) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my); if (l > 0.007) { const s = Math.min(l, 0.022) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look);
  if (S.id === 'cab') k = f > 384 ? 1 : 3; if (S.id === 'sched' && f < 450) k = 3; if (S.id === 'log' && f < 600) k = 4; if (S.id === 'teach') k = 2;
  return { focus, cinf: k, near: 1 }; };
const trailOf = (fn, f, n = 48, dt = 0.45) => { const out = []; for (let i = 0; i < n; i++) out.push(fn(f - i * dt)); return out; };
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.04; W.mote = 0.006; W.moteBox = 14; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.4, 0.02, 0.2];
  W.pl = plAt(f); W.near = !(id === 'race' || id === 'twist' || (id === 'short' && f > 132));
  if (id === 'short') W.route = smooth(ramp(f, 152, 200)); if (id === 'twist') { W.route = 1; W.lift = 260 * smooth(ramp(f, 903, 938)); }
  if (id === 'race') { W.gh = pose(sGh(f), { sc: 9, ph: f }); W.trail = trailOf((g) => { const p = pose(sRec(Math.max(484, g))).p; return [p[0], p[1] + 30, p[2]]; }, f, 48, 0.6); W.trailW = 26; W.trailFlat = true; W.route = 1; }
  if (id === 'log' && f > 574) { W.trail = trailOf((g) => { const L = sLog(Math.max(572, g)), p = pose(L.s, { rev: L.rev }).p; return [p[0], p[1] + 3.5, p[2]]; }, f, 48, 0.35); W.trailW = 3.2; }
  if (id === 'cab') W.cab = { y: cabY(f), isl: cabIsl(f), pitch: 0.045 * sst(360, 386, f) * (1 - sst(392, 400, f)) + (f > 392 && f < 402 ? -0.012 * Math.sin((f - 392) * 0.9) : 0), roll: 0.012 * Math.sin(f * 0.05) * (1 - sst(384, 392, f)) };
  if (id === 'edi') { W.er = smooth(ramp(f, 944, 978)); const x = eX(f), h = eH(x), dh = (eH(x + 6) - eH(x - 6)) / 12; W.ep = { p: [x, h, 0], yaw: Math.PI / 2, pitch: Math.atan(dh) * 0.8, ph: f, spin: 1, sc: 1 }; }
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.6 : 0.8) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.18) => q(Math.abs(Math.sin(f * 0.25 + ph)) * h, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ISL = ['okA', 'okB', 'okC', 'okD', 'okE', 'okF', 'okG', 'okH'], KIDS = ['okK1', 'okK2', 'okK3', 'okK4', 'okK5'];
const AP = 7.07, GR = 7.02;
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (a && dist([a.x, a.y, a.z], C.pos) < 260) out.push(a); };
  const crowdP = (n = 14) => { const r = RNG(31); for (let i = 0; i < n; i++) { const s = 2942 + r() * 50, nn = 18 + r() * 26, kid = i % 4 === 3, w = kid ? KIDS[i % 5] : ISL[i % 8];
      add(person(T, f, w, 7000 + i, R2(s, nn, AP), { R: i % 3 ? 'wave' : 'up', L: i % 5 === 0 ? 'wave' : 'hang', wv: q(f * 0.3 + i, 1), expr: ['laugh', 'grin', 'smile'][i % 3], facing: 0.3 * (r() - 0.5), kid }, { s: kid ? 0.6 : 0.8 })); }
    add(person(T, f, 'okFire', 7050, R2(2982, 50, AP), { R: 'wave', wv: q(f * 0.3, 1), expr: 'grin' })); add(person(T, f, 'okFire', 7051, R2(2986, 48, AP), { expr: 'smile', facing: -0.3 })); };
  if (id === 'hook' || (id === 'short' && f < 170)) crowdP(16);
  if (id === 'cab') { const y = cabY(f), bump = f > 392 && f < 402 ? q(Math.abs(Math.sin((f - 392) * 0.6)) * 0.12, 2) : 0; const cw = (x, yy, z) => [30000 + x, y + yy, z];
    add(person(T, f, 'okPilot', 7100, cw(-0.45, -0.25 + bump, 2.62), { R: f > 296 && f < 320 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: f > 296 && f < 330 ? 'grin' : f > 386 ? 'whistle' : 'smile', facing: 0.2, look: 0.2 }, { s: 0.78 }));
    const pax = ['okD', 'okG', 'okC', 'okA', 'okB', 'okK3', 'okF', 'okH'], seats = [[-0.45, 1.3], [0.45, 1.3], [-0.45, 0], [0.45, 0], [-0.45, -1.3], [0.45, -1.3], [-0.45, -2.6], [0.45, -2.6]];
    seats.forEach(([x, z], i) => { const kid = i === 5, hit = f > 385; add(person(T, f, pax[i], 7110 + i, cw(x, (kid ? -0.05 : -0.25) + bump * (1 + (i % 3) * 0.4), z + 0.06), { R: kid && f > 350 && f < 384 ? 'up' : hit && i % 2 ? 'up' : i === 0 ? 'hang' : 'hang', L: hit && i % 3 === 0 ? 'cheek' : 'hang', prop: i === 0 ? 'binoc' : undefined,
      expr: hit ? ['shock', 'laugh', 'shock', 'grin', 'laugh', 'shock', 'grin', 'laugh'][i] : kid && f > 350 ? 'nervous' : ['smile', 'grin', 'smile', 'neutral', 'smile', 'grin', 'smile', 'grin'][i], facing: 0.15 * (i % 2 ? -1 : 1), kid }, { s: kid ? 0.62 : 0.78 })); }); }
  if (id === 'sched') { add(person(T, f, 'okPilot', 7200, R2(209.5, 4.0, GR), { R: 'wave', wv: q(f * 0.3, 1), expr: 'grin', facing: 0.3 })); add(person(T, f, 'okFire', 7201, R2(196, -14, GR), { expr: 'smile', facing: -0.2 }));
    ['okE', 'okD', 'okK1', 'okC'].forEach((w, i) => { const k = clamp((f - 440 - i * 5) / 43), s = lerp(214 + i * 3.2, 211 + i * 2.0, M.easeOut(k)), nn = lerp(12 + i * 0.6, 4 + i * 1.4, M.easeOut(k)); add(person(T, f, w, 7210 + i, R2(s, nn, k > 0.5 ? GR : AP), { step: k > 0 && k < 1 ? stepAt(f, 0.08, i * 0.3) : 0, R: i === 1 ? 'carry' : 'hang', prop: i === 1 ? 'bag' : undefined, expr: ['grin', 'smile', 'laugh', 'smile'][i], facing: -0.5, kid: i === 2 })); }); }
  if (id === 'log') { add(person(T, f, f > 628 ? 'okPilotG' : 'okPilot', 7300, R2(2974.6, 23.6, AP), { R: 'carry', prop: 'book', L: f > 628 ? 'belly' : 'hang', expr: f < 600 ? 'grin' : f > 628 ? 'whistle' : 'smile', facing: 0.1, look: 0.1 })); crowdP(8); }
  if (id === 'teach') { if (f < 716) { const k = clamp((f - 674) / 40); add(person(T, f, 'okTeach', 7400, R2(2936.2 + 0.8 * k, lerp(1.6, 5.4, M.easeOut(k)), GR), { step: k > 0 && k < 1 ? stepAt(f, 0.08) : 0, R: 'carry', prop: 'bag', L: f > 690 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: 'grin', facing: 0.15 }));
      add(person(T, f, 'okPilot', 7401, R2(2942.5, 2.0, GR), { R: 'wave', wv: q(f * 0.3 + 1, 1), expr: 'smile', facing: -0.2 })); }
    else { const k = clamp((f - 716) / 34); add(person(T, f, 'okTeach', 7400, R2(2904 - 1.0 * k, 64 + 4 * M.easeOut(k), AP), { step: k < 1 ? stepAt(f, 0.08) : 0, R: 'carry', prop: 'bag', L: 'wave', wv: q(f * 0.3, 1), expr: 'laugh', facing: 0.3 }));
      for (let i = 0; i < 9; i++) { const s = 2892 + (i % 5) * 4.2 + (i > 4 ? 2.0 : 0), nn = 61 + (i > 4 ? 3.5 : 0) + (i % 2) * 1.0; add(person(T, f, KIDS[i % 5], 7410 + i, R2(s, nn, AP + (f > 728 ? hop(f, i) : 0)), { R: f > 726 ? 'up' : 'wave', L: f > 726 ? 'up' : 'hang', wv: q(f * 0.3 + i, 1), expr: f > 726 ? 'laugh' : 'grin', facing: 0.2 * (i % 2 ? 1 : -1), kid: 1 }, { s: 0.58 })); }
      add(person(T, f, 'okG', 7420, R2(2912, 71, AP), { R: 'wave', wv: q(f * 0.3, 1), expr: 'smile', facing: -0.3 })); } }
  if (id === 'sock') { const board = f > 866; [[168, 38.1, 'okD', 'binoc'], [174, 34.4, 'okF'], [179, 39.3, 'okK2'], [184, 33.2, 'okC']].forEach(([s, nn, w, pr], i) => { const k = board ? clamp((f - 866 - i * 3) / 22) : 0;
      add(person(T, f, w, 7500 + i, R2(s + 3 * M.easeOut(k), nn - 4 * M.easeOut(k), AP), { step: k > 0 && k < 1 ? stepAt(f, 0.08, i * 0.3) : 0, prop: pr, R: i === 3 ? 'point' : 'hang', expr: i === 0 ? 'grin' : ['smile', 'laugh', 'grin', 'smile'][i], facing: 0.6, look: 0.6, kid: w === 'okK2' })); });
    add(person(T, f, 'okPilot', 7510, R2(209.5, 4.0, GR), { R: f > 862 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: 'grin', facing: 0.3 })); }
  return out; };
// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const hud = (C, sx, sy, d, s) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const th = Math.tan(C.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return C.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const UID = (C) => Math.max(3, (C.near || 0.05) * 2.5);
const OV = (key, draw, C, sx, sy, s, extra = {}, d0) => { const d = d0 ?? UID(C), k = d / 3; return FX(key, draw, hud(C, sx, sy, d, s * k), s * k, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra }); };
const proj = (C, p) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const v = sub(p, C.pos), d = dot(v, fw); if (d < 0.2) return null;
  const th = Math.tan(C.fov * Math.PI / 360); return [dot(v, rt) / (d * th * 0.5625), dot(v, up) / (d * th)]; };
const EXT_ = { label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], watch: [0.3, 0.42, 0.36] };
export const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  // gulls drifting near the camera in island shots
  if (['hook', 'log', 'teach', 'sock', 'sched'].includes(id) && !(id === 'sock' && f > 796 && f < 866)) { const fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0]));
    for (let i = 0; i < 4; i++) { const d = 26 + i * 9, a = t * (0.35 + i * 0.07) + i * 1.7; const p = add3(add3(C.pos, mul(fw, d)), add3(mul(rt, Math.sin(a) * d * 0.45), [0, 5 + i * 2.5 + Math.sin(a * 1.7) * 1.5, 0])); const fl = q((t * 2.4 + i * 0.37) % 1, 1);
      push(FX('gull' + fl, (p_) => T.fxSeagull(p_, fl), p, 0.42, { face: 'cam', ndSkip: true })); } }
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 16 } = o; let { sx = 0, sy = 0 } = o;
    if (o.at) { const pr = proj(C, o.at); if (!pr) return; [sx, sy] = pr; sy += o.dy || 0; }
    const th = 3 * Math.tan(C.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, C, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const wlabel = (key, text, f0, f1, pos, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { at: pos, s: 0.5, ...o });
  const big = (key, text, f0, f1, sy, s, col = '#ffd84a', sb = '', o = {}) => UI(key, (p) => T.fxBig(p, text, col, 210, '#241726', sb), f0, f1, { kind: 'big', sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 10, ...o });
  const watch = (key, secs, f0, f1, sy, s, lab, done, o = {}) => { const sc = q(secs, 0); UI(key + sc + (done ? 'd' : ''), (p) => T.fxWatch(p, sc, lab, '#ffd84a', done), f0, f1, { kind: 'watch', sy, s, ...o }); };
  if (id === 'hook' && f >= 76 && f < 106) { const k = (f - 76) / 30; for (const sd of [-1, 1]) { const p = R2(2830 + (f - 76) * 1.6 - 10, sd * 2.4, STR); push(FX('dust' + q(k, 1) + sd, (p_) => T.fxDust(p_, q(k, 1), '#e8dcc4'), p, 1.6 + k * 1.4, { face: 'cam', ndSkip: true })); } }
  if (id === 'cab' && f >= 391 && f < 412) { const k = (f - 391) / 21; for (const x of [-1.9, 1.9]) push(FX('cdust' + q(k, 1) + x, (p_) => T.fxDust(p_, q(k, 1), '#e8dcc4'), [30000 + x, 5.9, 1.8 - (f - 391) * 0.8], 1.1 + k, { face: 'cam', ndSkip: true })); }
  // 1 hook
  big('h1', '53 SECONDS', -1, 108, 0.68, 0.74, '#ffd84a', 'THE WHOLE FLIGHT', { inF: 1 });
  if (id === 'hook') watch('w', 50 + 3 * clamp(f / 78), -1, 110, -0.52, 0.46, f >= 78 ? 'LANDED!' : 'IN THE AIR', f >= 78, { inF: 1 });
  // 2 shortest
  label('ws', "WORLD'S SHORTEST", 116, 196, 0, 0.72, 0.6, '#ffd84a', '#241726', 'SCHEDULED FLIGHT');
  if (id === 'short') { wlabel('pw', 'PAPA WESTRAY', 198, 286, R2(PSs, 0, 120), '#ffffff', '#241726', '', { s: 0.46 }); wlabel('wy', 'WESTRAY', 226, 286, R2(WSs, 0, 120), '#ffffff', '#241726', '', { s: 0.46 });
    wlabel('km', '2.7 km', 204, 286, R2(1500, 200, 160), '#ffd84a', '#241726', '1.7 MILES', { s: 0.5 }); UI('sc' + q(ramp(f, 238, 270), 1), (p) => T.fxScot(p, ramp(f, 238, 270)), 236, 288, { kind: 'map', sx: -0.55, sy: -0.05, s: 0.4, outF: 6 }); }
  // 3 cabin
  if (id === 'cab') { const cw = (x, y, z) => [30000 + x, cabY(f) + y, z]; wlabel('p1', '1 PILOT', 298, 330, cw(-0.45, 1.75, 2.6), '#ffd84a', '#241726', '', { s: 0.44 });
    window.ORK_S = window.ORK_S || [[-0.45, 1.3], [0.45, 1.3], [-0.45, 0], [0.45, 0], [-0.45, -1.3], [0.45, -1.3], [-0.45, -2.6], [0.45, -2.6]];
    window.ORK_S.forEach(([x, z], i) => UI('n' + i, (p) => T.fxBig(p, String(i + 1), '#ffd84a', 260, '#241726', ''), 324 + i * 3, 352, { at: cw(x, 1.6, z), kind: 'stamp', s: 0.3, inF: 4, outF: 6 }));
    label('8s', '8 SEATS', 330, 352, 0, 0.72, 0.6, '#ffffff', '#241726', ''); UI('snk', (p) => T.fxSay(p, 'SNACKS?', '#ffffff'), 354, 382, { kind: 'say', at: cw(0.45, 1.75, -1.3), s: 0.34 });
    stamp('ns', 'NO SNACKS', 364, 384, 0, 0.42, '#e2363b'); big('nt', 'NO TIME!', 388, 412, 0.66, 0.74, '#ffd84a', 'TOUCHDOWN', { outF: 3 }); }
  // 4 scheduled + race
  label('sd', 'SCHEDULED: 90 SECONDS', 440, 482, 0, 0.72, 0.56, '#8adcff', '#241726', '');
  if (id === 'race') { const tt = (f - 484) * 53 / 64; UI('rc' + q(tt, 0), (p) => T.fxRace(p, q(tt, 0)), 486, 567, { kind: 'map', sy: f < 520 ? 0.55 : 0.55, s: 0.5, outF: 3 });
    wlabel('rr', 'RECORD', 488, 566, add3(pose(sRec(f)).p, [0, 60, 0]), '#ffd84a', '#241726', '', { s: 0.38 }); wlabel('gg', 'SCHEDULED', 488, 566, add3(pose(sGh(f)).p, [0, 60, 0]), '#8adcff', '#241726', '', { s: 0.38 });
    stamp('rec', 'RECORD: 53 SEC!', 548, 567, 0, -0.5, '#e2363b');
  }
  // 5 logbook
  if (id === 'log') { const n = Math.round(lerp(0, 12000, M.easeOut(ramp(f, 586, 654))) / 100) * 100; UI('lg' + n, (p) => T.fxDays(p, n.toLocaleString('en-US') + (n >= 12000 ? '+' : ''), 'FLIGHTS', '#ffd84a', 'SAME PILOT · 24 YEARS'), 580, 668, { kind: 'counter', sy: 0.56, s: 0.5 });
    if (f > 626 && f < 650) wlabel('gr', 'GREY HAIR UNLOCKED', 628, 650, R2(2974.6, 23.6, 9.5), '#ffffff', '#241726', '', { s: 0.36 }); }
  // 6 teacher
  if (id === 'teach') { if (f < 714) wlabel('ht', 'HEAD TEACHER', 682, 712, R2(2937, 4.6, 9.3), '#ffd84a', '#241726', '', { s: 0.44 }); label('cm', 'COMMUTE TO WORK:', 692, 746, 0, 0.72, 0.56, '#ffffff', '#241726', 'BY PLANE'); }
  // 7 windsock
  if (id === 'sock') { label('cd', 'ON A CLEAR DAY...', 754, 798, 0, 0.72, 0.56, '#ffffff', '#241726', '');
    const a = smooth(ramp(f, 796, 802)) * (1 - smooth(ramp(f, 850, 858))); if (a > 0.01) { const th = 3 * Math.tan(C.fov * Math.PI / 360); push(OV('bino', (p) => T.fxBino(p, 1), C, 0, 0, th * 2 / 2.25 * 1.12, { ui: true, alpha: a })); }
    label('ws2', "THE OTHER ISLAND'S", 812, 850, 0, 0.74, 0.52, '#ffd84a', '#241726', 'WINDSOCK'); label('km2', '2.7 km AWAY', 816, 850, 0, -0.74, 0.5, '#ffffff', '#241726', '');
    big('bt', 'BEFORE TAKEOFF!', 860, 888, 0.68, 0.6, '#ffd84a', '', { outF: 3 }); }
  // 8 twist
  big('tw', "HERE'S THE TWIST", 892, 938, 0.66, 0.66, '#ffd84a', '');
  // 9 Edinburgh
  if (id === 'edi') { wlabel('e1', 'THE WHOLE FLIGHT', 952, 996, E(1900, 10, 92), '#ffd84a', '#241726', '2.7 km', { s: 0.44 }); wlabel('e2', 'EDINBURGH AIRPORT', 962, 996, E(700, 10, 0), '#ffffff', '#241726', 'RUNWAY: 2.56 km', { s: 0.44 });
    UI('vs' + q(ramp(f, 1004, 1040), 1), (p) => T.fxVs(p, ramp(f, 1004, 1040)), 1002, 1062, { kind: 'map', sy: 0.5, s: 0.56, outF: 1 });
    watch('ew', 53 * clamp((f - 958) / 88), 958, 1062, -0.55, 0.4, f >= 1046 ? 'LANDED!' : 'FLIGHT TIME', f >= 1046, { outF: 1 }); }
  return out; };
