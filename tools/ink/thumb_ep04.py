"""ep04 (Pompeii) thumbnails: GPT-drawn art (pipeline briefs ep04-thumb-*) + PIL text only.

Packaging v2 (multi_ai critique 2026-12-07, packaging/v1-concepts.md):
T2 '18 HOURS' (main, title "You Have 18 Hours to Escape Pompeii"), T1 '1 DAY LEFT' (title "Pompeii Dies Tomorrow.
You Don't Know Yet."), T3 'A PILLOW?' (title "Could You Survive the Day Pompeii Ended?").
Text rule (Zen 2026-11-30): a number beats a word, max 3 words; number in yellow, word in white.
Layout helpers come from thumb_ep02 so all episodes share one text style.
"""
from pathlib import Path
from PIL import Image, ImageOps

from thumb_ep02 import W, H, PAD, WHITE, YELLOW, text_top

ROOT = Path('D:/AI-video/videos/pastly-life/04-pompeii-ink')
ART = ROOT / 'assets/thumbs_art'
OUT = ROOT / 'thumbs'
SHARE = 0.21          # text height share; same as ep03 full-width tops (art keeps the top ~25% plain)


def art(name):
    return ImageOps.fit(Image.open(ART / f'{name}_art.png').convert('RGB'), (W, H), Image.LANCZOS)


def save(img, name):
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


def thumb_t1():
    img = art('T1')
    text_top(img, [('1', YELLOW), ('DAY LEFT', WHITE)], PAD, W - 2 * PAD, share=SHARE)
    return save(img, 'T1_1_day_left')


def thumb_t2():
    img = art('T2')
    text_top(img, [('18', YELLOW), ('HOURS', WHITE)], PAD, W - 2 * PAD, share=SHARE)
    return save(img, 'T2_18_hours')


def thumb_t3():
    img = art('T3')
    text_top(img, [('A', WHITE), ('PILLOW?', YELLOW)], PAD, W - 2 * PAD, share=SHARE)
    return save(img, 'T3_a_pillow')


if __name__ == '__main__':
    thumbs = [thumb_t2(), thumb_t1(), thumb_t3()]
    sheet = Image.new('RGB', (640 * 2 + 10, 365 * 2), (24, 24, 24))
    for i, t in enumerate(thumbs):
        sheet.paste(t.resize((640, 360)), ((i % 2) * 650, (i // 2) * 365))
    for i, t in enumerate(thumbs):                       # phone-size check row
        sheet.paste(t.resize((196, 110)), (650 + 20 + i * 206, 365 + 20))
    Path('D:/AI-video/.tmp').mkdir(exist_ok=True)
    sheet.save(Path('D:/AI-video/.tmp/thumbs_ep04_sheet.jpg'), quality=90)
    print('ok', [p.name for p in sorted(OUT.glob('*.jpg'))])
