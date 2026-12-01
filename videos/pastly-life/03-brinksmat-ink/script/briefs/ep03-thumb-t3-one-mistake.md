---json
{"id": "ep03-thumb-t3-one-mistake", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python -I tools/ink/check_art.py videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/ep03-thumb-t3-one-mistake.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/**", "videos/pastly-life/03-brinksmat-ink/script/**", "videos/pastly-life/03-brinksmat-ink/final/**"], "context_files": ["videos/pastly-life/02-blackbeard-ink/assets/thumbs_art/thumbD_art.png", "videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png"], "plan_check": "videos/pastly-life/03-brinksmat-ink/script/briefs/ep03-thumb-t3-one-mistake.plan_check.md"}
---
# Goal
YouTube THUMBNAIL ART (no text) for ep03 of a stickman true-history channel: the 1983 Brink's-Mat gold robbery at Heathrow, the viewer is one of the robbers. The thumbnail words are added later by code, NOT by you. Same rendering as the approved ep02 thumbnail art (STYLE ref): flat colour fills, thick uniform black ink outlines, muted desaturated palette, one big readable emotional face, clean, no grain.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): videos/pastly-life/03-brinksmat-ink/assets/thumbs_art/T3_art.png. Do not edit any other file.

# Steps
Use your built-in image generation tool. Generate ONE image and SAVE it as PNG at the exact path (overwrite it on each redo). Pass these reference images to the image tool:
- STYLE + RENDERING: `videos/pastly-life/02-blackbeard-ink/assets/thumbs_art/thumbD_art.png` is the approved thumbnail art of the previous episode. Copy its rendering exactly: line weight, flat fills, muted colours, face design, big-head close framing. Copy its LOOK, not its pirate setting.
- FACE STYLE: `videos/pastly-life/02-blackbeard-ink/assets/ink/sheets/master_crew.png`. Copy the stickman head and face design (white round head, dot eyes, expressive mouth). Cartoon stickmen, never realistic people.
Do NOT pass any other image.

Then LOOK at your result and redo (up to 3 times) if ANY of these show: neon or oversaturated colour; glow, bloom, halo, light rays, lens flare or sparkles; glossy 3D shading, rim light or gradients; any grain, noise or paper texture; realistic faces; a blank face; characters looking pasted on; ANY text, letters, numbers, logos or stamps (including on gold bars, the calendar, signs, the TV or the car); wrong figure count; gore, blood, weapons; the top 25% of the frame busy.

Characters (every human is one of these cartoon stickmen; exactly 2 figure(s)):
- YOU (the viewer, a 1983 London robber): white round head with two black dot eyes (open), black eyebrow strokes and a big expressive black-outlined mouth, the exact face style of the STYLE refs; a black knitted balaclava ROLLED UP onto the top of the head like a beanie so the whole face shows; dark navy zip jacket, black gloves, dark trousers, thin stick limbs.
- DETECTIVE (1983 London): same stickman build and face style, beige belted trench coat, brown tweed flat cap, stern narrowed eyes, small notebook and pencil in hand.

PROMPT:
Flat 2D cartoon illustration, thick uniform black ink outlines, flat colour fills with at most one simple shadow tone per object, MUTED slightly desaturated palette (slate greys, steel blue-greys, worn browns, dull mustard GOLD for the bars - gold is the one accent, matte and flat, never shiny), low detail, clean. Same artist as the STYLE ref.
SCENE: YOU in the LEFT-centre, lounging back on a small pile of gold bars in a 1983 suburban living room (patterned brown carpet, orange-brown sofa, a boxy TV set with a blank screen, a lamp that is OFF), big smug grin, eyes half-closed contentedly, one hand behind the head. Behind you on the RIGHT a window with net curtains: the DETECTIVE's head and shoulders peer in through the glass from outside, eyes narrowed, writing in a notebook. Grey overcast daylight outside.
COMPOSITION: the emotion must read at phone size. Keep the TOP ~25% of the frame calm and plain (wall, ceiling or sky, no heads or props) for text added later. Wide 16:9 landscape, 1672x941 or the closest 16:9 size (never below 1500 px wide).

AVOID (keep short): neon colours, shiny metallic gold, sparkles, glow, bloom, light rays, lens flare, gradients, glossy 3D, rim light, photoreal, grain, noise, texture, motion blur, depth-of-field blur, extra or melted limbs, text.

HARD RULES: exactly 2 figure(s) as described, no other figures or silhouettes; NO text, NO letters, NO numbers, NO logos, NO stamps or writing on anything; no watermarks; no white outline around characters; no gore.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/03-brinksmat-ink/assets/ink/art_manifests/ep03-thumb-t3-one-mistake.json` prints OK. Report: what the image shows, the redo-list check, how the faces match the refs, and any weak areas.
