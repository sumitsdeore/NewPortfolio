#!/usr/bin/env python3
"""Turn the raw portrait into the cut-out the hero renders.

    python3 scripts/prepare-hero-portrait.py

Reads   public/MyPhoto.png   (the swap point: replace this file, then rerun)
Writes  public/hero-portrait.png  (RGBA, transparent outside the subject)

Why a real alpha cut-out instead of a luminance key or blend mode: the studio
background behind the subject is nearly as dark as his hair, so no luma
threshold can separate them, and a blend mode lets the giant name show through
the darker parts of the subject. A segmentation model gives a true matte, and
the hero then paints him normally at full opacity.

Requires: pip install rembg onnxruntime pillow numpy
The model (isnet-general-use, ~179 MB) downloads once on first run into ~/.u2net.
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "MyPhoto.png"
OUT = ROOT / "public" / "hero-portrait.png"

MODEL = "isnet-general-use"

# Alpha clean-up: anything at or below LO is background, anything at or above HI
# is solid subject; the band between keeps the anti-aliased edge.
LO, HI = 0.04, 0.96

# Where his body runs past the edge of the photograph, the cut-out has to
# dissolve instead of stopping in a hard line. These are the only soft fades,
# and all of them live at the frame borders, well outside his face and hair:
#   • sides: the hero frames the photo 4:5, which crops the outer 11.25% of the
#     width, so the fade reaches zero exactly at the visible boundary.
#   • bottom: none. The hero lets his chest run off the frame edge, so a
#     dissolve there would only leave a pale band above the cut.
# Fractions of the width/height.
CROP_SIDE = 0.1125  # matches object-cover on a 4:5 frame
SIDE_RAMP = 0.14    # width of the dissolve, inward from the crop boundary
SIDE_FROM = 0.52    # side dissolve only applies below here (his shoulders)
SIDE_TO = 0.64     # ...and is at full strength from here down
BOTTOM_START = 1.0  # no bottom dissolve: the hero runs his chest off the frame edge


def smoothstep(t: np.ndarray) -> np.ndarray:
    t = np.clip(t, 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def main() -> int:
    if not SRC.exists():
        print(f"missing {SRC}", file=sys.stderr)
        return 1

    try:
        from rembg import new_session, remove
    except ImportError:
        print(
            "rembg is not installed. Run: pip install rembg onnxruntime",
            file=sys.stderr,
        )
        return 1

    photo = Image.open(SRC).convert("RGB")
    cut = remove(photo, session=new_session(MODEL), alpha_matting=False)
    rgba = np.array(cut).astype(np.float32) / 255.0
    h, w = rgba.shape[:2]

    a = smoothstep((rgba[:, :, 3] - LO) / (HI - LO))

    x = np.arange(w, dtype=np.float32) / max(w - 1, 1)
    y = np.arange(h, dtype=np.float32) / max(h - 1, 1)

    # Sides: 0 at the visible crop boundary, 1 once SIDE_RAMP further in.
    # Weighted so it only bites on the shoulders: above SIDE_FROM his hair sits
    # well inside the frame, and fading it there would let the name show through.
    left = smoothstep((x - CROP_SIDE) / SIDE_RAMP)
    right = 1.0 - smoothstep((x - (1.0 - CROP_SIDE - SIDE_RAMP)) / SIDE_RAMP)
    side = np.minimum(left, right)
    side_weight = smoothstep((y - SIDE_FROM) / (SIDE_TO - SIDE_FROM))
    side = 1.0 - side_weight[:, None] * (1.0 - side)[None, :]
    # Bottom: 0 at the frame edge, 1 by BOTTOM_START (1.0 = no dissolve).
    if BOTTOM_START < 1.0:
        bottom = 1.0 - smoothstep((y - BOTTOM_START) / (1.0 - BOTTOM_START))
        a *= bottom[:, None]
    a *= side

    rgba[:, :, 3] = np.clip(a, 0.0, 1.0)
    out = Image.fromarray((rgba * 255.0 + 0.5).astype(np.uint8), mode="RGBA")
    out.save(OUT, optimize=True)

    solid = float((a > 0.99).mean())
    clear = float((a == 0.0).mean())
    soft = float(((a > 0.0) & (a < 0.99)).mean())
    print(f"wrote {OUT.relative_to(ROOT)}  {out.size[0]}x{out.size[1]}")
    print(f"  solid {solid:.1%}  transparent {clear:.1%}  edge {soft:.1%}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
