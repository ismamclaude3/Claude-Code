// "Why the Sky Is Blue but Sunsets Are Red" (39.42 s, 1183 frames @ 30 fps, voice sped 1.25x)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 1183;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const D = (x, y, z) => [x + 20000, y, z], A = (x, y, z) => [x + 8000, y, z], G = (x, y, z) => [x - 8000, y, z], MR = (x, y, z) => [x + 16000, y, z];
const PHOTO = [-0.3 + 20000, 0.016, -0.02], PHOTO_H = 0.48;
const alignN = (F0, fov) => { const d = (PHOTO_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [PHOTO[0], PHOTO[1] + d, PHOTO[2] + d * 0.002], look: PHOTO.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
const CA = { pos: [2, 2, 10], look: [0, 30, -40], fov: 50 };
const KID = [0, 0.02, 0.1];

export const SHOTS = [
  { id: 'hook', a: 0, b: 136, light: 'noon', sets: ['meadow'] },
  { id: 'desk', a: 137, b: 238, light: 'desk', sets: ['desk'] },
  { id: 'air', a: 239, b: 596, light: 'air', sets: ['air'] },
  { id: 'violet', a: 597, b: 814, light: 'noon', sets: ['meadow'] },
  { id: 'globe', a: 815, b: 968, light: 'space', sets: ['globe'] },
  { id: 'sunset', a: 969, b: 1044, light: 'sunset', sets: ['meadow'] },
  { id: 'mars', a: 1045, b: 1182, light: 'mars', sets: ['mars'] },
];
const DISS0 = [[128, 146, 137], [230, 248, 239], [588, 606, 597], [806, 824, 815], [960, 978, 969], [1036, 1054, 1045]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

// ---------- lights ----------
const NOON = { az: 160, el: 50, sky: '#a8c8ee', ground: '#7a8a6a', hemi: 1.0, hemiK: 0.2, env: 0.5, sun: '#fff4e0', sunI: 3.8, fog: '#c4daf0', fogNear: 200, fogFar: 2400, skyTop: '#2a62d0', skyHor: '#bcd8f4', sunDisc: '#fffbe8', sunSize: 0.004,
  sat: 1.14, gain: '#fffaf2', vig: 0.2, shadowExt: 20, bloom: 0.26, bloomT: 1.0, rim: 0.26, rimCol: '#fff0d8', ao: 0.6, expo: 0.98, ink: 0, cloudsOn: true, cloudTint: '#ffffff' };
const SUNSET = { ...NOON, az: -90, el: 4, sun: '#ff8a40', sunI: 3.2, sky: '#f0a888', ground: '#7a5a58', hemiK: 0.5, fog: '#e89a78', fogNear: 200, fogFar: 2000, skyTop: '#2a2a78', skyHor: '#ff7a3a', sunDisc: '#ffd8a0', sunSize: 0.01, gain: '#fff0e4', sat: 1.16, rim: 0.6, rimCol: '#ff9a60', bloom: 0.44, bloomT: 0.85, cloudTint: '#ff9a7a' };
const AIRL = { ...NOON, sky: '#8aa0ff', ground: '#2a2a5a', hemiK: 0.4, env: 0.4, sun: '#fff4e0', sunI: 2.6, fog: '#0e1640', fogNear: 60, fogFar: 300, skyTop: '#0e1640', skyHor: '#0e1640', sunSize: 0, vig: 0.4, bloom: 0.5, bloomT: 0.8, cloudsOn: false, sat: 1.18 };
const SPACE = { ...NOON, az: 270, el: 0, sun: '#ffffff', sunI: 4.0, sky: '#3a4458', ground: '#101018', hemiK: 0.08, env: 0.22, fog: '#000000', fogNear: 90000, fogFar: 200000, skyTop: '#010208', skyHor: '#040814', sunSize: 0, stars: 1, vig: 0.34, bloom: 0.42, bloomT: 0.85, cloudsOn: false };
const MARSL = { ...NOON, az: -60, el: 22, sun: '#ffe8c8', sunI: 3.0, sky: '#e0b888', ground: '#6a3a24', hemiK: 0.3, fog: '#d8a878', fogNear: 150, fogFar: 1800, skyTop: '#d09050', skyHor: '#f2c890', sunDisc: '#fff4e8', sunSize: 0.003, gain: '#fff2e6', sat: 1.08, cloudsOn: false, rimCol: '#ffd0a0' };
const MARSS = { ...MARSL, az: -90, el: 4, sun: '#a8c8ff', sunI: 2.0, sky: '#8a7a88', fog: '#8a6a60', skyTop: '#3a2e30', skyHor: '#7a6a70', sunDisc: '#5aa8ff', sunSize: 0.012, gain: '#eef2ff', rimCol: '#7ab8ff', rim: 0.6, bloom: 0.5, bloomT: 0.8 };
const DESKL = { az: 120, el: 40, sky: '#f2f4ff', ground: '#8a6a4a', hemi: 1.0, hemiK: 0.45, env: 0.45, sun: '#fff2e0', sunI: 2.2, fog: '#e0e6ee', fogNear: 40, fogFar: 140, skyTop: '#e0e6ee', skyHor: '#e0e6ee', sunDisc: '#000000', sunSize: 0,
  sat: 1.1, gain: '#fffaf4', vig: 0.3, shadowExt: 2, bloom: 0.3, bloomT: 0.95, rim: 0.2, rimCol: '#fff0d8', ao: 0.45, expo: 1.0, ink: 0, cloudsOn: false };
export const LIGHTS = { noon: NOON, sunset: SUNSET, air: AIRL, space: SPACE, mars: MARSL, desk: DESKL };
const hexMix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
const mixL = (A_, B, k) => { const L = { ...A_ }; for (const key of Object.keys(B)) { const a = A_[key], b = B[key]; if (typeof a === 'number' && typeof b === 'number') L[key] = a + (b - a) * k; else if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#' && a.length === 7 && b.length === 7) L[key] = hexMix(a, b, k); else if (k > 0.5) L[key] = b; } return L; };
const lightFor = (S, f) => { let L = { ...LIGHTS[S.light] };
  if (S.id === 'mars') L = mixL(MARSL, MARSS, sm(f, 1100, 1140));
  const C = camAt(f); L.shadowExt = clamp(dist(C.pos, C.look) * 0.9, S.sets.includes('desk') ? 0.8 : 6, 80); return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KA = (f, c) => KS(f, c.pos, c.look, c.fov);
const SEQ = {
  hook: { logy: false, k: [KS(0, [0.25, 1.05, 3.0], [0, 0.95, 0], 40), KS(30, [1.5, 1.3, 4.8], [2.6, 5.5, -3], 46), KS(64, [3.2, 3.0, 8.5], [4.0, 10.5, -3.5], 48), KS(100, [2.4, 2.2, 10], [0.5, 26, -36], 50), KA(128, CA)] },
  desk: { logy: false, k: [KA(146, alignN(50, 36)), KS(172, D(0.1, 0.95, 0.85), D(0.05, 0, -0.02), 46), KS(204, D(0.52, 0.42, 0.48), D(0.38, 0.05, -0.06), 44), KS(230, D(0.42, 0.18, 0.2), D(0.28, 0.06, -0.08), 44), KS(248, D(0.33, 0.08, 0.02), D(0.2, 0.05, -0.1), 46)] },
  air: { logy: false, k: [KS(230, A(-8, 34, 9), A(1, 34, 0), 50), KS(268, A(-2.5, 34.6, 4), A(1, 34, 0), 48), KS(330, A(-9, 36, 15), A(0, 33, 0), 50), KS(400, A(-15, 31, 32), A(0, 29, 0), 52), KS(470, A(-10, 21, 46), A(0, 21, 0), 54), KS(540, A(0, 6, 36), A(0, 18, 0), 56), KS(606, A(0, 3.5, 22), A(0, 10, 0), 54)] },
  meadow2: { logy: false, k: [KS(588, [6, 3.5, 13], [0, 5, -10], 48), KS(650, [3, 1.6, 6], [0, 1.2, 0], 44), KS(700, [-1.5, 1.4, 6], [0.6, 4.5, -20], 48), KS(760, [0.2, 1.2, 4], [0, 1.1, 0], 42), KS(806, [0, 6, 7], [0, 30, -30], 50), KS(824, [0, 20, 2], [0, 80, -40], 52)] },
  globe: { logy: false, k: [KS(806, G(-130, 70, 150), G(-20, 10, 0), 50), KS(852, G(-70, 70, 95), G(-20, 22, 0), 48), KS(900, G(-40, 60, 62), G(-15, 38, 0), 46), KS(940, G(-16, 50, 28), G(-6, 41, 0), 44), KS(978, G(-6, 47.5, 9), G(0, 40.8, 0), 44)] },
  sunset: { logy: false, k: [KS(960, [0, 26, 8], [0, 4, -30], 50), KS(1000, [-1.0, 1.25, 5.5], [0.8, 2.4, -20], 46), KS(1030, [-0.3, 2.0, 8.5], [0.3, 10, -60], 48), KS(1054, [0, 8, 10], [0, 50, -60], 50)] },
  mars: { logy: false, k: [KS(1036, MR(0, 40, 30), MR(0, 0, -60), 50), KS(1072, MR(2.5, 2.0, 7), MR(0, 1.6, -6), 46), KS(1130, MR(0.6, 1.6, 5.0), MR(-0.6, 3, -40), 48), KS(1182, MR(0.3, 1.5, 4.0), MR(-0.4, 4, -60), 44)] },
};
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A_ = K[i], B = K[i + 1], h = B.f - A_.f, u = (f - A_.f) / h, pa = get(A_), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0);
    const P = get(K[j - 1]), C_ = get(K[j]), N = get(K[j + 1]); return P.map((v, m) => { const d0 = (C_[m] - v) / (K[j].f - K[j - 1].f), d1 = (N[m] - C_[m]) / (K[j + 1].f - K[j].f); return d0 * d1 <= 0 ? 0 : 2 / (1 / d0 + 1 / d1); }); };
  const ma = tan(i), mb = tan(i + 1), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (Dq, f) => { const K = Dq.k; const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: herm(K, f, (k) => [k.roll || 0])[0] }; };
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.05, far: 5000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c;
  if (id === 'hook') c = f >= 128 ? { ...CA, fov: fovZ(f, 128, 146, 50, 36), roll: 0 } : camSmooth(SEQ.hook, f);
  else if (id === 'desk') c = f <= 146 ? alignN(50, fovZ(f, 128, 146, 50, 36)) : camSmooth(SEQ.desk, f);
  else if (id === 'air') c = camSmooth(SEQ.air, f);
  else if (id === 'violet') c = camSmooth(SEQ.meadow2, f);
  else if (id === 'globe') c = camSmooth(SEQ.globe, f);
  else if (id === 'sunset') c = camSmooth(SEQ.sunset, f);
  else c = camSmooth(SEQ.mars, f);
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 }; const desk = S.sets.includes('desk'); c.near = desk ? 0.005 : 0.05; c.far = desk ? 80 : id === 'globe' ? 3000 : 5000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.6, my = dot(dF, U) / th * 0.5 * 0.6; const l = Math.hypot(mx, my), cap = 0.009; if (l > 0.007) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 40) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 30)); return c; };
const dofAt = (f) => { const S = shotAt(f), C = camAt(f); let k = 0, focus = dist(C.pos, C.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if ((S.id === 'hook' && f < 24) || (S.id === 'violet' && f > 740 && f < 800) || (S.id === 'mars' && f > 1060)) k = 2.4; if (S.sets.includes('desk')) k = 1.6; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.05; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#ffffff'; W.fall = 0.02; W.wind = [0.1, 0.02, 0.05];
  if (id === 'desk') { W.beam = sm(f, 150, 166); W.fan = sm(f, 176, 214); }
  if (id === 'air') { W.air = { n: 0.35 + 0.65 * sm(f, 250, 300), scatter: f > 338 ? 1 : 0, conv: f > 520 ? 1 : 0, sp: 1 }; W.dust = 0.4; W.mote = 0.02; W.moteBox = 30; W.moteCol = '#9ab0ff'; }
  if (id === 'globe') W.globe = { noon: f < 900 ? 1 : 0, sunset: 1, scatter: f > 906 ? 1 : 0 };
  if (id === 'mars') { W.dust = 0.3; W.moteCol = '#e8b890'; W.mote = 0.016; W.wind = [0.6, 0.0, 0.2]; }
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  if (id === 'hook' && f < 70) { const k = sm(f, 16, 28) * (1 - sm(f, 58, 68)); T3.np = { k, p: [4.2, 14.2, -4.6], bill: true, pop: pk(k), ext: k }; }
  if (id === 'air' && f > 404 && f < 480) { const k1 = sm(f, 410, 422) * (1 - sm(f, 468, 478)), k2 = sm(f, 436, 448) * (1 - sm(f, 468, 478)); T3.blue = { k: k1, p: A(-4, 36, 0), bill: true, pop: pk(k1), ext: k1 }; T3.red = { k: k2, p: A(6, 26, 0), bill: true, pop: pk(k2), ext: k2 }; }
  if (id === 'globe' && f > 840 && f < 910) { const k = sm(f, 842, 856) * (1 - sm(f, 896, 906)); T3.more = { k, p: G(-30, 52, 0), bill: true, pop: pk(k), ext: k }; }
  if (id === 'mars' && f > 1140) { const k = sm(f, 1142, 1156); T3.blues = { k, p: MR(0, 6.5, -14), bill: true, pop: pk(k), ext: k }; }
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 0.8, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const PS = 1.0; const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return { ...R(T, who, o2, pos, extra), s: extra.s ?? PS }; };
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], C = camAt(f), add = (a, far = 200) => { if (a && dist([a.x, a.y, a.z], C.pos) < far) out.push(a); };
  if (id === 'hook' || id === 'violet' || id === 'sunset') { const ex = id === 'hook' ? (f > 30 ? 'laugh' : 'smile') : id === 'violet' ? (f > 750 ? 'grin' : 'smile') : 'smile';
    add(person(T, f, 'skyKid', 101, KID, { R: id === 'violet' && f > 650 && f < 740 ? 'point' : 'hang', L: 'hang', sit: 1, expr: ex, facing: 0.05 }, { s: 0.8 }));
    if (id === 'hook') add(person(T, f, 'skyPainter', 102, [4.2, 10.0, -4.5], { R: 'up', L: 'hang', expr: f > 30 ? 'shock' : 'grin', facing: -0.2 }, { blob: false, shadow: true })); }
  if (id === 'air' && f > 470) add(person(T, f, 'skyKid', 101, A(0, 0, 0), { R: f > 520 ? 'up' : 'hang', L: f > 520 ? 'up' : 'hang', expr: 'grin', facing: 0 }, { s: 1.4 }));
  if (id === 'globe' && f > 920) add(person(T, f, 'skyKid', 101, G(0, 40.02, 0), { R: 'hang', expr: 'smile', facing: 0 }, { s: 0.7 }));
  if (id === 'mars') add(person(T, f, 'skyAstro', 103, MR(0, 0.02, 0), { R: f > 1144 ? 'point' : 'hang', expr: f > 1140 ? 'shock' : 'smile', facing: 0.1 }));
  return out; };

// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const hud = (C, sx, sy, d, s) => { const fw = norm(sub(C.look, C.pos)), rt0 = norm(cross(fw, [0, 1, 0])), up0 = cross(rt0, fw), r = (C.roll || 0) * Math.PI / 180;
  const rt = rt0.map((v, i) => v * Math.cos(r) + up0[i] * Math.sin(r)), up = up0.map((v, i) => v * Math.cos(r) - rt0[i] * Math.sin(r)); const th = Math.tan(C.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return C.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const UID = (C) => Math.max(3, (C.near || 0.05) * 2.5);
const OV = (key, draw, C, sx, sy, s, extra = {}) => { const d = UID(C), k = d / 3; return FX(key, draw, hud(C, sx, sy, d, s * k), s * k, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra }); };
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], label: [0.19, 0.08, 0.48], stamp: [0.13, 0.13, 0.45], card: [0.3, 0.3, 0.47] };
const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], C = camAt(f), t = f / 30, push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 12 } = o; let { sx = 0, sy = 0 } = o;
    const th = 3 * Math.tan(C.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, C, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 10, ...o });
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sb = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sb), f0, f1, { kind: 'plain', sy, s, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const card = (key, draw, f0, f1, sx, sy, s, o = {}) => UI(key, draw, f0, f1, { kind: 'card', sx, sy, s, ...o });
  if (id === 'hook') { plain('nb', 'NOT PAINTED...', 66, 124, 0.76, 0.5, '#ffffff', '', { size: 116, outF: 6 }); hand('bo', 'sunlight bouncing around', 84, 128, -0.7, 0.6, { outF: 4 }); }
  if (id === 'desk') { if (f > 150) label('wl', 'WHITE LIGHT', 152, 200, 0, 0.74, 0.5, '#ffffff', '#241726', '', { outF: 6 }); if (f > 196) label('ac', '= ALL COLOURS', 198, 236, 0, -0.62, 0.5, '#ffd84a', '#241726', '', { outF: 4 }); }
  if (id === 'air') { if (f > 268) plain('cr', 'CRASH!', 270, 330, 0.74, 0.52, '#ffd84a', '', { size: 140, outF: 6 }); if (f > 338) label('sw', 'SHORT WAVES SCATTER', 340, 404, 0, -0.62, 0.48, '#5a8aff', '#ffffff', 'BLUE BOUNCES · RED PASSES', { outF: 6 });
    if (f > 476) plain('ev', 'FROM EVERY DIRECTION', 478, 590, 0.76, 0.48, '#7fc8ff', '', { size: 100, outF: 6 }); }
  if (id === 'violet') { if (f > 600) plain('wv', 'WHY NOT VIOLET?', 602, 650, 0.76, 0.5, '#c89aff', '', { size: 116, outF: 6 }); const mode = f < 710 ? 'scatter' : f < 752 ? 'sun' : f < 790 ? 'eye' : 'result', k = mode === 'scatter' ? sm(f, 654, 690) : mode === 'sun' ? sm(f, 712, 734) : mode === 'eye' ? sm(f, 754, 776) : sm(f, 792, 806);
    if (f > 650) card('sp' + mode + q(k, 2), (p) => T.fxSpectrum(p, mode, k), 652, 812, 0, 0.36, 0.72, { inF: 5, outF: 6 }); }
  if (id === 'globe') { if (f > 906) label('bs', 'BLUE SCATTERED AWAY', 908, 966, 0, -0.62, 0.46, '#5a8aff', '#ffffff', '', { outF: 6 }); }
  if (id === 'sunset') { if (f > 976) label('ro', 'ONLY REDS + ORANGES', 978, 1036, 0, 0.74, 0.5, '#ff8a3a', '#3a1408', 'MAKE IT THROUGH', { outF: 6 }); }
  if (id === 'mars') { if (f > 1050) label('ms', 'ON MARS...', 1052, 1092, 0, 0.74, 0.52, '#e8a060', '#3a1408', '', { outF: 6 }); if (f > 1094) label('bt', 'BUTTERSCOTCH SKY', 1096, 1136, 0, -0.62, 0.48, '#e8c090', '#3a2408', '', { outF: 6 }); if (f > 1160) stamp('fl', 'FLIPPED!', 1162, 1182, 0, -0.74, '#3a8ae8', { outF: 0 }); }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
