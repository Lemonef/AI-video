"""Write ep04 Pompeii scene-plate briefs (the 'scene' rows of the Non-card table in docs/briefs/ink-ep04-cards.plan.md).
Same Ink-flat look as the ep04 card plates (ep04_make_plate_briefs.py) so scenes and cards cut together, plus a light
flat setting; the baker (YOU) comes from the ep04 master sheet. Shot 156 reuses s13 (callback), so no plate for it.
Written 2026-12-12 (away run)."""
import json, sys
from pathlib import Path
sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash, load_brief

# Same constants as ep04_make_plate_briefs.py (change together).
REPO = Path('D:/AI-video')
EP = 'videos/pastly-life/04-pompeii-ink'
REF_EP = 'videos/pastly-life/03-brinksmat-ink'   # Ink style refs live with ep03
REF = [f'{REF_EP}/assets/ink/style_ref/ink_ref_people.jpg', f'{REF_EP}/assets/ink/style_ref/ink_ref_fused.jpg',
       f'{REF_EP}/assets/ink/style_ref/ink_ref_object.jpg']
PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

BAKER = f'{EP}/assets/ink/sheets/master_baker.png'

BASE = ("A single 16:9 story scene in EXACTLY the style of the style reference images: minimal stick figures (big round "
        "white head, two dot eyes, simple mouth, single black line body, arms and legs), places and objects drawn with a "
        "few clean black outlines and 1-2 flat muted colours (warm sand, terracotta, olive, slate grey), NO gradients, NO "
        "gloss, NO 3D, NO drop shadows, NO texture. The setting is drawn simply and lightly with plenty of calm empty "
        "space; the background stays pale and flat. Absolutely NO text, letters, numbers, logos or signs anywhere. No "
        "weapons, no blood, no dead bodies. Place: Pompeii, Roman town, 79 AD. Costume cues: YOU (the baker) = copy the "
        "character sheet exactly (puffy white baker's cap, off-white knee tunic, brown belt, brown apron, white gloves, "
        "brown sandals); any other ROMAN = stick figure in a plain knee-length off-white or muted-colour tunic with a thin "
        "belt. Only the people named in the scene appear. The scene: {scene}")

# Empty-place scenes: the costume cue above made the image model add the baker anyway (s103 run 1, Codex refused
# twice), so these get a base with no people cues at all.
BASE_EMPTY = BASE.split(" Costume cues:")[0] + (" An EMPTY place: NO people, NO stick figures, NO faces, NO silhouettes "
                                               "anywhere in the image. The scene: {scene}")

# Story time: s17 drew a smoking volcano in the doorway before anyone knows. Scenes before the eruption get this line.
BEFORE = {'s13-bakery-dark', 's17-cups-shelf', 's18-cups-tip', 's21-street-work', 's33-jar-stare', 's51-door-shrug', 's60-pulling-loaves'}
BEFORE_NOTE = (" STORY TIME: a normal day BEFORE the eruption. If the mountain is visible it is a calm green hill with NO smoke, "
               "NO ash, NO falling stones; clear pale sky.")

# key: (shot + VO, scene, needs baker sheet)
SCENES = {
 's03-door-eruption': ("shot 3: the mountain is exploding, the road out is wide open, and you stay",
   "YOU standing in a bakery doorway on the left, arms folded, calm face; behind the town a big cone mountain is "
   "EXPLODING: a gigantic dark grey eruption column as wide as the mountain top shoots straight up and spreads across the "
   "whole top of the frame like a huge umbrella, red-orange glow at the crater, rocks flying out; it dwarfs the town. An "
   "empty road leads away to the right, wide open.", True),
 's13-bakery-dark': ("shot 13 (and callback shot 156): before sunrise, at work, donkeys, millstones",
   "inside a dim bakery before dawn: YOU kneading a lump of dough at a wooden table, one small clay oil lamp with a tiny "
   "flame on the table; behind, two grey donkeys walking around two tall hourglass-shaped stone millstones; a domed "
   "brick oven on the right.", True),
 's17-cups-shelf': ("shot 17: the floor shivers, cups rattle",
   "YOU standing by a wooden wall shelf with four clay cups on it, looking down at the floor with a puzzled face; short "
   "black shake lines beside each cup.", True),
 's18-cups-tip': ("shot 18: just a little",
   "close-up of a wooden shelf with four clay cups; short shake lines beside them; one cup tipping over at the edge. No "
   "people.", False),
 's21-street-work': ("shot 21: the ground shakes so often nobody bothers",
   "a Pompeii street with stepping stones and simple shop fronts; three ROMAN stick figures carry on working (one sweeping, "
   "one carrying a jar, one selling bread at a counter) while small shake lines wobble at the ground; nobody looks worried.", False),
 's33-jar-stare': ("shot 33: do not drink from the jar",
   "YOU staring very suspiciously at one big clay amphora jar in front of you, leaning back, one sweat drop on your head.", True),
 's51-door-shrug': ("shot 51: and you don't have to take my word for it",
   "YOU leaning in the bakery doorway shrugging at the viewer with a small knowing smile; far behind, a calm blue bay with "
   "a small mountain.", True),
 's60-pulling-loaves': ("shot 60: your day goes sideways",
   "YOU pulling round loaves out of a domed brick oven with a long wooden peel, happy face, a basket of loaves beside "
   "you; calm moment just before something goes wrong.", True),
 's63-street-lookup': ("shot 63: you run outside, everyone's outside",
   "a Pompeii street full of ROMAN stick figures (six of them) and YOU at the front, all standing still and looking up at "
   "the sky with open mouths; one points up.", True),
 's66-pliny-shore': ("shot 66: young Pliny sees it too, from across the bay",
   "one young ROMAN stick figure (a teenager, plain tunic) standing on a shore on the left looking across a wide calm bay; "
   "far across the water on the right, a small mountain with a tall grey column of smoke spreading at the top like a "
   "pine tree.", False),
 's75-family-leave': ("shot 75: kids, coins, a cooking pot",
   "a ROMAN family (two adults, two small children) walking out to the right carrying bundles, a small coin bag and a "
   "cooking pot; one child holds the pot lid. They are FLEEING: worried eyebrows, small open frightened mouths, NOBODY smiles, "
   "hurrying, looking back over their shoulders; a dark grey ash cloud fills the top of the sky.", False),
 's89-road-stones': ("shot 89: many people do leave",
   "a road leading out of town with a line of ROMAN stick figures (five) walking away to the right, hunched, some with "
   "bundles over their heads; small grey stones falling all around from a grey sky band.", False),
 's103-window-stones': ("shot 103: the stones turn grey and keep falling",
   "a bakery window seen from inside: outside the window, grey pebbles piling up high against the glassless opening; "
   "more small grey stones falling outside. No people.", False),
 's108-beam-look': ("shot 108: then you hear the roof",
   "YOU inside the bakery looking straight up at a big wooden ceiling beam with a worried face; small dust specks falling "
   "from the beam.", True),
 's109-beam-crack': ("shot 109: that creak is fine",
   "close-up of a thick wooden ceiling beam with one long black crack running along it and a few dust specks falling. No "
   "people.", False),
 's116-lamp-sit': ("shot 116: if the roof holds till morning",
   "YOU and two ROMAN coworkers sitting on the floor of the bakery around one small clay oil lamp with a tiny flame, "
   "hugging their knees, waiting, tired worried faces; dark room drawn in flat slate grey.", True),
 's118-night-heap': ("shot 118: you don't know it",
   "the bakery seen from the street at night: flat dark blue sky, the building half buried by a grey heap of pebbles up to "
   "its windows; one window shows a tiny warm lamp dot. No people visible.", False),
 's119-dawn-cups': ("shot 119: next morning, the ground trembles again",
   "the same wooden shelf with clay cups (one already lying on its side) in pale grey dawn light, short shake lines "
   "again beside the cups. No people.", False),
 's162-pillow-door': ("shot 162: do you grab a pillow and walk?",
   "YOU standing in the bakery doorway holding a fat white pillow in both arms, looking out at a grey street with stones "
   "falling, thinking face.", True),
}

for key, (why, scene, baker) in SCENES.items():
    jid = f"ep04-scene-{key}"
    out = f"{EP}/assets/ink/scenes/{key}.png"
    manifest = f"{EP}/assets/ink/art_manifests/{jid}.json"
    brief = REPO / EP / 'script/briefs' / f'{jid}.md'
    plan = REPO / EP / 'script/briefs' / f'{jid}.plan_check.md'
    ctx = ([BAKER] if baker else []) + REF
    front = {"id": jid, "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"],
             "gates": [f"python -I tools/ink/check_art.py {manifest}"],
             "protected": PROTECTED + [f"{EP}/assets/ink/sheets/**", f"{EP}/assets/ink/cards/**"],
             "context_files": ctx, "plan_check": f"{EP}/script/briefs/{jid}.plan_check.md"}
    sheet_line = (f"- CHARACTER IDENTITY: `{BAKER}` is the baker (YOU). Copy the design exactly: round white head, puffy "
                  "white cap, off-white tunic, brown belt and apron, white gloves, brown sandals.\n") if baker else ""
    body = f"""# Goal
ONE scene drawing ({why}) for ep04 (Pompeii), in the same Ink-flat style as the ep04 cards so scenes and cards cut together.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): {out}. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Pass these reference images to the image tool:
{sheet_line}- STYLE: the three Ink reference images in the context files. Copy their stick-figure construction, line weight and flat colouring.
Send the PROMPT below VERBATIM. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: any text/letters/numbers appear, figures are not simple stick figures like the references, the baker does not match the sheet, there is shading/gloss/3D/texture, wrong number of people, or the scene does not read at a glance. The gate only checks size and not-flat; YOU check the look.

PROMPT:
{(BASE_EMPTY if 'No people' in scene else BASE).format(scene=scene)}{BEFORE_NOTE if key in BEFORE else ''}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report what the image shows.
"""
    brief.write_text("---json\n" + json.dumps(front) + "\n---\n" + body, encoding='utf-8', newline='\n')
    (REPO / manifest).write_text(json.dumps({"kind": "plates", "files": [out]}) + "\n", encoding='utf-8')
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nep04 scene plan (docs/briefs/ink-ep04-cards.plan.md Non-card table, 2026-12-12): Ink-flat scene for one VO line, baker from master_baker.png, no text.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
