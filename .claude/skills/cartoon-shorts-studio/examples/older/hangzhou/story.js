// "The Building That Is a City" -- Regent International, Hangzhou (47.57 s, 1427 frames @ 30 fps).
import { M, camFromKeys, idle, blinkAt, walk, q, ramp, clamp, lerp, spline } from './motion.js';
export const FPS = 30, TOTAL = 1427;
const smooth = M.smooth;

const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 148, light: 'day', sets: ['hz'] },
  { id: 'name', a: 149, b: 236, light: 'day', sets: ['hz'] },
  { id: 'stats', a: 237, b: 396, light: 'day', sets: ['hz'] },
  { id: 'hotel', a: 397, b: 491, light: 'day', sets: ['hz'] },
  { id: 'apts', a: 492, b: 604, light: 'units', sets: ['units'] },
  { id: 'mall', a: 605, b: 818, light: 'mall', sets: ['mall'] },
  { id: 'vcity', a: 819, b: 887, light: 'dusk', sets: ['hz'] },
  { id: 'unequal', a: 888, b: 1009, light: 'dusk', sets: ['hz'] },
  { id: 'gate', a: 1010, b: 1119, light: 'mall', sets: ['mall'] },
  { id: 'twist', a: 1120, b: 1255, light: 'dusk', sets: ['hz'] },
  { id: 'cap', a: 1256, b: 1300, light: 'dusk', sets: ['hz'] },
  { id: 'real', a: 1301, b: 1426, light: 'dusk', sets: ['hz'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  day: { az: 140, el: 42, sky: '#c8dcf0', ground: '#7a8a6a', hemi: 0.95, sun: '#fff2d8', sunI: 2.7, fog: '#d4e0ea', fogNear: 400, fogFar: 2800, skyTop: '#3a74d0', skyHor: '#e4eef4', sunDisc: '#fffbe8', sunSize: 0.003,
    sat: 1.16, gain: '#fffcf4', vig: 0.24, shadowExt: 60, bloom: 0.45, bloomT: 0.86, rim: 0.7, rimCol: '#fff0d8', ao: 0.42, expo: 1.03 },
  units: { az: 160, el: 35, sky: '#d8e4f0', ground: '#8a8a7a', hemi: 1.2, sun: '#fff4e0', sunI: 1.7, fog: '#dfe6ec', fogNear: 200, fogFar: 900, skyTop: '#6a90c8', skyHor: '#e8eef4', sunDisc: '#fffbe8', sunSize: 0.002,
    sat: 1.18, gain: '#fffaf2', vig: 0.26, shadowExt: 30, bloom: 0.5, bloomT: 0.84, rim: 0.6, rimCol: '#fff0d8', ao: 0.5, expo: 1.05 },
  mall: { az: 160, el: 70, sky: '#f0ece4', ground: '#d8d0c4', hemi: 1.35, sun: '#fff4e0', sunI: 0.9, fog: '#f0e8dc', fogNear: 60, fogFar: 260, skyTop: '#f0ece4', skyHor: '#f0ece4', sunDisc: '#000000', sunSize: 0,
    sat: 1.15, gain: '#fffaf0', vig: 0.26, shadowExt: 30, bloom: 0.55, bloomT: 0.82, rim: 0.5, rimCol: '#fff0d8', ao: 0.5, expo: 1.04 },
  dusk: { az: 250, el: 4, sky: '#d89a8a', ground: '#4a4458', hemi: 0.78, sun: '#ff9a60', sunI: 1.7, fog: '#c88e8a', fogNear: 400, fogFar: 2600, skyTop: '#2e3a7a', skyHor: '#ffb080', sunDisc: '#ffd8a0', sunSize: 0.006, stars: 0.25,
    sat: 1.2, gain: '#fff0e8', lift: '#06040c', vig: 0.32, shadowExt: 60, bloom: 0.8, bloomT: 0.7, rim: 1.0, rimCol: '#ffa070', ao: 0.4, expo: 1.08, cloudTint: '#e898a0' },
};
const Kh = (x, y, z) => [6000 + x, y, z], Km = (x, y, z) => [9000 + x, y, z], Ku = (x, y, z) => [15000 + x, y, z];
export const lightFor = (S, f) => { const C = camAt(f); const L = { ...LIGHTS[S.light] }; L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 12, 260);
  if (S.id === 'real' && f > 1358 && f < 1372) L.expo *= f % 2 ? 0.92 : 1.05; return L; };
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const SEQS = [
  { ids: ['hook', 'name'], mono: true, k: [KS(0, Kh(1.2, 1.7, 134.5), Kh(0.4, 1.6, 131.0), 42), KS(36, Kh(1.0, 1.5, 135.0), Kh(0.4, 1.6, 131.0), 40), KS(50, Kh(1.0, 1.4, 135.6), Kh(0.2, 46, 88), 62, { ease: 'easeOut' }),
    KS(148, Kh(-8, 150, 152), Kh(0, 120, 60), 56, { path: [Kh(-3, 60, 122)] }), KS(236, Kh(250, 250, 380), Kh(-140, 40, -330), 52, { path: [Kh(120, 260, 330)] })] },
  { ids: ['stats'], k: [KS(237, Kh(66, 5, 62), Kh(46, 8, 40), 54), KS(292, Kh(66, 204, 62), Kh(46, 206, 40), 54), KS(310, Kh(118, 150, 86), Kh(48, 108, 40), 62, { ease: 'easeOut' }), KS(330, Kh(122, 148, 90), Kh(48, 100, 40), 62),
    KS(396, Kh(20, 560, 200), Kh(0, 40, 0), 40, { path: [Kh(60, 400, 170)] })] },
  { ids: ['hotel'], k: [KS(397, Kh(34, 232, 92), Kh(0, 221, 2), 46), KS(476, Kh(24, 226, 78), Kh(0, 221, 2), 42), KS(491, Kh(22, 225, 74), Kh(0, 221, 2), 42)] },
  { ids: ['apts'], k: [KS(492, Ku(-16, 4.6, 9), Ku(-16, 5.0, -3), 52), KS(604, Ku(13, 10.6, 9), Ku(13, 10.4, -3), 52)] },
  { ids: ['mall'], k: [KS(605, Km(0.5, 2.1, -6), Km(0, 1.7, 10), 56), KS(645, Km(-1.2, 2.2, 3), Km(-4.5, 3.4, 9), 54), KS(676, Km(1.0, 2.2, 13), Km(4.5, 3.2, 20), 54), KS(704, Km(0, 2.2, 24), Km(0, 2.6, 50), 54),
    KS(730, Km(-1.0, 2.2, 28), Km(-4.5, 3.4, 33), 54), KS(770, Km(0.5, 2.0, 37), Km(0, 1.6, 52), 54), KS(800, Km(3.4, 1.8, 41.5), Km(9.8, 1.6, 44.5), 50), KS(818, Km(4.8, 1.7, 42.6), Km(9.8, 1.5, 44.5), 46)] },
  { ids: ['vcity', 'unequal'], k: [KS(819, Kh(-30, 10, 160), Kh(0, 40, 60), 60), KS(887, Kh(-40, 120, 180), Kh(0, 150, 40), 56), KS(940, Kh(-70, 30, 130), Kh(-20, 40, 70), 52, { path: [Kh(-70, 70, 170)] }), KS(1009, Kh(-72, 175, 128), Kh(-20, 170, 70), 52)] },
  { ids: ['gate'], k: [KS(1010, Km(-2.4, 1.7, 42.6), Km(0.4, 1.4, 50), 50), KS(1119, Km(-1.8, 1.6, 44.2), Km(0.4, 1.4, 50), 46)] },
  { ids: ['twist'], k: [KS(1120, Kh(-2.0, 1.6, 143.6), Kh(-3, 1.6, 140), 44), KS(1255, Kh(-2.4, 1.6, 142.4), Kh(-3, 1.55, 140), 38)] },
  { ids: ['cap'], k: [KS(1256, Kh(8.6, 1.8, 110.2), Kh(7.1, 1.7, 104.2), 44), KS(1300, Kh(8.3, 1.75, 109.0), Kh(7.1, 1.7, 104.2), 40)] },
  { ids: ['real'], k: [KS(1301, Kh(16, 6, 152), Kh(0, 50, 60), 56), KS(1426, Kh(55, 62, 205), Kh(0, 80, 30), 54)] },
];
const FLASH = [[237, 6, 0.6], [397, 6, 0.5], [492, 7, 0.7], [605, 7, 0.7], [819, 7, 0.6], [1010, 6, 0.5], [1120, 7, 0.7], [1256, 5, 0.4], [1301, 6, 0.5]];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const expandK = (K) => { const out = []; K.forEach((k, i) => { if (i && k.path) { const a = K[i - 1], n = k.path.length; k.path.forEach((p, j) => { const u = (j + 1) / (n + 1); out.push({ f: a.f + (k.f - a.f) * u, pos: p, look: a.look.map((v, m) => v + (k.look[m] - v) * u), fov: a.fov + (k.fov - a.fov) * u }); }); } out.push({ f: k.f, pos: k.pos, look: k.look, fov: k.fov }); }); return out; };
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A = K[i], B = K[i + 1], h = B.f - A.f, u = (f - A.f) / h, pa = get(A), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0); const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); if (!K.mono) return (N[m] - v) / (K[j + 1].f - K[j - 1].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (D, f) => { if (!D._x) { D._x = expandK(D.k); D._x.mono = !!D.mono; } const K = D._x; return { pos: herm(K, f, (k) => k.pos), look: herm(K, f, (k) => k.look), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
const camRaw = (f) => { const S = shotAt(f), D = seqOf(S.id); const c = camSmooth(D, f); const d = ['mall', 'gate', 'twist', 'cap', 'apts'].includes(S.id) ? 0.006 : 0.03;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; return c; };
export const camAt = (f) => { const S = shotAt(f), c = camRaw(f);
  c.flash = 0; for (const [a, n, k] of FLASH) if (f >= a && f < a + n) c.flash = Math.max(c.flash, k * (1 - (f - a) / n)); c.zb = 0; c.iris = 0;
  c.mb = [0, 0]; if (f > 0 && seqOf(shotAt(f - 1).id) === seqOf(S.id)) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my); if (l > 0.007) { const s = Math.min(l, 0.022) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look);
  if (S.id === 'hook' && f < 40) { k = 4; focus = 3.6; } if (S.id === 'gate') { k = 3; focus = 6; } if (S.id === 'mall') { k = 2; focus = 8; } if (S.id === 'twist') { k = f > 1156 ? 8 : 4; focus = 3.6; } if (S.id === 'cap') { k = 4; focus = 5.8; } if (S.id === 'apts') { k = 2; focus = 17; }
  return { focus, cinf: k, near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.1; W.mote = 0.006; W.moteBox = 14; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.3, 0.02, 0.1];
  W.fac = S.light === 'dusk' ? (id === 'real' && f > 1362 && !(f < 1370 && f % 2)) ? 'sparse' : 'night' : 'day';
  if (id === 'stats') { W.tape = M.easeOut(ramp(f, 282, 318)); W.strace = smooth(ramp(f, 336, 384)); }
  if (id === 'hotel') { W.flip = M.back ? M.back(ramp(f, 478, 490), 1.2) : smooth(ramp(f, 478, 490)); }
  if (id === 'gate') { W.led = f > 1048 && f < 1076 ? '#ff2a2a' : f > 1080 && f < 1112 ? '#2aff6a' : '#666666'; W.gate = smooth(ramp(f, 1084, 1094)) * (1 - smooth(ramp(f, 1108, 1118))); }
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.62 : 0.82) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const RNG = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const HZW = ['hzA', 'hzB', 'hzC', 'hzD', 'hzE', 'hzF'];
const hop = (f, ph = 0, h = 0.18) => q(Math.abs(Math.sin(f * 0.22 + ph)) * h, 2);
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (a && dist([a.x, a.y, a.z], C.pos) < 140) out.push(a); };
  const plaza = (n, shrinkF = 0) => { const r = RNG(7); for (let i = 0; i < n; i++) { let x = -26 + r() * 52, z0 = 96 + r() * 58; const v = (r() < 0.65 ? -1 : 1) * (0.9 + r() * 0.8), t = f / 30; let z = z0 + v * t; z = 96 + ((z - 96) % 58 + 58) % 58; if (Math.abs(x - 1.0) < 2.6 && z > 126) x += x > 1 ? 3 : -3; if (Math.abs(x - 7) < 3.2) x = x < 7 ? 3.6 : 10.4;
      const sc = shrinkF && i >= 8 ? clamp(1 - (f - shrinkF - (i % 7) * 3) / 8) : 1; if (sc <= 0.02) continue; const w = HZW[i % 6], kid = i % 5 === 4;
      add(person(T, f, w, 9000 + i, Kh(x, 0, z), { step: stepAt(f, 0.08, i * 0.37), expr: ['smile', 'grin', 'neutral', 'laugh'][i % 4], facing: v > 0 ? 0.6 : -0.6, kid, prop: i % 3 === 0 ? 'bag' : undefined, kc: ['#2a6ab8', '#e2363b', '#f2c230'][i % 3] }, { s: (kid ? 0.62 : 0.82) * sc })); } };
  if (id === 'hook') { plaza(30); add(person(T, f, 'hzC', 9101, Kh(0.4, 0, 131.0), { R: f > 30 ? 'point' : 'hang', L: f > 30 ? 'cheek' : 'hang', expr: f > 30 ? 'shock' : 'neutral', facing: -0.2, look: f > 30 ? 0.8 : 0 })); }
  if (id === 'name' && f < 200) plaza(30);
  if (id === 'apts') { const r = RNG(21); for (let fl = 0; fl < 6; fl++) for (let u = 0; u < 8; u++) { const x0 = -24 + u * 6, y0 = fl * 3.3, cx = Ku(x0 + 3, y0 + 1.5, -3); if (Math.abs(cx[0] - C.pos[0]) > 16 || Math.abs(cx[1] - C.pos[1]) > 11) continue; const n = 1 + Math.floor(r() * 2.6);
      for (let k = 0; k < n; k++) { const w = HZW[(u + fl + k) % 6], kid = k === 2, ex = ['laugh', 'smile', 'grin'][(u + k) % 3], R_ = ['wave', 'hang', 'up', 'point'][(u * 3 + fl + k) % 4]; add(person(T, f, w, 9300 + fl * 40 + u * 4 + k, Ku(x0 + 1.4 + k * 1.5, y0, -2.4 - (k % 2) * 1.2), { R: R_, wv: q(f * 0.3 + u, 1), expr: ex, facing: 0.2, kid: kid ? 1 : 0 }, { s: kid ? 0.52 : 0.72 })); } } }
  if (id === 'mall') { const r = RNG(9); for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, rr = r(), z0 = -2 + i * 2.1 + r() * 2, v = (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.6); const z = z0 + v * f / 30; const x = side < 0 ? -(3.0 + rr * 1.0) : (z > 14.5 && z < 30.5 ? 6.7 + rr * 0.9 : 2.4 + rr * 3.4); add(person(T, f, HZW[i % 6], 9500 + i, Km(x, 0, z), { step: stepAt(f, 0.08, i * 0.37), prop: i % 3 === 0 ? 'bag' : undefined, kc: ['#2a6ab8', '#e2363b', '#f2c230'][i % 3], expr: ['smile', 'grin', 'neutral', 'laugh'][i % 4], facing: v > 0 ? 0.6 : -0.6, kid: i % 4 === 3 ? 1 : 0 })); }
    [[3.0, 17.9], [5.8, 22.9], [3.0, 27.9], [5.8, 17.9]].forEach(([x, z], i) => add(person(T, f, HZW[(i + 2) % 6], 9600 + i, Km(x, 0, z), { expr: 'laugh', R: i % 2 ? 'carry' : 'hang', prop: i % 2 ? 'bag' : undefined, facing: 0.2 }, { s: 0.8 })));
    add(person(T, f, 'hzF', 9610, Km(-5.2, 0.55, 33), { expr: 'smile', facing: 0.5 }, { s: 0.85 })); add(person(T, f, 'hzE', 9611, Km(-4.4, 0, 33.6), { R: 'reach', expr: 'grin', facing: -0.5 }));
    [[-3, 60], [2.5, 64], [0, 58]].forEach(([x, z], i) => add(person(T, f, HZW[i * 2], 9620 + i, Km(x, 0.1, z), { R: 'up', expr: 'laugh', facing: 0.3, kid: i === 2 ? 1 : 0 })));
    if (f > 780) add(person(T, f, 'hzD', 9630, Km(6.2, 0, 42.2), { R: 'point', expr: 'grin', facing: 0.6, look: 0.6 })); }
  if (id === 'gate') { const kC = clamp((f - 1012) / 30), sideC = smooth(ramp(f, 1068, 1080)); add(person(T, f, 'hzC', 9700, Km(lerp(-1.4, 0.4, M.easeOut(kC)) - 1.6 * sideC, 0, 47.9 - 0.3 * sideC), { step: kC < 1 || (sideC > 0 && sideC < 1) ? stepAt(f, 0.09) : 0, R: f > 1040 && f < 1066 ? 'reach' : f > 1066 ? 'temple' : 'hang', expr: f > 1050 ? 'nervous' : 'neutral', facing: 0.2 }));
    const kA = clamp((f - 1050) / 26), kA2 = clamp((f - 1092) / 22); add(person(T, f, 'hzA', 9701, Km(lerp(-3.4, 0.5, M.easeOut(kA)) - 0.2 * kA2, 0, lerp(44.2, 47.8, kA) + 5.0 * kA2), { step: (kA > 0 && kA < 1) || (kA2 > 0 && kA2 < 1) ? stepAt(f, 0.09, 0.4) : 0, R: f > 1076 && f < 1086 ? 'reach' : 'hang', expr: f > 1080 ? 'grin' : 'smile', facing: 0.3 }));
    add(person(T, f, 'hzF', 9702, Km(2.6, 0.1, 55), { R: 'wave', wv: q(f * 0.3, 1), expr: 'laugh', facing: -0.3 })); add(person(T, f, 'hzB', 9703, Km(-3.5, 0.1, 57), { expr: 'grin', facing: 0.3, kid: 1 })); }
  if (id === 'vcity' || id === 'unequal') { if (C.pos[1] < 40) plaza(24); }
  if (id === 'twist' || id === 'cap') { plaza(30); if (id === 'twist') add(person(T, f, 'hzF', 9800, Kh(-3, 0, 140), { R: 'carry', prop: 'phone', L: f > 1160 ? 'cheek' : 'hang', expr: f > 1160 ? 'shock' : 'grin', facing: 0.1, look: 0.2 })); }
  if (id === 'real') plaza(30, 1366);
  return out; };
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const hud = (C, sx, sy, d, s) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const th = Math.tan(C.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return C.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const OV = (key, draw, C, sx, sy, s, extra = {}) => FX(key, draw, hud(C, sx, sy, 3, s), s, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra });
const proj = (C, p) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const v = sub(p, C.pos), d = dot(v, fw); if (d < 0.2) return null;
  const th = Math.tan(C.fov * Math.PI / 360); return [dot(v, rt) / (d * th * 0.5625), dot(v, up) / (d * th)]; };
const EXT_ = { label: [0.19, 0.08, 0.48], big: [0.17, 0.18, 0.48], map: [0.39, 0.39, 0.47], globe: [0.27, 0.27, 0.43], stamp: [0.13, 0.13, 0.45], counter: [0.22, 0.22, 0.42], say: [0.22, 0.2, 0.46] };
export const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 16 } = o; let { sx = 0, sy = 0 } = o;
    if (o.at) { const pr = proj(C, o.at); if (!pr) return; [sx, sy] = pr; sy += o.dy || 0; }
    const th = 3 * Math.tan(C.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, C, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const wlabel = (key, text, f0, f1, pos, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { at: pos, s: 0.56, ...o });
  const big = (key, text, f0, f1, sy, s, col = '#ffd84a', sb = '', o = {}) => UI(key, (p) => T.fxBig(p, text, col, 210, '#241726', sb), f0, f1, { kind: 'big', sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 12, ...o });
  big('h1', '30,000 PEOPLE', -1, 146, 0.66, 0.74, '#ffd84a', 'IN ONE BUILDING', { inF: 1 });
  label('nm', 'REGENT INTERNATIONAL', 152, 234, 0, 0.66, 0.56, '#ffffff', '#241726', 'HANGZHOU, CHINA');
  if (id === 'name') wlabel('wl', 'WEST LAKE', 196, 234, Kh(-760, 30, -980), '#8adcff', '#241726', '', { s: 0.4 });
  { const n = Math.max(1, Math.round(lerp(1, 39, ramp(f, 240, 268)))); UI('fl' + n, (p) => T.fxDays(p, String(n), 'FLOORS', '#ffd84a', 'GOING UP...'), 238, 279, { kind: 'counter', sy: 0.5, s: 0.5 }); }
  { const n = Math.round(lerp(0, 206, M.easeOut(ramp(f, 284, 318)))); UI('ht' + n, (p) => T.fxDays(p, n + ' m', 'TALL', '#8adcff', ''), 280, 330, { kind: 'counter', sy: -0.45, s: 0.5 }); }
  label('ss', 'SHAPED LIKE A GIANT "S"', 334, 394, 0, 0.74, 0.58, '#ffd84a', '#241726', '');
  label('ho', 'THE FIRST PLAN', 400, 474, 0, -0.55, 0.56, '#ffffff', '#241726', 'A LUXURY HOTEL');
  big('in', 'INSTEAD...', 477, 491, -0.55, 0.66, '#ffd84a', '', { outF: 4 });
  { const n = Math.round(lerp(0, 2000, M.easeOut(ramp(f, 520, 566))) / 50) * 50; UI('ap' + n, (p) => T.fxDays(p, n.toLocaleString('en-US') + (n >= 2000 ? '+' : ''), 'APARTMENTS', '#7fd04a', ''), 494, 602, { kind: 'counter', sy: 0.55, s: 0.5 }); }
  if (id === 'mall') { wlabel('m1', 'SUPERMARKETS', 637, 680, Km(-3.6, 5.6, 9), '#7fd04a', '#241726', '', { s: 0.46 }); wlabel('m2', 'FOOD COURTS', 668, 702, Km(3.6, 5.6, 20), '#ffd84a', '#241726', '', { s: 0.46 });
    wlabel('m3', 'SWIMMING POOLS', 683, 726, Km(0, 5.6, 49.8), '#8adcff', '#241726', '', { s: 0.46 }); wlabel('m4', 'HAIR SALONS', 714, 752, Km(-3.6, 5.6, 33), '#ff9ac8', '#241726', '', { s: 0.46 });
    label('lv', 'RESIDENTS RARELY LEAVE', 752, 816, 0, 0.72, 0.54, '#ffffff', '#241726', ''); wlabel('ex', 'THE EXIT', 794, 820, Km(9.6, 3.4, 44.5), '#ffd84a', '#241726', 'COBWEBS INCLUDED', { s: 0.42 }); }
  big('vc', 'A VERTICAL CITY', 822, 886, 0.66, 0.72, '#ffd84a', '');
  label('ne', 'BUT NOT EQUAL INSIDE', 890, 946, 0, 0.7, 0.56, '#ffffff', '#241726', '');
  if (id === 'unequal') { [['¥¥', 30, 950], ['¥', 95, 966], ['¥¥¥', 160, 982]].forEach(([t, h, s0], i) => wlabel('y' + i, t, s0, 1009, Kh(-22, h, 94), ['#ffd84a', '#8adcff', '#ff9ac8'][i], '#241726', 'RENT', { s: 0.62 })); label('rf', 'RENT CHANGES FLOOR BY FLOOR', 952, 1008, 0, 0.74, 0.5, '#ffd84a', '#241726', ''); }
  label('am', 'SOME AMENITIES', 1016, 1110, 0, 0.74, 0.56, '#ffd84a', '#241726', 'ONLY FOR CERTAIN FLOORS');
  if (id === 'gate') { UI('den', (p) => T.fxSay(p, 'ACCESS DENIED', '#ff9a9a'), 1050, 1078, { kind: 'say', at: Km(1.45, 1.9, 48.5), s: 0.32 }); UI('ok', (p) => T.fxSay(p, 'BEEP! WELCOME', '#9affb8'), 1080, 1100, { kind: 'say', at: Km(1.45, 1.9, 48.5), s: 0.32 }); }
  big('tq', "HERE'S THE TWIST", 1122, 1156, 0.66, 0.66, '#ffd84a', '');
  UI('vir' + q(ramp(f, 1186, 1230), 1), (p) => T.fxViral(p, ramp(f, 1186, 1230)), 1158, 1254, { kind: 'map', sy: 0.05, s: 0.95 });
  label('cp', "THAT'S THE CAPACITY", 1260, 1300, 0, 0.7, 0.58, '#ffffff', '#241726', '');
  { const n = Math.round(lerp(30000, 8000, smooth(ramp(f, 1340, 1378))) / 250) * 250; UI('rp' + n + q(ramp(f, 1382, 1410), 1), (p) => T.fxReport(p, (n < 30000 ? '~' : '') + n.toLocaleString('en-US'), 'REGISTERED RESIDENTS', ramp(f, 1382, 1410)), 1302, 1426, { kind: 'map', sy: 0.38, s: 0.62, outF: 2 }); }
  return out; };
