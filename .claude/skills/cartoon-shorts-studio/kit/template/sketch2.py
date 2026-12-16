import cv2, numpy as np, sys
src, dst, seed, mode = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
crop = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
im = cv2.imread(src); H, W = im.shape[:2]
if crop < 1: cw, ch = int(W * crop), int(H * crop); x0, y0 = (W - cw) // 2, (H - ch) // 2; im = im[y0:y0 + ch, x0:x0 + cw]
im = cv2.resize(im, (1080, 1920), interpolation=cv2.INTER_AREA)
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); bl = cv2.GaussianBlur(255 - g, (0, 0), 9); dodge = cv2.divide(g, 255 - bl, scale=256)
ed = cv2.Canny(cv2.GaussianBlur(g, (0, 0), 1.6), 30, 80); ed = cv2.GaussianBlur(cv2.dilate(ed, np.ones((2, 2), np.uint8)), (0, 0), 0.9)
sk = cv2.subtract(dodge, (ed * 0.8).astype(np.uint8)); sk = cv2.addWeighted(sk, 0.85, np.full_like(sk, 255), 0.15, 0)
rng = np.random.default_rng(seed); grain = cv2.GaussianBlur(rng.normal(0, 7, (1920, 1080)).astype(np.float32), (0, 0), 1.2); fib = cv2.resize(cv2.GaussianBlur(rng.normal(0, 14, (480, 270)).astype(np.float32), (0, 0), 6), (1080, 1920))
if mode == 'color':
    col = cv2.resize(cv2.pyrMeanShiftFiltering(cv2.resize(im, (270, 480)), 8, 24), (1080, 1920), interpolation=cv2.INTER_CUBIC); hsv = cv2.cvtColor(col, cv2.COLOR_BGR2HSV); hsv[..., 1] = (hsv[..., 1] * 0.8).astype(np.uint8); col = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    wash = cv2.addWeighted(col, 0.6, np.full_like(col, 255), 0.4, 0); paper = np.full_like(im, 0, dtype=np.float32); paper[:] = (226, 239, 246)
else:  # newsprint: sepia monochrome with halftone-ish dots
    gg = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32); yy, xx = np.mgrid[0:1920, 0:1080]; dots = (np.sin(xx * 0.45) * np.sin(yy * 0.45) * 22).astype(np.float32)
    tone = np.clip(gg * 0.85 + 30 + dots * (1 - gg / 255), 0, 255); wash = np.stack([tone * 0.86, tone * 0.93, tone], -1).astype(np.uint8); paper = np.full_like(im, 0, dtype=np.float32); paper[:] = (212, 228, 237)
paper = np.clip(paper + (grain + fib)[..., None], 0, 255)
out = paper / 255 * wash.astype(np.float32) / 255 * cv2.cvtColor(sk, cv2.COLOR_GRAY2BGR).astype(np.float32)
cv2.imwrite(dst, np.clip(out, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 90])
