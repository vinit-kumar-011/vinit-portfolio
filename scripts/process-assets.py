"""Process staged hero assets into production layers.

- landscape-dark/light.png -> webp
- portal-ring.png          -> tight square crop around the glowing ring (webp, for screen blend)
- subject-green.png        -> chroma-keyed RGBA cutout (png)
"""
import os
import numpy as np
from PIL import Image, ImageFilter

STAGING = "/home/user/assets-staging"
OUT = "/home/user/portfolio/public/assets/hero"
os.makedirs(OUT, exist_ok=True)


def landscape(name: str) -> None:
    im = Image.open(f"{STAGING}/{name}.png").convert("RGB")
    im.save(f"{OUT}/{name}.webp", quality=86, method=6)
    print(f"{name}.webp", im.size)


def ring() -> None:
    im = Image.open(f"{STAGING}/portal-ring.png").convert("RGB")
    arr = np.asarray(im).astype(np.float32)
    lum = arr.max(axis=2)  # brightest channel
    mask = lum > 30
    ys, xs = np.where(mask)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    # square crop centred on the ring, with generous glow margin
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    half = max(x1 - x0, y1 - y0) * 0.72
    left = int(max(0, cx - half))
    top = int(max(0, cy - half))
    right = int(min(im.width, cx + half))
    bottom = int(min(im.height, cy + half))
    crop = im.crop((left, top, right, bottom))
    crop = crop.resize((1024, 1024), Image.LANCZOS)
    crop.save(f"{OUT}/portal-ring.webp", quality=90, method=6)
    print("portal-ring.webp", crop.size)


def subject() -> None:
    im = Image.open(f"{STAGING}/subject-green.png").convert("RGB")
    arr = np.asarray(im).astype(np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    # green dominance: 1 where background, 0 where subject
    green = (g - np.maximum(r, b) - 12) / 42.0
    green = np.clip(green, 0.0, 1.0)
    # feather the matte slightly
    matte = Image.fromarray(((1.0 - green) * 255).astype(np.uint8), "L")
    matte = matte.filter(ImageFilter.GaussianBlur(1.2))
    # despill: pull green channel back toward max(r, b)
    g2 = np.minimum(g, np.maximum(r, b) * 1.04)
    rgb = np.stack([r, g2, b], axis=-1).astype(np.uint8)
    out = Image.fromarray(rgb, "RGB").convert("RGBA")
    out.putalpha(matte)
    # crop to the visible subject
    bbox = out.getbbox()
    out = out.crop(bbox)
    out.save(f"{OUT}/subject.png", optimize=True)
    print("subject.png", out.size)


landscape("landscape-dark")
landscape("landscape-light")
ring()
subject()
print("done")
