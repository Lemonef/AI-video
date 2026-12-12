"""Write ep04 (Pompeii) explain-card sticker sheet briefs. Copy of ep03_make_sticker_briefs.py; objects live in ep04_sticker_list.py."""
import json, sys
from pathlib import Path
sys.path.insert(0, 'D:/second-brain')
from tools.pipeline.brief import plan_check_hash, load_brief
from ep04_sticker_list import SHEETS

REPO = Path('D:/AI-video')
EP = 'videos/pastly-life/04-pompeii-ink'
STYLE = f'{EP}/assets/ink/sheets/master_baker.png'

BASE = ("Professional 16:9 sticker sheet of {n} separate hand-drawn doodle objects for a 2D explainer cartoon about Pompeii in "
        "79 AD. Style: hand-inked doodle like a friendly YouTube explainer: thick slightly wobbly black ink "
        "outline, flat bright-but-muted cel colours (terracotta, sand, olive, brown, grey, dull red) with very light shading, chunky "
        "simple shapes, readable at small size. Pure white background. Each object drawn BIG, centred in its own cell of a "
        "clean {cols}x{rows} grid, with lots of white space between objects so none touch or overlap. Absolutely NO text, "
        "letters, numbers, logos or labels anywhere (blank labels/paper stay blank). No people and no faces unless an object says so, no "
        "blood. No grid lines, no borders, no shadows on the background. Objects in reading order, left to right, "
        "top to bottom: {items}.")

PROTECTED = ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json",
             "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
             "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**",
             f"{EP}/assets/ink/art_manifests/**", f"{EP}/script/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**"]

for key, named in SHEETS.items():
    items = list(named.values())
    jid = f"ep04-stickers-{key}"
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
ONE sticker sheet of {len(items)} custom doodle objects for ep04 explain cards (each card gets a drawing of ITS idea, Ink-explainer style).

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
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {h}\n\nep04 explain-card redo (card plan docs/briefs/ink-ep04-cards.plan.md, 2026-12-12). Custom object sticker per idea, cut later with cut_sprites --key white. No text in art (labels go in the engine), no weapons/gore.\n\nVERDICT: PASS\n", encoding='utf-8', newline='\n')
    print('OK', load_brief(brief).id)
