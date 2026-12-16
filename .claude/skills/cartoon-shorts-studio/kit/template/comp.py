# clean 3D frames + crisp UI layer with soft glow -> comp/ at 1080x1920 (from 1.5x supersampled renders)
import os, glob, sys, numpy as np
from PIL import Image, ImageFilter
os.makedirs('comp', exist_ok=True)
def rng(s):
    o = set()
    for p in s.split(','):
        a, b = map(int, p.split('-')); o |= set(range(a, b + 1))
    return o
U = rng(open('uiframes.txt').read().strip())
import json
DISS = json.load(open('work/diss.json')) if os.path.exists('work/diss.json') else []
only = rng(sys.argv[1]) if len(sys.argv) > 1 else None
N = len(glob.glob('frames/f*.jpg'))
order = list(range(N))[::-1] if os.environ.get('REV') else range(N)
for f in order:
    if only is not None and f not in only: continue
    src, dst = f'frames/f{f:04d}.jpg', f'comp/f{f:04d}.jpg'
    if os.path.exists(dst) and os.path.getmtime(dst) >= max(os.path.getmtime(src), os.path.getmtime(f'frames_b/f{f:04d}.jpg') if os.path.exists(f'frames_b/f{f:04d}.jpg') else 0) and (f not in U or not os.path.exists(f'ui/f{f:04d}.png') or os.path.getmtime(dst) >= os.path.getmtime(f'ui/f{f:04d}.png')): continue
    a = Image.open(src).convert('RGB')
    for (d0, d1, B) in DISS:
        if d0 <= f <= d1 and os.path.exists(f'frames_b/f{f:04d}.jpg'):
            t = (f - d0) / (d1 - d0); w = t * t * (3 - 2 * t); b = Image.open(f'frames_b/f{f:04d}.jpg').convert('RGB'); a = Image.blend(a, b, w)
    if f in U and os.path.exists(f'ui/f{f:04d}.png'):
        u = Image.open(f'ui/f{f:04d}.png').convert('RGBA'); W, H = u.size
        sm = u.resize((W // 6, H // 6), Image.BILINEAR).filter(ImageFilter.GaussianBlur(5)).resize((W, H), Image.BILINEAR)
        g = np.asarray(sm, np.float32) / 255.; lum = (g[..., :3].max(axis=2)) ; ga = g[..., 3] * np.clip((lum - 0.35) / 0.65, 0, 1) * 0.55
        base = np.asarray(a, np.float32) / 255.; base = base + g[..., :3] * ga[..., None] * 0.9; base = base * (1 - g[..., 3:4] * 0.18 * (1 - ga[..., None]))
        a = Image.fromarray((np.clip(base, 0, 1) * 255).astype(np.uint8)).convert('RGBA'); a = Image.alpha_composite(a, u).convert('RGB')
    if a.size != (1080, 1920): a = a.resize((1080, 1920), Image.LANCZOS)
    a.save(dst, quality=95)
print('comp ok')
