---json
{"id": "ink-ep05-v3-card-moon", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx", "engine/ink/ep05/v3/SameSame.tsx", "engine/ink/ep05/v3/Seesaw.tsx", "engine/ink/ep05/v3/EightYears.tsx", "engine/ink/ep05/v3/Elephants.tsx", "engine/ink/ep05/v3/Crickets.tsx", "engine/ink/ep05/v3/ClapCry.tsx", "engine/ink/ep05/v3/Fork.tsx", "engine/ink/ep05/v3/GuiltTrip.tsx", "engine/ink/ep05/v3/PersiaTent.tsx", "engine/ink/ep05/v3/Staring.tsx", "engine/ink/ep05/v3/ThreeDays.tsx", "engine/ink/ep05/v3/Omen.tsx", "engine/ink/ep05/v3/DontMove.tsx", "engine/ink/ep05/v3/Scoreboard.tsx", "engine/ink/ep05/v3/Gps.tsx", "engine/ink/ep05/v3/ThreeWays.tsx", "engine/ink/ep05/v3/QueenCyrus.tsx", "engine/ink/ep05/v3/BeatThem.tsx", "engine/ink/ep05/v3/FeedShips.tsx", "engine/ink/ep05/v3/OneWitness.tsx", "engine/ink/ep05/v3/MudSnow.tsx", "engine/ink/ep05/v3/Detour.tsx", "engine/ink/ep05/v3/Ignore.tsx", "engine/ink/ep05/v3/Dots.tsx", "engine/ink/ep05/v3/CampShort.tsx", "engine/ink/ep05/v3/DropWarning.tsx", "engine/ink/ep05/v3/StreamRiver.tsx", "engine/ink/ep05/v3/SmallThings.tsx", "engine/ink/ep05/v3/LeftWheel.tsx", "engine/ink/ep05/v3/SixLeft.tsx", "engine/ink/ep05/v3/FreshWater.tsx", "engine/ink/ep05/v3/NoTotal.tsx", "engine/ink/ep05/v3/ArrianPicks.tsx", "engine/ink/ep05/v3/WhichDesert.tsx", "engine/ink/ep05/v3/Rewind.tsx", "engine/ink/ep05/v3/Gap.tsx", "engine/ink/ep05/v3/MyRead.tsx", "engine/ink/ep05/v3/Verdict.tsx", "engine/ink/ep05/v3/Shadow.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-moon.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: Moon (explain, night), 2.37 s = 71 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/Moon.tsx` (new): exports the component Moon. Nothing else changes.

# Voice, seconds from the card start

middle (0.92) of (1.12) the (1.32) night (1.48)

# Design
A quiet night. Too quiet.
- Flat deep navy background with about 25 small flat stars. A huge flat pale moon (SVG circle with three flat craters, dark outline), 620 px, centre x 1350, y 380. A dark flat hill line at the bottom, top at y 800. Frame 0: `you_asleep`, 300 px high (lying, 645 px wide), x 830, foot at y 850, beside one small flat tent (SVG, 380 px wide, x 250, foot at y 850); his body breathes (slow squash). A thin flat stream (blue band with dark outline, 46 px high) runs along y 920 across the whole frame.
- "middle": a snore bubble (SVG circle outline) grows at his mouth and shrinks again. "night": it pops.
- After "night": the water band gets thicker by 24 px, very quietly, and one small pebble starts to shake. Hold.
No text.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, alex_ignore looking up and away, you_refuse sitting with folded arms, queen, cyrus, nearchus, officer_clap, officer_cry, arrian_write, arrian_point points right), props in ink/stickers (none needed). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. The sun sticker comes from the ep04 folder and is served from ink/stickers too. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
