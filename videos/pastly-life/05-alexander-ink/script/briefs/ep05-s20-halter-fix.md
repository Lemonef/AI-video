---json
{"id": "ep05-s20-halter-fix", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s20-halter-fix.json"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**", "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**", "videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/**", "videos/pastly-life/05-alexander-ink/assets/ink/cards/**", "videos/pastly-life/05-alexander-ink/final/**", "videos/pastly-life/05-alexander-ink/assets/thumbs_art/**", "videos/pastly-life/05-alexander-ink/script/[!b]*", "videos/pastly-life/05-alexander-ink/script/b[!r]*", "videos/pastly-life/05-alexander-ink/script/b", "videos/pastly-life/05-alexander-ink/script/br[!i]*", "videos/pastly-life/05-alexander-ink/script/br", "videos/pastly-life/05-alexander-ink/script/bri[!e]*", "videos/pastly-life/05-alexander-ink/script/bri", "videos/pastly-life/05-alexander-ink/script/brie[!f]*", "videos/pastly-life/05-alexander-ink/script/brie", "videos/pastly-life/05-alexander-ink/script/brief[!s]*", "videos/pastly-life/05-alexander-ink/script/brief", "videos/pastly-life/05-alexander-ink/script/briefs[!/]*", "videos/pastly-life/05-alexander-ink/script/briefs"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/scenes/s20-halter.png"], "plan_check": "videos/pastly-life/05-alexander-ink/script/briefs/ep05-s20-halter-fix.plan_check.md"}
---
# Goal
Edit s20-halter: the hanging rope becomes an empty leather mule halter.

# Files
- MODIFY `videos/pastly-life/05-alexander-ink/assets/ink/scenes/s20-halter.png`

# Steps
Use built-in image generation at 16:9, at least 1672x941. Pass these references.
- IMAGE TO EDIT (keep everything else identical): videos/pastly-life/05-alexander-ink/assets/ink/scenes/s20-halter.png
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. Redo if the item on the saddle horn shows any rope, cord, coiled wrap or knot, if it is a single round hanging loop, if it is not flat stitched leather straps with a buckle, or if Alexander, the saddle, the pack ties, the ground buckle, the bowl, the fire or the background changed. A file identical to the input is a failure, not a candidate. If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
EDIT the provided image. Keep the people, poses, faces, costumes, framing, camera, light, line weight and all objects except the named change exactly as they are, and the colours outside the edited area. Keep the rope ties on the pack, the loose bronze buckle on the ground and the bowl as they are. Replace ONLY the rope and coiled knot hanging from the bronze ring on the saddle horn with an empty leather mule halter hanging from that same ring. The wide brown crown strap passes through the ring and is fastened with one small bronze buckle; no knot anywhere. Below it the halter hangs flattened and slightly twisted, the way an empty halter really hangs: two broad flat straps with stitched edges, a cheek ring on each side, and a wide noseband strap folded into a lopsided flattened oval about the same size as the old loop, as wide as the saddle's stirrup strap. No lead rope, no rope, no cord, no knots. Same position, same ink outline; leather colours like the saddle.
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `python -I tools/ink/check_art.py videos/pastly-life/05-alexander-ink/assets/ink/art_manifests/ep05-s20-halter-fix.json` prints OK. Report the visual comparison and any weak areas.
