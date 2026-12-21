---json
{"id": "ink-ep05-v3-card-emptyfull", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/HeatChart.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/helmet_empty.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-emptyfull.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: EmptyFull (interrupt, loud), 5.26 s = 158 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/EmptyFull.tsx` (new): exports the component EmptyFull. Nothing else changes.

# Voice, seconds from the card start

so (0.68) what's (0.80) happened (1.08) to (1.32) you (1.50) that (1.76) an (2.44) empty (2.58) helmet (2.88) feels (3.24) like (3.62) a (3.84) drink (3.96)

# Design
The soldier's battery is charged by an empty helmet.
- Background: flat dark red-grey (#5b3a3a). `you_thirsty`, about 860 px high, left of centre (x about 520), feet cut off by the bottom edge. To the right of his head a huge phone battery sign (SVG: white fill, 14 px dark outline, small cap), about 620 x 300 px, centre about x 1250 y 300, almost empty: one thin red sliver that blinks. "3%" in Marker about 150 px, red, under the battery. This is all there from frame 0; the soldier sways.
- "an empty helmet": `helmet_empty`, about 460 px high, slams in low right (x about 1480, y centre about 790) and rocks. It is bone dry: the drawing has a blue drop at its opening, clip that away (clipPath) so no water is seen at all.
- "feels like": a thick black cable draws itself from the helmet to the battery and plugs in with a small jolt.
- "a drink": the battery races from the red sliver to full green in 10 frames, "3%" counts up to "100%" in green, the background snaps to bright green (#7ed957), the soldier squashes, stretches and becomes `you_stand` (about 900 px high) with one hop. Hold: battery pulses, helmet still visibly empty.
Text: only the percent number.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run, you_asleep, arrian_write), props in ink/stickers (helmet_empty). At run time every listed PNG is served from ink/stickers. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
