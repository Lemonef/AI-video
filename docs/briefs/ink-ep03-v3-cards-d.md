---json
{"id": "ink-ep03-v3-cards-d", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/ep03_full_shots_check.py --rows 147-176", "python -I tests/ink/card_lint_test.py", "python tools/tsc_in_worktree.py"], "protected": ["videos/**", "docs/**", "tests/**", "engine/ink/parts/*.ts", "engine/ink/parts/*.tsx", "engine/ink/parts/layouts/**", "engine/ink/compositions/**", "engine/ink/Root.tsx", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep02min1/**", "engine/ink/parts/shots_cardtest/**", "engine/shared/**", "tools/ink/card_lint.py", "tools/ink/ep02_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tools/ink/cardtest_shots.py", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["docs/briefs/ink-ep03-v3-cards.plan.md", "tools/ink/card_lint.py", "tools/ink/cardtest_shots.py", "engine/ink/parts/schema.ts", "tests/ink/ep03_full_shots_check.py"]}
---
# Goal
ep03 v3 explain cards, section D (shots 147-176): rebuild each listed card to its PLAN row. The owner: "not the repeated pattern ... more match to what it currently saying like Ink ... Ink got a lot of format". Each card's format comes from what its voice line does.

# Files
- `tools/ink/ep03_full_shots.py` (P overrides + small format helpers) and the regenerated `engine/ink/parts/shots_ep03full/full.json`.
- Nothing else.

# Shared rules (every section)
- Edit ONLY tools/ink/ep03_full_shots.py, then run it to regenerate engine/ink/parts/shots_ep03full/full.json (commit both).
- The PLAN rows below are by SHOT INDEX in full.json's shots list (0-based). Change only the card shots listed; every other shot must stay byte-identical.
- Tags: every listed card shot dict gets 'fmt' = the row's fmt, and 'thread' = the row's thread when the row has one (no 'thread' key when empty). Add a small wrapper so P overrides set them; no per-shot copy-paste.
- keep: same content as today, only add the tags; positions/sizes may shrink just enough to pass the safe-area/overlap lint. Row 18: replace the boxed tag with an ink words element under the hero.
- PLATE <key>: bg = plate 'ink/cards/v3-<key>.png', zoom [1.0, 1.04], clean True; no elements on top. (The PNGs are being drawn now; if one is missing in your worktree the gate fails on it: build the shot anyway, the owner merges art separately.)
- MARK "...": a words element with font 'marker' (Anton). Size = largest that keeps the word inside HUGE_FILL (0.85) of the safe width, measured with tools/ink/card_lint.text_w(text, size, 'marker') (see huge_size in tools/ink/cardtest_shots.py); never below LABEL.
- ink "...": hand words (default font) fitted with the existing redo_words helper.
- Background: plain white card ({card: True}, no tone) unless the row says otherwise; never a tone just for variety. Dark tone only on death rows (paper words there).
- Sprites: stickers = ink/stickers/<name>.png, cast = ink/cast/<name>.png (pick the pose that fits the line). Subject big (h >= 0.35*STAGE_H) OR deliberately tiny corner accent (h <= 0.13*STAGE_H, inset by its half width from the safe edge, see sprite_half_w in tools/ink/cardtest_shots.py); never medium-centred.
- Formats -> how (reuse existing helpers/elements, add small helpers where missing, all sizes from STAGE_W/STAGE_H/LABEL/named constants):
  hugenum/slam = MARK words big (+ tiny accent sprite); question = small ink words centre + 1-2 tiny corner stickers in opposite corners; strike = ink word + a red 'cross' element sized to that word's box (struck), the replacement word under it; kit = 2-4 stickers same height on one feet line, an ink label under each, popping in with a small 'at' stagger; chain = 'flow' element; equation = existing EQ helper; split/thennow = 'divider' + one side each (existing SPLIT); compare = two sprites at very different heights side by side; progression = 3-4 sprites shrinking left to right on one feet line + an 'arrow' under; linked = small stickers joined by 'arrow' elements; timeline = 'timeline' element; grid = 'grid' element (cols 2-6, rows 1-4, odd icon different); xsection = sticker + labels with arrows; narrator = a ink/cast 'you_*' pose (or the closest narrator pose) + one ink line; object/fused = existing OBJ/FIG; proof = doc/case_file + name; quote = 'quote' element.
- Text: max ~4 words per card, printable ASCII + the pound sign written as \xa3 in source.
- No magic numbers. Read tools/ink/card_lint.py first: every card must pass lint_card.

# PLAN rows for this section
| shot | VO (approx) | fmt | thread | card |
|---|---|---|---|---|
| 147 | three tons, where did it go? | question | where | ink "WHERE DID IT GO?" + gold_bar tiny corner + field_mound tiny corner |
| 148 | half melted back into the market | chain | where | flow "BARS" -> "MELTED" -> "SHOPS" |
| 150 | your gold jewellery after 1983 | grid | where | grid icon 'coin' 6x3 odd 'crown' circled (or ring) |
| 151 | a bit might be from this robbery | metaphor | where | PLATE ring: a gold ring with a tiny Brink's-Mat bar reflected in it (no text) |
| 152 | check your ring. I'll wait | narrator | where | narrator stickman tapping wrist, gold_ring tiny; ink "I'LL WAIT" |
| 154 | rest still buried somewhere | object | where | shovel_mound + ink "STILL BURIED?" |
| 155 | insurers paid record 26 million | hugenum | money | keep bignum, marker colour |
| 156 | two million reward | object | money | reward_poster big |
| 157 | court ordered inside man | proof | money | keep doc |
| 158 | pay back all twenty-six million | compare | money | long_receipt big vs tiny guard sticker; ink "PAY IT ALL" |
| 159 | good luck with that payment plan | meter | money | PLATE payment: progress bar drawn 0.1% full, stick guard looking at it |
| 160 | case thrown out | strike | | court_scroll with big red X; ink "THROWN OUT" |
| 161 | after 25 seconds | hugenum | | MARK "25 SECONDS" + stopwatch tiny |
| 162 | men linked kept turning up | grid | curse | keep-doc -> grid icon 'grave' odd 'goldbar'? (engine icon grave) |
| 163 | curse of Brink's-Mat | metaphor | curse | cursed_bar big centre, ink "THE CURSE" |
| 164 | Goldfinger shot dead 2015 | timeline | curse | timeline "1983 ROBBERY" -> "2015" bracket "GOLDFINGER" + headstone sprite |
| 166 | how long would you last? | question | | keep bignum? -> ink "HOW LONG?" + stopwatch tiny corner |
| 167 | ran the job: ten days | hugenum | | MARK "10 DAYS" + calendar_snow tiny |
| 168 | inside man: stop being you | fused | | passport + ink "NEW YOU" |
| 170 | film about it 1992 | proof | film | keep doc |
| 171 | Sean Bean as McAvoy | object | film | trophy? -> boss cast sticker + ink "SEAN BEAN" (no likeness) |
| 172 | forty years later, still out there | thennow | | split "1983" gold_bar / "TODAY" gold_bar with "?" |
| 173 | field, bank, finger | kit | | row field_mound "FIELD?" + bank_building "BANK?" + gold_ring "FINGER?" |
| 176 | dig a tunnel, don't fall asleep | narrator | | narrator stickman + shovel_mound; ink "DON'T." |

# Done when
python -I tests/ink/ep03_full_shots_check.py --rows 147-176 passes (this section: per-card lint + PLAN match) with the other gates. Report each changed shot index with its fmt.
