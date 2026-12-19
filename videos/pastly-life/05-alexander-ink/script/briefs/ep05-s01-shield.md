---json
{"id": "ep05-s01-shield", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s01-shield.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png", "videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s66-pliny-shore.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s01-shield.plan_check.md"}
---
# Goal
MEDIUM at soldier eye level, exactly one soldier left of centre, head to knees filling 72% of frame height, eyes up and right toward Alexander off frame. Lower legs and sandals outside frame. Ep05 VO: "You're one of Alexander's soldiers. You're dying of thirst."

# Files
- NEW `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s01-shield.png`

# Steps
Run only if the referenced master sheet PNG exists and is committed on main (`git ls-tree --name-only main -- <path>` lists it). If any reference file is missing, stop and report. Do not generate.
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- CHARACTER IDENTITY: videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_soldier.png
- STYLE MATCH (copy ink, shading, grading and set richness only, never framing, place or people): videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png and videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s66-pliny-shore.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo for incorrect scale, count, gaze, costume or action, tangled limbs, missing shadows, rougher or flatter art, or lettering. After two failures on the same point, stop and report it for brief revision.

PROMPT:
COMPOSITION: MEDIUM at soldier eye level, exactly one soldier left of centre, head to knees filling 72% of frame height, eyes up and right toward Alexander off frame. Lower legs and sandals outside frame.
Hand-inked storybook scene, wide 16:9. Thick crisp charcoal outlines, muted vintage colour grading, smooth fills, soft cel shading with one simple shadow shape per form and grounded contact shadows. One connected set fills every edge with depth from near to far. Gedrosian desert, Makran coast, 325 BC. Harsh white morning sun from upper left, pale ochre sand, bare brown ridges softened by heat haze.
Stickmen with oversized plain round white heads, no nose, ears or hair, dot eyes, simple brows and mouth, thin solid BLACK stick arms and legs, white cartoon gloves. Keep limbs distinct and silhouettes clear. Show weight and effort in the pose. Nobody looks at the viewer. The viewer-soldier, an ordinary Macedonian infantryman in a short faded olive tunic, a flat brown leather waterskin on a cross-body strap at the right hip and a round dark wooden shield with a broad bronze rim, left arm hanging, shield strap still on the forearm. Bare head, no diadem, cloak or cuirass.
Moments after the pour, at the same spot. The viewer-soldier sags over the shield, shoulders slumped, cracked lips, swallowing hard, eyes up and right toward Alexander off frame. Sandal prints curve into a dry wash between shelves of fractured rock.
Avoid blank backgrounds, flat clipart, hatching, stipple, grain, orange cast, glossy surfaces, glow and bloom.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s01-shield.json` prints OK. Report the visual comparison and any weak areas.
After all three samples exist, Claude displays them together beside the approved ep04 style images and checks camera distance, pose, prop placement within the frame and colour before bulk approval. Do not save a contact sheet.
