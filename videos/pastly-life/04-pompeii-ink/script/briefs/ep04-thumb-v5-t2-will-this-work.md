---json
{"id": "ep04-thumb-v5-t2-will-this-work", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v5-t2-will-this-work.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v5-t2-will-this-work.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("WILL THIS WORK?") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): people really tied pillows to their heads against the falling stones; YOU try it with a big nervous fake-confident grin while a rock BIGGER than your head is about to land on you - the viewer asks: would a pillow work?.
Three versions were rejected. v2: "AI slop" (no idea, tidy clip-art). v3: "looks very AI and loud" (anime kid face, hatching everywhere, orange fire). v4: clean and calm but "too plain, doesn't tell the story, should make them question" (empty sky, nothing happening). This one: v4's clean lines and real stickman, but EXAGGERATED acting and a story-packed scene: the eruption, the panic, the danger, all readable in one glance.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v5_T2_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the eruption or the panic not obvious at phone size; calm or plain faces; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (YOU is the one big figure; small simple background townspeople as described in the scene are allowed; in a before/after split YOU appears twice, which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CARTOON like a popular stickman history YouTube channel (Ink-style): confident medium black outlines, flat colour with at most ONE soft shade per shape, NO hatching, NO texture, NO painterly brushwork. The STORY must be loud, the rendering clean. EXAGGERATED cartoon acting: huge expressive eyes and mouths, big readable poses, sweat drops, motion lines. Colour: ash-darkened sky (dark grey to dusty grey-blue), warm beige town, ONE accent colour; the eruption column is dark grey/black with white volcanic lightning flashes, NOT red lava rivers, NO orange fire glow over the whole image, NO neon. Background people are simple small stickmen (white round heads, dot eyes, stick limbs, plain tunics), drawn simply. NOT anime, NOT a storybook painting, NOT glossy 3D.
SCENE: Low angle. YOU big in the foreground (head about 35% of frame height), a fat off-white pillow tied on top of your head with a soft cloth scarf knotted under the chin (NO rope near the face or neck), a huge nervous fake grin with gritted teeth, sweat drops flying, eyes looking UP in fear, one shaky thumbs up. Above, a big grey pumice rock (bigger than your head) falling straight at the pillow, about a head's height above it, with motion lines. Behind: Mount Vesuvius erupting a huge dark grey ash column with white lightning, pumice raining, and 3-4 small townspeople running in panic, two also with pillows on their heads, one holding a cooking pot over his head. Keep the top-left ~22% of the frame grey sky for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, orange glow, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v5-t2-will-this-work.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
