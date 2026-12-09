---json
{"id": "ep04-thumb-v8-t1-crazy-split", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v8-t1-crazy-split.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v8-t1-crazy-split.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("MORNING / 18 HOURS LATER") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): before/after with crazy contrast: a happy baker in a bright sunny morning, a big red arrow, the same baker as a grey ash body-cast in a black night lit red by the erupting volcano - the viewer wonders what happened in those 18 hours.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v8_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; weak contrast between the halves; buildings or crowds; the story object not obvious at phone size; calm or plain faces; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (YOU is the one big figure; no other people; YOU appears twice (before and after), which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON with EXTREME CONTRAST between the two halves, like a top mobile-game thumbnail: confident black outlines, flat bold colour with one soft shade per shape, NO hatching, NO texture. LEFT half: bright saturated sky blue, puffy white clouds, sunny, happy. RIGHT half: near-black night sky with deep purple-black ash clouds, the volcano blasting with a deep red-orange glow at its crater and white lightning; the glow lights the right half dramatically. The two halves must feel like opposite worlds. NOT anime, NOT a storybook painting, NOT glossy 3D.
SCENE: A hard straight vertical split down the middle (a clean edge, slightly diagonal). LEFT half: YOU big, from the chest up (head about 45% of frame height), huge happy grin, holding up one round golden loaf, bright blue sky and white clouds, nothing else. RIGHT half: the SAME pose and size, YOU as a plain grey cracked ash body-cast (dark hollow eyes, mouth open in shock, NO blood, NO bones), grey loaf, rim-lit red-orange from behind; behind: black sky, purple-black ash cloud, Mount Vesuvius small in the distance erupting with a red-orange glow and white lightning, grey ash falling. A BIG thick red curved arrow with a white outline goes from the left figure to the right figure across the split, at chest height. Keep the top ~20% of BOTH halves empty sky for text labels added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v8-t1-crazy-split.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
