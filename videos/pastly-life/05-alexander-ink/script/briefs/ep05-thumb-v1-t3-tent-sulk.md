---json
{"id": "ep05-thumb-v1-t3-tent-sulk", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-thumb-v1-t3-tent-sulk.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/script/**", "videos/pastly-life/05-alexander-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-thumb-v1-t3-tent-sulk.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep05 of a stickman true-history channel: Alexander the Great, 326-325 BC. Title: "Alexander REFUSED". The thumbnail words are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): Alexander alone in his tent, arms crossed, refusing to come out, while two worried generals peek in. The viewer wonders what he refused.
Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one idea, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/05-alexander-ink/assets/thumbs_art/v1_T3_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- STYLE: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png`. Match its rendering EXACTLY: line weight, the soft one-step shading, colour feel, the face size and finish. This is the look the channel owner approved; the new image must look like it was drawn by the same hand. Ignore its volcano and its bakery clothes.
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the main face smaller than described; a rendering that does not match the STYLE ref; Alexander not clearly sulking; generals not clearly peeking in; tent full of objects; the idea not readable at phone size; neon; glossy 3D; a blank face; ANY text, letters, numbers, logos or signs; wrong figure count; gore, blood or bones; any rope or cord around the face or neck.

Characters (1 king + 2 generals (heads only); nobody else):
- ALEXANDER THE GREAT (king of Macedon, 326-325 BC): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair; wearing a shiny bronze-gold Greek helmet with a tall WHITE horsehair plume and open face (the head stays white and round inside it), a short RED cape, a white-and-gold linen cuirass, stick-thin black arms and legs, white round glove hands. He must read instantly as 'the king'.
- TWO GENERALS: same stickman design, bronze helmets with small red crests, worried faces; only their heads and one hand each are visible.

PROMPT:
CLEAN CHANNEL CARTOON matching the STYLE ref exactly. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: Inside a plain warm-beige canvas army tent. CENTRE-RIGHT: ALEXANDER sitting on a simple wooden stool, big in frame (head about 45% of frame height), front view, arms crossed tight, eyes shut, cheeks puffed in a sulky stubborn pout, the plume drooping a little. On the LEFT edge: the tent flap pulled open by a hand, and TWO worried GENERALS' heads peeking in, sweat drops, eyebrows up. Warm soft lantern light, plain canvas walls, nothing else in the tent. Keep the top-left ~22% plain canvas for text added later.
COMPOSITION: the idea and the main face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, hair, detailed painting, hatching, texture, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-thumb-v1-t3-tent-sulk.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
