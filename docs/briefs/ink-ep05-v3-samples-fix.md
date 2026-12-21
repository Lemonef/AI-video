---json
{"id":"ink-ep05-v3-samples-fix","type":"creative","risk":"high","repo":"D:/AI-video","gates":["python tools/tsc_in_worktree.py"],"protected":["tools/**","docs/**","videos/**","public/**","tests/**","package.json","package-lock.json","tsconfig.json","engine/ink/Root.tsx","engine/ink/ep04/**","engine/ink/compositions/**","engine/ink/ep05/cards.tsx","engine/ink/ep05/crossing.tsx","engine/ink/ep05/desert.tsx","engine/ink/ep05/episode.tsx","engine/ink/ep05/interrupts.tsx","engine/ink/ep05/journey.tsx","engine/ink/ep05/kit.tsx","engine/ink/ep05/minute1.tsx","engine/ink/ep05/minute2.tsx","engine/ink/ep05/minute3.tsx","engine/ink/ep05/minute4.tsx","engine/ink/ep05/minute5.tsx","engine/ink/ep05/minute6.tsx","engine/ink/ep05/minute7.tsx","engine/ink/ep05/minute8.tsx","engine/ink/ep05/minute9.tsx","engine/ink/ep05/voice.json"],"context_files":["engine/ink/ep05/v3/samples.tsx","engine/ink/ep05/v3/people.tsx","engine/ink/compositions/BuildCardProof.tsx","docs/briefs/ink-ep05-v3-samples.md"],"shared_context":[],"plan_check":"docs/briefs/ink-ep05-v3-samples-fix.plan_check.md"}
---
# Goal

Second pass on the three sample cards. The rendered frames were checked: the ideas and timing work, the layout below does not. Keep every word cue, the sequence lengths and the exported names.

# Files

- `engine/ink/ep05/v3/samples.tsx`
- `engine/ink/ep05/v3/people.tsx`

# Steps

All positions are for the 1920x1080 frame.

1. Card ManyFew
   - Draw no horizontal row lines behind the crowd. After the wave exactly one ground line stays, under the five.
   - All five survivors stay fully inside the frame at the end of the camera move, heads and feet included, with at least 80 px to each side. They are about 480 px tall in the final hold and stand at uneven distances.
   - "FEW" is set in Marker, about 210 px, in the same place and style as "MANY" (top left, dark ink, white outline), and slams in on "left". Remove the small handwritten one.
   - The dotted outlines of the fallen must be visible: about 25 lying or standing dotted silhouettes in light grey (#b9b3a8, 5 px dashes) spread behind the five on rising rows. Build them from the cutout itself with a CSS filter or from a simple round head plus tunic path.
2. Card TwoBrains
   - First half: the soldier is about 900 px tall, his head about 330 px wide, cut off by the left and bottom edge. The thought cloud fills x 620-1900, y 20-800.
   - Only 4 rows of graves, each stone about 95 px high, with a thin dark outline and a small cross-line. The seven survivors are about 190 px tall, standing in front of the stones in two loose groups, clearly the first thing the eye finds.
   - "7 SURVIVORS" sits BELOW the cloud, y about 930, x centred on 1260, about 150 px, never over graves or people.
   - The split: the soldier's side takes the left 36% of the frame. Everything on that side moves and scales as one group so the cloud, the graves and the words stay complete inside it: no text is ever cut by the split line. If "7 SURVIVORS" does not fit, set it in two lines ("7" above "SURVIVORS").
   - Alexander is about 900 px tall at the right edge, cut off by the bottom edge. His cloud sits up and left of him and does not touch the split line or the frame edge.
   - The seven on the podium are about 190 px tall. The podium has three steps with 2, 2 and 3 men and a dark outline like the stickers.
   - "IT CAN BE DONE" about 170 px, on one line below his cloud, never over a person.
3. Card WhoCarries
   - The wagon is already entering at frame 0, with its front half visible, so no frame is empty.
   - The stretcher rests ON the load of the wagon: its lower pole touches the sacks and boxes. The sick man lies on the cloth, not above it.
   - The two mules are about 430 px tall and stand under the two ends of the stretcher. The lower pole rests on their packs: no gap. Everything rises 30 px when they lift.
   - Replace the cooking_pot sticker, whose shiny look does not match. Draw a simple flat pot in SVG: a round dark grey-brown belly, a thick rim, two ring handles, 10 px dark outline, no shine, no texture, about 560 px wide, partly cut off by the right edge, standing on the ground line. Four mule legs (hooves up, cropped from the mule_dead sticker) stick up out of the opening, behind the rim, each at a slightly different angle, big enough to read (about 230 px).
   - The soldier beside the pot is about 560 px tall and faces away from the pot and the sick man.
   - While the wagon breaks, `wagon_smashed` lands in the middle under the stretcher and stays visible for at least 12 frames before it slides out.

# Done when

- `python tools/tsc_in_worktree.py` passes and only the two listed files change.
- The report lists, for each point above, the numbers used (x, y, height).
- Work only inside the repo. Do not commit.
