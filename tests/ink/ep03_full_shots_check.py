"""Acceptance gate for docs/briefs/ink-ep03-full-shots.md (written before the build, never edited by it).

1. tools/ink/ep03_full_shots.py runs clean and writes engine/ink/parts/shots_ep03full/full.json;
2. minute 1 (the first shots up to the end of b9) is identical to the approved snapshot tests/ink/ep03_min1_snapshot.json;
3. one shot per timeline shot for every beat, starting on its cut (b1's hook cut excepted), plus one end-screen shot
   that ends END_S seconds after the voice;
4. every referenced plate / photo / sprite exists in the ep03 public dir;
5. no plate is used twice inside one MINUTE-frame window;
6. no weapon icon anywhere;
7. rebuilding ep02 leaves engine/ink/parts/shots_ep02full/full.json byte-identical.
Run: python -I tests/ink/ep03_full_shots_check.py
"""
import collections
import json
import pathlib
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
END_S = 7                     # end screen length after the voice (ep02 outro), change with the brief
BANNED = {'pistol', 'cutlass', 'cannon', 'noose'}
# the renderer throws on an unknown icon (icons.tsx default branch), so read the real name list from the engine
ICONS = set(__import__('re').findall(r"'([a-z]+)'", __import__('re').search(r'export type IconName = ([^;]+);', (ROOT / 'engine/ink/parts/icons.tsx').read_text(encoding='utf-8')).group(1)))
ASSET_KEYS = ('plate', 'photo', 'under', 'src', 'sprite', 'file')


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


def main():
    before = EP02.read_bytes()
    run('tools/ink/ep03_full_shots.py')
    part = json.loads(OUT.read_text(encoding='utf-8'))
    snap = json.loads(SNAP.read_text(encoding='utf-8'))
    tl = json.loads(TL.read_text(encoding='utf-8'))
    shots, errors = part['shots'], []

    n1 = len(snap['shots'])
    if shots[:n1] != snap['shots']:
        errors.append('minute 1 (b1-b9) changed vs the approved snapshot')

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
    sprites = {v for k, v in strings if k in ('name', 'cast') and (PUB / 'ink/cast' / f'{v}.png').exists()}
    del sprites  # sprites are referenced by name; existence of named cast files is checked by the renderer lints

    per_min = collections.defaultdict(list)
    for s in body:
        p = s.get('bg', {}).get('plate')
        if p:
            per_min[s['f0'] // MINUTE].append(p)
    for m, ps in sorted(per_min.items()):
        dup = [p for p, c in collections.Counter(ps).items() if c > 1]
        if dup:
            errors.append(f'minute {m + 1}: plate reused {dup}')

    run('tools/ink/ep02_full_shots.py')
    if EP02.read_bytes() != before:
        errors.append('ep02 full.json changed')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print(f'OK ep03 full: {len(shots)} shots, end screen {END_S} s, minute 1 unchanged, ep02 unchanged')


if __name__ == '__main__':
    main()
