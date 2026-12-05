---json
{"id": "ink-cardtest", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/cardtest_check.py", "python tools/tsc_in_worktree.py", "python -I tests/ink/ep03_full_shots_check.py"], "protected": ["videos/**", "tools/ink/ep02_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tools/ink/ep03_full_shots.py", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep02min1/**", "engine/ink/parts/shots_ep03full/**", "engine/ink/parts/icons.tsx", "engine/ink/parts/schema.ts", "engine/ink/parts/elements.tsx", "docs/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["tools/ink/ep03_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "engine/ink/parts/schema.ts", "engine/ink/compositions/InkParts.tsx", "engine/ink/Root.tsx", "engine/ink/parts/layouts/tokens.ts"]}
---
# Goal
A 7-card TEST composition (no audio) that tries the new explain-card playbook techniques on ep03 lines, so the owner can compare them with Ink-Explainer cards. Not part of the episode.

# Files
- `tools/ink/cardtest_shots.py` (new): builds the 7 shots with the ep03 helpers/tokens (import tools/ink/ep03_full_shots.py and make_ep02_min1_shots.py as modules, do not edit them) and writes `engine/ink/parts/shots_cardtest/test.json` (a Part: part 'cardtest', f0 0, f1 = 7 * CARD_FRAMES, shots). CARD_FRAMES = 3 s at 30 fps.
- `engine/ink/compositions/InkParts.tsx` + `engine/ink/Root.tsx`: register composition InkCardTest (1920x1080, 30 fps, duration from the part, no audio), same pattern as InkEp03Full.
- Nothing else.

# The 7 cards (assets under the ep03 public dir; sizes from STAGE_W/STAGE_H/LABEL, no bare numbers)
| # | technique | spec |
|---|---|---|
| T1 | huge number + tiny icon | bg card tone cream. words "6:40 AM" centred, size LABEL*4 (shrink only if it would leave the 5% safe area). Sprite ink/stickers/removal_van.png small (h = 0.14*STAGE_H) centred under the number. |
| T2 | question word + corner icons | bg card (plain white, no tone). words "3 TONS?" centred, size LABEL*1.6. Tiny sprites in opposite corners inside the safe area: ink/stickers/gold_bar.png top-right, ink/stickers/removal_van.png bottom-left (h = 0.13*STAGE_H each). |
| T3 | running thread 1 | bg card tone mustard. ink/stickers/gold_bar.png big, centred (h = 0.42*STAGE_H). words "1 BAR" under it, size LABEL. |
| T4 | running thread 2 (same bar, twist) | bg card tone mustard. the SAME gold_bar sprite, SAME size, now centred at STAGE_W*0.3; a big words "=" at the middle (size LABEL*2); ink/stickers/bean_can.png at STAGE_W*0.7 with the same feet line and a matching height; labels "1 BAR" / "1 CAN OF BEANS" under each (size LABEL). The bean can pops in a few frames after the cut. |
| T5 | running thread 3 (pattern fill) | bg card tone mustard. a `grid` element of icon 'goldbar' filling most of the stage (about 10 cols x 4 rows), its odd item = 'goldbar' too; a red `circle` around one bar; words "THOUSANDS" on top, size LABEL*1.6. Items build in with a small step. |
| T6 | whole-card drawing | bg plate `ink/cards/card-bluescreen.png`, zoom [1.0, 1.05]. No text. |
| T7 | whole-card drawing | bg plate `ink/cards/card-familytree.png`, zoom [1.0, 1.05]. No text. |

All words: no box (use the `words` element), dark ink on light tones. Everything inside the 5% title-safe area and no text over a sprite (reuse the ep03 fit helpers if they apply).

# Rules
- Do not change any episode output: the ep03 gate must stay green and ep02/ep03 full.json byte-identical.
- No magic numbers: every size/position derives from STAGE_W, STAGE_H, LABEL or a named constant.

# Done when
All gates pass (tests/ink/cardtest_check.py is the acceptance test; read it first). Report the file list and how to render one still per card (frame numbers).
