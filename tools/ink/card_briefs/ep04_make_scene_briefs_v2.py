"""ep04 story scenes v2 in the ep03 scene look (graded ink, shading, depth, full set).

v1 (ep04_make_scene_briefs.py) used the flat white explain-card style for story scenes; Zen 12-12: "this is way worse".
Style text below = the approved ep03 scene briefs (ep03-scene-m1b-door-held.md). Writes to assets/ink/scenes_v2/ so v1 stays.
Run: python tools/ink/card_briefs/ep04_make_scene_briefs_v2.py   [keys...]  (Zen OKed the look 12-12 13:3x on s03 + s13)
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
# Style images = ONLY scenes Zen named good (12-12 13:58: bakery + Pliny "ok, the rest bad"). Both were drawn with the calm wording below.
# The "LIGHT IS THE STAR" + surface-detail wording (13:50-13:58) gave 2x bright orange and the roughest surfaces: rejected, do not bring back.
S03, S13 = f'{EP}/assets/ink/scenes_v2/s03-door-eruption.png', f'{EP}/assets/ink/scenes_v2/s13-bakery-dark.png'
S66 = f'{EP}/assets/ink/scenes_v2/s66-pliny-shore.png'
STYLE = [S13, S66]
PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/assets/ink/sheets/**", f"{EP}/assets/ink/cards/**",
             f"{EP}/assets/ink/scenes/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

LOOK = ("Hand-inked storybook illustration, thick charcoal outlines, soft cel shading with a clear light side and shadow side on "
        "every figure, wall and object, muted desaturated vintage palette, clean crisp ink lines, smooth flat colour fills with ONE simple shadow shape each: no stipple, no hatching, no scratchy texture, no grain. The set FILLS THE "
        "WHOLE FRAME edge to edge: real walls, floor, ceiling or sky, never a blank or white background. Three depth layers: a "
        "darker FOREGROUND object cut off by the frame edge, the action in the MIDDLE, a detailed BACKGROUND. Every figure and "
        "object casts a soft contact shadow. Small lived-in props everywhere, each readable. Place: Pompeii, Roman town, 79 AD. COMPOSITION: a WIDE shot of one connected place that opens up behind the action. The main figure stands in the middle distance, about half the frame height, with open floor and air on every side, never pressed against the frame edge. The figure is BUSY with something or looks at the thing that matters, never posing for the viewer. Walls run away into the depth; no big flat front-on wall in the middle. "
        "BODY: every figure reads at a glance from its outline alone: both arms and both legs separate and visible, weight on flat feet, "
        "body leaning or turning with the action, face matching the moment. NO folded arms, NO crossed legs, NO hands on hips, NO stock "
        "smile at the camera. ")
BAKER_CUE = ("YOU (the baker) = copy the character sheet exactly: big round white head, puffy white cap, off-white tunic, brown belt, "
        "brown apron, thin solid BLACK arms and BLACK legs, white gloves, brown sandals. ")
ROMAN_CUE = ("ROMANS = same drawing style as the baker: big round white head, two black dot eyes, simple mouth, thin solid BLACK arms "
             "and BLACK legs, plain knee-length tunic in a muted colour (cream, olive, dull red, slate blue) with a thin belt, brown "
             "sandals, hair or headscarf different on each; NO baker cap, NO apron. ")
EMPTY_CUE = "An EMPTY place: NO people, NO faces, NO silhouettes anywhere. "
BAKERY = ("The room is the SAME bakery as the bakery reference image: purple-grey cracked plaster with a dull red lower band, dark ceiling "
          "beams, domed brick oven, loaf shelves, terracotta jars. ")
BEFORE = ("STORY TIME: a normal day BEFORE the eruption. The mountain, if seen, is a calm green hill: NO smoke, NO ash, NO falling stones. ")
SHELF = ("one thick wooden plank shelf on two wooden brackets, on the cracked purple-grey plaster bakery wall, holding exactly four plain "
         "terracotta cups without handles")
AVOID = ("AVOID: flat clipart look, blank or pale empty background, floating objects, missing shadows, orange glow over everything, strong saturated colours, busy rough textures, crowded clutter, "
         "bright cheerful colours, lava rivers, tomatoes, glass windows, photoreal, 3D render, glossy shine, bloom, text, letters, numbers, gore.")

SCENES = {
 's03-door-eruption': ("the mountain is exploding, the road out is wide open, and you stay",
   "LIGHT: dim violet-grey ash daylight over everything, one small warm glow from the oven inside the shop, a small dull red glow at the crater. "
   "CAMERA: wide, eye level, from the bakery's open front terrace looking out over the town. ACTION: exactly 1 figure, YOU, left of the middle, "
   "seen from the side and slightly behind, holding a wooden tray of fresh round loaves, head turned up to the mountain, standing still. On the "
   "right the mountain is BIG, a third of the frame wide, with an enormous dark ash column that spreads flat over the town, rocks flying, "
   "slope plain dark, NO lava streams. A wide empty paved road leads from the terrace down to the open town gate and out into the hills. SET: "
   "on the left the bakery front runs away into the depth: awning, stone counter with loaves, glimpse of the domed oven; low terrace wall with "
   "potted laurel, jars, a basket, flour sacks; below, tiled roofs, columns, an abandoned handcart on the road. FOREGROUND: a dark beam and "
   "hanging olive branch cut off by the top left edge, a jar cut off by the bottom left corner."),
 's03b-inside-out': ("the mountain is exploding, the road out is wide open, and you stay",
   "LIGHT: dark warm room, oven and one oil lamp on the left, dim violet-grey ash daylight coming in from outside. CAMERA: wide, eye level, from "
   "the back of the bakery looking out through its wide open front. ACTION: exactly 1 figure, YOU, in the middle left at the heavy wooden work "
   "table, hands still in the dough, head turned to look out over the shoulder, worried eyebrows, small open mouth. Outside the wide opening, "
   "big in the right half of the picture: the empty paved road running to the open town gate, tiled roofs, and above them the exploding "
   "mountain with an enormous dark ash column, small dull red glow at the crater, rocks flying, NO lava streams. SET: domed brick oven, loaf "
   "shelves, ceiling beams with hanging baskets, flour sacks, jars, a wooden peel, flour on the stone floor. FOREGROUND: a big clay jar cut "
   "off by the bottom right edge."),
 's13-bakery-dark': ("before sunrise, at work, donkeys, millstones",
   "LIGHT: deep night before dawn, dark blue-brown room; one small clay oil lamp on the table and the dull orange mouth of the "
   "oven light the near sides of things, the corners fall into shadow. CAMERA: eye level, three-quarter view into a deep room. "
   "ACTION: exactly 1 figure, YOU, in the middle left, half the frame height, kneading dough at a heavy wooden table with a sleepy "
   "half-closed-eyes face; behind, two grey donkeys in harness turn two tall hourglass-shaped stone mills. SET: rough stone and "
   "plaster walls, ceiling beams with hanging baskets, flour sacks, shelves of round loaves, water jars, a wooden peel against a "
   "domed brick oven, flour on the floor, straw by the donkeys, a small window with a dark blue sky and one star. FOREGROUND: a "
   "stack of flour sacks cut off by the bottom left edge."),
 's17-cups-shelf': ("the floor shivers under your feet, the cups on the shelf rattle",
   "LIGHT: dim early morning, warm oven glow from the left, cool blue-grey light from the right. CAMERA: eye level, medium shot, YOU from "
   "head to sandals on the left, the shelf at head height on the right. ACTION: exactly 1 figure, YOU, floury gloves held out for balance, "
   f"looking DOWN at the floor with a puzzled frown; {SHELF}, all rattling, short black shake lines beside each cup and beside the "
   "sandals. SET: work table edge with dough, flour puffing off the table, hanging basket swinging, sacks, jars. FOREGROUND: a dark "
   "basket of loaves cut off by the bottom left edge."),
 's18-cups-tip': ("just a little",
   f"LIGHT: warm oven glow from the left, deep shadow under the shelf. CAMERA: tight close-up, the shelf fills the frame. ACTION: {SHELF}; "
   "short black shake lines beside them, the cup at the right end is tipping over the edge, a little flour dust falling from the shelf. "
   "SET: behind, out of the light, a string of garlic and part of a loaf shelf. FOREGROUND: the dark round shoulder of a jar cut off by "
   "the bottom left corner."),
 's21-street-work': ("the ground shakes so often that nobody bothers",
   "LIGHT: warm low morning sun from the left, long clear shadows across the street, pale blue-grey sky. CAMERA: eye level down a narrow "
   "Pompeii street. ACTION: exactly 3 ROMANS, all calmly busy and NOT looking at the ground: one sweeping a doorstep, one carrying a jar on "
   "the shoulder, one selling round loaves over a stone counter; small black shake lines at the paving and at a wobbling stack of bowls. "
   "SET: big stepping stones across the road, cart ruts, shop fronts with awnings, cracked plaster with dull red lower band, a wooden "
   "prop holding up one cracked wall, a street fountain, the green mountain small at the end of the street. FOREGROUND: a dark cart "
   "wheel cut off by the bottom right edge."),
 's33-jar-stare': ("do not drink from the jar by the laundry",
   "LIGHT: hard midday sun from the right, YOU half in the shade of an awning. CAMERA: low, close behind the jar. ACTION: exactly 1 figure, "
   "YOU, leaning back with hands up, staring with narrowed very suspicious eyes at ONE big clay amphora standing alone by a doorway, one "
   "sweat drop on the head, two flies and thin wavy smell lines above the jar mouth. SET: the street outside a Roman laundry: wet togas "
   "hanging on lines, a stone wash tub, a wooden bucket, puddles, plaster wall with dull red lower band. FOREGROUND: the edge of a "
   "hanging cream cloth cut off by the top left edge."),
 's51-door-shrug': ("and you don't have to take my word for it",
   "LIGHT: late morning sun, YOU lit from the right, the inside of the bakery dark and warm behind. CAMERA: eye level, YOU big on the left. "
   "ACTION: exactly 1 figure, YOU, in the bakery doorway, shrugging at the viewer with both palms up and a small knowing smile. SET: the "
   "street falls away to the right between tiled roofs and opens to a wide calm slate-blue bay, with far hills on the other side and two "
   "small sailing boats; olive branch, shutters, jars, a basket of loaves by the door. FOREGROUND: a big clay jar cut off by the bottom right edge."),
 's60-pulling-loaves': ("your day goes sideways",
   "LIGHT: strong orange oven light on YOU from the left, warm daylight through a small window, deep corners. CAMERA: eye level, close. "
   "ACTION: exactly 1 figure, YOU, happy closed-eye smile, sliding three round scored loaves out of the glowing domed oven on a long wooden "
   "peel, steam curling up. SET: a cooling rack full of round loaves, hanging baskets, flour on the floor, sacks, cups on a shelf; in the "
   "window the calm green mountain. FOREGROUND: a big basket of loaves cut off by the bottom right edge."),
 's63-street-lookup': ("you run outside, everyone's outside",
   "LIGHT: afternoon sun going dim, a huge cold shadow sliding over the far half of the street. CAMERA: from slightly above, looking down the "
   "street to the mountain. ACTION: exactly 6 figures: YOU in front, and 5 ROMANS spread at different distances, all frozen, heads tilted "
   "up, mouths open; one ROMAN points up. Above the roofs at the end of the street a giant grey column of ash shoots up from the mountain "
   "and starts to spread at the top, still blue-grey sky at the sides. SET: dropped broom, dropped basket with rolling loaves, stepping "
   "stones, awnings, shutters, tiled roofs. FOREGROUND: a dark awning edge cut off by the top left corner."),
 's66-pliny-shore': ("across the bay, young Pliny sees it too: it looks like a pine tree",
   "LIGHT: soft grey afternoon, the boy lit from the left, the far shore hazy. CAMERA: wide, from behind and beside the boy. ACTION: exactly "
   "1 ROMAN, a teenage boy with short brown hair and a cream tunic, standing on a stone terrace on the left with a scroll hanging from one "
   "hand, staring across the water. Far across a wide calm bay, on the right, a mountain with a tall straight grey ash column spreading "
   "into flat branches at the top, shaped like an umbrella pine tree; its reflection in the water. SET: villa terrace with columns, a "
   "stone bench with scrolls, potted laurel, a small moored boat below. FOREGROUND: a dark pine branch cut off by the top left edge."),
 's75-family-leave': ("they grab the kids, a bag of coins, a cooking pot, and they go",
   "LIGHT: gloomy brown-grey light, a warm lamp left burning in the open doorway behind them. CAMERA: eye level from across the street. "
   "ACTION: exactly 4 ROMANS, a family hurrying to the right: a mother pulling a small child by the hand, a father with a bundle on the "
   "back and a cooking pot under one arm, a second small child hugging a little coin bag; worried eyebrows, small open mouths, nobody "
   "smiles, the father looks back over the shoulder. SET: their open house door, a spilled stool, scattered clothes, shutters, stepping "
   "stones, a dark ash cloud rolling over the rooftops. FOREGROUND: a dark fountain edge cut off by the bottom left corner."),
 's89-road-stones': ("many people do leave, walking out through the stones",
   "LIGHT: almost dark in the afternoon, thick grey air, one small oil lantern carried in the line gives the only warm light. CAMERA: low, "
   "from the roadside. ACTION: exactly 5 ROMANS in a loose line walking away to the right, hunched, cloths held over their mouths, bundles "
   "on their backs; small pale stones falling everywhere and bouncing. SET: a paved Roman road out of the town gate, pale stones already "
   "ankle deep, roadside stone tombs, cypress trees bent under ash, an abandoned cart. FOREGROUND: a dark stone milestone without any "
   "writing cut off by the bottom left edge."),
 's103-window-stones': ("the stones turn grey and keep falling",
   "LIGHT: dark room, one small oil lamp on the window ledge, dead grey light outside. CAMERA: from inside the bakery, straight at a "
   "square window opening without glass. ACTION: grey stones are piled up outside to the middle of the opening and spill over the ledge "
   "onto the floor; more grey stones fall outside like heavy rain. SET: open wooden shutters, cracked plaster, a loaf and a bowl on the "
   "ledge half covered by stones, a garlic string. FOREGROUND: the dark edge of the work table with a cold lump of dough, cut off by the "
   "bottom edge."),
 's108-beam-look': ("then you hear the roof",
   "LIGHT: one oil lamp on the table lights YOU from below, the ceiling is in deep shadow. CAMERA: from high up near the beam, looking down "
   "past it at YOU. ACTION: exactly 1 figure, YOU, standing still with the head tilted straight up, wide worried eyes, small tight mouth, "
   "hands half raised; dust trickles from a huge sagging wooden beam that crosses the top of the frame. SET: oven gone dark with a few "
   "embers, loaf shelves, grey stones spilled in at the window, jars. FOREGROUND: the thick beam itself, dark, crossing the top edge."),
 's109-beam-crack': ("that creak is fine, that creak is totally fine",
   "LIGHT: weak lamp light from below, black gaps between the roof boards. CAMERA: tight close-up from below. ACTION: one thick wooden "
   "ceiling beam bends down in the middle with ONE long jagged black crack, splinters sticking out, dust and three small grey stones "
   "falling through the gaps. SET: roof boards pressed down by the weight above, a rope and a hanging basket tilted to one side, cracked "
   "plaster where the beam meets the wall. FOREGROUND: a dark second beam cut off by the top right corner."),
 's116-lamp-sit': ("if the roof holds till morning, we walk out at sunrise",
   "LIGHT: night, ONE small oil lamp on the floor is the only light, warm on the faces, big shadows on the wall behind. CAMERA: low, at "
   "floor level. ACTION: exactly 3 figures sitting on the floor around the lamp hugging their knees: YOU in the middle, one ROMAN on "
   "each side, tired worried faces, one looks up at the ceiling. SET: dead oven, loaf shelves, the window blocked by grey stones, dust "
   "on everything, a jug and a torn loaf beside the lamp, a wooden prop holding up the beam. FOREGROUND: a dark flour sack cut off by the "
   "bottom right edge."),
 's118-night-heap': ("you've got a few hours left, and you don't know it",
   "LIGHT: black-blue night, dim red glow far off behind the ash cloud, ONE tiny warm window light. CAMERA: wide and high over the "
   "street, the town looks small and buried. ACTION: the bakery half buried: grey stones heaped up to the top of its door and the "
   "window ledges, roof tiles sagging under stones, the one lit window just above the heap; stones still falling. SET: the whole street "
   "filled with grey stones, other roofs broken in, the top of a buried cart and an awning pole sticking out, the dark mountain behind. "
   "FOREGROUND: a dark broken roof edge with tiles cut off by the bottom left corner."),
 's119-dawn-cups': ("early the next morning, the ground trembles again",
   f"LIGHT: weak cold grey dawn from the right, no oven glow at all. CAMERA: tight close-up, the shelf fills the frame. ACTION: {SHELF}; "
   "everything covered in a layer of grey ash dust, one cup lying on its side, the other three rattling, short black shake lines beside "
   "them, dust falling off the shelf edge. SET: new long cracks in the plaster, a few small grey stones on the shelf, garlic string grey "
   "with dust. FOREGROUND: the dark round shoulder of a jar cut off by the bottom left corner."),
 's162-pillow-door': ("do you grab a pillow and walk, or do you wait it out?",
   "LIGHT: warm lamp light from the bakery behind YOU, cold dark grey street in front. CAMERA: three-quarter view from inside the street, YOU "
   "big on the left in the doorway. ACTION: exactly 1 figure, YOU, hugging a fat cream pillow with both arms, biting the lip, eyes looking "
   "out along the street, undecided. SET: pale stones knee deep in the street and falling, a trail of footprints leading away to the right "
   "to the town gate, abandoned cart, broken awning, black sky. FOREGROUND: a dark jar half filled with stones cut off by the bottom right edge."),
}
# cues per scene: who is drawn, whether it is before the bang, whether it plays in the bakery room
WHO = {'s18-cups-tip': 'E', 's21-street-work': 'R', 's63-street-lookup': 'BR', 's66-pliny-shore': 'R', 's75-family-leave': 'R',
       's89-road-stones': 'R', 's103-window-stones': 'E', 's109-beam-crack': 'E', 's116-lamp-sit': 'BR', 's118-night-heap': 'E',
       's119-dawn-cups': 'E'}   # default 'B' = baker only
IS_BEFORE = {'s13-bakery-dark', 's17-cups-shelf', 's18-cups-tip', 's21-street-work', 's33-jar-stare', 's51-door-shrug', 's60-pulling-loaves'}
# Redraws that keep an existing composition: the old PNG goes in as LAYOUT only.
# s03: the old layout went through 5 colour fixes and Zen still said "middle look bad" (12-12 14:0x), so it is dropped.
LAYOUT = {}
IN_BAKERY = {'s03b-inside-out', 's17-cups-shelf', 's18-cups-tip', 's60-pulling-loaves', 's103-window-stones', 's108-beam-look', 's109-beam-crack',
             's116-lamp-sit', 's119-dawn-cups'}

for key, (vo, scene) in SCENES.items():
    if sys.argv[1:] and key not in sys.argv[1:]:
        continue
    jid = f'ep04-scene2-{key}'
    out = f'{EP}/assets/ink/scenes_v2/{key}.png'
    who = WHO.get(key, 'B')
    cues = ((BAKER_CUE if 'B' in who else '') + (ROMAN_CUE if 'R' in who else '') + (EMPTY_CUE if 'E' in who else '')
            + (BAKERY if key in IN_BAKERY else '') + (BEFORE if key in IS_BEFORE else '') + 'Wide 16:9.')
    identity = f'- CHARACTER IDENTITY: {BAKER}\n' if 'B' in who else ''
    layout = (f'- LAYOUT (keep this camera, pose and placing of things, but REDRAW it from zero in the calm colours and clean surfaces of '
              f'the STYLE MATCH images; this one is too orange and too rough): {LAYOUT[key]}\n' if key in LAYOUT else '')
    place = 'the people, pose or camera' + (', but DO keep the same bakery room as the first image' if key in IN_BAKERY else ' or place')
    manifest = f'{EP}/assets/ink/art_manifests/{jid}.json'
    brief = REPO / EP / 'script/briefs' / f'{jid}.md'
    plan = brief.with_suffix('.plan_check.md')
    front = {"id": jid, "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"],
             "gates": [f"python -I tools/ink/check_art.py {manifest}"], "protected": PROTECTED,
             "context_files": ([BAKER] if 'B' in who else []) + STYLE + ([LAYOUT[key]] if key in LAYOUT else []), "plan_check": f"{EP}/script/briefs/{plan.name}"}
    body = f"""# Goal
ONE story scene for ep04 (Pompeii), VO: "{vo}". It must look like the next episode of the SAME show as the two STYLE MATCH scenes: same ink, shading, depth and richness.

# Files
- {'MODIFY' if key in LAYOUT else 'NEW'} `{out}`

# Steps
Use your built-in image generation tool, 16:9, never below 1672x941. Pass these images to it:
{identity}- STYLE MATCH (copy line weight, shading, grading, depth, amount of set detail; NOT {place}): {STYLE[0]} and {STYLE[1]}
{layout}The diff may hold ONLY the scene PNG: never save comparison sheets or scratch files in the repo.
Send the PROMPT verbatim, save the PNG at the exact path, then put it next to the two STYLE MATCH images and LOOK. Redo (up to 3 times) if it is more orange or rougher than they are, if it is flatter, paler or emptier than they are, if the main figure is taller than 60% of the frame, squeezed against an edge or posing at the viewer, if arms or legs are tangled, crossed or look broken, if the face does not fit the moment, if any background is blank, if a figure has no shadow, if walls or stone look scratchy or stippled, if the baker does not match the sheet (arms and legs must be BLACK), if the figure count is wrong, or if any text appears.

PROMPT:
{LOOK}{cues}
{scene}
{AVOID}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report how it compares with the two style images.
"""
    brief.write_text('---json\n' + json.dumps(front) + '\n---\n' + body, encoding='utf-8', newline='\n')
    (REPO / manifest).write_text(json.dumps({"kind": "plates", "files": [out]}) + '\n', encoding='utf-8')
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nRedo after Zen 12-12 'way worse': ep03 scene look, full set, shading, depth.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
