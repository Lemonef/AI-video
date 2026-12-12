"""Write the ep04 CARD baker brief: YOU as a minimal stick figure for explain/interrupt cards (Zen 2026-12-12: the sprites
cut from master_baker.png look degraded, the monk on ep04-copy-mistake.png is the good stickman).
8 big poses per sheet, never 40+: a crowded sheet gives ~200 px figures that go soft on a 1080p card.
Story scenes keep master_baker.png. Run: python tools/ink/card_briefs/ep04_make_card_baker_brief.py"""
import json
import pathlib
import sys

sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[3]
EP = 'videos/pastly-life/04-pompeii-ink'
JID = 'ep04-card-baker-a'
OUT = f'{EP}/assets/ink/sheets/card_baker_a.png'
MANIFEST = f'{EP}/assets/ink/art_manifests/{JID}.json'
BRIEF = f'{EP}/script/briefs/{JID}.md'
POSES = [
    'standing, calm, arms hanging', 'looking up at the sky, head tilted back, small open mouth', 'pointing up with one arm, small smile',
    'shrugging, both arms out', 'running to the right, worried', 'flinching, both arms over the head', 'thinking, one hand line on the chin',
    'seen from behind, looking up',
]
PROMPT = (
    'One 16:9 picture with exactly 8 separate drawings of the SAME stick figure, 2 rows of 4, every figure large (about 40% of the picture height), wide empty white space between them, nothing overlapping. '
    'Draw it in EXACTLY the style of the first reference image (the monk at the desk): minimal stick figure, big perfectly round plain white head, two small solid black dot eyes, one small simple mouth, '
    'arms and legs are single thin black lines, the hands are just the end of the line, the feet are a tiny short black line. One thin clean even black outline. Flat muted colours. '
    'NO gloves, NO fingers, NO sandals or shoes, NO teeth, NO eyelids, NO chubby body, NO shading, NO gradients, NO gloss, NO 3D, NO texture, NO drop shadow, NO mascot look. '
    'The figure is YOU, a young Roman baker: a small soft off-white baker cap, a simple straight knee-length off-white tunic, a flat plain brown apron. Same head size, same body size and same line weight in all 8. '
    'PURE FLAT WHITE background, no floor line, no frame. Absolutely NO text, letters, numbers or logos. The 8 poses, left to right, top row first: '
    + '; '.join(f'({i}) {p}' for i, p in enumerate(POSES, 1)) + '. Do not write the pose numbers.')
META = {
    'id': JID, 'type': 'creative', 'risk': 'high', 'repo': 'D:/AI-video', 'builders': ['codex'],
    'gates': [f'python -I tools/ink/check_art.py {MANIFEST}'],
    'protected': ['tools/**', 'engine/**', 'tests/**', 'docs/**', 'package.json', 'package-lock.json', 'tsconfig.json', f'{EP}/assets/ink/art_manifests/**', f'{EP}/script/**', f'{EP}/assets/thumbs_art/**'],
    'context_files': [f'{EP}/assets/ink/cards/ep04-copy-mistake.png', 'videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg'],
    'plan_check': BRIEF.replace('.md', '.plan_check.md'),
}
TEXT = f"""---json
{json.dumps(META)}
---
# Goal
ONE sheet of the ep04 baker as a minimal stick figure for explain cards, in the style of the monk card.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): `{OUT}`

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM with the context images as STYLE references; image 1 (the monk) is the look to match. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it next to image 1, and redo (up to 3 times) if: any figure has gloves, fingers, shoes, teeth or shading; limbs are not single thin lines; there are not exactly 8 separate figures; the head size changes; any text appears.

PROMPT:
{PROMPT}

# Done when
The file exists and `python -I tools/ink/check_art.py {MANIFEST}` prints OK. Report what the image shows.
"""


def main():
    (ROOT / MANIFEST).write_text(json.dumps({'kind': 'plates', 'files': [OUT]}), encoding='utf-8')
    (ROOT / BRIEF).write_text(TEXT, encoding='utf-8', newline='\n')
    digest = plan_check_hash(ROOT / BRIEF)
    (ROOT / META['plan_check']).write_text(f'# Plan check: {JID}\nbrief-sha256: {digest}\n\nZen 2026-12-12: card stickman must look like the monk card, not the mascot sheet. 8 big poses, no text.\n\nVERDICT: PASS\n', encoding='utf-8', newline='\n')
    print(BRIEF)


if __name__ == '__main__':
    main()
