import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, t} from '../../compositions/BuildCardProof';

const THE_HEAT = t(0.82);
const ONLY_KILLS_THE_ONES = t(1.16);
const YOU_CAN_EAT = t(2.06);
const EAT = t(2.34);
const ESCAPE = EAT + 7;
const FLOOR = 1000;
const MULE_H = 700;
const MULE_W = MULE_H * 387 / 366;

// Three deliberately stiff lateral hops, with a planted pause between each.
const hops = (f: number, at: number) => [0, 10, 20].reduce(
  (x, delay) => x + ramp(f, at + delay, at + delay + 5, 0, 132), 0,
);
const hopLift = (f: number) => [0, 10, 20].reduce((y, delay) => {
  const age = f - ESCAPE - delay;
  return y + (age > 0 && age < 5 ? Math.sin(age / 5 * Math.PI) * 15 : 0);
}, 0);

const Spotlight: React.FC<{x: number; wide?: boolean}> = ({x, wide}) => <Svg>
  <path d={`M${x - 34} 65 H${x + 34} L${x + (wide ? 390 : 285)} ${FLOOR} H${x - (wide ? 390 : 285)} Z`} fill="#f2e2a0"/>
  <ellipse cx={x} cy={FLOOR} rx={wide ? 390 : 285} ry={42} fill="#f2e2a0" stroke={INK} strokeWidth={6}/>
</Svg>;

export const SideEye: React.FC = () => {
  const f = useCurrentFrame();
  const soldierX = 480 + ramp(f, THE_HEAT, THE_HEAT + 6, 0, 32);
  const muleX = 1400 + hops(f, ESCAPE);
  const muleFoot = FLOOR - hopLift(f);
  const lit = f >= ONLY_KILLS_THE_ONES;
  const hungry = f >= YOU_CAN_EAT;
  const badge = ramp(f, YOU_CAN_EAT, YOU_CAN_EAT + 4, 0.78, 1);
  // Measured closed-eye centre in the 387 x 366 source: (329, 106).
  // Mirror the artwork and its overlays together around the image centre.
  const eyeX = muleX + MULE_W / 2 - 329 * MULE_H / 366;
  const eyeY = muleFoot - MULE_H + 106 * MULE_H / 366;
  return <AbsoluteFill style={{background: '#17151a', overflow: 'hidden'}}>
    <Spotlight x={480}/>
    {lit && <Spotlight x={1400 + hops(f, ESCAPE + 5)} wide/>}
    <Svg><path d="M45 1045 H1875" stroke="#39323b" strokeWidth={5}/></Svg>
    <Img src={staticFile(`ink/cast_card/${f >= THE_HEAT ? 'you_side_eye' : 'you_stand'}.png`)} style={{
      position: 'absolute', left: soldierX, top: FLOOR - 800, height: 800,
      transform: 'translateX(-50%)',
    }}/>
    <Img src={staticFile('ink/stickers/mule.png')} style={{
      position: 'absolute', left: muleX, top: muleFoot - MULE_H, height: MULE_H,
      transform: 'translateX(-50%) scaleX(-1)', filter: lit ? undefined : 'brightness(0.25)',
    }}/>
    {hungry && <Svg>
      {/* The face ends at about y=511; all dining props stay below it. */}
      <g transform={`translate(${soldierX} ${ramp(f, YOU_CAN_EAT, YOU_CAN_EAT + 4, 520, 536)})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path d="M-48 0 Q0 18 48 0 L68 118 L0 158 L-68 118 Z" fill="white"/>
        <path d="M-48 0 L0 62 L48 0 M0 62 V126" fill="none" strokeWidth={5}/>
      </g>
      <g transform={`translate(${soldierX - 195} 705) rotate(-27) scale(${badge})`} fill="#dce0e2" stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path d="M-26 -165 H-13 V-94 H-4 V-165 H9 V-94 H18 V-165 H31 V-73 Q31 -44 10 -35 L17 165 H-14 L-7 -35 Q-28 -44 -28 -73 Z"/>
      </g>
      <g transform={`translate(${soldierX + 195} 705) rotate(27) scale(${badge})`} fill="#dce0e2" stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path d="M-17 -165 Q42 -143 29 -12 L8 12 L17 165 H-17 Z"/>
      </g>
      <circle cx={eyeX} cy={eyeY} r={25} fill="white" stroke={INK} strokeWidth={7}/>
      <circle cx={eyeX - 10} cy={eyeY + 2} r={7} fill={INK}/>
      <g transform={`translate(${muleX} ${muleFoot - MULE_H})`} stroke="#f7e9b5" strokeWidth={9} strokeLinecap="round" fill="none">
        <path d="M-279 6 L-306 -24 M-224 -15 V-51 M-167 -4 L-148 -36"/>
      </g>
    </Svg>}
  </AbsoluteFill>;
};
