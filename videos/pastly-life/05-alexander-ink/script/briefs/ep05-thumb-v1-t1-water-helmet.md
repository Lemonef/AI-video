---json
{"id": "ep05-thumb-v1-t1-water-helmet", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-thumb-v1-t1-water-helmet.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/script/**", "videos/pastly-life/05-alexander-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-thumb-v1-t1-water-helmet.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep05 of a stickman true-history channel: Alexander the Great, 326-325 BC. Title: "Alexander REFUSED". The thumbnail words are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): Alexander refuses the last water: dying of thirst in the desert, he tips a helmet of water onto the sand while his parched soldiers stare. The viewer wonders why.
Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one idea, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/05-alexander-ink/assets/thumbs_art/v1_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- STYLE: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png`. Match its rendering EXACTLY: line weight, the soft one-step shading, colour feel, the face size and finish. This is the look the channel owner approved; the new image must look like it was drawn by the same hand. Ignore its volcano and its bakery clothes.
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the main face smaller than described; a rendering that does not match the STYLE ref; the water stream not clearly visible at phone size; Alexander not clearly the king (no plume or cape); soldiers bigger than Alexander; the idea not readable at phone size; neon; glossy 3D; a blank face; ANY text, letters, numbers, logos or signs; wrong figure count; gore, blood or bones; any rope or cord around the face or neck.

Characters (1 king + 2 or 3 soldiers; nobody else):
- ALEXANDER THE GREAT (king of Macedon, 326-325 BC): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair; wearing a shiny bronze-gold Greek helmet with a tall WHITE horsehair plume and open face (the head stays white and round inside it), a short RED cape, a white-and-gold linen cuirass, stick-thin black arms and legs, white round glove hands. He must read instantly as 'the king'.
- MACEDONIAN SOLDIERS: same stickman design (plain white round head, dot eyes, no nose), plain bronze helmets without plumes, dusty brown tunics, no capes; clearly lower rank than the king.

PROMPT:
CLEAN CHANNEL CARTOON matching the STYLE ref exactly. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: On the RIGHT, big and close (head about 45% of frame height, waist-up): ALEXANDER in three-quarter view, chin up, eyes shut, a proud stubborn mouth, holding a bronze helmet upside down at arm's length and POURING a THICK bright blue-white arc of water onto cracked dry sand, as wide as his forearm, with a big splash: it must read at phone size. On the LEFT, smaller and further back: 2 or 3 parched SOLDIERS, tongues out, sweat drops, eyes huge in shock, one reaching toward the falling water. Plain hot ORANGE-to-yellow desert sky as a smooth gradient, a low dune line, nothing else. Keep the top-left ~25% calm sky for text added later.
COMPOSITION: the idea and the main face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, hair, detailed painting, hatching, texture, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-thumb-v1-t1-water-helmet.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
