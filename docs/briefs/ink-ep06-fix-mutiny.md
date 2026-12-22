---json
{"id": "ink-ep06-fix-mutiny", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06test/camp.tsx", "engine/ink/ep06test/root.tsx", "engine/ink/ep06test/scenes.tsx", "engine/ink/ep06test/timing.ts", "engine/ink/ep06test/index.ts", "engine/ink/ep06test/shots/types.ts", "engine/ink/ep06test/shots/opening.tsx", "engine/ink/ep06test/shots/river.tsx", "engine/ink/ep06test/shots/river-props.tsx", "engine/ink/ep06test/shots/tent.tsx", "engine/ink/ep06test/shots/ending.tsx"], "context_files": ["engine/ink/ep06test/shots/mutiny.tsx", "engine/ink/ep06test/shots/mutiny-props.tsx", "engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/ep06test/timing.ts", "videos/pastly-life/06-look-test/voice/v1_puck.json"], "plan_check": "docs/briefs/ink-ep06-fix-mutiny.plan_check.md"}
---
# Goal
The 79 s cartoon is complete and the owner likes the style. A viewing found the picture faults below. Fix exactly these, keep timing, jokes and everything else as it is.

# Files
- EDIT `engine/ink/ep06test/shots/mutiny.tsx`, `engine/ink/ep06test/shots/mutiny-props.tsx`

# Faults
1. n3 medium shot: the name tag COENUS covers the face of the soldier on the right. Coenus ends half hidden behind the left soldier and smiles. He must end alone in front, centre of the frame, nobody overlapping him, serious and a little nervous; the two soldiers step aside. The tag sits in free sky next to his head and covers nobody.
2. n3 wide shot: six big soldiers in front of a small thin crowd look like two different scales. Use a dense army: at least three full rows with sizes falling smoothly.
3. c1: the soldiers in the thought cloud are too small to read on a phone. Enlarge the cloud to 55% of frame width and roughly twice its current height. Double the figures' size and arrange them in two rows. Coenus stays clear of it. The missing ones leave faint outlines before they vanish.
4. n4: the crying officer smiles and his tears are two thin arcs. Use `face="sad"` with `mouth` cycling `wide`/`round`, and `tears={0}`. Draw two thick fountains and splashes yourself in `mutiny-props.tsx`: fill `ink.skyShade`, `edge` outline, starting beside the eyes, never crossing the face, arcing out to both sides and splashing on the ground. Do not use `ink.river`. He keeps clapping, hands really meeting. The neighbour holds the umbrella above his own head and the water bounces off it.
5. a5: Alexander stands beside and partly behind the crate. He must stand ON the crate at the start, stamp on it, and step down from it as he storms off.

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
