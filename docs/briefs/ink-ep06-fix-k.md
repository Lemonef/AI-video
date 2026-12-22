---json
{"id": "ink-ep06-fix-k", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx", "engine/ink/ep06/shots/i.tsx", "engine/ink/ep06/shots/j.tsx"], "context_files": ["engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/timing.ts", "videos/pastly-life/06-caesar-pirates/script/script.json", "engine/ink/ep06/shots/j.tsx", "engine/ink/ep06/shots/k.tsx"], "plan_check": "docs/briefs/ink-ep06-fix-k.plan_check.md"}
---
# Goal
Finish the last minute of an 8 minute stick figure comedy: the end screen is missing and a few marks are wrong. The whole script is `videos/pastly-life/06-caesar-pirates/script/script.json`; the viewer is the youngest pirate (`Kid`).

# Files
- EDIT `engine/ink/ep06/shots/k.tsx`
- NEW, only if needed: `engine/ink/ep06/shots/k-props.tsx`

# How to work
These scenes are finished and approved. Change ONLY what the list names; every other line keeps its picture, timing and export exactly as it is. Before you edit a picture, render one still of it; render it again after. Sizes below are at 1920 x 1080.

# Fix list
- k09, after the last word. The silent tail is now 13 seconds long (it was 5). Counted in frames from the end of the last line, as the code already does: door and black stay as they are; the text appears at 75 as now and stays until 170; then the END SCREEN picture until the end (about 7 seconds).
- END SCREEN: YouTube lays a video card and a round subscribe button over this picture, so reserve the top 240 px for the centred question; below that, keep the middle and right thirds clear of foreground objects and text. The black card and the end screen are explicit holds, exempt from the 1.5-second movement and 3 to 4 second reframing rules; on the end screen only the text fade and the gentle sea movement animate. Set: the evening beach (`Beach` or `BeachClose`, time evening) under a flat `ink.nightShade` veil of about 45%. At the left edge the empty `BossChair` and on the sand beside it Kid's blue bandana (copy the small local `Scarf` drawing from `engine/ink/ep06/shots/j.tsx`, used in j07 on the empty island, into `k.tsx`; `j.tsx` stays untouched). One line of text at the top, centred, y about 150, size about 76, white, in the same font as the black card: "Would you have believed him?". It fades in over about 12 frames.
- The black card "He was stabbed 23 times.": size 48 is too small for a phone. About 96, still centred.
- k03, the old page: before the red crossing-out lines are drawn, a red dot already shows at the start of each line (the round line end of a stroke with length zero). Draw nothing until a line has begun.
- `Supper`, only the 2.72x close-up of Caesar from k01 "guess" until k02 "And": a black hand is cut by the lower edge of the picture and looks like a stain. Leave the wide shot and the applause close-up after it unchanged. Keep the hand fully inside the picture or fully outside.
- k07, "outside stands the fortune teller": the wide picture of the closed door holds about three seconds. For this exterior only, the 1.12x limit does not count: push in slowly from 1x to 1.25x toward the Seer and let one dry leaf blow past the door; the Seer turns his head to the door.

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
- Keep the final ten minutes for looking. Render at most 14 stills with `npx remotion still engine/ink/ep06/index.ts Ep06 .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
