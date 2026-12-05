"""Acceptance gate for docs/briefs/ink-cardtest.md (written before the build, never edited by it).

1. tools/ink/cardtest_shots.py runs clean and writes engine/ink/parts/shots_cardtest/test.json;
2. the part has exactly N_CARDS shots of CARD_FRAMES each, back to back from frame 0;
3. every referenced asset exists in the ep03 public dir; T6/T7 use the two whole-card plates;
4. no boxed tag; every words box (real Ink Free measure) and every sprite box sits inside the EDGE safe area; words off every sprite;
5. composition InkCardTest is registered in engine/ink/Root.tsx;
6. the ep03 episode output is untouched (engine/ink/parts/shots_ep03full/full.json byte-identical);
7. every layout element passes the engine's own layout functions (tests/ink/validate_part.mjs), so the render cannot throw.
Run: python -I tests/ink/cardtest_check.py
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tests/ink'))
import ep03_full_shots_check as g  # noqa: E402  (reuse sprite_box / overlap / EDGE)
sys.path.insert(0, str(ROOT / 'tools/ink'))
import card_lint  # noqa: E402  (font-aware words measure: Ink Free / Anton marker)

OUT = ROOT / 'engine/ink/parts/shots_cardtest/test.json'
EP03 = ROOT / 'engine/ink/parts/shots_ep03full/full.json'
N_CARDS = 7
CARD_FRAMES = 3 * g.FPS          # brief: 3 s per card
WHOLE = ['ink/cards/card-bluescreen.png', 'ink/cards/card-familytree.png']


def main():
    before = EP03.read_bytes()
    r = subprocess.run([sys.executable, '-I', str(ROOT / 'tools/ink/cardtest_shots.py')], cwd=ROOT, capture_output=True,
                       text=True, encoding='utf-8', errors='replace', stdin=subprocess.DEVNULL)
    if r.returncode:
        sys.exit(f'FAIL builder exit {r.returncode}\n{r.stdout[-2000:]}\n{r.stderr[-2000:]}')
    part = json.loads(OUT.read_text(encoding='utf-8'))
    shots, errors = part['shots'], []
    if len(shots) != N_CARDS:
        errors.append(f'{len(shots)} shots, want {N_CARDS}')
    for k, s in enumerate(shots):
        if (s['f0'], s['f1']) != (k * CARD_FRAMES, (k + 1) * CARD_FRAMES):
            errors.append(f'T{k + 1}: frames {s["f0"]}-{s["f1"]}')
        strings = []
        g.walk(s, strings)
        errors += [f'T{k + 1}: missing asset {v}' for key, v in strings if key in g.ASSET_KEYS and '/' in v and not (g.PUB / v).exists()]
        if any(e['t'] == 'tag' for e in s['els']):
            errors.append(f'T{k + 1}: boxed tag')
        words = [e for e in s['els'] if e['t'] == 'words']
        sprites = [e for e in s['els'] if e['t'] == 'sprite']
        for e in words:
            b = card_lint.words_box(e)
            if b[0] < g.EDGE or b[1] < g.EDGE or b[2] > g.STAGE_W - g.EDGE or b[3] > g.STAGE_H - g.EDGE:
                errors.append(f'T{k + 1}: "{e["text"]}" leaves the safe area')
            errors += [f'T{k + 1}: "{e["text"]}" runs into {p["src"]}' for p in sprites if g.overlap(b, g.sprite_box(p))]
        for p in sprites:   # sprite x = centre, y = feet: a corner sprite placed at the safe line sticks half out
            b = g.sprite_box(p)
            if b[0] < g.EDGE or b[1] < g.EDGE or b[2] > g.STAGE_W - g.EDGE or b[3] > g.STAGE_H - g.EDGE:
                errors.append(f'T{k + 1}: sprite {p["src"]} leaves the safe area')
    plates = [s['bg'].get('plate') for s in shots[-2:]]
    if plates != WHOLE:
        errors.append(f'T6/T7 plates {plates}, want {WHOLE}')
    if 'InkCardTest' not in (ROOT / 'engine/ink/Root.tsx').read_text(encoding='utf-8'):
        errors.append('InkCardTest not registered in Root.tsx')
    if EP03.read_bytes() != before:
        errors.append('ep03 full.json changed')
    v = subprocess.run(['node', str(ROOT / 'tests/ink/validate_part.mjs'), str(OUT)], cwd=ROOT, capture_output=True,
                       text=True, encoding='utf-8', errors='replace', stdin=subprocess.DEVNULL)
    if v.returncode:
        errors.append(v.stderr.strip()[-2000:])
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print(f'OK cardtest: {N_CARDS} cards, assets present, text safe, layouts valid, ep03 untouched')


if __name__ == '__main__':
    main()
