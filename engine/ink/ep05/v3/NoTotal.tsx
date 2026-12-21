import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Draw, INK, Marker, PAPER, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Ghost, Person} from './people';

const GREAT = t(0.12), DOESNT = t(1.06);
const ARRIAN = t(2.50), NEVER = t(2.74);
const GIVES = t(3.02), A = t(3.30), TOTAL = t(3.42);
// Positions are one-based, reading from the left.
const SURVIVORS = [2, 5, 9, 13];
const MISSING = Array.from({length: 14}, (_, i) => i + 1)
  .filter((position) => !SURVIVORS.includes(position)).reverse();
const HEIGHT = 360, FOOT = 700;
const STAND_WIDTH = HEIGHT * 137 / 365;

export const NoTotal: React.FC = () => {
  const f = useCurrentFrame();
  const billY = ramp(f, ARRIAN, NEVER, 1090, 780);
  const writerX = ramp(f, ARRIAN, NEVER, -150, 170);
  const wiggle = ramp(f, GIVES, A);
  const crossing = ramp(f, A, TOTAL);
  const cleared = f >= TOTAL + 4;
  // One blink of the empty border, followed by a quiet, empty hold.
  const blink = f >= TOTAL + 5 && f < TOTAL + 9;

  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <Svg><path d="M0 700 H1920" fill="none" stroke={INK} strokeWidth={5}/></Svg>
    {Array.from({length: 14}, (_, i) => {
      const position = i + 1;
      const x = 90 + i * (1740 / 13);
      const missingIndex = MISSING.indexOf(position);
      const gone = missingIndex >= 0 && f >= GREAT + missingIndex * 2;
      return gone
        ? <Ghost key={position} id={`no-total-${position}`} n="you_stand" person
            x={x} foot={FOOT} w={STAND_WIDTH} h={HEIGHT}/>
        : <Person key={position} n={f >= DOESNT ? 'you_thirsty' : 'you_stand'}
            x={x} foot={FOOT} h={HEIGHT}/>;
    })}

    {f >= ARRIAN && <>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${billY - 780}px)`}}>
        <Svg>
          <rect x={310} y={780} width={1300} height={270} rx={12}
            fill={PAPER} stroke={INK} strokeWidth={8}/>
          <path d="M334 803 H1585 M334 1027 H1585" fill="none" stroke={INK} strokeWidth={3}/>
          <rect x={1110} y={825} width={445} height={170} rx={5}
            fill="#fff" stroke={INK} strokeWidth={blink ? 0 : 7}/>
          {!cleared && <>
            <Draw d="M1200 916 q17 -21 30 0 t30 0 q14 -16 24 -5" p={wiggle} w={7}/>
            <Draw d="M1190 938 L1296 888" p={crossing} w={8}/>
          </>}
        </Svg>
        <div style={{position: 'absolute', left: 370, top: 845}}>
          <Marker size={130}>TOTAL DEAD:</Marker>
        </div>
      </div>
      {/* The seated writer enters over the left paper edge; his face stays above it. */}
      <Person n="arrian_write" x={writerX} foot={1060} h={420}/>
    </>}
  </AbsoluteFill>;
};
