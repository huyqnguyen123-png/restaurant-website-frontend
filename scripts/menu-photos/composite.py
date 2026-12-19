"""Build identical rolls: the C30 photo is the template (roll, crust, plate,
light); each dish's front cut face is warped onto the template's front face.
The salmon peeking out of the template's back slices is re-tinted to the
dish's filling, and the filling colours are made more vivid.
Usage: composite.py RAW_DIR OUT_DIR"""
import sys, json, numpy as np, cv2

RAW, OUT = sys.argv[1], sys.argv[2]
F = json.load(open(sys.argv[3]))  # faces.json: name -> [cx, cy, w, h, angle]
TPL = 'C30'
# dish slug, source photo, back-slice tint (BGR multiplier on luminance, None = keep), saturation keep
DISHES = [
    ('c30', 'C30',   None,                1.0),
    ('c31', 'C31.1', (0.93, 0.93, 1.02),  1.0),
    ('c32', 'C32.1', (0.90, 1.00, 0.99),  1.0),
    ('c33', 'C33.1', (0.86, 1.00, 0.97),  1.0),
    ('c34', 'C34',   (0.97, 0.98, 1.00),  1.0),
    ('c35', 'C35',   (0.96, 0.98, 1.00),  1.0),
]


def ell_affine(e, k=1.0):
    cx, cy, w, h, ang = e
    t = np.deg2rad(ang)
    R = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
    A = np.eye(3)
    A[:2, :2] = R @ np.diag([w / 2 * k, h / 2 * k])
    A[:2, 2] = [cx, cy]
    return A


def ell_mask(shape, e, k, feather):
    m = np.zeros(shape[:2], np.float32)
    cx, cy, w, h, ang = e
    cv2.ellipse(m, ((cx, cy), (w * k, h * k), ang), 1.0, -1)
    return cv2.GaussianBlur(m, (0, 0), feather)


def rice_stats(img, mask):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    sel = (mask > 0.5) & (hsv[..., 2] > 150) & (hsv[..., 1] < 50)
    return img[sel].reshape(-1, 3).astype(np.float32).mean(0)


tpl = cv2.imread(f'{RAW}/{TPL}.JPG')
et = F[TPL]
face_t = ell_mask(tpl.shape, et, 1.0, 10)          # paste area, soft edge
inner_t = ell_mask(tpl.shape, et, 0.97, 2)

# salmon in the back slices of the template (outside the front face)
hsv_t = cv2.cvtColor(tpl, cv2.COLOR_BGR2HSV).astype(np.float32)
H, S, V = hsv_t[..., 0], hsv_t[..., 1] / 255, hsv_t[..., 2] / 255
pink = (((H < 14) | (H > 168)) & (S > 0.08) & (S < 0.55) & (V > 0.45)).astype(np.uint8)
pink[ell_mask(tpl.shape, et, 1.08, 1) > 0.01] = 0
box = np.zeros_like(pink)
box[1100:1620, 2060:2560] = 1   # salmon in slice 2
box[880:1140, 3080:3420] = 1    # salmon in slice 4
pink *= box
pink = cv2.morphologyEx(pink, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
pink = cv2.morphologyEx(pink, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
pink = cv2.GaussianBlur(pink.astype(np.float32), (0, 0), 6)
cv2.imwrite(f'{OUT}/_pink.jpg', cv2.resize((pink * 255).astype(np.uint8), None, fx=0.2, fy=0.2))

for slug, src, tint, _ in DISHES:
    out = tpl.astype(np.float32)
    if src != TPL:
        img = cv2.imread(f'{RAW}/{src}.JPG')
        es = F[src]
        M = ell_affine(et) @ np.linalg.inv(ell_affine(es))
        warped = cv2.warpAffine(img, M[:2], (tpl.shape[1], tpl.shape[0]),
                                flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
        # match the rice of the pasted face to the template's rice
        lt = cv2.cvtColor(tpl, cv2.COLOR_BGR2LAB).astype(np.float32)
        lw = cv2.cvtColor(warped, cv2.COLOR_BGR2LAB).astype(np.float32)
        hs = cv2.cvtColor(warped, cv2.COLOR_BGR2HSV)
        ht = cv2.cvtColor(tpl, cv2.COLOR_BGR2HSV)
        rs = (inner_t > 0.5) & (hs[..., 2] > 150) & (hs[..., 1] < 60)
        rt = (inner_t > 0.5) & (ht[..., 2] > 150) & (ht[..., 1] < 60)
        lw += lt[rt].mean(0) - lw[rs].mean(0)  # shift L, a, b so the rice matches
        warped = cv2.cvtColor(np.clip(lw, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
        m = face_t[..., None]
        out = out * (1 - m) + warped * m
        # re-tint the salmon in the back slices
        if tint is not None:
            lum = out @ np.array([0.114, 0.587, 0.299], np.float32)
            lum = np.clip(lum * 1.12, 0, 255)  # salmon is darker than the filling it stands in for
            rep = lum[..., None] * np.array(tint, np.float32)
            p = pink[..., None]
            out = out * (1 - p) + rep * p
    # rice to one warm ivory: pull bright, low-chroma pixels to a fixed a/b
    o8 = np.clip(out, 0, 255).astype(np.uint8)
    lab = cv2.cvtColor(o8, cv2.COLOR_BGR2LAB).astype(np.float32)
    chroma = np.hypot(lab[..., 1] - 128, lab[..., 2] - 128)
    wr = np.clip((lab[..., 0] - 115) / 35, 0, 1) * np.clip((22 - chroma) / 8, 0, 1)
    wr = cv2.GaussianBlur(wr, (0, 0), 2)
    lab[..., 1] = lab[..., 1] * (1 - wr) + (128.5 + 0.3 * (lab[..., 1] - 128)) * wr
    lab[..., 2] = lab[..., 2] * (1 - wr) + (131.0 + 0.3 * (lab[..., 2] - 128)) * wr
    out = cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
    # vivid fillings: extra saturation on coloured pixels inside the front face
    o8 = np.clip(out, 0, 255).astype(np.uint8)
    hsv = cv2.cvtColor(o8, cv2.COLOR_BGR2HSV).astype(np.float32)
    s = hsv[..., 1] / 255
    hue = hsv[..., 0]
    warm_or_green = ((hue < 95) | (hue > 165)).astype(np.float32)  # never push the cool cast in rice
    w = face_t * np.clip((s - 0.12) / 0.12, 0, 1) * warm_or_green
    w *= np.clip(1 - s, 0, 1) ** 1.5           # vibrance: pale colours gain most
    yellow = np.clip(1 - np.abs(hue - 30) / 9, 0, 1)
    w *= 1 - 0.6 * yellow                      # avocado: keep it from going neon
    hsv[..., 0] = hue + 4 * yellow * face_t    # ... and nudge it toward green
    hsv[..., 1] = np.clip(hsv[..., 1] * (1 + 1.1 * w), 0, 255)
    hsv[..., 2] = np.clip(hsv[..., 2] * (1 + 0.04 * w), 0, 255)
    o8 = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    cv2.imwrite(f'{OUT}/{slug}.JPG', o8, [cv2.IMWRITE_JPEG_QUALITY, 97])
    print(slug)
