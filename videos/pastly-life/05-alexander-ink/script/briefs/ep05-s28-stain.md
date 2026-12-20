---json
{"id": "ep05-s28-stain", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s28-stain.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_alexander.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s66-pliny-shore.png", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/v1_T1_art.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s28-stain.plan_check.md"}
---
# Goal
CLOSE looking down, no people. Only the pouring helmet lip enters at top centre. Centre the flat black pebble and leave a broad ring of clean sand around the impact. Ep05 VO: "From watching water hit the sand."

# Files
- NEW `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s28-stain.png`

# Steps
Run only if the referenced master sheet PNG exists and is committed on main (`git ls-tree --name-only main -- <path>` lists it). If any reference file is missing, stop and report. Do not generate.
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- POUR CONTINUITY ONLY (Alexander stays outside the crop): videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_alexander.png
- STYLE MATCH (copy ink, shading, grading and set richness only, never framing, place or people): videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png and videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s66-pliny-shore.png
- HELMET PROP ONLY: copy the shape of the bronze helmet being poured (not the people, colours, orange sky or Alexander's crested helmet): videos/pastly-life/05-alexander-ink/assets/thumbs_art/v1_T1_art.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo for incorrect crop, water thread or impact, tangled limbs, missing shadows, flatter art, or lettering. A helmet shaped like the thumbnail's poured helmet passes; small cheek guards are fine. Figure heights are targets. Within 10 percentage points of each target passes. Redo only for larger scale deviations. Framing rules (e.g. the helmet fully in frame) win over the height band; in s03 the nearer man must be taller than his partner. Reject rougher texture only if it shows hatching, stipple or grain. Otherwise note any extra roughness in the report. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
COMPOSITION: CLOSE looking down, no people. Only the pouring helmet lip enters at top centre. Centre the flat black pebble and leave a broad ring of clean sand around the impact.
Hand-inked storybook scene, wide 16:9. Thick crisp charcoal outlines, muted vintage colour grading, smooth fills, soft cel shading with one simple shadow shape per form and grounded contact shadows. One connected set fills every edge with depth from near to far. Gedrosian desert, Makran coast, 325 BC. Harsh white morning sun from upper left, pale ochre sand, bare brown ridges softened by heat haze. Keep the sun disc outside the frame.
No hands, feet, faces or reflections of people. Only the lip of the helmet is visible.
One thin thread from the tipped rim hits the pebble. A few sharp droplets jump as a small uneven patch of pale sand turns dark beneath it. No puddle. A snapped sandal thong and clay jar sherd sit at the near corners. One dull bronze Greek helmet with a deep rounded dome, thick rolled rim, a small round cheek disc on each side, no crest.
Avoid blank backgrounds, flat clipart, hatching, stipple, grain, orange cast, glossy surfaces, glow and bloom.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s28-stain.json` prints OK. Report the visual comparison and any weak areas.
