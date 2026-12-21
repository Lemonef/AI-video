---json
{"id": "ink-ep05-v3-card-farwater", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/04-pompeii-ink/assets/ink/stickers/sun.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-farwater.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: FarWater (explain, night then day), 4.78 s = 143 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/FarWater.tsx` (new): exports the component FarWater. Nothing else changes.

# Voice, seconds from the card start

but (0.08) the (0.14) water (0.28) is (0.56) far (0.74) apart (0.96) so (1.96) some (2.12) mornings (2.30) the (2.66) sun (2.84) comes (3.02) up (3.30) and (3.58) you're (4.00) still (4.12) walking (4.46)

# Design
Two drops of water, too far apart for one night.
- Background flat navy (#1f2d50) with about 30 small flat stars and a big flat pale moon (SVG, about 190 px) high at the left. Ground: one flat dark sand band with a dark outline, slightly curved, top edge at about y 820. Everybody stands on that edge.
- "the water": two huge flat blue drops (SVG, dark outline, small white highlight shape, about 430 px high) stand side by side in the middle, touching.
- "far apart": they are ripped apart: one shoots to the left edge, one to the right edge (each about 300 px high at the end, fully in frame), and a thick white dotted line stretches between them along the ground, with a small shake when they stop. `you_walk`, about 430 px high, starts walking from the left drop, with a step bounce.
- "some mornings": he is at about a third of the line, the moon slides down behind the ground at the left.
- "the sun comes up": the sky snaps from navy to hot orange (#f59a3c), stars gone, the ground turns bright sand, and `sun` (about 420 px) jumps up over the ground at the right of the middle with a hard bounce, behind the line.
- "you're still walking": he is only halfway. He gets slower, becomes `you_thirsty` for the last step, about 430 px high, and the right drop slides a little further away from him. Hold with sweat and a slow step.
No text.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run, you_asleep, arrian_write), props in ink/stickers (sun). At run time every listed PNG is served from ink/stickers. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
