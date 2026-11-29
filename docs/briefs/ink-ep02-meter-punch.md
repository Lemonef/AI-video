---json
{
 "id": "ink-ep02-meter-punch",
 "type": "creative",
 "risk": "high",
 "repo": "D:/AI-video",
 "gates": [
  "python tools/ink/ep02_full_shots.py --draft",
  "python -I tests/ink/ep02_lint_baseline.py",
  "python -I tests/ink/ep02_meterpunch_diffgate.py",
  "python -I tests/ink/ep02_cardfix2_check.py",
  "python -I tests/ink/ep02_plates_check.py",
  "node --test tests/ink/ep02_polish_check.test.mjs",
  "node --test tests/ink/ep02-meter-punch.test.mjs",
  "python -I tests/ink/ep02_meter_punch_check.py",
  "python tools/tsc_in_worktree.py",
  "node --test --test-skip-pattern=icons.tsx.changes.ONLY.by.the.IconName --test-skip-pattern=timing.unchanged --test-skip-pattern=content-fitted.sheet --test-skip-pattern=existing.scene.plate --test-skip-pattern=sprite.words.cards.became tests/ink/cardlib.test.mjs tests/ink/cardlib2a.test.mjs tests/ink/cardlib2b.test.mjs tests/ink/cardlib2c.test.mjs tests/ink/cardlib2d.test.mjs tests/ink/cardlib2e.test.mjs tests/ink/cardlib2f.test.mjs tests/ink/cardlib2g.test.mjs tests/ink/cardlib2h1.test.mjs tests/ink/cardlib2h1fix.test.mjs tests/ink/cardlib2h1fix2.test.mjs tests/ink/cardlib2h2.test.mjs tests/ink/cardlib2h3.test.mjs tests/ink/directed.test.mjs tests/ink/ep02-context-card.test.mjs tests/ink/ep02-card-content.test.mjs tests/ink/ep02-meter.test.mjs tests/ink/inkshort.test.mjs tests/ink/rig.test.mjs tests/ink/v11b-chip.test.mjs tests/ink/v11b.test.mjs"
 ],
 "protected": [
  "tests/**",
  "docs/**",
  "videos/**",
  "public/**",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "engine/ink/Root.tsx",
  "engine/ink/parts/shots/**",
  "engine/ink/parts/shots_v*/**",
  "engine/ink/parts/shots_ep02min1/**",
  "engine/ink/parts/elements.tsx",
  "engine/ink/parts/icons.tsx",
  "engine/ink/parts/doodle.tsx",
  "engine/ink/ink/**",
  "engine/ink/rig/**",
  "tools/ink/make_v10_shots.py",
  "tools/ink/make_v11b_shots.py",
  "engine/ink/parts/cards.tsx",
  "engine/ink/compositions/InkProof.tsx",
  "engine/ink/parts/layouts/**",
  "tools/tsc_in_worktree.py",
  "tests/ink/ep02-meter-punch.test.mjs",
  "tests/ink/ep02_meter_punch_check.py",
  "tests/ink/ep02_meterpunch_diffgate.py",
  "docs/specs/2026-11-29-meter-punch-sfx-design.md"
 ],
 "context_files": [
  "docs/specs/2026-11-29-meter-punch-sfx-design.md",
  "tests/ink/ep02-meter-punch.test.mjs",
  "tests/ink/ep02_meter_punch_check.py",
  "tests/ink/ep02-meter.test.mjs",
  "tests/ink/ep02_lint_baseline.py",
  "engine/ink/parts/meter.mjs",
  "engine/ink/compositions/InkParts.tsx",
  "engine/ink/parts/schema.ts",
  "engine/ink/parts/doodle.tsx",
  "engine/ink/compositions/InkProof.tsx",
  "tools/ink/make_ep02_min1_shots.py",
  "tools/ink/ep02_full_shots.py",
  "tools/pipeline/sfx.py"
 ],
 "seed_files": [
  "videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"
 ],
 "plan_check": "docs/briefs/ink-ep02-meter-punch.plan_check.md"
}
---
# Goal
Make the survival-odds meter (the top-right `DoodleMeter` sticker in the ep02 full cut) felt. The approved
spec is `docs/specs/2026-11-29-meter-punch-sfx-design.md`. Read it first: the spec is the design and this
brief is the build.
1. Only CRITICAL changes (owner: "not always ... only when it critical or important") punch the whole frame in
   on the meter for 24 frames, with a rising or falling chime plus a short whoosh.
2. Every other change stays exactly as today: plain tween, no sound. There is NO sticker pop anywhere.

Two protected gates define done, and both fail today:
- `tests/ink/ep02-meter-punch.test.mjs` covers the pure helpers and the renderer wiring.
- `tests/ink/ep02_meter_punch_check.py` covers full.json and the SFX script.

All existing gates must stay green. For the lint baseline, that means no NEW errors.

Files you may change (the diffgate enforces this list):
- `engine/ink/parts/meter.mjs`
- `engine/ink/compositions/InkParts.tsx`
- `engine/ink/parts/schema.ts`
- `tools/ink/make_ep02_min1_shots.py`
- `tools/ink/ep02_full_shots.py`
- the generated `engine/ink/parts/shots_ep02full/full.json`. Regenerate it with
  `python tools/ink/ep02_full_shots.py --draft`; never hand-edit it.
- two NEW scripts, `tools/ink/make_meter_sfx.py` and `tools/ink/meter_sfx_loudness.py`

Work only inside the repo. Do not touch the ep01 or min1 compositions, doodle.tsx, or the meter's look.

# Steps
1. **`meter.mjs`, the JS single source.** Add the new constants beside the existing ones, each derived from
   them. The only bare number allowed is PUNCH_FILL, a spec value. doodle.tsx keeps its
   own `const METER_CELLS = 10`, so mirror it as a local
   `const CELLS = 10; // mirrors METER_CELLS in doodle.tsx; change together`. Then add:
   - `PUNCH_DELTA = 2 * METER_MAX / CELLS` (two cells)
   - `PUNCH_FLOOR = METER_MAX / CELLS / 2` (half a cell)
   - `PUNCH_IN = METER_TWEEN / 3`
   - `PUNCH_OUT = METER_TWEEN / 3`
   - `PUNCH_FRAMES = METER_TWEEN + PUNCH_OUT`
   - `PUNCH_FILL = 0.4`

   Write every one as `export const NAME = <expr>;`, because the Python gate greps exactly that form.

   Add these pure helpers, with JSDoc that matches the test's header comment:
   - `isBigChange(from, value, crossedBefore = false)`:
     - false if `from` is undefined, null or equal to `value`;
     - otherwise true when `|value - from| >= PUNCH_DELTA`, or (`!crossedBefore` and
       `from > METER_DANGER >= value`: the FIRST crossing into red), or `value <= PUNCH_FLOOR < from`.
   - `punchEnvelope(frame)`, with a sine or cubic in-out ease:
     - 0 for frame <= 0;
     - on (0, PUNCH_IN), an eased rise that is strictly increasing and strictly inside (0, 1);
     - exactly 1 on [PUNCH_IN, METER_TWEEN];
     - on (METER_TWEEN, PUNCH_FRAMES), an eased fall that is strictly decreasing and inside (0, 1);
     - 0 from PUNCH_FRAMES on.
   - Do NOT add POP or meterPop; the gates assert they do not exist.
2. **`make_ep02_min1_shots.py`, the Python mirror.**
   - Next to `METER_BOX`, add `METER_DANGER`, `METER_TWEEN`, `PUNCH_DELTA`, `PUNCH_FLOOR`, `PUNCH_IN`,
     `PUNCH_OUT`, `PUNCH_FRAMES` and `PUNCH_FILL`. Give each a
     `# mirrors X in engine/ink/parts/meter.mjs; change together` comment.
   - Derive `PUNCH_DELTA` from the METER_CELLS value read out of doodle.tsx with a `re.search` (the way the
     existing code reads other doodle.tsx/InkProof.tsx values), not from a literal 10.
   - Add `is_big_change(frm, val, crossed_before=False)`, the same rule as `isBigChange`.
   - Add `add_punches(shots, total, times=el_times)`. `times` is the element-timing function; ep02_full_shots
     passes ITS OWN `el_times` (the override in ep02_full_shots.py that adds doc/grid/ring/scale/map/flow/bars/
     checklist completion times on top of m1's). Walk ALL meter shots in f0 order, keeping a `crossed` flag
     that turns True after any shot with `from > METER_DANGER >= value` (punched or not, card or not). For each
     non-card shot with a meter:
     1. Compute the duration `d` = next shot start (or `total`) minus this shot's start.
     2. If `is_big_change(m.get('from'), m['value'], crossed)` (crossed = state BEFORE this shot) and `d >= 2 * PUNCH_FRAMES`, set
        `m['punch'] = [round(scale, 4), cx, cy]`. Here `(cx, cy)` is the METER_BOX centre and
        `scale = PUNCH_FILL * STAGE_W / (x1 - x0)`.
     3. On a punched shot, find every element except `t == 'sprite'` whose earliest `times(e)` value is
        before `start + PUNCH_FRAMES`. Shift it later by the difference: add the shift ONCE to each absolute
        key present (`at`, `bracketAt`, `crossAt`). Leave relative keys (`step`, `dur`, `n`, ...) unchanged;
        every completion time is computed from `at` plus those, so the element keeps its internal rhythm.
        Positions do not change.
     4. After shifting, recompute `times(e)` for every shifted element. If any value exceeds `end - TAIL`
        (TAIL = the tail constant the generator's own in-shot check already uses), raise SystemExit naming the
        shot start. Never clip silently.
   - Return a log list of the punched starts and their shifts.
3. **`ep02_full_shots.py`.**
   - Import `add_punches` from m1. Call it in build() right after `add_meters(shots, tl)`, before
     `add_card_underlays`, with the cut's total frames and `times=el_times` (this module's full override). Then let the existing checks run.
   - Confirm that the out-dict copy keeps `meter.punch` (it copies the meter dict whole today).
   - Print the punch log in the normal, non-draft output.
   - Do NOT call add_punches in m1's `build_cut`; the min1 cuts are out of scope.
4. **`schema.ts`.** The existing ep02-meter test pins `meter?: {label: string; value: number; from?: number}`
   with a regex that must keep matching. So add the new field as an intersection, right after the existing
   object literal:
   `meter?: {label: string; value: number; from?: number} & {punch?: [number, number, number]}`.
5. **`InkParts.tsx`.**
   - **Clamp helper.** Move the Camera clamp into ONE helper, for example
     `const clampFocus = (s: number, fx: number, fy: number): [number, number] => [Math.min(0, Math.max(STAGE_W * (1 - s), STAGE_W / 2 - s * fx)), Math.min(0, Math.max(STAGE_H * (1 - s), STAGE_H / 2 - s * fy))];`.
     - Name the parameter `s`. The file must contain the text `STAGE_W * (1 - s)` exactly ONCE; the gate
       counts it.
     - Camera calls the helper, and its output is unchanged.
   - **Punch.** In ShotPlayer, when effects is on and `shot.meter?.punch` is set:
     - compute `e = punchEnvelope(frame)`, `s = 1 + (punch[0] - 1) * e` and
       `[tx, ty] = clampFocus(s, punch[1], punch[2])`;
     - wrap the layer in `translate(tx,ty) scale(s)` with origin `0 0`. Apply this AFTER the optional Camera
       wrap, outside it;
     - wrap the BoiledMeter in the same transform;
     - render in this order: punched layer, Vignette, punched meter, Watermark, chip. The vignette,
       watermark and chip stay screen-steady.
   - **Effects flag (scopes the punch to the full cut).** Add an optional `effects?: boolean` prop (default
     false) to `InkParts`, pass it to `ShotPlayer`, and from there to `BoiledMeter`. Only `InkEp02Full` passes
     `effects`. With effects false (the min1 compositions), ShotPlayer and BoiledMeter render exactly as today: no punch. Keep the existing `ep02-meter` and `v11b-chip` test regexes matching (run those tests).
   - **No pop.** BoiledMeter keeps its sticker unscaled; do not import or define any pop. Keep `useBoil()`.
   - **SFX.** Add `MeterSfx: React.FC<{parts: ...}>`, typed like InkParts' `parts` prop. It walks every
     part's shots. For each meter with `meter.punch` set (and only those; quiet changes are silent), it emits
     `<Sequence from={shot.f0} durationInFrames={shot.f1 - shot.f0}>` containing
     `<Audio src={staticFile(value > from ? 'sfx/meter_up.wav' : 'sfx/meter_down.wav')} volume={METER_SFX_VOLUME}/>`.
     plus `<Audio src={staticFile('sfx/meter_punch.wav')} volume={METER_SFX_VOLUME}/>` in the same Sequence. The
     function body must test `.punch` (the gate greps `const MeterSfx` ... `};` for it).
     - If parts carry an offset (part f0 not equal to global), use the same global-frame mapping InkParts uses.
     - Add `const METER_SFX_VOLUME = 0.3; // provisional; calibrated after merge by tools/ink/meter_sfx_loudness.py (SFX >= 6 dB under the voice at every cue); change together`.
     - Mount it ONLY in InkEp02Full, on its existing single line:
       `<><InkParts parts={EP02_FULL_PARTS} effects/><MeterSfx parts={EP02_FULL_PARTS}/><Audio src={staticFile('full-hybrid/master.wav')}/></>`.
6. **`tools/ink/make_meter_sfx.py`.**
   - Take argparse `--out`. The default is `videos/pastly-life/02-blackbeard-ink/assets/sfx`, resolved from
     the repo root.
   - Synthesize three mono 48 kHz wavs the way `tools/pipeline/sfx.py` does: lavfi `aevalsrc` /
     `anoisesrc` graphs.
   - Call the encoder through `subprocess` with `shutil.which` on its name, `-y` to overwrite, and stdin
     closed.
   - The three clips:
     - `meter_up.wav`, under 0.35 s: two short, soft bell notes (sine with a fast exp decay). The second note
       is a fifth above the first (frequency ratio 3/2).
     - `meter_down.wav`, under 0.4 s: a falling sine slide with a decay.
     - `meter_punch.wav`, under 0.6 s: a band-limited pink-noise whoosh. It fades in over PUNCH_IN / FPS
       seconds and tails off by METER_TWEEN / FPS. Read both values from the Python mirror (import
       make_ep02_min1_shots) and InkProof.tsx; do not use literals.
   - Keep peaks moderate (amplitude <= 0.6).
   - If the encoder binary is missing, exit nonzero with a clear message.
   - The wavs are gitignored; never commit them.
7. **`tools/ink/meter_sfx_loudness.py`.** Use the stdlib only (`wave`, `array`).
   - Args:
     - `--master`, default `videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/master.wav`;
     - `--sfx`, default the make_meter_sfx output dir;
     - `--full`, default full.json.
   - Read the cue list from full.json: punched meters only, each cue = chime + whoosh.
   - Read METER_SFX_VOLUME from InkParts.tsx by regex.
   - For each cue:
     - take the master's peak in a +-2 s window;
     - take the scaled SFX peak of the MIX: sum that cue's clips sample by sample, all starting at the cue
       frame (a punched cue = chime + whoosh together), then take the peak of the sum, times the volume;
     - require the SFX to sit at least 6 dB under the voice.
   - Print the max volume that passes at every cue. Exit 1 if METER_SFX_VOLUME exceeds it.
   - Handle 16-bit PCM, mono or stereo.
   - This script is NOT a gate, because master.wav is not in the worktree. Just make sure `--help` runs.
8. **Regenerate and verify.** Run `python tools/ink/ep02_full_shots.py --draft`, then run every gate. Then
   run `python tools/ink/ep02_full_shots.py` (no `--draft`) and paste its real output. That non-draft run
   EXITS 1 TODAY on 4 accepted baseline errors (min7/min9 split counts, two photo reuses). Exit 1 is accepted
   when its error list is exactly those baseline errors; `python -I tests/ink/ep02_lint_baseline.py` must
   pass (no new errors). Do not try to fix the baseline errors; they are out of scope.

# Done when
- All gates pass; paste the real output of each.
- `ep02_meter_punch_check.py` prints `OK: 6 punched shots, 6 cues, closest 594 f`. The spec counts 6
  punches, at f0 495, 7548, 13141, 16447, 17041 and 17657 (the re-crossings at 9299 and 9713 stay quiet). If your count differs, explain why from the data before replying; do not tune the rule.
- You ran the generator yourself after editing, so full.json is regenerated from your code.
- Diff full.json against the committed one. The only changes are:
  - added `meter.punch` fields;
  - shifted non-sprite element time keys on punched shots.

  Nothing else changes: no position, plate, camera, f0 or f1. Paste a one-line summary (count of changed
  fields by kind) and a table of every shifted element: f0, kind/text, old at -> new at.
- `STAGE_W * (1 - s)` appears exactly once in InkParts.tsx. There are no bare frame numbers in meter.mjs or
  add_punches beyond the spec constants.
- The diff touches only the allowed files. Work only inside the repo.
- Your reply includes:
  - (a) the new constants, with their mirror comments;
  - (b) the shifted-element table;
  - (c) the full.json diff summary;
  - (d) the three SFX durations, from a real make_meter_sfx.py run into a temp dir;
  - (e) the real non-draft generator output.

# After merge (planner, not the builder)
The wavs are gitignored, so they never travel with the branch. Before any preview or render the planner runs
`python tools/ink/make_meter_sfx.py` (default `--out`) in the main checkout, then
`python tools/ink/meter_sfx_loudness.py`, and sets METER_SFX_VOLUME to the value it reports.
