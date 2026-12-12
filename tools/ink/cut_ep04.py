"""Cut the ep04 (Pompeii) art sheets into named transparent sprites: the baker cast + the explain-card stickers.

Pose names follow script/briefs/ep04-master-baker.md order, sticker names follow card_briefs/ep04_make_sticker_briefs.py
(SHEETS = name -> drawing text, so briefs and names cannot drift). Cells come back row-major from cut_sprites.py.
A missing sticker sheet is skipped (the chain may still be running).
Run: python tools/ink/cut_ep04.py
"""
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/ink/card_briefs'))
from ep04_sticker_list import SHEETS  # noqa: E402

INK = ROOT / 'videos/pastly-life/04-pompeii-ink/assets/ink'
CUT = ROOT / 'tools/ink/cut_sprites.py'
STICKER_MERGE = 4   # = cut_ep03_stickers.MERGE: joins touching parts of one object without bridging cells

TURN6 = ['turn_front', 'turn_34', 'turn_profile', 'turn_profile_l', 'turn_34back', 'turn_back']
POSES = ['stand', 'thumbs_up', 'knead', 'oven_peel', 'carry_loaves', 'walk', 'run', 'look_sky', 'point_up', 'shrug',
         'sit_stool', 'sit_floor', 'flinch', 'cup_rattle', 'wipe_forehead', 'window_peek', 'push_door', 'doorway',
         'hold_pillow', 'pillow_on_head', 'cough', 'sleep', 'top', 'worm']
EXP = ['neutral', 'happy', 'smug', 'worried', 'nervous_smile', 'shocked', 'terrified', 'relieved', 'confused',
       'thinking', 'sad', 'determined']

# card stickmen: simple figures for explain / interrupt cards, pose order = card_briefs/ep04_make_card_baker_brief.py SHEETS
CARD_CAST = {
    'card_baker_a': ['you_stand', 'you_look_up', 'you_point_up', 'you_shrug', 'you_run', 'you_flinch', 'you_think', 'you_behind'],
    'card_behind': ['you_behind_big', 'pliny_behind_big'],
    'card_hot_stone': ['you_hold_stone', 'you_burnt', 'you_tray'],
    'card_people_b': ['you_phone', 'you_adore', 'you_sit', 'you_loaf', 'you_walk', 'today_sit', 'roman_point', 'roman_bowl'],
}
# sheet background closed in by arms / tray: seed points (share of width, height) inside each hole, checked by eye
HOLES = {
    'you_flinch': [(0.12, 0.34), (0.88, 0.25)], 'you_think': [(0.87, 0.48)],
    'you_tray': [(0.155, 0.127), (0.19, 0.35), (0.76, 0.19)],
}
NEAR_WHITE = 235   # = cut_sprites.NEAR_WHITE


def clear_holes(path, seeds):
    """Make the white area around each seed transparent."""
    im = np.array(Image.open(path).convert('RGBA'))
    white = (im[..., :3].min(-1) >= NEAR_WHITE) & (im[..., 3] > 0)
    labels, _ = ndi.label(white)
    h, w = white.shape
    for x, y in seeds:
        hit = labels[int(y * h), int(x * w)]
        if not hit:
            sys.exit(f'{path.name}: hole seed {x, y} is not on white')
        hole = ndi.binary_dilation(labels == hit, iterations=1)
        im[hole, 3] = 0
    Image.fromarray(im).save(path)


def cut(sheet, names, out, *extra):
    """Cut one sheet into exactly len(names) sprites; returns an error text or None."""
    with tempfile.TemporaryDirectory() as tmp:
        r = subprocess.run([sys.executable, '-I', str(CUT), str(sheet), tmp, 'p', str(len(names)), '--key', 'white', *extra],
                           stdin=subprocess.DEVNULL, capture_output=True, text=True)
        cells = sorted(pathlib.Path(tmp).glob('p*.png'), key=lambda p: int(p.stem[1:]))
        if r.returncode or 'WARN' in r.stdout or len(cells) != len(names):
            return f'{sheet.name}: {len(cells)} cells, want {len(names)} {r.stdout[-300:]}{r.stderr[-300:]}'
        out.mkdir(exist_ok=True)
        for cell, name in zip(cells, names):
            shutil.copyfile(cell, out / f'{name}.png')
    print(f'OK {sheet.name}: {len(names)} sprites')
    return None


def main():
    cast = [f'you_{n}' for n in TURN6 + POSES] + [f'you_exp_{n}' for n in EXP]
    bad = [cut(INK / 'sheets/master_baker.png', cast, INK / 'cast')]
    (INK / 'cast/master_baker.order.json').write_text(json.dumps(cast, indent=1), encoding='utf-8')
    for key, names in CARD_CAST.items():
        bad.append(cut(INK / 'sheets' / f'{key}.png', names, INK / 'cast_card', '--merge', str(STICKER_MERGE)))
    if not any(bad):
        for name, seeds in HOLES.items():
            clear_holes(INK / 'cast_card' / f'{name}.png', seeds)
    for key, items in SHEETS.items():
        sheet = INK / 'sheets' / f'stickers_{key}.png'
        if sheet.exists():
            bad.append(cut(sheet, list(items), INK / 'stickers', '--merge', str(STICKER_MERGE)))
        else:
            print(f'skip {key}: no sheet yet')
    bad = [b for b in bad if b]
    if bad:
        sys.exit('FAIL\n  ' + '\n  '.join(bad))


if __name__ == '__main__':
    main()
