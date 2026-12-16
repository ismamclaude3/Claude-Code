import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import * as Q from './paint2.js';
import * as Z from './paint3.js';
import * as S4 from './paint4.js';
import * as S5 from './paint5.js';
import * as S6 from './paint6.js';
import { TOTAL, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt } from './story.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 5000);
const rx = (a) => a * Math.PI / 180;
const ANISO = 8;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([105, 105, 105, 255, 190, 190, 190, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const tx = (c, rx_ = 1, ry_ = 1) => { const t = P.tex(c, rx_, ry_); t.anisotropy = ANISO; return t; };
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff', extra = {}) => toon({ map: tx(c, rx_, ry_), color, ...extra });
const clampTex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; };
const glowM = (col, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: col }); m.color.multiplyScalar(k); m.userData.glow = k; return m; }; // HDR emissive for bloom
const M = {
  brickR: texM(Q.bricks(21, 10, 52, 42)), brickT: texM(Q.bricks(22, 30, 36, 60)), brickD: texM(Q.bricks(23, 6, 40, 30)),
  clapB: texM(Q.clapboard(25, 205, 28, 66)), clapG: texM(Q.clapboard(26, 140, 24, 62)), clapW: texM(Q.clapboard(27, 40, 20, 86)), clapR: texM(Q.clapboard(28, 8, 40, 52)), clapY: texM(Q.clapboard(29, 44, 50, 70)),
  stoneW: texM(Z.stoneWall()), cobble: texM(Z.cobbles()), wharf: texM(Z.wharf()), plank: texM(P.planks(1)), beam: texM(P.beam(2)), roof: texM(P.roof(9)), panel: texM(Q.woodPanel()), wallpaper: texM(Q.wallpaper()),
  sand: texM(Z.sand()), sandW: texM(Z.sand(52, 0.82)), grass: texM(P.grass(6)), seabed: texM(Z.seabed()), pumice: texM(Z.pumice()), bark: texM(Z.bark()),
  hullW: texM(Z.hullSteel(), 1, 1, '#ffffff', { side: THREE.DoubleSide }), hullWood: texM(Z.hullWood(), 1, 1, '#ffffff', { side: THREE.DoubleSide }), hullBoat: toon({ color: '#f1ece0', side: THREE.DoubleSide }),
  deckS: texM(Z.steelDeck()), deckW: texM(P.planks(4)), sail: texM(Z.sailcloth(), 1, 1, '#ffffff', { side: THREE.DoubleSide }), rope: texM(Z.rope()),
  plaster: texM(Z.plaster()), plasterB: texM(Z.plaster(60, [210, 12, 78])), carpet: texM(Z.carpet()), stone: texM(Z.gravestone()),
  glass: toon({ map: tx(Q.glass()), color: '#ffffff' }), glassDark: toon({ map: tx(Q.glass(31, '#7aa0c0')), color: '#bcc8d4' }),
  white: toon({ color: '#f4f1ea' }), offW: toon({ color: '#e8e4da' }), trimW: toon({ color: '#f1ece0' }), stoneTrim: toon({ color: '#e2d6bc' }), trimG: toon({ color: '#2f5a44' }), trimR: toon({ color: '#7a2c26' }), trimB: toon({ color: '#2c3e5c' }),
  iron: toon({ color: '#3a3a3e' }), ironL: toon({ color: '#6a6a70' }), metal: toon({ color: '#9aa1a8' }), brass: toon({ color: '#d4a84a' }), wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4e3320' }), woodL: toon({ color: '#a07a50' }),
  door: toon({ color: '#5a3a24' }), black: toon({ color: '#202024' }), red: toon({ color: '#b8282b' }), orange: toon({ color: '#ff7a1a' }), yellow: toon({ color: '#f2c230' }), navy: toon({ color: '#1f3a66' }), blue: toon({ color: '#2f6fae' }),
  trunk: toon({ color: '#6a4a32' }), leaf: toon({ color: '#5f9a3e' }), leafD: toon({ color: '#4b7f34' }), leafL: toon({ color: '#79b04a' }), rock: toon({ color: '#8a857a' }), rockD: toon({ color: '#5f5a52' }),
  green: toon({ color: '#3f7a3a' }), terracotta: toon({ color: '#c46a3e' }), parchRoll: toon({ color: '#e6d3a0' }), grey: toon({ color: '#8a9096' }), greyD: toon({ color: '#4a5058' }), plastic: toon({ color: '#2a2e34' }),
  lampOn: glowM('#fff1b8', 2.6), winLit: glowM('#ffc864', 1.8), deckLamp: glowM('#fff4d0', 3.0), redLamp: glowM('#ff4030', 2.5), greenLamp: glowM('#40ff70', 2.5), screenG: glowM('#7ef0ff', 1.6),
  lens: glowM('#fff6d0', 1.5), seat: toon({ color: '#5a2f22' }), tire: toon({ color: '#1c1c1e' }),
};
const leafM = (() => { const m = toon({ map: tx(Z.palmFrond()), side: THREE.DoubleSide, alphaTest: 0.5, transparent: false }); return m; })();

// ---------- ink / normal-depth contract (instancing aware) ----------
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vec4 p = vec4(position,1.); vec3 nn = normal;
    #ifdef USE_INSTANCING
    p = instanceMatrix * p; nn = mat3(instanceMatrix) * nn;
    #endif
    vN = normalize(normalMatrix*nn); vec4 mv = modelViewMatrix*p; vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const ndAlpha = (map) => new THREE.ShaderMaterial({ uniforms: { map: { value: map } }, side: THREE.DoubleSide,
  vertexShader: `varying vec2 vUv; varying vec3 vN; varying float vD; void main(){ vUv=uv; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; vec3 n = normalize(vN); if(!gl_FrontFacing) n=-n; gl_FragColor=vec4(n*.5+.5,vD); }` });
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m);
  if (mat && mat.alphaTest > 0 && mat.map) m.userData.nd = ndAlpha(mat.map);
  return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};
const cyl = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);
const plane = (w, h, mat, x, y, z, rotX = 0, rotY = 0, parent = scene, opts = {}) => { const m = add(new THREE.PlaneGeometry(w, h), mat, x, y, z, parent, { cast: false, ...opts }); m.rotation.set(rotX, rotY, 0); return m; };
const ground = (w, d, mat, x, z, y = 0, tile = 2, parent = scene) => { const g = new THREE.PlaneGeometry(w, d); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * d / tile); const m = add(g, mat, x, y, z, parent, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
const INST = new Map(), _o = new THREE.Object3D(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
const inst = (key, geo, mat, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, rxx = 0, rzz = 0, parentM = null, group = null) => {
  let e = INST.get(key); if (!e) { e = { geo, mat, list: [], group }; INST.set(key, e); }
  _o.position.set(x, y, z); _o.rotation.set(rxx, ry, rzz); _o.scale.set(sx, sy, sz); _o.updateMatrix();
  e.list.push(parentM ? parentM.clone().multiply(_o.matrix) : _o.matrix.clone());
};
const flushInst = (parent = scene) => { const out = []; for (const [, e] of INST) { const im = new THREE.InstancedMesh(e.geo, e.mat, e.list.length); e.list.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = true; im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); (e.group || parent).add(im); out.push(im); } INST.clear(); return out; };
const frameM = (x, z, ry, y = 0) => { _o.position.set(x, y, z); _o.rotation.set(0, ry, 0); _o.scale.set(1, 1, 1); _o.updateMatrix(); return _o.matrix.clone(); };
/** thin cylinder between two points (rigging, ropes, legs) */
const lineGeo = cyl(1, 1, 1, 5); lineGeo.translate(0, 0.5, 0);
const line3 = (a, b, r, mat, parent, key = null) => { _v.set(...b).sub(_v2.set(...a)); const L = _v.length(); _q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), _v.normalize());
  const m = new THREE.Mesh(lineGeo, mat); m.position.set(...a); m.quaternion.copy(_q); m.scale.set(r, L, r); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
const group = (x = 0, y = 0, z = 0, parent = scene, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 }, stars: { value: 0 }, moon: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize, stars, moon; varying vec3 vP;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir));
      c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s)*(1.+moon*1.5) + (.35-moon*.25)*pow(max(s,0.), 14.)*step(.0001,sunSize));
      if (stars > 0.) { vec2 q = vec2(atan(vP.z, vP.x)*160., vP.y*320.); vec2 id = floor(q); float st = step(.987, h21(id)) * smoothstep(.05,.45,vP.y) * (.5+.5*h21(id+3.)); c += vec3(st*stars*1.4); }
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3.2; sun.shadow.blurSamples = 16;
scene.add(sun); scene.add(sun.target);
const pl = [0, 1, 2, 3, 4, 5].map(() => { const l = new THREE.PointLight('#ffd9a0', 0, 18, 1.6); scene.add(l); return l; });
// two shadow-casting spot lights for practical lamps (pendants, windows, desk lamps)
const SPOTS = [0, 1].map(() => { const s = new THREE.SpotLight('#ffe0b0', 0, 20, 0.6, 0.6, 1.4); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.02; s.shadow.radius = 4; s.shadow.blurSamples = 12; s.shadow.camera.near = 0.2; s.shadow.camera.far = 30; scene.add(s); scene.add(s.target); return s; });
scene.fog = new THREE.Fog('#ffffff', 60, 900);

// =====================================================================================
// ---------- world ----------
// =====================================================================================
const SET = {};
const tiled = (canvas, tu, tv, bump = 0, color = '#ffffff', extra = {}) => { const t = tx(canvas, 1, 1); const m = toon({ map: t, color, ...(bump ? { bumpMap: t, bumpScale: bump } : {}), ...extra }); m.userData.tile = [tu, tv]; return m; };
const wb = (x0, x1, y0, y1, z0, z1, mats, parent = scene, opts = {}) => {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2, g = box(w, h, d), pos = g.attributes.position, uv = g.attributes.uv, nrm = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) { const f = Math.floor(i / 4), m = Array.isArray(mats) ? mats[f] : mats, [tu, tv] = (m && m.userData.tile) || [2, 2];
    const X = pos.getX(i) + cx, Y = pos.getY(i) + cy, Z = pos.getZ(i) + cz, ax = Math.abs(nrm.getX(i)), ay = Math.abs(nrm.getY(i));
    if (ax > 0.5) uv.setXY(i, Z / tu, Y / tv); else if (ay > 0.5) uv.setXY(i, X / tu, Z / tv); else uv.setXY(i, X / tu, Y / tv); }
  return add(g, mats, cx, cy, cz, parent, opts); };
const F6 = (px, nx, py, ny, pz, nz) => [px, nx, py, ny, pz, nz];
const MT = {
  snow: tiled(S6.snow(1), 12, 12, 0.6), snowD: tiled(S6.snow(2, '#e2eaf2'), 8, 8, 0.6), ballast: tiled(S6.ballast(2), 3, 3, 1.0), dirt: tiled(S6.dirt(3), 6, 6, 0.8), grassS: tiled(S5.grass(16, '#7a9a48'), 10, 10, 0),
  ice: tiled(S6.ice(4), 60, 60, 0.4, '#ffffff', { side: THREE.DoubleSide }), rock: tiled(S6.rock(6), 6, 6, 1.2), rockS: tiled(S6.rock(7, '#9a9590'), 8, 8, 1.2), conc: tiled(S4.concrete(5), 4, 4, 0.5),
  plat: tiled(S5.asphalt(15, '#6a6a70'), 4, 4, 0.5), sleeper: toon({ color: '#4a3a30' }), rail: toon({ color: '#9aa0a8' }), railD: toon({ color: '#5a4a40' }),
  carEnd: toon({ color: '#7a2424' }), roofC: toon({ color: '#9aa0a8' }), under: toon({ color: '#2a2a2e' }), wheel: toon({ color: '#3a3a3e' }), loco: toon({ color: '#b8282b' }), locoD: toon({ color: '#7a1c1e' }),
  winLit: glowM('#ffcf7a', 1.9), lamp: glowM('#fff0c8', 3.0), lampW: glowM('#e8f0ff', 2.6), redL: glowM('#ff4030', 3), white: toon({ color: '#f4f2ea' }), stoneW: toon({ color: '#e8e2d4' }),
  pine: toon({ color: '#244a34', flatShading: true }), pineS: toon({ color: '#f2f6fa', flatShading: true }), birchCrown: toon({ color: '#9a7a5a', flatShading: true }), birchT: toon({ map: tx(S6.birchBark(), 1, 1) }),
  tent: toon({ color: '#d8ccb0', side: THREE.DoubleSide }), wood: toon({ color: '#7a5434' }), woodD: toon({ color: '#4e3320' }), black: toon({ color: '#1e1e22' }), brass: toon({ color: '#d4a84a' }), iron: toon({ color: '#3a3a3e' }),
};
const SIDE = tiled(S6.carSide(7), 1, 1, 0.3); SIDE.userData.tile = null; const SIDEm = toon({ map: clampTex(S6.carSide(7)) });

// ---------------- track ----------------
const track = (parent, x0, x1, z = 0, k = '') => { wb(x0, x1, 0, 0.35, z - 2.1, z + 2.1, MT.ballast, parent, { cast: false });
  for (let x = x0 + 0.3; x < x1; x += 0.65) inst('slp' + k + parent.id, box(1, 1, 1), MT.sleeper, x, 0.42, z, 0, 0.24, 0.14, 2.6, 0, 0, null, parent);
  const rails = []; for (const s of [-0.76, 0.76]) { const r = add(box(1, 0.15, 0.08), MT.rail, 0, 0.56, z + s, parent); r.userData.x0 = x0; r.position.x = (x0 + x1) / 2; r.scale.x = x1 - x0; rails.push(r); } return rails; };
// ---------------- the train ----------------
const CARL = 24, GAP = 0.7;
const makeTrain = (parent, n = 10) => { const T_ = group(0, 0, 0, parent); T_.userData.lit = [];
  // locomotive (front at local x = 0, cars trail toward -x)
  const L = group(-9, 0, 0, T_); const LF = toon({ map: clampTex(S6.locoFront()) });
  add(box(17, 3.4, 3.2), [LF, MT.loco, MT.roofC, MT.under, MT.loco, MT.loco], 0, 2.95, 0, L); add(box(17, 0.5, 3.25), MT.white, 0, 2.15, 0, L);
  add(box(16, 0.6, 2.8), MT.under, 0, 1.0, 0, L); for (const x of [-5.5, 5.5]) { add(box(3.6, 0.7, 2.6), MT.under, x, 0.7, 0, L); for (const xx of [-1.1, 1.1]) for (const z of [-0.75, 0.75]) add(cyl(0.5, 0.5, 0.18, 14), MT.wheel, x + xx, 0.52, z, L).rotation.x = Math.PI / 2; }
  for (const z of [-0.9, 0.9]) { const hl = add(new THREE.CircleGeometry(0.2, 14), MT.lamp, 8.52, 1.75, z, L, { cast: false }); hl.rotation.y = Math.PI / 2; T_.userData.lit.push(hl); }
  const top = add(new THREE.CircleGeometry(0.22, 14), MT.lamp, 8.52, 4.2, 0, L, { cast: false }); top.rotation.y = Math.PI / 2; T_.userData.lit.push(top);
  for (const x of [-3, 3]) { line3([x - 1, 4.7, 0], [x, 5.6, 0], 0.04, MT.iron, L); line3([x + 1, 4.7, 0], [x, 5.6, 0], 0.04, MT.iron, L); add(box(1.4, 0.06, 0.6), MT.iron, x, 5.62, 0, L); }
  // cars
  for (let i = 0; i < n; i++) { const C = group(-17.7 - GAP - i * (CARL + GAP) - CARL / 2, 0, 0, T_);
    add(box(CARL - 0.4, 3.3, 3.2), [MT.carEnd, MT.carEnd, MT.roofC, MT.under, SIDEm, SIDEm], 0, 2.9, 0, C); const rf = add(new THREE.CylinderGeometry(1.62, 1.62, CARL - 0.5, 18, 1, false, 0, Math.PI), MT.roofC, 0, 4.55, 0, C); rf.rotation.z = Math.PI / 2; rf.scale.set(0.28, 1, 1);
    add(box(CARL - 1.5, 0.55, 2.7), MT.under, 0, 1.0, 0, C); for (const x of [-8.6, 8.6]) { add(box(3.2, 0.6, 2.5), MT.under, x, 0.7, 0, C); for (const xx of [-1, 1]) for (const z of [-0.75, 0.75]) add(cyl(0.46, 0.46, 0.16, 12), MT.wheel, x + xx, 0.5, z, C, { cast: false }).rotation.x = Math.PI / 2; }
    add(box(0.8, 2.8, 2.4), MT.under, CARL / 2 + 0.05, 2.8, 0, C, { cast: false });
    for (let w = 0; w < 11; w++) { const u0 = (170 + w * 162 + 60) / 2048, x = (u0 - 0.5) * (CARL - 0.4); for (const s of [-1, 1]) { const g2 = add(new THREE.PlaneGeometry(1.3, 1.1), MT.winLit, s > 0 ? -x : x, 3.33, s * 1.605, C, { cast: false }); if (s < 0) g2.rotation.y = Math.PI; g2.userData.ndSkip = true; T_.userData.lit.push(g2); } } }
  T_.userData.len = 17.7 + n * (CARL + GAP); return T_; };
const setLit = (T_, on) => T_.userData.lit.forEach((m) => (m.visible = on));
// ---------------- trees ----------------
const pineT = (key, x, z, s, parent, snowy = true) => { inst('pt' + key, cyl(0.12, 0.2, 1.6, 6), M.trunk, x, 0.8 * s, z, 0, s, s, s, 0, 0, null, parent);
  for (let k = 0; k < 3; k++) { const y = (1.4 + k * 1.15) * s, r = (1.5 - k * 0.38) * s; inst('pc' + key, new THREE.ConeGeometry(1, 1.6, 7), MT.pine, x, y + 0.8 * s, z, k, r, 1.6 * s * 0.9, r, 0, 0, null, parent);
    if (snowy) inst('ps' + key, new THREE.ConeGeometry(1, 0.6, 7), MT.pineS, x, y + 1.45 * s, z, k, r * 0.62, 0.6 * s, r * 0.62, 0, 0, null, parent); } };
const birchT = (key, x, z, s, parent) => { inst('bt' + key, cyl(0.1, 0.14, 5, 6), MT.birchT, x, 2.5 * s, z, 0, s, s, s, 0, 0, null, parent); inst('bc' + key, new THREE.IcosahedronGeometry(1.2, 0), MT.birchCrown, x, 5.2 * s, z, x, s * 1.1, s * 1.6, s * 1.1, 0, 0, null, parent); };
const forest = (key, parent, x0, x1, zA, zB, n, seed, mix = 0.5, snowy = true, clear = null) => { const r = P.rng(seed); for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = zA + r() * (zB - zA), s = 0.8 + r() * 0.8; if (clear && clear(x, z)) continue; if (r() < mix) pineT(key, x, z, s * 1.4, parent, snowy); else birchT(key, x, z, s * 1.2, parent); } };

// ======== GLOBE (space) ========
const GL = group(0, 0, -6000); SET.globe = GL; const GR = 10;
const geo = (lon, lat, r = GR) => { const th = (90 - lat) * Math.PI / 180, ph = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.cos(ph) * Math.sin(th), r * Math.cos(th), r * Math.sin(ph) * Math.sin(th)); };
{ const earth = add(new THREE.SphereGeometry(GR, 96, 64), toon({ map: clampTex(S6.worldMap()) }), 0, 0, 0, GL); earth.material.map.anisotropy = ANISO; GL.userData.earth = earth;
  const cl = add(new THREE.SphereGeometry(GR * 1.012, 64, 40), new THREE.MeshLambertMaterial({ map: clampTex(S6.cloudMap()), transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0, GL, { cast: false }); cl.userData.ndSkip = true; GL.userData.clouds = cl;
  const atm = add(new THREE.SphereGeometry(GR * 1.06, 64, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float k = pow(1. - abs(dot(vN, vV)), 3.); gl_FragColor = vec4(vec3(.35,.65,1.)*k*1.6, 1.); }` }), 0, 0, 0, GL, { cast: false }); atm.userData.ndSkip = true;
  // route tube + city pins + mini train
  const pts = []; for (let i = 0; i < S6.ROUTE.length - 1; i++) { const [a0, b0] = S6.ROUTE[i], [a1, b1] = S6.ROUTE[i + 1]; for (let k = 0; k < 8; k++) { const t = k / 8; pts.push(geo(a0 + (a1 - a0) * t, b0 + (b1 - b0) * t, GR * 1.004)); } } pts.push(geo(...S6.ROUTE[S6.ROUTE.length - 1], GR * 1.004));
  const curve = new THREE.CatmullRomCurve3(pts); GL.userData.curve = curve; const rt = add(new THREE.TubeGeometry(curve, 600, 0.06, 8), glowM('#ff4a3a', 2.4), 0, 0, 0, GL, { cast: false }); rt.userData.ndSkip = true; GL.userData.route = rt; rt.geometry.setDrawRange(0, 0);
  const rtS = add(new THREE.TubeGeometry(curve, 600, 0.13, 8), new THREE.MeshBasicMaterial({ color: '#ff6a40', transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, 0, GL, { cast: false }); rtS.userData.ndSkip = true; GL.userData.routeS = rtS; rtS.geometry.setDrawRange(0, 0);
  for (const [lo, la] of [S6.ROUTE[0], S6.ROUTE[S6.ROUTE.length - 1]]) { const p0 = geo(lo, la, GR), n0 = p0.clone().normalize(); const pin = group(p0.x, p0.y, p0.z, GL); pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n0);
    add(new THREE.ConeGeometry(0.09, 0.32, 14), toon({ color: '#e2363b' }), 0, 0.16, 0, pin).rotation.x = Math.PI; add(new THREE.SphereGeometry(0.12, 16, 12), toon({ color: '#e2363b' }), 0, 0.36, 0, pin); add(new THREE.SphereGeometry(0.05, 10, 8), M.white, 0, 0.38, 0.09, pin); }
  const mt = group(0, 0, 0, GL); GL.userData.mini = mt; add(box(0.34, 0.12, 0.12), toon({ color: '#b8282b' }), 0, 0.08, 0, mt); add(box(0.6, 0.11, 0.11), toon({ color: '#8e2a2a' }), -0.5, 0.075, 0, mt); add(box(0.6, 0.11, 0.11), toon({ color: '#8e2a2a' }), -1.12, 0.075, 0, mt);
  // stars
  const sg = new THREE.BufferGeometry(), sp = new Float32Array(3000 * 3), r = P.rng(7); for (let i = 0; i < 3000; i++) { const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(600 + r() * 200); sp.set([v.x, v.y, v.z], i * 3); }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); const st = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 1.6, sizeAttenuation: false })); st.userData.ndSkip = true; GL.add(st); }

// ======== MOSCOW: snowy night terminus with onion-dome towers ========
const MO = group(6000, 0, 0); SET.moscow = MO;
{ ground(1600, 1600, MT.snow, 0, 0, -0.02, 8, MO); track(MO, -160, 900, 0, 'a'); track(MO, -160, 900, -6.5, 'b'); track(MO, -160, 400, 8.5, 'c');
  wb(-130, 70, 0, 1.1, 2.2, 6.9, F6(MT.conc, MT.conc, MT.plat, MT.conc, MT.conc, MT.conc), MO); wb(-130, 70, 1.1, 1.12, 2.25, 2.55, toon({ color: '#f2c230' }), MO, { cast: false });
  // canopy + lamps
  for (let x = -124; x <= 64; x += 8) { inst('cpc', box(1, 1, 1), MT.iron, x, 3.2, 4.6, 0, 0.18, 4.2, 0.18, 0, 0, null, MO); }
  wb(-128, 68, 5.2, 5.45, 1.6, 7.6, F6(MT.iron, MT.iron, MT.snowD, MT.iron, MT.iron, MT.iron), MO);
  MO.userData.lamps = []; for (let x = -120; x <= 60; x += 12) { add(new THREE.SphereGeometry(0.18, 10, 8), MT.lamp, x, 4.9, 4.6, MO, { cast: false }); MO.userData.lamps.push([6000 + x, 4.9, 4.6]); }
  // departure sign
  plane(6, 1.1, toon({ map: clampTex(S6.signBoard('MOSCOW → VLADIVOSTOK', '#1f3a66', '#ffd84a')) }), 10, 4.4, 2.25, 0, 0, MO);
  // terminus building with two onion-dome towers
  const FAC = toon({ map: clampTex(S6.facade(8, '#e8d8b8', '#f4efe4', 3, 9, 0.75)) }); wb(-170, -140, 0, 16, -18, 22, F6(FAC, M.stoneTrim, MT.snowD, M.stoneTrim, M.stoneTrim, M.stoneTrim), MO);
  const DOME = toon({ map: tx(S6.domeStripes('#2f8a5a', '#f2c230'), 1, 1) }), DOME2 = toon({ map: tx(S6.domeStripes('#c0392b', '#f4efe4'), 1, 1) });
  const onion = (x, y, z, s, m, parent) => { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector2(Math.max(0.001, Math.sin(t * Math.PI) * (1.1 - t * 0.6) * (t < 0.5 ? 1.15 : 1) * (1 - t * t * 0.9)), t * 2.4)); }
    const d = add(new THREE.LatheGeometry(pts, 20), m, x, y, z, parent); d.scale.setScalar(s); add(cyl(0.04 * s, 0.04 * s, 1.2 * s, 6), MT.brass, x, y + 2.9 * s, z, parent); add(box(0.5 * s, 0.06 * s, 0.06 * s), MT.brass, x, y + 3.1 * s, z, parent); return d; };
  for (const z of [-14, 18]) { wb(-162, -148, 0, 24, z - 4, z + 4, M.stoneTrim, MO); wb(-160, -150, 24, 30, z - 3, z + 3, M.stoneTrim, MO); onion(-155, 30, z, 3.0, z < 0 ? DOME : DOME2, MO); for (const y of [8, 14, 20]) plane(2.6, 3.4, MT.winLit, -147.9, y, z, 0, Math.PI / 2, MO); }
  const clk = add(cyl(2.2, 2.2, 0.3, 28), M.white, -139.8, 12.5, 2, MO); clk.rotation.z = Math.PI / 2; add(new THREE.TorusGeometry(2.25, 0.18, 8, 28), MT.brass, -139.7, 12.5, 2, MO).rotation.y = Math.PI / 2;
  // city: blocks with lit windows + a cathedral with colourful domes
  const wins = [0, 1, 2, 3].map((i) => toon({ map: tx(S6.winTex(20 + i, ['#6a5e5a', '#5a6270', '#7a6a5a', '#4e5664'][i], 0.5), 1, 1), emissive: new THREE.Color('#000000') }));
  const r = P.rng(31); for (let i = 0; i < 140; i++) { const a = r() * Math.PI * 2, d = 90 + r() * 500, x = -40 + Math.cos(a) * d, z = Math.sin(a) * d - (r() < 0.6 ? 120 : 0); if (Math.abs(z) < 30 && x > -200) continue; const h = 12 + r() * 40, w = 14 + r() * 20;
    const bm = wins[i % 4]; const b = wb(x - w / 2, x + w / 2, 0, h, z - w / 2, z + w / 2, F6(bm, bm, MT.snowD, bm, bm, bm), MO); }
  const CAT = group(120, 0, -160, MO); wb(-14, 14, 0, 14, -14, 14, toon({ color: '#b8483a' }), CAT); const ds = [DOME, DOME2, toon({ map: tx(S6.domeStripes('#2f6fae', '#f4efe4'), 1, 1) }), toon({ map: tx(S6.domeStripes('#f2c230', '#2f8a5a'), 1, 1) })];
  [[0, 0, 4.5, 30], [-9, -9, 3, 22], [9, -9, 3, 22], [-9, 9, 3, 22], [9, 9, 3, 22]].forEach(([x, z, s, h], i) => { wb(x - s * 0.8, x + s * 0.8, 14, h, z - s * 0.8, z + s * 0.8, toon({ color: i ? '#c8a050' : '#d8c8a8' }), CAT); onion(x, h, z, s, ds[i % 4], CAT); });
  for (let i = 0; i < 40; i++) pineT('mo', -60 + r() * 300, 24 + r() * 60, 1.2 + r(), MO); }
const TRAIN_MO = makeTrain(MO, 10), TRAIN_PARK = makeTrain(MO, 8); TRAIN_PARK.position.set(30, 0, -6.5);

// ======== LINE: 1891 construction camp -> Urals border -> endless taiga -> tunnel ========
const LN = group(0, 0, 6000); SET.line = LN;
const LGROUND = toon({ map: tx(S6.snow(3), 1, 1) }); LGROUND.userData.tile = [12, 12];
{ const g = ground(9000, 9000, MT.snow, 0, 0, -0.03, 8, LN); LN.userData.ground = g;
  LN.userData.rails = track(LN, -1600, 3200, 0, 'l');
  // gravel bed only, the stretch the 1891 workers have not reached yet
  // hills (Urals) + far ridges
  const r = P.rng(41); for (let i = 0; i < 40; i++) { const x = -1200 + r() * 3600, z = (r() < 0.5 ? -1 : 1) * (60 + r() * 600); const h = add(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), MT.snowD, x, -2, z, LN, { cast: false }); h.scale.set(60 + r() * 120, 18 + r() * 40, 50 + r() * 100); }
  for (let i = 0; i < 24; i++) { const a = r() * Math.PI * 2, d = 1600 + r() * 1200; const h = add(new THREE.ConeGeometry(1, 1, 7), MT.rockS, Math.cos(a) * d, -2, Math.sin(a) * d, LN, { cast: false }); h.scale.set(260 + r() * 200, 120 + r() * 140, 260); h.position.y = h.scale.y / 2 - 4; }
  // forests: Ural slopes, then dense taiga to the horizon
  const clr = (x, z) => (x > -440 && x < -60 && Math.abs(z) < 55) || (x > -60 && Math.abs(z) < 13) || (x > 150 && x < 300 && Math.abs(z) < 40);
  forest('L', LN, -700, 900, 6, 140, 5200, 5, 0.6, true, clr); forest('L', LN, -700, 900, -140, -6, 5200, 6, 0.6, true, clr); forest('L', LN, -1400, 3200, 140, 700, 3200, 7, 0.75, true, clr); forest('L', LN, -1400, 3200, -700, -140, 3200, 8, 0.75, true, clr);
  // Europe | Asia obelisk + border stripe
  const OB = group(-135, 0, 7.5, LN); wb(-1.6, 1.6, 0, 0.8, -1.6, 1.6, MT.conc, OB); wb(-0.7, 0.7, 0.8, 7.5, -0.7, 0.7, MT.stoneW, OB); add(new THREE.ConeGeometry(0.75, 1.4, 4), MT.stoneW, 0, 8.2, 0, OB).rotation.y = Math.PI / 4;
  plane(1.2, 0.5, toon({ map: clampTex(S6.signBoard('EUROPE', '#1f3a66', '#ffffff', 512, 192)) }), -0.71, 3.2, 0, 0, -Math.PI / 2, OB); plane(1.2, 0.5, toon({ map: clampTex(S6.signBoard('ASIA', '#c0392b', '#ffffff', 512, 192)) }), 0.71, 3.2, 0, 0, Math.PI / 2, OB);
  plane(1.2, 0.5, toon({ map: clampTex(S6.signBoard('EUROPE | ASIA', '#2a2a30', '#ffd84a', 512, 192)) }), 0, 3.2, 0.71, 0, 0, OB);
  wb(-135.15, -134.85, 0.02, 0.05, -40, 40, toon({ color: '#e2363b' }), LN, { cast: false });
  // tunnel portal in a hill at x = 260
  const TP = group(220, 0, 0, LN); wb(0, 15, 0, 9, -9, -2.9, MT.rock, TP); wb(0, 15, 0, 9, 2.9, 9, MT.rock, TP); wb(0, 15, 6.6, 9, -2.9, 2.9, MT.rock, TP); add(new THREE.TorusGeometry(2.7, 0.4, 8, 20, Math.PI), MT.stoneW, 0, 4.0, 0, TP).rotation.y = Math.PI / 2;
  { const tb = add(new THREE.CylinderGeometry(3.5, 3.5, 90, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#141416', side: THREE.BackSide, fog: false }), 45, 3.0, 0, TP, { cast: false }); tb.rotation.z = Math.PI / 2; tb.userData.ndSkip = true;
    for (const [x, o] of [[9, 0.55], [11, 0.85], [12.5, 1]]) { const d = add(new THREE.CircleGeometry(3.55, 28), new THREE.MeshBasicMaterial({ color: '#050506', transparent: o < 1, opacity: o, fog: false, depthWrite: o >= 1 }), x, 3.0, 0, TP, { cast: false }); d.rotation.y = -Math.PI / 2; d.userData.ndSkip = true; } }
  const hill = add(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MT.snowD, 56, -1, 0, TP); hill.scale.set(42, 22, 60);
  // 1891 construction camp (x -330..-180): tents, sleeper stacks, carts, an old steam engine
  const CAMP = group(0, 0, 0, LN); LN.userData.camp = CAMP;
  for (let i = 0; i < 7; i++) { const x = -320 + i * 18, z = -16 - (i % 2) * 6; const t = add(new THREE.ConeGeometry(2.6, 3.2, 4), MT.tent, x, 1.6, z, CAMP); t.rotation.y = Math.PI / 4; }
  for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) inst('stack', box(1, 1, 1), MT.sleeper, -300 + i * 20, 0.12 + k * 0.17, 6.5 + (k % 2) * 0.1, 0, 2.6, 0.16, 0.26, 0, 0, null, CAMP);
  for (let i = 0; i < 4; i++) { const cg = group(-290 + i * 30, 0, 9, CAMP); add(box(2.4, 0.5, 1.4), MT.wood, 0, 0.9, 0, cg); for (const x of [-0.8, 0.8]) for (const z of [-0.75, 0.75]) add(cyl(0.5, 0.5, 0.1, 12), MT.woodD, x, 0.5, z, cg).rotation.x = Math.PI / 2; for (let k = 0; k < 3; k++) add(box(2.2, 0.08, 0.1), MT.rail, 0, 1.2 + k * 0.1, -0.3 + k * 0.3, cg); }
  const SE = group(-360, 0, 0, CAMP); add(cyl(0.9, 0.9, 6, 16), MT.black, 0, 2.2, 0, SE).rotation.z = Math.PI / 2; add(box(2.4, 2.8, 2.6), MT.black, -3.6, 2.6, 0, SE); add(cyl(0.3, 0.55, 1.6, 12), MT.black, 2.2, 3.7, 0, SE); add(box(7, 0.4, 2.4), MT.iron, -0.5, 1.0, 0, SE);
  for (const x of [-2.4, -0.6, 1.2]) for (const z of [-1.2, 1.2]) add(cyl(0.75, 0.75, 0.15, 16), MT.iron, x, 0.75, z, SE).rotation.x = Math.PI / 2; add(cyl(0.95, 0.95, 0.1, 16), MT.brass, 3.0, 2.2, 0, SE).rotation.z = Math.PI / 2;
  LN.userData.smoke = [2.2 - 360, 4.6, 0];
  // unfinished stretch: graded dirt bed covering the modern track past the rail head (1891 only)
  const bed = wb(-1600, 3200, 0.0, 0.37, -2.2, 2.2, MT.dirt, LN, { cast: false }); LN.userData.bed = bed;
}
const TRAIN_LN = makeTrain(LN, 10);

// ======== BAIKAL: shore line along the frozen lake, dawn; underwater depth ========
const BK = group(-6000, 0, 0); SET.baikal = BK;
{ ground(4000, 4000, MT.snow, 0, -1600, -0.03, 8, BK); track(BK, -600, 1400, 0, 'k');
  const ICE = add(new THREE.PlaneGeometry(6000, 3000), MT.ice, 200, -0.8, 1510, BK, { cast: false }); ICE.rotation.x = -Math.PI / 2; BK.userData.ice = ICE;
  { const uv = ICE.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 60, uv.getY(i) * 30); }
  wb(-600, 1400, -6, -0.6, 3, 9, MT.rock, BK); // shore rocks under the ledge
  const r = P.rng(61); for (let i = 0; i < 140; i++) inst('bkr', new THREE.DodecahedronGeometry(1, 0), MT.rockS, -600 + r() * 2000, -0.6 + r() * 0.6, 4 + r() * 6, r() * 3, 1 + r() * 2.4, 0.6 + r(), 1 + r() * 2, 0, 0, null, BK);
  // cliffs + forest above the line
  for (let i = 0; i < 30; i++) { const x = -600 + i * 70 + r() * 30; const c = add(new THREE.DodecahedronGeometry(1, 1), MT.rockS, x, 4, -14 - r() * 10, BK); c.scale.set(30 + r() * 20, 12 + r() * 14, 12 + r() * 8); }
  forest('K', BK, -600, 1400, -60, -18, 900, 9, 0.75);
  // far mountains across the lake
  for (let i = 0; i < 26; i++) { const x = -2400 + i * 200 + r() * 100, z = 1400 + r() * 500; const m2 = add(new THREE.ConeGeometry(1, 1, 7), MT.rockS, x, 0, z, BK, { cast: false }); m2.scale.set(240 + r() * 160, 220 + r() * 200, 200); m2.position.y = m2.scale.y / 2 - 6;
    const cap = add(new THREE.ConeGeometry(1, 1, 7), MT.pineS, x, 0, z, BK, { cast: false }); cap.scale.set(m2.scale.x * 0.42, m2.scale.y * 0.42, 84); cap.position.y = m2.scale.y - m2.scale.y * 0.21 - 6; }
  // tunnel exit portal at x = -150
  const TP2 = group(-156, 0, 0, BK); wb(-15, 0, 0, 9, -9, -2.9, MT.rock, TP2); wb(-15, 0, 0, 9, 2.9, 6, MT.rock, TP2); wb(-15, 0, 6.6, 9, -2.9, 2.9, MT.rock, TP2); add(new THREE.TorusGeometry(2.7, 0.4, 8, 20, Math.PI), MT.stoneW, 0, 4.0, 0, TP2).rotation.y = Math.PI / 2;
  { const tb = add(new THREE.CylinderGeometry(3.5, 3.5, 90, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#141416', side: THREE.BackSide, fog: false }), -45, 3.0, 0, TP2, { cast: false }); tb.rotation.z = Math.PI / 2; tb.userData.ndSkip = true;
    for (const [x, o] of [[-9, 0.55], [-11, 0.85], [-12.5, 1]]) { const d = add(new THREE.CircleGeometry(3.55, 28), new THREE.MeshBasicMaterial({ color: '#050506', transparent: o < 1, opacity: o, fog: false, depthWrite: o >= 1, side: THREE.DoubleSide }), x, 3.0, 0, TP2, { cast: false }); d.rotation.y = Math.PI / 2; d.userData.ndSkip = true; } }
  const hl = add(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MT.snowD, -57, -1, 0, TP2); hl.scale.set(42, 24, 46);
  // underwater: depth ruler from the ice down, bubbles
  const RU = group(60, -0.8, 30, BK); BK.userData.ruler = RU; const rc = (() => { const [c, g] = S5.cv(128, 2048); g.fillStyle = '#f2d23a'; g.fillRect(0, 0, 128, 2048); g.fillStyle = '#241726'; for (let i = 0; i <= 80; i++) { const y = i * 2048 / 80, w = i % 10 === 0 ? 100 : i % 5 === 0 ? 70 : 40; g.fillRect(0, y - 2, w, 4); } return c; })();
  const rb = add(box(0.6, 1, 0.2), toon({ map: clampTex(rc) }), 0, 0, 0, RU, { cast: false }); rb.geometry.translate(0, -0.5, 0); RU.userData.bar = rb;
  const UW = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#dff4ff').multiplyScalar(1.4), transparent: true, opacity: 0.8 }), 120); UW.instanceMatrix.setUsage(THREE.DynamicDrawUsage); UW.frustumCulled = false; BK.add(UW); BK.userData.bub = UW; UW.userData.ndSkip = true; }
const TRAIN_BK = makeTrain(BK, 10);

// ======== CABIN: a sleeper compartment + corridor; the world scrolls past the window ========
const CB = group(12000, 0, 0); SET.cabin = CB;
const LAM = tiled(S6.laminate(10), 1.2, 1.2, 0.3), UPH = tiled(S6.upholstery(11), 0.6, 0.6, 0.6), CRM = toon({ color: '#efe6d2' });
{ const WZ = -1.25, DZ = 0.95, CZ = 2.05; // window wall, door wall, corridor outer wall
  wb(-12, 12, -0.1, 0, WZ, CZ, toon({ color: '#5a4a44' }), CB, { cast: false }); wb(-12, 12, 2.45, 2.55, WZ, CZ, CRM, CB);
  // compartment window wall with opening x -0.62..0.62, y 0.95..1.78
  for (const [x0, x1, y0, y1] of [[-1.05, -0.62, 0, 2.45], [0.62, 1.05, 0, 2.45], [-0.62, 0.62, 0, 0.95], [-0.62, 0.62, 1.78, 2.45]]) wb(x0, x1, y0, y1, WZ - 0.08, WZ, LAM, CB);
  for (const [x, y, w, h] of [[0, 0.95, 1.3, 0.06], [0, 1.78, 1.3, 0.06], [-0.63, 1.365, 0.06, 0.9], [0.63, 1.365, 0.06, 0.9], [0, 1.45, 1.24, 0.04]]) add(box(w, h, 0.08), M.metal, x, y, WZ + 0.01, CB);
  // side walls (to neighbouring compartments) + door wall with sliding door opening x 0.2..0.9
  wb(-1.08, -1.02, 0, 2.45, WZ, DZ, LAM, CB); wb(1.02, 1.08, 0, 2.45, WZ, DZ, LAM, CB); wb(-1.05, 0.2, 0, 2.45, DZ, DZ + 0.06, LAM, CB); wb(0.9, 1.05, 0, 2.45, DZ, DZ + 0.06, LAM, CB); wb(0.2, 0.9, 2.1, 2.45, DZ, DZ + 0.06, LAM, CB);
  const mir = add(new THREE.PlaneGeometry(0.5, 1.2), toon({ color: '#b8d0e0' }), -0.45, 1.4, DZ - 0.01, CB); mir.rotation.y = Math.PI;
  // berths (lower + upper) on both sides, table, curtains
  for (const s of [-1, 1]) { const x = s * 0.72; wb(x - 0.3, x + 0.3, 0, 0.42, WZ, DZ - 0.05, LAM, CB); wb(x - 0.3, x + 0.3, 0.42, 0.52, WZ, DZ - 0.05, UPH, CB); wb(x + s * 0.22, x + s * 0.3, 0.52, 1.15, WZ, DZ - 0.05, UPH, CB);
    wb(x - 0.3, x + 0.3, 1.5, 1.58, WZ, DZ - 0.05, LAM, CB); wb(x - 0.28, x + 0.28, 1.58, 1.66, WZ + 0.05, DZ - 0.1, toon({ color: '#f2efe8' }), CB); add(box(0.5, 0.12, 0.35), toon({ color: '#f2efe8' }), x, 1.72, WZ + 0.3, CB); }
  const TCL = toon({ map: tx(S6.tablecloth(), 3, 2) }); wb(-0.42, 0.42, 0.74, 0.78, WZ, WZ + 0.45, TCL, CB); add(box(0.06, 0.74, 0.06), M.metal, 0, 0.37, WZ + 0.2, CB);
  for (const s of [-1, 1]) { const cu = add(new THREE.PlaneGeometry(0.42, 0.95), toon({ color: '#b8282b', side: THREE.DoubleSide }), s * 0.62, 1.38, WZ + 0.03, CB); }
  add(new THREE.SphereGeometry(0.12, 12, 8), MT.lamp, 0, 2.4, -0.2, CB, { cast: false });
  // tea glasses in metal holders + sugar + the travel clock
  CB.userData.teas = []; for (const [x, z] of [[-0.25, -1.05], [0.05, -0.95], [0.28, -1.08]]) { const tg = group(x, 0.78, z, CB); add(cyl(0.035, 0.032, 0.11, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#c86a1e').multiplyScalar(1.1), transparent: true, opacity: 0.85 }), 0, 0.06, 0, tg, { cast: false });
    add(new THREE.CylinderGeometry(0.04, 0.036, 0.07, 16, 1, true), toon({ color: '#b8bcc4', side: THREE.DoubleSide }), 0, 0.035, 0, tg); add(new THREE.TorusGeometry(0.03, 0.006, 6, 12, Math.PI), toon({ color: '#9aa0a8' }), 0.045, 0.045, 0, tg).rotation.z = -Math.PI / 2; add(cyl(0.003, 0.003, 0.16, 4), M.metal, 0.01, 0.12, 0, tg).rotation.z = 0.2; CB.userData.teas.push(tg); }
  add(box(0.08, 0.05, 0.05), toon({ color: '#f2c230' }), 0.15, 0.805, -1.15, CB);
  const CLK = group(-0.05, 0.78, -1.12, CB); CB.userData.clock = CLK; add(cyl(0.09, 0.09, 0.04, 28), toon({ color: '#c0392b' }), 0, 0.1, 0, CLK).rotation.x = Math.PI / 2; add(new THREE.CircleGeometry(0.078, 28), toon({ color: '#fffaf0' }), 0, 0.1, 0.021, CLK);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(box(0.006, i % 3 ? 0.008 : 0.016, 0.003), toon({ color: '#241726' }), Math.sin(a) * 0.064, 0.1 + Math.cos(a) * 0.064, 0.023, CLK).rotation.z = -a; }
  for (const s of [-1, 1]) { add(cyl(0.035, 0.035, 0.03, 14), M.brass, s * 0.055, 0.2, 0, CLK).rotation.z = s * 0.4; add(box(0.008, 0.03, 0.008), M.metal, s * 0.06, 0.02, 0, CLK); }
  const hh = group(0, 0.1, 0.026, CLK), mh = group(0, 0.1, 0.028, CLK); add(box(0.008, 0.042, 0.003), toon({ color: '#241726' }), 0, 0.021, 0, hh); add(box(0.005, 0.062, 0.003), toon({ color: '#241726' }), 0, 0.031, 0, mh); CLK.userData.h = hh; CLK.userData.m = mh;
  // corridor: windows, runner, hand rails, the hot-water boiler at the end
  for (let x = -11.5; x < 11.6; x += 2.0) { wb(x, x + 0.6, 0, 2.45, CZ, CZ + 0.08, LAM, CB); wb(x + 0.6, x + 2.0, 0, 0.95, CZ, CZ + 0.08, LAM, CB); wb(x + 0.6, x + 2.0, 1.78, 2.45, CZ, CZ + 0.08, LAM, CB); add(box(1.4, 0.05, 0.06), M.metal, x + 1.3, 1.25, CZ - 0.05, CB); }
  wb(-11.5, 11.5, 0.002, 0.012, DZ + 0.35, DZ + 0.85, tiled(S6.runner(), 0.5, 2, 0), CB, { cast: false });
  wb(-11.5, -1.05, 0, 2.45, DZ, DZ + 0.06, LAM, CB); wb(1.05, 11.5, 0, 2.45, DZ, DZ + 0.06, LAM, CB);
  for (let x = -11; x < 11; x += 2.2) if (Math.abs(x - 0) > 1.2) { wb(x, x + 0.06, 0, 2.45, -1.25, DZ, LAM, CB); wb(x + 0.4, x + 1.0, 0.1, 2.0, DZ + 0.06, DZ + 0.08, toon({ color: '#8a5a34' }), CB); }
  const TI = group(-10.6, 0, 1.5, CB); add(cyl(0.28, 0.28, 1.1, 24), toon({ color: '#c8ccd2' }), 0, 1.25, 0, TI); add(cyl(0.3, 0.3, 0.08, 24), M.brass, 0, 1.82, 0, TI); add(cyl(0.3, 0.3, 0.08, 24), M.brass, 0, 0.7, 0, TI);
  add(cyl(0.025, 0.025, 0.14, 8), M.brass, 0.3, 0.95, 0, TI).rotation.z = Math.PI / 2; add(new THREE.CircleGeometry(0.07, 18), glowM('#ffb040', 1.5), 0.285, 1.45, 0, TI, { cast: false }).rotation.y = Math.PI / 2; wb(-0.35, 0.35, 0, 0.7, -0.35, 0.35, toon({ color: '#6a5a4a' }), TI);
  // outside: sky dome + scrolling panorama + moon/sun disc
  const PAN = tx(S6.panorama(12), 3, 1); PAN.wrapS = THREE.RepeatWrapping; CB.userData.pan = PAN; const pm = new THREE.MeshBasicMaterial({ map: PAN, transparent: true, color: '#ffffff', fog: false });
  const pp = add(new THREE.PlaneGeometry(60, 10), pm, 0, 3.0, -9, CB, { cast: false }); pp.userData.ndSkip = true; CB.userData.panM = pm;
  const pp2 = add(new THREE.PlaneGeometry(60, 10), pm, 0, 3.0, 11, CB, { cast: false }); pp2.rotation.y = Math.PI; pp2.userData.ndSkip = true;
  const sk = add(new THREE.PlaneGeometry(120, 40), new THREE.MeshBasicMaterial({ color: '#8ab0e0', fog: false }), 0, 8, -14, CB, { cast: false }); sk.userData.ndSkip = true; CB.userData.sky = sk;
  const sk2 = add(new THREE.PlaneGeometry(120, 40), sk.material, 0, 8, 16, CB, { cast: false }); sk2.rotation.y = Math.PI; sk2.userData.ndSkip = true;
  const disc = add(new THREE.CircleGeometry(0.9, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color('#f2f4ff').multiplyScalar(2.2), fog: false }), -2, 5.4, -13.8, CB, { cast: false }); disc.userData.ndSkip = true; CB.userData.disc = disc; }

// ======== VLADIVOSTOK: harbour station on the Pacific, a cable-stayed bridge, ships ========
const VL = group(0, 0, -12000); SET.vlad = VL;
{ ground(3000, 3000, MT.snow, 0, -1400, -0.03, 8, VL); track(VL, -800, 70, 0, 'v'); track(VL, -800, 70, -6.5, 'w');
  wb(-150, 60, 0, 1.1, 2.2, 7.4, F6(MT.conc, MT.conc, MT.plat, MT.conc, MT.conc, MT.conc), VL); wb(-150, 60, 1.1, 1.12, 2.25, 2.55, toon({ color: '#f2c230' }), VL, { cast: false });
  wb(-1200, 1200, -0.6, 0.0, 7.4, 12, MT.conc, VL); // quay
  const SEA = add(new THREE.PlaneGeometry(8000, 4000), toon({ map: tx(S5.water(31), 60, 30), color: '#9ac8f0' }), 0, -1.0, 2012, VL, { cast: false }); SEA.rotation.x = -Math.PI / 2; VL.userData.sea = SEA.material.map;
  // station: long classic facade with a clock tower (north side)
  const FAC = toon({ map: clampTex(S6.facade(14, '#f2e2c4', '#ffffff', 2, 10, 0.25)) }); wb(-110, 10, 0, 12, -24, -12, F6(M.stoneTrim, M.stoneTrim, toon({ color: '#5a6a5a' }), M.stoneTrim, FAC, M.stoneTrim), VL);
  wb(-56, -44, 12, 24, -22, -14, M.stoneTrim, VL); add(new THREE.ConeGeometry(8.5, 6, 4), toon({ color: '#3f7a5a' }), -50, 27, -18, VL).rotation.y = Math.PI / 4; const ck = add(cyl(2.4, 2.4, 0.2, 28), M.white, -50, 19.5, -13.9, VL); ck.rotation.x = Math.PI / 2;
  plane(9, 1.5, toon({ map: clampTex(S6.signBoard('VLADIVOSTOK', '#1f3a66', '#ffd84a')) }), -50, 13.2, -11.9, 0, 0, VL); plane(6, 1.1, toon({ map: clampTex(S6.signBoard('9288 KM', '#ffffff', '#1f3a66')) }), 0, 3.5, 2.25, 0, 0, VL);
  for (let x = -140; x <= 50; x += 10) { inst('vlp', box(1, 1, 1), MT.iron, x, 2.6, 6.8, 0, 0.12, 3.0, 0.12, 0, 0, null, VL); add(new THREE.SphereGeometry(0.18, 10, 8), MT.lamp, x, 4.1, 6.8, VL, { cast: false }); }
  // hills with the city stacked up, both sides of the bay
  const wins = [0, 1, 2].map((i) => toon({ map: tx(S6.winTex(40 + i, ['#d8cdb8', '#c8d4dc', '#e0c8b0'][i], 0.25), 1, 1) })); const r = P.rng(71);
  for (let i = 0; i < 26; i++) { const hl = add(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), MT.snowD, -900 + i * 90, -6, -120 - r() * 300, VL, { cast: false }); hl.scale.set(120 + r() * 80, 50 + r() * 50, 120); }
  for (let i = 0; i < 160; i++) { const x = -800 + r() * 1400, z = -40 - r() * 380, y = Math.max(0, 40 - Math.abs(z + 200) * 0.1) * r() * 0.4, h = 10 + r() * 30, w = 10 + r() * 14, bm = wins[i % 3]; wb(x - w / 2, x + w / 2, y, y + h, z - w / 2, z + w / 2, F6(bm, bm, MT.snowD, bm, bm, bm), VL); }
  for (let i = 0; i < 40; i++) { const x = 200 + r() * 1000, z = 900 + r() * 300; const h = 10 + r() * 24, w = 10 + r() * 12, bm = wins[i % 3]; wb(x - w / 2, x + w / 2, 0, h, z - w / 2, z + w / 2, F6(bm, bm, MT.snowD, bm, bm, bm), VL); }
  for (let i = 0; i < 8; i++) { const hl = add(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), MT.snowD, 200 + i * 160, -6, 1050 + r() * 100, VL, { cast: false }); hl.scale.set(160, 60 + r() * 60, 120); }
  // cable-stayed bridge across the bay (x 260..980, z ~ 420)
  const BR = group(620, 0, 420, VL); const deck = wb(-520, 520, 26, 28, -6, 6, MT.conc, BR); for (const s of [-1, 1]) { const x = s * 190; for (const z of [-5, 5]) { const leg = add(box(3, 96, 3), M.white, x, 47, z * 1.6, BR); leg.rotation.x = -z * 0.012; }
    wb(x - 2, x + 2, 90, 96, -9, 9, M.white, BR); for (let k = 1; k <= 12; k++) for (const d of [-1, 1]) for (const z of [-5.5, 5.5]) line3([x, 92 - k * 1.2, z * 0.3], [x + d * k * 15, 28, z], 0.12, M.white, BR); }
  for (const s of [-1, 1]) for (const z of [-5.5, 5.5]) inst('brl', box(1, 1, 1), MT.lamp, 0, 28.6, z, 0, 1040, 0.15, 0.15, 0, 0, null, BR);
  // ships + cranes along the quay
  for (let i = 0; i < 4; i++) { const S2 = group(-560 + i * 110, -1, 95 + (i % 2) * 40, VL); add(box(70, 8, 14), toon({ color: ['#2c3e5c', '#8a2a2a', '#3f5a3a', '#4a4a52'][i] }), 0, 3, 0, S2); add(box(14, 10, 12), M.white, -24, 12, 0, S2); for (let k = 0; k < 4; k++) add(box(8, 3, 12), toon({ color: ['#c0392b', '#2f6fae', '#f2c230', '#2f8a5a'][(i + k) % 4] }), -5 + k * 9, 8.5, 0, S2); }
  for (let i = 0; i < 5; i++) { const C2 = group(-620 + i * 90, 0, 14, VL); add(box(1, 24, 1), toon({ color: '#e2a83a' }), -3, 12, 0, C2); add(box(1, 24, 1), toon({ color: '#e2a83a' }), 3, 12, 0, C2); add(box(1.2, 1.2, 36), toon({ color: '#e2a83a' }), 0, 24, 10, C2); } }
const TRAIN_VL = makeTrain(VL, 10);

// ---------------- shafts (god rays), shared helper kept from the engine ----------------
const shaftU = { uK: { value: 0 }, uT: { value: 0 }, uCol: { value: new THREE.Color('#fff0d0') } }, shaftS = { uK: { value: 0 }, uT: { value: 0 }, uCol: { value: new THREE.Color('#bfe8ff') } };
const shaftF = `uniform float uK, uT; uniform vec3 uCol; varying vec3 vL; void main(){ float t = vL.z; float e = smoothstep(0., .18, vL.x)*smoothstep(1., .82, vL.x)*smoothstep(0., .1, vL.y)*smoothstep(1., .9, vL.y);
  float dust = .75 + .25*sin(vL.x*31. + uT*.7)*sin(vL.y*17. - uT*.4); float a = e * (1. - smoothstep(.05, 1., t)) * smoothstep(0., .04, t) * dust; gl_FragColor = vec4(uCol*a*uK*.16, 1.); }`;
const shaftV = `attribute vec3 aL; varying vec3 vL; void main(){ vL = aL; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const shaft = (p0, ex, ey, dir, len, parent, U = shaftU) => { const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0.5, 0.5, 0.5); const p = g.attributes.position, loc = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i); loc.set([a, b, c], i * 3); p.setXYZ(i, p0[0] + ex[0] * a + ey[0] * b + dir[0] * c * len, p0[1] + ex[1] * a + ey[1] * b + dir[1] * c * len, p0[2] + ex[2] * a + ey[2] * b + dir[2] * c * len); }
  g.setAttribute('aL', new THREE.BufferAttribute(loc, 3)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, vertexShader: shaftV, fragmentShader: shaftF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  m.userData.ndSkip = true; m.renderOrder = 7; parent.add(m); return m; };
// underwater light shafts down through the ice
for (let i = 0; i < 7; i++) shaft([20 + i * 12, -1, 22 + (i % 3) * 6], [3, 0, 0], [0, 0, 3], [0.15, -1, 0.1], 60, BK, shaftS);
// light through the compartment window
shaft([-0.62, 0.95, -1.2], [1.24, 0, 0], [0, 0.83, 0], [0.2, -0.45, 1], 3, CB, shaftU);

// ======== particles (snow / dust / steam) ========
const SN = 7000, snowU = { uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uAmt: { value: 0 }, uWind: { value: new THREE.Vector3(1, 0, 0) }, uBox: { value: 14 }, uSize: { value: 0.012 }, uCol: { value: new THREE.Color('#ffffff') }, uFall: { value: 0.05 } };
{ const g = new THREE.BufferGeometry(), p = new Float32Array(SN * 3), a = new Float32Array(SN), r = P.rng(99); for (let i = 0; i < SN; i++) { p[i * 3] = r(); p[i * 3 + 1] = r(); p[i * 3 + 2] = r(); a[i] = r(); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(a, 1));
  const m = new THREE.ShaderMaterial({ uniforms: snowU, transparent: true, depthWrite: false, fog: false,
    vertexShader: `uniform float uT, uAmt, uBox, uSize, uFall; uniform vec3 uCam, uWind; attribute float aR; varying float vA;
      void main(){ vec3 p = position*uBox; p += uWind*uT*(.8+.4*aR) + vec3(sin(uT*.5+aR*40.)*.3, -uT*uFall*(1.+aR), cos(uT*.4+aR*30.)*.3);
        p = mod(p - uCam + uBox*.5, uBox) + uCam - uBox*.5; vec4 mv = viewMatrix*vec4(p,1.); vA = step(aR, uAmt) * smoothstep(.3, 1.2, -mv.z) * (1. - smoothstep(uBox*.3, uBox*.5, -mv.z));
        gl_Position = projectionMatrix*mv; gl_PointSize = uSize*1900./max(-mv.z,.1)*(.6+.8*aR); }`,
    fragmentShader: `uniform vec3 uCol; varying float vA; void main(){ vec2 q = gl_PointCoord-.5; float d = length(q); if (d > .5 || vA < .01) discard; gl_FragColor = vec4(uCol, vA*smoothstep(.5,.15,d)); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.userData.ndSkip = true; pts.renderOrder = 8; scene.add(pts); }

// ---------- clouds around everything (sky set pieces) ----------
const clouds = [];
{ const r = P.rng(90);
  for (let i = 0; i < 22; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = 1700 + r() * 600; m.position.set(Math.cos(a) * d, 160 + r() * 300, Math.sin(a) * d); m.scale.setScalar(300 + r() * 260);
    m.userData.ndSkip = true; m.renderOrder = -1; m.userData.off = [m.position.x, m.position.y, m.position.z]; scene.add(m); clouds.push(m);
  } }
flushInst();

// ---------- cards ----------
const CW = 1200, CH = 2000, CM = 2.25;
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
class Card {
  constructor() {
    [this.c, this.g] = (() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; })();
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.side = { value: 1 }; this.shadeK = { value: 0.18 };
    this.mat.onBeforeCompile = (sh) => { sh.uniforms.uSide = this.side; sh.uniforms.uShadeK = this.shadeK; sh.fragmentShader = 'uniform float uSide, uShadeK;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float away = uSide > 0. ? 1. - vMapUv.x : vMapUv.x; diffuseColor.rgb *= (1. - uShadeK * smoothstep(.42, .9, away)) * (.95 + .1 * vMapUv.y);'); };
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const uiScene = new THREE.Scene(); // crisp text/infographic layer, drawn after all post effects
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const rtB = [0, 1].map(() => new THREE.WebGLRenderTarget(W / 2, H / 2, { type: THREE.HalfFloatType }));
const rtQ = [0, 1].map(() => new THREE.WebGLRenderTarget(W / 4, H / 4, { type: THREE.HalfFloatType }));
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const brightU = { src: { value: null }, thr: { value: 0.85 }, knee: { value: 0.35 } };
const brightScene = fs(new THREE.ShaderMaterial({ uniforms: brightU, vertexShader: VS, fragmentShader: `uniform sampler2D src; uniform float thr, knee; varying vec2 vUv; void main(){ vec3 c = texture2D(src, vUv).rgb; float l = max(c.r, max(c.g, c.b)); float s = clamp((l - thr + knee) / (2.*knee), 0., 1.); s = s*s*knee*2.; float w = max(s, l - thr) / max(l, 1e-4); gl_FragColor = vec4(c * w, 1.); }` }));
const blurU = { src: { value: null }, dir: { value: new THREE.Vector2() } };
const blurScene = fs(new THREE.ShaderMaterial({ uniforms: blurU, vertexShader: VS, fragmentShader: `uniform sampler2D src; uniform vec2 dir; varying vec2 vUv; void main(){ vec3 c = texture2D(src, vUv).rgb * .2270; float w[4]; w[0]=.1945; w[1]=.1216; w[2]=.0540; w[3]=.0162; for (int i=0;i<4;i++){ vec2 o = dir*float(i+1)*1.4; c += (texture2D(src, vUv+o).rgb + texture2D(src, vUv-o).rgb)*w[i]; } gl_FragColor = vec4(c,1.); }` }));
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, bS: { value: rtB[0].texture }, bW: { value: rtQ[0].texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 }, bloomS: { value: 0 }, bloomW: { value: 0 }, bloomTint: { value: new THREE.Color(1, 1, 1) },
  rimK: { value: 0.6 }, rimCol: { value: new THREE.Color(1, 1, 1) }, rimDir: { value: new THREE.Vector2(1, 0) }, rays: { value: 0 }, sunUV: { value: new THREE.Vector2(0.5, 0.8) }, grain: { value: 0.03 }, ao: { value: 0.35 }, iris: { value: 0 }, glitch: { value: 0 }, gseed: { value: 0 }, expo: { value: 1 }, inkCol: { value: new THREE.Color('#06040a') } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: VS,
  fragmentShader: `uniform sampler2D col, nd, bS, bW; uniform vec2 res; uniform float px, sat, vig, flash, bloomS, bloomW, ao, glitch, gseed, expo, iris, rimK, rays, grain; uniform vec2 rimDir, sunUV; uniform vec3 fogCol, lift, gain, bloomTint, inkCol, rimCol; varying vec2 vUv;
  float h1(float x){ return fract(sin(x*91.7+gseed*13.1)*43758.5); }
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; bool card0 = false; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;
      if (ds <= 0.) ds = 1e4;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));
      if (!card && !card0 && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns_(s))) * .9);
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  float aoAt(vec2 uv){ vec4 c = texture2D(nd, uv); float d = c.a; if (d <= 0.) return 0.; float o = 0.; float R = clamp(46./d, 4., 26.);
    for (int i=0;i<10;i++){ float a = float(i)*2.39996 + .5; float r = R*(.35 + .65*fract(float(i)*.618)); vec2 q = uv + vec2(cos(a), sin(a))*r/res; float ds = texture2D(nd, q).a; if (ds <= 0.) continue; float dd = (d - ds)/d; o += smoothstep(.01, .06, dd) * (1. - smoothstep(.12, .35, dd)); }
    return o/10.; }
  void main(){
    vec2 uv = vUv;
    if (glitch > 0.) { float band = floor(uv.y*38.); float on = step(.55, h1(band)); uv.x += (h1(band+7.)-.5)*.09*glitch*on; }
    vec3 c = texture2D(col, uv).rgb;
    if (glitch > 0.) { c.r = texture2D(col, uv + vec2(.008*glitch, 0.)).r; c.b = texture2D(col, uv - vec2(.008*glitch, 0.)).b; }
    c *= 1. - ao*aoAt(vUv);
    // rim light: pixels whose neighbour toward the light is far away (silhouette facing the light)
    { vec4 c0 = texture2D(nd, vUv); float d0 = c0.a; if (d0 > 0.) { bool isCard = dot(c0.rgb, c0.rgb) < .01; float rr = clamp(9./d0, 2.5, 7.) * (isCard ? 1.3 : 1.);
        float rim = 0.; for (int k=1;k<=3;k++){ vec2 o = rimDir*rr*float(k)/3./res; float ds = texture2D(nd, vUv + o).a; if (ds <= 0.) ds = 1e4; rim += smoothstep(.04, .2, (ds - d0)/d0); } rim /= 3.;
        c += rimCol * rim * rimK * (isCard ? 1. : .55) * (1. - smoothstep(60., 300., d0)); } }
    float e = edgeAt(vUv, px);
    c = mix(c, inkCol, e);
    vec3 b = texture2D(bS, vUv).rgb*bloomS + texture2D(bW, vUv).rgb*bloomW; c += b*bloomTint;
    if (rays > 0.) { vec2 dv = (sunUV - vUv) / 24.; vec2 p = vUv; vec3 acc = vec3(0.); float w = 1.; for (int i=0;i<24;i++){ p += dv; acc += texture2D(bW, p).rgb * w; w *= .94; } c += acc / 10. * rays * bloomTint; }
    if (flash < -0.5) c = vec3(e);
    c *= expo;
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    if (glitch > 0.) { float sl = step(.5, fract(vUv.y*240.)); c *= 1. - .12*glitch*sl; }
    c += (fract(sin(dot(vUv*res + gseed*7.13, vec2(12.9898, 78.233)))*43758.5453) - .5) * grain;
    if (iris > 0.) { vec2 ip = (vUv-.5)*vec2(1., 1.7778); float ir = mix(1.3, .42, iris); c *= smoothstep(ir, ir - .03, length(ip)); float ring = smoothstep(ir - .045, ir - .03, length(ip)) * smoothstep(ir, ir - .015, length(ip)); c = mix(c, vec3(.55,.42,.2), ring*iris); }
    c = mix(c, vec3(1.), max(flash,0.));
    gl_FragColor = vec4(c,1.); }`.replace('ns_(s)', '(s.rgb*2.-1.)') }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 }, mb: { value: new THREE.Vector2() }, zb: { value: 0 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: VS,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res, mb; uniform float focus, cinf, near, zb; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 3000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    if (zb > .001) { vec3 a = vec3(0.); vec2 d = vUv - .5; for (int i=0;i<20;i++){ float t = float(i)/19.; a += texture2D(src, .5 + d*(1. - zb*.16*t)).rgb; } gl_FragColor = linearToOutputTexel(vec4(a/20., 1.)); return; }
    if (dot(mb, mb) > 1e-8) { vec3 a = vec3(0.); for (int i=0;i<16;i++){ float t = float(i)/15. - .5; a += texture2D(src, vUv + mb*t).rgb; } gl_FragColor = linearToOutputTexel(vec4(a/16., 1.)); return; }
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI; sun.castShadow = L.shadows !== false;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0; skyU.stars.value = L.stars || 0; skyU.moon.value = L.moon ? 1 : 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000'); inkU.bloomS.value = L.bloom ?? 0.35; inkU.bloomW.value = L.bloomW ?? (L.bloom ?? 0.35) * 0.8; brightU.thr.value = L.bloomT ?? 0.9;
  inkU.bloomTint.value.set(L.bloomTint || '#ffffff'); inkU.ao.value = L.ao ?? 0.38; inkU.expo.value = L.expo ?? 1;
  pl.forEach((l, i) => { const d = (L.points || [])[i]; if (d) { l.position.set(...d.p); l.color.set(d.c); l.intensity = d.i; l.distance = d.r || 18; l.decay = d.decay ?? 1.6; } else l.intensity = 0; });
  SPOTS.forEach((s, i) => { const d = (L.spots || [])[i]; if (d) { s.position.set(...d.p); s.target.position.set(...d.t); s.color.set(d.c || '#ffe0b0'); s.intensity = d.i; s.distance = d.r || 20; s.angle = d.ang || 0.6; s.penumbra = d.pen ?? 0.6; s.decay = d.decay ?? 1.4; s.castShadow = d.shadow !== false; s.target.updateMatrixWorld(); } else { s.intensity = 0; s.castShadow = false; } });
  shaftU.uK.value = L.beams || 0; shaftU.uCol.value.set(L.beamCol || '#fff0d0'); shaftS.uK.value = L.beamsS || 0;
}
function placeSun(L, focus) {
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 150); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 400; sc.updateProjectionMatrix();
}
const _e = new THREE.Euler();
const _m4 = new THREE.Matrix4(), _qq = new THREE.Quaternion(), _s3 = new THREE.Vector3(), _p3 = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
const SUMMER = new THREE.Color('#5f8a3a'), WINTER_C = new THREE.Color('#9a7a5a');
function worldState(S, f, C) {
  const t = f / 30;
  for (const k of Object.keys(SET)) SET[k].visible = !!(S.sets || []).includes(k);
  // globe: route drawing, mini train, slow spin of clouds
  if (SET.globe.visible) { const rk = S.route ?? 1, n = GL.userData.route.geometry.index.count; GL.userData.route.geometry.setDrawRange(0, Math.floor(n * rk)); GL.userData.routeS.geometry.setDrawRange(0, Math.floor(GL.userData.routeS.geometry.index.count * rk));
    GL.userData.clouds.rotation.y = t * 0.01; const mk = S.mini ?? -1; GL.userData.mini.visible = mk >= 0; if (mk >= 0) { const c = GL.userData.curve, p = c.getPointAt(Math.min(1, mk)), tg = c.getTangentAt(Math.min(1, mk)), nrm = p.clone().normalize();
      GL.userData.mini.position.copy(p).addScaledVector(nrm, 0.02); const xa = tg.clone().normalize(), za = new THREE.Vector3().crossVectors(xa, nrm).normalize(), ya = new THREE.Vector3().crossVectors(za, xa); _m4.makeBasis(xa, ya, za); GL.userData.mini.quaternion.setFromRotationMatrix(_m4); GL.userData.mini.scale.setScalar(0.7); } }
  // trains
  const tr = S.trains || {}; for (const [T_, k] of [[TRAIN_MO, 'mo'], [TRAIN_LN, 'ln'], [TRAIN_BK, 'bk'], [TRAIN_VL, 'vl']]) { const x = tr[k]; T_.visible = x != null; if (x != null) { T_.position.x = x; setLit(T_, !!S.lit); } }
  setLit(TRAIN_PARK, true);
  // line: 1891 camp + rail head + seasons
  if (SET.line.visible) { const camp = S.camp ?? 0; LN.userData.camp.visible = camp > 0; const head = S.railHead ?? 99999;
    LN.userData.rails.forEach((r) => { const x0 = r.userData.x0, x1 = Math.min(3200, head); r.scale.x = Math.max(0.01, x1 - x0); r.position.x = (x0 + x1) / 2; });
    LN.userData.bed.visible = head < 3000; if (head < 3000) { const x0 = Math.max(-1600, head), x1 = 3200; LN.userData.bed.scale.x = (x1 - x0) / 4800; LN.userData.bed.position.x = (x0 + x1) / 2; }
    const summer = S.summer ?? 0; MT.snow.color.set(summer > 0.5 ? '#7a9a52' : '#ffffff'); MT.snowD.color.set(summer > 0.5 ? '#6a8a48' : '#ffffff'); MT.pineS.visible = summer <= 0.5; MT.birchCrown.color.copy(summer > 0.5 ? SUMMER : WINTER_C); }
  else { MT.snow.color.set('#ffffff'); MT.snowD.color.set('#ffffff'); MT.pineS.visible = true; MT.birchCrown.color.copy(WINTER_C); }
  // baikal: ruler + bubbles
  if (SET.baikal.visible) { const rk = S.ruler ?? 0; BK.userData.ruler.visible = rk > 0; BK.userData.ruler.userData.bar.scale.y = Math.max(0.01, 60 * rk);
    const B = BK.userData.bub, bk = S.bubbles ?? 0; B.visible = bk > 0; if (bk > 0) { const c = C.pos; for (let i = 0; i < 120; i++) { const ph = (i * 0.618) % 1, yy = ((t * (1.2 + (i % 5) * 0.3) + ph * 8) % 8); _p3.set(c[0] + 6000 + Math.sin(i * 7.1) * 1.6, c[1] - 4 + yy, c[2] + Math.cos(i * 3.3) * 1.6 - 0.0 + 2.5); _m4.compose(_p3, _qq.identity(), _s3.setScalar(0.6 + (i % 4) * 0.4)); B.setMatrixAt(i, _m4); } B.instanceMatrix.needsUpdate = true; } }
  // cabin: scrolling view, sky colour, clock hands, moon/sun
  if (SET.cabin.visible) { CB.userData.pan.offset.x = (t * 0.35) % 1; const sky = S.cabSky || '#8ab0e0'; CB.userData.sky.material.color.set(sky); CB.userData.panM.color.set(S.cabPan || '#ffffff');
    const d = S.disc || { on: 0 }; CB.userData.disc.visible = !!d.on; if (d.on) { CB.userData.disc.position.set(d.x ?? -2, d.y ?? 5.4, -13.8); CB.userData.disc.material.color.set(d.col || '#f2f4ff').multiplyScalar(2.2); CB.userData.disc.scale.setScalar(d.s || 1); }
    const hrs = S.clockH ?? 9, mins = S.clockM ?? 0; CB.userData.clock.userData.h.rotation.z = -(hrs % 12 + mins / 60) / 12 * Math.PI * 2; CB.userData.clock.userData.m.rotation.z = -mins / 60 * Math.PI * 2; }
  if (SET.vlad.visible) VL.userData.sea.offset.set(t * 0.004, t * 0.002);
  snowU.uT.value = t; snowU.uCam.value.set(...C.pos); snowU.uAmt.value = S.dust ?? 0; snowU.uWind.value.set(...(S.wind || [0.3, 0, 0.1])); snowU.uSize.value = S.mote ?? 0.012; snowU.uCol.value.set(S.moteCol || '#ffffff'); snowU.uBox.value = S.moteBox ?? 14; snowU.uFall.value = S.fall ?? 0.6;
  shaftU.uT.value = t; shaftS.uT.value = t;
}

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    const par = a.ui ? uiScene : scene; if (c.mesh.parent !== par) par.add(c.mesh);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s * (a.sy || 1), s);
    if (a.face === 'cam') { c.mesh.quaternion.copy(cam.quaternion); if (a.roll) c.mesh.rotateZ(a.roll); }
    else c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); if (a.glow) c.mat.color.multiplyScalar(a.glow); c.side.value = (window.__rimSide || 1) * (a.flip ? -1 : 1); c.shadeK.value = a.fx || a.face === 'cam' || a.shadow === false ? 0 : 0.2; c.mat.opacity = a.alpha ?? 1; c.mat.transparent = true;
    c.mat.fog = a.fog !== false; c.mesh.userData.ndSkip = !!a.ndSkip; c.mat.depthTest = !a.over; c.mat.depthWrite = !a.over;
    c.mat.blending = a.add ? THREE.AdditiveBlending : THREE.NormalBlending;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.over ? 20 + i : (a.order || 2);
    if (a.ui) { c.mat.fog = false; c.mat.depthTest = false; c.mat.depthWrite = false; c.mesh.renderOrder = 100 + i; c.mat.color.set('#ffffff'); }
    if (!a.ui && a.blob !== false && Math.abs(a.y - (a.ground ?? 0)) < 0.6) { c.blob.visible = true; c.blob.position.set(a.x, (a.ground ?? a.y) + 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip || (o.material && o.material.blending === THREE.AdditiveBlending)) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

const pass = (sc, target) => { renderer.setRenderTarget(target); renderer.render(sc, fsCam); };
window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.near = C.near || 0.05; camera.far = C.far || 5000; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  if (window.UI_MODE === 'only') { // text / infographic layer alone, transparent background
    drawActors(fxAt(f, T).filter((a) => a.ui), camera); renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(uiScene, camera); return true; }
  const W_ = worldAt(f); worldState(W_, f, C);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  { const sd = new THREE.Vector3(...[skyU.sunDir.value.x, skyU.sunDir.value.y, skyU.sunDir.value.z]); if (L.rimFrom) sd.set(...L.rimFrom).sub(camera.position).normalize();
    const v = sd.clone().transformDirection(camera.matrixWorldInverse); let dx = v.x, dy = v.y * 0.5625; const l = Math.hypot(dx, dy) || 1; inkU.rimDir.value.set(dx / l, dy / l); window.__rimSide = dx >= 0 ? 1 : -1;
    const back = Math.max(0, Math.min(1, (-v.z + 0.2) / 1.0)); inkU.rimK.value = (L.rim ?? 0.55) * (0.55 + 0.75 * back); inkU.rimCol.value.set(L.rimCol || L.sun);
    const sp = camera.position.clone().addScaledVector(sd, 1000).project(camera); const on = sp.z < 1 && v.z < 0; inkU.sunUV.value.set(sp.x * 0.5 + 0.5, sp.y * 0.5 + 0.5); inkU.rays.value = on ? (L.rays ?? 0) * Math.max(0, 1 - Math.hypot(sp.x, sp.y) * 0.35) : 0; inkU.grain.value = L.grain ?? 0; }
  drawActors([...actorsAt(f, T), ...fxAt(f, T).filter((a) => !(window.UI_MODE === 'none' && a.ui))], camera);
  sky.position.copy(camera.position); sky.visible = L.skyOn !== false;
  for (const c of clouds) { c.position.set(camera.position.x + c.userData.off[0], c.userData.off[1], camera.position.z + c.userData.off[2]); c.quaternion.copy(camera.quaternion); c.visible = L.cloudsOn !== false; c.material.color.set(L.cloudTint || '#ffffff'); }
  renderer.setRenderTarget(rtColor); renderer.setClearColor(new THREE.Color(L.clear || L.fog), 1); renderer.clear(); renderer.render(scene, camera);
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  // bloom chain
  brightU.src.value = rtColor.texture; pass(brightScene, rtB[0]);
  blurU.src.value = rtB[0].texture; blurU.dir.value.set(1 / (W / 2), 0); pass(blurScene, rtB[1]); blurU.src.value = rtB[1].texture; blurU.dir.value.set(0, 1 / (H / 2)); pass(blurScene, rtB[0]);
  blurU.src.value = rtB[0].texture; blurU.dir.value.set(1.5 / (W / 4), 0); pass(blurScene, rtQ[1]); blurU.src.value = rtQ[1].texture; blurU.dir.value.set(0, 1.5 / (H / 4)); pass(blurScene, rtQ[0]);
  blurU.src.value = rtQ[0].texture; blurU.dir.value.set(3 / (W / 4), 0); pass(blurScene, rtQ[1]); blurU.src.value = rtQ[1].texture; blurU.dir.value.set(0, 3 / (H / 4)); pass(blurScene, rtQ[0]);
  const D = dofAt(f);
  inkU.px.value = 2.5; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22; inkU.glitch.value = C.glitch || 0; inkU.iris.value = C.iris || 0; inkU.gseed.value = f;
  pass(inkScene, rtInk);
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1; dofU.mb.value.set(...(C.mb || [0, 0])); dofU.zb.value = C.zb || 0;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  if (uiScene.children.some((o) => o.visible)) { const ac = renderer.autoClear; renderer.autoClear = false; renderer.clearDepth(); renderer.render(uiScene, camera); renderer.autoClear = ac; }
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
