---json
{"id": "ep04-thumb-v13-t1-volcano-faceoff", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v13-t1-volcano-faceoff.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T2_art.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v13-t1-volcano-faceoff.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("JUST SMOKE?") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): face-off like a roaring lion vs a calm chimp: on the left Vesuvius erupts straight at you, on the right you stay calm, chin in hand - the viewer wonders why Pompeii didn't leave.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v13_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- LAYOUT: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png`. This picture is ALMOST final. Keep it the SAME: same volcano, same eruption, lightning, embers, rocks, sky, same framing and positions, same rendering. The ONLY change: redraw the man on the right.
- CHARACTER: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T2_art.png`. The man on the right must look EXACTLY like the man in this image: plain perfectly round white head, two small black DOT eyes with flat half-lid lines, simple short brows, a small simple line smile, NO nose, cap and apron as drawn there, thinner simpler lines. In the LAYOUT image the face is too big and too detailed (heavy lids, big smirk); fix that so the face matches the CHARACTER image. Keep the pose: calm, hand on chin, facing the volcano.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a rendering that does not match the STYLE ref; volcano and YOU not facing each other; the calm face not clearly calm; the eruption not clearly blasting toward YOU; wide lava rivers; buildings or crowds; the story object not obvious at phone size; calm or plain faces; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 1 figure: YOU on the right; the volcano is the other 'character'; nobody else):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON matching the STYLE ref exactly. Composition like a famous face-off image: two BIG heads in PROFILE facing each other across the frame, very close, one screaming, one calm. Soft dusky background (muted purple-grey dusk sky, a smooth gradient) so the two white heads pop. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: On the LEFT, filling the left half: Mount Vesuvius drawn BIG and close, leaning in like the lion, ERUPTING sideways toward you: a huge dark grey-black ash column with a glowing red-orange core bursting out of the crater, glowing red-orange rock and embers spraying toward the right, two white lightning bolts, a few glowing streaks down its slope (no wide lava rivers). The blast reaches toward the right figure like a roar. On the RIGHT: YOU in PROFILE facing left toward the volcano, head and shoulders, head about 50% of frame height, completely calm and unbothered, eyes half-closed, a small thoughtful smile, one hand on your chin like a thinker, a few grey ash flakes landing on your cap. The gap between the eruption and your face is small. Soft dusky purple-grey sky. Keep the top-right ~20% of the frame calm sky for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v13-t1-volcano-faceoff.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
