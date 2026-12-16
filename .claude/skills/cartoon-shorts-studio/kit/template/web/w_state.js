// ---- shafts (god rays) ----
const shaftU = { uK: { value: 0 }, uT: { value: 0 }, uCol: { value: new THREE.Color('#fff0d0') } }, shaftS = { uK: { value: 0 }, uT: { value: 0 }, uCol: { value: new THREE.Color('#bfe8ff') } };
const shaftF = `uniform float uK, uT; uniform vec3 uCol; varying vec3 vL; void main(){ float t = vL.z; float e = smoothstep(0., .18, vL.x)*smoothstep(1., .82, vL.x)*smoothstep(0., .1, vL.y)*smoothstep(1., .9, vL.y);
  float dust = .75 + .25*sin(vL.x*31. + uT*.7)*sin(vL.y*17. - uT*.4); float a = e * (1. - smoothstep(.05, 1., t)) * smoothstep(0., .04, t) * dust; gl_FragColor = vec4(uCol*a*uK*.16, 1.); }`;
const shaftV = `attribute vec3 aL; varying vec3 vL; void main(){ vL = aL; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const shaft = (p0, ex, ey, dir, len, parent, U = shaftU) => { const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0.5, 0.5, 0.5); const p = g.attributes.position, loc = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i); loc.set([a, b, c], i * 3); p.setXYZ(i, p0[0] + ex[0] * a + ey[0] * b + dir[0] * c * len, p0[1] + ex[1] * a + ey[1] * b + dir[1] * c * len, p0[2] + ex[2] * a + ey[2] * b + dir[2] * c * len); }
  g.setAttribute('aL', new THREE.BufferAttribute(loc, 3)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, vertexShader: shaftV, fragmentShader: shaftF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  m.userData.ndSkip = true; m.renderOrder = 7; parent.add(m); return m; };

// ======== particles (dust / embers / fireflies) ========
const SN = 7000, snowU = { uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uAmt: { value: 0 }, uWind: { value: new THREE.Vector3(1, 0, 0) }, uBox: { value: 14 }, uSize: { value: 0.012 }, uCol: { value: new THREE.Color('#ffffff') }, uFall: { value: 0.05 } };
{ const g = new THREE.BufferGeometry(), p = new Float32Array(SN * 3), a = new Float32Array(SN), r = P.rng(99); for (let i = 0; i < SN; i++) { p[i * 3] = r(); p[i * 3 + 1] = r(); p[i * 3 + 2] = r(); a[i] = r(); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(a, 1));
  const m = new THREE.ShaderMaterial({ uniforms: snowU, transparent: true, depthWrite: false, fog: false,
    vertexShader: `uniform float uT, uAmt, uBox, uSize, uFall; uniform vec3 uCam, uWind; attribute float aR; varying float vA;
      void main(){ vec3 p = position*uBox; p += uWind*uT*(.8+.4*aR) + vec3(sin(uT*.5+aR*40.)*.3, -uT*uFall*(1.+aR), cos(uT*.4+aR*30.)*.3);
        p = mod(p - uCam + uBox*.5, uBox) + uCam - uBox*.5; vec4 mv = viewMatrix*vec4(p,1.); vA = step(aR, uAmt) * smoothstep(.3, 1.2, -mv.z) * (1. - smoothstep(uBox*.3, uBox*.5, -mv.z));
        gl_Position = projectionMatrix*mv; gl_PointSize = uSize*1900./max(-mv.z,.1)*(.6+.8*aR); }`,
    fragmentShader: `uniform vec3 uCol; varying float vA; void main(){ vec2 q = gl_PointCoord-.5; float d = length(q); if (d > .5 || vA < .01) discard; gl_FragColor = vec4(uCol, vA*smoothstep(.5,.15,d)); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.userData.ndSkip = true; pts.renderOrder = 8; scene.add(pts); }


