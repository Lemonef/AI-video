---json
{"id": "ep04-scene2-s162-pillow-door", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-scene2-s162-pillow-door.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/assets/ink/sheets/**", "videos/pastly-life/04-pompeii-ink/assets/ink/cards/**", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s13-bakery-dark.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-scene2-s162-pillow-door.plan_check.md"}
---
# Goal
ONE story scene for ep04 (Pompeii), VO: "do you grab a pillow and walk, or do you wait it out?". It must look like the next episode of the SAME show as the two STYLE MATCH scenes: same ink, shading, depth and richness.

# Files
- NEW `videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s162-pillow-door.png`

# Steps
Use your built-in image generation tool, 16:9, never below 1672x941. Pass these images to it:
- CHARACTER IDENTITY: videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png
- STYLE MATCH (copy line weight, shading, grading, depth, amount of set detail; NOT the people, pose or camera or place): videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png and videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s13-bakery-dark.png
The diff may hold ONLY the scene PNG: never save comparison sheets or scratch files in the repo.
Send the PROMPT verbatim, save the PNG at the exact path, then put it next to the two STYLE MATCH images and LOOK. Redo (up to 3 times) if it is flatter, paler, emptier or less shaded than they are, if any background is blank, if a figure has no shadow, if walls or stone look scratchy or stippled, if the baker does not match the sheet (arms and legs must be BLACK), if the figure count is wrong, or if any text appears.

PROMPT:
Hand-inked storybook illustration, thick charcoal outlines, soft cel shading with a clear light side and shadow side on every figure, wall and object, muted desaturated vintage palette, clean crisp ink lines, smooth flat colour fills with ONE simple shadow shape each: no stipple, no hatching, no scratchy texture, no grain. The set FILLS THE WHOLE FRAME edge to edge: real walls, floor, ceiling or sky, never a blank or white background. Three depth layers: a darker FOREGROUND object cut off by the frame edge, the action in the MIDDLE, a detailed BACKGROUND. Every figure and object casts a soft contact shadow. Small lived-in props everywhere, each readable. Place: Pompeii, Roman town, 79 AD. YOU (the baker) = copy the character sheet exactly: big round white head, puffy white cap, off-white tunic, brown belt, brown apron, thin solid BLACK arms and BLACK legs, white gloves, brown sandals. Wide 16:9.
LIGHT: warm lamp light from the bakery behind YOU, cold dark grey street in front. CAMERA: three-quarter view from inside the street, YOU big on the left in the doorway. ACTION: exactly 1 figure, YOU, hugging a fat cream pillow with both arms, biting the lip, eyes looking out along the street, undecided. SET: pale stones knee deep in the street and falling, a trail of footprints leading away to the right to the town gate, abandoned cart, broken awning, black sky. FOREGROUND: a dark jar half filled with stones cut off by the bottom right edge.
AVOID: flat clipart look, blank or pale empty background, floating objects, missing shadows, everything evenly lit, bright cheerful colours, lava rivers, tomatoes, glass windows, photoreal, 3D render, glossy shine, bloom, text, letters, numbers, gore.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-scene2-s162-pillow-door.json` prints OK. Report how it compares with the two style images.
