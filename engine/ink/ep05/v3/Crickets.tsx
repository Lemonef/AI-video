import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';

const ONE = t(0.80);
const AIR = 6, REST = 3, STRIDE = AIR + REST;
const GROUND = 820;

export const Crickets: React.FC = () => {
  const f = useCurrentFrame();
  const hop = Math.min(2, Math.floor(f / STRIDE));
  const age = f - (ONE - (2 - hop) * STRIDE - AIR);
  const u = Math.min(1, age / AIR);
  const arc = 4 * u * (1 - u);
  const x = 1050 - 366 * (3 - hop - u);
  const foot = GROUND - 180 * arc;
  const squash = [0.24, 0.24, 0.12][age - AIR] ?? 0;
  const gaze = ramp(f, ONE + 5, ONE + 19, 0, 1, Easing.inOut(Easing.cubic));
  const twitch = [0, -10, -18, -6, 5, 2][Math.round(f) - (ONE + 22)] ?? 0;

  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <Svg>
      <path d={`M0 ${GROUND} H1920`} stroke={INK} strokeWidth={4}/>
      <g transform={`translate(${x} ${foot}) scale(${1.8 * (1 + squash / 2)} ${1.8 * (1 - squash)})`}
        stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="#86cf49">
        <path d="M-12 -65 L-54 -145 L-109 -4 H-92 M42 -53 L28 -4 H43" fill="none"/>
        <path d="M75 -114 C16 -129 -88 -102 -148 -51 Q-51 -13 74 -45 Z"/>
        <path d="M51 -105 Q-16 -133 -124 -61 Q-17 -54 51 -105Z" fill="#55ac42"/>
        <path d="M-84 -140 L-140 -4 H-120 M9 -48 L-10 -4 H6" fill="none"/>
        <path d="M-24 -51 Q-45 -62 -94 -137 Q-99 -160 -79 -151 Q-16 -96 -9 -69 Q-6 -50 -24 -51Z"/>
        <path d="M81 -142 Q56 -221 123 -246" fill="none"/>
        <path d="M0 0 Q47 -78 130 -57" transform={`translate(117 -143) rotate(${twitch})`} fill="none"/>
        <circle cx={99} cy={-94} r={55}/>
        <path d="M99 -68 Q108 -63 116 -69" fill="none" strokeWidth={6}/>
        {[83, 137].map(cx => (
          <g key={cx}>
            <circle cx={cx} cy={-123} r={27} fill="white"/>
            <circle cx={cx + 13 * (1 - gaze)} cy={-121 - 2 * gaze} r={9} fill={INK} stroke="none"/>
          </g>
        ))}
      </g>
    </Svg>
  </AbsoluteFill>;
};
