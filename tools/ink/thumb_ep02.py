"""ep02 thumbnail mock-ups (same build as ep01 thumb_g.py: graded scene, big stroked text, optional cast sprite).

Text rule (Zen 2026-11-30): a number beats a word -- "SOLD X2" over "SOLD TWICE". Max 3 words, phone-readable.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path('D:/AI-video/videos/pastly-life/02-blackbeard-ink')
INK = ROOT / 'assets/ink'
OUT = ROOT / 'thumbs'
W, H = 1280, 720                      # YouTube thumbnail size
PAD = W // 32
FONT = 'C:/Windows/Fonts/ariblk.ttf'
WHITE, YELLOW, BLACK, RED = (255, 255, 255), (255, 200, 0), (0, 0, 0), (215, 25, 30)


def fit(d, text, max_w, max_h):
    size = max_h
    while size > 10:
        f = ImageFont.truetype(FONT, size)
        bb = d.textbbox((0, 0), text, font=f, stroke_width=size // 12)
        if bb[2] - bb[0] <= max_w and bb[3] - bb[1] <= max_h:
            return f, bb
        size -= 2


def shade(img, side):
    """Darken one side so the text pops (left/right horizontal ramp)."""
    mask = Image.linear_gradient('L').rotate(90 if side == 'left' else -90).resize((W, H))
    mask = mask.point(lambda v: int(v * 0.75))
    img.paste(Image.new('RGB', (W, H), BLACK), (0, 0), mask)


def make(name, scene, lines, side, sprite=None, sprite_x=0.78, sprite_h=1.05):
    img = Image.open(INK / 'scenes' / f'{scene}.png').convert('RGB').resize((W, H), Image.LANCZOS)
    shade(img, side)
    if sprite:
        sp = Image.open(INK / 'cast' / sprite).convert('RGBA')
        sp = sp.crop(sp.getbbox())
        h = int(H * sprite_h)
        sp = sp.resize((int(sp.width * h / sp.height), h), Image.LANCZOS)
        img.paste(sp, (int(W * sprite_x - sp.width / 2), int(H * 0.06)), sp)
    d = ImageDraw.Draw(img)
    col_w = int(W * 0.48)
    x0 = PAD if side == 'left' else W - PAD - col_w
    total = sum(share for _, _, share in lines)
    y = int(H * (1 - total) / 2) - 8 * len(lines)
    for text, colour, share in lines:
        f, (l, t, r, b) = fit(d, text, col_w, int(H * share))
        x = x0 - l if side == 'left' else x0 + col_w - (r - l) - l
        d.text((x, y - t), text, font=f, fill=colour, stroke_width=f.size // 12, stroke_fill=BLACK)
        y += b - t + 16
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


thumbs = [
    make('thumbA_20_vs_60', 'm5e_today_changes', [('20', WHITE, .30), ('VS 60', YELLOW, .30)], 'right'),
    make('thumbC_he_dies_today', 'm0a_navy_coming', [('HE DIES', WHITE, .24), ('TODAY.', RED, .26)], 'left',
         sprite='bb_arms_crossed.png', sprite_h=0.95),
    # Cold open says "less than a day to live"; BB toasting = he has no idea (the irony sells the click).
    make('thumbD_1_day_left', 'm1d_qar_deck', [('1 DAY', YELLOW, .32), ('LEFT', WHITE, .30)], 'left',
         sprite='bb_raise_tankard.png', sprite_h=0.95),
]
sheet = Image.new('RGB', (640, 365 * len(thumbs)), (24, 24, 24))
for i, t in enumerate(thumbs):
    sheet.paste(t.resize((640, 360)), (0, i * 365))
sheet.save(Path('D:/AI-video/.tmp/thumbs_ep02_sheet.jpg'), quality=90)
print('ok', [p.name for p in sorted(OUT.glob('*.jpg'))])
