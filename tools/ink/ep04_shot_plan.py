"""ep04 shot plan, beat by beat, on the REAL voice (84 wav files). Data lives here; writes docs/briefs/ink-ep04-shots.plan.md.
Replaces the word-split shot table in ink-ep04-cards.plan.md (its card ideas are reused). Run: python tools/ink/ep04_shot_plan.py
Kinds: S scene picture, P real photo, E explain card, I interrupt card, W big words only.
Colours and placement are picked per line (Zen 2026-12-12: white main, "do what ever"); not a template."""
import json, re, sys, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EP = ROOT / 'videos/pastly-life/04-pompeii-ink'
OUT = ROOT / 'docs/briefs/ink-ep04-shots.plan.md'
KINDS = {'S': 'scene', 'P': 'photo', 'E': 'explain', 'I': 'interrupt', 'W': 'words'}
MAX_PHOTO_GAP_S = 75        # flag only: a longer stretch without one real picture gets looked at
REPLACED_PHOTOS = {'p37_graffiti_admiror'}  # a tracing; b19_real_graffiti took its place

DROPPED_PLATES = {'ep04-laundry-jars', 'ep04-sky-crack', 'ep04-empty-beach'}  # washing line shows the jar; the other two were weak, remade

# beat | kind | background (cards) or file (scene/photo) | what is seen, in spoken order | state
# b50-b71 = the deaths: no joke cards, no joke sounds (dark stretch from the old plan; 4 free models flagged it, 2026-12-12)
PLAN = """
b1 | W | black | "18 HOURS" slams in, hourglass already running | new
b2 | I | red | card baker small in the middle, a huge finger points at "YOU" | new
b3 | S | s03-door-eruption | mountain, then the open road, then the baker who does not move (three camera moves) | art
b4 | I | white | "STUPID" struck out; three doors land 1, 2, 3; a bear trap snaps on door 3 | new
b5 | I | white | same card goes on, no cut: a light runs over the three doors and stops on none | same
b6 | E | yellow | wall calendar flips back one day to "79 AD"; the August page is torn off, autumn leaves fall | new
b6 | E | white | plate ep04-copy-mistake: monk copies, quill slips, close-up circle on the smudged word | plate
b7 | E | white | two empty frames; 1 fills with people standing still under a volcano, 2 with a figure with a pillow on the head | new
b8 | S | s13-bakery-dark | dark bakery, kneading, donkeys | art
b8 | P | p14_millstones | the real millstones | photo
b9 | I | white | plate ep04-donkey-mill; the circle path stays and the donkey becomes a commuter in a roundabout | plate
b10 | S | s17-cups-shelf | floor shivers, cups rattle | art
b11 | S | s18-cups-tip | close on the cup, third scratch mark "3" on the wall | art
b12 | S | s21-street-work | street works on, nobody looks up | art
b12 | P | b12_street | real street, small print on white, the print shakes a little | photo
b13 | I | teal | quiz show (built): fountain, bath, food counter land; photos b13_fountain + b13_baths drop in as quiz pictures | built
b13 | P | b13_fountain | inside the quiz card | photo
b13 | P | b13_baths | inside the quiz card | photo
b14 | E | teal | quiz answer: small town lights up, 11,000-20,000 people | new
b14 | P | p23_thermopolium | real food counter; "street food" | photo
b15 | I | white | Roman at the counter, a chariot waits under a drive-through sign, sign gets an X | new
b16 | P | p29_fullonica | the real laundry | photo
b16 | I | blue | washing line (built): water, soda, the jar | built
b17 | I | yellow | warning sign (built), twice; second time the baker s33 | built
b17 | S | s33-jar-stare | baker backs away from the jar | art
b18 | E | green | fish, salt and sun go in a jar one by one, days tick by, lid lifts, everybody leans in happily | new
b19 | I | plaster | the scratched wall (built) | built
b19 | P | b19_real_graffiti | a real scratched wall, before the quote starts | photo
b20 | I | white | today: card baker holds a phone with the same quote, 2,000 years on a line between wall and phone | new
b21 | E | white | the three doors again, door 1 opens: a friendly green hill stands behind it | new
b22 | P | b22_bacchus_vesuvius | Roman painting of the mountain with vines | photo
b22 | E | white | plate ep04-vineyard-hill cut off by the left edge; a Roman opens the mouth to name it, speech bubble stays empty | plate
b23 | I | orange | the hill gets a fuse, the fuse burns down; a judge's hammer comes down on "LAWSUIT" | new
b24 | P | b24_earthquake_relief | Roman carving of the earthquake | photo
b24 | E | white | door 2 opens; one house on a 17-year line: cracked, still cracked, small shakes come and go | new
b25 | P | p53_pliny_statue | Pliny the Younger | photo
b25 | E | sea blue | map of the bay, two pins, dotted line 30 km | new
b25 | E | white | his letter: "not particularly alarming" underlined as it is read | new
b26 | S | s51-door-shrug | baker shrugs at the door | art
b27 | I | white | phone fills the screen, alerts stack up week by week, a thumb swipes all of them away | new
b28 | I | dark red | doors 1 and 2 open, 3 stays shut and something behind it knocks | new
b29 | S | s60-pulling-loaves | happy, loaves out | art
b30 | S | s60-pulling-loaves | same place, closer on the oven; freeze on the sound | art
b30 | I | black | no plate: the crack runs over the screen itself (the frozen bakery) and the two halves slide apart, drawn in code | new
b31 | S | s63-street-lookup | everyone outside, looking up | art
b31 | E | white | how high is 33 km (built) | built
b32 | S | s66-pliny-shore | Pliny on the far shore | art
b32 | E | yellow | pine tree (built) | built
b32 | P | b32_real_column | a real column, clear label "REDOUBT, ALASKA, 1990" | photo
b33 | I | pink | card baker, hearts, "PRETTY" | new
b34 | I | red | the hearts drop dead on the floor, "WRONG" | new
b35 | E | black | one dot = both bombs; the dots fill the screen, camera pulls back until they make the mountain | new
b36 | E | sea blue | same bay map, the grey cloud slides over the water to Pompeii | new
b37 | S | s75-family-leave | family leaves; kids, coins, pot each get a tick, then the camera lets them walk out | art
b38 | S | s03b-inside-out | baker stays at the table, mountain in the door | art
b39 | I | black | plate ep04-cinema-scream: audience screams; on the cinema screen the baker thinks of a loaf | plate
b40 | P | b40_pumice | the real stone from that day, then | photo
b40 | E | blue | hot stones (built) | built
b41 | E | orange | hot stones (built) | built
b42 | I | white | one popcorn lands on a roof: fine; then a flood of it, the roof bends | new
b43 | I | yellow | a door with an EXIT light that flickers; the light goes off on "leave" | new
b44 | S | s89-road-stones | the road out; cloths, bundles | art
b45 | P | p91_stabiae | the real villa at Stabiae | photo
b45 | E | white | plate ep04-pillow-walkers, walkers cross from left to right, stones bounce | plate
b46 | I | pink | TV shop advert for a pillow: "HELMET", you already own it | new
b47 | P | b47_pliny_elder | old print of him, framed | photo
b47 | E | sea blue | bay map: all little boats go one way, one ship the other | new
b48 | E | grey | plate ep04-beach-sheet: his empty sheet and cups on the sand, the ship waits; "POISON GAS" struck | plate
b49 | E | white | three doors, door 3 opens: a cosy room with a lamp; the baker walks in and the door shuts | new
b50 | W | black | "IT DOESN'T STOP." stones already falling through the letters | new
b51 | S | s103-window-stones | stones come in through the window | art
b51 | E | white | a door drawn to scale, the pile climbs 18 hours until it passes the top: 2.8 m | new
b52 | E | white | same card goes on, calm: a basketball hoop drops in at 3.05 m, the pile stops just under the net | new
b53 | E | white | one wall, cut open: pile rises, door is a window, window is a wall | new
b54 | S | s108-beam-look | baker looks up, dust falls | art
b55 | S | s109-beam-crack | the crack grows on "totally fine" | art
b56 | E | white | house cut open: weight arrows on the roof, the beam snaps; then the ground shakes and the walls fold | new
b57 | E | black | ten lamps; four go out under a roof line; 1,150 people | new
b58 | E | blue | calm, no joke sound: plate ep04-storm-window in the rain; on the second "usually" the rain turns into stones | plate
b59 | S | s116-lamp-sit | three people round the lamp | art
b60 | S | s118-night-heap | street at night, buried | art
b61 | S | s119-dawn-cups | grey morning, cups shake | art
b62 | S | s119-dawn-cups | closer on the cups | art
b63 | S | s119-dawn-cups | camera goes to the window; the cups stop on "isn't the earth" | art
b64 | W | black | "A CLOUD." no music | new
b65 | P | b66_real_hot_cloud | real hot cloud, clear label "MAYON, PHILIPPINES, 1984", held until "faster than" in b66 | photo
b66 | E | black | from "faster than": a runner and the cloud on one road; the cloud passes | new
b67 | E | black | the same road, only heat shimmer | new
b68 | W | black | empty black, sound off, word "Silence" only in the voice | new
b69 | E | black | the ten lamps: the other six go out, some in a house, some on a road | new
b70 | E | dark red | calm, no joke sound: a modern room (sofa, lamp, phone) drawn line by line around the viewer; the air turns red | new
b71 | E | black | a thin line of sunrise starts and stops before the sun shows | new
b72 | E | earth | a shovel cuts in through layers of ash; something hollow underneath | new
b73 | E | earth | centuries tick past on top while the town stays below; the map pin falls off | new
b73 | P | b73_fiorelli | Fiorelli | photo
b73 | E | earth | hollow shape in the ash, plaster pours in and fills it, seen from far | new
b73 | P | p137_cast | a real cast, quiet, no zoom on the face | photo
b74 | E | white | two book pages "frozen mid-action" and "lovers" get a cross; heat lines remain | new
b75 | P | b75_two_maidens | the real pair, quiet | photo
b75 | E | white | DNA strand next to two plain outlines, "two women?" crossed | new
b76 | E | white | a tunnel goes down to a wall; the scratched words appear: "house dug" | new
b77 | I | white | the three doors, all open, nobody there: "WHY?" | new
b78 | S | s89-road-stones | the road again, now the whole line of people | art
b78 | E | white | to scale: 1,150 dots next to 11,000-20,000 dots; the gap walks away | new
b79 | E | white | the three doors again: farm, shaking cup, cosy room; door 3 turns out to be the trap | new
b80 | P | p61_oven | the real oven | photo
b80 | E | warm brown | 81 loaves land in rows | new
b81 | P | p157_loaf | the real burnt loaf, held to the end of the line | photo
b82 | I | white | card baker and a person of today sit side by side on a step | new
b83 | P | b83_vesuvius_today | the mountain today | photo
b83 | E | white | bay map again, now full of houses; red ring | new
b84 | S | s162-pillow-door | baker at the door with the pillow | art
b84 | I | split | pillow or stay: two halves, comment box blinks | new
"""


def seconds(beat):
    with wave.open(str(EP / f'assets/vo/{beat}.wav')) as w:
        return w.getnframes() / w.getframerate()


def main():
    spec = json.loads((EP / 'assets/vo/beats.json').read_text(encoding='utf8'))
    beats, gap = spec['beats'], spec['gapSeconds']
    rows = [[c.strip() for c in line.split(' | ')] for line in PLAN.strip().splitlines()]
    bad = [r for r in rows if len(r) != 5 or r[1] not in KINDS]
    if bad:
        sys.exit(f'bad rows: {bad}')
    start, length, now = {}, {}, 0.0
    for b in beats:
        start[b['id']], length[b['id']] = now, seconds(b['id'])
        now += length[b['id']] + gap
    errors = []
    order = [b['id'] for b in beats]
    planned = [r[0] for r in rows]
    errors += [f'beat without a picture: {b}' for b in order if b not in planned]
    errors += [f'unknown beat: {b}' for b in planned if b not in start]
    if not errors and [order.index(b) for b in planned] != sorted(order.index(b) for b in planned):
        errors.append('rows are not in beat order')
    ink = EP / 'assets/ink'
    for kind, folder, skip in (('S', 'scenes_v2', set()), ('P', 'photos', REPLACED_PHOTOS)):
        have = {p.stem for p in (ink / folder).iterdir() if p.suffix in ('.png', '.jpg')} - skip
        used = [r[2] for r in rows if r[1] == kind]
        errors += [f'{folder}: no file {u}' for u in set(used) - have] + [f'{folder}: never used {u}' for u in have - set(used)]
        if kind == 'P':
            errors += [f'photo used twice: {u}' for u in set(used) if used.count(u) > 1]
    text = ' '.join(r[3] for r in rows)
    errors += [f'plate never used: {p.stem}' for p in (ink / 'cards').glob('ep04-*.png') if p.stem not in text and p.stem not in DROPPED_PLATES]
    dark = range(order.index('b50'), order.index('b71') + 1)
    errors += [f'joke card in the death part: {r[0]}' for r in rows if r[1] == 'I' and r[0] in start and order.index(r[0]) in dark]
    cards = [r for r in rows if r[1] in 'EIW']
    photos = [0.0] + [start[r[0]] for r in rows if r[1] == 'P'] + [now]
    gaps = [(a, b) for a, b in zip(photos, photos[1:]) if b - a > MAX_PHOTO_GAP_S]
    clock = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
    count = lambda key, vals: ', '.join(f'{v} {sum(r[key] == v for r in rows)}' for v in vals)
    out = ['# ep04 shot plan (generated)', '',
           f'Written by `tools/ink/ep04_shot_plan.py` from the real voice; edit the script, not this file. Length {clock(now)} with {gap} s gaps. '
           'Card ideas come from `ink-ep04-cards.plan.md`, whose shot numbers were a word split and are replaced by this table.', '',
           f'- Pictures: {len(rows)} (' + ', '.join(f'{n} {sum(r[1] == k for r in rows)}' for k, n in KINDS.items()) + ')',
           f'- State: {count(4, ["art", "photo", "built", "plate", "redo", "new", "same"])}',
           f'- White cards: {sum(r[2] == "white" for r in cards)} of {len(cards)}',
           f'- Stretches over {MAX_PHOTO_GAP_S} s without a real photo: ' + (', '.join(f'{clock(a)}-{clock(b)}' for a, b in gaps) or 'none'), '',
           '| at | beat | sec | voice | kind | background / file | what is seen | state |', '|---|---|---|---|---|---|---|---|']
    seen = set()
    words = {b['id']: re.sub(r'\s+', ' ', b['text']).replace('|', '/') for b in beats}
    for beat, kind, look, what, state in rows:
        first = beat not in seen
        seen.add(beat)
        out.append(f'| {clock(start[beat]) if first else ""} | {beat} | {length[beat]:.1f} | {words[beat] if first else "(same line)"} | {KINDS[kind]} | {look} | {what} | {state} |')
    print('\n'.join(out[4:8]))
    if errors:
        sys.exit('\n'.join(errors))
    OUT.write_text('\n'.join(out) + '\n', encoding='utf8', newline='\n')
    print('written', OUT)


if __name__ == '__main__':
    main()
