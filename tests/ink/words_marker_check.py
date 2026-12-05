"""Acceptance gate for docs/briefs/ink-words-marker.md (written before the build, never edited by it).

Zen 12-06 / cardtest: Ink's big words are a fat marker face; our Ink Free is too thin. A words element may set
font 'marker' and then renders in Anton, loaded OFFLINE from engine/shared/fonts/Anton-Regular.ttf.
1. schema.ts WordsEl has an optional font field whose only value is 'marker';
2. the ink words renderer uses an Anton family when font === 'marker' and the old face otherwise;
3. the Anton file is loaded from engine/shared/fonts (no network google-fonts load inside engine/ink);
4. a probe part with one marker words element passes tests/ink/validate_part.mjs;
5. ep02/ep03 full.json byte-identical (no episode output changes);
6. plate Background has clean?: boolean, and InkParts skips Vignette and Dust for a clean plate.
Run: python -I tests/ink/words_marker_check.py
"""
import json
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
INK = ROOT / 'engine/ink'
PARTS = [ROOT / 'engine/ink/parts/shots_ep02full/full.json', ROOT / 'engine/ink/parts/shots_ep03full/full.json']


def main():
    errors = []
    before = [p.read_bytes() for p in PARTS]
    schema = (INK / 'parts/schema.ts').read_text(encoding='utf-8')
    m = re.search(r'export type WordsEl = [^;]+;', schema)
    if not m or not re.search(r"font\?:\s*'marker'", m.group(0)):
        errors.append("schema WordsEl lacks font?: 'marker'")
    src = '\n'.join(p.read_text(encoding='utf-8') for p in INK.rglob('*.tsx')) + \
          '\n'.join(p.read_text(encoding='utf-8') for p in INK.rglob('*.ts'))
    if "'marker'" not in src or 'Anton' not in src:
        errors.append("no renderer branch: font 'marker' -> Anton")
    if 'Anton-Regular.ttf' not in src:
        errors.append('Anton not loaded from engine/shared/fonts/Anton-Regular.ttf')
    bgt = re.search(r'export type Background = [^;]+;', schema)
    if not bgt or not re.search(r'plate: string;[^}]*clean\?: boolean', bgt.group(0)):
        errors.append('schema plate Background lacks clean?: boolean')
    parts_src = (INK / 'compositions/InkParts.tsx').read_text(encoding='utf-8')
    if not re.search(r'clean', parts_src) or not re.search(r'clean[^
]*(Vignette|Dust)|(Vignette|Dust)[^
]*clean', parts_src):
        errors.append('InkParts does not gate Vignette/Dust on bg.clean')
    if '@remotion/google-fonts' in src:
        errors.append('engine/ink must not load google fonts over the network')
    probe = {'part': 'probe', 'f0': 0, 'f1': 30, 'shots': [{'f0': 0, 'f1': 30, 'bg': {'card': True}, 'els': [
        {'t': 'words', 'text': '3 TONS', 'x': 960, 'y': 540, 'size': 300, 'at': 0, 'font': 'marker'}]}]}
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / 'probe.json'
        f.write_text(json.dumps(probe), encoding='utf-8')
        v = subprocess.run(['node', str(ROOT / 'tests/ink/validate_part.mjs'), str(f)], cwd=ROOT, capture_output=True,
                           text=True, encoding='utf-8', errors='replace', stdin=subprocess.DEVNULL)
        if v.returncode:
            errors.append(v.stderr.strip()[-1000:])
    if [p.read_bytes() for p in PARTS] != before:
        errors.append('an episode full.json changed')
    if errors:
        sys.exit('FAIL\n  ' + '\n  '.join(errors))
    print("OK words marker + clean plate: schema, Anton renderer, offline font, no vignette/dust on clean plates, episodes untouched")


if __name__ == '__main__':
    main()
