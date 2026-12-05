---json
{"id": "ink-ep03-card-redo", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/ep03_full_shots_check.py", "python tools/tsc_in_worktree.py", "node --test --test-skip-pattern=icons.tsx.changes.ONLY.by.the.IconName tests/ink/cardlib.test.mjs tests/ink/cardlib2a.test.mjs tests/ink/cardlib2b.test.mjs tests/ink/cardlib2c.test.mjs tests/ink/cardlib2d.test.mjs tests/ink/cardlib2e.test.mjs tests/ink/cardlib2f.test.mjs tests/ink/cardlib2g.test.mjs tests/ink/cardlib2h1.test.mjs tests/ink/cardlib2h1fix.test.mjs tests/ink/cardlib2h1fix2.test.mjs tests/ink/cardlib2h2.test.mjs tests/ink/cardlib2h3.test.mjs tests/ink/directed.test.mjs tests/ink/ep02-meter.test.mjs tests/ink/inkshort.test.mjs tests/ink/rig.test.mjs tests/ink/v11b-chip.test.mjs tests/ink/v11b.test.mjs"], "protected": ["videos/**", "tools/ink/ep02_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tools/ink/cut_ep03_cast.py", "tools/ink/thumb_ep03.py", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep02min1/**", "engine/ink/Root.tsx", "engine/ink/parts/icons.tsx", "docs/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["tools/ink/ep03_full_shots.py", "tools/ink/make_ep02_min1_shots.py", "tests/ink/ep03_full_shots_check.py", "engine/ink/parts/schema.ts", "engine/ink/parts/elements.tsx", "engine/ink/parts/layouts/tokens.ts", "engine/ink/compositions/InkParts.tsx", "videos/pastly-life/03-brinksmat-ink/assets/full/beats.json"]}
---
# Goal
Redo 59 ep03 explain cards. Today they are ONE template 59 times (small icon or figure in the middle of white paper + a small boxed tag). The owner: "all white card are kind alike repeated pattern ... look at ink explain card" and "it doesn't necessary need to be white". Ink-explainer cards: every card a different composition, a big custom drawing of THAT idea (40-60% of the frame), big hand lettering with no box, flat coloured or white backgrounds. Everything else in the video stays exactly as it is.

# Files
- `engine/ink/parts/schema.ts`, `engine/ink/parts/elements.tsx`, `engine/ink/parts/layouts/tokens.ts`, `engine/ink/compositions/InkParts.tsx`: small engine additions (below).
- `tools/ink/ep03_full_shots.py`: new card helpers + the 59 P entries in the table. Regenerate `engine/ink/parts/shots_ep03full/full.json` by running it.
- Nothing else.

# Acceptance
The gate script in tests/ink (ep03 full shots check, given as a context file) is fixed and protected; its rule 8 is the acceptance test for this job. Read it first.

# Engine additions (all values from named tokens; comment each token's derivation)
1. Card tone: `Background` card variant gets optional `tone?: Tone`. `Tone` = 'cream' | 'mustard' | 'sage' | 'sky' | 'mint' | 'blush' | 'kraft' | 'berry' (light) | 'slate' | 'night' | 'plum' | 'court' (dark). One `CARD_TONES` map in tokens.ts (muted flat colours that sit inside the plates' low-chroma palette; cream = the existing PAPER). In `ShotPlayer` (InkParts.tsx) a card with `tone` and no `under` fills the whole frame with that flat colour. Cards without tone render exactly as before (ep01/ep02 byte-identical output).
2. `Color` gains 'paper' (= PAPER) so words/arrows read on dark tones. The `color()` map in elements.tsx handles it.
3. New element `divider`: `{t: 'divider', x, y1, y2, at, color?}` - a hand-drawn DASHED vertical line, drawn on over ~8 frames (Ink split cards).
4. New element `arrow`: `{t: 'arrow', x1, x2, y, at, color?}` - hand-drawn arrow, same stroke/head as the flow arrow in elements.tsx, drawn on.
5. Sticker sprites: art in `ink/stickers/<name>.png` renders through the existing `sprite` element (feet at x,y, fit by height `h`). No new sprite code unless the ground shadow looks wrong under an object; if you need a switch, add `shadow?: false` to SpriteEl.

# Card helpers in ep03_full_shots.py (each returns one shot; sizes from STAGE_W/STAGE_H/LABEL tokens, no bare numbers)
- `OBJ(t, sticker, words, tone, v)`: one sticker big (h >= 0.35*STAGE_H; aim 0.45-0.55), words >= LABEL px. Three placement variants `v` = 'c' (object centre, words under), 'l' (object left third, words right, left-aligned block), 't' (words top band, object below). Rotate variants so neighbouring OBJ cards differ and no variant exceeds the gate's SIG_MAX.
- `FIG(t, cast, words, tone, sticker=None, side='l')`: a cast sprite big (h >= 0.45*STAGE_H) on one side, words on the other side; optional sticker as a thought/prop near the figure (h >= 0.25*STAGE_H).
- `SPLIT(t, left, right, tone)`: left/right = (src, label); a `divider` down the middle; each art h >= 0.30*STAGE_H; label under each, >= LABEL px. Optional `cross='right'` puts a red `cross` over that side's art.
- `EQ(t, items, ops, tone, label=None)`: 2-3 (src, label) across the stage joined by `ops` (each '+', '=', '~' rendered as big words, or '->' rendered with the `arrow` element); each art h >= 0.25*STAGE_H; optional big words row on top.
- `WORD(t, words, corner, tone, sub=None)`: 1-3 HUGE words (>= 2*LABEL) centred, optional smaller second line, sticker in a corner (h >= 0.35*STAGE_H, bottom-right or top-left).
- `XO(t, sticker, words, tone)`: sticker big centre + red `cross` over it after ~1/3 of the shot + words.
Elements build in with the voice (stagger `at` like the existing cards). Words on dark tones (slate, night, plum, court) use color 'paper'. No `tag` element on these cards.

# Card table (beat, timeline shot k, helper, tone, content). Sticker names = files in assets/ink/stickers/. Cast = assets/ink/cast/.
| beat k | helper | tone | content |
|---|---|---|---|
| b2 1 | EQ | night | six_masks "6 ARMED MEN" + cast guard_inside_glance "1 INSIDE MAN" -> vault_door "1 VAULT" |
| b9 2 | OBJ | mustard | key_lanyard "A COPY OF THE KEY" |
| b9 3 | SPLIT | sage | clipboard "THE ROUTINE" / vault_dial "WHO KNOWS THE CODES" |
| b10 1 | FIG | blush | guard_inside_hold_door, sticker five_stars, "CUSTOMER SERVICE" |
| b11 1 | OBJ | slate | vault_dial "THE VAULT CODE" |
| b12 1 | FIG | sky | guard_forgot_code, sticker blue_screen (thought, upper side), "BRAIN: BLUE SCREEN" |
| b16 1 | OBJ | mint | cash_bundles "PROMISED: CASH" |
| b19 1 | OBJ | kraft | parcel_gold "MOST EXPENSIVE PARCEL IN HISTORY" |
| b20 1 | EQ | cream | diamonds "1,000 CARATS" + platinum "PLATINUM" |
| b20 3 | SPLIT | sky | vault_door "ROB THE BANK" / bank_pen "TAKE THE FREE PENS" |
| b23 0 | EQ | mustard | gold_bar "1 GOLD BAR" ~ bean_can "1 CAN OF BEANS" |
| b23 2 | OBJ | sage | removal_van "HEIST -> HOUSE MOVE" |
| b24 1 | FIG | slate | guard_sit_floor "GUARDS: STILL ON THE FLOOR" |
| b26 1 | FIG | berry | boss_laugh_big, sticker gold_xmas_tree, "NOT FESTIVE. JUST RICH." |
| b27 1 | OBJ | mint | horseshoe "LUCKIEST PEOPLE IN BRITAIN" |
| b29 1 | SPLIT cross=right | cream | gold_bar "SERIAL NUMBER" / meal_deal "MEAL DEAL? NO." |
| b32 2 | EQ | kraft | crucible "MELT IT" -> scrap_lump "LOOKS LIKE SCRAP" |
| b33 1 | EQ (+,+) label "NEW PEOPLE NEEDED" | cream | furnace "A FURNACE" + swag_sack "A FENCE" + bank_building "A BANKER" |
| b34 1 | OBJ | sky | leaky_bucket "GROUP CHATS ALWAYS LEAK" |
| b35 1 | OBJ | night | glowing_shed "WHITE-HOT. IN A SHED." |
| b35 2 | WORD | cream | "IN NOVEMBER." corner calendar_snow |
| b36 0 | OBJ | mint | phone_box "THEY CALL THE POLICE" |
| b39 0 | XO | sky | police_helmet "\"WRONG POSTCODE\"" |
| b39 1 | FIG | mustard | you_exp_laugh "HONESTLY?" |
| b39 2 | WORD | plum | "LEGENDARY." corner trophy |
| b40 2 | EQ (+, ->) | cream | key_lanyard "A KEY" + clipboard "THE ROUTINE" -> big words "WHO HELPED?" |
| b41 1 | FIG | slate | guard_inside_sweat "ANTHONY BLACK" |
| b42 0 | OBJ | cream | family_tree "A FAMILY LINK" |
| b42 3 | OBJ | kraft | case_file "ALREADY ON FILE" |
| b43 1 | FIG | berry | guard_inside_glance "YOUR ONE MISTAKE" |
| b43 3 | OBJ | cream | sticky_note "YOUR MUM'S NUMBER. ON THE COUNTER." |
| b44 1 | FIG | slate | guard_inside_confess "HE TALKS." |
| b48 3 | OBJ | sage | rottweilers "\"BRINKS\" AND \"MAT\"" |
| b49 0 | FIG | mustard | boss_exp_smug "WORST-KEPT SECRET IN DOG HISTORY" |
| b51 0 | XO | plum | swag_sack "HIS SHARE: GONE" |
| b51 3 | SPLIT | cream | cast you_hug_gold "YOU STEAL IT" / cast you_exp_shocked "THEY STEAL IT BACK" |
| b53 0 | OBJ | night | gold_walkers "THE GOLD HAS ITS OWN CREW" |
| b54 2 | OBJ | mint | bank_building "£13 MILLION. IN BRISTOL." |
| b55 3 | OBJ | court | gavel "NOT GUILTY OF MURDER" |
| b57 1 | OBJ | cream | chips_cone "11 CHIPS IS NOT A FISH SUPPER" |
| b59 0 | OBJ | mustard | fake_bar "A FAKE OF A FAKE" |
| b59 1 | FIG | blush | you_exp_smug "CRIME HAS KNOCK-OFFS" |
| b61 0 | OBJ | court | court_scroll "TRIAL: CLEARED" |
| b61 1 | WORD | night | "GOLDFINGER" (orange) corner gold_finger |
| b64 3 | OBJ | plum | jewellery "BRITISH GOLD, BOUGHT AFTER 1983" |
| b65 0 | FIG | cream | you_exp_thinking, sticker gold_ring, "CHECK YOUR RING. I'LL WAIT." |
| b66 1 | SPLIT | sky | towers_crane "NEW BUILDINGS?" / shovel_mound "STILL BURIED?" |
| b67 1 | OBJ | kraft | reward_poster "£2,000,000 REWARD" |
| b67 3 | FIG | berry | guard_exp_terrified "PAY BACK: £26 MILLION" |
| b68 0 | OBJ | cream | long_receipt "GOOD LUCK WITH THAT PAYMENT PLAN" |
| b69 1 | OBJ | mint | stopwatch "CASE THROWN OUT: 25 SECONDS" |
| b70 1 | OBJ | plum | cursed_bar "THE CURSE OF BRINK'S-MAT" |
| b70 2 | WORD | night | "2015" sub "GOLDFINGER SHOT DEAD" corner headstone |
| b72 1 | OBJ | sage | passport "A NEW NAME" |
| b72 2 | FIG | slate | you_prison_bunk "HOW LONG DID YOU LAST?" |
| b74 1 | OBJ | sage | field_mound "IN A FIELD?" |
| b74 2 | SPLIT | cream | field_mound "IN A FIELD?" / safe_boxes "IN A BANK?" |
| b74 3 | FIG | mustard | you_stare_gold, sticker gold_ring, "ON YOUR FINGER?" |
| b75 2 | FIG | night | you_exp_terrified, sticker walkie_talkie, "DON'T FALL ASLEEP" |

Text exactly as in the table (ASCII '->' in "HEIST -> HOUSE MOVE" may be drawn as an arrow glyph if the font has it, else keep "->"). Long lines wrap into 2 lines inside the stage, never overflow (reuse the existing text-fit/measure helpers and the meter/overlap lints in ep03_full_shots.py).

# Rules
- LINTS WIN: the existing ep03 lints (framings per minute, hero/flow/icon caps, neighbouring card layouts, banned icons, text fit) and the gate's rule 8 must pass. If the table makes a lint fail, change the helper VARIANT or placement, never the text, art or tone, and say so in the report.
- Do not touch any shot that is not in the table. Minute 1 outside b2-1, b9-2, b9-3 stays byte-identical. ep02 output stays byte-identical.
- No magic numbers: every size/position derives from STAGE_W, STAGE_H, LABEL or a named constant with its derivation in a comment.

# Done when
All gates pass. Report: the helpers added, any table row you had to re-place (and why), and the engine changes.
