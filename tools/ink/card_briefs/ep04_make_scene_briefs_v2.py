"""ep04 story scenes v2 in the ep03 scene look (graded ink, shading, depth, full set).

v1 (ep04_make_scene_briefs.py) used the flat white explain-card style for story scenes; Zen 12-12: "this is way worse".
Style text below = the approved ep03 scene briefs (ep03-scene-m1b-door-held.md). Writes to assets/ink/scenes_v2/ so v1 stays.
Run: python tools/ink/card_briefs/ep04_make_scene_briefs_v2.py   (only the proof scenes until Zen OKs the look)
"""
import json
import sys
from pathlib import Path
sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash, load_brief  # noqa: E402

REPO = Path('D:/AI-video')
EP = 'videos/pastly-life/04-pompeii-ink'
EP3 = 'videos/pastly-life/03-brinksmat-ink/assets/ink/scenes'
BAKER = f'{EP}/assets/ink/sheets/master_baker.png'
# s03 attempt 2 = closest to ep03 (clean fills, black limbs); attempts without it drifted into stipple and hatching.
STYLE = [f'{EP}/assets/ink/scenes_v2/s03-door-eruption.png', f'{EP3}/m2e_gold_reveal.png']
PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/assets/ink/sheets/**", f"{EP}/assets/ink/cards/**",
             f"{EP}/assets/ink/scenes/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

LOOK = ("Hand-inked storybook illustration, thick charcoal outlines, soft cel shading with a clear light side and shadow side on "
        "every figure, wall and object, muted desaturated vintage palette, clean crisp ink lines, smooth flat colour fills with ONE simple shadow shape each: no stipple, no hatching, no scratchy texture, no grain. The set FILLS THE "
        "WHOLE FRAME edge to edge: real walls, floor, ceiling or sky, never a blank or white background. Three depth layers: a "
        "darker FOREGROUND object cut off by the frame edge, the action in the MIDDLE, a detailed BACKGROUND. Every figure and "
        "object casts a soft contact shadow. Small lived-in props everywhere, each readable. Place: Pompeii, Roman town, 79 AD. "
        "YOU (the baker) = copy the character sheet exactly: big round white head, puffy white cap, off-white tunic, brown belt, "
        "brown apron, thin solid BLACK arms and BLACK legs, white gloves, brown sandals. Wide 16:9.")
AVOID = ("AVOID: flat clipart look, blank or pale empty background, floating objects, missing shadows, everything evenly lit, "
         "bright cheerful colours, photoreal, 3D render, glossy shine, bloom, text, letters, numbers, gore.")

SCENES = {
 's03-door-eruption': ("the mountain is exploding, the road out is wide open, and you stay",
   "LIGHT: the sky is dark slate grey and brown with ash, the whole town in gloomy shade; the only warm light is the bakery oven "
   "behind YOU and a dull red-orange glow at the crater. CAMERA: low eye level from the street, the bakery doorway close on the left, "
   "the paved street running away to the right. ACTION: exactly 1 figure, YOU, big (half the frame height), leaning in the "
   "doorway with arms folded and a calm small smile, looking at the viewer, while behind the town Mount Vesuvius explodes: an "
   "enormous dark ash column with heavy shaded billows fills the sky and spreads over the whole top of the frame, rocks flying. "
   "SET: worn plaster walls with dull red lower band and cracks, clay roof tiles, wooden shutters, shop awning, stepping stones, "
   "cart ruts, dropped basket and spilled fruit, an abandoned handcart, jars by the door, loaves on a shelf inside. FOREGROUND: "
   "a big clay amphora cut off by the bottom right edge."),
 's13-bakery-dark': ("before sunrise, at work, donkeys, millstones",
   "LIGHT: deep night before dawn, dark blue-brown room; one small clay oil lamp on the table and the dull orange mouth of the "
   "oven light the near sides of things, the corners fall into shadow. CAMERA: eye level, three-quarter view into a deep room. "
   "ACTION: exactly 1 figure, YOU, in the middle left, half the frame height, kneading dough at a heavy wooden table with a sleepy "
   "half-closed-eyes face; behind, two grey donkeys in harness turn two tall hourglass-shaped stone mills. SET: rough stone and "
   "plaster walls, ceiling beams with hanging baskets, flour sacks, shelves of round loaves, water jars, a wooden peel against a "
   "domed brick oven, flour on the floor, straw by the donkeys, a small window with a dark blue sky and one star. FOREGROUND: a "
   "stack of flour sacks cut off by the bottom left edge."),
}

for key, (vo, scene) in SCENES.items():
    if sys.argv[1:] and key not in sys.argv[1:]:
        continue
    jid = f'ep04-scene2-{key}'
    out = f'{EP}/assets/ink/scenes_v2/{key}.png'
    manifest = f'{EP}/assets/ink/art_manifests/{jid}.json'
    brief = REPO / EP / 'script/briefs' / f'{jid}.md'
    plan = brief.with_suffix('.plan_check.md')
    front = {"id": jid, "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"],
             "gates": [f"python -I tools/ink/check_art.py {manifest}"], "protected": PROTECTED,
             "context_files": [BAKER] + STYLE, "plan_check": f"{EP}/script/briefs/{plan.name}"}
    body = f"""# Goal
ONE story scene for ep04 (Pompeii), VO: "{vo}". It must look like the next episode of the SAME show as the two STYLE MATCH scenes: same ink, shading, depth and richness.

# Files
- NEW `{out}`

# Steps
Use your built-in image generation tool, 16:9, never below 1672x941. Pass these images to it:
- CHARACTER IDENTITY: {BAKER}
- STYLE MATCH (copy line weight, shading, grading, depth, amount of set detail; NOT the people, place or objects): {STYLE[0]} and {STYLE[1]}
The diff may hold ONLY the scene PNG: never save comparison sheets or scratch files in the repo.
Send the PROMPT verbatim, save the PNG at the exact path, then put it next to the two STYLE MATCH images and LOOK. Redo (up to 3 times) if it is flatter, paler, emptier or less shaded than they are, if any background is blank, if a figure has no shadow, if walls or stone look scratchy or stippled, if the baker does not match the sheet (arms and legs must be BLACK), if the figure count is wrong, or if any text appears.

PROMPT:
{LOOK}
{scene}
{AVOID}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report how it compares with the two style images.
"""
    brief.write_text('---json\n' + json.dumps(front) + '\n---\n' + body, encoding='utf-8', newline='\n')
    (REPO / manifest).write_text(json.dumps({"kind": "plates", "files": [out]}) + '\n', encoding='utf-8')
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nRedo after Zen 12-12 'way worse': ep03 scene look, full set, shading, depth.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
