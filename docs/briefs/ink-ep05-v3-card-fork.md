---json
{"id": "ink-ep05-v3-card-fork", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx", "engine/ink/ep05/v3/SameSame.tsx", "engine/ink/ep05/v3/Seesaw.tsx", "engine/ink/ep05/v3/EightYears.tsx", "engine/ink/ep05/v3/Elephants.tsx", "engine/ink/ep05/v3/Crickets.tsx", "engine/ink/ep05/v3/ClapCry.tsx", "engine/ink/ep05/v3/GuiltTrip.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/signpost.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-fork.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: Fork (explain, white), 6.54 s = 196 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/Fork.tsx` (new): exports the component Fork. Nothing else changes.

# Voice, seconds from the card start

he's (0.08) going (0.40) on (0.62) anyway (0.84) he (1.66) won't (1.72) force (1.92) anyone (2.26) to (2.52) come (2.72) the (3.40) rest (3.52) can (3.76) go (3.92) home (4.10) and (4.42) tell (4.88) their (5.06) families (5.20) they (5.66) left (5.84) their (6.16) king (6.36)

# Design
He goes on; everybody else goes home.
- White background, ground line at y 960. In the middle `signpost`, about 620 px high (x 960). Write "HOME" on the upper board (it points left) and "MORE WAR" on the lower board (it points right), Marker, sized to fit inside the boards. Frame 0: `alex_point`, 600 px high, right of the post (x 1290); left of the post a crowd of nine `you_stand`, 380 to 450 px high in two rows, between x 120 and x 760, looking at him.
- "going on anyway": he becomes `alex_walk` and marches to the right with a strong step, to x about 1650.
- "won't force anyone": the crowd stays where it is. One man looks at his neighbour (`you_side_eye`), two shrug (`you_shrug`).
- "the rest can go home": they turn (`you_walk`, flipped) and walk off to the left, one after another, faster and faster, out of the frame.
- "they left their king": the left two thirds are empty except the signpost and two dropped shields drawn as flat round SVG shapes. He stops, small and alone at the right edge, as `alex_sulk`, 420 px high, x 1640. Hold.
Text: "HOME" and "MORE WAR".

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, officer_clap, officer_cry, arrian_write), props in ink/stickers (signpost). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
