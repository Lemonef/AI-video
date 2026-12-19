---json
{"id": "ep05-sheet-alexander", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-sheet-alexander.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-sheet-alexander.plan_check.md"}
---
# Goal
One ep05 master character sheet for alexander.

# Files
- NEW `videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_alexander.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- FORMAT, STYLE AND BODY (not the costume, shield or pouch): videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo for missing cells, costume drift, illegible silhouettes, overlap or lettering, limbs drawn differently from the soldier reference, a worn helmet, a jug, jar, cup or any other vessel anywhere, or a helmet held dome-up instead of open side up. After two failures on the same point, stop and report it for brief revision.

PROMPT:
One 16:9 character master sheet on pure white, Macedonian army, 325 BC. Repeat ONE character throughout.
Same stickman body as the reference sheet: thin white ink-outlined arms, thin solid black stick legs, white cartoon gloves, brown sandals, same plain round head. Alexander on foot, never on a horse. A muted red cloak pinned at one shoulder, simple white diadem band outlined in ink, small plain bronze Greek cuirass over an ivory tunic. No shield. Thick clean black ink, flat cel colour, light shading. Match the reference sheet proportions, spacing and limb drawing. No soldier costume, shield or pouch, borders or overlapping cells.
Top row of six full figures in order: front, three-quarter front, left profile, right profile, three-quarter back, back.
Three rows of eight full-body actions each. Only in the five helmet-carrying cells (action row one, cells 4 through 8): one dull bronze Greek helmet, held in both gloves, opening upward like a bowl in cells 4-6 and 8; in cell 7 tilt the helmet opening downward to pour; never worn on his head; low round dome, narrow raised rim, two leaf-shaped cheek guards folded flat against the dome, no crest. He pours by tipping the helmet itself. No helmet in other cells. No jug, jar, cup or any other vessel anywhere on the sheet.
stand listening, nod thanks, reach with both hands, receive the helmet in both gloves, inspect the water inside the helmet, held open side up, lift the full helmet slightly with wrists turning outward, tip the helmet to pour water onto sand, hand back the empty helmet
march left, stride right, walk away, swallow dryly, shield eyes from sun, turn to look back, point to horizon, glance away from fire
address council, wait in silence, drop tent flap, step out, raise palm to halt, point left, crouch scraping beach pebbles, beckon men forward
Bottom row of twelve head and neck studies: calm, thirsty, exhausted, startled, worried, doubtful, thoughtful, grateful, sad, relieved, hopeful, determined.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-sheet-alexander.json` prints OK. Report the visual comparison and any weak areas.
