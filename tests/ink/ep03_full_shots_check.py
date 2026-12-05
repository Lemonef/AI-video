"""Acceptance gate for docs/briefs/ink-ep03-full-shots.md and docs/briefs/ink-ep03-card-redo.md
(written before each build, never edited by it).

1. tools/ink/ep03_full_shots.py runs clean and writes engine/ink/parts/shots_ep03full/full.json;
2. minute 1 (the first shots up to the end of b9) is identical to the approved snapshot tests/ink/ep03_min1_snapshot.json,
   except explain-card shots (rule 8 owns them);
3. one shot per timeline shot for every beat, starting on its cut (b1's hook cut excepted), plus one end-screen shot
   that ends END_S seconds after the voice;
4. every referenced plate / photo / sprite exists in the ep03 public dir;
5. no plate is used twice inside one MINUTE-frame window;
6. no weapon icon anywhere;
7. rebuilding ep02 leaves engine/ink/parts/shots_ep02full/full.json byte-identical;
8. explain cards v3 (Zen 12-06: "not the repeated pattern ... more match to what it currently saying like Ink"):
   every explain card passes the shared tools/ink/card_lint.py (format mix, safe area, overlaps, charset, tags);
   every card's fmt + thread equal its row in PLAN (docs/briefs/ink-ep03-v3-cards.plan.md, by shot index) and a PLAN
   row naming `PLATE <key>` uses bg.plate ink/cards/v3-<key>.png; the part passes tests/ink/validate_part.mjs;
   whole episode only: every plain explain card (bg.card) is tone CARD_TONE, so cards match the pure-white plates (Ink).
Run: python -I tests/ink/ep03_full_shots_check.py [--rows LO-HI]   (section builds check only their PLAN rows)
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

# ---- rule 8: explain cards v3 (the PLAN table owns the per-card format; change together) ----
PLAN = ROOT / 'docs/briefs/ink-ep03-v3-cards.plan.md'
PLATE_RE = re.compile(r'PLATE ([a-z-]+)')
CARD_TONE = 'white'           # v3 cards = pure white like the v3 plates and Ink (tokens.ts CARD_TONES.white)
sys.path.insert(0, str(ROOT / 'tools/ink'))
import card_lint  # noqa: E402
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


def plan_rows():
    rows = {}
    for line in PLAN.read_text(encoding='utf-8').splitlines():
        if re.match(r'\|\s*\d', line):
            c = [x.strip() for x in line.split('|')[1:-1]]
            m = PLATE_RE.search(c[4])
            rows[int(c[0])] = (c[2], c[3] or None, m.group(1) if m else None)
    return rows


def check_cards(shots, errors, span=None):
    """span=(lo, hi): a section build checks only PLAN rows lo..hi (per-card lint + plan match); None = whole episode."""
    rows = plan_rows()
    if span:
        rows = {i: r for i, r in rows.items() if span[0] <= i <= span[1]}
        for i in rows:
            if i < len(shots):
                errors.extend(card_lint.lint_card(shots[i], PUB, f'card shot {i} ({shots[i].get("fmt")})'))
    else:
        errors += card_lint.lint(shots, PUB)
        errors += [f'shot {i}: card tone {s["bg"].get("tone")}, want {CARD_TONE}' for i, s in enumerate(shots)
                   if s['bg'].get('card') and s['bg'].get('tone') != CARD_TONE]
    cards = {i for i, s in enumerate(shots) if card_lint.is_card(s)}
    if not span and cards != set(rows):
        errors.append(f'card shots {sorted(cards ^ set(rows))[:8]} differ from the PLAN rows')
    for i, (fmt, thread, plate) in rows.items():
        if i >= len(shots):
            continue
        s = shots[i]
        if (s.get('fmt'), s.get('thread')) != (fmt, thread):
            errors.append(f'shot {i}: fmt/thread {s.get("fmt")}/{s.get("thread")}, PLAN says {fmt}/{thread}')
        if plate and s['bg'].get('plate') != f'ink/cards/v3-{plate}.png':
            errors.append(f'shot {i}: PLAN plate v3-{plate}.png, bg is {s["bg"]}')
    v = subprocess.run(['node', str(ROOT / 'tests/ink/validate_part.mjs'), str(OUT)], cwd=ROOT, capture_output=True,
                       text=True, encoding='utf-8', errors='replace', stdin=subprocess.DEVNULL)
    if v.returncode:
        errors.append(v.stderr.strip()[-2000:])


def main():
    span = None
    if '--rows' in sys.argv:   # section build: --rows LO-HI (shot indices)
        lo, hi = sys.argv[sys.argv.index('--rows') + 1].split('-')
        span = (int(lo), int(hi))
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
    redo_i = {i for i, s in enumerate(shots) if card_lint.is_card(s)}

    n1 = len(snap['shots'])
    snap_cards = {i for i, s in enumerate(snap['shots']) if card_lint.is_card(s)}
    if [s for i, s in enumerate(shots[:n1]) if i not in redo_i | snap_cards] != [s for i, s in enumerate(snap['shots']) if i not in redo_i | snap_cards]:
        errors.append('minute 1 (b1-b9) changed vs the approved snapshot outside the explain cards')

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

    check_cards(body, errors, span)

    run('tools/ink/ep02_full_shots.py')
    if EP02.read_bytes() != before:
        errors.append('ep02 full.json changed')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print(f'OK ep03 full: {len(shots)} shots, end screen {END_S} s, minute 1 unchanged, ep02 unchanged, '
          f'explain cards match the v3 plan')


if __name__ == '__main__':
    main()
