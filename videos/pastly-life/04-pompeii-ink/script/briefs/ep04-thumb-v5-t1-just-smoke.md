---json
{"id": "ep04-thumb-v5-t1-just-smoke", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v5-t1-just-smoke.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v5-t1-just-smoke.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("JUST SMOKE?") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): YOU happily keep selling bread, totally oblivious, while behind you Vesuvius explodes and the whole town runs screaming - the viewer asks: why is he not running?.
Three versions were rejected. v2: "AI slop" (no idea, tidy clip-art). v3: "looks very AI and loud" (anime kid face, hatching everywhere, orange fire). v4: clean and calm but "too plain, doesn't tell the story, should make them question" (empty sky, nothing happening). This one: v4's clean lines and real stickman, but EXAGGERATED acting and a story-packed scene: the eruption, the panic, the danger, all readable in one glance.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v5_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the eruption or the panic not obvious at phone size; calm or plain faces; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (YOU is the one big figure; small simple background townspeople as described in the scene are allowed; in a before/after split YOU appears twice, which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CARTOON like a popular stickman history YouTube channel (Ink-style): confident medium black outlines, flat colour with at most ONE soft shade per shape, NO hatching, NO texture, NO painterly brushwork. The STORY must be loud, the rendering clean. EXAGGERATED cartoon acting: huge expressive eyes and mouths, big readable poses, sweat drops, motion lines. Colour: ash-darkened sky (dark grey to dusty grey-blue), warm beige town, ONE accent colour; the eruption column is dark grey/black with white volcanic lightning flashes, NOT red lava rivers, NO orange fire glow over the whole image, NO neon. Background people are simple small stickmen (white round heads, dot eyes, stick limbs, plain tunics), drawn simply. NOT anime, NOT a storybook painting, NOT glossy 3D.
SCENE: YOU big in the right-centre foreground behind a simple stone bakery counter, a huge carefree grin, eyes closed, holding out a round golden loaf to the viewer like a salesman, the other hand waving 'relax'. Behind you, filling the LEFT half of the background: Mount Vesuvius EXPLODING, a gigantic dark grey ash column with white lightning flashes rising and spreading at the top like an umbrella pine, grey pumice stones raining down. Between you and the volcano, 4-6 small panicked townspeople running away across the frame, arms up, mouths wide open screaming, one carrying a goat, one with a basket on his head. Head of YOU about 35% of frame height. Keep the top-left ~22% of the frame calmer grey sky for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, orange glow, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v5-t1-just-smoke.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
