"""Menu photo pipeline: square crop with the roll placed identically, white
studio wall replaced by a dark backdrop, plate-neutral white balance, then one
shared colour grade. Usage: grade.py RAW_DIR OUT_DIR [debug]"""
import sys, os
import numpy as np, cv2

RAW, OUT = sys.argv[1], sys.argv[2]
DEBUG = len(sys.argv) > 3
os.makedirs(OUT, exist_ok=True)

# source file, output slug, roll bbox in original pixels (x0, y0, x1, y1)
PICKS = [
    ('U20.1', 'u20', (661, 745, 4543, 2884)),
    ('U21.3', 'u21', (961, 901, 3785, 2668)),
    ('U22.1', 'u22', (1201, 600, 4086, 2788)),
    ('U23.2', 'u23', (661, 600, 4506, 2788)),
    ('U24.1', 'u24', (1141, 997, 3966, 2740)),
    ('U25.1', 'u25', (841, 697, 3845, 2680)),
    ('U26', 'u26', (661, 576, 4146, 2740)),
    ('U27.2', 'u27', (1081, 697, 3906, 2475)),
    ('U28.1', 'u28', (721, 432, 3906, 2656)),
    ('U29.1', 'u29', (781, 913, 4086, 2475)),
    ('U30.2', 'u30', (1081, 853, 4206, 2499)),
]
ROLL_W = 0.86     # roll width as share of the square
ROLL_BOTTOM_MARGIN = 0.05    # roll vertical centre as share of the square
WORK = 1800       # working side in px
FINAL = 1200


_SESSION = None


def subject_mask(img):
    """Roll + garnish from a salient-object model (rice looks like the wall to colour rules)."""
    global _SESSION
    from rembg import new_session, remove
    if _SESSION is None:
        _SESSION = new_session('isnet-general-use')
    m = remove(img, session=_SESSION, only_mask=True, post_process_mask=True)
    a = m.astype(np.float32) / 255
    a = np.clip((a - 0.55) / 0.35, 0, 1)      # harden the soft edge: halo of wall light goes
    a = a * a * (3 - 2 * a)
    return cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (0, 0), 1.2)


def wall_mask(img):
    """Bright, low-saturation regions touching the frame edge and not part of the roll."""
    fg = subject_mask(img)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    s, v = hsv[..., 1].astype(np.float32) / 255, hsv[..., 2].astype(np.float32) / 255
    mu = cv2.blur(v, (9, 9)); sd = np.sqrt(np.maximum(cv2.blur(v * v, (9, 9)) - mu * mu, 0))
    cand = ((v > 0.58) & (s < 0.18) & (fg < 0.5) & (sd < 0.04)).astype(np.uint8)
    cand = cv2.morphologyEx(cand, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab = cv2.connectedComponents(cand, connectivity=4)
    edge = set(np.unique(np.concatenate([lab[0], lab[:, 0], lab[:, -1]]))) - {0}
    areas = np.bincount(lab.ravel())
    vmean = np.bincount(lab.ravel(), weights=v.ravel()) / np.maximum(areas, 1)
    top = set(np.unique(lab[0])) - {0}
    # wall touches the top; elsewhere only clearly bright table counts, never plate sheen
    edge = {e for e in edge if areas[e] > 0.004 * lab.size and (e in top or vmean[e] > 0.70)}
    m = np.isin(lab, list(edge)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((15, 15), np.uint8))   # smooth the plate rim
    m = cv2.dilate(m, np.ones((5, 5), np.uint8))
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 4)
    # the roll always wins, with the model's soft edge
    return m * (1 - fg)


def place(img, mask, bbox):
    """Cut the square around the roll; pad top with backdrop, other sides by mirroring."""
    x0, y0, x1, y1 = bbox
    side = (x1 - x0) / ROLL_W
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    side = int(side)
    H, W = img.shape[:2]
    X0 = int(cx - side / 2)
    Y0 = min(int(y1 + ROLL_BOTTOM_MARGIN * side) - side, H - side)  # roll bottom at a fixed height
    pt, pb = max(0, -Y0), max(0, Y0 + side - H)
    pl, pr = max(0, -X0), max(0, X0 + side - W)
    big = cv2.copyMakeBorder(img, pt, pb, pl, pr, cv2.BORDER_REFLECT)
    bm = cv2.copyMakeBorder(mask, pt, pb, pl, pr, cv2.BORDER_REFLECT)
    if pt:
        bm[:pt] = 1.0  # above the original frame is all backdrop
    if pb:  # soften the mirrored seam at the bottom
        seam = H + pt
        band = big[seam - 40:seam + 40].copy()
        big[seam - 40:seam + 40] = cv2.GaussianBlur(band, (0, 0), 6)
    c = big[Y0 + pt:Y0 + pt + side, X0 + pl:X0 + pl + side]
    m = bm[Y0 + pt:Y0 + pt + side, X0 + pl:X0 + pl + side]
    return c, m


def vivid(img):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    s, hue = hsv[..., 1] / 255, hsv[..., 0]
    w = np.clip((s - 0.12) / 0.12, 0, 1) * ((hue < 95) | (hue > 165))
    w *= np.clip(1 - s, 0, 1) ** 1.5
    yellow = np.clip(1 - np.abs(hue - 30) / 9, 0, 1)
    w *= 1 - 0.6 * yellow
    hsv[..., 0] = hue + 4 * yellow * (s > 0.12)
    hsv[..., 1] = np.clip(hsv[..., 1] * (1 + 1.1 * w), 0, 255)
    return cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)


def grade(img, mask):
    img = vivid(img)
    f = img.astype(np.float32) / 255
    lum = f @ np.array([0.114, 0.587, 0.299], np.float32)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    sat = hsv[..., 1] / 255.0
    fg = mask < 0.05
    # 1. white balance on the neutral granite plate
    plate = fg & (sat < 0.15) & (lum > 0.12) & (lum < 0.5)
    mean = f[plate].mean(0)
    gain = mean.mean() / mean
    f *= gain * np.array([0.955, 1.0, 1.04], np.float32)  # BGR: slightly warm
    # 2. exposure: rice highlights to a common level
    lum = f @ np.array([0.114, 0.587, 0.299], np.float32)
    hi = np.percentile(lum[fg], 99.0)
    f *= 0.93 / hi
    f = np.clip(f, 0, 1)
    # 3. tone curve: deeper shadows, gentle S
    x = f
    s = x * x * (3 - 2 * x)
    f = x + 0.45 * (s - x)
    f = np.power(f, 1.12)
    # 4. local contrast (clarity)
    lum = f @ np.array([0.114, 0.587, 0.299], np.float32)
    blur = cv2.GaussianBlur(lum, (0, 0), 25)
    f += (0.30 * (lum - blur))[..., None]
    # 5. saturation / vibrance
    lum = f @ np.array([0.114, 0.587, 0.299], np.float32)
    chroma = np.abs(f - lum[..., None]).max(-1, keepdims=True)
    k = 1.22 + 0.25 * (1 - np.clip(chroma * 4, 0, 1))
    f = lum[..., None] + (f - lum[..., None]) * k
    f = np.clip(f, 0, 1)
    # 6b. defringe: wall light spilling onto the subject edge -> pull in the dark
    sub = (mask < 0.97).astype(np.uint8)
    dist = cv2.distanceTransform(sub, cv2.DIST_L2, 5)
    wf = np.clip(1 - dist / 20, 0, 1) * sub * np.clip((0.38 - sat) / 0.12, 0, 1) * np.clip((lum - 0.35) / 0.15, 0, 1)
    wf = cv2.GaussianBlur(wf.astype(np.float32), (0, 0), 1.5)[..., None]
    dark = cv2.erode(f, np.ones((11, 11), np.uint8))
    f = f * (1 - wf) + dark * wf
    # 6. replace wall with a dark backdrop, soft gradient
    h, w = f.shape[:2]
    yy = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    back = (0.035 + 0.05 * yy) * np.array([0.92, 0.97, 1.0], np.float32)
    m = mask[..., None]
    f = f * (1 - m) + back * m
    # 7. vignette
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    r = np.sqrt(((X - w / 2) / (w / 2)) ** 2 + ((Y - h * 0.56) / (h / 2)) ** 2)
    f *= (1 - 0.38 * np.clip(r - 0.45, 0, 1) ** 1.5)[..., None]
    return (np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8)


for src, slug, bbox in PICKS:
    img = cv2.imread(f'{RAW}/{src}.JPG')
    side = (bbox[2] - bbox[0]) / ROLL_W
    s = WORK / side
    img = cv2.resize(img, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    bb = tuple(int(v * s) for v in bbox)
    mask = wall_mask(img)
    crop, m = place(img, mask, bb)
    out = grade(crop, m)
    out = cv2.resize(out, (FINAL, FINAL), interpolation=cv2.INTER_AREA)
    sharp = cv2.GaussianBlur(out, (0, 0), 1.0)
    out = cv2.addWeighted(out, 1.25, sharp, -0.25, 0)
    cv2.imwrite(f'{OUT}/{slug}.jpg', out, [cv2.IMWRITE_JPEG_QUALITY, 86, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    if DEBUG:
        cv2.imwrite(f'{OUT}/{slug}-mask.jpg', cv2.resize((m * 255).astype(np.uint8), (600, 600)))
    print(slug, os.path.getsize(f'{OUT}/{slug}.jpg') // 1024, 'KB')
