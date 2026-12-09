---json
{"id": "ep04-thumb-v14-t1-buried-split", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v14-t1-buried-split.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v7_T2_art.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v10_T1_art.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v14-t1-buried-split.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("POMPEII / BURIED") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): the same baker before and after: happy in sunny Pompeii on the left, then the same face terrified and being buried in ash on the right.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v14_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- LAYOUT: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v10_T1_art.png`. This picture is ALMOST final. Keep it the SAME: split, arrow, street, volcano, ash, columns, colours, framing and rendering. The ONLY change: redraw the two people.
- CHARACTER: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v7_T2_art.png`. Both people must be THIS stickman: plain perfectly round WHITE head, simple eyes, simple brows, simple mouth, NO nose, off-white cap and brown apron, the same line weight. In the LAYOUT image the big right figure is a grey cracked stone statue with black hollow eye holes: that reads as a skull, not our character. Fix it as the SCENE says.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a rendering that does not match the STYLE ref; the right figure grey, stone, cracked or with black hollow eye holes (skull look); the left figure not the same stickman; the split, arrow or volcano changed from the LAYOUT; wide lava rivers; crowds; the story object not obvious at phone size; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 2 figures, both the same YOU: small happy one on the left, big terrified one on the right; nobody else):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON matching the LAYOUT ref exactly: same diagonal before/after split, same colours and line style. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: Keep the LAYOUT image: diagonal split, small happy waving baker in a sunny street on the left, the red curved arrow, the big erupting Vesuvius, ash and pumice and broken columns on the right. Only the two figures change to the CHARACTER stickman: LEFT the same small baker but with the CHARACTER head (plain white round head, dot eyes, simple happy smile). RIGHT the big figure: the SAME white round stickman head as the CHARACTER image (NOT grey stone, NOT cracked, NO black hollow eye holes, NO skull look), terrified like the CHARACTER: wide white eyes with small black pupils, raised worried brows, a wide-open scared mouth, a tear or two, grey ash dust smudges and a few ash flakes on the white face and cap, sunk to the chest in a heap of grey ash and pumice, both white glove hands up in panic. Keep the top-left ~25% calm sky and the top-right band above the big head free for words added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v14-t1-buried-split.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
