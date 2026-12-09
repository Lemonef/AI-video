---json
{"id": "ep04-thumb-v6-t1-18h-split-clean", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v6-t1-18h-split-clean.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v6-t1-18h-split-clean.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("18 HOURS LATER") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): before/after: the same happy baker proudly holding up bread in a sunny Pompeii street, then a grey ash body-cast in the same pose in the ruined grey street 18 hours later - the viewer wonders what happened in between.
Zen liked the STORY of an earlier version of exactly this before/after picture ("not too bad") but it "screams a bit too AI": the stickman had anime hair and cheeks, every surface had hatching, paint texture and flour speckles, glossy bread, red lava glow. Keep the composition and the real town background; redraw everything in a clean channel cartoon style with our real stickman head.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v6_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the eruption or the panic not obvious at phone size; hatching, texture, speckles or glossy highlights; red lava or orange glow; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (YOU is the one big figure; no other people; in a before/after split YOU appears twice, which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON with a FULL SCENE: confident medium black outlines, flat colour with one soft shade per shape, NO hatching, NO cross-hatching, NO paint or grain texture, NO flour speckles, NO glossy highlights. The background is a real place drawn SIMPLY: shapes with flat colour and a few clean lines, not every brick. Natural colours, softly saturated (not neon, not orange-heavy). The ash side: grey and charcoal flat shapes, eruption column dark grey, NO red lava, NO orange glow. NOT anime, NOT a storybook painting, NOT a detailed illustration, NOT glossy 3D.
SCENE: A before/after split, divided by a jagged vertical crack down the middle. LEFT half: sunny morning, YOU behind a stone bakery counter, big proud open-mouth grin, one hand raised holding up a round golden loaf, the other hand on the counter, a small basket of loaves on the counter; behind you a simple domed bread oven, a terracotta wall, a short row of columns down the street and two umbrella pines, clear soft-blue sky. RIGHT half, the SAME pose and framing: YOU are a plain smooth grey ash body-cast (simple cracks, dark hollow dot eyes, mouth open in shock, NO blood, NO bones), the loaf grey stone; behind, the same street broken and buried in grey ash, roofless grey walls and broken columns, a dark grey sky with ash falling, a dark grey eruption column on the far right. Head of YOU about 30% of frame height. Keep the top ~22% of the frame sky on both halves for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, orange glow, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v6-t1-18h-split-clean.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
