"""Create a true-alpha glowing ring asset.

Normal alpha compositing (rgb = emitted colour, alpha = intensity) works over
both the dark and daylight landscapes — unlike blend modes, which get isolated
by stacking contexts. Crop tightly around the ring so sizing is predictable.
"""
import numpy as np
from PIL import Image

SRC = "/home/user/assets-staging/portal-ring.png"
OUT = "/home/user/portfolio/public/assets/hero/portal-ring.png"

im = Image.open(SRC).convert("RGB")
arr = np.asarray(im).astype(np.float32)
alpha = arr.max(axis=2)

ys, xs = np.where(alpha > 30)
cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
half = max(xs.max() - xs.min(), ys.max() - ys.min()) * 0.58
left = int(max(0, cx - half))
top = int(max(0, cy - half))
right = int(min(im.width, cx + half))
bottom = int(min(im.height, cy + half))

rgba = np.dstack([arr, alpha]).astype(np.uint8)
out = Image.fromarray(rgba, "RGBA").crop((left, top, right, bottom)).resize((1024, 1024), Image.LANCZOS)
out.save(OUT, optimize=True)
print("portal-ring.png", out.size)
