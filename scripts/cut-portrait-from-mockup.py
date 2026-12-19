#!/usr/bin/env python3
"""Cut the hero portrait out of the reference mockup.

    python3 scripts/cut-portrait-from-mockup.py /path/to/mockup.jpg

The studio photo in the reference mockup (dark shirt, warm rim light) is the
portrait the site now uses, so the asset is derived from the mockup itself
instead of asking for another file.

Steps, all deterministic:
  • crop the region of the mockup that contains him, with margin on every side
  • segment with rembg (isnet-general-use) to get a real alpha matte
  • drop the faint JPG mist the matte leaves outside his silhouette
  • trim to the silhouette (10px pad) so the frame is exactly his body
  • upscale to 1600px wide with LANCZOS and a light unsharp on colour only,
    leaving the alpha untouched

Source: the mockup is 2293x1289; his silhouette is 1343x1131 in it, so the
1600px asset is a 1.19x upscale. At the size the hero renders him (about 880
CSS px wide at 1440x900) that is still oversampled on a 1x display.

Requires: pip install rembg onnxruntime pillow numpy
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "hero-portrait.png"

# Region of the mockup that contains him, generous on every side.
BOX = (580, 30, 2293, 1289)
# Anything fainter than this in the matte is compression mist, not him.
MIST = 18
PAD = 10
TARGET_W = 1600


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: cut-portrait-from-mockup.py <mockup.jpg>", file=sys.stderr)
        return 2

    mock = Image.open(sys.argv[1]).convert("RGB")
    crop = mock.crop(BOX)
    cut = remove(crop, session=new_session("isnet-general-use"), alpha_matting=False)

    arr = np.array(cut).astype(np.float32)
    alpha = np.where(arr[:, :, 3] < MIST, 0, arr[:, :, 3])
    arr[:, :, 3] = alpha

    ys, xs = np.where(alpha > 40)
    box = (
        int(max(xs.min() - PAD, 0)),
        int(max(ys.min() - PAD, 0)),
        int(min(xs.max() + PAD, cut.width)),
        int(min(ys.max() + PAD, cut.height)),
    )
    trimmed = Image.fromarray(arr.astype(np.uint8), "RGBA").crop(box)

    height = int(round(trimmed.height * TARGET_W / trimmed.width))
    up = trimmed.resize((TARGET_W, height), Image.LANCZOS)
    rgb = up.convert("RGB").filter(ImageFilter.UnsharpMask(radius=1.1, percent=55, threshold=2))
    out = Image.merge("RGBA", (*rgb.split(), up.split()[3]))
    out.save(OUT, optimize=True)

    print(f"wrote {OUT.relative_to(ROOT)}  {out.size[0]}x{out.size[1]}  {OUT.stat().st_size} bytes")
    print(f"  source crop {crop.size[0]}x{crop.size[1]} -> silhouette {trimmed.size[0]}x{trimmed.size[1]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
