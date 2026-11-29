// HUD survival-odds meter math, pure and shared by the renderer and its tests.
export const METER_MAX = 100;
export const METER_DANGER = 25; // at or below this the bar inks red
// 0.6 s at the 30 fps composition rate (FPS in InkProof.tsx); change together.
export const METER_TWEEN = 18;

const CELLS = 10; // mirrors METER_CELLS in doodle.tsx; change together
export const PUNCH_DELTA = 2 * METER_MAX / CELLS;
export const PUNCH_FLOOR = METER_MAX / CELLS / 2;
export const PUNCH_IN = METER_TWEEN / 3;
export const PUNCH_OUT = METER_TWEEN / 3;
export const PUNCH_FRAMES = METER_TWEEN + PUNCH_OUT;
export const PUNCH_FILL = 0.4;


/**
 * @typedef {{value: number, from?: number}} Meter
 */

/**
 * Eased meter reading for a shot-local frame: cubic in-out from `from` to `value` over METER_TWEEN frames.
 * A missing `from` means no motion. Inputs and the result clamp to 0..METER_MAX; negative frames act like 0.
 * @param {Meter} meter
 * @param {number} frame
 * @returns {number}
 */
export const meterAt = (meter, frame) => {
  const clamp = (n) => Math.min(METER_MAX, Math.max(0, n));
  const value = clamp(meter.value);
  const from = clamp(meter.from ?? meter.value);
  const t = Math.min(1, Math.max(0, frame / METER_TWEEN));
  const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return clamp(from + (value - from) * eased);
};

/**
 * @param {number} v
 * @returns {'red' | 'ink'}
 */
export const meterTone = (v) => v <= METER_DANGER ? 'red' : 'ink';


/** CRITICAL rule: two cells, FIRST crossing into red, or floor drop.
 * @param {number | null | undefined} from
 * @param {number} value
 * @param {boolean} crossedBefore
 * @returns {boolean}
 */
export const isBigChange = (from, value, crossedBefore = false) =>
  from != null && from !== value && (Math.abs(value - from) >= PUNCH_DELTA ||
    (!crossedBefore && from > METER_DANGER && value <= METER_DANGER) ||
    (value <= PUNCH_FLOOR && from > PUNCH_FLOOR));

/** Shot-local zoom weight: 0 at f0, 1 on [PUNCH_IN, METER_TWEEN], 0 from PUNCH_FRAMES.
 * @param {number} frame
 * @returns {number}
 */
export const punchEnvelope = (frame) => {
  const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2;
  if (frame <= 0 || frame >= PUNCH_FRAMES) return 0;
  if (frame < PUNCH_IN) return ease(frame / PUNCH_IN);
  if (frame <= METER_TWEEN) return 1;
  return 1 - ease((frame - METER_TWEEN) / PUNCH_OUT);
};
