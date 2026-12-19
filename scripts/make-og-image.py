#!/usr/bin/env python3
"""Build the Open Graph / link-preview image (1200x630) for the site.

    python3 scripts/make-og-image.py

Writes public/og.png from:
  • the hero backdrop, rebuilt from the same colours as globals.css
  • the portrait cut-out (public/hero-portrait.png, made by prepare-hero-portrait.py)
  • the Anton face from src/fonts (converted from woff2 at run time)

It mirrors the hero: warm near-black field, amber glow from the top left, thin
grid, giant frosted name (a light-to-dark alpha gradient, so the backdrop reads
through the letterforms), and the cut-out standing in front of it.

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

# The hero frames the portrait at 10:11, which crops the outer 7.06% of the
# width; the OG uses the same crop so the two images agree.
CROP_SIDE = 0.0706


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

    # linear-gradient(180deg, #17100b 0, #100a07 40%, #0b0806 70%, #080605 100%)
    keys = [(0.0, (0x17, 0x10, 0x0B)), (0.40, (0x10, 0x0A, 0x07)),
            (0.70, (0x0B, 0x08, 0x06)), (1.0, (0x08, 0x06, 0x05))]
    yy = np.linspace(0, 1, H, dtype=np.float32)
    img = np.zeros((H, W, 3), dtype=np.float32)
    for i in range(len(keys) - 1):
        p0, c0 = keys[i]
        p1, c1 = keys[i + 1]
        m = (yy >= p0) & (yy <= p1)
        t = ((yy[m] - p0) / (p1 - p0))[:, None]
        row = np.array(c0, dtype=np.float32) * (1 - t) + np.array(c1, dtype=np.float32) * t
        img[m] = row[:, None, :]

    # amber field from the upper left, warm rim behind the head, faint right edge
    img = over(img, radial(0.32, 0.04, 0.64, 0.50,
                           [(0.0, (255, 148, 70), 0.30), (0.46, (226, 100, 32), 0.10),
                            (0.74, (0, 0, 0), 0.0), (1.5, (0, 0, 0), 0.0)], grid))
    img = over(img, radial(0.70, 0.28, 0.30, 0.28,
                           [(0.0, (255, 152, 84), 0.16), (0.55, (255, 140, 60), 0.05),
                            (0.76, (0, 0, 0), 0.0), (1.5, (0, 0, 0), 0.0)], grid))
    img = over(img, radial(0.96, 0.02, 0.48, 0.42,
                           [(0.0, (255, 176, 104), 0.09), (0.70, (0, 0, 0), 0.0),
                            (1.5, (0, 0, 0), 0.0)], grid))

    # thin grid, faded toward the edges (same 132px pitch as the hero)
    pitch = 117
    mask = np.zeros((H, W), dtype=np.float32)
    mask[:, ::pitch] = 1.0
    mask[::pitch, :] = 1.0
    fade = np.clip(1.25 - np.sqrt(((xs - 0.5) / 0.75) ** 2 + ((ys - 0.3) / 0.62) ** 2), 0, 1)
    grid_alpha = (mask * fade * 0.055)[:, :, None]
    img = img * (1 - grid_alpha) + np.array(CREAM, dtype=np.float32) * grid_alpha

    # vignette
    img = over(img, radial(0.50, 0.38, 1.12, 0.88,
                           [(0.30, (0, 0, 0), 0.0), (1.0, (0, 0, 0), 0.68),
                            (2.0, (0, 0, 0), 0.68)], grid))
    return img


def anton(size: int) -> ImageFont.FreeTypeFont:
    buf = io.BytesIO()
    f = TTFont(str(WOFF2))
    f.flavor = None
    f.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, size)


def tracked(draw, xy, text, font, fill, tracking=0.0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking
    return x


def frosted_name(canvas: Image.Image, lines, font) -> None:
    """Paint the name as frosted glass: cream, but with a diagonal alpha ramp
    that runs bright at the top left to dim at the bottom right, so the warm
    backdrop shows through the letterforms exactly as it does in the hero."""
    mask = Image.new("L", canvas.size, 0)
    md = ImageDraw.Draw(mask)
    for text, baseline in lines:
        md.text((66, baseline), text, font=font, fill=255, anchor="ls")

    ys = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    xs = np.linspace(0, 1, W, dtype=np.float32)[None, :]
    # diagonal from (0.05, 0.15) to (0.62, 0.85)
    d = ((xs - 0.05) / 0.57 + (ys - 0.15) / 0.70) / 2.0
    alpha = np.clip(0.95 - 0.40 * np.clip(d, 0, 1), 0, 1)
    a = (np.asarray(mask).astype(np.float32) / 255.0) * alpha

    base = np.asarray(canvas.convert("RGB")).astype(np.float32)
    layer = np.zeros((H, W, 3), dtype=np.float32) + np.array((255, 250, 244), dtype=np.float32)
    out = base * (1 - a[:, :, None]) + layer * a[:, :, None]
    canvas.paste(Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB"))


def main() -> int:
    img = build_backdrop()
    canvas = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    draw = ImageDraw.Draw(canvas)

    # Eyebrow
    small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 22)
    draw.line([(72, 132), (104, 132)], fill=(255, 246, 236, 110), width=2)
    tracked(draw, (118, 120), "HI, I AM", small, CREAM_DIM, tracking=6)

    # Name, frosted, behind the portrait
    name_font = anton(158)
    frosted_name(canvas, [("SUMIT", 300), ("DEORE", 448)], name_font)

    # Portrait: same 10:11 crop as the hero, bottom-anchored, chest on the edge.
    por = Image.open(PORTRAIT).convert("RGBA")
    pw, ph = por.size
    left = int(pw * CROP_SIDE)
    right = int(pw * (1 - CROP_SIDE))
    por = por.crop((left, 0, right, ph))
    target_h = H
    target_w = int(por.width * target_h / por.height)
    por = por.resize((target_w, target_h), Image.LANCZOS)
    canvas.alpha_composite(por, (W - target_w + 26, H - target_h))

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
