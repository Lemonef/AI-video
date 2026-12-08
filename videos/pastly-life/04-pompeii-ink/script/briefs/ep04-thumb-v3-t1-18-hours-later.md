---json
{"id": "ep04-thumb-v3-t1-18-hours-later", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v3-t1-18-hours-later.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "assets/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**", "videos/pastly-life/04-pompeii-ink/thumbs/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-v3-t1-18-hours-later.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("18 HOURS LATER") are added later by code, NOT by you.
THE IDEA (the picture must sell this at phone size): before/after: the same baker, smiling at his counter, then turned into a grey ash body-cast 18 hours later (Pompeii's famous plaster casts) - shocking and true.
The last version was rejected as "AI slop": thick uniform vector outlines, flat fills, emoji faces and tidy clip-art houses. This one must look hand-drawn by a skilled artist.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/v3_T1_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass ONLY this reference image to the image tool:
- FACE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design only (white round head, dot eyes, expressive mouth). Redraw it in the hand-drawn sketch style; do NOT copy that sheet's flat rendering.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: vector clip-art look (thick uniform outlines + flat fills); neon or glowing colour; glossy 3D; a blank face; the idea not readable at phone size; ANY text, letters, numbers, logos or signs; wrong figure count; gore or bones; any rope or cord around the face or neck.

Characters (exactly 1 figure; in T1 the before and after halves show the SAME one figure twice, which is allowed):
- YOU (the viewer, a young worker in a Pompeii bakery, 79 AD): a stickman with a big white round head, two black dot eyes, expressive eyebrows and mouth, a messy tuft of short brown hair; an off-white knee-length Roman work tunic with a rope belt, a flour-dusted brown apron, leather sandals, thin stick limbs. Same head and face design as the FACE ref, but redrawn in the hand-drawn sketch style below.

PROMPT:
HAND-DRAWN INK SKETCH illustration, like a skilled YouTube explainer artist drew it with a pen and coloured it: thin-to-medium black lines with natural varied weight and a slight wobble, cross-hatching for shadows, painterly textured colour in the background (visible brush texture in sky, walls and ground), warm natural saturated colour (clear blue sky, warm terracotta, golden bread, dark ash greys), strong light and shadow, depth: a big foreground subject and a deep background. NOT vector clip-art, NOT flat fills with thick uniform outlines, NOT neon, NOT glowing, NOT glossy 3D.
SCENE: A before/after split, divided by a jagged vertical crack running down the middle. LEFT half, bright sunny morning: YOU behind a stone bakery counter, big proud grin, holding up a round golden loaf of bread, blue sky, terracotta wall. RIGHT half, the SAME pose and framing, but YOU are now a grey crumbly ash body-cast like the famous Pompeii plaster casts (grey cracked surface, hollow dark eye holes, mouth open, NO blood, NO bones), still holding a grey stone loaf; behind, a black-grey ash sky with grey pumice falling and the tall umbrella-pine shaped eruption cloud far behind. Both halves medium-close (head about 30% of frame height). Keep the top ~22% of the frame plain sky on both sides for text added later.
COMPOSITION: the idea and the face must read at phone size (about 200 px wide). Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): vector clip-art, thick uniform outlines, flat fills, neon, glow, bloom, lens flare, glossy 3D, photoreal, motion blur, extra or melted limbs, text, gore.

HARD RULES: the figure(s) as described, no other people; NO text, NO letters, NO numbers, NO logos or writing on anything; no watermarks; no gore, no bones, no blood.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-v3-t1-18-hours-later.json` prints OK. Report: what the image shows, the redo-list check, and any weak areas.
