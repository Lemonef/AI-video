# Review round 2 (12-20): Sol PASS, Opus FAIL. Apply everything below, then rerun both generators. Do not commit.

## In tools/ink/card_briefs/ep05_make_scene_briefs.py
1. s01 pose shows the answer too early (s01 is used at b1, b5 and b85, before "They look better"). Keep "Moments after the pour, at the same spot." Replace the pose with: "The viewer-soldier sags over the shield, shoulders slumped, cracked lips, swallowing hard, eyes up and right toward Alexander off frame." Costume: "left arm hanging, shield strap still on the forearm", so the shield cannot be drawn twice or floating.
2. s02 geometry: in SHOT, "at 80% of frame height" -> "at 65% of frame height, sandals just above the lower fifth". In the action, "at the upper centre of the frame" -> "fully inside the frame, rim and lip included, with clear space between the helmet and the top edge".
3. Scene Steps: replace "passes Zen's visual review ... approval is unavailable" with a check the builder can run: "Run only if the referenced master sheet PNG exists and is committed on main (git ls-files lists it). If any reference file is missing, stop and report. Do not generate."
4. Soldier sheet: drop the spear from "hurry uphill with spear" (no spear in the costume).

## In tools/ink/ep05_shot_plan.py (then regenerate the plan md)
- b70 s01 move -> "Your knuckles at the shield edge."
- b5 -> "Slow push from the shield to your swallow."
- b80 s02 move -> "Wrists turning the helmet outward."
- The s01 scene-list composition drops "beside a black pebble".
- b72 s03 move "Full stride from the waist up" -> "Slow push toward the two runners."
- b85 s03 note -> "The two runners, split rock at left."
- b70 "Distant silhouettes against a blank horizon" -> a note that fits a full set (e.g. "Far ridge line, the file small on it").

## In videos/pastly-life/05-alexander-ink/script/ep05-script.md (picture notes only, never the spoken '> ' lines)
- Beats 1-2 picture notes: "gold-helmeted Alexander" -> bare-headed Alexander in a red cloak with a white diadem band. "three light-armed stickmen ... pouring it into a helmet as they reach him" -> "two light-armed runners carrying the helmet of water to him". Verify afterwards that the '> ' lines are byte-identical.
