// "65 Days Without a Sunrise" -- Utqiagvik, timed to voice.mp3 (56.69 s, 1701 frames @ 30 fps).
import { M, camFromKeys, idle, blinkAt, walk, q, ramp, clamp, lerp, spline } from './motion.js';
export const FPS = 30, TOTAL = 1701;
const smooth = M.smooth;
const Kw = (x, y, z) => [6000 + x, y, z], Ku = (x, y, z) => [18000 + x, y, z];
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const SHOTS = [
  { id: 'hook', a: 0, b: 195, light: 'sunset', sets: ['win'] },
  { id: 'town', a: 196, b: 480, light: 'polar', sets: ['win'] },
  { id: 'dip', a: 481, b: 760, light: 'polar', sets: ['win'] },
  { id: 'kids', a: 761, b: 838, light: 'polar', sets: ['win'] },
  { id: 'lunch', a: 839, b: 912, light: 'polar', sets: ['win'] },
  { id: 'glow', a: 913, b: 1192, light: 'twi', sets: ['win'] },
  { id: 'aur', a: 1193, b: 1292, light: 'aur', sets: ['win'] },
  { id: 'rise', a: 1293, b: 1420, light: 'rise', sets: ['win'] },
  { id: 'twist', a: 1421, b: 1508, light: 'polar', sets: ['win'] },
  { id: 'summer', a: 1509, b: 1700, light: 'summer', sets: ['sum'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- lights ----------
export const LIGHTS = {
  sunset: { az: -90, el: 0.6, sky: '#9a88b8', ground: '#e0d4e8', hemi: 0.85, sun: '#ffa070', sunI: 1.5, fog: '#d8a8a8', fogNear: 200, fogFar: 2600, skyTop: '#26306e', skyHor: '#ffa070', sunDisc: '#ffd0a0', sunSize: 0.007, stars: 0.25,
    sat: 1.1, gain: '#fff2ee', lift: '#06040c', vig: 0.32, shadowExt: 60, bloom: 0.8, bloomT: 0.7, rim: 0.9, rimCol: '#ffb080', ao: 0.4, expo: 1.08, cloudTint: '#c88aa0' },
  polar: { az: 40, el: 32, sky: '#3a4a8a', ground: '#8a9ac8', hemi: 0.55, sun: '#9ab8ff', sunI: 0.55, fog: '#121c3e', fogNear: 160, fogFar: 1500, skyTop: '#040818', skyHor: '#1c2c5e', sunDisc: '#eef4ff', sunSize: 0.0018, stars: 1.0, moon: true,
    sat: 1.02, gain: '#eef2ff', lift: '#02030a', vig: 0.36, shadowExt: 60, bloom: 0.9, bloomT: 0.62, rim: 0.7, rimCol: '#9ab8ff', ao: 0.35, expo: 1.22, cloudsOn: false },
  twi: { az: -90, el: -3, sky: '#6a7ab8', ground: '#b8c0e0', hemi: 0.8, sun: '#ff9a70', sunI: 0.0, fog: '#5a5a8a', fogNear: 200, fogFar: 2200, skyTop: '#101a4e', skyHor: '#e07a6a', sunDisc: '#ff8a50', sunSize: 0.0001, stars: 0.5,
    sat: 1.12, gain: '#f4f0ff', lift: '#04040c', vig: 0.32, shadowExt: 60, bloom: 0.8, bloomT: 0.66, rim: 0.8, rimCol: '#ff9a70', ao: 0.35, expo: 1.15, cloudsOn: false, shadows: false },
  rise: { az: -90, el: 0.4, sky: '#9a98c8', ground: '#e0d8ec', hemi: 0.85, sun: '#ffb080', sunI: 1.6, fog: '#d8b0b0', fogNear: 200, fogFar: 2600, skyTop: '#2a3a80', skyHor: '#ffb080', sunDisc: '#ffe0a8', sunSize: 0.007, stars: 0.15,
    sat: 1.12, gain: '#fff4ee', lift: '#05040a', vig: 0.3, shadowExt: 60, bloom: 0.9, bloomT: 0.68, rim: 1.0, rimCol: '#ffb880', ao: 0.4, expo: 1.08, cloudTint: '#e0a0a8' },
  summer: { az: 90, el: 7, sky: '#c8d8f0', ground: '#7a8a50', hemi: 0.95, sun: '#ffd8a8', sunI: 2.6, fog: '#e8dcd0', fogNear: 300, fogFar: 3000, skyTop: '#3a6ac8', skyHor: '#ffdcb8', sunDisc: '#fff4d8', sunSize: 0.004,
    sat: 1.16, gain: '#fffaf2', vig: 0.26, shadowExt: 50, bloom: 0.55, bloomT: 0.84, rim: 0.9, rimCol: '#ffd8a8', ao: 0.42, expo: 1.04, cloudTint: '#ffe0c8' },
};
LIGHTS.aur = { ...LIGHTS.polar, aurora: 1, stars: 1.1, rimCol: '#7affb0', expo: 1.25 };
const hx = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixL = (A, B, k) => { const o = {}; for (const key of new Set([...Object.keys(A), ...Object.keys(B)])) { const a = A[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') o[key] = a + (b - a) * k;
  else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#') { const x = hx(a), y = hx(b); o[key] = '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); } else o[key] = k < 0.5 ? (a ?? b) : (b ?? a); } return o; };
const LAMPS = []; for (const z of [-60, -20, 20, 52]) for (let x = -180; x <= 180; x += 26) LAMPS.push([x, 7.0, z + 4.2]);

export const lightFor = (S, f) => { const C = camAt(f), id = S.id; let L;
  if (id === 'hook') { L = { ...LIGHTS.sunset }; L.el = lerp(1.0, -1.4, smooth(ramp(f, 10, 150))); L.sunI = Math.max(0, 1.5 * clamp(L.el + 0.6)); L.shadows = L.el > 0; }
  else if (id === 'town' && f < 300) L = mixL(LIGHTS.sunset, LIGHTS.polar, smooth(ramp(f, 196, 290)));
  else if (id === 'glow') L = mixL(LIGHTS.polar, LIGHTS.twi, smooth(ramp(f, 925, 1010)) * (1 - 0.6 * smooth(ramp(f, 1110, 1190))));
  else if (id === 'rise') { L = { ...LIGHTS.rise }; L.el = lerp(-1.2, 0.8, smooth(ramp(f, 1330, 1400))); L.sunI = 1.6 * clamp(L.el + 0.6); L.shadows = L.el > 0; }
  else L = { ...LIGHTS[S.light] };
  if (L.el < 0.3 && L.sunI === undefined) L.sunI = 0; L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, 20, 120);
  if (S.sets[0] === 'win' && id !== 'rise' && !(id === 'hook' && f < 120)) { const lx = C.pos[0] - 6000, lz = C.pos[2]; L.points = LAMPS.map((p) => [p, Math.hypot(p[0] - lx, p[2] - lz)]).sort((a, b) => a[1] - b[1]).slice(0, 5).map(([p]) => ({ p: Kw(...p), c: '#ffc878', i: 2.4 * (id === 'hook' ? smooth(ramp(f, 120, 160)) : 1), r: 26 })); }
  return L; };
// ---------- cameras ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const SEQS = [
  { ids: ['hook', 'town', 'dip'], k: [KS(0, Kw(30.6, 1.35, -94.8), Kw(30.0, 1.6, -110), 44), KS(60, Kw(34.0, 1.8, -93.6), Kw(30, 2.2, -112), 46), KS(140, Kw(31.5, 4.0, -90.5), Kw(27, 3.5, -600), 44),
    KS(195, Kw(31, 8, -86), Kw(27, 3, -600), 46), KS(238, Kw(35, 14, -99), Kw(12, 0, -12), 50), KS(290, Kw(42, 26, -112), Kw(10, 0, 0), 50, { path: [Kw(36, 14, -98)] }), KS(390, Kw(122, 2.8, -22.6), Kw(40, 1.8, -20), 52, { path: [Kw(104, 30, -62)] }),
    KS(480, Kw(22, 2.6, -22.6), Kw(-40, 1.8, -20), 52), KS(570, Kw(10, 15, -62), Kw(10, 6, -600), 50, { path: [Kw(12, 16, -40)] }), KS(700, Kw(12, 2.0, -101.5), Kw(11, 2.6, -130), 46), KS(760, Kw(12.5, 1.8, -102.5), Kw(11, 4, -130), 46)] },
  { ids: ['kids'], k: [KS(761, Kw(-58, 1.6, -24.6), Kw(-52, 1.2, -19.5), 48), KS(838, Kw(-53.5, 1.7, -24.6), Kw(-47.5, 1.2, -19.5), 46)] },
  { ids: ['lunch', 'glow'], k: [KS(839, Kw(-24.5, 2.2, -35), Kw(-38, 1.6, -47), 46), KS(912, Kw(-25.5, 2.0, -36.5), Kw(-38, 1.6, -47), 44),
    KS(1010, Kw(-30, 26, -36), Kw(-30, 8, -400), 50, { path: [Kw(-27, 9, -38)] }), KS(1192, Kw(-42, 32, -28), Kw(-30, 9, -400), 48)] },
  { ids: ['aur'], k: [KS(1193, Kw(19, 1.7, 51), Kw(34, 2.0, 58), 50), KS(1240, Kw(19.5, 1.6, 50.5), Kw(34, 4, 60), 52), KS(1292, Kw(18.5, 1.4, 50), Kw(36, 60, 200), 60)] },
  { ids: ['rise'], k: [KS(1293, Kw(31, 2.2, -90), Kw(29, 2.0, -98), 50), KS(1350, Kw(32, 2.4, -90.6), Kw(27, 3.5, -600), 46), KS(1420, Kw(31.2, 1.7, -93.2), Kw(29.5, 1.9, -99), 46)] },
  { ids: ['twist'], k: [KS(1421, Kw(20.4, 2.4, -91), Kw(20, 2.4, -130), 48), KS(1488, Kw(20.4, 2.2, -92.2), Kw(20, 2.6, -130), 44), KS(1508, Kw(20.4, 4, -90), Kw(20, 4, -300), 50, { roll: 180 })] },
  { ids: ['summer'], k: [KS(1509, Ku(10, 30, -60), Ku(-30, 0, -40), 50, { roll: -180 }), KS(1535, Ku(-8, 18, -56), Ku(-36, 1, -46), 50, { ease: 'easeOut' }), KS(1620, Ku(-26, 2.6, -32), Ku(-36, 1.8, -46), 46, { path: [Ku(-20, 10, -50)] }), KS(1700, Ku(-25, 2.4, -33.5), Ku(-36, 2.4, -47), 44)] },
];
const FLASH = [[761, 6, 0.6], [839, 6, 0.5], [1193, 7, 0.6], [1293, 7, 0.7], [1509, 8, 1.0]];
const seqOf = (id) => SEQS.find((s) => s.ids.includes(id));

const camRaw = (f) => { const S = shotAt(f), D = seqOf(S.id); const c = camFromKeys(D.k, f, { creep: 0.0005 }); const d = 0.02;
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
  if (S.id === 'hook' && f < 120) { k = 3; focus = 3.8; } if (S.id === 'kids' || S.id === 'lunch') k = 3; if (S.id === 'aur' && f < 1250) k = 3; if (S.id === 'rise' && (f < 1320 || f > 1395)) k = 3; return { focus, cinf: k, near: 1 }; };
// ---------- world state ----------
export const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets };
  W.dust = 0.35; W.mote = 0.007; W.moteBox = 16; W.moteCol = '#ffffff'; W.fall = 0.04; W.wind = [0.4, 0.02, 0.1];
  if (id === 'summer') { W.dust = 0.1; W.moteCol = '#fff8d0'; W.fall = 0; }
  return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.82, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const { kid, ...oo } = o; const o2 = { seed, facing: 0, ...life(f, seed), ...oo }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? (kid ? 0.62 : 0.82) }; };
const stepAt = (f, k = 0.07, ph = 0) => q((f * k + ph) % 1, 2);

const hop = (f, ph = 0, h = 0.18) => q(Math.abs(Math.sin(f * 0.22 + ph)) * h, 2);
const KIDW = ['uKid1', 'uKid2', 'uKid3', 'uKid4'], ADW = ['uAdult', 'uAdult2'];
export const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a) => { if (dist([a.x, a.y, a.z], C.pos) < 150) out.push(a); };
  const crowd = (mode) => [['uKid1', 30.2, -98.4], ['uAdult', 28.4, -97.8], ['uAdult2', 32.4, -98.0], ['uKid3', 33.6, -99.2], ['uKid2', 26.8, -99.0], ['uKid4', 35.2, -98.3], ['uAdult', 25.0, -97.6], ['uAdult2', 37.0, -97.4], ['uKid1', 23.6, -98.6], ['uKid3', 38.6, -98.8], ['uAdult', 29.6, -96.4], ['uKid2', 34.4, -96.6]].forEach(([who, x, z], i) => {
    const kid = who.includes('Kid') ? 1 : 0, cheer = mode === 'cheer', bye = mode === 'bye';
    add(person(T, f, who, 5000 + i, Kw(x, 0.06 + (cheer ? hop(f, i, kid ? 0.2 : 0.12) : 0), z), { R: cheer ? 'up' : bye ? (i % 3 === 0 ? 'wave' : i % 3 === 1 ? 'point' : 'hang') : mode === 'shock' ? 'cheek' : 'hang', L: cheer && i % 2 ? 'up' : 'hang', wv: q(f * 0.3 + i, 1), expr: cheer ? 'laugh' : mode === 'shock' ? 'shock' : bye ? 'smile' : 'neutral', facing: 0.2 - (i % 3) * 0.2, look: 0.4, kid })); });
  if (id === 'hook') crowd(f > 136 ? 'shock' : 'bye');
  if (id === 'rise') crowd(f > 1352 ? 'cheer' : 'wait');
  if (id === 'town' && f > 330) for (let i = 0; i < 18; i++) { const dir = i % 2 ? 1 : -1, x0 = -40 + ((i * 37) % 170), x = x0 + dir * (f - 330) * 0.045, z = -20 + (i % 4 - 1.5) * 1.3, w = i % 3 === 0 ? KIDW[i % 4] : ADW[i % 2];
    add(person(T, f, w, 5500 + i, Kw(x, 0.06, z), { step: stepAt(f, 0.08, i * 0.3), R: i % 4 === 1 ? 'carry' : i % 5 === 2 ? 'wave' : 'hang', prop: i % 4 === 1 ? 'lantern' : i % 3 === 0 ? 'bag' : undefined, wv: q(f * 0.3 + i, 1), kc: ['#2a6ab8', '#e2363b', '#f2c230', '#7fd04a'][i % 4], expr: ['smile', 'grin', 'neutral', 'laugh'][i % 4], facing: dir * 0.6, kid: w.includes('Kid') ? 1 : 0 })); }
  if (id === 'dip' && f > 640) [['uAdult', 9.6, -106.5], ['uKid2', 11.0, -107.2], ['uAdult2', 13.8, -106.8]].forEach(([w, x, z], i) => add(person(T, f, w, 5600 + i, Kw(x, 0.06, z), { R: i === 1 ? 'point' : 'hang', expr: 'neutral', facing: 0.2, look: 0.6, kid: i === 1 ? 1 : 0 })));
  if (id === 'kids') { const k = (f - 761) * 0.05; [['uKid1', 0, 0.4], ['uKid2', 1.4, -0.6], ['uKid3', -1.2, -1.4], ['uKid4', 0.6, 1.4], ['uKid1', 2.6, 0.9], ['uKid3', -2.4, 0.2]].forEach(([who, dx, dz], i) => add(person(T, f, who, 5100 + i, Kw(-55 + dx + k, 0.06 + hop(f, i, 0.04), -20 + dz), { step: stepAt(f, 0.1, i * 0.25), prop: 'bag', kc: ['#2a6ab8', '#e2363b', '#f2c230', '#7fd04a'][i % 4], R: i === 2 ? 'wave' : 'hang', wv: q(f * 0.3, 1), expr: ['grin', 'laugh', 'smile', 'grin'][i % 4], facing: 0.6, kid: 1 })));
    add(person(T, f, 'uAdult', 5110, Kw(-57.6 + k, 0.06, -21.2), { step: stepAt(f, 0.08), prop: 'lantern', R: 'carry', expr: 'smile', facing: 0.6 })); }
  if (id === 'lunch' || (id === 'glow' && f < 990)) [['uKid1', -35.2, -44.2, 'up'], ['uKid2', -37.6, -45.6, 'wave'], ['uKid3', -33.6, -46.8, 'temple'], ['uKid4', -36.4, -48.2, 'point'], ['uKid2', -39.6, -43.6, 'up'], ['uKid1', -31.8, -43.8, 'wave']].forEach(([who, x, z, r], i) => {
    const run = i >= 4, xx = run ? x + 2.4 * Math.sin(f * 0.06 + i) : x + 0.3 * Math.sin(f * 0.1 + i); add(person(T, f, who, 5200 + i, Kw(xx, 0.1 + (r === 'up' ? hop(f, i, 0.16) : 0), z), { R: r, wv: q(f * 0.3, 1), step: run ? stepAt(f, 0.13, i * 0.3) : 0, prop: i === 0 ? 'ball' : undefined, expr: r === 'temple' ? 'nervous' : ['laugh', 'grin', 'smile', 'laugh'][i % 4], facing: 0.3, kid: 1 })); });
  if (id === 'aur') [['uAdult2', 34.2, 57.6, 'point'], ['uKid2', 35.4, 58.2, 'up'], ['uAdult', 32.4, 58.4, 'hang'], ['uKid4', 36.8, 57.2, 'point'], ['uAdult', 38.4, 58.6, 'up'], ['uKid1', 31.0, 57.0, 'up']].forEach(([who, x, z, r], i) => add(person(T, f, who, 5300 + i, Kw(x, 0.06 + (r === 'up' && who.includes('Kid') ? hop(f, i, 0.1) : 0), z), { R: r, L: r === 'up' ? 'up' : 'hang', expr: f > 1230 ? 'laugh' : 'smile', facing: 0.2, look: 0.7, kid: who.includes('Kid') ? 1 : 0 })));
  if (id === 'twist') [['uAdult', 18.6, -96.4], ['uKid2', 20.2, -97.0], ['uAdult2', 22.0, -96.6]].forEach(([w, x, z], i) => add(person(T, f, w, 5650 + i, Kw(x, 0.06, z), { expr: f > 1488 ? 'shock' : 'neutral', facing: 0.2, look: 0.5, kid: i === 1 ? 1 : 0 })));
  if (id === 'summer') { [['uSumA', -34.6, -44.2, 'up', 'ball'], ['uSumK', -37.8, -45.4, 'up'], ['uSumB', -35.8, -48.0, 'wave'], ['uSumK2', -32.8, -47.2, 'point'], ['uSumK', -39.4, -47.6, 'up'], ['uSumK2', -31.0, -44.6, 'wave']].forEach(([who, x, z, r, pr], i) => {
      const run = i >= 4, xx = run ? x + 2 * Math.sin(f * 0.07 + i) : x + 0.4 * Math.sin(f * 0.12 + i); add(person(T, f, who, 5400 + i, Ku(xx, 0.12 + (r === 'up' ? hop(f, i, 0.22) : 0), z), { R: r, prop: pr, wv: q(f * 0.3 + i, 1), step: run ? stepAt(f, 0.13, i * 0.3) : 0, expr: 'laugh', facing: 0.3, kid: who.includes('K') ? 1 : 0 })); });
    for (let i = 0; i < 8; i++) { const dir = i % 2 ? 1 : -1, x = -70 + i * 11 + dir * (f - 1509) * 0.04, z = -20 + (i % 3 - 1) * 1.4; add(person(T, f, ['uSumA', 'uSumB', 'uSumK', 'uSumK2'][i % 4], 5450 + i, Ku(x, 0.06, z), { step: stepAt(f, 0.08, i * 0.3), expr: 'smile', facing: dir * 0.6, kid: i % 4 >= 2 ? 1 : 0 })); } }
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

  const DAYS = [["NOV", "18"], ["NOV", "19"], ["NOV", "20"], ["NOV", "21"], ["NOV", "22"], ["NOV", "23"], ["NOV", "24"], ["NOV", "25"], ["NOV", "26"], ["NOV", "27"], ["NOV", "28"], ["NOV", "29"], ["NOV", "30"], ["DEC", "1"], ["DEC", "2"], ["DEC", "3"], ["DEC", "4"], ["DEC", "5"], ["DEC", "6"], ["DEC", "7"], ["DEC", "8"], ["DEC", "9"], ["DEC", "10"], ["DEC", "11"], ["DEC", "12"], ["DEC", "13"], ["DEC", "14"], ["DEC", "15"], ["DEC", "16"], ["DEC", "17"], ["DEC", "18"], ["DEC", "19"], ["DEC", "20"], ["DEC", "21"], ["DEC", "22"], ["DEC", "23"], ["DEC", "24"], ["DEC", "25"], ["DEC", "26"], ["DEC", "27"], ["DEC", "28"], ["DEC", "29"], ["DEC", "30"], ["DEC", "31"], ["JAN", "1"], ["JAN", "2"], ["JAN", "3"], ["JAN", "4"], ["JAN", "5"], ["JAN", "6"], ["JAN", "7"], ["JAN", "8"], ["JAN", "9"], ["JAN", "10"], ["JAN", "11"], ["JAN", "12"], ["JAN", "13"], ["JAN", "14"], ["JAN", "15"], ["JAN", "16"], ["JAN", "17"], ["JAN", "18"], ["JAN", "19"], ["JAN", "20"], ["JAN", "21"], ["JAN", "22"]];
  big('ls', 'LAST SUNSET', -1, 96, 0.64, 0.74, '#ffb070', 'NOVEMBER 18', { inF: 1 });
  UI('cal1', (p) => T.fxCal(p, 'NOV', '18', '#e2363b', 'SUN SETS'), -1, 96, { kind: 'counter', sy: -0.36, s: 0.32, inF: 1 });
  if (id === 'hook') UI('bye', (p) => T.fxSay(p, 'BYE, SUN!', '#ffffff'), 24, 92, { kind: 'say', at: Kw(30.2, 2.0, -98.4), s: 0.32 });
  big('ny', 'SEE YOU NEXT YEAR', 100, 192, 0.64, 0.7, '#ffffff', 'NEXT SUNRISE');
  UI('cal2', (p) => T.fxCal(p, 'JAN', '23', '#2a6ab8', 'SUN RISES'), 100, 192, { kind: 'counter', sy: -0.36, s: 0.32 });
  big('ut', 'UTQIAGVIK', 200, 266, 0.66, 0.72, '#ffffff', 'ALASKA, USA');
  UI('ak' + q(ramp(f, 270, 300), 2), (p) => T.fxAlaska(p, ramp(f, 270, 300)), 268, 332, { kind: 'map', sy: 0.3, s: 0.52 });
  label('nm', 'NORTHERNMOST TOWN', 272, 332, 0, -0.58, 0.6, '#ffd84a', '#241726', 'IN THE UNITED STATES');
  { const n = Math.round(lerp(0, 4500, M.easeOut(ramp(f, 340, 380)))).toLocaleString('en-US'); UI('pp' + n, (p) => T.fxCounter(p, n, 'PEOPLE', '#ffd84a'), 336, 412, { kind: 'counter', sy: 0.5, s: 0.56 }); }
  label('ao', 'FROZEN ARCTIC COAST', 418, 478, 0, 0.66, 0.6, '#8adcff', '#241726', '');
  UI('dip' + q(ramp(f, 506, 590), 2), (p) => T.fxSunDip(p, ramp(f, 506, 590)), 500, 600, { kind: 'map', sy: 0.36, s: 0.52 });
  { const i = Math.min(65, Math.floor(M.easeOut(ramp(f, 610, 690)) * 65)); UI('cf' + i, (p) => T.fxCal(p, DAYS[i][0], DAYS[i][1], i >= 65 ? '#2a6ab8' : '#5a6488', 'DAY ' + i + ' · NO SUN'), 606, 704, { kind: 'counter', sy: 0.42, s: 0.5 }); }
  big('pn', 'POLAR NIGHT', 708, 760, 0.6, 0.78, '#8adcff', '');
  label('ws', 'WALKING TO SCHOOL', 768, 836, 0, 0.66, 0.6, '#ffd84a', '#241726', 'UNDER THE STARS');
  UI('c12', (p) => T.fxClock(p, 12, 0), 842, 910, { kind: 'counter', sy: 0.52, s: 0.42 }); label('lb', 'LUNCH BREAK', 842, 910, 0, 0.2, 0.56, '#ffffff', '#241726', 'STILL NO SUN');
  if (id === 'lunch') UI('ns', (p) => T.fxSay(p, 'WHERE IS IT?', '#ffffff'), 870, 910, { kind: 'say', at: Kw(-33.6, 2.0, -46.8), s: 0.3 });
  label('np', 'NOT PITCH BLACK', 916, 960, 0, 0.66, 0.6, '#ffd84a', '#241726', '');
  UI('cn', (p) => T.fxClock(p, 12, 0), 962, 1058, { kind: 'counter', sy: 0.55, s: 0.42 }); label('an', 'AROUND NOON', 962, 1058, 0, 0.25, 0.56, '#ffb070', '#241726', 'THE SKY GLOWS');
  UI('tw' + q(ramp(f, 1066, 1180), 2), (p) => T.fxTwilight(p, ramp(f, 1066, 1180)), 1062, 1190, { kind: 'map', sy: 0.42, s: 0.52 });
  big('nl', 'NORTHERN LIGHTS', 1222, 1290, 0.64, 0.66, '#7affb0', '');
  UI('cal3', (p) => T.fxCal(p, 'JAN', '23', '#2a6ab8', 'SUN IS BACK'), 1300, 1352, { kind: 'counter', sy: 0.45, s: 0.4 });
  big('sr', 'SUNRISE!', 1354, 1418, 0.64, 0.8, '#ffd84a', 'AFTER 65 DAYS');
  if (id === 'rise') UI('yay', (p) => T.fxSay(p, 'IT\'S BACK!', '#ffffff'), 1362, 1416, { kind: 'say', at: Kw(30.2, 2.2, -98.4), s: 0.32 });
  big('tw2', "HERE'S THE TWIST", 1424, 1486, 0.62, 0.66, '#ffd84a', '');
  label('fl', 'EVERY SUMMER IT FLIPS', 1488, 1506, 0, 0.66, 0.6, '#ffffff', '#241726', '', { outF: 4 });
  label('mm', 'MID-MAY TO EARLY AUGUST', 1522, 1578, 0, 0.7, 0.56, '#ffd84a', '#241726', '');
  UI('sring' + q(ramp(f, 1580, 1640), 2), (p) => T.fxSunRing(p, ramp(f, 1580, 1640)), 1580, 1640, { kind: 'map', sy: 0.36, s: 0.5 });
  big('ns', 'SUN NEVER SETS', 1582, 1638, -0.5, 0.62, '#ffb070', '');
  big('2m', '2 MONTHS', 1642, 1710, 0.62, 0.8, '#ffd84a', 'OF ENDLESS DAY', { outF: 2 });

  // ---------------- 3D picture effects ----------------
  const puff = (key, pos, s, k, col = '#5a6488') => push(FX(key + q(k, 1), (p) => T.fxSmoke(p, k, col), pos, s, { face: 'cam', ndSkip: true, alpha: 0.55 }));
  if (S.sets[0] === 'win') { const H = (typeof window !== 'undefined' && window.UT && window.UT.HOUSES) || []; const near = H.map((h) => [h, Math.hypot(h.x + 6000 - C.pos[0], h.z - C.pos[2])]).filter((e) => e[1] < 110).sort((a, b) => a[1] - b[1]).slice(0, 10).map((e) => e[0]); for (const h of near) { const sx = h.ry ? -1 : 1, cx = h.x + (h.w / 2 - 1.15) * sx, cz = h.z + 0.35 * sx; for (let k = 0; k < 2; k++) { const kk = ((t * 0.22 + k * 0.5 + h.k * 0.37) % 1); puff('ch', Kw(cx + kk * 2, (h.two ? 8.0 : 5.4) + kk * 6, cz), 1.4 + kk * 3, kk); } } }
  return out; };
