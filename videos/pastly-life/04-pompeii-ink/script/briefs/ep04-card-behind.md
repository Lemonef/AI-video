---json
{"id": "ep04-card-behind", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-card-behind.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/card_baker_a.png", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-card-behind.plan_check.md"}
---
# Goal
ONE sheet of 2 minimal stick figures for the ep04 explain cards, in the style of the first reference image.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): `videos/pastly-life/04-pompeii-ink/assets/ink/sheets/card_behind.png`

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM with the context images as STYLE references; image 1 is the look to match. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it next to image 1, and redo (up to 3 times) if: any figure has gloves, fingers, shoes, teeth or shading; limbs are not single thin lines; there are not exactly 2 separate figures; the head size changes; any text appears.

PROMPT:
One 16:9 picture with exactly 2 separate stick figures side by side, both VERY LARGE (about 90% of the picture height), wide white space between them, nothing overlapping. Both are seen FROM BEHIND, standing still and looking up into the distance to the right, so no face is visible. Draw it in EXACTLY the style of the first reference image: minimal stick figure, big perfectly round plain white head, two small solid black dot eyes, one small simple mouth, arms and legs are single thin black lines, the hands are just the end of the line, the feet are a tiny short black line. One thin clean even black outline. Flat muted colours. NO gloves, NO fingers, NO sandals or shoes, NO teeth, NO eyelids, NO chubby body, NO shading, NO gradients, NO gloss, NO 3D, NO texture, NO drop shadow, NO mascot look. LEFT figure = the same baker as the last drawing in the first reference image: small soft off-white baker cap, plain knee-length off-white tunic, brown apron straps tied at the back. RIGHT figure = PLINY, a 17 year old rich Roman student: the back of the round white head is covered by short plain flat brown hair (one simple shape, a few curls on the edge), plain knee-length off-white tunic with one thin dark red stripe down each shoulder, one rolled-up scroll held under the arm, NO cap and NO apron. Same head size and same line weight in both. PURE FLAT WHITE background, no floor line, no frame. Absolutely NO text, letters, numbers or logos. 

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-card-behind.json` prints OK. Report what the image shows.
