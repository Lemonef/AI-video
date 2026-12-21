# ep05 v4 pass: more cards, calmer camera (round 3)

Baseline: tag `ep05-cut-v1` (commit 81c6ea2a), file `videos/pastly-life/05-alexander-ink/draft/cuts/ep05_cut_v1.mp4`.

Zen's notes on v1 (2026-12-21):
1. The camera moves too often. 102 of 169 pictures zoom or pan, and minutes 2 and 8 are the worst.
2. There are too few explain cards. Minutes 1-2 and 8-9 have almost none.
3. There are too few interrupt cards: 3 here, against 23 in ep04.

**Interrupt card:** a pattern break that cuts across the story and does not follow the card rules. It comes in many types, and funny is only one of them. Full definition: `D:/second-brain/skills/pastly-explainer/reference/style.md`.

**Explain-card rules** (`D:/second-brain/skills/pastly-explainer/reference/explain-cards.md`):
- Humans are plain stickmen: a round head and dot eyes, with no drawn hands with fingers.
- On-screen words come only from the spoken line, 0-3 words per card.
- Every card is designed for its own line.
- No overlaps.
- No format makes up more than 15% of the cards.

**Interrupt-card text exception:** interrupt cards break the card rules by design (style.md), so they may use up to 4 words, and those words need not be spoken. Examples here: "WHO CRACKS?" (#10), "EATEN" (#12), "NOBODY CAN CHECK IT" (#11). They must still be true to the source and must not add numbers. Explain cards keep the 0-3 spoken-word rule.

**What stays fixed:** voice, beat times and photos do not change. Each new card replaces the picture in the existing row at the same start time.

**Canonical lists and units:**
- The canonical shot list is the minute files `engine/ink/ep05/minute1.tsx` ... `minute9.tsx`, not the plan markdown.
- "Minute" always means one of those minute files.
- Word times = voice.json beat start + words.json offset (`videos/pastly-life/05-alexander-ink/assets/vo/words.json`).

**Source check:** Arrian's verdict (6.26.3) is three qualities in Chinnock's translation: "endurance and self-control ... as well as his skill in managing an army". The voice stands.

## A. New cards

Each card's whole action (entrance and payoff) finishes before its row's next cut. An explain card may only use words spoken inside its own row (interrupt cards: see the exception above).

| # | at | beat | full line of the row | type | card | replaces |
|---|---|---|---|---|---|---|
| 1 | 0:12.1 | b3 | "and ran it to him in a helmet, like treasure." | I museum tag | The helmet on a lit museum plinth. One word on a small tag, landing on "treasure": "TREASURE". | s03-relay pan |
| 2 | 0:40.2 | b9 | 'Out here, the mules keep dying "of the heat". And' | I air quotes (funny) | A mule silhouette lies down. Two giant hand-drawn air-quote marks slam in around the word "HEAT" on "of the heat". These are the narrator's sarcastic air quotes (the voice line itself quotes "of the heat"), not a quote from Arrian, who says the men killed the animals and claimed they had died of thirst or heat (6.25, Chinnock). Draw them as a gesture, not as a source citation. | s08-supper pan |
| 3 | 0:49.4 | b10 | "Funny how the heat only kills the ones you can eat." | I gag chart (funny) | A hand-drawn bar chart with icons only, titled "HEAT". A mule bar keeps growing; a bar for inedible gear (a shield, a sandal) stays flat. No numbers and no axis values. | s08-supper snap |
| 4 | 0:56.0 | b11 | "night. But the water is far apart. So some" | E empty space | A very wide, nearly empty card: one blue drop at the far left edge and one at the far right, with nothing between them. A slow sideways slide from one to the other. "FAR APART" lands on the words. No numbers, no map. | s10-skin push |
| 5 | 1:08.8 | b12 | "Same sand as you. Just as thirsty as you." | E side by side | Two identical flat, empty water skins hang side by side, under a plain stickman and a red-cloaked stickman. "SAME" lands on "Same". No meter, no rate. | s11-stride crop |
| 6 | 1:39.8 | b17 | "So you've seen what happens when this man asks his army" | E balance | A balance scale. The left pan, labelled "ASKS", fills with arrows. The right pan, labelled "ARMY", holds a few shields. This card also takes the 1:42.8 row (s13-king, removed), so it runs 99.8-106.2 s. Arrows land on the ASKS pan through "asks his army". The beam tips hard on "give" (103.72 s). On "And so has he", a small red-cloaked stickman appears beside the tipped scale. | s12-bank crop |
| 7 | 1:53.7 | b19 | "You've walked all the way to India." | I object pile-up | Worn-out sandals pile up into a tall stack, one dropping on each of "walked" (114.88 s), "all" (115.12 s) and "way" (115.46 s), then more. "INDIA" lands on top on "India". No map, no distance. | s14-camp crop |
| 8 | 2:02.9 | b20 | "have more elephants than anyone. Alexander wants to cross." | I overflow | "Elephants" (122.50 s) is spoken just before this card's 122.9 s cut, so the card ENTERS with the far bank already full of elephant icons (a stated entrance exception), and the overflow spilling off the card edge completes by "anyone" (123.10 s). On "Alexander", a small red-cloaked stickman on the near bank points across. No number. | s13-king follow |
| 9 | 2:21.0 | b24 | "A long one." | I hard silence (not funny) | A hard cut to near-black. A small clock ticks one second at the centre. The music bed dips under this card (note it for the mix). | s15-council pan |
| 10 | 3:08.5 | b32 | "But the camp just goes quiet. Nobody changes their mind." | I viewer quiz | A quiz card: "WHO CRACKS?" with two tick boxes, a tent icon and a shields icon. Neither box gets ticked. On "Nobody", both boxes stay empty and a red line crosses out the question. | s17-tent pull |
| 11 | 4:36.1 | b43 | "tells it, and nobody can check it." | I hard break (not funny) | A plain black card. "NOBODY CAN CHECK IT" types out in small white letters, word by word on the spoken times. No "?" anywhere (Alone, Total and others already use "?"). | existing explain at 4:36.1 |
| 12 | 5:01.7 | b47 | "could have, except you ate the mules." | I receipt (funny) | A till receipt prints "MULE ... EATEN" on one line, then trails off into dots. "ATE" is stamped on "ate". No count and no "all": pack animals survive until the flood. | s08-supper crop |
| 13 | 6:29.7 | b65 | "So Alexander picks a direction. Left. He" | I hard freeze | Hard freeze break on a WHITE background (Lost and Tack on either side are sand): everything stops, a red-cloaked stickman alone in empty white space looks one way, then the other, shrugs once, then raises one finger (decided), finishing by 391.9 s, before the 392.0 s cut. No arrow and no direction shown: "Left" (392.34 s) is revealed by the next card, Tack. No fork, no trail. No text. The spoken "Left" falls at 392.34 s, inside the next row, so Tack keeps its LEFT label on the word. | existing explain at 6:29.7 |
| 14 | 7:02.9 | b70 | "He's careful about it. Some writers, he says," | I footnote | Full card (not an overlay): a dim plain page. A footnote box slides up from the bottom: "* SOME WRITERS". No scrolls, no stickmen and no second place, so it can't look like the Source card. | s03-relay ridge |
| 15 | 7:10.0 | b70 | "So, back to where you're standing." | I rewind | A rewind bar with a fast-reverse glyph runs across the card, and the frame snaps to sand with one round shield in it. No text (ReturnTrack already says BACK). | s01-shield |
| 16 | 7:44.8 | b81 | "And remember who's watching. An army that once told him no." | E callback | A row of shields with dot eyes. A small speech bubble "NO" pops above them on "told" (468.33 s), about 0.5 s before the word "no". This is a stated exception: it is a callback to the NO word card already shown at 1:46.2, and "no" (468.875 s) leaves only about 7 frames before the 469.10 s cut. | s12-bank |
| 17 | 7:49.1 | b81 | "That part is my read, not Arrian's:" | I narrator aside | A yellow sticky note slaps onto the screen: "MY READ". | s13-king |
| 18 | 7:56.7 | b82 | "Arrian's own verdict is three things." + next rows "Endurance." "Self-control." "And skill at managing an army." | E list | The rows at 7:56.7, 7:59.8, 8:00.4 and 8:00.9 merge into ONE Verdict picture, 476.7-484.3 s. All audio stays, and every later start stays fixed. New layout: drop the heading, the scribe and the numbered discs. Only three words, each landing on its word time: "ENDURANCE" at 479.49 s, "SELF-CONTROL" at 480.73 s, "SKILL" at 481.71 s. Before 479.49 s, an empty plain card with three blank slots. After 481.71 s, a slow push implemented INSIDE the Verdict component (registered cards bypass Picture's camera): scale 1.00 -> 1.06, centred, from 481.71 s to the 484.3 s cut. | scene rows at 7:59.8 (0.5 s), 8:00.4 (0.5 s) and 8:00.9 (3.1 s) are removed; audio untouched |
| 19 | 8:04.3 | b83 | "This is the man who watched you eat the mules" | E callback | White plain background: a close-up of an empty leather halter, with a small red-cloaked stickman head at the edge (neutral face: "said nothing" belongs to the next row). A mule outline fades from the halter on "mules". It must not look like the Verdict card before it. | s20-halter |
| 20 | 8:10.6 | b84 | "And it still cost him a drink he badly wanted." | E price tag | A price tag swings onto the helmet: "COST" on "cost", then "A DRINK" on "drink". | s27-divide |

**Net change:**
- Interrupt cards go from 3 to 16. Of the 13 new ones, 4 are funny (2, 3, 12, and partly 1), 2 are deliberately not funny (9, 11), and the rest are games, asides and breaks (7, 8, 10, 14, 15, 17) plus a hard freeze (13).
- Explain cards go from 46 to 50: +6 new (4, 5, 6, 16, 19, 20), minus the 2 explain cards turned into interrupts (11, 13).
- Every minute file now has at least one explain card.
- 5:01.7-6:29.7 has no interrupt card on purpose. It is the death and flood stretch.

## A2. Existing-card fix

- The Applause card (cards.tsx, around line 69) draws flesh-coloured hands with fingers. Redraw it with plain stickman arms and simple round hand ends. The motion stays the same: two hands clap, then part to reveal a tear on one cheek.
- Out of scope, kept as in v1: the Arrian card tags (true facts on a card, allowed by Zen's "facts on card" rule) and its face (an open note for Zen).

## B. Camera calming

Rules:
- **Eligible shots** are the scene and photo rows in each MINUTE array, in order. These do not count as eligible:
  - cards and word cards;
  - the synthetic hold shot in episode.tsx;
  - the EXEMPT shots below.
- **A shot "moves"** if any clamped start/end value differs by more than 1e-3.
- **No two consecutive eligible shots both move.** Cards between them do not break the run. The alternation runs across the FULL shot list (all minute files in order), so no two moving shots sit back to back across a file boundary either.
- **Zoom change:** max(zStart, zEnd) / min(zStart, zEnd) <= MAX_PUSH = 1.3. Pull-backs count too.
- **Peak zoom:** max(zStart, zEnd) <= MAX_ZOOM = 2.2 for MOVING eligible shots only. Static crops keep their planned tightness (Zen's note was about how often, not how tight).
- **EXEMPT** (kept exactly as now, outside every rule):

  Identified by shot start time (the first number in the tuple), not by line number:

  | at | file (for reference) | shot |
  |---|---|---|
  | 0:00.0 | minute1.tsx:6 | Opening wide push (Zen's 12-21 fix) |
  | 0:01.66 | minute1.tsx:7 | Lips snap |
  | 4:55.3 (295.3) | minute5.tsx:21 | "Snap tight on splintered spokes" |
  | 6:09.8 (369.8) | minute7.tsx:6 | Flood |
  | 7:19.8 | minute8.tsx:9 | Water glint |

- **Static hold, exempt from MAX_ZOOM:** the 6:46.7 (406.7, minute7.tsx:20) beach-hole crop holds exactly its current end view [.44,.92,5.3] as both start and end. That tight view keeps faces out of frame.
- **b69-b88 push:** pushes alternate under the same rules.
- **Where the constants live:** MAX_PUSH, MAX_ZOOM and EXEMPT go in `engine/ink/ep05/kit.tsx` as named exports, each with a one-line why.
- **Measured on rendered views:** kit.tsx clamps x/y according to zoom, so the check script applies the same clamp, and measures movement on the clamped views, not the raw tuples.
- **Check script:** a new `tools/ink/ep05_camera_check.py` parses the MINUTE arrays and the kit constants, then prints PASS or FAIL per rule per minute.

## B2. Format tally

Before building cards, write a table of ALL explain and interrupt cards, existing plus new (about 66), grouped by visual structure:
- map / route / dotted trail;
- stickman + tags;
- chart;
- big word on plain ground;
- object close-up;
- split / side by side;
- document / stamp / receipt;
- black break;
- and so on.

Counting rule: a twisted sequence (the same drawing kept and changed across consecutive lines, explain-cards rule 6, e.g. Divide/Inland/Offshore/Coast/Yours at 3:54-4:03.6) counts as ONE format use. This pass adds NO new map, route or trail card, and does NOT redesign existing cards for the cap: those were in the v1 cut Zen saw, so a redesign is his call. Known exception, recorded on purpose: any group already over 15% in v1 is a pre-existing state that Zen has watched. Changing those cards is his decision, and Claude raises it with the tally. Enforced for this pass: the builder writes the full tally BEFORE building, with the denominator = format uses after the sequence rule. No new card may join a group that is at or over 15%, and no group under 15% may be pushed past it by new cards. The 15% check uses the FINAL denominator (all format uses after the new cards are added). The tally goes in the report.

## C. Facts

- No numbers on screen beyond the spoken ones.
- No counts on the elephant, sandal or receipt cards.
- Every card restates only what its line says.

## D. Acceptance (the builder runs all of these and reports the output)

0. Word times for b84 (and any beat a cue needs that words.json lacks): run `transcribe_words` from D:/second-brain/tools/hist_ep/vo_align.py on b84.wav and add the result to words.json before timing card 20.
1. `npx tsc --noEmit` from D:/AI-video is clean.
2. `python tools/ink/ep05_camera_check.py` prints PASS for every rule in every minute.
3. A contact sheet of every new card at its payoff frame, each beside the card or picture before and after it. Built with PIL, because ffmpeg drawtext crashes here.
4. A timing assertion script: for every text cue and every entrance finish in the new cards, check the frame against its word frame and its row's cut frame. Word frame = round(beat start x 30) + round(word offset x 30), the same rounding as the renderer's beatAt/useBeat. Stated exceptions encoded in the script: #16 NO on "told", and #8 entering with the bank full. Unspoken interrupt text has no word frame, so its trigger is fixed here: "WHO CRACKS?" (#10) and the receipt line "MULE ... EATEN" (#12) are fully on screen within 12 frames of their card's start; the footnote "* SOME WRITERS" (#14) lands on "Some". The script checks these absolute frames. Also normal-speed previews (minute-file renders of just those rows) for cards 6, 8, 10, 13, 16, 18 and 20. They show each entrance finishing before the cut and each payoff landing on its word.
5. A script assertion: the ordered list of shot start times in the MINUTE arrays equals v1's, beat timing (voice.json) is unchanged, and the minute boundaries (each MINUTE array's first start) are unchanged. The only allowed changes are the removed starts 102.8 (taken by card 6) and the three Verdict-row starts 479.8, 480.4, 480.9.
6. Report: the B2 format tally, and the count of moving shots per minute before (v1: 102 of 169) and after.
7. No commits, no full render. Claude renders and checks.
