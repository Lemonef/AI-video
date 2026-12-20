---json
{"id": "ep05-s03-relay-nosea", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s03-relay-nosea.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/scenes/s03-relay.png", "videos/pastly-life/05-alexander-ink/assets/ink/refs/helmet-s02.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s03-relay-nosea.plan_check.md"}
---
# Goal
Edit s03-relay: remove the sea, change nothing else.

# Files
- MODIFY `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s03-relay.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- IMAGE TO EDIT (keep everything else identical): videos/pastly-life/05-alexander-ink/assets/ink/scenes/s03-relay.png
- HELMET SHAPE ONLY (the vessel, nothing else): videos/pastly-life/05-alexander-ink/assets/ink/refs/helmet-s02.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo if any sea, shore or ship remains, or if people, poses, framing, or colours outside the edited areas changed, or props other than the carried helmet changed. Redo if the vessel still has handles, lugs or a flat base, or does not match the HELMET SHAPE reference. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
EDIT the provided image. Keep the people, poses, faces, costumes, props, framing, camera, light, line weight and foreground exactly as they are, and the colours outside the edited areas. Replace every patch of sea, shoreline, surf, bay and ship with more of the same inland desert: dry sand flats and bare brown ridges fading into heat haze, continuing the ground and ridge lines already there. No water anywhere in the distance. Keep the trickle from the split boulder, its little stream and the water in the helmet. Exception to the keep rule: redraw only the carried bronze vessel as the same Greek helmet as the HELMET SHAPE reference, held open side up like a bowl: deep rounded dome with a rounded bottom (no flat base or foot ring), thick rolled rim, a small round cheek disc on each side lying flat against the dome, no handles, no lugs, no crest; same size, same place, same water level, same hands.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s03-relay-nosea.json` prints OK. Report the visual comparison and any weak areas.
