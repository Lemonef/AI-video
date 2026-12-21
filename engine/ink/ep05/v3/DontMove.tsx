import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const SAY = t(0.88), NO = t(1.08), ALEXANDER = t(1.52);
const NOBODY = t(2.64), FIGHTS = t(2.92), HIM = t(3.32);
const JUST = t(4.08), DONT = t(4.40), MOVE = t(4.84);
const SNAP = MOVE + 9, GONE = SNAP + 22;
const FLOOR = 960;
const pulse = (f: number, at: number, length: number) =>
  f < at || f >= at + length ? 0 : Math.sin((f - at) / length * Math.PI);

export const DontMove: React.FC = () => {
  const f = useCurrentFrame();
  const big = pulse(f, SAY, 13) + 1.5 * pulse(f, ALEXANDER, 17);
  const desperate = [JUST, DONT, MOVE].reduce((v, at) => v + pulse(f, at, 8), 0);
  const slide = ramp(f, JUST, SNAP, 0, 180);
  const alexX = 420 + slide - big * 33 - desperate * 13;
  const angle = -10 - big * 8 - desperate * 5;
  const rad = angle * Math.PI / 180;
  // Hand position follows the same foot-centred rotation as the cutout.
  const handX = alexX - 40 * Math.cos(rad) + 260 * Math.sin(rad);
  const handY = FLOOR - 40 * Math.sin(rad) - 260 * Math.cos(rad);
  const tremble = Math.sin(f * 2.7) * (2 + big * 4 + desperate * 3);
  const recoil = ramp(f, SNAP, SNAP + 12);
  const rope = f < SNAP
    ? `M${handX} ${handY} Q930 ${740 + tremble} 1375 795`
    : `M${handX - recoil * 130} ${handY + recoil * 90} Q660 ${710 + recoil * 170} ${940 - recoil * 170} ${755 + recoil * 130} M${1000 + recoil * 170} ${760 + recoil * 115} Q1220 850 1375 795`;
  const ropeStroke = (d: string) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={24}/>
    <path d={d} stroke="#c69a5d" strokeWidth={16}/>
    <path d={d} stroke="#76502d" strokeWidth={12} strokeDasharray="3 15"/>
    <path d={d} stroke="#edd3a0" strokeWidth={4} strokeDasharray="8 10"/>
  </g>;

  return <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
    <Svg><path d="M65 960 Q960 955 1855 960" fill="none" stroke={INK} strokeWidth={5}/></Svg>
    {[NOBODY, FIGHTS, HIM].map((at, i) => {
      if (f < at) return null;
      const x = 1220 + i * 260;
      const drop = ramp(f, at, at + 6, -65, 0);
      return <React.Fragment key={at}>
        <Svg><path d={`M${x - 107} 440 h214`} stroke={INK} strokeWidth={5}/></Svg>
        <Person n="you_refuse" x={x} foot={440 + drop} h={340}/>
        {f < at + 12 && <Svg><g fill="none" stroke={INK} strokeWidth={4} opacity={1 - ramp(f, at + 6, at + 12)}>
          <path d={`M${x - 110} 425 l-22 -18 M${x + 110} 425 l22 -18`}/>
        </g></Svg>}
      </React.Fragment>;
    })}
    <Person n="you_refuse" x={1480} foot={FLOOR} h={500}/>
    {f < GONE && <Person n={f < SNAP ? 'alex_walk' : 'alex_sulk'}
      x={f < SNAP ? alexX : ramp(f, SNAP, GONE, 600, -720)}
      foot={f < SNAP ? FLOOR : FLOOR - 110 * pulse(f, SNAP, GONE - SNAP)}
      h={620} flip r={f < SNAP ? angle : ramp(f, SNAP, SNAP + 9, -18, -80)}/>}
    <Svg>
      {f < SNAP + 12 && <g opacity={f < SNAP ? 1 : 1 - recoil}>{ropeStroke(rope)}</g>}
      {/* The waist loop stays with the immovable soldier after the break. */}
      {ropeStroke('M1375 795 C1400 780 1535 780 1567 800 Q1490 838 1375 795')}
      {f >= SNAP && f < SNAP + 8 && <g stroke={INK} strokeWidth={5} fill="none" opacity={1 - ramp(f, SNAP, SNAP + 8)}>
        <path d="M965 715 v-28 M947 730 l-25 -18 M987 732 l25 -19 M967 786 v25"/>
      </g>}
      {f >= SAY && f < SNAP && <g stroke={INK} strokeWidth={5} fill="none" opacity={Math.min(1, big + desperate)}>
        <path d={`M${alexX - 140} 946 l-48 -16 M${alexX - 132} 958 l-70 2 M${alexX + 110} 949 l40 -20`}/>
      </g>}
      {f >= JUST && f < SNAP && [0, 1, 2].map((i) => {
        const life = ((f - JUST + i * 5) % 17) / 17;
        const x = alexX - 145 - life * (45 + i * 15);
        const y = 480 + i * 39 + life * 48;
        return <path key={i} d={`M${x} ${y} q-20 10 -9 23 q19 9 9 -23Z`}
          fill="#8dbdce" stroke={INK} strokeWidth={4} opacity={1 - life}/>;
      })}
      {f >= NO && f < NO + 6 && <path d="M760 683 l-18 -22 M790 680 l7 -26" fill="none" stroke={INK} strokeWidth={4}/>}
    </Svg>
  </AbsoluteFill>;
};
