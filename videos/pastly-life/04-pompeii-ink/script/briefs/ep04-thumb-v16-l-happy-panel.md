---json
{"id": "ep04-thumb-v16-l-happy-panel", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v16-l-happy-panel.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v14_T1_art.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v16-l-happy-panel.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("POMPEII") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): the BEFORE panel of a before/after split: the same baker happy and cocky in sunny Pompeii, minutes before the eruption; the AFTER panel (him buried in ash, screaming) is added next to it in code.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v16_L_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- STYLE: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v14_T1_art.png`. Match its rendering, line weight and finish, and match the HEAD SIZE of its big buried baker. Ignore its split, arrow, ash and volcano eruption: you draw a NEW single picture.
- CHARACTER: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png`. The channel owner said this face is perfect: draw YOUR face the same way (white round head, those eyes, brows and line mouth, no nose, same cap and apron). Ignore its volcano.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a rendering that does not match the STYLE ref; the head smaller than described or not inside the left 45%; full body; his face not matching the CHARACTER face; smoke or fire on Vesuvius; pale or pastel colours; anything in his hands but the thumbs-up; the top-left corner busy; wide lava rivers; crowds; the story object not obvious at phone size; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 1 figure: YOU, close-up; nobody else):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON matching the STYLE ref rendering and line style, but brighter, saturated sunny colours. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: A TIGHT close-up of YOU: head and a little of the shoulders only, the head as BIG as the big buried baker's head in the STYLE image (head about 55% of frame height), centred at about 22% of the frame width from the left edge, head top at about 22% of frame height (keep the top-left corner above him clear sky for a word added later). Face drawn EXACTLY like the CHARACTER image's face (same relaxed half-lid eyes, same brows, same line style) but now a BIG cocky carefree grin, one brow raised, totally sure of himself, one white glove hand giving a thumbs-up beside his face. NO food, NO bread, NO props in hand. Background: a SATURATED bright postcard-blue sky, a big clear green Mount Vesuvius behind him on the right side of the frame (NO smoke, NO fire: it is calm), white Roman columns and red tiled roofs of Pompeii low behind his shoulders. Bright warm sun, crisp saturated colours that pop on a dark screen. The right 55% of the frame is only background (it will be covered by the other panel), so keep the face fully inside the left 45%.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v16-l-happy-panel.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
