---json
{"id": "ep04-thumb-v15-t1-buried-split", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v15-t1-buried-split.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v14_T1_art.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v15-t1-buried-split.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("POMPEII / BURIED") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): the same baker before and after: happy and relaxed in sunny Pompeii on the left, then terrified and buried in ash on the right.
Earlier versions were medium shots with a busy town, five running people, ovens and rocks: the eye wanders and the face is small. Top YouTube thumbnails go TIGHT on one big face with ONE story object on a plain background. This one: our clean stickman, huge in frame, one object, plain background, readable in half a second.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v15_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY these two reference images to the image tool:
- LAYOUT: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v14_T1_art.png`. The RIGHT half of this picture (right of the diagonal) is final: keep it pixel-for-pixel the same. Only the LEFT half gets redrawn, as the SCENE says. Keep the diagonal line and the red arrow.
- CHARACTER: `videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v12_T1_art.png`. The channel owner said this face is perfect: the left baker's face must be drawn the same way (white round head, those eyes, brows and line mouth, no nose, same cap and apron). Ignore its volcano.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: the head is not the plain white round stickman head (any nose, cheeks, hair, skin colour); hatching or texture; the face smaller than described; a rendering that does not match the STYLE ref; ANY change right of the diagonal; the left baker small, full-body or stiff; his face not matching the CHARACTER face; smoke on the left-side Vesuvius; the top-left corner busy; wide lava rivers; crowds; the story object not obvious at phone size; red lava rivers or orange glow over the image; neon; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 2 figures, both the same YOU: big happy one on the left, big terrified one on the right; nobody else):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): the channel's STICKMAN, exactly the FACE ref head: a plain perfectly round WHITE head, two small black dot eyes, simple black eyebrows and a simple line mouth, NO nose, NO cheeks, NO ears, NO hair (a small off-white cloth cap instead); stick-thin black arms and legs, white round glove hands; an off-white knee-length Roman tunic with a rope belt and a plain brown apron.

PROMPT:
CLEAN CHANNEL CARTOON matching the LAYOUT ref exactly: same diagonal before/after split, same colours and line style. NOT anime, NOT a storybook painting, NOT glossy 3D, NO hatching, NO texture.
SCENE: RIGHT of the diagonal: keep EXACTLY as in the LAYOUT image (the buried terrified baker, ash, pumice, columns, erupting volcano, lightning, the red curved arrow). Do not change anything right of the diagonal line. LEFT of the diagonal: redraw it. The small stiff full-body waving man and the flat blue empty street are weak. New left half: the SAME baker drawn BIG, head and shoulders filling most of the left half's height (head about 35% of frame height), placed in the lower part of the left half so the top-left corner stays calm sky for the word added later. Face drawn EXACTLY like the CHARACTER image's face (same eyes with the relaxed half-lid lines, same brows, same line smile), but happy and carefree: a big content grin, one white glove hand waving hello, NO bread or food in hand (Zen rejected bread before). Behind him a warm sunny Pompeii street: a Roman column porch, a red tiled roof, a bakery oven arch, and far behind on the horizon a calm green-grey Mount Vesuvius with NO smoke (the same mountain that erupts on the right). Warm golden afternoon light, soft blue sky, same line style as the right half.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): anime, nose, detailed painting, hatching, texture, lava rivers, neon, glossy 3D, photoreal, extra limbs, text, gore.

HARD RULES: only the figures described; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v15-t1-buried-split.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
