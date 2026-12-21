"""Repaint the tiled pink "cracked lips" of ep05 as a plain open mouth (dark inside, small tongue).

The scene briefs said "cracked lips" and the image model drew pink tiles that read as teeth (Zen 12-21).
Only pixels inside each mouth outline change. Default = preview sheet; --apply writes the scene files.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parents[2]
SCENES = ROOT / "videos/pastly-life/05-alexander-ink/assets/ink/scenes"
SHEET = ROOT / ".tmp/mouth_fix.jpg"
# scene, mouth centre x, y and search box width, as fractions of the picture
MOUTHS = [
    ("s01-shield", .377, .253, .085), ("s11-stride", .387, .245, .070), ("s11-stride", .706, .232, .055),
    ("s12-bank", .275, .325, .065), ("s14-camp", .286, .335, .055), ("s15-council", .261, .449, .042),
    ("s19-cart", .512, .391, .060), ("s20-halter", .547, .382, .070), ("s21-alone", .352, .369, .060),
    ("s23-flood", .765, .246, .065), ("s27-divide", .258, .467, .075), ("s27-divide", .787, .449, .045),
]
LINE = 95            # luminance under this = ink line
INSIDE = (38, 24, 26)
TONGUE = (205, 106, 100)


def repaint(img, x, y, w):
    height, width = img.shape[:2]
    half, tall = int(width*w/2), int(width*w*.42)
    cx, cy = int(x*width), int(y*height)
    box = np.s_[cy-tall:cy+tall, cx-half:cx+half]
    part = img[box].astype("f4")
    ink = part @ (.299, .587, .114) < LINE
    # The mouth = the ink outline nearest the box centre that does not run off the box, with its holes filled.
    label, count = nd.label(ink, np.ones((3, 3)))
    edge = set(np.unique(np.r_[label[0], label[-1], label[:, 0], label[:, -1]]))
    solid = [nd.binary_fill_holes(label == i) for i in range(1, count+1) if i not in edge]
    solid = [m for m in solid if m.sum() > .004*m.size]
    if not solid:
        raise ValueError("no mouth outline found")
    centre = np.array(ink.shape)/2
    shape = min(solid, key=lambda m: np.hypot(*(np.array(nd.center_of_mass(m))-centre)))
    mouth = nd.binary_erosion(shape, iterations=2)
    rows, cols = np.nonzero(mouth)
    yy, xx = np.mgrid[:mouth.shape[0], :mouth.shape[1]]
    span, mid = np.ptp(cols), cols.mean()
    # The tongue rests on the lower lip: follow the lip's own curve, smoothed.
    line = np.arange(cols.min(), cols.max()+1)
    low = np.array([np.nonzero(mouth[:, c])[0].max() if mouth[:, c].any() else np.nan for c in line])
    curve = np.polyval(np.polyfit(line[~np.isnan(low)], low[~np.isnan(low)], 3), xx)
    gap = np.ptp(np.nonzero(mouth[:, int(mid)])[0])
    rise = np.sqrt(np.clip(1-((xx-mid)/(.30*span))**2, 0, 1))*gap*.5
    lip = max(3, gap*.14)
    tongue = mouth & (yy > curve-lip-rise) & (yy < curve-lip*.6) & (rise > 0)
    soft = nd.gaussian_filter(mouth.astype("f4"), .8)[..., None]
    fill = np.where(tongue[..., None], TONGUE, INSIDE).astype("f4")
    fill = nd.gaussian_filter(fill, (.8, .8, 0))
    img[box] = np.clip(part*(1-soft)+fill*soft, 0, 255).astype("u1")
    return img[box]


def main():
    images, tiles = {}, []
    for name, *where in MOUTHS:
        path = SCENES / f"{name}.png"
        img = images.setdefault(name, np.array(Image.open(path).convert("RGB")))
        before = img.copy()
        try:
            repaint(img, *where)
        except ValueError as error:
            print("SKIPPED", name, where, error)
        height, width = img.shape[:2]
        x, y, w = where
        r = int(width*w*1.3)
        area = (int(x*width)-r, int(y*height)-int(r*.8), int(x*width)+r, int(y*height)+int(r*.8))
        tiles += [Image.fromarray(a).crop(area).resize((300, 240)) for a in (before, img)]
    sheet = Image.new("RGB", (6*300, 4*240))
    for i, tile in enumerate(tiles):
        sheet.paste(tile, (i % 6*300, i//6*240))
    sheet.save(SHEET, quality=92)
    if "--apply" in sys.argv:
        for name, img in images.items():
            Image.fromarray(img).save(SCENES / f"{name}.png")
    print("applied" if "--apply" in sys.argv else "preview", len(images), "scenes", SHEET)


if __name__ == "__main__":
    main()
