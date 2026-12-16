"""Derive the light-theme portal ring from the dark one.

For a multiply blend over the daylight landscape, the layer must be the ring's
emitted colour on a white field: B_c = 255 - maxA + A_c per channel.
"""
import numpy as np
from PIL import Image

SRC = "/home/user/portfolio/public/assets/hero/portal-ring.webp"
OUT = "/home/user/portfolio/public/assets/hero/portal-ring-light.webp"

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(np.int32)
maxa = a.max(axis=2, keepdims=True)
b = np.clip(255 - maxa + a, 0, 255).astype(np.uint8)
Image.fromarray(b, "RGB").save(OUT, quality=90, method=6)
print("portal-ring-light.webp", Image.open(OUT).size)
