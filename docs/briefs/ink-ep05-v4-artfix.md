---json
{"id":"ink-ep05-v4-artfix","type":"normal","risk":"low","repo":"D:/AI-video","gates":["python tools/tsc_in_worktree.py","python tools/ink/ep05_timing_check.py","python tools/ink/ep05_camera_check.py"],"protected":["tools/**","docs/**","videos/**","public/**","tests/**","package.json","package-lock.json","tsconfig.json","engine/ink/ep05/minute*.tsx","engine/ink/ep05/kit.tsx","engine/ink/ep05/episode.tsx","engine/ink/ep05/cards.tsx","engine/ink/ep05/crossing.tsx","engine/ink/ep05/journey.tsx","engine/ink/ep05/desert.tsx","engine/ink/compositions/**","engine/ink/Root.tsx"],"context_files":["engine/ink/ep05/interrupts.tsx","engine/ink/compositions/BuildCardProof.tsx","engine/ink/ep05/cards.tsx"],"shared_context":[]}
---
# Goal

Fix the drawing of 4 cards in the Pastly ep05 v4 pass. Every card's timing, text cues and layout position stay exactly as they are. Only the drawn shapes and one font size change. The cards are explain/interrupt cards in a flat ink style: thick dark outlines, flat fills, plain stickmen.

# Files

- `engine/ink/ep05/interrupts.tsx`

# Steps

1. **Heat card (#2, the mule silhouette under "HEAT" with air quotes):** the lying animal reads as a dog or jackal. Redraw it so it clearly reads as a MULE:
   - long upright donkey ears;
   - a heavy, blunt head with a big muzzle;
   - a short upright mane;
   - a thin tail with a tuft;
   - a stocky body.

   Keep the same position, size and pose (lying down), and the same black silhouette fill.
2. **Sandals card (#7, "INDIA" with a pile):** the stack reads as planks or boats. Redraw each item as an unmistakable worn ancient sandal, seen from above or at a slight angle:
   - a foot-shaped sole (wide at the ball, narrow at the heel, rounded toe);
   - two or three crossing leather straps;
   - one or two with a broken strap hanging loose.

   Stack them in a messy pile, each slightly rotated. Keep the same drop timing per sandal and the "INDIA" word.
3. **Unchecked card (#11, "NOBODY CAN CHECK IT" on black):** the text is far too small for a phone. Make it about 4x bigger, roughly 110-130 px cap height on the 1920x1080 frame, centred. Keep the word-by-word typing on the same cue frames and the plain white monospace look.
4. **Halter card (#19, empty halter + small red-cloaked stickman head):** the halter is an abstract triangle. Redraw it as a recognisable leather mule halter hanging from a peg:
   - a noseband loop;
   - a crown strap over the top;
   - a cheek strap on each side joining at metal rings;
   - a short lead rope hanging down.

   Keep the same colours, the mule outline fade-in on "mules", and the stickman head placement.

# Done when

- Only `engine/ink/ep05/interrupts.tsx` changes.
- The gates pass:
  - `python tools/tsc_in_worktree.py`;
  - `python tools/ink/ep05_timing_check.py`, which prints PASS for all 20 cards;
  - `python tools/ink/ep05_camera_check.py`.
- No cue constant, frame number or exported component name changes.
- Work only inside the repo. Do not commit, and do not touch any file outside the one listed.
