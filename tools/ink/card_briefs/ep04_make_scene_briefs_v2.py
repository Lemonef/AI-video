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
STYLE_IN, STYLE_OUT = [S13, S66], [S03, S66]   # bakery-room scenes / outdoor scenes
PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/assets/ink/sheets/**", f"{EP}/assets/ink/cards/**",
             f"{EP}/assets/ink/scenes/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

LOOK = ("Hand-inked storybook illustration, thick charcoal outlines, soft cel shading with a clear light side and shadow side on "
        "every figure, wall and object, muted desaturated vintage palette, clean crisp ink lines, smooth flat colour fills with ONE simple shadow shape each: no stipple, no hatching, no scratchy texture, no grain. The set FILLS THE "
        "WHOLE FRAME edge to edge: real walls, floor, ceiling or sky, never a blank or white background. Three depth layers: a "
        "darker FOREGROUND object cut off by the frame edge, the action in the MIDDLE, a detailed BACKGROUND. Every figure and "
        "object casts a soft contact shadow. Small lived-in props everywhere, each readable. Place: Pompeii, Roman town, 79 AD.")
PEOPLE_CUE = (" COMPOSITION: a WIDE shot of one connected place that opens up behind the action. The main figure stands in the middle distance, about half the frame height, with open floor and air on every side, never pressed against the frame edge. The figure is BUSY with something or looks at the thing that matters, never posing for the viewer. Walls run away into the depth; no big flat front-on wall in the middle. "
        "BODY: every figure reads at a glance from its outline alone: both arms and both legs separate and visible, weight on flat feet, "
        "body leaning or turning with the action, face matching the moment. NO folded arms, NO crossed legs, NO hands on hips, NO stock "
        "smile at the camera. ")
BODY_CUE = PEOPLE_CUE[PEOPLE_CUE.index("BODY:"):]
# Zen 12-12 on s60 + s75: "why do i feel like all scene character are at the same depth". Cause: PEOPLE_CUE gives every scene the same
# camera distance. A key in SHOT replaces the COMPOSITION half with its own camera distance; mix close, deep and far over the episode.
SHOT = {
 's75-family-leave': ("A DEEP shot: the family is strung out along the street, so their sizes differ a LOT. The father is nearest the camera, on the right, "
    "cut off at the knees by the bottom edge, about 85% of the frame height, looking back over his shoulder at the others; the mother, holding the small boy by the hand, "
    "is several steps behind him near the middle, she about 45% of the frame height; the girl with the coin bag has only just come out of the house door far back on the left, about 22%, running to catch up."),
 's89-road-stones': ("An EXTREME WIDE shot from high up: the landscape rules the picture. The line of people is tiny, the nearest about 14% of the frame "
    "height and the last ones only dots near the horizon; the road winds from the bottom left corner far into the distance."),
 's108-beam-look': ("A CLOSE-UP from slightly below: the baker's head and shoulders fill about 80% of the frame height, left of the middle, cut off at the chest by the bottom "
    "edge. The sagging beam crosses the top of the picture close to the camera. The room behind is small, far away and simple."),
 's116-lamp-sit': ("An OVER-THE-SHOULDER shot: one ROMAN sits right in front of the camera seen from behind, a big dark shape, head and shoulder only, "
    "cut off by the left and bottom edges, about 80% of the frame height. Beyond that shoulder, clearly smaller (about 40%), sit the baker at the lamp and the second ROMAN further back (about 30%)."),
 's162-pillow-door': ("A shot FROM BEHIND the main figure: the baker stands very near the camera on the left, seen from the back and slightly from the side, cut off at the "
    "hips by the bottom edge, about 85% of the frame height, a fat pillow under one arm. The long empty road runs from there far into the distance and takes the right two thirds of the picture."),
 's60c-boat-houses': ("A WIDE shot from out on the sand, low: the row of stone arches runs away into the depth from the near right to the far left, so the nearest arch is tall "
    "and the last one tiny. The crowd is seen from the front at many sizes: the nearest people about 35% of the frame height, the ones deep inside only heads in the half dark. The open dark sea lies on the left."),
 's60e-awake-dark': ("A shot from HIGH ABOVE, looking almost straight down from the ceiling beams: the baker is small, about 35% of the frame height, lying on a blanket on the floor right of the middle, with a lot of "
    "dark empty floor around. One sagging beam crosses the top left corner very close to the camera."),
}
OBJECT_CUE = (" COMPOSITION: a medium shot of one connected place: the important object is clear and near the middle but takes at most half of the "
              "frame width, the room or street stays readable around and behind it, walls run away into the depth, no big plain wall. ")
BAKER_CUE = ("YOU (the baker) = copy the character sheet exactly: big round white head, puffy white cap, off-white tunic, brown belt, "
        "brown apron, thin solid BLACK arms and BLACK legs, white gloves, brown sandals. ")
ROMAN_CUE = ("ROMANS = same drawing style as the baker: big round white head, two black dot eyes, simple mouth, thin solid BLACK arms "
             "and BLACK legs, plain knee-length tunic in a muted colour (cream, olive, dull red, slate blue) with a thin belt, brown "
             "sandals, hair or headscarf different on each; NO baker cap, NO apron. Check EVERY Roman, also the small far ones: arms and legs are solid BLACK lines from sleeve to glove and from tunic to sandal, "
             "never white or skin coloured; hands are the same white gloves as the baker. ")
EMPTY_CUE = "An EMPTY place: NO people, NO faces, NO silhouettes anywhere. "
BAKERY = ("The room is the SAME bakery as the bakery reference image: purple-grey cracked plaster with a dull red lower band, dark ceiling "
          "beams, domed brick oven, loaf shelves, terracotta jars. ")
BEFORE = ("STORY TIME: a normal day BEFORE the eruption. The mountain, if seen, is a calm green hill: NO smoke, NO ash, NO falling stones. ")
STONES = ("The fallen stones are SMALL light grey pumice pebbles, egg size at most, hundreds of them lying like deep gravel; NEVER boulders or "
          "rocks, and never smooth white snow. ")
SHELF = ("one thick wooden plank shelf on two wooden brackets, on the cracked purple-grey plaster bakery wall, holding exactly four plain "
         "terracotta cups without handles")
AVOID = ("AVOID: a big clay jar or amphora in a bottom corner (the style images have one; do NOT copy it, use only the named FOREGROUND object), flat clipart look, blank or pale empty background, floating objects, missing shadows, orange glow over everything, strong saturated colours, busy rough textures, crowded clutter, "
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
 's17-cups-shelf': ('the floor shivers under your feet, the cups on the shelf rattle',
   'LIGHT: dim early morning, small warm oven glow on the left, cool violet-grey light from the window. CAMERA: wide, eye level, three-quarter view into the bakery, from a different corner than the bakery image. ACTION: exactly 1 figure, YOU, left of the middle, carrying a flour sack in both arms and stopping mid-step, looking down at the floor, puzzled eyebrows, small mouth. Right of the middle a wooden wall shelf with exactly four plain terracotta cups without handles, all rattling, short black shake lines at the cups and at the floor by the sandals. SET: work table with dough, hanging basket swinging, loaf shelves, jars, one donkey in harness behind lifting its head. FOREGROUND: a basket of loaves cut off by the bottom left edge.'),
 's18-cups-tip': ('just a little',
   'LIGHT: small warm glow from the left, cool violet-grey shadow on the right. CAMERA: eye level, along the wall at an angle so the shelf runs away into the depth. ACTION: a wooden wall shelf with exactly four plain terracotta cups without handles, short black shake lines beside them, the nearest cup tipping over the edge. SET: behind it, out of focus of the action but fully drawn: the bakery room with the domed oven, loaf shelf, hanging garlic, a window with dawn sky, the end of the work table with flour. FOREGROUND: the dark round shoulder of a jar cut off by the bottom right corner.'),
 's21-street-work': ('the ground shakes so often that nobody bothers',
   'LIGHT: soft pale morning light, quiet stone and slate colours, long soft shadows. CAMERA: wide, eye level from a street corner. ACTION: exactly 3 ROMANS at different distances, each busy and calm, none looking at the ground: one sweeping a doorstep, one walking with a jar on the shoulder, one laying loaves on a stone counter; short black shake lines at a small stack of bowls on the counter and at the paving. SET: a quiet Pompeii street that opens to a small square, big stepping stones, a stone street fountain, columns, tiled roofs, the calm green mountain big at the end. FOREGROUND: a dark cart wheel cut off by the bottom right edge.'),
 's33-jar-stare': ("do not drink from the jar by the laundry",
   "LIGHT: soft pale midday light, quiet stone colours, YOU half in the shade of an awning. CAMERA: wide, eye level. ACTION: exactly 1 figure, "
   "YOU, leaning back with hands up, staring with narrowed very suspicious eyes at ONE big clay amphora standing alone by a doorway, one "
   "sweat drop on the head, two flies and thin wavy smell lines above the jar mouth. SET: the street outside a Roman laundry: wet togas "
   "hanging on lines, a stone wash tub, a wooden bucket, puddles, plaster wall with dull red lower band. FOREGROUND: the edge of a "
   "hanging cream cloth cut off by the top left edge."),
 's51-door-shrug': ("and you don't have to take my word for it",
   "LIGHT: soft pale late-morning light, calm slate-blue water. CAMERA: wide, eye level on the bakery's open front terrace. ACTION: exactly 1 figure, YOU, left of the middle, half turned to the bay, one hand on the low terrace wall, the other open hand pointing out across the water, raised eyebrows, small knowing smile. SET: on the left the bakery front with awning and a counter of loaves runs into the depth; below, tiled roofs and a small harbour; a wide calm bay with far hills and villas on the other side, two small sailing boats. FOREGROUND: a hanging olive branch cut off by the top left edge, a jar cut off by the bottom right corner."),
 's60-pulling-loaves': ("your day goes sideways",
   "LIGHT: small warm oven glow on the left, soft pale daylight through a small window, violet-grey room. CAMERA: wide, eye level. "
   "ACTION: exactly 1 figure, YOU, happy closed-eye smile, sliding three round scored loaves out of the glowing domed oven on a long wooden "
   "peel, steam curling up. SET: a cooling rack full of round loaves, hanging baskets, flour on the floor, sacks, cups on a shelf; in the "
   "window the calm green mountain. FOREGROUND: a big basket of loaves cut off by the bottom right edge."),
 's63-street-lookup': ("you run outside, everyone's outside",
   "LIGHT: dim violet-grey ash daylight over everything, no sun. CAMERA: wide, eye level, from a street corner. ACTION: exactly 5 figures at clearly different distances with empty paving between them: YOU left of the middle, about half the frame height, flour on the gloves, caught mid-step running out; 4 ROMANS further away: one pointing up, one shading the eyes with a hand, one holding a child's toy cart on a string, one far off by the gate; every head is tilted up to the mountain, mouths open. On the right the mountain is BIG with an enormous dark ash column spreading flat over the town. SET: bakery front on the left running into the depth, columns, tiled roofs, stepping stones, one dropped basket with loaves. FOREGROUND: a dark awning edge cut off by the top left corner."),
 's66-pliny-shore': ("across the bay, young Pliny sees it too: it looks like a pine tree",
   "LIGHT: soft grey afternoon, the boy lit from the left, the far shore hazy. CAMERA: wide, from behind and beside the boy. ACTION: exactly "
   "1 ROMAN, a teenage boy with short brown hair and a cream tunic, standing on a stone terrace on the left with a scroll hanging from one "
   "hand, staring across the water. Far across a wide calm bay, on the right, a mountain with a tall straight grey ash column spreading "
   "into flat branches at the top, shaped like an umbrella pine tree; its reflection in the water. SET: villa terrace with columns, a "
   "stone bench with scrolls, potted laurel, a small moored boat below. FOREGROUND: a dark pine branch cut off by the top left edge."),
 's75-family-leave': ("they grab the kids, a bag of coins, a cooking pot, and they go",
   "LIGHT: gloomy brown-grey light, a warm lamp left burning in the open doorway behind them. CAMERA: low eye level in the middle of the street, looking along it. "
   "ACTION: exactly 4 ROMANS, a family hurrying towards the camera and past it to the right: a mother pulling a small child by the hand, a father with a bundle on the "
   "back and a cooking pot under one arm, a second small child hugging a little coin bag; worried eyebrows, small open mouths, nobody "
   "smiles, the father looks back over the shoulder. SET: their open house door, a spilled stool, scattered clothes, shutters, stepping "
   "stones, a dark ash cloud rolling over the rooftops. FOREGROUND: a dark fountain edge cut off by the bottom left corner."),
 's89-road-stones': ("many people do leave, walking out through the stones",
   STONES + "LIGHT: almost dark in the afternoon, thick grey air, one small oil lantern carried in the line gives the only warm light. CAMERA: high, from a "
   "hill beside the road, looking AWAY from the volcano towards low open hills and the sea: the mountain is behind the camera and is NOT in the picture. ACTION: a long thin line of about 12 tiny ROMANS walking away along the road into the distance, hunched, bundles "
   "on their backs; small pale stones falling everywhere and bouncing. SET: the town gate and walls small at the near left, a paved Roman road leading away from them, small pebbles already "
   "ankle deep, roadside stone tombs, cypress trees bent under ash, an abandoned cart. FOREGROUND: a dark stone milestone without any "
   "writing cut off by the bottom left edge."),
 's103-window-stones': ("the stones turn grey and keep falling",
   "LIGHT: dark room, one small oil lamp on the window ledge, dead grey light outside. CAMERA: from inside the bakery, straight at a "
   "square window opening without glass. ACTION: a deep drift of hundreds of SMALL light grey stones, pebble to egg size, every single stone much smaller "
   "than the loaf, like a gravel heap and never boulders, is piled up outside to the middle of the opening and spills over the ledge "
   "onto the floor; more of the same small stones fall outside like heavy rain. SET: open wooden shutters, cracked plaster, a loaf and a bowl on the "
   "ledge half covered by stones, a garlic string. FOREGROUND: the dark edge of the work table with a cold lump of dough, cut off by the "
   "bottom edge."),
 's108-beam-look': ('then you hear the roof',
   'LIGHT: dark violet-grey room, one oil lamp on the table is the only warm light. CAMERA: close, slightly below the face. ACTION: exactly 1 figure, YOU, head tilted up, eyes rolled up to the ceiling, worried eyebrows, small tight open mouth, one gloved hand raised near the chest, a little dust landing on the cap. Above, one huge old ceiling beam sags in the middle and a thin stream of dust falls from it. SET: oven gone dark with a few embers, loaf shelves, grey stones spilled in through the window, jars, a hanging basket tilted to one side. FOREGROUND: a flour sack cut off by the bottom left edge.'),
 's109-beam-crack': ('that creak is fine, that creak is totally fine',
   'STORY TIME: deep in the disaster, not a normal day: the oven is DEAD and black inside with no fire and no bread in it, and the window is blocked to the top by small grey stones so NO sky is visible. LIGHT: ONE oil lamp on the floor out of frame gives weak warm light from below left, cool violet-grey dark above. CAMERA: looking up at an angle along the ceiling into the depth of the room. ACTION: one huge old ceiling beam bends down in the middle with ONE long jagged black crack, a few splinters, dust and three small grey stones falling. SET: the other beams in a row behind it, roof boards, a tilted hanging basket, the top of the dark dead oven and half-empty dusty loaf shelves below. FOREGROUND: the dark end of another beam cut off by the top right corner.'),
 's116-lamp-sit': ("if the roof holds till morning, we walk out at sunrise",
   "LIGHT: night, ONE small oil lamp on the floor is the only light, warm on the faces, big shadows on the wall behind. CAMERA: low, "
   "over the shoulder of the nearest person. ACTION: exactly 3 figures sitting on the floor around the lamp: the nearest ROMAN seen from behind, YOU facing us holding both hands to the lamp, "
   "the second ROMAN further back against the wall looking up at the ceiling, tired worried faces. SET: dead oven, loaf shelves, the window blocked by grey stones, dust "
   "on everything, a jug and a torn loaf beside the lamp, a wooden prop holding up the beam. FOREGROUND: a dark flour sack cut off by the "
   "bottom right edge."),
 's118-night-heap': ("you've got a few hours left, and you don't know it",
   STONES + "LIGHT: black-blue night, dim red glow far off behind the ash cloud, ONE tiny warm window light. CAMERA: wide and high over the "
   "street, the town looks small and buried. ACTION: the bakery half buried: a deep slope of these pebbles heaped up to the top of its door and the "
   "window ledges, roof tiles sagging under stones, the one lit window just above the heap; stones still falling. SET: the whole street "
   "filled knee to door deep with the same pebbles, other roofs broken in, the top of a buried cart and an awning pole sticking out, the dark mountain behind. "
   "FOREGROUND: a dark broken roof edge with tiles cut off by the bottom left corner."),
 's119-dawn-cups': ('early the next morning, the ground trembles again',
   'LIGHT: weak cold grey dawn from a window half blocked by grey stones, no oven glow at all. CAMERA: eye level, along the wall at an angle, the SAME shelf and angle as in a calm morning scene. ACTION: a wooden wall shelf with exactly four plain terracotta cups without handles under a thin layer of grey ash dust, one cup lying on its side, the others rattling, short black shake lines beside them. SET: behind it the cold bakery room fully drawn: dead domed oven, loaf shelf, work table, all grey with dust, small heaps of grey stones on the floor. FOREGROUND: the dark corner of the work table with a tipped-over cup, cut off by the bottom right corner.'),
 's162-pillow-door': ('do you grab a pillow and walk, or do you wait it out?',
   "LIGHT: small warm lamp light inside the bakery on the left, cold violet-grey ash daylight outside. CAMERA: right behind the baker in the bakery doorway, looking out over the front terrace, same place as the first eruption scene. ACTION: exactly 1 figure, YOU, a fat cream pillow under one arm, the other hand on the door post, head turned enough to show one eye, an unsure eyebrow and a small tight mouth. SET: the road to the town gate under ankle-deep pale stones with one line of footprints leading away, stones falling, abandoned handcart, torn awning, jars half filled with stones, the dark ash cloud over everything. FOREGROUND: a dark hanging olive branch cut off by the top left edge."),
 's60c-boat-houses': ("around three hundred are still down at the beach, squeezed into the boat houses, probably waiting for a boat",
   "LIGHT: deep night, dark blue-violet, a few small oil lanterns on the sand and inside the arches give the only warm light. ACTION: a long row of identical stone boat houses (big open round-arched vaults at the back of a "
   "narrow beach), each packed with waiting ROMANS of all ages, about 30 in total, standing and sitting close together, some hugging a child or a small bundle, all looking out at the sea, quiet worried faces, nobody panics, nobody lies down. "
   "SET: high stone terrace wall with the dark town roofs above the arches, narrow strip of dark sand, small waves, one upturned wooden rowing boat, coiled rope, NO ship and NO boat anywhere on the sea. "
   "FOREGROUND: a dark wooden mooring post with rope cut off by the bottom left corner."),
 's60e-awake-dark': ("you're in the dark, in your bakery, listening to the roof, still waiting for sunrise",
   "LIGHT: almost dark, black-blue room, one tiny oil lamp near the blanket throws a small warm circle. ACTION: exactly 1 figure, YOU, lying on the back on a thin blanket, wide awake, eyes wide open looking straight up at the roof, hands holding the "
   "edge of the blanket at the chest, small worried mouth; thin lines of dust falling from above through the light. SET: stone floor with flour sacks, the end of the work table, two jars, a few small grey stones that rolled in, dead oven mouth at the edge, all dim."),
}
# cues per scene: who is drawn, whether it is before the bang, whether it plays in the bakery room
WHO = {'s18-cups-tip': 'E', 's21-street-work': 'R', 's63-street-lookup': 'BR', 's66-pliny-shore': 'R', 's75-family-leave': 'R',
       's89-road-stones': 'R', 's103-window-stones': 'E', 's109-beam-crack': 'E', 's116-lamp-sit': 'BR', 's118-night-heap': 'E',
       's119-dawn-cups': 'E', 's60c-boat-houses': 'R'}   # default 'B' = baker only
IS_BEFORE = {'s13-bakery-dark', 's17-cups-shelf', 's18-cups-tip', 's21-street-work', 's33-jar-stare', 's51-door-shrug', 's60-pulling-loaves'}
# Redraws that keep an existing composition: the old PNG goes in as LAYOUT only.
# s03b (Zen: "both good") = bonus scene for b38 'The oven's still full, though. Can't waste a whole batch.'
# s03: the old layout went through 5 colour fixes and Zen still said "middle look bad" (12-12 14:0x), so it is dropped.
LAYOUT = {}
IN_BAKERY = {'s03b-inside-out', 's17-cups-shelf', 's18-cups-tip', 's60-pulling-loaves', 's103-window-stones', 's108-beam-look', 's109-beam-crack',
             's116-lamp-sit', 's119-dawn-cups', 's60e-awake-dark'}

for key, (vo, scene) in SCENES.items():
    if sys.argv[1:] and key not in sys.argv[1:]:
        continue
    jid = f'ep04-scene2-{key}'
    out = f'{EP}/assets/ink/scenes_v2/{key}.png'
    who = WHO.get(key, 'B')
    STYLE = STYLE_IN if key in IN_BAKERY or key in ('s13-bakery-dark', 's03-door-eruption') else STYLE_OUT
    cues = ((OBJECT_CUE if who == 'E' else f" COMPOSITION: {SHOT[key]} The figure is busy or looks at the thing that matters, never posing for the viewer. {BODY_CUE}" if key in SHOT else PEOPLE_CUE) + (BAKER_CUE if 'B' in who else '') + (ROMAN_CUE if 'R' in who else '') + (EMPTY_CUE if 'E' in who else '')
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
    look = LOOK.replace('Three depth layers: a darker FOREGROUND object cut off by the frame edge, the action in the MIDDLE, a detailed BACKGROUND.', 'Clear depth from very near to very far.') if key in SHOT else LOOK
    assert key not in SHOT or look != LOOK
    body = f"""# Goal
ONE story scene for ep04 (Pompeii), VO: "{vo}". It must look like the next episode of the SAME show as the two STYLE MATCH scenes: same ink, shading, depth and richness.

# Files
- {'MODIFY' if (REPO / out).exists() else 'NEW'} `{out}`

# Steps
Use your built-in image generation tool, 16:9, never below 1672x941. Pass these images to it:
{identity}- STYLE MATCH (copy line weight, shading, grading, amount of set detail; NOT the camera distance or figure size, NOT {place}): {STYLE[0]} and {STYLE[1]}
{layout}The diff may hold ONLY the scene PNG: never save comparison sheets or scratch files in the repo.
Send the PROMPT verbatim, save the PNG at the exact path, then put it next to the two STYLE MATCH images and LOOK. Redo (up to 3 times) if it is more orange or rougher than they are, if it is flatter, paler or emptier than they are, {"if the camera distance or the figure sizes differ from COMPOSITION (the sizes are the whole point of this picture), if a figure poses at the viewer," if key in SHOT else "if the main figure is taller than 60% of the frame, squeezed against an edge or posing at the viewer,"} if arms or legs are tangled, crossed or look broken, if the face does not fit the moment, if any background is blank, if a figure has no shadow, if walls or stone look scratchy or stippled, if the baker does not match the sheet (arms and legs must be BLACK), if the figure count is wrong, or if any text appears.

PROMPT:
{look}{cues}
{scene}
{AVOID}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report how it compares with the two style images.
"""
    brief.write_text('---json\n' + json.dumps(front) + '\n---\n' + body, encoding='utf-8', newline='\n')
    (REPO / manifest).write_text(json.dumps({"kind": "plates", "files": [out]}) + '\n', encoding='utf-8')
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nRedo after Zen 12-12 'way worse': ep03 scene look, full set, shading, depth.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
