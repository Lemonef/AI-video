import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Marker, Svg, ramp, shake, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const GOING = t(0.72), HOME = t(0.96), THEN = t(2.04), HOW = t(2.20);
const TURN = t(3.26), INTO = t(3.58), THIS = t(3.82), HOP = t(5.0);

export const Gps: React.FC = () => {
  const f = useCurrentFrame();
  const rerouting = f >= THEN && f < THIS;
  const desert = ramp(f, TURN, THIS);
  const whip = ramp(f, TURN, INTO);
  const bounce = f >= HOME && f < HOME + 20 ? Math.sin((f - HOME) / 20 * Math.PI) * 36 : 0;
  const pulse = f >= GOING && f < GOING + 28 ? Math.sin((f - GOING) / 28 * Math.PI) * 12 : 0;
  const arrowHop = f >= HOP && f < HOP + 14 ? Math.sin((f - HOP) / 14 * Math.PI) * 32 : 0;
  const endX = 300 + 1460 * whip, endY = 285 + 555 * whip;
  const route = `M960 1100 L960 960 C960 ${700 + 220 * whip} ${760 + 480 * whip} ${610 + 230 * whip} ${endX} ${endY}`;
  const step = f < THEN ? Math.abs(Math.sin(f * 0.26)) * 8 : 0;
  return <AbsoluteFill style={{background: '#cfe3b4', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: shake(f, HOW, 12, 18)}}>
      <Svg>
        <g fill="none" stroke="#edf1ce" strokeWidth={116} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-100 760 L510 760 L510 1120 M-100 410 L730 410 L1060 -100 M1250 1120 L1250 500 L2020 500"/>
          <path d="M960 1140 L960 960 Q960 650 300 285 L300 -80" strokeWidth={150}/>
        </g>
        <g transform={`translate(${(1 - desert) * 1300} 0)`} opacity={f < TURN ? 0 : 1}>
          <path d="M640 -30 H1950 V1110 H640 Z" fill="#f5d565" stroke={INK} strokeWidth={8}/>
          <g fill="#c79543" stroke={INK} strokeWidth={7} strokeLinejoin="round">
            <path d="M1430 967 L1454 925 L1503 934 L1525 969 Z"/>
            <path d="M1760 625 L1785 590 L1822 604 L1837 633 Z"/>
          </g>
          <g transform="translate(1580 510) rotate(12)" stroke={INK} strokeWidth={6} fill="#fff3ce">
            <path d="M-45 5 C-69 -63 61 -66 47 3 L28 20 V44 H-27 V20 Z"/>
            <ellipse cx={-23} cy={-8} rx={11} ry={14} fill={INK}/>
            <ellipse cx={23} cy={-8} rx={11} ry={14} fill={INK}/>
            <path d="M-7 15 L0 4 L7 15 Z" fill={INK}/>
            <path d="M-12 29 V43 M12 29 V43"/>
          </g>
        </g>
        <path d={route} fill="none" stroke={INK} strokeWidth={48 + pulse} strokeLinecap="round" strokeLinejoin="round"/>
        <path d={route} fill="none" stroke="#4288e8" strokeWidth={31 + pulse} strokeLinecap="round" strokeLinejoin="round"/>
        <g transform={`translate(300 ${190 - bounce})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
          <path d="M-76 -5 V94 H76 V-5" fill="#fff2ce"/>
          <path d="M-101 0 L0 -89 L101 0 Z" fill="#d76a46"/>
          <path d="M-20 94 V29 H23 V94" fill="#88613f"/>
          <path d="M-58 18 H-36 V43 H-58 Z M39 18 H61 V43 H39 Z" fill="#8ec5df" strokeWidth={5}/>
        </g>
      </Svg>
      <div style={{position: 'absolute', left: 415, top: 147 - bounce}}><Marker size={80}>HOME</Marker></div>
      <Person n={f >= THIS ? 'you_shrug' : 'you_walk'} x={960} foot={960 - step} h={460}/>
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 1010, top: 58, width: 830, height: 310,
      transform: `perspective(1200px) rotateX(${f >= THIS && f < THIS + 10 ? Math.sin((f - THIS) / 10 * Math.PI) * 24 : 0}deg)`,
      transformOrigin: 'center center'}}>
      <svg width={830} height={310} style={{position: 'absolute', inset: 0}}>
        <rect x={6} y={6} width={818} height={298} rx={24} fill={f >= THIS ? '#ffd84d' : '#43834e'} stroke={INK} strokeWidth={12}/>
        {!rerouting && <g transform={`translate(${f >= THIS ? 415 + arrowHop : 415} 99) scale(${f >= THIS ? 1 : -1} 1)`}>
          <path d="M-114 -22 H32 V-60 L114 0 L32 60 V22 H-114 Z" fill={f >= THIS ? INK : '#fff3cf'} stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
        </g>}
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: rerouting ? 'center' : 'flex-end', paddingBottom: rerouting ? 0 : 30,
        opacity: rerouting && Math.floor((f - THEN) / 3) % 2 ? 0.32 : 1}}>
        <Marker size={rerouting ? 100 : f >= THIS ? 82 : 110} color={f >= THIS ? INK : '#fff3cf'}>
          {rerouting ? 'REROUTING...' : f >= THIS ? 'DESERT  60 DAYS' : 'HOME'}
        </Marker>
      </div>
    </div>
  </AbsoluteFill>;
};
