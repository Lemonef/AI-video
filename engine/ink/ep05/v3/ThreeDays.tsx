import React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {Draw, INK, Svg, t} from '../../compositions/BuildCardProof';
import {Sticker} from './people';

// Three sun passes; the sky fades through night between them (no hard flicker), one tally mark per day.
const ABOUT = t(0.04);
const RUNS = [
  {start: 0, end: 12},
  {start: 18, end: 30},
  {start: 36, end: 45},
] as const;
const STARS = [[550, 112, 12], [1320, 105, 15], [1640, 270, 12],
  [1800, 125, 10], [380, 425, 11], [1450, 460, 10]] as const;

export const ThreeDays: React.FC = () => {
  const f = useCurrentFrame();
  const run = RUNS.find(({start, end}) => f >= start && f <= end);
  const night = Math.max(0, ...[15, 33].map(mid => 1 - Math.abs(f - mid) / 6));
  const progress = run ? (f - run.start) / (run.end - run.start) : 0;
  const sunX = 180 + 1560 * progress;
  const sunY = 760 - 620 * Math.sin(Math.PI * progress);

  return <AbsoluteFill style={{background: interpolateColors(night, [0, 1], ['#add9ee', '#172641']), overflow: 'hidden'}}>
    {night > 0 && <Svg><g opacity={night}>{STARS.map(([x, y, r]) => <path key={x}
      d={`M${x} ${y - r} L${x + 3} ${y - 3} L${x + r} ${y} L${x + 3} ${y + 3} L${x} ${y + r} L${x - 3} ${y + 3} L${x - r} ${y} L${x - 3} ${y - 3} Z`}
      fill="#fff4d1"/>)}</g></Svg>}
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
