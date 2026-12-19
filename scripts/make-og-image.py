#!/usr/bin/env python3
"""Build the Open Graph / link-preview image (1200x630) for the site.

    python3 scripts/make-og-image.py

Writes public/og.png from:
  • the hero gradient, rebuilt from the same colours as globals.css
  • the portrait cut-out (public/hero-portrait.png, made by prepare-hero-portrait.py)
  • the Anton face from src/fonts (converted from woff2 at run time)

Requires: pip install pillow numpy fonttools brotli
"""

from __future__ import annotations

import io
from pathlib import Path

import numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PORTRAIT = ROOT / "public" / "hero-portrait.png"
WOFF2 = ROOT / "src" / "fonts" / "Anton-latin.woff2"
OUT = ROOT / "public" / "og.png"

W, H = 1200, 630

CREAM = (255, 246, 236)
CREAM_DIM = (255, 246, 236, 168)
EMBER = (255, 138, 61)

# CSS pixel crop the hero applies to the portrait (object-cover on a 4:5 box).
CROP_SIDE = 0.1125


def stops_color(alpha: np.ndarray, rgb: tuple[int, int, int]) -> np.ndarray:
    """Return an HxWx4 float layer from an alpha field."""
    layer = np.zeros((H, W, 4), dtype=np.float32)
    layer[:, :, 0], layer[:, :, 1], layer[:, :, 2] = rgb
    layer[:, :, 3] = alpha
    return layer


def radial(cx, cy, rx, ry, stops, grid):
    """stops: [(pos, (r,g,b), a), ...] with pos in gradient units (0..1+)."""
    gx, gy = grid
    d = np.sqrt(((gx - cx) / rx) ** 2 + ((gy - cy) / ry) ** 2)
    out = np.zeros((H, W, 4), dtype=np.float32)
    for i in range(len(stops) - 1):
        p0, c0, a0 = stops[i]
        p1, c1, a1 = stops[i + 1]
        m = (d >= p0) & (d < p1)
        if not m.any():
            continue
        t = ((d[m] - p0) / max(p1 - p0, 1e-6))[:, None]
        col = np.array(c0, dtype=np.float32) * (1 - t) + np.array(c1, dtype=np.float32) * t
        alpha = a0 * (1 - t[:, 0]) + a1 * t[:, 0]
        out[m, :3] = col
        out[m, 3] = alpha
    p_last, c_last, a_last = stops[-1]
    m = d >= p_last
    out[m, :3] = np.array(c_last, dtype=np.float32)
    out[m, 3] = a_last
    return out


def over(base: np.ndarray, layer: np.ndarray) -> np.ndarray:
    a = layer[:, :, 3:4]
    return base * (1 - a) + layer[:, :, :3] * a


def build_backdrop() -> np.ndarray:
    ys = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    xs = np.linspace(0, 1, W, dtype=np.float32)[None, :]
    grid = (np.broadcast_to(xs, (H, W)), np.broadcast_to(ys, (H, W)))

    # linear-gradient(178deg, #2b1509 0, #1d0d06 38%, #100805 68%, #050302 100%)
    keys = [(0.0, (0x2B, 0x15, 0x09)), (0.38, (0x1D, 0x0D, 0x06)),
            (0.68, (0x10, 0x08, 0x05)), (1.0, (0x05, 0x03, 0x02))]
    yy = np.linspace(0, 1, H, dtype=np.float32)
    img = np.zeros((H, W, 3), dtype=np.float32)
    for i in range(len(keys) - 1):
        p0, c0 = keys[i]
        p1, c1 = keys[i + 1]
        m = (yy >= p0) & (yy <= p1)
        t = ((yy[m] - p0) / (p1 - p0))[:, None]
        row = np.array(c0, dtype=np.float32) * (1 - t) + np.array(c1, dtype=np.float32) * t
        img[m] = row[:, None, :]

    img = over(img, radial(0.16, 0.02, 0.95, 0.78,
                           [(0.0, (255, 143, 66), 0.62), (0.40, (214, 92, 24), 0.26),
                            (0.72, (0, 0, 0), 0.0), (1.5, (0, 0, 0), 0.0)], grid))
    img = over(img, radial(0.88, 0.12, 0.80, 0.70,
                           [(0.0, (255, 173, 96), 0.34), (0.62, (0, 0, 0), 0.0),
                            (1.5, (0, 0, 0), 0.0)], grid))
    img = over(img, radial(0.50, 0.44, 0.46, 0.52,
                           [(0.0, (14, 10, 8), 0.98), (0.58, (12, 8, 6), 0.92),
                            (0.78, (10, 7, 5), 0.50), (0.90, (0, 0, 0), 0.0),
                            (1.5, (0, 0, 0), 0.0)], grid))
    img = over(img, radial(0.50, 0.27, 0.26, 0.24,
                           [(0.0, (255, 150, 72), 0.28), (0.55, (255, 140, 60), 0.08),
                            (0.78, (0, 0, 0), 0.0), (1.5, (0, 0, 0), 0.0)], grid))
    # vignette
    img = over(img, radial(0.50, 0.42, 1.20, 0.95,
                           [(0.42, (0, 0, 0), 0.0), (1.0, (0, 0, 0), 0.78),
                            (2.0, (0, 0, 0), 0.78)], grid))
    return img


def anton(size: int) -> ImageFont.FreeTypeFont:
    buf = io.BytesIO()
    f = TTFont(str(WOFF2))
    f.flavor = None
    f.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, size)


def tracked(draw, xy, text, font, fill, tracking=0.0, anchor_left=True):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking
    return x


def main() -> int:
    img = build_backdrop()
    canvas = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    draw = ImageDraw.Draw(canvas)

    # Eyebrow
    small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 22)
    draw.line([(72, 132), (104, 132)], fill=(255, 246, 236, 110), width=2)
    tracked(draw, (118, 120), "HI, I AM", small, CREAM_DIM, tracking=6)

    # Name
    name_font = anton(158)
    draw.text((66, 300), "SUMIT", font=name_font, fill=CREAM, anchor="ls")
    draw.text((66, 448), "DEORE", font=name_font, fill=CREAM, anchor="ls")

    # Portrait: cropped the way the hero crops it, bottom-anchored on the right.
    por = Image.open(PORTRAIT).convert("RGBA")
    pw, ph = por.size
    left = int(pw * CROP_SIDE)
    right = int(pw * (1 - CROP_SIDE))
    por = por.crop((left, 0, right, ph))
    target_h = 636
    target_w = int(por.width * target_h / por.height)
    por = por.resize((target_w, target_h), Image.LANCZOS)
    canvas.alpha_composite(por, (W - target_w + 34, H - target_h))

    draw = ImageDraw.Draw(canvas)

    # Role line
    role_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 32)
    draw.ellipse([(72, 494), (84, 506)], fill=EMBER)
    draw.text((100, 508), "Full-Stack Developer, Pune", font=role_font, fill=(255, 246, 236, 236), anchor="ls")
    url_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 21)
    draw.text((72, 576), "sumitsdeore.vercel.app", font=url_font, fill=(255, 246, 236, 130), anchor="ls")

    out = canvas.convert("RGB")
    out.save(OUT, optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)}  {out.size[0]}x{out.size[1]}  {OUT.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
