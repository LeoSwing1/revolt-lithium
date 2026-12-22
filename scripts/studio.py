# Studio framing for every product cutout in img/a/.
# One look for the whole site: same scale, same floor line, a tight contact shadow,
# a soft ambient shadow and a faint floor reflection, so every pack reads with depth and bulk.
#   img/c/<id>.webp (1000x750) + <id>-400.webp  -> homepage picker and battery cards
#   img/p/<id>-1200 / -600 .webp + .avif        -> product pages
# Usage: pip install pillow numpy opencv-python-headless && python3 scripts/studio.py [ids...]
import sys, os, glob, numpy as np, cv2
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A, C, P = (os.path.join(ROOT, d) for d in ('img/a/', 'img/c/', 'img/p/'))
for d in (C, P): os.makedirs(d, exist_ok=True)
SHADOW = (14, 18, 22)

def clean(path):
    im = Image.open(path).convert('RGBA')
    a = np.array(im.getchannel('A')).astype(np.float32)
    a = np.clip((a - 40) * 1.3, 0, 255).astype(np.uint8)
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (0, 0), .8)
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > 40).astype(np.uint8), 8)
    if n > 2:  # keep the pack plus anything attached big enough (cables), drop specks
        big = st[1:, cv2.CC_STAT_AREA].max()
        for i in range(1, n):
            if st[i, cv2.CC_STAT_AREA] < big * .02: a[lab == i] = 0
    rgb = np.array(im.convert('RGB'))
    m = a > 200
    # neutralise a colour cast on dark cases (outdoor light); leave genuinely coloured cases alone
    lum = rgb.mean(2); dark = m & (lum < 90)
    if dark.sum() > 2000:
        mean = rgb[dark].reshape(-1, 3).mean(0) + 1e-3; r = mean.max() / mean.min()
        if 1.12 < r < 1.6:
            w = np.clip((130 - lum) / 70, 0, 1)[..., None]          # only the dark case, never the labels or white panels
            rgb = np.clip(rgb * (1 - w) + rgb * (mean.mean() / mean) * w, 0, 255).astype(np.uint8)
    # white balance from the pack's own white/grey panels (handles pink or blue casts on white cases)
    hsv0 = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV); neutral = m & (lum > 150) & (hsv0[..., 1] < 45)
    if neutral.sum() > 3000:
        mean = rgb[neutral].reshape(-1, 3).astype(np.float32).mean(0) + 1e-3
        if 1.03 < mean.max() / mean.min() < 1.35:
            rgb = np.clip(rgb * (mean.mean() / mean), 0, 255).astype(np.uint8)
    # tone: object-only levels, gentle local contrast, a touch of colour, crisp detail
    f = rgb.astype(np.float32)
    lo = np.percentile(f[m], .5); hi = np.percentile(f[m], 99.5)   # one stretch for all channels keeps whites white
    rgb = np.clip((f - lo) / (hi - lo + 1e-3) * 255, 0, 255).astype(np.uint8)
    lab_ = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB)
    lab_[..., 0] = cv2.createCLAHE(1.5, (8, 8)).apply(lab_[..., 0])
    rgb = cv2.cvtColor(lab_, cv2.COLOR_LAB2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV).astype(np.float32)
    # black cases should read black, not brown: pull colour out of the deep shadows only
    dk = np.clip((95 - hsv[..., 2]) / 60, 0, 1)
    hsv[..., 1] = np.clip(hsv[..., 1] * (1.08 - .75 * dk), 0, 255); rgb = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2RGB)
    blur = cv2.GaussianBlur(rgb, (0, 0), 1.4); rgb = cv2.addWeighted(rgb, 1.55, blur, -.55, 0)
    obj = Image.fromarray(np.dstack([rgb, a]), 'RGBA')
    bb = Image.fromarray((a > 128).astype(np.uint8) * 255).getbbox()
    return obj.crop(bb)

def frame(obj, W, H):
    # same visual bulk for every pack: scale so the silhouette covers the same area,
    # capped so nothing exceeds 82% of the width or 78% of the height
    area = (np.array(obj.getchannel('A')) > 128).sum()
    sc = min((W * H * .30 / area) ** .5, W * .82 / obj.width, H * .78 / obj.height)
    o = obj.resize((max(1, round(obj.width * sc)), max(1, round(obj.height * sc))), Image.LANCZOS)
    ow, oh = o.size; floor = int(H * .86); x = (W - ow) // 2; y = floor - oh; k = W / 1000
    al = np.array(o.getchannel('A'))
    solid = al > 128
    cols = solid.any(0)
    base = np.where(cols, oh - 1 - np.argmax(solid[::-1], 0), -1)          # lowest solid pixel per column
    # contact shadow traced along the real base of the pack, plus a soft ambient pool
    sh = np.zeros((H, W), np.float32)
    for cx in np.nonzero(cols)[0]:
        by = y + base[cx]; sh[max(0, by - 2):min(H, by + int(7 * k)), x + cx] = 1
    contact = cv2.GaussianBlur(sh, (0, 0), 5 * k) * .62
    amb = np.zeros((H, W), np.uint8)
    cv2.ellipse(amb, (W // 2, int(floor + 4 * k)), (int(ow * .56), int(24 * k)), 0, 0, 360, 255, -1, cv2.LINE_AA)
    amb = cv2.GaussianBlur(amb.astype(np.float32) / 255, (0, 0), 20 * k) * .26
    shade = np.clip(contact + amb, 0, 1)
    cv = Image.new('RGBA', (W, H), SHADOW + (0,)); cv.putalpha(Image.fromarray((shade * 255).astype(np.uint8)))
    # floor reflection mirrored about each column's own base line, fading out fast
    rh = int(oh * .2); arr = np.array(o)
    ys = np.arange(rh)[:, None]; srcy = base[None, :] - 1 - ys                # mirror row
    valid = (srcy >= 0) & (base[None, :] >= 0)
    srcy = np.clip(srcy, 0, oh - 1); xs = np.broadcast_to(np.arange(ow)[None, :], srcy.shape)
    ref = arr[srcy, xs].astype(np.float32)
    fade = np.linspace(.15, 0, rh)[:, None] ** 1.2
    ref[..., 3] *= fade * valid
    layer = np.zeros((H, W, 4), np.float32)
    for cx in np.nonzero(cols)[0]:
        top = y + base[cx] + 1; n = min(rh, H - top)
        if n > 0: layer[top:top + n, x + cx] = ref[:n, cx]
    refl = Image.fromarray(layer.astype(np.uint8), 'RGBA').filter(ImageFilter.GaussianBlur(1.2 * k))
    cv.alpha_composite(refl)
    cv.alpha_composite(o, (x, y))
    return cv

ids = sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(A + '*.webp'))
for id in ids:
    obj = clean(f'{A}{id}.webp')
    c = frame(obj, 1000, 750)
    c.save(f'{C}{id}.webp', quality=88, method=6)
    c.resize((400, 300), Image.LANCZOS).save(f'{C}{id}-400.webp', quality=84, method=6)
    big = frame(obj, 1200, 900); small = big.resize((600, 450), Image.LANCZOS)
    for im, w in ((big, 1200), (small, 600)):
        im.save(f'{P}{id}-{w}.webp', quality=86, method=6); im.save(f'{P}{id}-{w}.avif', quality=62)
    print(id, obj.size, flush=True)
