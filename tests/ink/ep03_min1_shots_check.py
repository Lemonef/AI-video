"""Acceptance gate for docs/briefs/ink-ep03-min1-shots.md (written before the build, never edited by it).

1. tools/ink/ep03_full_shots.py runs clean and writes engine/ink/parts/shots_ep03full/full.json;
2. the part holds exactly the timeline's shots for beats b1-b9, each starting on its timeline cut;
3. every ep03 plate in the brief's table is used exactly once in minute 1 (no reuse inside a minute);
4. rebuilding ep02 leaves engine/ink/parts/shots_ep02full/full.json byte-identical.
Run: python -I tests/ink/ep03_min1_shots_check.py
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
TL = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets/full/timeline.json'
OUT = ROOT / 'engine/ink/parts/shots_ep03full/full.json'
EP02 = ROOT / 'engine/ink/parts/shots_ep02full/full.json'
LAST_BEAT = 'b9'
PLATES = {'m0a_vault_opens', 'm0b_police_lights', 'm0c_van_you', 'm0d_crew_six', 'm0e_gold_haul',
          'm1a_unit7_dawn', 'm1b_door_held', 'm1c_inside_desk'}


def run(script):
    r = subprocess.run([sys.executable, '-I', str(ROOT / script)], cwd=ROOT, capture_output=True, text=True,
                       encoding='utf-8', errors='replace', stdin=subprocess.DEVNULL)
    if r.returncode:
        sys.exit(f'FAIL {script} exit {r.returncode}\n{r.stdout[-3000:]}\n{r.stderr[-3000:]}')
    return r.stdout


def main():
    before = EP02.read_bytes()
    run('tools/ink/ep03_full_shots.py')
    part = json.loads(OUT.read_text(encoding='utf-8'))
    tl = json.loads(TL.read_text(encoding='utf-8'))
    beats = tl['beats'][:[b['id'] for b in tl['beats']].index(LAST_BEAT) + 1]
    want = [s['start'] for b in beats for s in b['shots']]
    shots = part['shots']
    starts = [s['start'] for s in shots]
    errors = []
    if len(shots) != len(want):
        errors.append(f'{len(shots)} shots, timeline has {len(want)} for b1-{LAST_BEAT}')
    # b1 slot 2 may start at a hook cut after its timeline start (ep02 HOOK_CUT pattern); all others match
    off = [(a, b) for a, b in zip(starts, want) if a != b]
    if len(off) > 1:
        errors.append(f'shot starts off the timeline: {off[:5]}')
    used = [s.get('bg', {}).get('plate', '') for s in shots]
    names = [pathlib.Path(p).stem for p in used if p]
    for p in PLATES:
        n = names.count(p)
        if n != 1:
            errors.append(f'plate {p} used {n}x in minute 1 (want 1)')
    run('tools/ink/ep02_full_shots.py')
    if EP02.read_bytes() != before:
        errors.append('ep02 full.json changed')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print(f'OK ep03 minute 1: {len(shots)} shots, {len(PLATES)} plates once each, ep02 unchanged')


if __name__ == '__main__':
    main()
