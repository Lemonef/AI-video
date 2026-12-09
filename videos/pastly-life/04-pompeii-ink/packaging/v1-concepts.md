# ep04 Pompeii: packaging v1 (titles + thumb concepts, all Claude's own ideas)

Rules used: topic-formula (famous name + everyday life, stranger test), thumbnail study (big scared "you" face, visible danger, bright, 1-3 words, number badge), ep03 lesson (number-led).
Facts behind the hooks: research/channels/2026-12-07-ep04-pompeii-facts.md (T4-T8: eruption early afternoon -> surges early the next morning, roughly 16-18 h later; T11 pillows).

## Titles (A/B/C)
1. You Live in Pompeii. The Volcano Wakes Up Tomorrow.
2. How Long Would You Survive in Pompeii?
3. You Have 18 Hours to Leave Pompeii.

Pairs: title 1 + thumb T1, title 2 + T3, title 3 + T2.

## Thumb concepts
| ID | Picture | Text (max 3 words) | Badge |
|---|---|---|---|
| T1 | Big scared stickman baker (flour on apron, loaf in hand) in a sunny Pompeii street, Vesuvius behind him puffing a thin smoke line; he has NOT looked back | TOMORROW | none |
| T2 | Same street, split down the middle: left half sunny market, right half black ash sky with glowing cloud rolling in; stickman frozen in the middle | 18 HOURS | clock icon |
| T3 | Stickman running with a PILLOW tied to his head, stones falling, pine-tree cloud above | none, or "WHY?!" | none |

## Script promise each title makes
- 1: the day before, hour by hour, then the eruption.
- 2: the answer ("you'd last about ... if you stayed; the ones who left early lived").
- 3: the clock from the first blast to the surges.

# v2 (12-07, after multi_ai critique `v1-check.txt`: glm, minimax, gemini-3-flash, qwen, nemotron, gemini-2.5; mistral/cohere errored)
Scores: title 3 "18 Hours" 7-9 (4/6 best pair with T2); title 2 5-8; title 1 5-7 ("wakes up" soft). T2 split 7-9; T3 pillow 6-9 (top curiosity, must read as a pillow); T1 4-6 (scared + "hasn't looked back" contradict; TOMORROW weak).
| Pair | Title | Thumb | Text (PIL) |
|---|---|---|---|
| 1 (main) | You Have 18 Hours to Escape Pompeii | T2: 30/70 split, ash side dominates, rolling cloud, you frozen at the seam | 18 HOURS |
| 2 | Pompeii Dies Tomorrow. You Don't Know Yet. | T1: happy baker holding out bread, BIG Vesuvius with thin smoke | 1 DAY LEFT |
| 3 | Could You Survive the Day Pompeii Ended? | T3: running with a big pillow tied on the head, pumice falling, pine-tree cloud | A PILLOW? |
Truth check: eruption early afternoon -> surges early next morning ~16-18 h (facts T4-T8); "escape" true: many left during the pumice hours (myths list). Script must define the 18 h in the first 30 s.

# v5 (12-09, after Zen on v4: more exaggerated, thumb must raise a question, show the story; research titles more)
Title research (yt-dlp, 8 queries; full rule in D:/second-brain/research/channels/2026-12-08-thumbnail-study-2.md v5 section): "Could You Survive Pompeii?" / "18 hours" is saturated by tiny channels (38-4K views) -> dropped. Winners ask a question or put you in the day (TED-Ed "Run, sail, or hide?" 3M, "A Day in Pompeii" 33M, "Pompeii: The Last Morning" 649K).

| Set | Title | Thumb | Text |
|---|---|---|---|
| 1 (main) | Why Didn't Pompeii Just Leave? | T1: you grin and sell bread while Vesuvius explodes and locals flee behind you | JUST SMOKE? |
| 2 | You Live in Pompeii. The Mountain Just Exploded. | T2: pillow on head, nervous grin, rock bigger than your head incoming, locals fleeing with pillows/pots | WILL THIS WORK? |
| 3 | Your Last Day in Pompeii Started Completely Normal | T3: split, you wave off a fleeing neighbour -> ash cast in the same shrug | WHY STAY? |
Truth check: most of the town DID leave during the pumice hours (myths list); the script answers set 1 with why the rest stayed (thought it would pass, roofs felt safer, waited for the ash to stop). Pillows: Pliny saw them at Stabiae, same eruption (facts T11) - say "people around the bay". Volcanic lightning: Pliny's letters.

# v6 titles (12-09, Zen: "humanize your title first" + "what if ppl don't know it blown up by volcano")
Plain question a curious person would ask, and the event named in plain words (volcano), not only "Pompeii".
| Set | Title | Thumb text |
|---|---|---|
| 1 (main) | Why Didn't People in Pompeii Run From the Volcano? | JUST SMOKE? |
| 2 | What If You Lived in Pompeii When the Volcano Blew? | WILL THIS WORK? |
| 3 | What Was It Like When the Volcano Buried Pompeii? | WHY STAY? / 18 HOURS LATER (v6) |

## Title check 12-09 (multi_ai --skip-codex: minimax, gemini-2.5-flash, qwen3.8, nemotron; glm timed out)
- "Why Didn't People in Pompeii Just Leave?" = best, human 7-9/10, no AI tells.
- "Actually" flagged by 3/4 as an AI crutch ("What would you actually do", "What was X actually like") -> already removed in the volcano titles.
- Kept idea: "Could a Pillow Save You in Pompeii?" for the pillow thumb. Rejected: "Why did 1,000 people refuse to leave" (number unverified; ~1,150 bodies includes those who tried to flee).

# v7 pairs (12-09, after study 3 thumbs + its separate title pass: D:/second-brain/research/channels/2026-12-09-thumbnail-study-3.md)
| Thumb (v7) | Text | Title | Pair type |
|---|---|---|---|
| A half-face (baker / ash cast) | 18 HOURS LATER | What Was It Like When the Volcano Buried Pompeii? | text = new fact (time) |
| B pillow close-up, rock incoming | PILLOW? | Could a Pillow Save You From a Volcano? | text = title squeezed |
| C grin + bread, volcano over shoulder | JUST SMOKE? | Why Didn't People in Pompeii Run From the Volcano? | text = the wrong belief |
Alt title from the Serious History "Your Life as ___" form (4.2M): "Your Last Day as a Baker in Pompeii" (pairs with A; the picture carries the volcano, title fails the plain-word stranger test on its own -> alt only).

# v10 set (12-09, Zen on v9: "need the word Pompeii")
| Thumb | Text | Title |
|---|---|---|
| v10 uneven split | POMPEII / +18 HOURS | What Was It Like When the Volcano Buried Pompeii? |
| v7 grin + volcano | JUST SMOKE? | Why Didn't People in Pompeii Run From the Volcano? |
| v7 pillow | A PILLOW? | Could a Pillow Save You From Pompeii's Volcano? (was "...From a Volcano?": no Pompeii) |
