---json
{"id": "ep04-card-baker-a", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-card-baker-a.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/cards/ep04-copy-mistake.png", "videos/pastly-life/03-brinksmat-ink/assets/ink/style_ref/ink_ref_people.jpg"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-card-baker-a.plan_check.md"}
---
# Goal
ONE sheet of the ep04 baker as a minimal stick figure for explain cards, in the style of the monk card.

# Files
Work only inside the repo (D:/AI-video). Create ONLY this file (exact name): `videos/pastly-life/04-pompeii-ink/assets/ink/sheets/card_baker_a.png`

# Steps
Use your built-in image generation tool at the LARGEST size it can output (16:9, never below 1672x941). Send the PROMPT below VERBATIM with the context images as STYLE references; image 1 (the monk) is the look to match. Generate ONE image, SAVE it as PNG at the exact path, LOOK at it next to image 1, and redo (up to 3 times) if: any figure has gloves, fingers, shoes, teeth or shading; limbs are not single thin lines; there are not exactly 8 separate figures; the head size changes; any text appears.

PROMPT:
One 16:9 picture with exactly 8 separate drawings of the SAME stick figure, 2 rows of 4, every figure large (about 40% of the picture height), wide empty white space between them, nothing overlapping. Draw it in EXACTLY the style of the first reference image (the monk at the desk): minimal stick figure, big perfectly round plain white head, two small solid black dot eyes, one small simple mouth, arms and legs are single thin black lines, the hands are just the end of the line, the feet are a tiny short black line. One thin clean even black outline. Flat muted colours. NO gloves, NO fingers, NO sandals or shoes, NO teeth, NO eyelids, NO chubby body, NO shading, NO gradients, NO gloss, NO 3D, NO texture, NO drop shadow, NO mascot look. The figure is YOU, a young Roman baker: a small soft off-white baker cap, a simple straight knee-length off-white tunic, a flat plain brown apron. Same head size, same body size and same line weight in all 8. PURE FLAT WHITE background, no floor line, no frame. Absolutely NO text, letters, numbers or logos. The 8 poses, left to right, top row first: (1) standing, calm, arms hanging; (2) looking up at the sky, head tilted back, small open mouth; (3) pointing up with one arm, small smile; (4) shrugging, both arms out; (5) running to the right, worried; (6) flinching, both arms over the head; (7) thinking, one hand line on the chin; (8) seen from behind, looking up. Do not write the pose numbers.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-card-baker-a.json` prints OK. Report what the image shows.
