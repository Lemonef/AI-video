import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Marker, Svg, ramp, slam, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const RAN = t(0.08), HIM = t(0.76), IN = t(0.86), A = t(0.98);
const HELMET = t(1.06), LIKE = t(1.38), TREASURE = t(1.72);
const gold = '#ffca43', light = '#fff18a';

const Straps = ({height}: {height: number}) => <>
  {[-345, 345].map(x => <g key={x} transform={`translate(${x} 0)`}>
    <rect x={-43} width={86} height={height} fill={gold}/>
    <path d={`M-30 6 h14 v${height - 12} h-14Z`} fill={light} stroke="none"/>
    {[29, height - 29].map(y => <circle key={y} cy={y} r={11} fill="#bb671d" strokeWidth={6}/>)}
  </g>)}
</>;

const Lid = ({open}: {open: number}) => (
  <g transform={`translate(0 ${785 - open * 110}) scale(1 ${1 - open * 2})`}>
    {/* The local origin is the lip. Flip the inside face around the hinge. */}
    <g transform={open > 0.5 ? 'scale(1 -1)' : undefined}>
      <path d="M-450 0 V-135 Q-450 -315 -270 -315 H270 Q450 -315 450 -135 V0Z" fill="#bb5728"/>
      {open > 0.5 ? <path d="M-415 -30 V-135 Q-415 -280 -270 -280 H270 Q415 -280 415 -135 V-30Z" fill="#402039"/> :
        <>
          <path d="M-444 -158 Q-438 -310 -270 -310 H270 Q438 -310 444 -158Z" fill="#ec893e" stroke="none"/>
          <path d="M-425 -225 H425 M-450 -145 H450 M-450 -70 H450" fill="none"/>
          <g transform="translate(0 -286)"><Straps height={286}/></g>
        </>}
      <rect x={-455} y={-43} width={910} height={43} rx={8} fill={gold}/>
    </g>
  </g>
);

export const Treasure: React.FC = () => {
  const f = useCurrentFrame();
  const lean = ramp(f, RAN, HIM);
  const x = 960 + Math.sin(f * 2.35) * (3 + 23 * (Math.min(f, IN) / IN) ** 2) * ramp(f, IN, A, 1, 0);
  const open = ramp(f, IN, HELMET, 0, 1, v => v);
  const burst = ramp(f, A, HELMET + 3);
  const won = f >= TREASURE;
  const hop = 100 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - TREASURE) / 12)));
  const foot = ramp(f, HELMET, LIKE, 1305, 744) + ramp(f, LIKE, LIKE + 6, 0, 30)
    - (won ? 8 * Math.sin((f - TREASURE) * Math.PI / 16) : 0);

  return <AbsoluteFill style={{background: '#4b2e83', overflow: 'hidden'}}>
    <Svg>
      <g transform={`translate(960 675) rotate(${f * 0.36})`} fill="#6741a4">
        {Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0 L-160 -1500 H160Z"/>)}
      </g>
      <path d="M0 1000 H1920 V1080 H0Z" fill="#36205e" stroke={INK} strokeWidth={6}/>
      <g transform={`translate(${x} 0)`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path d="M-410 675 H410 L445 785 H-445Z" fill="#281527"/>
        <Lid open={open}/>
      </g>
      <g transform={`translate(960 795) scale(${burst})`}>
        {[-1, 0, 1].flatMap(side => [-1, 0, 1].map(i => {
          const angle = side * 24 + i * 8 + 3 * Math.sin(f / 9);
          return <path key={side * 3 + i} transform={`rotate(${angle})`} fill={i ? '#ffbc23' : light}
            d={`M0 0 L-40 -${i ? 605 : 750} H40Z`}/>;
        }))}
      </g>
    </Svg>
    {[1, -1].map(side => {
      const angle = won ? 0 : 1 + 10 * lean;
      // The thirsty pose's feet sit about 100px left of its image centre.
      const inset = won ? 186 : 176 + 14 * lean;
      return <Person key={side} n={won ? 'you_stand' : 'you_thirsty'} flip={side < 0}
        x={side > 0 ? inset : 1920 - inset} h={700} r={side * angle}
        foot={1000 - hop + 100 * Math.sin(angle * Math.PI / 180)}/>;
    })}
    {f >= HELMET && <AbsoluteFill style={{clipPath: 'inset(0 0 295px 0)'}}>
      <Sticker n="helmet_full" x={960} foot={foot} h={520}/>
    </AbsoluteFill>}
    <Svg>
      <g transform={`translate(${x} 785)`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <rect x={-445} width={890} height={211} rx={12} fill="#a64624"/>
        <path d="M-445 76 H445 V144 H-445Z" fill="#cd632c"/>
        <path d="M-260 98 l112 3 -75 6 M135 162 l140 4 -105 5" fill="#84371d" stroke="none"/>
        <Straps height={211}/>
        <rect x={-454} width={908} height={32} rx={6} fill={gold}/>
        <path d="M-82 -20 H82 V90 L45 130 H-45 L-82 90Z" fill={gold}/>
        <path d="M-12 57 A24 24 0 1 1 12 57 L21 96 H-21Z" fill={INK}/>
      </g>
    </Svg>
    {won && <AbsoluteFill style={{alignItems: 'center', top: 20, height: 187, transform: `scale(${slam(f, TREASURE, 1.12)})`}}>
      <Marker size={170} color="#ffe447" line={17}>+1 WATER</Marker>
    </AbsoluteFill>}
    {f >= A && f < HELMET + 1 && <AbsoluteFill style={{background: 'white', opacity: ramp(f, A, HELMET + 1, 0.85, 0)}}/>}
  </AbsoluteFill>;
};
