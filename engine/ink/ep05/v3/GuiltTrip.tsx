import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Hand, INK, Marker, PAPER, RED, Svg, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const IN = t(0.08), THE = t(0.30), MIDDLE = t(0.42), HIS = t(1), ENEMIES = t(1.14);
const CX = 960, FOOT = 790, HEIGHT = 560, CY = FOOT - HEIGHT / 2;
const HALF_WIDTH = HEIGHT * 158 / 393 / 2; // alex_sulk.png
const GAP = 100, COUNT = 16;
const TICKET_Y = 910, TW = 1100, TH = 240;

const spears = Array.from({length: COUNT}, (_, i) => {
  const angle = i * 360 / COUNT;
  const dx = Math.cos(angle * Math.PI / 180), dy = Math.sin(angle * Math.PI / 180);
  const edge = Math.min(CX / Math.abs(dx), (dy > 0 ? 1080 - CY : CY) / Math.abs(dy));
  // Find the point on this ray GAP pixels outside the cutout's bounding box.
  let lo = 0, hi = edge;
  for (let step = 0; step < 14; step++) {
    const r = (lo + hi) / 2;
    const distance = Math.hypot(Math.max(0, Math.abs(dx) * r - HALF_WIDTH),
      Math.max(0, Math.abs(dy) * r - HEIGHT / 2));
    if (distance < GAP) lo = r;
    else hi = r;
  }
  return {angle, edge, stop: hi};
});

const Ticket: React.FC<{f: number}> = ({f}) => {
  // Map the four-frame approach onto slam's five-frame curve.
  const phase = ramp(f, HIS, ENEMIES, 0, 5, Easing.linear);
  const scale = slam(phase, 0, 1.24);
  const travel = (scale - 1) / 0.24;
  return <div style={{position: 'absolute', width: TW, height: TH, left: CX - TW / 2, top: TICKET_Y - TH / 2,
    transform: `translate(${260 * travel}px, ${16 * travel}px) rotate(${-4 * (1 - travel)}deg) scale(${scale})`,
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <svg width={TW} height={TH} style={{position: 'absolute', inset: 0}} stroke={INK}>
      <path d="M5 5 H1095 V86 a34 34 0 0 0 0 68 V235 H5 V154 a34 34 0 0 0 0 -68 Z"
        fill={PAPER} strokeWidth={10} strokeLinejoin="round"/>
      <path d="M88 10 V230 M1012 10 V230" strokeWidth={5} strokeDasharray="12 11"/>
      <path d="M333 198 H454 M646 198 H767" strokeWidth={5} strokeLinecap="round"/>
    </svg>
    <div style={{position: 'relative', textAlign: 'center'}}>
      <Marker size={140} color={RED}>GUILT TRIP</Marker>
      <Hand size={44}>one way</Hand>
    </div>
  </div>;
};

export const GuiltTrip: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#8e2a2a', overflow: 'hidden'}}>
    <Svg>{spears.map(({angle}) => <path key={angle} fill="#b13932"
      transform={`rotate(${angle + 11.25} ${CX} ${CY})`} d={`M${CX} ${CY} l1200 -112 v224 Z`}/>)}</Svg>
    <AbsoluteFill style={{transform: shake(f, ENEMIES, 7)}}>
      <Svg>
        {/* Alternate rays land on "the" and "middle", then quiver independently. */}
        {spears.map(({angle, edge, stop}, i) => {
          const hit = i % 2 ? MIDDLE : THE;
          const age = Math.max(0, f - hit);
          const tip = ramp(f, i % 2 ? THE : IN, hit, edge - 84, stop, Easing.in(Easing.quad))
            + 8 * Math.sin(age * (1.25 + i * 0.03));
          const tilt = 1.4 * Math.sin(age * 1.6 + i) * Math.min(age, 1);
          return <g key={i} transform={`translate(${CX} ${CY}) rotate(${angle}) translate(${tip} 0) rotate(${tilt})`}
            stroke={INK} strokeWidth={7} strokeLinejoin="round">
            <rect x={80} y={-12} width={1100} height={24} fill="#bd7946"/>
            <path d="M0 0 L98 -32 L85 0 L98 32 Z" fill="#c2c6c7"/>
            <path d="M16 0 H85 L98 32 Z" fill="#838d94" strokeWidth={4}/>
            <path d="M104 -14 V14 M115 -14 V14 M126 -14 V14"/>
          </g>;
        })}
        <path d={`M${CX - 150} ${FOOT} h300`} stroke={INK} strokeWidth={7} strokeLinecap="round"/>
      </Svg>
      <Person n="alex_sulk" x={CX} foot={FOOT} h={HEIGHT}/>
      {f >= HIS && <Ticket f={f}/>}
    </AbsoluteFill>
  </AbsoluteFill>;
};
