import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {INK, RED, YELLOW, pop, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const ONE = t(0.32), REASON = t(0.52), WANTED = t(1.90), BEAT = t(2.36);
const THEM = t(2.56), BOTH = t(2.72);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const BeatThem: React.FC = () => {
  const f = useCurrentFrame();
  const stride = Math.sin(Math.PI * (f - ONE) * 6 / (WANTED - ONE));
  // Recede on the way up so even the soles clear Cyrus at the apex.
  const flight = [WANTED, WANTED + 3, WANTED + 5, WANTED + 8, BEAT - 3, BEAT];
  const arc = (values: number[]) => interpolate(f, flight, values, clamp);
  const lean = pop(f, THEM);
  const sign = Math.min(1.12, pop(f, THEM));
  const bounce = interpolate(f, [BEAT, BEAT + 1, BEAT + 4, THEM + 1, BOTH], [480, 437, 514, 472, 480], clamp);

  return <AbsoluteFill style={{background: YELLOW, overflow: 'hidden'}}>
    {f >= BOTH && <svg width="1920" height="1080" style={{position: 'absolute'}}>
      {Array.from({length: 60}, (_, i) => {
        const age = f - BOTH;
        const x = 55 + (i * 347) % 1800 + 22 * Math.sin(i + age / 5);
        const y = 25 + (i * 71) % 220 + age * (9 + i % 12) + age * age * 0.36;
        return <rect key={i} x="-6" y="-14" width="12" height="28"
          transform={`translate(${x} ${y}) rotate(${i * 57 + age * 13})`}
          fill={[RED, '#188979', '#fff', INK, '#4766ce'][i % 5]}/>;
      })}
    </svg>}
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g stroke={INK} strokeWidth="9" strokeLinejoin="round" fill="white">
        <path d="M500 1000V690H933V560H1367V780H1800V1000Z"/>
        <path d="M933 690V1000 M1367 780V1000 M38 1000H1882" strokeLinecap="round"/>
      </g>
      <g fontFamily="AntonBuildCard" fontSize="170" fill={INK} textAnchor="middle">
        <text x="716" y="918">2</text>
        <text x="1150" y="853">1</text>
        <text x="1584" y="963">3</text>
      </g>
    </svg>
    {f >= ONE && f < WANTED && <Person n="alex_walk"
      x={interpolate(f, [ONE, REASON, WANTED], [-137, 24, 349])}
      foot={1000} h={480 - 14 * Math.abs(stride)} r={3 * stride}/>}
    {f >= WANTED && f < BEAT && <Person n="alex_walk"
      x={arc([349, 390, 490, 740, 960, 1150])}
      foot={arc([1000, 550, 280, 245, 290, 560])}
      h={arc([480, 480, 240, 210, 280, 480])}/>}
    {f >= BEAT && <Person n="alex_proud" x={1150} foot={560} h={bounce}/>}
    <Person n="queen" x={716} foot={690} h={400} r={-3 - 10 * lean}/>
    <Person n="cyrus" x={1584} foot={780} h={400} r={3 + 10 * lean}/>
    {sign > 0 && <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g transform={`translate(248 1024) scale(${sign})`} stroke={INK} strokeWidth="8" strokeLinejoin="round">
        <path d="M-15 0L-19 -230H17L15 0Z" fill="#b87339"/>
        <path d="M-209 -552L194 -562L210 -540V-145L-193 -138L-210 -155Z" fill="#efbc79"/>
        <path d="M194 -562V-540H210 M-210 -155H-193V-138" fill="none" strokeWidth="5"/>
        <g stroke="none" fill={INK} textAnchor="middle" fontFamily="AntonBuildCard">
          <text y="-451" fontSize="85">CROSSED IT</text>
          <text y="-340" fontSize="102">WITH AN</text>
          <text y="-180" fontSize="158" fill="#99281f">ARMY</text>
        </g>
      </g>
    </svg>}
  </AbsoluteFill>;
};

