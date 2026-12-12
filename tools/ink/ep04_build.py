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


def main():
    spec = json.loads((EP / 'vo/beats.json').read_text(encoding='utf8'))
    voice, now = {}, 0.0
    for beat in spec['beats']:
        with wave.open(str(EP / f"vo/{beat['id']}.wav")) as w:
            sec = w.getnframes() / w.getframerate()
        voice[beat['id']] = {'start': round(now, 3), 'sec': round(sec, 3)}
        now += sec + spec['gapSeconds']
    voice['end'] = {'start': round(now + END_HOLD, 3), 'sec': 0}   # not a beat: where the last picture stops
    CODE.mkdir(exist_ok=True)
    (CODE / 'voice.json').write_text(json.dumps(voice, indent=1) + '\n', encoding='utf8', newline='\n')
    for name in ('scenes_v2', 'photos', 'cards', 'stickers', 'cast_card'):
        shutil.copytree(EP / 'ink' / name, PUBLIC / 'ink' / name, dirs_exist_ok=True)
    for name in EP03_STICKERS:
        shutil.copy2(ROOT / f'videos/pastly-life/03-brinksmat-ink/assets/ink/stickers/{name}.png', PUBLIC / 'ink/stickers')
    (PUBLIC / 'vo').mkdir(parents=True, exist_ok=True)
    for beat in [b for b in voice if b != 'end']:
        shutil.copy2(EP / f'vo/{beat}.wav', PUBLIC / 'vo')
    shutil.copytree(SFX, PUBLIC / 'sfx', dirs_exist_ok=True)
    print(len(voice) - 1, 'beats,', round(now, 1), 's')


if __name__ == '__main__':
    main()
