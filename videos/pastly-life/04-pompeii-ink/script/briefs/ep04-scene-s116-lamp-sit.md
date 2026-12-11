---json
{"id": "ep04-scene-s116-lamp-sit", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-scene-s116-lamp-sit.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**", "videos/pastly-life/04-pompeii-ink/assets/ink/sheets/**", "videos/pastly-life/04-pompeii-ink/assets/ink/cards/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_fused.jpg", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_object.jpg"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-scene-s116-lamp-sit.plan_check.md"}
---
# Goal
ONE scene drawing (shot 116: if the roof holds till morning) for ep04 (Pompeii), in the same Ink-flat style as the ep04 cards so scenes and cards cut together.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/ink/scenes/s116-lamp-sit.png. Do not edit any other file.

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Pass these reference images to the image tool:
- CHARACTER IDENTITY: `videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png` is the baker (YOU). Copy the design exactly: round white head, puffy white cap, off-white tunic, brown belt and apron, white gloves, brown sandals.
- STYLE: the three Ink reference images in the context files. Copy their stick-figure construction, line weight and flat colouring.
Send the PROMPT below VERBATIM. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it, and redo (up to 3 times) if: any text/letters/numbers appear, figures are not simple stick figures like the references, the baker does not match the sheet, there is shading/gloss/3D/texture, wrong number of people, or the scene does not read at a glance. The gate only checks size and not-flat; YOU check the look.

PROMPT:
A single 16:9 story scene in EXACTLY the style of the style reference images: minimal stick figures (big round white head, two dot eyes, simple mouth, single black line body, arms and legs), places and objects drawn with a few clean black outlines and 1-2 flat muted colours (warm sand, terracotta, olive, slate grey), NO gradients, NO gloss, NO 3D, NO drop shadows, NO texture. The setting is drawn simply and lightly with plenty of calm empty space; the background stays pale and flat. Absolutely NO text, letters, numbers, logos or signs anywhere. No weapons, no blood, no dead bodies. Place: Pompeii, Roman town, 79 AD. Costume cues: YOU (the baker) = copy the character sheet exactly (puffy white baker's cap, off-white knee tunic, brown belt, brown apron, white gloves, brown sandals); any other ROMAN = stick figure in a plain knee-length off-white or muted-colour tunic with a thin belt. Only the people named in the scene appear. The scene: YOU and two ROMAN coworkers sitting on the floor of the bakery around one small clay oil lamp with a tiny flame, hugging their knees, waiting, tired worried faces; dark room drawn in flat slate grey.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-scene-s116-lamp-sit.json` prints OK. Report what the image shows.
