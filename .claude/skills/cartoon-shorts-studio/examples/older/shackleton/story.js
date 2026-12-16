// "Every Man Came Home" -- Shackleton, timed to voice.mp3 (67.87 s, 2036 frames @ 30 fps).
import { M, camFromKeys, idle, blinkAt, walk, q, ramp, clamp, lerp, spline } from './motion.js';
export const FPS = 30, TOTAL = 2036;
const smooth = M.smooth;

const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 170, light: 'ice', sets: ['ice'] },
  { id: 'ship', a: 171, b: 375, light: 'ice', sets: ['ice'] },
  { id: 'crush', a: 376, b: 540, light: 'grey', sets: ['ice'] },
  { id: 'camp', a: 541, b: 660, light: 'ice', sets: ['ice'] },
  { id: 'row', a: 661, b: 762, light: 'sea', sets: ['sea'] },
  { id: 'isl', a: 763, b: 874, light: 'sea', sets: ['sea'] },
  { id: 'caird', a: 875, b: 1098, light: 'sea', sets: ['sea'] },
  { id: 'storm', a: 1099, b: 1200, light: 'storm', sets: ['sea'] },
  { id: 'land', a: 1201, b: 1300, light: 'geo', sets: ['geo'] },
  { id: 'climb', a: 1301, b: 1520, light: 'geo', sets: ['geo'] },
  { id: 'rescue', a: 1521, b: 1729, light: 'fog', sets: ['sea'] },
  { id: 'cheer', a: 1730, b: 1830, light: 'fog', sets: ['sea'] },
  { id: 'deep', a: 1831, b: 2035, light: 'deep', sets: ['deep'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  ice: { az: 30, el: 16, sky: '#c8d8f0', ground: '#e8f0f8', hemi: 1.0, sun: '#fff0dc', sunI: 2.4, fog: '#dfe8f2', fogNear: 300, fogFar: 2600, skyTop: '#3a6ab8', skyHor: '#e8f0f6', sunDisc: '#fffbe8', sunSize: 0.003,
    sat: 1.08, gain: '#f8fbff', vig: 0.26, shadowExt: 60, bloom: 0.5, bloomT: 0.86, rim: 0.7, rimCol: '#fff0dc', ao: 0.42, expo: 1.02 },
  grey: { az: 40, el: 10, sky: '#a8b4c4', ground: '#d8e0e8', hemi: 1.05, sun: '#e0e8f0', sunI: 1.4, fog: '#b4bec8', fogNear: 200, fogFar: 1800, skyTop: '#5a6a80', skyHor: '#c4ccd6', sunDisc: '#000000', sunSize: 0,
    sat: 0.8, gain: '#f2f4f8', lift: '#04060a', vig: 0.38, shadowExt: 60, bloom: 0.4, bloomT: 0.9, rim: 0.5, rimCol: '#e0e8f0', ao: 0.45, expo: 1.0, cloudTint: '#9aa4b0' },
  sea: { az: 210, el: 14, sky: '#a8bcd8', ground: '#5a6a7a', hemi: 1.0, sun: '#fff0d8', sunI: 2.2, fog: '#b8c8d8', fogNear: 250, fogFar: 2400, skyTop: '#3a5a8a', skyHor: '#d0dce6', sunDisc: '#fff8e0', sunSize: 0.003,
    sat: 1.02, gain: '#f6f8fc', vig: 0.3, shadowExt: 60, bloom: 0.45, bloomT: 0.86, rim: 0.7, rimCol: '#fff0d8', ao: 0.42, expo: 1.02, cloudTint: '#c8d0dc' },
  storm: { az: 200, el: 12, sky: '#6a7684', ground: '#3a4450', hemi: 1.1, sun: '#c8d4e0', sunI: 1.0, fog: '#5a6674', fogNear: 60, fogFar: 700, skyTop: '#2a323e', skyHor: '#6a7684', sunDisc: '#000000', sunSize: 0,
    sat: 0.75, gain: '#e8eef4', lift: '#04060a', vig: 0.45, shadowExt: 40, bloom: 0.35, bloomT: 0.9, rim: 0.6, rimCol: '#c8d4e0', ao: 0.45, expo: 1.05, cloudTint: '#4a525e' },
  geo: { az: 160, el: 18, sky: '#c0d0ea', ground: '#e8eef6', hemi: 1.0, sun: '#fff2dc', sunI: 2.4, fog: '#d8e2ee', fogNear: 300, fogFar: 2800, skyTop: '#3a64b0', skyHor: '#e4ecf4', sunDisc: '#fffbe8', sunSize: 0.003,
    sat: 1.08, gain: '#f8fbff', vig: 0.28, shadowExt: 60, bloom: 0.5, bloomT: 0.86, rim: 0.8, rimCol: '#fff0dc', ao: 0.42, expo: 1.02 },
  fog: { az: 200, el: 16, sky: '#b8c4d0', ground: '#6a7480', hemi: 1.1, sun: '#f0f0ea', sunI: 1.5, fog: '#c4ccd4', fogNear: 40, fogFar: 520, skyTop: '#8a98a8', skyHor: '#c8d0d8', sunDisc: '#000000', sunSize: 0,
    sat: 0.9, gain: '#f6f8fa', vig: 0.34, shadowExt: 60, bloom: 0.4, bloomT: 0.9, rim: 0.5, rimCol: '#f0f0ea', ao: 0.42, expo: 1.05, cloudTint: '#b0b8c2' },
  deep: { az: 0, el: 80, sky: '#1a4a6a', ground: '#0a1a28', hemi: 0.75, sun: '#6ab0d8', sunI: 0.5, fog: '#06182a', fogNear: 4, fogFar: 70, skyTop: '#06182a', skyHor: '#06182a', sunDisc: '#000000', sunSize: 0,
    sat: 1.0, gain: '#e0f0ff', lift: '#000408', vig: 0.5, shadowExt: 30, bloom: 0.9, bloomT: 0.6, rim: 0.5, rimCol: '#6ab0d8', ao: 0.4, expo: 1.3, cloudsOn: false, skyOn: true, shadows: false },
};
const waveH = (x, z, t, A) => A * (0.55 * Math.sin(x * 0.045 + t * 0.9) + 0.35 * Math.sin(z * 0.06 - t * 1.1 + 1.3) + 0.22 * Math.sin((x + z) * 0.11 + t * 1.7)) + A * 0.06 * Math.sin(x * 0.4 + z * 0.3 + t * 3);
export const lightFor = (S, f) => { const C = camAt(f), id = S.id; const L = { ...LIGHTS[S.light] }; if (id === 'crush' && f < 462) { const k = 0.5 + 0.5 * Math.sin(f * 0.33); L.expo = (L.expo || 1) * (0.62 + 0.38 * k); L.sunI = (L.sunI || 1) * k; } const d = dist(C.pos, C.look); L.shadowExt = clamp(d * 0.9, 20, 140);
  if (id === 'deep') { const r = worldAt(f).rov; if (r) L.points = [{ p: [r[0], r[1], r[2] + 1.5], c: '#f4f8ff', i: 6, r: 40, decay: 1.2 }]; }
  return L; };
// ---------- cameras ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const Ki = (x, y, z) => [6000 + x, y, z], Ks = (x, y, z) => [12000 + x, y, z], Kg = (x, y, z) => [18000 + x, y, z], Kd = (x, y, z) => [24000 + x, y, z];
const CAMPc = [60, 0, 30];
const SEQS = [
  { ids: ['hook'], k: [KS(0, Ki(59.2, 1.95, 52.1), Ki(59.2, 1.8, 49.7), 40), KS(92, Ki(61, 5, 64), Ki(59, 1.4, 46), 48, { ease: 'easeOut' }), KS(170, Ki(74, 38, 100), Ki(59, 0, 44), 50)] },
  { ids: ['ship', 'crush'], k: [KS(171, Ki(18, 1.4, 26), Ki(4, 9, 6), 58), KS(262, Ki(26, 4, 4), Ki(2, 5, 2), 50, { path: [Ki(27, 2.6, 17)] }), KS(375, Ki(30, 6, 32), Ki(0, 8, 0), 46, { path: [Ki(36, 6, 14)] }), KS(470, Ki(27, 4.5, 28), Ki(0, 6, 0), 44), KS(540, Ki(40, 14, 46), Ki(0, 2, 0), 48)] },
  { ids: ['camp'], k: [KS(541, Ki(86, 3.0, 50), Ki(66, 1.3, 38), 50), KS(630, Ki(80, 2.6, 46), Ki(62, 1.2, 37), 46, { path: [Ki(84, 2.8, 47)] }), KS(660, Ki(82, 6, 54), Ki(60, 1.0, 38), 50)] },
  { ids: ['row', 'isl'], k: [KS(661, Ks(18, 5, 60), Ks(0, 3, 0), 48), KS(762, Ks(12, 6, -60), Ks(0, 30, -260), 50, { path: [Ks(20, 8, 0)] }), KS(840, Ks(12, 10, -200), Ks(-8, 4, -262), 48), KS(874, Ks(5, 5, -228), Ks(-8, 3, -262), 46)] },
  { ids: ['caird', 'storm'], k: [KS(875, Ks(-20, 7, -200), Ks(-10, 2, -228), 48), KS(930, Ks(-14, 5, -206), Ks(-4, 1.5, -228), 46), KS(1098, Ks(30, 12, 40), Ks(0, 2, 0), 48),
    KS(1150, Ks(13, 9.5, 8), Ks(0, 2.5, 0), 50), KS(1200, Ks(12, 9.5, 7), Ks(0, 2.2, 0), 50)] },
  { ids: ['land'], k: [KS(1201, Kg(20, 14, -60), Kg(0, 4, 10), 48), KS(1300, Kg(12, 8, -40), Kg(0, 2, 6), 46)] },
  { ids: ['climb'], k: [KS(1301, Kg(6, 166, 268), Kg(16, 158, 300), 46), KS(1365, Kg(7, 168, 318), Kg(16, 159, 342), 46), KS(1430, Kg(8, 169, 362), Kg(16, 160, 388), 46), KS(1470, Kg(20, 215, 520), Kg(20, 30, 790), 50), KS(1520, Kg(21, 212, 530), Kg(20, 24, 790), 48)] },
  { ids: ['rescue'], k: [KS(1521, Ks(-6, 4.4, -249), Ks(-30, 6, -120), 50), KS(1630, Ks(-7, 4.3, -248), Ks(-24, 6, -160), 46), KS(1729, Ks(-8, 4.1, -246.5), Ks(-17, 6, -190), 42)] },
  { ids: ['cheer'], k: [KS(1730, Ks(-10, 4.2, -236), Ks(-10, 2.6, -258), 46), KS(1830, Ks(-10.5, 3.8, -238.5), Ks(-10, 2.4, -258), 42)] },
  { ids: ['deep'], k: [KS(1831, Kd(10, 30, 40), Kd(0, 2, 0), 50), KS(1910, Kd(16, 9, 28), Kd(0, 4, 0), 50), KS(1975, Kd(4, 5, -31), Kd(0, 3.2, -22), 46, { path: [Kd(16, 7, -6)] }), KS(2035, Kd(1.2, 3.8, -29.5), Kd(0, 3.0, -22), 40)] },
];
const FLASH = [[171, 7, 0.7], [661, 7, 0.8], [1099, 6, 0.6], [1201, 7, 0.8], [1301, 6, 0.6], [1521, 8, 0.8], [1831, 8, 0.6]];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const rowCam = (f) => { const b = worldAt(f).boats[1]; return { pos: Ks(b[0], 4.6, b[1] + 15), look: Ks(b[0], 1.0, b[1] - 8) }; };
const cairdCam = (f) => { const b = cairdAt(f); return { pos: Ks(b[0] + 10, 3.4, b[1] + 9), look: Ks(b[0] - 1, 1.4, b[1] - 5) }; };
const mixC = (c, o, k) => { c.pos = c.pos.map((v, i) => o.pos[i] + (v - o.pos[i]) * k); c.look = c.look.map((v, i) => o.look[i] + (v - o.look[i]) * k); };
const camRaw = (f) => { const S = shotAt(f), D = seqOf(S.id); const c = camFromKeys(D.k, f, { creep: 0.0005, kicks: [{ f: 470, a: 0.6 }, { f: 500, a: 0.8 }, { f: 632, a: 0.6 }, { f: 1120, a: 0.6 }, { f: 1162, a: 0.6 }] });
  if (S.id === 'row') { const r = rowCam(f); c.pos = r.pos; c.look = r.look; c.fov = 50; } if (S.id === 'isl') mixC(c, rowCam(f), smooth(ramp(f, 763, 840)));
  if (S.id === 'caird' && f > 930) mixC(c, cairdCam(f), 1 - smooth(ramp(f, 930, 990))); if (S.id === 'caird' && f > 930) c.fov = 50; if (S.id === 'storm') c.roll = 7 * Math.sin(f * 0.09); const d = S.id === 'today' && f < 1540 ? 0.004 : 0.02;
  c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; return c; };
export const camAt = (f) => { const S = shotAt(f), c = camRaw(f);
  c.flash = 0; for (const [a, n, k] of FLASH) if (f >= a && f < a + n) c.flash = Math.max(c.flash, k * (1 - (f - a) / n)); c.zb = 0; c.iris = 0;
  c.mb = [0, 0]; if (f > 0 && seqOf(shotAt(f - 1).id) === seqOf(S.id)) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6;
    const v = sub(c.pos, p.pos), dl = Math.min(dist(c.pos, c.look), 40) || 1; mx += dot(v, R) / dl / (th * 0.5625) * 0.5 * 0.3; my += dot(v, U) / dl / th * 0.5 * 0.3;
    const l = Math.hypot(mx, my); if (l > 0.007) { const s = Math.min(l, 0.022) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50));
  return c; };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look);
  if (S.id === 'hook' || S.id === 'camp') k = 3; if (S.id === 'cheer') k = 3; if (S.id === 'deep' && f > 1960) k = 3; if (S.id === 'storm') k = 2;
  return { focus, cinf: k, near: 1 }; };
// ---------- world state ----------
const cairdAt = (f) => { if (f < 1099) { const k = smooth(ramp(f, 880, 1000)); return [lerp(-12, 40, k), lerp(-238, -120, k), lerp(0.4, 0.6, k)]; } return [0, 0, 0.7]; };
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }, t = f / 30;
  W.dust = 0.12; W.mote = 0.006; W.moteBox = 16; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.6, 0.02, 0.2];
  if (id === 'hook' || id === 'camp') { W.camp = 1; W.crush = 1; W.sink = 1; W.crack = id === 'camp' ? smooth(ramp(f, 632, 658)) : 0; }
  if (id === 'ship') { W.crush = 0; W.camp = 0; } if (id === 'crush') { W.crush = smooth(ramp(f, 400, 500)); W.sink = smooth(ramp(f, 468, 535)); W.dust = 0.5; }
  if (id === 'row' || id === 'isl') { W.waveA = 0.5; const k = ramp(f, 661, 870); W.boats = [0, 1, 2].map((i) => { const z = lerp(-40 + i * 6, -226 - i * 3, smooth(k)), x = -6 + i * 7 - 4 * smooth(k) * i; return [x, z, Math.PI + 0.1 * Math.sin(t + i)]; }); }
  if (id === 'caird') { W.waveA = 0.6; W.caird = cairdAt(f); }
  if (id === 'storm') { W.waveA = 5.2; W.caird = [0, 0, 0.7]; W.dust = 0.9; W.mote = 0.012; W.fall = 0.3; W.wind = [6, -1, 1]; W.moteCol = '#d8e4ee'; }
  if (id === 'land' || id === 'climb') W.waveA = 0.5;
  if (id === 'rescue' || id === 'cheer') { W.waveA = 0.35; const k = smooth(ramp(f, 1521, 1700)); W.yel = [lerp(-40, -16, k), lerp(-60, -196, k), Math.PI + 0.12]; W.dust = 0.0; }
  if (id === 'deep') { W.rov = Kd(lerp(12, 3, smooth(ramp(f, 1840, 2030))), lerp(14, 5.2, smooth(ramp(f, 1840, 2000))), lerp(20, -24, smooth(ramp(f, 1840, 2030)))); W.rovYaw = Math.PI; W.dust = 0.9; W.mote = 0.008; W.moteBox = 12; W.moteCol = '#bfe0f0'; W.fall = 0.02; W.wind = [0.05, -0.02, 0.05]; }
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.62 : 0.82) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const CREW = ['crewA', 'crewB', 'crewC', 'crewD', 'worsley', 'crean'];
const boatT = (f, v, A) => { const t = f / 30, [x, z, yaw] = v; return { x, z, yaw, y: waveH(x, z, t, A) - 0.35 }; };
const inBoat = (T, f, out, add, v, A, list, seedB, s = 0.62) => { const b = boatT(f, v, A); list.forEach(([who, lx, lz, o], i) => { const wx = b.x + Math.sin(b.yaw) * lz + Math.cos(b.yaw) * lx, wz = b.z + Math.cos(b.yaw) * lz - Math.sin(b.yaw) * lx; add(person(T, f, who, seedB + i, [wx + 12000, b.y + 0.5, wz], o, { s })); }); };
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (dist([a.x, a.y, a.z], C.pos) < 160) out.push(a); };
  if (id === 'hook') { [['shack', 59.2, 37.2, { R: 'point', expr: 'stern' }], ['crewA', 57.0, 39.0, { expr: 'nervous' }], ['crewB', 61.6, 38.4, { expr: 'neutral' }], ['worsley', 55.4, 36.6, { expr: 'stern' }], ['crean', 63.4, 36.8, { expr: 'neutral' }], ['crewC', 58.0, 34.4, { expr: 'nervous' }], ['crewD', 62.0, 34.6, { expr: 'neutral' }]].forEach(([who, x, z, o], i) => add(person(T, f, who, 6000 + i, Ki(x, 0.05, z + 12.5), { facing: (i % 3 - 1) * 0.3, ...o, expr: f > 132 ? 'laugh' : o.expr, ...(f > 132 ? { R: 'up', L: i % 2 ? 'up' : 'hang' } : {}) })));
    for (let i = 0; i < 21; i++) { const ch = f > 132; add(person(T, f, CREW[i % 6], 6100 + i, Ki(49 + (i % 7) * 3.4 + (Math.floor(i / 7) % 2) * 1.5, 0.05 + (ch ? q(Math.abs(Math.sin(f * 0.22 + i)) * 0.15, 2) : 0), 40 + Math.floor(i / 7) * 2.6), { R: ch ? 'up' : 'hang', L: ch && i % 2 ? 'up' : 'hang', expr: ch ? 'laugh' : i % 3 ? 'neutral' : 'nervous', facing: 0.2 - (i % 4) * 0.12 })); } }
  if (id === 'ship') [['shack', 7.6, 7.2], ['crewA', 9.6, 4.4], ['worsley', 6.2, 9.8], ['crewB', 11.5, 9.0], ['crean', 10.0, 13.0], ['crewC', 13.0, 6.0], ['crewD', 12.4, 12.2]].forEach(([who, x, z], i) => { const chop = i > 0 && i % 2 === 1; add(person(T, f, who, 6200 + i, Ki(x, 0.05 + (chop ? q(Math.abs(Math.sin(f * 0.25 + i)) * 0.08, 2) : 0), z), { R: i === 0 ? 'point' : chop ? (Math.sin(f * 0.25 + i) > 0 ? 'up' : 'lift') : 'carry', prop: i === 0 ? undefined : chop ? 'axe' : 'rope', expr: i === 0 ? 'stern' : ['pained', 'neutral', 'nervous'][i % 3], facing: -0.4 })); });
  if (id === 'crush') [['shack', 9.0, 9.4, 'stern'], ['crewB', 11.4, 6.6, 'shock'], ['crean', 8.0, 12.6, 'shock'], ['crewC', 12.6, 10.4, 'nervous']].forEach(([who, x, z, e], i) => add(person(T, f, who, 6300 + i, Ki(x + 4, 0.05, z + 4), { expr: e, facing: -0.5, R: e === 'shock' ? 'cheek' : 'hang' })));
  if (id === 'camp') { const t = f / 30, sh = f > 630; for (let i = 0; i < 10; i++) add(person(T, f, CREW[i % 6], 6400 + i, Ki(50 + (i % 5) * 4.4, 0.05 + (!sh && i % 3 === 0 ? q(Math.abs(Math.sin(f * 0.2 + i)) * 0.1, 2) : 0), 34 + Math.floor(i / 5) * 3.6), { expr: sh ? 'shock' : ['laugh', 'grin', 'smile'][i % 3], facing: 0.2 - (i % 5) * 0.1, R: sh ? 'cheek' : i % 3 === 0 ? 'up' : 'hang' }));
    for (let i = 0; i < 4; i++) { const a = t * 1.3 + i * 1.6, x = 70 + 3.5 * Math.sin(a), z = 38 + 2.0 * Math.cos(a * 1.3); add(person(T, f, CREW[(i + 2) % 6], 6430 + i, Ki(x, 0.05, z), { step: sh ? 0 : stepAt(f, 0.15, i * 0.3), prop: i === 0 && !sh ? 'ball' : undefined, R: sh ? 'cheek' : 'hang', expr: sh ? 'shock' : 'laugh', facing: Math.cos(a) > 0 ? 0.6 : -0.6 })); }
    add(person(T, f, 'shack', 6420, Ki(61.0, 0.05, 41.0), { R: sh ? 'point' : 'wave', wv: q(f * 0.3, 1), expr: sh ? 'stern' : 'smile', facing: 0.3 })); }
  if (id === 'row' || id === 'isl') { const W = worldAt(f); W.boats.forEach((v, j) => inBoat(T, f, out, add, v, 0.5, [[CREW[j], 0.4, 1.2, { R: 'carry', prop: 'oar', expr: 'stern' }], [CREW[j + 2], -0.4, -0.4, { R: 'carry', prop: 'oar', expr: 'neutral' }], [j === 0 ? 'shack' : CREW[j + 3], 0, -2.2, { expr: 'stern' }]], 6500 + j * 10)); }
  if (id === 'isl' && f > 800) for (let i = 0; i < 8; i++) add(person(T, f, CREW[i % 6], 6600 + i, Ks(-16 + i * 2.6, 1.42, -258 + (i % 2) * 2), { expr: i % 2 ? 'smile' : 'neutral', facing: 0.3, R: i === 2 ? 'up' : 'hang' }));
  if (id === 'caird') { if (f < 960) { for (let i = 0; i < 10; i++) add(person(T, f, CREW[i % 6], 6700 + i, Ks(-22 + i * 2.4, 1.42, -256 + (i % 2) * 2), { R: i % 3 === 0 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: 'smile', facing: 0.3 })); }
    inBoat(T, f, out, add, worldAt(f).caird, 0.6, [['shack', 0, 2.0, { R: 'point', expr: 'stern' }], ['worsley', 0.3, 0.2, { expr: 'neutral' }], ['crean', -0.4, -1.4, { expr: 'smile' }]], 6720); }
  if (id === 'storm') inBoat(T, f, out, add, [0, 0, 0.7], 5.2, [['shack', 0.1, 1.6, { R: 'cheek', expr: 'pained' }], ['worsley', -0.3, 0.0, { expr: 'shock' }], ['crean', 0.3, -1.4, { R: 'carry', prop: 'oar', expr: 'pained' }]], 6740);
  if (id === 'land') [['shack', 2.6, 8.4, 'point'], ['worsley', 5.0, 7.0, 'hang'], ['crean', 0.2, 6.6, 'hang']].forEach(([who, x, z, r], i) => add(person(T, f, who, 6800 + i, Kg(x, Math.max(0.05, -3 + z * 0.15) + 0.05, z), { R: r, expr: f > 1257 ? 'shock' : 'neutral', facing: -0.3 })));
  if (id === 'climb') { const k = ramp(f, 1301, 1520), zc = lerp(300, 470, k); [['shack', 0, 0, 'axe'], ['worsley', -1.4, -2.2, 'rope'], ['crean', 1.2, -4.2, 'rope']].forEach(([who, dx, dz, pr], i) => { const x = 16 + dx, z = zc + dz; add(person(T, f, who, 6900 + i, Kg(x, window.SH && window.SH.geoH ? window.SH.geoH(x, z) + 0.05 : 0, z), { R: 'carry', prop: pr, step: stepAt(f, 0.06, i * 0.3), expr: 'pained', facing: 0.3, frost: 0.5 })); }); }
  if (id === 'rescue' || id === 'cheer') { const W = worldAt(f), y = W.yel; if (f < 1745) add(person(T, f, 'shack', 7000, Ks(y[0] + 0.2, 4.2, y[1] - 15), { R: f > 1640 ? 'up' : 'hang', mouth: f > 1700 && f < 1740 ? 'shout' : undefined, expr: 'stern', facing: 0.4 }, { s: 0.7 }));
    if (f > 1700) for (let i = 0; i < 22; i++) add(person(T, f, CREW[i % 6], 7010 + i, Ks(-24 + (i % 11) * 2.2 + Math.floor(i / 11) * 1.1, 1.42 + (f > 1750 ? q(Math.abs(Math.sin(f * 0.22 + i)) * 0.15, 2) : 0), -257 + (i % 2) * 1.2 - Math.floor(i / 11) * 2.6), { R: f > 1750 ? 'up' : 'wave', L: f > 1750 && i % 2 ? 'up' : 'hang', wv: q(f * 0.35 + i, 1), expr: f > 1750 ? 'laugh' : 'grin', facing: 0.2 - (i % 4) * 0.1 })); }
  return out; };
// ---------- fx ----------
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
  big('28', '28 MEN', -1, 96, 0.64, 0.8, '#ffffff', 'STRANDED IN ANTARCTICA', { inF: 1 });
  { const n = Math.round(lerp(0, 28, M.easeOut(ramp(f, 100, 132)))); UI('h28' + n, (p) => T.fxDays(p, n + ' / 28', 'CAME HOME', '#7fd04a', 'EVERY SINGLE ONE'), 98, 168, { kind: 'counter', sy: -0.42, s: 0.46 }); }
  big('1915', '1915', 174, 226, 0.62, 0.8, '#ffffff', '');
  if (id === 'ship') wlabel('end', 'ENDURANCE', 230, 300, Ki(0, 40, 0), '#ffd84a', '#241726', "SHACKLETON'S SHIP", { s: 0.52 });
  label('trap', 'TRAPPED IN SEA ICE', 300, 372, 0, 0.66, 0.6, '#8adcff', '#241726', 'WEDDELL SEA');
  { const n = Math.round(lerp(0, 10, M.easeOut(ramp(f, 384, 414)))); UI('m10' + n, (p) => T.fxDays(p, n, 'MONTHS', '#ffd84a', 'SQUEEZED BY ICE'), 380, 460, { kind: 'counter', sy: 0.52, s: 0.52 }); }
  stamp('cr', 'CRUSHED', 470, 538, 0, 0.5, '#e2363b');
  label('cmp', 'CAMPING ON THE ICE', 544, 626, 0, 0.66, 0.6, '#ffffff', '#241726', 'FOR MONTHS');
  stamp('brk', 'THE ICE BREAKS', 630, 660, 0, 0.5, '#e2363b');
  label('3b', '3 LIFEBOATS', 666, 756, 0, 0.66, 0.6, '#ffd84a', '#241726', 'ROWING FOR LAND');
  if (id === 'isl' || id === 'row') wlabel('ei', 'ELEPHANT ISLAND', 758, 804, Ks(-20, 120, -280), '#ffffff', '#241726', 'SOLID GROUND', { s: 0.52 });
  label('ns', 'NO ONE WOULD SEARCH HERE', 806, 872, 0, 0.66, 0.56, '#ffd84a', '#241726', '');
  big('5m', 'HE PICKS 5 MEN', 878, 940, 0.64, 0.64, '#ffffff', 'THE JAMES CAIRD');
  UI('rt' + q(ramp(f, 1000, 1080), 2), (p) => T.fxSRoute(p, ramp(f, 1000, 1080), 2), 944, 1096, { kind: 'map', sy: 0.38, s: 0.52 });
  UI('wv', (p) => T.fxWaveCmp(p, M.easeOut(ramp(f, 1104, 1130))), 1102, 1148, { kind: 'map', sy: 0.4, s: 0.5 });
  { const n = Math.round(lerp(1, 17, ramp(f, 1152, 1188))); UI('d17' + n, (p) => T.fxDays(p, n, 'DAYS', '#ffd84a', 'AT SEA'), 1150, 1200, { kind: 'counter', sy: 0.52, s: 0.52 }); }
  big('sg', 'SOUTH GEORGIA', 1206, 1252, 0.64, 0.66, '#ffffff', 'THEY MADE IT');
  stamp('ws', 'WRONG SIDE!', 1257, 1300, 0, 0.5, '#e2363b');
  label('um', 'UNMAPPED MOUNTAINS', 1310, 1396, 0, 0.66, 0.6, '#ffffff', '#241726', 'NO ONE HAD CROSSED THEM');
  if (id === 'climb' && f > 1440) wlabel('wst', 'WHALING STATION', 1440, 1520, Kg(20, 40, 790), '#ffd84a', '#241726', 'STROMNESS', { s: 0.5 });
  { const n = Math.round(lerp(0, 36, M.easeOut(ramp(f, 1404, 1450)))); UI('h36' + n, (p) => T.fxDays(p, n, 'HOURS', '#ffd84a', 'ON FOOT, NONSTOP'), 1400, 1438, { kind: 'counter', sy: 0.5, s: 0.52 }); }
  stamp('t4', 'ATTEMPT #4', 1526, 1600, 0, 0.5, '#2a6ab8');
  UI('say1', (p) => T.fxSay(p, 'ALL WELL?'), 1706, 1748, { kind: 'say', sy: 0.5, s: 0.56 });
  UI('say2', (p) => T.fxSay(p, 'ALL SAFE! ALL WELL!', '#ffd84a'), 1752, 1828, { kind: 'say', sy: 0.5, s: 0.56 });
  big('22', '2022', 1838, 1910, 0.64, 0.8, '#8adcff', 'THE WRECK IS FOUND');
  UI('dr' + q(ramp(f, 1914, 1966), 2), (p) => T.fxRuler(p, M.easeOut(ramp(f, 1914, 1966))), 1912, 1978, { kind: 'map', sx: -0.62, sy: 0.0, s: 0.5 });
  label('pp', 'ALMOST PERFECTLY PRESERVED', 1982, 2045, 0, 0.66, 0.56, '#ffd84a', '#241726', '', { outF: 2 });
  // ---------------- 3D picture effects ----------------
  const puff = (key, pos, s, k, col = '#f2f6ff') => push(FX(key + q(k, 1), (p) => T.fxSmoke(p, k, col), pos, s, { face: 'cam', ndSkip: true }));
  if (id === 'camp' || id === 'hook') for (let i = 0; i < 3; i++) { const kk = (t * 0.4 + i / 3) % 1; puff('st' + i, Ki(54 + kk, 1.2 + kk * 2.5, 37), 0.6 + kk * 1.2, kk, '#d8dce4'); }
  if (id === 'crush') for (let i = 0; i < 4; i++) { const kk = (t * 0.6 + i / 4) % 1; puff('ic' + i, Ki(-6 + i * 4, 1 + kk * 4, 6 - i * 3), 2 + kk * 4, kk, '#eef4fa'); }
  if (id === 'climb' || id === 'land') for (let i = 0; i < 3; i++) { const kk = (t * 0.25 + i / 3) % 1; puff('ws' + i, Kg(32 + kk * 6, 26 + kk * 20, 798), 6 + kk * 10, kk, '#8a8a90'); }
  if (id === 'rescue') { const y = worldAt(f).yel; for (let i = 0; i < 3; i++) { const kk = (t * 0.5 + i / 3) % 1; puff('ys' + i, Ks(y[0] + kk * 2, 12 + kk * 6, y[1] + 6.5 + kk * 3), 2 + kk * 4, kk, '#4a4a50'); } }
  return out; };
