# Survival-odds meter: punch-in zoom + rising/falling SFX (ep02)

Owner ask (2026-11-29): "I want some short to zoom in onto the survival rate or smt and have the increase or
decrease sound effect". The meter (`DoodleMeter`, top-right sticker) changes value 54 times in the ep02 full
cut; today it only tweens silently over `METER_TWEEN` (18 f).

**Revised 2026-11-29 per owner: "not always bro just like sometime only when it critical or when it important".**
Only CRITICAL changes get the zoom and the sound; every other change stays exactly as today (plain tween, silent).
The earlier per-change sticker pop and per-change chime are dropped.

## What the viewer gets

| Change kind | Picture | Sound |
|---|---|---|
| CRITICAL change (rule below) | whole frame punches in on the meter, holds while the number moves, eases back | `meter_up` (two rising notes) or `meter_down` (falling slide) + a short `meter_punch` whoosh, at the shot's f0 |
| any other change | plain tween, as today | nothing |
| no change | nothing | nothing |

CRITICAL = any of:
- `|value - from| >= PUNCH_DELTA`, `PUNCH_DELTA = 2 * METER_MAX / METER_CELLS = 20`: two meter cells (`METER_CELLS = 10` in doodle.tsx; change together).
- the FIRST crossing into the danger zone (`from > METER_DANGER >= value`, and no earlier shot crossed): the moment it first turns red. The meter opens at 12 (already red), so that opening is not a crossing; later re-crossings stay quiet.
- the bar drops onto the floor (`value <= PUNCH_FLOOR < from`), `PUNCH_FLOOR = METER_MAX / METER_CELLS / 2 = 5`: half a cell.

On the current shot list that rule picks 6 of the 54 changes (495 12->35, 7548 30->25, 13141 8->5, 16447 10->5,
17041 5->60, 17657 60->40), under one a minute. A gate also caps punches at a quarter of all changes.

## Timing (all frames derive from METER_TWEEN)

```
f0          +6            +18 (tween ends, number lands)   +24
|--ease in--|------hold----|----ease out----|
PUNCH_IN = METER_TWEEN/3   hold to METER_TWEEN   PUNCH_OUT = METER_TWEEN/3   PUNCH_FRAMES = 24 (0.8 s)
```
A punch also needs room after it, so a CRITICAL change only punches when the shot lasts at least `2 * PUNCH_FRAMES` (48 f); a shorter shot stays quiet. All 6 critical shots are long enough today.

## Geometry (single source = the Python METER_BOX mirror)
The generator (`add_meters`) writes `meter.punch = [scale, fx, fy]`:
- `(fx, fy)` = the centre of `METER_BOX` (make_ep02_min1_shots.py, mirrors DoodleMeter).
- `scale = PUNCH_FILL * STAGE_W / box_width`, with `PUNCH_FILL = 0.4`: at its peak the sticker fills two fifths of the frame width (about 1.4x).

The renderer applies it with the same clamped focus math as `Camera`, refactored into one shared helper so the stage edge is never exposed. The meter sits in the corner, so the clamp pins the top-right corner and the sticker stays fully in frame.

What the punch wraps: the plate layer (outside any `cam`, so the two clamped transforms compose and the inner layer still fills the stage) and, through a second wrapper with the same transform, the meter. The vignette, the watermark and the chip stay screen-steady (the vignette is a screen effect; scaling it would look like it moves). Order: punched layer, vignette, punched meter, watermark, chip.

Clamp check (scale 1.4, METER_BOX centre near x 1650, y 80): `tx` clamps to `STAGE_W*(1-s)` = -768 (right edge pinned) and `ty` to 0 (top edge pinned), so the scaled sticker lands inside the frame. A gate recomputes this for every punched shot.

## No overlay under a punch
While the frame is punched in, any overlay (text, tag, circle, crossout, card widgets...) would be blown up and cropped. So on a punched shot, every element except `sprite` (cast figures are part of the scene) gets `at >= f0 + PUNCH_FRAMES`. Elements are per shot and start at or after f0, so nothing is already on screen when the punch starts. The generator delays them; a gate checks it. Today's tags start 10-20 f after f0, so each one slips by under half a second.

## Sound
- `tools/ink/make_meter_sfx.py` synthesises three procedural, licence-free clips with ffmpeg `aevalsrc`, the same way `tools/pipeline/sfx.py` makes pop/tick. Output goes to `videos/pastly-life/02-blackbeard-ink/assets/sfx/`, which is gitignored. The script is committed; the wav files never are.
  - `meter_up.wav`: two short soft bell notes, the second a fifth above, under 0.35 s.
  - `meter_down.wav`: a falling sine slide, under 0.4 s.
  - `meter_punch.wav`: a band-limited noise whoosh that swells over PUNCH_IN and tails off by the hold's end, under 0.6 s.
- Cue spacing: cues are the punched shots only; the closest two are 594 f apart and the longest clip is under 0.6 s (18 f), so cues never overlap. A gate asserts the minimum cue gap exceeds the longest clip.
- `InkEp02Full` gains `<MeterSfx parts=.../>`. It walks the shots and emits `<Sequence from={f0}><Audio .../></Sequence>` (chime + whoosh) per PUNCHED meter only, so the cue list is read from the shots (self-measuring) and never kept by hand.
- Volume is a named constant `METER_SFX_VOLUME`. `tools/ink/meter_sfx_loudness.py` sets and checks it: for every cue it measures the voice peak in a +-2 s window of master.wav and the scaled SFX peak, and requires the SFX to sit at least 6 dB under the voice at every cue (not one sample cue).

## Gates (written before the build, protected)
- `tests/ink/ep02-meter-punch.test.mjs` covers the pure helpers in meter.mjs: the punch envelope is 0 at f0 and at or after PUNCH_FRAMES, and 1 on [PUNCH_IN, METER_TWEEN]; isBigChange follows the CRITICAL rule incl. the first-crossing flag; meter.mjs exports no POP / meterPop; the constants derive from METER_TWEEN and METER_CELLS.
- `tests/ink/ep02_meter_punch_check.py` covers full.json:
  - punch is set if and only if the CRITICAL rule holds and the shot lasts at least 2 * PUNCH_FRAMES;
  - the scaled METER_BOX (after the clamp) lies fully inside 1920x1080;
  - a punched shot's chip, if any, is not top-right;
  - the minimum gap between cues exceeds the longest SFX clip;
  - scale is in [1.25, 1.7] and the focus is the METER_BOX centre;
  - no non-sprite element starts before f0 + PUNCH_FRAMES on a punched shot;
  - the SFX script, run into a temp dir by the check itself (so a fresh clone passes), produces 3 non-empty wavs within their length limits;
  - `InkEp02Full` mounts `MeterSfx`, and MeterSfx keys its cues on `meter.punch`;
  - meter.mjs has no POP / meterPop.
- Existing gates stay green: the lint baseline, the cardfix2 and plates checks, the node polish/cardlib tests, and tsc.

## Constants
`METER_MAX = 100`, `METER_DANGER = 25`, `METER_TWEEN = 18` (meter.mjs, existing). New: `PUNCH_DELTA = 2 * METER_MAX / METER_CELLS`, `PUNCH_FLOOR = METER_MAX / METER_CELLS / 2`, `PUNCH_IN = PUNCH_OUT = METER_TWEEN / 3`, `PUNCH_FRAMES = METER_TWEEN + PUNCH_OUT`, `PUNCH_FILL = 0.4`. JS lives in meter.mjs; the Python generator mirrors it beside each constant, and a gate compares the two.

Cross-check 2026-11-29 (free legs gemini, groq, openrouter, cohere) applied: short-shot rule, no pop+punch stacking, screen-space vignette, all overlays delayed, clamp and chip gates, cue-gap gate, per-cue loudness, self-contained SFX gate. Rejected: dynamic ducking and per-cue gain (one measured constant passes at every cue or the build fails), mid-shot changes (the meter is one value per shot).

## Out of scope
Other episodes (ep01 compositions untouched), the meter's look, the voice mix, and new meter values.

## Verify after merge (main session)
- Stills at f0, f0+6, f0+18 and f0+24 of three punches (495 up, 7548 red entry, 13141 floor); read them.
- A 720p clip around 7548 with audio, plus a loudness measurement for the volume constant.
