import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const THEY = t(0.08), HAVE = t(0.20), MORE = t(0.34);
const ELEPHANTS = t(0.56), THAN = t(0.98), ANYONE = t(1.16);
const FLOOR = 980, BACK_FLOOR = 820;

// Arrival frames are footfalls, rather than the start of an entrance.
// Render the back rank first so the larger front rank carries the crush.
const HERD = [
  {at: MORE, x: 1230, h: 560, foot: BACK_FLOOR},
  {at: ELEPHANTS, x: 1600, h: 620, foot: BACK_FLOOR},
  {at: ELEPHANTS + 3, x: 865, h: 520, foot: BACK_FLOOR},
  {at: ELEPHANTS + 9, x: 1950, h: 600, foot: BACK_FLOOR},
  {at: ELEPHANTS + 15, x: 1430, h: 580, foot: BACK_FLOOR},
  {at: HAVE, x: 743, h: 760, foot: FLOOR},
  {at: ELEPHANTS, x: 1240, h: 700, foot: FLOOR},
  {at: ELEPHANTS + 6, x: 1740, h: 740, foot: FLOOR},
  {at: ELEPHANTS + 12, x: 2180, h: 680, foot: FLOOR},
  {at: ANYONE, x: 1600, h: 660, foot: FLOOR},
];

export const Elephants: React.FC = () => {
  const f = useCurrentFrame();
  const squeeze = ramp(f, HAVE, ANYONE);
  const held = f >= ANYONE;
  const breath = held ? Math.sin((f - ANYONE) * 0.32) : 0;
  const personX = 900 - 765 * squeeze;
  const personScaleX = 1 - 0.25 * squeeze + breath * 0.018;
  const hits = [HAVE, MORE, ELEPHANTS, ELEPHANTS + 3, ELEPHANTS + 6,
    ELEPHANTS + 9, ELEPHANTS + 12, ELEPHANTS + 15, ANYONE];
  const groundShake = hits.reduce((sum, at) => {
    const age = f - at;
    return sum + (age >= 0 && age < 3 ? Math.sin(age * 2.1 + 1) * (1 - age / 3) * 7 : 0);
  }, 0);

  return <AbsoluteFill style={{background: '#f39ab8', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `translateY(${groundShake}px)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d={`M0 ${FLOOR} H1920`} fill="none" stroke={INK} strokeWidth={6}/>
        <path d={`M230 ${BACK_FLOOR} H1920`} fill="none" stroke={INK} strokeWidth={4}/>
      </svg>
      {HERD.map((e, i) => {
        const first = e.at === HAVE;
        const start = first ? 0 : e.at === MORE ? HAVE : Math.max(MORE, e.at - 3);
        if (f < start) return null;
        const packedX = e.x + (e.at === ANYONE ? 0 : ramp(f, e.at, ANYONE, 160, 0));
        const x = first
          ? (f <= HAVE ? ramp(f, 0, HAVE, 2150, 1230) : ramp(f, HAVE, ANYONE, 1230, e.x))
          : ramp(f, start, e.at, 2460 + i * 18, packedX);
        const h = first ? ramp(f, MORE, THAN, 640, e.h) : e.h;
        const entering = f < e.at;
        const lift = entering ? Math.sin(ramp(f, start, e.at) * Math.PI) * 30 : 0;
        return <Sticker key={i} n="elephant" x={x + (held ? breath * 3 : 0)}
          foot={e.foot - lift} h={h} w={h * 1.35}/>;
      })}
      {/* Draw last: his face remains readable throughout the crowd's advance. */}
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${personX}px ${FLOOR}px`,
        transform: `scaleX(${personScaleX})`}}>
        <Person n={held ? 'you_thirsty' : 'you_stand'} x={personX}
          foot={FLOOR} h={620} r={f >= THEY && f < HAVE ? -2 : 0}/>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
