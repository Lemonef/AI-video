"""Cut the ep05 card sheets into transparent sprites. Names come from card_briefs/ep05_make_card_briefs.py SHEETS, so briefs and names cannot drift.
card_* sheets -> assets/ink/cast_card, stickers_* sheets -> assets/ink/stickers. A sheet that is not drawn yet is skipped.
Run: python tools/ink/cut_ep05.py"""
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

from cut_ep04 import ROOT, STICKER_MERGE, cut
from ep05_make_card_briefs import SHEETS

MERGE = {'stickers_s1': 14}   # joins the two sandals into one pair
INK = ROOT / 'videos/pastly-life/05-alexander-ink/assets/ink'


def clean_edges(path):
    """Drop the light specks of sheet paper left where the ink touches the picture edge (they shine on dark cards)."""
    img = np.array(Image.open(path).convert('RGBA'))
    paper = (img[..., 3] > 0) & (img[..., :3].min(-1) > 110) & (np.ptp(img[..., :3], axis=-1) < 30)
    label, _ = nd.label(paper)
    rim = np.unique(np.r_[label[0], label[-1], label[:, 0], label[:, -1]])
    small = [i for i in rim if i and (label == i).sum() < 80]
    if small:
        img[np.isin(label, small), 3] = 0
        Image.fromarray(img).save(path)


def dry_helmet():
    """helmet_empty without its last drop: the rim is closed over the spill (EmptyFull needs a bone-dry helmet)."""
    k, img = 4, Image.open(INK / 'stickers/helmet_empty.png').convert('RGBA')
    pixels = np.array(img)
    pixels[319:, :99, 3] = 0
    big = Image.fromarray(pixels).resize((img.width * k, img.height * k), Image.LANCZOS)
    pen = ImageDraw.Draw(big)
    at = lambda points: [(x * k, y * k) for x, y in points]
    pen.polygon(at([(98, 285), (110, 285), (124, 287), (122, 299), (112, 297), (98, 290)]), fill=(73, 53, 34, 255))
    pen.polygon(at([(88, 288), (118, 299), (110, 314), (78, 303)]), fill=(209, 162, 82, 255))
    pen.line(at([(90, 287), (103, 293), (117, 299.5)]), fill=(8, 6, 6, 255), width=6 * k, joint='curve')
    pen.line(at([(76, 306), (90, 312), (104, 317)]), fill=(8, 6, 6, 255), width=7 * k, joint='curve')
    dry = big.resize(img.size, Image.LANCZOS)
    dry.crop(dry.getbbox()).save(INK / 'stickers/helmet_dry.png')


def main():
    bad = []
    for key, items in SHEETS.items():
        sheet = INK / f'sheets/{key}.png'
        if not sheet.exists():
            print(f'skip {key}: no sheet yet')
            continue
        out = INK / ('cast_card' if key.startswith('card_') else 'stickers')
        bad.append(cut(sheet, list(items), out, '--merge', str(MERGE.get(key, STICKER_MERGE))))
    for folder in ('cast_card', 'stickers'):
        for path in (INK / folder).glob('*.png'):
            clean_edges(path)
    dry_helmet()
    if any(bad):
        sys.exit('FAIL\n  ' + '\n  '.join(b for b in bad if b))


if __name__ == '__main__':
    main()
