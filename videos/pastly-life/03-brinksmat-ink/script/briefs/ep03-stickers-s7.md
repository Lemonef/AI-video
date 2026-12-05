---json
{"id": "ep03-stickers-s7", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/ep03-stickers-s7.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/**", "videos/pastly-life/03-brinksmat-ink/script/**", "videos/pastly-life/03-brinksmat-ink/final/**", "videos/pastly-life/03-brinksmat-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/03-brinksmat-ink/assets/ink/sheets/master_you.png"], "plan_check": "videos/pastly-life/03-brinksmat-ink/script/briefs/ep03-stickers-s7.plan_check.md"}
---
# Goal
ONE sticker sheet of 4 custom doodle objects for ep03 explain cards (each card gets a drawing of ITS idea, Ink-explainer style).

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/03-brinksmat-ink/assets/ink/sheets/stickers_s7.png. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941, wider is better). Send the PROMPT below VERBATIM as the generation prompt. The context image `videos/pastly-life/03-brinksmat-ink/assets/ink/sheets/master_you.png` is a STYLE-ONLY reference: match its thick outline weight and flat cel colouring, NOT its content. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: objects touch or overlap, any text/letters/numbers appear, an object is missing or the count is wrong, an object is drawn tiny, or the background is not plain white. The gate only checks size and not-flat; YOU check the look.

PROMPT:
Professional 16:9 sticker sheet of 4 separate hand-drawn doodle objects for a 2D explainer cartoon about a 1983 London gold robbery. Style: hand-inked doodle like a friendly YouTube explainer: thick slightly wobbly black ink outline, flat bright-but-muted cel colours (gold, brown, navy, red, green, grey) with very light shading, chunky simple shapes, readable at small size. Pure white background. Each object drawn BIG, centred in its own cell of a clean 2x2 grid, with lots of white space between objects so none touch or overlap. Absolutely NO text, letters, numbers, logos or labels anywhere (blank labels/paper stay blank). No people, no faces unless stated, no weapons, no blood. No grid lines, no borders, no shadows on the background. Objects in reading order, left to right, top to bottom: (1) a green field with a small dirt mound and a gold glint poking out of it; (2) a chunky 1980s black walkie-talkie with an antenna; (3) a wall of small metal safe deposit boxes with one drawer open and gold glinting inside; (4) a little Christmas tree decorated with tiny gold bars as baubles.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/ep03-stickers-s7.json` prints OK. Report: what the image shows, object by object, and any weak cells.
