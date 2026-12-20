---json
{"id": "ep05-s07-bowl", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s07-bowl.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/scenes/s01-shield.png", "videos/pastly-life/05-alexander-ink/assets/ink/scenes/s03-relay.png", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/crops/s04-helmet.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s07-bowl.plan_check.md"}
---
# Goal
CLOSE looking down between two runners, only four gloves around the centred helmet at 60% height. Ep05 VO: "He could have had that drink. You couldn't."

# Files
- NEW `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s07-bowl.png`

# Steps
Run only if the referenced master sheet PNG exists and is committed on main (`git ls-tree --name-only main -- <path>` lists it). If any reference file is missing, stop and report. Do not generate.
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- STYLE ONLY (clean ink, shading and depth, ignore sun disc, props and people): videos/pastly-life/05-alexander-ink/assets/ink/scenes/s01-shield.png
- STYLE ONLY (clean ink, shading and depth, ignore sun disc, props and people): videos/pastly-life/05-alexander-ink/assets/ink/scenes/s03-relay.png
- BODY STYLE ONLY (ignore costume and equipment): videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png
- HELMET SHAPE ONLY: videos/pastly-life/05-alexander-ink/assets/ink/crops/s04-helmet.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo for incorrect count, framing, geography, lighting, action, props, missing shadows or lettering. Figure heights are targets. Within 10 percentage points of each target passes. Redo only for larger scale deviations. Framing rules (e.g. the helmet fully in frame) win over the height band; in s03 the nearer man must be taller than his partner. Reject rougher texture only if it shows hatching, stipple or grain. Otherwise note any extra roughness in the report. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
COMPOSITION: CLOSE looking down between two runners, only four gloves around the centred helmet at 60% height.
Hand-inked storybook scene, wide 16:9. Thick crisp charcoal outlines, muted vintage colour grading, smooth fills, soft cel shading with one simple shadow shape per form and grounded contact shadows. One connected set fills every edge with depth from near to far. Gedrosian inland desert, 325 BC. No sea, no water in the distance. Harsh white HIGH morning sun from upper left. Keep the sun disc outside the frame, even in reflections.
Stickmen with oversized plain round white heads, no nose or ears, dot eyes, simple brows and mouth, thin white ink-outlined arms, thin solid black stick legs, white cartoon gloves and brown leather sandals. Keep limbs distinct and silhouettes clear. Show weight and effort in the pose. Nobody looks at the viewer. No helmets worn. Bare heads, hairless except where specified. Only the viewer-soldier wears olive. Others wear sand or blue-grey tunics unless specified.
Two gloves per side cradle the bronze clear of both cheek pieces. Leave sand around the whole contour and a sharp white glint in the still water between the guards. Leather wrist ties and a linen cuff edge the shot. Upside-down open-face Greek helmet of dull bronze, held open side up with water, never worn. Rounded crown at the bottom, a U-shaped notch dipping from the front rim with a brow ridge as its curved bottom, two short hinged cheek pieces standing up beside the notch, no lugs, knobs or handles.
Avoid blank backgrounds, flat clipart, hatching, stipple, grain, orange cast, glossy surfaces, glow and bloom.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s07-bowl.json` prints OK. Report the visual comparison and any weak areas.
