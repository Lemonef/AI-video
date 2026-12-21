import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, Marker, RED, Svg, pop, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const PART = t(0.88), SENT = t(1.64), INLAND = t(2.48), ELEPHANTS = t(3.48);
const LATER = t(4.38), BY = t(5.06), SHIP = t(5.26), REST = t(6.06);
const FOLLOW = t(6.30), ALEX = t(6.64), COAST = t(7.64), THROUGH = t(7.92);
const DESERT = t(8.48), NAME = t(9.18), THAT = t(10.10), YOU = t(10.40), AGAIN = t(11.4);
const sea = '#6bb4d6';
const shore = 'M0 820 Q200 766 420 800 T860 789 T1300 780 T1660 777 Q1800 745 1920 760';
const road = 'M1180 600 Q930 340 630 340 H-20';
const trail = 'M1660 720 Q1450 750 1300 720 T860 729 T420 740 Q200 706 0 760';
const startX = (i: number) => 1040 + 116 * i + (i >= 6 ? 10 : 0);
const feet = [580, 630, 560, 616, 572, 720, 600, 560];
const height = (i: number) => i === 5 ? 360 : 300;
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

const Route = ({d, color, progress}: {d: string; color: string; progress: number}) =>
  <path d={d} fill="none" stroke={color} strokeWidth={15} strokeLinecap="round"
    strokeDasharray="32 28" clipPath={`inset(0 0 0 ${100 * (1 - progress)}%)`}/>;

export const ThreeWays: React.FC = () => {
  const f = useCurrentFrame();
  const linear = (a: number, b: number) => ramp(f, a, b, 0, 1, Easing.linear);
  const step = (i: number) => Math.abs(Math.sin((f + i * 4) * 0.39));
  const yellow = ramp(f, THROUGH, DESERT + 8);
  const sail = linear(SHIP + 7, NAME);
  const shipX = mix(2110, 1730, ramp(f, BY, SHIP + 7)) - sail * 1440;
  const shipFoot = 1034 + 5 * Math.sin(f * 0.24);
  const march = linear(FOLLOW, THAT);
  const pinBounce = Math.max(0, Math.sin(Math.PI * linear(AGAIN, AGAIN + 13)));
  const pinY = 336 - 128 * (1 - ramp(f, THAT, YOU)) - 34 * pinBounce
    - 12 * Math.max(0, Math.sin(Math.PI * linear(YOU, YOU + 8)));

  return <AbsoluteFill style={{background: sea, overflow: 'hidden'}}>
    <Svg>
      <path d={shore + ' V0 H0 Z'} fill="#ead7a0"/>
      <path d="M1760 -20 C1600 200 1930 300 1750 480 S1880 650 1710 790"
        fill="none" stroke={sea} strokeWidth={76}/>
      <g fill="none" stroke="#bb9954" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        {[[140,150],[405,535],[745,125],[110,652],[1390,138]].map(([x,y]) =>
          <path key={x} transform={`translate(${x} ${y})`} d="M0 0 l40 -56 39 56 M60 -28 l29 -42 49 70"/>)}
      </g>
      <path d={shore + ' L1920 745 Q1510 640 1160 300 Q820 20 0 80 Z'}
        fill="#ffe444" clipPath={`inset(0 0 0 ${100 * (1 - yellow)}%)`}/>
      <path d={shore} fill="none" stroke={INK} strokeWidth={9}/>
      <g stroke="#bde7ef" strokeWidth={6} strokeLinecap="round" fill="none">
        {[[102,915],[456,1018],[795,890],[1110,1020],[1430,874],[1740,1008]].map(([x,y]) =>
          <path key={x} transform={`translate(${x + 9 * Math.sin(f / 14 + x)} ${y})`} d="M0 0 q18 17 36 0 q18 17 36 0"/>)}
      </g>
      <Route d={road} color="#30834a" progress={mix(0.39, 1, linear(SENT, INLAND + 7)) * Number(f >= SENT)}/>
      <Route d="M1920 960 H0" color="white" progress={linear(BY, COAST)}/>
      <Route d={trail} color={RED} progress={mix(0.15, 1, linear(REST, COAST)) * Number(f >= REST)}/>
    </Svg>

    {f >= PART && f < ELEPHANTS && (() => {
      const x = 780 - 1240 * linear(SENT, ELEPHANTS);
      const foot = 340 + Math.pow(Math.max(0, x - 630) / 550, 2) * 260;
      return <Sticker n="elephant" x={x} foot={foot} h={300 * pop(f, PART)}
        r={f >= SENT ? 2 * Math.sin(f * 0.45) : 0}/>;
    })()}
    {[0, 1].map(i => {
      const travel = linear(SENT, ELEPHANTS + 4);
      const x = startX(i) - 1280 * travel;
      const foot = 340 + (feet[i] - 340) * Math.pow(Math.max(0, x - 630) / (startX(i) - 630), 2);
      return x < -90 ? null : <Person key={i} n={f < SENT ? 'you_stand' : 'you_walk'} flip={f >= SENT}
        x={x} foot={foot} h={300 - (f >= SENT ? 8 * step(i) : 0)}/>;
    })}

    {f >= BY && <AbsoluteFill style={{transform: 'scaleX(-1)'}}>
      <Sticker n="greek_ship" x={1920 - shipX} foot={shipFoot} h={300}/>
    </AbsoluteFill>}
    {[6, 7].map(i => {
      const board = linear(LATER, SHIP + 7);
      const h = mix(300, 240, board);
      const top = mix(feet[i] - 300, shipFoot - 192, board);
      const x = mix(startX(i), shipX + (i === 6 ? -54 : 54), linear(SHIP, SHIP + 7));
      return <AbsoluteFill key={i} style={{clipPath: `inset(0 0 ${Math.max(0, 1080 - Math.min(top + h, shipFoot - 108))}px 0)`}}>
        <Person n="you_stand" x={x} foot={top + h} h={h}/>
      </AbsoluteFill>;
    })}

    {[2, 3, 4, 5].map((i, j) => {
      const last = i === 5;
      const join = ramp(f, REST + j * 3, ALEX + j * 3);
      const x = startX(i) + (j * 94 - 60) * join - 552 * march - (last ? 0 : 102 * linear(THAT, AGAIN));
      const walking = f >= FOLLOW + j * 3;
      const shrug = last && f >= THAT;
      const foot = mix(feet[i], 728 + 11 * Math.sin(x / 130), join);
      const h = mix(height(i), j === 0 ? 340 : 300, join);
      return <Person key={i} n={shrug ? 'you_shrug' : !walking ? 'you_stand' : j === 0 ? 'alex_walk' : 'you_walk'}
        flip={walking && !shrug} x={x} foot={foot} h={h - (walking && !shrug && f < AGAIN ? 9 * step(i) : 0)}
        r={shrug ? -3 * pinBounce : 0}/>;
    })}
    {f >= DESERT && <div style={{position: 'absolute', left: 48, top: 115, width: 1000,
      textAlign: 'center', transform: `scale(${0.87 + 0.13 * pop(f, DESERT)})`, opacity: ramp(f, DESERT, DESERT + 5)}}>
      <Marker size={130}><span style={{letterSpacing: 31}}>GEDROSIA</span></Marker>
    </div>}
    {f >= THAT && <div style={{position: 'absolute', left: 1290 - 130, top: pinY - 162,
      width: 260, height: 232, opacity: ramp(f, THAT, THAT + 4)}}>
      <svg width="260" height="232" style={{position: 'absolute'}}>
        <path d="M130 225 C95 175 9 168 9 90 C9 -20 251 -20 251 90 C251 168 165 175 130 225 Z"
          fill={RED} stroke={INK} strokeWidth={9} strokeLinejoin="round"/>
      </svg>
      <div style={{position: 'absolute', top: 43, width: '100%', textAlign: 'center'}}>
        <Marker size={84} color="white">YOU</Marker>
      </div>
    </div>}
  </AbsoluteFill>;
};

