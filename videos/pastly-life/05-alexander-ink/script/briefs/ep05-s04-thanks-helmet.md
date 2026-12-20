---json
{"id": "ep05-s04-thanks-helmet", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s04-thanks-helmet.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/crops/s04-helmet.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s04-thanks-helmet.plan_check.md"}
---
# Goal
Crop edit of s04-thanks: make the carried vessel read as a helmet.

# Files
- MODIFY `videos/pastly-life/05-alexander-ink/assets/ink/crops/s04-helmet.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- IMAGE TO EDIT (same size; keep everything except the vessel identical): videos/pastly-life/05-alexander-ink/assets/ink/crops/s04-helmet.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo if the vessel still reads as a pot or cauldron instead of an upside-down helmet, if the cheek pieces do not stand up above the rim, if it has handles, lugs or knobs, or if the hands holding it changed. Also inspect it shrunk to scene size (crop width / 1672): it must still read as a helmet there. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
EDIT the provided image (an enlarged crop, keep its 16:9 size). Keep the hands, gloves, arms, clothes, background, colours and line weight as they are (only the vessel area is used). Redraw ONLY the carried bronze vessel as an ancient Greek bronze helmet turned upside down, carrying water in its upturned crown: the rounded crown is at the BOTTOM, the open rim is at the top holding the water, two big hinged bronze cheek pieces stick straight UP above the rim on the left and right like tall flaps, and a short curved neck guard sticks up at the back between them. Bold, simple silhouette that reads as a helmet at a glance. No crest, no handles, no lugs, no knobs, no flat base or foot ring. Same place, same bronze colour and ink outline, water level a little below the rim.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s04-thanks-helmet.json` prints OK. Report the visual comparison and any weak areas.
