---json
{"id": "ink-ep06-fix-base", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/index.ts", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/index.ts", "engine/ink/ep06test/shots/types.ts", "engine/ink/ep06test/shots/mutiny.tsx", "engine/ink/ep06test/shots/mutiny-props.tsx", "engine/ink/ep06test/shots/tent.tsx", "engine/ink/ep06test/shots/ending.tsx"], "context_files": ["engine/ink/puppet/face.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06test/camp.tsx", "engine/ink/ep06test/shots/opening.tsx", "engine/ink/ep06test/shots/river.tsx", "engine/ink/ep06test/shots/river-props.tsx", "engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/ep06test/timing.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json"], "plan_check": "docs/briefs/ink-ep06-fix-base.plan_check.md"}
---
# Goal
The 79 s cartoon is complete and the owner likes the style. A viewing found the picture faults below. Fix exactly these, keep timing, jokes and everything else as it is.

# Files
- EDIT `engine/ink/puppet/face.tsx`, `engine/ink/puppet/tokens.ts`, `engine/ink/ep06test/camp.tsx`, `engine/ink/ep06test/shots/opening.tsx`, `engine/ink/ep06test/shots/river.tsx`, `engine/ink/ep06test/shots/river-props.tsx`

# Faults
1. Face `eager`: the brows slant inwards, so Alexander looks furious while he says "Great news, everybody!", "Just across this one little river!" and "Rich land!". Make `eager` happily excited: both brows high and arched, eyes a little bigger, closed mouth a big smile line. This applies wherever `eager` is used; in a7 (`ending.tsx`, protected) another builder replaces it. `angry` stays as it is.
2. The river is brown and reads as farmland, above all in the very wide shot of a2. Change `river` and `riverShade` to a muted grey-teal (about #86b3b1 and #6f9d9c), wave strokes lighter than the water, and check the river still differs clearly from the sky in the camp, in a2, s2, s3 and a4.
3. a2 very wide shot: Alexander is almost invisible. Draw him about twice as tall, give the crocodile's head a longer snout with nostrils and a few ripple lines, so that it reads at phone size.
4. s3: the soldier's arm is far too long and thin and the suitcase tiny. Put the suitcase close to him and about twice as big, its handle at hand height, so the grab is a short natural move with a bent elbow.
5. a3: the elephants sit in a tidy grid. Vary size, position and direction a little (seeded), let several overlap the page edges.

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
