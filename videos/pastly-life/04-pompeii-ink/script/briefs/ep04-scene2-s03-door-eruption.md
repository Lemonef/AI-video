---json
{"id": "ep04-scene2-s03-door-eruption", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-scene2-s03-door-eruption.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/**", "videos/pastly-life/04-pompeii-ink/assets/ink/sheets/**", "videos/pastly-life/04-pompeii-ink/assets/ink/cards/**", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes/**", "videos/pastly-life/04-pompeii-ink/script/**", "videos/pastly-life/04-pompeii-ink/final/**", "videos/pastly-life/04-pompeii-ink/assets/thumbs_art/**"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s13-bakery-dark.png"], "plan_check": "videos/pastly-life/04-pompeii-ink/script/briefs/ep04-scene2-s03-door-eruption.plan_check.md"}
---
# Goal
ONE story scene for ep04 (Pompeii), VO: "the mountain is exploding, the road out is wide open, and you stay". It must look like the next episode of the SAME show as the two STYLE MATCH scenes: same ink, shading, depth and richness.

# Files
- MODIFY `videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png`

# Steps
Use your built-in image generation tool, 16:9, never below 1672x941. Pass these images to it:
- CHARACTER IDENTITY: videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png
- STYLE MATCH (copy line weight, shading, grading, depth, amount of set detail; NOT the people, pose or camera or place): videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png and videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s13-bakery-dark.png
The diff may hold ONLY the scene PNG: never save comparison sheets or scratch files in the repo.
Send the PROMPT verbatim, save the PNG at the exact path, then put it next to the two STYLE MATCH images and LOOK. Redo (up to 3 times) if it is flatter, paler, emptier or less shaded than they are, if any background is blank, if a figure has no shadow, if walls or stone look scratchy or stippled, if the baker does not match the sheet (arms and legs must be BLACK), if the figure count is wrong, or if any text appears.

PROMPT:
Edit the attached door scene. Change ONLY two things: (1) the baker's bare folded forearms become thin solid BLACK arms like the black legs, keeping the white gloves and the folded-arms pose; (2) remove the glowing lava streams on the mountain slope, the slope is plain dark, the red-orange glow stays at the crater only. Keep every other line, colour, object and the framing exactly as they are. No text.

# Done when
The file exists and `python -I tools/ink/check_art.py videos/pastly-life/04-pompeii-ink/assets/ink/art_manifests/ep04-scene2-s03-door-eruption.json` prints OK. Report how it compares with the two style images.
