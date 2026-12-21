import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, RED, Svg, YELLOW, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const SO = t(0.44), ALEXANDER = t(0.54), PICKS = t(1.08), A = t(1.34);
const DIRECTION = t(1.46), LEFT = t(2.62);
const ROCK = DIRECTION + 11;
const rock = (p: number, start: number, end: number) =>
  start + (end - start) * (1 - Math.cos(Math.PI * p)) / 2;

const angleAt = (f: number) => {
  if (f < PICKS) return 34 - 16 * (ROCK - PICKS) + 32 * (f - PICKS);
  if (f < ROCK) return 34 - 16 * (ROCK - f) ** 2 / (ROCK - PICKS);
  // Rock across the peg at 22.5 degrees, then lock on the wedge centre.
  if (f < ROCK + 7) return rock((f - ROCK) / 7, 34, 12);
  if (f < ROCK + 14) return rock((f - ROCK - 7) / 7, 12, 29);
  if (f < LEFT) return rock((f - ROCK - 14) / (LEFT - ROCK - 14), 29, 0);
  return 0;
};

export const LeftWheel: React.FC = () => {
  const f = useCurrentFrame();
  const angle = angleAt(f);
  const edge = angle - 45 * Math.round(angle / 45);
  const tick = Math.sign(angle - angleAt(f - 1)) * 21 * Math.max(0, 1 - (22.5 - Math.abs(edge)) / 8);
  const step = f < ALEXANDER ? ramp(f, SO, ALEXANDER) : ramp(f, ALEXANDER, A, 1, 0);
  const impact = slam(f, LEFT, 1.6);
  const burst = ramp(f, LEFT, LEFT + 18);
  return <AbsoluteFill style={{background: '#f39ab8', overflow: 'hidden'}}>
    <Svg>
      <g transform={`translate(1180 520) rotate(${f * 0.36})`}>
        {Array.from({length: 16}, (_, i) =>
          <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0 L1500 -148 V148 Z" fill="#ffb5ca"/>)}
      </g>
      <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        <path d="M110 1010 H570 M986 1010 H1374" strokeWidth={6}/>
        <path d="M1115 837 H1245 L1285 983 H1075 Z" fill="#d18c49" strokeWidth={11}/>
        <rect x={1020} y={971} width={320} height={38} rx={16} fill="#ffe4a0" strokeWidth={10}/>
        <g transform={`translate(1180 520) rotate(${angle})`}>
          <circle r={383} strokeWidth={14} fill="#fff1c0"/>
          {Array.from({length: 8}, (_, i) =>
            <g key={i} transform={`rotate(${45 * i - 22.5})`}>
              <path d="M0 0 H350 A350 350 0 0 1 247.487 247.487 Z" fill={i % 2 ? '#efb45e' : '#ffe09a'} strokeWidth={7}/>
              <circle cx={364} r={14} fill={YELLOW} strokeWidth={7}/>
              <circle transform="rotate(22.5)" cx={364} r={6} fill={INK} stroke="none"/>
            </g>)}
          <path d="M-312 0 L-108 -99 L-132 -39 L287 0 L-132 39 L-108 99 Z" fill="#fffdf0" strokeWidth={13}/>
          <path d="M-312 0 L-108 -99 L-132 -39 L0 -27 V27 L-132 39 L-108 99 Z" fill={RED} strokeWidth={13}/>
          <circle r={53} fill={YELLOW} strokeWidth={12}/>
          <circle r={19} fill={INK}/>
        </g>
        <g transform={`translate(737 520) rotate(${tick})`}>
          <path d="M-25 -53 L106 0 L-25 53 Z" fill={RED} strokeWidth={11}/>
          <circle r={13} fill="#fff1c0" strokeWidth={7}/>
        </g>
        {f >= LEFT && <>
          <path d="M1620 1060 H1895" strokeWidth={6}/>
          {Array.from({length: 38}, (_, i) => {
            const side = i % 2 ? 1 : -1;
            const x = 1180 + side * (300 + burst * (70 + i * 73 % 300));
            const y = 310 + i * 47 % 176 - burst * (90 + i * 31 % 235) + (f - LEFT) ** 2 * 0.64;
            return <rect key={i} transform={`translate(${x} ${y}) rotate(${i * 71 + f * 11})`}
              x={-7} y={-16} width={14} height={32} fill={[YELLOW, '#42cbbc', RED, '#fff'][i % 4]} strokeWidth={3}/>;
          })}
        </>}
      </g>
    </Svg>
    <Person n="alex_proud" x={340} foot={1010} h={700} r={-3 * step}/>
    {f >= LEFT && <>
      <Person n="you_side_eye" x={1760} foot={ramp(f, LEFT, LEFT + 10, 1560, 1060)} h={480}/>
      <At x={1180} y={130 * impact} s={impact}>
        <div style={{transform: shake(f, LEFT, 7, 9)}}>
          <Marker size={230} color={YELLOW} line={20}>LEFT!</Marker>
        </div>
      </At>
    </>}
  </AbsoluteFill>;
};
