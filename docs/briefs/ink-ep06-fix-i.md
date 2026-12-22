---json
{"id": "ink-ep06-fix-i", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx", "engine/ink/ep06/shots/j.tsx", "engine/ink/ep06/shots/k.tsx"], "context_files": ["engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/timing.ts", "videos/pastly-life/06-caesar-pirates/script/script.json", "engine/ink/ep06/shots/i.tsx"], "plan_check": "docs/briefs/ink-ep06-fix-i.plan_check.md"}
---
# Goal
Make the climax of an 8 minute stick figure comedy land. The scene works, but its three most important pictures are too small to see on a phone. The whole script is `videos/pastly-life/06-caesar-pirates/script/script.json`; the viewer is the youngest pirate (`Kid`).

# Files
- EDIT `engine/ink/ep06/shots/i.tsx`
- NEW, only if needed: `engine/ink/ep06/shots/i-props.tsx`

# How to work
These scenes are finished and approved. Change ONLY what the list names; every other line keeps its picture, timing and export exactly as it is. Before you edit a picture, render one still of it; render it again after. Sizes below are at 1920 x 1080.

# Fix list
- i05 from "ship", and i07: the ship lights are dots of a few pixels, so the sea looks empty for four seconds. Each light becomes a lamp: a yellow disc about 26 px wide with a pale centre, a flat translucent warm ring about 70 px wide, and a broken reflection of 5 or 6 short warm strokes on the water below it, getting wider and fainter, moving gently. It flares up to about 1.5 times its size as it appears, then settles.
- i05: the one lamp sits left of the middle, clearly the brightest thing; push in slowly on it (up to 1.12x). The moon must not compete: cover it with a flat dark cloud shape, and also hide the moon's reflection strokes on the water that `Sea` draws; only the lamps reflect (same in i07).
- i07: on the first "another" the second lamp, on the second "another" the third, far enough apart to be counted. From the last word "one" the chain of lamps and the rising war ships fill the whole horizon, fast, so that the finished wall stands still for the silence after the line: dark shapes about 1.6 times as large as now (middle ship about 620 px wide, `Ship` scale about .68, outer ones .5 to .6), overlapping like a wall, sails and rams readable against the sky (make the sky band behind them a little lighter than the ships). The lamps hang at the ships' bows.
- i01 "counting" insert: replace the two small people with a real close-up: a pile of silver fills the lower half, two pirates' heads and chests behind it (heads about 35% of the frame height), one hand lifts a coin on the word and drops it, both pairs of eyes follow it.
- i09: Caesar's entrance is the payoff of the whole video and he is tiny. The whole line is ONE medium shot: on "Good" Caesar steps out of the dark, first a flat shape, then in the light; he ends in the middle, head about 26% of the frame height, hands behind his back, his friendly smile clear to read, looking at us. Four Marines behind him, two on each side, heads a little higher and clear of his, first flat dark shapes, then on "everybody" they step forward into the light. Kid's back at the right edge, low, not covering anybody. Slow push-in.
- i10: Boss and the others are small in an empty picture. Come closer (about 1.8 times): Boss in the middle with his head about 24% of the frame height, his empty chair cut by the left edge, the two pirates close behind his shoulder, their heads clear of his. Boss keeps a forced smile through the second "You were". On "always" cut to a second framing: Boss alone, close (head at least 40% of the frame height), and the smile collapses into fear.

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
- Keep the final ten minutes for looking. Render at most 20 stills (new cuts and correction checks included) with `npx remotion still engine/ink/ep06/index.ts Ep06 .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
