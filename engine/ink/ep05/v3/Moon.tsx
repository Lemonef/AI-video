import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const MIDDLE = t(0.92);
const OF = t(1.12);
const THE = t(1.32);
const NIGHT = t(1.48);
const WATER_START = NIGHT + 1;
const WATER_END = WATER_START + 18;

const STARS = [
  [105, 116], [290, 205], [475, 98], [668, 172], [855, 86],
  [1034, 165], [1745, 108], [1830, 270], [124, 365], [365, 330],
  [565, 275], [770, 370], [954, 295], [1765, 455], [1860, 628],
  [89, 594], [300, 489], [480, 440], [653, 496], [912, 492],
  [1040, 625], [1215, 741], [1475, 748], [1675, 690], [1800, 771],
];

export const Moon: React.FC = () => {
  const f = useCurrentFrame();
  const breath = Math.sin(f * Math.PI / 48) * 0.012;
  const bubbleRadius = f < OF
    ? ramp(f, MIDDLE, OF, 5, 29)
    : f < THE
      ? ramp(f, OF, THE, 29, 20)
      : ramp(f, THE, NIGHT, 20, 12);
  const burst = ramp(f, NIGHT, NIGHT + 5);
  const waterHeight = ramp(f, WATER_START, WATER_END, 46, 70);
  const tremble = ramp(f, WATER_START, WATER_START + 8, 0, 2.5);
  const pebbleX = 1430 + Math.sin((f - WATER_START) * 2.2) * tremble;

  return <AbsoluteFill style={{background: '#111c35', overflow: 'hidden'}}>
    <Svg>
      <g fill="#d7dfdf">
        {STARS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.5 : 2.5}/>)}
      </g>
      <circle cx={1350} cy={380} r={310} fill="#f3e8bd" stroke={INK} strokeWidth={9}/>
      <g fill="#d2c799" stroke={INK} strokeWidth={6}>
        <circle cx={1245} cy={272} r={64}/>
        <circle cx={1467} cy={395} r={43}/>
        <circle cx={1300} cy={555} r={32}/>
      </g>
      <path d="M0 850 Q250 750 500 850 Q830 848 1130 850 Q1530 750 1920 850 V1080 H0 Z"
        fill="#263b3d" stroke={INK} strokeWidth={8}/>
      <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
        <path d="M60 846 L250 570 L440 846 Z" fill="#bd864c"/>
        <path d="M250 570 L296 846 H440 Z" fill="#95663e"/>
        <path d="M250 658 L169 846 H296 Z" fill="#172b32"/>
      </g>
    </Svg>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '830px 850px', transform: `scale(1, ${1 + breath})`}}>
      <Person n="you_asleep" x={830} foot={850} h={300}/>
    </div>
    <Svg>
      {/* The bubble sits in the air beside the left-facing mouth, clear of the cutout. */}
      {f >= MIDDLE && f < NIGHT && <circle cx={484} cy={758} r={bubbleRadius}
        fill="none" stroke="#e7e5cf" strokeWidth={5}/>}
      {f >= NIGHT && f < NIGHT + 5 && <g stroke="#e7e5cf" strokeWidth={4} strokeLinecap="round" opacity={1 - burst}>
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i * 72 - 90) * Math.PI / 180;
          const inner = 17 + burst * 12, outer = inner + 9;
          return <path key={i} d={`M${484 + Math.cos(angle) * inner} ${758 + Math.sin(angle) * inner} L${484 + Math.cos(angle) * outer} ${758 + Math.sin(angle) * outer}`}/>;
        })}
      </g>}
      <path d={`M0 ${920 - waterHeight / 2} H1920 V${920 + waterHeight / 2} H0 Z`}
        fill="#48788e" stroke={INK} strokeWidth={6}/>
      <path d={`M${pebbleX - 24} 867 Q${pebbleX - 22} 842 ${pebbleX - 3} 842 Q${pebbleX + 20} 841 ${pebbleX + 24} 867 Z`}
        fill="#b09d7a" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
    </Svg>
  </AbsoluteFill>;
};
