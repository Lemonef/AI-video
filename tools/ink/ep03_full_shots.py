"""Ep03 (Brink's-Mat gold robbery, 1983) full video, minute one only: beats b1-b9.

Same DSL and lints as ep02_full_shots.py. The shot plan below is the locked minute-one table from
docs/briefs/ink-ep03-min1-shots.md; only b1-b9 get builders, so the part ends at the end of b9
(no outro yet). Helpers are imported from make_ep02_min1_shots.py / ep02_full_shots.py rather than
copied. The only ep03 overrides are the public asset root and the absence of a REJECTED.json.

Ep02-only rules that cannot apply to the locked table are not run:
  * two cards in a row: the table deliberately chains cards (b2 s2+s3, b3 s3-s5, b9 s2-s5);
  * dark stage only at f0 0: b4 is a second dark slam by design;
  * the 2-4 split/transform quota: the table authors no split/transform layout.
Everything else (cut length, plate reuse, text fits, overlap, banned icons, layout/sprite caps,
consecutive-card layout repeats, word-card share, one-object cards, framings) stays on.

Run: python -I tools/ink/ep03_full_shots.py -> engine/ink/parts/shots_ep03full/full.json
"""
import collections
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_ep02_min1_shots as m1  # noqa: E402
import ep02_full_shots as e2  # noqa: E402
from ep02_full_shots import CARD_SHOT, CS, CHK, DOC, GRID, MAPE  # noqa: E402

ROOT = m1.ROOT
ASSETS = ROOT / 'videos/pastly-life/03-brinksmat-ink/assets'
OUT = ROOT / 'engine/ink/parts/shots_ep03full'
AUDIO = 'full'
LAST_BEAT = 'b9'
MINUTE = 1800

# ep03 has no REJECTED.json; point every path helper at the ep03 public dir instead of ep02's.
m1.ASSETS = ASSETS
m1.REJECTED = {}
e2.ASSETS = ASSETS

# ep02 bans 'padlock' because its minute used it as a "no entry" joke; ep03's b8 needs the padlock.
LEAD = e2.LEAD

BANNED_ICONS = {'man', 'mask', 'face', 'ship', 'hat', 'hotel', 'factory', 'suitcase'}

# Camera push that starts already zoomed: the m0d plate has an inaccurate Big Ben in its top-left,
# so b2 s1 must never expose the 1.0 wide frame (the commit that added the plate says "Big Ben
# cropped by camera"). PUSHZ keeps the focus on the crew at x ~1150 while the scale only grows.
def PUSHZ(s0, s1, fx, fy=540):
    return {'from': [s0, fx, fy], 'to': [s1, fx, fy]}


# Cold open (b1): each word lands on its measured VO onset in full/batches/act0.words.json
# (act0 starts at frame 0, 30 fps). Row 2's ACCOMPLICE is red, so it is a Words element; an empty
# slam carries the shake because SlamElement hardcodes paper-white (it has no color prop).
HOOK_ONSETS = {"YOU'RE": 8, 'ABOUT': 13, 'TO': 21, 'BECOME': 28, 'THE': 37, 'ACCOMPLICE': 44}


def hook_row(words, size, top, t, red=()):
    widths = [m1.GLYPH_BOX * size * len(w) for w in words]
    gaps = [0.2 * size + (m1.SLAM_FROM - 1) / 2 * max(a, b) for a, b in zip(widths, widths[1:])]
    x = (m1.STAGE_W - sum(widths) - sum(gaps)) / 2
    assert x >= m1.SAFE, f'hook row {words} wider than the safe area'
    out = []
    for w, wd, gap in zip(words, widths, gaps + [0]):
        cx, cy = round(x + wd / 2), round(top + size / 2)
        if w in red:
            out += m1.W(w, t + HOOK_ONSETS[w], cx, cy, size, color='red')
        else:
            out += m1.SLAM(w, t + HOOK_ONSETS[w] - m1.SLAM_IN, cx, cy, size)
        x += wd + gap
    return out


def hook_slams(t):
    out = hook_row(("YOU'RE", 'ABOUT', 'TO', 'BECOME'), 110, 330, t)
    out += hook_row(('THE', 'ACCOMPLICE'), 160, 560, t, red={'ACCOMPLICE'})
    # Shake trigger only: an empty slam is invisible but shakeAt() reads its shake flag and onset.
    out += m1.SLAM('', t + HOOK_ONSETS['ACCOMPLICE'] - m1.SLAM_IN, 0, 0, 160, shake=True)
    return out


def map_eu(t, d, frm, to, label=None):
    """MAPE is the ep02 Atlantic map; London -> Heathrow needs the Europe coast and no waves."""
    els = MAPE(t, d, frm, to, label)
    els[0]['region'] = 'europe'
    return els


# ---------- shot plan: beat id -> one builder per timeline shot (b1-b9) ----------
P = {
    # b1 "You're about to become the accomplice in one of the biggest gold heists in history."
    'b1': [lambda t, d: m1.S(t, m1.DARK(beat=True), hook_slams(t)),
           # hard cut, no fade; tag in m0a's empty lower-left quarter
           lambda t, d: m1.S(t, m1.SC('m0a_vault_opens', (1.0, 1.08), origin='50% 50%'),
                             m1.TG('BIGGEST GOLD HEISTS EVER', t + 10, 850, 850), cam=m1.PUSH(960, 540, 1.12))],
    # b2 "Six armed men. One inside man. A vault nobody was ever supposed to open."
    'b2': [lambda t, d: m1.S(t, m1.SC('m0d_crew_six', (1.15, 1.22), origin='50% 50%'),
                            m1.TG('6 ARMED MEN', t + 10, 950, 820), cam=PUSHZ(1.3, 1.4, 1150)),
           lambda t, d: CARD_SHOT(t, CS('guard_inside_glance', t + LEAD, x=960, y=640),
                                 m1.TG('INSIDE MAN', t + LEAD, 960, 200)),
           # icon vault + red stamp; a direct icon (not a layout) keeps the stamp clear of the door
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'vault', 'x': 960, 'y': 400, 'size': 420, 'at': t + LEAD}],
                            m1.ST('NEVER OPENED', t + 30, x=960, y=800, rot=-6))],
    # b3 "Pull it off, and London's toughest police squad will hunt you down. ... sealed your fate."
    'b3': [lambda t, d: m1.S(t, m1.SC('m0e_gold_haul', (1.0, 1.1), origin='50% 50%'),
                            m1.W('PULL IT OFF...', t + 10, x=1320, y=850, size=100), cam=m1.PUSH(1200, 600, 1.12)),
           lambda t, d: m1.S(t, m1.SC('m0b_police_lights', (1.0, 1.08), origin='50% 50%'),
                            m1.TG('THE FLYING SQUAD', t + 10, 650, 850), cam=m1.PUSH(960, 540, 1.04)),
           # grid: goldbars with an odd grave (the engine grid supports one odd cell)
           lambda t, d: CARD_SHOT(t, GRID(t, d, 'goldbar', 4, 2, 6, 'grave', 'SHOT DEAD')),
           lambda t, d: CARD_SHOT(t, CS('you_exp_worried', t + LEAD, x=960, y=640),
                                 m1.W('YOUR OWN TEAM?', t + LEAD, x=960, y=220, size=110)),
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'handcuffs', 'x': 960, 'y': 400, 'size': 420, 'at': t + LEAD}],
                            m1.ST('SEALED', t + 30, x=960, y=800, rot=-6))],
    # b4 "You've got ten days." DARK slam, heartbeat, shake on DAYS; 10 stays red as a Words element.
    'b4': [lambda t, d: m1.S(t, m1.DARK(beat=True),
                            m1.W('10', t + 10, x=670, y=500, size=220, color='red'),
                            m1.SLAM('DAYS', t + 22 - m1.SLAM_IN, 1110, 500, 220, shake=True))],
    # b5 "True story. London, 1983. I checked. Twice."
    'b5': [lambda t, d: m1.S(t, m1.PH('heathrow_1983_kuwait747.jpg', pos='50% 50%', push=(1.0, 1.08)),
                            m1.ST('TRUE STORY', t + 20, x=520, y=280, rot=-6),
                            m1.TG('LONDON, 1983', t + 10, 520, 850)),
           lambda t, d: CARD_SHOT(t, CHK(t, d, [('CHECKED', 'tick'), ('CHECKED AGAIN', 'tick')]),
                                 cast='you_exp_nervous_smile')],
    # b6 "It's Saturday, the 26th of November. 6:40 in the morning. ... Brink's-Mat."
    'b6': [lambda t, d: m1.S(t, m1.SC('m1a_unit7_dawn', (1.0, 1.06), origin='50% 50%'),
                            m1.TG('SAT 26 NOV 1983', t + 10, 650, 850), cam=m1.PAN(600, 1300, 1.12)),
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'clock', 'x': 960, 'y': 330, 'size': 320, 'at': t + LEAD}],
                            m1.W('6:40 AM', t + 12, x=960, y=760, size=220)),
           # YOU tag above the painted YOU (m0c: YOU centre-left, lower-right quarter empty)
           lambda t, d: m1.S(t, m1.SC('m0c_van_you', (1.0, 1.06), origin='50% 50%'),
                            m1.TG('YOU', t + 10, 760, 200), cam=m1.PUSH(760, 540, 1.1)),
           # was a Europe map: at that scale the UNIT 7 pin landed in France (Heathrow is WEST of London);
           # no London-scale map exists in the engine, so a pin card says it honestly (2026-12-04 still check)
           lambda t, d: CARD_SHOT(t, DOC(t, d, 'UNIT 7', ['A WAREHOUSE', 'NEXT TO HEATHROW'])),
           lambda t, d: m1.S(t, m1.PH('heathrow_1983_737.jpg', pos='50% 45%', push=(1.0, 1.0)),
                            m1.TG('HEATHROW', t + 10, 600, 850), cam=m1.PAN(600, 1300, 1.12)),
           lambda t, d: CARD_SHOT(t, m1.HERO('badge', "BRINK'S-MAT", t + 3),
                                 m1.TG('SECURITY COMPANY', t + LEAD, 960, 860))],
    # b7 "Okay. Be cool. You've watched films. How hard can it be?"
    'b7': [lambda t, d: CARD_SHOT(t, CS('you_nervous_clasp', t + LEAD, x=960, y=640),
                                 m1.W('BE COOL.', t + LEAD, x=960, y=220, size=110)),
           # quote = the inner-voice bubble; the 5-word line would break the 4-word card cap as Words
           lambda t, d: CARD_SHOT(t, m1.QT('How hard can it be?', 'YOU', t + LEAD, w=900),
                                 cast='you_exp_nervous_smile')],
    # b8 "You don't even have to break in. The door just... opens."
    'b8': [lambda t, d: CARD_SHOT(t, m1.XO('padlock', 'NO BREAK-IN', t + 3, t + 30)),
           lambda t, d: m1.S(t, m1.SC('m1b_door_held', (1.0, 1.06), origin='50% 50%'),
                            cam=m1.PUSH(960, 540, 1.08))],
    # b9 "That's Anthony Black. ... the names of the two senior guards who know the vault codes."
    'b9': [lambda t, d: m1.S(t, m1.SC('m1c_inside_desk', (1.0, 1.06), origin='50% 50%'),
                            m1.TG('ANTHONY BLACK', t + 10, 650, 850), cam=m1.PUSH(900, 540, 1.1)),
           lambda t, d: CARD_SHOT(t, DOC(t, d, 'INSIDE MAN', ['WORKS THERE', 'HELPS THE ROBBERS'],
                                        mark=(1, 'underline')), cast='guard_inside_hold_door'),
           lambda t, d: CARD_SHOT(t, m1.HERO('key', 'COPY OF THE KEY', t + 3)),
           # direct icon + tag, deliberately a different layout from b6 s2's big 6:40
           lambda t, d: m1.S(t, m1.CARD,
                            [{'t': 'icon', 'name': 'clock', 'x': 960, 'y': 420, 'size': 320, 'at': t + LEAD}],
                            m1.TG("GUARDS' ROUTINE", t + LEAD, 960, 780)),
           lambda t, d: CARD_SHOT(t, m1.BN(2, 'GUARDS WITH THE CODES', t + 3, 30), cast='guard_vault_dial')],
}


def lint_window_ep03(name, shots, errors, partial):
    """m1.lint_window minus the split/transform quota (the locked table authors none)."""
    n = len(shots)
    if not partial and len({m1.framing(s) for s in shots}) < m1.FRAMINGS_MIN:
        errors.append(f'{name}: framings {sorted({m1.framing(s) for s in shots})} < {m1.FRAMINGS_MIN}')
    cards = [s for s in shots if 'card' in s['bg']]
    word_cards = [s for s in cards if all(e['t'] in m1.TEXT_ELS for e in s['els'])]
    if len(word_cards) > m1.WORD_CARD_SHARE * n:
        errors.append(f'{name}: {len(word_cards)} word-only cards > {m1.WORD_CARD_SHARE:.0%}')
    one_obj = [s for s in cards if len([e for e in s['els'] if e['t'] not in m1.TEXT_ELS and e['t'] != 'sprite']) == 1]
    if not partial and len(one_obj) < m1.ONE_OBJECT_MIN:
        errors.append(f'{name}: {len(one_obj)} one-object cards < {m1.ONE_OBJECT_MIN}')
    icon_uses = collections.Counter(i for s in shots for i in m1.icons_of(s))
    errors += [f'{name}: icon {k} used {v}x > {m1.ICON_USES_MAX}' for k, v in icon_uses.items() if v > m1.ICON_USES_MAX]
    sprite_uses = collections.Counter(e['src'] for s in shots for e in s['els'] if e['t'] == 'sprite')
    errors += [f'{name}: sprite {k} used {v}x > {m1.SPRITE_MAX}' for k, v in sprite_uses.items() if v > m1.SPRITE_MAX]
    layouts = collections.Counter(t for s in shots for t in set(m1.layout_of(s)))
    errors += [f'{name}: {t} used {c}x > {m1.TYPE_CAP.get(t, m1.TYPE_CAP_ANY)}' for t, c in layouts.items()
               if c > m1.TYPE_CAP.get(t, m1.TYPE_CAP_ANY)]


def build():
    tl = json.loads((ASSETS / AUDIO / 'timeline.json').read_text(encoding='utf-8'))
    ids = [b['id'] for b in tl['beats']]
    beats = tl['beats'][:ids.index(LAST_BEAT) + 1]
    total = beats[-1]['start'] + beats[-1]['dur']   # part ends at the end of b9, no outro
    errors, fits = [], []
    starts = [s['start'] for b in beats for s in b['shots']] + [total]
    shots, k = [], 0
    for b in beats:
        fns = P.get(b['id'], [])
        if len(fns) != len(b['shots']):
            errors.append(f"{b['id']}: {len(fns)} builders for {len(b['shots'])} timeline shots")
            fns = (fns + [None] * len(b['shots']))[:len(b['shots'])]
        for fn in fns:
            t, d = starts[k], starts[k + 1] - starts[k]
            k += 1
            if fn is None:
                continue
            shots.append(fn(t, d))
    if errors:
        return None, errors, fits, None

    e2.add_card_underlays(shots)

    out, prev_bg = [], None
    for i, s in enumerate(shots):
        end = shots[i + 1]['start'] if i + 1 < len(shots) else total
        tag = f'@{s["start"]}'
        if end - s['start'] < m1.MIN_SHOT:
            errors.append(f'{tag}: shot only {end - s["start"]}f')
        key = m1.bg_key(s['bg'])
        # card -> card is allowed by the locked table; every other repeated background is not.
        if key == prev_bg and key != 'card':
            errors.append(f'{tag}: same background as previous shot ({key})')
        prev_bg = key
        if key == 'card':
            for e in s['els']:
                if e['t'] == 'sprite':
                    e['h'] = min(e['h'], m1.ICON_H)
            lines = [e['text'] for e in s['els'] if e['t'] == 'words']
            if len(lines) > m1.CARD_LINES_MAX:
                errors.append(f'{tag}: card has {len(lines)} lettered lines > {m1.CARD_LINES_MAX}')
            errors += [f'{tag}: card line "{t}" > {m1.CARD_WORDS_MAX} words' for t in lines if len(t.split()) > m1.CARD_WORDS_MAX]
        if m1.text_only(s):
            errors.append(f'{tag}: text-only shot, needs a living picture')
        errors += [f'{tag}: banned icon {i}' for i in m1.icons_of(s) if i in BANNED_ICONS]
        errors += [f'{tag}: count n={e["n"]} > engine COUNT_MAX {m1.COUNT_MAX}' for e in s['els']
                   if e['t'] == 'count' and not 1 <= e['n'] <= m1.COUNT_MAX]
        fits += [f'{tag} {m}' for m in m1.fit_words(s)]
        fits += [f'{tag} {m}' for m in e2.fit_text_bottom(s)]
        fits += [f'{tag} {m}' for m in e2.fit_stamps(s)]
        fits += [f'{tag} {m}' for m in m1.fit_sprites(s)]
        fits += [f'{tag} {m}' for m in m1.clear_meter(s)]
        e2.check_overlap(s)
        if s['start'] == 0 and min(e['size'] for e in s['els'] if e['t'] in ('words', 'slam')) < e2.HOOK_MIN_SIZE:
            raise SystemExit('f0 0: hook below minimum readable size')
        errors += [f'{tag}: "{t}" runs under the meter box' for t in m1.meter_hits(s)]
        for e in s['els']:
            for t in e2.el_times(e):
                if not s['start'] <= t <= end - m1.TAIL:
                    errors.append(f'{tag}-{end}: {e["t"]} {e.get("text", e.get("label", e.get("title", "")))} at {t} outside shot')
        shot = {'f0': s['start'], 'f1': end, 'bg': s['bg']}
        for k2 in ('cam', 'chip', 'chipAt', 'chipPos', 'meter'):
            if s[k2] is not None:
                shot[k2] = s[k2]
        shot['els'] = s['els']
        out.append(shot)

    e2.add_card_sheets(shots)
    cards = [s for s in shots if 'card' in s['bg']]
    for a, b in zip(cards, cards[1:]):
        shared = set(m1.layout_of(a)) & set(m1.layout_of(b))
        if shared:
            errors.append(f'cards {a["start"]} and {b["start"]} repeat layout {shared}')
    windows = collections.defaultdict(list)
    for s in shots:
        windows[s['start'] // MINUTE].append(s)
    last = max(windows)
    for w, ws in sorted(windows.items()):
        if w == 0 and len(ws) < m1.MIN1_CUTS:
            errors.append(f'min0: {len(ws)} cuts < {m1.MIN1_CUTS}')
        lint_window_ep03(f'min{w}', ws, errors, partial=(w == last and total - w * MINUTE < MINUTE))
    errors += e2.reuse_errors(shots)
    stats = (len(shots), len(cards), dict(collections.Counter(m1.framing(s) for s in shots)))
    return ({'_doc': 'ep03 minute 1 (b1-b9), generated by tools/ink/ep03_full_shots.py; edit there.',
             'part': 'full', 'f0': 0, 'f1': total, 'shots': out}, errors, fits, stats)


def main():
    # FITS/ERRORS echo on-screen text; print UTF-8 regardless of the console locale.
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    part, errors, fits, stats = build()
    if fits:
        print('FITS:', *fits, sep='\n  ')
    if errors:
        print('ERRORS:', *errors, sep='\n  ')
        if '--draft' not in sys.argv:
            sys.exit(1)
        print('DRAFT: written despite lint errors (preview only)')
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'full.json').write_text(json.dumps(part, separators=(',', ':')), encoding='utf-8')
    print(f'OK ep03 min1: {stats[0]} shots ({stats[1]} cards), {part["f1"]} frames, framings {stats[2]}')


if __name__ == '__main__':
    main()
