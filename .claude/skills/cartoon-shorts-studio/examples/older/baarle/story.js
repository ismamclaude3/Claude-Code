// "The House That's in Two Countries" -- Baarle (48.1 s, 1444 frames @ 30 fps).
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
export const FPS = 30, TOTAL = 1444;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); };
// key places
const HRD = [-49.1, 0, -7.0], HMD = [-20.6, 0, 7.0], HMN = [-15.4, 0, 7.0], HTD = [56, 0, -7.0], C0 = [-14, 0, 14];
export const SHOTS = [
  { id: 'hook', a: 0, b: 131, light: 'day', sets: ['town'] },
  { id: 'welcome', a: 132, b: 268, light: 'aer', sets: ['town'] },
  { id: 'count', a: 269, b: 392, light: 'aer', sets: ['town'] },
  { id: 'nest', a: 393, b: 530, light: 'aer', sets: ['town'] },
  { id: 'street', a: 531, b: 648, light: 'day', sets: ['town'] },
  { id: 'kitchen', a: 649, b: 755, light: 'in', sets: ['town'] },
  { id: 'rule', a: 756, b: 845, light: 'day', sets: ['town'] },
  { id: 'door', a: 846, b: 950, light: 'day', sets: ['town'] },
  { id: 'plaq', a: 951, b: 1043, light: 'day', sets: ['town'] },
  { id: 'move', a: 1044, b: 1174, light: 'day', sets: ['town'] },
  { id: 'twist', a: 1175, b: 1228, light: 'gold', sets: ['town'] },
  { id: 'onb', a: 1229, b: 1329, light: 'gold', sets: ['town'] },
  { id: 'nums', a: 1330, b: 1443, light: 'gold', sets: ['town'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const DAY = { az: 215, el: 38, sky: '#c4def2', ground: '#7a9a5a', hemi: 1.0, sun: '#fff0d4', sunI: 2.7, fog: '#d6e4ee', fogNear: 300, fogFar: 2600, skyTop: '#2f6fd0', skyHor: '#e6f0f6', sunDisc: '#fffbe8', sunSize: 0.003,
  sat: 1.26, gain: '#fffcf2', vig: 0.24, shadowExt: 40, bloom: 0.6, bloomT: 0.8, rim: 0.85, rimCol: '#fff0d8', ao: 0.45, expo: 1.05 };
export const LIGHTS = {
  day: DAY,
  aer: { ...DAY, fogNear: 1500, fogFar: 9000, sat: 1.28 },
  in: { ...DAY, az: 200, el: 30, ground: '#a88a68', sky: '#f0e6d8', hemi: 1.25, sunI: 1.6, fogNear: 80, fogFar: 600, gain: '#fff4e4', bloom: 0.7, bloomT: 0.76, ao: 0.55, expo: 1.08 },
  gold: { ...DAY, az: 262, el: 11, sky: '#f0b890', sun: '#ffb070', sunI: 2.3, fog: '#e8c0a8', skyTop: '#4a5ab0', skyHor: '#ffc890', sunDisc: '#ffe0b0', sunSize: 0.006, gain: '#fff2e4', rimCol: '#ffb070', rim: 1.2, bloom: 0.85, bloomT: 0.7, expo: 1.07, cloudTint: '#f0a8a0' },
};
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A, B, k) => { const L = { ...A }; for (const key of Object.keys(B)) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
export const lightFor = (S, f) => { const C = camAt(f); let L = { ...LIGHTS[S.light] };
  if (S.id === 'twist') L = mixL(DAY, LIGHTS.gold, smooth(ramp(f, 1175, 1195)));
  if (S.id === 'welcome' && f < 170) L = mixL(DAY, LIGHTS.aer, smooth(ramp(f, 132, 170)));
  if (S.id === 'street' && f > 560) L = mixL(DAY, LIGHTS.in, smooth(ramp(f, 566, 590)));
  if (C.pos[1] > 120) L.cloudsOn = false;
  L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 10, 300); return L; };
// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const SEQS = [
  { ids: ['hook', 'welcome', 'count', 'nest', 'street', 'kitchen'], k: [
    KS(0, [-47.8, 1.75, -1.3], [-48.25, 1.4, -7.0], 54), KS(40, [-47.7, 1.76, -1.5], [-48.25, 1.4, -7.0], 54), KS(64, [-46.6, 2.6, -0.2], [-47.8, 1.6, -6.8], 54), KS(90, [-44.5, 15, 1.2], [-46.5, 1.2, -6.4], 56),
    KS(114, [-38, 28, 17], [-42, 1, -5], 56), KS(150, [-20, 90, 110], [-10, 0, 0], 56), KS(200, [-10, 360, 260], [0, 0, 0], 55), KS(262, [0, 700, 260], [0, 0, 10], 55),
    KS(330, [0, 960, 150], [0, 0, 8], 56), KS(392, [-5, 980, 140], [-5, 0, 8], 56),
    KS(440, [-14, 420, 140], [-14, 0, 16], 54), KS(492, [-14, 120, 62], [-14, 0, 16], 52), KS(518, [-36, 26, -64], [-10, 0, -12], 54),
    KS(534, [-14, 20, -34], [-6, 1, -2], 56), KS(548, [-9, 9, -16], [-3, 1, 4], 56), KS(559, [-8.5, 2.6, -13], [0, 0.6, 3], 56), KS(566, [-8, 1.9, -11], [5, 0.6, 7.5], 54), KS(582, [1.8, 1.85, 2.0], [6.6, 0.8, 12], 54), KS(600, [5.0, 1.8, 9.6], [6.4, 0.6, 18], 56),
    KS(616, [4.2, 1.75, 15.6], [5.0, 1.0, 22], 56), KS(630, [3.3, 1.7, 19.0], [4.4, 0.6, 27], 58), KS(648, [4.6, 1.9, 21.0], [5.6, 0.6, 29.5], 60),
    KS(664, [6.4, 2.1, 20.4], [1.2, 1.1, 22.6], 58), KS(690, [6.6, 2.15, 20.3], [3.8, 1.0, 23.6], 58), KS(716, [6.8, 2.15, 20.3], [8.8, 1.0, 25.0], 58), KS(755, [7.0, 2.2, 20.4], [10.6, 0.9, 25.6], 56)] },
  { ids: ['rule'], k: [KS(756, [70, 2.3, 42], [70, 2.6, 60], 50), KS(845, [70, 2.5, 46.5], [70, 2.8, 60], 46)] },
  { ids: ['door', 'plaq', 'move'], k: [KS(846, [-47.0, 2.6, 6.5], [-47.0, 3.0, -7], 54), KS(940, [-47.6, 2.1, 2.6], [-47.8, 2.3, -7], 50),
    KS(962, [-21.5, 2.3, -0.6], [-34, 2.2, -7.1], 50), KS(1030, [-22.5, 2.4, 0.2], [-30, 2.2, -7.1], 48), KS(1056, [-18, 2.5, -4.4], [-18, 2.1, 7], 56), KS(1174, [-18, 2.4, -3.6], [-18, 1.9, 7], 54)] },
  { ids: ['twist', 'onb', 'nums'], k: [KS(1175, [44, 5.5, 4], [56, 2.5, -7], 52), KS(1228, [52, 3.2, 0.5], [56, 2.0, -7], 50, { roll: 5 }), KS(1300, [56, 1.75, -1.4], [56, 1.6, -7], 52), KS(1443, [56, 1.85, -1.0], [56, 1.75, -7], 54)] },
];
const FLASH = [[756, 6, 0.55], [846, 6, 0.5], [1175, 7, 0.7]];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (D, f) => { const K = D.k; return { pos: herm(K, f, (k) => k.pos), look: herm(K, f, (k) => k.look), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const seqBounds = (Dq) => { if (!Dq._b) { const ss = SHOTS.filter((s) => Dq.ids.includes(s.id)); Dq._b = [Math.min(...ss.map((s) => s.a)), Math.max(...ss.map((s) => s.b))]; } return Dq._b; };
const camG = (Dq, f) => { const [a, b] = seqBounds(Dq), R = 14, sg = 5.2; let w = 0; const acc = { pos: [0, 0, 0], look: [0, 0, 0], fov: 0, roll: 0 };
  for (let j = -R; j <= R; j++) { const g = f + j; if (g < a || g > b) continue; const k = Math.exp(-(j * j) / (2 * sg * sg)), c = camSmooth(Dq, g); w += k; for (let i = 0; i < 3; i++) { acc.pos[i] += c.pos[i] * k; acc.look[i] += c.look[i] * k; } acc.fov += c.fov * k; acc.roll += c.roll * k; }
  return { pos: acc.pos.map((v) => v / w), look: acc.look.map((v) => v / w), fov: acc.fov / w, roll: acc.roll / w }; };
const camRaw = (f) => { const S = shotAt(f), D = seqOf(S.id); const c = camG(D, f); const hi = c.pos[1] > 60; const d = hi ? 0.5 : ['kitchen', 'street'].includes(S.id) ? 0.008 : 0.02;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; c.far = hi ? 9000 : 3000; c.near = hi ? 1.5 : 0.05; return c; };
export const camAt = (f) => { const S = shotAt(f), c = camRaw(f);
  c.flash = 0; for (const [a, n, k] of FLASH) { const nn = n * 1.7; if (f >= a && f < a + nn) c.flash = Math.max(c.flash, k * Math.pow(1 - (f - a) / nn, 2.6)); } c.zb = 0; c.iris = 0;
  c.mb = [0, 0]; if (f > 0 && seqOf(shotAt(f - 1).id) === seqOf(S.id)) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my); if (l > 0.007) { const s = Math.min(l, 0.022) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look);
  if (S.id === 'hook' && f < 60) { k = 4; focus = 4.6; } if (S.id === 'kitchen') { k = 2; focus = 5; } if (S.id === 'onb' || S.id === 'nums') { k = 3; focus = dist(C.pos, HTD); } if (S.id === 'rule') { k = 3; focus = 12; } if (S.id === 'move') { k = 2; focus = 8; }
  return { focus, cinf: k, near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.05; W.mote = 0.006; W.moteBox = 12; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.3, 0.02, 0.1];
  W.door1 = M.back(ramp(f, 16, 30), 1.2) * (1 - smooth(ramp(f, 120, 131))) + (id === 'door' ? smooth(ramp(f, 880, 896)) : 0);
  W.ov = (['welcome', 'count', 'nest'].includes(id) ? smooth(ramp(f, 146, 190)) * (1 - smooth(ramp(f, 484, 502))) : 0);
  W.plift = (i) => { const a = 232 + (i % 11) * 1.6; const u = ramp(f, a, a + 18); return u <= 0 || u >= 1 ? 0 : Math.sin(u * Math.PI) * (1 - u * 0.3); };
  if (id === 'count') { W.cnt = 1 + 21 * ramp(f, 278, 376); W.cntShow = f > 380 ? 'all' : true; }
  if (id === 'nest') { W.showC = smooth(ramp(f, 455, 470)); W.cLift = M.back(ramp(f, 465, 480), 1.4) * 0.6 * (1 - smooth(ramp(f, 486, 500))); }
  if (id === 'kitchen') W.pan = f < 700 ? 1 : 0;
  W.lineK = id === 'onb' || id === 'nums' ? 2.2 : id === 'street' ? 1.6 : 1;
  if (id === 'plaq') W.pqPop = (x, z) => { if (z > 0 || x < -44 || x > -19) return null; const a = 968 + (-19 - x) * 2.6; const u = ramp(f, a, a + 10); return u <= 0 ? 0.001 : 3.0 * M.back(u, 1.5); };
  if (id === 'move') { W.hmMove = clamp((f - 1080) / 62); W.hmPl = f >= 1142 ? 1 + 0.4 * Math.sin(clamp((f - 1142) / 10) * Math.PI) : 1; } if (f > 1174) W.hmMove = 1;
  if (id === 'nums' || id === 'onb') W.htp = [f < 1385 ? 0.001 : M.back(ramp(f, 1385, 1395), 1.6), f < 1416 ? 0.001 : M.back(ramp(f, 1416, 1426), 1.6)]; if (id === 'twist') W.htp = [0.001, 0.001];
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.6 : 0.8) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.16) => q(Math.abs(Math.sin(f * 0.25 + ph)) * h, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const BW = ['bA', 'bB', 'bC', 'bD', 'bE', 'bF', 'bG', 'bH'], BK = ['bK1', 'bK2', 'bK3'];
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (a && dist([a.x, a.y, a.z], C.pos) < 90) out.push(a); };
  const walkers = (n, seed, x0, x1) => { const r = RNG(seed); for (let i = 0; i < n; i++) { const z = -3.6 + r() * 7.2, v = (r() < 0.5 ? -1 : 1) * (1.0 + r() * 0.5), span = x1 - x0; let x = x0 + ((r() * span + v * f / 30) % span + span) % span; const kid = i % 5 === 4;
      add(person(T, f, kid ? BK[i % 3] : BW[i % 8], 5000 + seed + i, [x, 0, z], { step: stepAt(f, 0.08, i * 0.37), expr: ['smile', 'grin', 'neutral', 'laugh'][i % 4], facing: v > 0 ? 0.6 : -0.6, prop: i % 4 === 1 ? 'bag' : undefined, kc: ['#2a6ab8', '#e2363b', '#f2c230'][i % 3], kid })); } };
  if (id === 'hook') { walkers(16, 11, -75, -20); const k = clamp((f - 28) / 26); add(person(T, f, 'bC', 5100, [HRD[0] + 0.7 * M.easeOut(k), 0.16 * (1 - k), lerp(-7.5, -5.7, M.easeOut(k))], { step: k > 0 && k < 1 ? stepAt(f, 0.09) : 0, R: f > 54 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: f > 40 ? 'grin' : 'smile', facing: 0.2 }));
    add(person(T, f, 'bD', 5101, [-44.0, 0, -3.6], { R: f > 60 ? 'point' : 'hang', expr: 'smile', facing: -0.5, look: -0.4 })); }
  if (id === 'street') { walkers(14, 21, -40, 30);
    [[2.6, 10.5, 'bB', 0], [2.8, 15.5, 'bE', 2.1], [11.2, 9.8, 'bA', 3.6], [11.6, 14.6, 'bG', 4.2], [2.6, 10.5, 'bH', 4.0], [11.2, 9.8, 'bK1', 1.6]].forEach(([x, z, w, a], i) => { const px = x + Math.cos(a) * 0.75, pz = z + Math.sin(a) * 0.75; if (Math.abs(px - 4.2) < 0.6 && pz > 14 && pz < 17) return;
      add(person(T, f, w, 5200 + i, [px, 0.12 - 0.42, pz], { R: i % 2 ? 'cheek' : 'hang', expr: ['laugh', 'grin', 'smile'][i % 3], facing: 0.3, kid: w === 'bK1' }, { s: w === 'bK1' ? 0.62 : 0.8 })); });
    add(person(T, f, 'bWait', 5210, [12.6, 0.12, 13.0], { R: 'carry', prop: 'tray', expr: 'grin', facing: -0.4 })); add(person(T, f, 'bF', 5211, [11.6, 0.12, 16.2], { R: 'carry', prop: 'tea', expr: 'smile', facing: 0.2 }));
    add(person(T, f, 'bB', 5220, [5.2, 0.12 + 0.1, 29.5], { expr: 'laugh', R: 'hang', facing: 0.1 }, { s: 0.8 })); add(person(T, f, 'bH', 5221, [6.6, 0.12 + 0.1, 29.4], { expr: 'grin', R: 'point', facing: -0.2 })); }
  if (id === 'kitchen' || (id === 'street' && f > 612)) { const k = clamp((f - 694) / 30); const cx = lerp(1.5, 9.8, M.easeInOut ? M.easeInOut(k) : smooth(k)), cz = lerp(21.6, 25.0, smooth(k));
    add(person(T, f, 'bChef', 5300, [cx, 0.12, cz], { R: 'carry', prop: 'pan', step: k > 0 && k < 1 ? stepAt(f, 0.09) : 0, expr: k > 0 && k < 1 ? 'grin' : 'smile', facing: k > 0 && k < 1 ? 0.7 : -0.3 }));
    [[12.45, 25.9, 'bB'], [11.0, 27.0, 'bK2'], [10.2, 24.4, 'bG']].forEach(([x, z, w], i) => add(person(T, f, w, 5310 + i, [x, 0.12 - 0.4, z], { R: f > 724 ? 'up' : 'hang', L: f > 724 && i === 1 ? 'up' : 'hang', expr: f > 724 ? 'laugh' : 'smile', facing: -0.3, kid: w === 'bK2' }, { s: w === 'bK2' ? 0.62 : 0.8 }))); }
  if (id === 'rule') { add(person(T, f, 'bMayor', 5400, [70, 0.9, 60.4], { R: f > 800 ? 'up' : 'carry', prop: f > 800 ? undefined : 'book', L: 'hang', expr: f > 800 ? 'grin' : 'neutral', facing: 0 }));
    const r = RNG(41); for (let i = 0; i < 26; i++) { const x = 60 + r() * 20, z = 50.5 + r() * 7; if (Math.abs(x - 70) < 1.2 && z < 53) continue; const kid = i % 6 === 5; add(person(T, f, kid ? BK[i % 3] : BW[i % 8], 5410 + i, [x, kid ? hop(f, i) * (f > 818 ? 1 : 0) : 0, z], { R: f > 818 ? (i % 2 ? 'up' : 'wave') : 'hang', wv: q(f * 0.3 + i, 1), expr: f > 818 ? 'laugh' : 'smile', facing: 0.2 * (r() - 0.5), kid })); } }
  if (id === 'door') { add(person(T, f, 'bC', 5500, [HRD[0] + 1.45, 0.12, -5.75], { R: f > 900 ? 'point' : 'wave', wv: q(f * 0.3, 1), expr: 'grin', facing: 0.2, look: f > 900 ? 0.6 : 0 })); walkers(6, 31, -60, -30); }
  if (id === 'plaq') { const px = lerp(-24, -33, ramp(f, 951, 1043)); add(person(T, f, 'bF', 5600, [px, 0, -4.8], { step: stepAt(f, 0.08), R: 'carry', prop: 'letter', expr: 'whistle', facing: -0.6 })); }
  if (id === 'move') { const k = clamp((f - 1080) / 62), dx = lerp(HMD[0], HMN[0], k), y = 0; const pos = (o) => [dx + o * 1.05, y + (k > 0 && k < 1 ? hop(f, o, 0.06) : 0), 5.2];
    add(person(T, f, 'bH', 5700, pos(-1.0), { R: k > 0 && k < 1 ? 'reach' : 'hang', L: k > 0 && k < 1 ? 'reach' : 'hang', step: k > 0 && k < 1 ? stepAt(f, 0.1) : 0, expr: k >= 1 ? 'laugh' : k > 0 ? 'nervous' : 'smile', facing: 0.3 }));
    add(person(T, f, 'bB', 5701, pos(1.05), { R: k > 0 && k < 1 ? 'reach' : 'hang', L: k > 0 && k < 1 ? 'reach' : 'hang', step: k > 0 && k < 1 ? stepAt(f, 0.1, 0.5) : 0, expr: k >= 1 ? 'grin' : 'smile', facing: -0.3 }));
    add(person(T, f, 'bK2', 5702, [lerp(-24.2, -12.2, k), 0, 4.4], { R: k >= 1 ? 'up' : 'point', L: k >= 1 ? 'up' : 'hang', step: k > 0 && k < 1 ? stepAt(f, 0.11) : 0, expr: 'laugh', facing: 0.4, kid: 1 })); }
  if (id === 'twist' || id === 'onb' || id === 'nums') { add(person(T, f, 'bD', 5800, [53.4, 0, -5.4], { R: f > 1385 ? 'point' : 'wave', wv: q(f * 0.3, 1), expr: f > 1380 ? 'laugh' : 'grin', facing: 0.4, look: 0.3 }));
    add(person(T, f, 'bA', 5801, [58.6, 0, -5.2], { R: f > 1416 ? 'point' : 'hang', expr: f > 1410 ? 'laugh' : 'smile', facing: -0.4, look: -0.3 })); if (id === 'twist') walkers(8, 51, 30, 80); }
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
const EXT_ = { label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46], pin: [0.12, 0.08, 0.2] };
export const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  if (id === 'kitchen' && f < 712) for (let i = 0; i < 3; i++) { const k = ((t * 0.7 + i / 3) % 1); push(FX('st' + q(k, 1), (p) => T.fxPuff(p, q(k, 1)), [lerp(1.5, 9.8, clamp((f - 694) / 30)) + 0.2, 1.4 + k * 0.6, lerp(21.6, 25, clamp((f - 694) / 30))], 0.18 + k * 0.1, { face: 'cam', ndSkip: true })); }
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
  const pin = (key, be, f0, f1, pos, s = 0.3) => UI(key + (be ? 'b' : 'n'), (p) => T.fxFlagPin(p, be), f0, f1, { at: pos, kind: 'pin', s, inF: 5 });
  // hook
  big('h1', 'YOUR FRONT DOOR', -1, 128, 0.68, 0.7, '#ffd84a', 'PICKS YOUR COUNTRY', { inF: 1 });
  if (id === 'hook') { label('be', 'THIS DOOR = BELGIUM', 40, 100, 0, -0.5, 0.5, '#ffd84a', '#241726', ''); pin('p0', true, 34, 128, [HRD[0], 2.45, -6.9], 0.24);
    [[-58.6, -7], [-35.4, -7], [-27, -7], [-64, -7], [-40.8, 7], [-30.4, 7], [-52, 7], [-62, 7]].forEach(([x, z], i) => pin('pp' + i, (i * 7) % 3 === 0, 74 + i * 4, 128, [x, 2.6, z], 0.24));
    wlabel('bd', 'THE BORDER', 40, 126, [-47.4, 0.3, -3.4], '#ffffff', '#241726', '', { s: 0.36 }); }
  // welcome / count / nest
  label('wb', 'BAARLE', 138, 230, 0, 0.72, 0.62, '#ffffff', '#241726', 'BELGIUM + NETHERLANDS');
  UI('mp' + q(ramp(f, 150, 210), 1), (p) => T.fxBeNl(p, ramp(f, 150, 210)), 146, 262, { kind: 'map', sy: -0.42, s: 0.56, outF: 8 });
  stamp('pz', 'A PUZZLE!', 236, 268, 0, 0.5, '#e2363b');
  if (id === 'count') { const n = Math.min(22, Math.floor(1 + 21 * ramp(f, 278, 376))); UI('cn' + n, (p) => T.fxDays(p, String(n), 'PIECES OF BELGIUM', '#ffd84a', 'INSIDE THE NETHERLANDS'), 274, 392, { kind: 'counter', sy: 0.56, s: 0.5 }); }
  if (id === 'nest') { label('ib', 'INSIDE A BELGIAN PIECE...', 400, 462, 0, 0.72, 0.54, '#ffd84a', '#241726', ''); wlabel('na', 'NETHERLANDS AGAIN!', 466, 526, [C0[0], 30, C0[2]], '#ff9a4a', '#241726', '', { s: 0.52 }); }
  // street -> cafe -> living room
  if (id === 'street') { label('s1', 'STREETS', 556, 646, 0, 0.74, 0.5, '#ffffff', '#241726', ''); label('s2', 'SHOPS', 588, 646, 0, 0.6, 0.5, '#ffffff', '#241726', ''); label('s3', 'LIVING ROOMS', 620, 646, 0, 0.46, 0.5, '#ffd84a', '#241726', '');
    if (f < 586) { wlabel('gb', 'BELGIUM', 546, 584, [-6, 0.3, 1.5], '#ffd84a', '#241726', '', { s: 0.34 }); wlabel('gn', 'NETHERLANDS', 546, 584, [1.5, 0.3, -4], '#ff9a4a', '#241726', '', { s: 0.34 }); } }
  if (id === 'kitchen') { wlabel('kb', 'BELGIUM', 658, 704, [1.2, 2.3, 21.8], '#ffd84a', '#241726', 'COOK HERE', { s: 0.5 }); wlabel('kn', 'NETHERLANDS', 716, 755, [11.0, 2.1, 25.6], '#ff9a4a', '#241726', 'EAT HERE', { s: 0.5 });
    wlabel('kl', 'BORDER', 690, 735, [7.5, 0.3, 23.5], '#ffffff', '#241726', '', { s: 0.32 }); }
  // rule
  UI('rl' + q(ramp(f, 800, 826), 1), (p) => T.fxRule(p, ramp(f, 800, 826)), 790, 845, { kind: 'map', sy: 0.25, s: 0.62, outF: 4 });
  if (id === 'rule') label('ru', 'ONE SIMPLE RULE', 760, 792, 0, 0.72, 0.56, '#ffffff', '#241726', '');
  // door rule
  if (id === 'door') { wlabel('fd', 'FRONT DOOR', 852, 906, [HRD[0], 2.9, -6.9], '#ffffff', '#241726', '', { s: 0.42 }); pin('dp', true, 866, 950, [HRD[0], 3.6, -6.9], 0.3);
    wlabel('dl', 'BORDER', 852, 906, [-47.4, 0.3, -3.4], '#ffffff', '#241726', '', { s: 0.34 }); stamp('st', 'ALL BELGIUM!', 912, 950, 0, 0.42, '#e2a020'); }
  if (id === 'plaq') label('hn', 'EVERY HOUSE NUMBER', 960, 1042, 0, 0.72, 0.54, '#ffffff', '#241726', 'COMES WITH A FLAG');
  if (id === 'move') { label('rp', 'REPORTEDLY...', 1074, 1172, 0, 0.74, 0.46, '#ffffff', '#241726', ''); pin('m0', false, 1050, 1084, [HMD[0], 2.9, 6.9], 0.28); stamp('nb', 'NOW BELGIAN!', 1144, 1174, 0, 0.42, '#e2a020'); }
  big('tw', "HERE'S THE TWIST", 1180, 1226, 0.66, 0.66, '#ffd84a', '');
  if (id === 'onb') { label('ob', 'THE DOOR SITS', 1240, 1329, 0, 0.72, 0.6, '#ffd84a', '#241726', 'EXACTLY ON THE BORDER'); wlabel('ol', 'BORDER', 1262, 1329, [56, 0.4, -3.6], '#ffffff', '#241726', '', { s: 0.34 }); }
  if (id === 'nums') { const k1 = f < 1385 ? 0 : M.back(ramp(f, 1385, 1395), 1.6), k2 = f < 1416 ? 0 : M.back(ramp(f, 1416, 1426), 1.6); UI('tn' + q(k1, 1) + q(k2, 1), (p) => T.fxTwoNums(p, q(k1, 1), q(k2, 1)), 1336, 1446, { kind: 'map', sy: 0.5, s: 0.6, inF: 1, outF: 1 });
    label('th', 'TWO HOUSE NUMBERS', 1336, 1384, 0, -0.62, 0.5, '#ffffff', '#241726', ''); }
  return out; };
