"""Cut the white paper away around a card plate so the drawing can sit on any card colour.

Only paper connected to a seed point goes; white inside outlines (faces, screens, sheets) stays.
Run:  python tools/ink/ep04_plate_cut.py <plate.png> <out.png> [--seed 0.5,0.4 ...] [--biggest]
  --seed     where paper starts, as a share of width,height (default: the four corners)
  --biggest  keep only the biggest drawn piece and crop to it
"""
import argparse

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

PAPER_TOLERANCE = 40
KEY = (255, 0, 255)
CORNERS = ["0,0", "1,0", "0,1", "1,1"]

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("out")
ap.add_argument("--seed", nargs="+", default=CORNERS)
ap.add_argument("--biggest", action="store_true")
a = ap.parse_args()

plate = Image.open(a.src).convert("RGB")
flood = plate.copy()
w, h = plate.size
for seed in a.seed:
    x, y = (float(v) for v in seed.split(","))
    ImageDraw.floodfill(flood, (min(w - 1, int(x * w)), min(h - 1, int(y * h))), KEY, thresh=PAPER_TOLERANCE)
keep = (np.asarray(flood) != np.array(KEY)).any(axis=2)
box = None
if a.biggest:
    label, n = ndimage.label(keep)
    keep = label == 1 + int(np.argmax(ndimage.sum(keep, label, range(1, n + 1))))
    ys, xs = np.where(keep)
    box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
alpha = Image.fromarray((keep * 255).astype("uint8")).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
plate.putalpha(alpha)
plate = plate.crop(box) if box else plate
plate.save(a.out)
print(a.out, plate.size)
