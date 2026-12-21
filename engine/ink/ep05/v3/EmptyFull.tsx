import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, INK, Marker, RED, Svg, ramp, shake, t} from '../../compositions/BuildCardProof';

const YOU = t(1.50);
const AN = t(2.44), EMPTY = t(2.58), HELMET = t(2.88);
const FEELS = t(3.24), LIKE = t(3.62), A = t(3.84), DRINK = t(3.96);
const GREEN = '#248c38';

export const EmptyFull: React.FC = () => {
  const f = useCurrentFrame();
  const charge = ramp(f, DRINK, DRINK + 10);
  const plugged = LIKE + 3;
  const pulse = f >= DRINK + 10 ? Math.sin((f - DRINK - 10) * 0.28) * 0.018 : 0;
  const sway = f < DRINK ? Math.sin(f * 0.11) * 2.4 : 0;
  const recoil = f >= YOU && f < YOU + 10 ? Math.sin((f - YOU) * 0.65) * 4 : 0;
  const jump = f >= DRINK && f <= DRINK + 20 ? Math.sin(Math.PI * (f - DRINK) / 20) * 80 : 0;
  const squash = f < A ? 0 : f < DRINK
    ? ramp(f, A, DRINK, 0, -0.12)
    : f < DRINK + 5 ? ramp(f, DRINK, DRINK + 5, -0.12, 0.12)
    : ramp(f, DRINK + 5, DRINK + 20, 0.12, 0);
  const standing = f >= DRINK + 5;
  const personH = standing ? 880 : 820;
  const personFoot = 1060 - jump;
  const helmetY = ramp(f, AN, EMPTY, 700, 838);
  const rock = f < EMPTY ? -12 : Math.sin((f - EMPTY) * 0.48) * 7 * Math.exp(-(f - EMPTY) / 24);
  // First he runs flat in front of us, then the empty helmet fills him.
  const level = f < DRINK ? ramp(f, 0, YOU, 0.34, 0.03, (v) => v) : 0.03 + charge * 0.97;
  const percent = Math.round(level * 100);

  return <AbsoluteFill style={{background: f >= DRINK ? '#7ed957' : '#5b3a3a', overflow: 'hidden'}}>
    <Svg>
      <path d="M-20 1060 Q960 1055 1940 1060" fill="none" stroke={INK} strokeWidth={6}/>
    </Svg>

    <div style={{position: 'absolute', left: 520, top: personFoot, transform: `rotate(${sway + recoil}deg) scale(${1 - squash}, ${1 + squash})`, transformOrigin: '0 0'}}>
      <Img src={staticFile(`ink/cast_card/${standing ? 'you_stand' : 'you_thirsty'}.png`)} style={{position: 'absolute', height: personH, top: -personH, transform: 'translateX(-50%)'}}/>
    </div>

    {/* The cable stays entirely to the right of the soldier and percent. */}
    {f >= FEELS && <Svg>
      <Draw d="M1510 810 C1790 830 1800 620 1700 550 C1630 500 1640 390 1590 300" p={ramp(f, FEELS, LIKE)} w={24}/>
      {f >= LIKE && <g transform={`translate(${ramp(f, LIKE, plugged, 22, 0)} 0)`} fill={INK}>
        <rect x={1565} y={271} width={55} height={58} rx={9}/>
        <path d="M1568 284 H1550 M1568 316 H1550" stroke={INK} strokeWidth={10}/>
      </g>}
    </Svg>}

    <div style={{position: 'absolute', inset: 0, transform: shake(f, plugged, 9, 6)}}>
      <svg width={720} height={370} viewBox="0 0 720 370" style={{position: 'absolute', left: 890, top: 115, transform: `scale(${1 + pulse})`, transformOrigin: '360px 185px'}}>
        <rect x={663} y={140} width={37} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={14}/>
        <rect x={50} y={35} width={620} height={300} rx={28} fill="#fff" stroke={INK} strokeWidth={14}/>
        <rect x={72} y={57} width={576 * level} height={256} rx={7} fill={f >= DRINK ? GREEN : RED} opacity={f >= DRINK || f < YOU || Math.floor(f / 9) % 2 === 0 ? 1 : 0.2}/>
      </svg>
      <At x={1110} y={560} s={1 + pulse}><Marker size={150} color={f >= DRINK ? GREEN : '#ff7a6b'} line={6}>{percent}%</Marker></At>
    </div>

    {f >= AN && <Img src={staticFile('ink/stickers/helmet_dry.png')} style={{position: 'absolute', left: 1290, top: helmetY - 222, height: 444, transform: `rotate(${rock}deg)`, transformOrigin: '50% 100%'}}/>}

    {f >= HELMET && f < HELMET + 7 && <Svg>
      <path d="M1262 1020 l-45 16 M1810 1020 l45 16 M1258 965 l-35 -5" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round"/>
    </Svg>}
  </AbsoluteFill>;
};
