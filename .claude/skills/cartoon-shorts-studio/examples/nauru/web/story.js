// "The Country That Got Rich From Bird Poop" (71.05 s after 1.25x speed-up, 2132 frames @ 30 fps)
import { M, idle, blinkAt, q, ramp, clamp, lerp } from './motion.js';
const FPS = 30; export const TOTAL = 2132;
const smooth = M.smooth;
const add3 = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map((v) => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sm = (f, a, b) => smooth(ramp(f, a, b));
const DK = (x, y, z) => [x + 20000, y, z], LB = (x, y, z) => [x - 20000, y, z];
const MX = (lo) => (lo - 155) * 0.036, MZ = (la) => -(la + 5) * 0.036;
const INSET = { hook: [-2.6, 0.012, 1.2], isl: [MX(166.9) + 0.26, 0.012, MZ(-0.5) + 0.42], end: [2.6, 0.012, 1.2] }, INSET_H = 0.64;
const alignI = (k, F0, fov) => { const P = DK(...INSET[k]), d = (INSET_H / 2) / Math.tan(F0 * Math.PI / 360); return { pos: [P[0], P[1] + d, P[2] + d * 0.002], look: P.slice(), fov, roll: 0 }; };
const fovZ = (f, a, b, f0, f1) => lerp(f0, f1, smooth(ramp(f, a, b)));
const PL = (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r];
export const AER = { hook: { pos: [430, 300, 700], look: [0, 10, 0], fov: 50 }, isl: { pos: [-150, 170, 650], look: [-110, 0, 340], fov: 50 } };
const PLY = 24;

export const SHOTS = [
  { id: 'hook', a: 0, b: 166, light: 'gold', sets: ['isl'] },
  { id: 'desk1', a: 167, b: 270, light: 'desk', sets: ['desk'] },
  { id: 'drive', a: 271, b: 367, light: 'day', sets: ['isl'] },
  { id: 'lab', a: 368, b: 647, light: 'lab', sets: ['lab'] },
  { id: 'desk2', a: 648, b: 809, light: 'desk', sets: ['desk'] },
  { id: 'mine1', a: 810, b: 914, light: 'day', sets: ['isl'] },
  { id: 'indep', a: 915, b: 1087, light: 'day', sets: ['isl'] },
  { id: 'desk3', a: 1088, b: 1259, light: 'desk', sets: ['desk'] },
  { id: 'civic', a: 1260, b: 1352, light: 'day', sets: ['isl'] },
  { id: 'fund', a: 1353, b: 1545, light: 'desk', sets: ['desk'] },
  { id: 'mine2', a: 1546, b: 1830, light: 'day', sets: ['isl'] },
  { id: 'broke', a: 1831, b: 2011, light: 'deskD', sets: ['desk'] },
  { id: 'end', a: 2012, b: 2131, light: 'gold', sets: ['isl'] },
];
const DISS0 = [[158, 176, 167], [262, 280, 271], [360, 376, 368], [640, 656, 648], [802, 818, 810], [1080, 1096, 1088], [1252, 1268, 1260], [1345, 1361, 1353], [1538, 1554, 1546], [1823, 1839, 1831], [2004, 2020, 2012]];
const VAR = () => (typeof location !== 'undefined' && location.hash === '#b') ? 'b' : 'a';
const baseShot = (f) => { let s = SHOTS[0]; for (const x of SHOTS) if (f >= x.a) s = x; return s; };
const shotAt = (f) => { for (const [a, b, B] of DISS0) if (f >= a && f <= b) return baseShot(VAR() === 'b' ? Math.max(f, B) : Math.min(f, B - 0.5)); return baseShot(f); };
export const DISS = DISS0.map(([a, b]) => [a, b]);

const BASE = { hemi: 1.0, env: 0.6, sunDisc: '#fff4d8', sunSize: 0.004, shadowExt: 60, ink: 0, cloudsOn: true, cloudTint: '#ffffff', ao: 0.95, rim: 0.45, rimCol: '#ffd8b0' };
export const LIGHTS = {
  desk: { ...BASE, az: 125, el: 38, sky: '#3a3028', ground: '#140e0a', hemiK: 0.16, sun: '#ffd8a8', sunI: 3.4, expo: 0.82, fog: '#1e1a16', fogNear: 30, fogFar: 120, skyTop: '#1e1a16', skyHor: '#1e1a16', sunDisc: '#000000', sunSize: 0, sat: 1.3, gain: '#fff0dc', vig: 0.5, bloom: 0.36, bloomT: 0.85, rim: 0.3, cloudsOn: false },
  deskD: { ...BASE, az: 110, el: 30, sky: '#28303a', ground: '#0e0c0a', hemiK: 0.14, sun: '#c8d4ff', sunI: 2.6, expo: 0.8, fog: '#14161a', fogNear: 30, fogFar: 120, skyTop: '#14161a', skyHor: '#14161a', sunDisc: '#000000', sunSize: 0, sat: 1.05, gain: '#e8ecf4', vig: 0.55, bloom: 0.3, bloomT: 0.9, rim: 0.3, cloudsOn: false },
  day: { ...BASE, az: 128, el: 40, sun: '#fff0d8', sunI: 5.2, sky: '#7ab0e8', ground: '#4a4030', hemiK: 0.17, skyTop: '#0a3ac4', skyHor: '#8ac4f0', fog: '#9ac4ea', fogNear: 900, fogFar: 9000, sat: 1.42, gain: '#fff2e0', vig: 0.32, bloom: 0.28, bloomT: 1.0, expo: 0.86 },
  gold: { ...BASE, az: 35, el: 16, sun: '#ffc87a', sunI: 4.4, sky: '#7a8ac8', ground: '#4a3424', hemiK: 0.18, skyTop: '#1a3aa8', skyHor: '#ffc89a', fog: '#c8a898', fogNear: 800, fogFar: 8000, sat: 1.42, gain: '#fff0dc', vig: 0.38, bloom: 0.36, bloomT: 0.9, rim: 0.6, rimCol: '#ffc080', expo: 0.86, cloudTint: '#ffd8c0', sunDisc: '#ffe0a8', sunSize: 0.006 },
  lab: { ...BASE, az: 140, el: 50, sun: '#ffe8c8', sunI: 1.6, sky: '#3a4450', ground: '#0e0e10', hemiK: 0.16, skyTop: '#0c0e12', skyHor: '#0c0e12', fog: '#0c0e12', fogNear: 120, fogFar: 400, sat: 1.3, gain: '#fff4e8', vig: 0.5, bloom: 0.3, bloomT: 0.9, expo: 0.86, sunSize: 0, cloudsOn: false },
};
const lightFor = (S, f) => { const L = { ...LIGHTS[S.light] }; const Cm = camAt(f); L.shadowExt = clamp(dist(Cm.pos, Cm.look) * 0.55, S.sets.includes('desk') ? 1.0 : 8, 260); return L; };

// ---------- camera ----------
const KS = (f, pos, look, fov, extra = {}) => ({ f, pos, look, fov, ...extra });
const KAf = (f, c, fov) => KS(f, c.pos, c.look, fov);
const heroU = (f) => 0.27 + 0.42 * sm(f, 276, 362);
const HP = (f) => PL(heroU(f) * Math.PI * 2, 386, 0.4);
const DRIVE = []; for (let f = 280; f <= 392; f += 16) { const p = HP(f), a = heroU(f) * Math.PI * 2 + 0.22; DRIVE.push(KS(f, PL(a, 560, 150), [p[0], 0, p[2]], 46)); }
const SEQ = {
  hook: [KS(0, [560, 170, 520], [0, 18, 0], 46), KS(80, [470, 230, 640], [0, 14, 0], 48), KAf(158, AER.hook, 50)],
  desk1: [KAf(176, alignI('hook', 50, 36), 36), KS(206, DK(-1.5, 1.9, 2.5), DK(-0.6, 0, 0.6), 46), KS(236, DK(0.45, 2.3, 1.7), DK(0.43, 0, -0.1), 46), KAf(262, alignI('isl', 50, 50), 50)],
  drive: [KAf(280, AER.isl, 36), ...DRIVE.filter((k) => k.f > 290)],
  lab: [KS(360, LB(0, 34, 64), LB(0, 12, 0), 46), KS(450, LB(-10, 17, 36), LB(0, 12, 6), 42), KS(540, LB(6, 16, 31), LB(0, 13, 6), 42), KS(656, LB(12, 20, 38), LB(0, 14, 6), 44)],
  desk2: [KS(640, DK(0.1, 2.5, 1.7), DK(0.25, 0, 0.1), 46), KS(760, DK(0.3, 2.1, 1.45), DK(0.25, 0, 0.15), 46), KS(818, DK(0.1, 1.0, 0.45), DK(0.43, 0, -0.16), 44)],
  mine1: [KS(802, [-280, 70, 160], [-450, 20, 0], 48), KS(860, [-370, 44, 96], [-480, 24, 0], 46), KS(914, [-352, 16, -20], [-404, 8, -44], 48), KS(960, [-366, 4.2, -38], [-404, 7, -44], 52), KS(1040, [-364, 5.5, -44], [-404, 8.5, -44], 50), KS(1096, [-330, 44, 20], [-400, 10, -40], 50)],
  desk3: [KS(1080, DK(1.9, 1.3, 0.7), DK(1.9, 0.5, -1.4), 44), KS(1268, DK(1.55, 1.0, 0.25), DK(1.9, 0.55, -1.4), 42)],
  civic: [KS(1252, PL(2.285, 371, 3.6), PL(2.3, 406, 6), 50), KS(1278, PL(2.305, 372, 3.8), PL(2.3, 406, 6), 50), KS(1292, PL(2.49, 371, 3.6), PL(2.5, 406, 6), 50), KS(1306, PL(2.505, 372, 3.8), PL(2.5, 406, 6), 50), KS(1320, PL(2.69, 371, 3.6), PL(2.7, 406, 6), 50), KS(1342, PL(2.705, 370, 4.4), PL(2.7, 406, 6), 50), KS(1361, PL(2.72, 360, 12), PL(2.7, 406, 6), 50)],
  fund: [KS(1345, DK(-1.0, 1.0, 0.6), DK(-1.9, 0.5, -1.4), 44), KS(1554, DK(-1.45, 0.82, 0.2), DK(-1.9, 0.5, -1.4), 40)],
  mine2: [KS(1538, [0, 640, 660], [0, 0, 0], 50), KS(1646, [320, 430, 400], [0, 0, 0], 50), KS(1672, [210, 130, 210], [60, 22, 40], 50), KS(1700, [124, 48, 124], [60, 22, 40], 50), KS(1744, [20, 44, 70], [-60, 22, 0], 52), KS(1790, [-250, 64, 330], [-330, 4, 220], 48), KS(1839, [-280, 34, 362], [-350, 3, 230], 46)],
  broke: [KS(1823, DK(-1.05, 1.05, 0.65), DK(-1.9, 0.5, -1.4), 44), KS(2020, DK(-1.4, 0.85, 0.25), DK(-1.9, 0.45, -1.4), 40)],
  end: [KS(2004, [158, 34.0, 70], [150, 33.4, 60], 48), KS(2060, [176, 44, 104], [150, 32, 60], 48), KS(2131, [330, 380, 560], [20, 10, 20], 50)],
};
SEQ.indep = SEQ.mine1;
const herm = (K, f, get) => { const n = K.length; if (f <= K[0].f) return get(K[0]); if (f >= K[n - 1].f) return get(K[n - 1]); let i = 0; while (i < n - 2 && f > K[i + 1].f) i++;
  const A_ = K[i], B = K[i + 1], h = B.f - A_.f, u = (f - A_.f) / h, pa = get(A_), pb = get(B);
  const tan = (j) => { if (j === 0 || j === n - 1) return pa.map(() => 0); const P = get(K[j - 1]), N = get(K[j + 1]); return P.map((v, m) => 0.92 * (N[m] - v) / (K[j + 1].f - K[j - 1].f)); };
  const lim = (m, j) => m.map((v, k) => { const d = (pb[k] - pa[k]) / h; if (d * v < 0 || Math.abs(d) < 1e-9) return Math.abs(d) < 1e-9 ? 0 : 0; return Math.sign(v) * Math.min(Math.abs(v), 3 * Math.abs(d)); });
  const ma = lim(tan(i)), mb = lim(tan(i + 1)), u2 = u * u, u3 = u2 * u; return pa.map((v, m) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * ma[m] + (-2 * u3 + 3 * u2) * pb[m] + (u3 - u2) * h * mb[m]); };
const camSmooth = (K, f) => { const pos = herm(K, f, (k) => k.pos), dir = herm(K, f, (k) => { const d = sub(k.look, k.pos), l = Math.hypot(...d); return [...mul(d, 1 / l), Math.log(l)]; });
  const dn = norm(dir.slice(0, 3)), L = Math.exp(dir[3]); return { pos, look: add3(pos, mul(dn, L)), fov: herm(K, f, (k) => [k.fov])[0], roll: 0 }; };
const PAPER = [[158, 176, 'hook', 'hook'], [262, 280, 'isl', 'isl']];
const camRaw = (f) => { if (typeof window !== 'undefined' && window.__CAM) return { roll: 0, near: 0.05, far: 12000, ...window.__CAM }; const S = shotAt(f), id = S.id; let c = null;
  for (const [a, b, k, w] of PAPER) if (f >= a && f <= b) { const fov = fovZ(f, a, b, 50, 36); const deskSide = (a === 158) ? S.sets.includes('desk') : S.sets.includes('desk'); c = deskSide ? alignI(k, 50, fov) : { ...AER[w], fov, roll: 0 }; }
  if (!c) c = camSmooth(SEQ[id], f);
  c = { pos: c.pos.slice(), look: c.look.slice(), fov: c.fov, roll: c.roll || 0 }; const desk = S.sets.includes('desk'); c.near = desk ? 0.004 : 0.1; c.far = desk ? 80 : 12000; return c; };
const camAt = (f) => { const c = camRaw(f); c.flash = 0; c.zb = 0; c.iris = 0; c.mb = [0, 0];
  if (f > 0 && shotAt(f - 1).id === shotAt(f).id) { const p = camRaw(f - 1), F1 = norm(sub(c.look, c.pos)), F0 = norm(sub(p.look, p.pos)), R = norm(cross(F1, [0, 1, 0])), U = cross(R, F1);
    const th = Math.tan(c.fov * Math.PI / 360), dF = sub(F1, F0); let mx = dot(dF, R) / (th * 0.5625) * 0.5 * 0.8, my = dot(dF, U) / th * 0.5 * 0.8; const l = Math.hypot(mx, my), cap = 0.016; if (l > 0.003) { const s = Math.min(l, cap) / l; c.mb = [-mx * s, -my * s]; } }
  c.shadowAt = c.look; if (dist(c.pos, c.look) > 80) c.shadowAt = add3(c.pos, mul(norm(sub(c.look, c.pos)), 70)); return c; };
const dofAt = (f) => { const S = shotAt(f), Cm = camAt(f); let k = 0; const focus = dist(Cm.pos, Cm.look); const inTr = DISS0.some(([a, b]) => f >= a - 2 && f <= b + 2);
  if (!inTr) { if (S.sets.includes('desk')) k = 1.7; if (S.id === 'lab') k = 1.2; if (S.id === 'indep' && f < 1040) k = 1.4; if (S.id === 'civic') k = 1.2; if (S.id === 'end' && f < 2050) k = 1.6; } return { focus, cinf: k, near: 1 }; };

// ---------- world state ----------
const worldAt = (f) => { const S = shotAt(f), id = S.id, W = { sets: S.sets }; W.dust = 0.04; W.mote = 0.012; W.moteBox = 14; W.moteCol = '#fff0dc'; W.fall = 0.02; W.wind = [0.4, 0.02, 0.1];
  if (S.sets.includes('desk')) { const D = { pins: {}, route: {} }; const pin = (k, a) => M.back(clamp((f - a) / 10), 1.7);
    if (id === 'desk1') { D.pins.nauru = pin('n', 200); D.coins = 0; D.safe = 0; }
    if (id === 'desk2') { D.pins = { nauru: 1, aus: pin('a', 660), nz: pin('z', 672), jp: pin('j', 684) }; D.route = { au: sm(f, 664, 700), nz: sm(f, 676, 712), jp: sm(f, 688, 730) }; }
    if (id === 'desk3') { D.pins = { nauru: 1 }; D.pod = sm(f, 1118, 1200); }
    if (id === 'fund') { D.pins = { nauru: 1 }; D.safe = 1; D.coins = 0.05 + 0.95 * sm(f, 1380, 1520); }
    if (id === 'broke') { D.pins = { nauru: 1 }; D.safe = 1; D.coins = 1; D.drain = sm(f, 1840, 1925); }
    W.desk = D; W.dust = 0.12; W.mote = 0.004; W.moteBox = 2; W.moteCol = '#ffe8c8'; }
  if (S.sets.includes('isl')) { const I = { mine: 0.3, dig: 0, hold: 0, nauruCo: 0, flag: 1 };
    if (id === 'hook') I.mine = 0.55; if (id === 'drive') { I.mine = 0.2; I.hero = heroU(f); } if (id === 'mine1') { I.mine = 0.08 + 0.17 * sm(f, 812, 912); I.dig = 1; I.hold = sm(f, 830, 905); I.flag = 0; }
    if (id === 'indep') { I.traffic = 0; I.mine = 0.25; I.dig = f > 1000 ? 1 : 0; I.nauruCo = f > 1000 ? 1 : 0; I.flag = sm(f, 955, 1000); }
    if (id === 'civic') { I.mine = 0.35; I.traffic = 0; } if (id === 'mine2') { I.mine = 0.35 + 0.45 * sm(f, 1556, 1640); I.dig = f < 1660 ? 1 : 0; } if (id === 'end') I.mine = 0.82; W.isl = I; }
  if (S.sets.includes('lab')) W.lab = { layer: 0.05 + 0.7 * sm(f, 380, 530), harden: sm(f, 545, 625) };
  const T3 = {}, pk = (k) => 0.4 + 0.6 * M.back(clamp(k), 1.8);
  const Cm = camAt(f), fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), th = Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625;
  const inFrame = (p, half) => { const d = sub(p, Cm.pos), z = dot(d, fw); if (z < 1) return 0; const x = Math.abs(dot(d, rt) / (z * tw)) + half / (z * tw), y = Math.abs(dot(d, up) / (z * th)) + 0.4 * half / (z * th); return (1 - sm(x, 0.82, 0.92)) * (1 - sm(y, 0.84, 0.94)); };
  const t3 = (id_, a, b, p, extra = {}) => { if (f < a || f > b) return; const half = (extra.half ?? 10); const k = sm(f, a, a + 12) * (1 - sm(f, b - 10, b)) * inFrame(p, half); if (k < 0.002) return; T3[id_] = { k, p, bill: true, pop: pk(k), ext: k, ...extra }; };
  if (id === 'hook') t3('nauru', 10, 120, [0, 110, 0], { half: 110 });
  if (id === 'lab') { t3('guano', 450, 540, LB(-4, 24, 6), { half: 10 }); t3('phos', 560, 640, LB(4, 24, 6), { half: 16 }); }
  if (id === 'mine2') t3('pct', 1592, 1650, [0, 120, 0], { half: 110 });
  W.t3 = T3; return W; };

// ---------- cast ----------
const R = (T, who, o, pos, extra = {}) => ({ key: (typeof who === 'string' ? who : JSON.stringify(who)) + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], s: 1, ...extra });
const life = (f, seed, k = 1) => { const i = idle(f, seed); return { tilt: q(i.tilt * k, 1), headTilt: q(i.headTilt * k, 1), bob: q(i.bob * 0.5, 3), blink: blinkAt(f, seed) }; };
const person = (T, f, who, seed, pos, o = {}, extra = {}) => { const o2 = { seed, facing: 0, ...life(f, seed), ...o }; return R(T, who, o2, pos, extra); };
const NRW = ['nrA', 'nrB', 'nrC', 'nrD', 'nrE', 'nrF', 'nrKid', 'nrElder'];
const actorsAt = (f, T) => { const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), add = (a, far = 200) => { if (a && dist([a.x, a.y, a.z], Cm.pos) < far) out.push(a); };
  if (id === 'mine1') for (let i = 0; i < 6; i++) { const p = PL(3.25 + (i - 2.5) * 0.008, 394, 0.32); add(person(T, f, i % 3 ? 'worker' : 'boss', 300 + i, p, { R: i % 3 ? 'hang' : 'point', expr: i % 3 ? 'neutral' : 'smile', facing: 0.3 })); }
  if (id === 'indep') for (let i = 0; i < 12; i++) { const p = PL(3.25 + (i - 5.5) * 0.0085, 392.5 + (i % 3) * 1.6, 0.32); const cheer = f > 990; add(person(T, f, NRW[i % 8], 320 + i, p, { R: cheer ? 'up' : 'hang', L: cheer && i % 2 ? 'up' : 'hang', expr: cheer ? 'laugh' : 'smile', facing: i % 2 ? 0.3 : -0.3 }, i % 8 === 6 ? { s: 0.8 } : {})); }
  if (id === 'civic') { for (let i = 0; i < 5; i++) add(person(T, f, 'nrKid', 340 + i, PL(2.3 + (i - 2) * 0.01, 396, 0.32), { R: i % 2 ? 'up' : 'wave', expr: 'laugh', facing: 0.2 }, { s: 0.8 })); add(person(T, f, 'nrE', 346, PL(2.33, 395.5, 0.32), { R: 'point', expr: 'smile', facing: -0.3 })); for (let i = 0; i < 3; i++) add(person(T, f, i ? 'nrElder' : 'nurse', 350 + i, PL(2.5 + (i - 1) * 0.012, 396, 0.32), { R: i ? 'hang' : 'wave', expr: 'grin', facing: 0.2 })); add(person(T, f, 'nrC', 356, PL(2.69, 396, 0.32), { R: 'up', expr: 'laugh', facing: 0.2 })); }
  if (id === 'mine2' && f > 1750) for (let i = 0; i < 14; i++) add(person(T, f, NRW[i % 8], 370 + i, PL(2.62 + i * 0.006, 413 + (i % 3) * 1.2, 0.32), { R: i % 4 === 0 ? 'point' : 'hang', expr: i % 3 ? 'neutral' : 'nervous', facing: 0.4 }, i % 8 === 6 ? { s: 0.8 } : {}), 200);
  if (id === 'end') add(person(T, f, 'nrElder', 390, [150, PLY - 6 + 14, 60], { R: 'hang', expr: 'nervous', facing: 0.4 }), 400);
  return out; };

// ---------- effects + text ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const hud = (Cm, sx, sy, d, s) => { const fw = norm(sub(Cm.look, Cm.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw); const th = Math.tan(Cm.fov * Math.PI / 360) * d, tw = th * 0.5625;
  return Cm.pos.map((v, i) => v + fw[i] * d + rt[i] * sx * tw + up[i] * (sy * th) - up[i] * 1.069 * s); };
const UID = (Cm) => Math.max(3, (Cm.near || 0.05) * 2.5);
const OV = (key, draw, Cm, sx, sy, s, extra = {}) => { const d = UID(Cm), k = d / 3; return FX(key, draw, hud(Cm, sx, sy, d, s * k), s * k, { face: 'cam', over: true, ndSkip: true, fog: false, ...extra }); };
const EXT_ = { plain: [0.12, 0.14, 0.48], hand: [0.1, 0.12, 0.46], label: [0.19, 0.08, 0.48], stamp: [0.13, 0.13, 0.45], card: [0.3, 0.3, 0.47] };
const fxAt = (f, T) => {
  const S = shotAt(f), id = S.id, out = [], Cm = camAt(f), push = (a) => out.push(a);
  const UI = (key, draw, f0, f1, o) => { if (f < f0 || f > f1) return; const { kind = 'label', s = 0.42, inF = 7, outF = 10 } = o; let { sx = 0, sy = 0 } = o;
    const th = 3 * Math.tan(Cm.fov * Math.PI / 360), tw = th * 0.5625, [top, bot, hw] = EXT_[kind];
    let sc = s * (0.84 + 0.16 * M.back(ramp(f, f0, f0 + 10), 1.4)); sc = Math.min(sc, 1.7 * th / (2.25 * (top + bot)), 1.75 * tw / (1.35 * 2 * hw));
    const yMax = 0.9 - top * 2.25 * sc / th, yMin = -0.9 + bot * 2.25 * sc / th, xMax = 0.92 - hw * 1.35 * sc / tw; sy = clamp(sy, yMin, yMax); sx = clamp(sx, -xMax, xMax);
    const alpha = smooth(ramp(f, f0, f0 + inF)) * (1 - smooth(ramp(f, f1 - outF, f1))) * (o.alpha ?? 1); if (alpha <= 0.002) return; push(OV(key, draw, Cm, sx, sy, sc, { ui: true, alpha })); };
  const label = (key, text, f0, f1, sx, sy, s, bg = '#ffd84a', fg = '#241726', sb = '', o = {}) => UI(key, (p) => T.fxLabel(p, text, bg, fg, sb), f0, f1, { sx, sy, s, ...o });
  const stamp = (key, text, f0, f1, sx, sy, col = '#e2363b', o = {}) => UI(key, (p) => T.fxStamp(p, text, col), f0, f1, { kind: 'stamp', sx, sy, s: 0.56, outF: 8, ...o });
  const plain = (key, text, f0, f1, sy, s, col = '#ffffff', sb = '', o = {}) => { const k = clamp((f - f0) / Math.max(1, text.length * 0.9)); UI(key + q(k, 2), (p) => T.fxPlain(p, text, col, k, o.size || 120, sb), f0, f1, { kind: 'plain', sy, s: s * 1.3, inF: 2, ...o }); };
  const hand = (key, text, f0, f1, sy, s, o = {}) => { const k = clamp((f - f0) / 16); UI(key + q(k, 2), (p) => T.fxHand(p, text, '#fff6dc', k), f0, f1, { kind: 'hand', sy, s, ...o }); };
  const stat = (key, big, lab, f0, f1, sy, col = '#ffd84a', o = {}) => { const k = clamp((f - f0) / 12); UI(key + big + q(k, 2), (p) => T.fxStat(p, big, lab, col, k), f0, f1, { kind: 'card', sy, s: o.s ?? 0.62, inF: 4, outF: 8, ...o }); };
  const count = (key, n0, n1, lab, f0, f1, sy, col, fmt = (v) => Math.round(v).toLocaleString('en-US'), o = {}) => { const v = lerp(n0, n1, sm(f, f0 + 2, f0 + Math.min(40, (f1 - f0) * 0.7))); stat(key, fmt(v), lab, f0, f1, sy, col, o); };
  const gauge = (key, lv, title, val, f0, f1, sy, col) => { if (f < f0 || f > f1) return; UI(key + q(lv, 2), (p) => T.fxGauge(p, lv, title, val, col), f0, f1, { kind: 'card', sy, s: 0.48 }); };
  const birds = (n, c, rad, y, sc, f0, f1, seed = 0) => { if (f < f0 || f > f1) return; for (let i = 0; i < n; i++) { const a = (f / 30) * (0.18 + 0.05 * (i % 3)) + i * 2.399 + seed, r = rad * (0.5 + 0.5 * ((i * 0.618) % 1)); const ph = q((f / 30) * 5 + i, 1) % 6.28; push(FX('bd' + i + '_' + q(Math.sin(ph), 1), (p) => T.fxGull(p, ph), [c[0] + Math.cos(a) * r, y + Math.sin(i * 1.7 + f / 40) * 4, c[2] + Math.sin(a) * r], sc, { face: 'cam' })); } };
  if (id === 'hook') { birds(26, [0, 0, 0], 300, 70, 9, 0, 166); stamp('rc', 'RICHEST ON EARTH', 30, 92, 0, -0.45, '#e8b830'); if (f > 92 && f < 128) { const k = clamp((f - 94) / 10); UI('sp' + q(k, 2), (p) => T.fxSplat(p, k), 94, 128, { kind: 'card', sx: 0.1, sy: 0.1, s: 0.9 }); } plain('bp', 'BIRD POOP.', 96, 128, -0.6, 0.5, '#ffffff', '', { size: 120 }); gauge('ro', 1 - sm(f, 132, 156), 'PHOSPHATE LEFT', f > 150 ? 'EMPTY' : '', 130, 166, 0.42, '#e2363b'); }
  if (id === 'desk1') { plain('nr', 'NAURU', 200, 262, 0.76, 0.5, '#ffffff', 'MIDDLE OF THE PACIFIC', { size: 124 }); }
  if (id === 'drive') { const m = Math.round(20 * sm(f, 284, 350)); stat('dr' + m, String(m), 'MINUTES TO DRIVE AROUND', 282, 366, 0.52, '#ffd84a', { s: 0.56 }); label('sz', 'ONE OF THE SMALLEST COUNTRIES', 300, 362, 0, -0.68, 0.44, '#1f6ab8', '#ffffff'); }
  if (id === 'lab') { birds(14, LB(0, 0, 0), 22, 30, 1.4, 368, 647, 1); count('yr', 0, 10000, 'YEARS OF DROPPINGS', 380, 528, 0.56, '#ffffff', (v) => (Math.round(v / 100) * 100).toLocaleString('en-US') + '+', { s: 0.5 }); hand('sl', 'slowly hardening...', 540, 600, -0.66, 0.6); label('fz', 'PHOSPHATE = FERTILISER', 606, 646, 0, -0.68, 0.46, '#c8a050', '#241726', 'ONE OF THE BEST'); }
  if (id === 'desk2') { label('fm', 'FARMERS EVERYWHERE WANTED IT', 700, 768, 0, 0.74, 0.46, '#2f8a4a', '#ffffff'); stat('dc', '1900s', 'FOREIGN COMPANIES MINING', 772, 808, -0.5, '#ffd84a', { s: 0.46 }); }
  if (id === 'mine1') { hand('sh', 'dug up and shipped away', 822, 904, -0.66, 0.6); gauge('hd', sm(f, 830, 905), 'SHIP HOLD', 'LOADING...', 826, 912, 0.46, '#c8a050'); }
  if (id === 'indep') { stat('68', '1968', 'INDEPENDENCE!', 918, 960, 0.52, '#ffc61e'); label('tk', 'NAURU TAKES THE MINES', 1004, 1040, 0, 0.72, 0.48, '#002b7f', '#ffc61e'); plain('mp', 'THE MONEY POURED IN', 1044, 1080, 0.76, 0.46, '#ffd84a', '', { size: 110 });
    if (f > 1040) for (let i = 0; i < 40; i++) { const tt = ((f - 1040) / 30 * 0.9 + i * 0.137) % 1, x = -400 + ((i * 37) % 70) - 35, z = -44 + ((i * 53) % 80) - 40; push(FX('cn' + (i % 4), (p) => T.fxNum(p, '$', '#ffd84a'), [x, 60 - tt * 60, z], 2.4, { face: 'cam' })); } }
  if (id === 'desk3') { label('7', 'BY THE 1970s', 1090, 1130, 0, 0.74, 0.46, '#1e2430', '#ffd84a', 'INCOME PER PERSON'); stamp('2nd', '#2 IN THE WORLD', 1206, 1252, 0, -0.5, '#1f6ab8'); }
  if (id === 'civic') { stamp('fs', 'FREE', 1268, 1290, 0, 0.3, '#2fae4a'); stamp('fh', 'FREE', 1292, 1314, 0, 0.3, '#2fae4a'); stamp('nt', 'NO TAX', 1316, 1344, 0, 0.3, '#e2363b'); }
  if (id === 'fund') { label('tf', 'NATIONAL TRUST FUND', 1360, 1452, 0, 0.74, 0.46, '#1e2430', '#e8c048', 'SAVED FOR THE FUTURE'); count('bn', 0, 1000000000, 'AT ITS PEAK', 1460, 1540, 0.5, '#ffd84a', (v) => '$' + Math.round(v).toLocaleString('en-US') + (v > 999999000 ? '+' : ''), { s: 0.44 }); }
  if (id === 'mine2') { plain('nv', 'THE DIGGERS NEVER STOPPED', 1548, 1590, 0.76, 0.42, '#ffffff', '', { size: 100 }); gauge('mn', 0.35 + 0.45 * sm(f, 1556, 1640), 'ISLAND MINED', Math.round((0.35 + 0.45 * sm(f, 1556, 1640)) * 100) + '%', 1592, 1650, -0.5, '#e2363b');
    label('ls', 'LIMESTONE SPIKES', 1656, 1744, 0, 0.72, 0.5, '#8a8478', '#ffffff', 'NOTHING CAN GROW'); hand('cs', 'squeezed onto the coast', 1758, 1826, -0.66, 0.6); }
  if (id === 'broke') { label('bi', 'BAD INVESTMENTS', 1840, 1880, 0, 0.74, 0.46, '#3a3a44', '#ffffff'); label('co', 'CORRUPTION', 1882, 1922, 0, 0.74, 0.46, '#8a1a1a', '#ffffff'); stat('20', '2000s', '', 1934, 1964, 0.52, '#ffffff', { s: 0.42 }); stamp('br', 'BROKE', 1962, 2008, 0, -0.42, '#e2363b'); }
  if (id === 'end') { hand('sp2', "it didn't just sell its phosphate...", 2018, 2068, -0.66, 0.56); plain('gr', 'IT SOLD THE GROUND', 2074, 2150, 0.76, 0.46, '#ffd84a', 'BENEATH ITS OWN FEET', { size: 110 }); }
  return out; };

export { shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, FPS };
