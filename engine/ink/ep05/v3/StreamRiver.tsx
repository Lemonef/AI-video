import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, PAPER, RED, shake, t} from '../../compositions/BuildCardProof';

const THE = t(0.10), STREAM = t(0.20), IS = t(0.58), A = t(0.86), RIVER = t(0.98);
const slope = 9 / 16;
const camp = [
  [530, 135, STREAM], [830, 135, IS], [1080, 135, RIVER], [1790, 135],
  [190, 540, RIVER], [550, 540, IS], [1370, 540, IS], [1730, 540, RIVER],
  [130, 945], [840, 945, RIVER], [1090, 945, IS], [1390, 945, STREAM],
] as const;

const tent = <g fill={PAPER}>
  <rect x={-61} y={-61} width={122} height={122} rx={5}/>
  <path d="M-58 -58 L0 0 58 -58 Z M-58 58 L0 0 58 58 Z" fill="#e3c58d" stroke="none"/>
  <path d="M-59 -59 L59 59 M59 -59 L-59 59" strokeWidth={5}/>
  <circle r={8} strokeWidth={4}/>
</g>;
const shield = <g fill="#efb54e">
  <circle r={45}/><circle r={33} fill={RED} strokeWidth={5}/>
  <path d="M-21 16 L0 -19 21 16" fill="none" stroke={PAPER}/>
  <circle r={7} strokeWidth={4}/>
</g>;
const cart = <g fill="#bd7038">
  <path d="M44 -22 H111 M44 22 H111" strokeWidth={13}/>
  <rect x={-53} y={-45} width={106} height={90} rx={4}/>
  <path d="M-33 -40 V40 M0 -40 V40 M33 -40 V40" strokeWidth={4}/>
  {[-55, 55].map(y => <rect key={y} x={-38} y={y - 7} width={76} height={14} rx={5} fill="#edb35a"/>)}
</g>;

export const StreamRiver: React.FC = () => {
  const f = useCurrentFrame();
  const water = f >= RIVER ? 700 : f >= IS ? 450 : f >= STREAM ? 200 : f >= THE ? 110 + 30 * (f - THE) : 50 + 20 * f;
  const lanes = Math.ceil(water / 58) + 1;
  const float = (art: React.ReactElement, x: number, y: number, at?: number) => {
    const age = at === undefined ? 0 : Math.max(0, f - at);
    const bank = y - slope * x;
    const dx = 70 * age;
    const dy = slope * dx - bank * 0.45 * Math.min(1, age / 6);
    const turn = at === undefined ? (y === 135 ? 1.6 * Math.max(0, f - RIVER - 16) : 0)
      : Math.sign(bank) * age * 19;
    return <g key={x} transform={`translate(${x + dx} ${y + dy}) rotate(${turn})`}>{art}</g>;
  };

  return <AbsoluteFill style={{background: '#7d6748', overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{overflow: 'visible', transform: shake(f, IS, 17) + ' ' + shake(f, RIVER, 24)}}>
      <g transform={`rotate(${Math.atan(slope) * 180 / Math.PI})`}>
        <rect x={-600} y={-water / 2} width={3500} height={water} fill="#359bd5" stroke={INK} strokeWidth={10}/>
        {Array.from({length: lanes}, (_, i) => {
          const offset = (i + 0.5) / lanes - 0.5;
          const drift = (f * (23 + i % 4 * 3) + i * 139) % 360;
          return <path key={i} transform={`translate(${drift} ${offset * water})`}
            d="M-600 0 H2900" stroke="white" strokeWidth={6} strokeLinecap="round"
            strokeDasharray="69 17 12 143 33 86"/>;
        })}
      </g>
      <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
        {camp.map(([x, y, at]) => float(tent, x, y, at))}
        {float(shield, 220, 410, IS)}
        {float(shield, 1700, 670, IS)}
        {float(cart, 960, 310, A)}
      </g>
    </svg>
  </AbsoluteFill>;
};

