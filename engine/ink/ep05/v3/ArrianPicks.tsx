import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const NOT = t(0.50), THE = t(0.70), DAY = t(0.86), PICKS = t(1.44);
const HELMET = t(2.54), SAYS = t(3.04), PERHAPS = t(3.78);
const FINEST = t(4.30), THING = t(4.80), ALEXANDER = t(5.16);
const EVER = t(5.78), DID = t(6.20);
const GOLD = '#edbd4b', BRASS = '#c69b54';
const wobble = (f: number, at: number) => f < at || f > at + 13 ? 0 : Math.sin((f - at) * 1.05) * 9 * (1 - (f - at) / 13);
const pulse = (f: number, at: number, length: number) => f < at || f > at + length ? 0 : Math.sin((f - at) / length * Math.PI);

export const ArrianPicks: React.FC = () => {
  const f = useCurrentFrame();
  const lift = ramp(f, HELMET, HELMET + 19);
  const hx = 1800 - 620 * lift, hh = 210 + 310 * lift;
  const hf = 620 + 400 * lift - Math.sin(lift * Math.PI) * 170;
  const spotX = f >= HELMET ? hx : f >= PICKS ? 1535 : f >= DAY ? 1280 : f >= THE ? 1005 : 730;
  const spotY = f >= HELMET ? hf - hh * 0.52 : 470;
  const nod = pulse(f, SAYS, 17), bow = pulse(f, DID, 22);
  const lean = ramp(f, FINEST, FINEST + 8, 0, -9);
  const medalFall = ramp(f, FINEST, FINEST + 12);
  const medalY = 512 - 680 * (1 - medalFall) + (f >= FINEST + 12 ? Math.sin((f - FINEST - 12) * 0.55) * 22 * Math.exp(-(f - FINEST - 12) / 11) : 0);
  return <AbsoluteFill style={{background: '#2f5d62', overflow: 'hidden'}}>
    <Svg>
      <path d="M0 1040 H1920 V1080 H0Z" fill="#24494d"/>
      <path d="M0 1040 H1920" stroke={INK} strokeWidth={6}/>
      <circle cx={spotX} cy={spotY} r={f >= HELMET ? 195 + 105 * lift : 182} fill="#f6cf59"/>
      <path d="M620 620 H1920 V665 H620Z" fill="#97653e" stroke={INK} strokeWidth={8}/>
      <path d="M638 635 H1908 M665 651 H1220 M1290 650 H1840" fill="none" stroke="#68462f" strokeWidth={4}/>
      <path d="M690 669 V734 L757 669 M1630 669 V734 L1697 669" fill="#714d35" stroke={INK} strokeWidth={7}/>
    </Svg>
    {/* Trophies turn about their contact with the shelf. */}
    <Svg>
      <g transform={`translate(730 620) rotate(${wobble(f, NOT) + lean})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
        <path d="M-82 -37 L-96 -230 L-47 -183 L0 -294 L47 -183 L96 -230 L82 -37Z" fill={GOLD}/>
        <path d="M-82 -57 H82 V-12 H-82Z" fill="#d99a31"/>
        <path d="M0 -151 L18 -122 L0 -93 L-18 -122Z" fill="#c55339"/>
        <path d="M-61 -107 L-47 -87 M48 -107 L61 -87" stroke="#fff0a3"/>
      </g>
    </Svg>
    <Sticker n="elephant" x={1005} foot={620} h={280} r={wobble(f, THE) + lean}/>
    <Svg>
      <g transform={`translate(1280 620) rotate(${wobble(f, DAY) + lean})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
        <path d="M-87 0 V-300 H-51 V-265 H-18 V-300 H18 V-265 H51 V-300 H87 V0Z" fill="#b9ae90"/>
        <path d="M-99 -18 H99 V0 H-99Z" fill="#8a826d"/>
        <path d="M-23 0 V-70 Q0 -107 23 -70 V0" fill="#4b514a"/>
        <path d="M-28 -210 H28 V-168 H-28Z" fill="#52625b"/>
        <path d="M-83 -235 H82 M-83 -130 H82 M-45 -235 V-211 M42 -168 V-132 M-65 -88 H-34 M36 -88 H80" fill="none" stroke="#817963" strokeWidth={5}/>
      </g>
    </Svg>
    <Sticker n="greek_ship" x={1535} foot={620} h={280} r={wobble(f, PICKS) + lean}/>
    <Svg>
      {[730, 1005, 1280, 1535, 1800].map(x => <g key={x} stroke={INK} strokeWidth={4}>
        <rect x={x - 47} y={677} width={94} height={27} rx={3} fill={BRASS}/>
        <circle cx={x - 36} cy={690} r={2} fill={INK}/><circle cx={x + 36} cy={690} r={2} fill={INK}/>
      </g>)}
    </Svg>
    {/* The right recess is flat shadow, behind the dusty helmet only. */}
    {f < HELMET && <Svg><path d="M1675 280 H1920 V619 H1675Z" fill="#183c40" opacity={0.42}/></Svg>}
    <Person n="arrian_point" x={300} foot={1040} h={780} r={nod * 2.5 + bow * 4} s={1 - nod * 0.018 - bow * 0.065}/>
    <Sticker n="helmet_dry" x={hx} foot={hf} h={hh} r={-7 * Math.sin(lift * Math.PI) + pulse(f, PERHAPS, 17) * 3}/>
    <Svg>
      {Array.from({length: 9}, (_, i) => {
        const dust = ramp(f, HELMET, HELMET + 20);
        const angle = (195 + i * 19) * Math.PI / 180;
        return <circle key={i} cx={1800 + Math.cos(angle) * (55 + dust * 145)} cy={467 + Math.sin(angle) * (25 + dust * 125)} r={(i % 3 + 3) * (f < HELMET ? 1 : 1 - dust)} fill="#c4b38b"/>;
      })}
      {f >= FINEST && <g transform={`translate(1180 ${medalY})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
        <path d="M-65 46 L-118 244 L-51 220 L-15 264 L25 88 M65 46 L118 244 L51 220 L15 264 L-25 88" fill="#d79b30"/>
        <path d="M0 -76 L24 -61 L52 -64 L64 -39 L89 -25 L82 3 L89 30 L64 46 L52 72 L24 69 L0 86 L-24 69 L-52 72 L-64 46 L-89 30 L-82 3 L-89 -25 L-64 -39 L-52 -64 L-24 -61Z" fill={GOLD}/>
        <circle cy={5} r={49} fill="#f9d76c"/>
        <path d="M0 -26 L9 -6 L32 -4 L14 11 L20 34 L0 22 L-20 34 L-14 11 L-32 -4 L-9 -6Z" fill="#d99a31" strokeWidth={4}/>
      </g>}
      {[THING, ALEXANDER, EVER].map((at, i) => {
        const p = ramp(f, at, at + 5);
        const x = [854, 1486, 1450][i], y = [570, 705, 910][i];
        return f < at ? null : <path key={at} d={`M${x} ${y} l${[-54, 60, 46][i] * p} ${[-37, -28, 43][i] * p}`} fill="none" stroke="#ffe391" strokeWidth={13} strokeLinecap="round" opacity={0.85 + Math.sin(f * 0.13 + i) * 0.15}/>;
      })}
    </Svg>
  </AbsoluteFill>;
};
