# Brief: ep05 (Alexander) shot plan script

Write `D:/AI-video/tools/ink/ep05_shot_plan.py`, run it, and leave the output `D:/AI-video/docs/briefs/ink-ep05-shots.plan.md`. Do not commit.

## Inputs (read these first)
- Spoken lines: `D:/AI-video/videos/pastly-life/05-alexander-ink/assets/vo/script_vo.md`. There are 88 beats, b1..b88, in 7 acts.
- Full script with section headings and loop notes: `D:/AI-video/videos/pastly-life/05-alexander-ink/script/ep05-script.md`.
- The model to copy: `D:/AI-video/tools/ink/ep04_shot_plan.py` and its output `D:/AI-video/docs/briefs/ink-ep04-shots.plan.md`. Keep the same structure: a PLAN string of rows `beat | kind | background-or-file | what is seen | state`, kinds S/P/E/I/W, and timings read from the beat wavs.
- Wavs: `assets/vo/b1.wav..b88.wav` may not exist yet, because the voice is still recording. If they are missing, estimate the duration at 150 wpm from the beat text and mark the plan `TIMES ESTIMATED`. The script must switch to real wav durations automatically once they exist.
- Style rules: `D:/second-brain/skills/pastly-explainer/reference/style.md` and `.../reference/explain-cards.md`. Also read `.../stages/06-cards-scenes.md`.

## Episode rules (hard)
1. **No E or I cards before 2:00** (about b1..b17; use the computed time). Only S scenes, P real pictures and W big words there. Reason: all 4 earlier episodes lost viewers when the story stepped out at about 1:30.
2. Story POV = an ordinary soldier in Alexander's army ("you"). Scenes show what that soldier sees.
3. Jokes are b10, b30 and b41. Each may get an I card, but b10 sits before 2:00, so it must be a scene or W.
4. b69-b88 is the climax: helmet staccato. One picture per short line, with a slow push-in. No joke cards in b45-b68 (deaths, flood).
5. Real pictures (P), named, so a later step can source them: the Arrian manuscript page or bust, a Gedrosia/Makran desert photo, the Hyphasis/Beas river, a Coenus or Alexander coin/bust, the Makran coast. Flag any stretch over 75 s without a P.
6. Cut pace: a new picture every 3-4 s (WORDS_PER_SHOT 9, as in ep04).
7. Recurring objects: the helmet (bronze, Greek), the water, the mules, Alexander walking (no horse), the tent. The same character look throughout: Alexander = stickman with a red cloak plus a simple crown/diadem band. The soldier "you" = stickman with a round shield.
8. List every distinct S scene at the end with an id `s<NN>-<slug>`, a camera distance (wide/medium/close) and the number of people. Spread the distances; never 3 of the same in a row.

## Done =
- The script runs: `python tools/ink/ep05_shot_plan.py` from D:/AI-video, exit 0.
- The plan md has one row or more for each of the 88 beats, a time column, a scene list and a photo list.
- The script prints a self-check: the E/I rows before 120 s (must be 0), the longest gap without a P, and the scene distance runs.

## Revision 1 (Claude review 12-20): too many scene drawings
The first run planned 127 distinct S scenes. ep04 shipped with 24 scenes, 21 photos, 41 explain and 23 interrupt cards (see ink-ep04-shots.plan.md). Codex draws about 25 pictures per 5 hours, so 127 is not buildable.
- **Cap distinct scene drawings at 28.** Reuse each one 2-5 times with a different camera move or crop (push-in, pan, close crop on a detail), as ep04 b3 did ("three camera moves" on one scene). Write the move in the "what is seen" column, and mark reuses `same` in the state column.
- **After 2:00, carry more of the load with E and I cards** (maps, counts, the 3 options, timelines, the Nearchus "seven survivors" idea, the 60-day crossing). ep04's mix is the guide. Before 2:00 it stays S/P/W only.
- Keep all the other rules. Add to the self-check: the distinct scene count (must be ≤ 28) and the reuse count per scene.
