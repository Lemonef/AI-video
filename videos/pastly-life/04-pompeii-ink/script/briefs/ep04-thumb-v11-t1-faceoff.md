---json
{"id": "ep04-thumb-v11-t1-faceoff", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v11-t1-faceoff.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v7_T3_art.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v11-t1-faceoff.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("JUST SMOKE?") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): face-off: a panicked Pompeii neighbour screams right in your face while you stay calm with a hand on your chin, thinking it is just smoke - the viewer wonders why people didn't run.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v11_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- STYLE: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v7_T3_art.png`. Match its rendering EXACTLY: line weight, the soft one-step shading, colour feel, the face size and finish. This is the look the channel owner approved; the new image must look like it was drawn by the same hand.
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design EXACTLY (plain white round head, dot eyes, simple brows and mouth, no nose). Copy its clean line style too. Ignore its pirate clothes.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a rendering that does not match the STYLE ref; heads not in profile or not facing each other; the calm face not clearly calm or the scream not clearly a scream; buildings or crowds; the story object not obvious at phone size; calm or plain faces; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 2 figures: the NEIGHBOUR on the left and YOU on the right, nobody else):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON matching the STYLE ref exactly. Composition like a famous face-off image: two BIG heads in PROFILE facing each other across the frame, very close, one screaming, one calm. Soft dusky background (muted purple-grey dusk sky, a smooth gradient) so the two white heads pop. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: LEFT: a NEIGHBOUR stickman (same channel stickman head as the FACE ref, a plain grey-blue tunic, NO cap, NO apron) in PROFILE facing right, head and shoulders, head about 50% of frame height, leaning forward, mouth OPEN HUGE in a scream toward you, eyes wide, eyebrows up, sweat drops flying, one arm pointing back over his shoulder at the volcano. RIGHT: YOU in PROFILE facing left, head and shoulders, head about 50% of frame height, calm and unbothered, eyes half-closed, a small smug smile, one hand on your chin thinking. The two faces are close, nose to nose with a small gap. In the background between and behind them, small and far: Mount Vesuvius erupting a dark grey ash column with white lightning (no lava). Keep the top-centre ~20% of the frame calm sky for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v11-t1-faceoff.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
