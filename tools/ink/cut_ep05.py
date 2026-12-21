"""Cut the ep05 card sheets into transparent sprites. Names come from card_briefs/ep05_make_card_briefs.py SHEETS, so briefs and names cannot drift.
card_* sheets -> assets/ink/cast_card, stickers_* sheets -> assets/ink/stickers. A sheet that is not drawn yet is skipped.
Run: python tools/ink/cut_ep05.py"""
import sys

from cut_ep04 import ROOT, STICKER_MERGE, cut
from ep05_make_card_briefs import SHEETS

MERGE = {'stickers_s1': 14}   # joins the two sandals into one pair
INK = ROOT / 'videos/pastly-life/05-alexander-ink/assets/ink'


def main():
    bad = []
    for key, items in SHEETS.items():
        sheet = INK / f'sheets/{key}.png'
        if not sheet.exists():
            print(f'skip {key}: no sheet yet')
            continue
        out = INK / ('cast_card' if key.startswith('card_') else 'stickers')
        bad.append(cut(sheet, list(items), out, '--merge', str(MERGE.get(key, STICKER_MERGE))))
    if any(bad):
        sys.exit('FAIL\n  ' + '\n  '.join(b for b in bad if b))


if __name__ == '__main__':
    main()
