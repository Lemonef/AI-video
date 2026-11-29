"""Gate for the ep02 meter punch + SFX (spec docs/specs/2026-11-29-meter-punch-sfx-design.md). Protected.

Checks, on engine/ink/parts/shots_ep02full/full.json and the committed sources:
 1. the Python punch constants mirror meter.mjs (and derive from METER_TWEEN / METER_CELLS);
 2. meter.punch is set iff the change is CRITICAL and the shot lasts >= 2 * PUNCH_FRAMES. CRITICAL (Zen
    2026-11-29 "not always ... only when it critical or important"): a move of >= two cells, the FIRST crossing
    from above METER_DANGER into it (later crossings stay quiet; the meter starts red at 12, which is not a
    crossing), or a drop onto the floor; at most a quarter of all meter changes are punched;
 3. punch = [scale, fx, fy] with (fx, fy) = METER_BOX centre and scale = PUNCH_FILL * STAGE_W / box width,
    scale in [1.25, 1.7];
 4. the clamped, scaled METER_BOX lies inside the 1920x1080 frame;
 5. a punched shot's chip, if any, is not top-right;
 6. no non-sprite element starts before f0 + PUNCH_FRAMES on a punched shot;
 7. make_meter_sfx.py, run into a temp dir here, writes 3 non-empty wavs within their length limits, and the
    smallest gap between meter cues exceeds the longest clip. Cues = punched shots ONLY (quiet changes are silent);
 8. InkEp02Full mounts MeterSfx, and MeterSfx keys its cues on meter.punch;
 9. no sticker pop: meter.mjs exports no POP / meterPop.
Run after: python tools/ink/ep02_full_shots.py --draft
"""
import json
import math
import pathlib
import re
import subprocess
import sys
import tempfile
import wave

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/ink'))
import make_ep02_min1_shots as M  # noqa: E402

FULL = ROOT / 'engine/ink/parts/shots_ep02full/full.json'
METER_JS = (ROOT / 'engine/ink/parts/meter.mjs').read_text(encoding='utf-8')
DOODLE = (ROOT / 'engine/ink/parts/doodle.tsx').read_text(encoding='utf-8')
PARTS_TSX = (ROOT / 'engine/ink/compositions/InkParts.tsx').read_text(encoding='utf-8')
FPS = int(re.search(r'export const FPS = (\d+)', (ROOT / 'engine/ink/compositions/InkProof.tsx').read_text(encoding='utf-8'))[1])
SFX_LIMITS = {'meter_up.wav': 0.35, 'meter_down.wav': 0.4, 'meter_punch.wav': 0.6}  # seconds, from the spec
SCALE_RANGE = (1.25, 1.7)                                                          # from the spec

fails = []


def check(ok, msg):
    if not ok:
        fails.append(msg)


def js_const(name):
    m = re.search(rf'export const {name} = ([^;]+);', METER_JS)
    return m[1].strip() if m else None


# 1. constants mirror meter.mjs
cells = int(re.search(r'const METER_CELLS = (\d+)', DOODLE)[1])
want = {'METER_DANGER': 25, 'METER_TWEEN': 18}
want.update(PUNCH_DELTA=2 * 100 / cells, PUNCH_FLOOR=100 / cells / 2, PUNCH_IN=want['METER_TWEEN'] / 3,
            PUNCH_OUT=want['METER_TWEEN'] / 3, PUNCH_FRAMES=want['METER_TWEEN'] * 4 / 3, PUNCH_FILL=0.4)
for name, val in want.items():
    py = getattr(M, name, None)
    check(py is not None and math.isclose(py, val), f'1: make_ep02_min1_shots.{name} = {py}, want {val}')
    check(js_const(name) is not None, f'1: meter.mjs does not export {name}')
P = {k: getattr(M, k, v) for k, v in want.items()}
GAP = 2 * P['PUNCH_FRAMES']


def crosses(frm, val):
    return frm is not None and frm > P['METER_DANGER'] >= val


def big(frm, val, crossed_before):
    if frm is None or frm == val:
        return False
    return (abs(val - frm) >= P['PUNCH_DELTA'] or (crosses(frm, val) and not crossed_before)
            or val <= P['PUNCH_FLOOR'] < frm)


check(FULL.exists(), f'{FULL} missing (run the generator with --draft first)')
shots = json.loads(FULL.read_text(encoding='utf-8'))['shots'] if FULL.exists() else []
x0, y0, x1, y1 = M.METER_BOX
bw, cx, cy = x1 - x0, (x0 + x1) / 2, (y0 + y1) / 2
want_scale = P['PUNCH_FILL'] * M.STAGE_W / bw
punched, cues, crossed, changes = 0, [], False, 0
for s in sorted(shots, key=lambda s: s['f0']):
    m = s.get('meter')
    if not m:
        continue
    f0, dur = s['f0'], s['f1'] - s['f0']
    changes += m.get('from') is not None and m['from'] != m['value']
    should = big(m.get('from'), m['value'], crossed) and dur >= GAP and 'card' not in s.get('bg', '')
    crossed = crossed or crosses(m.get('from'), m['value'])
    has = 'punch' in m
    check(has == should, f'2: shot {f0} ({m.get("from")}->{m["value"]}, {dur} f): punch {has}, want {should}')
    if not has:
        continue
    punched += 1
    cues.append(f0)
    sc, fx, fy = m['punch']
    # 3. geometry
    check(SCALE_RANGE[0] <= sc <= SCALE_RANGE[1], f'3: shot {f0} punch scale {sc} outside {SCALE_RANGE}')
    check(math.isclose(sc, want_scale, abs_tol=0.01), f'3: shot {f0} punch scale {sc} != {want_scale:.3f}')
    check(math.isclose(fx, cx, abs_tol=1) and math.isclose(fy, cy, abs_tol=1),
          f'3: shot {f0} punch focus ({fx},{fy}) != METER_BOX centre ({cx},{cy})')
    # 4. clamped scaled box stays in frame (same clamp as Camera in InkParts.tsx)
    tx = min(0, max(M.STAGE_W * (1 - sc), M.STAGE_W / 2 - sc * fx))
    ty = min(0, max(M.STAGE_H * (1 - sc), M.STAGE_H / 2 - sc * fy))
    bx0, by0, bx1, by1 = tx + sc * x0, ty + sc * y0, tx + sc * x1, ty + sc * y1
    check(bx0 >= 0 and by0 >= 0 and bx1 <= M.STAGE_W and by1 <= M.STAGE_H,
          f'4: shot {f0} scaled meter box ({bx0:.0f},{by0:.0f},{bx1:.0f},{by1:.0f}) leaves the frame')
    # 5. chip
    check(s.get('chipPos', 'tl') != 'tr', f'5: shot {f0} is punched but its chip is top-right')
    # 6. overlays wait for the punch
    for e in s.get('els', []):
        if e['t'] == 'sprite':
            continue
        t0 = min(M.el_times(e), default=f0 + P['PUNCH_FRAMES'])
        check(t0 >= f0 + P['PUNCH_FRAMES'], f'6: shot {f0} {e["t"]} starts at {t0} < {f0 + P["PUNCH_FRAMES"]}')
check(punched > 0, '2: no shot is punched')
check(punched * 4 <= changes, f'2: {punched} of {changes} changes punched; critical-only means at most a quarter')

# 7. SFX script + cue spacing
script = ROOT / 'tools/ink/make_meter_sfx.py'
check(script.exists(), '7: tools/ink/make_meter_sfx.py missing')
longest = max(SFX_LIMITS.values())
if script.exists():
    with tempfile.TemporaryDirectory() as tmp:
        r = subprocess.run([sys.executable, str(script), '--out', tmp], capture_output=True, text=True, timeout=120)
        check(r.returncode == 0, f'7: make_meter_sfx.py exit {r.returncode}: {r.stderr.strip()[-300:]}')
        lens = []
        for name, limit in SFX_LIMITS.items():
            p = pathlib.Path(tmp) / name
            if not p.exists() or p.stat().st_size == 0:
                check(False, f'7: {name} not written')
                continue
            with wave.open(str(p)) as w:
                sec = w.getnframes() / w.getframerate()
            lens.append(sec)
            check(0 < sec < limit, f'7: {name} is {sec:.3f} s, limit {limit} s')
        if lens:
            longest = max(lens)
gaps = [b - a for a, b in zip(cues, cues[1:])]
check(not gaps or min(gaps) / FPS > longest, f'7: closest cues {min(gaps, default=0)} f apart <= longest clip {longest:.3f} s')

# 8. composition
check(re.search(r'InkEp02Full[^\n]*<MeterSfx\b', PARTS_TSX) is not None, '8: InkEp02Full does not mount <MeterSfx>')
sfx_body = re.search(r'const MeterSfx\b[\s\S]*?\n\};', PARTS_TSX)
check(sfx_body is not None and re.search(r'\.punch\b', sfx_body[0]) is not None,
      '8: MeterSfx must emit cues only for punched meters (no .punch test in its body)')

# 9. no sticker pop
check(js_const('POP') is None and 'meterPop' not in METER_JS, '9: meter.mjs still has POP / meterPop')

if fails:
    print('\n'.join(fails[:60]))
    print(f'FAIL ({len(fails)})')
    sys.exit(1)
print(f'OK: {punched} punched shots, {len(cues)} cues, closest {min(gaps, default=0)} f')
