---json
{"id":"ink-ep05-v3-samples","type":"creative","risk":"high","repo":"D:/AI-video","gates":["python tools/tsc_in_worktree.py"],"protected":["tools/**","docs/**","videos/**","public/**","tests/**","package.json","package-lock.json","tsconfig.json","engine/ink/ep04/**","engine/ink/compositions/**","engine/ink/ep05/minute*.tsx","engine/ink/ep05/kit.tsx","engine/ink/ep05/episode.tsx","engine/ink/ep05/cards.tsx","engine/ink/ep05/interrupts.tsx","engine/ink/ep05/crossing.tsx","engine/ink/ep05/journey.tsx","engine/ink/ep05/desert.tsx","engine/ink/ep05/voice.json"],"context_files":["engine/ink/compositions/BuildCardProof.tsx","engine/ink/compositions/ExplainCardProof.tsx","engine/ink/ep04/kit.tsx","engine/ink/ep04/minute5.tsx","videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png","videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_alexander.png","videos/pastly-life/04-pompeii-ink/assets/ink/cards/ep04-copy-mistake.png"],"shared_context":[],"plan_check":"docs/briefs/ink-ep05-v3-samples.plan_check.md"}
---
# Goal

Three sample cards for the Pastly ep05 video (1920x1080, 30 fps). The owner rejected the old cards as "ultra degraded": code-drawn shapes, small things floating in the middle, no characters. These three must reach the level of the ep04 cards in the context files. The owner judges them before any other card is made.

# Files

- `engine/ink/ep05/v3/people.tsx` (new): a Person component, a copy of ep04 kit's Person that reads from the ink/cast_card public folder, plus any small shared piece the cards need.
- `engine/ink/ep05/v3/samples.tsx` (new): the three cards ManyFew, TwoBrains, WhoCarries, and Ep05Samples, which plays them one after another, each with its voice file.
- `engine/ink/Root.tsx`: register the composition Ep05Samples.

# Art that exists (transparent PNG, use it; never draw a person or an animal in code)

`ink/cast_card/`, about 390 px tall, so show them up to about 620 px high:
- soldier: `you_stand`, `you_thirsty`, `you_shrug`, `you_walk` (faces right), `you_asleep` (lying, 2x wider than high), `you_refuse` (sitting), `you_run` (right), `you_side_eye`
- Alexander: `alex_stand`, `alex_sulk`, `alex_point` (right), `alex_walk` (right), `alex_ignore`, `alex_proud`

`ink/stickers/`, about 400 px: `mule` (faces right), `mule_dead` (on its back), `wagon`, `wagon_smashed`, `litter` (stretcher, side view), `cooking_pot`, `tent_shut`, `shield`, `sun`.

All of these are copied into `.build/ep05/public` by `tools/ink/ep05_build.py` (`cooking_pot` and `sun` come from ep04) and served with `--public-dir=.build/ep05/public`. That folder is not in git, so a worktree may not have it. The source files are in `videos/pastly-life/05-alexander-ink/assets/ink/cast_card/` and `.../stickers/`.

Text uses `Marker` and `Hand` from BuildCardProof. Helpers `At`, `Pic`, `pop`, `soft`, `slam`, `ramp`, `shake`, `Svg`, `Draw` are there too.

# Rules for all three

- Use the whole frame. Things may be cut off by the edge. The main thing is at least a third of the frame high.
- Flat fills, thick dark outline, no gradients, no glow, no grey boxes, no boxed labels.
- Each piece lands on its spoken word (times below are seconds from the start of that beat's wav, 30 fps).
- Something moves at least every 1.5 s, by a clear action, not only a slow zoom.
- Feet of every person stand on the same drawn ground line or row line; nobody floats unless the text says so.
- No text except the words given.

# Card 1: ManyFew (explain, white)

Voice: `vo/b26.wav` from 3.10 s to 6.30 s: "look (3.10) how many (3.20) of us set out (3.90), and how few (4.58) are left (5.32)".

- From the first frame a marching crowd fills the picture from edge to edge: 5 rows of `you_walk`, the back row small and high, the front row large and cut off by the bottom edge, each row shifted half a place so heads sit between heads. At least 45 soldiers. They walk right with a small step bounce, not all in the same phase.
- "MANY" slams in huge at the top left on "many", readable over the crowd (white outline behind the letters).
- On "how few" a wave runs from left to right in 6 overlapping column groups: the first group starts to fall at 4.57 s, the last at 5.10 s, every fall is finished by 5.33 s. Soldiers tip over sideways and are gone; each leaves only its thin dotted outline on the ground line. "MANY" drops out with them.
- On "left" exactly five soldiers remain, far apart; the camera moves in on them. They stop walking and become `you_thirsty`. "FEW" is written small beside them. Hold.

# Card 2: TwoBrains (interrupt, loud)

Voice: `vo/b41.wav`: "you hear (1.18) that and think (1.84): seven (2.12) survivors (2.48). He hears (3.54) that and thinks (4.20): so it can be done (4.84-5.28)".

- Start: whole frame cold grey-blue. A very large `you_thirsty` at the left, cut off by the left and bottom edge. Above him a big hand-drawn thought cloud that fills the right two thirds.
- "that and think": a field of gravestones (at least 40, five rows, drawn in code as simple round-topped stones) fills the whole cloud. "seven": seven very small `you_thirsty` figures pop up between the stones, one every 2 frames, each in the only spot of colour. "survivors": "7 SURVIVORS" lands large under them in dark ink, the big soldier shrinks back with a shake.
- "He hears": a hard diagonal split slams across the frame. The right side is bright yellow. `alex_proud`, very large, cut off by the right and bottom edge, pushes the soldier's half to the left third of the frame. His own thought cloud opens.
- "thinks": his cloud shows only the seven, no graves: seven `you_stand` cutouts, unchanged, hop onto a three-step winner's podium one after another and bounce in celebration.
- "it can be done": "IT CAN BE DONE" slams in, red, large, tilted; the soldier's side goes darker and he looks at the viewer (`you_side_eye`).

# Card 3: WhoCarries (explain, sand colour background, one ground line at 80% of the height)

Voice: `vo/b47.wav`: "but the wagons (0.74) carried (1.12) the sick (1.66). The mules (2.74) could have (3.26), except you ate (4.58) the mules (5.48)".

- "wagons": `wagon`, about half the frame wide, rolls in from the left with the empty `litter` on top and stops in the middle at 1.5 s. "the sick" (1.66): `you_asleep` drops onto the litter, and the wagon sags a little.
- 2.10 s: only the wagon breaks. It falls to the ground as `wagon_smashed` and slides out of the frame. Patient and litter stay together, hanging in the air with nobody under the poles.
- "The mules": two `mule` stickers walk in, one under each end of the litter, and lift him. For a second it works; they take one step.
- "except you ate": a big hand-drawn spoon-shaped arc or a simple wipe takes the mules away one after the other (4.58 and 5.10); each leaves only a dotted mule outline. The litter falls to the ground with a thud and a dust line.
- "the mules": at the right edge `cooking_pot`, very large and cut off by the edge, slides in with four mule legs sticking out of it (crop the legs from `mule_dead` with a clip path), and `you_side_eye` stands beside it, looking away from the sick man. Hold.

# Done when

- `python tools/tsc_in_worktree.py` passes and only the three listed files change.
- `Ep05Samples` contains the three cards in this order. Sequence lengths follow the voice, plus 0.6 s hold each.
- The report says, card by card, what is on screen at each word. If a render is not possible in the sandbox, say so; do not claim one.
- Work only inside the repo. Do not commit.
