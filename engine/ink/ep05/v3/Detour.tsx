import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, RED, Svg, ramp, slam, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const THE = t(0.20), WHOLE = t(0.36), ARMY = t(0.66);
const HAS = t(0.96), TAKE = t(1.36), LONG = t(1.70), WAY = t(2.18);
const ROUND = t(2.44), FOR = t(2.90), THE_WAGONS = t(3.56), WAGONS = t(3.72);
const roadY = 1010, brakeX = 1580;
const shortcutY = (x: number) => 620 - (x - 230) * 60 / 1490;

// Sample the bend once so the wheels and the ink use the same coordinates.
const bend = Array.from({length: 41}, (_, i) => {
  const u = i / 40;
  return {x: 230 + 370 * u * u, y: roadY - 390 * (1 - u) ** 2};
});
const route = 'M' + bend.map(p => p.x + ' ' + p.y).join(' L') +
  ' H1580 C1820 1010 1830 750 1550 750 C1250 750 1030 807 765 724' +
  ' C425 618 578 112 982 94 C1400 75 1455 308 1635 496';

function cart(f: number) {
  if (f >= WAY) return {x: ramp(f, WAY, FOR, 600, brakeX, Easing.linear), y: roadY};
  const i = ramp(f, LONG, WAY, 0, 40, Easing.linear);
  const a = bend[Math.floor(i)], b = bend[Math.ceil(i)], u = i % 1;
  return {x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u};
}

const stride = (u: number) => Math.abs(Math.sin(Math.PI * u));
function column(f: number) {
  // Leave a narrow gap at the wagon. Each following head
  // catches the preceding one three frames later, then recoils a little.
  let contact = brakeX - 176 - 59;
  return Array.from({length: 6}, (_, i) => {
    const front = i < 2, home = (front ? 610 : 735) - 125 * i;
    const start = front ? (i ? WHOLE : THE) : ARMY;
    const step = ramp(f, start, ARMY + i * 3, 0, 1, Easing.inOut(Easing.quad));
    const retreat = ramp(f, HAS, TAKE, 0, 1, Easing.inOut(Easing.quad));
    const reach = front ? 172 : 36;
    const x = home + reach * step * (1 - retreat);
    const y = front ? shortcutY(x) - 68 * (1 - step * (1 - retreat)) : 270;
    const hop = 24 * stride(step) + (front ? 51 : 14) * stride(retreat);
    const depart = front ? WAY - 2 + i : WAY + 3;
    const lined = ROUND + 5;
    const join = ramp(f, depart, lined, 0, 1, Easing.inOut(Easing.quad));
    const march = ramp(f, lined, FOR, 0, 1, Easing.linear);
    const hit = FOR + 2 + 3 * i;
    const close = ramp(f, FOR, hit, 0, 1, Easing.linear);
    const stop = contact;
    contact = stop - 84;
    const look = f >= Math.round(THE_WAGONS + i * (WAGONS - THE_WAGONS) / 5);
    const push = 12 * stride(ramp(f, hit, hit + 3));
    const lane = x + (735 - 125 * i - x) * join;
    const moving = lane + (1260 - 150 * i - lane) * march;
    return {
      x: moving + (stop - moving) * close + (look ? 16 : 0),
      foot: y + (roadY - y) * join - hop - 16 * stride(2 * join)
        - 18 * stride(2 * march) - 12 * stride(close) - push,
      look,
    };
  });
}

export const Detour: React.FC = () => {
  const f = useCurrentFrame(), wagon = cart(f);
  const draw = ramp(f, LONG, ROUND + 7, 0, 1, Easing.linear);
  return <AbsoluteFill style={{background: '#ecd08a'}}>
    <Svg>
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path fill="#d8a451" d="M1440 328 C1140 91 679 180 640 480 C619 667 959 808 1440 616 Q824 537 1440 328Z"/>
        <path fill="#67bcda" d="M1562 562 C1562 478 1650 410 1742 437 C1810 457 1880 455 1880 545 C1880 639 1766 702 1661 668 Q1562 652 1562 562Z"/>
      </g>
      <path d="M1652 549 q29 19 58 0 q29 19 58 0 M1720 594 q28 17 56 0" fill="none" stroke="#d8f6ed" strokeWidth={8} strokeLinecap="round"/>
      <path d="M230 620 L1720 560" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeDasharray="1 34" opacity={ramp(f, TAKE, LONG, 1, 0.26)}/>
      {f >= HAS && <g transform={`translate(1035 588) scale(${slam(f, HAS, 1.55)})`}>
        <path d="M-100 -107 L100 107 M-102 104 L102 -104" stroke={RED} strokeWidth={43} strokeLinecap="round"/>
      </g>}
      <mask id="detour-reveal" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
        <path d={route} pathLength={1} fill="none" stroke="white" strokeWidth={32} strokeDasharray={`${draw} 1`}/>
      </mask>
      <path d={route} mask="url(#detour-reveal)" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeDasharray="34 39"/>
    </Svg>
    <Sticker n="wagon" x={wagon.x} foot={wagon.y} h={260}/>
    {column(f).map(({x, foot, look}, i) =>
      <Person key={i} n={look ? 'you_side_eye' : 'you_walk'} x={x} foot={foot} h={210}/>)}
  </AbsoluteFill>;
};
