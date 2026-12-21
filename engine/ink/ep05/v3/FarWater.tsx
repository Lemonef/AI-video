import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {INK, ramp, Svg, t} from '../../compositions/BuildCardProof';

const WATER = t(0.28), FAR = t(0.74), APART = t(0.96);
const SO = t(1.96), SOME = t(2.12), MORNINGS = t(2.30);
const SUN = t(2.84), COMES = t(3.02), UP = t(3.30);
const YOURE = t(4.00), STILL = t(4.12), WALKING = t(4.46);
const ground = (x: number) => 820 - 48 * (x / 1920) * (1 - x / 1920);
const linear = Easing.linear;

const Drop: React.FC<{x: number; foot: number; h: number}> = ({x, foot, h}) => (
  <g transform={`translate(${x} ${foot - h}) scale(${h / 430})`}>
    <path d="M0 6 C-29 80 -155 203 -155 282 C-155 475 155 475 155 282 C155 203 29 80 0 6 Z"
      fill="#36b9f0" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
    <path d="M-69 204 C-105 250 -117 290 -97 320 C-80 338 -66 318 -74 294 C-84 267 -58 232 -53 216 C-49 201 -60 194 -69 204 Z" fill="#fff9e9"/>
  </g>
);

export const FarWater: React.FC = () => {
  const f = useCurrentFrame();
  const split = ramp(f, FAR, APART, 0, 1);
  const impact = f >= APART && f < APART + 9
    ? Math.sin((f - APART) * 2.3) * 9 * (1 - (f - APART) / 9) : 0;
  const waterPulse = Math.sin(ramp(f, WATER, FAR) * Math.PI) * 12;
  const h = 430 - split * 130 + waterPulse;
  const left = 805 - 635 * split + impact;
  const right = 1115 + 595 * split - impact + ramp(f, STILL, WALKING, 0, 60);
  // Linear travel keeps the distance legible; each new pace begins on a word.
  const x = 320 + ramp(f, APART, SO, 0, 240, linear)
    + ramp(f, SO, MORNINGS, 0, 110, linear)
    + ramp(f, MORNINGS, YOURE, 0, 255, linear)
    + ramp(f, YOURE, WALKING, 0, 35, linear);
  const phase = f < YOURE ? (f - APART) * Math.PI / 10
    : (YOURE - APART) * Math.PI / 10 + (f - YOURE) * Math.PI / 22;
  const bounce = f >= APART ? Math.abs(Math.sin(phase)) * (f < YOURE ? 12 : 5) : 0;
  const foot = ground(x) - bounce;
  const moonY = 200 + ramp(f, SOME, SUN, 0, 740);
  const day = f >= SUN;
  const sunFoot = f < COMES ? ramp(f, SUN, COMES, 1240, 730)
    : f < UP ? ramp(f, COMES, UP, 730, 795)
    : 795 - Math.sin(ramp(f, UP, UP + 8) * Math.PI) * 24;
  return <AbsoluteFill style={{background: day ? '#f59a3c' : '#1f2d50', overflow: 'hidden'}}>
    <Svg>
      {!day && <>
        {Array.from({length: 30}, (_, i) => {
          const sx = 65 + (i * 277 % 1780), sy = 60 + (i * 137 % 620);
          return <path key={i} d={`M${sx - 4} ${sy} h8 M${sx} ${sy - 4} v8`} stroke="#fff0c3" strokeWidth={4} strokeLinecap="round"/>;
        })}
        <circle cx={240} cy={moonY} r={95} fill="#fff0c3" stroke={INK} strokeWidth={8}/>
      </>}
    </Svg>
    {day && <Img src={staticFile('ink/stickers/sun.png')} style={{position: 'absolute', left: 1080, top: sunFoot - 420, height: 420, width: 420, objectFit: 'contain'}}/>}
    <Svg>
      <path d="M-12 820 Q960 796 1932 820 V1092 H-12 Z" fill={day ? '#f5d17c' : '#665344'} stroke={INK} strokeWidth={8}/>
      {f >= FAR && <path d={`M${left + h * 0.36} ${ground(left) + 9} Q960 805 ${right - h * 0.36} ${ground(right) + 9}`}
        fill="none" stroke={day ? INK : '#fff9e9'} strokeWidth={13} strokeDasharray="1 29" strokeLinecap="round"/>}
      <Drop x={left} foot={ground(left)} h={h}/>
      <Drop x={right} foot={ground(right)} h={h}/>
    </Svg>
    {f >= APART && <>
      <Img src={staticFile(`ink/cast_card/${f >= WALKING ? 'you_thirsty' : 'you_walk'}.png`)}
        style={{position: 'absolute', left: x, top: foot - 430, height: 430, transform: 'translateX(-50%)', transformOrigin: '50% 100%'}}/>
      {f >= STILL && <Svg>
        {/* Sweat sits outside the head silhouette, clear of the face. */}
        {[0, 1].map((i) => {
          const sy = foot - 372 + i * 39 + ((f - STILL) * (i ? 1.1 : 1.5) % 29);
          return <path key={i} d={`M${x + 135 + i * 18} ${sy} q-17 25 -5 32 q20 4 5 -32 Z`} fill="#36b9f0" stroke={INK} strokeWidth={3}/>;
        })}
      </Svg>}
    </>}
  </AbsoluteFill>;
};
