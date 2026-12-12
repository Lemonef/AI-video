"""Write 9 whole-card explain drawing briefs for ep04 Pompeii (one drawing per job), Ink-flat style from the ep03 Ink reference frames.
Copied from ep03_make_plate_briefs.py 2026-12-12; plan = docs/briefs/ink-ep04-cards.plan.md."""
import json, sys
from pathlib import Path
sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash, load_brief

REPO = Path('D:/AI-video')
EP = 'videos/pastly-life/04-pompeii-ink'
REF_EP = 'videos/pastly-life/03-brinksmat-ink'   # Ink style refs live with ep03
REF = [f'{REF_EP}/assets/ink/style_ref/ink_ref_people.jpg', f'{REF_EP}/assets/ink/style_ref/ink_ref_fused.jpg',
       f'{REF_EP}/assets/ink/style_ref/ink_ref_object.jpg']

BASE = ("A single 16:9 explainer card in EXACTLY the style of the reference images: minimal stick figures (big round "
        "white head, two dot eyes, simple mouth, single black line body, arms and legs, NO hands detail, NO shading), "
        "objects drawn with a few clean black outlines and 1-2 flat muted colours, NO gradients, NO gloss, NO 3D, NO "
        "drop shadows. PURE FLAT WHITE background, no ground, no floor line, no vignette, no frame. Lots of empty white "
        "space; the drawing sits in the middle and fills about half the card. Absolutely NO text, letters, numbers, "
        "logos or signs anywhere. No weapons, no blood, no dead bodies. Costume cues only: an ancient ROMAN = stick figure in a simple "
        "knee-length off-white tunic with a thin belt. Only the people named in the idea appear. The idea: {idea}")

PLATES = {
 'copy-mistake': ("ep04 shot 9: the August date is most likely a copying mistake",
   "a medieval MONK stick figure (plain brown hooded robe) at a slanted wooden desk copying an open scroll onto a new page with a quill; the quill has "
   "slipped and left one big black ink blot on the new page; a small surprised face."),
 'donkey-mill': ("ep04 shot 15: their whole job is walking in a circle",
   "a grey donkey harnessed to a tall hourglass-shaped stone millstone, walking around it; a dotted circle path drawn "
   "on the white around the mill shows the endless loop; small dust puffs at the hooves."),
 'laundry-jars': ("ep04 shot 31: jars outside the laundry door so passers-by can donate",
   "a simple stone doorway with an EMPTY dark opening (nobody inside) and three big clay amphora jars standing outside "
   "it; one ROMAN stick figure walking past stops and looks at the jars with a hesitant face, one sweat drop."),
 'vineyard-hill': ("ep04 shot 42: to you, the mountain is just a green hill covered in vineyards",
   "a big gentle green cone-shaped hill striped with neat rows of grape vines; a tiny ROMAN farmer stick figure with a "
   "basket of purple grapes at its foot; a small happy sun."),
 'sky-crack': ("ep04 shot 62: a sound like the sky cracking in half",
   "a row of simple flat-roofed Roman houses along the bottom; above them the empty sky is split by one huge jagged "
   "black crack line from left to right, like broken glass; tiny stick figures on a roof look up."),
 'cinema-scream': ("ep04 shot 78: the moment in every disaster movie where the audience screams at the screen",
   "a row of four stick figures in cinema seats seen from behind, arms up, mouths wide open screaming at a big screen "
   "that shows a simple drawn erupting volcano; popcorn flying out of a tub."),
 'pillow-walkers': ("ep04 shot 92: in Stabiae they tie pillows to their heads and walk out under the falling stones",
   "three ROMAN stick figures walking to the right in a line, each with a fat white pillow tied on top of the head "
   "with a rope under the chin; small grey stones falling all around them."),
 'empty-beach': ("ep04 shot 97: Pliny the Elder reaches the beach at Stabiae and never leaves it (grim, no body)",
   "an empty beach line with calm water; one small empty wooden Roman rowing boat pulled up on the sand; the sky above "
   "is a flat dark grey band of ash; no people at all. Quiet and sad, not scary."),
 'beach-sheet': ("ep04 shot 97 redo: Pliny the Elder reaches the beach at Stabiae and never leaves it (grim, no body)",
    "seen low over the sand, very large in the front and cut off by the left edge: a plain white sheet spread on the sand "
    "with a dent where someone was lying, two small clay cups beside it, one tipped over with a little water running out; "
    "far away on the right a small empty Roman ship waits at the water line; a flat dark grey band of ash fills the top; "
    "no people at all. Quiet and sad, not scary."),
 'storm-window': ("ep04 shot 115: staying inside during a storm is usually great advice",
   "a small cosy Roman house with one window glowing with warm lamp light; slanted grey lines falling outside like "
   "heavy rain or stones; calm, slightly uneasy mood."),
}

PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

for key, (why, idea) in PLATES.items():
    jid = f"ep04-plate-{key}"
    out = f"{EP}/assets/ink/cards/ep04-{key}.png"
    manifest = f"{EP}/assets/ink/art_manifests/{jid}.json"
    brief = REPO / EP / 'script/briefs' / f'{jid}.md'
    plan = REPO / EP / 'script/briefs' / f'{jid}.plan_check.md'
    front = {"id": jid, "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"],
             "gates": [f"python -I tools/ink/check_art.py {manifest}"], "protected": PROTECTED,
             "context_files": REF, "plan_check": f"{EP}/script/briefs/{jid}.plan_check.md"}
    body = f"""# Goal
ONE whole-card explain drawing ({why}) for ep04 (Pompeii), matching the Ink-Explainer reference images' style exactly.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): {out}. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM. The three context images are STYLE references: copy their stick-figure construction, line weight, flat colouring and empty white space exactly. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: any text/letters/numbers appear, the background is not plain flat white (no vignette, no floor), figures are not simple stick figures like the references, there is shading/gloss/3D, or the idea does not read at a glance. The gate only checks size and not-flat; YOU check the look.

PROMPT:
{BASE.format(idea=idea)}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report what the image shows.
"""
    brief.write_text("---json\n" + json.dumps(front) + "\n---\n" + body, encoding='utf-8', newline='\n')
    (REPO / manifest).write_text(json.dumps({"kind": "plates", "files": [out]}) + "\n", encoding='utf-8')
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nep04 card plan (docs/briefs/ink-ep04-cards.plan.md, 2026-12-12): whole-card Ink-flat drawing for one VO line, style from Ink reference frames, no text.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
