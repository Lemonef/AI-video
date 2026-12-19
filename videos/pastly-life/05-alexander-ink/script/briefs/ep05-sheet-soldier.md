---json
{"id": "ep05-sheet-soldier", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-sheet-soldier.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-sheet-soldier.plan_check.md"}
---
# Goal
One ep05 master character sheet for soldier.

# Files
- NEW `videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- FORMAT AND STYLE ONLY: videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo for missing cells, costume drift, illegible silhouettes, overlap or lettering. After two failures on the same point, stop and report it for brief revision.

PROMPT:
One 16:9 character master sheet on pure white, Macedonian army, 325 BC. Repeat ONE character throughout.
Stickmen with oversized plain round white heads, no nose, ears or hair, dot eyes, simple brows and mouth, thin solid BLACK stick arms and legs, white cartoon gloves and brown leather sandals. Keep limbs distinct and silhouettes clear. The viewer-soldier, an ordinary Macedonian infantryman in a short faded olive tunic, dusty sandals, a flat brown leather waterskin on a cross-body strap at the right hip and a round dark wooden shield with a broad bronze rim on the left arm. Bare head, no diadem, cloak or cuirass. Thick clean black ink, flat cel colour, light shading. Match the baker sheet proportions and spacing. No baker costume, borders or overlapping cells.
Top row of six full figures in order: front, three-quarter front, left profile, right profile, three-quarter back, back.
Three rows of eight full-body actions each. Sling the shield on the back when both hands are busy. No helmet in any cell.
stand watch, sag over shield, swallow with chin up, stare down at splash, lift gaze, straighten shoulders, raise shield, step forward
march left, march away, squeeze empty waterskin, shade eyes, sink shin deep, push wagon wheel, sit exhausted, nod off walking
plant shield, hold the line, wipe eyes, hurry uphill, watch runners approach, lean on shield, scrape beach pebbles, look up the line
Bottom row of twelve head and neck studies: calm, thirsty, exhausted, startled, worried, doubtful, thoughtful, grateful, sad, relieved, hopeful, determined.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-sheet-soldier.json` prints OK. Report the visual comparison and any weak areas.
