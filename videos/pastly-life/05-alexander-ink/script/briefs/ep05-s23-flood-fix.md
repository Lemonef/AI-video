---json
{"id": "ep05-s23-flood-fix", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s23-flood-fix.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/scenes/s23-flood.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s23-flood-fix.plan_check.md"}
---
# Goal
Edit s23-flood: add the flash flood in the lower left.

# Files
- MODIFY `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s23-flood.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- IMAGE TO EDIT (keep everything else identical): videos/pastly-life/05-alexander-ink/assets/ink/scenes/s23-flood.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo if there is no clearly visible rushing floodwater in the lower left, if the water covers the two running men or their feet, if it looks like a calm river or the sea, or if the men, their poses, faces, shield, spear or the night palette changed. A file identical to the input is a failure, not a candidate. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
EDIT the provided image. Keep the people, poses, faces, costumes, framing, camera, light, line weight and every other prop exactly as they are, and the colours outside the edited area. Add the flash flood in the lower left: a surge of dark night floodwater rushing in from the left edge across the lower-left ground, with silver moonlit foam crests and spray, pouring over and around the collapsed tent, the slack tent rope, the broken peg and the overturned basket, pulling the rope taut. The water fills roughly the lower-left quarter of the frame and stops behind the two running men, who stay on dry rocky ground running uphill to the right. Keep the moonlit night palette.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s23-flood-fix.json` prints OK. Report the visual comparison and any weak areas.
