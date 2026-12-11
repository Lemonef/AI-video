---json
{"id": "ep04-plate-pillow-walkers", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-plate-pillow-walkers.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_fused.jpg", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_object.jpg"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-plate-pillow-walkers.plan_check.md"}
---
# Goal
ONE whole-card explain drawing (ep04 shot 92: in Stabiae they tie pillows to their heads and walk out under the falling stones) for ep04 (Pompeii), matching the Ink-Explainer reference images' style exactly.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/ink/cards/ep04-pillow-walkers.png. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM. The three context images are STYLE references: copy their stick-figure construction, line weight, flat colouring and empty white space exactly. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: any text/letters/numbers appear, the background is not plain flat white (no vignette, no floor), figures are not simple stick figures like the references, there is shading/gloss/3D, or the idea does not read at a glance. The gate only checks size and not-flat; YOU check the look.

PROMPT:
A single 16:9 explainer card in EXACTLY the style of the reference images: minimal stick figures (big round white head, two dot eyes, simple mouth, single black line body, arms and legs, NO hands detail, NO shading), objects drawn with a few clean black outlines and 1-2 flat muted colours, NO gradients, NO gloss, NO 3D, NO drop shadows. PURE FLAT WHITE background, no ground, no floor line, no vignette, no frame. Lots of empty white space; the drawing sits in the middle and fills about half the card. Absolutely NO text, letters, numbers, logos or signs anywhere. No weapons, no blood, no dead bodies. Costume cues only: an ancient ROMAN = stick figure in a simple knee-length off-white tunic with a thin belt; a MONK = stick figure in a plain brown robe. The idea: three ROMAN stick figures walking to the right in a line, each with a fat white pillow tied on top of the head with a rope under the chin; small grey stones falling all around them.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-plate-pillow-walkers.json` prints OK. Report what the image shows.
