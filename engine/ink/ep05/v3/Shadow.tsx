import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {INK, ramp, Svg, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const WORD = {
  and: t(0.56), it: t(0.66), still: t(0.78), cost: t(1.16),
  him: t(1.50), a: t(1.66), drink: t(1.78), he: t(2.06),
  badly: t(2.26), wanted: t(2.76),
};
const FOOT = 860, HEIGHT = 640;

export const Shadow: React.FC = () => {
  const f = useCurrentFrame();
  // Each stride arrives on a word; successive strides cover less ground.
  const strides = [
    [0, WORD.and, 900, 1040],
    [WORD.it, WORD.still, 1040, 1130],
    [WORD.still, WORD.cost, 1130, 1200],
    [WORD.cost, WORD.him, 1200, 1250],
  ];
  const x = strides.reduce((value, [start, end, from, to]) =>
    value + ramp(f, start, end, 0, to - from), 900);
  const lift = strides.reduce((value, [start, end], i) => {
    if (f < start || f >= end) return value;
    return Math.sin((f - start) / (end - start) * Math.PI) * (9 - i * 2);
  }, 0);
  const turning = ramp(f, WORD.a, WORD.drink);
  const reaching = ramp(f, WORD.drink, WORD.wanted);
  const tremble = f < WORD.badly ? 0 : Math.sin((f - WORD.badly) * 1.8) * 0.004;
  const pointing = f >= WORD.drink;
  const shadowName = pointing ? 'alex_point' : 'alex_walk';
  const shadowWidth = HEIGHT * (pointing ? 238 / 393 : 214 / 376);
  // Affine projection: the shared foot stays fixed while the head trails left.
  // The pointed hand finishes at approximately (602, 986), just off the rim.
  const skew = pointing
    ? 0.96 + reaching * 0.12 + tremble
    : 0.62 + (x - 900) / 350 * 0.36;
  const horizontal = pointing ? -1 : 1 - turning * 2;

  return <AbsoluteFill style={{background: '#f6e8ac', overflow: 'hidden'}}>
    <Sticker n="sun" x={1710} foot={760} h={270}/>
    <Svg>
      <path d="M0 760 H1920 V1080 H0 Z" fill="#dabb7e"/>
      <path d="M0 760 H1920" fill="none" stroke={INK} strokeWidth={5}/>
      <defs>
        <filter id="shadow-brown" x="-5%" y="-5%" width="110%" height="110%">
          <feFlood floodColor="#49301e"/>
          <feComposite in2="SourceAlpha" operator="in"/>
        </filter>
      </defs>
      <g opacity={0.55} transform={`translate(${x} ${FOOT - lift}) matrix(${horizontal} 0 ${skew} -0.30 0 0)`}>
        <g filter="url(#shadow-brown)">
          <image href={staticFile(`ink/cast_card/${shadowName}.png`)}
            x={-shadowWidth / 2} y={-HEIGHT} width={shadowWidth} height={HEIGHT}
            style={{filter: 'brightness(0)'}}/>
        </g>
      </g>
    </Svg>
    <Sticker n="helmet_dry" x={420} foot={1010} h={330}/>
    <Person n={f >= WORD.badly ? 'alex_sulk' : 'alex_walk'}
      x={x} foot={FOOT - lift} h={HEIGHT}
      r={f < WORD.him ? -lift * 0.16 : 0}/>
  </AbsoluteFill>;
};
