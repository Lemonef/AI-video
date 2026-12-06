---json
{"id": "ep04-thumb-t3-pillow", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-t3-pillow.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/research/**", "videos/pastly-life/04-pompeii-ink/packaging/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/thumbs_art/thumbD_art.png", "videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-thumb-t3-pillow.plan_check.md", "builders": ["codex"]}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep04 of a stickman true-history channel: Pompeii, 79 AD, the eruption of Vesuvius; the viewer is a bakery worker. The thumbnail words ("A PILLOW?") are added later by code, NOT by you. Same rendering as the approved ep02 thumbnail art (STYLE ref): flat colour fills, thick uniform black ink outlines, muted desaturated palette, one big readable emotional face, clean, no grain.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/04-pompeii-ink/assets/thumbs_art/T3_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass these reference images to the image tool:
- STYLE + RENDERING: `videos/pastly-life/02-blackbeard-ink/assets/thumbs_art/thumbD_art.png` is the approved thumbnail art of an earlier episode. Copy its rendering exactly: line weight, flat fills, muted colours, face design, big-head close framing. Copy its LOOK, not its pirate setting.
- FACE STYLE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design (white round head, dot eyes, expressive mouth). Cartoon stickmen, never realistic people.
Do NOT pass any other image.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: any rope or cord around the face or neck (reads as a noose); a mushroom-shaped cloud; neon or oversaturated colour; glow, bloom, halo, light rays, lens flare or sparkles (the ash cloud and smoke are matte flat fills, never glowing); glossy 3D shading, rim light or gradients; any grain, noise or paper texture; realistic faces; a blank face; characters looking pasted on; ANY text, letters, numbers, logos or stamps (including on walls, signs or shop counters); wrong figure count; gore, blood, bodies; the top 25% of the frame busy.

Characters (every human is one of these cartoon stickmen; exactly 1 figure(s)):
- YOU (the viewer, a worker in a Pompeii bakery, 79 AD): white round head with two black dot eyes (open), black eyebrow strokes and a big expressive black-outlined mouth, the exact face style of the STYLE refs; a plain off-white knee-length Roman work tunic with a simple rope belt, a flour-dusted brown apron, simple leather sandals, thin stick limbs.

PROMPT:
Flat 2D cartoon illustration, thick uniform black ink outlines, flat colour fills with at most one simple shadow tone per object, MUTED slightly desaturated palette (cream and terracotta plaster, dull red roof tiles, olive greens, ash greys, charcoal), low detail, clean. Same artist as the STYLE ref.
SCENE: YOU in the centre, medium-close (head about 35% of frame height), running toward the viewer with a BIG fat off-white pillow tied on top of your head with a WIDE soft cloth scarf knotted in a bow under the chin (a cloth band like a bonnet strap; NO rope anywhere near the face or neck, nothing loops around the neck) (the pillow must read clearly as a pillow: plump rectangle with corner tufts), arms up, terrified face with wide eyes and an open shouting mouth. Grey pumice stones the size of fists falling around you, one bouncing off the pillow. Behind, a dark street with a tall dark grey ash cloud shaped like an Italian umbrella pine tree: a very tall thin straight trunk that spreads at the top into a wide FLAT layered canopy (NOT a round mushroom cap, nothing like a nuclear explosion) rising over the rooftops.
COMPOSITION: the emotion must read at phone size. Keep the TOP ~25% of the frame calm and plain (sky, ash sky or wall, no heads or props) for text added later. Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): neon colours, glowing lava, fire glow, sparkles, bloom, light rays, lens flare, gradients, glossy 3D, rim light, photoreal, grain, noise, texture, motion blur, depth-of-field blur, extra or melted limbs, text.

HARD RULES: exactly 1 figure(s) as described, no other figures or silhouettes; NO text, NO letters, NO numbers, NO logos, NO stamps or writing on anything; no watermarks; no white outline around characters; no gore, no bodies.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-thumb-t3-pillow.json` prints OK. Report: what the image shows, the redo-list check, how the face matches the refs, and any weak areas.
