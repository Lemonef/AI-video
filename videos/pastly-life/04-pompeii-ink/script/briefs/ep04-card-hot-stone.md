---json
{"id": "ep04-card-hot-stone", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-card-hot-stone.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/card_baker_a.png", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-card-hot-stone.plan_check.md"}
---
# Goal
ONE sheet of 3 minimal stick figures for the ep04 explain cards, in the style of the first reference image.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): `videos/pastly-life/04-pompeii-ink/assets/ink/sheets/card_hot_stone.png`

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM with the context images as STYLE references; image 1 is the look to match. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it next to image 1, and redo (up to 3 times) if: any figure has gloves, fingers, shoes, teeth or shading; limbs are not single thin lines; there are not exactly 3 separate figures; the head size changes; any text appears.

PROMPT:
One 16:9 picture with exactly 3 separate drawings of the SAME stick figure side by side, all LARGE (about 80% of the picture height), wide empty white space between them, nothing overlapping. Draw it in EXACTLY the style of the first reference image: minimal stick figure, big perfectly round plain white head, two small solid black dot eyes, one small simple mouth, arms and legs are single thin black lines, the hands are just the end of the line, the feet are a tiny short black line. One thin clean even black outline. Flat muted colours. NO gloves, NO fingers, NO sandals or shoes, NO teeth, NO eyelids, NO chubby body, NO shading, NO gradients, NO gloss, NO 3D, NO texture, NO drop shadow, NO mascot look. The figure is YOU, a young Roman baker: a small soft off-white baker cap, a simple straight knee-length off-white tunic, a flat plain brown apron. It is the same baker as in the first reference image. Same head size, same body size and same line weight in all 3. PURE FLAT WHITE background, no floor line, no frame. Absolutely NO text, letters, numbers or logos. Left: standing in side view facing right, one arm stretched out in front holding ONE small light grey stone full of little holes on the end of the arm, head bent to look at the stone, curious little smile. Middle: the stone burns: leaning back, the stone has just left the hand and hangs in the air with three short red heat lines above it, the end of that arm is red, eyes wide, mouth open in pain. Right: standing under a flat wooden tray held over the head with both arms, looking up at it, worried, the tray is empty.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-card-hot-stone.json` prints OK. Report what the image shows.
