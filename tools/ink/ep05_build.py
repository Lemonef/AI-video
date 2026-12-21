"""Build the ep05 voice clock and Remotion public directory."""
import json
import shutil
import wave
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
EP = ROOT / 'videos/pastly-life/05-alexander-ink/assets'
PUBLIC = ROOT / '.build/ep05/public'
SFX = ROOT / '.build/buildcard/public/sfx'
CODE = ROOT / 'engine/ink/ep05'
END_HOLD = 1.7
OUTRO = 7
PHOTOS_USED = {'makran-basin', 'makran-dawn', 'greek-bowl',
               'alexander-portrait', 'alexander-victory', 'beas-bank',
               'desert-meets-sea', 'beas-bend', 'alexander-herm', 'alexander-profile',
               'indus-downstream', 'makran-escarpment', 'dune-slope',
               'dune-sea', 'makran-pool', 'makran-ridge', 'makran-wadi',
               'nushki-wind', 'makran-coast', 'makran-exit'}
EP04_STICKERS = ['kid_stick', 'scroll', 'cooking_pot', 'sun', 'stopwatch', 'magnifier', 'coin_bag']   # reused drawings
# Fractional source bounds picked by eye on a gridded view.
PHOTO_CROP = {
    'makran-basin': (0.10, 0.40, 0.90, 1.00),  # Drop empty sky.
    'makran-dawn': (0.06, 0.00, 0.94, 0.72),  # Drop three modern huts.
    'greek-bowl': (0.13, 0.08, 0.92, 0.88),  # Trim neighbouring vessels.
    'beas-bank': (0.00, 0.20, 0.75, 1.00),  # Drop power pylons top right (0.85 still showed one, Claude 12-21).
    'beas-bend': (0.00, 0.00, 1.00, 0.88),  # Drop the burned-in camera date stamp.
    'nushki-wind': (0.00, 0.00, 1.00, 0.93),  # Drop the photographer's burned-in signature (credited instead).
    'alexander-herm': (0.10, 0.00, 0.96, 0.46),  # Whole head and shoulders (Zen 12-21: the tight crop hid it); the herm base carries an inscription (no photo of text).
}


def main():
    spec = json.loads((EP / 'vo/beats.json').read_text(encoding='utf8'))
    ids = [b['id'] for b in spec['beats']]
    assert ids == [f'b{i}' for i in range(1, 89)]
    voice, now = {}, 0.0
    (PUBLIC / 'vo').mkdir(parents=True, exist_ok=True)
    for beat in ids:
        path = EP / f'vo/{beat}.wav'
        with wave.open(str(path)) as w:
            sec = w.getnframes() / w.getframerate()
        voice[beat] = dict(start=round(now, 3), sec=round(sec, 3), lead=0)
        now += sec + spec['gapSeconds']
        shutil.copy2(path, PUBLIC / 'vo')
    for key, extra in [('end', END_HOLD), ('fin', END_HOLD + OUTRO)]:
        voice[key] = dict(start=round(now + extra, 3), sec=0, lead=0)
    CODE.mkdir(exist_ok=True)
    (CODE / 'voice.json').write_text(json.dumps(voice, indent=1) + '\n', encoding='utf8', newline='\n')
    shutil.copytree(EP / 'ink/scenes', PUBLIC / 'ink/scenes', dirs_exist_ok=True)
    photos = PUBLIC / 'ink/photos'
    photos.mkdir(parents=True, exist_ok=True)
    for stale in photos.glob('*.jpg'):
        if stale.stem not in PHOTOS_USED or not (EP / 'ink/photos' / stale.name).exists():
            stale.unlink()
    for name in sorted(PHOTOS_USED):
        photo = EP / f'ink/photos/{name}.jpg'
        if not photo.exists():
            print('Placeholder:', name)
            continue
        if name not in PHOTO_CROP:
            shutil.copy2(photo, photos)
            continue
        with Image.open(photo) as im:
            box = tuple(round(v * dim) for v, dim in zip(PHOTO_CROP[name], im.size * 2))
            im.crop(box).save(photos / photo.name, quality=95)
    stickers = PUBLIC / 'ink/stickers'
    stickers.mkdir(exist_ok=True)
    for asset in EP04_STICKERS:
        shutil.copy2(EP.parents[1] / f'04-pompeii-ink/assets/ink/stickers/{asset}.png', stickers)
    for folder in ('stickers', 'cast_card'):   # cut by tools/ink/cut_ep05.py
        if (EP / 'ink' / folder).exists():
            shutil.copytree(EP / 'ink' / folder, PUBLIC / 'ink' / folder, dirs_exist_ok=True)
    shutil.copytree(SFX, PUBLIC / 'sfx', dirs_exist_ok=True)
    print(len(ids), 'beats,', voice['fin']['start'], 's, end screen from', voice['end']['start'])


if __name__ == '__main__':
    main()
