---json
{"id": "ep05-s23-flood-fix", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s23-flood-fix.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/scenes/s23-flood.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s23-flood-fix.plan_check.md"}
---
# Goal
Edit s23-flood: add the flash flood in the bottom left.

# Files
- MODIFY `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s23-flood.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- IMAGE TO EDIT (keep everything else identical): videos/pastly-life/05-alexander-ink/assets/ink/scenes/s23-flood.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo if there is no clearly visible rushing floodwater in the bottom left, if the water touches either man or their feet, if it looks like a calm river, lake or the sea, if the snapped rope or the basket is hidden, if the rope is reattached to the peg, or if the men, their poses, faces, shield, spear or the night palette changed. A file identical to the input is a failure, not a candidate. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
EDIT the provided image. Keep the people, poses, faces, costumes, framing, camera, light, line weight and all objects except the named change exactly as they are, and the colours outside the edited area. Add a violent flash flood in the bottom-left corner only: churning dark muddy floodwater surging in from behind the collapsed tent at the left edge, with silver moonlit foam crests, white spray and broken sticks tumbling in it, swirling around the base of the tent, around the overturned basket (its rim still visible) and around the broken peg. The snapped tent rope stays fully visible with its frayed broken end; its frayed end whips sideways in the current and is not reattached. The water's right edge stops at the broken peg and stays below and left of the dust puffs and the rear sandal of the left running man; both men and all their feet stay on dry rocky ground running uphill to the right. Keep the moonlit night palette and the sky.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s23-flood-fix.json` prints OK. Report the visual comparison and any weak areas.
