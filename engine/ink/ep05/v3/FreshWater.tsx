import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const THERE = t(0.08), FRESH = t(0.30), WATER = t(0.64);
const UNDER = t(0.94), IT = t(1.20);
const SECOND_DIG = FRESH + 5;
const BLUE = '#246b94';
const ground = (x: number) => 380 + x * 140 / 1250;

export const FreshWater: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = ground(620);
  // The two short strokes leave a readable pause before the breakthrough.
  const bottom = 550 + ramp(f, FRESH, FRESH + 2, 0, 55)
    + ramp(f, SECOND_DIG, SECOND_DIG + 2, 0, 30)
    + ramp(f, WATER, WATER + 2, 0, 115);
  const waterTop = ramp(f, WATER, WATER + 7, 750, 650);
  const hop = f >= IT && f <= IT + 8 ? Math.sin((f - IT) / 8 * Math.PI) * 32 : 0;
  const dropAge = f - WATER;
  const dropY = mouth - 20 - Math.sin(Math.min(1, Math.max(0, dropAge / 14)) * Math.PI) * 145;
  const labelY = ramp(f, UNDER, UNDER + 4, 752, 780);
  return <AbsoluteFill style={{background: '#f2eddb', overflow: 'hidden'}}>
    <Svg>
      {/* The ground and sea deliberately continue through the frame edges. */}
      <path d="M0 380 L1250 520 V1080 H0 Z" fill="#e9cc91"/>
      <path d="M0 900 Q630 850 1250 900 V1080 H0 Z" fill="#c49d65"/>
      <path d="M1250 520 H1920 V1080 H1250 Z" fill="#234d68"/>
      <path d="M0 380 L1250 520 H1920 M1250 520 V1080" fill="none" stroke={INK} strokeWidth={7}/>
      {Array.from({length: 34}, (_, i) => {
        const x = 45 + (i % 12) * 99;
        const y = ground(x) + 75 + Math.floor(i / 12) * 36;
        return <ellipse key={i} cx={x} cy={y} rx={i % 3 === 0 ? 7 : 4} ry={4} fill="#91764f"/>;
      })}
      <path d="M110 760 Q300 640 620 640 Q975 640 1195 760 Q980 900 620 900 Q290 900 110 760 Z"
        fill="#a9def0" stroke={INK} strokeWidth={6} strokeDasharray="17 13"/>
      <path d={`M545 ${ground(545)} L545 ${bottom - 10} Q620 ${bottom + 12} 695 ${bottom - 10} V${ground(695)}`}
        fill="#806444" stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
      {f >= WATER && <path d={`M549 ${waterTop} Q620 ${waterTop - 8 + Math.sin(f * 0.55) * 4} 691 ${waterTop} V${bottom - 13} Q620 ${bottom + 4} 549 ${bottom - 13} Z`}
        fill="#a9def0"/>}
      <path d={`M535 ${mouth - 10} L555 ${mouth - 7} M685 ${mouth + 7} L706 ${mouth + 10}`} stroke={INK} strokeWidth={7} strokeLinecap="round"/>
      {[FRESH, SECOND_DIG].map((at, j) => {
        const age = f - at;
        return age < 0 || age > 10 ? null : <g key={at} fill="#c49d65" stroke={INK} strokeWidth={4}>
          {[0, 1, 2, 3].map((i) => {
            const p = age / 10, side = i % 2 ? 1 : -1;
            const x = 620 + side * (40 + p * (105 + i * 13));
            const y = mouth - Math.sin(p * Math.PI) * (65 + i * 12) + p * 30;
            return <ellipse key={i} cx={x} cy={y} rx={12 + (i + j) % 2 * 5} ry={9} transform={`rotate(${side * age * 13} ${x} ${y})`}/>;
          })}
        </g>;
      })}
      {dropAge >= 0 && dropAge < 14 && <path d="M0 -53 C-12 -32 -37 -6 -37 15 C-37 61 37 61 37 15 C37 -6 12 -32 0 -53 Z"
        transform={`translate(620 ${dropY})`} fill="#83d3f0" stroke={INK} strokeWidth={6}/>}
      {[0, 1, 2].map((i) => <path key={i}
        d={`M${1335 + i * 175} ${567 + i % 2 * 34} q32 ${Math.sin((f - THERE) * 0.22 + i) * 6} 67 0`}
        fill="none" stroke="#7295a7" strokeWidth={5} strokeLinecap="round"/>)}
      {f >= WATER + 7 && <path d={`M570 658 q50 ${Math.sin(f * 0.4) * 5} 100 0`} fill="none" stroke={BLUE} strokeWidth={4}/>}
    </Svg>
    <Person n="alex_stand" x={430} foot={ground(430)} h={340}/>
    <Person n={f >= IT ? 'you_stand' : 'you_shrug'} x={820} foot={ground(820) - hop} h={320}/>
    {f >= UNDER && <>
      <At x={620} y={labelY}><Marker size={120} color={BLUE}>FRESH</Marker></At>
      <At x={1585} y={labelY}><Marker size={120} color="#fff">SALT</Marker></At>
    </>}
  </AbsoluteFill>;
};
