"""Everything the ep04 engine code reads, from one place. Run after any voice or art change:
  engine/ink/ep04/voice.json   beat -> start + length in seconds (real wav lengths + the script gap)
  .build/ep04/public/          slim public dir: ink art, vo, sfx
Run: python tools/ink/ep04_build.py"""
import json
import shutil
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EP = ROOT / 'videos/pastly-life/04-pompeii-ink/assets'
PUBLIC = ROOT / '.build/ep04/public'
SFX = ROOT / '.build/buildcard/public/sfx'
CODE = ROOT / 'engine/ink/ep04'
EP03_STICKERS = ['gavel', 'stopwatch']   # reused drawings
END_HOLD = 1.7   # seconds the last card stays after the last word
OUTRO = 7         # end-screen plate after that: 6-8 s rule (YouTube needs every element >= 5 s)


def main():
    spec = json.loads((EP / 'vo/beats.json').read_text(encoding='utf8'))
    voice, now = {}, 0.0
    leads = json.loads((EP / 'vo/leads.json').read_text(encoding='utf8'))   # ep04_voice_joints.py: the wav starts this much before its beat
    ids = [b['id'] for b in spec['beats']]
    for i, beat in enumerate(spec['beats']):
        with wave.open(str(EP / f"vo/{beat['id']}.wav")) as w:
            sec = w.getnframes() / w.getframerate()
        lead = leads.get(beat['id'], 0)
        sec += leads.get(ids[i + 1], 0) - lead if i + 1 < len(ids) else -lead   # the beat keeps its old length and place
        voice[beat['id']] = {'start': round(now, 3), 'sec': round(sec, 3), 'lead': round(lead, 4)}
        now += sec + spec['gapSeconds']
    voice['end'] = {'start': round(now + END_HOLD, 3), 'sec': 0, 'lead': 0}   # not a beat: last story picture stops, end-screen plate starts
    voice['fin'] = {'start': round(now + END_HOLD + OUTRO, 3), 'sec': 0, 'lead': 0}   # not a beat: the video stops
    CODE.mkdir(exist_ok=True)
    (CODE / 'voice.json').write_text(json.dumps(voice, indent=1) + '\n', encoding='utf8', newline='\n')
    for name in ('scenes_v2', 'photos', 'cards', 'stickers', 'cast_card'):
        shutil.copytree(EP / 'ink' / name, PUBLIC / 'ink' / name, dirs_exist_ok=True)
    for name in EP03_STICKERS:
        shutil.copy2(ROOT / f'videos/pastly-life/03-brinksmat-ink/assets/ink/stickers/{name}.png', PUBLIC / 'ink/stickers')
    (PUBLIC / 'vo').mkdir(parents=True, exist_ok=True)
    for beat in [b for b in voice if voice[b]['sec']]:
        shutil.copy2(EP / f'vo/{beat}.wav', PUBLIC / 'vo')
    shutil.copytree(SFX, PUBLIC / 'sfx', dirs_exist_ok=True)
    print(len(spec['beats']), 'beats,', voice['fin']['start'], 's, end screen from', voice['end']['start'])


if __name__ == '__main__':
    main()
