"""ep05-script.md -> vo/script_vo.md (tts_batch acts) + vo/beats.json (ink_audio timeline input).

One beat per spoken '> ' line, ids b1..bN in script order. Acts = pairs of script sections, so the
Gemini free tier (10 TTS requests/day/model) covers the episode in one day with spares.
Editor tags ([INTERRUPT], [YOU THINK]) are stripped from the spoken text; the beat keeps them as 'tag' so the
shot builder can freeze-frame / sticker the asides.

Usage: python -I make_vo_inputs.py
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
EP = HERE.parent
SCRIPT = HERE / 'ep05-script.md'
OUT = EP / 'assets/vo'
SECTIONS_PER_ACT = 2
WORDS_PER_SHOT = 9          # ~3.9 s at 140 wpm: ep02 cut pace (a cut every ~3-4 s)
MAX_SHOTS = 4
TAG_RE = re.compile(r'^\[(INTERRUPT|YOU THINK)\]\s*')


def main():
    sections, beats = [], []
    for line in SCRIPT.read_text(encoding='utf-8').splitlines():
        if re.match(r'## \d', line):
            sections.append([])
        elif line.startswith('> ') and sections:
            text = line[2:].strip()
            m = TAG_RE.match(text)
            tag = m.group(1) if m else None
            text = TAG_RE.sub('', text)
            bid = f'b{len(beats) + 1}'
            n = max(1, min(MAX_SHOTS, round(len(text.split()) / WORDS_PER_SHOT)))
            beats.append({'id': bid, 'shots': n, 'text': text, 'tag': tag, 'section': len(sections)})
            sections[-1].append(bid)
    OUT.mkdir(parents=True, exist_ok=True)
    by_id = {b['id']: b for b in beats}
    md = []
    for a in range(0, len(sections), SECTIONS_PER_ACT):
        md.append(f'## ACT {a // SECTIONS_PER_ACT + 1}')
        for sec in sections[a:a + SECTIONS_PER_ACT]:
            md += [f"{bid} {by_id[bid]['text']}" for bid in sec]
    (OUT / 'script_vo.md').write_text('\n'.join(md) + '\n', encoding='utf-8')
    spec = {'voice': 'Charon', 'gapSeconds': 0.3, 'phraseCuts': True, 'beats': beats}
    (OUT / 'beats.json').write_text(json.dumps(spec, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    words = sum(len(b['text'].split()) for b in beats)
    print(f'{len(beats)} beats, {len(md) - len(beats)} acts, {words} words, '
          f'{sum(b["shots"] for b in beats)} shots')


if __name__ == '__main__':
    main()
