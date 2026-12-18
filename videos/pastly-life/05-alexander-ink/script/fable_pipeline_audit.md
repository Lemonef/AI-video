# Pastly hook + loop pipeline audit (Fable, 2026-12-19)

Read-only audit. Times are script-header times (estimates, not render timing). Max-gap numbers are my judgement, not tested on viewers.

## 1. Root causes

**A. The gate checks line 1, not the premise.** Stage 03 header: "Gate: hook lint (line 1 = death or clock, true; twist raises tension)". My rejected hook passed it perfectly: "Fall asleep on this march and they leave you in the sand to die" is a true death in line 1. It is also the wrong death (sleep, not thirst), so line 1 was a side storyline. I ranked it #1 for "Line 1 is a concrete way to die, every line sourced": I scored rule-compliance and sourcing, never "does the viewer know the premise yet". The pour came at line 5 of 6, about word 50; ep01/02/04 have lost 38-45% by 0:12.

**B. "Twist raises tension" + "hook (0:00-0:20)" make writers build up to the act.** Every AI hook (v1, v2, mine) tells it in order: thirst, water found, carried, pour, question. A 20-second slot gets filled (mine: ~60 words). Zen's draft is 26 words and the act is inside the first sentence.

**C. No rule asks for the contradiction.** Zen's sentence = who + danger + BUT weird act + question. The rules ask for role, stakes, death, clock, question; never "but".

**D. Too many stacked rules, some conflicting.** About 14 demands on 20 seconds, each a patch from one failed ep:
- everyday-script rule 1: `then "rewind to <place/year>"` at 0:03-0:12, and in the same rule "no backstory before 0:45".
- rule 2: "what the viewer will understand by the end" (a promise) vs stage 03 "The hook ENDS on the one question".
- rule 3: "By 0:50: the mystery question out loud; open 2 loops" vs stage 03 "no second storyline".
- hook/SKILL (a Thai TikTok skill): "Hook lands within 6 s", "compare them privately (Claude, no A/B menu for Zen)" vs "Zen picks 1 of 3".
- SKILL.md says "a rule that repeats becomes a GATE, never another sentence"; stage 03 got another sentence on 12-12, 12-18 and 12-19.

**E. Checkers already know the story.** multi_ai_check legs saw the facts header and scored craft (D got 9s). Nobody reads cold. I also leaned on frame 1 (frozen pour) to carry the premise; Zen judges text.

**F. Options vary the wrong thing** (soldier / Alexander / narrator), so two of three are off-brief by design.

## 2. Loop spacing (measured from script ledgers)

| Ep | Loop | Opens | Closes | Gap |
|---|---|---|---|---|
| 02 | L1 why so calm | 0:00 | 8:05 | ~8:00 |
| 02 | L2 who walks away | 0:00 | 10:40 | ~10:30 |
| 03 | L1 how long do you last | 0:00 | 6:30 | ~6:20 |
| 03 | L2 where did the gold go | 0:00 | 9:00 | ~8:50 |
| 03 | L3 vault door | 1:15 | 2:05 | ~0:50 |
| 04 | L1 why didn't they run | 0:18 | 10:00 (parts 2:20, 6:30) | 9:40; parts 2:00 + 4:10 |
| 04 | L2 pillows | 0:40 | ~5:45 | ~5:00 |
| 04 | "third one is a trap" | 0:15 | 6:30 | 6:15 |
| 04 | tremor thread | ~1:00 | 8:00 | 7:00 |

Average view is 1:32-2:33. Only two mini-loops (ep02 L3, ep03 L3) closed before the average viewer left. Viewers never see us pay.

Cause: everyday-script rule 3 "one paid in the middle, one in the last minute", rule 6 "pay it near the end", rule 9 (3/4 turn), rule 10; and move 14 lets a re-hook only "point at" a loop. No rule sets a maximum gap.

Suggested max: first real payoff by 0:45; every side loop closes within 90 s; the big loop gets a real piece of the answer at least every 90 s.

## 3. Fixes (6)

1. **Replace** stage 03 Gate line and all Rules bullets with:
   "Write the premise first: You are WHO + the story's own DANGER + BUT the weird act + the thumbnail's QUESTION, 30 words or fewer. That is the start of the hook. Anything else comes after it, 15 words max. Old rules: archive."
2. **Delete** "line 1 = death or a clock" (stage 03, everyday-script rule 1). **Add:** "The danger is the one on the thumbnail. No other death, no side detail before the act."
3. **Delete** from rule 1 `then "rewind to <place/year>"`; from rule 2 the "what the viewer will understand by the end" promise.
4. **Replace** rule 3 with: "One big question. Side loops close within 90 s. First payoff by 0:45. The big loop gets a true part-answer every 90 s. The loop ledger has a Gap column; any gap over 1:30 fails." Change move 14 "pays ... or points at" to "pays".
5. **Replace** the hook/SKILL lint + score cross-check with the cold read below.
6. **Options rule:** role is locked before stage 03; the 3 options differ in wording only. If Zen wrote a draft, it is option 1, changed only for facts.

**The 1-breath test (before Zen sees anything):**
- Count: the question mark arrives by word 30.
- Cold read: a fresh agent gets only those words (no title, no facts) and must answer who am I / what is killing me / what strange thing happened / what question am I waiting on. Any "not said" or wrong answer = fail.

Both parts are scriptable (playbook: repeated job = script).

## 4. Three ep05 hooks (soldier POV)

Fact note: Zen's "all the water" is not in Arrian (a helmetful from a small spring), so it is "water".

1. "You're one of Alexander's soldiers. You're about to die of thirst. But he just poured water into the sand. Why did he pour it out?" (25 words)
2. "You're a soldier in Alexander's army, and you're dying of thirst. Some of the men find water and carry it to Alexander. He pours it on the ground. Why?" (29 words)
3. "Alexander the Great just poured water into the sand. You're one of his soldiers, and you're about to die of thirst. Why did he pour it out?" (27 words)

Optional tail for any of them (sourced, Arrian 6.26): "He's as thirsty as you are."

**Cold read, run today (Claude haiku, fresh agent per hook, text only):**
| Hook | Who | Danger | Act | Question | Result |
|---|---|---|---|---|---|
| My old N-A, first 30 words | soldier | "left in the sand" | not said | not said | FAIL |
| 1 | yes | thirst | poured water into sand | why did he pour it out | PASS |
| 2, first draft ("carry it to him") | yes | thirst | reader thought YOU poured it | wrong | FAIL, fixed by naming Alexander |
| 2 as above | yes | thirst | Alexander poured it out | why | PASS |
| 3 | yes | thirst | yes | yes | PASS |

One reader per hook, same model family as the writer: it catches unclear text, it does not prove viewers stay. My pick: 1 (it is Zen's sentence with one fact fixed).
