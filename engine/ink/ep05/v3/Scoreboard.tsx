import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Marker, PAPER, Svg, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const THEYRE = t(0.30);
const ONLY = t(0.66);
const EVER = t(1.56);
const LET = t(1.88);
const BEAT = t(2.14);
const HIM = t(2.34);
const ROWS = [
  {name: 'PERSIA', at: 0},
  {name: 'TYRE', at: THEYRE},
  {name: 'INDIA', at: ONLY},
  {name: 'HIS OWN ARMY', at: EVER},
];

export const Scoreboard: React.FC = () => {
  const f = useCurrentFrame();
  const rattle = f >= EVER && f < BEAT;
  const rattleSize = f >= LET ? 7 : 3;
  const blink = (f >= HIM && f < HIM + 3) || (f >= HIM + 7 && f < HIM + 10);

  return <AbsoluteFill style={{background: '#1f5a3c', overflow: 'hidden'}}>
    <Svg>
      <path d="M28 1020 Q220 1016 412 1020" fill="none" stroke={INK} strokeWidth={6}/>
      <g fill="#bd935b" stroke={INK} strokeWidth={10}>
        <path d="M610 880 H680 V1090 H610 Z"/>
        <path d="M1480 880 H1550 V1090 H1480 Z"/>
      </g>
    </Svg>
    <div style={{position: 'absolute', inset: 0, transform: shake(f, BEAT, 10, 12)}}>
      <Svg>
        <rect x={430} y={60} width={1300} height={860} rx={12} fill="#e6c38a" stroke={INK} strokeWidth={12}/>
        <rect x={462} y={92} width={1236} height={796} rx={3} fill="#142921" stroke={INK} strokeWidth={8}/>
        <path d="M481 263 H1679" stroke="#e6c38a" strokeWidth={7}/>
        {[448, 1712].map((x) => [79, 901].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill={INK}/>))}
        {[288, 433, 578, 723].map((y) => <g key={y}>
          <rect x={494} y={y} width={1172} height={133} rx={3} fill="#19352a" stroke={INK} strokeWidth={4}/>
          <path d={`M1430 ${y + 5} V${y + 128}`} stroke={INK} strokeWidth={4}/>
          <path d={`M495 ${y + 66} H1665`} stroke="#11251d" strokeWidth={3}/>
          {[502, 1658].map((x) => <rect key={x} x={x - 4} y={y + 53} width={8} height={26} fill="#bd935b" stroke={INK} strokeWidth={2}/>)}
        </g>)}
      </Svg>
      <div style={{position: 'absolute', left: 510, top: 125}}><Marker size={100} color={PAPER}>ALEXANDER VS</Marker></div>
      {ROWS.map(({name, at}, i) => {
        if (f < at) return null;
        const top = 299 + i * 145;
        // Each new split flap swings down once; the opening row is already settled.
        const flip = i === 0 ? 0 : ramp(f, at, at + 5, -78, 0);
        return <div key={name} style={{position: 'absolute', left: 518, top, width: 1118, height: 106,
          transform: `perspective(700px) rotateX(${flip}deg)`, transformOrigin: '50% 50%'}}>
          <Marker size={96} color={PAPER}>{name}</Marker>
          {i < 3 && <div style={{position: 'absolute', right: 0, top: 0}}><Marker size={96} color="#7ed957">WIN</Marker></div>}
        </div>;
      })}
      {rattle && <Svg><g transform={`translate(${Math.sin(f * 2.7) * rattleSize} ${Math.cos(f * 3.2) * 3})`} fill="none" stroke="#bd935b" strokeWidth={5}>
        <path d="M1455 746 V736 H1635 V746 M1455 834 V844 H1635 V834"/>
      </g></Svg>}
      {f >= BEAT && <div style={{position: 'absolute', left: 1543, top: 787,
        opacity: blink ? 0 : 1, transform: `translate(-50%, -50%) scale(${slam(f, BEAT, 1.2)})`}}>
        <Marker size={96} color="#f15b4e">LOSS</Marker>
      </div>}
    </div>
    <Person n={f >= BEAT ? 'alex_sulk' : 'alex_proud'} x={230} foot={1020} h={620}
      r={f >= BEAT ? Math.sin((f - BEAT) * 0.65) * ramp(f, BEAT, BEAT + 13, 2, 0) : 0}/>
  </AbsoluteFill>;
};
