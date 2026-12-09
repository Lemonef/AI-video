"""ep04 (Pompeii) thumbnails v5: GPT-drawn art (pipeline briefs ep04-thumb-v5-*) + PIL text only.

v5 (Zen 2026-12-09 on v4 "too plain, doesn't tell the story, make them question"): clean stickman lines kept, eruption +
fleeing locals + exaggerated acting in frame, text = a question. Titles: 04-pompeii-ink/packaging/v1-concepts.md v5.
T1 'JUST SMOKE?' (main, "Why Didn't Pompeii Just Leave?"): selling bread while Vesuvius explodes behind.
T2 'WILL THIS WORK?' ("You Live in Pompeii. The Mountain Just Exploded."): pillow helmet, big rock incoming.
T3 'WHY STAY?' ("Your Last Day in Pompeii Started Completely Normal"): shrug -> ash cast split.

History: v4 (calm, plain) and v3 rejected by Zen 2026-12-09 ("look very ai and loud"): true stickman head, plain sky, upright channel font.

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
from thumb_ep02 import FONT                               # channel font (Arial Black), upright like ep02/ep03
STROKE = 12                                               # outline divisor, same as thumb_ep02 (size // 12)


def fit(d, text, max_w, max_h):
    """Largest font size whose outlined box fits max_w x max_h (self-measuring, no hand-tuned sizes)."""
    size = max_h * 2
    while size > 10:
        f = ImageFont.truetype(FONT, size)
        l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=size // STROKE)
        if r - l <= max_w and b - t <= max_h:
            return f, (l, t, r, b)
        size -= 2
    raise ValueError(text)


def words(img, parts, x0, col_w, share, y0=PAD, size=None):
    """One line of coloured words; parts = [(text, colour), ...]. Box = col_w wide, share*H tall, top-left at (x0, y0).
    size forces one font size (stack() uses it so every row matches)."""
    d = ImageDraw.Draw(img)
    text = ' '.join(p for p, _ in parts)
    if size:
        f = ImageFont.truetype(FONT, size)
        l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=size // STROKE)
    else:
        f, (l, t, r, b) = fit(d, text, col_w, int(H * share))
    x, y = x0 - l, y0 - t
    for text, colour in parts:
        d.text((x, y), text, font=f, fill=colour, stroke_width=f.size // STROKE, stroke_fill=BLACK)
        x += d.textlength(text + ' ', font=f)
    return y0 + (b - t)                     # bottom edge, so callers can stack lines


def stack(img, rows, x0, col_w, share, y0=PAD):
    """Several lines in one column, ONE font size (the largest that fits every row in its equal slice of share*H)."""
    d = ImageDraw.Draw(img)
    size = min(fit(d, ' '.join(p for p, _ in parts), col_w, int(H * share / len(rows)))[0].size for parts in rows)
    y = y0
    for parts in rows:
        y = words(img, parts, x0, col_w, share, y0=y, size=size) + PAD // 3


LIVE = ('v5_', 'v6_', 'v7_', 'v8_', 'v9_', 'v10_', 'v12_', 'v14_', 'v15_', 'v15b_', 'v15c_', 'v16_', 'v17_')                     # versions still in front of Zen; older jpgs get dropped


def art(name, ver='v5'):
    return ImageOps.fit(Image.open(ART / f'{ver}_{name}_art.png').convert('RGB'), (W, H), Image.LANCZOS)


def save(img, name):
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f'{name}.jpg', quality=92)
    return img


def thumb_t1():
    img = art('T1')                         # top-left calmer sky (brief keeps it free)
    words(img, [('JUST', WHITE), ('SMOKE?', YELLOW)], PAD, int(W * 0.55), share=0.25)
    return save(img, 'v5_T1_just_smoke')


def thumb_t2():
    img = art('T2')                         # top-left grey sky, rock sits top-centre
    words(img, [('WILL THIS', WHITE), ('WORK?', YELLOW)], PAD, int(W * 0.55), share=0.22)
    return save(img, 'v5_T2_will_this_work')


def thumb_t3():
    img = art('T3')                         # top band = sky on both halves of the split
    words(img, [('WHY', WHITE), ('STAY?', YELLOW)], PAD, int(W * 0.6), share=0.25)
    return save(img, 'v5_T3_why_stay')


def thumb_v6():
    """v6: Zen's 'not too bad' v3 split (baker -> ash cast) redrawn channel-clean."""
    img = art('T1', 'v6')                   # top band = sky on both halves
    words(img, [('18', YELLOW), ('HOURS LATER', WHITE)], PAD, W - 2 * PAD, share=0.22)
    return save(img, 'v6_T1_18_hours_later')


def thumb_v7_t1():
    """v7 half-face (study 3: tight crop); left 38% kept plain for a stacked column."""
    img = art('T1', 'v7')
    stack(img, [[('18', YELLOW)], [('HOURS', WHITE)], [('LATER', WHITE)]], PAD, int(W * 0.36), share=0.8)
    return save(img, 'v7_T1_half_face')


def thumb_v7_t2():
    img = art('T2', 'v7')                   # right 35% plain
    stack(img, [[('A', WHITE)], [('PILLOW?', YELLOW)]], int(W * 0.57), int(W * 0.43) - PAD, share=0.6, y0=int(H * 0.2))
    return save(img, 'v7_T2_pillow')


def thumb_v7_t3():
    img = art('T3', 'v7')                   # top-left plain sky
    words(img, [('JUST', WHITE), ('SMOKE?', YELLOW)], PAD, int(W * 0.58), share=0.26)
    return save(img, 'v7_T3_bread_volcano')


def thumb_v8():
    """v8 crazy-contrast split (Zen 12-09 Roblox refs): a label on each side, normal value -> dramatic value."""
    img = art('T1', 'v8')
    half = W // 2 - 2 * PAD                 # each label fits inside its own half
    words(img, [('NOON', WHITE)], PAD, half - PAD, share=0.16)   # eruption ~1 pm, surges ~7 am: noon + 18 h (facts T4-T8)
    words(img, [('+18 HOURS', YELLOW)], W // 2 + 2 * PAD, half - PAD, share=0.16)
    return save(img, 'v8_T1_crazy_split')


def thumb_v9():
    """v9 uneven split (Zen 12-09: worse side ~2/3, exaggerated); small label on the calm strip, big one on the disaster side."""
    img = art('T1', 'v9')
    split = int(W * 0.34)                   # diagonal divider sits ~38% top / ~30% bottom of the width (brief)
    words(img, [('NOON', WHITE)], PAD, split - 2 * PAD, share=0.12)
    words(img, [('+18 HOURS', YELLOW)], split + 3 * PAD, W - split - 4 * PAD, share=0.17)
    return save(img, 'v9_T1_uneven_split')


RED = (235, 40, 40)                         # disaster-side label colour (Roblox refs: red on dark)


def thumb_v10(right='BURIED'):
    """v10 POMPEII split (Zen 12-09: needs 'Pompeii', NOON/+18 HOURS not it). Divider runs ~50% top -> ~0% bottom-left,
    so the left label sits in the top-left sky and the big word on the dark top-middle."""
    img = art('T1', 'v10')
    words(img, [('POMPEII', WHITE)], PAD, int(W * 0.36), share=0.13)
    words(img, [(right, RED)], int(W * 0.5), int(W * 0.5) - 2 * PAD, share=0.22, y0=int(H * 0.2))
    return save(img, f'v10_T1_pompeii_{right.lower()}')


def thumb_v12(n='T1', ver='v12'):
    """Face-off: volcano erupts left, calm Pompeii baker right. Question sits on the dark slope, bottom-left."""
    img = art(n, ver)
    share = 0.2
    if n == 'T2':                           # T2 face fills the left; the empty sky is top-right
        words(img, [('JUST', WHITE), ('SMOKE?', YELLOW)], int(W * 0.5), int(W * 0.5) - PAD, share)
    else:                                   # T1 cloud fills the top; the dark slope is bottom-left
        words(img, [('JUST', WHITE), ('SMOKE?', YELLOW)], PAD, int(W * 0.55), share, y0=H - PAD - int(H * share))
    return save(img, f'{ver}_{n}_just_smoke')


def thumb_v14(ver='v14'):
    """v10 split redrawn with the true stickman (Zen 12-09); the big cap reaches 0.21H, so BURIED sits above it at the top."""
    img = art('T1', ver)
    words(img, [('POMPEII', WHITE)], PAD, int(W * 0.36), share=0.13)
    words(img, [('BURIED', RED)], int(W * 0.52), int(W * 0.48) - PAD, share=0.17)
    return save(img, f'{ver}_T1_pompeii_buried')


# v16 split geometry, as fractions of W/H. The AFTER art (v14) slides right by SHIFT so the BEFORE panel gets room;
# The new divider must sit RIGHT of v14's own old divider (0.50W top -> 0.00W bottom, +SHIFT) so no old BEFORE scenery
# leaks in, and LEFT of the buried baker (cap ~0.44W at 0.3H, left hand ~0.28W at 0.75H, both +SHIFT).
SHIFT = 0.12                # AFTER art offset; crops 0.12W of its right edge (columns + sky only)
DIV_TOP, DIV_BOT = 0.64, 0.22
DIV_W = PAD // 2            # white divider stroke, same family as the v10-v15 art's divider


def thumb_v16():
    """Before/after split composited in code: v16 BEFORE panel left, v14 AFTER art (shifted) right."""
    before, after = art('L', 'v16'), art('T1', 'v14')
    img = before.copy()
    img.paste(after, (int(W * SHIFT), 0))
    mask = Image.new('L', (W, H), 0)
    poly = [(0, 0), (int(W * DIV_TOP), 0), (int(W * DIV_BOT), H), (0, H)]
    ImageDraw.Draw(mask).polygon(poly, fill=255)
    img.paste(before, (0, 0), mask)
    d = ImageDraw.Draw(img)
    d.line([poly[1], poly[2]], fill=BLACK, width=DIV_W + 8)
    d.line([poly[1], poly[2]], fill=WHITE, width=DIV_W)
    arrow(d)
    words(img, [('POMPEII', WHITE)], PAD, int(W * 0.38), share=0.13)
    words(img, [('BURIED', RED)], int(W * 0.56), int(W * 0.44) - PAD, share=0.17)
    return save(img, 'v16_T1_pompeii_buried')


ARROW = dict(x0=0.40, x1=0.565, y=0.355, shaft=0.10, head=0.24)   # fractions of W/H; head covers v14's arrow stub at ~0.51W


def arrow(d):
    """Straight red arrow BEFORE -> AFTER across the divider, black outline like the words."""
    x0, x1, y = W * ARROW['x0'], W * ARROW['x1'], H * ARROW['y']
    s, h = H * ARROW['shaft'] / 2, H * ARROW['head'] / 2
    neck = x1 - h * 1.1
    pts = [(x0, y - s), (neck, y - s), (neck, y - h), (x1, y), (neck, y + h), (neck, y + s), (x0, y + s)]
    d.polygon(pts, fill=RED, outline=BLACK, width=PAD // 4)


TOP_SHADE = 0.6             # v15b: max darkening behind BURIED, so lightning stops cutting the letters


def thumb_v15b():
    """v15 kept as-is (Zen 12-09: 'almost good, just change a bit in right top, why you move the line'): only the top-right
    changes. BURIED slightly smaller, sitting in the corner clear of the cap, on a soft dark fade."""
    img = art('T1', 'v15')
    shade = Image.new('L', (W, H), 0)
    band = int(H * 0.24)
    for y in range(band):                   # fade from TOP_SHADE at the top edge to 0 at the band bottom
        ImageDraw.Draw(shade).line([(int(W * 0.5), y), (W, y)], fill=int(255 * TOP_SHADE * (1 - y / band)))
    img.paste(Image.new('RGB', (W, H), BLACK), (0, 0), shade)
    words(img, [('POMPEII', WHITE)], PAD, int(W * 0.36), share=0.13)
    words(img, [('BURIED', RED)], int(W * 0.55), int(W * 0.45) - PAD, share=0.15)
    return save(img, 'v15b_T1_pompeii_buried')


# v15c: v15 kept, ONLY the BEFORE triangle refilled with the v16 BEFORE art (Zen 12-09: "right up means the before thingy").
# v15's divider (measured on the art): (0.49W, 0) -> (0, 0.96H); the mask stops just inside it so the white line stays.
V15_DIV = (0.49, 0.96)
BEFORE_SCALE = 0.52         # v16 head is 0.335W at scale 1; 0.21W fits inside the triangle at the chosen centre
BEFORE_HEAD = (0.227, 0.574)    # v16 head centre, fractions of the v16 art
BEFORE_AT = (0.12, 0.5)         # where that head centre lands in the thumb
BEFORE_KEEP = 0.405             # fraction of the v16 art width kept (head + cap; stops before the thumb and clouds)


def before_panel():
    """The v16 BEFORE art scaled into a full W x H layer: sky colour above, the bottom row (shirt + apron) stretched below,
    so the torso just keeps going down past the art's bottom edge."""
    src = art('L', 'v16')
    sw, sh = int(W * BEFORE_SCALE), int(H * BEFORE_SCALE)
    small = src.resize((sw, sh), Image.LANCZOS)
    ox = int(W * BEFORE_AT[0] - sw * BEFORE_HEAD[0])
    oy = int(H * BEFORE_AT[1] - sh * BEFORE_HEAD[1])
    layer = Image.new('RGB', (W, H), small.getpixel((sw // 2, 2)))        # sky colour
    keep = int(sw * BEFORE_KEEP)            # only the baker; the clouds right of him leak past the divider otherwise
    layer.paste(small.crop((0, 0, keep, sh)), (ox, oy))
    row = small.crop((0, sh - 1, keep, sh)).resize((keep, max(1, H - (oy + sh))))
    layer.paste(row, (ox, oy + sh))
    return layer


def thumb_v15c():
    img = art('T1', 'v15')
    mask = Image.new('L', (W, H), 0)
    ImageDraw.Draw(mask).polygon([(0, 0), (int(W * V15_DIV[0]), 0), (0, int(H * V15_DIV[1]))], fill=255)
    img.paste(before_panel(), (0, 0), mask)
    words(img, [('POMPEII', WHITE)], PAD, int(W * 0.36), share=0.13)
    words(img, [('BURIED', RED)], int(W * 0.55), int(W * 0.45) - PAD, share=0.15)
    return save(img, 'v15c_T1_pompeii_buried')


def thumb_v17():
    """v15 kept; BEFORE triangle = v17 art drawn for exactly that triangle (Zen 12-09: 'left is too zoomed in').
    No scaling: v17's diagonal was drawn on v15's line, so the same V15_DIV mask lifts it straight in."""
    img = art('T1', 'v15')
    mask = Image.new('L', (W, H), 0)
    ImageDraw.Draw(mask).polygon([(0, 0), (int(W * V15_DIV[0]), 0), (0, int(H * V15_DIV[1]))], fill=255)
    img.paste(art('L', 'v17'), (0, 0), mask)
    words(img, [('POMPEII', WHITE)], PAD, int(W * 0.36), share=0.13)
    words(img, [('BURIED', RED)], int(W * 0.55), int(W * 0.45) - PAD, share=0.15)
    return save(img, 'v17_T1_pompeii_buried')


if __name__ == '__main__':
    for p in OUT.glob('*.jpg'):             # drop rejected older versions from the thumbs folder
        if not p.name.startswith(LIVE):
            p.unlink()
    thumbs = [thumb_t1(), thumb_t2(), thumb_t3(), thumb_v6(), thumb_v7_t1(), thumb_v7_t2(), thumb_v7_t3(), thumb_v8(), thumb_v9(), thumb_v10('BURIED'), thumb_v10('GONE'), thumb_v12('T1'), thumb_v12('T2'), thumb_v14(), thumb_v14('v15'), thumb_v16(), thumb_v15b(), thumb_v15c(), thumb_v17()]
    print('ok', [p.name for p in sorted(OUT.glob('*.jpg'))])
