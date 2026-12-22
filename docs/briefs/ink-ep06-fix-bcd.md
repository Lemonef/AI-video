---json
{"id": "ink-ep06-fix-bcd", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx", "engine/ink/ep06/shots/i.tsx", "engine/ink/ep06/shots/j.tsx", "engine/ink/ep06/shots/k.tsx"], "context_files": ["engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/timing.ts", "videos/pastly-life/06-caesar-pirates/script/script.json", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/c-props.tsx"], "plan_check": "docs/briefs/ink-ep06-fix-bcd.plan_check.md"}
---
# Goal
Polish three finished scenes of an 8 minute stick figure comedy. Some pictures are too small, too still or too short to read. The whole script is `videos/pastly-life/06-caesar-pirates/script/script.json`; the viewer is the youngest pirate (`Kid`).

# Files
- EDIT `engine/ink/ep06/shots/b.tsx`, `engine/ink/ep06/shots/c.tsx`, `engine/ink/ep06/shots/d.tsx`, `engine/ink/ep06/shots/c-props.tsx`
- NEW, only if needed: `engine/ink/ep06/shots/b-props.tsx`, `engine/ink/ep06/shots/d-props.tsx`

# How to work
These scenes are finished and approved. Change ONLY what the list names; every other line keeps its picture, timing and export exactly as it is. Before you edit a picture, render one still of it; render it again after. Sizes below are at 1920 x 1080.

# Fix list
- `engine/ink/ep06/shots/c-props.tsx` already exists: keep its exports, only add.
- b02 and b09, the scales: the drawing is small on empty sky. Enlarge the pans, silver and Caesar as far as the frame allows (about 1.2 to 1.3 times) by bringing the pans closer together and shortening the stand; the highest position of Caesar's head, both pans and the falling coins must stay inside the frame. Two or three flat clouds at the edges fill the empty sky. The silver heap grows coin by coin; Caesar on his side kicks his legs; one coin hops off.
- b09, price tag: use `PriceTag` about 1.7 times bigger than now (scale about 3.9). The charcoal line crosses out ONLY the 20; then the 50 is revealed progressively with a local animated mask that follows the charcoal tip. Finished by "ransom", held readable through "is", before "Julius".
- b09, name tag portrait: nothing moves for five seconds. Set the "25" tag to the name tag's letter size and reposition it below the name, fully inside the frame even during overshoot. On "famous" cut to a row of pirates with blank faces: one shrugs, Kid scratches his bandana.
- c04, first picture: the three giant shadows read as dark blobs. Give the sky behind them a lighter night tone or the shadows a thin lighter edge, so that bandana, beard and straw hat can be recognised; swap the shaved middle one for `Pirate` variant 4 (topknot).
- c05: Doctor's close-up holds about seven seconds. On "Could" cut to the pirates he is talking to: a still row of faces with cups half way to their mouths, one knife in the air. Back to Doctor on "quiet".
- c08, old page: the bed, Doctor and the crew are small on an empty page. About 1.6 times bigger, filling the page; one small move on each part of the sentence: Caesar pulls the blanket up on "sleep", Doctor walks on "sent", the crew turn their heads to him on "tell".
- c08, tiptoe picture: it is on screen for less than a second. On "pirates" cut from the old page to the existing night camp picture and start the walk at once; the pirates walk on tiptoe with their shoes in their hands and the ground speed matches their steps, so no foot slides. Kid freezes with one foot up on "shut".
- d09: a black blob lies on the tray (the hand is drawn over the plate). The hand holds the tray from below, under the rim; the plate is clean.
- d10: the eggs appear only for the last half second. Boss brings them out from behind his back on "likes", lays them on the tray on "eggs", and both he and Kid look at them on "soft".
- d04: only four pirates do push-ups. Add the other four behind them, smaller, one of them lying flat and beaten.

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
- Keep the final ten minutes for looking. Render at most 30 stills (new cuts and correction checks included) with `npx remotion still engine/ink/ep06/index.ts Ep06 .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
