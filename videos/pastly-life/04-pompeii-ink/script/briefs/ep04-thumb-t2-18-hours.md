---json
{"id": "ep04-thumb-t2-18-hours", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-t2-18-hours.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/thumbs_art/thumbD_art.png", "videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-t2-18-hours.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("18 HOURS") are added later by code, NOT by you. Same rendering as the approved ep02 thumbnail art (STYLE ref): flat colour fills, thick uniform black ink outlines, muted desaturated palette, one big readable emotional face, clean, no grain.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/T2_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass these reference images to the image tool:
- STYLE + RENDERING: `videos/pastly-life/02-blackbeard-ink/assets/thumbs_art/thumbD_art.png` is the approved thumbnail art of an earlier episode. Copy its rendering exactly: line weight, flat fills, muted colours, face design, big-head close framing. Copy its LOOK, not its pirate setting.
- FACE STYLE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design (white round head, dot eyes, expressive mouth). Cartoon stickmen, never realistic people.
Do NOT pass any other image.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: neon or oversaturated colour; glow, bloom, halo, light rays, lens flare or sparkles (the ash cloud and smoke are matte flat fills, never glowing); glossy 3D shading, rim light or gradients; any grain, noise or paper texture; realistic faces; a blank face; characters looking pasted on; ANY text, letters, numbers, logos or stamps (including on walls, signs or shop counters); wrong figure count; gore, blood, bodies; the top 25% of the frame busy.

Characters (every human is one of these cartoon stickmen; exactly 1 figure(s)):
- YOU (the viewer, a worker in a Pompeii bakery, 79 AD): white round head with two black dot eyes (open), black eyebrow strokes and a big expressive black-outlined mouth, the exact face style of the STYLE refs; a plain off-white knee-length Roman work tunic with a simple rope belt, a flour-dusted brown apron, simple leather sandals, thin stick limbs.

PROMPT:
Flat 2D cartoon illustration, thick uniform black ink outlines, flat colour fills with at most one simple shadow tone per object, MUTED slightly desaturated palette (cream and terracotta plaster, dull red roof tiles, olive greens, ash greys, charcoal), low detail, clean. Same artist as the STYLE ref.
SCENE: One street, split by mood (not by a hard line): the LEFT ~30% is a sunny Pompeii market street (cream walls, a fruit stall, blue sky); the RIGHT ~70% is the same street under a black-grey ash sky with grey pumice stones falling, and at the far right end of the street a huge rolling pale-grey cloud of ash coming down the street toward the viewer (flat fills, matte, no glow). YOU stand frozen at the seam between the two halves, medium-close (head about 30% of frame height), turned to look back at the cloud over your shoulder, mouth wide open in shock, one sweat drop, still holding a loaf of bread.
COMPOSITION: the emotion must read at phone size. Keep the TOP ~25% of the frame calm and plain (sky, ash sky or wall, no heads or props) for text added later. Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): neon colours, glowing lava, fire glow, sparkles, bloom, light rays, lens flare, gradients, glossy 3D, rim light, photoreal, grain, noise, texture, motion blur, depth-of-field blur, extra or melted limbs, text.

HARD RULES: exactly 1 figure(s) as described, no other figures or silhouettes; NO text, NO letters, NO numbers, NO logos, NO stamps or writing on anything; no watermarks; no white outline around characters; no gore, no bodies.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-t2-18-hours.json` prints OK. Report: what the image shows, the redo-list check, how the face matches the refs, and any weak areas.
