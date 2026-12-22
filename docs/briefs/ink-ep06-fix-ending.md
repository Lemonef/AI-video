---json
{"id": "ink-ep06-fix-ending", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06test/camp.tsx", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/index.ts", "engine/ink/ep06test/shots/types.ts", "engine/ink/ep06test/shots/opening.tsx", "engine/ink/ep06test/shots/river.tsx", "engine/ink/ep06test/shots/river-props.tsx", "engine/ink/ep06test/shots/mutiny.tsx", "engine/ink/ep06test/shots/mutiny-props.tsx", "engine/ink/ep06test/shots/tent.tsx"], "context_files": ["engine/ink/ep06test/shots/ending.tsx", "engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/ep06test/timing.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json"], "plan_check": "docs/briefs/ink-ep06-fix-ending.plan_check.md"}
---
# Goal
The 79 s cartoon is complete and the owner likes the style. A viewing found the picture faults below. Fix exactly these, keep timing, jokes and everything else as it is.

# Files
- EDIT `engine/ink/ep06test/shots/ending.tsx`

# Faults
1. n7 last part: the running soldiers float in the sky behind the front soldier. Switch this part to `<Camp/>` (ground from y 640), front soldier waist-up in the foreground, at least ten runners with feet between y 660 and y 900 behind him, some with suitcases.
2. n7 first part: only about fourteen soldiers celebrate. It must feel like a whole army: a dense jumping `Crowd` behind them, at least 60 in all. Alexander lies or sits on raised hands above them instead of standing on two heads, and bobs along sideways.
3. n6: before it is raised, the paddle hangs upside down under the altar and shows a thumbs UP, which spoils the joke. Hide it completely before "signs". From "signs", raise it already thumbs-down, compensating for wrist rotation throughout. The altar must stand on the ground, not float in front of the priest, and be bigger.
4. a7: another builder is making the shared face `eager` happy. Where a7 uses `eager` for the scolding on "Not you", use `angry` instead.

The stills listed under Done when cover each fault above (both sides of a changed cut), not the whole cartoon.
Ground rule for every shot: `<Camp/>` has walkable ground from about y 640 down. `<Camp portrait/>` shifts everything 405 px down, so its ground only starts at about y 1045: use it only for a character seen from the waist up or standing below that line. No feet, seat, shadow or object base may touch down above the ground line. Heads, upper bodies and name tags may overlap sky and river.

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
- Keep the final ten minutes for looking. Render at most 12 stills with `npx remotion still engine/ink/ep06test/index.ts Ep06Test .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-look-test/voice`: at least one per shot plus a few inside the fastest gestures. Write stills and any browser files ONLY under `.tmp/` (it is git-ignored). Look at them, fix what is wrong, rerender only those.
- Report per shot: frame checked, what was corrected. Do not render the full video. Do not commit.
