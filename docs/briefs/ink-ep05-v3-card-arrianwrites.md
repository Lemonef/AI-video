---json
{"id": "ink-ep05-v3-card-arrianwrites", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-arrianwrites.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: ArrianWrites (explain, white), 5.33 s = 160 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/ArrianWrites.tsx` (new): exports the component ArrianWrites. Nothing else changes.

# Voice, seconds from the card start

Arrian (0.08) says (0.32) the (0.66) whole (0.78) army (1.12) picked (1.46) up (1.72) as (2.04) if (2.44) every (2.56) man (2.92) had (3.24) just (3.40) had (3.68) a (3.96) drink (4.04)

# Design
The sentence Arrian writes becomes the men it describes.
- White background. Left: `arrian_write` about 700 px high, fully in frame, x centre about 330, foot at y 960. "ARRIAN" in Marker about 120 px above him lands on his name, with "~450 years later" in Hand about 56 px right under it.
- Six soldiers stand there from frame 0: `you_thirsty`, 370 px high, slumped and swaying, x 710, 926, 1142, 1358, 1574, 1790, feet at y 960. On "says" a thick ink line runs out from his pen along the ground at y 960 to the right edge, under their feet; each hops a little as it passes.
- "picked up": a wave goes from left to right, one man every 4 frames: each does a quick squash and stretch and becomes `you_stand`, 480 px high. Small "up" ticks (three short ink lines) flash over each head.
- "every man had just had a drink": over each head a big flat blue water drop with dark outline pops in, left to right. On "drink" all six drops turn into thin dotted outlines at the same moment: the drink was never there. The men stay upright. Hold, all six give a tiny hop.
Text: only "ARRIAN" and "~450 years later".

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run, you_asleep, arrian_write), props in ink/stickers (none needed). At run time every listed PNG is served from ink/stickers. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
