---json
{"id": "ink-ep05-v3-card-arrianpicks", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx", "engine/ink/ep05/v3/SameSame.tsx", "engine/ink/ep05/v3/Seesaw.tsx", "engine/ink/ep05/v3/EightYears.tsx", "engine/ink/ep05/v3/Elephants.tsx", "engine/ink/ep05/v3/Crickets.tsx", "engine/ink/ep05/v3/ClapCry.tsx", "engine/ink/ep05/v3/Fork.tsx", "engine/ink/ep05/v3/GuiltTrip.tsx", "engine/ink/ep05/v3/PersiaTent.tsx", "engine/ink/ep05/v3/Staring.tsx", "engine/ink/ep05/v3/ThreeDays.tsx", "engine/ink/ep05/v3/Omen.tsx", "engine/ink/ep05/v3/DontMove.tsx", "engine/ink/ep05/v3/Scoreboard.tsx", "engine/ink/ep05/v3/Gps.tsx", "engine/ink/ep05/v3/ThreeWays.tsx", "engine/ink/ep05/v3/QueenCyrus.tsx", "engine/ink/ep05/v3/BeatThem.tsx", "engine/ink/ep05/v3/FeedShips.tsx", "engine/ink/ep05/v3/OneWitness.tsx", "engine/ink/ep05/v3/MudSnow.tsx", "engine/ink/ep05/v3/Detour.tsx", "engine/ink/ep05/v3/Ignore.tsx", "engine/ink/ep05/v3/Dots.tsx", "engine/ink/ep05/v3/CampShort.tsx", "engine/ink/ep05/v3/DropWarning.tsx", "engine/ink/ep05/v3/Moon.tsx", "engine/ink/ep05/v3/StreamRiver.tsx", "engine/ink/ep05/v3/SmallThings.tsx", "engine/ink/ep05/v3/LeftWheel.tsx", "engine/ink/ep05/v3/SixLeft.tsx", "engine/ink/ep05/v3/FreshWater.tsx", "engine/ink/ep05/v3/NoTotal.tsx", "engine/ink/ep05/v3/WhichDesert.tsx", "engine/ink/ep05/v3/Rewind.tsx", "engine/ink/ep05/v3/Gap.tsx", "engine/ink/ep05/v3/MyRead.tsx", "engine/ink/ep05/v3/Verdict.tsx", "engine/ink/ep05/v3/Shadow.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/helmet_dry.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/elephant.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/greek_ship.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-arrianpicks.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: ArrianPicks (explain, shelf), 7.31 s = 219 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/ArrianPicks.tsx` (new): exports the component ArrianPicks. Nothing else changes.

# Voice, seconds from the card start

but (0.02) that's (0.18) not (0.50) the (0.70) day (0.86) arian (1.08) picks (1.44) the (2.42) helmet (2.54) he (2.96) says (3.04) is (3.68) perhaps (3.78) the (4.06) finest (4.30) thing (4.80) alexander (5.16) ever (5.78) did (6.20)

# Design
Out of a whole life of victories, he picks a helmet of spilled water.
- Flat dark teal wall (#2f5d62). One long wooden shelf (SVG, dark outline) runs from x 620 to the right edge at y 620. On it as museum trophies, each about 300 px high, with a small blank brass plate: a gold crown (SVG), `elephant`, a flat stone city tower (SVG), `greek_ship`, and at the far right, half in the shadow and dusty, `helmet_dry`, 210 px high. Left: `arrian_point`, 780 px high, x 300, foot at y 1040. All there from frame 0.
- "not the day": his pointing direction, shown by a flat yellow spotlight circle, jumps along the shelf: "not" the crown, "the" the elephant, "day" the tower, "picks" the ship, and each one gets a short head shake (the trophy wobbles left and right).
- "the helmet": the spotlight lands on the helmet; dust pops off; it jumps off the shelf and grows to 520 px high in the middle front (x 1180, foot at y 1020), "he says": Arrian nods.
- "the finest thing": a big flat gold medal ribbon (SVG) drops over the helmet with a bounce; the trophies behind lean back. Three thick shine strokes. "ever did": small bow of Arrian (squash). Hold.
No text.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, alex_ignore looking up and away, you_refuse sitting with folded arms, queen, cyrus, nearchus, officer_clap, officer_cry, arrian_write, arrian_point points right), props in ink/stickers (helmet_dry, elephant, greek_ship). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. The sun sticker comes from the ep04 folder and is served from ink/stickers too. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

# Rules

- Whole frame used, 1920x1080, 30 fps. The main thing is at least a third of the frame high. Things may be cut by the edge only where the design says so. No element covers a face or a word.
- Never draw a person or an animal in code: use the PNG cutouts. Props that are not in the list are drawn in SVG as flat fills with a thick dark `INK` outline, no gradients, no glow, no grey boxes.
- The first frame is already full: no empty opening, no blank half of the frame. Something acts at least every 1.5 s, by a clear action, never only a slow zoom; the last pose may hold up to 2 s with small life in it.
- Feet stand on the drawn ground. Heads, hands and words stay inside the frame.
- Each step lands on its spoken word: use the word times below through named constants and `t()`.
- `useCurrentFrame()` is 0 at the start of the card. Do not add audio. Do not add a composition.
- Animation is a pure function of the frame: no state, no timers, no Math.random.
- No text except the words given.

# Done when

- `python tools/tsc_in_worktree.py` passes and only the one new file is added.
- The report lists, for each step of the design: frame number, and x, y, height of every main element, and says that nothing overlaps a face or leaves the frame by accident. If a render is not possible in the sandbox, say so; do not claim one.
- Work only inside the repo. Do not commit.
