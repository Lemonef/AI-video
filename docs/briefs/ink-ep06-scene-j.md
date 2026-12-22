---json
{"id": "ink-ep06-scene-j", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx", "engine/ink/ep06/shots/i.tsx", "engine/ink/ep06/shots/k.tsx"], "context_files": ["engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06test/shots/opening.tsx", "videos/pastly-life/06-caesar-pirates/script/script.json"], "plan_check": "docs/briefs/ink-ep06-scene-j.plan_check.md"}
---
# Goal
One scene of an 8 minute comedy cartoon for YouTube. Pirates kidnap the young Julius Caesar; he bosses them around and promises with a smile to come back and kill them; nobody believes him; he does it. The viewer is the youngest pirate (`Kid`, the narrator calls him "you"), so the camera likes his side. Animate your lines so that a stranger understands every joke and every threat with the sound off. The whole script is `videos/pastly-life/06-caesar-pirates/script/script.json` ([id, speaker, text, how it is spoken]); read it once for the running jokes. Speakers: N narrator (never seen), C Caesar, B boss, P Kid, D doctor, S Sulla, O officer, J governor, F seer.

# Files
- EDIT `engine/ink/ep06/shots/j.tsx`
- NEW, only if needed: `engine/ink/ep06/shots/j-props.tsx`

# Your lines (j = the promise kept)
the promise kept. Sober. No joke except the governor.
- j01: `Beach` day under one flat `blueGrey` veil of 25% between set and people, no fire: a long rope line of pirates walks to a ship between Marines, seen from the side; on "almost" one tiny rowing boat far out gets away; "money" chests go the other way; "properly": `Office`, Caesar stands straight before the `Desk`.
- j02: Governor close-up: disgust on "Terrible", then his eyes slide to the open chest on the desk, he leans round Caesar to see it.
- j05: Caesar speaks (no sound), but in every picture Governor is bent deeper over the silver; on "think" he waves him away and one coin disappears in his sleeve; on "stops" Caesar's face closes (`cold`), he turns and leaves the picture; the governor does not notice.
- j06: `Prison`, evening. Caesar, small, `fromBehind`, walks slowly to the barred door. Behind the bars only pairs of eyes, and one blue bandana. On "promise" close-up of Caesar, no triumph. On "Every" he gives a small nod to the side; on "one" the shadow of a Marine with a spear passes over the door; on "them" the torch goes out: dark to the end of the line.
- j07: first the empty island in the morning: the `BossChair` with nobody in it, cold ashes, the blue bandana lying in the sand, one small wave; hold it until "says". Then `OldPage`: an old Roman writer (`Roman` variant with grey hair) as a bust in the lower right corner, his pen hand reaches on to the page, he writes busily; the drawing appears left of the centre; on "suffer" he finishes a tiny drawing on the page (a sword above a blue bandana) and nods, pleased; before "kind" the pen stops, he searches for the word; on "kind" he writes "KIND" under the drawing, looks up at the viewer and his small smile fades. Hold.

# Staging rules
- The people, places and props are finished and merged. If one still draws nothing, stop and report instead of drawing your own.
- Use the finished people (`cast.tsx`), places and props (`island.tsx`, `rome.tsx`); read their doc comments and look at the contact sheet pages you need (`Ep06CastSheet`, `Ep06IslandSheet`, `Ep06RomeSheet`, frame = page). Do not redraw them. A missing pose or small prop is written locally in your own file.
- `Ship` takes `time` (day, evening, night): pass the time of the scene. Delete stray logs such as `debug.log` before you finish.
- Copy the way `engine/ink/ep06test/shots/*.tsx` builds a shot. Export `shots` with exactly your line ids.
- Shared pieces in `cast.tsx`: `threatPose`, `RopeWrap` + `boundPose`, `PriceTag`, `Tag`; use them wherever the list says threat gesture, rope, price tag, tag. People are drawn from the front; there is no true profile: `facing` turns them, `fromBehind` shows the back, `silhouette` makes one flat shape. No low or high camera angles: use size and position instead.
- The crew is always the same eight: Boss, Kid and `Pirate` variants 0 to 5. No twins.
- Acting first: every gesture has a small wind-up, a fast move, an overshoot and a settle. Between gestures people still think: a look, a blink, a weight shift. Listeners react to the speaker. Nothing stands still for more than about 1.5 s unless the list says hold.
- Change the picture often: at least one new framing or a big visible event every 3 to 4 seconds; never the same framing for two neighbouring pictures unless the list says so. Mix wide, medium and close-up (head at least 35% of the frame height). Slow push-ins (up to 1.12x) are welcome; no shaking camera, no fast zoom.
- A line's picture also covers the silence after it, until the next line starts: use it for a reaction, never leave it empty.
- Feet, seats, shadows and object bases stand on the walkable ground of the set. People sit only ON something. Held things stay in the hand. Nothing covers a face; nothing important is cut by the frame edge; heads of different people never merge.
- Timing only from line ids and word cues (`cue`, `cueAfter`, `lineById(..).end`; `cueAfter` throws on the last word of a line). The present timing is a silent scratch track; the real voices come later with the same words, up to 30% faster or slower, so every event must hang on a word and short lines must still work. `speechMouth` drives the mouth of whoever speaks.
- Text in the picture only where the list names it, in the font of the name tags in `engine/ink/ep06test/shots/opening.tsx`.
- No blood, no wounds, no dead bodies.

# Look (approved by the owner, keep it exactly)
- The reference is `engine/ink/ep06test` and `engine/ink/puppet`. Flat vector shapes, `edge` outline (non-scaling 5 px; far background things 2-3 px), one darker flat tone per shape on the same side everywhere, solid oval ground shadows, big plain white heads, thin black limbs, small solid black hands. No gradient, texture, blur, bitmap, hatching, teeth, gloves.
- Colours only from `tokens.ts` (it already holds the new sea, dusk, purple, crimson, blue, marble, hair, silver and fire tones). No text in the picture unless named below.
- Rich but calm: a set needs a clear silhouette, 3 depth layers and 6 to 10 designed details at the edges, and a quiet area behind the heads. A bare flat box is a fail; clutter behind faces is a fail.
- Deterministic: seeded `random()` only. No absolute seconds.

# Done when
- The gate passes and no file outside the listed ones changed. `node_modules` is linked by the setup step: install nothing, add no .gitignore.
- Keep the final ten minutes for looking. Render at most 18 stills with `npx remotion still engine/ink/ep06/index.ts Ep06 .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
