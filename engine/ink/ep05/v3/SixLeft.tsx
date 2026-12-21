import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const RIDES = t(0.16), WITH = t(0.68), MEN = t(1.08);
const GIVE = t(2.18), OUT = t(2.42), IN = t(2.58), HEAT = t(2.80);
const FALL_INTERVAL = 6;
const DROP_FRAMES = OUT - (GIVE + FALL_INTERVAL);
const order = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9];

const Sun = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g transform="translate(1790 108)" fill="#ffcf32" stroke={INK} strokeWidth={8}>
      {Array.from({length: 16}, (_, i) =>
        <rect key={i} transform={`rotate(${i * 22.5})`} x={-17} y={247} width={34} height={80} rx={3}/>)}
      <circle r={210}/>
    </g>
    <path d="M0 940H1920" stroke={INK} strokeWidth={5}/>
  </svg>
);

const HobbyHorse = ({drop, nod}: {drop: number; nod: number}) => (
  <g transform={`translate(-24 -18) rotate(${40 * drop + nod})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-5 -3L87 -141L99 -134L5 3Z" fill="#e7ae65"/>
    <g transform={`translate(92 -136) rotate(${drop * 24})`}>
      <path d="M-13 12L-41 5L-29 -3L-44 -12L-26 -16L-34 -28L-5 -33L6 -19Z" fill="#53312a"/>
      <path d="M-27 12L-7 -22L-10 -42L7 -30Q22 -31 28 -17L52 1Q58 10 47 20Q41 25 32 20L13 10L1 29Z" fill="#bf7040"/>
      <path d="M-26 10L3 28M33 -12L18 12" stroke="#842e23" strokeWidth={7}/>
      {drop > 0 ? <path d="M7 -18L19 -6M19 -18L7 -6" strokeLinecap="round"/> :
        <circle cx={13} cy={-12} r={4.5} fill={INK} stroke="none"/>}
      <circle cx={44} cy={7} r={3} fill={INK} stroke="none"/>
    </g>
  </g>
);

export const SixLeft: React.FC = () => {
  const f = useCurrentFrame();
  const pace = ramp(f, WITH, MEN);
  const close = ramp(f, IN, HEAT + 9, 0, 1, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{background: 'white', overflow: 'hidden'}}>
    <Sun/>
    {order.map(i => {
      const alex = i === 9;
      const h = alex ? 480 : 360;
      const ground = i % 2 ? 940 : 880;
      const age = i < 4 ? f - GIVE - FALL_INTERVAL * i : -1;
      const drop = ramp(age, -1, DROP_FRAMES, 0, 1, Easing.linear);
      // Track each pair until even the tip of the fallen toy has cleared the edge.
      const x = alex ? 1600 : 130 + 150 * i + (i >= 4 ? close * (100 - 6 * (i - 4)) : 0)
        - 56 * Math.max(0, age - DROP_FRAMES + 1);
      if (x < -220) return null;
      const phase = (f - RIDES) * Math.PI / 5 + i * 1.7;
      const lift = age >= 0 ? 0 : (5 + pace * 5) * (1 - Math.cos(phase));
      const foot = ground - lift;
      const dust = ((f + 3 * i) % 9) / 9;
      return <React.Fragment key={i}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform={`translate(${x} ${ground})`}>
            {age < 0 && <path d="M-54 -7h-32m17 -12h-21m35 -11h-10" stroke="#bb8649"
              strokeLinecap="round" strokeWidth={5} opacity={pace * (1 - dust)}
              transform={`translate(${-35 * dust} ${-12 * dust})`}/>}
            {!alex && i % 2 === 0 && <path d="M-85 0h158" stroke={INK} strokeWidth={4}/>}
          </g>
        </svg>
        <Person n={age >= 0 ? 'you_refuse' : alex ? 'alex_walk' : 'you_walk'}
          x={x} foot={foot} h={age >= 0 ? 220 : h}/>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform={`translate(${x} ${foot}) scale(${h / 360})`}>
            <HobbyHorse drop={drop} nod={age >= 0 ? 0 : Math.sin(phase) * 3}/>
          </g>
        </svg>
      </React.Fragment>;
    })}
  </AbsoluteFill>;
};

