"""Acceptance gate for docs/briefs/ink-ep03-full-shots.md and docs/briefs/ink-ep03-card-redo.md
(written before each build, never edited by it).

1. tools/ink/ep03_full_shots.py runs clean and writes engine/ink/parts/shots_ep03full/full.json;
2. minute 1 (the first shots up to the end of b9) is identical to the approved snapshot tests/ink/ep03_min1_snapshot.json,
   except the REDO card shots (rule 8 replaces them);
3. one shot per timeline shot for every beat, starting on its cut (b1's hook cut excepted), plus one end-screen shot
   that ends END_S seconds after the voice;
4. every referenced plate / photo / sprite exists in the ep03 public dir;
5. no plate is used twice inside one MINUTE-frame window;
6. no weapon icon anywhere;
7. rebuilding ep02 leaves engine/ink/parts/shots_ep02full/full.json byte-identical;
8. explain-card redo (Zen 12-05: "all white card are kind alike repeated pattern ... look at ink explain card"):
   every REDO shot is a toned card (bg.tone in TONES) with no boxed tag, a big drawn subject (largest sprite at least
   SUBJECT_ONE of the stage height when it is the only sprite, SUBJECT_MANY when there are several) and big hand
   lettering (a words element at least WORD_MIN px); words on a DARK tone are paper-coloured; every sticker is used at
   most STICKER_MAX times in the video; the redo cards use at least MIN_TONES tones and cream on at most CREAM_MAX of
   them; no layout signature covers more than SIG_MAX of the redo cards, and two neighbouring shots never share one.
   8b. on redo cards: words only printable ASCII + '£'; no words box (measured with the real font) overlaps a sprite
   box or leaves the EDGE safe area; no two sprites overlap.
Run: python -I tests/ink/ep03_full_shots_check.py
"""
import collections
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
PUB = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets'
TL = PUB / 'full/timeline.json'
OUT = ROOT / 'engine/ink/parts/shots_ep03full/full.json'
SNAP = ROOT / 'tests/ink/ep03_min1_snapshot.json'
EP02 = ROOT / 'engine/ink/parts/shots_ep02full/full.json'
FPS = 30
MINUTE = 60 * FPS
STAGE_W, STAGE_H = 1920, 1080
END_S = 7                     # end screen length after the voice (ep02 outro), change with the brief
BANNED = {'pistol', 'cutlass', 'cannon', 'noose'}
# the renderer throws on an unknown icon (icons.tsx default branch), so read the real name list from the engine
ICONS = set(re.findall(r"'([a-z]+)'", re.search(r'export type IconName = ([^;]+);', (ROOT / 'engine/ink/parts/icons.tsx').read_text(encoding='utf-8')).group(1)))
ASSET_KEYS = ('plate', 'photo', 'under', 'src', 'sprite', 'file')

# ---- rule 8: explain-card redo (docs/briefs/ink-ep03-card-redo.md owns the per-card plan; change together) ----
REDO = [('b2', 1), ('b9', 2), ('b9', 3), ('b10', 1), ('b11', 1), ('b12', 1), ('b16', 1), ('b19', 1), ('b20', 1),
        ('b20', 3), ('b23', 0), ('b23', 2), ('b24', 1), ('b26', 1), ('b27', 1), ('b29', 1), ('b32', 2), ('b33', 1),
        ('b34', 1), ('b35', 1), ('b35', 2), ('b36', 0), ('b39', 0), ('b39', 1), ('b39', 2), ('b40', 2), ('b41', 1),
        ('b42', 0), ('b42', 3), ('b43', 1), ('b43', 3), ('b44', 1), ('b48', 3), ('b49', 0), ('b51', 0), ('b51', 3),
        ('b53', 0), ('b54', 2), ('b55', 3), ('b57', 1), ('b59', 0), ('b59', 1), ('b61', 0), ('b61', 1), ('b64', 3),
        ('b65', 0), ('b66', 1), ('b67', 1), ('b67', 3), ('b68', 0), ('b69', 1), ('b70', 1), ('b70', 2), ('b72', 1),
        ('b72', 2), ('b74', 1), ('b74', 2), ('b74', 3), ('b75', 2)]
LIGHT_TONES = {'cream', 'mustard', 'sage', 'sky', 'mint', 'blush', 'kraft', 'berry'}
DARK_TONES = {'slate', 'night', 'plum', 'court'}
TONES = LIGHT_TONES | DARK_TONES
SUBJECT_ONE = .35             # one subject fills at least 35% of the stage height (Ink: drawing 40-60% of frame)
SUBJECT_MANY = .25            # two or three side-by-side subjects, each at least 25%
WORD_MIN = 70                 # = tokens.ts LABEL, the card label size; change together
STICKER_MAX = 2
MIN_TONES = 6
CREAM_MAX = .4
SIG_MAX = .2                  # one layout signature on at most a fifth of the redo cards
THIRD = 3                     # signature grid: stage cut in thirds both ways
# 8b (smoke render 12-06: "£" came out as Thai mojibake, words ran under stickers, masks ran into the guard):
TEXT_OK = re.compile(r"^[ -~£]*$")   # printable ASCII plus the pound sign; anything else is an encoding slip
LINE_H = 1.2                  # words box height per px of font size (ep02 content_box)
SPRITE_BOX_W = 900            # = InkProof.tsx SPRITE_BOX_W, sprite fit width cap; change together
CLEAR = 0                     # boxes may touch, never overlap
EDGE = STAGE_H * .05          # title-safe margin: 5% of stage height on every side (broadcast title-safe ~5%)


FONT_FILE = 'C:/Windows/Fonts/Inkfree.ttf'  # = ep02_full_shots FONT_FILE, the face behind 'Ink Free'; change together
BOLD_ALLOWANCE = 1.05                      # = ep02_full_shots BOLD_ALLOWANCE (synthetic bold); change together
_FONTS = {}


def text_w(text, size):
    """Measured width of upper-cased hand lettering (v3 render: the CHAR_WIDTH estimate missed GOLDFINGER by ~20%)."""
    from PIL import ImageFont
    size = round(size)
    if size not in _FONTS:
        _FONTS[size] = ImageFont.truetype(FONT_FILE, size)
    return _FONTS[size].getlength(text.upper()) * BOLD_ALLOWANCE


def words_box(e):
    w, h = text_w(e['text'], e['size']), e['size'] * LINE_H
    return (e['x'] - w / 2, e['y'] - h / 2, e['x'] + w / 2, e['y'] + h / 2)


def sprite_box(e):
    from PIL import Image
    pw, ph = Image.open(PUB / e['src']).size
    half = min(SPRITE_BOX_W, e['h'] * pw / ph) / 2
    return (e['x'] - half, e['y'] - e['h'], e['x'] + half, e['y'])


def overlap(a, b):
    return min(a[2], b[2]) - max(a[0], b[0]) > CLEAR and min(a[3], b[3]) - max(a[1], b[1]) > CLEAR


def run(script):
    r = subprocess.run([sys.executable, '-I', str(ROOT / script)], cwd=ROOT, capture_output=True, text=True,
                       encoding='utf-8', errors='replace', stdin=subprocess.DEVNULL)
    if r.returncode:
        sys.exit(f'FAIL {script} exit {r.returncode}\n{r.stdout[-3000:]}\n{r.stderr[-3000:]}')


def walk(node, out):
    if isinstance(node, dict):
        for k, v in node.items():
            if isinstance(v, str):
                out.append((k, v))
            else:
                walk(v, out)
    elif isinstance(node, list):
        for v in node:
            walk(v, out)


def signature(shot):
    """Layout fingerprint: element kinds with their coarse stage cell (thirds), text kinds by row only."""
    sig = []
    for e in shot['els']:
        if e['t'] == 'underline' or 'x' not in e or 'y' not in e:
            sig.append((e['t'],))
            continue
        row = min(THIRD - 1, int(e['y'] * THIRD // STAGE_H))
        col = min(THIRD - 1, int(e['x'] * THIRD // STAGE_W))
        sig.append((e['t'], row) if e['t'] == 'words' else (e['t'], row, col))
    return (shot['bg'].get('tone') in DARK_TONES,) + tuple(sorted(set(sig)))


def check_redo(shots, index, errors):
    redo = [index[k] for k in REDO if k in index]
    if len(redo) != len(REDO):
        errors.append(f'redo: {len(REDO) - len(redo)} REDO beats missing from the timeline')
    tones = collections.Counter()
    for i in redo:
        s, tag = shots[i], f'redo #{i} {[k for k, v in index.items() if v == i][0]}'
        bg = s['bg']
        if not bg.get('card') or bg.get('tone') not in TONES:
            errors.append(f'{tag}: not a toned card (bg {bg})')
            continue
        tones[bg['tone']] += 1
        if any(e['t'] == 'tag' for e in s['els']):
            errors.append(f'{tag}: boxed tag on a redo card')
        sprites = [e for e in s['els'] if e['t'] == 'sprite']
        need = (SUBJECT_ONE if len(sprites) == 1 else SUBJECT_MANY) * STAGE_H
        if not sprites or max(e['h'] for e in sprites) < need:
            errors.append(f'{tag}: subject too small ({max((e["h"] for e in sprites), default=0)} px < {need:.0f})')
        words = [e for e in s['els'] if e['t'] == 'words']
        if not words or max(e['size'] for e in words) < WORD_MIN:
            errors.append(f'{tag}: no hand lettering at least {WORD_MIN} px')
        if bg['tone'] in DARK_TONES and any(e.get('color') != 'paper' for e in words):
            errors.append(f'{tag}: dark tone needs paper-coloured words')
        errors += [f'{tag}: bad characters in "{e["text"]}"' for e in words if not TEXT_OK.match(e['text'])]
        sb = [(e['src'].split('/')[-1], sprite_box(e)) for e in sprites]
        # operators too (v3 render: the EQ '+' sat on the six masks)
        errors += [f'{tag}: "{e["text"]}" runs into {n}' for e in words for n, b in sb if overlap(words_box(e), b)]
        # v3 render: GOLDFINGER touched the frame edge; every words box keeps EDGE clear of the stage border
        errors += [f'{tag}: "{e["text"]}" leaves the safe area' for e in words
                   if (b := words_box(e))[0] < EDGE or b[1] < EDGE or b[2] > STAGE_W - EDGE or b[3] > STAGE_H - EDGE]
        errors += [f'{tag}: {a[0]} runs into {b[0]}' for j, a in enumerate(sb) for b in sb[j + 1:] if overlap(a[1], b[1])]
    if tones and len(tones) < MIN_TONES:
        errors.append(f'redo: only {len(tones)} tones {dict(tones)}, want {MIN_TONES}+')
    if tones and tones['cream'] > CREAM_MAX * len(redo):
        errors.append(f"redo: cream on {tones['cream']}/{len(redo)} cards > {CREAM_MAX:.0%}")
    sigs = collections.Counter(signature(shots[i]) for i in redo)
    for sig, c in sigs.items():
        if c > SIG_MAX * len(redo):
            errors.append(f'redo: one layout on {c}/{len(redo)} cards > {SIG_MAX:.0%}: {sig}')
    for a, b in zip(shots, shots[1:]):
        if 'card' in a['bg'] and 'card' in b['bg'] and (a['bg'].get('tone') or b['bg'].get('tone')) \
                and signature(a) == signature(b):
            errors.append(f"redo: neighbouring cards f0 {a['f0']} and {b['f0']} share one layout")
    uses = collections.Counter(e['src'] for s in shots for e in s['els']
                               if e['t'] == 'sprite' and e['src'].startswith('ink/stickers/'))
    errors += [f'sticker {k} used {v}x > {STICKER_MAX}' for k, v in uses.items() if v > STICKER_MAX]


def main():
    before = EP02.read_bytes()
    run('tools/ink/ep03_full_shots.py')
    part = json.loads(OUT.read_text(encoding='utf-8'))
    snap = json.loads(SNAP.read_text(encoding='utf-8'))
    tl = json.loads(TL.read_text(encoding='utf-8'))
    shots, errors = part['shots'], []
    index = {}
    n = 0
    for b in tl['beats']:
        for k, _ in enumerate(b['shots']):
            index[(b['id'], k)] = n
            n += 1
    redo_i = {index[k] for k in REDO if k in index}

    n1 = len(snap['shots'])
    if [s for i, s in enumerate(shots[:n1]) if i not in redo_i] != [s for i, s in enumerate(snap['shots']) if i not in redo_i]:
        errors.append('minute 1 (b1-b9) changed vs the approved snapshot outside the redo cards')

    want = [s['start'] for b in tl['beats'] for s in b['shots']]
    body, end = shots[:-1], shots[-1]
    if len(body) != len(want):
        errors.append(f'{len(body)} shots before the end screen, timeline has {len(want)}')
    off = [(s['f0'], w) for s, w in zip(body, want) if s['f0'] != w]
    if len(off) > 1:
        errors.append(f'shot starts off the timeline: {off[:5]}')
    if end['f0'] != tl['totalFrames'] or end['f1'] != tl['totalFrames'] + END_S * FPS:
        errors.append(f"end screen {end['f0']}-{end['f1']}, want {tl['totalFrames']}-{tl['totalFrames'] + END_S * FPS}")

    strings = []
    walk(shots, strings)
    for k, v in strings:
        if k in ASSET_KEYS and '/' in v and not (PUB / v).exists():
            errors.append(f'missing asset {v}')
        if k in ('name', 'icon') and v in BANNED:
            errors.append(f'banned weapon icon {v}')
    for s in shots:
        for e in s['els']:
            if e.get('t') == 'icon' and e.get('name') not in ICONS:
                errors.append(f"f0 {s['f0']}: unknown icon {e.get('name')}")

    per_min = collections.defaultdict(list)
    for s in body:
        p = s.get('bg', {}).get('plate')
        if p:
            per_min[s['f0'] // MINUTE].append(p)
    for m, ps in sorted(per_min.items()):
        dup = [p for p, c in collections.Counter(ps).items() if c > 1]
        if dup:
            errors.append(f'minute {m + 1}: plate reused {dup}')

    check_redo(body, index, errors)

    run('tools/ink/ep02_full_shots.py')
    if EP02.read_bytes() != before:
        errors.append('ep02 full.json changed')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print(f'OK ep03 full: {len(shots)} shots, end screen {END_S} s, minute 1 unchanged, ep02 unchanged, '
          f'{len(REDO)} redo cards varied')


if __name__ == '__main__':
    main()
