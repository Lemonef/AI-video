"""ep04 (Pompeii) thumbnails v3: GPT-drawn hand-drawn art (pipeline briefs ep04-thumb-v3-*) + PIL text only.

v2 rejected by Zen 2026-12-08 ("bad and ai slop"); rules: D:/second-brain/research/channels/2026-12-08-thumbnail-study-2.md
(idea-led, hand-drawn rendering, text = punchline/question in a condensed comic font).
T1 '18 HOURS LATER' (main, title "You Have 18 Hours to Escape Pompeii"): baker -> ash cast split.
T2 'JUST SMOKE?' (title "Pompeii Dies Tomorrow. You Don't Know Yet."): blissful bath, eruption in the window.
T3 "I'M SAFE" (title "Could You Survive the Day Pompeii Ended?"): pillow helmet, thumbs up, rock incoming.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

from thumb_ep02 import W, H, PAD, WHITE, YELLOW, BLACK

ROOT = Path('D:/AI-video/videos/pastly-life/04-pompeii-ink')
ART = ROOT / 'assets/thumbs_art'
OUT = ROOT / 'thumbs'
FONT = 'D:/AI-video/assets/fonts/Bangers-Regular.ttf'   # OFL, assets/fonts/Bangers-OFL.txt
STROKE = 10                                               # outline width divisor: stroke = size // STROKE


def fit(d, text, max_w, max_h):
    """Largest Bangers size whose outlined box fits max_w x max_h (self-measuring, no hand-tuned sizes)."""
    size = max_h * 2
    while size > 10:
        f = ImageFont.truetype(FONT, size)
        l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=size // STROKE)
        if r - l <= max_w and b - t <= max_h:
            return f, (l, t, r, b)
        size -= 2
    raise ValueError(text)


def words(img, parts, x0, col_w, share, y0=PAD):
    """One line of coloured words; parts = [(text, colour), ...]. Box = col_w wide, share*H tall, top-left at (x0, y0)."""
    d = ImageDraw.Draw(img)
    f, (l, t, r, b) = fit(d, ' '.join(p for p, _ in parts), col_w, int(H * share))
    x, y = x0 - l, y0 - t
    for text, colour in parts:
        d.text((x, y), text, font=f, fill=colour, stroke_width=f.size // STROKE, stroke_fill=BLACK)
        x += d.textlength(text + ' ', font=f)


def art(name):
    return ImageOps.fit(Image.open(ART / f'v3_{name}_art.png').convert('RGB'), (W, H), Image.LANCZOS)


def save(img, name):
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


def thumb_t1():
    img = art('T1')                         # top band = sky on both halves
    words(img, [('18', YELLOW), ('HOURS LATER', WHITE)], PAD, W - 2 * PAD, share=0.25)
    return save(img, 'v3_T1_18_hours_later')


def thumb_t2():
    img = art('T2')                         # top-left sky beside the eruption column
    words(img, [('JUST', WHITE), ('SMOKE?', YELLOW)], PAD, int(W * 0.6), share=0.28)
    return save(img, 'v3_T2_just_smoke')


def thumb_t3():
    img = art('T3')                         # top-left ash sky, rock sits top-centre
    words(img, [("I'M", WHITE), ('SAFE', YELLOW)], PAD, int(W * 0.42), share=0.3)
    return save(img, 'v3_T3_im_safe')


if __name__ == '__main__':
    for p in OUT.glob('*.jpg'):             # drop rejected v2 outputs from the thumbs folder
        if not p.name.startswith('v3_'):
            p.unlink()
    thumbs = [thumb_t1(), thumb_t2(), thumb_t3()]
    print('ok', [p.name for p in sorted(OUT.glob('*.jpg'))])
