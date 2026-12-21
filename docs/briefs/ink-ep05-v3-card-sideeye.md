---json
{"id": "ink-ep05-v3-card-sideeye", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/FarWater.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/mule.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-sideeye.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: SideEye (interrupt, loud), 3.82 s = 115 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/SideEye.tsx` (new): exports the component SideEye. Nothing else changes.

# Voice, seconds from the card start

funny (0.38) how (0.60) the (0.82) heat (0.98) only (1.16) kills (1.38) the (1.68) ones (1.84) you (2.06) can (2.20) eat (2.34)

# Design
An interrogation in two spotlights: the hungry soldier and the last living mule.
- Background nearly black (#17151a). From frame 0 one hard-edged flat pale yellow spotlight cone and its floor ellipse stand on `you_stand`, about 800 px high, x about 480, feet at y 1000. The mule is already there in the dark on the right, as a dim shape (the cutout at about 25% brightness).
- "the heat": he becomes `you_side_eye` and slides his weight a little toward the right.
- "only kills the ones": a second spotlight clunks on at the right, on the mule in full colour: one `mule`, about 700 px high, x about 1400, feet at y 1000, flipped so it faces him. Its eye in the drawing is closed. Measure the place of the closed eye in the PNG; keep it closed now.
- "you can eat": a big flat knife and fork (SVG, light grey fill, 9 px dark outline, each about 330 px long) pop up left and right of the soldier like crossed badges at chest height without covering his face; a white napkin (SVG) lands under his chin. The same moment the mule's eye pops wide open: a white circle with dark outline and a small dot looking at him, drawn in SVG over the closed eye (allowed here), with three short alarm lines over the ears.
- After "eat": the mule slides sideways out of its light in small stiff hops toward the right edge until a third of it is cut off; its spotlight follows a moment later. The soldier does not move. Hold.
No text.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run, you_asleep, arrian_write), props in ink/stickers (mule). At run time every listed PNG is served from ink/stickers. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

# Rules

- Whole frame used, 1920x1080, 30 fps. The main thing is at least a third of the frame high. Things may be cut by the edge only where the design says so. No element covers a face or a word.
- Never draw a person or an animal in code: use the PNG cutouts. Props that are not in the list are drawn in SVG as flat fills with a thick dark `INK` outline, no gradients, no glow, no grey boxes.
- The first frame is already full: no empty opening, no blank half of the frame. Something acts at least every 1.5 s, by a clear action, never only a slow zoom.
- Feet stand on the drawn ground. Heads, hands and words stay inside the frame.
- Each step lands on its spoken word: use the word times below through named constants and `t()`.
- `useCurrentFrame()` is 0 at the start of the card. Do not add audio. Do not add a composition.
- Animation is a pure function of the frame: no state, no timers, no Math.random.
- No text except the words given.

# Done when

- `python tools/tsc_in_worktree.py` passes and only the one new file is added.
- The report lists, for each step of the design: frame number, and x, y, height of every main element, and says that nothing overlaps a face or leaves the frame by accident. If a render is not possible in the sandbox, say so; do not claim one.
- Work only inside the repo. Do not commit.
