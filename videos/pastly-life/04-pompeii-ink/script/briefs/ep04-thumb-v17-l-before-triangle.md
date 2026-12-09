---json
{"id": "ep04-thumb-v17-l-before-triangle", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v17-l-before-triangle.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v16_L_art.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v15_T1_art.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v17-l-before-triangle.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("POMPEII") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): the BEFORE side of a before/after split: the same baker happy and cocky in sunny Pompeii, minutes before the eruption; it fills only the triangle left of the split's diagonal.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v17_L_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- LAYOUT: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v15_T1_art.png`. Look at its diagonal split line: your new picture must put everything left of that SAME line. Ignore everything right of it (the buried man, ash, volcano eruption). Match its rendering and line weight.
- CHARACTER: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v16_L_art.png`. Draw this exact baker (face, eyes, grin, cap, apron, thumbs-up) and this bright palette, just smaller and waist-up.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a rendering that does not match the STYLE ref; anything important right of the diagonal; a close-up (it must be waist-up, head ~17% of frame height); the thumbs-up hand crossing the diagonal; his face not matching the CHARACTER face; smoke or fire on Vesuvius; pale or pastel colours; anything in his hands; the top-left corner busy; wide lava rivers; crowds; the story object not obvious at phone size; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 1 figure: YOU, close-up; nobody else):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON matching the STYLE ref rendering and line style, but brighter, saturated sunny colours. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: Picture a straight diagonal line from the TOP edge at 49% of the width down to the LEFT edge at 96% of the height. EVERYTHING important sits inside the triangle LEFT of that line; the area right of the line is plain flat light grey (it gets covered by another picture). Inside the triangle: a medium shot (waist up, NOT a close-up) of YOU, the CHARACTER baker, exactly as in the CHARACTER image (same face, same cocky half-lid eyes and grin, same cap and apron, same thumbs-up hand), but SMALLER: head about 17% of frame height, head centre at about 11% of the width and 50% of the height, his whole thumbs-up hand fully inside the triangle. Behind him, inside the triangle: a sunny Pompeii street (a Roman column porch with a red tiled roof, a round brick bakery oven arch) and a SMALL calm green Mount Vesuvius with NO smoke peeking above the roofs just left of the diagonal, below the top-left word area. The top-left corner (top 20% of the triangle) is clear saturated blue sky for a word added later. Bright saturated sunny colours.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v17-l-before-triangle.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
