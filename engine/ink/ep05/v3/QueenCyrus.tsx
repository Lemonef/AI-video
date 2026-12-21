import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {At, INK, Marker, RED, Svg, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import {Ghost, Person} from './people';

const word = {
  queen: t(0.30), out: t(1.00), desert: t(1.40), twenty: t(1.86), men: t(2.16),
  cyrus: t(2.88), great: t(3.58), king: t(4.16), withSeven: t(4.78), seven: t(4.92),
};
const upper = 620, lower = 1010;
const stride = (distance: number) => Math.sin(distance / 25);

// The outermost lobe has a vertical tangent at 516, plus half the 8px stroke.
const Dust = ({foot, settle}: {foot: number; settle: number}) => (
  <g transform={`translate(0 ${foot}) scale(${1 - settle * 0.96} ${1 - settle * 0.94})`}
    stroke={INK} strokeWidth={8} strokeLinejoin="round" fill="#805338">
    <path d="M-10 0 V-355 Q54 -402 114 -351 C159 -441 294 -414 306 -327
      C398 -360 468 -298 447 -225 C491 -215 516 -179 516 -141
      Q516 -100 482 -80 Q516 -20 452 0 Z"/>
    <path d="M51 -155 Q65 -242 159 -223 Q207 -292 274 -243 M278 -61 Q306 -143 391 -119"
      fill="none" strokeLinecap="round"/>
  </g>
);

export const QueenCyrus: React.FC = () => {
  const f = useCurrentFrame();
  const queenX = ramp(f, 0, word.out, 780, 1320, Easing.linear)
    + ramp(f, word.out, word.desert, 0, 180);
  const kingX = ramp(f, word.cyrus, word.great, 470, 1130, Easing.linear)
    + ramp(f, word.great, word.king, 0, 320);
  const settle = ramp(f, word.seven + 16, word.seven + 34);
  const march = ramp(f, 0, word.twenty, 720, 0, Easing.linear);
  return <AbsoluteFill style={{background: '#dcf2f3', overflow: 'hidden'}}>
    <Svg>
      <path d="M-6 300 Q285 266 604 300 T1240 300 T1926 300 V1090 H-6 Z"
        fill="#ffda78" stroke={INK} strokeWidth={7}/>
      <path d="M0 620 H1920 M0 1010 H1920" stroke={INK} strokeWidth={5}/>
    </Svg>
    {settle > 0 && <AbsoluteFill style={{opacity: settle}}>
      {[upper, lower].map(foot => Array.from({length: 7}, (_, i) => {
        const h = i % 2 ? 94 : 112;
        // Native you_thirsty.png dimensions are 187 by 330.
        return <Ghost key={`${foot}-${i}`} id={`qc-${foot}-${i}`} person n="you_thirsty"
          x={46 + i * (foot === lower ? 48 : 68)} foot={foot - (i % 2 ? 129 : 0)} h={h} w={h * 187 / 330}/>;
      }))}
    </AbsoluteFill>}
    <Svg>
      <Dust foot={upper} settle={settle}/>
      <Dust foot={lower} settle={settle}/>
    </Svg>
    <Person n="queen" x={queenX} foot={upper} h={330} r={2 * stride(1500 - queenX)}/>
    {[480, upper].map((foot, row) => Array.from({length: 10}, (_, i) => {
      const x = 1313 + row * 15 - i * 88 - march;
      if (x <= 470) return null;
      return <React.Fragment key={`${row}-${i}`}>
        {!row && <Svg><path d={`M${x - 36} 480 h30`} stroke={INK} strokeWidth={4} strokeLinecap="round"/></Svg>}
        <Person n="you_thirsty" x={x} foot={foot} h={150} s={ramp(x, 470, 535)}
          r={0.6 * stride(march)}/>
      </React.Fragment>;
    }))}
    {f >= word.twenty && <At x={1750} y={458} s={slam(f, word.twenty, 1.22)}>
      <Marker size={200}>20</Marker>
    </At>}
    {/* Leave four pixels above the crown before the upper baseline. */}
    {f >= word.cyrus && <Person n="cyrus" x={kingX} foot={lower} h={386}
      s={ramp(f, word.cyrus, word.cyrus + 5)} r={1.6 * stride(1450 - kingX)}/>}
    {Array.from({length: 7}, (_, i) => {
      const start = word.withSeven + 3 * i;
      if (f < start) return null;
      const target = 1240 - 134 * i;
      const x = Math.min(target, 436 + (f - start) * 46);
      return <Person key={i} n="you_thirsty" x={x} foot={lower} h={230}
        s={ramp(f, start, start + 3, 0, 1, Easing.linear)} r={stride(target - x)}/>;
    })}
    {f >= word.seven && <At x={1750} y={810} s={slam(f, word.seven, 1.26)}>
      <div style={{transform: shake(f, word.seven + 5, 14)}}><Marker size={260} color={RED}>7</Marker></div>
    </At>}
  </AbsoluteFill>;
};

