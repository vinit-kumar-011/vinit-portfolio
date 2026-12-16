"""Enhance the portal ring asset: thicker glow, brighter core, warmer scatter.

Works on the alpha ring (rgb = emitted colour, alpha = intensity).
"""
import numpy as np
from PIL import Image, ImageFilter

SRC = "/home/user/portfolio/public/assets/hero/portal-ring.png"

im = Image.open(SRC).convert("RGBA")
arr = np.asarray(im).astype(np.float32)
rgb, alpha = arr[..., :3], arr[..., 3]

# Thicken: add a blurred copy of the intensity matte
blur = np.asarray(
    Image.fromarray(alpha.astype(np.uint8), "L").filter(ImageFilter.GaussianBlur(6))
).astype(np.float32)
alpha2 = np.clip(alpha + blur * 0.55, 0, 255)

# Brighten the core: gamma lift on the matte
alpha2 = 255.0 * np.power(alpha2 / 255.0, 0.85)

# Warm the emitted colour slightly (orange-gold scatter)
rgb2 = np.clip(rgb * np.array([1.12, 1.03, 0.95], dtype=np.float32), 0, 255)

out = np.dstack([rgb2, alpha2]).astype(np.uint8)
Image.fromarray(out, "RGBA").save(SRC, optimize=True)

im2 = Image.open(SRC)
print("enhanced portal-ring.png", im2.size)
