---json
{"id": "ink-ep06-fix-fg", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/i.tsx", "engine/ink/ep06/shots/j.tsx", "engine/ink/ep06/shots/k.tsx"], "context_files": ["engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/timing.ts", "videos/pastly-life/06-caesar-pirates/script/script.json", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx"], "plan_check": "docs/briefs/ink-ep06-fix-fg.plan_check.md"}
---
# Goal
Polish three finished scenes of an 8 minute stick figure comedy. A few pictures are too still or hard to read. The whole script is `videos/pastly-life/06-caesar-pirates/script/script.json`; the viewer is the youngest pirate (`Kid`).

# Files
- EDIT `engine/ink/ep06/shots/f.tsx`, `engine/ink/ep06/shots/g.tsx`, `engine/ink/ep06/shots/h.tsx`
- NEW, only if needed: `engine/ink/ep06/shots/f-props.tsx`, `engine/ink/ep06/shots/g-props.tsx`, `engine/ink/ep06/shots/h-props.tsx`

# How to work
These scenes are finished and approved. Change ONLY what the list names; every other line keeps its picture, timing and export exactly as it is. Before you edit a picture, render one still of it; render it again after. Sizes below are at 1920 x 1080.

# Fix list
- f01: the video holds the same close-up of Caesar for about five seconds. Start on Boss and Kid by the fire, laughing about their own question; on "Funny" cut to Caesar's close-up, already smiling at us; stay there until the change to the past.
- f01: the tag "7 YEARS EARLIER" about 1.8 times bigger, the tag "SULLA" about 1.4 times bigger; neither covers a face.
- f03, wide picture: Caesar stands in front of the last senator. Move him to the middle of the floor, alone, with clear space on both sides.
- f11: the chair picture holds seven seconds. On "looked" cut to Sulla's cold eyes, very close; on "no" back to Caesar in the chair, closer than before, same look. The tag at the end stays as it is.
- g03: Kid's handkerchief looks like a dark strap across his face, with a black blob on the nose. Make it a white cloth about as wide as half his face, held at the nose by one hand from below. The cloth may cover Kid's nose and mouth during the blow (on "miss"); both eyes stay visible; he lowers the cloth on "him" so his reaction reads.
- g05: the pirate with the straw hat stands exactly behind Kid, his hat grows out of Kid's bandana. Move him to a free place in the row.
- g06, from "Take": the wall of chests is the same picture as in g01. Show Kid pushing one heavy chest over the sand, far too big for him, feet slipping, looking back at Boss.
- h03, Kid's tray picture (from the second "The"): the tray is empty and has a black blob on it. From the first frame it carries two eggs (copy the small `Eggs` drawing from `d.tsx` into `h.tsx`; `d.tsx` stays untouched) and `<Hold item="bread"/>`; the hand holds the tray from below, under the rim.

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
- Keep the final ten minutes for looking. Render at most 22 stills (new cuts and correction checks included) with `npx remotion still engine/ink/ep06/index.ts Ep06 .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
