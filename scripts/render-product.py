# Renders img/p/<id>-1200/-600 .webp + .avif from the cutouts in img/a/, using
# the same clean/tone/frame treatment as enhance-images.py so the product pages
# and the homepage picker never disagree. Pass ids as arguments.
import sys, os, numpy as np, cv2
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src  = os.path.join(ROOT, 'img/a/'); out = os.path.join(ROOT, 'img/p/')
os.makedirs(out, exist_ok=True)

def frame(path, W, H):
    im = Image.open(path).convert('RGBA')
    a = np.array(im.getchannel('A')).astype(np.float32)
    a = np.clip((a - 50) * 1.35, 0, 255)
    am = Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
    m = (np.array(am) > 40).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m, 8)
    if n > 2:
        keep = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
        amn = np.array(am); amn[lab != keep] = 0; am = Image.fromarray(amn)
    arr = np.array(im.convert('RGB')).astype(np.float32); mask = np.array(am) > 200
    lo = np.percentile(arr[mask], 0.6, axis=0); hi = np.percentile(arr[mask], 99.4, axis=0)
    rgb = Image.fromarray(np.clip((arr - lo) / (hi - lo + 1e-3) * 255, 0, 255).astype(np.uint8))
    rgb = ImageEnhance.Color(rgb).enhance(1.06); rgb = ImageEnhance.Contrast(rgb).enhance(1.04)
    rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))
    obj = rgb.convert('RGBA'); obj.putalpha(am); obj = obj.crop(obj.getbbox())
    sc = min(W * .84 / obj.width, H * .80 / obj.height)
    obj = obj.resize((max(1, int(obj.width * sc)), max(1, int(obj.height * sc))), Image.LANCZOS)
    y = int(H * .92) - obj.height
    sh = Image.new('L', (W, H), 0); sw = obj.width * .92
    ImageDraw.Draw(sh).ellipse((W/2 - sw/2, y + obj.height - 16, W/2 + sw/2, y + obj.height + 18), fill=120)
    sh = sh.filter(ImageFilter.GaussianBlur(int(16 * W / 1000)))
    shadow = Image.new('RGBA', (W, H), (12, 31, 23, 0)); shadow.putalpha(sh)
    # product pages show these over the page background, so flatten onto the site cream
    cv = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    cv.alpha_composite(shadow); cv.alpha_composite(obj, ((W - obj.width) // 2, y))
    return cv

for id in sys.argv[1:]:
    f = f'{src}{id}.webp'
    if not os.path.isfile(f):
        print(f'  skip {id} (no cutout)'); continue
    big = frame(f, 1200, 900); small = big.resize((600, 450), Image.LANCZOS)
    for im, w in ((big, 1200), (small, 600)):
        im.save(f'{out}{id}-{w}.webp', quality=86, method=6)
        im.save(f'{out}{id}-{w}.avif', quality=62)
    print(f'  {id}')
