FACE.snore = { eye: ["dash", "dash"], brow: [0, -1], mouth: "o" };
FACE.stubborn = { eye: ["lid", "lid"], brow: [4, -3], mouth: "frown" };
FACE.squint = { eye: ["slit", "slit"], brow: [3, -2], mouth: "dash" };
FACE.cry = { eye: ["squeeze", "squeeze"], brow: [-4, 3], mouth: "frown" };
FACE.dizzy = { eye: ["spiral", "spiral"], brow: [0, -1], mouth: "o" };

// ---------------- Roman-era cast (our own designs), built on the Pen / blob / face helpers above ----------------
const STEEL = "#aeb6bf", BRASS = "#d9a845", LEATHER = "#7a4a2a";
export const OUTFITS = {
  legion: { tunic: "#b8322f", cape: "#8f2228", skin: SKIN, helmet: true, armor: true, spear: true, shield: true },
  old: { tunic: "#9c4a3c", cape: "#6e3330", skin: "#f3d6bb", helmet: "old", armor: true, spear: true, shield: false, beard: "#f4f1ea", brows: "#f4f1ea" },
  toga: { tunic: "#f1ead8", skin: "#f5c9a0", toga: "#6b3c8f", hair: "#3b2a20", stout: true },
  civA: { tunic: "#4f7fb8", skin: "#f5c9a0", hair: "#5a3b2a" },
  civB: { tunic: "#d9a441", skin: SKIN, hair: "#2b211c", dress: "#c25a7a" },
  civC: { tunic: "#5d8a3a", skin: "#c99067", hair: "#1e1714", stout: true },
  workA: { tunic: "#8a5d3b", skin: "#f5c9a0", cap: "#c2733a", apron: "#d8c9a6" },
  workB: { tunic: "#3f6a6f", skin: "#ecd0b6", cap: "#5b4a8a", moustache: "#4a3020" },
  // 1915-1923 cast
  walt: { tunic: "#f3efe4", skin: SKIN, hair: "#3b2a20", vest: "#3f5a86", tie: "#c0392b", glasses: true },
  boss: { tunic: "#ece5d2", skin: "#f5c9a0", bowler: "#2e2a36", moustache: "#4a3020", vest: "#6b4a3a", tie: "#2f6f8a", stout: true },
  gus: { tunic: "#dfe8f0", skin: "#c99067", cap: "#5b6b4a", tie: "#d9a441", vest: "#8a6a3a" },
  driver: { tunic: "#b89a6a", skin: "#f5c9a0", cap: "#6a5a4a", glasses: true, tie: "#5a3b2a" },
  driver2: { tunic: "#4f6f8f", skin: "#ecd0b6", bowler: "#3a3430", moustache: "#2a201a" },
  driver3: { tunic: "#8c3b4a", skin: "#c99067", cap: "#2f4f6a" },
  lady: { tunic: "#c25a7a", skin: SKIN, hair: "#5a3b2a", dress: "#c25a7a", bowler: "#e9cf8f" },
  lady2: { tunic: "#5a8fc2", skin: "#f5c9a0", hair: "#2b211c", dress: "#5a8fc2", bowler: "#7a3a4a" },
  newsboy: { tunic: "#d9a441", skin: "#ecd0b6", cap: "#4a4a5a", tie: "#3f5a86" },
  cop: { tunic: "#2f3f6a", skin: "#f5c9a0", bowler: "#22284a", moustache: "#3a2a20", vest: "#2f3f6a", tie: "#e8c45a" },
  farmer: { tunic: "#6f8fb8", skin: "#f3d6bb", cap: "#d9a441", vest: "#3d5a86" },
};

/** galea: iron bowl, brass brow band, cheek guards, transverse red crest */
const galea = (p, H, cx, hc, light, thick, ow, old, u) => {
  const crest = old ? "#8d4b3f" : "#d2372f", bowl = old ? "#8f8a7e" : STEEL;
  // crest (behind the bowl top)
  const cy0 = hc - H.b * 0.98;
  const cr = ellPts(cx, cy0, 0.66 * 2 * H.a, 0.42 * 2 * H.b, 180, 360, 0, 40);
  cr.push([cx + 0.66 * 2 * H.a * 0.98, cy0 + 4 * u], [cx - 0.66 * 2 * H.a * 0.98, cy0 + 4 * u]);
  const crP = [...ellPts(cx, cy0 + 2 * u, 0.62 * 2 * H.a, 0.36 * 2 * H.b, 180, 360, 0, 40)];
  p.shadedFill(crP, crest, mul(crest, [0.7, 0.62, 0.7]), light, 0.62 * 2 * H.a, 0.3);
  p.clip(crP, () => { for (let i = -9; i <= 9; i++) p.stroke([[cx + i * 7.4 * u, cy0], [cx + i * 9.4 * u, cy0 - 0.62 * H.b * Math.cos(i / 11)]], 1.4 * u, mul(crest, [0.62, 0.55, 0.62])); });
  if (old) p.clip(crP, () => { for (let i = 0; i < 6; i++) p.ell(cx + (i - 3) * 22 * u, cy0 - 18 * u - (i % 2) * 10 * u, 9 * u, 5 * u, "#6f6a5e", 0); });
  p.inkRing(crP, ow * 0.85, thick);
  p.poly(rrect(cx - 10 * u, cy0 - 6 * u, cx + 10 * u, cy0 + 6 * u, 3 * u), BRASS, 2 * u);
  // bowl: upper head cap
  const bandY = hc - H.b * 0.42;
  const bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  p.shadedFill(bp, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => {
    p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 4 * u, "#ffffff55");
    if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (3 + (i % 3) * 2) * u, (2 + (i % 2)) * u, "#8a4b22", 0);
  });
  p.inkRing(bp, ow * 0.9, thick);
  p.band([[cx - H.a * 1.04, bandY], [cx + H.a * 1.04, bandY]], old ? "#a88a4a" : BRASS, 7 * u, 1.8 * u, "round");
  for (const s of [-1, 1]) p.dot(cx + s * 0.55 * H.a, bandY, 2.2 * u, "#fff3c4");
};
const cheeks = (p, H, cx, hc, light, ow, old, u) => {
  const bowl = old ? "#8f8a7e" : STEEL;
  for (const s of [-1, 1]) {
    const x0 = cx + s * 0.78 * H.a, x1 = cx + s * 1.07 * H.a, y0 = hc - H.b * 0.42, y1 = hc + H.b * 0.48;
    const pts = [[x0, y0], [x1, y0], [x1 - s * 0.04 * H.a, y1 - 0.1 * H.b], [x0 + s * 0.06 * H.a, y1], [x0 - s * 0.05 * H.a, (y0 + y1) / 2]];
    p.shadedFill(pts, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, 0.2 * H.a, 0.3);
    p.poly(pts, null, ow * 0.8);
    p.dot((x0 + x1) / 2, (y0 + y1) / 2 - 0.05 * H.b, 2.2 * u, BRASS);
  }
};
const cobweb = (p, cx, cy, r, u) => {
  const g = p.g; g.save(); g.globalAlpha = 0.8;
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); p.stroke([[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], 1.1 * u, "#f2f2f2"); }
  for (let k = 1; k <= 4; k++) { const rr = r * k / 4.3, pts = []; for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } p.stroke(pts, 1 * u, "#f2f2f2"); }
  g.restore();
};

/** front-facing Roman-era character. opts: expr, blink, look, facing, seed, L/R arm poses, tilt, headTilt, bob, nohelmet, light */
export const romanFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? OUTFITS[key] : key;
  const { expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3, L = "hang", R = O.spear ? "spear" : "hang", tilt = 0, headTilt = 0,
    bob = 0, nohelmet = false, light = rad(-120), web = false, step = 0, sit = 0 } = opts;
  const lid = lidOf(blink), skin = O.skin ?? SKIN;
  const H = headBlob(seed, 118, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.12 : 1.08, legsL = sit ? 0.86 : 1.38, sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u, cx = 300;
  const legCol = O.pants || mix(O.tunic, INK, 0.62), armCol = mix(O.tunic, INK, 0.5);
  const helmet = !!O.helmet && !nohelmet, old = O.helmet === "old";
  p.rot = null;
  // ---- cape behind everything ----
  if (O.cape) {
    const cp = [[cx - 0.48 * W, chin + 0.08 * HH], [cx + 0.48 * W, chin + 0.08 * HH], [cx + 0.62 * W, sole - 0.55 * HH], [cx + 0.2 * W, sole - 0.45 * HH], [cx - 0.2 * W, sole - 0.5 * HH], [cx - 0.62 * W, sole - 0.55 * HH]];
    p.gradFill(cp, O.cape, mul(O.cape, [0.6, 0.6, 0.7]), light); p.inkRing(cp, ow * 0.8, thick);
  }
  if (O.wings) batWings(p, cx, chin, HH, W, opts.wing ?? 0, O.wings, u);
  // ---- legs ----
  const dress = !!O.dress;
  for (const side of [-1, 1]) {
    const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 * (step ? 1 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * (sit ? 31 : 22) * u, fy = sole - 4 * u - up;
    if (sit) { const kx = cx + side * 29 * u, ky = torsoBot + 0.1 * HH; p.stroke([[hx, hipY], [kx, ky]], 9.5 * u, legCol); p.ell(kx, ky, 11 * u, 9 * u, legCol, 1.8 * u); p.stroke(curve([kx, ky], [kx + side * 1 * u, (ky + fy) / 2], [fx, fy]), 5.8 * u, legCol); }
    else p.stroke(curve([hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]), 5.8 * u, legCol);
    const sandal = O.shoes || (O.helmet ? LEATHER : "#5a3b2a");
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.5 * u + 3, INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.5 * u, sandal);
    if (O.helmet) for (let k = 1; k <= 3; k++) p.stroke([[fx - 4 * u, fy - k * 0.07 * HH], [fx + 4 * u, fy - k * 0.07 * HH - 2 * u]], 2 * u, LEATHER);
  }
  // ---- upper body ----
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = { a: (0.4 * W) / 1.06 * (O.stout ? 1.12 : 1), b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.17 : 0.12, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    switch (pose) {
      case "spear": return { pts: [s, [X(6), s[1] + 0.42 * HH], [X(10), s[1] + 0.2 * HH]], front: false };
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], front: false, finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.3 * HH], [X(22), s[1] - 0.75 * HH]], front: false };
      case "wave": return { pts: [s, [X(16), s[1] - 0.2 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.62 * HH]], front: false };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]], front: false };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "temple": return { pts: [s, [X(26), s[1] + 0.05 * HH], [cx + side * (H.a + 16 * u), hc - 0.1 * HH]], front: false, swirl: true };
      case "scratch": return { pts: [s, [X(26), s[1] + 0.05 * HH], [cx + side * (H.a + 10 * u), hc - 0.45 * H.b + (opts.sc || 0) * 6 * u]], front: false };
      case "palm": return { pts: [s, [X(30), s[1] - 0.1 * HH], [X(56), s[1] - 0.42 * HH]], front: false, palm: true };
      case "hold": return { pts: [s, [X(8), s[1] + 0.42 * HH], [tcx + side * 0.7 * T.a, s[1] + 0.3 * HH]], front: true };
      case "lift": return { pts: [s, [X(20), s[1] - 0.25 * HH], [X(4), s[1] - 0.82 * HH]], front: false };
      case "shield": return { pts: [s, [X(4), s[1] + 0.4 * HH], [tcx + side * 0.6 * T.a, torsoBot - 0.1 * HH]], front: true };
      case "cross": return { pts: [s, [X(2), s[1] + 0.38 * HH], [tcx - side * 0.45 * T.a, s[1] + 0.32 * HH]], front: true };
      case "reach": { const lf = (opts.lift || 0) * 0.62 * HH; return { pts: [s, [X(42), s[1] - 0.12 * HH - lf * 0.6], [X(82), s[1] - 0.5 * HH - lf]], front: false }; }
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.25 * H.b]], front: false };
      case "shrug": return { pts: [s, [X(24), s[1] + 0.16 * HH], [X(46), s[1] - 0.06 * HH]], front: false, palm: true };
      case "scope": return { pts: [s, [X(18), s[1] + 0.1 * HH], [cx + side * 0.55 * H.a, hc + 0.55 * H.b]], front: true };
      case "quill": return { pts: [s, [X(10), s[1] + 0.36 * HH], [tcx + side * 0.35 * T.a, s[1] + 0.5 * HH]], front: true, quill: true };
      case "type": return { pts: [s, [X(6), s[1] + 0.38 * HH], [tcx + side * 0.45 * T.a, s[1] + 0.44 * HH + (opts.ty || 0) * side * 3 * u]], front: true };
      case "lever": return { pts: [s, [X(24), s[1] + 0.22 * HH], [X(40 + (opts.lv || 0) * 14), s[1] + 0.3 * HH - (opts.lv || 0) * 0.12 * HH]], front: false };
      case "carry": return { pts: [s, [X(16), s[1] - 0.18 * HH], [cx + side * 0.7 * H.a, chin - 0.05 * HH]], front: false };
      case "thumb": return { pts: [s, [X(20), s[1] + 0.12 * HH], [X(44), s[1] - 0.12 * HH]], front: false, thumb: true };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]], front: false };
    }
  };
  const arms = [arm(-1, L), arm(1, R)];
  const drawArm = (a) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
    const [hx, hy] = a.pts[2];
    p.dot(hx, hy, 5.5 * u);
    if (a.finger) { const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy); p.stroke([[hx, hy], [hx + dx / l * 14 * u, hy + dy / l * 14 * u]], 2.6 * u); }
    if (a.palm) { p.ell(hx, hy - 4 * u, 9 * u, 11 * u, skin, 2.2 * u); for (let k = -1; k <= 1; k++) p.stroke([[hx + k * 4 * u, hy - 12 * u], [hx + k * 4.5 * u, hy - 21 * u]], 3.6 * u, INK), p.stroke([[hx + k * 4 * u, hy - 12 * u], [hx + k * 4.5 * u, hy - 21 * u]], 1.6 * u, skin); }
    if (a.quill) { p.stroke([[hx, hy], [hx + 18 * u, hy - 46 * u]], 1.6 * u); p.poly([[hx + 10 * u, hy - 24 * u], [hx + 30 * u, hy - 70 * u], [hx + 22 * u, hy - 28 * u]], "#f4f1ea", 1.4 * u); }
    if (a.thumb) p.stroke([[hx, hy], [hx + Math.sign(hx - cx) * 6 * u, hy - 12 * u]], 2.6 * u);
  };
  // spear behind
  if (O.spear && R === "spear") {
    const [hx, hy] = arms[1].pts[2], s0 = [hx + 2 * u, sole - 2 * u], s1 = [hx - 3 * u, 70];
    p.band([s0, s1], old ? "#6d5236" : "#8a5a34", 4.2 * u, 1.4 * u, "round");
    const tip = [[s1[0] - 7 * u, s1[1] + 6 * u], [s1[0], s1[1] - 34 * u], [s1[0] + 7 * u, s1[1] + 6 * u], [s1[0], s1[1] + 14 * u]];
    p.poly(tip, old ? "#8b7c6a" : "#c9cfd6", 2 * u);
    if (web) cobweb(p, s1[0] - 2 * u, s1[1] + 60 * u, 70 * u, u);
  }
  for (const a of arms) if (!a.front) drawArm(a);
  // torso
  if (dress) {
    const D = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(cx, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, O.dress, mul(O.dress, SH_CLOTH), light); p.inkRing(dp, ow, thick);
  }
  // skirt / pteruges below the torso
  if (!dress) {
    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + 0.3 * HH], [tcx - 1.0 * T.a, torsoBot + 0.3 * HH]];
    p.gradFill(sk, O.tunic, mul(O.tunic, SH_CLOTH), light); p.poly(sk, null, ow * 0.8);
    if (O.armor) for (let i = -3; i <= 3; i++) { const x = tcx + i * 0.27 * T.a, st = [[x - 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot + 0.22 * HH], [x - 9 * u, torsoBot + 0.22 * HH]]; p.poly(st, old ? "#5e4632" : LEATHER, 1.6 * u); }
  }
  p.gradFill(tp, O.tunic, mul(O.tunic, SH_CLOTH), light);
  if (O.stripes) p.clip(tp, () => { for (let y = chin + 0.1 * HH; y < torsoBot + 0.1 * HH; y += 0.13 * HH) p.band([[tcx - 2 * T.a, y], [tcx + 2 * T.a, y]], O.stripes, 0.055 * HH, 0); });
  if (O.coat) p.clip(tp, () => { for (const s_ of [-1, 1]) p.poly([[tcx + s_ * 0.18 * T.a, chin], [tcx + s_ * 2 * T.a, chin], [tcx + s_ * 2 * T.a, torsoBot + HH], [tcx + s_ * 0.3 * T.a, torsoBot + HH]], O.coat, 1.4 * u); for (let k = 0; k < 3; k++) p.dot(tcx + 0.36 * T.a, chin + (0.25 + k * 0.22) * HH, 2.6 * u, "#e8c45a"); });
  if (O.astro) p.clip(tp, () => { p.band([[tcx - 2 * T.a, torsoBot - 0.36 * HH], [tcx + 2 * T.a, torsoBot - 0.36 * HH]], O.astro, 0.06 * HH, 1.2 * u); p.stroke([[tcx, chin + 0.1 * HH], [tcx, torsoBot - 0.4 * HH]], 3 * u, "#9aa4b4");
    p.ell(tcx - 0.55 * T.a, chin + 0.34 * HH, 0.2 * T.a, 0.2 * T.a, O.astro, 1.6 * u); p.ell(tcx - 0.55 * T.a, chin + 0.34 * HH, 0.12 * T.a, 0.12 * T.a, "#ffffff", 0); p.ell(tcx - 0.55 * T.a, chin + 0.34 * HH, 0.06 * T.a, 0.06 * T.a, "#e2363b", 0);
    p.poly([[tcx + 0.3 * T.a, chin + 0.24 * HH], [tcx + 0.78 * T.a, chin + 0.24 * HH], [tcx + 0.78 * T.a, chin + 0.44 * HH], [tcx + 0.3 * T.a, chin + 0.44 * HH]], "#f4f4f4", 1.2 * u); for (let k = 0; k < 3; k++) p.band([[tcx + 0.3 * T.a, chin + (0.28 + k * 0.065) * HH], [tcx + 0.78 * T.a, chin + (0.28 + k * 0.065) * HH]], "#e2363b", 0.03 * HH, 0); p.poly([[tcx + 0.3 * T.a, chin + 0.24 * HH], [tcx + 0.5 * T.a, chin + 0.24 * HH], [tcx + 0.5 * T.a, chin + 0.34 * HH], [tcx + 0.3 * T.a, chin + 0.34 * HH]], "#2f4fa8", 0);
    p.band([[tcx - 0.7 * T.a, chin + 0.03 * HH], [tcx + 0.7 * T.a, chin + 0.03 * HH]], "#c8ccd6", 0.07 * HH, 1.4 * u); });
  if (O.hiviz) p.clip(tp, () => { for (const s_ of [-1, 1]) p.poly([[tcx + s_ * 0.2 * T.a, chin], [tcx + s_ * 2 * T.a, chin], [tcx + s_ * 2 * T.a, torsoBot + HH], [tcx + s_ * 0.25 * T.a, torsoBot + HH]], O.hiviz, 1.2 * u); p.band([[tcx - 2 * T.a, torsoBot - 0.32 * HH], [tcx + 2 * T.a, torsoBot - 0.32 * HH]], "#e8eef2", 0.05 * HH, 1 * u); });
  p.clip(tp, () => {
    if (O.armor) {
      const top = chin - 0.1 * HH, bot = torsoBot - 0.25 * HH, n = 5;
      for (let i = 0; i < n; i++) {
        const y0 = top + (bot - top) * i / n, y1 = top + (bot - top) * (i + 1) / n;
        const c = old ? (i % 2 ? "#8d8679" : "#9a9384") : (i % 2 ? "#a7b0ba" : "#bcc4cc");
        p.poly([[tcx - 1.5 * T.a, y0], [tcx + 1.5 * T.a, y0 + 3 * u], [tcx + 1.5 * T.a, y1 + 3 * u], [tcx - 1.5 * T.a, y1]], c, 1.8 * u);
      }
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.2 * HH], [tcx + 1.4 * T.a, torsoBot - 0.2 * HH]], LEATHER, 0.08 * HH, 1.5 * u);
      for (let i = -2; i <= 2; i++) p.dot(tcx + i * 0.3 * T.a, torsoBot - 0.2 * HH, 2.4 * u, BRASS);
      if (old) for (let i = 0; i < 5; i++) p.ell(tcx + Math.sin(i * 1.7) * 0.7 * T.a, top + (bot - top) * ((i * 0.31) % 1), 6 * u, 3 * u, "#8a4b22", 0);
    } else {
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.24 * HH], [tcx + 1.4 * T.a, torsoBot - 0.24 * HH]], O.apron ? "#5a3b2a" : "#e2c27a", 0.05 * HH, 1.2 * u);
      if (O.toga) p.band([[tcx - 1.0 * T.a, chin - 0.1 * HH], [tcx + 1.1 * T.a, torsoBot - 0.1 * HH]], O.toga, 0.16 * HH, 1.6 * u);
      if (O.apron) p.poly([[tcx - 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.6 * T.a, torsoBot + 0.2 * HH], [tcx - 0.6 * T.a, torsoBot + 0.2 * HH]], O.apron, 1.6 * u);
      p.stroke([[tcx - 0.2 * T.a, chin + 0.02 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.2 * T.a, chin + 0.02 * HH]], 2 * u);
      if (O.vest) for (const s of [-1, 1]) {
        const vp = [[tcx + s * 0.08 * T.a, chin + 0.34 * HH], [tcx + s * 0.42 * T.a, chin - 0.12 * HH], [tcx + s * 1.6 * T.a, chin - 0.12 * HH], [tcx + s * 1.6 * T.a, torsoBot + 0.1 * HH], [tcx + s * 0.06 * T.a, torsoBot + 0.1 * HH]];
        p.gradFill(vp, O.vest, mul(O.vest, SH_CLOTH), light); p.poly(vp, null, 1.8 * u);
        if (s > 0) for (let i = 0; i < 3; i++) p.dot(tcx + 0.16 * T.a, chin + (0.42 + i * 0.16) * HH, 2.4 * u, "#e8d9a8");
      }
      if (O.tie) p.poly([[tcx - 4 * u, chin + 0.04 * HH], [tcx + 4 * u, chin + 0.04 * HH], [tcx + 6 * u, chin + 0.42 * HH], [tcx, chin + 0.5 * HH], [tcx - 6 * u, chin + 0.42 * HH]], O.tie, 1.6 * u);
    }
  });
  p.inkRing(tp, ow, thick);
  if (O.armor) for (const s of [-1, 1]) { // shoulder plates
    const sp = ellPts(tcx + s * 0.72 * T.a, chin + 0.1 * HH, 0.42 * T.a, 0.13 * HH, 180, 360, s * 8, 20);
    p.poly(sp, old ? "#9a9384" : "#c5ccd3", 1.8 * u);
  }
  if (O.moss) {/* reserved */}
  if (sit) for (const side of [-1, 1]) { const kx = cx + side * 29 * u, y0 = torsoBot - 0.16 * HH, y1 = torsoBot + 0.1 * HH; // thighs coming toward the viewer
    p.stroke([[kx, y0], [kx, y1]], 30 * u, INK); p.stroke([[kx, y0], [kx, y1]], 25 * u, mix(O.tunic, INK, 0.45)); p.ell(kx - side * 3 * u, y1 - 2 * u, 7 * u, 4 * u, "rgba(255,255,255,0.18)", 0); }
  for (const a of arms) if (a.front) drawArm(a);
  // shield in front, held by the left hand
  if (O.shield && L === "shield") {
    const sx = tcx - 0.55 * T.a, sy = torsoBot + 0.05 * HH, sw = 0.36 * W, sh = 0.78 * HH;
    const sp = rrect(sx - sw, sy - sh, sx + sw, sy + sh, 8 * u);
    p.gradFill(sp, "#c0302c", "#7d1d22", light);
    p.clip(sp, () => {
      p.band([[sx - sw, sy], [sx + sw, sy]], BRASS, 6 * u, 1.2 * u);
      p.band([[sx, sy - sh], [sx, sy + sh]], BRASS, 6 * u, 1.2 * u);
      for (const s of [-1, 1]) { p.stroke([[sx + s * 12 * u, sy - 14 * u], [sx + s * 34 * u, sy - 46 * u], [sx + s * 22 * u, sy - 44 * u], [sx + s * 46 * u, sy - 74 * u]], 3.5 * u, BRASS); p.stroke([[sx + s * 12 * u, sy + 14 * u], [sx + s * 34 * u, sy + 46 * u], [sx + s * 22 * u, sy + 44 * u], [sx + s * 46 * u, sy + 74 * u]], 3.5 * u, BRASS); }
      p.stroke(ellPts(sx - sw * 0.5, sy - sh * 0.7, sw * 0.3, sh * 0.1, 200, 320, 0, 10), 3 * u, "#ffffff44");
    });
    p.ell(sx, sy, 13 * u, 13 * u, "#e6c068", 2.2 * u);
    p.inkRing(sp, ow, thick);
  }
  // ---- head ----
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  if (helmet) galea(p, H, cx, hc, light, thick, ow, old, u);
  const hp = blobPts(cx, hc, H);
  if (O.long && !helmet) { const lh = [[cx - H.a * 1.12, hc - 0.1 * HH], [cx + H.a * 1.12, hc - 0.1 * HH], [cx + H.a * 1.2, chin + 0.2 * HH], [cx + H.a * 0.5, chin + 0.3 * HH], [cx - H.a * 0.5, chin + 0.3 * HH], [cx - H.a * 1.2, chin + 0.2 * HH]]; p.poly(curveLoop(lh), O.hair, ow * 0.8); }
  if (O.hair && !helmet) { const hb = blobPts(cx, hc - 0.03 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 }); p.poly(hb, O.hair, 0); }
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  if (helmet) {
    const bandY = hc - H.b * 0.42, bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
    p.shadedFill(bp, old ? "#8f8a7e" : STEEL, mul(old ? "#8f8a7e" : STEEL, [0.62, 0.64, 0.72]), light, H.a, 0.4);
    p.clip(bp, () => { p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 5 * u, "#ffffff66");
      if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (4 + (i % 3) * 2) * u, (2.5 + (i % 2)) * u, "#8a4b22", 0); });
    p.poly(bp, null, ow * 0.9);
    p.band([[cx - H.a * 1.05, bandY], [cx + H.a * 1.05, bandY]], old ? "#a88a4a" : BRASS, 7 * u, 1.8 * u, "round");
    p.poly(rrect(cx - 4 * u, bandY - 0.55 * H.b, cx + 4 * u, bandY - 3 * u, 2 * u), old ? "#a88a4a" : BRASS, 1.5 * u);
    cheeks(p, H, cx, hc, light, ow, old, u);
  } else if (O.bowler) bowlerHat(p, O, H, cx, hc, light, thick, ow, u);
  else if (O.cap) hatOn(p, { hat: "cap", cap: O.cap, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.hair) hatOn(p, { hat: "hair", hair: O.hair, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.helmet && nohelmet) { // bald old head with white side tufts
    for (const s of [-1, 1]) p.ell(cx + s * 0.9 * H.a, hc - 0.1 * H.b, 0.22 * H.a, 0.3 * H.b, "#f4f1ea", 3 * u);
  }
  if (O.beard) {
    const bd = blobPts(cx + 6 * u * facing, hc + 0.85 * H.b, { a: 0.62 * H.a, b: 0.75 * H.b, nTop: 2.4, nBot: 1.6, egg: -0.35, asym: 0, rot: 0, noise: 0.02, seed: seed + 4 });
    p.shadedFill(bd, O.beard, mul(O.beard, [0.86, 0.86, 0.92]), light, 0.6 * H.a, 0.3);
    p.clip(bd, () => { for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 9 * u, hc + 0.45 * H.b], [cx + i * 7 * u, hc + 1.35 * H.b]], 1.2 * u, "#c9c4bb"); });
    p.inkRing(bd, ow * 0.8, thick);
  }
  faceFront(p, cx, hc, W, expr, facing, look, lid, helmet, skin, O.beard ? O.beard : O.moustache, !!O.stout);
  if (O.badge && O.cap) { p.ell(cx + 4 * u * facing, hc - 0.86 * H.b, 8 * u, 6 * u, "#e8c45a", 1.4 * u); p.band([[cx - H.a * 0.95, hc - 0.58 * H.b], [cx + H.a * 0.95, hc - 0.58 * H.b]], "#e8c45a", 3 * u, 0); }
  if (R === "scope" || L === "scope") { const d = facing >= 0 ? 1 : -1, y = hc - 0.05 * H.b, x0 = cx + d * 0.25 * H.a; p.band([[x0, y], [x0 + d * 92 * u, y - 10 * u]], "#c9963a", 13 * u, 2 * u, "butt"); p.band([[x0 + d * 52 * u, y - 6 * u], [x0 + d * 96 * u, y - 11 * u]], "#e2b65a", 16 * u, 2 * u, "butt"); p.ell(x0 + d * 98 * u, y - 11 * u, 4 * u, 9 * u, "#9fd4ff", 1.6 * u); }
  { const g = p.g, hr = arms[1].pts[2], hl = arms[0].pts[2];
    if (opts.prop === "sign") { const bw = 1.45 * H.a, bh = 0.62 * HH, by = hc - H.b - 0.08 * HH - bh / 2; const sx = (hr[0] + hl[0]) / 2;
      p.stroke([[hr[0] - 4 * u, hr[1] + 6 * u], [sx + 6 * u, by + bh / 2]], 4.2 * u, "#8a6038"); p.poly(rrect(sx - bw, by - bh / 2, sx + bw, by + bh / 2, 6 * u), opts.signCol || "#f6f2e6", 3.2 * u);
      g.fillStyle = opts.signInk || "#c8302a"; g.textAlign = "center"; g.textBaseline = "middle"; const lines = String(opts.signText || "NO FEES").split("|"); const n = lines.length;
      lines.forEach((t, k) => { let fs = bh / n * 0.78; g.font = `${fs}px "Anton"`; while (g.measureText(t).width > bw * 1.8 && fs > 8) { fs -= 2; g.font = `${fs}px "Anton"`; } g.fillText(t, sx, by - bh / 2 + bh * (k + 0.55) / n); }); }
    if (opts.prop === "suitcase") { const x = hr[0] + 6 * u, y0 = hr[1] + 4 * u; p.stroke([[hr[0], hr[1]], [x, y0 + 30 * u]], 3 * u, "#3a3e46"); p.poly(rrect(x - 26 * u, y0 + 30 * u, x + 26 * u, sole - 14 * u, 6 * u), opts.caseCol || "#2f6fae", 2.6 * u);
      p.stroke([[x - 14 * u, y0 + 44 * u], [x - 14 * u, sole - 24 * u]], 2 * u, "rgba(0,0,0,.25)"); p.stroke([[x + 14 * u, y0 + 44 * u], [x + 14 * u, sole - 24 * u]], 2 * u, "rgba(0,0,0,.25)"); p.ell(x - 18 * u, sole - 8 * u, 6 * u, 6 * u, "#1e1e22", 0); p.ell(x + 18 * u, sole - 8 * u, 6 * u, 6 * u, "#1e1e22", 0); }
    if (opts.prop === "card") { const x = hr[0] + 6 * u, y = hr[1] + 20 * u; p.poly(rrect(x - 24 * u, y - 16 * u, x + 24 * u, y + 16 * u, 4 * u), "#f6f8fb", 2 * u); p.poly(rrect(x - 20 * u, y - 12 * u, x - 4 * u, y + 8 * u, 2 * u), "#7fb0e0", 0); g.fillStyle = "#2f5a9c"; g.fillRect(x, y - 10 * u, 18 * u, 4 * u); g.fillRect(x, y - 2 * u, 14 * u, 3 * u); g.fillStyle = "#e2a020"; g.fillRect(x - 22 * u, y + 10 * u, 44 * u, 4 * u); }
    if (opts.prop === "dbook") { const x = tcx, y = chin + 0.42 * HH; p.poly(rrect(x - 30 * u, y - 22 * u, x + 30 * u, y + 22 * u, 3 * u), opts.bookCol || "#c8302a", 2.4 * u); g.fillStyle = "#ffd84a"; g.font = `${10 * u}px "Anton"`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(opts.bookText || "DEUTSCH", x, y); }
    if (opts.prop === "sbag") { const x = hr[0] + 4 * u, y = hr[1] + 6 * u; p.stroke([[x - 10 * u, y], [x - 12 * u, y + 16 * u]], 2.4 * u, "#1e2230"); p.stroke([[x + 10 * u, y], [x + 12 * u, y + 16 * u]], 2.4 * u, "#1e2230"); p.poly([[x - 26 * u, y + 14 * u], [x + 26 * u, y + 14 * u], [x + 30 * u, y + 76 * u], [x - 30 * u, y + 76 * u]], opts.bagCol || "#e8b84a", 2.4 * u); p.poly([[x - 18 * u, y + 6 * u], [x, y - 2 * u], [x + 18 * u, y + 6 * u], [x + 14 * u, y + 16 * u], [x - 14 * u, y + 16 * u]], "#2f5a9c", 1.6 * u); }
    if (opts.prop === "phone") { const x = hr[0], y = hr[1] - 14 * u; p.poly(rrect(x - 10 * u, y - 18 * u, x + 10 * u, y + 18 * u, 3 * u), "#1e2230", 1.8 * u); p.poly(rrect(x - 7 * u, y - 14 * u, x + 7 * u, y + 13 * u, 2 * u), "#7ee0ff", 0); }
    if (opts.grad) { const y = hc - 0.92 * H.b; p.poly([[cx - 1.05 * H.a, y], [cx, y - 0.3 * H.b], [cx + 1.05 * H.a, y], [cx, y + 0.3 * H.b]], "#1e2230", 2.6 * u); p.poly(rrect(cx - 0.55 * H.a, y + 0.05 * H.b, cx + 0.55 * H.a, y + 0.3 * H.b, 3 * u), "#1e2230", 2 * u); p.stroke([[cx + 0.1 * H.a, y], [cx + 0.85 * H.a, y + 0.25 * H.b], [cx + 0.85 * H.a, y + 0.6 * H.b]], 2.2 * u, "#ffd84a"); }
  }
  if (opts.prop === "sack") { p.ell(cx + 0.95 * H.a, chin - 0.12 * HH, 30 * u, 22 * u, "#c8b48a", 2.6 * u); p.stroke([[cx + 0.95 * H.a - 6 * u, chin - 0.12 * HH - 20 * u], [cx + 0.95 * H.a + 8 * u, chin - 0.12 * HH - 26 * u]], 2 * u); }
  if (opts.prop === "scroll") { const hx = cx + 0.75 * H.a, hy = chin - 0.1 * HH; p.band([[hx - 40 * u, hy + 10 * u], [hx + 40 * u, hy - 14 * u]], "#efe2bc", 16 * u, 2 * u, "round"); }
  if (opts.prop === "tablet") { const hx = tcx, hy = chin + 0.5 * HH; p.poly(rrect(hx - 24 * u, hy - 30 * u, hx + 24 * u, hy + 30 * u, 4 * u), "#2a2f38", 2 * u); p.poly(rrect(hx - 19 * u, hy - 25 * u, hx + 19 * u, hy + 24 * u, 2 * u), "#7ee0ff", 0); }
  if (opts.prop === "noodle") { const hx = tcx + 0.62 * T.a, hy = chin + 0.36 * HH; p.poly([[hx - 20 * u, hy - 14 * u], [hx + 20 * u, hy - 14 * u], [hx + 14 * u, hy + 22 * u], [hx - 14 * u, hy + 22 * u]], "#f4f1ea", 2 * u); p.band([[hx - 19 * u, hy - 4 * u], [hx + 19 * u, hy - 4 * u]], "#e2363b", 6 * u, 0);
    for (let i = 0; i < 5; i++) p.stroke([[hx - 14 * u + i * 7 * u, hy - 14 * u], [hx - 12 * u + i * 6 * u, hy - 24 * u], [hx - 15 * u + i * 7 * u, hy - 30 * u]], 2.2 * u, "#f2d27a"); p.stroke([[hx + 4 * u, hy - 12 * u], [hx + 26 * u, hy - 46 * u]], 2.4 * u, "#8a5a2a"); p.stroke([[hx + 9 * u, hy - 12 * u], [hx + 32 * u, hy - 42 * u]], 2.4 * u, "#8a5a2a"); }
  if (opts.prop === "mug") { const hx = tcx + 0.6 * T.a, hy = chin + 0.42 * HH; p.poly(rrect(hx - 12 * u, hy - 14 * u, hx + 12 * u, hy + 14 * u, 3 * u), "#f4f1ea", 2 * u); }
  if (opts.prop === "sugar") { const hx = cx + 0.95 * H.a, hy = chin - 0.1 * HH; p.poly(rrect(hx - 26 * u, hy - 30 * u, hx + 26 * u, hy + 30 * u, 4 * u), "#f4f1ea", 2.4 * u); p.poly([[hx - 26 * u, hy - 30 * u], [hx + 26 * u, hy - 30 * u], [hx + 20 * u, hy - 42 * u], [hx - 20 * u, hy - 42 * u]], "#e2dccb", 2 * u); const g = p.g; g.fillStyle = "#2c4f8c"; g.font = `bold ${15 * u}px Anton`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SUGAR", hx, hy + 2 * u); }
  if (opts.prop === "parcel") { const hx = cx + 0.9 * H.a, hy = chin - 0.05 * HH; p.poly(rrect(hx - 32 * u, hy - 24 * u, hx + 32 * u, hy + 24 * u, 3 * u), "#c89a5a", 2.4 * u); p.stroke([[hx, hy - 24 * u], [hx, hy + 24 * u]], 3 * u, "#8a5a2a"); }
  if (opts.prop === "lunch") { const hx = tcx + 0.9 * T.a, hy = chin + 0.75 * HH; p.poly(rrect(hx - 22 * u, hy - 15 * u, hx + 22 * u, hy + 15 * u, 5 * u), "#c0392b", 2.2 * u); }
  if (O.glasses) { const fx = cx + 7 * u * facing; for (const s of [-1, 1]) p.ell(fx + s * 13 * u, hc, 10.5 * u, 9.5 * u, null, 2.6 * u); p.stroke([[fx - 3 * u, hc - u], [fx + 3 * u, hc - u]], 2.4 * u); }
  if (O.brows) for (const s of [-1, 1]) p.ell(cx + 7 * u * facing + s * 14 * u, hc - 20 * u, 11 * u, 5 * u, O.brows, 2 * u);
  if (O.beard) { // re-draw the mouth over the beard for open mouths
    if (expr === "shock" || expr === "snore") p.ell(cx + 8 * u * facing, hc + 22 * u, 6 * u, 7 * u, "#5a1e28", 2 * u);
  }
  microExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  tsExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  mhExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  efExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  cpExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  scExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  kwExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  oyExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  arcExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  tzExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  scoExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  watExtras(p, O, opts, { cx, hc, H, HH, chin, tcx, T, u, torsoBot });
  if (O.dome) { const g = p.g, rx = H.a * 1.32, ry = H.b * 1.3, y = hc - 0.04 * H.b; // glass bubble helmet + collar ring
    p.band([[cx - H.a * 0.95, chin + 0.04 * HH], [cx + H.a * 0.95, chin + 0.04 * HH]], O.domeRing || "#c8ccd4", 0.1 * HH, 2.2 * u);
    g.save(); g.globalAlpha = 0.16; p.ell(cx, y, rx, ry, "#bfe6ff", 0); g.globalAlpha = 1; g.restore(); p.ell(cx, y, rx, ry, null, 3.2 * u);
    g.save(); g.globalAlpha = 0.85; p.stroke([[cx - rx * 0.62, y - ry * 0.42], [cx - rx * 0.4, y - ry * 0.72], [cx - rx * 0.08, y - ry * 0.86]], 6 * u, "#ffffff"); p.ell(cx + rx * 0.52, y - ry * 0.55, 5 * u, 5 * u, "#ffffff", 0); g.restore(); }
  p.rot = null;
  if (arms.some((a) => a.swirl)) { // cuckoo swirl next to the temple
    const a = arms.find((x) => x.swirl), [hx, hy] = a.pts[2], ph = opts.swirl || 0, pts = [];
    for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 4 + ph, r = (4 + i * 0.7) * u; pts.push([hx + Math.cos(t) * r, hy - 40 * u + Math.sin(t) * r]); }
    p.stroke(pts, 3 * u, "#ffffff"); p.stroke(pts, 1.4 * u, INK);
  }
};

/** loose helmet prop card (lifted off the old soldier) */
export const helmetCard = (p) => {
  const H = headBlob(3, 118, 0), u = 2 * H.a / 100, hc = 560, light = rad(-120), thick = thickAngle(light), ow = 5 * u;
  galea(p, H, 300, hc, light, thick, ow, true, u);
  const bandY = hc - H.b * 0.42, bp = ellPts(300, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  // dark inside visible from below
  p.ell(300, bandY, H.a * 1.05, 0.12 * H.b, "#2a221e", 0);
  p.shadedFill(bp, "#8f8a7e", mul("#8f8a7e", [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => { for (let i = 0; i < 9; i++) p.ell(300 + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (4 + (i % 3) * 2) * u, (2.5 + (i % 2)) * u, "#8a4b22", 0); });
  p.poly(bp, null, ow * 0.9);
  p.band([[300 - H.a * 1.05, bandY], [300 + H.a * 1.05, bandY]], "#a88a4a", 7 * u, 1.8 * u, "round");
  cheeks(p, H, 300, hc, light, ow, true, u);
};

/** ZZZ for the sleeping guard */
export const fxZ = (p, t) => {
  const g = p.g; g.save(); g.font = "900 120px Arial Black, Arial"; g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const k = (t + i / 3) % 1, x = 220 + i * 70 + Math.sin(k * 6) * 20, y = 700 - k * 500, s = 0.5 + k * 0.7;
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = Math.min(1, (1 - k) * 2.5);
    g.lineWidth = 16; g.strokeStyle = INK; g.strokeText("Z", 0, 0); g.fillStyle = "#ffffff"; g.fillText("Z", 0, 0); g.restore();
  }
  g.restore();
};
/** falling leaf */
export const fxLeaf = (p, col) => { p.poly([[300, 380], [420, 470], [300, 620], [180, 470]], col, 14); p.stroke([[300, 400], [300, 600]], 8); };
/** dust cloud puff (k 0..1 growth) */
export const fxDust = (p, k, col = "#e8dcc4") => {
  const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k * k);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = 90 + 150 * k; p.ell(300 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.6, 120 + 60 * k, 100 + 50 * k, col, 12); }
  p.ell(300, 520, 170 + 110 * k, 140 + 80 * k, col, 0);
  g.restore();
};
export const fxDrip = (p) => p.ell(300, 500, 40, 64, "#9fd4ff", 10);
export const fxWood = (p, seed) => { p.poly([[200, 420], [400, 400], [420, 560], [230, 600]], "#5b3d22", 14); p.stroke([[240, 450], [380, 440]], 6, "#3a2614"); p.ell(330, 520, 26, 18, "#4d7a32", 0); };

export const headCenter = (seed = 3) => { const H = headBlob(seed, 118, 0), HH = 2 * H.b; return 975 - 1.38 * HH - 1.08 * HH - H.b; };

/** bowler / cloche: round crown + short brim */
const bowlerHat = (p, O, H, cx, hc, light, thick, ow, u) => {
  const col = O.bowler, crown = hc - H.b, by = crown + 0.36 * 2 * H.b;
  const cp = ellPts(cx, by, H.a * 0.86, H.b * 0.78, 180, 360, 0, 40);
  p.shadedFill(cp, col, mul(col, [0.62, 0.62, 0.7]), light, H.a, 0.4); p.inkRing(cp, ow * 0.85, thick);
  p.band([[cx - H.a * 0.84, by - 0.12 * H.b], [cx + H.a * 0.84, by - 0.12 * H.b]], mul(col, [1.35, 1.25, 1.2]), 0.12 * H.b, 1.2 * u);
  p.ell(cx, by + 2 * u, H.a * 1.18, 0.13 * H.b, mul(col, [0.8, 0.8, 0.86]), ow * 0.8);
};
/** in-world motion graphics (drawn on 600x1000 card canvases) */
export const fxNum = (p, n, col = "#ffd84a") => { const g = p.g; p.ell(300, 500, 150, 150, col, 16); g.fillStyle = INK; g.font = "190px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 300, 512); };
export const fxX = (p, t = 1) => { const k = Math.min(1, t * 1.6); for (const [a, b] of [[[120, 320], [480, 680]], [[480, 320], [120, 680]]]) { const e = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; p.stroke([a, e], 120, INK); p.stroke([a, e], 84, "#e23b3b"); } };
export const fxBulb = (p, t) => { const g = p.g; g.save(); g.globalAlpha = Math.min(1, t * 3); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r0 = 170 + 30 * Math.sin(t * 9), r1 = r0 + 60 + 40 * t; p.stroke([[300 + Math.cos(a) * r0, 420 + Math.sin(a) * r0], [300 + Math.cos(a) * r1, 420 + Math.sin(a) * r1]], 22, "#ffe35a"); }
  p.ell(300, 400, 120, 130, "#fff3a0", 16); p.poly([[240, 500], [360, 500], [350, 600], [250, 600]], "#9aa3ad", 14); p.stroke([[255, 540], [345, 540]], 10); p.stroke([[270, 400], [300, 450], [330, 400]], 10, "#e8a11a"); g.restore(); };
export const fxQ = (p, t) => { const g = p.g; g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 26; g.font = "560px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.save(); g.translate(300, 520); g.rotate(0.12 * Math.sin(t * 6)); g.strokeText("?", 0, 0); g.fillText("?", 0, 0); g.restore(); };
export const fxSpeed = (p, t) => { for (let i = 0; i < 7; i++) { const y = 180 + i * 105, x0 = 80 + ((i * 97 + t * 900) % 200), L = 160 + (i % 3) * 60; p.stroke([[x0, y], [x0 + L, y]], 26, INK); p.stroke([[x0, y], [x0 + L, y]], 12, "#ffffff"); } };
export const fxSpark = (p, t, seed = 1) => { for (let i = 0; i < 16; i++) { const a = -Math.PI * (0.1 + 0.8 * ((i * 0.61 + seed * 0.37) % 1)), d = 60 + 380 * ((t + i * 0.07) % 1), L = 40 + 30 * (i % 3), x = 300 + Math.cos(a) * d, y = 820 + Math.sin(a) * d + 300 * ((t + i * 0.07) % 1) ** 2; p.stroke([[x, y], [x - Math.cos(a) * L, y - Math.sin(a) * L]], 12, i % 2 ? "#fff3a0" : "#ffb02e"); } };
export const fxGlow = (p, t, col = "255,214,80") => { const g = p.g, gr = g.createRadialGradient(300, 500, 40, 300, 500, 300); gr.addColorStop(0, `rgba(${col},${0.55 * t})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 200, 600, 600); };
/** ghost outline of a modern stop sign for the size comparison */
export const fxGhostOct = (p, t) => { const g = p.g; g.save(); g.setLineDash([30, 22]); g.lineDashOffset = -t * 300; const pts = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; pts.push([300 + 170 * Math.cos(a), 200 + 170 * Math.sin(a)]); }
  p.path(pts, true); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); p.path(pts, true); g.lineWidth = 11; g.strokeStyle = "#ff5252"; g.stroke(); p.path([[300, 372], [300, 975]], false); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); p.path([[300, 372], [300, 975]], false); g.lineWidth = 11; g.strokeStyle = "#ff5252"; g.stroke(); g.setLineDash([]); g.restore(); };
export const fxLicense = (p, t) => { const g = p.g; p.poly(rrect(60, 330, 540, 670, 30), "#f3ead6", 14); p.poly(rrect(60, 330, 540, 410, 30), "#2c4f8c", 0); g.fillStyle = "#fff"; g.font = "46px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DRIVER'S LICENSE", 300, 372);
  p.poly(rrect(95, 440, 245, 630, 14), "#cfd6de", 8); p.ell(170, 500, 40, 40, "#8a94a0", 0); p.ell(170, 600, 60, 40, "#8a94a0", 0); for (let i = 0; i < 4; i++) p.stroke([[280, 470 + i * 42], [500 - i * 30, 470 + i * 42]], 12, "#9aa1a8"); };
export const fxPaper = (p, t) => { p.poly([[150, 300], [450, 280], [470, 640], [130, 660]], "#f6f2e6", 10); const g = p.g; g.fillStyle = INK; g.font = "48px Comic Relief"; g.textAlign = "center"; g.fillText("PLEASE", 300, 400); g.fillText("KINDLY", 300, 470); g.fillText("STOP HERE", 300, 540); };
export const fxChalk = (p, k) => { const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 60 + 230 * k; p.ell(300 + Math.cos(a) * r, 500 + Math.sin(a) * r * 0.7, 70 + 50 * k, 55 + 40 * k, "#f4f1e6", 0); } g.restore(); };
/** floating "danger meter" panel. level 0..1+, shape name kind for the icon */
export const fxMeter = (p, level, kind = "rect", pulse = 0) => {
  const g = p.g, col = level < 0.34 ? "#3fbf5a" : level < 0.7 ? "#f2b632" : "#e2363b";
  p.poly(rrect(40, 260, 560, 760, 46), "#fdf7e8", 16);
  g.fillStyle = INK; g.font = "62px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DANGER", 300, 330);
  p.poly(rrect(90, 390, 510, 470, 30), "#d8cfbd", 10);
  const w = Math.max(0.02, Math.min(1, level)) * 400; p.poly(rrect(95, 395, 95 + w, 465, 26), col, 0);
  for (let i = 1; i < 5; i++) p.stroke([[90 + i * 84, 400], [90 + i * 84, 460]], 4, "rgba(0,0,0,.25)");
  const lab = level < 0.34 ? "LOW" : level < 0.7 ? "MEDIUM" : level > 1.05 ? "MAX!!" : "HIGH";
  g.fillStyle = col; g.font = "96px Anton"; g.fillText(lab, 300, 560);
  if (pulse > 0) { g.globalAlpha = pulse; p.poly(rrect(40, 260, 560, 760, 46), null, 30); g.globalAlpha = 1; }
  // icon
  const ic = (kind) => { const cx = 300, cy = 680; if (kind === "rect") p.poly(rrect(cx - 80, cy - 45, cx + 80, cy + 45, 8), "#f5f2e8", 10);
    else if (kind === "oct") { const q = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; q.push([cx + 60 * Math.cos(a), cy + 60 * Math.sin(a)]); } p.poly(q, "#c8202a", 10); }
    else p.ell(cx, cy, 60, 60, "#f6c41a", 10); };
  ic(kind);
};

// ---------------- Sandy Island cast ----------------
const curveLoop = (pts) => { const out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; for (let k = 0; k < 6; k++) { const t = k / 6; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
Object.assign(OUTFITS, {
  sailor: { tunic: "#f2f0ea", stripes: "#2c4f8c", skin: "#f3d6bb", cap: "#2c3e5c" },
  sailor2: { tunic: "#f2f0ea", stripes: "#a8322c", skin: "#c99067", hair: "#2b211c", beard: "#3a2a20" },
  sailor3: { tunic: "#6a8fb0", skin: "#ecd0b6", cap: "#7a3a2a", moustache: "#5a3b2a" },
  whaler: { tunic: "#3c4a6a", skin: "#f3d6bb", cap: "#1f2a44", beard: "#5a3b2a", coat: "#2a3550" },
  capt76: { tunic: "#f1ece0", skin: "#f5c9a0", cap: "#1c2236", badge: true, beard: "#e8e2d6", brows: "#e8e2d6", coat: "#1f2a48", stout: true },
  lookout: { tunic: "#f2f0ea", stripes: "#2c4f8c", skin: "#f5c9a0", cap: "#a8322c" },
  mapmaker: { tunic: "#efe6d0", skin: "#f3d6bb", hair: "#e8e2d6", beard: "#e8e2d6", brows: "#e8e2d6", apron: "#8a6a4a", glasses: true, vest: "#5a3a5a" },
  printer: { tunic: "#d8d0c0", skin: "#c99067", cap: "#3a3a3a", apron: "#4a4a4a", moustache: "#2a201a" },
  clerk: { tunic: "#ece5d2", skin: "#ecd0b6", hair: "#5a3b2a", vest: "#2f4f3a", tie: "#a8322c", glasses: true },
  townlady: { tunic: "#7a4a8a", skin: "#f3d6bb", hair: "#3b2a20", dress: "#7a4a8a", bowler: "#e9cf8f" },
  townlady2: { tunic: "#3f7a6a", skin: "#c99067", hair: "#1e1714", dress: "#3f7a6a" },
  kid: { tunic: "#d9a441", skin: "#f5c9a0", cap: "#4a4a5a" },
  docker: { tunic: "#8a5d3b", skin: "#c99067", cap: "#5a4a3a", apron: "#c8b48a" },
  docker2: { tunic: "#5f6f4a", skin: "#f3d6bb", hair: "#7a4a2a", moustache: "#7a4a2a" },
  sci: { tunic: "#2f6f8f", skin: "#f3d6bb", hair: "#7a4a2a", long: true, glasses: true, hiviz: "#ff8a1a" },
  sci2: { tunic: "#3a3f4a", skin: "#c99067", cap: "#2f4f6a", beard: "#2a201a" },
  sci3: { tunic: "#6a3a5a", skin: "#ecd0b6", hair: "#2b211c", long: true },
  capt12: { tunic: "#f4f4f0", skin: "#f5c9a0", cap: "#f4f4f0", badge: true, moustache: "#8a8278", tie: "#1f2a44", vest: "#1f2a44" },
  navyoff: { tunic: "#f1ece0", skin: "#ecd0b6", cap: "#1c2236", badge: true, moustache: "#3a2a20", coat: "#1f2a48" },
  apprentice: { tunic: "#c8a46a", skin: "#f5c9a0", cap: "#5a4a3a", apron: "#e8dcc0" },
  parka1: { tunic: "#c0392b", coat: "#a8322c", skin: "#f3d6bb", cap: "#2c3e5c" },
  parka2: { tunic: "#2f6fae", coat: "#2a5a8c", skin: "#c99067", cap: "#e8c45a", beard: "#2a201a" },
  parka3: { tunic: "#3f7a3a", coat: "#2f5a2c", skin: "#ecd0b6", hair: "#7a4a2a", long: true },
  parka4: { tunic: "#e8a030", coat: "#c8801a", skin: "#f5c9a0", cap: "#7a2c26" },
  parka5: { tunic: "#6a3a5a", coat: "#4a2a40", skin: "#c99067", cap: "#3a3a3e", moustache: "#2a201a" },
  parka6: { tunic: "#2a8a8a", coat: "#1f6a6a", skin: "#f3d6bb", hair: "#e8c45a", long: true },
  cop2: { tunic: "#2f3f6a", skin: "#f5c9a0", cap: "#1f2a44", badge: true, moustache: "#3a2a20", tie: "#e8c45a" },
  nurse: { tunic: "#eaf4f4", skin: "#c99067", hair: "#1e1714", long: true, vest: "#6fbfbf" },
  priest: { tunic: "#26242c", skin: "#f3d6bb", hair: "#e8e2d6", brows: "#e8e2d6", tie: "#f4f4f0", glasses: true },
  grocer: { tunic: "#f2f0ea", skin: "#ecd0b6", cap: "#3f7a3a", apron: "#3f7a3a", moustache: "#5a3b2a" },
  kid2: { tunic: "#c0392b", skin: "#c99067", cap: "#2f6fae" },
  kid3: { tunic: "#7a4a8a", skin: "#f3d6bb", hair: "#e8c45a" },
  kid4: { tunic: "#3f9a5a", skin: "#ecd0b6", hair: "#3b2a20" },
  pjs: { tunic: "#8fb0d8", stripes: "#5a7ab0", skin: "#f3d6bb", hair: "#7a4a2a", beard: "#7a4a2a" },
  astro: { tunic: "#eef1f5", skin: "#f3d6bb", hair: "#3b2a20", astro: "#2f5fd8" }, astro2: { tunic: "#eef1f5", skin: "#c99067", hair: "#1e1714", long: true, astro: "#e86a2a" },
  pjsY: { tunic: "#5a6ad8", stripes: "#7f8ef0", skin: "#ecd0b6", hair: "#3b2a20" }, medic: { tunic: "#3a7ac8", skin: "#ecd0b6", hair: "#4a3426", vest: "#e8eef4" },
  robe: { tunic: "#d87a9a", coat: "#c25a7a", skin: "#c99067", hair: "#2b211c", long: true },
  worker: { tunic: "#4a5a6a", coat: "#3a4a5a", skin: "#ecd0b6", cap: "#e8a030", hiviz: "#ff8a1a", beard: "#5a3b2a" },
  teacher: { tunic: "#5a8fc2", skin: "#f5c9a0", hair: "#3b2a20", long: true, glasses: true },
  officeguy: { tunic: "#dfe8f0", skin: "#ecd0b6", hair: "#3b2a20", tie: "#3f5a86", glasses: true },
});

// ---------------- FX ----------------
export const fxGull = (p, ph = 0) => { const g = p.g, w = Math.sin(ph) * 0.8; g.save(); g.translate(300, 500);
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 90, -60 * w - 20, s * 190, -110 * w); g.quadraticCurveTo(s * 110, -20 * w + 20, 0, 18); g.closePath(); g.fillStyle = "#f6f4ee"; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(s * 150, -95 * w + 4); g.lineTo(s * 190, -110 * w); g.lineWidth = 14; g.strokeStyle = "#2a2a30"; g.stroke(); }
  g.beginPath(); g.ellipse(0, 6, 46, 26, 0, 0, 7); g.fillStyle = "#f6f4ee"; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(40, 0); g.lineTo(66, 8); g.lineTo(40, 14); g.fillStyle = "#f2b632"; g.fill(); g.stroke(); g.restore(); };
export const fxLabel = (p, text, bg = "#ffd84a", fg = "#241726", sub = "") => { const g = p.g; g.font = '46px "Anton"'; let sw = sub ? g.measureText(sub).width : 0; g.font = '86px "Anton"'; const w = Math.min(560, Math.max(g.measureText(text).width, sw) + 70);
  p.poly(rrect(300 - w / 2, 330, 300 + w / 2, sub ? 500 : 450, 26), bg, 10); p.poly([[270, sub ? 495 : 445], [330, sub ? 495 : 445], [300, sub ? 560 : 510]], bg, 10); g.fillStyle = bg; g.fillRect(272, sub ? 478 : 428, 56, 22);
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; let s = 86; while (g.measureText(text).width > 520 && s > 30) { s -= 4; g.font = `${s}px "Anton"`; } g.fillText(text, 300, 392); if (sub) { let k = 46; g.font = `${k}px "Anton"`; while (g.measureText(sub).width > w - 50 && k > 20) { k -= 2; g.font = `${k}px "Anton"`; } g.fillText(sub, 300, 460); } };
export const fxBig = (p, text, col = "#ffd84a", size = 200, ol = INK, sub = "", subCol = "#ffffff") => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; let s = size; g.font = `${s}px "Anton"`; while (g.measureText(text).width > 560 && s > 30) { s -= 6; g.font = `${s}px "Anton"`; }
  g.lineJoin = "round"; g.lineWidth = s * 0.16; g.strokeStyle = ol; g.strokeText(text, 300, 480); g.fillStyle = col; g.fillText(text, 300, 480);
  if (sub) { let k = 64; g.font = `${k}px "Anton"`; while (g.measureText(sub).width > 560 && k > 20) { k -= 4; g.font = `${k}px "Anton"`; } const sy_ = 480 + (s >= 170 ? s * 0.62 : s * 0.5 + k * 0.62 + 8); g.lineWidth = 12; g.strokeText(sub, 300, sy_); g.fillStyle = subCol; g.fillText(sub, 300, sy_); } };
// no-box styles: plain outlined text with typewriter reveal, handwritten note with underline, map pin
export const fxPlain = (p, text, col = "#ffffff", k = 1, size = 120, sub = "", subCol = "#ffd84a") => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; let s = size; g.font = `${s}px "Anton"`; while (g.measureText(text).width > 560 && s > 24) { s -= 4; g.font = `${s}px "Anton"`; }
  const n = Math.max(0, Math.min(text.length, Math.round(text.length * k))), full = g.measureText(text).width, shown = text.slice(0, n); g.textAlign = "left"; const x0 = 300 - full / 2;
  g.lineJoin = "round"; g.fillStyle = "rgba(10,8,20,.45)"; g.fillText(shown, x0 + s * 0.05, 480 + s * 0.07); g.lineWidth = s * 0.14; g.strokeStyle = INK; g.strokeText(shown, x0, 480);
  const gr = g.createLinearGradient(0, 480 - s / 2, 0, 480 + s / 2); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.45, col); gr.addColorStop(1, col); g.fillStyle = gr; g.fillText(shown, x0, 480);
  if (n < text.length && n > 0) { const cw = g.measureText(shown).width; g.fillStyle = col; g.fillRect(x0 + cw + 6, 480 - s * 0.38, s * 0.08, s * 0.76); }
  if (sub && k >= 1) { g.textAlign = "center"; let q = 58; g.font = `${q}px "Anton"`; while (g.measureText(sub).width > 560 && q > 20) { q -= 4; g.font = `${q}px "Anton"`; } g.lineWidth = 11; g.strokeText(sub, 300, 480 + s * 0.5 + q * 0.7); g.fillStyle = subCol; g.fillText(sub, 300, 480 + s * 0.5 + q * 0.7); } };
export const fxHand = (p, text, col = "#fff6dc", k = 1, size = 96) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; let s = size; g.font = `italic 700 ${s}px Georgia, serif`; while (g.measureText(text).width > 540 && s > 24) { s -= 4; g.font = `italic 700 ${s}px Georgia, serif`; }
  g.lineJoin = "round"; g.lineWidth = s * 0.16; g.strokeStyle = "rgba(30,16,8,.85)"; g.strokeText(text, 300, 470); g.fillStyle = col; g.fillText(text, 300, 470);
  const w = g.measureText(text).width * Math.min(1, k * 1.15); if (w > 2) { g.lineCap = "round"; g.lineWidth = s * 0.13; g.strokeStyle = "rgba(30,16,8,.85)"; g.beginPath(); g.moveTo(300 - g.measureText(text).width / 2, 470 + s * 0.62); g.quadraticCurveTo(300, 470 + s * 0.52, 300 - g.measureText(text).width / 2 + w, 470 + s * 0.66); g.stroke(); g.lineWidth = s * 0.07; g.strokeStyle = "#e8402a"; g.stroke(); } };
export const fxMapPin = (p, text, col = "#e8402a", sub = "") => { const g = p.g; p.poly([[300, 520], [262, 450], [258, 420], [272, 392], [300, 380], [328, 392], [342, 420], [338, 450]], col, 8); p.ell(300, 422, 16, 16, "#ffffff", 0);
  g.textAlign = "center"; g.textBaseline = "middle"; let s = 74; g.font = `${s}px "Anton"`; while (g.measureText(text).width > 560 && s > 24) { s -= 4; g.font = `${s}px "Anton"`; } g.lineJoin = "round"; g.lineWidth = s * 0.18; g.strokeStyle = INK; g.strokeText(text, 300, 584); g.fillStyle = "#ffffff"; g.fillText(text, 300, 584);
  if (sub) { g.font = '40px "Anton"'; g.lineWidth = 8; g.strokeText(sub, 300, 640); g.fillStyle = col; g.fillText(sub, 300, 640); } };
export const fxBang = (p, t = 1) => { const k = Math.min(1, t); p.poly(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, r = (i % 2 ? 120 : 200) * (0.7 + 0.3 * k); return [300 + Math.cos(a) * r, 480 + Math.sin(a) * r]; }), "#ff5a4a", 10); const g = p.g; g.font = '230px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.lineWidth = 18; g.strokeStyle = INK; g.strokeText("!", 300, 490); g.fillText("!", 300, 490); };
export const fxPing = (p, t, col = "120,255,220") => { const g = p.g; for (let k = 0; k < 3; k++) { const tt = (t + k / 3) % 1; g.beginPath(); g.ellipse(300, 500, 40 + 250 * tt, (40 + 250 * tt) * 0.35, 0, 0, 7); g.lineWidth = 16 * (1 - tt); g.strokeStyle = `rgba(${col},${1 - tt})`; g.stroke(); } };
export const fxSweat = (p) => { p.poly([[300, 380], [345, 500], [300, 540], [255, 500]], "#bfe6ff", 9); p.ell(286, 480, 10, 18, "#ffffff", 0); };
export const fxCrab = (p, ph = 0) => { const g = p.g, s = Math.sin(ph); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[300 + k * 60, 600 + i * 18], [300 + k * (130 + 10 * s), 640 + i * 30], [300 + k * (150 + 10 * s), 700 + i * 26]], 10, "#b83a2a");
  for (const k of [-1, 1]) { p.stroke([[300 + k * 70, 560], [300 + k * 120, 470 + 10 * s]], 14, "#c8402e"); p.poly([[300 + k * 100, 470 + 10 * s], [300 + k * 170, 420 + 10 * s], [300 + k * 150, 480 + 10 * s], [300 + k * 120, 500 + 10 * s]], "#d8483a", 8); }
  p.ell(300, 600, 110, 70, "#d8483a", 10); for (const k of [-1, 1]) { p.stroke([[300 + k * 30, 540], [300 + k * 36, 500]], 8); p.ell(300 + k * 36, 492, 16, 16, "#fff", 6); p.dot(300 + k * 38, 494, 7); } p.stroke([[270, 610], [300, 625], [330, 610]], 7); };
export const fxFish = (p, ph = 0, glowA = 1) => { const g = p.g, gr = g.createRadialGradient(470, 400, 4, 470, 400, 150); gr.addColorStop(0, `rgba(160,255,240,${0.9 * glowA})`); gr.addColorStop(1, "rgba(160,255,240,0)"); g.fillStyle = gr; g.fillRect(300, 230, 340, 340);
  p.poly([[160, 520], [90, 450 + 20 * Math.sin(ph)], [90, 590 + 20 * Math.sin(ph)]], "#2a3a5a", 8); p.ell(280, 520, 150, 90, "#34486e", 10); p.stroke([[330, 450], [420, 360], [470, 400]], 6, "#5a7a9a"); p.ell(470, 400, 18, 18, "#d8fff8", 5);
  p.ell(360, 500, 30, 30, "#fff", 6); p.dot(368, 502, 13); p.stroke([[390, 560], [430, 545]], 6); for (let i = 0; i < 5; i++) p.stroke([[330 + i * 12, 575], [336 + i * 12, 595]], 4, "#fff"); };
export const fxShaft = (p, a = 1) => { const g = p.g, gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, `rgba(200,240,255,${0.35 * a})`); gr.addColorStop(1, "rgba(200,240,255,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(240, 0); g.lineTo(360, 0); g.lineTo(480, 1000); g.lineTo(120, 1000); g.closePath(); g.fill(); };
export const fxPaperStack = (p, n = 1, t = 0) => { for (let i = Math.min(n, 9) - 1; i >= 0; i--) { const dx = i * 18 - 40, dy = -i * 16, rot = (i % 3 - 1) * 0.05; const pts = [[180, 340], [420, 330], [430, 680], [170, 690]].map(([x, y]) => [300 + (x - 300) * Math.cos(rot) - (y - 500) * Math.sin(rot) + dx, 500 + (x - 300) * Math.sin(rot) + (y - 500) * Math.cos(rot) + dy]); p.poly(pts, "#efe2bc", 7); p.ell(pts[0][0] + 160, pts[0][1] + 170, 14, 40, "#d8b86a", 4); p.ell(pts[0][0] + 160, pts[0][1] + 170, 40, 60, null, 5); } };
export const fxRewind = (p, t = 0) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-t * 6); g.lineWidth = 22; g.strokeStyle = "#fff"; g.beginPath(); g.arc(0, 0, 200, 0.3, Math.PI * 1.7); g.stroke(); g.restore();
  for (const dx of [-70, 40]) p.poly([[300 + dx + 60, 410], [300 + dx + 60, 590], [300 + dx - 40, 500]], "#ffd84a", 10); };
export const fxDepthRuler = (p, k = 1) => { const g = p.g; p.poly(rrect(250, 20, 350, 990, 20), "rgba(20,40,60,.55)", 6); g.textAlign = "left"; g.textBaseline = "middle";
  for (let i = 0; i <= 14; i++) { const y = 40 + i * 66, big = i % 5 === 0; g.fillStyle = "#e8f6ff"; g.fillRect(258, y - 3, big ? 70 : 40, 6); if (big && i / 14 <= k + 0.01) { g.font = '58px "Anton"'; g.lineWidth = 10; g.strokeStyle = INK; const s = `${i * 100} m`; g.strokeText(s, 360, y); g.fillStyle = i === 14 ? "#ffd84a" : "#ffffff"; g.fillText(s, 360, y); } }
  g.fillStyle = "#ffd84a"; g.fillRect(262, 40, 18, 924 * k); };
export const fxPin = (p, col = "#ff4a3a") => { p.poly([[300, 820], [220, 560], [380, 560]], col, 10); p.ell(300, 520, 100, 100, col, 10); p.ell(300, 520, 40, 40, "#ffffff", 6); };
export const fxEraser = (p) => { p.poly([[200, 300], [420, 300], [420, 700], [200, 700]], "#f2a0b8", 10); p.poly([[200, 560], [420, 560], [420, 700], [200, 700]], "#3a6ab0", 10); };
export const fxDots = (p, t) => { const g = p.g; for (let i = 0; i < 3; i++) { const a = 0.3 + 0.7 * Math.max(0, Math.sin(t * 6 - i)); p.ell(180 + i * 120, 500, 36, 36, `rgba(255,255,255,${a})`, 6); } };

export const fxDot = (p, a = 1, col = "255,240,200") => { const g = p.g, gr = g.createRadialGradient(300, 500, 2, 300, 500, 120); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.35, `rgba(${col},${0.35 * a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(170, 370, 260, 260); };

export const fxClock = (p, h = 10, m = 30) => { const g = p.g; p.ell(300, 500, 230, 230, "#f6f2e6", 18); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.stroke([[300 + Math.sin(a) * 180, 500 - Math.cos(a) * 180], [300 + Math.sin(a) * 205, 500 - Math.cos(a) * 205]], 12); }
  const ah = (h % 12 + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2; p.stroke([[300, 500], [300 + Math.sin(ah) * 110, 500 - Math.cos(ah) * 110]], 22); p.stroke([[300, 500], [300 + Math.sin(am) * 165, 500 - Math.cos(am) * 165]], 14, "#c0392b"); p.ell(300, 500, 18, 18, "#241726", 0); };
export const fxSnowflake = (p) => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; p.stroke([[300, 500], [300 + Math.cos(a) * 220, 500 + Math.sin(a) * 220]], 26, "#ffffff"); p.stroke([[300 + Math.cos(a) * 130, 500 + Math.sin(a) * 130], [300 + Math.cos(a + 0.4) * 190, 500 + Math.sin(a + 0.4) * 190]], 18, "#ffffff"); p.stroke([[300 + Math.cos(a) * 130, 500 + Math.sin(a) * 130], [300 + Math.cos(a - 0.4) * 190, 500 + Math.sin(a - 0.4) * 190]], 18, "#ffffff"); } };

// ================= microwave cast =================
Object.assign(OUTFITS, {
  percy: { tunic: "#f6f4ee", coat: "#eef0f2", skin: "#f3d6bb", hair: "#4a3426", tie: "#2f5a8c", labPocket: true },
  percyKid: { tunic: "#c0392b", skin: "#f3d6bb", cap: "#5a4a3a", stripes: "#a8322c" },
  eggman: { tunic: "#eef0f2", coat: "#e6eaee", skin: "#ecd0b6", hair: "#2b211c", moustache: "#2a201a", tie: "#a8322c", glasses: true },
  labA: { tunic: "#eef0f2", coat: "#e6eaee", skin: "#c99067", hair: "#1e1714", tie: "#3f7a3a" },
  labB: { tunic: "#eef0f2", coat: "#e6eaee", skin: "#f5c9a0", hair: "#7a4a2a", long: true, glasses: true },
  labC: { tunic: "#eef0f2", coat: "#e6eaee", skin: "#ecd0b6", hair: "#e8e2d6", brows: "#e8e2d6", moustache: "#e8e2d6", tie: "#6a3a5a", stout: true },
  labD: { tunic: "#eef0f2", coat: "#e6eaee", skin: "#f3d6bb", cap: "#2c3e5c", tie: "#c0392b" },
  rosie: { tunic: "#2f5a8c", skin: "#f3d6bb", cap: "#c0392b", long: true, hair: "#5a3b2a" },
  rosie2: { tunic: "#3f6a4a", skin: "#c99067", cap: "#e8c45a", long: true, hair: "#1e1714" },
  rosie3: { tunic: "#6a5a8a", skin: "#ecd0b6", cap: "#2f6fae", long: true, hair: "#c87a3a" },
  mech: { tunic: "#4a5a6a", skin: "#ecd0b6", cap: "#6a5a4a", apron: "#8a7a6a", moustache: "#4a3020" },
  mech2: { tunic: "#5a4a3a", skin: "#c99067", cap: "#3a3a3e" },
  comA: { tunic: "#6a4a3a", coat: "#5a3a2a", skin: "#f3d6bb", bowler: "#3a2a22", tie: "#a8322c" },
  comB: { tunic: "#3a4a6a", coat: "#2c3a56", skin: "#ecd0b6", bowler: "#22283a", moustache: "#3a2a20" },
  comC: { tunic: "#8a3a4a", skin: "#f5c9a0", hair: "#3b2a20", dress: "#8a3a4a", bowler: "#2a2a30" },
  comD: { tunic: "#4f6f4a", coat: "#3f5a3a", skin: "#c99067", bowler: "#5a4a3a" },
  comE: { tunic: "#c8a46a", skin: "#ecd0b6", hair: "#7a4a2a", dress: "#c8a46a", bowler: "#7a3a4a" },
  comF: { tunic: "#5a5a62", coat: "#4a4a52", skin: "#f3d6bb", bowler: "#2e2a36", glasses: true, tie: "#2f6f8a" },
  sailorM: { tunic: "#f2f0ea", stripes: "#2c4f8c", skin: "#f3d6bb", cap: "#f2f0ea" },
  vendor: { tunic: "#f2f0ea", skin: "#c99067", cap: "#c0392b", apron: "#f2f0ea", moustache: "#2a201a", tie: "#c0392b" },
  mom: { tunic: "#e86a5a", skin: "#c99067", hair: "#2b211c", long: true },
  dad: { tunic: "#3f7aa8", skin: "#f3d6bb", hair: "#7a4a2a", beard: "#7a4a2a" },
  kidM: { tunic: "#f2c230", skin: "#ecd0b6", hair: "#3b2a20" },
  teacherOld: { tunic: "#5a4a6a", skin: "#f3d6bb", hair: "#e8e2d6", dress: "#5a4a6a", long: true, glasses: true },
});
const GOO = "#5a3018", GOO_L = "#8a5230";
// extra props / overlays, drawn after the face (called from romanFront via opts.after)
export const microExtras = (p, O, opts, G) => {
  const { cx, hc, H, HH, chin, tcx, T, u, torsoBot } = G;
  const goo = opts.goo || 0;
  if (O.labPocket) { // breast-height side pocket on the coat (viewer's left)
    const px = tcx - 0.55 * T.a, py = chin + 0.62 * HH;
    p.poly(rrect(px - 17 * u, py - 12 * u, px + 17 * u, py + 18 * u, 3 * u), "#e2e6ea", 1.6 * u);
    if (goo > 0) { const L = goo * 34 * u; p.poly([[px - 16 * u, py - 11 * u], [px + 16 * u, py - 11 * u], [px + 14 * u, py - 4 * u], [px + 8 * u, py + 4 * u + L * 0.6], [px + 3 * u, py - 2 * u], [px - 3 * u, py + 8 * u + L], [px - 9 * u, py - 1 * u], [px - 15 * u, py + 2 * u + L * 0.35]], GOO, 1.6 * u);
      p.ell(px - 3 * u, py + 9 * u + L, 4 * u, 5 * u, GOO, 1.4 * u); p.ell(px - 6 * u, py - 7 * u, 5 * u, 2 * u, GOO_L, 0); }
  }
  const pr = opts.prop;
  const hand = [tcx + (T.a * 1.1 + 56 * u), chin + 0.12 * HH - 0.42 * HH]; // R "palm" hand
  const carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "goohand") { const [hx, hy] = hand; p.poly([[hx - 12 * u, hy - 26 * u], [hx + 12 * u, hy - 26 * u], [hx + 13 * u, hy + 2 * u], [hx + 7 * u, hy + 16 * u], [hx + 3 * u, hy + 4 * u], [hx - 2 * u, hy + 24 * u], [hx - 7 * u, hy + 4 * u], [hx - 13 * u, hy + 8 * u]], GOO, 1.8 * u);
    p.ell(hx - 2 * u, hy + 27 * u, 3.5 * u, 4.5 * u, GOO, 1.2 * u); p.ell(hx - 5 * u, hy - 18 * u, 4 * u, 2.5 * u, GOO_L, 0); }
  if (pr === "candy") { const [hx, hy] = carry; p.poly(rrect(hx - 26 * u, hy - 10 * u, hx + 26 * u, hy + 10 * u, 2 * u), "#c0392b", 2 * u); p.poly(rrect(hx - 8 * u, hy - 10 * u, hx + 26 * u, hy + 10 * u, 2 * u), "#6a3a1e", 1.4 * u); p.band([[hx - 20 * u, hy], [hx - 12 * u, hy]], "#f2c230", 5 * u, 0); }
  if (pr === "popbag") { const [hx, hy] = carry; p.poly([[hx - 20 * u, hy - 26 * u], [hx + 20 * u, hy - 26 * u], [hx + 24 * u, hy + 22 * u], [hx - 24 * u, hy + 22 * u]], "#e8d4a8", 2.2 * u);
    for (let i = -1; i <= 1; i++) p.band([[hx + i * 12 * u, hy - 24 * u], [hx + i * 13 * u, hy + 20 * u]], "#c0392b", 4 * u, 0);
    for (let i = 0; i < 6; i++) p.ell(hx - 14 * u + i * 6 * u, hy - 28 * u - (i % 2) * 4 * u, 4 * u, 3.4 * u, "#f2d27a", 1 * u); }
  if (pr === "egg") { const [hx, hy] = carry; p.ell(hx, hy - 6 * u, 11 * u, 14 * u, "#f6efe0", 2 * u); }
  if (pr === "hotdog") { const [hx, hy] = carry; p.poly(rrect(hx - 30 * u, hy - 6 * u, hx + 30 * u, hy + 10 * u, 8 * u), "#e8b870", 2 * u); p.poly(rrect(hx - 34 * u, hy - 10 * u, hx + 34 * u, hy + 1 * u, 6 * u), "#c0503a", 1.8 * u); p.stroke([[hx - 24 * u, hy - 5 * u], [hx - 12 * u, hy - 7 * u], [hx, hy - 4 * u], [hx + 12 * u, hy - 7 * u], [hx + 24 * u, hy - 5 * u]], 2.2 * u, "#f2c230"); }
  if (pr === "tube") { const [hx, hy] = carry; p.poly(rrect(hx - 18 * u, hy - 24 * u, hx + 18 * u, hy + 24 * u, 4 * u), "#c8783a", 2 * u); for (let i = -2; i <= 2; i++) p.band([[hx - 26 * u, hy + i * 8 * u], [hx + 26 * u, hy + i * 8 * u]], "#e0985a", 3 * u, 0.8 * u); p.ell(hx, hy, 8 * u, 8 * u, "#5a3a2a", 1.2 * u); }
  if (pr === "bowl") { const [hx, hy] = [tcx, chin + 0.45 * HH]; for (let i = 0; i < 9; i++) p.ell(hx - 24 * u + (i % 5) * 12 * u, hy - 14 * u - Math.floor(i / 5) * 8 * u, 7 * u, 6 * u, "#fff6dc", 1.2 * u); p.poly([[hx - 34 * u, hy - 12 * u], [hx + 34 * u, hy - 12 * u], [hx + 24 * u, hy + 14 * u], [hx - 24 * u, hy + 14 * u]], "#3a8ac8", 2 * u); }
  if (pr === "pail") { const [hx, hy] = [tcx + 0.95 * T.a + 8 * u, torsoBot - 0.05 * HH]; p.stroke([[hx - 14 * u, hy - 12 * u], [hx, hy - 28 * u], [hx + 14 * u, hy - 12 * u]], 2 * u); p.poly(rrect(hx - 16 * u, hy - 12 * u, hx + 16 * u, hy + 14 * u, 3 * u), "#9aa1a8", 2 * u); }
  const yk = opts.yolk || 0;
  if (yk > 0) { const s = 0.6 + 0.4 * Math.min(1, yk * 2), r = H.a * 0.9 * s, fx = cx + 6 * u;
    const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rr2 = r * (i % 2 ? 0.75 : 1.05 + 0.15 * Math.sin(i * 2.3)); pts.push([fx + Math.cos(a) * rr2, hc + Math.sin(a) * rr2 * 0.9]); }
    p.poly(pts, "#fff4d8", 1.8 * u); p.ell(fx + 4 * u, hc + 4 * u, r * 0.42, r * 0.38, "#f2a81a", 1.6 * u); p.ell(fx - 2 * u, hc - 2 * u, r * 0.12, r * 0.08, "#ffe27a", 0);
    for (const [dx, L] of [[-0.6, 1], [0.1, 1.6], [0.55, 0.8]]) { const x = fx + dx * r, y0 = hc + r * 0.6, y1 = y0 + L * yk * 50 * u; p.band([[x, y0], [x, y1]], "#fff4d8", 8 * u, 1.4 * u, "round"); }
    // goggle eyes peek through
    for (const s2 of [-1, 1]) { p.ell(fx + s2 * 13 * u, hc - 2 * u, 7 * u, 7 * u, "#ffffff", 1.6 * u); p.dot(fx + s2 * 13 * u + 2 * u, hc - 1 * u, 3 * u); }
  }
};
// lens splat of egg yolk (covers the card), k = 0..1 slide-off progress
export const fxSplat = (p, k = 0) => { const g = p.g, r = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const blob = (cx, cy, R, n, col, ol) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = R * (i % 2 ? 0.62 + 0.2 * r(i + R) : 0.95 + 0.4 * r(i * 3 + R)); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.1]); } p.poly(pts, col, ol); };
  blob(300, 470, 330, 28, "#fff2cc", 10); blob(300, 480, 250, 22, "#ffe9a8", 0);
  for (let i = 0; i < 9; i++) { const x = 60 + i * 60, L = 120 + 260 * r(i + 5) + 600 * k; p.band([[x, 600], [x, 600 + L]], "#fff2cc", 30 + 20 * r(i), 8, "round"); }
  blob(330, 460, 140, 18, "#f2a81a", 8); p.ell(285, 420, 40, 26, "#ffe27a", 0); p.ell(400, 520, 16, 10, "#ffffff", 0);
  for (let i = 0; i < 14; i++) p.ell(60 + r(i * 7) * 480, 120 + r(i * 11) * 760, 12 + 22 * r(i), 12 + 22 * r(i), "#fff2cc", 6); };
export const fxSteam = (p, k = 0) => { const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k) * 0.85; for (let i = 0; i < 6; i++) { const a = i * 1.1, rr = 80 + 120 * k; p.ell(300 + Math.cos(a) * rr * 0.6, 520 - k * 220 + Math.sin(a) * rr * 0.4, 90 + 60 * k, 70 + 50 * k, "#f4f6f8", 0); } g.restore(); };
// infographic gauge card: title, bar, value text
export const fxGauge = (p, level, title = "PRESSURE", val = "", col = null, pulse = 0) => { const g = p.g, L = Math.max(0, Math.min(1, level)), c = col || (L < 0.4 ? "#3fbf5a" : L < 0.75 ? "#f2b632" : "#e2363b");
  p.poly(rrect(40, 300, 560, 720, 46), "#fdf7e8", 16); g.fillStyle = INK; g.font = "64px Anton"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(title, 300, 370);
  p.poly(rrect(90, 430, 510, 510, 30), "#d8cfbd", 10); p.poly(rrect(95, 435, 95 + Math.max(0.03, L) * 410, 505, 26), c, 0);
  for (let i = 1; i < 5; i++) p.stroke([[90 + i * 84, 440], [90 + i * 84, 500]], 4, "rgba(0,0,0,.25)");
  g.fillStyle = c; g.font = "100px Anton"; g.fillText(val, 300, 615); if (pulse > 0) { g.globalAlpha = pulse; p.poly(rrect(40, 300, 560, 720, 46), null, 30); g.globalAlpha = 1; } };
// thermometer
export const fxThermo = (p, level, txt = "") => { const g = p.g, L = Math.max(0, Math.min(1, level));
  p.poly(rrect(220, 120, 380, 800, 80), "#fdf7e8", 16); p.ell(300, 830, 110, 110, "#fdf7e8", 16); p.ell(300, 830, 80, 80, "#e2363b", 0);
  const top = 760 - L * 600; p.poly(rrect(262, top, 338, 830, 38), "#e2363b", 0); for (let i = 0; i < 7; i++) p.stroke([[380, 200 + i * 90], [420, 200 + i * 90]], 8);
  if (txt) { g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 18; g.font = "120px Anton"; g.textAlign = "center"; g.strokeText(txt, 300, 70); g.fillText(txt, 300, 70); } };
// waves radiating from a source on the left edge (radar / microwaves)
export const fxWaves = (p, t, col = "#9ff0ff") => { const g = p.g; for (let k = 0; k < 4; k++) { const tt = (t + k / 4) % 1, r = 60 + 480 * tt; g.globalAlpha = Math.sin(tt * Math.PI); g.lineWidth = 26; g.strokeStyle = "#241726";
    g.beginPath(); g.arc(40, 500, r, -0.7, 0.7); g.stroke(); g.lineWidth = 14; g.strokeStyle = col; g.beginPath(); g.arc(40, 500, r, -0.7, 0.7); g.stroke(); } g.globalAlpha = 1; };
// curved arrow pointer (for "H2O" etc.)
export const fxArrowDown = (p, col = "#ffd84a") => { p.poly([[230, 300], [370, 300], [370, 620], [450, 620], [300, 820], [150, 620], [230, 620]], col, 16); };

// ================= trans-siberian cast =================
Object.assign(OUTFITS, {
  trav: { tunic: "#3f6a8a", coat: "#2c3e5c", skin: "#f3d6bb", hair: "#4a3426", ushanka: "#6a4a32" },
  trav2: { tunic: "#8a3a3a", coat: "#6a2a2a", skin: "#ecd0b6", hair: "#2b211c", moustache: "#2a201a", ushanka: "#3a3a3e" },
  watchman: { tunic: "#d8d2c4", skin: "#f3d6bb", hair: "#5a3b2a", tie: "#2f5a8c", glasses: true },
  babushka: { tunic: "#6a3a5a", skin: "#f3d6bb", hair: "#d8d2c8", dress: "#6a3a5a", scarf: "#d8402a", scarfDot: "#f2e6c8" },
  girl: { tunic: "#e8a03a", skin: "#f5c9a0", hair: "#7a4a2a", long: true },
  kidT: { tunic: "#3fa86a", skin: "#ecd0b6", hair: "#3b2a20" },
  prov: { tunic: "#1f3a66", coat: "#1f3a66", skin: "#f3d6bb", hair: "#c87a3a", long: true, cap: "#1f3a66", badge: true, tie: "#c0392b" },
  commuterR: { tunic: "#5a4a3a", coat: "#4a3a2c", skin: "#f3d6bb", ushanka: "#2a2622", glasses: true },
  commuterR2: { tunic: "#3a5a4a", coat: "#2a4a3a", skin: "#c99067", scarf: "#3a6aa8", scarfDot: "#ffffff", dress: "#3a5a4a" },
  worker1891: { tunic: "#b8a888", skin: "#e8c8a8", cap: "#4a3a2a", beard: "#5a3b2a", apron: "#8a7a5a" },
  worker1891b: { tunic: "#9a8a6a", skin: "#e8c8a8", hair: "#3a2a1a", beard: "#3a2a1a", stripes: "#7a6a4a" },
  foreman1891: { tunic: "#4a4a52", coat: "#3a3a42", skin: "#f0d0b0", bowler: "#2a2a2e", moustache: "#4a3020" },
  sailorV: { tunic: "#f2f0ea", stripes: "#2c4f8c", skin: "#f3d6bb", cap: "#1f2a44" },
});
export const tsExtras = (p, O, opts, G) => { const { cx, hc, H, u } = G;
  if (O.ushanka) { const top = hc - H.b * 1.02, c = O.ushanka; p.poly(rrect(cx - H.a * 1.06, top - 0.22 * H.b, cx + H.a * 1.06, top + 0.42 * H.b, 0.3 * H.b), c, 2.4 * u);
    for (const s of [-1, 1]) p.poly(rrect(cx + s * H.a * 0.98 - 0.16 * H.a, top + 0.3 * H.b, cx + s * H.a * 0.98 + 0.16 * H.a, top + 0.95 * H.b, 0.1 * H.a), c, 2.2 * u);
    for (let i = 0; i < 9; i++) p.ell(cx - H.a * 0.9 + i * H.a * 0.225, top - 0.16 * H.b, 0.09 * H.a, 0.05 * H.b, "rgba(255,255,255,.18)", 0);
    p.band([[cx - H.a * 1.02, top + 0.4 * H.b], [cx + H.a * 1.02, top + 0.4 * H.b]], "rgba(0,0,0,.25)", 3 * u, 0); }
  if (O.scarf) { const top = hc - H.b * 1.04, c = O.scarf; p.poly([[cx - H.a * 1.08, hc + 0.1 * H.b], [cx - H.a * 1.0, top + 0.2 * H.b], [cx - H.a * 0.4, top - 0.06 * H.b], [cx + H.a * 0.4, top - 0.06 * H.b], [cx + H.a * 1.0, top + 0.2 * H.b], [cx + H.a * 1.08, hc + 0.1 * H.b], [cx + H.a * 0.88, hc - 0.38 * H.b], [cx - H.a * 0.88, hc - 0.38 * H.b]], c, 2.4 * u);
    for (let i = 0; i < 14; i++) p.ell(cx - H.a * 0.8 + (i % 7) * H.a * 0.27, top + 0.12 * H.b + Math.floor(i / 7) * 0.22 * H.b, 0.05 * H.a, 0.05 * H.a, O.scarfDot || "#fff", 0);
    p.poly([[cx - 0.18 * H.a, hc + H.b * 0.98], [cx + 0.18 * H.a, hc + H.b * 0.98], [cx + 0.1 * H.a, hc + H.b * 1.25], [cx - 0.1 * H.a, hc + H.b * 1.25]], c, 2 * u); }
  const pr = opts.prop; const { chin, HH } = G; const carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "tea") { const [hx, hy] = carry; p.poly([[hx - 15 * u, hy - 26 * u], [hx + 15 * u, hy - 26 * u], [hx + 13 * u, hy + 20 * u], [hx - 13 * u, hy + 20 * u]], "#c86a1e", 2 * u); p.poly(rrect(hx - 17 * u, hy - 4 * u, hx + 17 * u, hy + 24 * u, 3 * u), "#b8bcc4", 2 * u); p.stroke([[hx + 17 * u, hy], [hx + 27 * u, hy + 4 * u], [hx + 17 * u, hy + 18 * u]], 3 * u, "#9aa0a8"); }
  if (pr === "cards") { const [hx, hy] = carry; for (let i = 0; i < 4; i++) { p.rot = null; p.poly(rrect(hx - 24 * u + i * 9 * u, hy - 24 * u - Math.abs(i - 1.5) * 3 * u, hx - 4 * u + i * 9 * u, hy + 6 * u, 3 * u), "#ffffff", 1.6 * u); } p.ell(hx + 6 * u, hy - 10 * u, 4 * u, 4 * u, "#c0392b", 0); }
  if (pr === "sledge") { const [hx, hy] = carry; p.stroke([[hx - 40 * u, hy + 60 * u], [hx + 10 * u, hy - 30 * u]], 6 * u, "#6a4a2a"); p.poly(rrect(hx - 4 * u, hy - 48 * u, hx + 34 * u, hy - 24 * u, 4 * u), "#4a4a52", 2 * u); }
  if (pr === "rail") { p.poly(rrect(cx - 150 * u, chin - 0.2 * HH, cx + 150 * u, chin - 0.2 * HH + 16 * u, 2 * u), "#6a6a72", 2 * u); }
  if (pr === "watch") { const [hx, hy] = carry; p.ell(hx, hy - 6 * u, 16 * u, 16 * u, "#e8c45a", 2 * u); p.ell(hx, hy - 6 * u, 11 * u, 11 * u, "#fffaf0", 1.4 * u); p.stroke([[hx, hy - 6 * u], [hx, hy - 14 * u]], 2 * u); p.stroke([[hx, hy - 6 * u], [hx + 6 * u, hy - 4 * u]], 2 * u); }
};
// ---- infographic cards ----
// route vs USA x2 comparison
export const fxCompare = (p, k = 1) => { const g = p.g; p.poly(rrect(30, 260, 570, 760, 40), "#fdf7e8", 14);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "52px Anton"; g.fillText("TRANS-SIBERIAN", 300, 320);
  const L = 470 * Math.min(1, k * 1.6); p.poly(rrect(65, 360, 65 + Math.max(20, L), 400, 18), "#e2363b", 8); g.fillStyle = INK; g.font = "40px Anton"; if (k > 0.5) g.fillText("9,289 KM", 300, 432);
  const us = [[-124.5, 48.5], [-123, 46], [-124, 42], [-122.5, 37.5], [-117, 32.5], [-111, 31.3], [-106.5, 31.8], [-104, 29.5], [-100, 28], [-97.4, 26], [-97.5, 28], [-94, 29.6], [-89, 30.2], [-85, 29.7], [-83, 29], [-82.6, 27], [-80.4, 25.2], [-80, 27], [-81.4, 30.5], [-80.8, 32.2], [-76, 35], [-76, 37.5], [-74, 40.5], [-70, 41.7], [-70.5, 43], [-67, 45], [-69, 47.4], [-71.5, 45], [-75, 45], [-79, 43.3], [-83, 42], [-82.5, 45.3], [-84.5, 46.5], [-89, 48], [-95, 49], [-123, 49]];
  for (let n = 0; n < 2; n++) { const a = Math.min(1, Math.max(0, (k - 0.35 - n * 0.25) * 4)); if (a <= 0) continue; g.globalAlpha = a; const x0 = 65 + n * 235, w = 235, sx = w / 57.5, sy = sx * 1.25;
    p.poly(us.map(([lo, la]) => [x0 + (lo + 124.5) * sx, 470 + (49.5 - la) * sy]), n ? "#3a7fc0" : "#5f9fd8", 6); g.globalAlpha = 1; }
  g.fillStyle = INK; g.font = "46px Anton"; if (k > 0.85) { g.fillText("USA", 182, 655); g.fillText("USA", 418, 655); g.fillStyle = "#e2363b"; g.font = "92px Anton"; g.fillText("× 2", 300, 720); } };
// eight time-zone bands with a train marker, k = 0..1 progress, n = hours lost so far
export const fxZones = (p, k = 0) => { const g = p.g; const cols = ["#5f9fd8", "#7fc0a0", "#c8d86a", "#f2c230", "#f29a3a", "#e86a5a", "#c05a9a", "#7a5ad8"];
  p.poly(rrect(20, 330, 580, 690, 36), "#fdf7e8", 14); g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "58px Anton"; g.fillText("8 TIME ZONES", 300, 385);
  for (let i = 0; i < 8; i++) { const x = 50 + i * 62.5; p.poly(rrect(x, 430, x + 60, 560, 8), cols[i], 5); g.fillStyle = INK; g.font = "30px Anton"; g.fillText(i === 0 ? "+0" : "+" + i, x + 30, 535); }
  const tx = 50 + Math.min(1, k) * 500; p.poly(rrect(tx - 26, 446, tx + 26, 490, 10), "#e2363b", 6); p.ell(tx - 14, 492, 7, 7, INK, 0); p.ell(tx + 14, 492, 7, 7, INK, 0);
  g.fillStyle = INK; g.font = "40px Anton"; g.fillText("MOSCOW", 120, 615); g.fillText("PACIFIC", 480, 615); p.stroke([[190, 615], [400, 615]], 6); p.poly([[400, 602], [420, 615], [400, 628]], INK, 0); };
// rubber stamp
export const fxStamp = (p, text = "DAY 2", col = "#e2363b") => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.12); g.lineWidth = 22; g.strokeStyle = col; g.strokeRect(-250, -110, 500, 220); g.lineWidth = 8; g.strokeRect(-228, -88, 456, 176); g.fillStyle = col; let fs_ = 150; g.font = fs_ + "px Anton"; while (g.measureText(text).width > 420 && fs_ > 40) { fs_ -= 4; g.font = fs_ + "px Anton"; } g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 0, 8); g.restore(); };
export const fxSummary = (p) => { const g = p.g; p.poly(rrect(30, 250, 570, 770, 40), "#fdf7e8", 14); g.textAlign = "center"; g.textBaseline = "middle";
  [["9,289 KM", "#e2363b"], ["7 DAYS", INK], ["8 TIME ZONES", "#3a7fc0"], ["0 TRAIN CHANGES", "#2f8a5a"]].forEach(([t, c], i) => { g.fillStyle = c; let s = 84; g.font = s + "px Anton"; while (g.measureText(t).width > 480) { s -= 4; g.font = s + "px Anton"; } g.fillText(t, 300, 330 + i * 118); }); };
export const fxHeart = (p) => { p.poly([[300, 720], [120, 520], [130, 380], [230, 340], [300, 420], [370, 340], [470, 380], [480, 520]], "#ff5a7a", 14); };

// ================= Moon Hoax (1835) cast, creatures and infographics =================
import { LAND as LAND_ } from './paint6.js';
Object.assign(OUTFITS, {
  herschel: { tunic: "#2a2a36", skin: "#f3d6bb", hair: "#dcd6cc", brows: "#dcd6cc", vest: "#4a3a48", tie: "#f6f4ee" },
  locke: { tunic: "#f0e8d6", skin: "#f5c9a0", hair: "#4a2f20", vest: "#6a3a2a", tie: "#262630", sleeve: true },
  newsboyA: { tunic: "#c8843a", skin: "#ecd0b6", cap: "#3a3a46", tie: "#3f5a86" },
  newsboyB: { tunic: "#6a7a4a", skin: "#c99067", cap: "#4a3a2a", tie: "#a8322c" },
  gentT: { tunic: "#2f3a5a", skin: "#f5c9a0", tophat: "#1e1e26", vest: "#c8b090", tie: "#f4f4f0", moustache: "#4a3020" },
  gentT2: { tunic: "#5a3a2a", skin: "#f3d6bb", tophat: "#2a2420", vest: "#7a2c26", tie: "#f4f4f0", beard: "#8a8278" },
  gentT3: { tunic: "#3a5a4a", skin: "#c99067", tophat: "#262230", vest: "#d8c8a0", tie: "#262630" },
  ladyB: { tunic: "#6a8fb8", skin: "#f5c9a0", hair: "#5a3b2a", dress: "#6a8fb8", bonnet: "#efe0b8" },
  ladyB2: { tunic: "#9a4a6a", skin: "#f3d6bb", hair: "#2b211c", dress: "#9a4a6a", bonnet: "#f2d0d8" },
  ladyB3: { tunic: "#5a7a4a", skin: "#c99067", hair: "#1e1714", dress: "#5a7a4a", bonnet: "#e8d8c0" },
  sciT: { tunic: "#2a3a4a", skin: "#f3d6bb", tophat: "#1e1e26", glasses: true, beard: "#e8e2d6", brows: "#e8e2d6", tie: "#f4f4f0" },
  sciT2: { tunic: "#4a3a2a", skin: "#ecd0b6", tophat: "#2a2420", glasses: true, moustache: "#6a5a4a", tie: "#f4f4f0", vest: "#2f4f3a" },
  sciT3: { tunic: "#3a2f4a", skin: "#f5c9a0", tophat: "#1e1e26", hair: "#8a7a6a", glasses: true, tie: "#f4f4f0" },
  clerk35: { tunic: "#ece5d2", skin: "#ecd0b6", hair: "#5a3b2a", vest: "#2f4f3a", tie: "#a8322c", glasses: true },
  pressman: { tunic: "#d8d0c0", skin: "#c99067", cap: "#3a3a3a", apron: "#4a4a4a", moustache: "#2a201a" },
  batman: { tunic: "#b8763c", skin: "#f0c8a0", hair: "#c06a30", wings: "#5e3e34", fur: true },
  batlady: { tunic: "#c88a4a", skin: "#f3d0a8", hair: "#d07a3a", long: true, wings: "#6a4638", fur: true },
  batkid: { tunic: "#a86a3a", skin: "#f0c8a0", hair: "#b0602a", wings: "#5a3c32", fur: true },
});
const batWings = (p, cx, chin, HH, W, flap, col, u) => {
  for (const s of [-1, 1]) { const sx = cx + s * 0.22 * W, sy = chin + 0.22 * HH, tipY = chin - 0.75 * HH + flap * 1.1 * HH, tipX = cx + s * 1.3 * W, elbowX = cx + s * 0.72 * W, elbowY = chin - 0.35 * HH + flap * 0.55 * HH;
    const lo = sy + 0.95 * HH - flap * 0.4 * HH;
    const pts = [[sx, sy - 0.1 * HH], [elbowX, elbowY], [tipX, tipY]];
    for (let k = 1; k <= 4; k++) { const t = k / 4, x = tipX + (sx - tipX) * t, y = tipY + (lo - tipY) * t; pts.push([x - s * 0.04 * W, y + 0.18 * HH * Math.sin(t * Math.PI) - 0.02 * HH]); pts.push([x + (sx - tipX) * 0.06, y + 0.05 * HH]); }
    pts.push([sx, lo - 0.1 * HH]);
    p.gradFill(pts, col, mul(col, [0.6, 0.55, 0.6]), rad(-120)); p.inkRing(pts, 5 * u, 0.5);
    for (let k = 1; k <= 3; k++) { const t = k / 4, x = tipX + (sx - tipX) * t, y = tipY + (lo - tipY) * t; p.stroke([[elbowX, elbowY], [x, y + 0.04 * HH]], 2.2 * u, mul(col, [0.55, 0.5, 0.55])); }
    p.stroke([[sx, sy - 0.1 * HH], [elbowX, elbowY], [tipX, tipY]], 4 * u, mul(col, [0.5, 0.45, 0.5])); }
};
export const mhExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, u } = G;
  if (O.tophat) { const top = hc - H.b * 0.78, c = O.tophat, br = top + 0.04 * HH;
    p.poly([[cx - H.a * 0.62, br], [cx - H.a * 0.56, top - 0.95 * H.b], [cx + H.a * 0.56, top - 0.95 * H.b], [cx + H.a * 0.62, br]], c, 2.4 * u);
    p.poly(rrect(cx - H.a * 0.6, br - 0.22 * H.b, cx + H.a * 0.6, br - 0.08 * H.b, 2), "#8a2a2a", 0);
    p.poly(rrect(cx - H.a * 1.0, br - 0.05 * H.b, cx + H.a * 1.0, br + 0.1 * H.b, 0.07 * H.b), c, 2.4 * u);
    p.stroke([[cx - H.a * 0.4, top - 0.85 * H.b], [cx - H.a * 0.44, br - 0.3 * H.b]], 3 * u, "rgba(255,255,255,.18)"); }
  if (O.bonnet) { const c = O.bonnet; p.ell(cx, hc - 0.15 * H.b, H.a * 1.16, H.b * 1.06, c, 2.4 * u, 180, 360); p.poly(rrect(cx - H.a * 1.16, hc - 0.2 * H.b, cx + H.a * 1.16, hc + 0.04 * H.b, 0.08 * H.b), c, 2.2 * u);
    p.stroke([[cx - H.a * 0.9, hc + 0.05 * H.b], [cx - H.a * 0.5, hc + 1.1 * H.b]], 3 * u, "#c8484a"); p.stroke([[cx + H.a * 0.9, hc + 0.05 * H.b], [cx + H.a * 0.5, hc + 1.1 * H.b]], 3 * u, "#c8484a"); }
  if (O.fur) for (let i = 0; i < 18; i++) { const a = i * 2.4, x = cx + Math.cos(a) * H.a * 0.55 * ((i % 5) / 5 + 0.3), y = chin + 0.25 * HH + ((i * 0.37) % 1) * 0.8 * HH; p.stroke([[x, y], [x + 4 * u, y + 7 * u]], 1.6 * u, "rgba(80,40,20,.45)"); }
  const pr = opts.prop, carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "news") { const x0 = cx - 0.55 * H.a, x1 = cx + 0.95 * H.a, y0 = chin + 0.05 * HH, y1 = chin + 0.95 * HH; p.poly([[x0, y0], [x1, y0 - 4 * u], [x1 + 2 * u, y1], [x0 - 2 * u, y1 + 3 * u]], "#f4efe2", 2.2 * u);
    const g = p.g; g.fillStyle = INK; g.font = `${Math.round(13 * u)}px "Anton"`; g.textAlign = "center"; g.fillText("LE JOURNAL", (x0 + x1) / 2, y0 + 15 * u); for (let k = 0; k < 6; k++) p.stroke([[x0 + 6 * u, y0 + (24 + k * 7) * u], [x1 - 6 * u, y0 + (24 + k * 7) * u]], 1.6 * u, "rgba(36,23,38,.45)");
    p.ell(x0 + (x1 - x0) * 0.68, y0 + 52 * u, 9 * u, 9 * u, "#e8e0c8", 1.4 * u); }
  if (pr === "quill") { const [hx, hy] = carry; p.poly([[hx, hy], [hx + 30 * u, hy - 70 * u], [hx + 40 * u, hy - 66 * u], [hx + 6 * u, hy + 2 * u]], "#f6f2e8", 1.8 * u); p.stroke([[hx, hy + 2 * u], [hx - 4 * u, hy + 10 * u]], 2 * u); }
  if (pr === "book") { const [hx, hy] = carry; p.poly(rrect(hx - 22 * u, hy - 30 * u, hx + 22 * u, hy + 24 * u, 3 * u), "#7a2c26", 2 * u); p.stroke([[hx - 16 * u, hy - 24 * u], [hx - 16 * u, hy + 18 * u]], 2 * u, "#d9a845"); }
  if (pr === "torch") { const [hx, hy] = carry; p.stroke([[hx, hy + 20 * u], [hx + 6 * u, hy - 40 * u]], 6 * u, "#6a4a2a"); p.ell(hx + 7 * u, hy - 52 * u, 12 * u, 18 * u, "#ffb030", 1.6 * u); p.ell(hx + 7 * u, hy - 48 * u, 6 * u, 9 * u, "#fff0a0", 0); }
};
// ---- creatures (our own designs) ----
export const fxUnicorn = (p, ph = 0, col = "#7fb4f2", mane = "#f4f6ff", dir = 1) => { const g = p.g; g.save(); if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  const s = Math.sin(ph * Math.PI * 2), c = Math.cos(ph * Math.PI * 2), by = 740 + 10 * Math.abs(s), dark = mul(col, [0.62, 0.62, 0.72]), LEG = (x, a, near) => { const k = near ? col : dark, kx = x + Math.sin(a) * 40, ky = by + 120; p.stroke([[x, by + 30], [kx, ky], [kx + Math.sin(a + 0.6) * 30, 960]], 40, INK); p.stroke([[x, by + 30], [kx, ky], [kx + Math.sin(a + 0.6) * 30, 960]], 28, k); p.ell(kx + Math.sin(a + 0.6) * 30, 962, 22, 12, "#e8c45a", 6); };
  LEG(220, 1.2 * s, false); LEG(390, -1.2 * s, false);
  p.poly([[130, by - 10], [100, by - 30 + 30 * c], [60, by + 80 + 20 * c], [110, by + 40]], mane, 10); // tail
  const body = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; body.push([300 + Math.cos(a) * 175, by + Math.sin(a) * 82]); } p.gradFill(body, col, dark, rad(-120)); p.inkRing(body, 10, 0.5);
  const neck = [[380, by - 60], [430, by - 230 + 6 * s], [495, by - 250 + 6 * s], [500, by - 190 + 6 * s], [460, by - 10]]; p.gradFill(neck, col, dark, rad(-120)); p.inkRing(neck, 10, 0.5);
  const hx = 505, hy = by - 225 + 6 * s; const head = [[hx - 40, hy - 30], [hx + 20, hy - 40], [hx + 80, hy + 20], [hx + 70, hy + 50], [hx + 10, hy + 40], [hx - 30, hy + 20]]; p.gradFill(head, col, dark, rad(-120)); p.inkRing(head, 10, 0.5);
  p.poly([[hx - 4, hy - 34], [hx + 40, hy - 160], [hx + 18, hy - 30]], "#ffd84a", 8); for (let k = 1; k < 4; k++) p.stroke([[hx + 2 + k * 6, hy - 34 - k * 30], [hx + 14 + k * 6, hy - 40 - k * 30]], 4, "#c89a2a");
  p.poly([[hx - 30, hy - 30], [hx - 14, hy - 70], [hx - 4, hy - 30]], col, 8);
  { const mp = [[hx - 20, hy - 46]]; for (let k = 0; k <= 6; k++) mp.push([hx - 60 - k * 16 + 14 * Math.sin(ph * 6.28 + k), hy - 20 + k * 38]); mp.push([385, by - 40]); for (let k = 6; k >= 0; k--) mp.push([hx - 24 - k * 14, hy - 10 + k * 34]); p.poly(mp, mane, 8); }
  p.ell(hx + 22, hy - 6, 9, 11, INK, 0); p.ell(hx + 25, hy - 9, 3, 3, "#fff", 0); p.ell(hx + 66, hy + 30, 5, 4, mul(col, [0.4, 0.4, 0.5]), 0);
  LEG(240, -1.2 * s, true); LEG(370, 1.2 * s, true);
  g.restore(); };
export const fxBeaver = (p, ph = 0, prop = null, blink = 0) => { const s = Math.sin(ph * Math.PI * 2), by = 6 * Math.abs(s), B = "#8a5a34", D = "#5e3a20", L_ = "#c8a07a";
  const tail = [[330, 900], [520, 860 - by], [560, 900 - by], [530, 960], [340, 950]]; p.poly(tail, "#4a3a32", 10); for (let k = 0; k < 4; k++) p.stroke([[390 + k * 35, 880 - by], [380 + k * 40, 950]], 4, "#2e241e");
  for (const sd of [-1, 1]) { const up = Math.max(0, Math.sin(ph * Math.PI * 2 + (sd > 0 ? Math.PI : 0))) * 24; p.ell(300 + sd * 55, 950 - up, 42, 22, D, 10); }
  const body = []; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; body.push([300 + Math.cos(a) * 125, 740 - by + Math.sin(a) * 200]); } p.gradFill(body, B, D, rad(-120)); p.inkRing(body, 10, 0.5);
  p.ell(300, 780 - by, 70, 130, L_, 0);
  const hy = 470 - by; p.ell(225, hy - 70, 30, 30, B, 9); p.ell(375, hy - 70, 30, 30, B, 9); p.ell(225, hy - 70, 14, 14, D, 0); p.ell(375, hy - 70, 14, 14, D, 0);
  p.ell(300, hy, 120, 105, B, 11); p.ell(300, hy + 45, 62, 46, L_, 0);
  if (blink < 0.5) { p.ell(255, hy - 18, 16, 19, INK, 0); p.ell(345, hy - 18, 16, 19, INK, 0); p.ell(259, hy - 24, 5, 5, "#fff", 0); p.ell(349, hy - 24, 5, 5, "#fff", 0); } else { p.stroke([[240, hy - 18], [270, hy - 18]], 6); p.stroke([[330, hy - 18], [360, hy - 18]], 6); }
  p.ell(300, hy + 18, 22, 15, "#2a1a14", 0); p.poly([[284, hy + 50], [316, hy + 50], [314, hy + 88], [286, hy + 88]], "#fff8e0", 6); p.stroke([[300, hy + 52], [300, hy + 86]], 4);
  for (const sd of [-1, 1]) p.stroke([[300 + sd * 40, hy + 30], [300 + sd * 110, hy + 22]], 3, "rgba(36,23,38,.6)");
  const ay = 640 - by; if (prop === "log") { p.poly(rrect(170, ay - 10, 430, ay + 50, 25), "#7a5434", 9); p.ell(170, ay + 20, 22, 30, "#c8a070", 7); }
  else if (prop === "torch") { p.stroke([[400, ay + 60], [420, ay - 90]], 14, "#5a3a20"); p.ell(424, ay - 120, 30, 46, "#ff9a2a", 8); p.ell(424, ay - 108, 14, 22, "#fff0a0", 0); p.stroke([[300 + 90, ay], [400, ay + 20]], 20, B); }
  else { p.stroke([[200, ay], [175, ay + 70 + 20 * s]], 22, B); p.stroke([[400, ay], [425, ay + 70 - 20 * s]], 22, B); } };
export const fxFire = (p, t = 0, seed = 1) => { const g = p.g; for (let k = 0; k < 3; k++) { const cols = ["#ff5a1a", "#ffa62a", "#fff2a0"], sc = [1, 0.72, 0.42][k], pts = [];
    for (let i = 0; i <= 16; i++) { const a = i / 16, x = 300 + (a - 0.5) * 420 * sc, h = Math.sin(a * Math.PI) ** 0.7 * 640 * sc * (0.8 + 0.25 * Math.sin(t * 9 + i * 1.7 + seed + k)); pts.push([x, 960 - h * (i % 2 ? 1 : 0.7)]); }
    pts.push([300 + 210 * sc, 960]); pts.push([300 - 210 * sc, 960]); g.fillStyle = cols[k]; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); } };
export const fxSmoke = (p, k = 0, col = "#5a5560") => { const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k) * 0.75; for (let i = 0; i < 6; i++) { const a = i * 1.1, rr = 80 + 120 * k; p.ell(300 + Math.cos(a) * rr * 0.6, 520 - k * 220 + Math.sin(a) * rr * 0.4, 90 + 60 * k, 70 + 50 * k, col, 0); } g.restore(); };
// ---- infographics ----
export const fxCoin = (p, k = 1) => { const g = p.g; g.save(); g.translate(300, 520); g.scale(Math.max(0.05, Math.abs(Math.cos((1 - k) * Math.PI * 3))), 1); p.ell(0, 0, 210, 210, "#c87a3a", 16); p.ell(0, 0, 170, 170, "#e09a52", 8);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '190px "Anton"'; g.fillText("1¢", 0, 4); g.font = '40px "Anton"'; g.fillText("ONE CENT", 0, -128); g.fillText("1835", 0, 132); g.restore();
  g.textAlign = "center"; g.font = '62px "Anton"'; g.lineWidth = 14; g.strokeStyle = INK; g.strokeText("PER COPY", 300, 820); g.fillStyle = "#ffffff"; g.fillText("PER COPY", 300, 820); };
export const fxCheck = (p, items, n, title = "", col = "#7fe08a") => { const g = p.g, H = 120 + items.length * 96; p.poly(rrect(40, 500 - H / 2, 560, 500 + H / 2, 36), "#fdf7e8", 14); g.textBaseline = "middle";
  if (title) { g.fillStyle = INK; g.font = '58px "Anton"'; g.textAlign = "center"; g.fillText(title, 300, 500 - H / 2 + 56); }
  items.forEach((t, i) => { const y = 500 - H / 2 + (title ? 140 : 80) + i * 96, on = i < n; g.globalAlpha = on ? 1 : 0.28; g.fillStyle = INK; g.font = '64px "Anton"'; g.textAlign = "left"; let s = 64; while (g.measureText(t).width > 360 && s > 30) { s -= 4; g.font = `${s}px "Anton"`; } g.fillText(t, 90, y);
    p.poly(rrect(440, y - 38, 516, y + 38, 14), on ? col : "#e6e0d0", 9); if (on) p.stroke([[456, y], [474, y + 20], [502, y - 22]], 12); g.globalAlpha = 1; }); };
export const fxMap = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 220, 580, 780, 40), "#bfe0f2", 14); g.save(); g.beginPath(); g.rect(32, 232, 536, 536); g.clip();
  const X = (lo) => 300 + (lo + 28) * 4.2, Y = (la) => 500 - (la - 3) * 4.2;
  for (const key of ["namerica", "samerica", "africa", "eurasia", "greenland", "uk", "ireland", "madagascar"]) { const pts = LAND_[key]; if (!pts) continue; g.beginPath(); pts.forEach(([lo, la], i) => i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la))); g.closePath(); g.fillStyle = "#9cc46a"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#4a6a3a"; g.stroke(); }
  const A = [X(-74), Y(40.7)], B = [X(18.4), Y(-33.9)], C = [(A[0] + B[0]) / 2 + 120, (A[1] + B[1]) / 2 - 40]; g.setLineDash([18, 14]); g.lineWidth = 10; g.strokeStyle = "#e2363b"; g.beginPath(); g.moveTo(...A);
  const N = 40, m = Math.floor(N * k); for (let i = 1; i <= m; i++) { const t = i / N; g.lineTo((1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]); } g.stroke(); g.setLineDash([]); g.restore();
  for (const [P_, col] of [[A, "#e2363b"], [B, "#ffd84a"]]) { p.ell(P_[0], P_[1], 22, 22, col, 9); }
  g.font = '44px "Anton"'; g.textBaseline = "middle"; g.lineWidth = 12; g.strokeStyle = "#fdf7e8"; g.fillStyle = INK; g.textAlign = "left"; g.strokeText("NEW YORK", A[0] + 30, A[1] - 34); g.fillText("NEW YORK", A[0] + 30, A[1] - 34);
  g.textAlign = "right"; g.strokeText("SOUTH AFRICA", B[0] + 60, B[1] + 52); g.fillText("SOUTH AFRICA", B[0] + 60, B[1] + 52); };
export const fxDistance = (p, k = 0) => { const g = p.g; const fit = (t, s0) => { let s = s0; g.font = `${s}px "Anton"`; while (g.measureText(t).width > 530 && s > 30) { s -= 4; g.font = `${s}px "Anton"`; } }; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '120px "Anton"'; g.lineWidth = 22; g.strokeStyle = INK; g.fillStyle = "#ffffff"; g.strokeText("384,400 KM", 300, 420); g.fillText("384,400 KM", 300, 420);
  g.font = '44px "Anton"'; g.lineWidth = 12; g.strokeText("REAL DISTANCE TO THE MOON", 300, 330); g.fillText("REAL DISTANCE TO THE MOON", 300, 330);
  if (k > 0) { const w = 520 * Math.min(1, k * 2); p.stroke([[40, 430], [40 + w, 410]], 22, "#e2363b"); }
  if (k > 0.5) { const a = Math.min(1, (k - 0.5) * 3); g.globalAlpha = a; fit("ACROSS THE STREET", 96); g.lineWidth = 20; g.strokeText("ACROSS THE STREET", 300, 590); g.fillStyle = "#ffd84a"; g.fillText("ACROSS THE STREET", 300, 590); g.globalAlpha = 1; } };
export const fxLens = (p, k = 0) => { const g = p.g; p.poly(rrect(20, 260, 580, 740, 40), "#1e2a44", 14); const sunX = 110, lx = 300, fx = 470, cy = 470;
  const gr = g.createRadialGradient(sunX, cy, 10, sunX, cy, 90); gr.addColorStop(0, "#fff8c0"); gr.addColorStop(1, "rgba(255,200,80,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sunX, cy, 90, 0, 7); g.fill(); p.ell(sunX, cy, 46, 46, "#ffd84a", 8);
  for (let i = -2; i <= 2; i++) { const y0 = cy + i * 34, t = Math.min(1, k * 2.2); p.stroke([[sunX + 50, y0], [lx, y0]], 7, "#fff1a0"); if (t > 0) p.stroke([[lx, y0], [lx + (fx - lx) * t, y0 + (cy - y0) * t]], 7, "#fff1a0"); }
  p.ell(lx, cy, 26, 110, "rgba(170,220,255,.85)", 9);
  if (k > 0.45) { const s = Math.min(1, (k - 0.45) * 3); g.save(); g.translate(fx, cy + 10); g.scale(s * 0.22, s * 0.22); g.translate(-300, -960); fxFire(p, k * 6, 3); g.restore(); }
  g.fillStyle = "#ffffff"; g.font = '48px "Anton"'; g.textAlign = "center"; g.fillText("SUN", sunX, 640); g.fillText("LENS", lx, 640); g.fillText("FIRE", fx, 640); };
export const fxBubble = (p, text, bg = "#ffffff", fg = INK, tail = -1) => { const g = p.g; g.font = '86px "Anton"'; let s = 86; while (g.measureText(text).width > 470 && s > 40) { s -= 4; g.font = `${s}px "Anton"`; } const w = g.measureText(text).width + 80;
  p.poly([...rrect(300 - w / 2, 410, 300 + w / 2, 560, 50), ], bg, 12); p.poly([[300 + tail * 40, 548], [300 + tail * 110, 640], [300 + tail * 100, 548]], bg, 12); p.poly(rrect(300 - w / 2 + 6, 416, 300 + w / 2 - 6, 554, 44), bg, 0);
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 300, 488); };
export const fxPapers = (p, k = 1) => { const names = ["THE DAILY STAR", "THE GAZETTE", "THE COURIER", "THE HERALD", "THE ECHO"], g = p.g; const n = Math.min(5, Math.floor(k * 5.99));
  for (let i = 0; i < n; i++) { g.save(); g.translate(300 + (i - 2) * 40, 520 + (i % 2) * 20 - i * 10); g.rotate((i - 2) * 0.12); p.poly(rrect(-200, -260, 200, 260, 10), "#f6f1e2", 10); g.fillStyle = INK; g.textAlign = "center"; g.font = '48px "Anton"'; g.fillText(names[i], 0, -190);
    p.stroke([[-170, -160], [170, -160]], 6); g.font = '40px "Anton"'; g.fillText("MEN ON THE MOON!", 0, -110); p.ell(-70, 10, 70, 70, "#e8e0c8", 6); for (let r = 0; r < 7; r++) p.stroke([[20, -40 + r * 22], [170, -40 + r * 22]], 4, "rgba(36,23,38,.4)"); for (let r = 0; r < 4; r++) p.stroke([[-170, 110 + r * 26], [170, 110 + r * 26]], 4, "rgba(36,23,38,.4)"); g.restore(); } };
export const fxBatX = (p, k = 1) => { const g = p.g; g.save(); g.translate(300, 520); g.scale(0.85, 0.85); g.translate(-300, -560); romanFront(p, "batman", { seed: 7, R: "up", L: "up", expr: "smile", wing: 0.3 }); g.restore(); fxX(p, k); };

// ================= "Sold the Eiffel Tower. Twice." (1925) cast + infographics =================
Object.assign(OUTFITS, {
  lustig: { tunic: "#2a2a34", skin: "#f3d6bb", fedora: "#2c2832", moustache: "#2a201a", vest: "#3a3a48", tie: "#b0302a" },
  buyer: { tunic: "#4a4038", skin: "#f5c9a0", bowler: "#2a2420", moustache: "#3a2a1a", vest: "#7a5a2a", tie: "#a8322c", stout: true },
  buyer2: { tunic: "#3a4a5a", skin: "#ecd0b6", bowler: "#1e1e26", moustache: "#8a8278", vest: "#8a7a5a", tie: "#2f4f6a", stout: true },
  dealerA: { tunic: "#5a4a3a", skin: "#f3d6bb", tophat: "#1e1e26", beard: "#8a8278", vest: "#2f4f3a", tie: "#f4f4f0", stout: true },
  dealerB: { tunic: "#2f3f5a", skin: "#f5c9a0", bowler: "#3a3430", glasses: true, tie: "#c8a030", vest: "#4a3a48" },
  dealerC: { tunic: "#6a5a4a", skin: "#c99067", bowler: "#2a2420", moustache: "#2a201a", vest: "#3a2a20", tie: "#2a2a34", stout: true },
  dealerD: { tunic: "#3a3a3a", skin: "#ecd0b6", fedora: "#5a4a3a", moustache: "#5a3a20", vest: "#8a2a2a", tie: "#f4f4f0" },
  gendarme: { tunic: "#1f2a4a", skin: "#f5c9a0", cap: "#1f2a4a", badge: true, moustache: "#3a2a1a", vest: "#1f2a4a", tie: "#c8a030" },
  gendarme2: { tunic: "#1f2a4a", skin: "#c99067", cap: "#1f2a4a", badge: true, vest: "#1f2a4a", tie: "#c8a030" },
  waiter: { tunic: "#f2f0ea", skin: "#f3d6bb", hair: "#2b211c", vest: "#1e1e22", tie: "#1e1e22", apron: "#f6f4ee", moustache: "#2b211c" },
  parisA: { tunic: "#8a3a4a", skin: "#f5c9a0", hair: "#2b211c", dress: "#8a3a4a", bowler: "#2a2a34" },
  parisB: { tunic: "#3a6a8a", skin: "#f3d6bb", hair: "#c89a5a", dress: "#3a6a8a", bowler: "#e8d8b0" },
  parisC: { tunic: "#5a5a4a", skin: "#ecd0b6", fedora: "#3a3a3a", moustache: "#4a3020", tie: "#2f4f6a" },
  parisD: { tunic: "#6a4a3a", skin: "#c99067", cap: "#4a4a3a", tie: "#2a2a34" },
});
export const efExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, u } = G;
  if (O.fedora) { const c = O.fedora, br = hc - H.b * 0.62; p.poly([[cx - H.a * 0.72, br], [cx - H.a * 0.62, br - 0.62 * H.b], [cx - H.a * 0.1, br - 0.78 * H.b], [cx, br - 0.66 * H.b], [cx + H.a * 0.1, br - 0.78 * H.b], [cx + H.a * 0.62, br - 0.62 * H.b], [cx + H.a * 0.72, br]], c, 2.4 * u);
    p.poly(rrect(cx - H.a * 0.7, br - 0.2 * H.b, cx + H.a * 0.7, br - 0.04 * H.b, 2), "#1a1418", 0); p.poly([[cx - H.a * 1.12, br + 0.1 * H.b], [cx - H.a * 0.9, br - 0.06 * H.b], [cx + H.a * 0.9, br - 0.06 * H.b], [cx + H.a * 1.12, br + 0.1 * H.b], [cx + H.a * 0.7, br + 0.08 * H.b], [cx - H.a * 0.7, br + 0.08 * H.b]], c, 2.4 * u); }
  const pr = opts.prop, carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "cash") { const [hx, hy] = carry; for (let k = 0; k < 4; k++) p.poly(rrect(hx - 26 * u, hy - 10 * u - k * 6 * u, hx + 26 * u, hy + 6 * u - k * 6 * u, 2 * u), k % 2 ? "#9ac47a" : "#b8d890", 1.6 * u); p.ell(hx, hy - 18 * u, 7 * u, 5 * u, "#e8f0d8", 1.2 * u); }
  if (pr === "env") { const [hx, hy] = carry; p.poly(rrect(hx - 26 * u, hy - 18 * u, hx + 26 * u, hy + 14 * u, 2 * u), "#e8dcc0", 1.8 * u); p.stroke([[hx - 26 * u, hy - 18 * u], [hx, hy], [hx + 26 * u, hy - 18 * u]], 1.6 * u); p.ell(hx, hy + 2 * u, 5 * u, 5 * u, "#b0302a", 1 * u); }
  if (pr === "letter") { const [hx, hy] = carry; p.poly([[hx - 22 * u, hy - 34 * u], [hx + 22 * u, hy - 36 * u], [hx + 24 * u, hy + 22 * u], [hx - 20 * u, hy + 24 * u]], "#f6f2e6", 1.8 * u); for (let k = 0; k < 5; k++) p.stroke([[hx - 14 * u, hy - 22 * u + k * 8 * u], [hx + 14 * u, hy - 22 * u + k * 8 * u]], 1.4 * u, "rgba(36,23,38,.5)"); p.ell(hx + 10 * u, hy + 14 * u, 6 * u, 6 * u, "#b0302a", 0); }
  if (pr === "hatface") { p.ell(cx, hc + 0.1 * H.b, H.a * 0.95, H.b * 0.75, O.bowler || "#2a2420", 2.4 * u); }
};
export const fxTag = (p, text = "SOLD", sub = "", col = "#f2d36a", rot = 0) => { const g = p.g; g.save(); g.translate(300, 520); g.rotate(rot);
  p.stroke([[0, -520], [0, -250]], 8, "#d8d0c0"); p.poly([[-150, -250], [150, -250], [230, -170], [230, 260], [-230, 260], [-230, -170]], col, 16); p.ell(0, -190, 26, 26, "#f6f2e6", 10);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; let s = 150; g.font = `${s}px "Anton"`; while (g.measureText(text).width > 400 && s > 40) { s -= 6; g.font = `${s}px "Anton"`; } g.fillText(text, 0, 30);
  if (sub) { g.font = '56px "Anton"'; g.fillText(sub, 0, 170); } g.restore(); };
export const fxLetter = (p, k = 1) => { const g = p.g; p.poly([[60, 220], [540, 210], [550, 800], [50, 810]], "#f7f2e4", 14); g.fillStyle = INK; g.textAlign = "center"; g.font = '30px "Cardo"'; g.fillText("RÉPUBLIQUE FRANÇAISE", 300, 280);
  g.font = 'bold 34px "Cardo"'; g.fillText("MINISTÈRE DES POSTES", 300, 330); g.fillText("ET TÉLÉGRAPHES", 300, 368); p.stroke([[100, 392], [500, 392]], 4);
  g.font = 'italic 30px "Cardo"'; g.textAlign = "left"; g.fillText("Monsieur,", 100, 440); for (let i = 0; i < 7; i++) p.stroke([[100, 480 + i * 34], [500 - (i % 3) * 40, 480 + i * 34]], 5, "rgba(36,23,38,.45)");
  g.save(); g.translate(300, 470); g.rotate(-0.18); g.globalAlpha = Math.min(1, k * 1.5); g.strokeStyle = "#c8302a"; g.lineWidth = 10; g.strokeRect(-190, -42, 380, 84); g.fillStyle = "#c8302a"; g.font = '64px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("CONFIDENTIEL", 0, 4); g.restore();
  p.ell(440, 730, 50, 50, "#b0302a", 8); g.fillStyle = "#f2c8b0"; g.font = '30px "Anton"'; g.textAlign = "center"; g.fillText("RF", 440, 742); p.stroke([[110, 740], [180, 712], [230, 748], [290, 716]], 6, "#1f3a66"); };
export const fxMoney = (p, n = 1) => { const g = p.g; const m = Math.max(1, Math.min(6, Math.round(n * 6))); for (let i = 0; i < m; i++) { const y = 760 - i * 70; p.poly(rrect(110, y - 60, 490, y, 10), i % 2 ? "#9ac47a" : "#b8d890", 10); p.ell(300, y - 30, 40, 22, "#e8f0d8", 6); for (let k = 0; k < 3; k++) p.stroke([[130, y - 60 + k * 4], [470, y - 60 + k * 4]], 3, "rgba(36,23,38,.3)"); }
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 14; g.font = '80px "Anton"'; g.textAlign = "center"; g.strokeText("FRANCS", 300, 300); g.fillText("FRANCS", 300, 300); };
export const fxEnvelope = (p, k = 1) => { const g = p.g; g.save(); g.translate(300, 520); g.rotate(-0.08); p.poly(rrect(-230, -150, 230, 150, 14), "#e8dcc0", 14); p.stroke([[-230, -150], [0, 20], [230, -150]], 10); p.ell(0, 20, 34, 34, "#b0302a", 8);
  const s = Math.min(1, k * 1.6); for (let i = 0; i < 3; i++) p.poly(rrect(-150 + i * 30, -170 - 60 * s + i * 8, 90 + i * 30, -110 - 60 * s + i * 8, 6), "#9ac47a", 8); g.restore();
  g.fillStyle = "#ffd84a"; g.strokeStyle = INK; g.lineWidth = 16; g.font = '84px "Anton"'; g.textAlign = "center"; g.strokeText("+ A BRIBE", 300, 800); g.fillText("+ A BRIBE", 300, 800); };
export const fxCalendar = (p, k = 0) => { const g = p.g, i = Math.min(6, Math.floor(k * 6.99)); p.poly(rrect(110, 260, 490, 740, 30), "#ffffff", 14); p.poly(rrect(110, 260, 490, 380, 30), "#e2363b", 0); p.poly(rrect(110, 330, 490, 380, 0), "#e2363b", 0);
  for (const x of [190, 410]) p.ell(x, 262, 16, 30, "#9aa0a8", 8); g.fillStyle = "#ffffff"; g.font = '70px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MONTHS", 300, 322); g.fillStyle = INK; g.font = '230px "Anton"'; g.fillText("+" + i, 300, 560);
  g.fillStyle = "#e2363b"; g.font = '64px "Anton"'; g.fillText("LATER…", 300, 690); };
export const fxRoute = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 240, 580, 760, 40), "#bfe0f2", 14); g.save(); g.beginPath(); g.rect(32, 252, 536, 496); g.clip();
  const X = (lo) => 300 + (lo - 9) * 26, Y = (la) => 500 - (la - 47.5) * 36; for (const key of ["eurasia", "uk", "ireland", "africa"]) { const pts = LAND_[key]; if (!pts) continue; g.beginPath(); pts.forEach(([lo, la], i) => i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la))); g.closePath(); g.fillStyle = "#cfe0a0"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#6a8a4a"; g.stroke(); }
  const A = [X(2.35), Y(48.86)], B = [X(16.37), Y(48.21)]; g.setLineDash([18, 12]); g.lineWidth = 10; g.strokeStyle = "#e2363b"; g.beginPath(); g.moveTo(...A); const e = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k - Math.sin(k * Math.PI) * 60]; for (let i = 1; i <= 30; i++) { const t = i / 30 * k; g.lineTo(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - Math.sin(t * Math.PI) * 60); } g.stroke(); g.setLineDash([]); g.restore();
  p.ell(A[0], A[1], 20, 20, "#1f3a66", 8); p.ell(B[0], B[1], 20, 20, "#e2363b", 8); g.save(); g.translate(e[0], e[1]); p.poly(rrect(-40, -26, 40, 18, 8), "#2a2a34", 8); p.ell(-22, 22, 12, 12, "#2a2a34", 5); p.ell(22, 22, 12, 12, "#2a2a34", 5); p.poly(rrect(-30, -50, -10, -26, 3), "#2a2a34", 5); g.restore();
  g.font = '46px "Anton"'; g.lineWidth = 12; g.strokeStyle = "#fdf7e8"; g.fillStyle = INK; g.textAlign = "center"; g.strokeText("PARIS", A[0], A[1] + 64); g.fillText("PARIS", A[0], A[1] + 64); g.strokeText("AUSTRIA", B[0], B[1] + 64); g.fillText("AUSTRIA", B[0], B[1] + 64); };
export const fxDealers = (p, n = 6) => { const g = p.g; p.poly(rrect(30, 300, 570, 720, 36), "#fdf7e8", 14); for (let i = 0; i < 6; i++) { const x = 105 + (i % 3) * 195, y = 400 + Math.floor(i / 3) * 170, on = i < n; g.globalAlpha = on ? 1 : 0.15;
    p.ell(x, y + 40, 52, 42, "#2a2a34", 8); p.ell(x, y - 10, 38, 38, "#f3d6bb", 8); p.ell(x, y - 46, 40, 22, "#2a2420", 8, 180, 360); p.poly(rrect(x - 56, y - 44, x + 56, y - 34, 4), "#2a2420", 6); g.globalAlpha = 1; }
  g.fillStyle = INK; g.font = '58px "Anton"'; g.textAlign = "center"; g.fillText(`${n} SCRAP DEALERS`, 300, 690); };
export const fxNoNews = (p, k = 1) => { const g = p.g; for (let i = 0; i < 3; i++) { g.save(); g.translate(300 + (i - 1) * 60, 520 - i * 20); g.rotate((i - 1) * 0.1); p.poly(rrect(-200, -250, 200, 250, 10), "#f6f1e2", 10); g.fillStyle = INK; g.textAlign = "center"; g.font = '44px "Cardo"'; g.fillText(["LE MATIN", "LE FIGARO", "LE PETIT PARISIEN"][i].replace("LE FIGARO", "LE JOURNAL"), 0, -190);
    p.stroke([[-170, -160], [170, -160]], 5); for (let r = 0; r < 12; r++) p.stroke([[-170, -120 + r * 26], [170 - (r % 4) * 30, -120 + r * 26]], 5, "rgba(36,23,38,.35)"); g.restore(); }
  if (k > 0.5) { g.save(); g.translate(300, 520); g.rotate(-0.15); g.strokeStyle = "#e2363b"; g.lineWidth = 18; g.strokeRect(-220, -80, 440, 160); g.fillStyle = "#e2363b"; g.font = '120px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("NOTHING", 0, 6); g.restore(); } };
export const fxSummaryEF = (p) => { const g = p.g; p.poly(rrect(30, 260, 570, 760, 40), "#fdf7e8", 14); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = INK;
  g.font = '56px "Anton"'; g.fillText("VICTOR LUSTIG", 300, 330); const rows = [["TOWERS SOLD", "1"], ["TIMES SOLD", "2"], ["JOB TITLE", "APPRENTICE"], ["", "SALESMAN"]];
  rows.forEach(([a, b], i) => { g.font = '44px "Anton"'; g.textAlign = "left"; g.fillStyle = "#6a5a6a"; g.fillText(a, 70, 430 + i * 80); g.textAlign = "right"; g.fillStyle = i >= 2 ? "#e2363b" : INK; g.font = '58px "Anton"'; g.fillText(b, 530, 430 + i * 80); }); };

// ======================= Coober Pedy additions =======================
Object.assign(OUTFITS, {
  miner15: { tunic: "#c8b48a", skin: "#e8b890", beard: "#6a4a2a", bushhat: "#7a5a34", vest: "#6a5a40" },
  miner15b: { tunic: "#a8b8c8", skin: "#f0c8a0", moustache: "#5a3a20", bushhat: "#8a6a40", apron: "#8a7a5a" },
  miner15c: { tunic: "#d8c8a0", skin: "#e0b088", beard: "#8a6a4a", bushhat: "#6a4a2a" },
  boy15: { tunic: "#e8dcc0", skin: "#f0c8a0", hair: "#6a4a2a", bushhat: "#a08050", vest: "#8a6a40" },
  minerM: { tunic: "#3a5a8a", skin: "#e8b890", hardhat: "#f2c230", hiviz: "#ff8a2a", beard: "#6a4a2a" },
  minerM2: { tunic: "#5a4a3a", skin: "#c99067", hardhat: "#f2f2f2", hiviz: "#ffd23a" },
  dadCP: { tunic: "#3f7aa8", skin: "#f0c8a0", hair: "#7a4a2a", beard: "#7a4a2a" },
  momCP: { tunic: "#e86a5a", skin: "#c99067", hair: "#2b211c", long: true },
  kidCP: { tunic: "#f2c230", skin: "#ecd0b6", hair: "#3b2a20" },
  girlCP: { tunic: "#8a5ad8", skin: "#f5c9a0", hair: "#7a4a2a", long: true },
  golfer: { tunic: "#f4f4f8", skin: "#f0c8a0", cap: "#d83a3a", vest: "#2a6a4a" },
  guestA: { tunic: "#e8a03a", skin: "#f5c9a0", hair: "#c8a060", long: true },
  guestB: { tunic: "#4a8a6a", skin: "#e8b890", hair: "#3a2a20", glasses: true },
  clerkCP: { tunic: "#ffffff", skin: "#c99067", hair: "#2b211c", vest: "#8a2a2a", tie: "#2a2a34" },
  bookCP: { tunic: "#6a8ab8", skin: "#f3d6bb", hair: "#d8d8d8", glasses: true, vest: "#4a3a5a" },
  priestCP: { tunic: "#2a2a34", skin: "#e8c0a0", hair: "#9a9aa0", collar: true },
  townA: { tunic: "#d86a4a", skin: "#e8b890", hair: "#5a3a20" }, townB: { tunic: "#5a9ad8", skin: "#c99067", hair: "#2b211c", long: true },
  townC: { tunic: "#8ab84a", skin: "#f3d6bb", hair: "#a06a3a", cap: "#3a5a8a" }, townD: { tunic: "#e8c84a", skin: "#a87050", hair: "#1a1410" },
});
export const cpExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, u } = G;
  if (O.bushhat) { const c = O.bushhat, br = hc - H.b * 0.6; p.ell(cx, br - 0.2 * H.b, H.a * 0.74, H.b * 0.52, c, 2.4 * u, 180, 360); p.poly(rrect(cx - H.a * 0.74, br - 0.28 * H.b, cx + H.a * 0.74, br - 0.12 * H.b, 2), "rgba(40,24,16,.55)", 0);
    p.poly([[cx - H.a * 1.32, br + 0.14 * H.b], [cx - H.a * 1.0, br - 0.1 * H.b], [cx + H.a * 1.0, br - 0.1 * H.b], [cx + H.a * 1.32, br + 0.14 * H.b], [cx + H.a * 0.8, br + 0.04 * H.b], [cx - H.a * 0.8, br + 0.04 * H.b]], c, 2.4 * u); }
  if (O.hardhat) { const c = O.hardhat, br = hc - H.b * 0.56; p.ell(cx, br, H.a * 0.86, H.b * 0.62, c, 2.4 * u, 180, 360); p.poly(rrect(cx - H.a * 1.06, br - 0.06 * H.b, cx + H.a * 1.06, br + 0.1 * H.b, 3), c, 2.2 * u);
    p.stroke([[cx, br - 0.6 * H.b], [cx, br - 0.04 * H.b]], 3 * u, "rgba(0,0,0,.18)"); p.ell(cx, br - 0.3 * H.b, 0.16 * H.a, 0.14 * H.b, "#fff8c8", 2 * u); p.ell(cx, br - 0.3 * H.b, 0.08 * H.a, 0.07 * H.b, "#ffffff", 0); }
  if (O.hiviz) { p.stroke([[cx - 0.55 * H.a, chin + 0.25 * HH], [cx - 0.35 * H.a, chin + 1.1 * HH]], 8 * u, O.hiviz); p.stroke([[cx + 0.55 * H.a, chin + 0.25 * HH], [cx + 0.35 * H.a, chin + 1.1 * HH]], 8 * u, O.hiviz); }
  if (O.collar) p.poly(rrect(cx - 10 * u, chin + 0.02 * HH, cx + 10 * u, chin + 0.09 * HH, 2 * u), "#ffffff", 1.2 * u);
  const pr = opts.prop, carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "pan") { const [hx, hy] = carry; p.ell(hx + 6 * u, hy + 4 * u, 40 * u, 13 * u, "#8a8f98", 2.4 * u); p.ell(hx + 6 * u, hy + 1 * u, 30 * u, 8 * u, "#6a6058", 1.4 * u); }
  if (pr === "canteen") { const [hx, hy] = carry; p.ell(hx, hy + 6 * u, 18 * u, 22 * u, "#5a7a4a", 2.2 * u); p.poly(rrect(hx - 5 * u, hy - 24 * u, hx + 5 * u, hy - 14 * u, 2 * u), "#3a3a3a", 1.4 * u); }
  if (pr === "opal") { const [hx, hy] = carry; p.poly([[hx, hy - 26 * u], [hx + 20 * u, hy - 6 * u], [hx + 12 * u, hy + 16 * u], [hx - 12 * u, hy + 16 * u], [hx - 20 * u, hy - 6 * u]], "#7fe8e0", 2.4 * u);
    p.poly([[hx, hy - 18 * u], [hx + 10 * u, hy - 4 * u], [hx - 4 * u, hy + 10 * u]], "#ff8ad8", 0); p.poly([[hx - 12 * u, hy - 4 * u], [hx - 2 * u, hy - 14 * u], [hx - 4 * u, hy + 6 * u]], "#ffe27a", 0); p.ell(hx + 6 * u, hy - 12 * u, 3 * u, 3 * u, "#ffffff", 0); }
  if (pr === "pick") { const [hx, hy] = carry; p.stroke([[hx - 10 * u, hy + 40 * u], [hx + 14 * u, hy - 50 * u]], 6 * u, "#8a6a40"); p.band([[hx - 30 * u, hy - 44 * u], [hx + 14 * u, hy - 56 * u], [hx + 50 * u, hy - 40 * u]], "#9aa0a8", 7 * u, INK, "round"); }
  if (pr === "club") { const [hx, hy] = carry; p.stroke([[hx, hy], [hx - 10 * u, hy + 120 * u]], 4 * u, "#b8bcc4"); p.poly(rrect(hx - 26 * u, hy + 116 * u, hx - 4 * u, hy + 128 * u, 3 * u), "#5a5a62", 1.6 * u); }
};
export const fxOpal = (p, t = 0, txt = "OPAL!") => { const g = p.g; const sp = (k) => 0.5 + 0.5 * Math.sin(t * 5 + k);
  for (let i = 0; i < 10; i++) { const a = i * 0.628 + t * 0.6; p.stroke([[300 + Math.cos(a) * 190, 470 + Math.sin(a) * 190], [300 + Math.cos(a) * (230 + 30 * sp(i)), 470 + Math.sin(a) * (230 + 30 * sp(i))]], 12, "#fff6c8"); }
  const pts = [[300, 300], [420, 400], [380, 600], [220, 600], [180, 400]]; p.poly(pts, "#5fd8d0", 14);
  const facets = [["#ff8ad8", [[300, 300], [420, 400], [300, 450]]], ["#ffe27a", [[180, 400], [300, 300], [300, 450]]], ["#7fb4ff", [[180, 400], [300, 450], [220, 600]]], ["#8affa8", [[420, 400], [380, 600], [300, 450]]], ["#c08aff", [[220, 600], [300, 450], [380, 600]]]];
  facets.forEach(([c, q], i) => { g.globalAlpha = 0.55 + 0.45 * sp(i * 1.7); p.poly(q, c, 0); }); g.globalAlpha = 1; p.poly(pts, null, 14);
  p.ell(260, 380, 18, 10, "#ffffff", 0); p.ell(350, 360, 8, 8, "#ffffff", 0);
  if (txt) { g.font = '120px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 20; g.strokeStyle = INK; g.strokeText(txt, 300, 790); g.fillStyle = "#ffffff"; g.fillText(txt, 300, 790); } };
export const fxOpalMap = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 220, 580, 800, 40), "#fdf3e2", 14); const pts = LAND_.australia; if (!pts) return;
  let mx = 1e9, Mx = -1e9, my = 1e9, My = -1e9; for (const [lo, la] of pts) { mx = Math.min(mx, lo); Mx = Math.max(Mx, lo); my = Math.min(my, la); My = Math.max(My, la); }
  const sc = Math.min(440 / (Mx - mx), 330 / (My - my)), X = (lo) => 300 + (lo - (mx + Mx) / 2) * sc, Y = (la) => 470 - (la - (my + My) / 2) * sc;
  g.beginPath(); pts.forEach(([lo, la], i) => i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la))); g.closePath(); g.fillStyle = "#f0b070"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  const cx = X(134.75), cy = Y(-29.0), r = 30 + 40 * k; const gr = g.createRadialGradient(cx, cy, 4, cx, cy, r * 2); gr.addColorStop(0, `rgba(120,255,230,${0.9 * k})`); gr.addColorStop(1, "rgba(120,255,230,0)"); g.fillStyle = gr; g.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
  p.ell(cx, cy, 20, 20, "#5fd8d0", 8); g.textAlign = "center"; g.textBaseline = "middle"; g.font = '50px "Anton"'; g.lineWidth = 12; g.strokeStyle = "#fdf3e2"; g.strokeText("COOBER PEDY", cx, cy - 52); g.fillStyle = INK; g.fillText("COOBER PEDY", cx, cy - 52);
  g.font = '64px "Anton"'; g.fillStyle = INK; g.fillText("MOST OF THE WORLD'S", 300, 690); g.fillStyle = "#1f8a86"; g.font = '72px "Anton"'; g.fillText("GEM OPAL", 300, 756); };
export const fxTemps = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 220, 580, 800, 40), "#fdf3e2", 14); const col = [["UP TOP", 50, "#e2363b", 160], ["DOWN HERE", 23, "#2a8ad8", 440]];
  for (const [lab, v, c, x] of col) { const L = Math.min(1, k * 1.3) * v / 55; p.poly(rrect(x - 34, 350, x + 34, 640, 34), "#ffffff", 10); p.ell(x, 660, 56, 56, c, 10); p.poly(rrect(x - 18, 640 - 270 * L, x + 18, 660, 18), c, 0); p.ell(x, 660, 40, 40, c, 0);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = '96px "Anton"'; g.fillStyle = c; g.lineWidth = 12; g.strokeStyle = INK; const tv = Math.round(v * Math.min(1, k * 1.3)) + "°C"; g.strokeText(tv, x, 300); g.fillText(tv, x, 300);
    g.font = '46px "Anton"'; g.fillStyle = INK; g.fillText(lab, x, 760); } };
export const fxAC = (p, k = 1) => { const g = p.g; p.poly(rrect(110, 330, 490, 560, 30), "#eef2f6", 14); for (let i = 0; i < 6; i++) p.stroke([[150, 470 + i * 14], [450, 470 + i * 14]], 6, "#9aa6b2"); p.poly(rrect(150, 370, 330, 420, 10), "#c8d4e0", 6); p.ell(420, 395, 14, 14, "#3fbf5a", 5);
  const e = Math.min(1, k * 1.6); for (const [a, b] of [[[120, 250], [480, 640]], [[480, 250], [120, 640]]]) { const q = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; p.stroke([a, q], 60, INK); p.stroke([a, q], 40, "#e2363b"); }
  g.font = '84px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 16; g.strokeStyle = INK; g.strokeText("NO A/C NEEDED", 300, 760); g.fillStyle = "#ffffff"; g.fillText("NO A/C NEEDED", 300, 760); };
export const fxDepth4 = (p, k = 1) => { const g = p.g; const top = 160, bot = 840, y = top + (bot - top) * Math.min(1, k); p.stroke([[300, top], [300, y]], 18, INK); p.stroke([[300, top], [300, y]], 10, "#ffd84a");
  p.stroke([[250, top], [350, top]], 14, INK); if (k > 0.98) { p.stroke([[250, bot], [350, bot]], 14, INK); }
  p.poly([[300, y + 40], [262, y - 10], [338, y - 10]], "#ffd84a", 8); for (let i = 1; i < 4; i++) { const yy = top + (bot - top) * i / 4; if (yy < y) p.stroke([[280, yy], [320, yy]], 8, INK); }
  g.font = '130px "Anton"'; g.textAlign = "left"; g.textBaseline = "middle"; g.lineWidth = 18; g.strokeStyle = INK; const t = (4 * Math.min(1, k)).toFixed(0) + " M"; g.strokeText(t, 350, (top + y) / 2); g.fillStyle = "#ffffff"; g.fillText(t, 350, (top + y) / 2); };
export const fxClap = (p, k = 1) => { const g = p.g; g.save(); g.translate(300, 470); p.poly(rrect(-230, -60, 230, 210, 16), "#2a2a30", 12); for (let i = 0; i < 4; i++) p.stroke([[-210, 0 + i * 50], [210, 0 + i * 50]], 4, "rgba(255,255,255,.4)");
  g.save(); g.translate(-230, -60); g.rotate(-0.5 * (1 - Math.min(1, k * 1.8))); p.poly(rrect(0, -70, 460, 0, 10), "#2a2a30", 12); for (let i = 0; i < 6; i++) p.poly([[20 + i * 76, -66], [60 + i * 76, -66], [30 + i * 76, -4], [-10 + i * 76, -4]].map(([x, y]) => [Math.max(4, Math.min(456, x)), y]), "#f4f4f4", 0); g.restore();
  g.fillStyle = "#ffffff"; g.font = '64px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FILMED HERE", 0, 60); g.font = '40px "Anton"'; g.fillStyle = "#ffd84a"; g.fillText("SCENE 1 · TAKE 1", 0, 150); g.restore(); };
export const fxKupa = (p, k = 0) => { const g = p.g; p.poly(rrect(20, 220, 580, 800, 40), "#fdf3e2", 14); g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '110px "Anton"'; g.fillStyle = "#b8502a"; g.fillText("KUPA PITI", 300, 340); g.font = '40px "Anton"'; g.fillStyle = "#6a5a6a"; g.fillText("ABORIGINAL PHRASE", 300, 420);
  const a = Math.max(0, Math.min(1, (k - 0.25) * 3)); g.globalAlpha = a; p.poly([[300, 470], [270, 440], [330, 440]], INK, 0); g.font = '40px "Anton"'; g.fillStyle = "#6a5a6a"; g.fillText("OFTEN TRANSLATED AS", 300, 510);
  g.font = '86px "Anton"'; g.fillStyle = INK; g.fillText("“WHITE MAN", 300, 600); g.fillText("IN A HOLE”", 300, 700); g.globalAlpha = 1; };
export const fxSun = (p, t = 0) => { const g = p.g; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.4; p.stroke([[300 + Math.cos(a) * 170, 500 + Math.sin(a) * 170], [300 + Math.cos(a) * 250, 500 + Math.sin(a) * 250]], 26, "#ffb02a"); } p.ell(300, 500, 140, 140, "#ffd84a", 14); p.ell(250, 470, 16, 22, INK, 0); p.ell(350, 470, 16, 22, INK, 0); p.stroke([[240, 560], [300, 540], [360, 560]], 12); };

// ======================= Survival Condo additions =======================
Object.assign(OUTFITS, {
  guardSC: { tunic: "#2e3238", skin: "#e8b890", cap: "#22262c", vest: "#3a4048", badge: true, holster: true },
  guardSC2: { tunic: "#3a3f36", skin: "#a87050", cap: "#2a2e26", vest: "#4a5040", holster: true },
  staffSC: { tunic: "#e8f0e0", skin: "#f0c8a0", hair: "#7a4a2a", apron: "#3a8a4a" }, staffSC2: { tunic: "#e8f0e0", skin: "#c99067", hair: "#2b211c", apron: "#3a8a4a", long: true },
  airman: { tunic: "#6a7a5a", skin: "#f0c8a0", cap: "#4a5a3a" }, airman2: { tunic: "#6a7a5a", skin: "#e0b088", cap: "#4a5a3a", moustache: "#5a3a20" },
  devSC: { tunic: "#3a4a6a", skin: "#f0c8a0", hair: "#9a9aa0", hardhat: "#f2f2f2", tie: "#b0302a", vest: "#2a3448" },
  swimA: { tunic: "#2a8ad8", skin: "#f0c8a0", hair: "#7a4a2a", stripes: true }, swimB: { tunic: "#e84a6a", skin: "#c99067", hair: "#2b211c", long: true },
});
export const scExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, u } = G;
  if (O.holster) { const x = cx + 0.62 * H.a, y = chin + 1.0 * HH; p.poly(rrect(x - 9 * u, y - 4 * u, x + 9 * u, y + 26 * u, 3 * u), "#1a1a1e", 1.6 * u); }
  const pr = opts.prop, carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "popcorn") { const [hx, hy] = carry; p.poly([[hx - 16 * u, hy - 10 * u], [hx + 16 * u, hy - 10 * u], [hx + 12 * u, hy + 24 * u], [hx - 12 * u, hy + 24 * u]], "#e2363b", 2 * u); for (let i = 0; i < 6; i++) p.ell(hx - 12 * u + i * 5 * u, hy - 14 * u - (i % 2) * 5 * u, 6 * u, 5 * u, "#fff4c8", 1.2 * u); }
  if (pr === "keys") { const [hx, hy] = carry; p.ell(hx, hy, 9 * u, 9 * u, null, 2.4 * u); p.stroke([[hx + 6 * u, hy + 6 * u], [hx + 20 * u, hy + 20 * u]], 3 * u, "#c8c8d0"); }
  if (pr === "lettuce") { const [hx, hy] = carry; p.ell(hx, hy, 20 * u, 16 * u, "#7fd04a", 2.2 * u); p.ell(hx - 6 * u, hy - 4 * u, 10 * u, 8 * u, "#a8e070", 0); }
  if (pr === "towel") { const [hx, hy] = carry; p.poly(rrect(hx - 8 * u, hy - 20 * u, hx + 10 * u, hy + 40 * u, 4 * u), "#f2f2f2", 1.8 * u); }
};
export const fxPrice = (p, txt = "$300,000", sub = "", col = "#7fe08a") => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.08);
  p.poly([[-240, -110], [170, -110], [250, 0], [170, 110], [-240, 110]], col, 14); p.ell(190, 0, 22, 22, "#fdf7e8", 8); g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  let s = 120; g.font = `${s}px "Anton"`; while (g.measureText(txt).width > 380 && s > 40) { s -= 6; g.font = `${s}px "Anton"`; } g.fillText(txt, -30, sub ? -14 : 6); if (sub) { g.font = '40px "Anton"'; g.fillText(sub, -30, 70); } g.restore(); };
export const fxFloors = (p, n = 15, hi = 0) => { const g = p.g; p.poly(rrect(170, 60, 430, 940, 30), "#fdf7e8", 12); for (let i = 0; i < 15; i++) { const y = 100 + i * 54, on = i < n; p.poly(rrect(200, y, 400, y + 44, 8), on ? (i + 1 === hi ? "#ffd84a" : "#8ab8e0") : "#e0e0e0", 5);
    g.fillStyle = INK; g.font = '32px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; if (on) g.fillText(String(i + 1), 300, y + 23); } };
export const fxCounter = (p, n = 0, lab = "PEOPLE", col = "#ffd84a") => { const g = p.g; p.poly(rrect(60, 300, 540, 700, 40), "#1e2230", 14); g.textAlign = "center"; g.textBaseline = "middle"; g.font = '200px "Anton"'; g.fillStyle = col; g.fillText(String(n), 300, 470); g.font = '64px "Anton"'; g.fillStyle = "#ffffff"; g.fillText(lab, 300, 620); };
export const fxFood = (p, k = 1) => { const g = p.g; p.poly(rrect(30, 240, 570, 780, 40), "#fdf7e8", 14); const n = Math.round(5 * Math.min(1, k)); for (let i = 0; i < 5; i++) { const x = 90 + i * 105, on = i < n; g.globalAlpha = on ? 1 : 0.18;
    p.poly(rrect(x - 40, 330, x + 40, 520, 10), ["#e8a03a", "#c8402e", "#3a8a4a", "#2a6ab8", "#f2c230"][i], 8); p.ell(x, 330, 40, 12, "#d8d0c0", 6); g.globalAlpha = 1; }
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '150px "Anton"'; g.fillText(n + " YEARS", 300, 630); g.font = '44px "Anton"'; g.fillStyle = "#6a5a6a"; g.fillText("OF FOOD STORED", 300, 735); };
export const fxClassified = (p, k = 0) => { const g = p.g; fxPin(p, "#e2363b"); g.save(); g.translate(300, 500); g.rotate(-0.12); const a = Math.min(1, k * 2); g.globalAlpha = a; g.fillStyle = "#1e1e22"; g.fillRect(-270, -60, 540, 120); g.fillStyle = "#ffffff"; g.font = '86px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("CLASSIFIED", 0, 6); g.restore(); };
export const fxBlast = (p, k = 0) => { const g = p.g; const r = 60 + k * 260; const gr = g.createRadialGradient(300, 520, 10, 300, 520, r); gr.addColorStop(0, `rgba(255,250,220,${1 - k * 0.6})`); gr.addColorStop(0.6, `rgba(255,170,60,${0.8 - k * 0.6})`); gr.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = gr; g.fillRect(0, 200, 600, 640); };

// ======================= Kowloon Walled City =======================
Object.assign(OUTFITS, {
  resA: { tunic: "#f2efe6", skin: "#f0c8a0", hair: "#1e1714" }, resB: { tunic: "#d86a7a", skin: "#ecc49c", hair: "#1e1714", long: true }, resC: { tunic: "#4a7ab8", skin: "#e8bc92", hair: "#221a14" },
  resD: { tunic: "#7aa85a", skin: "#f0c8a0", hair: "#2a2018", long: true }, resE: { tunic: "#e8b040", skin: "#e0b088", hair: "#c8c4bc" }, resF: { tunic: "#8a5ab8", skin: "#ecc49c", hair: "#1e1714", long: true },
  grannyK: { tunic: "#5a7a9a", skin: "#ecc49c", hair: "#d8d4cc", long: true, dress: "#3a4a5a" }, grandpaK: { tunic: "#f2efe6", skin: "#e0b088", hair: "#d8d4cc", glasses: true },
  kidK1: { tunic: "#e2363b", skin: "#f0c8a0", hair: "#1e1714" }, kidK2: { tunic: "#3a9ad8", skin: "#ecc49c", hair: "#1e1714", long: true }, kidK3: { tunic: "#f2c230", skin: "#e8bc92", hair: "#221a14" }, kidK4: { tunic: "#7fd04a", skin: "#f0c8a0", hair: "#1e1714", long: true },
  dentistK: { tunic: "#f4f6f8", skin: "#ecc49c", hair: "#1e1714", glasses: true, labPocket: true }, patientK: { tunic: "#6a8a9a", skin: "#f0c8a0", hair: "#2a2018" },
  fishK1: { tunic: "#f2f2ee", skin: "#e8bc92", cap: "#f2f2ee", apron: "#c8dce6" }, fishK2: { tunic: "#f2f2ee", skin: "#f0c8a0", hair: "#1e1714", long: true, apron: "#c8dce6" }, fishK3: { tunic: "#e8e4d8", skin: "#e0b088", hair: "#1e1714", apron: "#c8dce6" },
  qingOff: { tunic: "#2a3a6a", skin: "#ecc49c", hair: "#1e1714", qinghat: "#1e1e22", qingsq: true, moustache: "#1e1714" }, qingSol: { tunic: "#c8402a", skin: "#e8bc92", hair: "#1e1714", qingsol: true, cap: "#1e1e22" },
  britOff: { tunic: "#c8b080", skin: "#f5c9a0", bushhat: "#e8e0c8", moustache: "#7a4a2a" }, britSol: { tunic: "#b8a070", skin: "#f0c8a0", bushhat: "#d8d0b8" },
  jpSol: { tunic: "#8a7a4a", skin: "#ecc49c", fieldcap: "#7a6a3a" }, jpSol2: { tunic: "#8a7a4a", skin: "#e8bc92", fieldcap: "#6e6034" },
  laborK: { tunic: "#6a6a5a", skin: "#d8a878", hair: "#1e1714" }, laborK2: { tunic: "#8a7a6a", skin: "#e0b088", hair: "#1e1714" },
  demoW1: { tunic: "#3a5a8a", skin: "#e8bc92", hardhat: "#f2c230", hiviz: "#ff8a2a" }, demoW2: { tunic: "#5a5a5a", skin: "#f0c8a0", hardhat: "#ffffff", hiviz: "#c8ff3a" },
  taichiK: { tunic: "#f4f4f0", skin: "#e8bc92", hair: "#d8d4cc" }, parkA: { tunic: "#e86a5a", skin: "#ecc49c", hair: "#1e1714" }, parkB: { tunic: "#5ab8a8", skin: "#f0c8a0", hair: "#2a2018", long: true }, parkC: { tunic: "#f2c230", skin: "#e8bc92", hair: "#1e1714", glasses: true },
});
export const kwExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, tcx, T, u, torsoBot } = G;
  if (O.qinghat) { const c = O.qinghat, br = hc - H.b * 0.55; p.ell(cx, br, H.a * 1.12, H.b * 0.2, c, 2.4 * u); p.ell(cx, br - 0.1 * H.b, H.a * 0.78, H.b * 0.52, c, 2.4 * u, 180, 360);
    for (let i = -4; i <= 4; i++) p.stroke([[cx + i * 0.16 * H.a, br - 0.55 * H.b], [cx + i * 0.2 * H.a, br - 0.12 * H.b]], 3.2 * u, "#c0392b"); p.ell(cx, br - 0.66 * H.b, 9 * u, 9 * u, "#c0392b", 2 * u); p.ell(cx, br - 0.78 * H.b, 5 * u, 5 * u, "#e8c45a", 1.4 * u); }
  if (O.qingsq) p.poly(rrect(tcx - 0.42 * T.a, chin + 0.3 * HH, tcx + 0.42 * T.a, chin + 0.78 * HH, 3 * u), "#e8c45a", 1.6 * u);
  if (O.qingsol) { p.ell(tcx, chin + 0.55 * HH, 0.42 * T.a, 0.3 * HH, "#f4f1ea", 1.6 * u); p.stroke([[tcx - 10 * u, chin + 0.55 * HH], [tcx + 10 * u, chin + 0.55 * HH]], 3 * u, "#241726"); }
  if (O.fieldcap) { const c = O.fieldcap, br = hc - H.b * 0.5; p.ell(cx, br, H.a * 0.92, H.b * 0.6, c, 2.4 * u, 180, 360); p.poly(rrect(cx - H.a * 0.95, br - 0.04 * H.b, cx + H.a * 0.95, br + 0.1 * H.b, 2 * u), c, 2 * u);
    p.poly([[cx - 0.3 * H.a, br + 0.06 * H.b], [cx + 0.3 * H.a, br + 0.06 * H.b], [cx + 0.4 * H.a, br + 0.24 * H.b], [cx - 0.4 * H.a, br + 0.24 * H.b]], "#4a3e22", 1.6 * u); p.ell(cx, br - 0.3 * H.b, 6 * u, 6 * u, "#e8c45a", 1.2 * u); }
  const pr = opts.prop, carry = [cx + 1.2 * H.a, chin + 0.08 * HH];
  if (pr === "kite") { const kx = cx + 1.25 * H.a, ky = hc - 1.75 * H.b, s = 34 * u, col = opts.kc || "#e2363b"; p.stroke([[cx + 0.95 * H.a, chin - 0.35 * HH], [kx - 2 * u, ky + s * 1.3]], 1.6 * u, "#3a3a3a");
    p.poly([[kx, ky - s], [kx + s * 0.75, ky], [kx, ky + s * 1.3], [kx - s * 0.75, ky]], col, 2.4 * u); p.stroke([[kx, ky - s], [kx, ky + s * 1.3]], 1.6 * u); p.stroke([[kx - s * 0.75, ky], [kx + s * 0.75, ky]], 1.6 * u);
    for (let i = 0; i < 4; i++) p.ell(kx + Math.sin(i * 1.7 + (opts.wv || 0)) * 6 * u, ky + s * 1.3 + (8 + i * 12) * u, 5 * u, 3 * u, i % 2 ? "#ffd84a" : "#3a9ad8", 1 * u); }
  if (pr === "pliers") { const [hx, hy] = carry; p.stroke([[hx - 4 * u, hy + 10 * u], [hx + 10 * u, hy - 28 * u]], 5 * u, "#c8ccd4"); p.stroke([[hx + 6 * u, hy + 10 * u], [hx + 4 * u, hy - 28 * u]], 5 * u, "#c8ccd4"); p.ell(hx + 3 * u, hy - 8 * u, 5 * u, 5 * u, "#8a8e96", 1.2 * u); }
  if (pr === "tray") { const [hx, hy] = carry; p.poly(rrect(hx - 34 * u, hy - 4 * u, hx + 30 * u, hy + 6 * u, 2 * u), "#c8ccd4", 2 * u); for (let i = 0; i < 6; i++) p.ell(hx - 26 * u + i * 10 * u, hy - 10 * u - (i % 2) * 4 * u, 6 * u, 6 * u, "#fdfbf2", 1.4 * u); }
  if (pr === "crate") { const [hx, hy] = carry; p.poly(rrect(hx - 30 * u, hy - 26 * u, hx + 30 * u, hy + 22 * u, 3 * u), "#c89a5a", 2.4 * u); p.stroke([[hx - 30 * u, hy - 4 * u], [hx + 30 * u, hy - 4 * u]], 2 * u, "#8a5a2a"); for (let i = 0; i < 5; i++) p.ell(hx - 20 * u + i * 10 * u, hy - 28 * u, 5 * u, 5 * u, "#fdfbf2", 1.2 * u); }
  if (pr === "stone") { const [hx, hy] = carry; p.poly(rrect(hx - 30 * u, hy - 22 * u, hx + 28 * u, hy + 18 * u, 4 * u), "#b8ac96", 2.4 * u); p.stroke([[hx - 20 * u, hy - 6 * u], [hx + 4 * u, hy + 2 * u]], 1.4 * u, "#8a7e6a"); }
  if (pr === "crowbar") { const [hx, hy] = carry; p.stroke([[hx - 8 * u, hy + 70 * u], [hx + 12 * u, hy - 50 * u], [hx + 22 * u, hy - 58 * u]], 5 * u, "#4a4a50"); }
  if (pr === "fan") { const [hx, hy] = carry; p.poly([[hx, hy], [hx - 34 * u, hy - 40 * u], [hx - 10 * u, hy - 52 * u], [hx + 14 * u, hy - 50 * u], [hx + 34 * u, hy - 36 * u]], "#e2363b", 2 * u); p.stroke([[hx, hy], [hx - 10 * u, hy - 52 * u]], 1.2 * u, "#e8c45a"); p.stroke([[hx, hy], [hx + 14 * u, hy - 50 * u]], 1.2 * u, "#e8c45a"); }
  if (pr === "seed") { const [hx, hy] = carry; p.ell(hx, hy, 12 * u, 8 * u, "#e8d8a0", 1.6 * u); }
  if (pr === "clip") { const [hx, hy] = carry; p.poly(rrect(hx - 22 * u, hy - 30 * u, hx + 22 * u, hy + 26 * u, 3 * u), "#c89a5a", 2 * u); p.poly(rrect(hx - 17 * u, hy - 22 * u, hx + 17 * u, hy + 20 * u, 2 * u), "#fdf7e8", 1.2 * u); }
  if (pr === "shirt") { const [hx, hy] = carry; p.poly([[hx - 26 * u, hy - 20 * u], [hx + 26 * u, hy - 20 * u], [hx + 22 * u, hy + 30 * u], [hx - 22 * u, hy + 30 * u]], opts.kc || "#3a9ad8", 2 * u); }
};
export const fxStoreys = (p, n = 14, cap = false, k = 1) => { const g = p.g; p.poly(rrect(150, 40, 450, 960, 30), "#fdf7e8", 12); const m = Math.round(14 * Math.min(1, k));
  for (let i = 0; i < 14; i++) { const y = 880 - i * 56, on = i < m; p.poly(rrect(200, y, 400, y + 46, 8), on ? "#8ab8e0" : "#e6e6e6", 5); if (on) { g.fillStyle = INK; g.font = '32px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(i + 1), 300, y + 24); } }
  if (cap) { g.save(); g.setLineDash([26, 16]); g.strokeStyle = "#e2363b"; g.lineWidth = 16; g.beginPath(); g.moveTo(160, 108); g.lineTo(440, 108); g.stroke(); g.restore(); g.fillStyle = "#e2363b"; g.font = '44px "Anton"'; g.textAlign = "center"; g.fillText("MAX", 300, 80); } };
export const fxTreaty = (p, k1 = 0, k2 = 0) => { const g = p.g; p.poly(rrect(20, 120, 580, 880, 40), "#bfe0f2", 14);
  g.save(); g.beginPath(); g.roundRect ? g.roundRect(26, 126, 548, 748, 34) : g.rect(26, 126, 548, 748); g.clip();
  const land = [[26, 126], [574, 126], [574, 470], [520, 520], [470, 600], [400, 640], [360, 760], [300, 820], [240, 760], [200, 660], [120, 610], [60, 560], [26, 540]];
  p.poly(land, "#efe2bc", 6); // the peninsula
  g.globalAlpha = Math.min(1, k1); g.fillStyle = "#4a7ad8"; g.beginPath(); land.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
  g.save(); g.beginPath(); land.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.globalAlpha = Math.min(1, k1) * 0.55; g.strokeStyle = "#ffffff"; g.lineWidth = 6; for (let x = -800; x < 600; x += 34) { g.beginPath(); g.moveTo(x, 900); g.lineTo(x + 800, 100); g.stroke(); } g.restore(); g.globalAlpha = 1;
  // the strip that was already British before 1898 (tip of the peninsula)
  p.poly([[200, 660], [240, 760], [300, 820], [360, 760], [400, 640]], "#2a4a9a", 4); g.restore();
  // the fort, left out
  const fx = 352, fy = 452, s = 34 + 6 * Math.sin(k2 * 12) * (k2 > 0 && k2 < 1 ? 1 : 0); p.poly(rrect(fx - s, fy - s * 0.7, fx + s, fy + s * 0.7, 6), "#ffffff", 8); p.poly(rrect(fx - s, fy - s * 0.7, fx + s, fy + s * 0.7, 6), null, 8);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '46px "Anton"';
  if (k1 > 0.3) { g.globalAlpha = Math.min(1, (k1 - 0.3) * 3); g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 10; g.strokeText("LEASED TO BRITAIN", 300, 250); g.fillText("LEASED TO BRITAIN", 300, 250); g.font = '36px "Anton"'; g.strokeText("1898 · 99 YEARS", 300, 300); g.fillText("1898 · 99 YEARS", 300, 300); g.globalAlpha = 1; }
  if (k2 > 0) { g.globalAlpha = Math.min(1, k2 * 3); g.fillStyle = "#e2363b"; g.font = '44px "Anton"'; g.strokeStyle = "#ffffff"; g.lineWidth = 10; g.strokeText("THE FORT", fx, fy + 70); g.fillText("THE FORT", fx, fy + 70); g.globalAlpha = 1; }
  g.font = '34px "Anton"'; g.lineWidth = 8; g.strokeStyle = INK; g.fillStyle = "#ffffff"; g.strokeText("KOWLOON", 150, 420); g.fillText("KOWLOON", 150, 420); g.fillStyle = "#2a5a8a"; g.fillText("SEA", 470, 820); };

// ======================= Oymyakon =======================
Object.assign(OUTFITS, {
  oyKid1: { tunic: "#e2363b", coat: "#c0282e", skin: "#ecc49c", ushanka: "#5a3a28", muffler: "#f2c230" }, oyKid2: { tunic: "#3a8ad8", coat: "#2a6ab8", skin: "#e8bc92", ushanka: "#e8e0d0", muffler: "#e2363b" },
  oyKid3: { tunic: "#7fd04a", coat: "#5aa83a", skin: "#ecc49c", ushanka: "#3a3a40", muffler: "#3a8ad8" }, oyKid4: { tunic: "#f2a030", coat: "#d88018", skin: "#e0b088", ushanka: "#8a5a3a", muffler: "#ffffff" },
  oyMom: { tunic: "#6a3a5a", coat: "#4a2a40", skin: "#ecc49c", ushanka: "#d8d0c0", muffler: "#c0392b" }, oyDad: { tunic: "#3a4a5a", coat: "#2a3440", skin: "#e0b088", ushanka: "#5a3a28", moustache: "#1e1714" },
  oyMan: { tunic: "#4a3a2a", coat: "#3a2a1e", skin: "#e0b088", ushanka: "#3a2a1e", beard: "#2a201a" }, oyGran: { tunic: "#2f5a8c", coat: "#1f3a66", skin: "#ecc49c", scarf: "#d8402a", scarfDot: "#f2e6c8", dress: "#1f3a66" },
  oyWork1: { tunic: "#2f4a6a", coat: "#1f3450", skin: "#e0b088", ushanka: "#2a2a30", muffler: "#5a5a60" }, oyWork2: { tunic: "#5a4a3a", coat: "#3a2e24", skin: "#ecc49c", ushanka: "#6a4a32", moustache: "#2a201a" },
  herder1: { tunic: "#8a6a48", coat: "#6a4a30", skin: "#d8a878", ushanka: "#e8e0d0", fur: true }, herder2: { tunic: "#a07a50", coat: "#7a5a38", skin: "#e0b088", ushanka: "#8a6a48", fur: true }, herder3: { tunic: "#6a5a4a", coat: "#4a3a2e", skin: "#d8a878", hair: "#1e1714", long: true, scarf: "#c0392b", scarfDot: "#f2c230", fur: true },
  sumA: { tunic: "#e86a5a", skin: "#ecc49c", hair: "#1e1714" }, sumB: { tunic: "#f2f2ee", skin: "#e0b088", hair: "#1e1714", long: true }, sumKid: { tunic: "#3ab8e8", skin: "#ecc49c", hair: "#1e1714" }, sumKid2: { tunic: "#f2c230", skin: "#e8bc92", hair: "#1e1714", long: true },
  swimO: { tunic: "#3a8ad8", skin: "#ecc49c", hair: "#1e1714", swim: true }, swimO2: { tunic: "#e2363b", skin: "#e0b088", hair: "#1e1714", long: true, swim: true },
});
export const oyExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, tcx, T, u } = G;
  if (O.muffler) { p.poly(rrect(cx - H.a * 0.8, chin - 0.08 * HH, cx + H.a * 0.8, chin + 0.14 * HH, 10 * u), O.muffler, 2.2 * u); p.poly(rrect(cx + H.a * 0.25, chin + 0.05 * HH, cx + H.a * 0.55, chin + 0.5 * HH, 6 * u), O.muffler, 2 * u); }
  if (opts.frost) { const k = opts.frost; for (const s of [-1, 1]) { const ex = cx + 7 * u * (opts.facing || 0) + s * 14 * u; for (let i = 0; i < 7; i++) p.ell(ex - 12 * u + i * 4 * u, hc - 13 * u + Math.sin(i * 1.7) * 2 * u, 2.6 * u * k, 2.6 * u * k, "#ffffff", 0); for (let i = 0; i < 5; i++) p.ell(ex - 10 * u + i * 5 * u, hc - 24 * u, 3 * u * k, 2.4 * u * k, "#f4fbff", 0); }
    for (let i = 0; i < 16; i++) p.ell(cx - H.a * 0.95 + i * H.a * 0.127, hc - 0.62 * H.b + Math.sin(i * 2.3) * 4 * u, 4 * u * k, 3.2 * u * k, "#f4fbff", 0);
    if (O.beard || O.moustache) for (let i = 0; i < 12; i++) p.ell(cx - 22 * u + i * 4 * u, hc + 26 * u + Math.sin(i * 1.9) * 6 * u, 3 * u * k, 3 * u * k, "#ffffff", 0); }
  const pr = opts.prop, carry = [cx + 1.2 * H.a, chin + 0.08 * HH];
  if (pr === "bag") { p.poly(rrect(tcx - 0.9 * T.a, chin + 0.15 * HH, tcx - 0.35 * T.a, chin + 0.75 * HH, 6 * u), opts.kc || "#2a6ab8", 2 * u); }
  if (pr === "shovel") { const [hx, hy] = carry; p.stroke([[hx - 6 * u, hy - 70 * u], [hx + 6 * u, hy + 90 * u]], 5 * u, "#7a5434"); p.poly([[hx - 8 * u, hy + 86 * u], [hx + 22 * u, hy + 90 * u], [hx + 18 * u, hy + 130 * u], [hx - 6 * u, hy + 126 * u]], "#8a9098", 2 * u); }
  if (pr === "bucket") { const [hx, hy] = carry; p.poly([[hx - 20 * u, hy + 20 * u], [hx + 20 * u, hy + 20 * u], [hx + 15 * u, hy + 56 * u], [hx - 15 * u, hy + 56 * u]], "#8a9098", 2 * u); p.stroke([[hx - 20 * u, hy + 20 * u], [hx, hy], [hx + 20 * u, hy + 20 * u]], 2 * u, "#3a3a3e"); }
  if (pr === "staff") { const [hx, hy] = carry; p.stroke([[hx + 4 * u, hy - 120 * u], [hx - 4 * u, hy + 150 * u]], 5 * u, "#6a4a30"); }
  if (pr === "towel") { const [hx, hy] = carry; p.poly(rrect(hx - 8 * u, hy - 20 * u, hx + 10 * u, hy + 40 * u, 4 * u), "#f2f2f2", 1.8 * u); }
  if (pr === "ice") { const [hx, hy] = carry; p.ell(hx, hy, 14 * u, 22 * u, "#8adcff", 2 * u); p.ell(hx, hy + 22 * u, 16 * u, 5 * u, "#e8c45a", 1.4 * u); }
};
export const fxSchool = (p, k = 1) => { const g = p.g; p.poly(rrect(40, 120, 560, 880, 40), "#fdf7e8", 14); const y0 = 230, y1 = 800, t2y = (t) => y0 + (-40 - t) / 25 * (y1 - y0);
  p.poly(rrect(110, y0 - 20, 170, y1 + 20, 30), "#e6eef4", 8); const lv = t2y(-50); g.fillStyle = "#2a8ad8"; g.fillRect(122, lv, 36, y1 + 10 - lv); p.ell(140, y1 + 40, 48, 48, "#2a8ad8", 8);
  g.font = '40px "Anton"'; g.textAlign = "left"; g.textBaseline = "middle"; for (const t of [-40, -45, -50, -55, -60]) { const y = t2y(t); g.fillStyle = INK; g.fillRect(172, y - 3, 22, 6); g.fillText(t + "°", 200, y); }
  const ly = t2y(-52); g.save(); g.setLineDash([22, 14]); g.strokeStyle = "#e2363b"; g.lineWidth = 12; g.beginPath(); g.moveTo(100, ly); g.lineTo(540, ly); g.stroke(); g.restore();
  g.textAlign = "right"; g.fillStyle = "#2a8a4a"; g.font = '50px "Anton"'; g.fillText("SCHOOL OPEN", 540, t2y(-46)); g.fillStyle = "#e2363b"; g.globalAlpha = Math.min(1, k); g.fillText("NO SCHOOL", 540, t2y(-56.5)); g.font = '34px "Anton"'; g.fillText("BELOW −52°C", 540, t2y(-58.6)); g.globalAlpha = 1;
  g.fillStyle = "#2a8ad8"; g.font = '36px "Anton"'; g.textAlign = "left"; g.fillText("◀ TODAY", 270, lv); };
export const fxSwing = (p, k = 1) => { const g = p.g; p.poly(rrect(40, 90, 560, 910, 40), "#fdf7e8", 14); const y0 = 200, y1 = 780, t2y = (t) => y1 - (t + 70) / 110 * (y1 - y0);
  p.poly(rrect(250, y0 - 20, 350, y1 + 20, 50), "#e6eef4", 8); const kk = Math.min(1, k), top = t2y(-67.7 + (34.6 + 67.7) * kk); const gr = g.createLinearGradient(0, y1, 0, y0); gr.addColorStop(0, "#2a8ad8"); gr.addColorStop(0.55, "#c8a0e8"); gr.addColorStop(1, "#e2363b"); g.fillStyle = gr; g.fillRect(268, top, 64, t2y(-67.7) - top + 20);
  p.ell(300, y1 + 50, 70, 70, "#2a8ad8", 8); g.font = '54px "Anton"'; g.textBaseline = "middle"; g.textAlign = "right"; g.fillStyle = "#2a6ab8"; g.fillText("−67.7°", 236, t2y(-67.7)); g.textAlign = "left"; g.fillStyle = "#e2363b"; g.globalAlpha = kk > 0.95 ? 1 : 0.25; g.fillText("+34.6°", 364, t2y(34.6)); g.globalAlpha = 1;
  g.fillStyle = INK; g.textAlign = "center"; g.font = '64px "Anton"'; g.fillText(Math.round(102.3 * kk) + "° SWING", 300, 140); g.font = '30px "Anton"'; g.fillStyle = "#6a5a6a"; g.fillText("1933", 140, t2y(-67.7) + 46); g.fillText("2010", 462, t2y(34.6) + 46); };
export const fxGlobe = (p, k = 1) => { const g = p.g; p.ell(300, 500, 250, 250, "#bfe0f2", 12); g.save(); g.beginPath(); g.arc(300, 500, 244, 0, 7); g.clip();
  p.poly([[60, 330], [190, 250], [330, 230], [470, 250], [560, 320], [540, 400], [460, 430], [400, 470], [300, 450], [220, 470], [120, 430], [60, 400]], "#efe2bc", 6); g.strokeStyle = "rgba(42,90,138,.35)"; g.lineWidth = 3; for (let y = 300; y < 760; y += 70) { g.beginPath(); g.moveTo(40, y); g.lineTo(560, y); g.stroke(); } g.restore();
  g.save(); g.translate(470, 300 - 40 * (1 - Math.min(1, k))); fxPinSmall(g); g.restore(); g.fillStyle = INK; g.font = '40px "Anton"'; g.textAlign = "center"; g.fillText("SIBERIA", 300, 410); };
const fxPinSmall = (g) => { g.fillStyle = "#e2363b"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 40); g.lineTo(-26, -10); g.arc(0, -20, 30, Math.PI * 0.84, Math.PI * 2.16); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, -20, 11, 0, 7); g.fill(); };
export const fxBreath = (p, k = 0) => { const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k) * 0.7; for (let i = 0; i < 4; i++) { const r = 60 + k * 120 + i * 20; g.fillStyle = "rgba(240,248,255,.6)"; g.beginPath(); g.ellipse(300 + i * 30 * k, 520 - i * 40 - k * 120, r, r * 0.7, 0, 0, 7); g.fill(); } g.restore(); };
export const fxSparks = (p, k = 0) => { const g = p.g; for (let i = 0; i < 14; i++) { const a = i * 2.39, d = 40 + k * 260 * (0.6 + (i % 3) * 0.2); g.strokeStyle = i % 2 ? "#fff6a0" : "#ffb030"; g.lineWidth = 10 * (1 - k); g.beginPath(); g.moveTo(300 + Math.cos(a) * d * 0.6, 500 + Math.sin(a) * d * 0.6); g.lineTo(300 + Math.cos(a) * d, 500 + Math.sin(a) * d + k * 80); g.stroke(); } };

// ======================= Arctic / Antarctic trio (Diomede, Utqiagvik, Shackleton) =======================
Object.assign(OUTFITS, {
  // Inupiat families: kuspuk parka covers with a fur-ruff hood
  dGirl: { tunic: "#e2507a", coat: "#c43a64", skin: "#d8a070", hood: "#c43a64", ruff: "#efe4d0", trim: "#f2c230" },
  dBoy: { tunic: "#2f8ad8", coat: "#1f6ab0", skin: "#cf9a68", hood: "#1f6ab0", ruff: "#d8c8a8", trim: "#f2f2ee" },
  dMom: { tunic: "#3aa87a", coat: "#2a8a60", skin: "#d8a070", hood: "#2a8a60", ruff: "#efe4d0", trim: "#e2363b", dress: "#2a8a60" },
  dDad: { tunic: "#8a5a3a", coat: "#6a4228", skin: "#c99067", hood: "#6a4228", ruff: "#c8b898", trim: "#f2c230" },
  dGran: { tunic: "#7a4a9a", coat: "#5a3478", skin: "#cf9a68", hood: "#5a3478", ruff: "#f2ece0", trim: "#f2c230", dress: "#5a3478" },
  dMan2: { tunic: "#c8602a", coat: "#a84a1e", skin: "#d8a070", hood: "#a84a1e", ruff: "#e8dcc8", trim: "#2f6fae" },
  dKid3: { tunic: "#f2c230", coat: "#d8a418", skin: "#d8a070", hood: "#d8a418", ruff: "#f2ece0", trim: "#e2363b" },
  dWom2: { tunic: "#e86a3a", coat: "#c8502a", skin: "#cf9a68", hood: "#c8502a", ruff: "#efe4d0", trim: "#2a8a60", dress: "#c8502a" },
  dGranIn: { tunic: "#7a4a9a", coat: "#5a3478", skin: "#cf9a68", hair: "#dcd6cc", trim: "#f2c230", dress: "#5a3478" },
  dGirlIn: { tunic: "#e2507a", coat: "#c43a64", skin: "#d8a070", hair: "#1e1714", long: true, trim: "#f2c230" },
  bdGirl: { tunic: "#f4f4f0", dress: "#2a5ab8", skin: "#a8724a", hair: "#1a1412", long: true },
  bdGirl2: { tunic: "#f4f4f0", dress: "#2a5ab8", skin: "#9a6a44", hair: "#1a1412", long: true, scarf: "#e2363b", scarfDot: "#f2c230" },
  bdBoy: { tunic: "#f4f4f0", skin: "#a8724a", hair: "#1a1412" }, bdBoy2: { tunic: "#e8f0f8", skin: "#9a6a44", hair: "#1a1412" },
  bdTeach: { tunic: "#d8402a", dress: "#d8402a", skin: "#a8724a", hair: "#1a1412", long: true, scarf: "#f2c230", scarfDot: "#2a8a60", glasses: true },
  bdArch: { tunic: "#6a8ab8", skin: "#a8724a", hair: "#1a1412", glasses: true },
  bdMom: { tunic: "#2a8a60", dress: "#2a8a60", skin: "#9a6a44", hair: "#1a1412", long: true, scarf: "#e86a9a", scarfDot: "#f2f2ee" },
  bdMan: { tunic: "#e8dcc0", skin: "#9a6a44", hair: "#1a1412", moustache: "#1a1412" },
  hzA: { tunic: "#3a8ad8", skin: "#f0c8a0", hair: "#1a1412" }, hzB: { tunic: "#e86a5a", skin: "#ecc49c", hair: "#1a1412", long: true },
  hzC: { tunic: "#f2c230", skin: "#f0c8a0", hair: "#2a1e18", glasses: true }, hzD: { tunic: "#7fd04a", skin: "#ecc49c", hair: "#1a1412", long: true },
  hzE: { tunic: "#2a2e34", skin: "#f0c8a0", hair: "#1a1412", tie: "#e2363b" }, hzF: { tunic: "#e86a9a", skin: "#f3d6bb", hair: "#5a3a28", long: true },
  sovA: { tunic: "#5f6a46", coat: "#4c5636", skin: "#f0caa0", ushanka: "#4c5636", star: true },
  sovB: { tunic: "#5f6a46", coat: "#4c5636", skin: "#ecc49c", ushanka: "#3e4630", star: true, moustache: "#5a3b2a" },
  // Utqiagvik townsfolk (parkas, hoods) + summer
  uKid1: { tunic: "#e2363b", coat: "#c0282e", skin: "#d8a070", hood: "#c0282e", ruff: "#efe4d0", trim: "#f2f2ee" },
  uKid2: { tunic: "#2a9ad8", coat: "#1f78b0", skin: "#cf9a68", hood: "#1f78b0", ruff: "#d8c8a8", trim: "#f2c230" },
  uKid3: { tunic: "#7fd04a", coat: "#5aa836", skin: "#d8a070", hood: "#5aa836", ruff: "#efe4d0", trim: "#e2363b" },
  uKid4: { tunic: "#f2c230", coat: "#d8a418", skin: "#c99067", hood: "#d8a418", ruff: "#f2ece0", trim: "#2f6fae" },
  uAdult: { tunic: "#2f4a8a", coat: "#22386a", skin: "#d8a070", hood: "#22386a", ruff: "#d8c8a8", trim: "#e86a3a" },
  uAdult2: { tunic: "#9a3a5a", coat: "#7a2a44", skin: "#cf9a68", hood: "#7a2a44", ruff: "#efe4d0", trim: "#f2c230", dress: "#7a2a44" },
  uSumA: { tunic: "#3ab8e8", skin: "#d8a070", hair: "#1e1714" }, uSumB: { tunic: "#e86a5a", skin: "#cf9a68", hair: "#1e1714", long: true },
  uSumK: { tunic: "#f2c230", skin: "#d8a070", hair: "#1e1714" }, uSumK2: { tunic: "#7fd04a", skin: "#cf9a68", hair: "#1e1714", long: true },
  // Endurance crew 1915: gabardine smocks, knitted caps, beards
  shack: { tunic: "#7a6a52", coat: "#5e5040", skin: "#f0caa0", beanie: "#3a3a44", scarf: "#a83a2e", scarfDot: "#e8dcc0" },
  worsley: { tunic: "#6a5a48", coat: "#4e4234", skin: "#ecc49c", beanie: "#7a2c26", beard: "#5a3b2a" },
  crean: { tunic: "#5a5a50", coat: "#44443c", skin: "#e8bc92", beanie: "#2c3e5c", beard: "#2a201a" },
  crewA: { tunic: "#7a6a52", coat: "#5e5040", skin: "#f3d6bb", beanie: "#5a6a7a", beard: "#8a5a3a" },
  crewB: { tunic: "#6a5e4e", coat: "#4e4438", skin: "#ecc49c", beanie: "#c8b48a", beard: "#3a2a20" },
  crewC: { tunic: "#5c5446", coat: "#443e34", skin: "#f0caa0", beanie: "#2a2a30", beard: "#c87a3a" },
  crewD: { tunic: "#7e705a", coat: "#605442", skin: "#e8bc92", beanie: "#6a3a2a", beard: "#5a4a3a" },
  whalerS: { tunic: "#3c4a6a", coat: "#2a3550", skin: "#f3d6bb", cap: "#1f2a44", moustache: "#5a3b2a" },
});
const arcRing = (p, cx, hc, ax, ay, ix, iy, col, u) => { const g = p.g; g.save(); g.beginPath(); g.ellipse(cx, hc, ax, ay, 0, 0, 7); g.ellipse(cx, hc + 2 * u, ix, iy, 0, 0, 7, true); g.fillStyle = col; g.fill("evenodd"); g.lineWidth = 2.4 * u; g.strokeStyle = INK; g.stroke(); g.restore(); };
export const arcExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, tcx, T, u } = G; const g = p.g, f7 = 7 * u * (opts.facing || 0);
  if (O.trim) { const y = chin + 0.62 * HH; p.band([[tcx - T.a * 0.95, y], [tcx + T.a * 0.95, y]], O.trim, 7 * u, 1.6 * u, "butt"); p.band([[tcx - T.a * 0.95, y + 11 * u], [tcx + T.a * 0.95, y + 11 * u]], "#f2f2ee", 3.5 * u, 0, "butt"); }
  if (O.hood) { // hood shell + fuzzy fur ruff framing the face
    if (!opts.hoodDown) { arcRing(p, cx + f7 * 0.3, hc - 0.04 * H.b, H.a * 1.34, H.b * 1.3, H.a * 0.9, H.b * 0.88, O.hood, u);
      const r = O.ruff || "#efe4d0"; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, rr = 1.0 + 0.06 * Math.sin(i * 2.7); p.ell(cx + f7 * 0.3 + Math.cos(a) * H.a * 0.98 * rr, hc - 0.02 * H.b + Math.sin(a) * H.b * 0.96 * rr, 10 * u, 9 * u, r, 0); }
      g.save(); g.beginPath(); g.ellipse(cx + f7 * 0.3, hc - 0.02 * H.b, H.a * 1.08, H.b * 1.06, 0, 0, 7); g.ellipse(cx + f7 * 0.3, hc + 2 * u, H.a * 0.86, H.b * 0.84, 0, 0, 7, true); g.strokeStyle = "rgba(36,23,38,.35)"; g.lineWidth = 1.6 * u; g.stroke(); g.restore(); }
    else p.band([[cx - H.a * 1.1, chin + 0.04 * HH], [cx + H.a * 1.1, chin + 0.04 * HH]], O.ruff || "#efe4d0", 16 * u, 2 * u, "round"); }
  if (O.beanie) { const top = hc - H.b * 1.06, c = O.beanie; g.save(); g.beginPath(); g.ellipse(cx, hc - 0.12 * H.b, H.a * 1.04, H.b * 0.98, 0, Math.PI, 2 * Math.PI); g.lineTo(cx + H.a * 1.04, hc - 0.4 * H.b); g.lineTo(cx - H.a * 1.04, hc - 0.4 * H.b); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 2.6 * u; g.strokeStyle = INK; g.stroke(); g.restore();
    p.poly(rrect(cx - H.a * 1.08, hc - 0.58 * H.b, cx + H.a * 1.08, hc - 0.36 * H.b, 6 * u), c, 2.4 * u); for (let i = -4; i <= 4; i++) p.stroke([[cx + i * H.a * 0.2, hc - 0.56 * H.b], [cx + i * H.a * 0.2, hc - 0.38 * H.b]], 1.2 * u, "rgba(36,23,38,.35)"); p.ell(cx, top - 4 * u, 10 * u, 8 * u, c, 2 * u); }
  if (O.star) { p.ell(cx, hc - 0.86 * H.b, 9 * u, 9 * u, "#e2363b", 1.6 * u); }
  if (opts.frost && O.hood) for (let i = 0; i < 10; i++) p.ell(cx - H.a * 0.8 + i * H.a * 0.18, hc - 0.7 * H.b + Math.sin(i * 2.1) * 3 * u, 3 * u * opts.frost, 2.6 * u * opts.frost, "#ffffff", 0);
  const pr = opts.prop, carry = [cx + 1.2 * H.a, chin + 0.08 * HH];
  if (pr === "binoc") { const y = hc - 0.04 * H.b, x = cx + f7; for (const s of [-1, 1]) { p.poly(rrect(x + s * 16 * u - 11 * u, y - 14 * u, x + s * 16 * u + 11 * u, y + 20 * u, 5 * u), "#2a2e34", 2.2 * u); p.ell(x + s * 16 * u, y - 10 * u, 9 * u, 5 * u, "#7ec8ff", 1.4 * u); } p.poly(rrect(x - 6 * u, y - 4 * u, x + 6 * u, y + 10 * u, 2 * u), "#3a3e46", 1.6 * u); }
  if (pr === "gift") { const [hx, hy] = carry; p.poly(rrect(hx - 26 * u, hy - 4 * u, hx + 26 * u, hy + 40 * u, 4 * u), opts.kc || "#e2363b", 2.2 * u); p.stroke([[hx, hy - 4 * u], [hx, hy + 40 * u]], 4 * u, "#f2c230"); p.ell(hx, hy - 6 * u, 8 * u, 6 * u, "#f2c230", 1.6 * u); }
  if (pr === "fish") { const [hx, hy] = carry; p.ell(hx, hy + 40 * u, 12 * u, 34 * u, "#9ab0c0", 2 * u); p.poly([[hx - 12 * u, hy + 76 * u], [hx + 12 * u, hy + 76 * u], [hx, hy + 62 * u]], "#9ab0c0", 2 * u); }
  if (pr === "oar") { const [hx, hy] = carry; p.stroke([[hx - 40 * u, hy - 80 * u], [hx + 30 * u, hy + 120 * u]], 6 * u, "#a07a50"); p.poly([[hx + 22 * u, hy + 100 * u], [hx + 46 * u, hy + 96 * u], [hx + 56 * u, hy + 170 * u], [hx + 36 * u, hy + 176 * u]], "#a07a50", 2 * u); }
  if (pr === "phone") { const [hx, hy] = carry; p.poly(rrect(hx - 16 * u, hy - 30 * u, hx + 16 * u, hy + 26 * u, 6 * u), "#1e1e24", 2.4 * u); p.poly(rrect(hx - 12 * u, hy - 25 * u, hx + 12 * u, hy + 18 * u, 3 * u), "#8adcff", 0); p.poly(rrect(hx - 10 * u, hy - 22 * u, hx + 10 * u, hy - 8 * u, 2 * u), "#ffb070", 0); }
  if (pr === "lantern") { const [hx, hy] = carry; p.stroke([[hx, hy], [hx, hy + 22 * u]], 2 * u); p.poly(rrect(hx - 13 * u, hy + 22 * u, hx + 13 * u, hy + 58 * u, 4 * u), "#ffd870", 2.2 * u); p.ell(hx, hy + 40 * u, 7 * u, 10 * u, "#fff6c8", 0); }
  if (pr === "ball") { const [hx, hy] = carry; p.ell(hx + 6 * u, hy + 10 * u, 22 * u, 22 * u, "#e8803a", 2.2 * u); p.stroke([[hx - 16 * u, hy + 10 * u], [hx + 28 * u, hy + 10 * u]], 1.6 * u); }
  if (pr === "rope") { const [hx, hy] = carry; p.stroke([[hx, hy], [hx + 60 * u, hy + 160 * u]], 3 * u, "#c8a46a"); }
  if (pr === "axe") { const [hx, hy] = carry; p.stroke([[hx - 4 * u, hy - 60 * u], [hx + 6 * u, hy + 100 * u]], 5 * u, "#7a5434"); p.poly([[hx - 30 * u, hy - 62 * u], [hx + 26 * u, hy - 70 * u], [hx + 24 * u, hy - 56 * u], [hx - 28 * u, hy - 50 * u]], "#8a9098", 2 * u); }
  if (opts.mouth === "shout") p.ell(cx + 8 * u * (opts.facing || 0), hc + 24 * u, 9 * u, 11 * u, "#5a1e28", 2 * u);
};
// ---------------- infographics ----------------
const AN = (g, s) => { g.font = `${s}px "Anton"`; };
const fitT = (g, t, s0, w) => { let s = s0; AN(g, s); while (g.measureText(t).width > w && s > 20) { s -= 3; AN(g, s); } return s; };
const outT = (g, t, x, y, fill, lw = 10) => { g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = INK; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
/** calendar page: month band + big day number + small caption */
export const fxCal = (p, month = "NOV", day = "18", col = "#e2363b", cap = "") => { const g = p.g; p.poly(rrect(120, 230, 480, 770, 34), "#ffffff", 14); p.poly(rrect(120, 230, 480, 390, 34), col, 0); g.fillStyle = col; g.fillRect(120, 340, 360, 50);
  g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(120, 230, 360, 540); for (const x of [200, 400]) { p.poly(rrect(x - 16, 200, x + 16, 270, 14), "#c8ccd4", 8); }
  g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 110); g.fillStyle = "#ffffff"; g.fillText(month, 300, 318); fitT(g, day, 250, 320); g.fillStyle = INK; g.fillText(day, 300, 570); if (cap) { fitT(g, cap, 44, 320); g.fillStyle = col; g.fillText(cap, 300, 726); } };
/** Bering Strait map: Alaska / Russia, two islands, the dashed date line, labels */
export const fxStrait = (p, k = 1, mode = 0) => { const g = p.g; p.poly(rrect(20, 160, 580, 840, 40), "#bfe0f2", 14); g.save(); g.beginPath(); g.rect(32, 172, 536, 656); g.clip();
  p.poly([[32, 172], [210, 172], [200, 300], [160, 420], [150, 560], [110, 700], [32, 760]], "#efe2bc", 6); p.poly([[568, 172], [400, 172], [420, 330], [460, 470], [440, 620], [500, 760], [568, 828]], "#efe2bc", 6);
  g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 46); g.fillStyle = "#7a5a3a"; g.fillText("RUSSIA", 100, 250); g.fillText("ALASKA", 500, 250);
  p.ell(255, 500, 42, 70, "#d8c8a0", 7); p.ell(345, 512, 24, 34, "#d8c8a0", 7);
  const lx = 300; g.save(); g.setLineDash([26, 18]); g.lineWidth = 12; g.strokeStyle = "#e2363b"; g.beginPath(); g.moveTo(lx, 172); g.lineTo(lx, 172 + 656 * Math.min(1, k)); g.stroke(); g.restore();
  g.restore(); AN(g, 34); g.fillStyle = INK; g.textAlign = "right"; g.fillText("BIG", 225, 600); g.textAlign = "left"; g.fillText("LITTLE", 368, 572);
  if (mode >= 1) { g.textAlign = "center"; AN(g, 40); outT(g, "INTERNATIONAL DATE LINE", 300, 140, "#ffd84a", 10); }
  if (mode >= 2) { AN(g, 64); outT(g, "TUE", 165, 790, "#ff8a5a", 12); outT(g, "MON", 445, 790, "#8adcff", 12); } };
/** two clocks: here vs there */
const clk = (p, x, y, r, h, m, face = "#f6f2e6") => { const g = p.g; p.ell(x, y, r, r, face, 12); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.stroke([[x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78], [x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9]], 7); }
  const ah = (h % 12 + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2; p.stroke([[x, y], [x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5]], 14); p.stroke([[x, y], [x + Math.sin(am) * r * 0.74, y - Math.cos(am) * r * 0.74]], 9); p.ell(x, y, 12, 12, INK, 0); };
export const fxTwoClocks = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 200, 580, 800, 40), "#1e2230", 14); g.textAlign = "center"; g.textBaseline = "middle";
  clk(p, 160, 470, 112, 12, 0, "#dff2ff"); clk(p, 440, 470, 112, 9 + 0 * k, 0, "#ffe6d6"); AN(g, 56); g.fillStyle = "#8adcff"; g.fillText("MONDAY", 160, 650); g.fillStyle = "#ff9a6a"; g.fillText("TUESDAY", 440, 650); AN(g, 40); g.fillStyle = "#ffffff"; g.fillText("12:00", 160, 300); g.fillText("9:00", 440, 300); AN(g, 34); g.fillStyle = "#b8c0d0"; g.fillText("LITTLE DIOMEDE", 160, 718); g.fillText("BIG DIOMEDE", 440, 718); };
/** Alaska outline with a pin at the very top */
export const fxAlaska = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 180, 580, 820, 40), "#bfe0f2", 14); g.save(); g.beginPath(); g.rect(32, 192, 536, 616); g.clip();
  p.poly([[150, 300], [250, 270], [330, 250], [420, 262], [470, 270], [470, 620], [520, 660], [560, 720], [540, 740], [470, 690], [420, 650], [360, 640], [300, 690], [220, 720], [140, 760], [100, 740], [170, 690], [150, 640], [90, 600], [110, 520], [70, 470], [120, 420], [100, 360]], "#efe2bc", 7);
  g.save(); g.setLineDash([20, 14]); g.lineWidth = 6; g.strokeStyle = "#2a6ab8"; g.beginPath(); g.moveTo(32, 420); g.lineTo(568, 420); g.stroke(); g.restore(); AN(g, 30); g.fillStyle = "#2a6ab8"; g.textAlign = "left"; g.fillText("ARCTIC CIRCLE", 300, 446);
  g.fillStyle = "#7a5a3a"; AN(g, 54); g.textAlign = "center"; g.fillText("ALASKA", 300, 560); g.fillStyle = "#2a6ab8"; AN(g, 34); g.textAlign = "left"; g.fillText("ARCTIC OCEAN", 52, 222);
  g.restore(); g.save(); g.translate(330, 250 - 50 * (1 - Math.min(1, k))); g.fillStyle = "#e2363b"; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, -56); g.arc(0, -70, 36, Math.PI * 0.82, Math.PI * 2.18); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, -70, 13, 0, 7); g.fill(); g.restore(); };
/** twilight bars: 6 h at first -> 3 h by Christmas */
export const fxTwilight = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 220, 580, 780, 40), "#1e2230", 14); g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 52); g.fillStyle = "#ffffff"; g.fillText("DAILY TWILIGHT", 300, 290);
  const bar = (y, hrs, lab, kk) => { p.poly(rrect(70, y - 34, 530, y + 34, 30), "#2c3244", 6); const w = 460 * hrs / 6 * kk; if (w > 30) { const gr = g.createLinearGradient(70, 0, 70 + w, 0); gr.addColorStop(0, "#5a78d8"); gr.addColorStop(1, "#ffa070"); g.fillStyle = gr; g.beginPath(); g.roundRect(70, y - 34, w, 68, 30); g.fill(); }
    AN(g, 40); g.fillStyle = "#ffffff"; g.textAlign = "left"; g.fillText(Math.round(hrs * kk) + " HOURS", 92, y + 2); AN(g, 34); g.fillStyle = "#b8c0d0"; g.fillText(lab, 76, y + 66); };
  bar(420, 6, "AT FIRST", Math.min(1, k * 2)); bar(610, 3, "BY CHRISTMAS", Math.max(0, Math.min(1, k * 2 - 1))); };
/** a 24h ring with the sun circling: summer = never sets */
export const fxSunRing = (p, k = 0, hours = 24) => { const g = p.g; p.ell(300, 500, 240, 240, "#1e3a6a", 12); g.save(); g.beginPath(); g.arc(300, 500, 232, 0, 7); g.clip(); g.fillStyle = "#3a7ad8"; g.fillRect(40, 260, 520, 240); g.fillStyle = "#e8f2f8"; g.fillRect(40, 520, 520, 240); g.restore();
  p.stroke([[60, 510], [540, 510]], 8); const a = k * Math.PI * 2 * 1.5; const sx = 300 + Math.sin(a) * 150, sy = 380 + Math.cos(a) * 40; p.ell(sx, sy, 46, 46, "#ffd84a", 8);
  g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 56); outT(g, (Math.floor(k * 36) % 24).toString().padStart(2, "0") + ":00", 300, 640, "#ffffff", 10); AN(g, 40); outT(g, "SUN STILL UP", 300, 220, "#ffd84a", 9); };
/** Shackleton route map: drift + boats + James Caird */
export const fxSRoute = (p, k = 1, stage = 3) => { const g = p.g; p.poly(rrect(20, 160, 580, 840, 40), "#bfe0f2", 14); g.save(); g.beginPath(); g.rect(32, 172, 536, 656); g.clip();
  p.poly([[32, 600], [120, 640], [200, 700], [300, 760], [420, 800], [568, 780], [568, 840], [32, 840]], "#f4f8fb", 6); g.fillStyle = "#7a8a9a"; AN(g, 34); g.textAlign = "center"; g.fillText("ANTARCTICA", 300, 815);
  p.poly([[40, 300], [110, 320], [150, 360], [120, 380], [70, 360]], "#efe2bc", 5); p.ell(250, 330, 22, 14, "#d8c8a0", 5); p.poly([[440, 250], [520, 232], [548, 252], [470, 276]], "#d8c8a0", 5);
  AN(g, 28); g.fillStyle = INK; g.textAlign = "center"; g.fillText("ELEPHANT IS.", 250, 302); g.fillText("SOUTH GEORGIA", 486, 214); g.fillStyle = "#7a5a3a"; g.fillText("S. AMERICA", 92, 280); g.fillStyle = "#2a5a8a"; g.fillText("WEDDELL SEA", 200, 560);
  const seg = (pts, kk, col, dash) => { if (kk <= 0) return; g.save(); g.setLineDash(dash); g.lineWidth = 10; g.strokeStyle = col; g.lineCap = "round"; g.beginPath(); let L = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(d); L += d; } let rem = L * Math.min(1, kk); g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && rem > 0; i++) { const d = ls[i - 1], t = Math.min(1, rem / d); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t); rem -= d; } g.stroke(); g.restore(); };
  seg([[230, 640], [240, 560], [260, 470], [262, 400], [256, 350]], stage >= 1 ? (stage === 1 ? k : 1) : 0, "#2a6ab8", [18, 12]);
  seg([[256, 345], [330, 320], [400, 290], [460, 262]], stage >= 2 ? (stage === 2 ? k : 1) : 0, "#e2363b", [1, 0]);
  if (stage >= 2) { AN(g, 44); outT(g, stage === 2 ? Math.round(800 * Math.min(1, k)) + " MILES" : "800 MILES", 380, 420, "#ffd84a", 9); }
  if (stage === 0 || stage >= 1) { g.save(); g.translate(230, 640); p.ell(0, 0, 16, 16, "#2a2a30", 6); g.restore(); }
  g.restore(); };
/** wave vs boat height comparison */
export const fxWaveCmp = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 160, 580, 840, 40), "#1e2230", 14); const base = 760, s = 7.6; g.textBaseline = "middle"; g.textAlign = "center";
  const wh = 70 * s * Math.min(1, k); g.fillStyle = "#2f7ab8"; g.beginPath(); g.moveTo(330, base); g.bezierCurveTo(360, base - wh * 0.6, 420, base - wh, 520, base - wh); g.bezierCurveTo(470, base - wh * 0.82, 470, base - wh * 0.4, 560, base); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  p.poly([[70, base - 4], [230, base - 4], [210, base - 34], [90, base - 34]], "#c8a46a", 6); p.stroke([[150, base - 34], [150, base - 120]], 6); p.poly([[154, base - 116], [154, base - 44], [210, base - 50]], "#e8dcc0", 5);
  AN(g, 46); outT(g, "22 FT", 150, base - 170, "#ffffff", 9); outT(g, "70 FT", 460, base - wh - 50, "#8adcff", 10); g.fillStyle = "#ffffff"; p.stroke([[40, base], [560, base]], 6, "#8adcff"); };
/** small badge: label with a number counting */
export const fxDays = (p, n = 0, lab = "DAYS", col = "#ffd84a", sub = "") => { const g = p.g; p.poly(rrect(60, 290, 540, 710, 40), "#1e2230", 14); g.textAlign = "center"; g.textBaseline = "middle"; fitT(g, String(n), 220, 440); g.fillStyle = col; g.fillText(String(n), 300, 460); fitT(g, lab, 64, 440); g.fillStyle = "#ffffff"; g.fillText(lab, 300, 615); if (sub) { AN(g, 34); g.fillStyle = "#b8c0d0"; g.fillText(sub, 300, 672); } };
/** speech bubble (dialogue line) */
export const fxSay = (p, text, col = "#ffffff") => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; const s = fitT(g, text, 92, 440); const w = Math.max(260, g.measureText(text).width + 90);
  p.poly(rrect(300 - w / 2, 330, 300 + w / 2, 560, 60), col, 14); p.poly([[250, 552], [330, 552], [220, 690]], col, 14); g.fillStyle = col; g.fillRect(244, 534, 92, 26); g.fillStyle = INK; g.fillText(text, 300, 446); };
/** stern name board (diegetic-ish) */
export const fxRuler = (p, k = 1) => { const g = p.g; p.poly(rrect(220, 40, 380, 960, 30), "rgba(16,30,52,.82)", 10); g.textAlign = "left"; g.textBaseline = "middle";
  for (let i = 0; i <= 6; i++) { const y = 90 + i * 140; p.stroke([[220, y], [270, y]], 8, "#8adcff"); AN(g, 40); g.fillStyle = "#cfe8ff"; g.fillText((i * 500) + " m", 286, y); }
  const y = 90 + 3008 / 500 * 140 * Math.min(1, k); p.ell(250, y, 26, 26, "#ffd84a", 8); g.textAlign = "right"; AN(g, 58); outT(g, Math.round(3008 * Math.min(1, k)).toLocaleString("en-US") + " m", 205, Math.min(Math.max(y, 120), 900), "#ffd84a", 10); };

/** the sun sinking below the horizon and staying there */
export const fxSunDip = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 220, 580, 780, 40), "#141e40", 14); g.save(); g.beginPath(); g.rect(32, 232, 536, 536); g.clip();
  g.fillStyle = "#f2f6fa"; g.fillRect(32, 560, 536, 220); const y = 560 + 150 * Math.min(1, k); g.save(); g.setLineDash([16, 14]); g.lineWidth = 6; g.strokeStyle = "rgba(255,216,74,.55)"; g.beginPath(); g.ellipse(300, 600, 220, 90, 0, Math.PI, 0); g.stroke(); g.restore();
  g.save(); g.beginPath(); g.rect(32, 232, 536, 328); g.clip(); p.ell(300, y, 50, 50, "#ffd84a", 8); g.restore(); g.restore(); p.stroke([[32, 560], [568, 560]], 8, "#8adcff");
  g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 40); outT(g, "HORIZON", 300, 600, "#8adcff", 8); AN(g, 46); outT(g, k >= 1 ? "STAYS DOWN" : "SUN", 300, 320, "#ffd84a", 9); };

/** world map: Bangladesh + the five countries that copied the idea */
export const fxSpread = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 220, 580, 780, 40), "#bfe0f2", 14); g.save(); g.beginPath(); g.rect(32, 232, 536, 536); g.clip();
  const land = "#efe2bc"; p.poly([[40, 300], [170, 280], [200, 340], [160, 420], [120, 430], [70, 380]], land, 5); p.poly([[140, 450], [190, 450], [200, 560], [170, 660], [150, 600]], land, 5);
  p.poly([[250, 330], [330, 300], [360, 360], [340, 470], [300, 560], [270, 520], [240, 430]], land, 5); p.poly([[330, 280], [520, 270], [560, 330], [520, 400], [440, 420], [380, 380], [340, 330]], land, 5); p.poly([[470, 520], [540, 520], [550, 580], [480, 590]], land, 5);
  const BD = [418, 392], pts = [["CAMBODIA", 458, 430], ["VIETNAM", 470, 405], ["PHILIPPINES", 505, 420], ["NIGERIA", 278, 445], ["ZAMBIA", 305, 515]];
  g.restore(); const n = Math.min(5, Math.floor(k * 5.99));
  pts.forEach(([nm, x, y], i) => { if (i >= n) return; g.save(); g.setLineDash([10, 8]); g.lineWidth = 5; g.strokeStyle = "#e2363b"; g.beginPath(); g.moveTo(...BD); g.quadraticCurveTo((BD[0] + x) / 2, Math.min(BD[1], y) - 60, x, y); g.stroke(); g.restore(); p.ell(x, y, 11, 11, "#ffd84a", 4); });
  p.ell(BD[0], BD[1], 15, 15, "#2a8a4a", 5); g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 30);
  pts.forEach(([nm, x, y], i) => { if (i >= n) return; const ly = [470, 372, 460, 488, 556][i], lx = [470, 470, 520, 250, 300][i]; outT(g, nm, lx, ly, "#ffffff", 7); });
  AN(g, 34); outT(g, "BANGLADESH", 418, 350, "#7fd04a", 8); AN(g, 46); outT(g, n + " MORE COUNTRIES", 300, 740, "#ffd84a", 9); };
/** tower cross-section: floors, amenities, rent arrows */
export const fxTower = (p, k = 1) => { const g = p.g; p.poly(rrect(60, 140, 540, 900, 30), "#1e2230", 12); const n = 10; g.textAlign = "left"; g.textBaseline = "middle";
  const items = [["POOL", "#3ab8e8"], ["SALON", "#e86a9a"], ["FOOD COURT", "#f2c230"], ["SUPERMARKET", "#7fd04a"]];
  for (let i = 0; i < n; i++) { const y = 840 - i * 68, kk = Math.max(0, Math.min(1, k * n - i)); p.poly(rrect(90, y - 28, 90 + 300 * kk, y + 28, 8), i % 2 ? "#2c3448" : "#323c54", 0); if (i < 4 && kk > 0.5) { AN(g, 30); g.fillStyle = items[i][1]; g.fillText(items[i][0], 104, y); } }
  AN(g, 34); g.fillStyle = "#ffffff"; g.textAlign = "center"; g.fillText("RENT", 470, 200); p.poly([[470, 230], [510, 290], [482, 290], [482, 800], [458, 800], [458, 290], [430, 290]], "#ffd84a", 4); AN(g, 30); g.fillStyle = "#b8c0d0"; g.fillText("$", 470, 830); g.fillText("$$$", 470, 160 + 20); };
/** phone showing a viral video about the tower. k 0..1 (text + hearts pop) */
export const fxViral = (p, k = 1, n = "30,000") => { const g = p.g; p.poly(rrect(120, 120, 480, 900, 46), "#1e1e24", 12); p.poly(rrect(140, 170, 460, 850, 18), "#2a3a5a", 0);
  g.save(); const gr = g.createLinearGradient(0, 170, 0, 470); gr.addColorStop(0, "#ff9a70"); gr.addColorStop(1, "#ffd0a0"); g.fillStyle = gr; g.fillRect(140, 170, 320, 300); g.fillStyle = "#fff0c8"; g.beginPath(); g.arc(400, 230, 26, 0, 7); g.fill();
  for (const [x, w, h, c] of [[160, 60, 150, "#5a6488"], [390, 60, 120, "#5a6488"], [222, 156, 250, "#e8e2d4"]]) { g.fillStyle = c; g.fillRect(x, 470 - h, w, h); g.fillStyle = "rgba(255,210,120,.9)"; for (let yy = 470 - h + 10; yy < 462; yy += 16) for (let xx = x + 8; xx < x + w - 8; xx += 14) if ((xx * 7 + yy * 3) % 5 < 3) g.fillRect(xx, yy, 7, 9); }
  g.fillStyle = "#241726"; g.font = '64px "Anton"'; g.textAlign = "center"; g.textBaseline = "middle"; g.restore();
  p.poly(rrect(160, 182, 250, 214, 8), "#e2363b", 0); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '22px "Anton"'; g.fillText("VIRAL", 205, 199);
  g.globalAlpha = Math.min(1, k * 3); g.font = '84px "Anton"'; g.fillStyle = "#ffd84a"; g.fillText(n, 300, 540); g.font = '40px "Anton"'; g.fillStyle = "#ffffff"; g.fillText("PEOPLE LIVE HERE?!", 300, 600); g.font = '30px "Anton"'; g.fillStyle = "#9aa8c0"; g.fillText("#VERTICALCITY  #CHINA", 300, 650);
  for (let i = 0; i < 6; i++) { const t = (k * 2 + i * 0.17) % 1, x = 420 + 20 * Math.sin(i * 2 + t * 6), y = 820 - t * 260; g.globalAlpha = Math.min(1, k * 4) * (1 - t); g.fillStyle = i % 2 ? "#e2363b" : "#ff6a8a"; g.beginPath(); g.moveTo(x, y + 12); g.bezierCurveTo(x - 26, y - 6, x - 12, y - 26, x, y - 10); g.bezierCurveTo(x + 12, y - 26, x + 26, y - 6, x, y + 12); g.fill(); }
  g.globalAlpha = 1; p.poly(rrect(250, 870, 350, 880, 5), "#55555f", 0); };
/** clipboard report with a counter */
export const fxReport = (p, n = "8,000", lab = "REGISTERED RESIDENTS", k = 1) => { const g = p.g; p.poly(rrect(110, 170, 490, 860, 26), "#c8a070", 12); p.poly(rrect(140, 230, 460, 830, 10), "#ffffff", 6); p.poly(rrect(230, 150, 370, 220, 14), "#8a8a92", 8);
  g.fillStyle = "#241726"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '46px "Anton"'; g.fillText("REPORT", 300, 290); for (let i = 0; i < 4; i++) p.poly(rrect(170, 340 + i * 34, 430 - (i % 2) * 70, 352 + i * 34, 6), "#d8d4cc", 0);
  g.font = '112px "Anton"'; g.fillStyle = "#2a8a4a"; g.fillText(n, 300, 560); g.font = '34px "Anton"'; g.fillStyle = "#241726"; g.fillText(lab, 300, 640); g.font = '28px "Anton"'; g.fillStyle = "#7a7080"; g.fillText("NOT 30,000", 300, 700);
  if (k > 0) { g.save(); g.globalAlpha = Math.min(1, k); g.strokeStyle = "#e2363b"; g.lineWidth = 12; g.beginPath(); g.ellipse(300, 560, 160 * Math.min(1, k * 1.5), 80, -0.1, 0, Math.PI * 2 * Math.min(1, k)); g.stroke(); g.restore(); } };

// ===================== Orkney: shortest flight =====================
Object.assign(OUTFITS, {
  okPilot: { tunic: "#f4f4f0", tie: "#1e2a44", cap: "#1e2a44", badge: true, skin: "#f3d6bb", hair: "#5a3a28" },
  okPilotG: { tunic: "#f4f4f0", tie: "#1e2a44", cap: "#1e2a44", badge: true, skin: "#f0caa0", hair: "#e4e4e0", moustache: "#e4e4e0" },
  okTeach: { tunic: "#8a6a4a", tie: "#2f6a3a", glasses: true, skin: "#f0caa0", hair: "#3a2a20" },
  okA: { tunic: "#2f6a8a", skin: "#f3d6bb", hair: "#7a4a2a", beanie: "#e2363b" }, okB: { tunic: "#c8a050", skin: "#f0c8a0", hair: "#c08040", long: true },
  okC: { tunic: "#5a6a3a", skin: "#ecc49c", cap: "#6a5a4a", beard: "#8a6a4a" }, okD: { tunic: "#e86a5a", skin: "#f3d6bb", hair: "#e8c870", glasses: true },
  okE: { tunic: "#f2c230", skin: "#f0c8a0", hair: "#5a3a28", beanie: "#2a4a7a" }, okF: { tunic: "#3a8a5a", skin: "#f3d6bb", hair: "#2b211c", long: true, scarf: "#e2363b", scarfDot: "#ffffff" },
  okG: { tunic: "#9a5a8a", skin: "#f3d6bb", hair: "#e8e8e4", long: true, glasses: true }, okH: { tunic: "#2a4a7a", skin: "#c99067", hair: "#1e1714", beanie: "#f2c230" },
  okFire: { tunic: "#2a2e34", skin: "#f0caa0", hiviz: "#ffd020", cap: "#2a2e34", beard: "#7a4a2a" },
  okK1: { tunic: "#1e3a6a", skin: "#f3d6bb", hair: "#c08040" }, okK2: { tunic: "#1e3a6a", skin: "#f0c8a0", hair: "#5a3a28", long: true }, okK3: { tunic: "#c0392b", skin: "#ecc49c", hair: "#2b211c" },
  okK4: { tunic: "#1e3a6a", skin: "#c99067", hair: "#1e1714", long: true }, okK5: { tunic: "#2f8a5a", skin: "#f3d6bb", hair: "#e8c870" },
});
/** stopwatch: analog face + digital readout */
export const fxWatch = (p, secs = 0, lab = "", col = "#ffd84a", done = 0) => { const g = p.g, cx = 300, cy = 430, R = 190;
  p.poly(rrect(cx - 34, cy - R - 64, cx + 34, cy - R - 10, 10), "#c8ccd4", 12); p.poly(rrect(cx - 60, cy - R - 82, cx + 60, cy - R - 54, 12), "#c8ccd4", 12);
  p.ell(cx, cy, R + 26, R + 26, "#c8ccd4", 14); p.ell(cx, cy, R, R, "#fffaf0", 10);
  const a = (secs % 60) / 60 * Math.PI * 2; g.save(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R - 12, -Math.PI / 2, -Math.PI / 2 + a); g.closePath(); g.fillStyle = done ? "rgba(127,208,74,.55)" : "rgba(226,54,59,.28)"; g.fill(); g.restore();
  for (let i = 0; i < 60; i++) { const b = i / 60 * Math.PI * 2, r0 = i % 5 ? R - 22 : R - 42; p.stroke([[cx + Math.sin(b) * r0, cy - Math.cos(b) * r0], [cx + Math.sin(b) * (R - 8), cy - Math.cos(b) * (R - 8)]], i % 5 ? 4 : 9, INK); }
  p.stroke([[cx, cy], [cx + Math.sin(a) * (R - 30), cy - Math.cos(a) * (R - 30)]], 12, "#e2363b"); p.ell(cx, cy, 18, 18, "#e2363b", 6);
  const s = Math.floor(secs), txt = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); p.poly(rrect(110, 660, 490, 820, 36), done ? "#2f8a3a" : "#1e2230", 12);
  g.textAlign = "center"; g.textBaseline = "middle"; fitT(g, txt, 140, 340); g.fillStyle = done ? "#ffffff" : col; g.fillText(txt, 300, 744); if (lab) { fitT(g, lab, 56, 520); g.lineWidth = 12; g.strokeStyle = INK; g.strokeText(lab, 300, 890); g.fillStyle = "#ffffff"; g.fillText(lab, 300, 890); } };
/** race bars: scheduled 90 s vs record 53 s */
export const fxRace = (p, t = 0) => { const g = p.g; p.poly(rrect(20, 300, 580, 720, 36), "#1e2230", 12); g.textBaseline = "middle"; const X0 = 60, L = 470;
  const row = (y, lab, full, col) => { g.textAlign = "left"; AN(g, 46); g.fillStyle = "#ffffff"; g.fillText(lab, X0, y - 52); p.poly(rrect(X0, y - 22, X0 + L, y + 30, 14), "#3a4050", 0);
    const k = Math.min(t, full) / 90; if (k > 0.01) p.poly(rrect(X0, y - 22, X0 + L * k, y + 30, 14), col, 6); const tt = Math.min(t, full), s = Math.floor(tt), txt = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    g.textAlign = "right"; AN(g, 52); g.fillStyle = t >= full ? col : "#ffffff"; g.fillText(t >= full ? txt + " ✓" : txt, X0 + L, y - 52); };
  row(450, "SCHEDULED", 90, "#8adcff"); row(630, "RECORD", 53, "#ffd84a"); };
/** Scotland locator with Orkney (and optionally Edinburgh) */
export const fxScot = (p, k = 1, edi = 0) => { const g = p.g; p.poly(rrect(20, 150, 580, 850, 40), "#bfe0f2", 14); const X = (lon) => 330 + (lon + 4) * 62, Y = (lat) => 790 - (lat - 54.6) * 118;
  const S = [[-3.0, 54.95], [-3.6, 54.85], [-4.4, 54.75], [-5.0, 54.65], [-5.1, 55.0], [-4.85, 55.3], [-4.9, 55.75], [-5.4, 55.4], [-5.6, 55.3], [-5.75, 55.8], [-5.6, 56.2], [-6.3, 56.4], [-6.1, 56.7], [-5.8, 57.0], [-6.4, 57.25], [-5.7, 57.6], [-5.3, 58.0], [-5.1, 58.3], [-5.0, 58.6], [-4.4, 58.55], [-3.5, 58.62], [-3.05, 58.65], [-3.1, 58.3], [-3.9, 57.9], [-3.5, 57.65], [-2.0, 57.7], [-1.8, 57.5], [-2.1, 57.1], [-2.5, 56.6], [-2.8, 56.35], [-3.3, 56.02], [-2.6, 56.05], [-2.0, 55.8], [-2.6, 55.6], [-3.0, 55.1]].map(([a, b]) => [X(a), Y(b)]);
  p.poly(S, "#8cc26a", 10); AN(g, 46); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#3a5a2a"; g.fillText("SCOTLAND", X(-4.2), Y(56.9));
  for (const [lon, lat, rx, ry] of [[-3.1, 59.0, 30, 12], [-3.3, 58.86, 16, 12], [-2.6, 59.24, 16, 7], [-2.85, 59.1, 10, 8], [-2.95, 59.3, 14, 8], [-2.86, 59.37, 7, 4]]) p.ell(X(lon), Y(lat), rx, ry, "#8cc26a", 6);
  const pul = 1 + 0.25 * Math.sin(k * 12); g.save(); g.globalAlpha = Math.min(1, k * 2); p.ell(X(-2.9), Y(59.33), 30 * pul, 30 * pul, "rgba(226,54,59,.25)", 0); p.ell(X(-2.9), Y(59.33), 13, 13, "#e2363b", 6);
  const lx = 150, ly = 225; p.stroke([[X(-2.9) - 16, Y(59.33) + 4], [lx + 120, ly + 30]], 6, INK); p.poly(rrect(lx - 110, ly - 32, lx + 120, ly + 40, 16), "#ffd84a", 8); AN(g, 46); g.fillStyle = INK; g.fillText("ORKNEY", lx + 5, ly + 4); g.restore();
  if (edi > 0) { g.save(); g.globalAlpha = Math.min(1, edi * 2); p.ell(X(-3.19), Y(55.95), 13, 13, "#2a6ab8", 6); p.poly(rrect(X(-3.19) + 20, Y(55.95) - 30, X(-3.19) + 250, Y(55.95) + 30, 14), "#ffffff", 8); AN(g, 40); g.fillStyle = INK; g.textAlign = "left"; g.fillText("EDINBURGH", X(-3.19) + 34, Y(55.95) + 2); g.restore(); } };
/** binocular mask (full frame) */
export const fxBino = (p, a = 1) => { const g = p.g; g.save(); g.globalAlpha = a; g.fillStyle = "#08080c"; g.fillRect(-400, -400, 1400, 1800); g.globalCompositeOperation = "destination-out"; g.shadowColor = "#000"; g.shadowBlur = 40;
  for (const x of [178, 422]) { g.beginPath(); g.arc(x, 500, 236, 0, 7); g.fill(); } g.restore(); g.save(); g.globalAlpha = a * 0.5; g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 3; p.stroke([[300, 420], [300, 580]], 3, "rgba(255,255,255,.35)"); p.stroke([[220, 500], [380, 500]], 3, "rgba(255,255,255,.35)"); g.restore(); };
export const fxSeagull = (p, flap = 0) => { const g = p.g, a = Math.sin(flap * Math.PI * 2) * 0.9; g.save(); g.translate(300, 500); g.lineJoin = "round";
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 120, -60 - a * 70, s * 250, -a * 150); g.quadraticCurveTo(s * 130, 10 - a * 30, 0, 22); g.closePath(); g.fillStyle = "#e6eaf0"; g.fill(); g.strokeStyle = "#3a2a3e"; g.lineWidth = 10; g.stroke();
    g.beginPath(); g.moveTo(s * 205, -a * 120 - 10); g.lineTo(s * 250, -a * 150); g.lineTo(s * 215, -a * 115 + 14); g.closePath(); g.fillStyle = "#2a2430"; g.fill(); }
  g.beginPath(); g.ellipse(0, 12, 34, 22, 0, 0, 7); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 10; g.stroke(); g.beginPath(); g.moveTo(-30, 4); g.lineTo(-52, 10); g.lineTo(-30, 16); g.fillStyle = "#f2b030"; g.fill(); g.restore(); };
/** compare: route line vs runway */
export const fxVs = (p, k = 1) => { const g = p.g; p.poly(rrect(20, 290, 580, 730, 36), "#1e2230", 12); g.textBaseline = "middle"; const X0 = 60, L = 480;
  g.textAlign = "left"; AN(g, 44); g.fillStyle = "#ffd84a"; g.fillText("THE WHOLE FLIGHT", X0, 360); p.poly(rrect(X0, 392, X0 + L * Math.min(1, k * 1.2), 436, 12), "#ffd84a", 6); g.textAlign = "right"; AN(g, 52); g.fillStyle = "#ffffff"; g.fillText("2.7 km", X0 + L, 360);
  g.textAlign = "left"; AN(g, 44); g.fillStyle = "#cfe8ff"; g.fillText("EDINBURGH RUNWAY", X0, 530); p.poly(rrect(X0, 562, X0 + L * 0.947 * Math.min(1, k * 1.2), 606, 12), "#f2f2ee", 6); g.textAlign = "right"; AN(g, 52); g.fillStyle = "#ffffff"; g.fillText("2.56 km", X0 + L, 530);
  g.textAlign = "center"; AN(g, 50); g.fillStyle = "#7fd04a"; if (k > 0.85) g.fillText("ABOUT THE SAME!", 300, 675); };

export const fxHalo = (p, col = "255,214,80") => { const g = p.g, gr = g.createRadialGradient(300, 500, 90, 300, 500, 290); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.35, `rgba(${col},0.9)`); gr.addColorStop(0.5, `rgba(${col},0.5)`); gr.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = gr; g.beginPath(); g.arc(300, 500, 290, 0, 7); g.fill(); g.strokeStyle = `rgba(${col},1)`; g.lineWidth = 14; g.beginPath(); g.arc(300, 500, 175, 0, 7); g.stroke(); };

// ================= Tanganyika 1962: students, teachers, doctors, villagers =================
Object.assign(OUTFITS, {
  tzG1: { tunic: "#3a6ab8", skin: "#6a4028", hair: "#1a1210", dress: "#3a6ab8", collarW: true },
  tzG2: { tunic: "#3a6ab8", skin: "#7a4a2e", hair: "#1a1210", dress: "#3a6ab8", collarW: true },
  tzG3: { tunic: "#3a6ab8", skin: "#5a3420", hair: "#141010", dress: "#3a6ab8", collarW: true },
  tzG4: { tunic: "#3a6ab8", skin: "#8a5a3a", hair: "#1a1210", dress: "#3a6ab8", collarW: true },
  tzG5: { tunic: "#3a6ab8", skin: "#6a3c24", hair: "#201814", dress: "#3a6ab8", collarW: true },
  tzG6: { tunic: "#3a6ab8", skin: "#7e5034", hair: "#141010", dress: "#3a6ab8", collarW: true },
  tzTeach1: { tunic: "#c8902a", skin: "#5a3420", hair: "#1a1210", dress: "#c8902a", glasses: true, headwrap: "#2a7a4a" },
  tzTeach2: { tunic: "#f0ece0", skin: "#6a4028", hair: "#1a1210", tie: "#2a3a6a", glasses: true },
  tzTeach3: { tunic: "#e8e4dc", skin: "#7a4a2e", hair: "#1a1210", dress: "#8a3a5a", headwrap: "#e8a020" },
  tzDoc1: { tunic: "#f4f4f0", coat: "#f4f4f0", skin: "#6a4028", hair: "#1a1210", tie: "#2a4a8a", glasses: true, steth: true },
  tzDoc2: { tunic: "#f4f4f0", coat: "#f4f4f0", skin: "#f0d0b0", hair: "#7a5a3a", tie: "#8a2a2a", steth: true, moustache: "#7a5a3a" },
  tzVil1: { tunic: "#e8a020", skin: "#5a3420", hair: "#1a1210", dress: "#e8a020", headwrap: "#c8302a", kanga: "#2a6a3a" },
  tzVil2: { tunic: "#2a8a8a", skin: "#7a4a2e", hair: "#1a1210", dress: "#2a8a8a", headwrap: "#f2c230", kanga: "#c8302a" },
  tzVil3: { tunic: "#f0ece0", skin: "#6a4028", hair: "#1a1210", vest: "#5a4a3a" },
  tzVil4: { tunic: "#8a3a2a", skin: "#5a3420", hair: "#1a1210", cap: "#e8e4dc" },
});
export const tzExtras = (p, O, opts, G) => { const { cx, hc, H, HH, chin, tcx, T, u, torsoBot } = G; const g = p.g, f7 = 7 * u * (opts.facing || 0);
  if (O.collarW) { for (const s of [-1, 1]) p.poly([[cx, chin + 0.02 * HH], [cx + s * 0.42 * H.a, chin + 0.01 * HH], [cx + s * 0.3 * H.a, chin + 0.16 * HH]], "#ffffff", 1.6 * u); }
  if (O.kanga) { const y0 = torsoBot - 0.15 * HH; p.band([[tcx - 0.9 * T.a, y0], [tcx + 0.9 * T.a, y0]], O.kanga, 0.12 * HH, 1.4 * u); }
  if (O.headwrap) { const c = O.headwrap, top = hc - H.b * 1.02; p.ell(cx, hc - 0.45 * H.b, H.a * 1.04, H.b * 0.62, c, 2.4 * u, 180, 360); p.poly(rrect(cx - H.a * 1.02, hc - 0.5 * H.b, cx + H.a * 1.02, hc - 0.3 * H.b, 0.08 * H.b), c, 2 * u); p.ell(cx + H.a * 0.55, top + 0.12 * H.b, H.a * 0.32, H.b * 0.22, c, 2 * u); }
  if (O.steth) { p.stroke([[cx - 0.35 * H.a, chin + 0.02 * HH], [cx - 0.45 * H.a, chin + 0.45 * HH], [cx - 0.1 * H.a, chin + 0.62 * HH]], 3 * u, "#2a2a30"); p.ell(cx - 0.1 * H.a, chin + 0.64 * HH, 8 * u, 8 * u, "#9aa0a8", 1.6 * u); }
  if (opts.expr === "cry") for (const s of [-1, 1]) { const x = cx + f7 + s * 0.3 * H.a, y = hc + 0.14 * H.b; p.stroke([[x, y], [x + s * 2 * u, y + 0.32 * H.b]], 4 * u, "rgba(120,200,255,.9)"); p.ell(x + s * 2 * u, y + 0.36 * H.b, 5 * u, 6.5 * u, "#8ad0ff", 1.2 * u); }
  if (opts.expr === "nervous") { p.ell(cx + H.a * 0.78, hc - 0.4 * H.b, 6 * u, 9 * u, "#8ad0ff", 1.2 * u); }
};
// ---------- infographics ----------
export const fxTzDots = (p, n = 0, total = 159, lab = "") => { const g = p.g; p.poly(rrect(40, 250, 560, 760, 34), "#1e2230", 12); const cols = 15, R = 13, gap = 32, x0 = 300 - (cols - 1) * gap / 2, y0 = 300;
  for (let i = 0; i < total; i++) { const c = i % cols, r = Math.floor(i / cols), on = i < n; p.ell(x0 + c * gap, y0 + r * gap, R, R, on ? "#ffd23a" : "#3a4256", 0); if (on) p.ell(x0 + c * gap - 4, y0 + r * gap - 4, 4, 3, "rgba(255,255,255,.6)", 0); }
  AN(g, 64); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffd23a"; g.fillText(`${n} / ${total}`, 300, 690); AN(g, 32); g.fillStyle = "#ffffff"; if (lab) g.fillText(lab, 300, 735); };
const AFR = [[-17, 21], [-16, 12], [-13, 8], [-8, 4.5], [-3, 5], [4, 6], [9, 4], [9.5, 1], [12, -6], [13, -12], [12, -17], [15, -27], [18, -34.5], [20, -35], [26, -34], [31, -29.5], [33, -26], [35.5, -24], [35, -20], [37, -18], [40.5, -15], [40.5, -10.5], [39.3, -7], [39.5, -4.5], [41.5, -1.5], [44, 2], [48, 5], [51, 11], [45, 10.5], [43, 12], [39, 16], [37, 19], [36, 22], [33, 31], [25, 32], [20, 31], [15, 32.5], [10, 37], [3, 37], [-2, 35.5], [-6, 35.8], [-10, 30], [-13, 27.5], [-17, 21]];
const TZA = [[29.4, -1], [30.5, -1], [33.9, -1], [37.5, -3], [39.2, -4.6], [38.9, -6.5], [39.5, -8], [39.8, -10.3], [38, -11.2], [35, -11.5], [34.6, -9.6], [33, -9.3], [31, -8.4], [30.5, -7.2], [29.5, -5.7], [29.4, -4.4], [30.6, -3], [30.5, -2.4]];
const LV = [[31.8, -0.4], [33.4, 0.2], [34.0, -0.4], [34.0, -1.3], [33.2, -2.4], [32.0, -2.6], [31.6, -1.6]];
export const fxTzMap = (p, k = 1, renamed = 0) => { const g = p.g, X = (lon) => 300 + (lon - 32) * 24, Y = (lat) => 500 - (lat + 3) * 24; p.poly(rrect(30, 220, 570, 780, 34), "#8ec8e8", 12); g.save(); g.beginPath(); g.rect(36, 226, 528, 548); g.clip();
  p.poly(AFR.map(([a, b]) => [X(a), Y(b)]), "#e4d8b8", 6); p.poly(TZA.map(([a, b]) => [X(a), Y(b)]), "#9ad07a", 6); p.poly(LV.map(([a, b]) => [X(a), Y(b)]), "#8ec8e8", 4);
  AN(g, 48); g.textAlign = "center"; g.textBaseline = "middle"; const name = renamed > 0.5 ? "TANZANIA" : "TANGANYIKA"; g.fillStyle = "#1e4a1e"; g.fillText(name, X(35.2), Y(-6.4)); if (renamed > 0) { g.globalAlpha = Math.min(1, renamed * 2); AN(g, 30); g.fillStyle = "#3a3a3a"; g.fillText("(TODAY)", X(35.2), Y(-7.9)); g.globalAlpha = 1; }
  const px = X(31.6), py = Y(-1.2), pul = 1 + 0.3 * Math.sin(k * 14); g.globalAlpha = Math.min(1, k * 2); p.ell(px, py, 28 * pul, 28 * pul, "rgba(226,54,59,.3)", 0); p.ell(px, py, 12, 12, "#e2363b", 6); p.stroke([[px - 8, py - 10], [190, 300]], 6, "#241726"); p.poly(rrect(70, 262, 320, 336, 18), "#ffd84a", 8); AN(g, 42); g.fillStyle = "#241726"; g.fillText("KASHASHA", 195, 300); g.restore(); };
export const fxSchools = (p, n = 0, k = 1) => { const g = p.g; p.poly(rrect(40, 260, 560, 740, 34), "#1e2230", 12); for (let i = 0; i < 14; i++) { const c = i % 5, r = Math.floor(i / 5), x = 110 + c * 95, y = 340 + r * 120;
    p.poly([[x - 34, y + 30], [x - 34, y - 6], [x, y - 32], [x + 34, y - 6], [x + 34, y + 30]], i < n ? "#5a3a3a" : "#e8dcc0", 5); p.poly(rrect(x - 8, y + 6, x + 8, y + 30, 2), "#3a2a22", 0); if (i < n) { p.stroke([[x - 30, y - 24], [x + 30, y + 30]], 10, "#e2363b"); p.stroke([[x + 30, y - 24], [x - 30, y + 30]], 10, "#e2363b"); } }
  AN(g, 54); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffd23a"; g.fillText(`${n} SCHOOLS SHUT`, 300, 700); };
export const fxSymptom = (p, which = "cry") => { const g = p.g; p.ell(300, 470, 170, 170, "#ffffff", 12); if (which === "cry") { p.ell(300, 470, 110, 110, "#ffcf6a", 8); for (const s of [-1, 1]) { p.stroke([[300 + s * 40, 430], [300 + s * 60, 440]], 10); p.ell(300 + s * 45, 500, 14, 22, "#5ab8ff", 4); } p.arc(300, 540, 40, 18, 200, 340, 9); }
  if (which === "faint") { p.ell(300, 470, 110, 110, "#ffcf6a", 8); for (const s of [-1, 1]) { g.save(); g.strokeStyle = "#241726"; g.lineWidth = 7; g.beginPath(); for (let a = 0; a < 12; a += 0.2) { const r = a * 2.4; g.lineTo(300 + s * 40 + Math.cos(a) * r, 450 + Math.sin(a) * r); } g.stroke(); g.restore(); } p.ell(300, 530, 16, 20, "#241726", 0); for (let i = 0; i < 3; i++) p.ell(220 + i * 80, 330, 10, 10, "#ffd23a", 3); }
  if (which === "panic") { p.ell(300, 470, 110, 110, "#ffcf6a", 8); for (const s of [-1, 1]) p.ell(300 + s * 40, 450, 16, 22, "#ffffff", 5); p.ell(300, 540, 26, 34, "#241726", 0); p.ell(395, 400, 16, 26, "#5ab8ff", 4); p.ell(205, 410, 12, 20, "#5ab8ff", 4); }
  AN(g, 54); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#241726"; g.fillText(which === "cry" ? "CRYING" : which === "faint" ? "FAINTING" : "PANIC", 300, 690); };
export const fxNet = (p, k = 0) => { const g = p.g; p.poly(rrect(40, 260, 560, 740, 34), "#1e2230", 12); const N = [[300, 500], [190, 400], [410, 400], [160, 560], [440, 560], [300, 650], [300, 340], [110, 460], [490, 460], [220, 690], [380, 690]];
  const E = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [1, 6], [2, 6], [3, 7], [4, 8], [5, 9], [5, 10]]; const lit = (i) => (i === 0 ? 0 : [0, 0.1, 0.15, 0.2, 0.25, 0.3, 0.12, 0.45, 0.5, 0.6, 0.65][i]) <= k;
  for (const [a, b] of E) { const on = lit(a) && lit(b); p.stroke([N[a], N[b]], on ? 8 : 4, on ? "#ff8a5a" : "#3a4256"); }
  N.forEach(([x, y], i) => { const on = lit(i); p.ell(x, y, 30, 30, on ? "#ff6a4a" : "#5a6276", 5); p.ell(x, y - 6, 10, 10, on ? "#ffd8c8" : "#8a92a6", 0); p.ell(x, y + 16, 16, 9, on ? "#ffd8c8" : "#8a92a6", 0); });
  AN(g, 40); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText("PERSON → PERSON", 300, 300); };
export const fxTzFlag = (p, k = 1) => { const g = p.g; p.poly(rrect(60, 330, 540, 640, 20), "#1e2230", 10); g.save(); g.beginPath(); g.rect(90, 360, 420, 250); g.clip(); g.fillStyle = "#1eb53a"; g.fillRect(90, 360, 420, 250); g.fillStyle = "#fcd116"; g.fillRect(90, 440, 420, 90); g.fillStyle = "#1a1a1a"; g.fillRect(90, 452, 420, 66); g.restore();
  p.inkRing([[90, 360], [510, 360], [510, 610], [90, 610]], 6, 0.5); AN(g, 36); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText("INDEPENDENT · DEC 1961", 300, 628); };
// ---------- "Taller in space" ----------
/** grid of astronaut heads, first n hurting (red) */
export const fxPeople = (p, n = 0, total = 10, lab = "", big = "") => { const g = p.g; p.poly(rrect(40, 230, 560, 800, 44), "#141a2e", 14); const cols = 5, rows = Math.ceil(total / cols);
  for (let i = 0; i < total; i++) { const c = i % cols, r = Math.floor(i / cols), x = 110 + c * 95, y = 330 + r * 130, hurt = i < n; p.ell(x, y, 38, 38, hurt ? "#ff5a4a" : "#eef1f5", 8); p.ell(x, y + 2, 24, 18, hurt ? "#7a1a14" : "#2a3a6a", 0); p.poly([[x - 34, y + 40], [x + 34, y + 40], [x + 40, y + 78], [x - 40, y + 78]], hurt ? "#ff5a4a" : "#eef1f5", 8);
    if (hurt) { p.stroke([[x + 30, y - 40], [x + 44, y - 58]], 7, "#ffd84a"); p.stroke([[x + 40, y - 30], [x + 60, y - 38]], 7, "#ffd84a"); } }
  g.textAlign = "center"; g.textBaseline = "middle"; if (big) { fitT(g, big, 120, 440); g.fillStyle = "#ff6a5a"; g.fillText(big, 300, 330 + rows * 130 + 20); } fitT(g, lab, 52, 460); g.fillStyle = "#ffffff"; g.fillText(lab, 300, 330 + rows * 130 + (big ? 110 : 30)); };
/** side view of three vertebrae with a bulging (slipped) disc */
export const fxSlip = (p, k = 1, t = 0) => { const g = p.g; p.poly(rrect(40, 220, 560, 820, 44), "#141a2e", 14); const bone = "#f2e2c0", disc = "#7fd0ff";
  for (let i = 0; i < 3; i++) { const y = 290 + i * 170; p.poly(rrect(170, y, 410, y + 110, 30), bone, 9); p.poly([[400, y + 30], [500, y + 10], [510, y + 40], [405, y + 80]], bone, 9); }
  for (let i = 0; i < 2; i++) { const y = 400 + i * 170, bul = i === 1 ? 70 * k : 0; p.poly([[175, y + 6], [405, y + 6], [405 + bul * 0.2, y + 30], [405, y + 54], [175, y + 54], [165 - bul, y + 30]], i === 1 ? (k > 0.5 ? "#ff7a6a" : disc) : disc, 8); }
  if (k > 0.3) { const a = 0.5 + 0.5 * Math.sin(t * 9); g.globalAlpha = a * k; p.ell(120, 600, 70, 70, null, 10); p.ell(120, 600, 100, 100, null, 6); g.globalAlpha = 1; for (const [x0, y0, x1, y1] of [[60, 520, 30, 490], [60, 680, 30, 710], [40, 600, 0, 600]]) p.stroke([[x0, y0], [x1, y1]], 10, "#ffd84a"); }
  g.textAlign = "center"; g.textBaseline = "middle"; fitT(g, "SLIPPED DISC", 74, 460); g.fillStyle = "#ff7a6a"; g.fillText("SLIPPED DISC", 300, 770); };
/** sleepy / awake gravity mascot: a big down arrow with a face */
export const fxGrav = (p, awake = 0, t = 0) => { const g = p.g, Y = "#ffc93a"; p.poly([[200, 120], [400, 120], [400, 560], [530, 560], [300, 900], [70, 560], [200, 560]], Y, 16);
  g.textAlign = "center"; g.textBaseline = "middle"; AN(g, 70); g.fillStyle = "#7a4a10"; g.fillText("G", 300, 210);
  const ey = 470; if (awake > 0.5) { for (const x of [235, 365]) { p.ell(x, ey, 46, 52, "#ffffff", 9); p.ell(x + 6, ey + 6, 20, 22, "#241726", 0); } p.ell(300, 620, 30, 40, "#7a2a10", 8); }
  else { for (const x of [235, 365]) p.stroke([[x - 40, ey], [x - 14, ey + 18], [x + 14, ey + 18], [x + 40, ey]], 12); p.stroke([[262, 610], [338, 610]], 10); if (awake <= 0) { g.save(); g.translate(330, -80); g.scale(0.6, 0.6); fxZ(p, t); g.restore(); } } };
/** tape-measure badge: ticks + big value */
export const fxHeight = (p, val = "+5 CM", k = 1, col = "#7fe08a", lab = "") => { const g = p.g; p.poly(rrect(60, 240, 540, 780, 44), "#fff6dc", 14); p.poly(rrect(60, 240, 150, 780, 30), "#ffc93a", 10);
  for (let i = 0; i <= 20; i++) { const y = 270 + i * 24.5; p.stroke([[150, y], [150 + (i % 5 ? 26 : 50), y]], 5); }
  g.textAlign = "center"; g.textBaseline = "middle"; fitT(g, val, 170, 360); g.fillStyle = col; g.lineWidth = 16; g.strokeStyle = INK; g.strokeText(val, 350, 490); g.fillText(val, 350, 490);
  if (lab) { fitT(g, lab, 52, 360); g.fillStyle = INK; g.fillText(lab, 350, 650); } };
/** glowing x-ray spine (seen through a back) */
export const fxSpineX = (p, a = 1, t = 0) => { const g = p.g; g.globalAlpha = a; for (let i = 0; i < 17; i++) { const y = 80 + i * 50, w = 54 + i * 3.2, x = 300 + Math.sin(i * 0.32 + 0.6) * 18; const pu = 0.6 + 0.4 * Math.sin(t * 5 - i * 0.5);
    p.poly(rrect(x - w, y, x + w, y + 30, 12), `rgba(140,230,255,${0.55 + 0.35 * pu})`, 0); p.poly(rrect(x - w * 0.8, y + 32, x + w * 0.8, y + 46, 7), `rgba(255,170,120,${0.5 + 0.4 * pu})`, 0); } g.globalAlpha = 1; };
/** calendar-free month counter */
export const fxMonths = (p, n = 6) => { const g = p.g; p.poly(rrect(70, 300, 530, 720, 40), "#1e2230", 14); g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 0; i < 6; i++) { const x = 130 + (i % 3) * 170, y = 380 + Math.floor(i / 3) * 120; p.poly(rrect(x - 60, y - 45, x + 60, y + 45, 14), i < n ? "#ffd84a" : "#3a4058", 6); }
  fitT(g, n + " MONTHS", 70, 420); g.fillStyle = "#ffffff"; g.fillText(n + " MONTHS", 300, 655); };

/** blanket drawn over a lying sleeper's body (card space, before roll: x 140 = mattress side, x 460 = top of the mound) */
export const fxBlanket = (p, a = 1) => { if (a <= 0.01) return; const g = p.g; g.globalAlpha = a;
  const pts = [[170, 455], [170, 992], [400, 992], [440, 960], [452, 880], [440, 760], [462, 640], [470, 520], [455, 455]]; p.poly(pts, "#3a4aa8", 10);
  g.save(); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip();
  g.fillStyle = "rgba(20,25,80,0.35)"; g.fillRect(170, 455, 60, 540);
  g.fillStyle = "#ffd84a"; for (let y = 560; y < 990; y += 64) for (let x = 180 + ((y / 64) % 2) * 32; x < 450; x += 64) { g.beginPath(); for (let k = 0; k < 10; k++) { const an = k / 10 * 6.283 - 1.57, rr = k % 2 ? 5 : 13; g.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } g.fill(); }
  g.restore(); p.poly([[166, 455], [468, 455], [472, 498], [166, 498]], "#5d74c8", 7); g.globalAlpha = 1; };

// =====================================================================================
// Germany ("University for (almost) free") — cast + effects
// =====================================================================================
Object.assign(OUTFITS, {
  deLena: { tunic: "#d8583e", skin: "#f3d6bb", hair: "#b8742e", long: true, muffler: "#2f5a9c" },
  deJonas: { tunic: "#2f6a5a", skin: "#efcfb2", hair: "#3b2a20", glasses: true, beanie: "#d8a040" },
  deMia: { tunic: "#6a4aa8", skin: "#f5d8c0", hair: "#e0b860", long: true },
  deTom: { tunic: "#3a4a6a", coat: "#5a6a8a", skin: "#ecc8a6", hair: "#6a4a2a" },
  deProt1: { tunic: "#4a5a3a", coat: "#5a6a46", skin: "#f0cfb2", hair: "#2b211c", beanie: "#c8302a" },
  deProt2: { tunic: "#8a3a3a", skin: "#f3d6bb", hair: "#c8843a", long: true, muffler: "#e8c040" },
  deProt3: { tunic: "#2c3e5c", coat: "#3a4e70", skin: "#d9a87e", hair: "#1e1714", hood: "#3a4e70" },
  deProt4: { tunic: "#e8a03a", skin: "#f5c9a0", hair: "#7a4a2a", long: true },
  deProt5: { tunic: "#3a3a40", coat: "#4a4a52", skin: "#efcfb2", hair: "#9a6a3a", glasses: true },
  dePriya: { tunic: "#e86ab8", skin: "#a8724a", hair: "#1a1412", long: true },
  deKwame: { tunic: "#2f8a5a", skin: "#5a3824", hair: "#1a1210" },
  deMei: { tunic: "#3a8ac8", skin: "#f0d2a8", hair: "#1a1412", long: true },
  deMateo: { tunic: "#e2a020", skin: "#c99067", hair: "#2b211c", beanie: "#2f5a9c" },
  deDoc: { tunic: "#f4f6f8", skin: "#efcfb2", hair: "#5a4a40", labPocket: true, steth: true, glasses: true },
  deWorker: { tunic: "#e86a2a", skin: "#e8bf9a", hair: "#3b2a20", hardhat: "#f2c230", hiviz: true },
  deTeach: { tunic: "#5a7a3a", skin: "#f3d6bb", hair: "#8a8a8a", long: true, glasses: true },
  deEng: { tunic: "#3a6ab8", skin: "#c99067", hair: "#1e1714", hardhat: "#f4f4f0" },
  deClerk: { tunic: "#dfe8f0", skin: "#ecd0b6", hair: "#4a3426", tie: "#3f5a86", glasses: true },
});
const DE_RED = "#e2363b", DE_GRN = "#2fae4a", DE_GOLD = "#ffd84a";
const deTxt = (g, t, x, y, size, col, font = "Anton", maxW = 9999) => { let s = size; g.font = `${s}px "${font}"`; while (g.measureText(t).width > maxW && s > 10) { s -= 2; g.font = `${s}px "${font}"`; } g.fillStyle = col; g.fillText(t, x, y); };
/** balance scale: degree (left) vs phone bill (right); k = tilt 0..1 (phone side sinks) */
export const fxScale = (p, k = 1) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle";
  p.poly(rrect(20, 250, 580, 800, 40), "#fdf7e8", 14); p.poly([[270, 740], [330, 740], [310, 420], [290, 420]], "#8a6a4a", 6); p.poly(rrect(200, 735, 400, 770, 10), "#6a4a32", 6);
  const a = 0.3 * k, cxp = 300, cyp = 420, L = 185, ex = (s) => [cxp + s * L * Math.cos(a), cyp + s * L * Math.sin(a)];
  const [lx, ly] = ex(-1), [rx, ry] = ex(1); p.stroke([[lx, ly], [rx, ry]], 14, "#6a4a32"); p.ell(cxp, cyp, 16, 16, DE_GOLD, 5);
  const pan = (x, y, lab, icon) => { p.stroke([[x, y], [x - 70, y + 120]], 4, "#6a4a32"); p.stroke([[x, y], [x + 70, y + 120]], 4, "#6a4a32"); p.poly([[x - 95, y + 120], [x + 95, y + 120], [x + 70, y + 150], [x - 70, y + 150]], "#c8a060", 6); icon(x, y + 92); deTxt(g, lab, x, y + 190, 40, INK, "Anton", 170); };
  pan(lx, ly, "TUITION", (x, y) => { p.poly([[x - 60, y - 6], [x, y - 34], [x + 60, y - 6], [x, y + 20]], "#1e2230", 4); deTxt(g, "€0", x, y - 70, 64, DE_GRN); });
  pan(rx, ry, "PHONE BILL", (x, y) => { p.poly(rrect(x - 26, y - 50, x + 26, y + 26, 8), "#1e2230", 4); p.poly(rrect(x - 19, y - 42, x + 19, y + 16, 4), "#7ee0ff", 0); deTxt(g, "€€", x, y - 84, 60, DE_RED); });
  deTxt(g, "WHICH COSTS MORE?", 300, 300, 52, INK, "Anton", 520); };
/** semester-fee receipt unrolling; k 0..1 */
export const fxReceipt = (p, k = 1) => { const g = p.g, h = 140 + 520 * Math.min(1, k * 1.2), y0 = 230; g.textBaseline = "middle";
  const pts = [[110, y0], [490, y0], [490, y0 + h]]; for (let x = 490; x > 110; x -= 25) pts.push([x - 12.5, y0 + h + 14], [x - 25, y0 + h]); p.poly(pts, "#fbfaf4", 8);
  g.textAlign = "center"; deTxt(g, "SEMESTERBEITRAG", 300, y0 + 50, 46, INK, "Anton", 340); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(140, y0 + 84, 320, 3);
  const rows = [["TUITION", "€0", DE_GRN], ["ADMIN + SERVICES", "✓", INK], ["BUS + TRAIN TICKET", "✓", DE_GRN]]; rows.forEach(([a, b, c], i) => { const y = y0 + 130 + i * 80; if (y > y0 + h - 30) return; g.textAlign = "left"; deTxt(g, a, 140, y, 36, INK, "Anton", 250); g.textAlign = "right"; deTxt(g, b, 460, y, 44, c); });
  if (h > 560) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(140, y0 + 380, 320, 4); g.textAlign = "center"; deTxt(g, "TOTAL: A FEW HUNDRED €", 300, y0 + 440, 42, INK, "Anton", 330); deTxt(g, "PER SEMESTER", 300, y0 + 495, 34, "#6a6a70"); } };
/** student ID flipping into a transit ticket; k 0..1 */
export const fxTicket = (p, k = 0) => { const g = p.g, s = Math.cos(Math.min(1, k) * Math.PI), sc = Math.max(0.04, Math.abs(s)), back = s < 0; g.save(); g.translate(300, 520); g.rotate(-0.06); g.scale(sc, 1); g.textAlign = "center"; g.textBaseline = "middle";
  if (!back) { p.poly(rrect(-250, -160, 250, 160, 26), "#f6f8fb", 12); p.poly(rrect(-250, -160, 250, -80, 26), "#2f5a9c", 0); deTxt(g, "STUDIERENDENAUSWEIS", 0, -120, 38, "#ffffff", "Anton", 440); p.poly(rrect(-220, -50, -90, 120, 10), "#c8d8ec", 4); p.ell(-155, 10, 34, 38, "#f3d6bb", 4); p.ell(-155, 100, 54, 30, "#d8583e", 4);
    g.textAlign = "left"; deTxt(g, "STUDENT", -60, -20, 40, INK); deTxt(g, "WS 2026/27", -60, 40, 34, "#6a6a70"); g.fillStyle = "#e2a020"; g.fillRect(-60, 90, 260, 14); }
  else { p.poly(rrect(-250, -160, 250, 160, 26), "#ffd84a", 12); deTxt(g, "SEMESTERTICKET", 0, -110, 52, INK, "Anton", 440); p.poly(rrect(-190, -50, 120, 40, 16), "#e2363b", 6); for (const x of [-150, -50, 50]) p.poly(rrect(x - 30, -38, x + 30, 0, 6), "#bfe8ff", 3); p.ell(-130, 46, 18, 18, INK, 0); p.ell(70, 46, 18, 18, INK, 0);
    p.ell(185, 0, 48, 48, DE_GRN, 6); g.strokeStyle = "#fff"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(160, 0); g.lineTo(180, 22); g.lineTo(212, -22); g.stroke(); deTxt(g, "BUS + TRAM + TRAIN", 0, 110, 40, INK, "Anton", 440); }
  g.restore(); };
/** "1 YEAR" calendar; k: pages flip */
export const fxYear = (p, k = 1, gone = 0) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; const m = ["OCT", "JAN", "APR", "JUL", "OCT"][Math.min(4, Math.floor(k * 4.99))];
  p.poly(rrect(130, 280, 470, 740, 30), "#ffffff", 14); p.poly(rrect(130, 280, 470, 400, 30), DE_RED, 0); g.fillStyle = DE_RED; g.fillRect(130, 370, 340, 30); p.stroke([[130, 400], [470, 400]], 8);
  for (const x of [200, 400]) p.poly(rrect(x - 12, 250, x + 12, 310, 8), "#5a5a62", 4); deTxt(g, m, 300, 340, 70, "#ffffff"); deTxt(g, "1", 300, 540, 220, INK); deTxt(g, "YEAR", 300, 680, 64, INK);
  if (gone > 0) { g.save(); g.globalAlpha = Math.min(1, gone); g.translate(300, 520); g.rotate(-0.25); p.poly(rrect(-230, -70, 230, 70, 18), "rgba(255,255,255,.0)", 0); g.strokeStyle = DE_GRN; g.lineWidth = 14; g.strokeRect(-230, -70, 460, 140); deTxt(g, "SCRAPPED", 0, 6, 100, DE_GRN, "Anton", 420); g.restore(); } };
/** world arrivals: arcs converge on Germany; k 0..1 */
export const fxArrivals = (p, k = 1) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; p.poly(rrect(30, 260, 570, 780, 40), "#16304a", 12);
  const blob = (pts, col) => p.poly(pts, col, 0); blob([[90, 380], [210, 350], [250, 420], [200, 500], [150, 470], [100, 430]], "#4f8a4a"); blob([[170, 520], [220, 510], [240, 600], [200, 700], [170, 640]], "#4f8a4a");
  blob([[290, 360], [360, 340], [420, 370], [520, 360], [540, 450], [470, 500], [400, 470], [330, 450], [300, 410]], "#5f9a50"); blob([[300, 470], [370, 480], [380, 590], [340, 660], [310, 580]], "#4f8a4a"); blob([[470, 600], [530, 610], [520, 660], [470, 650]], "#4f8a4a");
  const D = [318, 392]; const src = [[140, 420], [200, 600], [480, 430], [340, 600], [500, 630], [430, 520]];
  src.forEach(([x, y], i) => { const u = Math.max(0, Math.min(1, k * 1.6 - i * 0.12)); if (u <= 0) return; const mx = (x + D[0]) / 2, my = Math.min(y, D[1]) - 90; g.strokeStyle = DE_GOLD; g.lineWidth = 5; g.setLineDash([12, 10]); g.beginPath(); for (let s = 0; s <= u; s += 0.04) { const a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s; const px = a * x + b * mx + c * D[0], py = a * y + b * my + c * D[1]; s ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.setLineDash([]); p.ell(x, y, 9, 9, "#ffffff", 0); });
  p.ell(D[0], D[1], 16 + 4 * Math.sin(k * 20), 16 + 4 * Math.sin(k * 20), DE_RED, 5); deTxt(g, "TO GERMANY", 300, 720, 54, "#ffffff"); deTxt(g, "FROM EVERYWHERE", 300, 310, 44, DE_GOLD); };
/** cost list: university €0 ✓ then rent/groceries/German ✗ ; n rows shown */
export const fxNotFree = (p, n = 4) => { const g = p.g; g.textBaseline = "middle"; p.poly(rrect(40, 230, 560, 800, 40), "#fdf7e8", 14); g.textAlign = "center"; deTxt(g, "IS IT FREE?", 300, 300, 64, INK);
  const rows = [["UNIVERSITY", true], ["RENT", false], ["GROCERIES", false], ["LEARNING GERMAN", false]];
  rows.forEach(([t, ok], i) => { if (i >= n) return; const y = 410 + i * 100; g.textAlign = "left"; deTxt(g, t, 90, y, 52, INK, "Anton", 330); p.ell(480, y, 36, 36, ok ? DE_GRN : DE_RED, 5); g.strokeStyle = "#fff"; g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); if (ok) { g.moveTo(462, y); g.lineTo(476, y + 15); g.lineTo(500, y - 16); } else { g.moveTo(466, y - 14); g.lineTo(494, y + 14); g.moveTo(494, y - 14); g.lineTo(466, y + 14); } g.stroke(); }); };
/** graduation cap tossed in the air (face-cam card); s = spin phase */
export const fxCap = (p, s = 0) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(s * 6.283); g.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(s * 9))); p.poly([[-200, 0], [0, -110], [200, 0], [0, 110]], "#1e2230", 12); g.restore(); g.save(); g.translate(300, 500); g.rotate(s * 6.283); p.stroke([[0, 0], [120, 60], [120, 160]], 10, "#ffd84a"); p.ell(120, 170, 18, 26, "#ffd84a", 4); g.restore(); };

// =====================================================================================
// Narayanganj — cast + effects
// =====================================================================================
Object.assign(OUTFITS, {
  arG1: { tunic: "#5a9ae0", tie: "#1e1e22", pants: "#1e1e22", shoes: "#1a1a1e", skin: "#b07a52", hair: "#1a1412", long: true },
  arG2: { tunic: "#5a9ae0", tie: "#1e1e22", pants: "#1e1e22", shoes: "#1a1a1e", skin: "#9a6a44", hair: "#1a1412", long: true },
  arB1: { tunic: "#5a9ae0", tie: "#1e1e22", pants: "#1e1e22", shoes: "#1a1a1e", skin: "#a8724a", hair: "#1a1412" },
  arB2: { tunic: "#5a9ae0", tie: "#1e1e22", pants: "#1e1e22", shoes: "#1a1a1e", skin: "#8a5a3a", hair: "#1a1412", glasses: true },
  bnFarmer: { tunic: "#e8e0c8", pants: "#3a6a8a", skin: "#8a5a3a", hair: "#1a1412", headwrap: "#f4f0e4", moustache: "#1a1412" },
  bnFarmer2: { tunic: "#c8a060", pants: "#5a3a6a", skin: "#7a4a2a", hair: "#1a1412" },
  bnWoman: { tunic: "#2a8a60", dress: "#2a8a60", skin: "#9a6a44", hair: "#1a1412", long: true, scarf: "#e86a9a", scarfDot: "#f2f2ee" },
  bnBoat: { tunic: "#f4f0e4", pants: "#2a4a7a", skin: "#7a4a2a", hair: "#1a1412", headwrap: "#e2363b" },
  bnMerch: { tunic: "#e8c070", pants: "#f4f0e4", skin: "#a8724a", hair: "#1a1412", headwrap: "#f4f0e4", beard: "#1a1412" },
  bnSage: { tunic: "#e8902a", pants: "#e8902a", skin: "#a8724a", hair: "#e8e4dc", beard: "#e8e4dc" },
  bnMill: { tunic: "#8a8a7a", pants: "#4a4a48", skin: "#8a5a3a", hair: "#1a1412", moustache: "#1a1412" },
  bnMill2: { tunic: "#b8a070", pants: "#3a3a40", skin: "#a8724a", hair: "#1a1412", cap: "#4a4a48" },
  bnMill3: { tunic: "#5a6a8a", pants: "#2a2a30", skin: "#9a6a44", hair: "#1a1412" },
  bnEpz1: { tunic: "#e86a9a", dress: "#e86a9a", skin: "#a8724a", hair: "#1a1412", long: true, scarf: "#4a8ad8", scarfDot: "#ffffff" },
  bnEpz2: { tunic: "#3aa0c8", pants: "#2a2a30", skin: "#9a6a44", hair: "#1a1412", hiviz: true },
  bnEpz3: { tunic: "#f2c230", dress: "#f2c230", skin: "#b07a52", hair: "#1a1412", long: true, scarf: "#2a8a60", scarfDot: "#f2f2ee" },
  bnCity: { tunic: "#e8dcc0", pants: "#3a3a40", skin: "#9a6a44", hair: "#1a1412", moustache: "#1a1412" },
  bnCity2: { tunic: "#d84a3a", dress: "#d84a3a", skin: "#a8724a", hair: "#1a1412", long: true },
});
const NJ_GOLD = "#e8b84a", NJ_RED = "#e2363b", NJ_GRN = "#2fae4a";
const njTxt = (g, t, x, y, size, col, font = "Anton", maxW = 9999) => { let s = size; g.font = `${s}px "${font}"`; while (g.measureText(t).width > maxW && s > 10) { s -= 2; g.font = `${s}px "${font}"`; } g.fillStyle = col; g.fillText(t, x, y); };
/** mill size race: Dundee vs Kolkata vs Narayanganj; k grows */
export const fxMillRace = (p, k = 1) => { const g = p.g; g.textBaseline = "middle"; p.poly(rrect(20, 240, 580, 780, 40), "#1e2230", 12); g.textAlign = "center"; njTxt(g, "BIGGEST JUTE MILL", 300, 300, 50, NJ_GOLD, "Anton", 500);
  const rows = [["DUNDEE", 0.55, "#7aa0d8"], ["KOLKATA", 0.7, "#e8903a"], ["NARAYANGANJ", 1.0, "#2fae4a"]];
  rows.forEach(([t, v, c], i) => { const y = 400 + i * 120, w = 470 * v * Math.min(1, k * (1 + i * 0.25)); g.textAlign = "left"; njTxt(g, t, 60, y - 34, 34, "#ffffff", "Anton", 300); p.poly(rrect(60, y - 10, 60 + Math.max(24, w), y + 40, 12), c, 4); if (i === 2 && k > 0.85) { g.textAlign = "right"; njTxt(g, "#1", 60 + w - 16, y + 15, 40, "#ffffff"); } }); };
/** cargo of the world: rice / sugar / coffee sacks; n shown 0..3 */
export const fxSacks = (p, n = 3) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; p.poly(rrect(20, 330, 580, 720, 36), "#fdf7e8", 12); const items = [["RICE", "#f4f0e4"], ["SUGAR", "#ffffff"], ["COFFEE", "#6a4a32"]];
  items.forEach(([t, c], i) => { if (i >= n) return; const x = 120 + i * 180, y = 520; p.poly([[x - 70, y - 40], [x + 70, y - 40], [x + 82, y + 110], [x - 82, y + 110]], "#c8a060", 8); p.poly([[x - 70, y - 40], [x - 50, y - 90], [x + 50, y - 90], [x + 70, y - 40]], "#b08a50", 6);
    for (let k = 0; k < 9; k++) p.ell(x - 40 + (k % 3) * 40, y - 70 + Math.floor(k / 3) * -10, 12, 8, c, 2); g.save(); g.translate(x, y + 40); njTxt(g, t, 0, 0, 40, INK, "Anton", 140); g.restore(); }); };
/** falling orders chart; k 0..1 */
export const fxChartDown = (p, k = 1) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; p.poly(rrect(40, 260, 560, 760, 36), "#fdf7e8", 12); njTxt(g, "JUTE ORDERS", 300, 320, 50, INK);
  p.stroke([[90, 700], [520, 700]], 6); p.stroke([[90, 700], [90, 380]], 6); const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; if (u > k) break; const v = 0.85 - 0.75 * u * u + 0.06 * Math.sin(u * 17); pts.push([100 + u * 410, 700 - v * 300]); }
  if (pts.length > 1) { p.stroke(pts, 14, NJ_RED); const [x, y] = pts[pts.length - 1]; p.poly([[x - 26, y - 6], [x + 26, y - 6], [x, y + 30]], NJ_RED, 4); } };
/** EPZ products: jacket, gown, shoe, phone */
export const fxProducts = (p, n = 4) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; p.poly(rrect(30, 250, 570, 770, 40), "#fdf7e8", 12); njTxt(g, "MADE HERE", 300, 310, 54, INK);
  const draw = [(x, y) => { p.poly([[x - 60, y - 70], [x - 20, y - 80], [x, y - 60], [x + 20, y - 80], [x + 60, y - 70], [x + 85, y + 30], [x + 55, y + 30], [x + 50, y + 80], [x - 50, y + 80], [x - 55, y + 30], [x - 85, y + 30]], "#2f5a9c", 6); p.stroke([[x, y - 60], [x, y + 80]], 4, "#f4f0e4"); },
    (x, y) => { p.poly([[x - 25, y - 80], [x + 25, y - 80], [x + 35, y - 20], [x + 85, y + 85], [x - 85, y + 85], [x - 35, y - 20]], "#ffffff", 6); p.stroke([[x - 35, y - 20], [x + 35, y - 20]], 5, "#e8b84a"); },
    (x, y) => { p.poly([[x - 80, y + 10], [x - 20, y - 30], [x + 10, y + 10], [x + 80, y + 30], [x + 80, y + 60], [x - 80, y + 60]], "#e2363b", 6); p.stroke([[x - 80, y + 50], [x + 80, y + 50]], 6, "#ffffff"); },
    (x, y) => { p.poly(rrect(x - 40, y - 80, x + 40, y + 80, 12), "#1e2230", 6); p.poly(rrect(x - 32, y - 68, x + 32, y + 62, 6), "#7ee0ff", 0); }];
  const labs = ["JACKETS", "GOWNS", "SHOES", "ELECTRONICS"]; for (let i = 0; i < Math.min(4, n); i++) { const x = 170 + (i % 2) * 260, y = 440 + Math.floor(i / 2) * 205; draw[i](x, y - 20); njTxt(g, labs[i], x, y + 85, 34, INK, "Anton", 230); } };
/** shopping bag with a tag */
export const fxBag = (p, k = 1) => { const g = p.g; g.save(); g.translate(300, 540); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.textAlign = "center"; g.textBaseline = "middle";
  p.stroke([[-80, -180], [-70, -280], [70, -280], [80, -180]], 12, "#1e2230"); p.poly([[-180, -180], [180, -180], [210, 260], [-210, 260]], "#e8b84a", 12); p.poly([[-150, -230], [-40, -260], [0, -200], [40, -260], [150, -230], [120, -170], [-120, -170]], "#2f5a9c", 8);
  p.poly(rrect(60, 40, 220, 170, 16), "#ffffff", 6); njTxt(g, "MADE IN", 140, 80, 30, INK); njTxt(g, "BANGLADESH", 140, 130, 28, "#006a4e", "Anton", 150); g.restore(); };

// =====================================================================================
// Sky — cast + effects
// =====================================================================================
Object.assign(OUTFITS, {
  skyKid: { tunic: "#f2c230", pants: "#2f5a9c", shoes: "#e2363b", skin: "#c99067", hair: "#2b211c", long: true },
  skyPainter: { tunic: "#f4f0e4", pants: "#5a8ac8", shoes: "#3a3a40", skin: "#f0cfb2", hair: "#6a4a2a", cap: "#e2363b", moustache: "#6a4a2a" },
  skyAstro: { tunic: "#eef1f5", skin: "#c99067", hair: "#2b211c", long: true, astro: "#e86a2a" },
  vA: { tunic: "#f2ede4", pants: "#e86a2a", shoes: "#3a3a40", skin: "#c99067", hair: "#2b211c", astro: "#e86a2a", dome: true },
  vB: { tunic: "#eef1f5", pants: "#2f5fd8", shoes: "#3a3a40", skin: "#f3d6bb", hair: "#7a4a2a", astro: "#2f5fd8", dome: true },
  vC: { tunic: "#f2ede4", pants: "#2fae4a", shoes: "#3a3a40", skin: "#e0b48e", hair: "#2a1e18", long: true, astro: "#2fae4a", dome: true },
  vKid: { tunic: "#f2c230", pants: "#2f5a9c", shoes: "#e2363b", skin: "#c99067", hair: "#2b211c" },
  vDad: { tunic: "#3f7aa8", pants: "#3a3a44", shoes: "#2a2a30", skin: "#c99067", hair: "#2b211c", beard: "#2b211c", glasses: "#2a2a30" },
  irMan: { tunic: "#2f3e52", pants: "#2a2a30", skin: "#d8a880", hair: "#2a1e18", beard: "#2a1e18" },
  irMan2: { tunic: "#e8e2d4", pants: "#4a4a52", skin: "#d0a07a", hair: "#3a2a20", moustache: "#3a2a20", glasses: "#2a2a30" },
  irWoman: { tunic: "#2a2a34", dress: "#2a2a34", skin: "#e8bc96", hair: "#2a1e18", long: true, scarf: "#8a3a4a", scarfDot: "#8a3a4a" },
  irWoman2: { tunic: "#4a6a8a", dress: "#2f3a4a", skin: "#e0b48e", hair: "#2a1e18", long: true, scarf: "#d8b060", scarfDot: "#d8b060" },
  irWoman3: { tunic: "#6a4a7a", dress: "#3a2a44", skin: "#ecc4a0", hair: "#2a1e18", long: true, scarf: "#e8e2d8", scarfDot: "#e8e2d8" },
  irKid: { tunic: "#e8b040", pants: "#3a5a8a", skin: "#d8a880", hair: "#2a1e18" },
  irSeller: { tunic: "#f2ead8", vest: "#7a3a2a", pants: "#4a3a2a", skin: "#c8946a", hair: "#2a1e18", beard: "#3a2a20" },
  doctor: { tunic: "#f6f4ee", coat: "#ffffff", skin: "#e0b48e", hair: "#2a1e18", tie: "#2f5a8c", labPocket: true, steth: "#2a2a30" },
  nurse: { tunic: "#4aa8c0", pants: "#4aa8c0", skin: "#e8bc96", hair: "#2a1e18", long: true, scarf: "#2f7a9a", scarfDot: "#2f7a9a" },
  cnRich: { tunic: "#1e2230", tie: "#d8302a", pants: "#1e2230", shoes: "#141418", skin: "#f0cfa0", hair: "#141418", glasses: "#141418" },
  cnMan: { tunic: "#3a7ac8", pants: "#2a2a30", skin: "#f0cfa0", hair: "#141418" },
  cnWoman: { tunic: "#e86a8a", dress: "#f2f0ea", skin: "#f3d6bb", hair: "#141418", long: true },
  cnKid: { tunic: "#f2c230", pants: "#e2363b", skin: "#f3d6bb", hair: "#141418", cap: "#e2363b" },
  cnGuard: { tunic: "#2a3a5a", pants: "#2a3a5a", skin: "#f0cfa0", hair: "#141418", cap: "#2a3a5a", badge: "#f2c230" },
  gondolier: { tunic: "#ffffff", stripes: "#1e1e22", pants: "#1e1e22", skin: "#f0cfa0", hair: "#141418", bushhat: "#e8d090" },
  bdBoy: { tunic: "#2fae4a", pants: "#2a3a5a", skin: "#a8744c", hair: "#1a1412" },
  bdGirl: { tunic: "#e2363b", dress: "#f2c230", skin: "#a8744c", hair: "#1a1412", long: true },
  bdMan: { tunic: "#f2f0ea", pants: "#3a3a44", skin: "#9a6a44", hair: "#1a1412", moustache: "#1a1412" },
  bdWoman: { tunic: "#c8307a", dress: "#c8307a", skin: "#9a6a44", hair: "#1a1412", long: true, scarf: "#f2c230", scarfDot: "#e2363b" },
  bdGuard: { tunic: "#3a4a3a", pants: "#2a2a30", skin: "#9a6a44", hair: "#1a1412", cap: "#2a3a2a", badge: "#f2c230" },
  worker: { tunic: "#3a5a8a", pants: "#3a3a44", skin: "#9a6a44", hair: "#1a1412", hardhat: "#f2c230", hiviz: "#c8f03a" },
});
const SKY_COLS = ["#8a3ad8", "#3a5ae8", "#3ab8e8", "#3ac85a", "#f2d23a", "#f2902a", "#e2363b"];
const skTxt = (g, t, x, y, size, col, font = "Anton", maxW = 9999) => { let s = size; g.font = `${s}px "${font}"`; while (g.measureText(t).width > maxW && s > 10) { s -= 2; g.font = `${s}px "${font}"`; } g.fillStyle = col; g.fillText(t, x, y); };
/** spectrum bar card. mode: scatter | sun | eye | result ; k grows bars */
export const fxSpectrum = (p, mode = "scatter", k = 1) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; p.poly(rrect(20, 250, 580, 780, 40), "#141a33", 12);
  const T = { scatter: ["SCATTERING", [1.0, 0.78, 0.55, 0.38, 0.27, 0.2, 0.14]], sun: ["SUNLIGHT SENT", [0.45, 0.78, 0.95, 1.0, 0.98, 0.92, 0.85]], eye: ["YOUR EYES SEE", [0.12, 0.62, 0.8, 1.0, 0.9, 0.55, 0.3]], result: ["SKY YOU SEE", [0.25, 1.0, 0.75, 0.35, 0.2, 0.12, 0.08]] }[mode];
  skTxt(g, T[0], 300, 310, 56, "#ffffff", "Anton", 500); const labs = ["V", "B", "C", "G", "Y", "O", "R"];
  T[1].forEach((v, i) => { const x = 70 + i * 70, h = 330 * v * Math.min(1, k * (1 + i * 0.12)); p.poly(rrect(x, 720 - Math.max(16, h), x + 52, 720, 10), SKY_COLS[i], 4); skTxt(g, labs[i], x + 26, 748, 30, "#ffffff"); }); };
/** sun -> eye path diagram: noon vs sunset */
export const fxPath = (p, k = 1) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; p.poly(rrect(20, 250, 580, 780, 40), "#fdf7e8", 12); skTxt(g, "MORE AIR AT SUNSET", 300, 305, 50, INK);
  p.ell(300, 900, 330, 330, "#bfe0f2", 0); g.save(); g.beginPath(); g.rect(20, 340, 560, 440); g.clip(); p.ell(300, 900, 330, 330, "#9ad0f0", 6); p.ell(300, 900, 250, 250, "#5f9a48", 8); g.restore();
  p.ell(300, 652, 12, 12, INK, 0); p.stroke([[300, 400], [300, 640]], 8, "#f2d23a"); skTxt(g, "NOON", 360, 420, 32, INK);
  const L = 300 * Math.min(1, k); p.stroke([[60, 640], [60 + L * 0.8, 646]], 8, "#f2902a"); skTxt(g, "SUNSET", 140, 610, 32, "#e2602a"); };

/** big headline number with a label, for mall stats */
export const fxStat = (p, big = "270", lab = "FOOTBALL PITCHES", col = "#ffd84a", k = 1, icon = "") => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; const s = 0.6 + 0.4 * Math.min(1, k);
  g.save(); g.translate(300, 520); g.scale(s, s); g.lineJoin = "round"; let fs = 230; g.font = fs + "px Anton"; while (g.measureText(big).width > 540 && fs > 60) { fs -= 8; g.font = fs + "px Anton"; } g.font = fs + "px Anton"; g.lineWidth = 34; g.strokeStyle = INK; g.strokeText(big, 0, 0); g.fillStyle = col; g.fillText(big, 0, 0);
  let ls = 64; g.font = ls + "px Anton"; while (g.measureText(lab).width > 560 && ls > 24) { ls -= 4; g.font = ls + "px Anton"; } g.lineWidth = 16; g.strokeText(lab, 0, 170); g.fillStyle = "#ffffff"; g.fillText(lab, 0, 170); g.restore(); };
/** bangladesh flag card (green field, red disc set toward the hoist) */
export const fxFlagBD = (p, k = 1, wave = 0) => { const g = p.g; const W = 440, H = 264, x0 = 80, y0 = 300; g.save(); g.beginPath(); for (let i = 0; i <= 40; i++) { const x = x0 + W * i / 40, y = y0 + Math.sin(i * 0.35 + wave) * 10 * k; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  for (let i = 40; i >= 0; i--) { const x = x0 + W * i / 40, y = y0 + H + Math.sin(i * 0.35 + wave) * 10 * k; g.lineTo(x, y); } g.closePath(); g.fillStyle = "#006a4e"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.clip();
  g.fillStyle = "#f42a41"; g.beginPath(); g.arc(x0 + W * 0.45, y0 + H / 2 + Math.sin(18 * 0.35 + wave) * 10 * k, H * 0.4, 0, 7); g.fill(); g.restore(); };

// =====================================================================================
// Socotra — cast, props, animals
// =====================================================================================
Object.assign(OUTFITS, {
  sA: { tunic: "#c8a86a", vest: "#5f5038", pants: "#4a3e2c", shoes: "#3a2a20", skin: "#e0b48e", hair: "#2a1e18", bushhat: "#d8c08a" },
  sB: { tunic: "#2f8a6a", pants: "#2f3a4a", shoes: "#2a2a30", skin: "#f3d6bb", hair: "#7a4a2a", long: true, cap: "#e86a2a", glasses: "#2a2a30" },
  sC: { tunic: "#f2ede4", vest: "#2f5a8a", dress: "#8a3a2a", shoes: "#5a3b2a", skin: "#9a6a44", hair: "#1a1412", beard: "#1a1412", cap: "#ece6d8" },
  sK: { tunic: "#e2363b", pants: "#2f5a9c", shoes: "#3a3a40", skin: "#a8744c", hair: "#1a1412" },
});
/** hand-held props for the Socotra cast: opts.prop = knife | glass | clip | jar */
export const scoExtras = (p, O, opts, G) => {
  const pr = opts.prop; if (!pr) return; const { cx, H, HH, chin, tcx, T, u } = G; const g = p.g;
  const hand = [tcx + (T.a * 1.1 + 56 * u), chin + 0.12 * HH - 0.42 * HH], carry = [cx + 0.7 * H.a, chin - 0.05 * HH];
  if (pr === "knife") { const [hx, hy] = hand; p.poly(rrect(hx - 7 * u, hy - 4 * u, hx + 7 * u, hy + 26 * u, 3 * u), "#5a3418", 1.8 * u); p.poly([[hx - 7 * u, hy - 4 * u], [hx + 7 * u, hy - 4 * u], [hx + 4 * u, hy - 46 * u], [hx - 2 * u, hy - 58 * u], [hx - 7 * u, hy - 40 * u]], "#dfe6ee", 1.8 * u); p.stroke([[hx + 1 * u, hy - 8 * u], [hx, hy - 44 * u]], 1.6 * u, "#ffffff"); }
  if (pr === "glass") { const [hx, hy] = carry; p.stroke([[hx, hy + 8 * u], [hx - 4 * u, hy + 40 * u]], 7 * u, "#5a3418"); p.ell(hx + 2 * u, hy - 16 * u, 26 * u, 26 * u, "#3a3a40", 2 * u); p.ell(hx + 2 * u, hy - 16 * u, 20 * u, 20 * u, "rgba(190,230,255,.75)", 1.2 * u); p.ell(hx - 6 * u, hy - 24 * u, 6 * u, 4 * u, "rgba(255,255,255,.9)", 0); }
  if (pr === "clip") { const [hx, hy] = carry; p.poly(rrect(hx - 26 * u, hy - 30 * u, hx + 26 * u, hy + 34 * u, 3 * u), "#a8783a", 1.8 * u); p.poly(rrect(hx - 21 * u, hy - 22 * u, hx + 21 * u, hy + 29 * u, 2 * u), "#fbf7ec", 0); for (let i = 0; i < 5; i++) p.stroke([[hx - 15 * u, hy - 12 * u + i * 9 * u], [hx + 15 * u - (i % 2) * 8 * u, hy - 12 * u + i * 9 * u]], 2 * u, "#5a6a8a"); p.poly(rrect(hx - 10 * u, hy - 34 * u, hx + 10 * u, hy - 24 * u, 2 * u), "#9aa1a8", 1.4 * u); }
  if (pr === "jar") { const [hx, hy] = carry; p.poly(rrect(hx - 16 * u, hy - 22 * u, hx + 16 * u, hy + 22 * u, 6 * u), "rgba(200,230,240,.85)", 1.8 * u); p.poly(rrect(hx - 13 * u, hy - 2 * u, hx + 13 * u, hy + 19 * u, 5 * u), "#8a0e14", 0); p.poly(rrect(hx - 18 * u, hy - 28 * u, hx + 18 * u, hy - 20 * u, 2 * u), "#5a3418", 1.4 * u); }
};
/** side-view cartoon goat, facing +x (use flip for -x). o: { col, patch, horn, step, eat (0..1 head down), chew, blink, expr } */
export const fxGoat = (p, o = {}) => { const g = p.g; const col = o.col || "#f2ede4", patch = o.patch || "#5a3b2a", hornC = o.horn || "#8a7a5a", st = o.step || 0, eat = o.eat || 0, chew = o.chew || 0;
  const sole = 975, by = 770 + 6 * Math.sin(st * Math.PI * 4) * (st ? 1 : 0), bx = 290;
  // legs (far pair darker, behind body)
  const leg = (x, ph, far) => { const sw = st ? Math.sin((st + ph) * Math.PI * 2) * 26 : 0, lift = st ? Math.max(0, Math.cos((st + ph) * Math.PI * 2)) * 18 : 0; const c = far ? mix(col, INK, 0.28) : col;
    p.line([[x, by + 30], [x + sw * 0.4, by + 120], [x + sw, sole - 14 - lift]], c, 22); p.poly(rrect(x + sw - 13, sole - 24 - lift, x + sw + 13, sole - lift, 4), "#2a2220", 6); };
  leg(bx - 95, 0.5, true); leg(bx + 85, 0, true);
  // tail
  p.poly([[bx - 140, by - 40], [bx - 178, by - 96], [bx - 150, by - 92], [bx - 128, by - 52]], col, 9);
  // body
  p.ell(bx, by, 160, 82, col, 11); p.clip(ellPts(bx, by, 160, 82, 0, 360, 0), () => { p.ell(bx - 50, by - 20, 70, 50, patch, 0); p.ell(bx + 60, by + 58, 140, 40, mix(col, INK, 0.12), 0); });
  leg(bx - 70, 0, false); leg(bx + 110, 0.5, false);
  // neck + head (head tips down to graze with eat)
  const hx = bx + 175 + 25 * eat, hy = (by - 120) + (sole - 70 - (by - 120)) * eat;
  p.poly([[bx + 95, by - 50], [bx + 150, by - 70], [hx - 10, hy + 10], [hx + 10, hy + 60], [bx + 150, by + 30]], col, 11);
  g.save(); p.rot = [eat * 0.9, hx, hy]; 
  // horns + ear
  p.poly([[hx - 30, hy - 40], [hx - 60, hy - 110], [hx - 100, hy - 120], [hx - 72, hy - 96], [hx - 46, hy - 34]], hornC, 7);
  p.poly([[hx - 40, hy - 10], [hx - 110, hy - 2], [hx - 96, hy + 22], [hx - 42, hy + 14]], mix(col, INK, 0.15), 8);
  // head
  p.poly([[hx - 50, hy - 40], [hx + 20, hy - 46], [hx + 92, hy + 8 + chew * 6], [hx + 86, hy + 40 + chew * 10], [hx + 30, hy + 48], [hx - 40, hy + 34]], col, 10);
  p.poly([[hx + 30, hy + 46], [hx + 46, hy + 104], [hx + 62, hy + 50]], patch, 6); // beard
  p.ell(hx + 84, hy + 16, 9, 7, "#2a2220", 0); // nostril
  const ey = hy - 14; p.ell(hx + 6, ey, 20, 16, "#fff8e0", 5); if ((o.blink || 0) < 0.5) { p.ell(hx + 10, ey + 1, 10, 10, INK, 0); p.poly([[hx - 4, ey - 4], [hx + 24, ey - 4], [hx + 24, ey + 4], [hx - 4, ey + 4]], INK, 0); } else p.stroke([[hx - 12, ey], [hx + 24, ey]], 6);
  if (o.expr === "happy") p.stroke([[hx + 44, hy + 32], [hx + 64, hy + 38], [hx + 80, hy + 30]], 6);
  if (o.leaf) { p.poly([[hx + 84, hy + 34], [hx + 150, hy + 10], [hx + 170, hy + 40], [hx + 120, hy + 60]], "#4a8a3a", 6); p.stroke([[hx + 88, hy + 36], [hx + 160, hy + 28]], 4, "#2f5a2a"); }
  p.rot = null; g.restore(); };
/** Socotra chameleon on a rock, facing +x. o: { col, col2, k (glow ring 0..1 for 'only here'), gold } */
export const fxLizard = (p, o = {}) => { const col = o.col || "#5fb04a", col2 = o.col2 || "#e8902a", y = 900;
  if (o.k) { const k = Math.min(1, o.k); p.ell(300, y + 56, 250 * k, 34 * k, "rgba(255,216,74,.55)", 0); }
  p.line([[150, y + 20], [110, y + 30], [90, y - 10], [120, y - 30], [140, y - 5]], col, 18);
  for (const [x, ph] of [[210, 0], [380, 1]]) p.line([[x, y + 10], [x + 18 - ph * 30, y + 60], [x + 30 - ph * 30, y + 72]], mix(col, INK, 0.2), 14);
  p.poly([[150, y + 20], [200, y - 50], [300, y - 75], [400, y - 50], [440, y - 10], [400, y + 30], [200, y + 34]], col, 9);
  for (let i = 0; i < 7; i++) p.poly([[200 + i * 30, y - 44 - (i > 1 && i < 6 ? 14 : 4)], [212 + i * 30, y - 64 - (i > 1 && i < 6 ? 14 : 4)], [224 + i * 30, y - 44 - (i > 1 && i < 6 ? 14 : 4)]], col2, 5);
  p.poly([[400, y - 50], [470, y - 70], [520, y - 30], [500, y + 4], [430, y + 10]], col, 9); p.band([[260, y - 4], [400, y - 4]], col2, 16, 0);
  p.ell(470, y - 38, 26, 24, mix(col, "#ffffff", 0.2), 6); p.ell(476, y - 38, 9, 9, INK, 0);
  for (const [x, ph] of [[250, 1], [420, 0]]) p.line([[x, y + 14], [x + 10, y + 56], [x + 22, y + 68]], col, 14);
  if (o.gold) { p.poly([[440, y - 150], [460, y - 110], [505, y - 106], [470, y - 78], [482, y - 34], [440, y - 58], [398, y - 34], [410, y - 78], [375, y - 106], [420, y - 110]].map(([a, b]) => [a - 140, b - 40]), "#ffd84a", 6); } };
/** one flying leaf / chewed leaf bit */
export const fxLeafBit = (p, a = 0, col = "#4a8a3a") => { p.rot = [a, 300, 500]; p.poly([[220, 500], [300, 440], [380, 500], [300, 560]], col, 10); p.stroke([[230, 500], [370, 500]], 6, mix(col, INK, 0.4)); p.rot = null; };
/** water droplet bead (mist), glossy */
export const fxDrop = (p, col = "#8ad0ff") => { p.poly([[300, 380], [350, 520], [300, 580], [250, 520]], col, 8); p.ell(285, 500, 12, 22, "#ffffff", 0); };

// =====================================================================================
// Water older than the Sun — cast + props
// =====================================================================================
Object.assign(OUTFITS, {
  wK: { tunic: "#ffc828", pants: "#2f6ad8", shoes: "#e2363b", skin: "#f0c49a", hair: "#4a2e1e" },
  wG: { tunic: "#ff6a9a", dress: "#ff6a9a", shoes: "#ffffff", skin: "#c99067", hair: "#1e1714", long: true },
  wD: { tunic: "#3a9ad8", pants: "#3a3a48", shoes: "#2a2a30", skin: "#f3d6bb", hair: "#7a4a2a", beard: "#7a4a2a" },
  wS1: { tunic: "#f6f8fa", coat: "#f2f5f8", pants: "#3a4a6a", shoes: "#2a2a30", skin: "#f3d6bb", hair: "#c84a2a", long: true, glasses: "#2a2a30" },
  wS2: { tunic: "#bfe0ff", coat: "#f2f5f8", tie: "#2fae8a", pants: "#2a2a34", shoes: "#2a2a30", skin: "#8a5a3a", hair: "#1a1412", beard: "#1a1412", glasses: "#2a2a30" },
  wA1: { tunic: "#eef1f5", skin: "#f3d6bb", hair: "#3b2a20", astro: "#2f5fd8", dome: true },
  wA2: { tunic: "#eef1f5", skin: "#c99067", hair: "#1e1714", long: true, astro: "#e86a2a", dome: true },
  wA3: { tunic: "#eef1f5", skin: "#e8b88a", hair: "#c8902a", astro: "#2fae4a", dome: true },
});
/** water cast props: opts.prop = sip (glass at the mouth) | goggles (lab goggles) | clip (clipboard) */
export const watExtras = (p, O, opts, G) => {
  const pr = opts.prop; if (!pr) return; const { cx, hc, H, HH, chin, u } = G;
  if (pr === "sip") { const hx = cx + 0.62 * H.a, hy = chin - 0.02 * HH; p.stroke([[hx + 26 * u, hy + 70 * u], [hx + 14 * u, hy + 22 * u]], 9 * u, O.skin || "#f0c49a");
    p.poly([[hx - 22 * u, hy - 46 * u], [hx + 30 * u, hy - 54 * u], [hx + 26 * u, hy + 30 * u], [hx - 14 * u, hy + 34 * u]], "rgba(200,236,255,.55)", 2.4 * u);
    p.poly([[hx - 19 * u, hy - 30 * u], [hx + 27 * u, hy - 36 * u], [hx + 24 * u, hy + 27 * u], [hx - 12 * u, hy + 30 * u]], "rgba(90,180,255,.8)", 0);
    p.stroke([[hx - 10 * u, hy - 34 * u], [hx - 6 * u, hy + 20 * u]], 5 * u, "#ffffff"); }
  if (pr === "goggles") { const y = hc - 0.05 * H.b; p.band([[cx - H.a * 0.98, y], [cx + H.a * 0.98, y]], "#2fae8a", 0.05 * HH, 1.6 * u);
    for (const s of [-1, 1]) { p.ell(cx + s * H.a * 0.4, y, H.a * 0.3, H.b * 0.2, "rgba(200,240,255,.55)", 3 * u); } }
  if (pr === "clipW") { const hx = cx + 0.7 * H.a, hy = chin + 0.1 * HH; p.poly([[hx - 26 * u, hy - 30 * u], [hx + 26 * u, hy - 30 * u], [hx + 26 * u, hy + 34 * u], [hx - 26 * u, hy + 34 * u]], "#5a8ad8", 1.8 * u);
    p.poly([[hx - 21 * u, hy - 22 * u], [hx + 21 * u, hy - 22 * u], [hx + 21 * u, hy + 29 * u], [hx - 21 * u, hy + 29 * u]], "#fbf7ec", 0); for (let i = 0; i < 4; i++) p.stroke([[hx - 15 * u, hy - 12 * u + i * 10 * u], [hx + 15 * u, hy - 12 * u + i * 10 * u]], 2.4 * u, "#7a8aa0"); }
};
/** glowing heavy-water molecule (2D badge) */
export const fxMol = (p, gold = false) => { const O = gold ? "#ffc830" : "#e2363b", Hc = gold ? "#fff0a0" : "#f4f6f8"; p.ell(300, 520, 120, 120, O, 10); p.ell(160, 410, 76, 76, Hc, 9); p.ell(440, 410, 76, 76, Hc, 9); p.ell(260, 480, 30, 22, "#ffffff", 0); };
