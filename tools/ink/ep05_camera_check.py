"""Audit ep05 rendered camera endpoints from the repository root."""
import ast
import re
import subprocess
from pathlib import Path

ROOT = Path('engine/ink/ep05')
TAG = 'ep05-cut-v1'


def original(path):
    return subprocess.check_output(['git', 'show', f'{TAG}:{path.as_posix()}']).decode()


def minutes(before=False):
    result = []
    for i in range(1, 10):
        path = ROOT / f'minute{i}.tsx'
        src = original(path) if before else path.read_text(encoding='utf-8-sig')
        body = re.search(rf'MINUTE{i}: Shot\[\] = (\[.*?\]);', src, re.S)[1]
        result.append(ast.literal_eval(re.sub('//.*', '', body)))
    return result


def clamp(view):
    x, y, z = view
    edge = .5 / z
    return [min(1-edge, max(edge, v)) for v in (x, y)] + [z]


def moving(row):
    return any(abs(a-b) > .001 for a, b in zip(clamp(row[2]), clamp(row[-1])))


def picture(name):
    return name != 'arrian-card' and name[0].islower()


def main():
    kit = (ROOT / 'kit.tsx').read_text()
    push, peak, exempt = [ast.literal_eval(re.search(rf'export const {key} = ([\d., \[\]]+)', kit)[1].strip())
                          for key in ('MAX_PUSH', 'MAX_ZOOM', 'EXEMPT')]
    assert (push, peak, exempt) == (1.3, 2.2, [0, 1.66, 295.3, 369.8, 439.8])
    old, new = minutes(True), minutes()
    prev = failed = False
    for i, (before, after) in enumerate(zip(old, new), 1):
        checks = dict(alternate=[], ratio=[], peak=[], exempt=[], beach=[])
        for row in before:
            if row[0] in exempt and row not in after:
                checks['exempt'].append(row[0])
        if i == 7 and [406.7,'s25-beach',[.44,.92,5.3],[.44,.92,5.3]] not in after:
            checks['beach'].append(406.7)
        for row in after:
            at, name = row[:2]
            if not picture(name) or at in exempt:
                continue
            low, high = sorted((row[2][2], row[-1][2]))
            move = moving(row)
            if prev and move:
                checks['alternate'].append(at)
            if high/low > push + 1e-12:
                checks['ratio'].append(at)
            if move and high > peak:
                checks['peak'].append(at)
            prev = move
        failed |= any(checks.values())
        print(i, *(f'{sum(map(moving, rows))}/{len(rows)}' for rows in (before, after)),
              *(key + (' FAIL '+str(errors) if errors else ' PASS') for key, errors in checks.items()))
    for label, parts in [('v1', old), ('v4', new)]:
        rows = sum(parts, [])
        eligible = [r for r in rows if picture(r[1]) and r[0] not in exempt]
        print(label, f'{sum(map(moving, rows))}/{len(rows)} total,',
              f'{sum(map(moving, eligible))}/{len(eligible)} eligible')
    raise SystemExit(int(failed))


if __name__ == '__main__':
    main()
