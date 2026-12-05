---json
{"id": "ink-ep03-v3-cards-b", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/ep03_full_shots_check.py --rows 65-105", "python -I tests/ink/card_lint_test.py", "python tools/tsc_in_worktree.py"], "protected": ["videos/**", "docs/**", "tests/**", "engine/ink/parts/*.ts", "engine/ink/parts/*.tsx", "engine/ink/parts/layouts/**", "engine/ink/compositions/**", "engine/ink/Root.tsx", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep02min1/**", "engine/ink/parts/shots_cardtest/**", "engine/shared/**", "tools/ink/card_lint.py", "tools/ink/ep02_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tools/ink/cardtest_shots.py", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["docs/briefs/ink-ep03-v3-cards.plan.md", "tools/ink/card_lint.py", "tools/ink/cardtest_shots.py", "engine/ink/parts/schema.ts", "tests/ink/ep03_full_shots_check.py"]}
---
# Goal
ep03 v3 explain cards, section B (shots 65-105): rebuild each listed card to its PLAN row. The owner: "not the repeated pattern ... more match to what it currently saying like Ink ... Ink got a lot of format". Each card's format comes from what its voice line does.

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
| 65 | luckiest people in Britain | slam | | MARK "LUCKIEST IN BRITAIN" + horseshoe tiny |
| 67 | thing the movies skip | question | sell | ink "WHAT THE MOVIES SKIP?" + tiny film-reel? -> phone_box tiny corner |
| 68 | cash spend, gold bar has serial number | split | sell | keep v2 split (cash tick / bar cross) re-tagged |
| 70 | "Do you take gold?" Tesco | quote | sell | keep |
| 71 | three tons, most famous metal | hugenum | sell | MARK "3 TONS" + tiny gold_bar |
| 72 | can't use one gram | strike | sell | ink "1 GRAM" with red cross over a tiny gold_bar |
| 74 | melt with other metal | chain | sell | flow: "GOLD BAR" -> "FURNACE" -> "SCRAP" (furnace sticker under middle) |
| 75 | scrap sold back bit by bit | progression | sell | 4 sprites shrinking left to right: scrap_lump big -> small, arrow under; ink "BIT BY BIT" |
| 76 | crew needs new people | kit | sell | keep checklist, rows FURNACE / FENCE / BANKER |
| 77 | sells stolen stuff, knows banks | linked | sell | 3 small stickers (furnace, swag_sack, bank_building) linked by dotted arrows to a tiny six_masks centre |
| 78 | every new person = name in group chat | grid | chat | count element: 8 man icons fill, label "+1 +1 +1" -> use sprites? grid of cast heads -> grid icon 'man' odd 'face' |
| 79 | group chats always leak | metaphor | chat | PLATE groupchat: a phone with chat bubbles dripping like a leaky tap into a bucket |
| 81 | garden hut, crucible glowing | object | shed | glowing_shed big, ink "GARDEN SHED" |
| 82 | white-hot. in a shed. in November | slam | shed | MARK "IN A SHED." + crucible tiny |
| 83 | they call the police | object | shed | phone_box + ink "999" (neighbour) |
| 86 | biggest robbery in British history | hugenum | shed | MARK "BIGGEST IN BRITAIN" + tiny gold_bar |
| 87 | melted in a garden shed | equation | shed | crucible + glowing_shed = ink "?" |
| 88 | police said wrong postcode | strike | shed | ink "RIGHT POSTCODE" with "RIGHT" struck, red "WRONG" above; police_helmet small |
| 89 | Heathrow, one simple question | question | inside2 | ink "WHO HELPED?" + key_lanyard tiny corner, vault_door tiny corner |
| 90 | key, routine, guards with codes | kit | inside2 | keep checklist |
| 91 | who helped from the inside? | silhouette | inside2 | PLATE silhouette: black figure silhouette in a doorway with a big white "?" shape drawn (no letters) |
| 93 | one name: Anthony Black | proof | inside2 | case_file sticker + ink "ANTHONY BLACK" |
| 94 | family link | linked | family | 2 cast stickers (guard, boss) + red dotted line between |
| 95 | sister living with your crew | split | family | keep split |
| 96 | Black lived with sister of another | object | family | sticky_note + ink "OR..." |
| 97 | family to a man the Squad has a file on | proof | family | case_file + police_helmet; ink "ON FILE" |
| 98 | your one mistake. not guns not van | strike | family | checklist? -> ink "GUNS" "VAN" struck in a column |
| 99 | not the gold. you hired a guy | strike | family | add "GOLD" struck (same column grows) |
| 100 | family tree points at you | metaphor | family | PLATE card-familytree REDRAWN Ink-flat |
| 101 | leaving your mum's phone number | fused | family | PLATE mumsnumber: bank counter with a sticky note and a phone drawn on it, stick robber running away |
| 103 | inside men when walls close in | metaphor | confess | PLATE walls: stick guard between two walls closing in, arrows |
| 104 | he talks, names names | chain | confess | flow "TALKS" -> "CONFESSES" -> "NAMES" |
| 105 | He wouldn't. absolutely would. | quote | confess | keep |

# Done when
python -I tests/ink/ep03_full_shots_check.py --rows 65-105 passes (this section: per-card lint + PLAN match) with the other gates. Report each changed shot index with its fmt.
