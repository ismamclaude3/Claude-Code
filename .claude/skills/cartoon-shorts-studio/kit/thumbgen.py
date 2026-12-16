# usage: python3 thumbgen.py <bg.jpg> <char.png> <out.jpg> <json spec>
import sys, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W, H = 1080, 1920; A = '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'; INK = (24, 20, 40)
import os
if not os.path.exists(A): A = next((q for q in [os.path.expanduser('~/.fonts/Anton-Regular.ttf'), '/usr/share/fonts/truetype/anton/Anton-Regular.ttf'] if os.path.exists(q)), A)
bgp, chp, out, spec = sys.argv[1], sys.argv[2], sys.argv[3], json.loads(sys.argv[4])
bg = Image.open(bgp).convert('RGB'); z = spec.get('zoom', 1.0); bw, bh = int(W * z), int(H * z); bg = bg.resize((bw, bh), Image.LANCZOS)
ox, oy = spec.get('off', [0.5, 0.5]); L0, T0 = int((bw - W) * ox), int((bh - H) * oy); bg = bg.crop((L0, T0, L0 + W, T0 + H))
bg = ImageEnhance.Contrast(ImageEnhance.Color(bg).enhance(spec.get('sat', 1.15))).enhance(1.06); im = bg.convert('RGBA')
grad = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g2 = ImageDraw.Draw(grad); tc = tuple(spec.get('shade', [14, 18, 40]))
for y in range(640): g2.line([(0, y), (W, y)], fill=tc + (int(215 * (1 - y / 640) ** 1.2),))
for y in range(1180, H): g2.line([(0, y), (W, y)], fill=tc + (int(235 * min(1, (y - 1180) / 420)),))
im = Image.alpha_composite(im, grad)
if chp != '-':
    ch = Image.open(chp).convert('RGBA'); ch = ch.crop(ch.getbbox()); hh = spec.get('chH', 900); s = hh / ch.height; ch = ch.resize((int(ch.width * s), hh), Image.LANCZOS)
    if spec.get('flip'): ch = ch.transpose(Image.FLIP_LEFT_RIGHT)
    sh = Image.new('RGBA', ch.size, (0, 0, 0, 0)); sh.putalpha(ch.getchannel('A').point(lambda a: int(a * 0.55))); sh = sh.filter(ImageFilter.GaussianBlur(14))
    x0 = spec.get('chX', -40); y0 = H - ch.height + 30; im.alpha_composite(sh, (x0 + 18, y0 + 18)); im.alpha_composite(ch, (x0, y0))
d = ImageDraw.Draw(im)
def text(t, y, size, fill, right=None, maxw=1000):
    f = ImageFont.truetype(A, size); w = d.textlength(t, font=f)
    while w > maxw: size -= 6; f = ImageFont.truetype(A, size); w = d.textlength(t, font=f)
    xx = (W - w) / 2 if right is None else (35 if spec.get('botLeft') else right - w); d.text((xx, y), t, font=f, fill=fill, stroke_width=14, stroke_fill=INK)
for t in spec['top']: text(t[0], t[1], t[2], tuple(t[3]))
for t in spec.get('bot', []): text(t[0], t[1], t[2], tuple(t[3]), right=1045, maxw=t[4] if len(t) > 4 else 620)
if spec.get('stamp'):
    st_txt, sy = spec['stamp'], spec.get('stampY', 560); f = ImageFont.truetype(A, 78); tw = int(ImageDraw.Draw(Image.new('RGB', (1, 1))).textlength(st_txt, font=f)) + 80
    st = Image.new('RGBA', (tw + 20, 170), (0, 0, 0, 0)); sd = ImageDraw.Draw(st); sd.rounded_rectangle((10, 10, tw + 10, 160), 24, fill=tuple(spec.get('stampCol', [226, 54, 59])), outline=INK, width=11); sd.text(((tw + 20) / 2, 85), st_txt, font=f, fill=(255, 255, 255), anchor='mm')
    st = st.rotate(7, expand=True, resample=Image.BICUBIC); im.alpha_composite(st, (spec.get('stampX', W - st.width - 20), sy))
im.convert('RGB').save(out, quality=93); print('ok', out)
