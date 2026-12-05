"""Shared explain-card lint for every Pastly episode (playbook: second-brain skills/pastly-explainer/reference/explain-cards.md).

Lifted from tests/ink/ep03_full_shots_check.py check_redo (2026-12-06) and extended with the format rules Zen asked
for ("not the repeated pattern ... more match to what it currently saying like Ink ... Ink got a lot of format").

An explain card = a shot whose bg is a card ({card: true}) or a whole-card plate under ink/cards/. Every explain card
carries `fmt` (one of FORMATS, the catalog's technique) and may carry `thread` (running-thread id: same drawing
across cuts, a twist each cut).

Per card : fmt known; no boxed tag; words charset; words + sprites inside the title-safe area; words off sprites;
           sprites off each other; paper-coloured words on dark tones.
Episode  : no fmt on more than FMT_MAX of cards; at least FMT_MIN distinct fmts; no fmt twice in a row (unless both
           cards share one thread); at least THREADS_MIN threads; each sticker at subject size (>= ACCENT_H) used by at
           most STICKER_MAX threads/lone cards (tiny corner accents are free).
Use      : errors = card_lint.lint(shots, public_dir)   -> list of strings, empty = pass.
"""
import collections
import pathlib
import re

STAGE_W, STAGE_H = 1920, 1080           # = engine stage (tokens.ts / Root.tsx), change together
EDGE = STAGE_H * .05                    # title-safe margin on every side (broadcast title-safe ~5%)
LINE_H = 1.2                            # words box height per px of font size (ep02 content_box)
SPRITE_BOX_W = 900                      # = InkProof.tsx SPRITE_BOX_W, sprite fit width cap; change together
CLEAR = 0                               # boxes may touch, never overlap
FONT_FILE = 'C:/Windows/Fonts/Inkfree.ttf'   # face behind 'Ink Free' (words element); = ep02_full_shots FONT_FILE
BOLD_ALLOWANCE = 1.05                   # = ep02_full_shots BOLD_ALLOWANCE (synthetic bold); change together
WORD_GAP = .28                          # = InkProof.tsx WORD_GAP (between words only), change together
LETTER_SPACING = 2                      # = InkProof.tsx Words letterSpacing px, change together
MARKER_FILE = str(pathlib.Path(__file__).resolve().parents[2] / 'engine/shared/fonts/Anton-Regular.ttf')  # words font 'marker'
TEXT_OK = re.compile(r"^[ -~\xa3]*$")   # printable ASCII plus the pound sign; anything else is an encoding slip
DARK_TONES = {'slate', 'night', 'plum', 'court'}   # = tokens.ts CARD_TONES dark half; change together
WHOLE_CARD_DIR = 'ink/cards/'

FMT_MAX = .15        # Zen 12-06: ep03 v2 had OBJ+FIG on 73% of cards = "repeated pattern"
FMT_MIN = 10         # playbook: spread at least 10 catalog techniques per episode
THREADS_MIN = 2      # playbook: at least 2 running threads
STICKER_MAX = 2      # subject-size uses per sticker; a running thread counts once (same drawing on purpose)
ACCENT_H = .15 * STAGE_H   # smaller sprites are corner accents (playbook: stock icons OK as tiny accents), not counted

# Catalog techniques (explain-cards.md section 2). 'object' = sticker + caption, the fallback.
FORMATS = {
    'hugenum', 'slam', 'question', 'strike', 'split', 'thennow', 'compare', 'kit', 'chain', 'strip', 'equation',
    'timeline', 'progression', 'grid', 'map', 'xsection', 'graph', 'meter', 'metaphor', 'fused', 'narrator', 'proof',
    'silhouette', 'linked', 'quote', 'object',
}

_FONTS = {}


def text_w(text, size, font=None):
    """Width exactly as the engine lays words out (InkProof Words): each word measured in its real face (Ink Free with
    synthetic bold, or Anton for font 'marker'), LETTER_SPACING after every glyph, WORD_GAP * size between words."""
    from PIL import ImageFont
    rsize, marker = round(size), font == 'marker'
    key = (rsize, marker)
    if key not in _FONTS:
        _FONTS[key] = ImageFont.truetype(MARKER_FILE if marker else FONT_FILE, rsize)
    words = text.upper().split(' ')
    glyphs = sum(_FONTS[key].getlength(w) for w in words) * (1 if marker else BOLD_ALLOWANCE)
    return glyphs + LETTER_SPACING * sum(len(w) for w in words) + WORD_GAP * size * (len(words) - 1)


def words_box(e):
    w, h = text_w(e['text'], e['size'], e.get('font')), e['size'] * LINE_H
    return (e['x'] - w / 2, e['y'] - h / 2, e['x'] + w / 2, e['y'] + h / 2)


def sprite_box(e, pub):
    from PIL import Image
    pw, ph = Image.open(pathlib.Path(pub) / e['src']).size
    half = min(SPRITE_BOX_W, e['h'] * pw / ph) / 2
    return (e['x'] - half, e['y'] - e['h'], e['x'] + half, e['y'])


def overlap(a, b):
    return min(a[2], b[2]) - max(a[0], b[0]) > CLEAR and min(a[3], b[3]) - max(a[1], b[1]) > CLEAR


def outside(b):
    return b[0] < EDGE or b[1] < EDGE or b[2] > STAGE_W - EDGE or b[3] > STAGE_H - EDGE


FLOW_H = .42                 # = elements.tsx FlowElement box height per box width, change together
TL_LABEL, TL_DROP = 70, 100  # = elements.tsx TimelineElement label fontSize and label offset below the line
ARROW_HEAD = 18              # = elements.tsx ArrowElement head half-height
ARROW_MIN = 1.5 * 70        # shortest readable arrow: 1.5 x LABEL (tokens.ts LABEL = 70); shorter = a broken stub
ARROW_BODY = .6              # only the middle of an arrow must stay clear (its ends may touch what it points at)


def line_boxes(e):
    """Boxes of drawn non-sprite parts the engine lays out itself: flow boxes, timeline end labels, arrow bodies."""
    if e['t'] == 'flow':
        n = len(e['items']); total = n * e['w'] + (n - 1) * e['gap']; h = e['w'] * FLOW_H
        return [('flow', (e['x'] - total / 2, e['y'] - h / 2, e['x'] + total / 2, e['y'] + h / 2))]
    if e['t'] == 'timeline':
        out = []
        for x, label in ((e['x1'], e['left']), (e['x2'], e['right'])):
            w = text_w(label, TL_LABEL)
            out.append((f'timeline "{label}"', (x - w / 2, e['y'] + TL_DROP - TL_LABEL, x + w / 2, e['y'] + TL_DROP + TL_LABEL * (LINE_H - 1))))
        return out
    if e['t'] == 'arrow':
        a, b = sorted((e['x1'], e['x2'])); cut = (b - a) * (1 - ARROW_BODY) / 2
        return [('arrow', (a + cut, e['y'] - ARROW_HEAD, b - cut, e['y'] + ARROW_HEAD))]
    return []


def is_card(shot):
    bg = shot['bg']
    return bool(bg.get('card')) or str(bg.get('plate', '')).startswith(WHOLE_CARD_DIR)


def lint_card(shot, pub, tag):
    errors = []
    fmt = shot.get('fmt')
    if fmt not in FORMATS:
        errors.append(f'{tag}: fmt {fmt!r} not in the catalog')
    els = shot['els']
    if any(e['t'] == 'tag' for e in els):
        errors.append(f'{tag}: boxed tag')
    words = [e for e in els if e['t'] == 'words']
    sprites = [(e['src'].split('/')[-1], sprite_box(e, pub)) for e in els if e['t'] == 'sprite']
    errors += [f'{tag}: bad characters in "{e["text"]}"' for e in words if not TEXT_OK.match(e['text'])]
    if shot['bg'].get('tone') in DARK_TONES:
        errors += [f'{tag}: "{e["text"]}" needs paper colour on a dark tone' for e in words if e.get('color') != 'paper']
    elif shot['bg'].get('card'):   # v3 render: '? ? ? ?' kept paper colour after its card turned white = invisible
        errors += [f'{tag}: "{e["text"]}" is paper colour on a light card (invisible)' for e in words if e.get('color') == 'paper']
    for e in words:
        b = words_box(e)
        if outside(b):
            errors.append(f'{tag}: "{e["text"]}" leaves the safe area')
        errors += [f'{tag}: "{e["text"]}" runs into {n}' for n, sb in sprites if overlap(b, sb)]
    errors += [f'{tag}: sprite {n} leaves the safe area' for n, b in sprites if outside(b)]
    errors += [f'{tag}: arrow only {abs(e["x2"] - e["x1"]):.0f} px long' for e in els if e['t'] == 'arrow' and abs(e['x2'] - e['x1']) < ARROW_MIN]
    lines = [lb for e in els for lb in line_boxes(e)]
    errors += [f'{tag}: {n} leaves the safe area' for n, b in lines if outside(b)]
    errors += [f'{tag}: {n} runs into {m}' for n, b in lines for m, sb in sprites if n.startswith(('arrow', 'flow')) and overlap(b, sb)]
    errors += [f'{tag}: {n} runs into "{e["text"]}"' for n, b in lines for e in words if overlap(b, words_box(e))]
    errors += [f'{tag}: {a[0]} runs into {b[0]}' for j, a in enumerate(sprites) for b in sprites[j + 1:] if overlap(a[1], b[1])]
    return errors


def lint(shots, pub):
    errors = []
    cards = [(i, s) for i, s in enumerate(shots) if is_card(s)]
    if not cards:
        return ['no explain cards found']
    for i, s in cards:
        errors += lint_card(s, pub, f'card shot {i} f0 {s["f0"]} ({s.get("fmt")})')
    fmts = collections.Counter(s.get('fmt') for _, s in cards)
    n = len(cards)
    errors += [f'fmt {f} on {c}/{n} cards > {FMT_MAX:.0%}' for f, c in fmts.items() if c > FMT_MAX * n]
    if len(fmts) < FMT_MIN:
        errors.append(f'only {len(fmts)} formats {dict(fmts)}, want {FMT_MIN}+')
    for (i, a), (j, b) in zip(cards, cards[1:]):
        same_thread = a.get('thread') and a.get('thread') == b.get('thread')
        if a.get('fmt') == b.get('fmt') and not same_thread:
            errors.append(f'cards shot {i} and {j} both {a.get("fmt")} in a row')
    threads = collections.Counter(s['thread'] for _, s in cards if s.get('thread'))
    real = [t for t, c in threads.items() if c >= 2]
    if len(real) < THREADS_MIN:
        errors.append(f'{len(real)} running threads (2+ cards each), want {THREADS_MIN}+')
    groups = collections.defaultdict(set)   # sticker -> thread ids / lone card ids that use it at subject size
    for i, s in cards:
        for e in s['els']:
            if e['t'] == 'sprite' and e['src'].startswith('ink/stickers/') and e['h'] >= ACCENT_H:
                groups[e['src']].add(s.get('thread') or f'card{i}')
    uses = {k: len(v) for k, v in groups.items()}
    errors += [f'sticker {k} used {v}x > {STICKER_MAX}' for k, v in uses.items() if v > STICKER_MAX]
    return errors
