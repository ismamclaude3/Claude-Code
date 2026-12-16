# High-quality patch: 1.5x supersampling + stronger, wider glow. Applied by every project's build.py.
def patch(out):
    R = [
        ("const W = 1080, H = 1920;", "const SS = 1.5, W = 1620, H = 2880;"),
        ("const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });", "const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 2, type: THREE.HalfFloatType });"),
        ("inkU.px.value = 2.5;", "inkU.px.value = 2.5 * SS;"),
        ("dofU.cinf.value = D.cinf;", "dofU.cinf.value = D.cinf * SS;"),
        ("inkU.bloomS.value = L.bloom ?? 0.35; inkU.bloomW.value = L.bloomW ?? (L.bloom ?? 0.35) * 0.8; brightU.thr.value = L.bloomT ?? 0.9;",
         "inkU.bloomS.value = (L.bloom ?? 0.35) * 1.35; inkU.bloomW.value = (L.bloomW ?? (L.bloom ?? 0.35) * 0.8) * 2.0; brightU.thr.value = (L.bloomT ?? 0.9) - 0.05; brightU.knee.value = 0.45;"),
        ("inkU.rays.value = on ? (L.rays ?? 0)", "inkU.rays.value = on ? (L.rays ?? 0.4)"),
        ("blurU.src.value = rtQ[0].texture; blurU.dir.value.set(3 / (W / 4), 0); pass(blurScene, rtQ[1]); blurU.src.value = rtQ[1].texture; blurU.dir.value.set(0, 3 / (H / 4)); pass(blurScene, rtQ[0]);",
         "blurU.src.value = rtQ[0].texture; blurU.dir.value.set(3 / (W / 4), 0); pass(blurScene, rtQ[1]); blurU.src.value = rtQ[1].texture; blurU.dir.value.set(0, 3 / (H / 4)); pass(blurScene, rtQ[0]); blurU.src.value = rtQ[0].texture; blurU.dir.value.set(5.5 / (W / 4), 0); pass(blurScene, rtQ[1]); blurU.src.value = rtQ[1].texture; blurU.dir.value.set(0, 5.5 / (H / 4)); pass(blurScene, rtQ[0]);"),
    ]
    for a, b in R:
        assert out.count(a) == 1, ('HQ patch miss', a[:60], out.count(a))
        out = out.replace(a, b)
    return out
