import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, ramp, Svg, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const THE = t(0.46), OFFICERS = t(0.56), CLAP = t(0.90);
const SOME = t(1.98), OF = t(2.10), THEM = t(2.24), CRY = t(2.34);
const FLOOR = 970, BLUE = '#479ed4';
const CLAPS = [CLAP, CLAP + 6, CLAP + 12, SOME + 1, THEM, CRY + 3, CRY + 9, CRY + 15];

export const ClapCry: React.FC = () => {
  const f = Math.min(useCurrentFrame(), 88);
  const hit = CLAPS.reduce((last, at) => f >= at ? at : last, -100);
  const age = f - hit;
  const squash = age < 3 ? Math.sin((age + 1) * Math.PI / 4) : 0;
  const stamp = f >= CRY && age >= 3 && age <= 5 ? Math.sin((age - 3) * Math.PI / 2) * 12 : 0;
  const shove = ramp(f, OF, THEM);
  const clapX = 960 - 400 * shove;
  const cryX = ramp(f, SOME, THEM, 2110, 1370);
  const clapH = 780 - squash * 28;
  const rock = f < CLAP ? Math.sin(f * 0.17) * (f >= THE && f <= OFFICERS ? 1.8 : 1.2) : 0;
  const wet = ramp(f, CRY, CRY + 15);
  const left = 1370 - 920 * wet, right = 1370 + 270 * wet;
  const shake = age < 3 ? Math.sin(age * 2.3) * (3 - age) * 1.4 : 0;
  return <AbsoluteFill style={{background: '#f2c14e', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
      <Svg>
        <path d="M0 970 H1920" fill="none" stroke={INK} strokeWidth={6}/>
        {f >= CRY && <path d={`M${left} 970 C${left + 30} ${970 - 15 * wet} ${right - 90} ${970 - 22 * wet} ${right} 970 Q${right + 25} ${970 + 26 * wet} ${right - 45} ${970 + 30 * wet} H${left + 35} Q${left - 35} ${970 + 22 * wet} ${left} 970 Z`} fill={BLUE} stroke={INK} strokeWidth={6}/>}
      </Svg>
      <Person n="officer_clap" x={clapX} foot={FLOOR - stamp} h={clapH} r={rock}/>
      {f >= SOME && <Person n="officer_cry" x={cryX} foot={FLOOR} h={760}/>}
      <Svg>
        {age < 3 && <g stroke={INK} strokeWidth={10} strokeLinecap="round" fill="none" opacity={1 - age / 3}>
          <path d={`M${clapX + 169} ${FLOOR - stamp - clapH * 0.60} l38 -20 M${clapX + 175} ${FLOOR - stamp - clapH * 0.55} l48 0 M${clapX + 164} ${FLOOR - stamp - clapH * 0.50} l37 23 M${clapX - 22} ${FLOOR - stamp - clapH * 0.57} l-30 -24`}/>
        </g>}
        {Array.from({length: 8}, (_, i) => [-1, 1].map(side => {
          const at = CRY + i * 3, a = f - at;
          if (a < 0 || a > 18) return null;
          const u = a / 18;
          const x = 1370 + (side < 0 ? 0 : 87) + side * (20 + 325 * u);
          const y = 343 - 115 * u + 742 * u * u;
          const size = 7 + 11 * Math.min(1, a / 3);
          return <path key={`${i}-${side}`} d={`M0 ${-size * 1.5} C${size} ${-size * 0.2} ${size} ${size} 0 ${size} C${-size} ${size} ${-size} 0 0 ${-size * 1.5} Z`} transform={`translate(${x} ${y}) rotate(${-side * (45 + u * 90)})`} fill={BLUE} stroke={INK} strokeWidth={5}/>;
        }))}
        {f >= CRY && left <= clapX + 65 && age < 3 && [-1, 1].map(side => <g key={side} fill={BLUE} stroke={INK} strokeWidth={5}>
          <path d={`M${clapX + side * 65} 968 q${side * 32} -65 ${side * 65} -28 q${side * -5} 25 ${side * -35} 28 Z`}/>
          <ellipse cx={clapX + side * (115 + age * 13)} cy={929 + age * 8} rx={10} ry={15} transform={`rotate(${side * 30} ${clapX + side * (115 + age * 13)} ${929 + age * 8})`}/>
        </g>)}
      </Svg>
    </AbsoluteFill>
  </AbsoluteFill>;
};
