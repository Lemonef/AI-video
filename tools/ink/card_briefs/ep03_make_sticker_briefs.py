"""Write ep03 explain-card sticker sheet briefs (Ink-style custom object art, one sticker per idea)."""
import json, sys
from pathlib import Path
sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash, load_brief

REPO = Path('D:/AI-video')
EP = 'videos/pastly-life/03-brinksmat-ink'
STYLE = f'{EP}/assets/ink/sheets/master_you.png'

BASE = ("Professional 16:9 sticker sheet of {n} separate hand-drawn doodle objects for a 2D explainer cartoon about a 1983 "
        "London gold robbery. Style: hand-inked doodle like a friendly YouTube explainer: thick slightly wobbly black ink "
        "outline, flat bright-but-muted cel colours (gold, brown, navy, red, green, grey) with very light shading, chunky "
        "simple shapes, readable at small size. Pure white background. Each object drawn BIG, centred in its own cell of a "
        "clean {cols}x{rows} grid, with lots of white space between objects so none touch or overlap. Absolutely NO text, "
        "letters, numbers, logos or labels anywhere (blank labels/paper stay blank). No people, no faces unless stated, no "
        "weapons, no blood. No grid lines, no borders, no shadows on the background. Objects in reading order, left to right, "
        "top to bottom: {items}.")

SHEETS = {
 's1': ["a row of six black knitted balaclava heads side by side (simple round heads, only white eye slits, no faces)",
        "a heavy round steel bank vault door standing half open with a big wheel handle",
        "a big old brass key on a navy lanyard",
        "a clipboard with a ruled paper and three empty tick boxes",
        "a row of five fat gold stars",
        "a steel combination dial (safe lock) with tick marks but no numbers",
        "an old 1980s beige computer monitor showing a plain blue screen with a sad face drawn on it",
        "a stack of banknote bundles held by paper bands (plain grey-green notes, no numbers)"],
 's2': ["a brown cardboard parcel tied with string, its lid torn open and shiny gold bars bursting out",
        "a heap of sparkling cut diamonds",
        "three silvery-white platinum ingots stacked",
        "a cheap ballpoint pen attached to a little bead chain, like the free pens on a bank counter",
        "a plain tin can of baked beans with an orange blank label",
        "one shiny gold bar with a row of small stamped dashes on its top face",
        "a small white removal van with both back doors open, stuffed full of cardboard boxes",
        "a lucky golden horseshoe with a green four-leaf clover"],
 's3': ["a supermarket meal deal: a triangle sandwich pack, a bag of crisps and a drink bottle (all blank packaging)",
        "a clay crucible pot glowing white-hot orange inside, held by long metal tongs",
        "a dull lumpy chunk of yellow-grey scrap metal",
        "a small brick furnace with a glowing fire mouth",
        "a lumpy brown sack tied at the top",
        "a small classic bank building with four columns and steps",
        "a metal bucket full of small paper slips leaking out through holes in its side",
        "a wooden garden shed at night with blinding white-hot light blasting out of its window and a puff of smoke from the roof"],
 's4': ["a wall calendar page with a blue snowflake drawn on it (no numbers)",
        "a classic red British telephone box",
        "a British police constable's tall dark blue custodian helmet with a silver star badge (no text)",
        "a shiny gold trophy cup",
        "a small family tree with two empty round photo frames on its branches joined by a red string",
        "a bulging manila case folder with papers sticking out and a paperclip",
        "a yellow sticky note with scribbled squiggle lines lying on a wooden bank counter",
        "two rottweiler dogs sitting side by side wearing collars with blank round tags"],
 's5': ["three gold bars with tiny black stick legs walking in a line, each wearing a tiny black beanie",
        "a wooden judge's gavel resting on its round block",
        "an open newspaper cone of chips with only a few chips left and no fish",
        "a gold bar with its gold paint peeling off to show grey metal underneath",
        "a rolled court scroll tied with a red ribbon and a red wax seal",
        "a white cartoon glove hand pointing, its fingertip glinting solid gold",
        "a gold ring and a gold necklace on a small purple velvet cushion",
        "one big shiny gold ring with a sparkle"],
 's6': ["a cluster of tall glass office towers with a yellow construction crane",
        "a shovel stuck in a mound of dirt with a gold glint inside the mound",
        "an old paper poster pinned to a wall with a drawing of three gold bars on it (no text)",
        "an extremely long paper receipt unrolling down to the floor in loops",
        "a silver stopwatch",
        "a gold bar surrounded by swirling dark purple smoke with a small black cat sitting beside it",
        "a simple grey headstone with a small bunch of flowers (no text)",
        "a dark red passport lying open showing a blank ID photo crossed out with a black scribble"],
 's7': ["a green field with a small dirt mound and a gold glint poking out of it",
        "a chunky 1980s black walkie-talkie with an antenna",
        "a wall of small metal safe deposit boxes with one drawer open and gold glinting inside",
        "a little Christmas tree decorated with tiny gold bars as baubles"],
}

PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

for key, items in SHEETS.items():
    jid = f"ep03-stickers-{key}"
    out = f"{EP}/assets/ink/sheets/stickers_{key}.png"
    manifest = f"{EP}/assets/ink/art_manifests/{jid}.json"
    brief = REPO / EP / 'script/briefs' / f'{jid}.md'
    plan = REPO / EP / 'script/briefs' / f'{jid}.plan_check.md'
    cols, rows = (4, 2) if len(items) == 8 else (2, 2)
    front = {"id": jid, "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"],
             "gates": [f"python -I tools/ink/check_art.py {manifest}"], "protected": PROTECTED,
             "context_files": [STYLE], "plan_check": f"{EP}/script/briefs/{jid}.plan_check.md"}
    listing = '; '.join(f'({i+1}) {t}' for i, t in enumerate(items))
    prompt = BASE.format(n=len(items), cols=cols, rows=rows, items=listing)
    body = f"""# Goal
ONE sticker sheet of {len(items)} custom doodle objects for ep03 explain cards (each card gets a drawing of ITS idea, Ink-explainer style).

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): {out}. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941, wider is better). Send the PROMPT below VERBATIM as the generation prompt. The context image `{STYLE}` is a STYLE-ONLY reference: match its thick outline weight and flat cel colouring, NOT its content. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: objects touch or overlap, any text/letters/numbers appear, an object is missing or the count is wrong, an object is drawn tiny, or the background is not plain white. The gate only checks size and not-flat; YOU check the look.

PROMPT:
{prompt}

# Done when
The file exists and `python -I tools/ink/check_art.py {manifest}` prints OK. Report: what the image shows, object by object, and any weak cells.
"""
    brief.write_text("---json\n" + json.dumps(front) + "\n---\n" + body, encoding='utf-8', newline='\n')
    m = REPO / manifest
    m.write_text(json.dumps({"kind": "plates", "files": [out]}) + "\n", encoding='utf-8')
    h = plan_check_hash(brief)
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {h}\n\nep03 explain-card redo (Zen 12-05 'all white card ... repeated pattern ... look at ink explain card'). Custom object sticker per idea, cut later with cut_sprites --key white. No text in art (labels go in the engine), no weapons/gore.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
