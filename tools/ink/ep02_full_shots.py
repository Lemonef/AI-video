"""Ep02 (Blackbeard) full video, hybrid cut: 88 beats, one shot builder per timeline shot.

Every builder is f(t, d) -> shot, where t = shot start and d = its length in frames, both read from
full-hybrid/timeline.json, so the picture can never drift from the voice and element timings scale
with the slot. Helpers and whole-video lints come from make_ep02_min1_shots.py; the minute-one
SKILL rules run per minute window here (start // 1800).

House style = graded scene plates, fresh per story moment from b10 onward. Icons 'man', 'mask', 'face' are
banned (Zen 2026-11-23): people on cards are cast sprites.

Run: python -I tools/ink/ep02_full_shots.py -> engine/ink/parts/shots_ep02full/full.json
"""
import collections
import json
import math
import re
import sys
from PIL import Image, ImageFont
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_ep02_min1_shots as m1  # noqa: E402
from make_ep02_min1_shots import *  # noqa: E402,F401,F403
from make_ep02_min1_shots import (ASSETS, ROOT, CARD, TEXT_ELS, ICON_H, CARD_WORDS_MAX, CARD_LINES_MAX,  # noqa: E402
                                  FRAMINGS_MIN, SPRITE_MAX, ICON_USES_MAX, WORD_CARD_SHARE, SPLIT_RANGE,
                                  ONE_OBJECT_MIN, MIN1_CUTS, TYPE_CAP, TYPE_CAP_ANY, TAIL, MIN_SHOT, COUNT_MAX,
                                  bg_key, framing, text_only, layout_of, icons_of, fit_words, fit_sprites,
                                  add_meters, add_punches, clear_meter, meter_hits)

OUT = ROOT / 'engine/ink/parts/shots_ep02full'
AUDIO = 'full-hybrid'
MINUTE = 1800                       # 60 s x 30 fps: window for the per-minute SKILL rules
BANNED_ICONS = {'man', 'mask', 'face', 'ship', 'padlock', 'hat', 'hotel', 'factory', 'suitcase'}
S11 = 's11_inlet_spyglass'
M10A = 'm10a_pay_office'
M10B = 'm10b_three_places'
M0A = 'm0a_navy_coming'   # min1 v7 fill plates (Zen 11-27 'Codex draws 3 plates')
M0B = 'm0b_lone_sloop'
M0C = 'm0c_buried_chest'
M0D = 'm0d_bath_town'     # Zen 11-28 plate pass 2: Bath pictured for the b6 words (m1a is minute 2)
M1A = 'm1a_bath_dock'
M1B = 'm1b_gov_study'
M1C = 'm1c_navy_dawn'
M1D = 'm1d_qar_deck'
M1E = 'm1e_prize_taken'       # Zen 11-28 min2 plate pass: one plate per slot, no reuse inside minute 2
M1F = 'm1f_neighbour_fence'
M1G = 'm1g_hammock'
M1H = 'm1h_warship_shallows'
M2A = 'm2a_blockade'
M2B = 'm2b_ransom_chest'
M2C = 'm2c_sandbank'
M2D = 'm2d_roll_call'
# min3 plate pass 2026-11-29 (scenes_min3b.py): one plate per slot whose words no approved plate or photo shows
M2E, M2F, M2G = 'm2e_shares_split', 'm2f_sails_off', 'm2g_left_behind'
M2H, M2I = 'm2h_wreck_divers', 'm2i_look_closer'
M3A = 'm3a_town_tavern'
M3B = 'm3b_loot_shares'
M3C = 'm3c_nobody_watch'
M3D = 'm3d_dawn_sails'
M3E = 'm3e_crew_vote'      # min4 plate pass 11-29: b29 crew vote
M3F = 'm3f_articles'       # b30 pirate articles
M4A = 'm4a_twenty_vs_sixty'
M4B = 'm4b_the_look'
M4C = 'm4c_ships_surrender'
M3G = 'm3g_local_pilot'    # min4 plate pass 11-29: b33 local guides
M4D = 'm4d_night_anchor'   # min5 plate pass 11-29: b34 stopped last night
M4E = 'm4e_maynard_anyway' # b35 no legal right, came anyway
M4F = 'm4f_forty_men'      # b38 claims forty men
M4G = 'm4g_pistol_sash'    # b40 three pairs of pistols
M5A = 'm5a_cut_anchor'
M5B = 'm5b_both_stuck'
M5C = 'm5c_closing_gap'
M5D = 'm5d_shouted_challenge'
M5E = 'm5e_today_changes'  # b42 today that changes
M5F = 'm5f_jolt'           # b43 the jolt
M5G = 'm5g_traffic_jam'    # b46 beach traffic jam
M5H = 'm5h_who_are_you'    # b48 "who are you?"
M6A = 'm6a_broadside'
M6B = 'm6b_navy_hurting'
M6C = 'm6c_empty_deck_grapple'
M6D = 'm6d_hatches_burst'
M6E = 'm6e_navy_reeling'    # b53 "a third of them are down"
M6G = 'm6g_deck_empty'      # b55 "deck looks empty": pirates point at a bare navy deck, sky upper left clear
M6H = 'm6h_jump_across'     # b58 "you jump across": BB and crew mid-leap between sloops, sky upper right clear
M7A = 'm7a_deck_brawl'
M7B = 'm7b_powder_fuse'
M7C = 'm7c_sword_snap'
M7D = 'm7d_still_standing'
M7E = 'm7e_bowsprit_far'
M7F = 'm7f_ship_cutaway'    # b62 "blow the whole ship up": sloop cross-section, kegs in the hold, lower right clear
M7G = 'm7g_crew_down'       # b66 "crewmates going down one by one": pirates down on deck, upper left sky clear
M7H = 'm7h_surrounded'      # b67 "they still outnumber you": over BB's shoulder at a wall of navy, lower centre clear
M8A = 'm8a_virginia_harbour'
M8B = 'm8b_cabin_letters'
M8C = 'm8c_bound_on_deck'
M9A = 'm9a_jail_winter'
M9B = 'm9b_court_no_jury'
M9C = 'm9c_courthouse_steps'
M9D = 'm9d_hands_in_town'
# min9b plate pass (Zen 11-29 'no plate reuse within a minute'): one plate per beat, tag slot named per plate
M8D = 'm8d_sail_north'       # b69 "to Virginia": sloop sails right, upper left clear
M8E = 'm8e_fuse_stopped'     # b71 "in time": fuse pinched out short of the powder, upper left clear
M8F = 'm8f_knight_letter'    # b73 "in the pirate's DMs": letter found in the cabin, upper left clear
M8G = 'm8g_swim_legend'      # b70 "just a legend": sailors stare at an empty ripple, upper left clear
M9E = 'm9e_led_away'         # b79 crew led off to trial, upper right clear
M9F = 'm9f_odel_freed'       # b81 "Samuel Odel": guest unchained, upper right clear
M9G = 'm9g_odel_walks'       # b81 "party guest: freed": guest walks off, lower centre clear
M10C = 'm10c_no_promotion'   # b85 "no promotion": officer turned away at the desk, lower left clear
M10D = 'm10d_paid_late'      # b86 "paid four years late": coins handed over, lower left clear
M10E = 'm10e_crew_ask'       # b87 "tell us in the comments": crew turn to camera, top centre clear
# Receding scene scale reinforces a camera pull back.
ZOOM_REVERSE = (1.08, 1.0)
# Wide establishing view with a restrained drift.
ZOOM_WIDE = (1.0, 1.04)
# Medium crop for a second look at the action.
ZOOM_MID = (1.04, 1.08)
# Closer crop separates repeated story beats.
ZOOM_CLOSE = (1.08, 1.12)
# Detail crop for a fourth use of a scene.
ZOOM_DETAIL = (1.12, 1.16)
# Tight crop for a fifth use of a scene.
ZOOM_TIGHT = (1.16, 1.2)
# Balanced view of the complete scene.
ORIGIN_CENTRE = '50% 50%'
# Favour the left side of the action.
ORIGIN_LEFT = '35% 50%'
# Favour the right side of the action.
ORIGIN_RIGHT = '65% 50%'
# Favour faces above the deck.
ORIGIN_UPPER = '50% 35%'
# Favour hands and deck details.
ORIGIN_LOWER = '50% 65%'
# Restrained camera crop keeps the surrounding story readable.
CAM_GENTLE = 1.1


# Reuse rules (Zen 2026-11-23, SKILL lines 12-14): every minute gets its own pictures. A scene plate may
# appear in only one minute window unless it is a named story callback here {plate: why}; every photo
# (background or pinned element) is used once in the whole video.
CALLBACKS = {'ink/scenes/s01_deck_party.png': 'b83 callback: back on the party deck', 'ink/scenes/m1d_qar_deck.png': 'b18 spans two windows', 'ink/scenes/m2d_roll_call.png': 'drawn for b25 and b26', 'ink/scenes/m8c_bound_on_deck.png': 'drawn for b75 and b76', 'ink/scenes/m5c_closing_gap.png': 'b1 cold open flash-forward to b47', 'ink/scenes/s06_bb_calm.png': 'b37 callback: the calm captain from b8 gets ready', 'ink/scenes/m0b_lone_sloop.png': 'end-screen callback: the cold-open sloop sails off'}

def reuse_errors(shots):
    """Scene plate in more than one minute (not a named callback), or any photo used twice."""
    errors, plate_mins, photo_uses = [], collections.defaultdict(set), collections.Counter()
    for s in shots:
        if 'plate' in s['bg']:
            plate_mins[s['bg']['plate']].add(s['start'] // MINUTE)
        if 'photo' in s['bg']:
            photo_uses[s['bg']['photo']] += 1
        photo_uses.update(e['src'] for e in s['els'] if e['t'] == 'photo')
    errors += [f'reuse: scene {p} in minutes {sorted(w)}' for p, w in sorted(plate_mins.items())
               if len(w) > 1 and p not in CALLBACKS]
    errors += [f'reuse: photo {p} used {n}x' for p, n in sorted(photo_uses.items()) if n > 1]
    return errors

# survival odds per beat (story arc: safe party -> navy -> massacre -> trial -> two walk away)
m1.METER.update({
    'b11': 50, 'b12': 50, 'b13': 55, 'b14': 55, 'b15': 45, 'b16': 40, 'b17': 45, 'b18': 50, 'b19': 55,
    'b20': 55, 'b21': 45, 'b22': 40, 'b23': 40, 'b24': 35, 'b25': 35, 'b26': 40, 'b27': 35, 'b28': 45,
    'b29': 45, 'b30': 50, 'b31': 45, 'b32': 35, 'b33': 30, 'b34': 30, 'b35': 25, 'b36': 20, 'b37': 25,
    'b38': 25, 'b39': 30, 'b40': 30, 'b41': 30, 'b42': 30, 'b43': 25, 'b44': 30, 'b45': 25, 'b46': 25,
    'b47': 20, 'b48': 20, 'b49': 18, 'b50': 15, 'b51': 12, 'b52': 10, 'b53': 15, 'b54': 18, 'b55': 15,
    'b56': 12, 'b57': 12, 'b58': 10, 'b59': 8, 'b60': 10, 'b61': 8, 'b62': 5, 'b63': 10, 'b64': 10,
    'b65': 12, 'b66': 10, 'b67': 10, 'b68': 20, 'b69': 20, 'b70': 20, 'b71': 25, 'b72': 20, 'b73': 20,
    'b74': 15, 'b75': 12, 'b76': 10, 'b77': 5, 'b78': 5, 'b79': 5, 'b80': 60, 'b81': 60, 'b82': 60,
    'b83': 60, 'b84': 40, 'b85': 40, 'b86': 40, 'b87': 40, 'b88': 40})

LEAD = 4                            # first element lands this many frames after the cut


def stp(d, n, fixed=0, cap=14, lead=LEAD):
    """Largest step (<= cap) so an n-item layout ending at at + fixed + (n-1)*step stays inside the slot."""
    return max(2, min(cap, (d - lead - fixed - TAIL - 2) // max(1, n - 1)))


# Doc timing mirrors engine/ink/parts/layouts/docLayout.ts (change together): outline, per-char title typing,
# line fade, mark draw. The mark starts after its line fades + one MARK_DRAW, then needs MARK_DRAW to finish.
DOC_OUTLINE, DOC_TYPE_STEP, DOC_LINE_FADE, DOC_MARK_DRAW = 10, 1, 6, 8
DOC_MARK_HOLD = 12  # finished mark stays on screen this long before the cut so it reads (Zen 11-25: ring ended on the last frame)


# Paper for a doc whose circled line runs near the paper width: the ring is width-capped to the paper, so it
# grows taller (doodle.scribbleFit); docLayout throws 'doc ring leaves the paper' if this is too short.
DOC_H_RINGED = 560
def DOC(t, d, title, lines, kind='card', mark=None, stamp=None, rot=-3, w=860, h=480):
    # Everything after the last line starts: title typing before, fade + mark (+ hold) after. Derived, not a flat guess.
    fixed = DOC_OUTLINE + len(title) * DOC_TYPE_STEP + DOC_LINE_FADE + (2 * DOC_MARK_DRAW + DOC_MARK_HOLD if mark else 0)
    e = {'t': 'doc', 'x': 960, 'y': 540, 'w': w, 'h': h, 'kind': kind, 'title': title, 'lines': lines,
         'at': t + LEAD, 'step': stp(d, len(lines), fixed, cap=8), 'rot': rot}
    if mark:
        e['mark'] = {'line': mark[0], 'style': mark[1]}
    if stamp:
        e['stamp'] = stamp
    return [e]


def FLOW(t, d, items):
    return [{'t': 'flow', 'x': 960, 'y': 560, 'w': 420, 'gap': 120, 'at': t + LEAD,
             'step': stp(d, len(items), cap=20), 'items': items, 'color': 'orange'}]


def BARS(t, d, items):
    return [{'t': 'bars', 'x': 960, 'y': 820, 'w': 900, 'h': 420, 'at': t + LEAD, 'step': stp(d, len(items), cap=24),
             'items': [{'label': a, 'value': v, 'text': s} for a, v, s in items]}]


def CHK(t, d, rows):
    return [{'t': 'checklist', 'x': 960, 'y': 480, 'w': 900, 'at': t + LEAD, 'step': stp(d, len(rows), cap=14),
             'rows': [{'text': a, 'mark': m} for a, m in rows]}]


def MAPE(t, d, frm, to, label=None):
    e = {'t': 'map', 'region': 'atlantic', 'from': {'x': frm[0], 'y': frm[1], 'label': frm[2]},
         'to': {'x': to[0], 'y': to[1], 'label': to[2]}, 'at': t + LEAD, 'dur': min(30, d - LEAD - TAIL - 2)}
    if label:
        e['label'] = label
    return [e]


def GRID(t, d, icon, cols, rows, odd_i, odd_icon, label=None):
    e = {'t': 'grid', 'x': 960, 'y': 440, 'w': 880, 'icon': icon, 'cols': cols, 'rows': rows,
         'odd': {'index': odd_i, 'icon': odd_icon}, 'at': t + LEAD, 'step': stp(d, cols * rows, cap=4)}
    if label:
        e['label'] = label
    return [e]


def RING(t, d, icon, n, odd_label, odd_icon=None, label=None):
    # Three caption rows of radius leave a full tag row and gap above the ring.
    odd = {'angle': 30, 'label': odd_label}
    if odd_icon:
        odd['icon'] = odd_icon
    e = {'t': 'ring', 'x': 960, 'y': 470, 'r': LABEL*3, 'icon': icon, 'n': n, 'odd': odd, 'at': t + LEAD,
         'step': max(2, min(4, (d - LEAD - 10 - TAIL - 2) // n))}
    if label:
        e['label'] = label
    return [e]


def SCALE(t, d, left, right, heavy, label=None):
    # Mirrors engine/ink/parts/layouts/scaleLayout.ts: the renderer throws mid-render on equal icons.
    assert left[0] != right[0], f'scale left and right must have different icons ({left[0]})'
    e = {'t': 'scale', 'left': {'icon': left[0], 'label': left[1]}, 'right': {'icon': right[0], 'label': right[1]},
         'heavy': heavy, 'at': t + LEAD, 'dur': max(8, min(20, d - LEAD - 30 - TAIL - 2))}
    if label:
        e['label'] = label
    return [e]


def TL(t, d, left, right, bracket):
    return [{'t': 'timeline', 'x1': 300, 'x2': 1620, 'y': 620, 'left': left, 'right': right, 'at': t + LEAD,
             'bracket': bracket, 'bracketAt': t + min(30, d - TAIL - 4)}]


def CS(name, t, x=960, h=320, y=640, flip=False):
    """One cast sprite on a card (card sprites are clamped to ICON_H by the lint)."""
    return SP(name, t, x, h=h, flip=flip, y=y)


CW_Y = 220  # card headline y, the original CW default; change together with W/HEADLINE_SIZE top band


def CW(text, t, color=None, x=None, y=None):
    """Card headline line (top of card)."""
    position = {}
    if x is not None: position['x'] = x
    position['y'] = CW_Y if y is None else y
    return W(text, t, size=HEADLINE_SIZE, color=color, **position)



# Sheet geometry mirrors the settled renderer, not the animated entrance overshoot.
LABEL = 70  # mirrors LABEL in parts/cards.tsx and parts/elements.tsx; change together
SMALL = LABEL * .7  # mirrors SMALL in parts/cards.tsx; change together
CHAR_WIDTH = .55  # mirrors renderer BIG_FIT sizing in parts/cards.tsx only; change together
ROW_PITCH = 112  # mirrors ROW_PITCH in parts/cards.tsx; change together
FLOW_HEIGHT = .42  # mirrors FlowElement h in parts/elements.tsx; change together
BIG_FONT = 260  # mirrors BIG_FONT in parts/cards.tsx; change together
BIG_FIT = 1680  # mirrors BIG_FIT in parts/cards.tsx; change together
LINE_HEIGHT = 84  # mirrors LINE_HEIGHT in parts/cards.tsx; change together
QUOTE_REACH = 140 * (.45 + .55) + 28  # mirrors quote hooks in parts/cards.tsx; change together
GRID_MAX = 200  # mirrors gridLayout size in parts/layouts/gridLayout.ts; change together
RING_MAX = 160  # mirrors ringLayout size in parts/layouts/ringLayout.ts; change together
SHEET_INSET = STAGE_H * .12  # mirrors SHEET_INSET in compositions/InkParts.tsx; change together
SHEET_PAD = ICON_H / 12  # breathing room derived from the existing card icon height
TAG_FONT = 56  # mirrors TagElement fontSize in parts/elements.tsx; change together
STAMP_FONT = 110  # mirrors StampElement fontSize in parts/elements.tsx; change together


COUNT_ROW_MAX = 8  # mirrors COUNT_ROW_MAX in parts/cards.tsx; change together
COUNT_SIZE, COUNT_FILL = 220, .8  # mirrors count geometry in parts/cards.tsx; change together
BURST_OUTER, CROSS_OVER = .75, 1.08  # mirrors BURST_OUTER/cards.tsx and OVER/elements.tsx; change together
CAP_DESCENT = LABEL * .25  # conservative font descent allowance for SVG baseline labels
BAR_VALUE_GAP, BAR_LABEL_GAP = 24, 20  # mirrors BarsElement in parts/elements.tsx; change together
TIMELINE_BRACKET, TIMELINE_LABEL = 185, 100  # mirrors TimelineElement in parts/elements.tsx; change together
BIG_UNDERLINE_Y, BIG_LABEL_GAP = .18, 1.5  # mirrors bignum geometry in parts/cards.tsx; change together
QUOTE_HEIGHT = LABEL * 2  # mirrors QUOTE_HEIGHT in parts/cards.tsx; change together
DOC_SHADOW = 8  # mirrors doc shadow offset in parts/layouts/doc.tsx; change together
ODD_PAD, LAYOUT_LABEL_GAP = 20, 30  # mirrors gridLayout.ts and ringLayout.ts; change together
RING_FILL, ODD_RADIUS = .7, 1.6  # mirrors ringLayout.ts; change together
TAG_PAD_X, TAG_PAD_Y, TAG_BORDER, TAG_TILT = 28, 10, 9, 2  # mirrors TagElement/elements.tsx and LINE/InkProof.tsx; change together
STAMP_PAD_Y, STAMP_BORDER = 8, 10  # mirrors StampElement in parts/elements.tsx; change together
HTML_LINE_HEIGHT = 1.2  # conservative normal line-height box for tag/stamp fonts in elements.tsx
UNDERLINE_HEIGHT = 34  # mirrors Underline SVG height in compositions/InkProof.tsx; change together
SPLIT_Y, SPLIT_SIZE = 460, 360  # mirrors SPLIT_Y / SPLIT_SIZE in parts/cards.tsx; change together
SPLIT_LABEL_Y = SPLIT_Y + SPLIT_SIZE/2 + LABEL  # mirrors SplitElement in parts/cards.tsx; change together
RING_K = math.sqrt(2)  # an ellipse through a box's corners has sides sqrt(2) the box's; any smaller cuts the corners (Zen 11-25: circle crossed the label)
TRANSFORM_ICON_Y, TRANSFORM_ICON = 460, 320  # mirrors ICON_Y / ICON_SIZE in parts/layouts/transformLayout.ts; change together
TRANSFORM_LABEL_Y = TRANSFORM_ICON_Y + TRANSFORM_ICON/2 + LABEL*0.6 + LABEL  # mirrors slotLabelY (incl. CROSS_LABEL_GAP in layouts/tokens.ts) in parts/layouts/transformLayout.ts; change together
SCALE_LABEL_Y = 800 + 30 + LABEL  # mirrors labelY in parts/layouts/scaleLayout.ts; change together

SP_POP, SP_FADE, SP_VS_DRAW = 8, 6, 8  # mirrors POP_FRAMES/LABEL_FADE/VS_DRAW in parts/cards.tsx; change together
TF_POP, TF_FADE, TF_ARROW, TF_CROSS = 8, 6, 10, 10  # mirrors POP_FRAMES/LABEL_FADE/ARROW_DRAW/CROSS_FRAMES in parts/layouts/transformLayout.ts; change together
SC_POP, SC_FADE, SC_LEFT, SC_RIGHT, SC_TILT = 8, 6, 10, 18, 30  # mirrors POP_FRAMES/LABEL_FADE/LEFT_POP/RIGHT_POP/TILT_START in parts/layouts/scaleLayout.ts; change together
MP_COAST, MP_LAG, MP_POP, MP_PIN_FADE, MP_GAP, MP_FADE = 12, 4, 7, 6, 4, 7  # mirrors COAST_DRAW/ROUTE_LAG/PIN_POP/PIN_LABEL_FADE/LABEL_GAP/LABEL_FADE in parts/layouts/mapLayout.ts; change together
CIRCLE_DRAW, TICK_DRAW = 12, 8  # mirrors progress(f, 0, N) in CircleElement/TickElement in parts/elements.tsx; change together
HOLD = 10  # mirrors HOLD in tests/ink/ep02_polish_check.test.mjs; change together


def card_times(e, side):
    """One source for label readiness and the layout's real animation end."""
    at, kind = e['at'], e['t']
    if kind == 'split':
        right = at + e['step'] + SP_POP
        return (at if side == 'left' else at + e['step']) + SP_POP + SP_FADE, right + max(SP_FADE, SP_VS_DRAW if e.get('vs') else SP_FADE)
    if kind == 'transform':
        a = at + TF_POP + TF_FADE
        b = at + e['step'] * 2 + TF_ARROW + TF_POP + TF_FADE
        return a if side == 'a' else b, b
    if kind == 'scale':
        tilt = at + SC_TILT + e['dur']
        right = at + SC_RIGHT + SC_POP + SC_FADE
        label = tilt + SC_FADE if e.get('label') is not None else right
        ready = label if side == 'label' else at + (SC_LEFT if side == 'left' else SC_RIGHT) + SC_POP + SC_FADE
        return ready, max(tilt, label)
    # Both current map marks select 'to': readiness uses the destination pin.
    pin = at + MP_COAST + MP_LAG + e['dur']
    ready = pin + max(MP_POP, MP_PIN_FADE)
    end = max(pin + MP_POP + MP_GAP + MP_FADE, pin + MP_PIN_FADE) if e.get('label') else ready
    return ready, end

B6_POP = 16  # frames between b6 list items: rum, laughing, visitors land on their words
TOP_SLOT_Y = 240  # the top text slot the O/W/TG calls in P already use; moved or new elements use this name; change together
DEFAULT_WORD_SIZE = W('', LEAD)[0]['size']  # mirrors W default size in make_ep02_min1_shots.py; change together
HEADLINE_SIZE = 110  # mirrors existing CW and large W size in this shot plan; change together
SMALL_WORD_SIZE = 80  # mirrors existing small W size in this shot plan; change together
MEDIUM_WORD_SIZE = 90  # mirrors existing medium W size in this shot plan; change together
LOW_SIZE = max(DEFAULT_WORD_SIZE, HEADLINE_SIZE, SMALL_WORD_SIZE, MEDIUM_WORD_SIZE)  # largest words size placed on the low band; change together with those lines
TEXT_LOW_Y = m1.STAGE_H - m1.SAFE - round(m1.CAP_H * LOW_SIZE)  # low text band over deck/floor/water/street; derived from STAGE_H/SAFE/CAP_H in make_ep02_min1_shots.py; change together
HOOK_MIN_SIZE = 80  # smallest readable hook words size at 1080p; owner asked for readable; change together
# Cold open (Zen 2026-11-30 "you have less than a day to live ... is not impactful"): black stage + one heartbeat,
# each phrase slams in paper-white on the frame its word starts in the VO, LIVE shakes the shot, then a hard cut
# to the navy rowing in. Onsets measured from full-hybrid/vo/b1.wav at 30 fps; change together with that take.
HOOK_ONSETS = {'YOU HAVE': 10, 'LESS THAN': 25, 'A DAY': 37, 'TO': 47, 'LIVE': 57}
HOOK_SHAKE_WORD = 'LIVE'
SLAM_BIG = 300                  # the threat rows; the widest ('TO LIVE') is asserted to fit the safe width below
SLAM_SMALL = SLAM_BIG * 2 // 5  # the set-up row reads first but stays small so the threat dominates
SLAM_GAP_EM = 0.2               # resting gap between words and between rows, as a fraction of that row's size
HOOK_ROWS = [(('YOU HAVE', 'LESS THAN'), SLAM_SMALL), (('A DAY',), SLAM_BIG), (('TO', 'LIVE'), SLAM_BIG)]
HOOK_CUT = HOOK_ONSETS[HOOK_SHAKE_WORD] + m1.SHAKE_FRAMES  # cut once the LIVE shake has rung out (shake starts as it lands)


def hook_slams(t):
    """HOOK_ROWS stacked and centred on the stage; each word lands (SLAM_IN after `at`) on its VO onset."""
    sizes = [size for _, size in HOOK_ROWS]
    y = m1.STAGE_H / 2 - (sum(sizes) + SLAM_GAP_EM * sum(sizes[1:])) / 2
    out = []
    for i, (words, size) in enumerate(HOOK_ROWS):
        y += SLAM_GAP_EM * size if i else 0
        widths = [m1.GLYPH_BOX * size * len(w) for w in words]
        # a landing word starts at SLAM_FROM scale and spills (SLAM_FROM-1)/2 of its width past each side,
        # so each gap also holds the wider neighbour's spill or the two words collide mid-slam
        gaps = [SLAM_GAP_EM * size + (m1.SLAM_FROM - 1) / 2 * max(a, b) for a, b in zip(widths, widths[1:])]
        x = (m1.STAGE_W - sum(widths) - sum(gaps)) / 2
        assert x >= m1.SAFE, f'hook row {words} wider than the safe area'
        for w, wd, gap in zip(words, widths, gaps + [0]):
            out += SLAM(w, t + HOOK_ONSETS[w] - m1.SLAM_IN, round(x + wd / 2), round(y + size / 2), size, shake=w == HOOK_SHAKE_WORD)
            x += wd + gap
        y += size
    return out


def you_tag(shot):
    """'YOU' tag floating MARK_GAP above the card's cast sprite head (sprite box from content_box)."""
    sprite = next(e for e in shot['els'] if e['t'] == 'sprite')
    hh = m1._LH * m1.TAG_FONT / 2 + m1.TAG_PAD[1] + m1._LINE
    shot['els'] += TG('YOU', sprite['at'], sprite['x'], round(content_box(sprite)[1] - MARK_GAP - hh))
    return shot
STAMP_SETTLE_MAX = 1.04  # max StampElement scale after the slam: spring damping 10, 2.2 - 1.2*p, see InkProof useIn; change together
STAMP_LEVEL_ROT = 0  # level stamp (no tilt) so its rotated box is smallest and fits under the camera; owner asked for readable
SPRITE_LOW_Y = TEXT_LOW_Y  # side-third sprites stand over deck/floor below plate heads; change together with low text band

DAWN_LOW_Y = TEXT_LOW_Y - m1.SAFE  # reserve camera-edge clearance before stacking
DAWN_STACK_OFFSET = sum(b[3] - e['y'] for e, b in m1._el_boxes({'els': W('DAWN', LEAD) + TG('A SAIL. THEN ANOTHER.', LEAD, R, TEXT_LOW_Y)})) + m1._LINE  # disjoint words/tag half-heights plus one stroke gap; change together with m1._el_boxes
STACK_GAP_LINES = 3  # outlined words read as touching at a one-stroke gap (Zen 2026-11-25 overlap note); change together with the stacks below
B8_STAMP_ROT = -6  # b8 punchline stamp tilt; stack offset below measures the rotated stamp
def b8_stamp_y():
    # punchline stamp rests on the bottom safe line (its settled, rotated stamp_box), as fit_stamps would push it
    e = ST('TERRIBLE PLAN', LEAD, x=R, y=0, rot=B8_STAMP_ROT)[0]
    return m1.STAGE_H - m1.SAFE - stamp_box(e)[3]


def b8_word_y():
    # 'GREAT LINE.' sits one STACK_GAP above the stamp's box, measured not guessed
    stamp_top = stamp_box(ST('TERRIBLE PLAN', LEAD, x=R, y=b8_stamp_y(), rot=B8_STAMP_ROT)[0])[1]
    (_, (_, y0, _, _)), = m1._el_boxes({'els': W('GREAT LINE.', LEAD, x=R, y=0, size=MEDIUM_WORD_SIZE)})
    return stamp_top - STACK_GAP_LINES * m1._LINE + y0
# hook split onto two lines in the left third: one centred line crossed BB's hat during the push


FONT_FILE = 'C:/Windows/Fonts/Inkfree.ttf'  # the face behind FONT = 'Ink Free' in compositions/InkProof.tsx; change together
BOLD_ALLOWANCE = 1.05  # synthetic bold widens each glyph by its stroke; reserve 5% above measured advances
MARK_GAP = LABEL / 2  # half a caption row separates supporting facts from layout ink
TICK_W, TICK_H = 140, 100  # mirrors Tick dimensions in compositions/InkProof.tsx; change together
_fonts = {}


def text_width(text, size=LABEL):
    size = round(size)
    if size not in _fonts:
        _fonts[size] = ImageFont.truetype(FONT_FILE, size)
    return _fonts[size].getlength(str(text).upper()) * BOLD_ALLOWANCE


def fit_card_step(kind, at, side, mark, t, d, authored, vs=None):
    minimum = TF_CROSS if kind == 'transform' else 1
    for step in range(authored, minimum - 1, -1):
        ready, end = card_times({'t': kind, 'at': at, 'step': step, 'vs': vs}, side)
        draw = CIRCLE_DRAW if mark == 'circle' else TICK_DRAW
        if max(end, ready + draw) + HOLD <= t + d:
            return step
    raise SystemExit(f'f0 {t}: {kind} cannot fit at minimum step')


def POINT(layouts, side, t, d):
    """Ring an explicitly selected label, or tick a map pin; never supply narrative text."""
    e = layouts[0]
    k = e['t']
    mark = 'tick' if k == 'map' else 'circle'
    if k in ('split', 'transform'):
        e['step'] = fit_card_step(k, e['at'], side, mark, t, d, e['step'], e.get('vs'))
    ready, end = card_times(e, side)
    if max(end, ready + (TICK_DRAW if mark == 'tick' else CIRCLE_DRAW)) + HOLD > t + d:
        raise SystemExit(f'f0 {t}: {k} animation or mark exceeds cut')
    if k == 'map':
        pin = e[side]
        return layouts + [{'t': 'tick', 'x': pin['x'], 'y': pin['y'], 'at': card_times(e, side)[0]}]
    if k == 'scale':
        x, y, label = STAGE_W/2, SCALE_LABEL_Y-LABEL/2, e['label']
        return layouts + CI(card_times(e, side)[0], x, y, text_width(label)+MARK_GAP, LABEL+MARK_GAP)
    if k == 'split':  # ring the whole chosen side (drawing + label): the gap between them is too tight for a label-only ring
        x = STAGE_W/4 if side in ('left', 'a') else STAGE_W*3/4
        top, bottom = SPLIT_Y - SPLIT_SIZE/2 - MARK_GAP, SPLIT_LABEL_Y + MARK_GAP
        half = max(SPLIT_SIZE, text_width(e[side]['label']))/2 + MARK_GAP
        return layouts + CI(card_times(e, side)[0], x, (top + bottom)/2, 2*half*RING_K, (bottom - top)*RING_K)
    # transform: ring the drawing only; its long labels (COCOA + COTTON) would push a label ring off-stage or into the icon
    x = STAGE_W/4 if side in ('left', 'a') else STAGE_W*3/4
    # width = the icon box itself: the arrow stops a gap short of the box, so any wider ring touches its tip (11-25 f1700)
    return layouts + CI(card_times(e, side)[0], x, TRANSFORM_ICON_Y, TRANSFORM_ICON, TRANSFORM_ICON + 2*MARK_GAP)


def place_card_marks(shot, layout):
    """Start at authored position; clear the entire layout, then clamp to the stage."""
    lb = content_box(layout)
    for e in shot['els']:
        if e['t'] not in ('tag', 'stamp'):
            continue
        b = content_box(e)
        if b[0] < lb[2] and lb[0] < b[2] and b[1] < lb[3] and lb[1] < b[3]:
            e['y'] -= b[3]-lb[1]+MARK_GAP
        b = content_box(e)
        e['x'] += max(0, -b[0])-max(0, b[2]-STAGE_W)
        e['y'] += max(0, -b[1])-max(0, b[3]-STAGE_H)


def box(x, y, w, h):
    return (x-w/2, y-h/2, x+w/2, y+h/2)


def rotated_box(x, y, w, h, degrees):
    a = math.radians(degrees)
    return box(x, y, abs(w*math.cos(a))+abs(h*math.sin(a)),
               abs(w*math.sin(a))+abs(h*math.cos(a)))


def content_box(e):
    """Settled ink bounds, including captions measured in the real font."""
    k, x, y = e['t'], e.get('x', STAGE_W/2), e.get('y', STAGE_H/2)
    textw = text_width
    if k in ('split', 'transform', 'scale', 'map'):
        return (SHEET_INSET, SHEET_INSET, STAGE_W-SHEET_INSET, STAGE_H-SHEET_INSET)
    if k in ('hero', 'crossout', 'icon'):
        size = e['size']; reach = size * (BURST_OUTER if e.get('burst') else CROSS_OVER/2)
        half = max(reach, textw(e.get('label', e.get('name', '')))/2)
        return (x-half, y-reach, x+half, y+size/2+LABEL+CAP_DESCENT)
    if k == 'flow':
        return box(x, y, len(e['items'])*e['w']+(len(e['items'])-1)*e['gap'], e['w']*FLOW_HEIGHT)
    if k == 'bars':
        return (x-e['w']/2, y-e['h']-BAR_VALUE_GAP-LABEL, x+e['w']/2, y+SMALL+BAR_LABEL_GAP+SMALL*.25)
    if k == 'timeline':
        return (e['x1']-textw(e['left'])/2, y-TIMELINE_BRACKET-LABEL,
                e['x2']+textw(e['right'])/2, y+TIMELINE_LABEL+CAP_DESCENT)
    if k == 'bignum':
        value = str(e['value']) if e.get('group') is False else format(e['value'], ',')
        value = e.get('prefix', '')+value+e.get('suffix', '')
        font = min(BIG_FONT, BIG_FIT/(len(value)*CHAR_WIDTH))
        width = max(textw(value, font), textw(e['label']))
        return (x-width/2, y-font, x+width/2, y+font*BIG_UNDERLINE_Y+LABEL*BIG_LABEL_GAP+CAP_DESCENT)
    if k == 'checklist':
        return (x-e['w']/2, y-(len(e['rows'])-1)*ROW_PITCH/2-LABEL/2,
                x+e['w']/2, y+(len(e['rows'])-1)*ROW_PITCH/2+LABEL*.6)
    if k == 'quote':
        lines = []
        for word in e['text'].split():
            if lines and textw(lines[-1]+' '+word) <= e['w']: lines[-1] += ' '+word
            else: lines.append(word)
        top = y-len(lines)*LINE_HEIGHT/2
        return (x-e['w']/2-QUOTE_REACH, top, x+e['w']/2+QUOTE_REACH,
                max(top+QUOTE_HEIGHT, top+(len(lines)+bool(e.get('who')))*LINE_HEIGHT)+CAP_DESCENT)
    if k == 'doc':
        return rotated_box(x, y, e['w']+DOC_SHADOW*2, e['h']+DOC_SHADOW*2, e.get('rot', 0))
    if k == 'count':
        rows = 1 if e['n'] <= COUNT_ROW_MAX else 2
        cols = math.ceil(e['n']/rows); pitch = e['w']/cols; size = min(pitch*COUNT_FILL, COUNT_SIZE)
        half = max(((cols-1)*pitch+size)/2, textw(e.get('label', ''))/2)
        return (x-half, y-((rows-1)*(size+LABEL)+size)/2, x+half,
                y+((rows-1)*(size+LABEL)+size)/2+LABEL*1.25)
    if k == 'grid':
        pitch = e['w']/e['cols']; size = min(pitch*COUNT_FILL, GRID_MAX)
        half = max(((e['cols']-1)*pitch+size)/2+ODD_PAD, textw(e.get('label', ''))/2)
        return (x-half, y-((e['rows']-1)*pitch+size)/2-ODD_PAD, x+half,
                y+e['rows']/2*pitch+LAYOUT_LABEL_GAP+LABEL*1.25)
    if k == 'ring':
        r = e['r']; size = min(2*math.pi*r/e['n']*RING_FILL, RING_MAX)
        a = math.radians(e['odd']['angle']); ox=x+r*ODD_RADIUS*math.cos(a); oy=y+r*ODD_RADIUS*math.sin(a)
        return (min(x-r-size/2-ODD_PAD, ox-textw(e['odd'].get('label',''), SMALL)/2),
                y-r-size/2-ODD_PAD, max(x+r+size/2+ODD_PAD, ox+size/2+ODD_PAD,
                ox+textw(e['odd'].get('label',''), SMALL)/2),
                max(y+r+size/2+LAYOUT_LABEL_GAP+(LABEL*1.25 if e.get('label') else 0), oy+size/2+ODD_PAD+SMALL*1.25))
    if k in ('tag', 'stamp'):
        font = TAG_FONT if k == 'tag' else STAMP_FONT
        border = TAG_BORDER if k == 'tag' else STAMP_BORDER
        pad_y = TAG_PAD_Y if k == 'tag' else STAMP_PAD_Y
        return rotated_box(x, y, textw(e['text'], font)+2*(TAG_PAD_X+border),
                           font*HTML_LINE_HEIGHT+2*(pad_y+border), TAG_TILT if k == 'tag' else e['rot'])
    if k == 'words': return box(x, y, textw(e['text'], e['size']), e['size']*1.2)
    if k == 'underline': return box(x, y, e['w'], UNDERLINE_HEIGHT)
    if k == 'cross': return box(x,y,e['size']*1.08,e.get('h',e['size'])*1.08)
    if k == 'tick': return box(x,y,TICK_W,TICK_H)
    if k == 'circle': return box(x,y,e['w'],e['h'])
    if k == 'redact': return (x,y,x+e['w'],y+e['h'])
    if k == 'sprite':  # feet at (x, y), fit by height inside SPRITE_BOX_W (InkProof.tsx Sprite)
        pw, ph = Image.open(ASSETS / e['src']).size
        half = min(SPRITE_BOX_W, e['h']*pw/ph)/2
        return (x-half, y-e['h'], x+half, y)
    return None


def CARD_SHOT(t, *content, cast=None, name=None):
    """P authors layouts, facts and pointers; place marks and underline real captions."""
    shot = S(t, CARD, *content)
    layout = next(e for e in shot['els'] if e['t'] in
                  ('flow','bars','timeline','count','split','hero','crossout','checklist','quote','bignum','doc','map','grid','ring','scale','transform','sprite'))
    bounds = content_box(layout)
    if layout['t'] in ('hero', 'bignum', 'count') and layout.get('label'):
        shot['els'] += [{'t': 'underline', 'x': layout.get('x', STAGE_W/2), 'y': bounds[3],
                         'w': text_width(layout['label']), 'at': t+LEAD}]
    if name:
        shot['els'] += TG(name, t+LEAD, STAGE_W/2, STAGE_H/2)
    place_card_marks(shot, layout)
    if cast: shot['els'] += card_cast(shot, layout, cast, t+LEAD)
    return shot


CARD_CAST_X = (STAGE_W*.1, STAGE_W*.9)  # bottom corners, left first (the original spot); right faces inward (flip)
CARD_CAST_Y = STAGE_H-ICON_H/4  # feet a quarter icon below the stage edge, the original card cast line
CARD_CAST_CLEAR = LABEL/2  # breathing room between the figure and any ink: half a label line (Zen 11-30: hat touching 'SANK' still reads crowded)


def card_ink_boxes(shot, layout):
    """Boxes of real ink on a card: per-side icon + label for split/transform (their content_box is the whole sheet), else
    the layout box; plus every ring, tag, stamp and word already placed."""
    k = layout['t']
    if k in ('split', 'transform'):
        icon_y, size, label_y = ((SPLIT_Y, SPLIT_SIZE, SPLIT_LABEL_Y) if k == 'split'
                                 else (TRANSFORM_ICON_Y, TRANSFORM_ICON, TRANSFORM_LABEL_Y))
        sides = ('left', 'right') if k == 'split' else ('a', 'b')
        boxes = []
        for side, x in zip(sides, (STAGE_W/4, STAGE_W*3/4)):
            w = text_width(layout[side]['label'])
            boxes += [box(x, icon_y, size, size), (x-w/2, label_y-LABEL, x+w/2, label_y+CAP_DESCENT)]
    else:
        boxes = [content_box(layout)]
    boxes += [b for e in shot['els'] if e is not layout and e['t'] != 'sprite' and (b := content_box(e))]
    # scale/map report the whole sheet (no measured geometry): a placeholder, not ink, so it never blocks a corner
    sheet = (SHEET_INSET, SHEET_INSET, STAGE_W-SHEET_INSET, STAGE_H-SHEET_INSET)
    return [b for b in boxes if b != sheet]


def sprite_touches(e, boxes):
    """True when an opaque pixel of the drawn sprite lands in any box; the PNG's transparent margin never counts."""
    x0, _, x1, y1 = content_box(e)
    im = Image.open(ASSETS / e['src'])
    pw, ph = im.size
    alpha = im.convert('RGBA').getchannel('A')
    if e.get('flip'): alpha = alpha.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    scale = pw / (x1-x0)  # contain fit: one scale on both axes, feet on y1
    y0 = y1 - ph/scale
    for bx0, by0, bx1, by1 in boxes:
        cx0, cy0, cx1, cy1 = max(bx0, x0), max(by0, y0), min(bx1, x1), min(by1, y1)
        if cx0 >= cx1 or cy0 >= cy1: continue
        crop = alpha.crop((math.floor((cx0-x0)*scale), math.floor((cy0-y0)*scale),
                           math.ceil((cx1-x0)*scale), math.ceil((cy1-y0)*scale)))
        if crop.getbbox(): return True
    return False


def card_cast(shot, layout, cast, at):
    """Cast on the first bottom corner whose drawn figure clears all ink (Zen 11-30: chibi sat on 'LEGEND: SWIMS');
    none if both hit."""
    ink = card_ink_boxes(shot, layout)
    for x in CARD_CAST_X:
        sprite = CS(cast, at, x=x, y=CARD_CAST_Y, flip=x > STAGE_W/2)
        if not sprite_touches(sprite[0], [(x0-CARD_CAST_CLEAR, y0-CARD_CAST_CLEAR, x1+CARD_CAST_CLEAR, y1+CARD_CAST_CLEAR)
                                          for x0, y0, x1, y1 in ink]):
            return sprite
    return []


def add_card_sheets(shots):
    """Union the final layout and marks; cast standing beside it does not enlarge paper."""
    for shot in shots:
        if not shot['bg'].get('card'): continue
        if any(e['t'] in ('split','transform','scale','map') for e in shot['els']):
            shot['bg']['sheet'] = [SHEET_INSET, SHEET_INSET, STAGE_W-2*SHEET_INSET, STAGE_H-2*SHEET_INSET]
            continue
        boxes = [content_box(e) for e in shot['els'] if e['t'] != 'sprite']
        boxes = [b for b in boxes if b]
        left=max(0,min(b[0] for b in boxes)-SHEET_PAD); top=max(0,min(b[1] for b in boxes)-SHEET_PAD)
        right=min(STAGE_W,max(b[2] for b in boxes)+SHEET_PAD); bottom=min(STAGE_H,max(b[3] for b in boxes)+SHEET_PAD)
        shot['bg']['sheet'] = [round(left,3),round(top,3),round(right-left,3),round(bottom-top,3)]


def el_times(e):
    """Every frame an element changes, incl. the last item of each layout (must sit inside its shot)."""
    times = m1.el_times(e)
    k = e['t']
    if k == 'doc':
        times.append(e['at'] + 20 + (len(e['lines']) - 1) * e['step'])
    elif k == 'grid':
        times.append(e['at'] + (e['cols'] * e['rows'] - 1) * e['step'])
    elif k == 'ring':
        times.append(e['at'] + 10 + e['n'] * e['step'])
    elif k == 'scale':
        times.append(e['at'] + 30 + e['dur'])
    elif k == 'map':
        times.append(e['at'] + e['dur'])
    elif k in ('flow', 'bars'):
        times.append(e['at'] + (len(e['items']) - 1) * e['step'])
    elif k == 'checklist':
        times.append(e['at'] + (len(e['rows']) - 1) * e['step'])
    return times


S01, S02, S03, S04, S05 = m1.S01, m1.S02, m1.S03, m1.S04, m1.S05
S06, S07, S08, S09, S10 = m1.S06, m1.S07, m1.S08, m1.S09, m1.S10
MAP, BB = m1.MAP, m1.BB
# real archive images (ink/photos/SOURCES.md); one use each per minute, Zen 2026-11-25 "too many reuse images"
FERRIS_CAPTURE, TEACH_LOC, OCRACOKE_1795 = 'ferris_capture_1920.jpg', 'teach_loc_1725.jpg', 'ocracoke_map_1795.png'
BB_PIRATE, BB_PRINT = 'bb_pirate_c1724.jpg', 'bb_print_1734.jpg'
SPOTSWOOD, QAR_MODEL = 'spotswood_1736.jpg', 'qar_model_ncmh.jpg'   # qar_model CC BY-SA 4.0: credit in description
CHARLESTON_1739 = 'charleston_1739.jpg'   # Roberts/Toms 1739 plan, NYPL, public domain
# Photo crops, measured on the source files 2026-11-28 (cover-fit into 1920x1080, so pos % slides the visible window):
#   bb_pirate 1920x3184: visible height 1080/3184 = 34%; hat top ~y 19%, chest ~y 49% -> pos y = 15% * 3184 / (3184-1080) ~ 23%.
#   spotswood 1920x2343: face ~y 28% -> pos 20% puts the face in the upper third, red coat below for the low text.
#   teach_loc 1162x1536: woodcut spans x 32-93%, y 24-80%, page text outside; push 1.64 = 1 / 0.61 woodcut width so the
#     zoom fills the frame with the woodcut only; origin at the woodcut centre-top keeps the face (x 63%, y 34%) in view.
#   charleston_1739 1412x977: cover-fit leaves 1412*9/16 = 794 of 977 px visible; the wharves and bridges run along y ~85-95%,
#     the title cartouche along y 0-10%, so pos y 85% shows the waterfront the blockade shut and drops the title text.
#   pyle_pub 1920x2938 (Pyle 1894, Teach's men in a tavern): visible height 1080/2938 = 37%; faces y 17-35% -> pos 18% shows
#     y 11-48%. Wall graffiti (a name) sits x 57-90%, y 14-26%: the min4 tag goes in the right top slot over it.
#   pyle_dividing 1920x1297 (Pyle 1905, dividing the loot): visible 83%; figures y 10-60% -> pos 20% shows y 3-87%.
PYLE_PUB, PYLE_DIVIDING = 'pyle_pub_1920.jpg', 'pyle_dividing_1920.jpg'   # Howard Pyle, public domain
PYLE_BN = 'pyle_barbe_noire.jpg'   # Pyle 1894 last fight, 1920x3007: visible 1080/3007 = 36%; BB head/sword y 20-35% -> pos y 0.18*3007/(3007-1080) ~ 28%
BB_PIRATE_POS, SPOTSWOOD_POS, CHARLESTON_POS = '50% 23%', '50% 20%', '50% 85%'
PYLE_PUB_POS, PYLE_DIVIDING_POS = '50% 18%', '50% 20%'
TEACH_LOC_CROP = {**PH(TEACH_LOC, pos='62% 30%', push=(1.64, 1.72)), 'origin': '62% 39%'}
# Measured 2026-11-29 (same cover-fit method):
#   ocracoke_coast_survey 1536x1402: visible 1536*9/16/1402 = 62%; cartouche top right y 0-25%, text block x 0-20% y 63-85%;
#     pos 78% shows y 30-92%, push 1.3 ~ 1 / 0.77 trims the left text block (origin 55% 50%).
#   vandevelde_cannon_shot 1920x2282: visible 47%; hull and smoke y 40-87% -> pos 76%.
#   schoonover_smoke_flame 1920x2342: visible 46%; figure y 3-49% -> pos 6%.
#   ceramic_grenades_ingolstadt 1920x1592: visible 68%; grenades centred -> pos 50%.
OCRACOKE_COAST, VANDEVELDE = 'ocracoke_coast_survey.jpg', 'vandevelde_cannon_shot.jpg'
SCHOONOVER, GRENADES = 'schoonover_smoke_flame.jpg', 'ceramic_grenades_ingolstadt.jpg'
OCRACOKE_COAST_CROP = {**PH(OCRACOKE_COAST, pos='55% 78%', push=(1.3, 1.38)), 'origin': '55% 50%'}
VANDEVELDE_POS, SCHOONOVER_POS, GRENADES_POS = '50% 76%', '50% 6%', '50% 50%'
#   ferris_battle 1500x1053: cover-fit height 1348, visible 80%; fight y 10-90% -> pos 0.10*1348/268 ~ 50%.
#   bb_maynard_fight 998x1235: cover-fit height 2376, visible 45%; faces y 25-35%, blades y 15-60% -> pos 0.15*2376/1296 ~ 27%.
#   bb_mainard_engraving 504x556: cover-fit height 2119, visible 51%; figures y 28-79% -> pos 0.28*2119/1039 ~ 57%.
FERRIS_BATTLE, BB_MAYNARD_FIGHT, BB_MAINARD = 'ferris_battle.jpg', 'bb_maynard_fight.jpg', 'bb_mainard_engraving.jpg'
FERRIS_BATTLE_POS, BB_MAYNARD_FIGHT_POS, BB_MAINARD_POS = '50% 50%', '50% 27%', '50% 57%'
# Measured 2026-11-30 (min8-9 photo pass, same cover-fit method; origin o for a push z centred on target t: o = (t - 1/2z) / (1 - 1/z)):
#   public_gaol 1500x940 (BPL postcard, CC BY 2.0): cover-fit height 1203, visible 90%; printed caption + handwritten number
#     y 0-10%, white border y 98-100% -> pos 100% shows y 10-100%; push from 1.06 trims 2.8% per edge = border + caption gone.
#   williamsburg_1740 4800x3855 (Bodleian plate, 3 rows): middle row (Capitol #4, church #5) y 35-61%; cover-fit visible 70%;
#     pos y = (0.48*3855 - 0.70*3855/2) / (3855*0.30) ~ 43% centres y 48% at frame y 50%; push 2.4 shows 42% width,
#     target x 29% (Capitol + church, paper margin x < 7% excluded) -> origin x (0.29 - 0.208) / 0.583 ~ 14%. Saved at
#     1920*2.5 wide so the push stays at native resolution.
#   pieces_of_eight 1920x1280 (replica cobs in a hand, USFWS, PD): visible 84%; coins y 20-82% -> pos 40% shows y 6-90%.
PUBLIC_GAOL = 'public_gaol.jpg'   # public_gaol CC BY 2.0 (Boston Public Library): credit in description
WILLIAMSBURG_1740, PIECES_OF_EIGHT = 'williamsburg_1740.jpg', 'pieces_of_eight.jpg'
PIECES_OF_EIGHT_POS = '50% 40%'
PUBLIC_GAOL_CROP = PH(PUBLIC_GAOL, pos='50% 100%', push=(1.06, 1.14))
WILLIAMSBURG_CROP = {**PH(WILLIAMSBURG_1740, pos='50% 43%', push=(2.4, 2.5)), 'origin': '14% 50%'}

# ---------- shot plan: beat id -> one builder per timeline shot ----------
P = {
    # b1 "You have less than a day to live."
    # Zen 11-30 v3 "is not impactful": black + heartbeat, the line slams in word by word, LIVE shakes, then a hard
    # cut (no tag) to the navy rowing in. The second slot's builder starts at HOOK_CUT, not its timeline start.
    'b1': [lambda t, d: S(t, DARK(beat=True), hook_slams(t)),
           lambda t, d: S(HOOK_CUT, SC(M5C, ZOOM_MID, origin=ORIGIN_CENTRE), cam=PUSH(1100, 540, 1.2))],
    # b2 one of about twenty men ... dead or hanged
    # first shot starts MIN_SHOT after the hook cut so the navy shot keeps a legal length
    'b2': [lambda t, d: (lambda s: S(s, SC(S02), TG("BLACKBEARD'S SHIP", s + 19, 960, 330), cam=PUSH(960, 470, 1.3)))(max(t, HOOK_CUT + MIN_SHOT)),
           # Zen 11-30 v3: the party plate under 'ABOUT 20 MEN' showed nothing the line says; the explain card is back
           lambda t, d: you_tag(CARD_SHOT(t, BN(20, 'MEN ON THE SHIP', t + 3, 30), cast='crew_turn_front')),
           lambda t, d: S(t, PH(FERRIS_CAPTURE, pos='50% 40%', push=(1.0, 1.1))),  # real painting: how it ends
           lambda t, d: CARD_SHOT(t, GRID(t, d, 'grave', 4, 2, 6, 'chain', 'DEAD OR HANGED'), TG('BY NEXT SUMMER', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_scared')],  # Zen 11-25: dead/hanged shown, not a '20' card
    # b3 only two kinds walk away; stay to the end
    'b3': [lambda t, d: S(t, SC(S04, (1.0, 1.1)), O('ONLY 2 KINDS', t + 15, x=R, y=260)),
           lambda t, d: CARD_SHOT(t, POINT(SPL(('key', 'KIND ONE'), ('chain', 'KIND TWO'), t + 3, 14, vs='?'), 'right', t, d), cast='crew_point'),
           lambda t, d: S(t, SC(S05, (1.08, 1.0)), W('STAY TO THE END', t + LEAD, x=L, y=TOP_SLOT_Y), cam=PULL(960, 520))],
    # Zen 11-28 "is the pacing too slow?": cuts were ~2.3 s already; five plates sat on a near-still 1.00-1.06 zoom.
    # Each now gets a real move toward its text side, different from its neighbours.
    # b4 strangest part: tonight he isn't worried
    'b4': [lambda t, d: S(t, SC(S11, (1.0, 1.06)), CW('STRANGEST PART?', t + 11, x=R, y=TEXT_LOW_Y), cam=PUSH(1250, 600, 1.15)),
           lambda t, d: S(t, SC(S10, (1.0, 1.06)), O('NOT WORRIED', t + 13, x=R, y=240), cam=PAN(1350, 900, CAM_GENTLE))],
    # b5 21 November 1718, small sloop, quiet inlet
    # Zen 11-25 card spam: date + sloop cards became scenes with tags; the charts keep place chips
    'b5': [lambda t, d: S(t, SC(M1D, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('21 NOV 1718', t + 10, STAGE_W/2, TEXT_LOW_Y), cam=PAN(600, 1300, CAM_GENTLE)),
           lambda t, d: S(t, PH(MAP, pos='50% 50%', push=(1.0, 1.12)),
                          chip='OCRACOKE INLET, NORTH CAROLINA', chipAt=t + 5, chipPos='tl'),
           # sloop card cut (Zen 11-25); v7 graded plate m0b shows the one small sloop alone at anchor
           lambda t, d: S(t, SC(M0B, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('ONE SMALL SLOOP', t + 10, STAGE_W/2, TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE)),
           # 1795 inlet chart naming 'Teaches Hole' = the exact anchorage (was a road-sign photo; Zen 11-25 "it don't belong to context here at all")
           lambda t, d: S(t, PH(OCRACOKE_1795, pos='70% 45%', push=(1.0, 1.08)),
                          chip="TEACH'S HOLE: ONE SMALL SLOOP AT ANCHOR", chipAt=t + 5, chipPos='tl')],
    # b6 rum, guests from Bath, one matters later
    'b6': [lambda t, d: CARD_SHOT(t, CNT('bottle', 3, t + LEAD, 3, 'RUM', STAGE_W/6, 500, STAGE_W/4),
                         CS('bb_exp_laugh', t + LEAD + B6_POP, x=STAGE_W/2, y=650), TG('LAUGHING', t + LEAD + B6_POP, STAGE_W/2, 740),
                         CS('bath_gent_walk', t + LEAD + 2*B6_POP, x=STAGE_W*5/6, y=650), TG('VISITORS', t + LEAD + 2*B6_POP, STAGE_W*5/6, 740),
                         TG('PARTY AT ANCHOR', t + LEAD, STAGE_W/2, TOP_SLOT_Y)),  # Zen 11-25: a list pops one by one, FLOW only for sequences
           lambda t, d: S(t, SC(S07, (1.0, 1.06)), TG('GUESTS FROM BATH', t + 22, STAGE_W/2, TEXT_LOW_Y), cam=PUSH(960, 620, 1.2)),
           # Zen 11-28 'some scene doesn't match': the words here are 'people from the little town of Bath nearby', so Bath
           # itself replaces the BB portrait; slow pan right along the town toward the sloop stern (photo count 5 -> 4, still in range)
           lambda t, d: S(t, SC(M0D, ZOOM_WIDE, origin=ORIGIN_CENTRE), cam=PAN(700, 1250, CAM_GENTLE)),
           lambda t, d: CARD_SHOT(t, DOC(t, d, 'GUESTS FROM BATH', ['A MERCHANT', 'A FARMER', 'A GENTLEMAN'], mark=(2, 'circle')),
                         TG('ONE MATTERS LATER', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bath_gent_sly')],
    # b7 does your wife know where you buried your money? me and the devil
    # Zen 11-25 card spam: the guest's question is voice, so it floats over the whisper scene instead of a quote card; one line (camera push + per-line clamps break a two-line stack), the VO says it in full
    'b7': [lambda t, d: S(t, SC(S08), W('DOES YOUR WIFE KNOW?', t + 4, x=L, y=TOP_SLOT_Y, size=MEDIUM_WORD_SIZE), cam=PUSH(1000, 500, 1.18)),
           # v7 graded plate m0c: the rumour pictured (buried chest); top-left kept empty, camera pans toward the boot prints
           lambda t, d: S(t, SC(M0C, ZOOM_WIDE, origin=ORIGIN_CENTRE), cam=PAN(1300, 600, CAM_GENTLE)),
           lambda t, d: S(t, SC(S06, (1.0, 1.06)), CW('HE LAUGHED', t + 14, color='orange', x=L, y=TOP_SLOT_Y), cam=PUSH(700, 500, 1.18)),
           lambda t, d: CARD_SHOT(t, CHK(t, d, [('ME', 'tick'), ('THE DEVIL', 'tick'), ('HIS WIFE', 'cross')]), TG('WHO KNOWS WHERE IT IS?', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_exp_wink_laugh')],
    # b8 joke: great line, terrible retirement plan
    'b8': [lambda t, d: S(t, PH(BB, pos='50% 20%'), W('GREAT LINE.', t + 8, x=R, y=b8_word_y(), size=MEDIUM_WORD_SIZE),
                          ST('TERRIBLE PLAN', t + 48, x=R, y=b8_stamp_y(), rot=B8_STAMP_ROT))],
    # b9 no treasure: cocoa and cotton
    'b9': [lambda t, d: CARD_SHOT(t, POINT(TF(('coin', 'TREASURE'), ('barrel', 'COCOA + COTTON'), t + 3, 22), 'b', t, d), cast='bb_lean_rail'),
           lambda t, d: S(t, SC(S09, (1.08, 1.0)), TG('COCOA', t + 10, 440, 560), TG('COTTON', t + 24, 840, 800),
                          cam=PULL(960, 600))],
    # b10 joke: most feared pirate = chocolate delivery
    'b10': [lambda t, d: S(t, SC(M1A, ZOOM_WIDE, origin=ORIGIN_CENTRE), ST('MOST FEARED', t + 11, x=L, y=TOP_SLOT_Y, rot=STAMP_LEVEL_ROT), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, HERO('barrel', 'CHOCOLATE RUN', t + 3), TG('MOST FEARED PIRATE', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_shrug')],
    # b11 royal pardon five months ago
    'b11': [lambda t, d: S(t, SC(M1B, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('ROYAL PARDON', t + 14, x=L, y=TOP_SLOT_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, DOC(t, d, 'ROYAL PARDON', ['STOP PIRATING', 'THE CRIME IS WIPED', 'BY ORDER OF THE KING'],
                                        kind='certificate', mark=(1, 'underline')), TG('FIVE MONTHS AGO', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_exp_thinking')],
    # b12 didn't stop: caught speeding, 200 on the drive home
    'b12': [lambda t, d: S(t, SC(M1E, ZOOM_WIDE, origin=ORIGIN_CENTRE), W("HE DIDN'T STOP", t + 12, x=STAGE_W/2, y=TEXT_LOW_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('pen', '"NEVER AGAIN"'), ('clock', 'DOING 200'), t + LEAD, 24), 'b', t, d), cast='bb_hands_hips')],
    # b13 governor is his neighbour: landlord = getaway driver; who comes here?
    'b13': [lambda t, d: S(t, SC(M1F, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('NORTH CAROLINA', t + 10, STAGE_W/2, TEXT_LOW_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(SPL(('crown', 'GOVERNOR'), ('key', 'GETAWAY DRIVER'), t + LEAD, 16, vs='='), 'right', t, d), cast=None),
            lambda t, d: S(t, SC(M1G, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('WHO COMES HERE?', t + 12, x=STAGE_W/2, y=TOP_SLOT_Y), cam=PULL(960, 540, CAM_GENTLE))],
    # b14 One Piece villain named after him; the real one (period print, BB portrait #1 of the minute)
    'b14': [lambda t, d: CARD_SHOT(t, HERO('flag', 'NAMED AFTER HIM', t + 3), TG('ONE PIECE VILLAIN', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_exp_grin'),
            lambda t, d: S(t, PH(BB_PIRATE, pos=BB_PIRATE_POS), W('THE REAL ONE', t + 10, x=R, y=TOP_SLOT_Y, size=MEDIUM_WORD_SIZE))],
    # b15 one state over, Virginia's governor wants him dead (real portrait of Spotswood)
    'b15': [lambda t, d: S(t, PH(SPOTSWOOD, pos=SPOTSWOOD_POS, push=(1.0, 1.1)), O('WANTS HIM DEAD', t + 12, x=STAGE_W/2, y=TEXT_LOW_Y),
                           chip="VIRGINIA'S GOVERNOR", chipAt=t + 5, chipPos='tl')],
    # b16 navy too big for shallows: 2 small boats, own budget, sent to kill
    'b16': [lambda t, d: S(t, SC(M1H, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('WARSHIPS TOO BIG', t + 10, R, 240), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, CNT('sloop', 2, t + LEAD, 12, '2 SMALL BOATS', 1100, 520, 700),
                           [{'t': 'icon', 'name': 'chest', 'x': 470, 'y': 520, 'size': 220, 'at': t + LEAD}],
                           TG('HIS OWN BUDGET', t + LEAD, 960, 780), cast=None),
            lambda t, d: S(t, SC(M1C, ZOOM_MID, origin=ORIGIN_LEFT), O('SENT TO KILL HIM', t + 12, x=R, y=240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b17 most feared pirate alive, tiny boat, twenty men
    'b17': [lambda t, d: CARD_SHOT(t, BN(20, 'MEN ON A TINY BOAT', t + 3, 30), TG('BLACKBEARD', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_exp_grin'),
            lambda t, d: S(t, TEACH_LOC_CROP, W('MOST FEARED ALIVE?', t + 12, x=STAGE_W/2, y=TEXT_LOW_Y))],
    # b18 rewind a year: Queen Anne's Revenge (museum model photo), 40 cannons, ~300 men on the deck plate
    'b18': [lambda t, d: CARD_SHOT(t, TL(t, d, '1717', '1718', 'REWIND ONE YEAR'), TG('BIG FRENCH SHIP', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_stand'),
            lambda t, d: S(t, PH(QAR_MODEL, pos='50% 50%'), chip="QUEEN ANNE'S REVENGE", chipAt=t + 5, chipPos='tl'),
            lambda t, d: S(t, SC(M1D, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('40 CANNONS · ~300 MEN', t + 10, R, 240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b19 Charleston blockade, a week nothing moves
    'b19': [lambda t, d: S(t, SC(M2A, ZOOM_WIDE, origin=ORIGIN_CENTRE), chip='CHARLESTON, SOUTH CAROLINA',
                           chipAt=t + 6, chipPos='tl', cam=PUSH(960, 540, CAM_GENTLE)),
            # min3 pass (Zen 11-29 fewer cards, ~4-5 real photos): the grid card becomes the real 1739 plan of the harbour he shut
            lambda t, d: S(t, PH(CHARLESTON_1739, pos=CHARLESTON_POS, push=(1.0, 1.08)), O('A WEEK. NOTHING MOVES', t + 12, x=STAGE_W/2, y=TOP_SLOT_Y))],
    # b20 hostages; ransom = chest of medicine
    'b20': [lambda t, d: S(t, SC(M2B, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('HOSTAGES', t + 12, x=L, y=TOP_SLOT_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('coin', 'RANSOM'), ('chest', 'FIRST-AID KIT'), t + LEAD, 30), 'b', t, d), cast='bb_lean_rail')],
    # b21 June, flagship on a sandbank
    'b21': [lambda t, d: S(t, SC(M2C, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('JUNE: SANDBANK', t + 14, x=R, y=240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b22 did it on purpose; fewer shares; layoff
    'b22': [lambda t, d: CARD_SHOT(t, QT('He did it on purpose.', 'ONE OF HIS OWN MEN', t + LEAD), TG('OLDEST LAYOFF TRICK', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_turn_34'),
            lambda t, d: S(t, SC(M2E, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('FEWER MEN, FEWER SHARES', t + 10, size=80, x=STAGE_W/2, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            # min3 pass: the FLOW card becomes a transform (lint wants 2-4 split/transform per minute; b23's split card was cut)
            lambda t, d: CARD_SHOT(t, POINT(TF(('sloop', 'BIG CREW: SMALL CUT'), ('coin', 'SMALL CREW: BIG CUT'), t + LEAD, 30), 'b', t, d), cast=None)],  # min3 v1 still: corner sprite sat on the long left label
    # b23 sails off with the loot, leaves the rest
    # min3 pass: he sails off (m2f) then the stranded men (m2g) replace the M2C repeat and the split card
    'b23': [lambda t, d: S(t, SC(M2F, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('HE SAILS OFF', t + 10, x=R, y=240), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: S(t, SC(M2G, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('THE REST: LEFT BEHIND', t + 10, STAGE_W/2, TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE))],
    # b24 wreck found 1996; 300 gone; one of twenty
    'b24': [lambda t, d: S(t, SC(M2H, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('THE WRECK', t + 10, R, 240), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, TL(t, d, '1718', '1996', 'WRECK FOUND'), TG('THREE HUNDRED GONE', t + LEAD, STAGE_W/2, STAGE_H/2), cast=None),  # min3 v1 still: corner sprite hid the '1718' end label
            lambda t, d: S(t, SC(M2D, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('ONE OF TWENTY', t + 10, x=L, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b25 count the men: nineteen, maybe twenty-five
    'b25': [lambda t, d: CARD_SHOT(t, BN(19, 'MEN AROUND YOU', t + LEAD, 24), TG('MAYBE TWENTY-FIVE', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_neutral')],
    # b26 about six Black sailors; free or enslaved; hangman won't care
    'b26': [lambda t, d: S(t, SC(M2I, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('LOOK CLOSER', t + 10, x=L, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, FLOW(t, d, ['6 BLACK SAILORS', 'FREE OR ENSLAVED']), TG("HANGMAN WON'T CARE", t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_thinking'),
            lambda t, d: S(t, SC(M2D, ZOOM_CLOSE, origin=ORIGIN_RIGHT), TG('FREE OR ENSLAVED', t + 10, R, TEXT_LOW_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(SPL(('pen', 'FREE SAILOR'), ('handcuffs', 'ENSLAVED'), t + LEAD, 16, vs='='), 'right', t, d), cast='crew_point')],
    # b27 Israel Hands + two dozen men in town, miles away
    'b27': [lambda t, d: S(t, PH(PYLE_PUB, pos=PYLE_PUB_POS, push=(1.0, 1.08)), O('WHERE IS EVERYONE?', t + 12, x=R, y=TOP_SLOT_Y)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('sloop', 'ON DECK: 20'), ('barrel', 'IN TOWN: ~24'), t + LEAD, 26), 'b', t, d), cast='crew_stand')],
    # b28 shares not wages: 1 for you, 2 for the captain; fairer than offices
    'b28': [lambda t, d: S(t, SC(M3B, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('NO WAGES', t + 10, x=R, y=TEXT_LOW_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, BARS(t, d, [('YOU', 1, '1 SHARE'), ('CAPTAIN', 2, '2 SHARES')]), TG('SHARE OF THE LOOT', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_worried'),
            lambda t, d: S(t, PH(PYLE_DIVIDING, pos=PYLE_DIVIDING_POS, push=(1.08, 1.0)), O('FAIRER THAN OFFICES', t + 10, x=L, y=TEXT_LOW_Y))],
    # b29 quartermaster voted in: HR with a sword
    'b29': [lambda t, d: CARD_SHOT(t, HERO('badge', 'QUARTERMASTER', t + 3), TG('SPLIT IT FAIRLY', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_shrug'),
            lambda t, d: S(t, SC(M3E, ZOOM_CLOSE, origin=ORIGIN_LEFT), TG('VOTED IN BY THE CREW', t + 10, L, TEXT_LOW_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b30 rules: lights out at 8, no gambling, gun clean, no smoking near powder. The powder line is underlined, not
    # circled: a left-aligned 24-char line leaves the ring only DOC_PAD of room, so a circle grows tall and cuts the text.
    'b30': [lambda t, d: CARD_SHOT(t, CHK(t, d, [('LIGHTS OUT AT 8', 'tick'), ('NO GAMBLING', 'tick')]), TG('KEEP YOUR GUN CLEAN', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_turn_34'),
            lambda t, d: S(t, SC(M3F, ZOOM_REVERSE, origin=ORIGIN_LEFT), W('PIRATE RULES', t + 10, x=R, y=240), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, DOC(t, d, 'PIRATE ARTICLES', ['KEEP YOUR GUN CLEAN', 'NO SMOKING BY THE POWDER'],
                                        kind='certificate', mark=(1, 'underline')), TG('LIGHTS OUT AT EIGHT', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_scared')],
    # b31 nobody keeps watch
    'b31': [lambda t, d: S(t, SC(M3C, ZOOM_MID, origin=ORIGIN_LEFT), O('NOBODY ON WATCH', t + 12, x=L, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, XO('clock', 'THE NIGHT WATCH', t + 3, t + 34), TG('SOMEONE ELSE IS CHECKING', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_neutral')],
    # b32 dawn, mist, a sail, then a second
    'b32': [lambda t, d: S(t, SC(M3D, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('DAWN', t + 10, x=R, y=DAWN_LOW_Y - DAWN_STACK_OFFSET), TG('A SAIL. THEN ANOTHER.', t + 70, R, DAWN_LOW_Y),
                           cam=PUSH(960, 540, CAM_GENTLE))],
    # b33 two boats, about 60 sailors, local guides
    'b33': [lambda t, d: CARD_SHOT(t, CNT('sloop', 2, t + LEAD, 12, '2 BOATS / ABOUT 60 SAILORS', 960, 520, 900), TG('BORROWED FROM NAVY WARSHIPS', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_thinking'),
            lambda t, d: S(t, SC(M3G, ZOOM_MID, origin=ORIGIN_LEFT), TG('LOCAL GUIDES ON BOARD', t + 10, R, 240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b34 stopped last night, sandbanks
    # 11-29: the card was the Moseley map again (already in min1; the archive-reuse lint wants each photo once);
    # card first so b33's plate and b35's ROYAL NAVY card are never two cards in a row
    'b34': [lambda t, d: CARD_SHOT(t, POINT(TF(('sloop', 'SANDBANKS: UNKNOWN'), ('anchor', 'WAIT FOR LIGHT'), t + LEAD, 26), 'b', t, d), cast='crew_exp_worried'),
            lambda t, d: S(t, SC(M4D, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('STOPPED LAST NIGHT', t + 12, x=R, y=TEXT_LOW_Y, size=HEADLINE_SIZE), cam=PAN(600, 1300, CAM_GENTLE))],
    # b35 Lt Robert Maynard; no legal right
    'b35': [lambda t, d: CARD_SHOT(t, HERO('anchor', 'ROYAL NAVY', t + LEAD), TG('LT. ROBERT MAYNARD', t + LEAD, STAGE_W/2, STAGE_H/2), cast=None),
            lambda t, d: S(t, SC(M4E, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('NO LEGAL RIGHT', t + 10, x=L, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, XO('pen', 'PERMISSION', t + 3, t + 30), TG('VIRGINIA HAS NO POWER', t + LEAD, STAGE_W/2, STAGE_H/2), cast=None)],
    # b36 twenty of you, sixty of them
    'b36': [lambda t, d: S(t, SC(M4A, ZOOM_MID, origin=ORIGIN_LEFT), W('20 OF YOU', t + 8, x=L, y=240), O('60 OF THEM', t + 50, x=R, y=TEXT_LOW_Y),
                           cam=PUSH(960, 540, CAM_GENTLE))],
    # b37 Edward Teach, two years a pirate
    'b37': [lambda t, d: CARD_SHOT(t, BN(2, 'YEARS AS A PIRATE', t + 3, 24), TG('PROBABLY EDWARD TEACH', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_hands_hips'),
            # b8 owns the 1724 engraving (a second use broke no-reuse, Zen 11-30); every minute-4 plate is taken,
            # so the calm captain from minute 1 comes back as a declared callback
            lambda t, d: S(t, SC(S06, ZOOM_MID, origin=ORIGIN_LEFT), W('ONLY 2 YEARS', t + 10, x=R, y=TOP_SLOT_Y, size=HEADLINE_SIZE), cam=PUSH(560, 540, CAM_GENTLE))],
    # b38 claims 40 men, has 20: buying followers
    'b38': [lambda t, d: CARD_SHOT(t, POINT(SPL(('newspaper', 'CLAIMS 40'), ('chair', 'REALLY 20'), t + LEAD, 16), 'right', t, d), cast='bb_exp_grin'),
            lambda t, d: S(t, SC(M4F, ZOOM_MID, origin=ORIGIN_LEFT), TG('BUYING FOLLOWERS', t + 10, R, TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, BN(40, 'MEN, HE SAYS', t + 3, 24), TG('FAKE FOLLOWERS', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_exp_smirk')],
    # b39 the look
    'b39': [lambda t, d: S(t, SC(M4B, ZOOM_MID, origin=ORIGIN_LEFT), O('THE LOOK', t + 14, x=R, y=240), cam=PUSH(560, 540, CAM_GENTLE))],
    # b40 slow fuses under his hat, three pairs of pistols
    'b40': [lambda t, d: CARD_SHOT(t, HERO('cannon', 'FUSES UNDER HIS HAT', t + 3, x=1120),
                           TG('SLOW-BURNING', t + LEAD, 1120, 820), cast='bb_stand'),
            lambda t, d: S(t, PH(BB_PRINT, pos='45% 42%', push=(1.0, 1.08)), W('SMOKE AROUND HIS FACE', t + 10, x=R, y=TEXT_LOW_Y, size=MEDIUM_WORD_SIZE)),
            lambda t, d: S(t, SC(M4G, ZOOM_MID, origin=ORIGIN_CENTRE), W('3 PAIRS OF PISTOLS', t + 12, x=R, y=TEXT_LOW_Y, size=HEADLINE_SIZE), cam=PUSH(960, 540, CAM_GENTLE))],
    # b41 look terrifying so people give up
    'b41': [lambda t, d: S(t, SC(M4C, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('LOOK TERRIFYING', t + 10, x=R, y=TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('flag', 'THE LOOK'), ('key', 'THEY GIVE UP'), t + LEAD, 26), 'b', t, d), cast='bb_arms_crossed')],
    # b42 may never have killed anyone
    'b42': [lambda t, d: S(t, SC(M5E, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('NEVER KILLED ANYONE?', t + 10, size=SMALL_WORD_SIZE, x=R, y=TEXT_LOW_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, QT('He may never have killed anyone.', None, t + LEAD), TG('TODAY THAT CHANGES', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_hand_hilt')],
    # b43 cut the anchor, jolt
    'b43': [lambda t, d: S(t, SC(M5A, ZOOM_MID, origin=ORIGIN_LEFT), ST('CUT THE ANCHOR', t + 10, x=STAGE_W/2, y=TOP_SLOT_Y, rot=STAMP_LEVEL_ROT), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: S(t, SC(M5F, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('JOLT!', t + 10, color='orange', x=L, y=TOP_SLOT_Y, size=110), cam=PUSH(960, 540, CAM_GENTLE))],
    # b44 sandbar; so are they
    'b44': [lambda t, d: S(t, OCRACOKE_COAST_CROP, W('STUCK', t + 10, x=R, y=240)),
            lambda t, d: CARD_SHOT(t, POINT(SPL(('chain', 'US: STUCK'), ('chain', 'THEM: STUCK'), t + LEAD, 18, vs='='), 'right', t, d), cast='crew_exp_worried')],
    # b45 navy dumps ballast and water barrels
    'b45': [lambda t, d: S(t, SC(M5B, ZOOM_CLOSE, origin=ORIGIN_RIGHT), TG('NAVY DUMPS WEIGHT', t + 10, R, 240), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, FLOW(t, d, ['BALLAST', 'WATER BARRELS', 'AFLOAT']), TG('ONE BOAT', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_shrug')],
    # b46 beach traffic jam
    'b46': [lambda t, d: S(t, SC(M5G, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('GROWN MEN. CANNONS.', t + 10, x=L, y=TOP_SLOT_Y, size=110), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, HERO('cannon', 'ALL STUCK IN SAND', t + 3), TG('BEACH TRAFFIC JAM', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_deadpan')],
    # b47 gap closing, still alive
    'b47': [lambda t, d: S(t, SC(M5C, ZOOM_MID, origin=ORIGIN_LEFT), W('GAP CLOSING', t + 10, x=R, y=TEXT_LOW_Y), cam=PUSH(1100, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('clock', 'GAP CLOSING'), ('key', 'STILL ALIVE'), t + LEAD, 26), 'b', t, d), cast='crew_turn_34')],
    # b48 "Damn you for villains, who are you?"
    'b48': [lambda t, d: S(t, SC(M5H, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('"WHO ARE YOU?"', t + 20, R, TEXT_LOW_Y), cam=PUSH(560, 540, CAM_GENTLE))],
    # b49 "we're no pirates"
    'b49': [lambda t, d: CARD_SHOT(t, QT("We're no pirates.", 'MAYNARD', t + LEAD), TG('POINTS AT HIS FLAG', t + LEAD, STAGE_W/2, STAGE_H/2), cast=None)],
    # b50 no mercy, no prisoners
    'b50': [lambda t, d: S(t, SC(M5D, ZOOM_MID, origin=ORIGIN_LEFT), O('NO MERCY', t + 10, x=R, y=TOP_SLOT_Y), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, XO('handcuffs', 'NO PRISONERS', t + 3, t + 30), TG('EXPECT NONE', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_lean_rail')],
    # b51 broadside
    'b51': [lambda t, d: S(t, SC(M6A, ZOOM_WIDE, origin=ORIGIN_CENTRE), ST('BROADSIDE!', t + 8, x=L, y=TOP_SLOT_Y, rot=STAMP_LEVEL_ROT), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, HERO('sloop', 'ALL GUNS AT ONCE', t + 3, burst=True), TG('ONE SIDE OF THE SHIP', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_neutral')],
    # b52 about 20 navy hit, 9 on the other boat, its captain dead
    'b52': [lambda t, d: S(t, PH(VANDEVELDE, pos=VANDEVELDE_POS), O('A MASSACRE', t + 10, x=R, y=TOP_SLOT_Y)),
            lambda t, d: CARD_SHOT(t, BARS(t, d, [('NAVY HIT', 20, '~20'), ('OTHER BOAT', 9, '9')]), TG('HEAVY LOSSES', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_thinking'),
            lambda t, d: S(t, SC(M6B, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('THEIR CAPTAIN: DEAD', t + 10, R, 240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b53 a third down
    'b53': [lambda t, d: CARD_SHOT(t, GRID(t, d, 'flag', 3, 1, 0, 'scrap', 'A THIRD DOWN'), TG('ONE BLAST', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_point'),
            lambda t, d: S(t, SC(M6E, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('THEY ARE HURTING', t + 10, x=R, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b54 might live to see lunch
    'b54': [lambda t, d: CARD_SHOT(t, POINT(TF(('clock', 'DEAD BY NOON?'), ('coin', 'LUNCH, MAYBE'), t + LEAD, 22), 'b', t, d), cast='crew_stand'),
            lambda t, d: S(t, PH(SCHOONOVER, pos=SCHOONOVER_POS), O('ODDS GOING UP', t + 10, x=R, y=TEXT_LOW_Y))],
    # b55 deck looks empty
    'b55': [lambda t, d: S(t, SC(M6G, ZOOM_WIDE, origin=ORIGIN_RIGHT), W('DECK LOOKS EMPTY', t + 12, x=L, y=TOP_SLOT_Y, size=110), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: S(t, PH(GRENADES, pos=GRENADES_POS), TG('BOTTLES OF GUNPOWDER', t + 10, R, TEXT_LOW_Y))],
    # b56 grenades, hooks pull the boats together
    'b56': [lambda t, d: CARD_SHOT(t, FLOW(t, d, ['GRENADES', 'HOOKS', 'PULLED TOGETHER']), TG('BOTTLES STUFFED WITH GUNPOWDER', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_worried'),
            lambda t, d: S(t, SC(M6C, ZOOM_MID, origin=ORIGIN_LEFT), ST('GRAPPLE!', t + 10, x=STAGE_W/2, y=TOP_SLOT_Y, rot=STAMP_LEVEL_ROT), cam=PULL(960, 540, CAM_GENTLE))],
    # b57 "they're finished"
    'b57': [lambda t, d: CARD_SHOT(t, QT("They're finished.", 'BLACKBEARD', t + LEAD), TG("LAUGHS: LET'S GO", t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_shrug')],
    # b58 never trust a free win; jump across
    'b58': [lambda t, d: S(t, SC(M6H, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('NEVER TRUST A FREE WIN', t + 10, size=SMALL_WORD_SIZE, x=R, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('coin', 'FREE WIN'), ('handcuffs', 'TRAP'), t + LEAD, 30), 'a', t, d), cast='crew_shrug')],
    # b59 hatches burst: men hidden below
    'b59': [lambda t, d: S(t, SC(M6D, ZOOM_MID, origin=ORIGIN_LEFT), O('HATCHES BURST', t + 8, x=R, y=TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, RING(t, d, 'flag', 8, 'HIDDEN BELOW'), TG('MAYNARD HID HIS MEN', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_turn_34')],
    # b60 now it's even, on their ship
    'b60': [lambda t, d: S(t, SC(M7A, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('NOW IT IS EVEN', t + 10, x=L, y=240), cam=PAN(600, 1300, CAM_GENTLE))],
    # b61 powder room, lit fuse
    'b61': [lambda t, d: CARD_SHOT(t, HERO('barrel', 'THE POWDER ROOM', t + 3), TG('HE RAISED THIS MAN', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_scared'),
            lambda t, d: S(t, SC(M7B, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('LIT FUSE', t + 10, x=R, y=240), cam=PUSH(960, 540, CAM_GENTLE)),
            # min7 pass: BN -> transform so min7 reaches SPLIT_RANGE (was 1 split/transform card)
            lambda t, d: CARD_SHOT(t, POINT(TF(('barrel', 'ONE SPARK'), ('sloop', 'NO SHIP'), t + LEAD, 22), 'b', t, d), cast='crew_lantern')],
    # b62 blow the ship up
    'b62': [lambda t, d: S(t, SC(M7F, ZOOM_WIDE, origin=ORIGIN_CENTRE), ST('BLOW THE SHIP UP', t + 12, x=R, y=TEXT_LOW_Y, rot=STAMP_LEVEL_ROT), cam=PULL(960, 540, CAM_GENTLE))],
    # b63 pistols
    'b63': [lambda t, d: CARD_SHOT(t, POINT(SPL(('flag', 'BLACKBEARD'), ('badge', 'MAYNARD'), t + LEAD, 16), 'right', t, d), cast='bb_exp_deadpan'),
            lambda t, d: S(t, PH(FERRIS_BATTLE, pos=FERRIS_BATTLE_POS), ST('BANG', t + 10, x=L, y=TOP_SLOT_Y, rot=STAMP_LEVEL_ROT))],
    # b64 swords; his blade snaps Maynard's; neck cut
    'b64': [lambda t, d: S(t, SC(M7C, ZOOM_WIDE, origin=ORIGIN_CENTRE), CS('bb_cutlass', t + 3), W('SWORD SNAPS', t + 14, x=L, y=240, size=110), cam=PUSH(960, 540, CAM_GENTLE)),
            lambda t, d: S(t, PH(BB_MAYNARD_FIGHT, pos=BB_MAYNARD_FIGHT_POS), O('NECK CUT', t + 10, x=STAGE_W/2, y=TEXT_LOW_Y))],
    # b65 five bullets, about twenty cuts
    'b65': [lambda t, d: CARD_SHOT(t, BARS(t, d, [('BULLETS', 5, '5'), ('SWORD CUTS', 20, '~20')]), TG('MAYNARD COUNTS', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_exp_thinking'),
            lambda t, d: S(t, SC(M7D, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('STILL STANDING', t + 10, x=R, y=240), cam=PAN(600, 1300, CAM_GENTLE))],
    # b66 crewmates going down
    'b66': [lambda t, d: S(t, PH(BB_MAINARD, pos=BB_MAINARD_POS)),
            lambda t, d: S(t, SC(M7G, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('CREWMATES GOING DOWN', t + 12, x=L, y=240, size=110), cam=PAN(1300, 600, CAM_GENTLE))],
    # b67 they still outnumber you, a few minutes
    'b67': [lambda t, d: CARD_SHOT(t, POINT(SCALE(t, d, ('chair', 'YOU'), ('badge', 'NAVY'), 'right', 'STILL OUTNUMBERED'), 'label', t, d), cast='crew_thinking'),
            lambda t, d: S(t, SC(M7H, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('A FEW MINUTES', t + 10, x=STAGE_W/2, y=TEXT_LOW_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b68 head on the bowsprit, body over the side
    'b68': [lambda t, d: CARD_SHOT(t, XO('flag', 'BLACKBEARD', t + 3, t + 24), TG('HEAD ON THE FRONT POLE', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bb_hands_hips'),
            lambda t, d: S(t, SC(M8A, ZOOM_WIDE, origin=ORIGIN_CENTRE), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: S(t, SC(M7E, ZOOM_WIDE, origin=ORIGIN_CENTRE), CS('crew_exp_oh', t + 3, x=L, y=SPRITE_LOW_Y), W('OVER THE SIDE', t + 8, x=R, y=240, size=110), cam=PUSH(960, 540, CAM_GENTLE))],
    # b69 head to Virginia: pics or it didn't happen
    'b69': [lambda t, d: S(t, SC(M8D, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('TO VIRGINIA', t + 10, x=L, y=TOP_SLOT_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(MAPE(t, d, (330, 640, 'OCRACOKE'), (310, 520, 'VIRGINIA'), 'THE PROOF'), 'to', t, d), cast='bb_exp_grin'),
            lambda t, d: S(t, PH(PYLE_BN, pos='50% 28%'), O("PICS OR IT DIDN'T HAPPEN", t + 10, x=R, y=TEXT_LOW_Y, size=70))],
    # b70 legend: headless swim
    'b70': [lambda t, d: CARD_SHOT(t, POINT(SPL(('sloop', 'LEGEND: SWIMS'), ('newspaper', 'FACT: SANK'), t + LEAD, 18, vs='?'), 'left', t, d), cast='bb_stand'),
            lambda t, d: S(t, SC(M8G, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('JUST A LEGEND', t + 10, L, TOP_SLOT_Y), cam=PAN(600, 1300, CAM_GENTLE))],
    # b71 fuse stopped in time
    'b71': [lambda t, d: CARD_SHOT(t, XO('clock', 'THE FUSE', t + 3, t + 30), TG('NEVER TOUCHES POWDER', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_point'),
            lambda t, d: S(t, SC(M8E, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('IN TIME', t + 10, x=L, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b72 no gold: cocoa, cotton, letters
    'b72': [lambda t, d: CARD_SHOT(t, CHK(t, d, [('GOLD', 'cross'), ('COCOA', 'tick'), ('COTTON', 'tick'),
                                               ('LETTERS IN CABIN', 'tick')]), TG('MAYNARD SEARCHES', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_stand'),
            lambda t, d: S(t, SC(M8B, ZOOM_MID, origin=ORIGIN_LEFT), O('NO GOLD', t + 10, x=L, y=TOP_SLOT_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b73 Tobias Knight: in the pirate's DMs
    'b73': [lambda t, d: CARD_SHOT(t, DOC(t, d, 'A LETTER', ['TO: BLACKBEARD', 'FROM: TOBIAS KNIGHT'], kind='certificate',
                                        mark=(1, 'circle'), h=DOC_H_RINGED), TG('TOP GOVERNMENT OFFICIAL', t + LEAD, STAGE_W/2, STAGE_H/2), cast=None),
            lambda t, d: S(t, SC(M8F, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG("IN THE PIRATE'S DMS", t + 10, L, TOP_SLOT_Y), cam=PAN(600, 1300, CAM_GENTLE))],
    # b74 accused, never stuck; nobody important jailed
    'b74': [lambda t, d: CARD_SHOT(t, POINT(TF(('pen', 'ACCUSED'), ('key', 'WALKS FREE'), t + LEAD, 30), 'b', t, d), cast=None),
            lambda t, d: S(t, SC(M8C, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('NOBODY IMPORTANT JAILED', t + 10, size=80, x=960, y=240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b75 men in charge walk away; what about you
    'b75': [lambda t, d: CARD_SHOT(t, POINT(SPL(('crown', 'MEN IN CHARGE'), ('flag', 'YOU'), t + LEAD, 20, vs='?'), 'right', t, d), cast='crew_turn_34')],
    # b76 how long do you last
    'b76': [lambda t, d: S(t, SC(M8C, ZOOM_MID, origin=ORIGIN_LEFT), O('HOW LONG DO YOU LAST?', t + 6, size=80, x=960, y=240), cam=PUSH(960, 540, CAM_GENTLE))],
    # b77 dead by noon or in chains: 16 to Virginia
    'b77': [lambda t, d: CARD_SHOT(t, CNT('handcuffs', 16, t + LEAD, 4, '16 TAKEN TO VIRGINIA', 960, 520, 1300), TG('FOR TRIAL', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_scared'),
            lambda t, d: S(t, SC(M9A, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('DEAD BY NOON OR CHAINS', t + 10, size=SMALL_WORD_SIZE, x=R, y=TEXT_LOW_Y), cam=PUSH(960, 540, CAM_GENTLE))],
    # b78 jail almost four months
    'b78': [lambda t, d: S(t, PUBLIC_GAOL_CROP, W('ALMOST 4 MONTHS IN JAIL', t + 10, size=SMALL_WORD_SIZE, x=STAGE_W/2, y=TEXT_LOW_Y))],
    # b79 March, no jury, 14 sentenced, about 12 hang
    'b79': [lambda t, d: S(t, SC(M9B, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('NO JURY', t + 10, R, TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, DOC(t, d, 'THE SENTENCE', ['14 SENTENCED', 'ABOUT 12 HANG'], kind='certificate',
                                        stamp='GUILTY'), TG('JUST JUDGES', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_thinking'),
            lambda t, d: S(t, WILLIAMSBURG_CROP, W('OFF TO TRIAL', t + 8, x=R, y=TOP_SLOT_Y))],
    # b80 two men walk away (46 frames)
    'b80': [lambda t, d: S(t, SC(M9C, ZOOM_WIDE, origin=ORIGIN_CENTRE), CS('crew_exp_surprised', t + 2), W('TWO WALK AWAY', t + 6, x=STAGE_W/2, y=TEXT_LOW_Y, size=HEADLINE_SIZE), cam=PUSH(960, 540, CAM_GENTLE))],
    # b81 Samuel Odel, the party guest, freed
    'b81': [lambda t, d: S(t, SC(M9F, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('SAMUEL ODEL', t + 8, R, TOP_SLOT_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: S(t, SC(M9G, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('PARTY GUEST: FREED', t + 10, x=STAGE_W/2, y=TEXT_LOW_Y, size=HEADLINE_SIZE), cam=PUSH(960, 540, CAM_GENTLE))],
    # b82 Israel Hands pardoned
    'b82': [lambda t, d: S(t, SC(M9D, ZOOM_MID, origin=ORIGIN_LEFT), W('ISRAEL HANDS', t + 8, x=L, y=TEXT_LOW_Y), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('chain', 'GUILTY'), ('pen', 'PARDONED'), t + LEAD, 30), 'b', t, d), cast='crew_point')],
    # b83 don't be on it
    'b83': [lambda t, d: S(t, SC(S01, ZOOM_WIDE, origin=ORIGIN_CENTRE), O("DON'T BE ON IT", t + 12, x=L, y=TOP_SLOT_Y), cam=PULL(960, 540, CAM_GENTLE))],
    # b84 400 pounds promised; waited four years
    'b84': [lambda t, d: CARD_SHOT(t, BN(400, 'POUNDS SPLIT', t + 3, 30), TG('HIS CREWS', t + LEAD, STAGE_W/2, STAGE_H/2), cast=None),
            lambda t, d: S(t, SC(M10A, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('WAITED 4 YEARS', t + 10, x=L, y=TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE))],
    # b85 kept 90, no promotion
    'b85': [lambda t, d: S(t, PH(PIECES_OF_EIGHT, pos=PIECES_OF_EIGHT_POS), W('KEPT ABOUT 90 POUNDS', t + 10, x=L, y=TEXT_LOW_Y)),
            lambda t, d: S(t, SC(M10C, ZOOM_WIDE, origin=ORIGIN_CENTRE), O('NO PROMOTION', t + 8, x=L, y=TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(SPL(('coin', 'KEPT PIRATE LOOT'), ('badge', 'LOST PROMOTION'), t + LEAD, 20, vs='='), 'right', t, d), cast=None)],
    # b86 paid four years late; work never changes
    'b86': [lambda t, d: S(t, SC(M10D, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('PAID 4 YEARS LATE', t + 10, x=L, y=TEXT_LOW_Y), cam=PULL(960, 540, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, POINT(TF(('flag', 'KILL FAMOUS PIRATE'), ('bill', 'PAID FOUR YEARS LATE'), t + LEAD, 30), 'b', t, d), cast=None)],
    # b87 CTA: at the party, in town, on deck?
    'b87': [lambda t, d: S(t, SC(M10B, ZOOM_WIDE, origin=ORIGIN_CENTRE), TG('WHERE WOULD YOU BE?', t + 8, 960, 240), cam=PAN(600, 1300, CAM_GENTLE)),
            lambda t, d: CARD_SHOT(t, CHK(t, d, [('AT THE PARTY', 'none'), ('IN TOWN', 'none'), ('ON DECK', 'none')]), TG('WITH A SWORD', t + LEAD, STAGE_W/2, STAGE_H/2), cast='bath_farmer_stand'),
            lambda t, d: S(t, SC(M10E, ZOOM_WIDE, origin=ORIGIN_CENTRE), W('TELL US IN COMMENTS', t + 8, size=80, x=960, y=240), cam=PAN(600, 1300, CAM_GENTLE))],
    # b88 when a deck looks empty, ask who's hiding
    'b88': [lambda t, d: CARD_SHOT(t, GRID(t, d, 'barrel', 4, 2, 6, 'flag', "WHO'S HIDING?"), TG('DECK LOOKS EMPTY', t + LEAD, STAGE_W/2, STAGE_H/2), cast='crew_exp_scared')],
}



# StampElement box, font/padding/border read from elements.tsx; change together
_stamp_source = (ROOT / 'engine/ink/parts/elements.tsx').read_text(encoding='utf-8')
_stamp_match = re.search(r'export const StampElement:[\s\S]*?border: `([\d.]+)px solid[\s\S]*?fontSize: ([\d.]+),[\s\S]*?padding: \'([\d.]+)px ([\d.]+)px\'', _stamp_source)
if not _stamp_match:
    raise SystemExit('StampElement font/padding/border source changed')
_stamp_border, _stamp_font, _stamp_pad_y, _stamp_pad_x = map(float, _stamp_match.groups())


def stamp_box(e):
    w = (m1.GLYPH_BOX * _stamp_font * len(e['text']) + 2 * _stamp_pad_x + 2 * _stamp_border) * STAMP_SETTLE_MAX
    h = (m1._LH * _stamp_font + 2 * _stamp_pad_y + 2 * _stamp_border) * STAMP_SETTLE_MAX
    return rotated_box(e['x'], e['y'], w, h, e['rot'])


def intersects(a, b):
    return a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]


def fit_stamps(shot):
    log, states = [], m1._states(shot)
    for e in (e for e in shot['els'] if e['t'] == 'stamp'):
        old = e['x'], e['y']
        x0, y0, x1, y1 = stamp_box(e)
        hw, hh = (x1-x0)/2, (y1-y0)/2
        lo_x = max((m1.SAFE-bx)/ax+hw for ax,bx,_,_ in states)
        hi_x = min((STAGE_W-m1.SAFE-bx)/ax-hw for ax,bx,_,_ in states)
        lo_y = max((m1.SAFE-by)/ay+hh for _,_,ay,by in states)
        hi_y = min((STAGE_H-m1.SAFE-by)/ay-hh for _,_,ay,by in states)
        if lo_x > hi_x or lo_y > hi_y:
            raise SystemExit(f"f0 {shot['start']}: stamp {e['text']} has empty safe range")
        e['x'] = min(max(e['x'], lo_x), hi_x)
        e['y'] = min(max(e['y'], lo_y), hi_y)
        def hits():
            x0,y0,x1,y1=stamp_box(e)
            return shot['meter'] is not None and any(intersects((ax*x0+bx,ay*y0+by,ax*x1+bx,ay*y1+by),m1.METER_BOX) for ax,bx,ay,by in states)
        if hits():
            left = min((m1.METER_BOX[0]-m1.SAFE-bx)/ax-hw for ax,bx,_,_ in states)
            below = max((m1.METER_BOX[3]+m1.SAFE-by)/ay+hh for _,_,ay,by in states)
            if left >= lo_x: e['x'] = min(e['x'], left)
            elif below <= hi_y: e['y'] = max(e['y'], below)
            else: raise SystemExit(f"f0 {shot['start']}: stamp {e['text']} cannot clear meter")
        if old != (e['x'],e['y']): log.append(f"{e['text']}: stamp x/y {old}->{(e['x'],e['y'])}")
    return log


def fit_text_bottom(shot):
    # bottom-safe twin of m1.fit_words lo_y, words + tags via m1._el_boxes; change together
    log=[]
    for e, (_,_,_,y1) in m1._el_boxes(shot):
        old=e['y']; hh=y1-old
        hi_y=min((m1.STAGE_H-m1.SAFE-by)/ay-hh for _,_,ay,by in m1._states(shot))
        e['y']=min(old,hi_y)
        if e['y'] != old: log.append(f"{e.get('text',e['t'])}: y {old}->{e['y']} (bottom safe)")
    return log


def check_overlap(shot):
    # no two overlay boxes may intersect; boxes from m1._el_boxes + stamp_box; change together
    boxes=list(m1._el_boxes(shot))+[(e,stamp_box(e)) for e in shot['els'] if e['t']=='stamp']
    for i,(e,a) in enumerate(boxes):
        for other,b in boxes[i+1:]:
            if intersects(a,b):
                raise SystemExit(f"f0 {shot['start']}: overlays {e.get('text',e['t'])} / {other.get('text',other['t'])} intersect")

def lint_window(name, shots, errors, partial):
    """Minute-one SKILL rules applied to one minute window; lower bounds relaxed on a partial last window."""
    n = len(shots)
    if not partial and len({framing(s) for s in shots}) < FRAMINGS_MIN:
        errors.append(f'{name}: framings {sorted({framing(s) for s in shots})} < {FRAMINGS_MIN}')
    cards = [s for s in shots if 'card' in s['bg']]
    word_cards = [s for s in cards if all(e['t'] in TEXT_ELS for e in s['els'])]
    if len(word_cards) > WORD_CARD_SHARE * n:
        errors.append(f'{name}: {len(word_cards)} word-only cards > {WORD_CARD_SHARE:.0%}')
    one_obj = [s for s in cards if len([e for e in s['els'] if e['t'] not in TEXT_ELS and e['t'] != 'sprite']) == 1]
    if not partial and len(one_obj) < ONE_OBJECT_MIN:
        errors.append(f'{name}: {len(one_obj)} one-object cards < {ONE_OBJECT_MIN}')
    split_like = sum(e['t'] in ('split', 'transform') for s in shots for e in s['els'])
    if split_like > SPLIT_RANGE[1] or (not partial and split_like < SPLIT_RANGE[0]):
        errors.append(f'{name}: {split_like} split/transform cards outside {SPLIT_RANGE}')
    icon_uses = collections.Counter(i for s in shots for i in icons_of(s))
    errors += [f'{name}: icon {k} used {v}x > {ICON_USES_MAX}' for k, v in icon_uses.items() if v > ICON_USES_MAX]
    sprite_uses = collections.Counter(e['src'] for s in shots for e in s['els'] if e['t'] == 'sprite')
    errors += [f'{name}: sprite {k} used {v}x > {SPRITE_MAX}' for k, v in sprite_uses.items() if v > SPRITE_MAX]
    layouts = collections.Counter(t for s in shots for t in set(layout_of(s)))
    errors += [f'{name}: {t} used {c}x > {TYPE_CAP.get(t, TYPE_CAP_ANY)}' for t, c in layouts.items()
               if c > TYPE_CAP.get(t, TYPE_CAP_ANY)]


def add_card_underlays(shots):
    """Each card owns its bg and borrows the nearest preceding scene, or the first following scene."""
    previous = None
    for i, shot in enumerate(shots):
        if 'plate' in shot['bg']:
            previous = shot['bg']['plate']
        elif shot['bg'].get('card'):
            shot['bg'] = {'card': True}  # full-screen white paper, no dimmed scene behind (Zen 2026-11-25)


# End-screen tail (Zen 2026-11-19 rule, 11-30 "don't forget the last second spare thingy endscreen"): a quiet plate
# after the last VO line, centre left empty for ONE big YouTube Video element, one short line on the low band.
OUTRO_SECONDS = 7   # middle of the 6-8 s rule in skills/pastly-explainer (YouTube needs every element >= 5 s)
OUTRO_DIM = .45     # black wash so the end-screen tile reads on top; plate still visible behind
OUTRO_LINE = 'THANKS FOR WATCHING!'


def OUTRO_SHOT(t):
    """The lone sloop from the cold-open minute sails off, dimmed, as the closing plate."""
    shot = S(t, {**SC(M0B, ZOOM_WIDE), 'dim': OUTRO_DIM}, W(OUTRO_LINE, t + LEAD, y=TEXT_LOW_Y, size=SMALL_WORD_SIZE))
    return shot


def build():
    tl = json.loads((ASSETS / AUDIO / 'timeline.json').read_text(encoding='utf-8'))
    vo_end = tl['totalFrames']
    total = vo_end + OUTRO_SECONDS * tl['fps']
    errors, fits = [], []
    starts = [s['start'] for b in tl['beats'] for s in b['shots']] + [vo_end]
    shots, k = [], 0
    for b in tl['beats']:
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
    for shot in shots:
        for e in shot['els']:
            if e['t'] == 'words' and e['y'] == TEXT_LOW_Y and e['size'] > LOW_SIZE:
                raise SystemExit(f"f0 {shot['start']}: low-band words exceed LOW_SIZE")
    add_meters(shots, tl)
    punch_log = add_punches(shots, total, times=el_times)
    if '--draft' not in sys.argv:
        print('PUNCHES:', *punch_log, sep='\n  ')
    add_card_underlays(shots)
    shots.append(OUTRO_SHOT(vo_end))  # after meters/punches: the end screen carries no survival meter

    out, prev_bg = [], None
    for i, s in enumerate(shots):
        end = shots[i + 1]['start'] if i + 1 < len(shots) else total
        tag = f'@{s["start"]}'
        if end - s['start'] < MIN_SHOT:
            errors.append(f'{tag}: shot only {end - s["start"]}f')
        key = bg_key(s['bg'])
        if key == prev_bg and key != 'card':
            errors.append(f'{tag}: same background as previous shot ({key})')
        if key == 'card' and prev_bg == 'card':
            errors.append(f'{tag}: two cards in a row')
        prev_bg = key
        if key == 'card':
            for e in s['els']:
                if e['t'] == 'sprite':
                    e['h'] = min(e['h'], ICON_H)
            lines = [e['text'] for e in s['els'] if e['t'] == 'words']
            if len(lines) > CARD_LINES_MAX:
                errors.append(f'{tag}: card has {len(lines)} lettered lines > {CARD_LINES_MAX}')
            errors += [f'{tag}: card line "{t}" > {CARD_WORDS_MAX} words' for t in lines if len(t.split()) > CARD_WORDS_MAX]
        if text_only(s):
            errors.append(f'{tag}: text-only shot, needs a living picture')
        errors += [f'{tag}: banned icon {i}' for i in icons_of(s) if i in BANNED_ICONS]
        errors += [f'{tag}: count n={e["n"]} > engine COUNT_MAX {COUNT_MAX}' for e in s['els']
                   if e['t'] == 'count' and not 1 <= e['n'] <= COUNT_MAX]
        fits += [f'{tag} {m}' for m in fit_words(s)]
        fits += [f'{tag} {m}' for m in fit_text_bottom(s)]
        fits += [f'{tag} {m}' for m in fit_stamps(s)]
        fits += [f'{tag} {m}' for m in fit_sprites(s)]
        fits += [f'{tag} {m}' for m in clear_meter(s)]
        check_overlap(s)
        if key == 'dark' and s['start'] != 0:
            errors.append(f'{tag}: dark stage is only for the cold open at f0 0')
        if s['start'] == 0 and min(e['size'] for e in s['els'] if e['t'] in ('words', 'slam')) < HOOK_MIN_SIZE:
            raise SystemExit('f0 0: hook below minimum readable size')
        errors += [f'{tag}: "{t}" runs under the meter box' for t in meter_hits(s)]
        for e in s['els']:
            for t in el_times(e):
                if not s['start'] <= t <= end - TAIL:
                    errors.append(f'{tag}-{end}: {e["t"]} {e.get("text", e.get("label", e.get("title", "")))} at {t} outside shot')
        if s['chipAt'] is not None and not s['start'] <= s['chipAt'] <= end - TAIL:
            errors.append(f'{tag}: chip at {s["chipAt"]} outside shot')
        m = s['meter']
        if m is not None:
            for k2 in ('value', 'from'):
                if k2 in m and not 0 <= m[k2] <= 100:
                    errors.append(f'{tag}: meter {k2} {m[k2]} outside 0..100')
        shot = {'f0': s['start'], 'f1': end, 'bg': s['bg']}
        for k2 in ('cam', 'chip', 'chipAt', 'chipPos', 'meter'):
            if s[k2] is not None:
                shot[k2] = s[k2]
        shot['els'] = s['els']
        out.append(shot)

    add_card_sheets(shots)
    cards = [s for s in shots if 'card' in s['bg']]
    for a, b in zip(cards, cards[1:]):
        shared = set(layout_of(a)) & set(layout_of(b))
        if shared:
            errors.append(f'cards {a["start"]} and {b["start"]} repeat layout {shared}')
    windows = collections.defaultdict(list)
    for s in shots:
        windows[s['start'] // MINUTE].append(s)
    last = max(windows)
    for w, ws in sorted(windows.items()):
        if w == 0 and len(ws) < MIN1_CUTS:
            errors.append(f'min0: {len(ws)} cuts < {MIN1_CUTS}')
        lint_window(f'min{w}', ws, errors, partial=(w == last and total - w * MINUTE < MINUTE))
    errors += reuse_errors(shots)
    stats = (len(shots), len(cards), dict(collections.Counter(framing(s) for s in shots)))
    return ({'_doc': 'ep02 full video, hybrid cut (generated by tools/ink/ep02_full_shots.py; edit there).',
             'part': 'full', 'f0': 0, 'f1': total, 'shots': out}, errors, fits, stats)


def main():
    # FITS/ERRORS echo on-screen text (e.g. '40 CANNONS · ~300 MEN'); a Thai-locale console is cp874 and cannot
    # encode '·', which crashed the run before full.json was written. Print UTF-8 regardless of the console.
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    part, errors, fits, stats = build()
    if fits:
        print('FITS:', *fits, sep='\n  ')
    if errors:
        print('ERRORS:', *errors, sep='\n  ')
        # --draft: write anyway so a preview render can follow the current timeline (e.g. an audio fix)
        # while the lint stays red; never use it for a ship build.
        if '--draft' not in sys.argv:
            sys.exit(1)
        print('DRAFT: written despite lint errors (preview only)')
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'full.json').write_text(json.dumps(part, separators=(',', ':')), encoding='utf-8')
    print(f'OK full: {stats[0]} shots ({stats[1]} cards), {part["f1"]} frames, framings {stats[2]}')


if __name__ == '__main__':
    main()
