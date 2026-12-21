---json
{"id": "ink-ep05-v3-card-eightyears", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx", "engine/ink/ep05/v3/SameSame.tsx", "engine/ink/ep05/v3/Seesaw.tsx", "engine/ink/ep05/v3/Elephants.tsx", "engine/ink/ep05/v3/Crickets.tsx", "engine/ink/ep05/v3/ClapCry.tsx", "engine/ink/ep05/v3/Fork.tsx", "engine/ink/ep05/v3/GuiltTrip.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/sandals.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-eightyears.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: EightYears (explain, parchment), 4.44 s = 133 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/EightYears.tsx` (new): exports the component EightYears. Nothing else changes.

# Voice, seconds from the card start

eight (0.08) years (0.20) since (0.68) you (0.96) left (1.10) home (1.30) you've (1.64) walked (2.36) all (2.60) the (2.80) way (2.94) to (3.04) india (3.14)

# Design
Eight years of walking, and one pair of sandals.
- Flat warm parchment background (#ecd9a8). A thick dark dashed road winds in wide curves from the bottom left to the top right: no coastlines, no country shapes. A small wooden sign "HOME" stands at its start (x about 170, y about 900), a sign "INDIA" at its end (x about 1690, y about 480). `you_walk`, 380 px high, is already on the road beside HOME at frame 0.
- Top left "YEAR 1" in Marker about 190 px. From "years" on it counts up to 8, one step at a time, evenly until "India", each step with a small slam. The soldier walks along the road the whole time, always standing upright on it, never covering the counter, and reaches the INDIA sign on "India". Behind him the road turns from dashed to solid.
- "India": `sandals`, about 560 px high, worn full of holes, slam down in the lower middle (x about 1000, foot at y 1040) with three dust puffs. Hold: a small flap of dust, the soldier becomes `you_thirsty`.
Text: "HOME", "INDIA", "YEAR" and the number.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, officer_clap, officer_cry, arrian_write), props in ink/stickers (sandals). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
