import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, Hand, INK, Marker, Svg, pop, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const ARRIAN = t(0.08), SAYS = t(0.32), PICKED = t(1.46), UP = t(1.72);
const EVERY = t(2.56), MAN = t(2.92), HAD = t(3.24), JUST = t(3.40);
const HAD_AGAIN = t(3.68), A = t(3.96), DRINK = t(4.04);
const DROP_AT = [EVERY, MAN, HAD, JUST, HAD_AGAIN, A];
const XS = [710, 926, 1142, 1358, 1574, 1790];
const FLOOR = 960, FINAL_HOP = DRINK + 23;
const pulse = (f: number, at: number, length: number) =>
  f < at || f > at + length ? 0 : Math.sin((f - at) / length * Math.PI);

export const ArrianWrites: React.FC = () => {
  const f = useCurrentFrame();
  // A straight ground stroke reaches each foot on the same frame as its hop.
  const lineEnd = ramp(f, SAYS + 5, SAYS + 29, 414, 1920, (v) => v);
  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <Svg>
      <path d="M78 960 H1920" fill="none" stroke={INK} strokeWidth={3}/>
      {f >= SAYS && <>
        <path d="M414 655 Q458 774 414 960" pathLength={1}
          strokeDasharray="1 2" strokeDashoffset={1 - ramp(f, SAYS, SAYS + 5)}
          fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round"/>
        {f >= SAYS + 5 && <path d={`M414 960 H${lineEnd}`} fill="none"
          stroke={INK} strokeWidth={9} strokeLinecap="round"/>}
      </>}
    </Svg>

    <At x={330} y={115} s={1 + pulse(f, ARRIAN, 9) * 0.045}>
      <Marker size={120}>ARRIAN</Marker>
    </At>
    <At x={330} y={212}><Hand size={56}>~450 years later</Hand></At>
    <Person n="arrian_write" x={330} foot={FLOOR} h={700}/>

    {XS.map((x, i) => {
      const riseAt = PICKED + i * 4;
      const age = f - riseAt;
      const standing = age >= 4;
      const squash = pulse(f, riseAt, 4);
      const stretch = pulse(f, riseAt + 4, 7);
      const h = standing ? 480 + stretch * 34 : 370 - squash * 30;
      const passAt = SAYS + 5 + Math.round((x - 414) / (1920 - 414) * 24);
      const hop = pulse(f, passAt, 9) * 17 + pulse(f, FINAL_HOP, 12) * 13;
      const sway = standing ? 0 : Math.sin(f * 0.12 + i * 0.85) * 1.7;
      const tickAt = Math.max(UP, riseAt + 4);
      const tickAge = f - tickAt;
      const dropScale = f >= DRINK ? 1 : Math.min(1.12, pop(f, DROP_AT[i]));
      return <React.Fragment key={x}>
        <Person n={standing ? 'you_stand' : 'you_thirsty'} x={x}
          foot={FLOOR - hop} h={h} r={sway}/>
        {tickAge >= 0 && tickAge < 9 && <Svg>
          <g transform={`translate(${x} 423)`} stroke={INK} strokeWidth={6}
            strokeLinecap="round" opacity={1 - tickAge / 9}>
            <path d="M-38 13 l-14 -22 M0 0 v-29 M38 13 l14 -22"/>
          </g>
        </Svg>}
        {f >= DROP_AT[i] && <Svg>
          <g transform={`translate(${x} 326) scale(${dropScale})`}>
            <path d="M0 -91 C-17 -60 -68 -8 -68 32 C-68 112 68 112 68 32 C68 -8 17 -60 0 -91 Z"
              fill={f >= DRINK ? 'none' : '#45b6e9'} stroke={INK}
              strokeWidth={f >= DRINK ? 6 : 7}
              strokeDasharray={f >= DRINK ? '1 14' : undefined}
              strokeLinecap="round"/>
          </g>
        </Svg>}
      </React.Fragment>;
    })}
  </AbsoluteFill>;
};
