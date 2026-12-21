"""Turn the black stone under the poured water (ep05 s02, s28) into a flat dark patch of wet sand.

The image model drew the "dark wet spot" as a glossy black puck. Only that stone changes; the falling drop stays.
Preview by default; --apply writes the scene files."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parents[2]
SCENES = ROOT / "videos/pastly-life/05-alexander-ink/assets/ink/scenes"
SHEET = ROOT / ".tmp/stain.jpg"
# scene: search box around the stone, then the drop's round part: centre x, y and half width, half height (pixels)
STONES = {"s02-spill": ((632, 810, 768, 890), (691.5, 812, 15.5, 19)), "s28-stain": ((710, 474, 945, 606), (819, 497, 18.5, 17))}
WET, WETTER = (139, 88, 48), (104, 62, 33)


def repaint(img, box, drop_at):
    (x0, y0, x1, y1), (dx, dy, rx, ry) = box, drop_at
    part = img[y0:y1, x0:x1].astype("f4")
    yy, xx = np.mgrid[y0:y1, x0:x1]
    dark = (np.ptp(part, axis=-1) < 45) & (part.max(-1) < 175)
    drop = (np.hypot((xx - dx) / rx, (yy - dy) / ry) <= 1) | ((yy < dy) & (abs(xx - dx) <= rx * .8))
    label, _ = nd.label(dark & ~drop)
    stone = label == np.argmax(np.bincount(label.ravel())[1:]) + 1
    stone = nd.binary_dilation(nd.binary_fill_holes(nd.binary_closing(stone, iterations=4)), iterations=3) & ~drop
    ys, xs = np.nonzero(stone)
    u, v = (xx - x0 - xs.mean()) / (np.ptp(xs) / 2), (yy - y0 - ys.mean()) / (np.ptp(ys) / 2)
    angle = np.arctan2(v, u)
    stone |= (np.hypot((u - .12) / 1.14, (v - .06) / 1.06) <= 1) & ~drop   # also covers the stone's old shadow
    # A wobbly inner pool reads as soaked sand, not as a disc.
    pool = np.hypot(u, v) < .74 + .05 * np.sin(5 * angle) + .04 * np.sin(9 * angle + 1)
    fill = nd.gaussian_filter(np.where(pool[..., None], WETTER, WET).astype("f4"), (.8, .8, 0))
    soft = nd.gaussian_filter(stone.astype("f4"), .9)[..., None] * ~drop[..., None]
    img[y0:y1, x0:x1] = np.clip(part * (1 - soft) + fill * soft, 0, 255).astype("u1")


def main():
    sheet = Image.new("RGB", (1660, 540))
    for i, (name, (box, drop_at)) in enumerate(STONES.items()):
        path = SCENES / f"{name}.png"
        img = np.array(Image.open(path).convert("RGB"))
        repaint(img, box, drop_at)
        done = Image.fromarray(img)
        x0, y0, x1, y1 = box
        sheet.paste(done.crop((x0 - 90, y0 - 110, x1 + 90, y1 + 50)).resize((830, 540)), (i * 830, 0))
        if "--apply" in sys.argv:
            done.save(path)
    sheet.save(SHEET, quality=92)


if __name__ == "__main__":
    main()
