"""Paste edited helmet crops back into the ep05 scenes (boxes from ep05_helmet_crops: CROPS, ZONE, KEEP).

The crop was enlarged to the scene size for the edit, so it is scaled back to its box. An edit model re-renders the
whole crop with a small global drift, and a 1-3 px shift turns every outline into a "change" (Opus r4: ghost double
outlines, split faces). So the edit is first ALIGNED to the original by phase correlation (whole-pixel shift, at
most MAX_SHIFT_PX), then the paste mask measures itself: pixels whose largest R/G/B difference exceeds DIFF_MIN,
grown by GROW_PX and softened, only inside the helmet ZONE (soft edge FEATHER_PX) and outside the KEEP boxes (also
soft-edged). The original scene is kept as <scene>.pre-helmet.png on the first run so a rerun never pastes over a
paste; the result is written beside it and swapped in.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
from ep05_helmet_crops import CROPS, KEEP, ZONE, gen  # noqa: E402

FEATHER_PX = 24   # soft edge of the zone and keep boxes, scene pixels
DIFF_MIN = 32     # 0-255 max-channel difference that counts as "changed"; an aligned lanczos round trip stays < 26
GROW_PX = 6       # grow the changed area so whole outlines are pasted (odd MaxFilter size = 2*GROW_PX+1)
MAX_SHIFT_PX = 12  # largest drift (scene px) accepted from the model; more = it re-framed the crop (do not paste)


def drift(orig: np.ndarray, edit: np.ndarray) -> tuple[int, int]:
    """(dy, dx) that moves `edit` onto `orig`, from the phase correlation peak of the grey images."""
    a, b = (x.mean(axis=2) - x.mean() for x in (orig, edit))
    r = np.fft.fft2(a) * np.conj(np.fft.fft2(b))
    peak = np.fft.ifft2(r / (np.abs(r) + 1e-9)).real
    dy, dx = np.unravel_index(np.argmax(peak), peak.shape)
    h, w = peak.shape
    return int(dy - h if dy > h // 2 else dy), int(dx - w if dx > w // 2 else dx)


def soft_box(h: int, w: int, x0: int, y0: int, x1: int, y1: int) -> np.ndarray:
    """1 inside the box, falling linearly to 0 over FEATHER_PX outside it."""
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.maximum(np.maximum(x0 - xx, xx - x1), np.maximum(y0 - yy, yy - y1))
    return np.clip(1 - d / FEATHER_PX, 0, 1)


def main():
    ink = gen.REPO / gen.INK
    for key, (x, y, w, h) in CROPS.items():
        crop_png, scene_png = ink / f"crops/{key.split('-')[0]}-helmet.png", ink / f"scenes/{key}.png"
        orig_png, tmp = scene_png.with_suffix(".pre-helmet.png"), scene_png.with_suffix(".paste.png")
        if not orig_png.exists():
            orig_png.write_bytes(scene_png.read_bytes())
        scene = np.asarray(Image.open(orig_png).convert("RGB")).astype(np.float32)
        orig = scene[y:y + h, x:x + w]
        # Align at the enlarged crop size (2-3x the box): a whole-pixel shift there is sub-pixel in the scene.
        big = Image.open(crop_png).convert("RGB")
        orig_big = Image.fromarray(orig.astype(np.uint8)).resize(big.size, Image.LANCZOS)
        dy, dx = drift(np.asarray(orig_big).astype(np.float32), np.asarray(big).astype(np.float32))
        scale = big.size[0] / w
        if max(abs(dy), abs(dx)) > MAX_SHIFT_PX * scale:
            raise SystemExit(f"{key}: edit drifted {dx},{dy} crop px; re-framed, not pasted")
        big = Image.fromarray(np.roll(np.asarray(big), (dy, dx), axis=(0, 1)))
        edit = np.asarray(big.resize((w, h), Image.LANCZOS)).astype(np.float32)
        changed = (np.abs(edit - orig).max(axis=2) > DIFF_MIN).astype(np.uint8) * 255
        m = Image.fromarray(changed).filter(ImageFilter.MaxFilter(2 * GROW_PX + 1)).filter(ImageFilter.GaussianBlur(3))
        alpha = np.asarray(m).astype(np.float32) / 255
        zx0, zy0, zx1, zy1 = (v - o for v, o in zip(ZONE[key], (x, y, x, y)))
        assert zx0 >= FEATHER_PX and zy0 >= FEATHER_PX and zx1 + FEATHER_PX <= w and zy1 + FEATHER_PX <= h, key
        alpha *= soft_box(h, w, zx0, zy0, zx1, zy1)
        for kx0, ky0, kx1, ky1 in KEEP[key]:
            alpha *= 1 - soft_box(h, w, kx0 - x, ky0 - y, kx1 - x, ky1 - y)
        scene[y:y + h, x:x + w] = orig * (1 - alpha[..., None]) + edit * alpha[..., None]
        Image.fromarray(scene.round().clip(0, 255).astype(np.uint8)).save(tmp)
        tmp.replace(scene_png)
        print(f"pasted {key}: drift {dx},{dy} crop px, {int((alpha > 0.5).sum())} px replaced")


if __name__ == "__main__":
    main()
