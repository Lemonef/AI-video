"""Write the ep04 CARD baker brief: YOU as a minimal stick figure for explain/interrupt cards (Zen 2026-12-12: the sprites
cut from master_baker.png look degraded, the monk on ep04-copy-mistake.png is the good stickman).
8 big poses per sheet, never 40+: a crowded sheet gives ~200 px figures that go soft on a 1080p card.
Story scenes keep master_baker.png. Run: python tools/ink/card_briefs/ep04_make_card_baker_brief.py [job id ...]"""
import json
import pathlib
import sys

sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[3]
EP = 'videos/pastly-life/04-pompeii-ink'
LOOK = (
    'Draw it in EXACTLY the style of the first reference image: minimal stick figure, big perfectly round plain white head, two small solid black dot eyes, one small simple mouth, '
    'arms and legs are single thin black lines, the hands are just the end of the line, the feet are a tiny short black line. One thin clean even black outline. Flat muted colours. '
    'NO gloves, NO fingers, NO sandals or shoes, NO teeth, NO eyelids, NO chubby body, NO shading, NO gradients, NO gloss, NO 3D, NO texture, NO drop shadow, NO mascot look. ')
END = 'PURE FLAT WHITE background, no floor line, no frame. Absolutely NO text, letters, numbers or logos. '
BAKER = 'The figure is YOU, a young Roman baker: a small soft off-white baker cap, a simple straight knee-length off-white tunic, a flat plain brown apron. '
POSES = [
    'standing, calm, arms hanging', 'looking up at the sky, head tilted back, small open mouth', 'pointing up with one arm, small smile',
    'shrugging, both arms out', 'running to the right, worried', 'flinching, both arms over the head', 'thinking, one hand line on the chin',
    'seen from behind, looking up',
]
MONK = f'{EP}/assets/ink/cards/ep04-copy-mistake.png'
SHEETS = {  # key -> (file, number of figures, style reference, what to draw)
    'ep04-card-baker-a': ('card_baker_a', 8, MONK,
        'One 16:9 picture with exactly 8 separate drawings of the SAME stick figure, 2 rows of 4, every figure large (about 40% of the picture height), wide empty white space between them, nothing overlapping. '
        + LOOK + BAKER + 'Same head size, same body size and same line weight in all 8. ' + END + 'The 8 poses, left to right, top row first: '
        + '; '.join(f'({i}) {p}' for i, p in enumerate(POSES, 1)) + '. Do not write the pose numbers.'),
    'ep04-card-behind': ('card_behind', 2, f'{EP}/assets/ink/sheets/card_baker_a.png',
        'One 16:9 picture with exactly 2 separate stick figures side by side, both VERY LARGE (about 90% of the picture height), wide white space between them, nothing overlapping. Both are seen FROM BEHIND, '
        'standing still and looking up into the distance to the right, so no face is visible. ' + LOOK
        + 'LEFT figure = the same baker as the last drawing in the first reference image: small soft off-white baker cap, plain knee-length off-white tunic, brown apron straps tied at the back. '
        'RIGHT figure = PLINY, a 17 year old rich Roman student: the back of the round white head is covered by short plain flat brown hair (one simple shape, a few curls on the edge), '
        'plain knee-length off-white tunic with one thin dark red stripe down each shoulder, one rolled-up scroll held under the arm, NO cap and NO apron. Same head size and same line weight in both. ' + END),
    'ep04-card-hot-stone': ('card_hot_stone', 3, f'{EP}/assets/ink/sheets/card_baker_a.png',
        'One 16:9 picture with exactly 3 separate drawings of the SAME stick figure side by side, all LARGE (about 80% of the picture height), wide empty white space between them, nothing overlapping. '
        + LOOK + BAKER + 'It is the same baker as in the first reference image. Same head size, same body size and same line weight in all 3. ' + END
        + 'Left: standing in side view facing right, one arm stretched out in front holding ONE small light grey stone full of little holes on the end of the arm, head bent to look at the stone, curious little smile. '
        'Middle: the stone burns: leaning back, the stone has just left the hand and hangs in the air with three short red heat lines above it, the end of that arm is red, eyes wide, mouth open in pain. '
        'Right: standing under a flat wooden tray held over the head with both arms, looking up at it, worried, the tray is empty.'),
    'ep04-card-people-b': ('card_people_b', 8, f'{EP}/assets/ink/sheets/card_baker_a.png',
        'One 16:9 picture with exactly 8 separate stick figures, 2 rows of 4, every figure large (about 40% of the picture height), wide empty white space between them, nothing overlapping. '
        + LOOK + 'Same head size and same line weight in all 8. THE BAKER in drawings 1 to 5 is the baker of the first reference image: small soft off-white baker cap, plain knee-length off-white tunic, flat brown apron. ' + END
        + 'The 8 drawings, left to right, top row first: (1) the baker holding a modern smartphone in one hand and staring at it, bored; (2) the baker adoring something up in the sky, both arms folded together at the chest, happy smile; '
        '(3) the baker sitting down facing the viewer, knees bent, arms on the knees, no chair drawn; (4) the baker holding one round loaf of bread in both arms, dreamy smile; (5) the baker walking to the right, calm, side view; '
        '(6) a person of TODAY sitting down facing the viewer, knees bent, arms on the knees, no chair drawn, plain grey hoodie, short dark hair, no cap; '
        '(7) a Roman man in a plain olive green tunic, short dark hair, pointing to the right with one arm, mouth open, trying to find a word; '
        '(8) a Roman man in a plain dull red tunic, short dark hair, side view facing left, holding a bowl out in front with both arms, happy. Do not write the numbers.'),
}


def meta(jid, style):
    return {
        'id': jid, 'type': 'creative', 'risk': 'high', 'repo': 'D:/AI-video', 'builders': ['codex'],
        'gates': [f'python -I tools/ink/check_art.py {EP}/assets/ink/art_manifests/{jid}.json'],
        'protected': ['tools/**', 'engine/**', 'tests/**', 'docs/**', 'package.json', 'package-lock.json', 'tsconfig.json', f'{EP}/assets/ink/art_manifests/**', f'{EP}/script/**', f'{EP}/assets/thumbs_art/**'],
        'context_files': [style, 'videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg'],
        'plan_check': f'{EP}/script/briefs/{jid}.plan_check.md',
    }


def write(jid):
    name, count, style, prompt = SHEETS[jid]
    out, manifest = f'{EP}/assets/ink/sheets/{name}.png', f'{EP}/assets/ink/art_manifests/{jid}.json'
    brief = ROOT / f'{EP}/script/briefs/{jid}.md'
    (ROOT / manifest).write_text(json.dumps({'kind': 'plates', 'files': [out]}), encoding='utf-8')
    brief.write_text(f"""---json
{json.dumps(meta(jid, style))}
---
# Goal
ONE sheet of {count} minimal stick figures for the ep04 explain cards, in the style of the first reference image.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): `{out}`

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM with the context images as STYLE references; image 1 is the look to match. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it next to image 1, and redo (up to 3 times) if: any figure has gloves, fingers, shoes, teeth or shading; limbs are not single thin lines; there are not exactly {count} separate figures; the head size changes; any text appears.

PROMPT:
{prompt}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report what the image shows.
""", encoding='utf-8', newline='\n')
    (ROOT / meta(jid, style)['plan_check']).write_text(f'# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nZen 2026-12-12: card stickman must look like the monk card, not the mascot sheet. Few big poses, no text.\n\nVERDICT: PASS\n', encoding='utf-8', newline='\n')
    print(brief)


if __name__ == '__main__':
    for job in sys.argv[1:] or SHEETS:
        write(job)
