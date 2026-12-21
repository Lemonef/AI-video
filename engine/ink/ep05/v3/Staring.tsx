import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, PAPER, Svg, YELLOW, ramp, shake, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const BUT = t(1.12), GOES = t(1.92), QUIET = t(2.12);
const NOBODY = t(3.10), CHANGES = t(3.38), THEIR = t(3.86), MIND = t(4.06);
const BLINK = MIND + 10, TWITCH = MIND + 21;

export const Staring: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = ramp(f, GOES, QUIET + 5, 1, 1.06);
  const day = f >= THEIR ? 3 : f >= CHANGES ? 2 : 1;
  const flipAt = f >= THEIR ? THEIR : f >= CHANGES ? CHANGES : NOBODY;
  const flipping = f >= flipAt && f < flipAt + 6;
  const flip = flipping ? 0.12 + 0.88 * Math.abs(Math.cos((f - flipAt) / 6 * Math.PI)) : 1;
  const opening = ramp(f, GOES, QUIET, 0.04, 1);
  const blink = f < BLINK || f >= BLINK + 10 ? 1
    : f < BLINK + 4 ? ramp(f, BLINK, BLINK + 4, 1, 0.025)
      : ramp(f, BLINK + 5, BLINK + 10, 0.025, 1);
  const twitch = f >= TWITCH && f < TWITCH + 10
    ? Math.sin((f - TWITCH) * 2.2) * 4 * (1 - (f - TWITCH) / 10) : 0;

  return <AbsoluteFill style={{background: '#f0913a', overflow: 'hidden'}}>
    <Svg>
      <path d="M960 0 L931 145 L987 270 L937 410 L984 555 L938 700 L988 845 L953 980 L960 1080 H1920 V0 Z" fill="#3f8f8c"/>
      <path d="M960 0 L931 145 L987 270 L937 410 L984 555 L938 700 L988 845 L953 980 L960 1080" fill="none" stroke={INK} strokeWidth={12} strokeLinejoin="round"/>
      <path d="M55 1000 H875 M1065 1000 H1865" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round"/>
    </Svg>

    <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '440px 1000px'}}>
      <Sticker n="tent_shut" x={440} foot={1000} h={700}/>
      {f >= GOES && <Svg>
        <g transform={`translate(${440 + twitch} 700) scale(1 ${opening * blink})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
          <path d="M-108 -22 Q-57 -49 -12 -19 Q-20 29 -62 27 Q-102 26 -108 -22 Z" fill="white"/>
          <path d="M12 -19 Q57 -49 108 -22 Q102 26 62 27 Q20 29 12 -19 Z" fill="white"/>
          <ellipse cx={-36} cy={0} rx={9} ry={14} fill={INK} stroke="none"/>
          <ellipse cx={85} cy={0} rx={9} ry={14} fill={INK} stroke="none"/>
          <path d="M-111 -48 L-14 -27 M14 -27 L111 -48" fill="none" strokeWidth={12} strokeLinecap="round"/>
        </g>
        {f >= TWITCH && f < TWITCH + 10 && <path d="M565 660 l22 -15 M571 684 l27 2" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round"/>}
      </Svg>}
    </div>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '1480px 1000px'}}>
      <Person n="you_refuse" x={1480} foot={1000} h={560}/>
    </div>

    <At x={960} y={148}>
      <div style={{transform: shake(f, BUT, 9, 9)}}><Marker size={200} color={YELLOW} line={14}>VS</Marker></div>
    </At>
    <At x={960} y={408}>
      <div style={{width: 270, height: 270, transform: shake(f, flipAt, 7, 7)}}>
        <svg width={270} height={270} viewBox="0 0 270 270" style={{position: 'absolute', inset: 0}}>
          <circle cx={135} cy={135} r={126} fill={INK}/>
          <circle cx={135} cy={129} r={123} fill={PAPER} stroke={INK} strokeWidth={9}/>
          {f < NOBODY && <path d="M15 129 H255" stroke={INK} strokeWidth={4}/>}
          <path d="M15 113 V144 M255 113 V144" stroke={INK} strokeWidth={12} strokeLinecap="round"/>
        </svg>
        {f >= NOBODY && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scaleY(${flip})`}}>
          <Marker size={72} color={INK} line={0}>DAY {day}</Marker>
        </div>}
      </div>
    </At>
  </AbsoluteFill>;
};
