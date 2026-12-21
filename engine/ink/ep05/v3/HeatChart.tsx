import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {At, INK, Marker, RED, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const DOES = t(0.92), THERES = t(1.80), MEAT = t(1.90);
const FOR = t(2.10), DINNER = t(2.22), NOBODY = t(3.44), ASKS = t(3.72);
const FLOOR = 1000;
const LANDINGS = [DOES, DOES + 12, THERES - 4, MEAT, FOR, DINNER];
const MULES = [[210, FLOOR], [390, FLOOR], [570, FLOOR], [300, 820], [480, 820], [390, 640]];
const BOWLS = [[1309, FLOOR], [1519, FLOOR], [1729, FLOOR], [1414, 900], [1624, 900], [1519, 800]];

// The pair shares one drop offset, including its exact impact frame.
const drop = (f: number, i: number) => {
  const at = LANDINGS[i], start = i === 0 ? 0 : LANDINGS[i - 1];
  return ramp(f, start, at, i === 0 ? -500 : -260, 0, Easing.in(Easing.quad));
};

const Bowl: React.FC<{x: number; foot: number; f: number; phase: number}> = ({x, foot, f, phase}) => (
  <svg width={260} height={260} viewBox="-130 -260 260 260" style={{position: 'absolute', left: x - 130, top: foot - 260, overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      <g fill="none" opacity={0.65}>
        {[-43, 43].map((sx, i) => {
          const curl = Math.sin(f * 0.13 + phase + i * 2) * 9;
          return <path key={sx} d={`M${sx} -151 C${sx - 24 + curl} -173 ${sx + 20 + curl} -190 ${sx} -218`}/>;
        })}
      </g>
      <path d="M-111 -98 Q-105 -133 -72 -128 Q-64 -163 -30 -145 Q-4 -174 22 -145 Q58 -163 75 -131 Q103 -140 112 -99 Z" fill="#775037"/>
      <path d="M-125 -99 Q-112 -8 -38 -4 H38 Q112 -8 125 -99 Z" fill="#ae5941"/>
      <path d="M-125 -99 Q0 -74 125 -99" fill="none"/>
      <path d="M-63 -123 l24 -9 M17 -132 l23 12" fill="none" strokeWidth={6}/>
    </g>
  </svg>
);

export const HeatChart: React.FC = () => {
  const f = useCurrentFrame(), frozen = Math.min(f, NOBODY);
  const hop = Math.max(0, ...LANDINGS.map((at) => {
    const age = frozen - at;
    return age >= 0 && age < 8 ? Math.sin(age / 8 * Math.PI) * 18 : 0;
  }));
  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <Svg><path d="M10 1000 Q960 996 1910 1000" fill="none" stroke={INK} strokeWidth={5}/></Svg>
    {MULES.map(([x, foot], i) => {
      if (i > 0 && frozen < LANDINGS[i - 1]) return null;
      return <Sticker key={i} n="mule_dead" x={x} foot={foot + drop(frozen, i)} w={400} h={240}/>;
    })}
    {BOWLS.map(([x, foot], i) => {
      if (i > 0 && frozen < LANDINGS[i - 1]) return null;
      return <Bowl key={i} x={x} foot={foot + drop(frozen, i)} f={f} phase={i}/>;
    })}
    {/* Tags are above every cutout so later bodies cannot hide an earlier verdict. */}
    {MULES.map(([x, foot], i) => frozen < LANDINGS[i] ? null :
      <React.Fragment key={i}>
        <Svg><path d={`M${x - 100} ${foot - 220} q-14 26 0 55`} fill="none" stroke={INK} strokeWidth={4}/></Svg>
        <At x={x - 90} y={foot - 131} r={i % 2 ? 5 : -5}>
          <div style={{width: 148, height: 80, background: '#fff', border: `5px solid ${INK}`, borderRadius: '3px 14px 5px 3px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Marker size={56} color={RED}>HEAT</Marker>
          </div>
        </At>
      </React.Fragment>
    )}
    <Person n={f >= ASKS ? 'you_side_eye' : 'you_stand'} x={945} foot={FLOOR - hop} h={680}/>
    {f >= ASKS && <Bowl x={ramp(f, ASKS, ASKS + 12, 1775, 1110)} foot={FLOOR} f={f} phase={7}/>}
  </AbsoluteFill>;
};
