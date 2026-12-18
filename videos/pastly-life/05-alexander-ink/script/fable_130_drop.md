# The "1:30 drop" on eps 01-04: second look (Fable, 2026-12-19)

_One-line purpose: exact retention values at 1:00-2:15 for the four long eps, what is said and shown there, the shared pattern, and what ep05 must do at 1:15-1:45. Written before reading `astra_130_drop.md`; section 7 compares._

**Sources.** Retention = `python D:/second-brain/tools/yt_stats.py video <id> --days 90 --md` pulled 12-19 (`audienceWatchRatio`, 100 buckets, 1 bucket = 1% of the video = ~6.2-6.5 s). Line times: ep01-03 from the render `timeline*.json` + `beats*.json` (they match the published chapter marks to the second); ep04 from per-beat VO word timings, corrected against the chapter marks and the frames (about +-3 s). Pictures: one frame every 5 s, 1:00-2:15, from the final MP4s (`C:/Users/user/AppData/Local/Temp/claude/159e0758e4dda8c6/d4cf4c81-8adf-4921-9ac6-4a355ed1cfd7/scratchpad/fable130_frames/`).

**Sample warning.** Curves are built from 39, 19, 15 and 11 viewers. One viewer = 2.6 / 5.3 / 6.7 / 9.1 points. The API cannot remove the owner's own views. A bucket can go UP when someone scrubs or rewatches (ep03 does this a lot). Everything below is a pattern across four tiny samples, not proof.

## 1. Exact numbers, 1:00-2:15

Viewers in brackets = ratio x curve viewers.

| Time (approx) | Ep01 Eiffel (39) | Ep02 Blackbeard (19) | Ep03 Brinks-Mat (15) | Ep04 Pompeii (11) |
|---|---|---|---|---|
| 1:00 | 28.2% (11) | 36.8% (7) | 40.0% (6) | 36.4% (4) |
| 1:07 | 30.8% (12) | 36.8% (7) | 40.0% (6) | 18.2% (2) |
| 1:14 | 25.6% (10) | 36.8% (7) | 40.0% (6) | 18.2% (2) |
| 1:20 | 25.6% (10) | 36.8% (7) | 26.7% (4) | 18.2% (2) |
| 1:27 | 20.5% (8) | 36.8% (7) | 53.3% (8) | 27.3% (3) |
| 1:33 | 23.1% (9) | **26.3% (5)** | 33.3% (5) | 18.2% (2) |
| 1:40 | 17.9% (7) | 26.3% (5) | 46.7% (7) | 18.2% (2) |
| 1:46 | **15.4% (6)** | 26.3% (5) | 40.0% (6) | 18.2% (2) |
| 1:52 | 20.5% (8) | 26.3% (5) | 33.3% (5) | 27.3% (3) |
| 1:58 | 20.5% (8) | 26.3% (5) | **20.0% (3)** | 27.3% (3) |
| 2:04 | 23.1% (9) | 26.3% (5) | 20.0% (3) | 27.3% (3) |
| 2:10 | 23.1% (9) | 26.3% (5) | 33.3% (5) | 18.2% (2) |
| 2:16 | 20.5% (8) | 26.3% (5) | 13.3% (2) | 9.1% (1) |
| later floor | ~18% (7) to the end | 21% (4) from 3:39 to the end | 7-20% (1-3) | 9-27% (1-3) |

Reading:
- **Ep01: real step.** 12 viewers at 1:07, 6 at 1:46, settles at 7-8. About 4-5 of the 12 people still watching leave between 1:12 and 1:50.
- **Ep02: real step, very sharp.** Flat at 7 viewers from 0:44 to 1:28, then 5 from 1:28-1:34 and flat until 3:33. Two people left inside one 6-second bucket.
- **Ep03: step is later, 1:45-2:00** (6 -> 3), with a second one at 2:10-2:16 (5 -> 2). The 27/53/33/47 zigzag before it is seeking, not leaving.
- **Ep04: no step at 1:30.** Two viewers are there at 1:07 and both are still there at 2:10. Its steps are at ~1:01-1:07 (4 -> 2) and ~2:10-2:20 (3 -> 1).

So "about 1:30 in all vids" is true for 2 of 4 (ep01, ep02), 15-30 s late on ep03, and not visible on ep04. The honest version: **in every ep some of the people who survived the hook leave somewhere between 1:05 and 2:15.**

Size check: the 0:00-0:45 loss is still 3-6 times bigger. Ep01 loses ~26 of 39 by 0:33 and ~5 more at 1:12-1:50. Ep02 loses 12 of 19 by 0:44 and 2 at 1:30. Ep04 loses 7-9 of 11 by 0:43.

Guess on where the owner's "1:30" comes from: the average view duration is 2:03 / 2:33 / 1:32 / 1:25 (API today). That number is a mean of "left in 15 s" and "watched 10 min"; it is not a place where people leave. Worth saying, because it makes the 1:30 problem look more uniform than the curves do.

## 2. What is said and shown at each step

### Ep01, 1:10-1:50 (12 -> 6 viewers)
| Time | Line | Picture |
|---|---|---|
| 1:03 | "Newspapers asked the same question every week. Is this thing still worth keeping?" | white card with banknotes, then cafe scene, label NEWSPAPERS |
| 1:10 | "Most people just read that, and moved on." | street scene, photo "PARIS, 1922" |
| 1:19 | "Victor Lustig read it, and saw a door open." | Lustig with newspaper, "A DOOR OPEN" |
| 1:23 | "Think about what he saw. Not a monument. A pile of iron, in the middle of a city, that people openly argued about keeping." | white card, black tower shape, "A PILE OF IRON" |
| 1:32 | "Every con needs a believable story. The tower was already telling one for him." | scene, big caption |
| 1:38 | "All he had to do was finish the sentence the newspapers had started." | same |
| 1:42 | "He was born in eighteen ninety, in a small town in Bohemia." | town panorama, "1890", "BOHEMIA" |
| 1:47 | "He spoke five languages. He looked like a diplomat. He never raised his voice." | white card, tiny figure, "NEVER RAISED" |

The low point (15.4%) sits on the birth line. The story reached its first interesting moment at 1:19 ("saw a door open"), then the narrator explains that moment three times (1:23-1:42) and restarts as a biography.

### Ep02, 1:28-1:34 (7 -> 5 viewers)
| Time | Line | Picture |
|---|---|---|
| 1:05 | "Here's why he's relaxed. Five months ago he took a royal pardon..." | pardon scene, then white card "ROYAL PARDON" |
| 1:14 | "He didn't stop. It's like getting caught speeding, promising never again, and doing two hundred on the drive home." | ship scene |
| 1:21 | "But the governor of North Carolina is his friendly neighbour. Your landlord is also your getaway driver. So who's going to come for him here?" | neighbours scene, hammock, "WHO" |
| **1:29** | **"Yes, the One Piece villain is named after him. This is the real one."** | old engraving portrait of Blackbeard |
| 1:34 | "What he doesn't know: one state over, Virginia's governor wants him dead." | oil portrait, "WANTS HIM DEAD" |
| 1:48 | "But wait. Blackbeard is the most feared pirate alive. So why is he sitting on a tiny boat with twenty men?" | white card "20 MEN ON A TINY BOAT" |
| 1:56 | "Rewind one year..." | white timeline card 1717-1718 |

The exit bucket is exactly the One Piece aside. It sits between a question ("who's going to come for him?") and its answer. The block before it has just finished answering "why is he so calm", the question asked at 0:45.

### Ep03, 1:45-2:00 (6 -> 3) and 2:10-2:16 (5 -> 2)
| Time | Line | Picture |
|---|---|---|
| 1:21 | "One guard can't remember his half of the code... his brain just... blue-screens." | vault scene, then white card HERO crossed out / TERRIFIED |
| 1:32 | [ASIDE] "You know when the cashier says 'enter your PIN'... That. But with six men in balaclavas staring at you." | white cards: faded figure, "? ? ? ?" |
| 1:41 | "You're standing there sweating into your woolly hat." | close-up scene |
| **1:45** | [YOU THINK] "We have a key, an inside man, a plan... and we're stuck on a forgotten password." | white checklist card |
| 1:51 | "Eventually you're through. You were promised cash. Lots of it. You open it up." | safe scene, white card "CASH?" |
| 1:57 | "It's not cash." / "It's gold. Around seven thousand bars..." | gold scene, pallet |
| **2:11** | [ASIDE] "...Somebody in Hong Kong is about to leave a one-star review." | white cards "£26,000,000", five stars crossed |

One story fact (the guard forgot the code) is said three times in 30 s, 1:21-1:51, mostly over white cards. Then the title's promise (cash -> gold) is paid at 2:00 and the next thing is an aside and a list ("And it keeps going...").

### Ep04, ~1:05 (4 -> 2) and ~2:10-2:20 (3 -> 1); flat at 1:30
| Time | Line | Picture |
|---|---|---|
| 0:58 | "The floor shivers... Again? That's the third time this week." | bakery scene, rattling cups |
| **1:05** | "Nobody looks up. Nobody stops kneading. Because here, the ground shakes so often that nobody bothers." | real photo of a Pompeii street beside a stickman |
| 1:15 | "Quick guess... a big city or a small town?" | blue QUIZ cards for 15 s |
| 1:28 | "Time's up... more street food than my entire neighbourhood." | flat cards, real photo of a food counter |
| 1:38 | [INTERRUPT] "Roman fast food. No drive-through. But honestly, close." | white card CLOSE ENOUGH |
| 1:43-2:13 | laundry urine jars, garum, graffiti, [INTERRUPT] "still the most relatable sentence in Latin" | flat colour cards |
| **2:19** | "Now the big question. Why would anyone stay? Reason number one..." | - |

From 1:05 to 2:19 nothing threatens "you" and the hook's question ("why didn't they run") is not touched: 74 s of town trivia with a quiz and three asides. With 2-4 viewers in the room this cannot be read from the curve; the script shows the same shape as the others.

## 3. The common pattern

Between 1:05 and 1:50, in all four scripts, **the first sequence ends and the narrator steps out of the story**:

| Ep | First sequence ends with | What comes next |
|---|---|---|
| 01 | 1:19 "saw a door open" | 20 s of explaining that line, then "He was born in 1890" |
| 02 | 1:21 "why he's calm" answered | pop-culture aside, new character, then "Rewind one year" |
| 03 | 1:21 the plan hits a snag | the snag restated 3 times with 2 asides, payoff, aside, list |
| 04 | 1:05 the tremor is waved away | quiz + 70 s of town trivia |

Three things are true at the seam in every ep:
1. **A small question has just been closed and no new one is open in the scene.** The viewer has a clean place to stop.
2. **The hook's promise has not moved.** Ep01 "the sentence" (paid 10:36), ep02 "two kinds of men walk away" (end), ep03 "ten days" (5:51), ep04 "three reasons" (first one 2:19). A viewer who gave it a fair minute has seen no progress toward what they clicked for.
3. **The voice changes from "this is happening" to "let me tell you about it"**: explanation, biography, trivia, aside. The picture often changes with it, from a full scene to a white text card (ep01 1:25, 1:50, 1:55; ep02 1:10, 1:50, 1:55; ep03 1:15, 1:25-1:35, 1:45, 1:55; ep04 quiz and flat cards 1:15-2:15). I did not count card density in the rest of each video, so the picture part is an observation, not a measured cause.

Also seen: a fourth-wall aside lands at 1:29 (ep02), 1:32 (ep03) and 1:38 (ep04). Ep01 has no aside and has the biggest step, so asides are not needed for the drop; they are one form of "stepping out".

After the step the curve goes flat for minutes (ep01 ~18% to the end, ep02 26% to 3:33 then 21% to the end). So the people leaving at ~1:30 are the last "undecided" viewers: they passed the hook, sampled the first real stretch, and decided.

## 4. Root cause, ranked

| # | Cause | Confidence | Why |
|---|---|---|---|
| 1 | **Seam at 1:05-1:50: the opening sequence closes its small loop and the script switches to explain / biography / trivia / aside with no open question carried across** | Medium (same shape in 4 scripts, step visible in 3 curves, 9-10 viewers in total) | Section 2, line by line |
| 2 | **No part-payment of the hook's promise in the first 90 s** | Medium-low | True in 4 of 4 scripts; cannot be separated from cause 1 with this data |
| 3 | Aside or repeat placed between a question and its answer (ep02 1:29, ep03 1:32-1:45) | Low-medium | Exact bucket match on ep02 (2 viewers); ep01 drops without any aside |
| 4 | White explain cards replacing the scene in this window | Low | Seen in frames; not compared with the rest of the video |
| 5 | Part of the "1:30" is the average-view-duration number, not an exit point | Medium that it shapes the impression; the steps in section 1 are still real | Ep04 has no step at 1:30 at all |

What it is NOT: the jokes as such (ep01 has none and drops most), or a fixed YouTube behaviour at 1:30 (ep02 is flat for 44 s before it and 2 minutes after it; the exit is tied to a line, not a clock).

Priority stays: first 45 s first (it costs 3-6 times more viewers), this seam second.

## 5. Five script rules for ep05

1. **No seam between 1:00 and 2:00.** The scene running at 1:00 is the scene running at 2:00: same place, same "you", DAY counter on screen. First change of time or place no earlier than ~2:05, and only as the answer to a question already asked aloud.
2. **Close one, open one, in the same breath, by 1:35.** The first part-payment of "why did he pour it out?" lands at 1:20-1:35, and the next sentence opens the question that carries to ~2:05. Never end a beat on an answer.
3. **Nothing from outside the story at 1:15-1:50.** No aside, joke, quiz, modern comparison, "by the way" or source note. Joke 1 goes at ~1:00-1:10 right after its reveal, or after 1:50. Never between a question and its answer.
4. **Say each fact once.** In 1:00-2:00 every line changes the situation or changes what "you" know. No "think about what that means", no restating a snag (ep03 said it three times), no "born in / years earlier / the city had".
5. **Picture stays in the scene at 1:15-1:45.** Full-colour scene with "you" in it; no white explain card, no portrait, map, date or name card; at most one text overlay (the guess icon being crossed out).

Check in the timed script: mark 1:00-2:00 and fail the draft if it contains a line that breaks rules 1-5. After upload read ep05 at 1:07 / 1:33 / 1:52 against ep01 31/23/21, ep02 37/26/26, ep03 40/33/33, ep04 18/18/27 (small numbers; a pattern over several eps, not one result).

## 6. Ep05 at 1:15-1:45

Against the two plans:
- `fable_audit.md` section 6 already stays in the desert and part-pays BIG at 1:35-1:50. Changes: pull the part-payment forward to ~1:22-1:35 so it sits on the danger window; move joke 1 from ~1:10 to ~1:02 (straight after the wagons) or drop it to ~1:55; make sure "problem one: the sand" is told as things you do, not as a numbered list.
- `astra_beat_sheet.md` leaves the desert at 0:45 for the Hyphasis, a year earlier, and stays there until 3:00. That puts a time jump, a year (326 BC), a new place and a new named man (Coenus) inside 0:45-1:45, and the water question is not touched again until 5:15. It is the ep02 "Rewind one year" shape, earlier. Its guess game ("who finally stops Alexander?") is a good device, but it guesses at a different story from the one the viewer clicked. If the Hyphasis stays, it belongs at ~2:05 as soldier talk on the march (fable section 6), not at 0:45.

Proposed window (wording is a draft for the owner to say his own way; facts: Arrian 6.25 wagons and horses, 6.26 Alexander on foot and thirsty):

| Time | Said | On screen |
|---|---|---|
| 1:02-1:15 | Wagons are gone, so nobody carries the sick. The horses start "dying of heat". Nobody asks what's for dinner. (joke 1 here if kept) | Night march, broken wagon burning as firewood, DAY 5 / 60 |
| 1:15-1:22 | "You look up the line for the king's horse. There isn't one." | Your eye-line along the column; an empty saddle-cloth, no rider |
| 1:22-1:32 | "He's walking. Same sand. Same thirst. So guess one, the hidden water... no." | Alexander on foot among the men; the first of the three guess icons is crossed out in the corner |
| 1:32-1:40 | "Which is worse. Because if he's as thirsty as you, that helmet was his drink too." | Close on his cracked lips, then the helmet from the hook for one second |
| 1:40-1:48 | "Two guesses left. And tonight the man next to you sits down. Just for a minute." | Your friend lowering himself onto the sand; the column keeps moving; DAY 10 / 60 |

What this does: pays something at 1:22-1:32, makes the hook question bigger at 1:32-1:40, and opens the next danger at 1:40 before the first one cools. No card, no date, no aside in the window.

## 7. Where I disagree with astra_130_drop.md

Agreement first: same headline (no universal 1:30 cliff; at ~1:30 every ep steps out of the story), same reading of ep02's One Piece line, same "answer that opens the next question" principle, jokes ranked low.

| # | Astra says | What the exact data / files show |
|---|---|---|
| 1 | Ep01 is flat 18-23% across 1:15-1:45; "the major damage already happened by 0:33" | Ep01 has the **largest** step of the four here: 30.8% (12 viewers) at 1:07 -> 15.4% (6) at 1:46, low point on "He was born in eighteen ninety". The review's "flat 18-23%" skipped the 26-31% shelf at 0:35-1:12. So ep01 is evidence FOR the seam, not a neutral row |
| 2 | Ep03 "27% at 1:30", falls "40% -> 13% around 1:45-2:15" | 27% is one bucket at 1:20 between 40% and 53% (seeking noise). The real steps are 6 -> 3 viewers at 1:45-1:58 (the third restatement of the forgotten code, white checklist card) and 5 -> 2 at 2:10-2:16 (the one-star-review aside after the gold reveal) |
| 3 | Ep04: 18% flat, two viewers stay | Correct at 1:30, but there are 4 viewers at 0:49-1:01 and the loss to 2 is at ~1:05, and 3 -> 1 at 2:10-2:20. Still unreadable at n=11 |
| 4 | Cause 1 confidence "High" | 9-10 viewers across four videos, owner views included. Medium at most. The script pattern is solid; the causal link is not |
| 5 | Ep02 1:30 picture is a "white trivia card" | The frame at 1:30 is the old engraving of Blackbeard (a scene break of a different kind: real artwork, narrator talking to the audience). Small point, I sampled every 5 s so a brief card may exist between frames |
| 6 | Put the Hyphasis refusal at 1:15-1:45 (Coenus, "eight years", the river) | This is my main disagreement. It breaks Astra's own rule 3 spirit and my rule 1: a jump a year back to another country at 0:45, a new named man at 1:27, and the reveal at 1:40 answers "who stops Alexander?", a question the viewer did not click for. The helmet question then waits until 5:15. That is ep02's "Rewind one year" (1:56) and ep04's "Rewind one day" (0:22) again. A viewer deciding at 1:30 whether the water question will be answered sees a different story |
| 7 | Rule 2 "a real answer every 30-60 s" | Agree on direction; I would not adopt the number. Nothing in four curves this small can set an interval. The measurable rule is "never close a question without opening the next in the same beat" |

What I take from Astra: the line "So how does going home leave you dying in a desert?" is a strong carrier question. In the desert-first order it becomes the question asked at ~1:55-2:05 that the Hyphasis flashback then answers.

Open decision for the owner (not settled by data): desert-first with the three guesses (fable section 6) or Hyphasis-first (Astra). My recommendation is desert-first; a 60-second scratch-VO test of both openings on two or three people would settle it faster than analytics can.
