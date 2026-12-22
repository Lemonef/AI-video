---json
{"id": "ink-ep06-minute-mutiny", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/ep06test/camp.tsx", "engine/ink/puppet/**", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/index.ts", "engine/ink/ep06test/shots/types.ts", "engine/ink/ep06test/shots/opening.tsx", "engine/ink/ep06test/shots/river.tsx", "engine/ink/ep06test/shots/tent.tsx", "engine/ink/ep06test/shots/ending.tsx"], "context_files": ["engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json", "engine/ink/puppet/index.ts"], "plan_check": "docs/briefs/ink-ep06-minute-mutiny.plan_check.md"}
---
# Goal
Shots of a 1-minute comedy cartoon: Alexander wants to march on, his army has had enough. The first shots and the puppets exist and the owner likes them. Animate the lines below so that the joke lands even with the sound off.

# Files
- EDIT `engine/ink/ep06test/shots/mutiny.tsx`  (now an empty map)
- NEW, only if needed: `engine/ink/ep06test/shots/mutiny-props.tsx`

Read `engine/ink/puppet/index.ts` first: it lists every costume, face, pose and prop. Copy the way `engine/ink/ep06test/shots/opening.tsx` builds a shot. A missing pose is written as a local `Pose` object in your own file.

# Shots
- n3 "Silence. Long, painful silence. And then one older officer, Coenus, speaks up.": wide shot of the whole army facing Alexander. Deliberate hold: only blinks, and a tumbleweed rolls through from right to left on "Long". Alexander's smile slowly fades. At `cue(timing,'n3','silence',1)` one soldier coughs (small puff) and all heads near him turn. On "one older officer" cut to a medium shot: Coenus (`elder`) pushes through between two soldiers and takes two steps forward. Name tag "COENUS" pops at `cueAfter(timing,'n3','officer')`.
- c1 "Look how many of us set out. And look how few are left. They just want to go home.": the heart of the film, played straight. Coenus medium-close on the left third, slow push in. The thought picture sits in the empty sky to his right: on the first sentence it shows a long row of small soldier outlines; on "few" most of them fade, a handful stay. On "go home" cut to the front soldier holding a small child's drawing of a house and a family; he looks at it, then up.
- n4 "The officers clap. Some of them are actually crying!": three `officer`s in a row clap in different rhythms; on "crying" the middle one bursts into two big fountains of tears while still clapping, the one beside him opens a small umbrella.
- a5 "Fine! Then I'll go without you!": Alexander stamps on "Fine", making the crate bounce. On "Then" he throws both arms up. On "go" he storms left with two exaggerated planted steps, cloak trailing. The army watches.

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
