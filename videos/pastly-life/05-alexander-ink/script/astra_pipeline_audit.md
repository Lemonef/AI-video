# Pastly Life — Hook + loop audit

**The pipeline optimizes for danger instead of curiosity, then rewards delaying the answer.** Zen's draft fixes both the subject and the reason to care in one sentence.

## 1. Why the AI hooks miss

Zen's draft has four connected elements:

**You’re Alexander’s soldier → you’re dying of thirst → Alexander pours away water → WHY?**

The danger makes the action incomprehensible. That contradiction creates curiosity.

Fable's “Fall asleep on this march and they leave you in the sand to die” creates danger, but tells us nothing about the water. It could open another desert episode.

| Pipeline rule | Failure it encourages |
|---|---|
| `03-hook.md:11–12` — “max stakes in the first 3-5 s”, “line 1 = death or a clock” | Writers hunt for the scariest available fact, even when unrelated to the premise. |
| `everyday-script.md:60–61` — rewind, intensify with a number or clock, myth-bust, promise | Too many compulsory moves in 25 seconds. The actual story gets crowded out. |
| `everyday-script.md:62` — “By 0:50: the mystery question out loud” | Permits 50 seconds before establishing curiosity. Stage 03 requires it by 0:20. |
| `topic-formula.md:24` — “Title = an open question” | Correct for packaging, but writers carry that vagueness into narration. The hook should reveal **what happened** and withhold **why**. |

There's also an enforcement problem. V1 skipped lint entirely, repeating the title-method failure. V2's D scored 9/9/9/8/9 despite unsupported water quantities. Astra caught another quantity problem in D2. Cross-check scores cannot substitute for hard acceptance criteria.

**Important:** Stage 03 line 16 already contains Zen's December 19 correction. It's the right direction, but buried beneath competing instructions.

Analytics supports prioritizing this fix. Episodes 01, 02 and 04 lost 55–67% before 0:45. Episode 03 lost 40%. This identifies the problem window, though it doesn't prove causation.

## 2. Loop spacing

Measured from script narration and planned beat timestamps, not rendered video.

| Episode | Open → payoff | Gap |
|---|---|---:|
| 02 Blackbeard | Why so calm? → powder-room plan | ~1,003 words |
| 02 Blackbeard | Who survives? → survivors identified | ~1,390 words |
| 03 Gold heist | Ten-day warning → arrests | ~830 words |
| 04 Pompeii | Why stay? → first reason | ~320 words |
| 04 Pompeii | Pillow question → improvised helmets | ~750 words |
| 04 Pompeii | Why stay? → final answer | ~1,360 words |

The culprit is explicit. `everyday-script.md:62` requires “open 2 loops (one paid in the middle, one in the last minute).” Rule 7 allows a re-hook that merely “points at” a loop. Rule 10 reserves the big payoff for the ending.

Fable repeats this exact mistake for ep05, scheduling the water explanation at **5:45–6:20**.

**Recommended trial limits:** first meaningful answer within 30–45 seconds, ordinary loops within 60 seconds, absolute maximum 90 seconds between substantive payoffs. A larger mystery can continue if each installment genuinely answers something.

## 3. Six pipeline changes

1. **Replace Stage 03 lines 7, 11–12 and 16:** “Open with YOU + immediate danger + the specific action that contradicts it. All three must belong to the same event.”
2. **Replace everyday rules 1–2:** “State the premise plainly first. Rewind, clock, intensifier and myth-bust are optional. Never delay the premise for them.”
3. **Add to Stage 03:** “Reveal WHAT happened. Ask WHY aloud within 15 seconds. No unrelated danger, secondary mystery or unsupported quantity.”
4. **Replace everyday rule 3:** “Pay the opening question meaningfully by 0:45. Open the next question from that answer.”
5. **Replace rules 7 and 10 and align Stage 04:** “Log each question, answer and elapsed seconds. Target ≤60s, maximum 90s. Reminders do not count. End with a callback or deeper consequence.”
6. **Add hard gate before cross-check:** “Reject any candidate failing facts or the one-breath test, regardless of reviewer scores.”

### The one-breath test

Read it aloud without visuals. In roughly 30 words, can a stranger identify **who I am, what threatens me, what someone did against expectation, and exactly what I want answered?** Four yeses required.

## 4. Ep05 hooks

**1. My pick**

> You're one of Alexander's soldiers. You're dying of thirst. And Alexander just poured a helmet of water into the sand. Why would he do that?

**2.**

> You're marching through the desert with Alexander, dying of thirst. Someone finally brings him water in a helmet. He pours it away. Why?

**3.**

> You're a soldier in Alexander's army. You could die of thirst out here. So why is your king pouring water from a helmet onto the ground?

All three pass 4/4, under 30 words, with one question and no invented scarcity. Attribute the account to Arrian 6.26 at the first payoff.

**Keep the pour. Cut everything competing with it.**
