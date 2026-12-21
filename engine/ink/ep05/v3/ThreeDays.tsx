import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Draw, INK, Svg, t} from '../../compositions/BuildCardProof';
import {Sticker} from './people';

// Spoken anchors; the prescribed day/night cuts remain exact frame boundaries.
const ABOUT = t(0.04), THREE = t(0.24), DAYS = t(0.58);
const OF = t(0.90), THAT = t(1.06);
const RUNS = [
  {start: 0, end: THREE + 8},
  {start: DAYS + 3, end: THAT + 2},
  {start: OF + 12, end: t(1.67)},
] as const;
const STARS = [[550, 112, 12], [1320, 105, 15], [1640, 270, 12],
  [1800, 125, 10], [380, 425, 11], [1450, 460, 10]] as const;

export const ThreeDays: React.FC = () => {
  const f = useCurrentFrame();
  const run = RUNS.find(({start, end}) => f >= start && f <= end);
  const night = (f > RUNS[0].end && f < RUNS[1].start)
    || (f > RUNS[1].end && f < RUNS[2].start);
  const progress = run ? (f - run.start) / (run.end - run.start) : 0;
  const sunX = 180 + 1560 * progress;
  const sunY = 760 - 620 * Math.sin(Math.PI * progress);

  return <AbsoluteFill style={{background: night ? '#172641' : '#add9ee', overflow: 'hidden'}}>
    {night && <Svg>{STARS.map(([x, y, r]) => <path key={x}
      d={`M${x} ${y - r} L${x + 3} ${y - 3} L${x + r} ${y} L${x + 3} ${y + 3} L${x} ${y + r} L${x - 3} ${y + 3} L${x - r} ${y} L${x - 3} ${y - 3} Z`}
      fill="#fff4d1"/>)}</Svg>}
    {/* The sun is behind the opaque tent, including its roof peak. */}
    {run && <Sticker n="sun" x={sunX} foot={sunY + 120} h={240}/>}
    <Svg>
      <path d="M0 880 H1920 V1080 H0 Z" fill="#e8cc91"/>
      <path d="M0 880 H1920" stroke={INK} strokeWidth={8}/>
    </Svg>
    <Sticker n="tent_shut" x={960} foot={880} h={720}/>
    <Svg>{RUNS.map(({end}, i) => <Draw key={end}
      d={`M${145 + i * 80} 100 L${131 + i * 80} 270`}
      p={f < end ? 0 : Math.min(1, (f - end + ABOUT) / 2)}
      w={18}/>)}</Svg>
  </AbsoluteFill>;
};
