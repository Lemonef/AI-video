---json
{"id": "ep04-thumb-v4-t3-im-safe", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v4-t3-im-safe.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v4-t3-im-safe.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("I'M SAFE") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): people really tied pillows to their heads against falling stones; you grin with total confidence and a thumbs up while a big rock is about to land on you - funny and true.
Two versions were rejected. v2: "AI slop" (no idea, tidy clip-art). v3: "looks very AI and loud": the stickman turned into an anime kid (nose, cheeks, hair), every surface hatched and textured, everything saturated orange with fire and lava. This one: calm, simple, lots of empty sky, our real stickman, the idea readable instantly.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v4_T3_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; busy background (more than 2 objects); fire, lava, glow or orange/red sky; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 1 figure; in T1 the before and after halves show the SAME one figure twice, which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN SIMPLE CARTOON like a popular stickman history YouTube channel: confident medium black outlines, soft flat colour with at most ONE light shade per shape, NO hatching, NO texture, NO painterly brushwork, NO fine detail. LOTS OF EMPTY SPACE: a big plain sky that is one smooth colour or a soft two-tone gradient, a simple ground, and only 1-2 background objects drawn simply. CALM MUTED palette: soft light blue or soft grey sky, sand and beige, ONE accent colour only. NO fire, NO lava, NO orange glow, NO red sky, NO sparks. The character is big and is the only busy thing in the picture. NOT anime, NOT a storybook painting, NOT a detailed illustration, NOT glossy 3D.
SCENE: YOU big in the foreground (head about 35% of frame height), a fat plain off-white pillow tied on top of your head with a soft cloth scarf knotted under the chin (NO rope near the face or neck), confident grin, one eye winking, a big thumbs up to the viewer. Directly above the pillow, one big grey pumice rock falling straight at it (2-3 motion lines). Background: a plain flat soft-grey sky with a few small grey dots falling, a simple low line of beige houses at the bottom, nothing else. NO fire, NO orange. Keep the top-left ~22% of the frame plain grey sky for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, busy background, fire, lava, glow, orange sky, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: the figure(s) as described, no other people; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v4-t3-im-safe.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
