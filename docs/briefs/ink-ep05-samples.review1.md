# Review round 1 (12-20): Sol FAIL + Opus FAIL. Apply ALL blocking fixes from both, plus the nits, in ep05_make_scene_briefs.py, then rerun it.

## Codex Sol

1. **`ep05-s02-spill.md`: the crop conflicts with the action.** Head out of frame makes “gaze down” unverifiable; “away from his mouth” can pull the head back into view. **Fix:** replace those cues with: “Camera at standing soldier eye height, tilted down. Crop from lower cuirass to sandals; head and mouth remain outside frame. Both gloves hold the tilted helmet at waist height, upper centre, pouring outward.” Remove gaze from this brief’s rejection criteria.

2. **`ep05-s01-shield.md`: the medium crop competes with ground detail.** Head-to-knees at 72% leaves the generator guessing how to show a pebble beside the shield’s low edge without widening the shot. **Fix:** remove the foreground pebble requirement here; retain the pebble in the pour close-up. State: “Lower legs and sandals outside frame; shield rests against the visible thighs.”

3. **Both sheet briefs: prop rules are ambiguous.** Alexander says “No shield” followed by “Sling the shield on the back”; neither sheet identifies precisely which poses contain the helmet. **Fix:** remove the shield sentence from Alexander’s sheet. Explicitly assign the helmet to Alexander’s receive/inspect/turn/pour/return poses and the soldier’s run-carrying/study-reflection poses; add “No helmet in other cells.”

4. **Scene references establish identity, but do not explicitly enforce sheet approval first.** The script writes briefs in order; it does not execute or gate scene generation. **Fix:** add to each scene’s Steps: “Run only after the referenced master sheet exists, passes its gate, and has passed visual review. Stop if unavailable; do not generate without it.”

5. **The sample review omits the stage’s comparison-together gate.** Individual inspection can repeat the documented layout/prop failure. **Fix:** add a batch instruction to display all three scene samples together beside the approved ep04 images and check distance, pose, prop placement and colour before bulk approval. This needs a separately authorized contact-sheet output if saved.

Apply corresponding changes in `ep05_make_scene_briefs.py` so regeneration preserves them.

Non-blocking nits:

- Counts and medium/wide/close scales are explicit; story states correctly distinguish before-pour, before-handoff and active pour.
- None of the five PNG output paths matches its protected patterns, checked with `fnmatch`.
- Alexander on foot agrees with [Arrian 6.26](https://topostext.org/work/205). Dress and helmet present no obvious historical blocker at this stylization level.
- The approved scene references and style-only instructions address the stage’s rejected flat-card-style failure. No files changed.


## Claude Opus (verifier)
1. s02-spill crop contradicts itself. SHOT -> "CLOSE, camera at soldier eye level angled down, exactly one figure, Alexander just right of centre, framed from waist to sandals at 80% of frame height, his head and shoulders out of frame above the top edge." Action -> "Both gloves hold the helmet at waist height at the top edge, tipped outward away from his body." Pebble "on the sand in front of his sandals, in the lower fifth of the frame". Drop "gaze down". s02 only: a headless costume variant (no diadem) and a limb-only people cue ("thin solid BLACK stick legs and arms, white cartoon gloves, brown leather sandals"). Show only the cloak's lower hem.
2. s01-shield story time is wrong: the VO is after the pour ("just poured"). Replace "Before the pour." with "Moments after the pour, at the same spot." Add a fresh small dark wet patch on the sand. Pose: "shoulders squared, chin lifted, swallowing hard". Eyes up and right, toward off-frame Alexander.
3. s01 pebble/shield geometry is impossible. Pebble: "A single flat black pebble lies on the sand by your feet, below the shield, in the lower-left foreground." Merge with Sol #2: the crop must show the feet, or drop the pebble from s01. Pick one: drop the pebble from s01 (Sol) and keep the wet patch only if the feet are visible; otherwise drop it as well.
4. s03-relay: the two men can't share one helmet from those positions. SHOT -> "WIDE at soldier eye level, exactly two runners side by side in full stride moving right, just right of centre, shoulders almost touching; nearer man 28% of frame height watching the path, partner half a step behind at 25% looking down at the helmet between them." Make the water "a bright rim of water".
5. s03 runners would be drawn as YOU. Label the soldier ref "BODY STYLE ONLY (stickman build and line weight; these are NOT the same man)". Dress: "Two other light-armed infantrymen, nearer in a sand tunic, partner in a faded blue-grey tunic, no waterskin, no shield, bare heads." Delete "Use the soldier sheet for infantry build and dress." In POSES["soldier"], replace "kneel at rock seam", "run carrying helmet" and "study reflection in helmet" with "watch runners approach", "lean on shield", "look up the line".
6. Sheets don't actually run first: context_files only feed the reviewer, and missing files are skipped silently. Add to every scene's Steps: "Run only after the referenced master sheet exists, passed its gate and Zen's review. If any reference file is missing, stop and report; do not generate."
7. Nits: emit "Sling the shield..." only for the soldier. "scene master sheet" -> "character master sheet". Reorder the helmet prop line ("Only in helmet poses, use this helmet: ..."). Replace all-caps "YOU" with "the viewer-soldier" (lettering risk). Assign the helmet explicitly to Alexander's receive/inspect/turn/pour/return cells; "No helmet in other cells." (Sol #3).
8. Sol #5 (contact sheet): add a line to each scene Done: "after all 3 samples exist, they are viewed together beside the ep04 style images (distance, pose, prop corner, colour)". Claude does this; no saved file needed.
Leave the plan_check at VERDICT: PENDING. Do not commit (Claude commits after re-review).
