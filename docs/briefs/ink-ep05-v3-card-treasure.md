---json
{"id": "ink-ep05-v3-card-treasure", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/helmet_full.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-treasure.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: Treasure (interrupt, loud), 2.88 s = 86 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/Treasure.tsx` (new): exports the component Treasure. Nothing else changes.

# Voice, seconds from the card start

ran (0.08) it (0.44) to (0.58) him (0.76) in (0.86) a (0.98) helmet (1.06) like (1.38) treasure (1.72)

# Design
Game loot-chest moment: the "treasure" is one helmet of water.
- Background: flat deep purple (#4b2e83) with slow turning flat sunburst wedges in a lighter purple, edge to edge.
- Start: a wooden treasure chest, drawn in SVG with flat fills and 9 px dark outline (planks, brass bands, lock), about 900 px wide, closed, centre low, base at y 1000. It shakes harder and harder. From the left and the right edge one `you_thirsty` each (about 700 px high, the right one flipped) leans in, partly cut off by the edge, staring at the chest.
- "in a helmet": the lid flies open (it turns back, the dark inside shows), flat yellow light wedges shoot up out of it, a short white flash. `helmet_full` rises out of the chest to the middle, about 520 px high, with a bounce, always drawn behind the front wall of the chest while it is still inside.
- "treasure": "+1 WATER" slams in at the top, Marker about 170 px, yellow with thick dark outline; both men hop once and become `you_stand`. Hold with the helmet bobbing and the rays turning.
Text: only "+1 WATER".

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run, you_asleep, arrian_write), props in ink/stickers (helmet_full). At run time every listed PNG is served from ink/stickers. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
