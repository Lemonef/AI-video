"""Write 15 whole-card explain drawing briefs for ep03 v3 (one drawing per job), Ink-flat style from Ink reference frames."""
import json, sys
from pathlib import Path
sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash, load_brief

REPO = Path('D:/AI-video')
EP = 'videos/pastly-life/03-brinksmat-ink'
REF = [f'{EP}/assets/ink/style_ref/ink_ref_people.jpg', f'{EP}/assets/ink/style_ref/ink_ref_fused.jpg',
       f'{EP}/assets/ink/style_ref/ink_ref_object.jpg']

BASE = ("A single 16:9 explainer card in EXACTLY the style of the reference images: minimal stick figures (big round "
        "white head, two dot eyes, simple mouth, single black line body, arms and legs, NO hands detail, NO shading), "
        "objects drawn with a few clean black outlines and 1-2 flat muted colours, NO gradients, NO gloss, NO 3D, NO "
        "drop shadows. PURE FLAT WHITE background, no ground, no floor line, no vignette, no frame. Lots of empty white "
        "space; the drawing sits in the middle and fills about half the card. Absolutely NO text, letters, numbers, "
        "logos or signs anywhere. No weapons, no blood. Costume cues only: a GUARD = stick figure with a small navy "
        "peaked cap; a ROBBER = stick figure with a black knitted balaclava. The idea: {idea}")

PLATES = {
 'inside-man': ("ep03 shot 24: the security guard is also your inside man",
   "a GUARD stick figure standing calmly, lit from the side; his black shadow cast on the white behind him is the "
   "silhouette of a ROBBER in a balaclava."),
 'bluescreen': ("ep03 shot 34: his brain just blue-screens",
   "a GUARD stick figure whose round head is replaced by a small old beige CRT computer monitor; the screen is flat "
   "blue with a simple sad face; two sweat drops fly off."),
 'password': ("ep03 shot 40: the crew is stuck on a forgotten password",
   "a giant grey padlock with a small yellow sticky note on it (blank, no writing); three small ROBBER stick figures "
   "push against it with all their weight; motion lines show it does not move."),
 'boxes': ("ep03 shot 45: the gold sits in plain cardboard boxes like a Black Friday order",
   "a neat stack of plain brown cardboard parcels with tape; the top one is open and bright gold bars peek out with "
   "a few simple shine lines."),
 'housemove': ("ep03 shot 57: your heist just turned into a house move",
   "two ROBBER stick figures carry a heavy gold bar between them like a sofa toward an open white removal van; a "
   "third ROBBER carries a table lamp under one arm."),
 'nochill': ("ep03 shot 63: a man who just found out he's rich and lost all chill",
   "a ROBBER stick figure dancing wildly on top of a small pile of gold bars, arms up, one leg kicked out; next to "
   "him a single ice cube melts into a puddle."),
 'groupchat': ("ep03 shot 79: group chats always leak",
   "a big simple smartphone standing upright; three blank speech bubbles come out of its screen and drip like a "
   "leaky tap, drops falling into a small metal bucket below."),
 'silhouette': ("ep03 shot 91: so who helped from the inside?",
   "an open doorway drawn with a few lines; inside it stands a solid black stick-figure silhouette wearing a peaked "
   "cap, and above its head floats a big bold red question-mark SHAPE drawn as a thick curved stroke with a dot."),
 'familytree': ("ep03 shot 100: you hired a guy whose family tree points straight at you",
   "a simple drawn tree on the left with three empty round frames on its branches; its top branch grows into a long "
   "bending red arrow that crosses the card and points at a nervous ROBBER stick figure on the right, sweat drop."),
 'mumsnumber': ("ep03 shot 101: like robbing a bank and leaving your mum's phone number on the counter",
   "a simple bank counter; on it lies an old red home telephone and a small blank yellow sticky note with a heart "
   "drawn on it; a ROBBER stick figure runs away to the right carrying a sack."),
 'walls': ("ep03 shot 103: what inside men do when the walls close in",
   "a GUARD stick figure standing between two tall grey brick walls that are sliding toward him from left and right; "
   "two thick black arrows show the walls moving in; worried face."),
 'newname': ("ep03 shot 121: he has to start his life over with a new name",
   "a stick figure peeling a big white name-tag sticker off his chest (the sticker is blank) while holding a second "
   "blank name tag in his other hand; curious face."),
 'ring': ("ep03 shot 151: a bit of your gold jewellery might be from this robbery",
   "a big simple gold ring seen at an angle; inside the ring's shine a tiny gold bar is reflected; a few sparkle lines."),
 'payment': ("ep03 shot 159: good luck with that payment plan",
   "a long horizontal empty progress bar outline across the card with only a tiny sliver filled green at the left end; "
   "a GUARD stick figure at the right end stares at it, shoulders slumped."),
 'gold-crew': ("spare: the gold has its own crew now",
   "five gold bars with tiny black stick legs and arms marching in a line to the right, the last one wearing a tiny "
   "black balaclava."),
}

PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

for key, (why, idea) in PLATES.items():
    jid = f"ep03v3-plate-{key}"
    out = f"{EP}/assets/ink/cards/v3-{key}.png"
    manifest = f"{EP}/assets/ink/art_manifests/{jid}.json"
    brief = REPO / EP / 'script/briefs' / f'{jid}.md'
    plan = REPO / EP / 'script/briefs' / f'{jid}.plan_check.md'
    front = {"id": jid, "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"],
             "gates": [f"python -I tools/ink/check_art.py {manifest}"], "protected": PROTECTED,
             "context_files": REF, "plan_check": f"{EP}/script/briefs/{jid}.plan_check.md"}
    body = f"""# Goal
ONE whole-card explain drawing ({why}) for ep03 v3, matching the Ink-Explainer reference images' style exactly.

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
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nep03 v3 (Zen 12-06 'make new v with the upgrade explain cards'): whole-card Ink-flat drawing for one VO line, style from Ink reference frames, no text.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
