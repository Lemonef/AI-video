---json
{"id": "ep05-sheet-alexander", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-sheet-alexander.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-sheet-alexander.plan_check.md"}
---
# Goal
One ep05 master character sheet for alexander.

# Files
- NEW `videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_alexander.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- FORMAT AND STYLE ONLY: videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo for missing cells, costume drift, illegible silhouettes, overlap or lettering. After two failures on the same point, stop and report it for brief revision.

PROMPT:
One 16:9 character master sheet on pure white, Macedonian army, 325 BC. Repeat ONE character throughout.
Stickmen with oversized plain round white heads, no nose, ears or hair, dot eyes, simple brows and mouth, thin solid BLACK stick arms and legs, white cartoon gloves and brown leather sandals. Keep limbs distinct and silhouettes clear. Alexander on foot, never on a horse. A muted red cloak pinned at one shoulder, simple white diadem band outlined in ink, small plain bronze Greek cuirass over an ivory tunic. No shield. Thick clean black ink, flat cel colour, light shading. Match the baker sheet proportions and spacing. No baker costume, borders or overlapping cells.
Top row of six full figures in order: front, three-quarter front, left profile, right profile, three-quarter back, back.
Three rows of eight full-body actions each. Only in helmet poses, use this helmet: One dull bronze Greek helmet with a low round dome, narrow raised rim, two hinged leaf-shaped cheek guards and no crest. Keep both guards folded back against the dome while carrying water. Show it only in action row one, cells 4 through 8 (receive, inspect, turn wrists, pour, return). No helmet in other cells.
stand listening, nod thanks, reach with both hands, receive helmet, inspect water, turn wrists outward, pour onto sand, return empty helmet
march left, stride right, walk away, swallow dryly, shield eyes from sun, turn to look back, point to horizon, glance away from fire
address council, wait in silence, drop tent flap, step out, raise palm to halt, point left, crouch scraping beach pebbles, beckon men forward
Bottom row of twelve head and neck studies: calm, thirsty, exhausted, startled, worried, doubtful, thoughtful, grateful, sad, relieved, hopeful, determined.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-sheet-alexander.json` prints OK. Report the visual comparison and any weak areas.
