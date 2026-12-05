---json
{"id": "ink-ep03-v3-polish", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/ep03_full_shots_check.py", "python -I tests/ink/card_lint_test.py", "python -I tests/ink/words_marker_check.py", "python tools/tsc_in_worktree.py"], "protected": ["videos/**", "docs/**", "tests/**", "tools/ink/card_lint.py", "tools/ink/ep02_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tools/ink/cardtest_shots.py", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep02min1/**", "engine/ink/parts/shots_cardtest/**", "engine/ink/compositions/**", "engine/ink/parts/layouts/*Layout.ts", "engine/ink/parts/layouts/*.tsx", "engine/shared/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["docs/briefs/ink-ep03-v3-cards.plan.md", "tools/ink/card_lint.py", "tests/ink/ep03_full_shots_check.py", "engine/ink/parts/elements.tsx", "engine/ink/parts/layouts/tokens.ts"]}
---
# Goal
Final polish of the ep03 v3 explain cards so the WHOLE-episode gate passes: every card white like the new Ink-style drawings, no element off the card or through another, and the fixes the owner's reviewer found on the stills.

# Files
- `engine/ink/parts/schema.ts` and `engine/ink/parts/layouts/tokens.ts`: add tone white to the Tone type and CARD_TONES (pure white, the same white as the v3 plates).
- `tools/ink/ep03_full_shots.py` and the regenerated `engine/ink/parts/shots_ep03full/full.json`.
- Nothing else.

# Fixes (shot index = position in full.json shots)
1. Every plain explain card (bg card) gets tone white, minute 1 included. Whole-card plates stay as they are.
2. Shot 26 chain: the flow sits fully inside the 5% safe area, centred, boxes as wide as fit.
3. Shot 33: remove the six_masks sprite (only HERO struck + TERRIFIED).
4. Shot 36 "????": white like the rest (no plum).
5. Shots 75 and 138: no arrow shorter than 1.5 x LABEL and none pointing backwards. 75: one arrow under the shrinking lumps, left to right, under the sprites and above "BIT BY BIT" without touching either. 138: arrows from each label down to its part, or drop them.
6. Shots 81, 83, 93: remove the stray arrows under the words.
7. Shot 94: the arrow must not run through the masks (move the masks below the line or shorten the arrow to end at them).
8. Shot 87: the "?" becomes a big marker-font "?" between the two pictures (replacing the "="), the tiny "?" goes.
9. Shot 88: strike RIGHT (not POSTCODE): words RIGHT POSTCODE with the red cross over RIGHT only, WRONG above it.
10. Shots 109, 131 and 164 timelines: both end labels fully inside the safe area (move x1/x2 inward or shorten labels, keep the meaning: 131 = 1985 NOT GUILTY / 1986 14 YEARS).
11. Sticker cap (gate: a subject-size sticker on at most 2 threads/lone cards; corner accents under 15% of stage height are free): fix swag_sack, bank_building, gold_bar overuse by turning the extra uses into small corner accents or swapping to another fitting sticker from ink/stickers.
12. Anything else the whole-episode gate reports.

# Rules
- Change only what the list or the gate needs; every other shot stays byte-identical. Keep each card's fmt/thread (the gate compares them to the plan).
- No magic numbers: sizes/positions from STAGE_W, STAGE_H, LABEL, EDGE or named constants.

# Done when
All four gates pass (read tests/ink/ep03_full_shots_check.py and tools/ink/card_lint.py first). Report each changed shot.
