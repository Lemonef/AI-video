import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const DECIDED = t(0.08), TO = t(0.52), ACT = t(0.70), LIKE = t(1.02);
const HE = t(1.26), DIDNT = t(1.42);
const FLOOR = 970, ALEX = 520, HEIGHT = 780;
const POT = 1400, RIM = 600, STROKE = 10, BASE = FLOOR - RIM - STROKE / 2;
const CLAY = '#594b41';

// Native 433 x 260 sticker coordinates. Trace each shin to just above the
// body. The last crop pivots at the ear roots so both tips point upwards.
const parts = [
  {x: 103, y: 103, outline: '69,0 114,0 116,78 127,103 78,103 83,75', dx: -153, angle: -9, scale: 2.6},
  {x: 146, y: 100, outline: '133,0 180,0 166,65 168,100 126,100 133,65', dx: -57, angle: -12, scale: 2.15},
  {x: 230, y: 101, outline: '211,0 257,0 245,39 247,101 211,101', dx: 36, angle: 5, scale: 2.55},
  {x: 263, y: 106, outline: '266,0 311,0 282,71 281,106 246,106 250,76', dx: 121, angle: 6, scale: 2.1},
  {x: 353, y: 216, outline: '317,205 341,198 361,210 377,195 433,195 433,260 318,260', dx: 190, angle: -119, scale: 2},
];

const Pot = ({f}: {f: number}) => {
  const kick = ramp(f, HE, DIDNT + 1);
  const ears = ramp(f, DIDNT, DIDNT + 5);
  const rattle = 10 * Math.sin((f - HE) * 1.7) * (1 - ramp(f, DIDNT, DIDNT + 10));
  return <AbsoluteFill style={{transform: `translateX(${f < HE ? 0 : rattle}px)`}}>
    <Svg><g transform={`translate(${POT} ${RIM})`} stroke={INK} strokeWidth={STROKE}>
      <ellipse rx={242} ry={35} fill="#342b27"/>
      {[-255, 255].map(x => <ellipse key={x} cx={x} cy={103} rx={50} ry={58} fill="none"/>)}
    </g></Svg>
    {/* Reveal only above the front lip. Each root stays tucked 12px inside. */}
    <div style={{position: 'absolute', width: '100%', height: RIM, overflow: 'hidden'}}>
      {parts.map(({x, y, outline, dx, angle, scale}, i) => {
        const rise = i === 0 ? ramp(f, ACT, HE, 0, 1, Easing.inOut(Easing.quad)) : i === 4 ? ears : kick;
        const hidden = 300; // longer than the tallest scaled shin
        return <Img key={i} src={staticFile('ink/stickers/mule_dead.png')} style={{
          position: 'absolute', left: POT + dx - x, top: RIM + 12 - y + hidden * (1 - rise),
          transformOrigin: `${x}px ${y}px`, transform: `rotate(${angle}deg) scale(${scale})`,
          clipPath: `polygon(${outline.split(' ').map(pair => pair.split(',').join('px ') + 'px').join(',')})`,
        }}/>;
      })}
    </div>
    <Svg><g transform={`translate(${POT} ${RIM})`} fill={CLAY} stroke={INK} strokeWidth={STROKE}>
      {/* Symmetric shoulders taper to a flat foot on the ground. */}
      <path d={`M-216 26 C-308 204 -205 ${BASE} -60 ${BASE} H60 C205 ${BASE} 308 204 216 26 Z`}/>
      <rect x={-250} width={500} height={54} rx={22}/>
    </g></Svg>
  </AbsoluteFill>;
};

const Whistle = ({f, tilt}: {f: number; tilt: number}) => {
  // Mouth at (134,84) on the 161 x 391 original, mirrored about its centre.
  const a = tilt * Math.PI / 180;
  const dx = (80.5 - 134) * HEIGHT / 391, dy = (84 - 391) * HEIGHT / 391;
  const x = ALEX + dx * Math.cos(a) - dy * Math.sin(a);
  const y = FLOOR + dx * Math.sin(a) + dy * Math.cos(a);
  const cycle = 36;
  return <Svg>{[ACT, Math.round((ACT + LIKE) / 2), LIKE].map((start, i) => {
    if (f < start) return null;
    const age = f - start;
    const drift = (age % cycle) / cycle;
    const nx = x - 92 - i * 78 - 38 * drift;
    const ny = y - 30 - i * 55 - 64 * drift;
    return <g key={start} fill={INK} transform={`translate(${nx} ${ny}) rotate(${i === 1 ? -14 : 12})`}
      opacity={Math.min(ramp(f, start - 1, start + 2), 1 - ramp(f, start + cycle - 5, start + cycle, 0, 1, Easing.linear))}>
      <ellipse rx={14} ry={10}/>
      <path d="M10 0 V-43 Q13 -34 29 -30" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round"/>
    </g>;
  })}</Svg>;
};

export const Ignore: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = -ramp(f, DECIDED, TO) - 3 * ramp(f, ACT, LIKE);
  const reveal = ramp(f, DIDNT, DIDNT + 8);
  return <AbsoluteFill style={{background: '#a9d8c0', overflow: 'hidden'}}>
    <Svg><path d={`M0 ${FLOOR} H1920`} stroke={INK} strokeWidth={5}/></Svg>
    <Person n="alex_ignore" x={ALEX} foot={FLOOR} h={HEIGHT} flip r={tilt}/>
    <Whistle f={f} tilt={tilt}/>
    <div style={{position: 'absolute', width: '100%', height: FLOOR, overflow: 'hidden'}}>
      <Person n="you_side_eye" x={1800} foot={FLOOR + 480 * (1 - reveal)} h={480} flip/>
    </div>
    <Pot f={f}/>
  </AbsoluteFill>;
};
