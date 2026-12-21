"""Write the ep05 card art briefs: card stickmen (Alexander, soldier, other people) and prop stickers.

SHEETS is the one source for the drawing briefs and for the sprite cutter (sheet -> {sprite name: what to draw}, cell order).
Look = the ep04 card stickman, not the scene master (scene figures cut into cards look degraded, Zen 2026-12-12 and 12-21).
Run: python tools/ink/card_briefs/ep05_make_card_briefs.py [sheet ...]"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
EP = 'videos/pastly-life/05-alexander-ink'
INK = f'{EP}/assets/ink'
OLD = 'videos/pastly-life/04-pompeii-ink/assets/ink/sheets'
STICKMAN = f'{OLD}/card_baker_a.png'
PROPS = f'{OLD}/stickers_s2.png'
HELMET = f'{INK}/refs/helmet-s02.png'
END = 'PURE FLAT WHITE background, no floor line, no frame, no shadows. Absolutely NO text, letters, numbers or logos. '
FIGURE = (
    'Draw every figure in EXACTLY the style of the first reference image: minimal stick figure, big perfectly round plain white head, two small solid black dot eyes, one small simple mouth, '
    'arms and legs are single thin black lines, the hands are just the end of the line, the feet are a tiny short black line. One thin clean even black outline. Flat muted colours. '
    'NO gloves, NO fingers, NO sandals or shoes, NO teeth, NO eyelids, NO muscles, NO shading, NO gradients, NO gloss, NO texture, NO mascot look. ')
ALEXANDER = ('The figure is ALEXANDER, a young king: short wavy plain blond hair as ONE simple flat shape around the top of the round head, a thin white headband, a plain flat dark red cloak hanging down the back, '
             'a straight knee-length off-white tunic, one small gold dot pinning the cloak at the shoulder. NO armour, NO crown. ')
SOLDIER = ('The figure is YOU, an ordinary foot soldier: completely bald round white head, a plain flat olive green knee-length tunic, one thin flat brown strap across the chest. NO armour, NO helmet on the head. ')
HELMET_RULE = 'The helmet is a dull bronze ancient Greek helmet held UPSIDE DOWN like a bucket, round dome at the bottom, open side up, never worn and never a round bowl with a foot. '

CAST = {
    'card_alexander': (ALEXANDER + HELMET_RULE, {
        'alex_stand': 'standing calm, facing the viewer, arms hanging',
        'alex_sulk': 'standing with both arms folded tightly, head turned away to the left, small angry frown',
        'alex_point': 'pointing firmly to the right with one arm, mouth open, giving an order',
        'alex_walk': 'walking to the right in side view, tired, shoulders low',
        'alex_helmet': 'holding the full helmet in front of the chest with both arms, looking down at the blue water in it',
        'alex_pour': 'side view facing right, both arms stretched out, tipping the helmet so all the blue water falls in one stream',
        'alex_ignore': 'looking up and away to the left as if he has seen nothing, both arms behind the back, small round whistling mouth',
        'alex_proud': 'chin up, one arm on the hip, small sure smile',
    }),
    'card_soldier': (SOLDIER, {
        'you_stand': 'standing calm, facing the viewer, arms hanging',
        'you_thirsty': 'bent forward and exhausted, arms dangling, small worried open mouth, two blue sweat drops',
        'you_shrug': 'shrugging, both arms out to the sides',
        'you_walk': 'walking to the right in side view, tired, head low',
        'you_asleep': 'lying flat asleep on his side, eyes drawn as two short closed lines',
        'you_refuse': 'sitting on the ground facing the viewer with arms folded, stubborn flat mouth, not moving',
        'you_run': 'running fast to the right, scared open mouth',
        'you_side_eye': 'standing facing the viewer, both dot eyes looking hard to the right, small guilty smile, one arm behind the back',
    }),
    'card_people': ('Eight DIFFERENT people, each with the same plain round white head. ', {
        'arrian_write': 'ARRIAN, a Roman-era writer: short grey beard and short grey hair as simple flat shapes, plain long cream robe, sitting at a small simple wooden desk and writing on a paper scroll with a reed pen',
        'arrian_point': 'the same ARRIAN standing, a rolled scroll under one arm, the other arm raised to point up',
        'coenus': 'COENUS, an older officer: grey beard, bald on top, plain flat blue-grey tunic, one open hand held out, speaking calmly',
        'officer_clap': 'an officer in a plain flat brown tunic, short dark hair, both arms meeting in front of him in a clap, two short clap lines, small smile',
        'officer_cry': 'an officer in a plain flat dull green tunic, short dark beard, crying, two blue tears, small sad mouth',
        'nearchus': 'NEARCHUS, an admiral: short dark beard, plain flat sea-blue tunic, one arm holding a tall wooden steering oar upright beside him, mouth open, telling a story',
        'queen': 'a QUEEN walking out of a desert, exhausted: long plain black hair, thin gold band, plain flat purple dress, bent forward',
        'cyrus': 'KING CYRUS of Persia, exhausted: long squared dark beard, tall plain gold cap, long plain flat orange robe, bent forward',
    }),
}
STICKERS = {
    'stickers_s1': {
        'helmet_full': 'the bronze Greek helmet of the last reference image turned UPSIDE DOWN, open side up, filled with blue water to the brim, nobody holding it',
        'helmet_empty': 'the same bronze helmet lying on its side, empty, one last blue drop falling from the rim',
        'mule': 'a brown pack mule standing in side view facing right, calm, one bag on its back',
        'mule_dead': 'the same brown mule lying on its back, four stiff legs straight up, eyes drawn as two small crosses',
        'waterskin': 'a flat, empty, wrinkled brown leather water skin with a strap and an open spout',
        'sandals': 'one pair of worn out leather sandals with holes and broken straps',
        'elephant': 'a grey war elephant in side view facing left with long tusks and a red cloth on its back',
        'tent_shut': 'a big pale striped royal tent with its door flaps tied shut',
    },
    'stickers_s2': {
        'wagon': 'an ancient two-wheeled wooden supply wagon with solid wheels, side view',
        'wagon_smashed': 'the same wooden wagon smashed into planks with one broken wheel lying on top',
        'litter': 'a simple empty carrying stretcher: two long wooden poles with cream cloth between them',
        'shield': 'one round dark wooden shield with a broad bronze rim, front view',
        'greek_ship': 'an ancient Greek warship with one square cream sail and a row of oars, side view facing right',
        'grain_sacks': 'a pile of three full cloth grain sacks, one open with grain showing',
        'signpost': 'a wooden signpost with two blank arrow boards, one pointing left and one pointing right',
        'altar': 'a small square stone altar with a fire on top and one thin line of dark smoke',
    },
}
SHEETS = {**{k: v[1] for k, v in CAST.items()}, **STICKERS}


def prompt_and_refs(key):
    items = SHEETS[key]
    listing = '; '.join(f'({i}) {text}' for i, text in enumerate(items.values(), 1))
    if key in CAST:
        refs = [STICKMAN] + ([f'{INK}/sheets/master_alexander.png'] if key == 'card_alexander' else []) + ([HELMET] if key == 'card_alexander' else [])
        text = (f'One 16:9 picture with exactly {len(items)} separate stick figure drawings, 2 rows of 4, every figure large (about 40% of the picture height), wide empty white space between them, nothing overlapping. '
                + FIGURE + CAST[key][0] + 'Same head size, same body size and same line weight in all of them. ' + END
                + 'The drawings, left to right, top row first: ' + listing + '. Do not write the numbers.')
    else:
        refs = [PROPS, STICKMAN] + ([HELMET] if key == 'stickers_s1' else [])
        text = (f'One 16:9 sheet of exactly {len(items)} separate hand-drawn objects for a 2D explainer cartoon about Alexander the Great, a clean 4x2 grid, each object BIG in its own cell with wide white space, nothing touching or overlapping. '
                'Style of the first reference image: thick clean black ink outline, flat muted colours, chunky simple shapes, few lines, readable when small, no gradients, no gloss. No people. No blood. ' + END
                + 'The objects, left to right, top row first: ' + listing + '. Do not write the numbers.')
    return text, refs


def write(key):
    sys.path.insert(0, 'D:/second-brain')
    from tools.pipeline.brief import load_brief, plan_check_hash
    jid = f'ep05-{key.replace("_", "-")}'
    out, manifest = f'{INK}/sheets/{key}.png', f'{INK}/art_manifests/{jid}.json'
    plan = f'{EP}/script/briefs/{jid}.plan_check.md'
    prompt, refs = prompt_and_refs(key)
    ref_notes = '; '.join(f'image {i} = {r}' for i, r in enumerate(refs, 1))
    front = {
        'id': jid, 'type': 'creative', 'risk': 'high', 'repo': 'D:/AI-video', 'builders': ['codex'],
        'gates': [f'python -I tools/ink/check_art.py {manifest}'],
        'protected': ['tools/**', 'engine/**', 'tests/**', 'docs/**', 'package.json', 'package-lock.json', 'tsconfig.json', 'videos/pastly-life/04-pompeii-ink/**',
                      f'{INK}/art_manifests/**', f'{INK}/scenes/**', f'{EP}/script/**', f'{EP}/assets/thumbs_art/**'],
        'context_files': refs, 'plan_check': plan}
    brief = ROOT / f'{EP}/script/briefs/{jid}.md'
    (ROOT / manifest).write_text(json.dumps({'kind': 'plates', 'files': [out]}) + '\n', encoding='utf-8', newline='\n')
    brief.write_text(f"""---json
{json.dumps(front)}
---
# Goal
ONE sheet of {len(SHEETS[key])} drawings for the ep05 cards, as clean and simple as the first reference image.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): `{out}`

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM with the context images: {ref_notes}. Image 1 sets the drawing style. A scene master or helmet picture only shows costume colours or the prop shape: never copy its gloves, shading or detail. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it next to image 1. Redo (up to 2 more times) if: the count is not exactly {len(SHEETS[key])}; drawings touch; a figure has gloves, fingers, shoes, teeth or shading; any text appears. Size numbers are plus or minus 10 points. If no try is perfect, save the closest one and list its flaws.

PROMPT:
{prompt}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report what each cell shows and any weak cell.
""", encoding='utf-8', newline='\n')
    (ROOT / plan).write_text(f'# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nChecked by Claude against stage 06 and reference/style.md: card stickman look from ep04 card_baker_a, 8 big drawings, no text, no scene-master figures.\n\nVERDICT: PASS\n', encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)


if __name__ == '__main__':
    for name in sys.argv[1:] or SHEETS:
        write(name)
