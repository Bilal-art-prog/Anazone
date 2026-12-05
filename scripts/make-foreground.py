# Makes the hero foreground cutout: same photo with the sky made transparent, so the ANAZONE text can sit behind the peaks.
# Needs: python -m pip install pillow numpy
# Usage: python scripts/make-foreground.py public/img/your-bg.jpg public/img/your-bg-foreground.png preview.jpg 3.0
#   then convert to WebP if you like and set images.foreground in components/luxury/heroConfig.ts
# usage: python cutout.py <in.jpg> <out.png> <preview.jpg>
import sys, numpy as np
from PIL import Image, ImageFilter
src, out, prev = sys.argv[1:4]
im = Image.open(src).convert("RGB"); a = np.asarray(im).astype(int)
H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = np.maximum(mx - mn, 1)
hue = np.where(mx == r, (60 * (g - b) / d) % 360, np.where(mx == g, 60 * (b - r) / d + 120, 60 * (r - g) / d + 240))
sat = (mx - mn) / np.maximum(mx, 1)
blue = (hue >= 188) & (hue <= 228) & ((sat >= 0.17) | ((sat >= 0.08) & (mx > 175)))   # blue sky; snow (s<.1) and rock (warm hue) are not
# smooth bright haze near the horizon has snow's colour but no texture: local std of luminance over 9x9
lum = (0.299 * r + 0.587 * g + 0.114 * b).astype(float)
def box(z, k=9):
    p = np.pad(z, k // 2, mode="edge"); c = p.cumsum(0).cumsum(1); c = np.pad(c, ((1, 0), (1, 0)))
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)
std = np.sqrt(np.maximum(box(lum * lum) - box(lum) ** 2, 0))
haze = (std < float(sys.argv[4]) if len(sys.argv) > 4 else std < 3.0) & (mx > 150) & (sat < 0.25)
sky = blue | haze
RUN = 6
ridge = np.full(W, H - 1)
for x in range(W):
    col = ~sky[:, x]
    for y in range(0, H - RUN):
        if col[y:y + RUN].all():
            ridge[x] = y; break
# remove narrow upward spikes (real peaks are wide): never rise more than 6px above a wide median
K = 31; pw = np.pad(ridge, K // 2, mode="edge"); wide = np.array([np.median(pw[i:i + K]) for i in range(W)])
ridge = np.maximum(ridge, wide - 6)
# smooth: median then small mean, to kill single-column noise
k = 9; pad = np.pad(ridge, k // 2, mode="edge")
ridge = np.array([np.median(pad[i:i + k]) for i in range(W)])
pad = np.pad(ridge, 2, mode="edge"); ridge = np.convolve(pad, np.ones(5) / 5, mode="valid")
yy = np.arange(H)[:, None]
alpha = np.clip((yy - ridge[None, :] + 1.5) / 3.0, 0, 1)   # ~3px feather
rgba = np.dstack([a, (alpha * 255).astype(np.uint8)]).astype(np.uint8)
cut = Image.fromarray(rgba, "RGBA"); cut.save(out, optimize=True)
bgc = Image.new("RGB", (W, H), (230, 30, 60)); bgc.paste(cut, mask=cut.split()[3]); bgc.convert("RGB").resize((W // 2, H // 2)).save(prev, quality=80)
print("ridge min/max/mean %:", round(ridge.min() / H * 100, 1), round(ridge.max() / H * 100, 1), round(ridge.mean() / H * 100, 1))
