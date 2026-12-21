import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, RED, Svg, ramp, slam, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const YEARS = t(0.20), INDIA = t(3.14);
const ticks = Array.from({length: 8}, (_, i) => i === 0 ? 0 : Math.round(YEARS + i * (INDIA - YEARS) / 7));

// Sample the same bends for the ink and the feet, spacing steps by arc length.
const road = [{x: 410, y: 900, distance: 0}];
for (const [a, b, c, d, endX, endY] of [
  [660, 900, 680, 710, 920, 800],
  [1160, 890, 1360, 1030, 1590, 965],
  [1850, 892, 1400, 690, 1160, 665],
  [870, 635, 1000, 480, 1440, 480],
]) {
  const start = road[road.length - 1];
  for (let i = 1; i <= 100; i++) {
    const u = i / 100, v = 1 - u;
    const cubic = (p: number, q: number, r: number, s: number) =>
      v ** 3 * p + 3 * v * v * u * q + 3 * v * u * u * r + u ** 3 * s;
    const x = cubic(start.x, a, c, endX), y = cubic(start.y, b, d, endY);
    const prev = road[road.length - 1];
    road.push({x, y, distance: prev.distance + Math.hypot(x - prev.x, y - prev.y)});
  }
}
const length = road[road.length - 1].distance;
const path = road.map(({x, y}, i) => (i ? 'L' : 'M') + x + ' ' + y).join('');

const Sign = ({x, y, label}: {x: number; y: number; label: string}) => <>
  <Svg>
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <path d="M-16 0 L-21 -222 H16 L15 0Z" fill="#ad6b39"/>
      <path d="M-118 -204 L86 -210 L129 -163 L88 -111 L-114 -105 L-103 -128 L-119 -138Z" fill="#eaa95d"/>
      <path d="M-91 -191 l62 -2 M34 -125 l46 -3 M-6 -88 L-4 -40" stroke="#985329" strokeWidth={5} strokeLinecap="round"/>
      <circle cx="-95" cy="-157" r="5"/><circle cx="96" cy="-160" r="5"/>
    </g>
  </Svg>
  <At x={x} y={y - 158}><Marker size={62}>{label}</Marker></At>
</>;

const Puff = ({x, y, age, dx, size}: {x: number; y: number; age: number; dx: number; size: number}) => {
  const travel = ramp(age, 0, 16);
  return <g transform={`translate(${x + dx * travel} ${y - 67 * travel}) scale(${size * (0.35 + travel)})`}
    opacity={ramp(age, 7, 17, 1, 0)} fill="#f9eaca" stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-48 10 Q-69 -15 -36 -22 C-37 -59 15 -63 21 -31 Q56 -39 52 -7 Q79 17 30 16Z"/>
    <circle cx={-68} cy={-38} r={7}/><circle cx={48} cy={-54} r={5}/>
  </g>;
};

export const EightYears: React.FC = () => {
  const f = useCurrentFrame(), age = f - INDIA;
  const year = ticks.filter(at => at <= f).length;
  const distance = length * Math.min(1, f / INDIA);
  const i = Math.max(1, road.findIndex(p => p.distance >= distance));
  const p = road[i - 1], q = road[i];
  const u = (distance - p.distance) / (q.distance - p.distance);
  const x = p.x + u * (q.x - p.x), y = p.y + u * (q.y - p.y);
  const stride = distance / length * 14 * Math.PI;
  const step = Math.abs(Math.sin(stride));
  const impact = slam(f, INDIA, 1.31);
  return <AbsoluteFill style={{background: '#ecd9a8'}}>
    <Svg>
      <g fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round">
        <path d={path} strokeDasharray="49 43"/>
        <path d={path} strokeDasharray={`${distance} ${length + 1}`}/>
        <path d="M170 900 H410"/>
        <path d="M1440 480 H1690" strokeDasharray={age >= 0 ? undefined : "44 36"}/>
      </g>
    </Svg>
    <Sign x={170} y={900} label="HOME"/>
    <Sign x={1690} y={480} label="INDIA"/>
    <At x={258} y={156}><Marker size={190}>YEAR</Marker></At>
    <At x={540} y={156} s={year === 1 ? 1 : slam(f, ticks[year - 1], 1.18)}>
      <Marker size={190} color={RED}>{year}</Marker>
    </At>
    <Person n={age >= 6 ? 'you_thirsty' : 'you_walk'} x={x} foot={y - step * 10} h={380}
      flip={q.x < p.x} r={2 * Math.sin(stride)}/>
    {age >= 0 && <>
      <Sticker n="sandals" x={960} foot={1040 - 190 * (impact - 1)} h={560 * impact}/>
      <Svg>
        <Puff age={age} x={620} y={1020} dx={-174} size={1.15}/>
        <Puff age={age} x={1230} y={1030} dx={192} size={1}/>
        <Puff age={age} x={940} y={1042} dx={-69} size={0.78}/>
        {age >= 21 && <Puff age={age - 21} x={1210} y={1000} dx={124} size={0.72}/>}
      </Svg>
    </>}
  </AbsoluteFill>;
};

