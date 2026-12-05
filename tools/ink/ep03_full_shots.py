"""Ep03 (Brink's-Mat gold robbery, 1983) full video, minute one only: beats b1-b9.

Same DSL and lints as ep02_full_shots.py. The shot plan below is the locked minute-one table from
docs/briefs/ink-ep03-min1-shots.md; only b1-b9 get builders, so the part ends at the end of b9
(no outro yet). Helpers are imported from make_ep02_min1_shots.py / ep02_full_shots.py rather than
copied. The only ep03 overrides are the public asset root and the absence of a REJECTED.json.

Ep02-only rules that cannot apply to the locked table are not run:
  * two cards in a row: the table deliberately chains cards (b2 s2+s3, b3 s3-s5, b9 s2-s5);
  * dark stage only at f0 0: b4 is a second dark slam by design;
  * the 2-4 split/transform quota: the table authors no split/transform layout.
Everything else (cut length, plate reuse, text fits, overlap, banned icons, layout/sprite caps,
consecutive-card layout repeats, word-card share, one-object cards, framings) stays on.

Run: python -I tools/ink/ep03_full_shots.py -> engine/ink/parts/shots_ep03full/full.json
"""
import collections
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_ep02_min1_shots as m1  # noqa: E402
import ep02_full_shots as e2  # noqa: E402
from ep02_full_shots import CARD_SHOT, CS, CHK, DOC, GRID, MAPE  # noqa: E402

ROOT = m1.ROOT
ASSETS = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets'
OUT = ROOT / 'engine/ink/parts/shots_ep03full'
AUDIO = 'full'
LAST_BEAT = 'b75'
MINUTE = 1800

# ep03 has no REJECTED.json; point every path helper at the ep03 public dir instead of ep02's.
m1.ASSETS = ASSETS
m1.REJECTED = {}
e2.ASSETS = ASSETS

# ep02 bans 'padlock' because its minute used it as a "no entry" joke; ep03's b8 needs the padlock.
LEAD = e2.LEAD

BANNED_ICONS = {'mask', 'ship', 'hat', 'hotel', 'factory', 'suitcase'}

# Camera push that starts already zoomed: the m0d plate has an inaccurate Big Ben in its top-left,
# so b2 s1 must never expose the 1.0 wide frame (the commit that added the plate says "Big Ben
# cropped by camera"). PUSHZ keeps the focus on the crew at x ~1150 while the scale only grows.
def PUSHZ(s0, s1, fx, fy=540):
    return {'from': [s0, fx, fy], 'to': [s1, fx, fy]}


# Cold open (b1): each word lands on its measured VO onset in full/batches/act0.words.json
# (act0 starts at frame 0, 30 fps). Row 2's ACCOMPLICE is red, so it is a Words element; an empty
# slam carries the shake because SlamElement hardcodes paper-white (it has no color prop).
HOOK_ONSETS = {"YOU'RE": 8, 'ABOUT': 13, 'TO': 21, 'BECOME': 28, 'THE': 37, 'ACCOMPLICE': 44}


def hook_row(words, size, top, t, red=()):
    widths = [m1.GLYPH_BOX * size * len(w) for w in words]
    gaps = [0.2 * size + (m1.SLAM_FROM - 1) / 2 * max(a, b) for a, b in zip(widths, widths[1:])]
    x = (m1.STAGE_W - sum(widths) - sum(gaps)) / 2
    assert x >= m1.SAFE, f'hook row {words} wider than the safe area'
    out = []
    for w, wd, gap in zip(words, widths, gaps + [0]):
        cx, cy = round(x + wd / 2), round(top + size / 2)
        if w in red:
            out += m1.W(w, t + HOOK_ONSETS[w], cx, cy, size, color='red')
        else:
            out += m1.SLAM(w, t + HOOK_ONSETS[w] - m1.SLAM_IN, cx, cy, size)
        x += wd + gap
    return out


def hook_slams(t):
    out = hook_row(("YOU'RE", 'ABOUT', 'TO', 'BECOME'), 110, 330, t)
    out += hook_row(('THE', 'ACCOMPLICE'), 160, 560, t, red={'ACCOMPLICE'})
    # Shake trigger only: an empty slam is invisible but shakeAt() reads its shake flag and onset.
    out += m1.SLAM('', t + HOOK_ONSETS['ACCOMPLICE'] - m1.SLAM_IN, 0, 0, 160, shake=True)
    return out


def map_eu(t, d, frm, to, label=None):
    """MAPE is the ep02 Atlantic map; London -> Heathrow needs the Europe coast and no waves."""
    els = MAPE(t, d, frm, to, label)
    els[0]['region'] = 'europe'
    return els


# Compact building blocks for the remainder of the episode.  A plain object card is deliberately
# used for the quick explanatory cuts: it is a living picture, gives the card lint its required
# object variety, and leaves the words in the table as a tag rather than a floating caption.
def PC(t, icon, text, x=960, y=780):
    return m1.S(t, m1.CARD, [{'t': 'icon', 'name': icon, 'x': 960, 'y': 420, 'size': 360, 'at': t + LEAD}],
                m1.TG(text, t + LEAD, x, y))


def PL(t, name, text=None, move='push', crop=None):
    zoom, origin = crop or (1.0, 1.08), None
    if crop:
        origin = '0% 100%'
    cam = {'push': m1.PUSH(960, 540, 1.12), 'pull': m1.PULL(960, 540, 1.30),
           'pan': m1.PAN(620, 1300, 1.12)}[move]
    els = m1.TG(text, t + 10, 960, 850) if text else []
    return m1.S(t, m1.SC(name, zoom, origin=origin), els, cam=cam)


def OUTRO_SHOT(t):
    # The title sits in the small upper band; the middle remains clear for YouTube end-screen tiles.
    return m1.S(t, {**m1.SC('m10d_rooftop_tease', (1.0, 1.04)), 'dim': .45},
                m1.W('THANKS FOR WATCHING!', t + LEAD, x=960, y=120, size=54))


# Explain-card redo: all coordinates scale from the shared stage and LABEL (the acceptance minimum).
STAGE_W, STAGE_H, LABEL = m1.STAGE_W, m1.STAGE_H, 70
CARD_TOP, CARD_MID, CARD_BOTTOM = STAGE_H * .2, STAGE_H * .52, STAGE_H * .84  # readable three-band card grid
OBJECT_BASE, OBJECT_LABEL = STAGE_H * .66, STAGE_H * .82  # separates a 48%-high centred drawing from its caption
LEFT, CENTRE, RIGHT = STAGE_W * .25, STAGE_W / 2, STAGE_W * .75  # thirds keep paired drawings apart
OBJECT_H, FIGURE_H, PAIR_H, PROP_H = STAGE_H * .48, STAGE_H * .5, STAGE_H * .32, STAGE_H * .27  # brief's 45-55%, 45%, 30%, 25% art targets
DARK_TONES = {'slate', 'night', 'plum', 'court'}
EDGE = STAGE_H * .05  # = ep03_full_shots_check title-safe inset
WORD_ROWS_MAX = 2
ROW_CAP_HEIGHTS = 2  # existing redo-card rhythm: two cap heights between row centres
MAIN_WORD_MIN = LABEL * 1.5  # brief: a WORD card remains at least 1.5*LABEL
PAIR_SUBJECT_MIN = STAGE_H * .25  # = explain-card multi-subject minimum
FLOW_FOUR_GAP = LABEL
FLOW_FOUR_W = (STAGE_W - 2 * EDGE - 3 * FLOW_FOUR_GAP) / 4
PROGRESSION_ARROW_Y = CARD_BOTTOM - LABEL * 1.5
TIMELINE_LABEL = LABEL


def redo_sprite(name, t, x, y, h, cast=False, flip=False):
    # EQ rows may mix a cast with stickers; infer the asset family when the table omits the cast prefix.
    if not cast and not (ASSETS / 'ink/stickers' / f'{name}.png').exists() and (ASSETS / 'ink/cast' / f'{name}.png').exists():
        cast = True
    folder = 'ink/cast' if cast else 'ink/stickers'
    assert (ASSETS / folder / f'{name}.png').exists(), f'missing redo sprite {name}'
    e = {'t': 'sprite', 'src': f'{folder}/{name}.png', 'x': x, 'y': y, 'h': h, 'at': t}
    if flip:
        e['flip'] = True
    return e


def redo_rows(text, size, max_width):
    """Wrap into the two readable redo rows, using the actual Ink Free advances."""
    words = text.split()
    if len(words) > m1.CARD_WORDS_MAX:
        splits = [(words[:i], words[i:]) for i in range(1, len(words))
                  if len(words[:i]) <= m1.CARD_WORDS_MAX and len(words[i:]) <= m1.CARD_WORDS_MAX]
        left, right = min(splits, key=lambda pair: max(e2.text_width(' '.join(row), size) for row in pair))
        return [' '.join(left), ' '.join(right)]
    rows = ['']
    for word in words:
        candidate = ' '.join(filter(None, (rows[-1], word)))
        if rows[-1] and e2.text_width(candidate, size) > max_width:
            rows.append(word)
        else:
            rows[-1] = candidate
    return rows


def redo_words(text, t, x, y, tone, size=LABEL, region=None, minimum=LABEL):
    """Fit every redo caption inside its region and the broadcast-safe card area."""
    x0, y0, x1, y1 = region or (EDGE, EDGE, STAGE_W - EDGE, STAGE_H - EDGE)
    x0, x1 = max(x0, EDGE), min(x1, STAGE_W - EDGE)
    y0, y1 = max(y0, EDGE), min(y1, STAGE_H - EDGE)
    max_width = min(x - x0, x1 - x) * 2
    if max_width <= 0:
        raise SystemExit(f'redo text {text!r} has no horizontal safe region')
    fitted = size
    while fitted >= minimum:
        rows = redo_rows(text, fitted, max_width)
        row_gap = fitted * ROW_CAP_HEIGHTS
        half_height = (len(rows) - 1) * row_gap / 2 + fitted * m1._LH / 2
        if (len(rows) <= WORD_ROWS_MAX and all(e2.text_width(row, fitted) <= max_width for row in rows)
                and y0 <= y - half_height and y + half_height <= y1):
            break
        fitted -= 1
    else:
        raise SystemExit(f'redo text {text!r} cannot fit its safe region')
    color = 'paper' if tone in DARK_TONES else None
    row_gap = fitted * ROW_CAP_HEIGHTS
    return [e for n, row in enumerate(rows) for e in m1.W(row, t + n * 7, x=x, y=y + (n - (len(rows) - 1) / 2) * row_gap, size=fitted, color=color)]


def REDO(t, tone, els):
    return m1.S(t, {'card': True, 'tone': tone or 'white'}, els)


def OBJ(t, sticker, words, tone, v='c'):
    if v == 'l':
        return REDO(t, tone, [redo_sprite(sticker, t + LEAD, LEFT, CARD_BOTTOM, OBJECT_H), *redo_words(words, t + LEAD, RIGHT, CARD_MID, tone)])
    if v == 't':
        return REDO(t, tone, [*redo_words(words, t + LEAD, CENTRE, CARD_TOP, tone), redo_sprite(sticker, t + LEAD + 8, CENTRE, CARD_BOTTOM, OBJECT_H)])
    return REDO(t, tone, [redo_sprite(sticker, t + LEAD, CENTRE, OBJECT_BASE, OBJECT_H), *redo_words(words, t + LEAD + 8, CENTRE, OBJECT_LABEL, tone)])


def FIG(t, cast, words, tone, sticker=None, side='l', sticker_y=None):
    cx, tx = (LEFT, RIGHT) if side == 'l' else (RIGHT, LEFT)
    els = [redo_sprite(cast, t + LEAD, cx, CARD_BOTTOM, FIGURE_H, cast=True, flip=side == 'r'), *redo_words(words, t + LEAD + 7, tx, CARD_MID, tone)]
    if sticker:
        # A supporting sticker sits one label above the upper possible wrapped row.
        els.append(redo_sprite(sticker, t + LEAD + 14, tx, sticker_y or CARD_TOP + PROP_H - LABEL, PROP_H))
    return REDO(t, tone, els)


def split_src(src, t, x):
    cast = src.startswith('cast:')
    return redo_sprite(src.removeprefix('cast:'), t, x, CARD_MID + PAIR_H / 2, PAIR_H, cast=cast, flip=x == RIGHT)


def redo_sprite_width(src, height):
    """The same rendered sprite width used by the redo-card gate's sprite_box."""
    from PIL import Image
    name = src.removeprefix('cast:')
    folders = ('ink/cast', 'ink/stickers') if src.startswith('cast:') else ('ink/stickers', 'ink/cast')
    path = next((ASSETS / folder / f'{name}.png' for folder in folders if (ASSETS / folder / f'{name}.png').exists()), None)
    if path is None:
        raise SystemExit(f'missing redo sprite {name}')
    width, height_px = Image.open(path).size
    return min(m1.SPRITE_BOX_W, height * width / height_px)


def eq_height(items, xs, ops):
    """Leave each operator its measured clear gap; reduce the row only when necessary."""
    limits = [PAIR_H]
    for left, right, op, x0, x1 in zip(items, items[1:], ops, xs, xs[1:]):
        left_aspect = redo_sprite_width(left[0], PAIR_H) / PAIR_H
        right_aspect = redo_sprite_width(right[0], PAIR_H) / PAIR_H
        required = e2.text_width(op, LABEL)
        limits.append((x1 - x0) * 2 / (left_aspect + right_aspect) - required / (left_aspect + right_aspect))
    height = min(limits)
    if height < PAIR_SUBJECT_MIN:
        raise SystemExit('EQ row cannot leave operators clear while keeping subjects readable')
    return height


def SPLIT(t, left, right, tone, cross=None):
    els = [split_src(left[0], t + LEAD, LEFT), split_src(right[0], t + LEAD + 6, RIGHT),
           {'t': 'divider', 'x': CENTRE, 'y1': CARD_TOP, 'y2': CARD_BOTTOM, 'at': t + LEAD, 'color': 'paper' if tone in DARK_TONES else None},
           *redo_words(left[1], t + LEAD + 8, LEFT, CARD_BOTTOM, tone), *redo_words(right[1], t + LEAD + 12, RIGHT, CARD_BOTTOM, tone)]
    if cross == 'right': els.append({'t': 'cross', 'x': RIGHT, 'y': CARD_MID, 'size': PAIR_H, 'at': t + LEAD + 16})
    return REDO(t, tone, els)


def EQ(t, items, ops, tone, label=None, wide=False):
    xs = ([LEFT, CENTRE + LABEL * 3, STAGE_W - LABEL * 3] if wide else
          [STAGE_W * f for f in ((.2, .5, .8) if len(items) == 3 else (.3, .7))])
    height = eq_height(items, xs, ops)
    els = [redo_sprite(src, t + LEAD + i * 6, x, CARD_MID + height / 2, height) for i, ((src, _), x) in enumerate(zip(items, xs))]
    for i, op in enumerate(ops):
        left = xs[i] + redo_sprite_width(items[i][0], height) / 2
        right = xs[i + 1] - redo_sprite_width(items[i + 1][0], height) / 2
        x = (left + right) / 2
        if op == '->': els.append({'t': 'arrow', 'x1': x - LABEL, 'x2': x + LABEL, 'y': CARD_MID, 'at': t + LEAD + i * 6, 'color': 'paper' if tone in DARK_TONES else None})
        else: els += redo_words(op, t + LEAD + i * 6, x, CARD_MID, tone, LABEL * 1.4, region=(left, CARD_TOP, right, CARD_BOTTOM))
    els += [e for (src, text), x in zip(items, xs) for e in redo_words(text, t + LEAD + 12, x, CARD_BOTTOM, tone)]
    if label: els += redo_words(label, t + LEAD, CENTRE, CARD_TOP, tone)
    return REDO(t, tone, els)


def WORD(t, words, corner, tone, sub=None):
    # Reserve the right third for the corner sticker so it can never cover the lettering.
    return REDO(t, tone, [*redo_words(words, t + LEAD, LEFT, CARD_MID, tone, LABEL * 2, minimum=MAIN_WORD_MIN), *(redo_words(sub, t + LEAD + 8, LEFT, CARD_BOTTOM, tone) if sub else []), redo_sprite(corner, t + LEAD + 6, RIGHT, CARD_BOTTOM, OBJECT_H)])


def XO(t, sticker, words, tone):
    return REDO(t, tone, [redo_sprite(sticker, t + LEAD, CENTRE, CARD_MID + OBJECT_H / 2, OBJECT_H), {'t': 'cross', 'x': CENTRE, 'y': CARD_MID, 'size': OBJECT_H, 'at': t + LEAD + 14}, *redo_words(words, t + LEAD + 8, CENTRE, CARD_BOTTOM, tone)])


# V3 card vocabulary.  The tagger is deliberately applied below, after all P overrides,
# so a PLAN row can never lose its fmt/thread when its drawing changes.
HUGE_FILL, TINY_H, KIT_H = .85, STAGE_H * .12, STAGE_H * .24
MARK_MAX, MARK_MIN = STAGE_H * .32, LABEL


def tagged(fn, fmt, thread=None):
    def build(t, d):
        shot = fn(t, d)
        shot['fmt'] = fmt
        if thread:
            shot['thread'] = thread
        else:
            shot.pop('thread', None)
        return shot
    return build


def MARK(t, text, tone=None, sub=None, accent=None):
    import card_lint
    size = MARK_MAX
    while size > MARK_MIN and card_lint.text_w(text, size, 'marker') > STAGE_W * HUGE_FILL:
        size -= 1
    color = 'paper' if tone in DARK_TONES else None
    els = [{'t': 'words', 'text': text, 'x': CENTRE, 'y': CARD_MID, 'size': size, 'at': t + LEAD, 'font': 'marker'}]
    if color:
        els[0]['color'] = color
    if sub:
        els += redo_words(sub, t + LEAD + 8, CENTRE, CARD_BOTTOM, tone)
    if accent:
        els.append(redo_sprite(accent, t + LEAD + 10, RIGHT, CARD_BOTTOM, TINY_H))
    return REDO(t, tone, els)


def V3_PLATE(t, key):
    return m1.S(t, {'plate': f'ink/cards/v3-{key}.png', 'zoom': [1.0, 1.04], 'clean': True})


def KIT(t, items, tone=None):
    xs = [STAGE_W * f for f in (.25, .5, .75)]
    els = []
    for n, ((name, label), x) in enumerate(zip(items, xs)):
        els += [redo_sprite(name, t + LEAD + n * 7, x, CARD_MID + KIT_H / 2, KIT_H),
                *redo_words(label, t + LEAD + n * 7, x, CARD_BOTTOM, tone)]
    return REDO(t, tone, els)


def STRIKE(t, top, bottom, sticker=None):
    els = [*redo_words(top, t + LEAD, CENTRE, CARD_TOP, None, LABEL * 1.5),
           {'t': 'cross', 'x': CENTRE, 'y': CARD_TOP, 'size': LABEL * 2, 'at': t + LEAD + 7},
           *redo_words(bottom, t + LEAD + 10, CENTRE, CARD_BOTTOM, None, LABEL * 1.5)]
    if sticker:
        els.append(redo_sprite(sticker, t + LEAD, RIGHT, CARD_MID + TINY_H / 2, TINY_H))
    return REDO(t, None, els)


# ---------- shot plan: beat id -> one builder per timeline shot (b1-b9) ----------
P = {
    # b1 "You're about to become the accomplice in one of the biggest gold heists in history."
    'b1': [lambda t, d: m1.S(t, m1.DARK(beat=True), hook_slams(t)),
           # hard cut, no fade; tag in m0a's empty lower-left quarter
           lambda t, d: m1.S(t, m1.SC('m0a_vault_opens', (1.0, 1.08), origin='50% 50%'),
                             m1.TG('BIGGEST GOLD HEISTS EVER', t + 10, 850, 850), cam=m1.PUSH(960, 540, 1.12))],
    # b2 "Six armed men. One inside man. A vault nobody was ever supposed to open."
    'b2': [lambda t, d: m1.S(t, m1.SC('m0d_crew_six', (1.15, 1.22), origin='50% 50%'),
                            m1.TG('6 ARMED MEN', t + 10, 950, 820), cam=PUSHZ(1.3, 1.4, 1150)),
           lambda t, d: CARD_SHOT(t, CS('guard_inside_glance', t + LEAD, x=960, y=640),
                                 m1.TG('INSIDE MAN', t + LEAD, 960, 200)),
           # icon vault + red stamp; a direct icon (not a layout) keeps the stamp clear of the door
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'vault', 'x': 960, 'y': 400, 'size': 420, 'at': t + LEAD}],
                            m1.ST('NEVER OPENED', t + 30, x=960, y=800, rot=-6))],
    # b3 "Pull it off, and London's toughest police squad will hunt you down. ... sealed your fate."
    'b3': [lambda t, d: m1.S(t, m1.SC('m0e_gold_haul', (1.0, 1.1), origin='50% 50%'),
                            m1.W('PULL IT OFF...', t + 10, x=1320, y=850, size=100), cam=m1.PUSH(1200, 600, 1.12)),
           lambda t, d: m1.S(t, m1.SC('m0b_police_lights', (1.0, 1.08), origin='50% 50%'),
                            m1.TG('THE FLYING SQUAD', t + 10, 650, 850), cam=m1.PUSH(960, 540, 1.04)),
           # grid: goldbars with an odd grave (the engine grid supports one odd cell)
           lambda t, d: CARD_SHOT(t, GRID(t, d, 'goldbar', 4, 2, 6, 'grave', 'SHOT DEAD')),
           lambda t, d: CARD_SHOT(t, CS('you_exp_worried', t + LEAD, x=960, y=640),
                                 m1.W('YOUR OWN TEAM?', t + LEAD, x=960, y=220, size=110)),
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'handcuffs', 'x': 960, 'y': 400, 'size': 420, 'at': t + LEAD}],
                            m1.ST('SEALED', t + 30, x=960, y=800, rot=-6))],
    # b4 "You've got ten days." DARK slam, heartbeat, shake on DAYS; 10 stays red as a Words element.
    'b4': [lambda t, d: m1.S(t, m1.DARK(beat=True),
                            m1.W('10', t + 10, x=670, y=500, size=220, color='red'),
                            m1.SLAM('DAYS', t + 22 - m1.SLAM_IN, 1110, 500, 220, shake=True))],
    # b5 "True story. London, 1983. I checked. Twice."
    'b5': [lambda t, d: m1.S(t, m1.PH('heathrow_1983_kuwait747.jpg', pos='50% 50%', push=(1.0, 1.08)),
                            m1.ST('TRUE STORY', t + 20, x=520, y=280, rot=-6),
                            m1.TG('LONDON, 1983', t + 10, 520, 850)),
           lambda t, d: CARD_SHOT(t, CHK(t, d, [('CHECKED', 'tick'), ('CHECKED AGAIN', 'tick')]),
                                 cast='you_exp_nervous_smile')],
    # b6 "It's Saturday, the 26th of November. 6:40 in the morning. ... Brink's-Mat."
    'b6': [lambda t, d: m1.S(t, m1.SC('m1a_unit7_dawn', (1.0, 1.06), origin='50% 50%'),
                            m1.TG('SAT 26 NOV 1983', t + 10, 650, 850), cam=m1.PAN(600, 1300, 1.12)),
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'clock', 'x': 960, 'y': 330, 'size': 320, 'at': t + LEAD}],
                            m1.W('6:40 AM', t + 12, x=960, y=760, size=220)),
           # YOU tag above the painted YOU (m0c: YOU centre-left, lower-right quarter empty)
           lambda t, d: m1.S(t, m1.SC('m0c_van_you', (1.0, 1.06), origin='50% 50%'),
                            m1.TG('YOU', t + 10, 760, 200), cam=m1.PUSH(760, 540, 1.1)),
           # was a Europe map: at that scale the UNIT 7 pin landed in France (Heathrow is WEST of London);
           # no London-scale map exists in the engine, so a pin card says it honestly (2026-12-04 still check)
           lambda t, d: CARD_SHOT(t, DOC(t, d, 'UNIT 7', ['A WAREHOUSE', 'NEXT TO HEATHROW'])),
           lambda t, d: m1.S(t, m1.PH('heathrow_1983_737.jpg', pos='50% 45%', push=(1.0, 1.0)),
                            m1.TG('HEATHROW', t + 10, 600, 850), cam=m1.PAN(600, 1300, 1.12)),
           lambda t, d: CARD_SHOT(t, m1.HERO('badge', "BRINK'S-MAT", t + 3),
                                 m1.TG('SECURITY COMPANY', t + LEAD, 960, 860))],
    # b7 "Okay. Be cool. You've watched films. How hard can it be?"
    'b7': [lambda t, d: CARD_SHOT(t, CS('you_nervous_clasp', t + LEAD, x=960, y=640),
                                 m1.W('BE COOL.', t + LEAD, x=960, y=220, size=110)),
           # quote = the inner-voice bubble; the 5-word line would break the 4-word card cap as Words
           lambda t, d: CARD_SHOT(t, m1.QT('How hard can it be?', 'YOU', t + LEAD, w=900),
                                 cast='you_exp_nervous_smile')],
    # b8 "You don't even have to break in. The door just... opens."
    'b8': [lambda t, d: CARD_SHOT(t, m1.XO('padlock', 'NO BREAK-IN', t + 3, t + 30)),
           lambda t, d: m1.S(t, m1.SC('m1b_door_held', (1.0, 1.06), origin='50% 50%'),
                            cam=m1.PUSH(960, 540, 1.08))],
    # b9 "That's Anthony Black. ... the names of the two senior guards who know the vault codes."
    'b9': [lambda t, d: m1.S(t, m1.SC('m1c_inside_desk', (1.0, 1.06), origin='50% 50%'),
                            m1.TG('ANTHONY BLACK', t + 10, 650, 850), cam=m1.PUSH(900, 540, 1.1)),
           lambda t, d: CARD_SHOT(t, DOC(t, d, 'INSIDE MAN', ['WORKS THERE', 'HELPS THE ROBBERS'],
                                        mark=(1, 'underline')), cast='guard_inside_hold_door'),
           lambda t, d: CARD_SHOT(t, m1.HERO('key', 'COPY OF THE KEY', t + 3)),
           # direct icon + tag, deliberately a different layout from b6 s2's big 6:40
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'clock', 'x': 960, 'y': 420, 'size': 320, 'at': t + LEAD}],
                            m1.TG("GUARDS' ROUTINE", t + LEAD, 960, 780)),
           lambda t, d: CARD_SHOT(t, m1.BN(2, 'GUARDS WITH THE CODES', t + 3, 30), cast='guard_vault_dial')],
    'b10': [lambda t,d: m1.S(t,m1.DARK(beat=True),m1.SLAM('PAUSE.',t+10,960,500,180)), lambda t,d: PC(t,'badge','CUSTOMER SERVICE: 5 STARS')],
    'b11': [lambda t,d: PL(t,'m2a_guards_floor','NOT SHOWING THAT PART'), lambda t,d: PC(t,'vault','THE VAULT CODE')],
    'b12': [lambda t,d: PL(t,'m2b_forgot_code','HALF THE CODE',crop=(1.3,1.4)), lambda t,d: CARD_SHOT(t,CS('guard_forgot_code',t+LEAD),m1.TG('BRAIN: BLUE SCREEN',t+LEAD,960,220)), lambda t,d: CARD_SHOT(t,m1.SPL(('key','HALF A'),('pin','HALF B'),t+LEAD,20))],
    'b13': [lambda t,d: CARD_SHOT(t,DOC(t,d,'ENTER YOUR PIN',['?'])), lambda t,d: CARD_SHOT(t,CS('you_exp_shocked',t+LEAD),m1.W('???',t+LEAD,960,220,130)), lambda t,d: CARD_SHOT(t,m1.BN(6,'MEN STARING AT YOU',t+LEAD,30),cast='guard_exp_terrified')],
    'b14': [lambda t,d: PL(t,'m2c_you_sweat','WOOLLY HAT')],
    'b15': [lambda t,d: CARD_SHOT(t,CHK(t,d,[('KEY','tick'),('INSIDE MAN','tick'),('PLAN','tick')])), lambda t,d: CARD_SHOT(t,m1.XO('padlock','FORGOT PASSWORD',t+LEAD,t+30),cast='you_exp_confused')],
    'b16': [lambda t,d: PL(t,'m2d_three_safes',move='pull'), lambda t,d: PC(t,'bill','PROMISED CASH')],
    'b17': [lambda t,d: m1.S(t,m1.DARK(beat=True),m1.SLAM("IT'S NOT CASH.",t+10,960,500,150,shake=True))],
    'b18': [lambda t,d: PL(t,'m2e_gold_reveal','GOLD'), lambda t,d: CARD_SHOT(t,GRID(t,d,'coin',4,2,6,'scrap','~7,000 BARS')), lambda t,d: PL(t,'m3a_hk_pallet','DUE IN HONG KONG',move='pan')],
    'b19': [lambda t,d: CARD_SHOT(t,DOC(t,d,'REVIEW',['PRICIEST PARCEL EVER'],stamp='1 STAR')), lambda t,d: CARD_SHOT(t,CS('you_exp_laugh',t+LEAD),m1.TG('PRICIEST PARCEL EVER',t+LEAD,960,220))],
    'b20': [lambda t,d: PL(t,'m3b_extras_table','1,000 CARATS',move='pull'), lambda t,d: PC(t,'scrap','PLATINUM'), lambda t,d: CARD_SHOT(t,m1.BN(250000,"DOLLARS IN TRAVELLER'S CHEQUES",t+LEAD,30)), lambda t,d: PC(t,'pen','+ THE FREE PENS')],
    'b21': [lambda t,d: CARD_SHOT(t,m1.BN(26,'MILLION POUNDS',t+LEAD,30))],
    'b22': [lambda t,d: CARD_SHOT(t,m1.QT('Lads... how are we getting this home?','YOU',t+LEAD),cast='you_exp_confused')],
    'b23': [lambda t,d: CARD_SHOT(t,m1.HERO('goldbar','ABOUT A CAN OF BEANS',t+LEAD)), lambda t,d: CARD_SHOT(t,GRID(t,d,'badge',3,2,5,'key','THOUSANDS')), lambda t,d: CARD_SHOT(t,m1.HERO('van','HOUSE MOVE',t+LEAD))],
    'b24': [lambda t,d: PL(t,'m3c_box_chain','BOX AFTER BOX',move='pan'), lambda t,d: CARD_SHOT(t,CS('guard_sit_floor',t+LEAD),m1.TG('STILL ON THE FLOOR',t+LEAD,960,220))],
    'b25': [lambda t,d: PL(t,'m4a_merry_xmas','MERRY CHRISTMAS.'), lambda t,d: CARD_SHOT(t,CS('guard_exp_confused',t+LEAD),m1.W('...WHAT?',t+LEAD,960,220,110))],
    'b26': [lambda t,d: CARD_SHOT(t,DOC(t,d,'DATE: 26 NOVEMBER',['NOT CHRISTMAS'],mark=(0,'circle'))), lambda t,d: CARD_SHOT(t,CS('boss_laugh_big',t+LEAD),m1.TG('LOST ALL CHILL',t+LEAD,960,220))],
    'b27': [lambda t,d: PL(t,'m4b_van_away','NOBODY CHASING',move='pan'), lambda t,d: CARD_SHOT(t,m1.HERO('van','LUCKIEST IN BRITAIN',t+LEAD))],
    'b28': [lambda t,d: PL(t,'m4c_you_sick','WHY DO I FEEL SICK?',move='pull')],
    'b29': [lambda t,d: CARD_SHOT(t,m1.SPL(('bill','SPEND IT'),('coin','?'),t+LEAD,18)), lambda t,d: CARD_SHOT(t,m1.HERO('badge','SERIAL NUMBER',t+LEAD)), lambda t,d: PL(t,'m4d_corner_shop','DO YOU TAKE GOLD?')],
    'b30': [lambda t,d: CARD_SHOT(t,m1.QT('Sir, this is a Tesco.','THE CASHIER',t+LEAD))],
    'b31': [lambda t,d: CARD_SHOT(t,m1.BN(3,'TONS',t+LEAD,30)), lambda t,d: CARD_SHOT(t,m1.XO('goldbar',"CAN'T SPEND 1 GRAM",t+LEAD,t+30))],
    'b32': [lambda t,d: PL(t,'m4e_furnace','MELTED DOWN'), lambda t,d: CARD_SHOT(t,e2.FLOW(t,d,['BAR','SCRAP','CASH'])), lambda t,d: CARD_SHOT(t,m1.HERO('coin','MIXED WITH COPPER',t+LEAD))],
    'b33': [lambda t,d: CARD_SHOT(t,CHK(t,d,[('A FURNACE','tick'),('A FENCE','tick'),('A BANKER','tick')])), lambda t,d: PC(t,'scrap','FENCE = SELLS STOLEN GOODS')],
    'b34': [lambda t,d: CARD_SHOT(t,DOC(t,d,'GROUP CHAT',['+ FURNACE GUY','+ FENCE','+ BANKER'])), lambda t,d: CARD_SHOT(t,CS('you_exp_worried',t+LEAD),m1.TG('GROUP CHATS LEAK',t+LEAD,960,220))],
    'b35': [lambda t,d: PL(t,'m5a_shed_neighbours','NEAR BATH, 2 DAYS LATER'), lambda t,d: CARD_SHOT(t,m1.HERO('scrap','WHITE-HOT, IN A SHED',t+LEAD)), lambda t,d: CARD_SHOT(t,CS('you_exp_shocked',t+LEAD),m1.TG('IN NOVEMBER',t+LEAD,960,220))],
    'b36': [lambda t,d: CARD_SHOT(t,m1.HERO('badge','THEY CALL THE POLICE',t+LEAD))],
    'b37': [lambda t,d: PL(t,'m5b_desk_shrug','JUST OUTSIDE OUR AREA',move='pull')],
    'b38': [lambda t,d: m1.S(t,m1.DARK(),m1.XO('badge','NOBODY COMES',t+LEAD,t+30))],
    'b39': [lambda t,d: PC(t,'scroll','WRONG POSTCODE'), lambda t,d: CARD_SHOT(t,CS('you_exp_laugh',t+LEAD),m1.TG('HONESTLY?',t+LEAD,960,220)), lambda t,d: PC(t,'crown','LEGENDARY')],
    'b40': [lambda t,d: CARD_SHOT(t,DOC(t,d,'BACK AT HEATHROW',['UNIT 7','MONDAY'])), lambda t,d: CARD_SHOT(t,CHK(t,d,[('A KEY','tick'),('THE ROUTINE','tick'),('THE CODES','tick')])), lambda t,d: PC(t,'pin','WHO HELPED?')],
    'b41': [lambda t,d: PL(t,'m5c_guards_lineup','ONE BY ONE',move='pan'), lambda t,d: CARD_SHOT(t,CS('guard_inside_sweat',t+LEAD),m1.TG('ANTHONY BLACK',t+LEAD,960,220))],
    'b42': [lambda t,d: PC(t,'chain','FAMILY LINK'), lambda t,d: CARD_SHOT(t,m1.SPL(('letter','ACCOUNT 1'),('scroll','ACCOUNT 2'),t+LEAD,20)), lambda t,d: CARD_SHOT(t,DOC(t,d,'FLYING SQUAD FILE',['ON FILE'])), lambda t,d: CARD_SHOT(t,CS('boss_frown',t+LEAD),m1.TG('ALREADY ON FILE',t+LEAD,960,220))],
    'b43': [lambda t,d: CARD_SHOT(t,CHK(t,d,[('NOT THE GUNS','cross'),('NOT THE VAN','cross'),('NOT THE GOLD','cross')])), lambda t,d: CARD_SHOT(t,CS('guard_inside_glance',t+LEAD),m1.TG('THE INSIDE MAN',t+LEAD,960,220)), lambda t,d: CARD_SHOT(t,e2.FLOW(t,d,['INSIDE MAN','FAMILY','YOUR CREW'])), lambda t,d: CARD_SHOT(t,m1.HERO('letter',"YOUR MUM'S NUMBER",t+LEAD))],
    'b44': [lambda t,d: PL(t,'m6a_interrogation',move='pull'), lambda t,d: CARD_SHOT(t,CS('guard_inside_confess',t+LEAD),m1.TG('HE TALKS',t+LEAD,960,220)), lambda t,d: CARD_SHOT(t,DOC(t,d,'NAMES',['ROBINSON','McAVOY']))],
    'b45': [lambda t,d: CARD_SHOT(t,m1.QT("He wouldn't. He... absolutely would.",'YOU',t+LEAD),cast='you_exp_terrified')],
    'b46': [lambda t,d: PL(t,'m6b_you_window','DAY 5'), lambda t,d: PL(t,'m6c_the_knock','DAY 10',move='pull')],
    'b47': [lambda t,d: m1.S(t,m1.DARK(),m1.SP('boss_cuffed',t+LEAD,960,h=420),m1.TG('ARRESTED',t+LEAD,960,220))],
    'b48': [lambda t,d: CARD_SHOT(t,m1.SPL(('pin','COUNCIL HOUSE'),('crown','KENT ESTATE'),t+LEAD,20)), lambda t,d: PL(t,'m7a_kent_dogs',move='pan'), lambda t,d: CARD_SHOT(t,DOC(t,d,'RUMOUR',['DOGS NAMED','BRINKS + MAT'])), lambda t,d: CARD_SHOT(t,CS('boss_walk_dog',t+LEAD),m1.TG('TWO ROTTWEILERS',t+LEAD,960,220))],
    'b49': [lambda t,d: CARD_SHOT(t,CS('boss_exp_smug',t+LEAD),m1.TG('WORST-KEPT SECRET',t+LEAD,960,220))],
    'b50': [lambda t,d: PL(t,'m7b_old_bailey','25 YEARS EACH')],
    'b51': [lambda t,d: CARD_SHOT(t,m1.HERO('chest','HIS SHARE',t+LEAD)), lambda t,d: PL(t,'m7c_empty_bag',move='pull'), lambda t,d: CARD_SHOT(t,m1.XO('chest','GONE',t+LEAD,t+30)), lambda t,d: CARD_SHOT(t,CS('you_exp_shocked',t+LEAD),m1.TG('STOLEN BACK',t+LEAD,960,220))],
    'b52': [lambda t,d: CARD_SHOT(t,m1.BN(10,"DAYS, IF YOU'RE A BOSS",t+LEAD,30)), lambda t,d: PL(t,'m7d_new_name','NEW NAME'), lambda t,d: CARD_SHOT(t,DOC(t,d,'INFORMANT',['OLD NAME','NEW LIFE'],mark=(0,'circle')))],
    'b53': [lambda t,d: CARD_SHOT(t,m1.HERO('goldbar',"THE GOLD'S OWN CREW",t+LEAD)), lambda t,d: CARD_SHOT(t,e2.FLOW(t,d,['MELTED','BANKS','BUILDINGS']))],
    'b54': [lambda t,d: PL(t,'m8a_bristol_bank','BRISTOL'), lambda t,d: CARD_SHOT(t,m1.BN(13,'MILLION POUNDS, ONE ACCOUNT SAYS',t+LEAD,30)), lambda t,d: CARD_SHOT(t,CS('you_exp_confused',t+LEAD),m1.TG('NOT IN BRISTOL',t+LEAD,960,220))],
    'b55': [lambda t,d: CARD_SHOT(t,DOC(t,d,'KENNETH NOYE',['HANDLED THE GOLD'])), lambda t,d: PL(t,'m8b_dark_garden','JANUARY 1985',move='pull'), lambda t,d: m1.S(t,m1.DARK(),m1.TG('DC JOHN FORDHAM',t+LEAD,960,470),m1.TG('UNDERCOVER DETECTIVE, KILLED',t+LEAD+15,960,600)), lambda t,d: PC(t,'badge','VERDICT: SELF-DEFENCE')],
    'b56': [lambda t,d: CARD_SHOT(t,m1.BN(14,'YEARS FOR HANDLING THE GOLD',t+LEAD,30)), lambda t,d: PL(t,'m8c_eleven_bars','11 BARS FOUND')],
    'b57': [lambda t,d: m1.S(t,m1.DARK(),[{'t':'icon','name':'coin','x':960,'y':440,'size':320,'at':t+LEAD}],m1.TG('11 OUT OF THOUSANDS',t+LEAD,960,800)), lambda t,d: CARD_SHOT(t,m1.HERO('badge','FISH SUPPER?',t+LEAD))],
    'b58': [lambda t,d: CARD_SHOT(t,map_eu(t,d,(650,430,'LONDON'),(1170,560,'VIENNA'),'DEC 1983')), lambda t,d: PL(t,'m9a_vienna_fakes',move='pull'), lambda t,d: CARD_SHOT(t,m1.SPL(('goldbar','OUTSIDE: GOLD'),('scrap','INSIDE: TUNGSTEN'),t+LEAD,20)), lambda t,d: CARD_SHOT(t,m1.BN(5,'MEN ARRESTED',t+LEAD,30))],
    'b59': [lambda t,d: PC(t,'scroll','A FAKE OF A FAKE'), lambda t,d: CARD_SHOT(t,CS('you_exp_laugh',t+LEAD),m1.TG('CRIME HAS KNOCK-OFFS',t+LEAD,960,220))],
    'b60': [lambda t,d: PL(t,'m9b_shed_raid','1985'), lambda t,d: CARD_SHOT(t,DOC(t,d,'JOHN PALMER',['OWNED THE SHED'])), lambda t,d: PL(t,'m9c_tenerife','ON HOLIDAY IN TENERIFE',move='pan')],
    'b61': [lambda t,d: PC(t,'badge','TRIAL: CLEARED'), lambda t,d: PC(t,'goldbar','GOLDFINGER')],
    'b62': [lambda t,d: CARD_SHOT(t,CHK(t,d,[('ON THE RECORD','tick'),('I CHECKED','tick')]))],
    'b63': [lambda t,d: CARD_SHOT(t,m1.BN(3,'TONS: WHERE DID IT GO?',t+LEAD,30))],
    'b64': [lambda t,d: CARD_SHOT(t,e2.FLOW(t,d,['GOLD','MELTED','BACK ON SALE'])), lambda t,d: PL(t,'m9d_ring_window',move='pull'), lambda t,d: CARD_SHOT(t,DOC(t,d,'LEGEND SAYS',['UK GOLD BOUGHT AFTER 1983'])), lambda t,d: CARD_SHOT(t,m1.HERO('coin','A BIT OF IT?',t+LEAD))],
    'b65': [lambda t,d: CARD_SHOT(t,CS('you_exp_thinking',t+LEAD),m1.TG("CHECK YOUR RING. I'LL WAIT.",t+LEAD,960,220))],
    'b66': [lambda t,d: PL(t,'m10a_docklands','DOCKLANDS',move='pan'), lambda t,d: CARD_SHOT(t,m1.HERO('chest','STILL BURIED?',t+LEAD))],
    'b67': [lambda t,d: CARD_SHOT(t,m1.BN(26,'MILLION POUNDS: RECORD PAYOUT',t+LEAD,30)), lambda t,d: PC(t,'coin','£2M REWARD'), lambda t,d: CARD_SHOT(t,DOC(t,d,'COURT ORDER',['INSIDE MAN: PAY BACK £26M']),cast='guard_inside_sweat'), lambda t,d: CARD_SHOT(t,CS('guard_exp_terrified',t+LEAD),m1.TG('A SECURITY GUARD.',t+LEAD,960,220))],
    'b68': [lambda t,d: CARD_SHOT(t,m1.HERO('coin','PAYMENT PLAN?',t+LEAD))],
    'b69': [lambda t,d: CARD_SHOT(t,m1.BN(25,'SECONDS: CASE THROWN OUT',t+LEAD,30)), lambda t,d: CARD_SHOT(t,m1.HERO('clock','SHORTER THAN THIS SENTENCE',t+LEAD))],
    'b70': [lambda t,d: CARD_SHOT(t,DOC(t,d,'THE CURSE',['MEN SAID TO BE LINKED','KEPT TURNING UP DEAD'])), lambda t,d: PC(t,'badge',"THE CURSE OF BRINK'S-MAT"), lambda t,d: PC(t,'scroll','2015: GOLDFINGER SHOT DEAD')],
    'b71': [lambda t,d: PL(t,'m10b_field_dig','MOST GOLD NEVER FOUND',move='pan')],
    'b72': [lambda t,d: CARD_SHOT(t,m1.BN(10,'DAYS, IF YOU RAN THE JOB',t+LEAD,30)), lambda t,d: CARD_SHOT(t,CS('guard_inside_glance',t+LEAD),m1.TG('A NEW NAME',t+LEAD,960,220)), lambda t,d: CARD_SHOT(t,CS('you_prison_bunk',t+LEAD),m1.TG('HOW LONG DID YOU LAST?',t+LEAD,960,220))],
    'b73': [lambda t,d: PL(t,'m10c_you_cell','SHOULD’VE STAYED IN BED',move='pull')],
    'b74': [lambda t,d: CARD_SHOT(t,DOC(t,d,"FOOL'S GOLD (1992)",['SEAN BEAN AS McAVOY'])), lambda t,d: m1.S(t,m1.CARD,[{'t':'icon','name':'pin','x':960,'y':440,'size':320,'at':t+LEAD}],m1.TG('IN A FIELD?',t+LEAD,960,800)), lambda t,d: PC(t,'vault','IN A BANK?'), lambda t,d: CARD_SHOT(t,CS('you_exp_thinking',t+LEAD),m1.TG('ON YOUR FINGER?',t+LEAD,960,220))],
    'b75': [lambda t,d: m1.S(t,m1.DARK(beat=True),m1.SLAM('NEXT TIME',t+10,960,500,170)), lambda t,d: PL(t,'m10d_rooftop_tease','THE LOOKOUT',move='pull'), lambda t,d: CARD_SHOT(t,CS('you_exp_terrified',t+LEAD),m1.TG("DON'T FALL ASLEEP",t+LEAD,960,220))],
}


# Locked explain-card table.  These overrides are intentionally the only P rows changed by this rebuild.
P['b2'][1] = lambda t,d: EQ(t, [('six_masks','6 ARMED MEN'), ('guard_inside_glance','1 INSIDE MAN'), ('vault_door','1 VAULT')], ['+','->'], 'night', wide=True)
P['b9'][2] = lambda t,d: OBJ(t,'key_lanyard','A COPY OF THE KEY','mustard','c')
P['b9'][3] = lambda t,d: SPLIT(t,('clipboard','THE ROUTINE'),('vault_dial','WHO KNOWS THE CODES'),'sage')
P['b10'][1] = lambda t,d: FIG(t,'guard_inside_hold_door','CUSTOMER SERVICE','blush','five_stars')
P['b11'][1] = lambda t,d: OBJ(t,'vault_dial','THE VAULT CODE','slate','l')
P['b12'][1] = lambda t,d: FIG(t,'guard_forgot_code','BRAIN: BLUE SCREEN','sky','blue_screen')
P['b16'][1] = lambda t,d: OBJ(t,'cash_bundles','PROMISED: CASH','mint','t')
P['b19'][1] = lambda t,d: OBJ(t,'parcel_gold','MOST EXPENSIVE PARCEL IN HISTORY','kraft','l')
P['b20'][1] = lambda t,d: EQ(t,[('diamonds','1,000 CARATS'),('platinum','PLATINUM')],['+'],'cream')
P['b20'][3] = lambda t,d: SPLIT(t,('vault_door','ROB THE BANK'),('bank_pen','TAKE THE FREE PENS'),'sky')
P['b23'][0] = lambda t,d: EQ(t,[('gold_bar','1 GOLD BAR'),('bean_can','1 CAN OF BEANS')],['~'],'mustard')
P['b23'][2] = lambda t,d: OBJ(t,'removal_van','HEIST -> HOUSE MOVE','sage','c')
P['b24'][1] = lambda t,d: FIG(t,'guard_sit_floor','GUARDS: STILL ON THE FLOOR','slate')
P['b26'][1] = lambda t,d: FIG(t,'boss_laugh_big','NOT FESTIVE. JUST RICH.','berry','gold_xmas_tree','r')
P['b27'][1] = lambda t,d: OBJ(t,'horseshoe','LUCKIEST PEOPLE IN BRITAIN','mint','l')
P['b29'][1] = lambda t,d: SPLIT(t,('gold_bar','SERIAL NUMBER'),('meal_deal','MEAL DEAL? NO.'),'cream','right')
P['b32'][2] = lambda t,d: EQ(t,[('crucible','MELT IT'),('scrap_lump','LOOKS LIKE SCRAP')],['->'],'kraft')
P['b33'][1] = lambda t,d: EQ(t,[('furnace','A FURNACE'),('swag_sack','A FENCE'),('bank_building','A BANKER')],['+','+'],'cream','NEW PEOPLE NEEDED')
P['b34'][1] = lambda t,d: OBJ(t,'leaky_bucket','GROUP CHATS ALWAYS LEAK','sky','t')
P['b35'][1] = lambda t,d: OBJ(t,'glowing_shed','WHITE-HOT. IN A SHED.','night','c')
P['b35'][2] = lambda t,d: WORD(t,'IN NOVEMBER.','calendar_snow','cream')
P['b36'][0] = lambda t,d: OBJ(t,'phone_box','THEY CALL THE POLICE','mint','l')
P['b39'][0] = lambda t,d: XO(t,'police_helmet','"WRONG POSTCODE"','sky')
P['b39'][1] = lambda t,d: FIG(t,'you_exp_laugh','HONESTLY?','mustard')
P['b39'][2] = lambda t,d: WORD(t,'LEGENDARY.','trophy','plum')
P['b40'][2] = lambda t,d: EQ(t,[('key_lanyard','A KEY'),('clipboard','THE ROUTINE')],['+'],'cream','WHO HELPED?')
P['b41'][1] = lambda t,d: FIG(t,'guard_inside_sweat','ANTHONY BLACK','slate')
P['b42'][0] = lambda t,d: OBJ(t,'family_tree','A FAMILY LINK','cream','t')
P['b42'][3] = lambda t,d: OBJ(t,'case_file','ALREADY ON FILE','kraft','c')
P['b43'][1] = lambda t,d: FIG(t,'guard_inside_glance','YOUR ONE MISTAKE','berry')
P['b43'][3] = lambda t,d: OBJ(t,'sticky_note',"YOUR MUM'S NUMBER. ON THE COUNTER.",'cream','l')
P['b44'][1] = lambda t,d: FIG(t,'guard_inside_confess','HE TALKS.','slate')
P['b48'][3] = lambda t,d: OBJ(t,'rottweilers','"BRINKS" AND "MAT"','sage','t')
P['b49'][0] = lambda t,d: FIG(t,'boss_exp_smug','WORST-KEPT SECRET IN DOG HISTORY','mustard')
P['b51'][0] = lambda t,d: XO(t,'swag_sack','HIS SHARE: GONE','plum')
P['b51'][3] = lambda t,d: SPLIT(t,('cast:you_hug_gold','YOU STEAL IT'),('cast:you_exp_shocked','THEY STEAL IT BACK'),'cream')
P['b53'][0] = lambda t,d: OBJ(t,'gold_walkers','THE GOLD HAS ITS OWN CREW','night','c')
P['b54'][2] = lambda t,d: OBJ(t,'bank_building','\xa3' + '13 MILLION. IN BRISTOL.','mint','l')
P['b55'][3] = lambda t,d: OBJ(t,'gavel','NOT GUILTY OF MURDER','court','t')
P['b57'][1] = lambda t,d: OBJ(t,'chips_cone','11 CHIPS IS NOT A FISH SUPPER','cream','c')
P['b59'][0] = lambda t,d: OBJ(t,'fake_bar','A FAKE OF A FAKE','mustard','l')
P['b59'][1] = lambda t,d: FIG(t,'you_exp_smug','CRIME HAS KNOCK-OFFS','blush', side='r')
P['b61'][0] = lambda t,d: OBJ(t,'court_scroll','TRIAL: CLEARED','court','c')
P['b61'][1] = lambda t,d: WORD(t,'GOLDFINGER','gold_finger','night')
P['b64'][3] = lambda t,d: OBJ(t,'jewellery','BRITISH GOLD, BOUGHT AFTER 1983','plum','t')
P['b65'][0] = lambda t,d: FIG(t,'you_exp_thinking',"CHECK YOUR RING. I'LL WAIT.",'cream','gold_ring', sticker_y=CARD_MID - LABEL * 2)
P['b66'][1] = lambda t,d: SPLIT(t,('towers_crane','NEW BUILDINGS?'),('shovel_mound','STILL BURIED?'),'sky')
P['b67'][1] = lambda t,d: OBJ(t,'reward_poster','\xa3' + '2,000,000 REWARD','kraft','c')
P['b67'][3] = lambda t,d: FIG(t,'guard_exp_terrified','PAY BACK: ' + '\xa3' + '26 MILLION','berry')
P['b68'][0] = lambda t,d: OBJ(t,'long_receipt','GOOD LUCK WITH THAT PAYMENT PLAN','cream','t')
P['b69'][1] = lambda t,d: OBJ(t,'stopwatch','CASE THROWN OUT: 25 SECONDS','mint','t')
P['b70'][1] = lambda t,d: OBJ(t,'cursed_bar',"THE CURSE OF BRINK'S-MAT",'plum','c')
P['b70'][2] = lambda t,d: WORD(t,'2015','headstone','night','GOLDFINGER SHOT DEAD')
P['b72'][1] = lambda t,d: OBJ(t,'passport','A NEW NAME','sage','l')
P['b72'][2] = lambda t,d: FIG(t,'you_prison_bunk','HOW LONG DID YOU LAST?','slate')
P['b74'][1] = lambda t,d: OBJ(t,'field_mound','IN A FIELD?','sage','t')
P['b74'][2] = lambda t,d: SPLIT(t,('field_mound','IN A FIELD?'),('safe_boxes','IN A BANK?'),'cream')
P['b74'][3] = lambda t,d: FIG(t,'you_stare_gold','ON YOUR FINGER?','mustard','gold_ring')
P['b75'][2] = lambda t,d: FIG(t,'you_exp_terrified',"DON'T FALL ASLEEP",'night','walkie_talkie')

# V3 section A: drawings follow the spoken thought, rather than reusing the old object-card rhythm.
P['b6'][5] = lambda t,d: REDO(t, None, [*m1.HERO('badge', "BRINK'S-MAT", t + LEAD), *redo_words('SECURITY COMPANY', t + LEAD + 8, CENTRE, CARD_BOTTOM, None)])
P['b2'][1] = lambda t,d: FIG(t, 'guard_inside_glance', 'INSIDE MAN', None)
P['b9'][1] = lambda t,d: V3_PLATE(t, 'inside-man')
P['b9'][2] = lambda t,d: KIT(t, [('key_lanyard', 'KEY'), ('clipboard', 'ROUTINE'), ('sticky_note', 'NAMES')])
P['b9'][3] = lambda t,d: REDO(t, None, [
    {'t': 'flow', 'x': CENTRE, 'y': CARD_MID, 'w': FLOW_FOUR_W, 'gap': FLOW_FOUR_GAP,
     'at': t + LEAD, 'step': 17, 'items': ['KEY', 'ROUTINE', 'NAMES', 'VAULT']},
])
P['b9'][4] = lambda t,d: EQ(t, [('guard_inside_hold_door', '2 GUARDS'), ('guard_vault_dial', '1 CODE'), ('vault_dial', 'VAULT')], ['=', '='], None)
P['b10'][1] = lambda t,d: MARK(t, 'CUSTOMER SERVICE.', sub='5 STARS', accent='five_stars')
P['b11'][1] = lambda t,d: REDO(t, None, [*redo_words('THE CODE?', t + LEAD, CENTRE, CARD_MID, None, LABEL * 1.5), redo_sprite('vault_dial', t + LEAD, RIGHT, CARD_TOP + TINY_H, TINY_H), redo_sprite('six_masks', t + LEAD + 7, LEFT, CARD_BOTTOM, TINY_H)])
P['b12'][1] = lambda t,d: V3_STRIKE(t, 'HERO', 'TERRIFIED')
P['b12'][2] = lambda t,d: V3_PLATE(t, 'bluescreen')
P['b13'][0] = lambda t,d: SPLIT(t, ('cast:guard_inside_sweat', 'ENTER PIN'), ('cast:guard_inside_sweat', 'ENTER CODE'), None)
P['b13'][1] = lambda t,d: MARK(t, '? ? ? ?', 'plum', accent='vault_dial')
P['b13'][2] = lambda t,d: REDO(t, None, [redo_sprite('six_masks', t + LEAD, EDGE + m1.SPRITE_BOX_W / 2, CARD_BOTTOM, PAIR_H), redo_sprite('guard_exp_terrified', t + LEAD + 7, RIGHT, CARD_BOTTOM, TINY_H, cast=True), *redo_words('6 vs 1', t + LEAD, CENTRE, CARD_TOP, None, LABEL * 1.4)])
P['b15'][0] = lambda t,d: CARD_SHOT(t, CHK(t, d, [('KEY', 'tick'), ('INSIDE MAN', 'tick'), ('PLAN', 'tick'), ('CODE', 'cross')]))
P['b15'][1] = lambda t,d: V3_PLATE(t, 'password')
P['b16'][1] = lambda t,d: OBJ(t, 'swag_sack', 'CASH?', None, 'c')
P['b18'][1] = lambda t,d: V3_PLATE(t, 'boxes')
P['b19'][0] = lambda t,d: REDO(t, None, [*MARK(t, '\xa3' + '26,000,000')['els'], redo_sprite('parcel_gold', t + LEAD + 8, RIGHT, CARD_BOTTOM, TINY_H)])
P['b19'][1] = lambda t,d: REDO(t, None, [redo_sprite('five_stars', t + LEAD, CENTRE, CARD_MID + OBJECT_H / 2, OBJECT_H), {'t': 'cross', 'x': CENTRE, 'y': CARD_MID, 'size': OBJECT_H, 'at': t + LEAD + 7}, *redo_words('1 STAR', t + LEAD + 10, CENTRE, CARD_BOTTOM, None)])
P['b20'][1] = lambda t,d: KIT(t, [('diamonds', 'DIAMONDS'), ('platinum', 'PLATINUM'), ('gold_bar', 'GOLD')])
P['b20'][2] = lambda t,d: MARK(t, '$250,000', sub='IN CHEQUES', accent='bank_pen')
P['b20'][3] = lambda t,d: EQ(t, [('bank_building', 'BANK'), ('bank_pen', 'PENS')], ['+'], None, 'THE FREE PENS TOO')
P['b23'][0] = lambda t,d: OBJ(t, 'gold_bar', '1 BAR', None, 'c')
P['b23'][1] = lambda t,d: EQ(t, [('gold_bar', '1 GOLD BAR'), ('bean_can', '1 CAN')], ['='], None)
P['b23'][2] = lambda t,d: V3_PLATE(t, 'housemove')
P['b24'][1] = lambda t,d: FIG(t, 'guard_sit_floor', 'MEANWHILE...', None)
P['b25'][1] = lambda t,d: REDO(t, None, [*m1.QT('Merry Christmas.', 'ONE ROBBER', t + LEAD), redo_sprite('gold_xmas_tree', t + LEAD, RIGHT, CARD_BOTTOM, TINY_H)])
P['b26'][0] = lambda t,d: STRIKE(t, 'DECEMBER 25', 'NOVEMBER 26', 'calendar_snow')
P['b26'][1] = lambda t,d: V3_PLATE(t, 'nochill')

# Section B: the picture type follows the sentence, rather than reusing the old object-card rhythm.
def QUESTION(t, text, corners=()):
    xs = (EDGE + TINY_H, STAGE_W - EDGE - TINY_H)
    els = [*redo_words(text, t + LEAD, CENTRE, CARD_MID, None, LABEL * 1.15)]
    for n, name in enumerate(corners):
        els.append(redo_sprite(name, t + LEAD + n * 7, xs[n], CARD_TOP + TINY_H, TINY_H))
    return REDO(t, None, els)


def LINKED(t, names, centre=None):
    xs = [STAGE_W * f for f in (.22, .5, .78)]
    els = [redo_sprite(name, t + LEAD + n * 6, x, CARD_MID + TINY_H / 2, TINY_H)
           for n, (name, x) in enumerate(zip(names, xs))]
    els += [{'t': 'arrow', 'x1': xs[n] + TINY_H, 'x2': xs[n + 1] - TINY_H, 'y': CARD_MID,
             'at': t + LEAD + n * 6} for n in range(len(xs) - 1)]
    if centre:
        els.append(redo_sprite(centre, t + LEAD + 14, CENTRE, CARD_BOTTOM - LABEL * 2, TINY_H))
    els += redo_words('LINKED', t + LEAD + 18, CENTRE, CARD_BOTTOM, None)
    return REDO(t, None, els)


def PROGRESSION(t):
    sizes = [STAGE_H * f for f in (.32, .26, .20, .14)]
    xs = [STAGE_W * f for f in (.18, .4, .62, .82)]
    baseline = STAGE_H * .68
    els = [redo_sprite('scrap_lump', t + LEAD + n * 6, x, baseline, h)
           for n, (x, h) in enumerate(zip(xs, sizes))]
    els += [{'t': 'arrow', 'x1': xs[0], 'x2': xs[-1],
             'y': PROGRESSION_ARROW_Y, 'at': t + LEAD}]
    els += redo_words('BIT BY BIT', t + LEAD + 18, CENTRE, CARD_BOTTOM, None)
    return REDO(t, None, els)


def OBJECT_CARD(shot, t):
    return shot


P['b27'][1] = lambda t,d: MARK(t, 'LUCKIEST IN BRITAIN', accent='horseshoe')
P['b29'][0] = lambda t,d: QUESTION(t, 'WHAT THE MOVIES SKIP?', ('phone_box',))
P['b29'][1] = lambda t,d: SPLIT(t, ('gold_bar', 'SERIAL NUMBER'), ('meal_deal', 'MEAL DEAL? NO.'), None, 'right')
P['b30'][0] = lambda t,d: REDO(t, None, m1.QT('Do you take gold?', 'TESCO', t + LEAD))
P['b31'][0] = lambda t,d: MARK(t, '3 TONS', accent='gold_bar')
P['b31'][1] = lambda t,d: STRIKE(t, '1 GRAM', 'CAN\'T USE IT', 'gold_bar')
P['b32'][1] = lambda t,d: REDO(t, None, [
    {'t': 'flow', 'x': CENTRE, 'y': CARD_MID, 'w': STAGE_W * .22, 'gap': LABEL * 1.7,
     'at': t + LEAD, 'step': 8, 'items': ['GOLD BAR', 'FURNACE', 'SCRAP']},
    redo_sprite('furnace', t + LEAD + 7, CENTRE, CARD_BOTTOM, TINY_H)])
P['b32'][2] = lambda t,d: PROGRESSION(t)
P['b33'][0] = lambda t,d: KIT(t, [('furnace', 'FURNACE'), ('swag_sack', 'FENCE'), ('bank_pen', 'BANKER')])
P['b33'][1] = lambda t,d: LINKED(t, ('furnace', 'swag_sack', 'bank_building'), 'six_masks')
P['b34'][0] = lambda t,d: REDO(t, None, [
    {'t': 'grid', 'x': CENTRE, 'y': CARD_MID, 'w': STAGE_W * .46, 'icon': 'man', 'cols': 4, 'rows': 2,
     'odd': {'index': 5, 'icon': 'face'}, 'at': t + LEAD, 'step': 6},
    *redo_words('+1 +1 +1', t + LEAD + 12, CENTRE, CARD_BOTTOM, None)])
P['b34'][1] = lambda t,d: V3_PLATE(t, 'groupchat')
P['b35'][1] = lambda t,d: OBJECT_CARD(OBJ(t, 'glowing_shed', 'GARDEN SHED', None, 'c'), t)
P['b35'][2] = lambda t,d: MARK(t, 'IN A SHED.', accent='crucible')
P['b36'][0] = lambda t,d: OBJECT_CARD(OBJ(t, 'phone_box', '999', None, 'c'), t)
P['b39'][0] = lambda t,d: MARK(t, 'BIGGEST IN BRITAIN', accent='gold_bar')
def QUESTION_MARK_EQ(t):
    xs = [STAGE_W * f for f in (.3, .7)]
    height = eq_height([('crucible', 'CRUCIBLE'), ('glowing_shed', 'SHED')], xs, ['?'])
    return REDO(t, None, [
        redo_sprite('crucible', t + LEAD, xs[0], CARD_MID + height / 2, height),
        redo_sprite('glowing_shed', t + LEAD + 6, xs[1], CARD_MID + height / 2, height),
        {'t': 'words', 'text': '?', 'x': CENTRE, 'y': CARD_MID, 'size': LABEL * 2,
         'font': 'marker', 'at': t + LEAD + 6},
        *redo_words('CRUCIBLE', t + LEAD + 12, xs[0], CARD_BOTTOM, None),
        *redo_words('SHED', t + LEAD + 12, xs[1], CARD_BOTTOM, None),
    ])


def STRIKE_RIGHT(t):
    import card_lint
    size, gap = LABEL * 1.5, LABEL * .4
    right_w = card_lint.text_w('RIGHT', size)
    postcode_w = card_lint.text_w('POSTCODE', size)
    left = CENTRE - (right_w + gap + postcode_w) / 2
    right_x = left + right_w / 2
    postcode_x = left + right_w + gap + postcode_w / 2
    return REDO(t, None, [
        *redo_words('WRONG', t + LEAD, CENTRE, CARD_TOP, None, size),
        *redo_words('RIGHT', t + LEAD + 7, right_x, CARD_BOTTOM, None, size),
        *redo_words('POSTCODE', t + LEAD + 7, postcode_x, CARD_BOTTOM, None, size),
        {'t': 'cross', 'x': right_x, 'y': CARD_BOTTOM, 'size': right_w / 2, 'at': t + LEAD + 10},
        redo_sprite('police_helmet', t + LEAD, RIGHT, CARD_MID + TINY_H / 2, TINY_H),
    ])


P['b39'][1] = lambda t,d: QUESTION_MARK_EQ(t)
P['b39'][2] = lambda t,d: STRIKE_RIGHT(t)
P['b40'][0] = lambda t,d: QUESTION(t, 'WHO HELPED?', ('key_lanyard', 'vault_door'))
P['b40'][1] = lambda t,d: KIT(t, [('key_lanyard', 'KEY'), ('clipboard', 'ROUTINE'), ('police_helmet', 'CODES')])
P['b40'][2] = lambda t,d: V3_PLATE(t, 'silhouette')
P['b41'][1] = lambda t,d: OBJECT_CARD(OBJ(t, 'case_file', 'ANTHONY BLACK', None, 'c'), t)
def LINKED_LOW(t, names):
    xs = [STAGE_W * f for f in (.22, .5)]
    sprite_y = CARD_BOTTOM - LABEL * 2
    els = [redo_sprite(name, t + LEAD + n * 6, x, sprite_y, TINY_H)
           for n, (name, x) in enumerate(zip(names, xs))]
    els += [{'t': 'arrow', 'x1': xs[0] + TINY_H, 'x2': xs[1] - TINY_H, 'y': CARD_MID,
             'at': t + LEAD}]
    els += redo_words('LINKED', t + LEAD + 12, CENTRE, CARD_BOTTOM, None)
    return REDO(t, None, els)


P['b42'][0] = lambda t,d: LINKED_LOW(t, ('police_helmet', 'six_masks'))
P['b42'][1] = lambda t,d: SPLIT(t, ('cast:guard_inside_glance', 'SISTER'), ('cast:boss_exp_neutral', 'CREW'), None)
P['b42'][2] = lambda t,d: OBJ(t, 'sticky_note', 'OR...', None, 'c')
P['b42'][3] = lambda t,d: REDO(t, None, [redo_sprite('case_file', t + LEAD, LEFT, CARD_BOTTOM, OBJECT_H),
                                           redo_sprite('police_helmet', t + LEAD + 7, RIGHT, CARD_BOTTOM, OBJECT_H),
                                           *redo_words('ON FILE', t + LEAD + 12, CENTRE, CARD_TOP, None)])
P['b43'][0] = lambda t,d: STRIKE(t, 'GUNS', 'VAN', 'police_helmet')
P['b43'][1] = lambda t,d: STRIKE(t, 'GOLD', 'HIRED A GUY', 'gold_bar')
P['b43'][2] = lambda t,d: V3_PLATE(t, 'familytree')
P['b43'][3] = lambda t,d: V3_PLATE(t, 'mumsnumber')
P['b44'][1] = lambda t,d: V3_PLATE(t, 'walls')
P['b44'][2] = lambda t,d: REDO(t, None, [{'t': 'flow', 'x': CENTRE, 'y': CARD_MID, 'w': STAGE_W * .22,
                                             'gap': LABEL * 1.7, 'at': t + LEAD, 'step': 8,
                                             'items': ['TALKS', 'CONFESSES', 'NAMES']}])

# Section C: each card follows the particular claim rather than the old object-card rhythm.
def timeline_ends(left, right):
    import card_lint
    return (EDGE + card_lint.text_w(left, TIMELINE_LABEL) / 2,
            STAGE_W - EDGE - card_lint.text_w(right, TIMELINE_LABEL) / 2)


def V3_TIMELINE(t, left, right, bracket):
    x1, x2 = timeline_ends(left, right)
    return REDO(t, None, [{'t': 'timeline', 'x1': x1, 'x2': x2,
                            'y': CARD_MID, 'left': left, 'right': right, 'at': t + LEAD,
                            'bracket': bracket, 'bracketAt': t + LEAD + 8}])


def V3_STRIKE(t, top, bottom, sticker=None):
    import card_lint
    size = LABEL * 1.35
    els = [*redo_words(top, t + LEAD, CENTRE, CARD_TOP, None, size),
           {'t': 'cross', 'x': CENTRE, 'y': CARD_TOP,
            'size': max(size, card_lint.text_w(top, size) / 2), 'at': t + LEAD + 7},
           *redo_words(bottom, t + LEAD + 10, CENTRE, CARD_BOTTOM, None, size)]
    if sticker:
        els.append(redo_sprite(sticker, t + LEAD, RIGHT, CARD_MID + TINY_H / 2, TINY_H))
    return REDO(t, None, els)


P['b48'][0] = lambda t,d: V3_TIMELINE(t, 'ROBBERY', 'WEEKS LATER', 'MOVED HOUSE')
P['b48'][3] = lambda t,d: OBJ(t, 'rottweilers', 'BRINKS & MAT', None, 't')
P['b49'][0] = lambda t,d: MARK(t, 'WORST SECRET EVER.', accent='rottweilers')
P['b51'][0] = lambda t,d: QUESTION(t, 'HIS SHARE?', ('cash_bundles',))
P['b51'][2] = lambda t,d: V3_STRIKE(t, 'LOOK AFTER IT', 'LEAKS', 'leaky_bucket')
P['b51'][3] = lambda t,d: SPLIT(t, ('cash_bundles', 'STOLEN'), ('cash_bundles', 'STOLEN BACK'), None)
P['b52'][0] = lambda t,d: MARK(t, 'YOUR ANSWER:', accent='swag_sack')
P['b52'][2] = lambda t,d: V3_PLATE(t, 'newname')
P['b53'][0] = lambda t,d: OBJ(t, 'gavel', 'LOCKED UP', None, 'c')
P['b53'][1] = lambda t,d: OBJ(t, 'gold_walkers', 'ITS OWN CREW', None, 'c')
P['b54'][1] = lambda t,d: MARK(t, '\xa3' + '13,000,000', accent='bank_building')
P['b54'][2] = lambda t,d: OBJ(t, 'bank_building', 'BRISTOL?', None, 'c')
P['b55'][3] = lambda t,d: MARK(t, 'NOT GUILTY.', accent='gavel')
P['b56'][0] = lambda t,d: V3_TIMELINE(t, '1985 NOT GUILTY', '1986 14 YEARS', 'YEAR LATER')
P['b57'][1] = lambda t,d: REDO(t, None, [
    redo_sprite('chips_cone', t + LEAD, STAGE_W * .3, CARD_MID + PAIR_H / 2, PAIR_H),
    *redo_words('=', t + LEAD + 6, CENTRE, CARD_MID, None, LABEL * 1.4),
    *redo_words('FISH SUPPER?', t + LEAD + 12, STAGE_W * .72, CARD_MID, None, LABEL * 1.2),
    *redo_words('11 CHIPS', t + LEAD + 8, STAGE_W * .3, CARD_BOTTOM, None),
])
P['b58'][3] = lambda t,d: REDO(t, None, [
    redo_sprite('fake_bar', t + LEAD, LEFT, CARD_BOTTOM, OBJECT_H),
    redo_sprite('scrap_lump', t + LEAD + 7, RIGHT, CARD_BOTTOM, OBJECT_H),
    *redo_words('GOLD PAINT', t + LEAD, LEFT, CARD_TOP, None),
    *redo_words('TUNGSTEN', t + LEAD + 7, RIGHT, CARD_TOP, None),
])
P['b59'][0] = lambda t,d: OBJ(t, 'fake_bar', 'KNOCK-OFF', None, 'c')
P['b59'][1] = lambda t,d: REDO(t, None, [
    redo_sprite('fake_bar', t + LEAD, STAGE_W * .22, CARD_MID + PAIR_H / 2, PAIR_H),
    *redo_words('+', t + LEAD + 5, STAGE_W * .42, CARD_MID, None, LABEL * 1.3),
    redo_sprite('fake_bar', t + LEAD + 8, STAGE_W * .58, CARD_MID + PAIR_H / 2, PAIR_H),
    *redo_words('=', t + LEAD + 12, STAGE_W * .76, CARD_MID, None, LABEL * 1.3),
    *redo_words('CRIME MARKET', t + LEAD + 15, CENTRE, CARD_BOTTOM, None),
])
P['b60'][1] = lambda t,d: OBJ(t, 'furnace', 'FOUND IT', None, 'c')
P['b61'][0] = lambda t,d: V3_STRIKE(t, 'GUILTY', 'CLEARED', 'gavel')
P['b61'][1] = lambda t,d: MARK(t, 'GOLDFINGER.', accent='gold_finger')
P['b62'][0] = lambda t,d: REDO(t, None, [redo_sprite('court_scroll', t + LEAD, CENTRE, OBJECT_BASE, OBJECT_H),
                                            *redo_words('ON THE RECORD', t + LEAD + 8, CENTRE, OBJECT_LABEL, None)])

# Section D: the closing cards each use the visual grammar of the line being said.
COMPARE_H = STAGE_H * .36


def V3_COMPARE(t):
    return REDO(t, None, [
        redo_sprite('long_receipt', t + LEAD, LEFT, CARD_BOTTOM, COMPARE_H),
        redo_sprite('guard_exp_terrified', t + LEAD + 7, RIGHT, CARD_BOTTOM, TINY_H, cast=True),
        *redo_words('PAY IT ALL', t + LEAD + 10, CENTRE, CARD_TOP, None),
    ])


def V3_SCROLL_STRIKE(t):
    return REDO(t, None, [
        redo_sprite('court_scroll', t + LEAD, CENTRE, OBJECT_BASE, OBJECT_H),
        {'t': 'cross', 'x': CENTRE, 'y': CARD_MID, 'size': OBJECT_H, 'at': t + LEAD + 7},
        *redo_words('THROWN OUT', t + LEAD + 10, CENTRE, CARD_BOTTOM, None),
    ])


P['b63'][0] = lambda t,d: QUESTION(t, 'WHERE DID IT GO?', ('gold_bar', 'field_mound'))
P['b64'][0] = lambda t,d: REDO(t, None, [
    {'t': 'flow', 'x': CENTRE, 'y': CARD_MID, 'w': STAGE_W * .22, 'gap': LABEL * 1.7,
     'at': t + LEAD, 'step': 8, 'items': ['BARS', 'MELTED', 'SHOPS']},
])
P['b64'][2] = lambda t,d: REDO(t, None, [
    {'t': 'grid', 'x': CENTRE, 'y': CARD_MID, 'w': STAGE_W * .68, 'icon': 'coin', 'cols': 6, 'rows': 3,
     'odd': {'index': 11, 'icon': 'crown'}, 'at': t + LEAD, 'step': 4},
])
P['b64'][3] = lambda t,d: V3_PLATE(t, 'ring')
P['b65'][0] = lambda t,d: FIG(t, 'boss_watch', "I'LL WAIT", None, 'gold_ring', sticker_y=CARD_TOP + TINY_H)
P['b66'][1] = lambda t,d: OBJ(t, 'shovel_mound', 'STILL BURIED?', None, 'c')
P['b67'][0] = lambda t,d: MARK(t, '\xa3' + '26,000,000', accent='gold_bar')
P['b67'][1] = lambda t,d: OBJ(t, 'reward_poster', '\xa3' + '2,000,000 REWARD', None, 'c')
P['b67'][3] = lambda t,d: V3_COMPARE(t)
P['b68'][0] = lambda t,d: V3_PLATE(t, 'payment')
P['b69'][0] = lambda t,d: V3_SCROLL_STRIKE(t)
P['b69'][1] = lambda t,d: MARK(t, '25 SECONDS', accent='stopwatch')
P['b70'][0] = lambda t,d: REDO(t, None, [
    {'t': 'grid', 'x': CENTRE, 'y': CARD_MID, 'w': STAGE_W * .46, 'icon': 'grave', 'cols': 4, 'rows': 2,
     'odd': {'index': 5, 'icon': 'goldbar'}, 'at': t + LEAD, 'step': 6},
])
P['b70'][1] = lambda t,d: OBJ(t, 'cursed_bar', 'THE CURSE', None, 'c')
P['b70'][2] = lambda t,d: REDO(t, None, [
    {'t': 'timeline', 'x1': timeline_ends('1983 ROBBERY', '2015')[0], 'x2': timeline_ends('1983 ROBBERY', '2015')[1], 'y': CARD_MID,
     'left': '1983 ROBBERY', 'right': '2015', 'at': t + LEAD,
     'bracket': 'GOLDFINGER', 'bracketAt': t + LEAD + 8},
    redo_sprite('headstone', t + LEAD + 12, RIGHT, CARD_BOTTOM, TINY_H),
])
P['b72'][0] = lambda t,d: QUESTION(t, 'HOW LONG?', ('stopwatch',))
P['b72'][1] = lambda t,d: MARK(t, '10 DAYS', accent='calendar_snow')
P['b72'][2] = lambda t,d: OBJ(t, 'passport', 'NEW YOU', None, 'c')
P['b74'][1] = lambda t,d: FIG(t, 'boss_exp_neutral', 'SEAN BEAN', None)
P['b74'][2] = lambda t,d: SPLIT(t, ('gold_ring', '1983'), ('gold_ring', 'TODAY ?'), None)
P['b74'][3] = lambda t,d: KIT(t, [('field_mound', 'FIELD?'), ('cash_bundles', 'BANK?'), ('gold_finger', 'FINGER?')])
P['b75'][2] = lambda t,d: FIG(t, 'you_exp_terrified', "DON'T.", None, 'shovel_mound')

# One compact registry keeps PLAN metadata out of individual builders.
V3_TAGS = {
    ('b2', 1): ('object', 'hook'), ('b2', 2): ('object', 'hook'), ('b3', 2): ('grid', None), ('b3', 3): ('object', None), ('b3', 4): ('slam', None),
    ('b5', 1): ('kit', None), ('b6', 1): ('hugenum', None), ('b6', 3): ('proof', 'unit7'), ('b6', 5): ('proof', 'unit7'), ('b7', 0): ('narrator', None), ('b7', 1): ('quote', None), ('b8', 0): ('strike', None),
    ('b9', 1): ('fused', 'inside'), ('b9', 2): ('kit', 'inside'), ('b9', 3): ('chain', 'inside'), ('b9', 4): ('equation', 'inside'), ('b10', 1): ('slam', None), ('b11', 1): ('question', 'code'), ('b12', 1): ('strike', 'code'), ('b12', 2): ('metaphor', 'code'), ('b13', 0): ('thennow', 'code'), ('b13', 1): ('slam', 'code'), ('b13', 2): ('compare', 'code'),
    ('b15', 0): ('kit', None), ('b15', 1): ('metaphor', None), ('b16', 1): ('object', 'gold'), ('b18', 1): ('fused', 'gold'), ('b19', 0): ('hugenum', 'gold'), ('b19', 1): ('object', 'gold'), ('b20', 1): ('kit', 'gold'), ('b20', 2): ('hugenum', 'gold'), ('b20', 3): ('equation', 'gold'), ('b21', 0): ('hugenum', 'gold'), ('b22', 0): ('quote', 'gold'), ('b23', 0): ('object', 'gold'), ('b23', 1): ('equation', 'gold'), ('b23', 2): ('metaphor', 'gold'), ('b24', 1): ('narrator', None), ('b25', 1): ('quote', None), ('b26', 0): ('strike', None), ('b26', 1): ('fused', None),
    ('b27', 1): ('slam', None), ('b29', 0): ('question', 'sell'), ('b29', 1): ('split', 'sell'), ('b30', 0): ('quote', 'sell'), ('b31', 0): ('hugenum', 'sell'), ('b31', 1): ('strike', 'sell'), ('b32', 1): ('chain', 'sell'), ('b32', 2): ('progression', 'sell'), ('b33', 0): ('kit', 'sell'), ('b33', 1): ('linked', 'sell'), ('b34', 0): ('grid', 'chat'), ('b34', 1): ('metaphor', 'chat'), ('b35', 1): ('object', 'shed'), ('b35', 2): ('slam', 'shed'), ('b36', 0): ('object', 'shed'), ('b39', 0): ('hugenum', 'shed'), ('b39', 1): ('equation', 'shed'), ('b39', 2): ('strike', 'shed'), ('b40', 0): ('question', 'inside2'), ('b40', 1): ('kit', 'inside2'), ('b40', 2): ('silhouette', 'inside2'), ('b41', 1): ('proof', 'inside2'), ('b42', 0): ('linked', 'family'), ('b42', 1): ('split', 'family'), ('b42', 2): ('object', 'family'), ('b42', 3): ('proof', 'family'), ('b43', 0): ('strike', 'family'), ('b43', 1): ('strike', 'family'), ('b43', 2): ('metaphor', 'family'), ('b43', 3): ('fused', 'family'), ('b44', 1): ('metaphor', 'confess'), ('b44', 2): ('chain', 'confess'), ('b45', 0): ('quote', 'confess'),
    ('b48', 0): ('timeline', None), ('b48', 2): ('proof', None), ('b48', 3): ('object', None), ('b49', 0): ('slam', None),
    ('b51', 0): ('question', 'share'), ('b51', 2): ('strike', 'share'), ('b51', 3): ('thennow', 'share'), ('b52', 0): ('slam', None), ('b52', 2): ('fused', None),
    ('b53', 0): ('object', None), ('b53', 1): ('metaphor', None), ('b54', 1): ('hugenum', 'bristol'), ('b54', 2): ('object', 'bristol'), ('b55', 0): ('proof', 'bristol'), ('b55', 3): ('slam', None), ('b56', 0): ('timeline', None), ('b57', 1): ('equation', None),
    ('b58', 0): ('map', 'fake'), ('b58', 2): ('split', 'fake'), ('b58', 3): ('xsection', 'fake'), ('b59', 0): ('object', 'fake'), ('b59', 1): ('equation', 'fake'), ('b60', 1): ('object', None), ('b61', 0): ('strike', 'goldfinger'), ('b61', 1): ('slam', 'goldfinger'), ('b62', 0): ('proof', None),
    ('b63', 0): ('question', 'where'), ('b64', 0): ('chain', 'where'), ('b64', 2): ('grid', 'where'), ('b64', 3): ('metaphor', 'where'), ('b65', 0): ('narrator', 'where'), ('b66', 1): ('object', 'where'),
    ('b67', 0): ('hugenum', 'money'), ('b67', 1): ('object', 'money'), ('b67', 2): ('proof', 'money'), ('b67', 3): ('compare', 'money'), ('b68', 0): ('meter', 'money'), ('b69', 0): ('strike', None), ('b69', 1): ('hugenum', None),
    ('b70', 0): ('grid', 'curse'), ('b70', 1): ('metaphor', 'curse'), ('b70', 2): ('timeline', 'curse'), ('b72', 0): ('question', None), ('b72', 1): ('hugenum', None), ('b72', 2): ('fused', None),
    ('b74', 0): ('proof', 'film'), ('b74', 1): ('object', 'film'), ('b74', 2): ('thennow', None), ('b74', 3): ('kit', None), ('b75', 2): ('narrator', None),
}
for (beat, index), (fmt, thread) in V3_TAGS.items():
    P[beat][index] = tagged(P[beat][index], fmt, thread)


def lint_window_ep03(name, shots, errors, partial):
    """m1.lint_window minus the split/transform quota (the locked table authors none)."""
    n = len(shots)
    if not partial and len({m1.framing(s) for s in shots}) < m1.FRAMINGS_MIN:
        errors.append(f'{name}: framings {sorted({m1.framing(s) for s in shots})} < {m1.FRAMINGS_MIN}')
    cards = [s for s in shots if 'card' in s['bg']]
    word_cards = [s for s in cards if all(e['t'] in m1.TEXT_ELS for e in s['els'])]
    if len(word_cards) > m1.WORD_CARD_SHARE * n:
        errors.append(f'{name}: {len(word_cards)} word-only cards > {m1.WORD_CARD_SHARE:.0%}')
    one_obj = [s for s in cards if s['bg'].get('tone') or len([e for e in s['els'] if e['t'] not in m1.TEXT_ELS and e['t'] != 'sprite']) == 1]
    if not partial and len(one_obj) < m1.ONE_OBJECT_MIN:
        errors.append(f'{name}: {len(one_obj)} one-object cards < {m1.ONE_OBJECT_MIN}')
    icon_uses = collections.Counter(i for s in shots for i in m1.icons_of(s))
    errors += [f'{name}: icon {k} used {v}x > {m1.ICON_USES_MAX}' for k, v in icon_uses.items() if v > m1.ICON_USES_MAX]
    sprite_uses = collections.Counter(e['src'] for s in shots for e in s['els'] if e['t'] == 'sprite')
    errors += [f'{name}: sprite {k} used {v}x > {m1.SPRITE_MAX}' for k, v in sprite_uses.items() if v > m1.SPRITE_MAX]
    layouts = collections.Counter(t for s in shots for t in set(m1.layout_of(s)))
    errors += [f'{name}: {t} used {c}x > {m1.TYPE_CAP.get(t, m1.TYPE_CAP_ANY)}' for t, c in layouts.items()
               if c > m1.TYPE_CAP.get(t, m1.TYPE_CAP_ANY)]


def build():
    tl = json.loads((ASSETS / AUDIO / 'timeline.json').read_text(encoding='utf-8'))
    ids = [b['id'] for b in tl['beats']]
    beats = tl['beats'][:ids.index(LAST_BEAT) + 1]
    vo_end = tl['totalFrames']
    total = vo_end + 7 * tl['fps']
    errors, fits = [], []
    starts = [s['start'] for b in beats for s in b['shots']] + [vo_end]
    shots, k = [], 0
    for b in beats:
        fns = P.get(b['id'], [])
        if len(fns) != len(b['shots']):
            errors.append(f"{b['id']}: {len(fns)} builders for {len(b['shots'])} timeline shots")
            fns = (fns + [None] * len(b['shots']))[:len(b['shots'])]
        for fn in fns:
            t, d = starts[k], starts[k + 1] - starts[k]
            k += 1
            if fn is None:
                continue
            shots.append(fn(t, d))
    if errors:
        return None, errors, fits, None

    shots.append(OUTRO_SHOT(vo_end))
    # ep02's legacy helper intentionally normalizes cards to plain paper.  Restore
    # the redo palette afterward while retaining its underlay behavior for legacy cards.
    e2.add_card_underlays(shots)
    for s in shots:
        if s['bg'].get('card'):
            s['bg']['tone'] = 'white'

    out, prev_bg = [], None
    for i, s in enumerate(shots):
        end = shots[i + 1]['start'] if i + 1 < len(shots) else total
        tag = f'@{s["start"]}'
        if end - s['start'] < m1.MIN_SHOT:
            errors.append(f'{tag}: shot only {end - s["start"]}f')
        key = m1.bg_key(s['bg'])
        # card -> card is allowed by the locked table; every other repeated background is not.
        if key == prev_bg and key != 'card':
            errors.append(f'{tag}: same background as previous shot ({key})')
        prev_bg = key
        if key == 'card':
            # Legacy cards cap decorative sprites at icon height; redo cards deliberately make the drawing the subject.
            if not s['bg'].get('tone'):
                for e in s['els']:
                    if e['t'] == 'sprite':
                        e['h'] = min(e['h'], m1.ICON_H)
            lines = [e['text'] for e in s['els'] if e['t'] == 'words']
            # V3 kit/equation cards deliberately put one short label under each item.
            if not s['bg'].get('tone') and not s.get('fmt') and len(lines) > m1.CARD_LINES_MAX:
                errors.append(f'{tag}: card has {len(lines)} lettered lines > {m1.CARD_LINES_MAX}')
            errors += [f'{tag}: card line "{t}" > {m1.CARD_WORDS_MAX} words' for t in lines if len(t.split()) > m1.CARD_WORDS_MAX]
        # The HERO/TERRIFIED strike card deliberately has no supporting subject: the crossed-out
        # word is the whole visual requested for that beat.
        if m1.text_only(s) and not (s.get('fmt') == 'strike' and
                                    {e.get('text') for e in s['els'] if e['t'] == 'words'} == {'HERO', 'TERRIFIED'}):
            errors.append(f'{tag}: text-only shot, needs a living picture')
        errors += [f'{tag}: banned icon {i}' for i in m1.icons_of(s) if i in BANNED_ICONS]
        errors += [f'{tag}: count n={e["n"]} > engine COUNT_MAX {m1.COUNT_MAX}' for e in s['els']
                   if e['t'] == 'count' and not 1 <= e['n'] <= m1.COUNT_MAX]
        fits += [f'{tag} {m}' for m in m1.fit_words(s)]
        fits += [f'{tag} {m}' for m in e2.fit_text_bottom(s)]
        fits += [f'{tag} {m}' for m in e2.fit_stamps(s)]
        fits += [f'{tag} {m}' for m in m1.fit_sprites(s)]
        fits += [f'{tag} {m}' for m in m1.clear_meter(s)]
        e2.check_overlap(s)
        if s['start'] == 0 and min(e['size'] for e in s['els'] if e['t'] in ('words', 'slam')) < e2.HOOK_MIN_SIZE:
            raise SystemExit('f0 0: hook below minimum readable size')
        errors += [f'{tag}: "{t}" runs under the meter box' for t in m1.meter_hits(s)]
        for e in s['els']:
            for t in e2.el_times(e):
                if not s['start'] <= t <= end - m1.TAIL:
                    errors.append(f'{tag}-{end}: {e["t"]} {e.get("text", e.get("label", e.get("title", "")))} at {t} outside shot')
        shot = {'f0': s['start'], 'f1': end, 'bg': s['bg']}
        for k2 in ('cam', 'chip', 'chipAt', 'chipPos', 'meter', 'fmt', 'thread'):
            if k2 in s and s[k2] is not None:
                shot[k2] = s[k2]
        shot['els'] = s['els']
        out.append(shot)

    e2.add_card_sheets(shots)
    cards = [s for s in shots if 'card' in s['bg']]
    for a, b in zip(cards, cards[1:]):
        shared = set(m1.layout_of(a)) & set(m1.layout_of(b))
        if shared:
            errors.append(f'cards {a["start"]} and {b["start"]} repeat layout {shared}')
    windows = collections.defaultdict(list)
    for s in shots:
        windows[s['start'] // MINUTE].append(s)
    last = max(windows)
    for w, ws in sorted(windows.items()):
        if w == 0 and len(ws) < m1.MIN1_CUTS:
            errors.append(f'min0: {len(ws)} cuts < {m1.MIN1_CUTS}')
        lint_window_ep03(f'min{w}', ws, errors, partial=(w == last and total - w * MINUTE < MINUTE))
    errors += e2.reuse_errors(shots)
    stats = (len(shots), len(cards), dict(collections.Counter(m1.framing(s) for s in shots)))
    return ({'_doc': 'ep03 full episode (b1-b75), generated by tools/ink/ep03_full_shots.py; edit there.',
             'part': 'full', 'f0': 0, 'f1': total, 'shots': out}, errors, fits, stats)


def main():
    # FITS/ERRORS echo on-screen text; print UTF-8 regardless of the console locale.
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    part, errors, fits, stats = build()
    if fits:
        print('FITS:', *fits, sep='\n  ')
    if errors:
        print('ERRORS:', *errors, sep='\n  ')
        if '--draft' not in sys.argv:
            sys.exit(1)
        print('DRAFT: written despite lint errors (preview only)')
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'full.json').write_text(json.dumps(part, separators=(',', ':')), encoding='utf-8')
    print(f'OK ep03 full: {stats[0]} shots ({stats[1]} cards), {part["f1"]} frames, framings {stats[2]}')


if __name__ == '__main__':
    main()
