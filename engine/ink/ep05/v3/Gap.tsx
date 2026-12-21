import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const WITH = t(1.24), WATER = t(1.44), AN = t(2.18);
const ARMY = t(2.32), WITHOUT = t(2.64), CRACK = WITHOUT + 9;
const FLOOR = 970;
// Back row is smaller and higher; each row has a visible ground stroke.
const MEN = [
  {x: 1190, to: 1170, foot: 850, h: 440, at: ARMY},
  {x: 1600, to: 1580, foot: 850, h: 440, at: ARMY + 5},
  {x: 980, to: 930, foot: FLOOR, h: 520, at: AN},
  {x: 1400, to: 1380, foot: FLOOR, h: 500, at: ARMY + 2},
  {x: 1795, to: 1775, foot: FLOOR, h: 440, at: WITHOUT},
];

export const Gap: React.FC = () => {
  const f = useCurrentFrame();
  const landing = ramp(f, WITH, WATER, 0, 1, (v) => v * v);
  const splash = ramp(f, WATER, WATER + 10);
  const bagFall = ramp(f, WITHOUT, WITHOUT + 8, 0, 1, (v) => v * v);
  const breath = ramp(f, AN + 5, ARMY + 5) * (0.85 + Math.sin(f * 0.12) * 0.08);
  return <AbsoluteFill style={{background: '#efc46a', overflow: 'hidden'}}>
    <Svg>
      <path d="M0 0 H770 V1080 H0 Z" fill="#a7d3e6"/>
      <path d="M0 970 H1920 M1070 850 H1305 M1490 850 H1730" fill="none" stroke={INK} strokeWidth={5}/>
    </Svg>
    <Person n={f >= WATER ? 'alex_ignore' : 'alex_stand'} x={250} foot={FLOOR} h={720}/>
    {f >= WITH && <Sticker n="helmet_full" x={570} foot={FLOOR - 590 * (1 - landing)} h={330} w={309}/>}
    {f >= WATER && f < WATER + 12 && <Svg>
      <g fill="#edfaff" stroke={INK} strokeWidth={4} opacity={1 - splash}>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 570 + (i - 2) * (24 + splash * 35);
          const y = 915 - Math.sin(splash * Math.PI) * (75 + (i % 2) * 45);
          return <path key={i} d={`M${x} ${y - 16} q-16 20 0 25 q16 -5 0 -25 Z`}/>;
        })}
      </g>
    </Svg>}
    {f >= WITHOUT && <Sticker n="waterskin" x={1320} foot={FLOOR - 320 * (1 - bagFall)} h={200} r={-25 + 25 * bagFall}/>}
    {MEN.map((man, i) => {
      const press = ramp(f, man.at, man.at + 6);
      const x = man.x + (man.to - man.x) * press;
      const squash = i === 2 ? 1 - 0.15 * press : 1;
      return <div key={i} style={{position: 'absolute', inset: 0, transform: `translateX(${x * (1 - squash)}px) scaleX(${squash})`, transformOrigin: '0 0'}}>
        <Person n="you_thirsty" x={x} foot={man.foot} h={man.h} flip/>
      </div>;
    })}
    <Svg>
      <path d="M735 -5 H805 V1085 H735 Z" fill="#d5edf0" stroke={INK} strokeWidth={8}/>
      <path d="M751 80 V432 M784 576 V951" stroke="#fff" strokeWidth={9} strokeLinecap="round"/>
      {f >= AN + 5 && <ellipse cx={787} cy={549} rx={13} ry={40} fill="#fff" opacity={0.65 * breath}/>}
      {f >= CRACK && <path d="M802 526 L773 560 L788 587 L755 626" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeDasharray={150} strokeDashoffset={150 * (1 - ramp(f, CRACK, CRACK + 5))}/>}
    </Svg>
  </AbsoluteFill>;
};
