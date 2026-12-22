---json
{"id": "ink-ep06-kit-rome", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "videos/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/ep06test/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", ".gitignore", "engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/cast.tsx", "engine/ink/ep06/island.tsx", "engine/ink/ep06/root.tsx", "engine/ink/ep06/scenes.tsx", "engine/ink/ep06/timing.ts", "engine/ink/ep06/index.ts", "engine/ink/ep06/shots/types.ts", "engine/ink/ep06/sheets/cast.tsx", "engine/ink/ep06/sheets/island.tsx", "engine/ink/ep06/shots/a.tsx", "engine/ink/ep06/shots/b.tsx", "engine/ink/ep06/shots/c.tsx", "engine/ink/ep06/shots/d.tsx", "engine/ink/ep06/shots/e.tsx", "engine/ink/ep06/shots/f.tsx", "engine/ink/ep06/shots/g.tsx", "engine/ink/ep06/shots/h.tsx", "engine/ink/ep06/shots/i.tsx", "engine/ink/ep06/shots/j.tsx", "engine/ink/ep06/shots/k.tsx"], "context_files": ["engine/ink/puppet/person.tsx", "engine/ink/puppet/face.tsx", "engine/ink/puppet/props.tsx", "engine/ink/puppet/tokens.ts", "engine/ink/puppet/index.ts", "engine/ink/ep06/rome.tsx", "engine/ink/ep06/sheets/rome.tsx", "engine/ink/ep06test/camp.tsx", "engine/ink/ep06test/shots/dread.tsx"], "plan_check": "docs/briefs/ink-ep06-kit-rome.plan_check.md"}
---
# Goal
An 8 minute comedy cartoon for YouTube: pirates kidnap the young Julius Caesar, he bosses them around and promises with a smile to come back and kill them. He does. Draw one part of the shared kit, which eleven scene builders use afterwards. The exported names and props are fixed (the file holds typed stubs with their meaning); you make them beautiful and correct. Your part: the places in Rome, Miletus and Pergamon.

# Files
- EDIT `engine/ink/ep06/rome.tsx`, `engine/ink/ep06/sheets/rome.tsx`
- NEW, only if needed: `engine/ink/ep06/rome-props.tsx`, `engine/ink/ep06/rome-city.tsx`

# What to draw (names and props are in `rome.tsx`; it re-exports everything, whatever file it is drawn in)
Rooms never draw `Throne`, `Desk` or `Couch` themselves; the sheet places them. Write the anchor points into each room's doc comment (Hall: throne on the dais top, about (1420,640); Office: desk at (960,800); DiningRoom: three couch spots). Import nothing from `island.tsx` or `cast.tsx` (built at the same time): draw the harbour masts yourself and use plain `Puppet`s in the sheet.
Puppets are never tinted and have black arms and legs. So wherever people stand (from the floor line to 400 px above it) the darkest wall or floor tone is `nightSky`; `nightShade` and black only at the frame edges, inside door openings and above head height. This also holds for the dark rooms.
Every place gets its own dominant colour, so a viewer knows at once that the scene has changed:
- `Hall` + `Throne`: `redShade` wall with a painted band, four fat marble columns, steps up to the throne in the right third, bronze eagle standard, two bowls with flat flames. `dim` turns the wall to `crimsonShade`/`nightShade` with one flat light cone from the upper left.
- `NightStreet`: blue night, high house fronts leaning in at both sides, washing line, moon slice, cat silhouette on a wall, wooden door on the right (`door` 0..1 opens it inwards, dark behind). `HideRoom`: small, plank bed with a blanket at x about 500 (mattress top at y about 700), one oil lamp with a flat light disc, cracked wall, door at x about 1450; `door` 0..1 opens and lays a light wedge over the floor.
- `Harbour`: white and cream houses climbing a hill, blue sea at the left, quay with bollards, amphorae, crates, 0 to 5 masts and bows of ships at the quay (`ships`). Bright day.
- `Office` + `Desk`: warm `wood` and `green`, shelf of scrolls, marble bust with a surprised face, curtain; the desk is heavy with lion feet.
- `Prison`: `stone` wall of large blocks, evening sky strip, one barred door with darkness behind, chain, a single torch. Sober.
- `DiningRoom` + `Couch`: rich party room, `crimson` and gold, wall painting of the sea with a tiny pirate ship, garlands, low table with fruit.
- `Forum`: bright morning, two temple fronts, statue on a base, market awning, pigeons, long wide paving.
- `SenateDoor`: severe and symmetrical: wide marble steps, dark `purpleShade` porch, the huge bronze double door in the centre with ring handles. Leave the space left and right of the door free for two people. `open` moves both wings inwards, black behind. `SenateInside`: nearly black room, the same door seen from inside, light only through the gap (light wedge on the floor grows with `open`), rows of stone seats hinted at both sides; people standing at x 300 to 700 and 1220 to 1620 must read clearly with their white heads: wall behind them `blueGreyShade` or `nightSky`, seats `nightSky`.
- `OldPage`: worn parchment with torn edges on a dark table, red margin line, a few columns of grey dashes instead of writing at the edges, empty centre of about 1100 x 700 for a drawing.
Doors are the drama of this film: they open smoothly at any value between 0 and 1, with a visible edge thickness.

# Sheet
`sheets/rome.tsx`, one page per frame number: 0 Hall with a puppet on the throne and one standing; 1 Hall dim; 2 NightStreet door .6; 3 HideRoom door 0; 4 HideRoom door 1; 5 Harbour ships 0; 6 Harbour ships 5 with four puppets; 7 Office with a puppet behind the desk; 8 Prison; 9 DiningRoom with two puppets on couches; 10 Forum with two puppets at scale 1.3; 11 SenateDoor closed with one puppet left and one right; 12 SenateDoor .5; 13 SenateInside 0.1 with eight puppets; 14 SenateInside .7; 15 OldPage. Set `romePages = 16`.

# Look (approved by the owner, keep it exactly)
- The reference is `engine/ink/ep06test` and `engine/ink/puppet`. Flat vector shapes, `edge` outline (non-scaling 5 px; far background things 2-3 px), one darker flat tone per shape on the same side everywhere, solid oval ground shadows, big plain white heads, thin black limbs, small solid black hands. No gradient, texture, blur, bitmap, hatching, teeth, gloves.
- Colours only from `tokens.ts` (it already holds the new sea, dusk, purple, crimson, blue, marble, hair, silver and fire tones). No text in the picture unless named below.
- Rich but calm: a set needs a clear silhouette, 3 depth layers and 6 to 10 designed details at the edges, and a quiet area behind the heads. A bare flat box is a fail; clutter behind faces is a fail.
- Deterministic: seeded `random()` only. No absolute seconds.

# Done when
- The gate passes and no file outside the listed ones changed. `node_modules` is linked by the setup step: install nothing, add no .gitignore.
- Keep the final ten minutes for looking. Render at most 24 stills with `npx remotion still engine/ink/ep06/index.ts Ep06RomeSheet .tmp/stills/<name>.png --frame=N --public-dir videos/pastly-life/06-caesar-pirates/voice`. Write stills and any browser files ONLY under `.tmp/` (git-ignored). Look at every one, fix what is wrong, rerender only those.
- Report per picture: frame checked, what was corrected. Do not render video. Do not commit.
