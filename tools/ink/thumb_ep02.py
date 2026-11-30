"""ep02 thumbnails v2, built to the thumbnail study (D:/second-brain/research/channels/2026-11-30-thumbnail-study.md).

Template: one HUGE emotional head (bust sprite, ~30-50% of frame), the danger visible behind it,
a brightened + saturated plate (thumb may be brighter than the graded video), 1-3 words of
white/yellow outlined text along the top, optional red number badge in a corner.
Text rule (Zen 2026-11-30): a number beats a word. Max 3 words, phone-readable.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

ROOT = Path('D:/AI-video/videos/pastly-life/02-blackbeard-ink')
INK = ROOT / 'assets/ink'
OUT = ROOT / 'thumbs'
W, H = 1280, 720                      # YouTube thumbnail size
PAD = W // 32
OUTLINE = W // 160                    # white rim around the head so it pops off the plate
FONT = 'C:/Windows/Fonts/ariblk.ttf'
WHITE, YELLOW, BLACK, RED = (255, 255, 255), (255, 200, 0), (0, 0, 0), (215, 25, 30)
POP = dict(bright=1.2, colour=1.5, contrast=1.15)   # study rule 4: bright, saturated


def fit(d, text, max_w, max_h):
    size = max_h
    while size > 10:
        f = ImageFont.truetype(FONT, size)
        bb = d.textbbox((0, 0), text, font=f, stroke_width=size // 12)
        if bb[2] - bb[0] <= max_w and bb[3] - bb[1] <= max_h:
            return f, bb
        size -= 2


def plate(scene, box=None, flip=False, bright=POP['bright'], size=(W, H)):
    """Scene plate cropped to `box` (fractions l,t,r,b), filled to `size`, brightened + saturated."""
    img = Image.open(INK / 'scenes' / f'{scene}.png').convert('RGB')
    if box:
        img = img.crop(tuple(int(v * s) for v, s in zip(box, (img.width, img.height) * 2)))
    img = ImageOps.fit(img, size, Image.LANCZOS)
    if flip:
        img = ImageOps.mirror(img)
    img = ImageEnhance.Brightness(img).enhance(bright)
    img = ImageEnhance.Color(img).enhance(POP['colour'])
    return ImageEnhance.Contrast(img).enhance(POP['contrast'])


def head(img, sprite, cx, h_share, flip=False):
    """Paste a bust sprite bottom-anchored at centre x `cx` (fraction), height = h_share * H, white rim."""
    sp = Image.open(INK / 'cast' / f'{sprite}.png').convert('RGBA')
    sp = sp.crop(sp.getbbox())
    if flip:
        sp = ImageOps.mirror(sp)
    h = int(H * h_share)
    sp = sp.resize((int(sp.width * h / sp.height), h), Image.LANCZOS)
    rim = sp.getchannel('A').filter(ImageFilter.MaxFilter(OUTLINE * 2 + 1))
    x, y = int(W * cx - sp.width / 2), H - h
    img.paste(Image.new('RGB', sp.size, WHITE), (x, y), rim)
    img.paste(sp, (x, y), sp)


def text_top(img, words, x0, col_w, share=0.24):
    """1-3 words on one line along the top edge. words = [(text, colour), ...] drawn left to right."""
    d = ImageDraw.Draw(img)
    full = ' '.join(t for t, _ in words)
    f, (l, t, r, b) = fit(d, full, col_w, int(H * share))
    x, y = x0 - l, PAD - t
    for word, colour in words:
        d.text((x, y), word, font=f, fill=colour, stroke_width=f.size // 12, stroke_fill=BLACK)
        x += d.textlength(word + ' ', font=f)


def badge(img, text, corner='bl'):
    """Red rounded number badge (study rule 7)."""
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT, H // 8)
    l, t, r, b = d.textbbox((0, 0), text, font=f)
    bw, bh = r - l + PAD, b - t + PAD // 2
    x = PAD if corner[1] == 'l' else W - PAD - bw
    y = H - PAD - bh if corner[0] == 'b' else PAD
    d.rounded_rectangle((x, y, x + bw, y + bh), radius=bh // 4, fill=RED, outline=WHITE, width=OUTLINE)
    d.text((x + PAD // 2 - l, y + PAD // 4 - t), text, font=f, fill=WHITE)


def save(img, name):
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


def thumb_d():
    # Cold open: "less than a day to live". BB toasting on the left = he has no idea; YOU do.
    img = plate('s01_deck_party', flip=True, bright=1.35)
    head(img, 'crew_exp_scared', 0.76, 0.82)
    text_top(img, [('1 DAY', YELLOW), ('LEFT', WHITE)], PAD, int(W * 0.56))
    return save(img, 'thumbD_1_day_left')


def thumb_a():
    # MrBeast-style split: our 20 (left) vs Maynard's 60 (right), scared you-face in the middle.
    img = Image.new('RGB', (W, H))
    img.paste(plate('m1d_qar_deck', box=(0.45, 0, 1, 1), size=(W // 2, H)), (0, 0))
    img.paste(plate('m1c_navy_dawn', box=(0.05, 0, 0.6, 1), size=(W // 2, H)), (W // 2, 0))
    ImageDraw.Draw(img).rectangle((W // 2 - OUTLINE, 0, W // 2 + OUTLINE, H), fill=WHITE)
    head(img, 'crew_exp_scared', 0.5, 0.62)
    d = ImageDraw.Draw(img)
    for txt, colour, cx in (('20', WHITE, 0.25), ('60', RED, 0.75)):
        f, (l, t, r, b) = fit(d, txt, W // 3, int(H * 0.34))
        d.text((int(W * cx) - (r - l) // 2 - l, PAD - t), txt, font=f, fill=colour,
               stroke_width=f.size // 12, stroke_fill=BLACK)
    f, (l, t, r, b) = fit(d, 'VS', W // 8, H // 7)
    d.text((W // 2 - (r - l) // 2 - l, PAD * 3 - t), 'VS', font=f, fill=YELLOW, stroke_width=f.size // 12,
           stroke_fill=BLACK)
    return save(img, 'thumbA_20_vs_60')


def thumb_c():
    # Title says he dies today; the picture shows why: the navy is already coming and BB is grinning.
    img = plate('m0a_navy_coming', flip=True, bright=1.45)   # flipped: near sloop lands left, clear of BB
    head(img, 'bb_exp_angry_grin', 0.8, 0.72)
    text_top(img, [("THEY'RE", WHITE), ('COMING', YELLOW)], PAD, int(W * 0.62), share=0.17)
    badge(img, '1718', 'bl')
    return save(img, 'thumbC_he_dies_today')


thumbs = [thumb_d(), thumb_a(), thumb_c()]
sheet = Image.new('RGB', (640 * 2 + 10, 365 * 2), (24, 24, 24))
for i, t in enumerate(thumbs):
    sheet.paste(t.resize((640, 360)), ((i % 2) * 650, (i // 2) * 365))
sheet.paste(thumbs[0].resize((210, 118)), (650 + 20, 365 + 20))   # phone-size check
sheet.save(Path('D:/AI-video/.tmp/thumbs_ep02_sheet.jpg'), quality=90)
print('ok', [p.name for p in sorted(OUT.glob('*.jpg'))])
