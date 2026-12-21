---json
{"id": "ink-ep05-v3-card-seesaw", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx", "engine/ink/ep05/v3/SameSame.tsx", "engine/ink/ep05/v3/EightYears.tsx", "engine/ink/ep05/v3/Elephants.tsx", "engine/ink/ep05/v3/Crickets.tsx", "engine/ink/ep05/v3/ClapCry.tsx", "engine/ink/ep05/v3/Fork.tsx", "engine/ink/ep05/v3/GuiltTrip.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-seesaw.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: Seesaw (explain, white), 6.47 s = 194 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/Seesaw.tsx` (new): exports the component Seesaw. Nothing else changes.

# Voice, seconds from the card start

so (0.48) you've (0.58) seen (0.82) what (1.12) happens (1.28) when (1.60) this (1.76) man (1.96) asks (2.14) his (2.46) army (2.66) for (2.86) more (3.08) than (3.30) it's (3.46) willing (3.60) to (3.78) give (3.96) and (4.78) so (4.98) has (5.14) he (5.36)

# Design
What happens when he asks for more than the army will give: the other end steps off.
- White background, ground line at y 980. A big seesaw: dark-outlined wooden plank, 1500 px long, on a triangular block at x 960 (top of the block at y 760). Frame 0: four `you_stand`, 400 px high, stand close together on the right end, which rests on the ground; `alex_proud`, 520 px high, stands on the high left end. People stay upright and their feet stay on the plank at every angle.
- "asks": a wooden block (SVG, 210 x 130 px) with "MORE" in Marker lands on the left end beside him; the plank tips a little his way. Another block on "army", another on "more than": each one tips it further until the plank is level and the soldiers wobble.
- "willing to give": one more block, the left end goes down, the soldiers go up.
- "give": the four hop off to the right, one after another within 8 frames, and land on the ground as `you_side_eye`. The left end slams down with a shake; the blocks tumble over him.
- "and so has he": Alexander stands as `alex_sulk`, 430 px high, feet at y 980, at the left between the blocks. The empty right end sways in the air. Hold.
Text: only "MORE" on the blocks.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, officer_clap, officer_cry, arrian_write), props in ink/stickers (none needed). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
