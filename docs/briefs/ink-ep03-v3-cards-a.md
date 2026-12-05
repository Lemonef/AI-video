---json
{"id": "ink-ep03-v3-cards-a", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/ep03_full_shots_check.py --rows 3-63", "python -I tests/ink/card_lint_test.py", "python tools/tsc_in_worktree.py"], "protected": ["videos/**", "docs/**", "tests/**", "engine/ink/parts/*.ts", "engine/ink/parts/*.tsx", "engine/ink/parts/layouts/**", "engine/ink/compositions/**", "engine/ink/Root.tsx", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep02min1/**", "engine/ink/parts/shots_cardtest/**", "engine/shared/**", "tools/ink/card_lint.py", "tools/ink/ep02_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tools/ink/cardtest_shots.py", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["docs/briefs/ink-ep03-v3-cards.plan.md", "tools/ink/card_lint.py", "tools/ink/cardtest_shots.py", "engine/ink/parts/schema.ts", "tests/ink/ep03_full_shots_check.py"]}
---
# Goal
ep03 v3 explain cards, section A (shots 3-63): rebuild each listed card to its PLAN row. The owner: "not the repeated pattern ... more match to what it currently saying like Ink ... Ink got a lot of format". Each card's format comes from what its voice line does.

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
| 3 | one inside man | object | hook | keep |
| 4 | a vault nobody was supposed to open | object | hook | keep |
| 7 | men linked to this gold shot | grid | | keep |
| 8 | someone on your team | object | | keep |
| 9 | already sealed your fate | slam | | keep (stamp) |
| 12 | I checked. Twice. | kit | | keep |
| 14 | 26th November, morning | hugenum | | keep |
| 16 | balaclavas, Unit 7 warehouse | proof | unit7 | keep |
| 18 | Brink's-Mat security company | proof | unit7 | keep, tag -> ink words under hero |
| 19 | Be cool. You've watched films | narrator | | keep |
| 20 | how hard can it be? | quote | | keep |
| 21 | you don't even have to break in | strike | | keep |
| 24 | security guard = your inside man | fused | inside | PLATE inside-man: guard stick figure, his shadow on the wall is a robber in a balaclava |
| 25 | copy of the key | kit | inside | 3 items in a row, labels under: key_lanyard "KEY" + clipboard "ROUTINE" + sticky_note "NAMES"; items pop per VO word |
| 26 | guards' routine + names | chain | inside | flow: "KEY" -> "ROUTINE" -> "NAMES" -> "VAULT" (flow element), small vault_door right |
| 27 | two senior guards know the codes | equation | inside | 2 guard cast stickers + "=" + vault_dial; ink "2 GUARDS = 1 CODE" |
| 29 | not a heist, customer service | slam | | MARK "CUSTOMER SERVICE." black, tiny five_stars under |
| 31 | the vault code | question | code | ink "THE CODE?" centre, vault_dial tiny top-right, six_masks tiny bottom-left |
| 33 | his half of the code. not a hero | strike | code | ink "HERO" struck through (red line), ink "TERRIFIED" under it |
| 34 | brain blue-screens | metaphor | code | PLATE card-bluescreen REDRAWN Ink-flat (stick-figure guard, CRT head, blue screen) |
| 35 | cashier says enter your PIN | thennow | code | split: left "CHECKOUT" PLATE-small pin pad sticker? -> use divider + ink "ENTER PIN" left, "ENTER CODE" right, same sweat drop guard sticker both sides |
| 36 | never seen numbers before | slam | code | MARK "? ? ? ?" huge, dark maroon |
| 37 | six men in balaclavas staring | compare | code | six_masks big left vs tiny guard sticker right; ink "6 vs 1" |
| 39 | key, inside man, plan... | kit | | checklist: KEY tick, INSIDE MAN tick, PLAN tick, CODE cross (keep element, new rows) |
| 40 | stuck on a forgotten password | metaphor | | PLATE password: giant padlock with a sticky-note on it, stick robbers pushing it, it doesn't move |
| 42 | cash. lots of it. open it up | object | gold | swag_sack big, ink "CASH?" |
| 45 | plain cardboard boxes, Black Friday | fused | gold | PLATE boxes: stack of plain cardboard parcels, one open, gold glowing out |
| 47 | most expensive parcel in history | hugenum | gold | MARK "\xa326,000,000" fills card, tiny parcel_gold under |
| 48 | Hong Kong one-star review | object | gold | five_stars sticker with 4 stars crossed red (cross els); ink "1 STAR" |
| 50 | carats of diamonds, platinum | kit | gold | row: diamonds "DIAMONDS" + platinum "PLATINUM" + gold_bar "GOLD" |
| 51 | quarter million in traveller's cheques | hugenum | gold | MARK "$250,000" + ink "IN CHEQUES" |
| 52 | robbing a bank + free pens | equation | gold | bank_building + "+" + bank_pen ; ink "THE FREE PENS TOO" |
| 53 | total about 26 million pounds | hugenum | gold | keep bignum (MARK colour) |
| 54 | how are we getting this home? | quote | gold | keep |
| 55 | one bar weighs about | object | gold | gold_bar big centre, ink "1 BAR" (= cardtest T3) |
| 56 | as a can of beans. thousands of cans | equation | gold | gold_bar = bean_can, labels (= cardtest T4) |
| 57 | heist turned into a house move | metaphor | gold | PLATE housemove: stick robbers carrying gold bars into a removal van like furniture, one with a lamp |
| 59 | guards tied up on the floor | narrator | | narrator stickman shrugging + ink "MEANWHILE..." top-left |
| 61 | "Merry Christmas" | quote | | quote "Merry Christmas." who "ONE ROBBER" + gold_xmas_tree small |
| 62 | November 26th. not festive | strike | | ink "DECEMBER 25" struck, ink "NOVEMBER 26" under; calendar_snow small |
| 63 | found out he's rich, lost all chill | fused | | PLATE nochill: stick robber dancing on a pile of gold bars, ice cube melting beside him |

# Done when
python -I tests/ink/ep03_full_shots_check.py --rows 3-63 passes (this section: per-card lint + PLAN match) with the other gates. Report each changed shot index with its fmt.
