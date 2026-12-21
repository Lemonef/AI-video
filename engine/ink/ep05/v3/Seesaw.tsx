import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Marker, Svg, ramp, shake, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const SEEN = t(0.82), MAN = t(1.96);
const ASKS = t(2.14), ARMY = t(2.66), MORE = t(3.08), THAN = t(3.30);
const WILLING = t(3.60), GIVE = t(3.96), AND = t(4.78), HE = t(5.36);
const SLAM = GIVE + 10;
const limit = Math.asin(220 / 750);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const phase = (f: number, start: number, duration: number) =>
  Math.max(0, Math.min(1, (f - start) / duration));

// Local origin is the bearing on the underside. Negative v points out of the deck.
const point = (a: number, u: number, v = -32) => ({
  x: 960 + u * Math.cos(a) - v * Math.sin(a),
  y: 760 + u * Math.sin(a) + v * Math.cos(a),
});
const angle = (f: number) => {
  const rebound = phase(f, SLAM, HE - SLAM);
  return limit * (1 - .28 * ramp(f, ASKS, ASKS + 7)
    - .34 * ramp(f, ARMY, ARMY + 7) - .38 * ramp(f, MORE, THAN)
    - .35 * ramp(f, WILLING, GIVE) - .65 * phase(f, GIVE + 6, 4) ** 2
    + .19 * (1 - rebound) * Math.abs(Math.sin(rebound * Math.PI * 2)));
};

const Load = ({f, at, i}: {f: number; at: number; i: number}) => {
  if (f < at - 10) return null;
  const drop = phase(f, at - 10, 10);
  const a = angle(Math.min(f, SLAM));
  const start = point(a, -335, -97 - 130 * i - 175 * (1 - drop ** 2));
  // The top half vaults over the ducking king. Open space between the
  // crates before they roll, then close it as they land in two piles.
  const over = i >= 2;
  const upper = i % 2;
  const p = phase(f, SLAM, over ? 19 : 12);
  const arc = 4 * p * (1 - p);
  const x = mix(start.x, over ? 120 : 560, over ? p + .22 * arc : p);
  const y = mix(start.y, 915 - upper * 130, p) - arc * (over ? 275 + upper * 140 : 45 + upper * 65);
  const roll = phase(p, .15, .7);
  const r = a * (1 - p) + (over ? -2 * Math.PI * roll : .62 * arc);
  return <div style={{position: 'absolute', left: x - 105, top: y - 65, width: 210, height: 130,
    display: 'grid', placeItems: 'center', transform: `rotate(${r}rad)`}}>
    <svg width="210" height="130" style={{position: 'absolute', inset: 0}}>
      <rect x="4" y="4" width="202" height="122" rx="9" fill="#edb366" stroke={INK} strokeWidth="8"/>
      <path d="M9 104 Q90 110 201 103 V119 H9Z" fill="#c47b3f"/>
      <path d="M17 23 Q49 16 87 21 M126 97 Q164 92 191 96 M151 20 l33 1 M26 97 l32 1"
        stroke="#ad682e" strokeWidth="4" strokeLinecap="round" fill="none"/>
    </svg>
    <div style={{position: 'relative'}}><Marker size={55}>MORE</Marker></div>
  </div>;
};

export const Seesaw: React.FC = () => {
  const f = useCurrentFrame();
  const a = angle(f);
  const king = point(a, -680);
  const duck = phase(f, GIVE + 5, 5);
  const rise = ramp(f, AND, HE);
  const proud = 465 - 26 * Math.sin(Math.PI * phase(f, SEEN, MAN - SEEN));
  return <AbsoluteFill style={{background: '#cfe8f2', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: shake(f, SLAM, 8)}}>
      <Svg>
        <path d="M-20 980 H1940" stroke={INK} strokeWidth="5"/>
        <g stroke={INK} strokeWidth="8" strokeLinejoin="round">
          <path d="M960 760 L832 976 H1088Z" fill="#d48a46"/>
          <path d="M888 947 Q945 941 1002 949 M948 908 l44 -2" stroke="#995328" strokeWidth="5"/>
          <g transform={`translate(960 760) rotate(${a * 180 / Math.PI})`}>
            <rect x="-746" y="-28" width="1492" height="24" rx="4" fill="#f2bd74"/>
            <path d="M-714 -16 q98 -6 209 0 M-275 -15 l92 -2 M180 -16 q75 -4 153 1 M553 -15 l142 -2"
              stroke="#ae652f" strokeWidth="4" fill="none"/>
          </g>
          <circle cx="960" cy="760" r="14" fill="#ffdb96"/>
        </g>
      </Svg>
      {[ASKS, ARMY, MORE, WILLING].map((at, i) => <Load key={at} {...{at, i, f}}/>)}
      <Person n={f < SLAM ? 'alex_proud' : 'alex_sulk'} x={mix(king.x, 325, duck)}
        foot={mix(king.y, 980, duck)} h={mix(proud, 165, duck) + 265 * rise}/>
      {[185, 351, 517, 683].map((u, i) => {
        const off = GIVE + 2 * (3 - i);
        const from = point(angle(Math.min(f, off)), u);
        const hop = phase(f, off, 14);
        const wobble = Math.sin(Math.PI * phase(f, MORE, GIVE - MORE)) * Math.sin((f - MORE) * .68 + i);
        const land = phase(f, off + 14, 6);
        return <Person key={u} n={hop === 1 ? 'you_side_eye' : 'you_stand'}
          x={mix(from.x, 1320 + 166 * i, hop)}
          foot={mix(from.y, 980, hop) - 640 * hop * (1 - hop)}
          h={400 - 28 * Math.sin(Math.PI * land)} r={3 * wobble}/>
      })}
    </AbsoluteFill>
  </AbsoluteFill>;
};

