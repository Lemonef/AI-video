---json
{"id": "ink-ep06-minute-base", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore"], "context_files": ["engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json"], "plan_check": "docs/briefs/ink-ep06-minute-base.plan_check.md"}
---
# Goal
The first 12 s of a comedy cartoon are built and the owner likes them ("good bro good"). Prepare the shared parts, so that five other builders can improve the opening and make the remaining shots at the same time without touching each other's files.

# Files
- EDIT `engine/ink/puppet/person.tsx`, `engine/ink/puppet/face.tsx`, `engine/ink/puppet/props.tsx`, `engine/ink/puppet/index.ts`, `engine/ink/puppet/tokens.ts`, `engine/ink/ep06test/root.tsx`, `engine/ink/ep06test/scenes.tsx`, `engine/ink/ep06test/timing.ts`
- NEW `engine/ink/ep06test/shots/types.ts`, `engine/ink/ep06test/shots/opening.tsx`, `engine/ink/ep06test/shots/river.tsx`, `engine/ink/ep06test/shots/mutiny.tsx`, `engine/ink/ep06test/shots/tent.tsx`, `engine/ink/ep06test/shots/ending.tsx`

# Step 1: hands
Hands look detached on thin arms. Draw wrist and hand as one shape that continues the arm line, slightly smaller, same black. Leave the other opening shots as they are: another builder improves them after you.

# Step 2: one file per group of shots
- `types.ts`: `Shot = React.FC<{timing: Take; frame: number; start: number; end: number}>` (all global frames) and `Shots = Partial<Record<string, Shot>>`.
- `scenes.tsx` becomes only a router: it plays the audio, opens the svg, finds the line whose picture is on screen (first picture covers frame 0) and renders its Shot from the merged maps. A line without a Shot shows `<Camp/>` with its line id in small text, so gaps are obvious.
- `opening.tsx` holds n1, a1, s1, moved over unchanged. `river.tsx` (a2 n2 s2 a3 s3 a4), `mutiny.tsx` (n3 c1 n4 a5), `tent.tsx` (n5 a6 s4) and `ending.tsx` (n6 a7 n7) export empty `shots` maps; other builders fill them.
- The composition now runs to the end of the take (`seconds` in the JSON).
- `timing.ts`: keep `cue`'s zero-based occurrence argument. Add `cueAfter(take, id, word, occurrence = 0)` using the same normalization: the frame of the word right after a given word (the speech tool misspells the name Coenus, so its cue is "the word after officer"). Add `seconds: number` to `Take`. Use `atFrame(timing.seconds)` for the composition duration. Move the shared easing helpers `ease` and `snap` there.

# Step 3: shared acting parts
- Costumes: add `elder` (Coenus: grey beard, blue-grey cloak, bronze breastplate; add the blue-grey pair to tokens), `officer` (bronze breastplate over green, crested helmet) and `priest` (plain long ivory robe, laurel band).
- Faces: add `smug`, `angry`, `sad`, `joy`, `shock`, `hopeful`. Add a `gaze` prop (-1..1, x and y) that shifts eyes and mouth together on the head, and a `tears` prop (0..1) that draws two arcs of tears.
- Poses: add `cheer`, `clapOpen`, `clapClosed`, `shrug`, `stomp`, `present` (open hand to the side), `reach`, `lookUp`, `sit` (on a suitcase), `headDown`. Add `walkPose(phase, stride)` which returns a Pose plus body offset for a walk with a planted stance foot, and the ground speed that matches it.
- `Crowd`: optional `pose`, `face`, `gaze`, `tilt` and `bounce` (0..1 seeded jumps), each a value or a function of the soldier's seed.
- Add `hideShadow` to `Puppet`, optional `handleLift` (0-1) to `Suitcase`, and to `FlipChart`: `children` are drawn on the open page (page box 14..407 x 12..416) in place of the map; `lean` (degrees) tips it over about its feet; export a helper that gives the lower page edge position for a `flip` value, so a hand can hold it. Export `Head` and a standalone helmet through `puppet/index.ts`. Add `nightSky`/`nightShade` (flat dark blue) and `stone`/`stoneShade` to `tokens.ts`. Document all controls and attachment coordinates. Keep the API small. List the final API in a comment block at the top of `puppet/index.ts`.
- Prove the new faces, costumes and poses with one contact-sheet still from a second small composition `Ep06Cast` in `root.tsx`.

# Rules for the look and the movement
- Keep the approved look exactly: flat vector shapes, `edge` outline, colours only from `tokens.ts`, one darker flat tone per shape, solid oval ground shadows, big plain white heads, thin black limbs with elbows and knees, small solid black hands. No texture, blur, bitmap, hatching, teeth, gloves. No text except what the shot list names, in the font of `NameTag`.
- Acting first. Every gesture has a small wind-up, a fast move, an overshoot and a settle. Between gestures a character still thinks: a look, a blink, a weight shift. No shot stands still for more than about 1.5 s unless the shot list calls it a hold.
- Different sizes: mix close-ups, medium and wide. Two neighbouring shots never share a framing. In a close-up the head is at least 35% of the frame height.
- Held things stay in the hand (`leftHand` / `rightHand` slots) until a release cue. Feet stay planted while weight is on them. Nothing covers a face. Nothing important is cut by the frame edge.
- The outline is a non-scaling 5 px. No `Puppet` under scale 0.4: anything smaller is a local simple figure with a 2-3 px outline in `ink.outline`.
- Timing only from line ids and word cues (`cue`, `lineById`), never absolute seconds; other takes with the same words must work. Deterministic: seeded `random()` only. A line's picture runs from its start to the next line's start (the last one to the end of the audio).
- `speechMouth` drives the mouth of whoever speaks. The narrator is never seen.

# Done when
- The gate passes and no file outside the listed ones changed. `node_modules` is linked by the setup step: install nothing, add no .gitignore.
- Keep the final ten minutes for looking. Render at most 14 stills with `npx remotion still engine/ink/ep06test/index.ts Ep06Test .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-look-test/voice`: at least one per shot plus a few inside the fastest gestures. Write stills and any browser files ONLY under `.tmp/` (it is git-ignored). Look at them, fix what is wrong, rerender only those.
- Report per shot: frame checked, what was corrected. Do not render the full video. Do not commit.
