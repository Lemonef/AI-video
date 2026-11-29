// ep02 survival-odds meter punch + pop contract (spec docs/specs/2026-11-29-meter-punch-sfx-design.md,
// brief docs/briefs/ink-ep02-meter-punch.md). Written by the planner BEFORE the build and protected.
// Pure helpers in meter.mjs:
//   isBigChange(from, value)  -> BIG rule (one cell, red entry, floor drop)
//   punchEnvelope(frame)      -> 0..1 zoom weight for a shot-local frame (0 at f0, 1 on [PUNCH_IN, METER_TWEEN],
//                                0 again from PUNCH_FRAMES on)
//   meterPop(meter, frame)    -> sticker scale for a non-punched change; exactly 1 on a punched shot
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {METER_MAX, METER_DANGER, METER_TWEEN, PUNCH_DELTA, PUNCH_FLOOR, PUNCH_IN, PUNCH_OUT, PUNCH_FRAMES, POP,
  PUNCH_FILL, isBigChange, punchEnvelope, meterPop} from '../../engine/ink/parts/meter.mjs';

const ROOT = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, ROOT), 'utf8');
const CELLS = Number(read('engine/ink/parts/doodle.tsx').match(/const METER_CELLS = (\d+)/)[1]);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg}: ${a} != ${b}`);

test('punch: constants derive from METER_TWEEN and METER_CELLS', () => {
  assert.equal(PUNCH_DELTA, METER_MAX / CELLS, 'one meter cell');
  assert.equal(PUNCH_FLOOR, PUNCH_DELTA / 2, 'half a cell');
  assert.equal(PUNCH_IN, METER_TWEEN / 3);
  assert.equal(PUNCH_OUT, METER_TWEEN / 3);
  assert.equal(PUNCH_FRAMES, METER_TWEEN + PUNCH_OUT);
  assert.ok(Number.isInteger(PUNCH_IN) && Number.isInteger(PUNCH_FRAMES), 'whole frames');
  assert.equal(POP, 0.12);
  assert.equal(PUNCH_FILL, 0.4);
});

test('punch: isBigChange follows the BIG rule', () => {
  assert.equal(isBigChange(40, 30), true, 'one full cell down');
  assert.equal(isBigChange(30, 40), true, 'one full cell up');
  assert.equal(isBigChange(40, 32), false, 'under a cell, stays above danger');
  assert.equal(isBigChange(METER_DANGER + 3, METER_DANGER), true, 'enters the danger zone');
  assert.equal(isBigChange(METER_DANGER, METER_DANGER - 3), false, 'already red, small move');
  assert.equal(isBigChange(PUNCH_FLOOR + 3, PUNCH_FLOOR), true, 'drops to the floor');
  assert.equal(isBigChange(PUNCH_FLOOR, PUNCH_FLOOR - 2), false, 'already on the floor');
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

test('pop: 1 at both ends, peaks mid-tween, never on a punched or unchanged shot', () => {
  const m = {value: 30, from: 34};
  near(meterPop(m, 0), 1, 'start');
  near(meterPop(m, METER_TWEEN), 1, 'lands');
  near(meterPop(m, METER_TWEEN * 3), 1, 'after');
  near(meterPop(m, METER_TWEEN / 2), 1 + POP, 'peak');
  assert.ok(meterPop(m, 3) > 1);
  const punched = {...m, punch: [1.4, 1650, 80]};
  for (let f = 0; f <= PUNCH_FRAMES; f++) assert.equal(meterPop(punched, f), 1, `punched frame ${f}`);
  for (let f = 0; f <= METER_TWEEN; f++) assert.equal(meterPop({value: 30}, f), 1, `no from, frame ${f}`);
  for (let f = 0; f <= METER_TWEEN; f++) assert.equal(meterPop({value: 30, from: 30}, f), 1, `same value, frame ${f}`);
});

test('punch: renderer shares the clamped focus helper and mounts the punch + SFX', () => {
  const src = read('engine/ink/compositions/InkParts.tsx');
  assert.match(src, /punchEnvelope/, 'InkParts uses punchEnvelope');
  assert.match(src, /meterPop/, 'the meter pop is wired');
  assert.match(src, /<MeterSfx\b/, 'MeterSfx is mounted');
  assert.match(src, /InkEp02Full[^\n]*<MeterSfx\b/, 'InkEp02Full mounts MeterSfx');
  assert.match(src, /METER_SFX_VOLUME/, 'SFX volume is a named constant');
  const clamps = src.match(/STAGE_W\s*\*\s*\(1\s*-\s*s\)/g) ?? [];
  assert.equal(clamps.length, 1, 'one shared clamped-focus helper (Camera and punch both call it)');
});
