import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, YELLOW, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const OUT = t(0.48), HERE = t(0.62), EVEN = t(1.88), THE = t(2), WATER = t(2.2);
const CAN = t(2.54), KILL = t(3.42), YOU = t(3.66);
const WATER_BLUE = '#229fe5'; // Saturated enough to carry a white reflection.
const BAND = 60, FLOOR = 1080 - BAND;
const arc = (p: number) => 4 * p * (1 - p);

const WarningEdges = () => <>
  {[0, FLOOR].map(y => <g key={y} transform={`translate(0 ${y})`} fill={INK}>
    {Array.from({length: 16}, (_, i) =>
      <path key={i} transform={`translate(${i * BAND * 2} 0)`} d={`M0 ${BAND} L${BAND} 0 h${BAND} l-${BAND} ${BAND} Z`}/>)}
  </g>)}
</>;

export const DropWarning: React.FC = () => {
  const f = useCurrentFrame();
  const danger = f >= CAN, startled = f >= YOU;
  const hop = arc(Math.max(0, Math.min(1, (f - OUT) / (2 * (HERE - OUT)))));
  const jump = Math.max(0, Math.min(1, (f - YOU) / 10));
  const floor = danger ? FLOOR : 1040;
  const slide = ramp(f, EVEN, WATER);
  const swell = ramp(f, THE, WATER);
  const jolt = (at: number) => f < at ? 0 : Math.sin((f - at) * 2) * Math.max(0, 1 - (f - at) / 9);
  const sway = Math.sin((f - YOU) * 0.18);
  const x = 960 - 40 * slide + 14 * jolt(CAN) + 20 * jolt(KILL) + (startled ? 24 * sway : 0);
  const width = danger ? 1 : 1 + 0.035 * Math.sin(f * 0.28) * (1 - slide) + 0.13 * swell;
  const bite = ramp(f, KILL - 6, KILL) - ramp(f, KILL, KILL + 3);

  return <AbsoluteFill style={{background: danger ? YELLOW : 'white', overflow: 'hidden'}}>
    <Svg>
      {danger && <WarningEdges/>}
      <path d={`M0 ${floor} H1920`} stroke={INK} strokeWidth={6}/>
      <g transform={`translate(${x} 120) scale(${width} 1)`}>
        <path d="M0 8 C-36 103 -218 249 -218 414 A218 218 0 0 0 218 414 C218 249 36 103 0 8Z"
          fill={danger ? INK : WATER_BLUE} stroke={INK} strokeWidth={16} strokeLinejoin="round"/>
        {danger ? <g fill={YELLOW}>
          <circle cx={-92} cy={374} r={70}/><circle cx={92} cy={374} r={70}/>
          <path d="M0 438 Q-6 438 -23 475 Q-28 488 -13 485 L0 481 L13 485 Q28 488 23 475 Q6 438 0 438"/>
          {[-2, -1, 0, 1, 2].map(i => <rect key={i} x={i * 44 - 17} y={509 - i * i * 3}
            width={34} height={55 + 32 * bite} rx={9}/>)}
        </g> : <g fill="none" stroke="white" strokeLinecap="round">
          <path d="M-81 242 Q-153 327 -157 395" strokeWidth={34}/>
          <circle cx={-149} cy={452} r={17} fill="white" stroke="none"/>
          {[EVEN, THE, WATER].map((at, i) => f >= at && <path key={at}
            transform={`translate(137 198) rotate(${i * 30 - 30})`}
            d={`M65 0 H${ramp(f, at, at + 4, 90, i === 1 ? 200 : 156)}`} strokeWidth={23}/>)}
        </g>}
      </g>
    </Svg>
    <Person n={'you_thirsty'} x={480 - 220 * jump}
      foot={floor - 40 * hop - 108 * arc(jump)} h={520} r={5 * hop - 12 * arc(jump)}/>
  </AbsoluteFill>;
};
