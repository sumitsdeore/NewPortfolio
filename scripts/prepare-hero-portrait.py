#!/usr/bin/env python3
"""Prepare the hero portrait.

The hero composites the photo with `mix-blend-mode: screen`, so any pixel that
is not pure black adds light to the warm gradient and the photo's rectangular
frame becomes visible. This script clamps the studio background to true black
with a soft luminance ramp, so `screen` contributes nothing outside his
silhouette while hair edges stay soft instead of being cut.

Usage:  python3 scripts/prepare-hero-portrait.py
Input:  public/MyPhoto.png      (the file to swap)
Output: public/hero-portrait.png (what the hero actually renders)
"""
from PIL import Image, ImageFilter

SRC = "public/MyPhoto.png"
DST = "public/hero-portrait.png"

# Luminance clamp. Below T0 the pixel becomes black; between T0 and T1 it is
# ramped with a smoothstep so hair strands fade instead of stepping.
T0 = 16.0
T1 = 44.0


def smoothstep(edge0, edge1, x):
    if x <= edge0:
        return 0.0
    if x >= edge1:
        return 1.0
    t = (x - edge0) / (edge1 - edge0)
    return t * t * (3.0 - 2.0 * t)


def main():
    im = Image.open(SRC).convert("RGB")
    w, h = im.size

    # Blur a copy of the luminance so film grain and JPEG noise in the studio
    # background cannot push single pixels above the threshold.
    luma = im.convert("L").filter(ImageFilter.GaussianBlur(2))
    lp = luma.load()
    src = im.load()
    out = Image.new("RGB", (w, h))
    op = out.load()

    for y in range(h):
        for x in range(w):
            a = smoothstep(T0, T1, lp[x, y])
            if a <= 0.0:
                op[x, y] = (0, 0, 0)
            elif a >= 1.0:
                op[x, y] = src[x, y]
            else:
                r, g, b = src[x, y]
                op[x, y] = (int(r * a), int(g * a), int(b * a))

    out.save(DST, optimize=True)
    print(f"wrote {DST} ({w}x{h})")


if __name__ == "__main__":
    main()
