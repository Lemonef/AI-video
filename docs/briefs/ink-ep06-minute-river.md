---json
{"id": "ink-ep06-minute-river", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/ep06test/camp.tsx", "engine/ink/puppet/**", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/index.ts", "engine/ink/ep06test/shots/types.ts", "engine/ink/ep06test/shots/opening.tsx", "engine/ink/ep06test/shots/mutiny.tsx", "engine/ink/ep06test/shots/tent.tsx", "engine/ink/ep06test/shots/ending.tsx"], "context_files": ["engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json", "engine/ink/puppet/index.ts"], "plan_check": "docs/briefs/ink-ep06-minute-river.plan_check.md"}
---
# Goal
Shots of a 1-minute comedy cartoon: Alexander wants to march on, his army has had enough. The first shots and the puppets exist and the owner likes them. Animate the lines below so that the joke lands even with the sound off.

# Files
- EDIT `engine/ink/ep06test/shots/river.tsx`  (now an empty map)
- NEW, only if needed: `engine/ink/ep06test/shots/river-props.tsx`

Read `engine/ink/puppet/index.ts` first: it lists every costume, face, pose and prop. Copy the way `engine/ink/ep06test/shots/opening.tsx` builds a shot. A missing pose is written as a local `Pose` object in your own file.

# Shots
- a2 "Just across this one little river!": medium shot, Alexander at the bank, cheerful, tiny pinching gesture on "one". On "little" cut to the very wide shot: he is tiny, one arm out, in front of an enormous brown river that fills the frame; a crocodile's eyes are already up at the cut and blink once on "river".
- n2 "marching for eight years ... walked to India": a map card on cream paper: simple coast, a dot in Greece and one in India. A dotted trail draws itself across; a small soldier trudges along it. From "marching" to "India", peel eight numbered calendar sheets in an overlapping cascade, with the final sheet clearing before the soldier falls. On "India" the soldier reaches the dot and falls flat on his face.
- s2 "Then what's across the river?": two-shot, the soldier in front, Alexander beside him. The soldier leans sideways to look past Alexander at the far bank; Alexander leans the same way to block the view.
- a3: the flip-chart fills most of the frame, Alexander at its side throws a page over for each phrase. "Rich land": a heap of gold coins. "Brave warriors": a huge muscular warrior with a spear, and a small stickman beside him. "more elephants": one elephant, then two, four, many, until they cover the whole page and one trunk hangs out over the edge. Alexander glances at the page, surprised, then smiles wider.
- s3 "You had me until the elephants.": close-up of the soldier, dead stare. On "elephants" his hand comes in and takes the suitcase handle; it clicks up.
- a4 "So! Does anybody disagree?": low medium shot, Alexander smug, arms wide, chin up, slowly turning his gaze from left to right.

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
