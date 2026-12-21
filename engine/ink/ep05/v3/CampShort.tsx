import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const FAST = t(.74), KILLS = t(1.86), THEM = t(2.12), SO = t(3.06);
const ALEX = t(3.2), STARTS = t(3.8), MAKING = t(4.08), CAMP = t(4.4);
const WELL = t(4.74), SHORT = t(5.04), WATER = t(5.68), ON = t(6.4), PURPOSE = t(6.52);
const blue = '#43bdeb';

const Tent = ({x, h}: {x: number; h: number}) => (
  <g transform={`translate(${x} 900) scale(${h / 230})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path fill="#efd39d" d="M-128 -4 L-27 -226 H36 L128 -4Z"/>
    <path fill="#fff6dc" d="M-128 -4 L-27 -226 L79 -4Z"/>
    <path fill="#bb8152" d="M-73 -4 L-27 -154 L14 -4Z"/>
  </g>
);

export const CampShort: React.FC = () => {
  const f = useCurrentFrame();
  const pool = 1500 + ramp(f, WATER, WATER + 13, 0, 60);
  const bob = 626 + 15 * Math.sin(f * .17);
  const stride = Math.abs(Math.sin(f * .32 + Math.max(0, f - FAST) * .15));
  const run = f < ALEX;
  const x = 900 + ramp(f, 0, FAST, 0, 24) + ramp(f, FAST, KILLS, 0, 32)
    + ramp(f, THEM, SO, 0, 20) - ramp(f, SO, ALEX, 0, 26);
  const step = ramp(f, ALEX, STARTS);
  const dust = ramp(f, SO, STARTS);
  const fall = ramp(f, MAKING, CAMP, 0, 1, p => p * p);
  const impact = Math.sin(Math.PI * ramp(f, CAMP, CAMP + 9));
  const end = 794 + (pool - 810) * ramp(f, WELL, WATER);
  const tied = f >= ON;
  const pull = ramp(f, ON, PURPOSE + 3);
  const angle = pull * (11 + .4 * Math.sin(f * .8));
  const rad = angle * Math.PI / 180;
  // Pivot on the leading toe, 10 px left of the image centre.
  const cx = x + 10 * (Math.cos(rad) - 1), foot = 900 + 10 * Math.sin(rad);
  // At 460 high, the tunic spans [6,106) at row 280 of the 261px wide cutout.
  const knotX = cx - 125 * Math.cos(rad) + 180 * Math.sin(rad);
  const knotY = foot - 125 * Math.sin(rad) - 180 * Math.cos(rad);
  const tremble = 3 * Math.sin(f * 1.9) * pull;
  const rope = `M488 870 Q${(488 + knotX) / 2} ${(870 + knotY) / 2 + tremble} ${knotX} ${knotY}`;

  return <AbsoluteFill style={{background: '#fff9e9'}}>
    <Svg>
      <path fill="#f2d39a" d="M0 900H1920V1080H0Z"/>
      <path stroke={INK} strokeWidth={6} d="M0 900H1920"/>
      <g transform={`translate(${pool} 900)`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
        <path fill={blue} d="M0 0H340Q306 69 170 69T0 0Z"/>
        <path stroke="#ddfaff" strokeLinecap="round" d="M80 20h68m32 13h53"/>
        <g transform={`translate(170 ${bob - 900})`}>
          <path fill={blue} d="M0 -86C-18 -49 -64 -5 -64 24a64 62 0 0 0 128 0C64 -5 18 -49 0 -86Z"/>
          <path fill="none" stroke="white" strokeWidth={12} strokeLinecap="round" d="M-35 7q-14 27 8 45"/>
        </g>
      </g>
      {run && <g stroke={INK} strokeLinecap="round" strokeWidth={8}>
        {[520, 605, 662, 755, 820].map((y, i) => {
          const phase = ((f * (f < FAST ? 17 : 29) + i * 73) % 220);
          return <path key={i} d={`M${72 + phase + 57 * (i % 2)} ${y} L${x - 196 - phase / 2} ${y - 12}`}/>;
        })}
      </g>}
      {f >= KILLS && f < THEM + 6 && <g transform={`translate(${x + 120} 402) scale(${ramp(f, KILLS, THEM)})`} stroke="#d55034" strokeWidth={10} strokeLinecap="round">
        <path d="M0 0l15 -62M35 12l56 -44M54 48l58 -5"/>
      </g>}
      {f >= CAMP + 5 && <Tent x={668} h={214 * ramp(f, CAMP + 5, WELL + 4)}/>}
      {f > CAMP && <Tent x={521} h={278 * ramp(f, CAMP, WELL - 3)}/>}
      {f > WELL && <g stroke={INK} strokeWidth={12} strokeLinecap="round" fill="none">
        <path strokeDasharray="32 23" d={`M794 990H${end}`}/>
        {f >= SHORT && <path d={`M827 960L794 990L827 1020 M${end - 33} 960L${end} 990L${end - 33} 1020`}/>}
      </g>}
    </Svg>
    {f >= MAKING && <Sticker n="tent_shut" x={250} foot={500 + 400 * fall - 17 * impact} h={480}/>}
    {f >= ALEX && <Person n={f < PURPOSE ? 'alex_point' : 'alex_stand'} flip x={1450 - 120 * step} foot={900 - 30 * Math.sin(Math.PI * step)} h={620}/>}
    {run ? <Person n="you_run" x={x} foot={900 - 24 * stride} h={460} r={-6 * dust}/>
      : <Person n="you_thirsty" x={cx} foot={foot} h={460} r={angle}/>}
    <Svg>
      {f >= SO && f < STARTS && <g transform={`translate(${x - 65 - 75 * dust} 890) scale(${.35 + dust})`} opacity={1 - dust ** 4} stroke={INK} strokeWidth={6} fill="#fff1c7" strokeLinecap="round">
        <path d="M0 0H-113a21 21 0 1 1 13 -38a30 30 0 0 1 57 15Q-18 -27 0 0Z"/>
        <path d="M-157 -4h-52m65 -42l-36 -13"/>
      </g>}
      {tied && <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        {/* The tent hem ends at (488,870), row 450 of the scaled sticker. */}
        <path fill="#ad7044" strokeWidth={6} d="M487 899l-16 -47 17 -5 12 52Z"/>
        {[14, 6].map(width => <g key={width} strokeWidth={width} stroke={width === 14 ? INK : '#e9af58'} fill="none">
          <path d={rope}/>
          <path d="M476 873l20 -6"/>
          <path transform={`translate(${cx} ${foot}) rotate(${angle})`} d="M-125 -180Q-77 -165 -25 -180Q-75 -188 -125 -180Z"/>
        </g>)}
        <circle cx={knotX} cy={knotY} r={9} fill="#e9af58" strokeWidth={5}/>
      </g>}
    </Svg>
  </AbsoluteFill>;
};
