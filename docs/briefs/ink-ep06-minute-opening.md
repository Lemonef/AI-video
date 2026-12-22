---json
{"id": "ink-ep06-minute-opening", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/**", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/index.ts", "engine/ink/ep06test/shots/types.ts", "engine/ink/ep06test/shots/river.tsx", "engine/ink/ep06test/shots/mutiny.tsx", "engine/ink/ep06test/shots/tent.tsx", "engine/ink/ep06test/shots/ending.tsx"], "context_files": ["engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json", "engine/ink/puppet/index.ts"], "plan_check": "docs/briefs/ink-ep06-minute-opening.plan_check.md"}
---
# Goal
Shots of a 1-minute comedy cartoon: Alexander wants to march on, his army has had enough. The first shots and the puppets exist and the owner likes them. Animate the lines below so that the joke lands even with the sound off.

# Files
- EDIT `engine/ink/ep06test/shots/opening.tsx` , `engine/ink/ep06test/camp.tsx`
- NEW, only if needed: `engine/ink/ep06test/shots/opening-props.tsx`

Read `engine/ink/puppet/index.ts` first: it lists every costume, face, pose and prop. Copy the way `engine/ink/ep06test/shots/opening.tsx` builds a shot. A missing pose is written as a local `Pose` object in your own file.

# Shots (they exist; make these four improvements, keep everything else)
- n1 opens too still. Alexander struts in from the left with real steps (`walkPose`) during the first words, plants himself, flips his cloak on "conquered", and gives the viewer a smug look with one raised brow before the cut on "lose". The name tag still pops on his name (he may still be arriving).
- `camp.tsx`: the river reads as a ploughed field. Make it clearly water: a broad muddy band with a lighter shore line on both banks, 5-7 short light wave strokes, a few reeds, and one small rowing boat at the near bank. Keep it brown. An optional `frame` prop lets the waves drift slowly; without it the camp works exactly as now, because other shots use it.
- s1 must be a true close-up: head and shoulders of the soldier, head about 45% of the frame height, the eyebrow rising big. The yellow suitcase stays partly visible beside him.
- a1: the chart page flips by itself. His near hand grabs the lower page edge and throws it up; the page follows the wrist (use the page-edge helper of `FlipChart`), then he lets go.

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
