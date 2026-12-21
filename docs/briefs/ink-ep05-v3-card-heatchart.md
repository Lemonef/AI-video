---json
{"id": "ink-ep05-v3-card-heatchart", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json", "engine/ink/ep05/cards.tsx", "engine/ink/ep05/crossing.tsx", "engine/ink/ep05/desert.tsx", "engine/ink/ep05/episode.tsx", "engine/ink/ep05/interrupts.tsx", "engine/ink/ep05/journey.tsx", "engine/ink/ep05/kit.tsx", "engine/ink/ep05/minute1.tsx", "engine/ink/ep05/minute2.tsx", "engine/ink/ep05/minute3.tsx", "engine/ink/ep05/minute4.tsx", "engine/ink/ep05/minute5.tsx", "engine/ink/ep05/minute6.tsx", "engine/ink/ep05/minute7.tsx", "engine/ink/ep05/minute8.tsx", "engine/ink/ep05/minute9.tsx", "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/ep05/v3/Treasure.tsx", "engine/ink/ep05/v3/ArrianWrites.tsx", "engine/ink/ep05/v3/EmptyFull.tsx", "engine/ink/ep05/v3/SideEye.tsx", "engine/ink/ep05/v3/FarWater.tsx"], "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png", "videos/pastly-life/05-alexander-ink/assets/ink/stickers/mule_dead.png"], "shared_context": [], "plan_check": "docs/briefs/ink-ep05-v3-card-heatchart.plan_check.md"}
---
# Goal

One card for the Pastly ep05 video: HeatChart (explain, white), 5.32 s = 160 frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/HeatChart.tsx` (new): exports the component HeatChart. Nothing else changes.

# Voice, seconds from the card start

and (0.08) every (0.16) time (0.46) one (0.70) does (0.92) there's (1.80) meat (1.90) for (2.10) dinner (2.22) nobody (3.44) asks (3.72)

# Design
Every dead mule becomes a dinner, and every one gets the same official cause.
- White background, one ground line at y 930. Middle: `you_stand`, about 560 px high, x 960. The first mule (left) and the first bowl (right) are already falling into the picture at frame 0.
- Left side fills with a pile of `mule_dead`, each 400 px wide (240 px high): three on the ground at x 210, 390, 570, then two on them at x 300, 480, then one on top at x 390; the pile stays between x 10 and 770. Right side fills with a pile of dinner bowls between x 1180 and 1860: flat red-brown clay bowls drawn in SVG with a 8 px dark outline, a heap of brown meat and two steam lines, each about 250 px wide, stacked 3, 2, 1 like the mules.
- "every time one does": the first mule lands with a thud on "does"; the same moment the first bowl lands on the right. The pairs then follow faster and faster until "dinner": six mules, six bowls, always the same number on both sides. The soldier's head-turn: he hops a little with every thud.
- Every mule gets a paper tag with "HEAT" as it lands: white tag, dark outline, slightly turned, red Marker about 56 px, hung on a leg, readable, not covering another tag.
- "nobody": both piles freeze. "asks": the soldier becomes `you_side_eye` and one extra bowl slides from the right to his feet. Hold; only the steam moves.
Text: only "HEAT" on the tags.

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run, you_asleep, arrian_write), props in ink/stickers (mule_dead). At run time every listed PNG is served from ink/stickers. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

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
