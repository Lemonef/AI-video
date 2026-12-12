// ep04, b60a-b60e (added 2026-12-13): the same night in Herculaneum. Quiet like the rest of minute 7: no jokes, no bodies, and nothing that shows WHAT kills them (the cloud is b64's reveal).
import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, ramp, Svg, t} from '../compositions/BuildCardProof';
import {Mass} from '../compositions/ExplainCardProof';
import {BayMap, Pin, POMPEII, Scene, Tag} from './kit';
import type {CardProps as P, CardRow, Hit} from './episode';

const NIGHT = '#17151a', inOut = Easing.inOut(Easing.cubic);
const hash = (n: number) => { const s = Math.sin(n * 41.7 + 2.9) * 43758.5; return s - Math.floor(s); };

// b60a: "Around one in the morning, / further up the coast, / another town is already out of time."  The bay map at night, the camera follows the coast.
const HERCULANEUM = {x: 1322, y: 627};
const ZOOM = 1.75;
const B60a: React.FC<P> = () => {
  const f = useCurrentFrame(), further = t(1.72), town = t(3.0), out = t(3.94);
  const go = ramp(f, further, town, 0, 1, inOut), z = ZOOM + 0.12 * ramp(f, 0, t(5.4), 0, 1, Easing.linear);
  const cx = POMPEII.x - 120 + (HERCULANEUM.x - 60 - POMPEII.x + 120) * go, cy = POMPEII.y - 40 + (HERCULANEUM.y + 30 - POMPEII.y + 40) * go;
  return (
    <AbsoluteFill style={{background: NIGHT, overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * z}px, ${560 - cy * z}px) scale(${z})`}}>
        <BayMap volcano="column"/>
        <AbsoluteFill style={{background: '#34406b', mixBlendMode: 'multiply'}}/>
        <Svg><Draw d={`M${POMPEII.x - 64} ${POMPEII.y - 6} C1436 722 1400 690 ${HERCULANEUM.x + 34} ${HERCULANEUM.y + 16}`} p={go} w={9} c="#ffd98a"/></Svg>
        <Pin {...POMPEII} s={0.62} label="YOU"/>
        {f >= town && <Pin {...HERCULANEUM} s={0.62} label="HERCULANEUM" dx={-215} dy={-6}/>}
      </div>
      <AbsoluteFill style={{background: NIGHT, opacity: 0.22 * ramp(f, out, out + 20)}}/>
      {f >= t(0.5) && <At x={960} y={130} o={ramp(f, t(0.5), t(0.8))}><Marker size={150} color="#fff" line={24}>AROUND 1 AM</Marker></At>}
    </AbsoluteFill>
  );
};

// b60b: "Herculaneum. / Smaller than yours. / And most people there have already left."  Dark windows, and a line of small lights going away over the hill.
const HOUSES = Array.from({length: 13}, (_, i) => ({x: 900 + i * 76, w: 92 + hash(i) * 26, h: 120 + hash(i + 20) * 110, lit: i === 4 || i === 9}));
const GROUND = 820, roadY = (x: number) => GROUND - 150 * Math.sin(Math.max(0, Math.min(1, (980 - x) / 1100)) * Math.PI * 0.62);
const COLUMN: [number, number, number][] = [[1380, 280, 60], [1350, 190, 75], [1420, 170, 80], [1380, 80, 100], [1270, 10, 130], [1500, 0, 135], [1120, -50, 150], [1660, -55, 160], [1380, -50, 150], [960, -90, 150], [1830, -100, 160]];
const B60b: React.FC<P> = () => {
  const f = useCurrentFrame(), most = t(2.5);
  const road = Array.from({length: 24}, (_, i) => { const x = 980 - i * 48; return `${i ? 'L' : 'M'}${x} ${roadY(x)}`; }).join(' ');
  return (
    <AbsoluteFill style={{background: '#1b2036', overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: '66% 80%', transform: `scale(${ramp(f, 0, t(5), 1.2, 1.08, Easing.linear)})`}}>
        <Svg>
          <defs><radialGradient id="crater"><stop offset="0" stopColor="#d2543a" stopOpacity={0.6}/><stop offset="1" stopColor="#d2543a" stopOpacity={0}/></radialGradient></defs>
          <ellipse cx={1380} cy={330} rx={520} ry={340} fill="url(#crater)" opacity={0.85 + 0.15 * Math.sin(f / 9)}/>
          <Mass line={8} base="#2a2838" light="#383548" puffs={COLUMN.map(([x, y, r], i) => ({x: x + 5 * Math.sin(f / 16 + i), y, r, id: i}))}/>
          <path d="M820 760 C1060 660 1200 480 1310 330 L1350 344 L1400 334 L1450 330 C1560 480 1720 640 1980 720 V900 H820 Z" fill="#20243a" stroke="#0c0d15" strokeWidth={8}/>
          <path d="M-60 620 C260 520 520 560 820 640 C1160 730 1500 560 1980 600 V1140 H-60 Z" fill="#262c47"/>
          <path d={`${road} L-60 1140 H1980 V${GROUND} Z`} fill="#11131f" stroke={INK} strokeWidth={8}/>
          {HOUSES.map(({x, w, h, lit}, i) => {
            const dark = lit ? 0 : ramp(f, most + i * 2, most + i * 2 + 10);
            return <g key={x}>
              <rect x={x} y={GROUND - h} width={w} height={h + 6} fill={i % 2 ? '#3d4465' : '#353b5a'} stroke="#0c0d15" strokeWidth={7}/>
              <path d={`M${x - 8} ${GROUND - h} h${w + 16}`} stroke="#5a3a3f" strokeWidth={16} strokeLinecap="round"/>
              {[0, 1].map((k) => <rect key={k} x={x + 16 + k * 30} y={GROUND - h + 34} width={17} height={26} fill="#ffc56b" opacity={1 - 0.94 * dark}/>)}
            </g>;
          })}
          {Array.from({length: 17}, (_, i) => {
            const x = 960 - i * 66 - Math.max(0, f - i * 0.5) * 2.1 + hash(i) * 22, y = roadY(x) - 16 - Math.abs(Math.sin(f / 5 + i)) * 4;
            return <g key={i} opacity={Math.min(1, (990 - x) / 40)}><circle cx={x} cy={y} r={30} fill="#ffb24d" opacity={0.2}/><circle cx={x} cy={y} r={7} fill="#ffd98a"/></g>;
          })}
        </Svg>
      </AbsoluteFill>
      <At x={1400} y={960} o={ramp(f, 2, 12)}><Marker size={120} color="#fff" line={20}>HERCULANEUM</Marker></At>
      {f >= t(3.5) && <At x={430} y={960} o={ramp(f, t(3.5), t(3.8))}><Hand size={96} color="#ffd98a">most have left</Hand></At>}
    </AbsoluteFill>
  );
};

// b60c: "But around three hundred are still down at the beach, / squeezed into the boat houses. / Probably waiting for a boat to get them out."  The real place, then the same place that night.
const B60c: React.FC<P> = () => {
  const f = useCurrentFrame(), squeezed = t(2.62), about = t(0.3);
  if (f < squeezed) return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/b60c_boat_houses.jpg')} style={{position: 'absolute', width: 1920, top: -330, transformOrigin: '22% 84%', transform: `scale(${ramp(f, 0, squeezed, 1.05, 1.5, Easing.inOut(Easing.quad))})`}}/>
      <At x={1330} y={170} o={ramp(f, about, about + 6)}><Marker size={170} color="#fff" line={28}>AROUND 300</Marker></At>
      <At x={1440} y={985} r={-1.5}><Tag size={60}>the real boat houses today</Tag></At>
    </AbsoluteFill>
  );
  return <Scene n="s60c-boat-houses" f={f} keys={[[squeezed, 0.62, 0.52, 1.5], [t(4.3), 0.56, 0.52, 1.25], [t(6.9), 0.46, 0.5, 1.02]]}/>;
};

// b60d: "No rescue gets there in time. / By sunrise, they're all dead."  Out of a boat house: an empty sea, the light comes, the lamp goes out.
const HORIZON = 600;
const B60d: React.FC<P> = () => {
  const f = useCurrentFrame(), sunrise = t(2.0), dead = t(2.92);
  const day = ramp(f, sunrise, t(4.4), 0, 1, inOut), lamp = 1 - ramp(f, dead, dead + 12, 0, 1, Easing.linear);
  const flick = 0.9 + 0.1 * Math.sin(f / 3);
  return (
    <AbsoluteFill style={{background: '#1c2440', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${ramp(f, 0, t(4.5), 1, 1.07, Easing.linear)})`}}>
        <AbsoluteFill style={{background: `linear-gradient(#59607c 0%, #a58f95 38%, #d9b79a ${(HORIZON / 10.8).toFixed(1)}%)`, opacity: 0.75 * day}}/>
        <Svg>
          <rect x={-60} y={HORIZON} width={2040} height={560} fill="#151b31"/>
          <rect x={-60} y={HORIZON} width={2040} height={560} fill="#7d8496" opacity={0.6 * day}/>
          <path d={`M-60 ${HORIZON} H1980`} stroke="#0c0d15" strokeWidth={7}/>
          {Array.from({length: 15}, (_, i) => { const x = 420 + hash(i) * 1050 + 12 * Math.sin(f / 18 + i), y = HORIZON + 40 + i * 19; return <path key={i} d={`M${x} ${y} q22 -14 44 0 t44 0`} fill="none" stroke="#8fa0c8" strokeWidth={5} strokeLinecap="round" opacity={0.55}/>; })}
          <path d="M-60 900 C400 870 900 930 1980 890 V1140 H-60 Z" fill="#0f0f17" stroke="#0c0d15" strokeWidth={7}/>
          {/* the vault we look out of */}
          <path fillRule="evenodd" d="M-200 -200 H2120 V1300 H-200 Z M330 1300 V560 C330 250 600 90 960 90 C1320 90 1590 250 1590 560 V1300 Z" fill="#0b0b11"/>
          <path d="M330 1140 V560 C330 250 600 90 960 90 C1320 90 1590 250 1590 560 V1140" fill="none" stroke="#39344a" strokeWidth={14}/>
        </Svg>
        {lamp > 0 && <div style={{position: 'absolute', left: 1370 - 260, top: 900 - 330, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,180,80,.55), rgba(255,180,80,0) 68%)', opacity: lamp * flick}}/>}
        <Svg>
          <g transform="translate(1370 968)"><path d="M-34 0 H34 L26 -78 H-26 Z" fill="#241d1c" stroke="#0c0d15" strokeWidth={8}/><path d="M-26 -78 Q0 -124 26 -78" fill="none" stroke="#6d5a50" strokeWidth={8}/><rect x={-15} y={-62} width={30} height={46} fill="#ffcb73" opacity={lamp}/></g>
        </Svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// b60e: "You have no way of knowing any of this. / You're in the dark, in your bakery, / listening to the roof. / Still waiting for sunrise."
const B60e: React.FC<P> = () => {
  const f = useCurrentFrame(), roof = t(4.4);
  return (
    <AbsoluteFill>
      <Scene n="s60e-awake-dark" f={f} keys={[[0, 0.5, 0.5, 1.02], [t(2.5), 0.53, 0.5, 1.15], [roof, 0.6, 0.5, 1.5], [t(8.4), 0.63, 0.46, 2.2]]}/>
      <AbsoluteFill style={{background: NIGHT, opacity: 0.55 * ramp(f, t(6.6), t(8.3), 0, 1, Easing.linear)}}/>
    </AbsoluteFill>
  );
};

export const BOATHOUSE_CARDS: CardRow[] = [
  ['b60a', B60a, 'b60b'], ['b60b', B60b, 'b60c'], ['b60c', B60c, 'b60d'], ['b60d', B60d, 'b60e'], ['b60e', B60e, 'b61'],
];
export const BOATHOUSE_HITS: Hit[] = [['b60a', 'slam_thud', 0.25, 3.05], ['b60c', 'slam_thud', 0.25, 0.3]];
