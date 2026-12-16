// "The School That Comes by Boat" -- Bangladesh, timed to voice.mp3 (49.95 s, 1498 frames @ 30 fps).
import { M, camFromKeys, idle, blinkAt, walk, q, ramp, clamp, lerp, spline } from './motion.js';
export const FPS = 30, TOTAL = 1498;
const smooth = M.smooth;

const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 135, light: 'wet', sets: ['bd'] },
  { id: 'flood', a: 136, b: 299, light: 'storm', sets: ['bd'] },
  { id: 'empty', a: 300, b: 346, light: 'grey', sets: ['class0'] },
  { id: 'office', a: 347, b: 632, light: 'lamp', sets: ['office'] },
  { id: 'idea', a: 633, b: 788, light: 'lamp', sets: ['office'] },
  { id: 'launch', a: 789, b: 901, light: 'day', sets: ['bd'] },
  { id: 'inside', a: 902, b: 966, light: 'day', sets: ['bd'] },
  { id: 'roof', a: 967, b: 999, light: 'day', sets: ['bd'] },
  { id: 'lights', a: 1000, b: 1040, light: 'day', sets: ['bd'] },
  { id: 'pick', a: 1041, b: 1105, light: 'day', sets: ['bd'] },
  { id: 'class', a: 1106, b: 1165, light: 'day', sets: ['bd'] },
  { id: 'today', a: 1166, b: 1339, light: 'gold', sets: ['bd'] },
  { id: 'globe', a: 1340, b: 1497, light: 'space', sets: ['globe'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  day: { az: 130, el: 38, sky: '#c8e0f0', ground: '#6a8a4a', hemi: 0.95, sun: '#fff2d8', sunI: 2.7, fog: '#d8e6e8', fogNear: 200, fogFar: 1600, skyTop: '#3a7ad0', skyHor: '#e8f0f0', sunDisc: '#fffbe8', sunSize: 0.003,
    sat: 1.2, gain: '#fffcf4', vig: 0.24, shadowExt: 40, bloom: 0.5, bloomT: 0.84, rim: 0.7, rimCol: '#fff0d8', ao: 0.42, expo: 1.04 },
  wet: { az: 115, el: 30, sky: '#b8c8d0', ground: '#5a7048', hemi: 1.05, sun: '#fff0dc', sunI: 1.9, fog: '#c4d0d4', fogNear: 120, fogFar: 1100, skyTop: '#5a7898', skyHor: '#d8e0e2', sunDisc: '#fff6e0', sunSize: 0.002,
    sat: 1.12, gain: '#fbfcff', vig: 0.3, shadowExt: 30, bloom: 0.45, bloomT: 0.86, rim: 0.7, rimCol: '#fff0d8', ao: 0.45, expo: 1.04, cloudTint: '#9aa8b0' },
  storm: { az: 130, el: 30, sky: '#6a7880', ground: '#3a4a34', hemi: 1.0, sun: '#b8c4cc', sunI: 0.8, fog: '#76848a', fogNear: 50, fogFar: 600, skyTop: '#2e3a44', skyHor: '#8a969c', sunDisc: '#000000', sunSize: 0,
    sat: 0.85, gain: '#eef2f6', lift: '#04060a', vig: 0.4, shadowExt: 40, bloom: 0.4, bloomT: 0.9, rim: 0.4, rimCol: '#c8d0d4', ao: 0.45, expo: 1.03, cloudTint: '#4a545a' },
  grey: { az: 140, el: 40, sky: '#a8b4b8', ground: '#7a8070', hemi: 1.2, sun: '#e8ecee', sunI: 0.9, fog: '#a8b4b8', fogNear: 40, fogFar: 400, skyTop: '#6a7a84', skyHor: '#b8c2c6', sunDisc: '#000000', sunSize: 0,
    sat: 0.9, gain: '#f2f4f6', lift: '#04060a', vig: 0.38, shadowExt: 14, bloom: 0.45, bloomT: 0.86, rim: 0.4, rimCol: '#d8e0e4', ao: 0.5, expo: 1.06, cloudsOn: false },
  lamp: { az: -60, el: 30, sky: '#1a2440', ground: '#2a2420', hemi: 0.55, sun: '#8ab0ff', sunI: 0.35, fog: '#1a2030', fogNear: 30, fogFar: 300, skyTop: '#0a1020', skyHor: '#22305a', sunDisc: '#000000', sunSize: 0, stars: 0.3,
    sat: 1.1, gain: '#fff4e4', lift: '#04030a', vig: 0.42, shadowExt: 8, bloom: 0.8, bloomT: 0.72, rim: 0.9, rimCol: '#ffc080', ao: 0.5, expo: 1.12, cloudsOn: false },
  gold: { az: 100, el: 9, sky: '#f0c8a0', ground: '#6a5a40', hemi: 0.92, sun: '#ffc080', sunI: 2.5, fog: '#f0d0b0', fogNear: 200, fogFar: 1500, skyTop: '#5a7ac0', skyHor: '#ffd0a0', sunDisc: '#fff0c0', sunSize: 0.005,
    sat: 1.22, gain: '#fff4e8', vig: 0.28, shadowExt: 60, bloom: 0.65, bloomT: 0.78, rim: 1.0, rimCol: '#ffc080', ao: 0.4, expo: 1.05, cloudTint: '#ffd0b0' },
  space: { az: 35, el: 18, sky: '#3a4a6a', ground: '#05060a', hemi: 0.22, sun: '#fff8f0', sunI: 3.4, shadows: false, fog: '#03040a', fogNear: 4000, fogFar: 9000, skyOn: false, cloudsOn: false, clear: '#03040a',
    sat: 1.18, vig: 0.3, bloom: 0.6, bloomT: 0.78, rim: 0.4, rimCol: '#8ab8ff', ao: 0.15, expo: 1.08 },
};
// ---------- boat path ----------
const DOCK = [-31, -2.4, Math.PI / 2];
const boatAt = (f) => { const id = shotAt(f).id;
  if (id === 'hook') { const k = M.easeOut(ramp(f, 30, 128)); return [lerp(-82, DOCK[0], k), DOCK[1], DOCK[2]]; }
  if (id === 'launch') { const k = M.easeIn ? M.easeIn(ramp(f, 832, 901)) : Math.pow(ramp(f, 832, 901), 2); return [lerp(DOCK[0], 2, k), DOCK[1], DOCK[2]]; }
  if (id === 'inside' || id === 'roof' || id === 'lights' || id === 'class') { const t = (f - 902) / 30; return [12 + t * 1.2, -2.0, Math.PI / 2]; }
  if (id === 'pick') return DOCK;
  return null; };
const toW = (b, l) => [6000 + b[0] + l[0] * Math.cos(b[2]) + l[2] * Math.sin(b[2]), l[1] + 0.0, b[1] - l[0] * Math.sin(b[2]) + l[2] * Math.cos(b[2])];
const Kb = (x, y, z) => [6000 + x, y, z], Kc = (x, y, z) => [9000 + x, y, z], Ko = (x, y, z) => [12000 + x, y, z];
const geoN = (lon, lat) => { const th = (90 - lat) * Math.PI / 180, ph = (lon + 180) * Math.PI / 180; return [-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th)]; };
const GC = [0, 0, -6000], Gg = (lon, lat, r) => add3(GC, mul(geoN(lon, lat), r));
const CTRY = [['CAMBODIA', 104.9, 12.6, 1380], ['NIGERIA', 8.0, 9.1, 1401], ['PHILIPPINES', 122.0, 12.5, 1429], ['VIETNAM', 106.0, 16.0, 1457], ['ZAMBIA', 28.0, -14.0, 1479]];
export const lightFor = (S, f) => { const C = camAt(f), id = S.id; const L = { ...LIGHTS[S.light] }; L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 10, 140);
  if (id === 'flood') { const fl = [[160, 5], [238, 5], [268, 4]].reduce((m, [a, n]) => (f >= a && f < a + n ? Math.max(m, 1 - (f - a) / n) : m), 0); L.expo += fl * 0.6; L.hemi += fl * 1.2; }
  if (id === 'office' || id === 'idea') L.points = [{ p: Ko(0.77, 1.3, -1.65), c: '#ffd8a0', i: 3.2, r: 7 }, { p: Ko(-1.5, 2.6, 0.5), c: '#ffc890', i: 0.6, r: 6 }];
  if (id === 'inside' || id === 'lights' || id === 'class') { const b = boatAt(f), lit = id === 'inside' ? 0 : id === 'lights' ? smooth(ramp(f, 1003, 1012)) : 1; if (lit > 0) L.points = [0, 1, 2].map((i) => ({ p: toW(b, [0, 3.3, -4.25 + i * 3.6]), c: '#fff0c8', i: 1.8 * lit, r: 7 })); }
  if (id === 'empty') L.points = [{ p: Kc(-4, 2.2, 0), c: '#c8d8e8', i: 0.8, r: 9 }];
  return L; };
// ---------- cameras ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const SEQS = [
  { ids: ['hook'], k: [KS(0, Kb(-28.3, 1.5, -3.3), Kb(-30, 1.45, -6.6), 40), KS(82, Kb(-27.9, 1.55, -3.1), Kb(-30, 1.5, -6.6), 37),
    KS(118, Kb(-24.8, 2.2, -7.2), Kb(-30.4, 1.35, -6.1), 52, { ease: 'easeOut', path: [Kb(-26.0, 1.9, -4.6)] }), KS(135, Kb(-24.2, 2.4, -7.5), Kb(-30.6, 1.4, -5.8), 52)] },
  { ids: ['flood'], k: [KS(136, Kb(7, 1.3, -19.6), Kb(0, 1.0, -27), 50), KS(218, Kb(6, 1.6, -20.4), Kb(0, 1.0, -27), 46), KS(299, Kb(46, 70, 60), Kb(-20, 0, -30), 52, { path: [Kb(16, 20, -12)] })] },
  { ids: ['empty'], k: [KS(300, Kc(0.2, 1.7, 4.0), Kc(0, 1.3, -4), 56), KS(346, Kc(0.1, 1.6, 2.4), Kc(0, 1.3, -4), 52)] },
  { ids: ['office', 'idea'], k: [KS(347, Ko(-1.0, 2.05, -1.7), Ko(-1.8, 2.0, -3.0), 44), KS(408, Ko(0.7, 1.55, 0.9), Ko(-0.1, 1.15, -1.6), 52, { path: [Ko(-0.4, 1.9, -0.4)] }),
    KS(500, Ko(0.5, 1.5, 0.6), Ko(-0.1, 1.2, -1.6), 48), KS(540, Ko(-0.45, 1.2, -0.95), Ko(-0.85, 0.95, -1.65), 44), KS(590, Ko(-0.4, 1.25, -0.9), Ko(-0.85, 1.0, -1.65), 42),
    KS(632, Ko(0.4, 1.55, 0.4), Ko(0.2, 1.4, -2.3), 46), KS(662, Ko(0.35, 1.6, -0.3), Ko(0.2, 1.5, -2.3), 42), KS(700, Ko(-0.1, 2.05, -0.55), Ko(-0.1, 0.8, -1.35), 50), KS(788, Ko(-0.1, 1.85, -0.75), Ko(-0.1, 0.8, -1.35), 46)] },
  { ids: ['launch'], k: [KS(789, Kb(-19.5, 2.0, -11.5), Kb(-27, 1.5, -3.5), 52), KS(836, Kb(-20, 2.2, -11), Kb(-27, 1.5, -3), 48), KS(901, Kb(8, 9, 14), Kb(6, 1.5, -2.4), 50, { path: [Kb(-12, 7, 11)] })] },
  { ids: ['inside'], local: true, k: [KS(902, [0, 3.0, -14], [0, 1.6, 0], 52), KS(966, [0, 1.8, -3.2], [0, 1.4, 6], 56)] },
  { ids: ['roof'], local: true, k: [KS(967, [15, 12, -15], [0, 3.0, 0], 46), KS(999, [12, 13, 9], [0, 3.2, -1], 46)] },
  { ids: ['lights'], local: true, k: [KS(1000, [0.4, 1.7, -4.6], [-0.1, 1.5, 3.5], 56), KS(1040, [0.3, 1.65, -3.8], [-0.1, 1.45, 3.5], 52)] },
  { ids: ['pick'], k: [KS(1041, Kb(-22.5, 2.1, -10.2), Kb(-30.5, 1.2, -4.0), 48), KS(1105, Kb(-23.5, 2.0, -9.6), Kb(-30.5, 1.2, -4.0), 44)] },
  { ids: ['class'], local: true, k: [KS(1106, [-0.3, 1.95, -3.8], [0.1, 1.3, 5], 54), KS(1165, [-0.2, 1.85, -2.6], [0.1, 1.3, 5], 50)] },
  { ids: ['today'], k: [KS(1166, Kb(10, 60, 20), Kb(-2, 0, 86), 50), KS(1236, Kb(-30, 10, 58), Kb(-14, 2, 76), 48, { path: [Kb(-20, 30, 40)] }), KS(1286, Kb(-2, 8, 56), Kb(12, 2, 70), 48), KS(1310, Kb(8, 9, 54), Kb(12, 2, 70), 48),
    KS(1339, Kb(10, 120, 50), Kb(10, 300, -40), 60, { ease: 'easeIn' })] },
  { ids: ['globe'], k: [KS(1340, Gg(90.4, 23.7, 12.5), Gg(90.4, 23.7, 0), 60), KS(1392, Gg(82, 16, 25), GC, 46, { ease: 'easeOut' }), KS(1450, Gg(62, 6, 30), GC, 46), KS(1497, Gg(56, 2, 31.5), GC, 46)] },
];
const FLASH = [[136, 6, 0.4], [160, 5, 0.7], [238, 5, 0.6], [300, 6, 0.5], [347, 7, 0.7], [789, 7, 0.7], [967, 5, 0.4], [1000, 5, 0.4], [1041, 6, 0.5], [1106, 5, 0.4], [1166, 7, 0.6], [1340, 8, 0.9]];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));
const camRaw = (f) => { const S = shotAt(f), D = seqOf(S.id); const c = camFromKeys(D.k, f, { creep: 0.0004, kicks: [{ f: 160, a: 0.25 }, { f: 1003, a: 0.15 }] });
  if (D.local) { const b = boatAt(f); c.pos = toW(b, c.pos); c.look = toW(b, c.look); }
  if (S.id === 'launch' && f > 836) { const k = smooth(ramp(f, 836, 856)), bl = toW(boatAt(f), [0, 1.6, 2]); c.look = c.look.map((v, i) => v + (bl[i] - v) * k); }
  const d = D.local ? 0.004 : S.id === 'globe' ? 0.01 : S.id === 'office' || S.id === 'idea' || S.id === 'empty' ? 0.003 : 0.012; c.pos = [c.pos[0] + d * Math.sin(f * 0.07), c.pos[1] + d * 0.6 * Math.sin(f * 0.053 + 1), c.pos[2] + d * Math.cos(f * 0.061)]; return c; };
export const camAt = (f) => { const S = shotAt(f), c = camRaw(f);
  c.flash = 0; for (const [a, n, k] of FLASH) if (f >= a && f < a + n) c.flash = Math.max(c.flash, k * (1 - (f - a) / n)); c.zb = 0; c.iris = 0;
  c.mb = [0, 0]; if (f > 0 && seqOf(shotAt(f - 1).id) === seqOf(S.id) && !seqOf(S.id).local) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my); if (l > 0.007) { const s = Math.min(l, 0.022) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 60) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 50)); return c; };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look);
  if (S.id === 'hook' && f < 100) { k = 4; focus = 3.8; } if (S.id === 'office' || S.id === 'idea') { k = 3; focus = Math.min(focus, 2.6); } if (S.id === 'empty') { k = 2; focus = 5; }
  if (S.id === 'inside' || S.id === 'lights' || S.id === 'class') { k = 3; focus = 4.5; } if (S.id === 'pick' || (S.id === 'launch' && f < 836)) k = 3; return { focus, cinf: k, near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }, t = f / 30; W.water = id === 'hook' || id === 'pick' ? 0.7 : 0.55; W.boat = boatAt(f); W.lit = 1; W.scr = 1;
  if (id === 'flood') W.water = lerp(0.05, 0.72, smooth(ramp(f, 186, 218)));
  if (id === 'flood' || id === 'empty' || id === 'office' || id === 'idea') { W.dust = 1; W.fall = 4; W.mote = 0.005; W.moteBox = 14; W.moteCol = '#d8e6f0'; W.wind = [0.6, -1.5, 0.2]; if (id !== 'flood') { W.dust = 0.25; W.moteCol = '#fff0d8'; W.fall = 0.02; W.wind = [0.1, 0.02, 0.05]; W.moteBox = 5; } }
  else if (id === 'hook') { W.dust = 0.5; W.fall = 2.5; W.mote = 0.004; W.moteBox = 12; W.moteCol = '#dfe8ee'; W.wind = [0.3, -1.2, 0.1]; }
  else { W.dust = 0.12; W.mote = 0.006; W.moteBox = 14; W.moteCol = '#fff8e0'; W.fall = 0.02; W.wind = [0.3, 0.02, 0.1]; }
  if (id === 'office' || id === 'idea') W.coins = id === 'idea' ? 1 : lerp(0.08, 1, smooth(ramp(f, 512, 560)));
  if (id === 'launch') W.flags = 1;
  if (id === 'inside' || id === 'roof') { W.lit = 0; W.scr = 0; } if (id === 'lights') { W.lit = smooth(ramp(f, 1003, 1012)); W.scr = smooth(ramp(f, 1015, 1022)); }
  if (id === 'pick') W.plank = [6000 - 30.4, 0.74, -4.0, 0, 0.05];
  if (id === 'today') { W.fleet = 1; W.canoes = [[-60 + t * 1.5, 50, Math.PI / 2], [40 - t * 1.2, 120, -Math.PI / 2], [-10 + t * 0.8, 96, Math.PI / 2]]; }
  if (id === 'launch' || id === 'pick' || id === 'hook') W.canoes = [[-70 + t * 1.3, 14, Math.PI / 2], [30 - t, 22, -Math.PI / 2], null];
  if (id === 'class' || id === 'inside') { const b = boatAt(f); W.canoes = [[b[0] + 22 - (f - 902) * 0.06, 6.5, -Math.PI / 2], null, null]; }
  if (id === 'globe') { W.arcs = CTRY.map(([, , , s]) => ramp(f, s - 8, s + 20)); W.dust = 0; }
  return W; };
// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.62 : 0.82) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);
const hop = (f, ph = 0, h = 0.18) => q(Math.abs(Math.sin(f * 0.22 + ph)) * h, 2);
const KIDS = ['bdGirl', 'bdBoy', 'bdGirl2', 'bdBoy2'];
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (dist([a.x, a.y, a.z], C.pos) < 150) out.push(a); }; const b = boatAt(f);
  if (id === 'hook') { const hap = f > 92; add(person(T, f, 'bdGirl', 8001, Kb(-30, 0.8 + (hap ? hop(f, 0, 0.12) : 0), -6.6), { R: hap ? 'wave' : 'carry', L: hap ? 'carry' : 'hang', prop: 'book', wv: q(f * 0.35, 1), expr: hap ? 'laugh' : f > 84 ? 'shock' : 'nervous', facing: f > 84 ? -0.5 : 0.2, look: f > 84 ? -0.8 : -0.3, kid: 1 }));
    add(person(T, f, 'bdMom', 8002, Kb(-28.0, 0.8, -8.0), { R: f > 100 ? 'point' : 'hang', expr: f > 100 ? 'grin' : 'neutral', facing: -0.3 })); add(person(T, f, 'bdBoy2', 8003, Kb(-32.2, 0.8, -7.1), { ...(f > 100 ? { prop: 'bdflag', wv: q(f * 0.3, 1) } : {}), R: f > 100 ? 'carry' : 'hang', expr: f > 100 ? 'laugh' : 'nervous', facing: -0.4, kid: 1 }));
    if (f > 60) add(person(T, f, 'bdTeach', 8004, toW(b, [0.4, 0.62, 5.2]), { R: 'wave', wv: q(f * 0.3, 1), expr: 'smile', facing: 0.5 }, { s: 0.72 })); }
  if (id === 'flood' && f < 260) { const k = smooth(ramp(f, 190, 240)); [['bdMan', 4.0, -28.0, 1], ['bdMom', -2.5, -26.5, -1], ['bdBoy', -1.0, -27.4, -1]].forEach(([w, x0, z0, dir], i) => { const x = x0 + dir * (f - 136) * 0.03 + (k > 0 ? dir * k * 6 : 0); add(person(T, f, w, 8100 + i, Kb(x, 0.47, z0), { step: stepAt(f, k > 0 ? 0.14 : 0.08, i * 0.3), R: i === 0 ? 'carry' : 'cheek', prop: i === 0 ? 'bag' : undefined, expr: k > 0 ? 'shock' : 'nervous', facing: dir * 0.6, kid: w === 'bdBoy' ? 1 : 0 })); }); }
  if (id === 'empty') add(person(T, f, 'bdTeach', 8200, Kc(1.3, 0.0, -2.6), { R: f > 318 ? 'temple' : 'hang', expr: 'nervous', facing: -0.2, look: -0.3 }));
  if (id === 'office' || id === 'idea') { const hold = f > 566 && f < 630, idea = id === 'idea' && f < 700; add(person(T, f, 'bdArch', 8300, Ko(0.25, 0, -2.35), { R: idea ? 'up' : hold ? 'up' : f > 430 ? 'point' : 'hang', prop: hold ? 'book' : undefined, L: idea ? 'cheek' : 'hang', expr: idea ? 'grin' : hold ? 'grin' : f > 430 ? 'smile' : 'neutral', facing: 0.1, look: f > 430 && f < 500 ? -0.4 : 0 })); }
  if (id === 'launch') { const r = [[-25.5, -6.0], [-24.0, -6.6], [-22.4, -5.8], [-21.0, -6.8], [-26.8, -7.0], [-19.6, -6.0], [-23.2, -7.8], [-20.6, -8.0], [-25.0, -8.4], [-18.2, -7.2], [-27.6, -5.6], [-17.0, -8.4]];
    const W_ = ['bdMan', 'bdMom', 'bdGirl', 'bdBoy', 'bdGirl2', 'bdBoy2', 'bdTeach', 'bdMan', 'bdMom', 'bdGirl', 'bdBoy2', 'bdArch'];
    r.forEach(([x, z], i) => { const kid = ['bdGirl', 'bdBoy', 'bdGirl2', 'bdBoy2'].includes(W_[i]); const fl = i % 2 === 0; add(person(T, f, W_[i], 8400 + i, Kb(x, 0.8 + (f > 830 ? hop(f, i, kid ? 0.18 : 0.1) : 0), z), { ...(fl ? { prop: 'bdflag' } : {}), R: fl ? 'carry' : f > 830 ? (i % 3 ? 'up' : 'wave') : i % 4 === 0 ? 'wave' : 'hang', L: f > 830 && i % 2 ? 'up' : 'hang', wv: q(f * 0.32 + i, 1), expr: f > 830 ? 'laugh' : 'grin', facing: -0.3 + (i % 3) * 0.2, kid: kid ? 1 : 0 })); });
    add(person(T, f, 'bdTeach', 8420, toW(b, [0.5, 0.62, 5.0]), { R: 'wave', wv: q(f * 0.3, 1), expr: 'laugh', facing: 0.3 }, { s: 0.72 })); }
  if (id === 'class' || (id === 'lights' && f > 1040)) { [[-0.9, -0.6], [0.9, -0.6], [-0.9, -1.95], [0.9, -1.95], [-0.9, -3.3], [0.9, -3.3], [-0.9, 0.75], [0.9, 0.75]].forEach(([lx, lz], i) => { const up = f > 1128 && i % 3 === 0; add(person(T, f, KIDS[i % 4], 8500 + i, toW(b, [lx, 0.62 + (up ? hop(f, i, 0.06) : 0), lz + 4.75 - 1.35]), { expr: up ? 'laugh' : ['smile', 'grin', 'laugh', 'smile'][i % 4], R: up ? 'up' : 'hang', facing: 0, look: -0.2, kid: 1 }, { s: 0.55 })); });
    add(person(T, f, 'bdTeach', 8520, toW(b, [1.2, 0.62, 5.2]), { R: f > 1130 ? 'point' : 'up', expr: 'smile', facing: -0.4 }, { s: 0.72 })); }
  if (id === 'pick') { KIDS.forEach((w, i) => { const k = clamp((f - 1046 - i * 11) / 34); const x0 = [-37, -34.5, -25, -23.5][i], z0 = [-7.5, -8.4, -7.8, -8.6][i]; let x, y, z; if (k < 0.7) { const u = k / 0.7; x = lerp(x0, -30.4 + (i - 1.5) * 0.25, u); z = lerp(z0, -4.6, u); y = 0.8; } else { const u = (k - 0.7) / 0.3; x = -30.4 + (i - 1.5) * 0.25 + u * (i - 1.5) * 0.6; z = lerp(-4.6, -3.0, u); y = 0.8 - 0.18 * u + 0.35 * Math.sin(u * Math.PI); }
      add(person(T, f, w, 8600 + i, Kb(x, y, z), { step: k > 0 && k < 1 ? stepAt(f, 0.14, i * 0.3) : 0, prop: 'bag', kc: ['#2a6ab8', '#e2363b', '#f2c230', '#7fd04a'][i], R: k >= 1 ? 'up' : 'hang', expr: 'laugh', facing: 0.3, kid: 1 })); });
    add(person(T, f, 'bdMom', 8610, Kb(-28.6, 0.8, -7.6), { R: 'carry', prop: 'bdflag', wv: q(f * 0.3, 1), expr: 'smile', facing: 0.2 })); add(person(T, f, 'bdTeach', 8611, toW(b, [0.9, 0.62, 2.0]), { R: 'wave', wv: q(f * 0.32, 1), expr: 'grin', facing: 0.3 }, { s: 0.72 })); }
  if (id === 'today' && f < 1320) { const fb = (i) => { const x = -40 + (i % 4) * 26 + (i > 3 ? 13 : 0), z = 70 + (i > 3 ? 34 : 0) + (i % 2) * 6, y = Math.PI / 2 + 0.1 * (i % 3); return [x, z, y]; };
    [[1, 'bdGirl', 0.5, -6.2, 'book'], [1, 'bdBoy2', -0.6, -7.0, 'book'], [2, 'bdTeach', 0.4, -6.4, null], [2, 'bdMom', -0.5, -7.2, null], [0, 'bdBoy', 0.4, -6.6, 'bdflag'], [0, 'bdGirl2', -0.4, -7.2, 'bag']].forEach(([bi, w, lx, lz, pr], i) => { add(person(T, f, w, 8700 + i, toW(fb(bi), [lx, 0.62, lz]), { R: pr === 'book' || pr === 'bdflag' ? 'carry' : 'wave', prop: pr || undefined, wv: q(f * 0.3 + i, 1), expr: 'grin', facing: 0.2, kid: w !== 'bdTeach' && w !== 'bdMom' ? 1 : 0 }, { s: 0.7 })); }); }
  if (id === 'launch' || id === 'pick' || id === 'hook' || id === 'today' || id === 'class' || id === 'inside') { const W = worldAt(f); (W.canoes || []).forEach((v, i) => { if (v) add(person(T, f, 'bdMan', 8800 + i, toW(v, [0, 0.36 + (W.water - 0.55), -1.6]), { R: 'carry', prop: 'oar', expr: 'smile', facing: 0.3 }, { s: 0.62 })); }); }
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
  big('sb', 'SCHOOL BY BOAT', -1, 132, 0.66, 0.72, '#ffd84a', 'BANGLADESH', { inF: 1 });
  if (id === 'hook') UI('toot', (p) => T.fxSay(p, 'TOOT TOOT!', '#ffffff'), 86, 116, { kind: 'say', at: toW(boatAt(f), [0, 2.4, 8.5]), s: 0.3 });
  label('mon', 'EVERY MONSOON', 140, 182, 0, 0.66, 0.6, '#8adcff', '#241726', '');
  if (id === 'flood') wlabel('rs', 'ROADS SWALLOWED', 188, 220, Kb(1.6, 3.4, -26.2), '#ffd84a', '#241726', '', { s: 0.5 });
  label('isl', 'VILLAGES BECOME ISLANDS', 224, 296, 0, 0.68, 0.56, '#ffffff', '#241726', '');
  stamp('ns', 'NO SCHOOL', 304, 344, 0, -0.45, '#e2363b');
  big('98', '1998', 352, 410, 0.66, 0.8, '#ffffff', '');
  label('arch', 'A YOUNG ARCHITECT', 414, 498, 0, 0.7, 0.58, '#ffd84a', '#241726', 'STARTS A SMALL CHARITY');
  { const n = Math.round(lerp(0, 500, M.easeOut(ramp(f, 514, 556)))); UI('d5' + n, (p) => T.fxDays(p, '$' + n, 'TO START', '#7fd04a', 'SAVINGS + SCHOLARSHIP MONEY'), 506, 628, { kind: 'counter', sy: 0.5, s: 0.5 }); }
  if (id === 'idea') UI('bulb' + q(ramp(f, 636, 664), 1), (p) => T.fxBulb(p, ramp(f, 636, 664)), 634, 668, { kind: 'counter', at: Ko(0.25, 2.1, -2.35), dy: 0.0, s: 0.26, outF: 6 });
  big('hi', 'HIS IDEA?', 636, 664, -0.6, 0.66, '#ffd84a', '');
  UI('idea' + q(ramp(f, 672, 760), 2), (p) => T.fxIdeaBD(p, ramp(f, 672, 760)), 668, 786, { kind: 'map', sy: 0.12, s: 0.95 });
  label('id2', 'THE SCHOOL REACHES THEM', 728, 786, 0, 0.72, 0.52, '#ffd84a', '#241726', '');
  big('02', '2002', 792, 838, 0.66, 0.8, '#ffffff', 'THE FIRST FLOATING SCHOOL');
  label('sail', 'IT SETS SAIL!', 842, 898, 0, 0.68, 0.6, '#8adcff', '#241726', '');
  if (id === 'inside') { const b = boatAt(f); wlabel('bn', 'BENCHES', 926, 962, toW(b, [-0.9, 1.4, 2.0]), '#ffd84a', '#241726', '', { s: 0.42 }); wlabel('bb', 'BLACKBOARD', 940, 966, toW(b, [0, 2.7, 6.1]), '#ffffff', '#241726', '', { s: 0.42 }); }
  if (id === 'roof') wlabel('spn', 'SOLAR PANELS', 968, 998, toW(boatAt(f), [0, 5.2, -1.0]), '#7fd04a', '#241726', 'POWER FROM THE SUN', { s: 0.46 });
  if (id === 'lights') { const b = boatAt(f); wlabel('lt', 'LIGHTS', 1003, 1038, toW(b, [0, 3.7, 3.0]), '#fff0a0', '#241726', '', { s: 0.42 }); wlabel('pc', 'COMPUTERS', 1015, 1038, toW(b, [-0.9, 1.75, 2.3]), '#7ee0ff', '#241726', '', { s: 0.42 }); }
  label('pk', 'PICKUP AT THE RIVERBANK', 1048, 1102, 0, 0.68, 0.54, '#ffd84a', '#241726', '');
  label('cl', 'CLASS BEGINS', 1110, 1162, 0, 0.7, 0.6, '#ffffff', '#241726', 'ON THE WATER');
  big('td', 'TODAY', 1170, 1192, 0.66, 0.7, '#ffd84a', '');
  { const n = Math.round(lerp(0, 100, M.easeOut(ramp(f, 1194, 1230)))); UI('fl' + n, (p) => T.fxDays(p, n + (n >= 100 ? '+' : ''), 'BOATS', '#ffd84a', ''), 1192, 1252, { kind: 'counter', sy: 0.5, s: 0.5 }); }
  if (id === 'today') { const fbp = (i, y) => { const x = -40 + (i % 4) * 26 + (i > 3 ? 13 : 0), z = 70 + (i > 3 ? 34 : 0) + (i % 2) * 6; return Kb(x, y, z); };
    wlabel('w1', 'SCHOOLS', 1252, 1312, fbp(0, 5.2), '#ffd84a', '#241726', '', { s: 0.44 }); wlabel('w2', 'LIBRARIES', 1260, 1312, fbp(1, 5.2), '#8adcff', '#241726', '', { s: 0.44 }); wlabel('w3', 'CLINICS', 1288, 1312, fbp(2, 5.2), '#ffffff', '#e2363b', '', { s: 0.44 }); }
  big('tw', 'AND THE TWIST?', 1314, 1342, 0.2, 0.72, '#ffd84a', '', { outF: 4 });
  if (id === 'globe') { wlabel('bdg', 'BANGLADESH', 1342, 1500, Gg(90.4, 23.7, 10.9), '#7fd04a', '#241726', '', { s: 0.34, outF: 2 });
    CTRY.forEach(([n, lo, la, s0], i) => wlabel('c' + i, n, s0 + 8, 1500, Gg(lo, la, 10.9), '#ffffff', '#241726', '', { s: 0.34, outF: 2 }));
    label('gl', 'THE IDEA WENT GLOBAL', 1474, 1500, 0, 0.76, 0.54, '#ffd84a', '#241726', '', { outF: 2 }); }
  return out; };
