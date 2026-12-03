"""Cut the four ep03 master sheets into named cast sprites (same method as cut_ep02_cast.py).

Cells come back p1..pN in row-major order; pose names follow the sheet briefs' order
(videos/pastly-life/03-brinksmat-ink/script/briefs/ep03-master-*.md), checked against the sheets 2026-12-03.
Writes assets/ink/cast/<sheet>.order.json so a re-cut can be checked by eye.
Run: python tools/ink/cut_ep03_cast.py
"""
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
INK = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets/ink'
CUT = ROOT / 'tools/ink/cut_sprites.py'

TURN6 = ['turn_front', 'turn_34', 'turn_profile', 'turn_profile_l', 'turn_34back', 'turn_back']
EXP = ['neutral', 'worried', 'nervous_smile', 'shocked', 'terrified', 'relieved', 'laugh', 'confused',
       'thinking', 'sad', 'determined', 'smug']   # the sheet briefs' expression row, in order
POSES = {
    'you': ['stand', 'nervous_clasp', 'walk', 'sprint', 'crouch_door_mask', 'point_mask', 'van_seat_mask',
            'carry_box', 'lift_box', 'hug_gold', 'stare_gold', 'load_van', 'wipe_sweat', 'sofa_smug',
            'peek_curtain', 'newspaper', 'pace', 'phone', 'flinch_knock', 'hands_up', 'prison_bunk', 'shrug',
            'top', 'worm'],
    'boss': ['stand', 'arms_folded', 'walk', 'stride', 'point_order', 'wave_on', 'watch', 'lean_van', 'carry_box',
             'laugh_big', 'shout_back', 'armchair_smug', 'glass', 'count_money', 'walk_dog', 'front_door',
             'cuffed', 'dock', 'prison_bunk', 'frown', 'shrug', 'window_peek', 'top', 'worm'],
    'guard': ['stand', 'inside_hold_door', 'inside_glance', 'key_up', 'vault_dial', 'forgot_code', 'sit_floor',
              'sit_chair', 'walk', 'run', 'yawn_desk', 'mug', 'point', 'inside_questioned', 'inside_sweat',
              'inside_confess', 'sign_paper', 'shrug', 'wave', 'attention', 'check_clock', 'clipboard', 'top',
              'worm'],
    'detective': ['stand', 'pockets', 'walk', 'run', 'notebook', 'peer_window', 'crouch_inspect', 'point_board',
                  'pin_photo', 'phone', 'knock', 'warrant', 'lead_arm', 'interrogate_sit', 'lean_table',
                  'arms_folded', 'chin_think', 'frown', 'surprised', 'smug', 'shrug', 'tea', 'top', 'worm'],
}
# guard sheet: the floating wall clock beside 'check_clock' is its own blob at the default merge (1);
# merge 4 joins it to its pose and still yields exactly 42 cells (3 -> 43, 5 -> 41), checked by contact sheet
MERGE = {'master_guard': 4}
SHEETS = {f'master_{k}': [f'{k}_{n}' for n in TURN6 + poses] + [f'{k}_exp_{n}' for n in EXP]
          for k, poses in POSES.items()}


def main():
    out = INK / 'cast'
    out.mkdir(exist_ok=True)
    for sheet, names in SHEETS.items():
        assert len(names) == len(set(names)), f'{sheet}: duplicate pose names'
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run([sys.executable, '-I', str(CUT), str(INK / 'sheets' / f'{sheet}.png'), tmp, 'p',
                                str(len(names)), '--key', 'white'] + (['--merge', str(MERGE[sheet])] if sheet in MERGE else []),
                               stdin=subprocess.DEVNULL, capture_output=True, text=True)
            if r.returncode or 'WARN' in r.stdout:
                raise SystemExit(f'{sheet}: cut failed\n{r.stdout}\n{r.stderr}')
            for k, name in enumerate(names, 1):
                shutil.copyfile(pathlib.Path(tmp) / f'p{k}.png', out / f'{name}.png')
        (out / f'{sheet}.order.json').write_text(json.dumps(names, indent=1), encoding='utf-8')
        print(f'OK {sheet}: {len(names)} sprites')


if __name__ == '__main__':
    main()
