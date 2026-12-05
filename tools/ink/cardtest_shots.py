"""Seven standalone explain-card experiments for the InkCardTest composition."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_ep02_min1_shots as m1  # shared stage tokens and shot DSL
import ep03_full_shots as e3  # shared ep03 asset root and explain-card tokens
import card_lint  # shared real-font text measure

ROOT = m1.ROOT
OUT = ROOT / 'engine/ink/parts/shots_cardtest/test.json'
STAGE_W, STAGE_H, LABEL = e3.STAGE_W, e3.STAGE_H, e3.LABEL
FPS = 30
CARD_SECONDS = 3
CARD_FRAMES = CARD_SECONDS * FPS
N_CARDS = 7
CARD_AT = 0
BEAN_POP_FRAMES = 8
GRID_STEP_FRAMES = 2
HUGE_FILL = .85                        # playbook: a huge number fills the card width
GRID_COLS, GRID_ROWS = 6, 4           # = COLS_MAX / ROWS_MAX in engine/ink/parts/layouts/gridLayout.ts, change together
GRID_ODD = GRID_COLS * GRID_ROWS * 2 // 3   # the circled cell (engine draws the red circle round the odd item)
GRID_ODD_ICON = 'coin'                # odd icon must differ from the grid icon (engine rule)
SAFE = STAGE_H * .05
CENTRE_X, CENTRE_Y = STAGE_W / 2, STAGE_H / 2
LEFT_X, RIGHT_X = STAGE_W * .3, STAGE_W * .7
TOP_Y, BOTTOM_Y = STAGE_H * .18, STAGE_H * .84
GRID_TOP, GRID_BOTTOM = STAGE_H * .30, STAGE_H - SAFE    # free band under the T5 headline
GRID_PITCH = (GRID_BOTTOM - GRID_TOP) / GRID_ROWS
INK = 'ink/stickers'
GOLD_BAR = f'{INK}/gold_bar.png'
VAN = f'{INK}/removal_van.png'
BEANS = f'{INK}/bean_can.png'
BLUESCREEN = 'ink/cards/card-bluescreen.png'
FAMILY_TREE = 'ink/cards/card-familytree.png'


def sprite(src, x, y, h, at=0):
    assert (e3.ASSETS / src).exists(), f'missing cardtest asset {src}'
    return {'t': 'sprite', 'src': src, 'x': x, 'y': y, 'h': h, 'at': at}


def sprite_half_w(src, h):
    """Half the drawn width of a sprite fitted to height h (engine: width capped by SPRITE_BOX_W)."""
    from PIL import Image
    pw, ph = Image.open(e3.ASSETS / src).size
    return min(m1.SPRITE_BOX_W, h * pw / ph) / 2


def huge_size(text, font=None):
    """Font size that makes text fill HUGE_FILL of the safe width (real measure of the face used is linear in size)."""
    return LABEL * HUGE_FILL * (STAGE_W - 2 * SAFE) / card_lint.text_w(text, LABEL, font)


def words(text, x, y, size, at=0, font=None):
    return {'t': 'words', 'text': text, 'x': x, 'y': y, 'size': size, 'at': at, **({'font': font} if font else {})}


def shot(index, bg, els, cam=None):
    f0 = index * CARD_FRAMES
    result = {'f0': f0, 'f1': f0 + CARD_FRAMES, 'bg': bg, 'els': els}
    if cam:
        result['cam'] = cam
    return result


def build():
    number_size = huge_size('6:40 AM', 'marker')
    corner_h = STAGE_H * .13
    subject_h = STAGE_H * .42
    pair_h = STAGE_H * .30
    return [
        shot(0, {'card': True, 'tone': 'cream'}, [
            words('6:40 AM', CENTRE_X, STAGE_H * .36, number_size, CARD_AT, 'marker'),
            sprite(VAN, CENTRE_X, STAGE_H * .80, STAGE_H * .14, CARD_AT),
        ]),
        shot(1, {'card': True}, [
            words('3 TONS?', CENTRE_X, CENTRE_Y, LABEL * 1.6, CARD_AT),
            sprite(GOLD_BAR, STAGE_W - SAFE - sprite_half_w(GOLD_BAR, corner_h), SAFE + corner_h, corner_h, CARD_AT),
            sprite(VAN, SAFE + sprite_half_w(VAN, corner_h), STAGE_H - SAFE, corner_h, CARD_AT),
        ]),
        shot(2, {'card': True, 'tone': 'mustard'}, [
            sprite(GOLD_BAR, CENTRE_X, STAGE_H * .63, subject_h, CARD_AT),
            words('1 BAR', CENTRE_X, STAGE_H * .84, LABEL, CARD_AT),
        ]),
        shot(3, {'card': True, 'tone': 'mustard'}, [
            sprite(GOLD_BAR, LEFT_X, STAGE_H * .63, pair_h, CARD_AT),
            words('=', CENTRE_X, CENTRE_Y, LABEL * 2, CARD_AT),
            sprite(BEANS, RIGHT_X, STAGE_H * .63, pair_h, BEAN_POP_FRAMES),
            words('1 BAR', LEFT_X, STAGE_H * .84, LABEL, CARD_AT),
            words('1 CAN OF BEANS', RIGHT_X, STAGE_H * .84, LABEL, CARD_AT),
        ]),
        shot(4, {'card': True, 'tone': 'mustard'}, [
            {'t': 'grid', 'x': CENTRE_X, 'y': (GRID_TOP + GRID_BOTTOM) / 2, 'w': GRID_PITCH * GRID_COLS,
             'icon': 'goldbar', 'cols': GRID_COLS, 'rows': GRID_ROWS,
             'odd': {'index': GRID_ODD, 'icon': GRID_ODD_ICON}, 'at': CARD_AT, 'step': GRID_STEP_FRAMES},
            words('THOUSANDS', CENTRE_X, TOP_Y, LABEL * 1.6, CARD_AT),
        ]),
        shot(5, {'plate': BLUESCREEN, 'zoom': [1.0, 1.05], 'clean': True}, []),
        shot(6, {'plate': FAMILY_TREE, 'zoom': [1.0, 1.05]}, []),
    ]


def main():
    shots = build()
    part = {'part': 'cardtest', 'f0': 0, 'f1': N_CARDS * CARD_FRAMES, 'shots': shots}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(part, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
