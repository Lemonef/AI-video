---json
{"id": "ep03-card-familytree", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/ep03-card-familytree.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/**", "videos/pastly-life/03-brinksmat-ink/script/**", "videos/pastly-life/03-brinksmat-ink/final/**", "videos/pastly-life/03-brinksmat-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/03-brinksmat-ink/assets/ink/sheets/master_you.png"], "plan_check": "videos/pastly-life/03-brinksmat-ink/script/briefs/ep03-card-familytree.plan_check.md"}
---
# Goal
ONE whole-card explain illustration (ep03 b43: 'you hired a guy whose family tree points straight at you'), testing the explain-card playbook's "whole-card metaphor drawing" technique.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/03-brinksmat-ink/assets/ink/cards/card-familytree.png. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM. The context image is a CHARACTER + STYLE reference: copy the character's outfit, head size, outline weight and flat colouring exactly. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: any text/letters/numbers appear, the background is not plain white, the character's outfit differs from the reference, or the idea does not read at a glance. The gate only checks size and not-flat; YOU check the look.

PROMPT:
A single 16:9 explainer-cartoon card, Ink-Explainer style: hand-inked doodle with thick slightly wobbly black outlines, flat muted cel colours with very light shading, PURE WHITE background (no ground, no sky, no room, no scenery, no frame or border), lots of empty white space. Exactly one idea, drawn big (the main drawing fills about half of the card). Absolutely NO text, letters, numbers or logos anywhere. No weapons, no blood. The idea: a hand-drawn family tree on the left with three small round empty portrait frames on its branches; its top branch grows into a long bending red arrow that reaches across the card and points straight at a nervous stick-figure robber on the right (round white head with dot eyes, black knitted balaclava rolled up like a beanie, navy bomber jacket, dark grey trousers, black gloves, white trainers), who leans back with wide eyes and a sweat drop. Robber design exactly like the character in the reference sheet.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/ep03-card-familytree.json` prints OK. Report what the image shows.
