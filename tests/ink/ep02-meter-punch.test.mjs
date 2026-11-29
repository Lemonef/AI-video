// ep02 survival-odds meter punch contract (spec docs/specs/2026-11-29-meter-punch-sfx-design.md,
// brief docs/briefs/ink-ep02-meter-punch.md). Written by the planner BEFORE the build and protected.
// Zen 2026-11-29: zoom + sound ONLY on critical moments, never on every change. No sticker pop.
// Pure helpers in meter.mjs:
//   isBigChange(from, value, crossedBefore) -> CRITICAL rule (two cells, FIRST crossing into red, floor drop)
//   punchEnvelope(frame)      -> 0..1 zoom weight for a shot-local frame (0 at f0, 1 on [PUNCH_IN, METER_TWEEN],
//                                0 again from PUNCH_FRAMES on)
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as METER from '../../engine/ink/parts/meter.mjs';
import {METER_MAX, METER_DANGER, METER_TWEEN, PUNCH_DELTA, PUNCH_FLOOR, PUNCH_IN, PUNCH_OUT, PUNCH_FRAMES,
  PUNCH_FILL, isBigChange, punchEnvelope} from '../../engine/ink/parts/meter.mjs';

const ROOT = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, ROOT), 'utf8');
const CELLS = Number(read('engine/ink/parts/doodle.tsx').match(/const METER_CELLS = (\d+)/)[1]);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg}: ${a} != ${b}`);

test('punch: constants derive from METER_TWEEN and METER_CELLS', () => {
  assert.equal(PUNCH_DELTA, 2 * METER_MAX / CELLS, 'two meter cells');
  assert.equal(PUNCH_FLOOR, METER_MAX / CELLS / 2, 'half a cell');
  assert.equal(PUNCH_IN, METER_TWEEN / 3);
  assert.equal(PUNCH_OUT, METER_TWEEN / 3);
  assert.equal(PUNCH_FRAMES, METER_TWEEN + PUNCH_OUT);
  assert.ok(Number.isInteger(PUNCH_IN) && Number.isInteger(PUNCH_FRAMES), 'whole frames');
  assert.equal(PUNCH_FILL, 0.4);
});

test('punch: isBigChange follows the CRITICAL rule (only sometimes, never every change)', () => {
  assert.equal(isBigChange(40, 20), true, 'two cells down');
  assert.equal(isBigChange(20, 40), true, 'two cells up');
  assert.equal(isBigChange(5, 60), true, 'huge jump');
  assert.equal(isBigChange(45, 35), false, 'one cell down is not critical');
  assert.equal(isBigChange(35, 45), false, 'one cell up is not critical');
  assert.equal(isBigChange(55, 40), false, 'a cell and a half, still under two cells, stays above danger');
  assert.equal(isBigChange(METER_DANGER + 5, METER_DANGER), true, 'FIRST crossing into the danger zone');
  assert.equal(isBigChange(METER_DANGER + 5, METER_DANGER, false), true, 'crossedBefore defaults to false');
  assert.equal(isBigChange(METER_DANGER + 5, METER_DANGER, true), false, 'repeat crossing into red stays quiet');
  assert.equal(isBigChange(METER_DANGER, METER_DANGER - 5, true), false, 'already red, small move');
  assert.equal(isBigChange(PUNCH_FLOOR + 3, PUNCH_FLOOR, true), true, 'drops to the floor');
  assert.equal(isBigChange(PUNCH_FLOOR + 5, PUNCH_FLOOR, true), true, 'drops to the floor from one cell');
  assert.equal(isBigChange(PUNCH_FLOOR, PUNCH_FLOOR - 2, true), false, 'already on the floor');
  assert.equal(isBigChange(PUNCH_FLOOR, PUNCH_FLOOR + 5, true), false, 'small rise off the floor');
  assert.equal(isBigChange(undefined, 40), false, 'no from = no change');
  assert.equal(isBigChange(40, 40), false, 'no change');
});

test('punch: envelope is 0 at f0, 1 through the hold, 0 from PUNCH_FRAMES', () => {
  assert.equal(punchEnvelope(0), 0);
  assert.equal(punchEnvelope(-5), 0);
  for (let f = PUNCH_IN; f <= METER_TWEEN; f++) near(punchEnvelope(f), 1, `hold frame ${f}`);
  for (const f of [PUNCH_FRAMES, PUNCH_FRAMES + 1, PUNCH_FRAMES * 4]) assert.equal(punchEnvelope(f), 0, `after ${f}`);
  for (let f = 1; f < PUNCH_IN; f++) {
    const v = punchEnvelope(f);
    assert.ok(v > 0 && v < 1 && v > punchEnvelope(f - 1), `ease in rises at ${f}`);
  }
  for (let f = METER_TWEEN + 1; f < PUNCH_FRAMES; f++) {
    const v = punchEnvelope(f);
    assert.ok(v > 0 && v < 1 && v < punchEnvelope(f - 1), `ease out falls at ${f}`);
  }
});

test('no pop: quiet changes keep the plain tween (Zen: "not always")', () => {
  assert.equal(METER.meterPop, undefined, 'meter.mjs exports no meterPop');
  assert.equal(METER.POP, undefined, 'meter.mjs exports no POP');
});

test('punch: renderer shares the clamped focus helper and mounts the punch + SFX', () => {
  const src = read('engine/ink/compositions/InkParts.tsx');
  assert.match(src, /punchEnvelope/, 'InkParts uses punchEnvelope');
  assert.doesNotMatch(src, /meterPop/, 'no sticker pop');
  assert.match(src, /<MeterSfx\b/, 'MeterSfx is mounted');
  assert.match(src, /InkEp02Full[^\n]*<MeterSfx\b/, 'InkEp02Full mounts MeterSfx');
  assert.match(src, /METER_SFX_VOLUME/, 'SFX volume is a named constant');
  const clamps = src.match(/STAGE_W\s*\*\s*\(1\s*-\s*s\)/g) ?? [];
  assert.equal(clamps.length, 1, 'one shared clamped-focus helper (Camera and punch both call it)');
});
