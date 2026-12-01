"""ep03 (Brink's-Mat) thumbnails: GPT-drawn art (pipeline briefs ep03-thumb-*) + PIL text only.

Packaging v2, Zen OK 2026-12-01: T1 '3 TONS' (pairs title 2), T2 '10 DAYS' (title 1), T3 '1 MISTAKE' (title 3).
Text rule (Zen 2026-11-30): a number beats a word, max 3 words; number in yellow, word in white.
Layout helpers come from thumb_ep02 so both episodes share one text style.
"""
from pathlib import Path
from PIL import Image, ImageOps

from thumb_ep02 import W, H, PAD, WHITE, YELLOW, text_top, badge

ROOT = Path('D:/AI-video/videos/pastly-life/03-brinksmat-ink')
ART = ROOT / 'assets/thumbs_art'
OUT = ROOT / 'thumbs'


def art(name):
    return ImageOps.fit(Image.open(ART / f'{name}_art.png').convert('RGB'), (W, H), Image.LANCZOS)


def save(img, name):
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


def thumb_t1():
    # Shocked face right, vault of gold left: text column stops before the beanie.
    img = art('T1')
    text_top(img, [('3', YELLOW), ('TONS', WHITE)], PAD, int(W * 0.58), share=0.26)
    badge(img, '£26M', 'bl')
    return save(img, 'T1_3_tons')


def thumb_t2():
    # Top band is plain ceiling the full width, so the text can span it.
    img = art('T2')
    text_top(img, [('10', YELLOW), ('DAYS', WHITE)], PAD, W - 2 * PAD, share=0.21)
    return save(img, 'T2_10_days')


def thumb_t3():
    # Plain wall above the sofa and the window: full-width text.
    img = art('T3')
    text_top(img, [('1', YELLOW), ('MISTAKE', WHITE)], PAD, W - 2 * PAD, share=0.21)
    return save(img, 'T3_1_mistake')


if __name__ == '__main__':
    thumbs = [thumb_t1(), thumb_t2(), thumb_t3()]
    sheet = Image.new('RGB', (640 * 2 + 10, 365 * 2), (24, 24, 24))
    for i, t in enumerate(thumbs):
        sheet.paste(t.resize((640, 360)), ((i % 2) * 650, (i // 2) * 365))
    for i, t in enumerate(thumbs):                       # phone-size check row
        sheet.paste(t.resize((196, 110)), (650 + 20 + i * 206, 365 + 20))
    sheet.save(Path('D:/AI-video/.tmp/thumbs_ep03_sheet.jpg'), quality=90)
    print('ok', [p.name for p in sorted(OUT.glob('*.jpg'))])
