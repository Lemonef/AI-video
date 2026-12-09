---json
{"id": "ep04-thumb-v7-t3-bread-volcano", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v7-t3-bread-volcano.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v7-t3-bread-volcano.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("JUST SMOKE?") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): close-up of YOU grinning and offering a fresh loaf to the viewer while, right over your shoulder, Vesuvius is exploding - the viewer wonders why he is still smiling.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v7_T3_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a busy background (buildings, crowds); the story object not obvious at phone size; calm or plain faces; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (YOU is the one big figure; no other people; in a before/after split YOU appears twice, which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON: confident medium black outlines, flat colour with one soft shade per shape, NO hatching, NO texture, NO glossy highlights. TIGHT CLOSE-UP like a top YouTube thumbnail: the main face is HUGE and fills most of the frame. ONE story object only. Background PLAIN and simple (one flat colour or a soft two-tone), contrasting with the face. The eruption, when shown, is a dark grey ash column with white lightning, NO red lava, NO orange glow. NOT anime, NOT a storybook painting, NOT glossy 3D.
SCENE: Close-up from the chest up, YOU in the RIGHT half of the frame, the head about 50% of the frame height, a huge relaxed grin, eyes closed happily, one hand pushing a round golden loaf toward the viewer (the loaf big in the foreground). Over your LEFT shoulder in the background: Mount Vesuvius drawn simply, EXPLODING with a giant dark grey ash column with white lightning, filling the left-centre background. Sky: plain flat dusty grey-blue. No other people, no buildings. Keep the top-left ~25% of the frame plain sky for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, orange glow, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v7-t3-bread-volcano.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
