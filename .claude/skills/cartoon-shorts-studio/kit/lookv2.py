# Look v2 ("reference look"): physically based materials with sky reflections (IBL), soft shadows,
# filmic tone mapping, no black ink on the world (cards keep their own outlines), softer rim.
# Applied after hq.patch by builds that opt in (Point Roberts onward).
def patch(out):
    R = [
        ("const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });",
         """const MATS = []; window.MATS = MATS;
const toon = (opts = {}) => { const o = { ...opts }; const ek = o.envK ?? 1; delete o.envK; const m = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o }); m.userData.envK = ek; MATS.push(m); return m; };
const shiny = (opts = {}) => toon({ roughness: 0.18, metalness: 0.55, ...opts });"""),
        ("sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3.2; sun.shadow.blurSamples = 16;",
         "sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.035; sun.shadow.radius = 5.5; sun.shadow.blurSamples = 16;"),
        ("scene.fog = new THREE.Fog('#ffffff', 60, 900);",
         """scene.fog = new THREE.Fog('#ffffff', 60, 900);
// ---------- image based lighting: a sky dome baked into a PMREM, used as scene.environment ----------
const pmrem = new THREE.PMREMGenerator(renderer);
const envU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, gnd: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color() } };
const envScene = new THREE.Scene();
envScene.add(new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), new THREE.ShaderMaterial({ uniforms: envU, side: THREE.BackSide, depthWrite: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, gnd, sunDir, sunCol; varying vec3 vP; void main(){ vec3 p = normalize(vP); float h = p.y;
    vec3 c = h > 0. ? mix(hor, top, pow(h, .5)) : mix(hor*.8, gnd, smoothstep(0., .2, -h));
    float s = max(dot(p, normalize(sunDir)), 0.); c += sunCol * (pow(s, 200.) * 40. + pow(s, 8.) * .35) * step(0., h + .02);
    gl_FragColor = vec4(c, 1.); }` })));
let envKey = '', envRT = null;
function updateEnv(L) { const az = L.az * Math.PI / 180, el = L.el * Math.PI / 180;
  const k = [L.skyTop, L.skyHor, L.ground, L.sun, Math.round(L.az / 8), Math.round(L.el / 4), L.envSun ?? 1].join('|'); if (k === envKey) return; envKey = k;
  envU.top.value.set(L.skyTop); envU.hor.value.set(L.skyHor); envU.gnd.value.set(L.envGround || L.ground); envU.sunCol.value.set(L.sun).multiplyScalar((L.sunI || 2) * 0.5 * (L.envSun ?? 1));
  envU.sunDir.value.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envScene, 0, 0.1, 200); scene.environment = envRT.texture; }"""),
        # tone mapping + world ink weight
        ("rays: { value: 0 }, sunUV:", "inkW: { value: 0 }, tmK: { value: 1 }, rays: { value: 0 }, sunUV:"),
        ("uniform float px, sat, vig, flash, bloomS, bloomW, ao, glitch, gseed, expo, iris, rimK, rays, grain;",
         "uniform float px, sat, vig, flash, bloomS, bloomW, ao, glitch, gseed, expo, iris, rimK, rays, grain, inkW, tmK;\n  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }"),
        ("    c = mix(c, inkCol, e);\n", "    c = mix(c, inkCol, e * inkW);\n"),
        ("    c *= expo;\n", "    c *= expo; c = mix(c, aces(c * 1.12), tmK);\n"),
        ("inkU.bloomTint.value.set(L.bloomTint || '#ffffff');",
         "inkU.inkW.value = L.ink ?? 0.0; inkU.tmK.value = L.tm ?? 1; hemi.intensity = L.hemi * (L.hemiK ?? 0.4); updateEnv(L); { const ek = L.env ?? 0.75; for (const m of MATS) m.envMapIntensity = ek * m.userData.envK; }\n  inkU.bloomTint.value.set(L.bloomTint || '#ffffff');"),
        ("const S = shotAt(f), L = lightFor(S, f), C = camAt(f);", "const S = shotAt(f), L = { ...lightFor(S, f), ...(window.LO || {}) }, C = { ...camAt(f), ...(window.CAMO || {}) };"),
        ("const W_ = worldAt(f); worldState(W_, f, C);", "const W_ = { ...worldAt(f), ...(window.WO || {}) }; worldState(W_, f, C);"),
    ]
    for a, b in R:
        assert out.count(a) == 1, ('LOOK2 patch miss', a[:70], out.count(a))
        out = out.replace(a, b)
    return out
