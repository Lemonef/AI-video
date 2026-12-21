import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, ramp, Svg, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const SAME = t(0.08), SAND = t(0.22), AS = t(0.58), YOU = t(0.74);
const JUST = t(1.50), AS_THIRSTY = t(1.68), THIRSTY = t(1.88);
const SAME_AS = t(2.28), SAME_YOU = t(2.50);
const LANDINGS = [0, SAME, SAND, AS, YOU, JUST, AS_THIRSTY, THIRSTY, SAME_AS, SAME_YOU];
const GROUND = 950, PERSON_HEIGHT = 640;

export const SameSame: React.FC = () => {
  const f = useCurrentFrame();
  // Each spoken beat plants both cutouts; the silent tail keeps the same stride.
  const previous = [...LANDINGS].reverse().find((at) => at <= f) ?? 0;
  const next = LANDINGS.find((at) => at > f);
  const phase = next === undefined ? ((f - SAME_YOU) % 12) / 12 : (f - previous) / (next - previous);
  const bounce = 11 * Math.sin(Math.PI * phase) ** 2;
  const waterHeight = 396 * 0.6 * (1 - ramp(f, JUST, SAME_AS));
  // One small, shared wobble on reaching empty, then a completely still tube.
  const emptyAge = f - SAME_AS;
  const wobble = emptyAge >= 0 && emptyAge <= 8 ? 4 * Math.sin(emptyAge * Math.PI / 4) * (1 - emptyAge / 8) : 0;
  const dividerY = ramp(f, SAME_AS, SAME_YOU, 0, 1090);
  const united = f >= SAME_AS;

  return <AbsoluteFill style={{background: united ? '#e8c777' : '#b5483f', overflow: 'hidden'}}>
    {!united && <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: '#9aa65c'}}/>}
    <Svg>
      <path d={`M0 ${GROUND} H1920`} stroke={INK} strokeWidth={6} fill="none"/>
      {/* Repeating sand marks stay wholly inside each half and share one clock. */}
      {[0, 960].map((half) => <g key={half} stroke={INK} strokeWidth={5} strokeLinecap="round">
        {Array.from({length: 8}, (_, i) => {
          const x = half + 24 + ((i * 112 - f * 6 % 896 + 896) % 896);
          const y = 989 + (i % 2) * 46;
          return <path key={i} d={`M${x} ${y} h26`}/>;
        })}
      </g>)}
    </Svg>
    <Person n="alex_walk" x={480} foot={GROUND - bounce} h={PERSON_HEIGHT}/>
    <Person n="you_walk" x={1440} foot={GROUND - bounce} h={PERSON_HEIGHT}/>
    <Svg>
      {[160, 1120].map((x) => <g key={x} transform={`translate(${x + wobble} 170)`}>
        <rect x={0} y={0} width={90} height={420} rx={24} fill="#f5eedb" stroke={INK} strokeWidth={8}/>
        {waterHeight > 0 && <rect x={12} y={408 - waterHeight} width={66} height={waterHeight} fill="#439cbd"/>}
        {waterHeight > 0 && <path d={`M12 ${408 - waterHeight} H78`} fill="none" stroke={INK} strokeWidth={5}/>}
        <path d="M12 408 H78 M23 24 V133" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round"/>
        {[90, 180, 270, 360].map((y) => <path key={y} d={`M68 ${y} h10`} stroke={INK} strokeWidth={4}/>)}
      </g>)}
      {f < SAME_YOU && <path d={`M960 ${dividerY} V${1080 + dividerY}`} stroke={INK} strokeWidth={12} fill="none"/>}
    </Svg>
  </AbsoluteFill>;
};
