---json
{"id": "ink-ep05-v3-card-threeways", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx", "engine/ink/ep05/v3/SameSame.tsx", "engine/ink/ep05/v3/Seesaw.tsx", "engine/ink/ep05/v3/EightYears.tsx", "engine/ink/ep05/v3/Elephants.tsx", "engine/ink/ep05/v3/Crickets.tsx", "engine/ink/ep05/v3/ClapCry.tsx", "engine/ink/ep05/v3/Fork.tsx", "engine/ink/ep05/v3/GuiltTrip.tsx", "engine/ink/ep05/v3/PersiaTent.tsx", "engine/ink/ep05/v3/Staring.tsx", "engine/ink/ep05/v3/ThreeDays.tsx", "engine/ink/ep05/v3/Omen.tsx", "engine/ink/ep05/v3/DontMove.tsx", "engine/ink/ep05/v3/Scoreboard.tsx", "engine/ink/ep05/v3/Gps.tsx", "engine/ink/ep05/v3/QueenCyrus.tsx", "engine/ink/ep05/v3/BeatThem.tsx", "engine/ink/ep05/v3/FeedShips.tsx", "engine/ink/ep05/v3/OneWitness.tsx", "engine/ink/ep05/v3/MudSnow.tsx", "engine/ink/ep05/v3/Detour.tsx", "engine/ink/ep05/v3/Ignore.tsx", "engine/ink/ep05/v3/Dots.tsx", "engine/ink/ep05/v3/CampShort.tsx", "engine/ink/ep05/v3/DropWarning.tsx", "engine/ink/ep05/v3/Moon.tsx", "engine/ink/ep05/v3/StreamRiver.tsx", "engine/ink/ep05/v3/SmallThings.tsx", "engine/ink/ep05/v3/LeftWheel.tsx", "engine/ink/ep05/v3/SixLeft.tsx", "engine/ink/ep05/v3/FreshWater.tsx", "engine/ink/ep05/v3/NoTotal.tsx", "engine/ink/ep05/v3/ArrianPicks.tsx", "engine/ink/ep05/v3/WhichDesert.tsx", "engine/ink/ep05/v3/Rewind.tsx", "engine/ink/ep05/v3/Gap.tsx", "engine/ink/ep05/v3/MyRead.tsx", "engine/ink/ep05/v3/Verdict.tsx", "engine/ink/ep05/v3/Shadow.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/elephant.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/greek_ship.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/waterskin.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-threeways.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: ThreeWays (explain, map), 12.02 s = 361 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/ThreeWays.tsx` (new): exports the component ThreeWays. Nothing else changes.

# Voice, seconds from the card start

on (0.02) the (0.18) way (0.30) part (0.88) of (0.96) the (1.08) army (1.22) gets (1.42) sent (1.64) home (1.84) by (2.14) an (2.32) inland (2.48) road (2.80) with (3.10) the (3.34) elephants (3.48) later (4.38) more (4.78) go (4.94) by (5.06) ship (5.26) the (5.94) rest (6.06) follow (6.30) alexander (6.64) along (7.20) the (7.46) coast (7.64) through (7.92) a (8.36) desert (8.48) called (8.80) gedrosia (9.18) that's (10.10) you (10.40)

# Design
One army, three ways home, and you get the worst one.
- A flat simple map fills the frame: upper part sandy land (#ead7a0), lower part flat blue sea (#6bb4d6), one wavy dark coast line from the left edge (y 820) to the right edge (y 760). At the right a flat blue river comes down to the sea; the army stands there at frame 0: a crowd of eight small-looking `you_stand`, 300 px high, around x 1560, foot between y 560 and y 720, one of them clearly in front.
- "part of the army": `elephant` (faces left), 300 px high, pops up beside them. "inland road": a thick green dashed line draws itself in a high arc across the top of the land to the left edge (foot line at y about 340, so nothing leaves the top) and the elephant with two soldiers walks along it, out at the left by "elephants".
- "by ship": `greek_ship`, 300 px high (flip it if its bow points right), slides out on the sea and sails left along a white dashed line at y about 960; two soldiers' heads look over its side.
- "the rest follow Alexander": `alex_walk`, flipped to walk left, 340 px high, starts along the coast with three soldiers behind him (`you_walk`, flipped); a thick red dashed line draws itself in front of them along the coast to the left edge.
- "through a desert": the land along the red line turns bright empty yellow with "GEDROSIA" in Marker about 130 px, letters wide apart, above the walkers, not under them.
- "that's you": the last soldier in the red line stops and turns to `you_shrug`, a big red map pin with "YOU" drops over his head; it bounces again at 11.4 s. Hold.
Text: "GEDROSIA" and "YOU".

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, alex_ignore looking up and away, you_refuse sitting with folded arms, queen, cyrus, nearchus, officer_clap, officer_cry, arrian_write, arrian_point points right), props in ink/stickers (elephant, greek_ship, waterskin). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. The sun sticker comes from the ep04 folder and is served from ink/stickers too. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
