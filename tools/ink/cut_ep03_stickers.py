"""Cut the ep03 explain-card sticker sheets into named transparent stickers (assets/ink/stickers/<name>.png).

Names follow the sheet briefs' object order (videos/pastly-life/03-brinksmat-ink/script/briefs/ep03-stickers-s*.md),
cells come back row-major from cut_sprites.py. A sheet that is missing is skipped (the chain may still be running).
Run: python -I tools/ink/cut_ep03_stickers.py
"""
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
INK = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets/ink'
CUT = ROOT / 'tools/ink/cut_sprites.py'
MERGE = 4   # white-key dilation steps: joins touching rows (masks, stars) without bridging the sheet's cell gaps (s1 checked 12-06)

NAMES = {
    's1': ['six_masks', 'vault_door', 'key_lanyard', 'clipboard', 'five_stars', 'vault_dial', 'blue_screen', 'cash_bundles'],
    's2': ['parcel_gold', 'diamonds', 'platinum', 'bank_pen', 'bean_can', 'gold_bar', 'removal_van', 'horseshoe'],
    's3': ['meal_deal', 'crucible', 'scrap_lump', 'furnace', 'swag_sack', 'bank_building', 'leaky_bucket', 'glowing_shed'],
    's4': ['calendar_snow', 'phone_box', 'police_helmet', 'trophy', 'family_tree', 'case_file', 'sticky_note', 'rottweilers'],
    's5': ['gold_walkers', 'gavel', 'chips_cone', 'fake_bar', 'court_scroll', 'gold_finger', 'jewellery', 'gold_ring'],
    's6': ['towers_crane', 'shovel_mound', 'reward_poster', 'long_receipt', 'stopwatch', 'cursed_bar', 'headstone', 'passport'],
    's7': ['field_mound', 'walkie_talkie', 'safe_boxes', 'gold_xmas_tree'],
}


def main():
    out = INK / 'stickers'
    out.mkdir(exist_ok=True)
    bad = []
    for sheet, names in NAMES.items():
        src = INK / 'sheets' / f'stickers_{sheet}.png'
        if not src.exists():
            print(f'skip {sheet}: no sheet yet')
            continue
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run([sys.executable, '-I', str(CUT), '--key', 'white', '--merge', str(MERGE), str(src), tmp,
                                'p', str(len(names))], capture_output=True, text=True, stdin=subprocess.DEVNULL)
            cells = sorted(pathlib.Path(tmp).glob('p*.png'), key=lambda p: int(p.stem[1:]))
            if r.returncode or len(cells) != len(names):
                bad.append(f'{sheet}: {len(cells)} cells, want {len(names)} {r.stdout[-300:]}{r.stderr[-300:]}')
                continue
            for cell, name in zip(cells, names):
                shutil.copyfile(cell, out / f'{name}.png')
        print(f'OK {sheet}: {", ".join(names)}')
    if bad:
        sys.exit('FAIL\n  ' + '\n  '.join(bad))


if __name__ == '__main__':
    main()
