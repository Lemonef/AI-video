---json
{"id": "ink-ep06-scene-k", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx", "engine/ink/ep06/shots/i.tsx", "engine/ink/ep06/shots/j.tsx"], "context_files": ["engine/ink/puppet/index.ts", "engine/ink/puppet/person.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06test/shots/opening.tsx", "videos/pastly-life/06-caesar-pirates/script/script.json"], "plan_check": "docs/briefs/ink-ep06-scene-k.plan_check.md"}
---
# Goal
One scene of an 8 minute comedy cartoon for YouTube. Pirates kidnap the young Julius Caesar; he bosses them around and promises with a smile to come back and kill them; nobody believes him; he does it. The viewer is the youngest pirate (`Kid`, the narrator calls him "you"), so the camera likes his side. Animate your lines so that a stranger understands every joke and every threat with the sound off. The whole script is `videos/pastly-life/06-caesar-pirates/script/script.json` ([id, speaker, text, how it is spoken]); read it once for the running jokes. Speakers: N narrator (never seen), C Caesar, B boss, P Kid, D doctor, S Sulla, O officer, J governor, F seer.

# Files
- EDIT `engine/ink/ep06/shots/k.tsx`
- NEW, only if needed: `engine/ink/ep06/shots/k-props.tsx`

# Your lines (k = until the fifteenth of March)
until the fifteenth of March. The end: warm, then a last cold twist that rhymes with the start.
- k01: `DiningRoom`: guests on couches lean in to a storyteller seen `fromBehind`; on "Guess" he turns round: it is Caesar (young), delighted.
- k02: he re-enacts "fifty" with the same spread arms as in b07; on "poem" the guests clap politely, one behind his hand rolls his eyes.
- k03: `OldPage`: on "eggs" two eggs drop on the page and a hand with a pen strikes them out; "chair" the same with the `BossChair`; "hundred" a row of older and older Romans pass a scroll from hand to hand (four figures in a row); "cooler" the scroll figure of Caesar gets a cape and bigger shoulders; on "I" (the last one) Kid's face looks in from the page edge, shrugs.
- k04: calm. A tag "30 YEARS LATER" on "thirty". `Forum`, morning, wide: a crowd of Romans bows aside; in the middle walks Caesar (`look="old"`), laurel, `crimson`. On "stops" a thin hand holds a staff across his way: `Seer`.
- k05: Seer close-up, hood, one open eye; on "fifteenth" a cloud shadow (flat darker tone) moves over the square.
- k06: two-shot, turned to each other, eyes locked; "pirates": in the same framing for one second the old picture: Caesar and Boss on the island, who laughs; back. On "you" Caesar's face; on "listen" he smiles: the same smile as in the first scene.
- k07: `SenateInside`: near dark; a tag "15 MARCH" on "fifteenth"; on "senators" rows of `Roman` senators wait, looking at the door; on "knives" small `silver` blades held low at their sides, half in the folds of the togas; one pale glint runs along the row; on "outside" cut to `SenateDoor`: Seer stands on the lower step, leaning on his staff, small beside the huge door. He keeps standing there until the end.
- k08: Caesar comes up the steps in the sun, laughing, arms wide exactly as in "at least fifty"; two senators beside him smile too much.
- k09: Seer looks up at him, does not move. "It's here": Caesar still smiles. "But it isn't over": Seer's eye goes to the door; Caesar, still amused, pats his shoulder and turns to the door, which begins to open, black inside. After the last word (`lineById(..).end`): wide and symmetrical, Caesar (`fromBehind`) is already at the threshold, two steps and he is inside; both wings close. 50 frames after the last word the picture is pure black. 25 frames later white text in the middle, plain and small: "He was stabbed 23 times." It stays to the end. This whole tail is about 5 seconds long.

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
- Keep the final ten minutes for looking. Render at most 22 stills with `npx remotion still engine/ink/ep06/index.ts Ep06 .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
