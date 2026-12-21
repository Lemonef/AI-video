import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {INK, t} from '../../compositions/BuildCardProof';

const SO = t(0.08), BACK = t(0.32), TO = t(0.74);
const WHERE = t(0.90), YOURE = t(1.02), STANDING = t(1.18);
const WIDTH = 1500, HEIGHT = 844, PITCH = 1532;
const SCENES = [
  's25-beach.png', 's23-flood.png', 's21-alone.png', 's19-cart.png',
  's18-cheers.png', 's13-king.png', 's09-night.png', 's01-shield.png',
];

// Position knots keep every spoken beat explicit; travel is always left to right.
const RUN = [[0, 0], [SO, 740], [BACK, 3700], [TO, 8140], [WHERE, 10000]];
const travelAt = (f: number) => {
  if (f >= WHERE) {
    const u = Math.min(1, (f - WHERE) / (STANDING - WHERE));
    return 10000 + (7 * PITCH - 10000) * (1 - (1 - u) ** 2);
  }
  const next = RUN.findIndex(([at]) => at > f);
  const [a, x] = RUN[Math.max(0, next - 1)];
  const [b, end] = RUN[next];
  return x + (end - x) * (f - a) / (b - a);
};

export const Rewind: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= STANDING) return <AbsoluteFill>
    <Img src={staticFile('ink/scenes/s01-shield.png')} style={{width: 1920, height: 1080, objectFit: 'cover'}}/>
  </AbsoluteFill>;

  const travel = travelAt(f);
  const settle = Math.max(0, Math.min(1, (f - WHERE) / (STANDING - WHERE)));
  const scale = 1 + (1920 / WIDTH - 1) * settle;
  const skew = f < WHERE ? -7 : -7 * (1 - settle);
  const pulse = 1 + 0.065 * Math.sin((f - SO) * Math.PI / 4);
  const barBeat = Math.floor(f / (f < WHERE ? 2 : 3));
  const holeOffset = travel % 112;

  return <AbsoluteFill style={{background: '#080808', overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <rect width={1920} height={1080} fill="#080808"/>
      {Array.from({length: 20}, (_, i) => <g key={i} fill="white">
        <rect x={i * 112 - 112 + holeOffset} y={30} width={42} height={42}/>
        <rect x={i * 112 - 112 + holeOffset} y={1008} width={42} height={42}/>
      </g>)}
    </svg>
    <AbsoluteFill style={{transform: `scale(${scale}) skewX(${skew}deg)`, transformOrigin: '960px 540px'}}>
      {SCENES.map((scene, i) => <Img key={scene} src={staticFile(`ink/scenes/${scene}`)} style={{
        position: 'absolute', left: 210 + travel - i * PITCH, top: 118,
        width: WIDTH, height: HEIGHT, objectFit: 'cover',
      }}/>)}
    </AbsoluteFill>
    {/* The short horizontal tracking tears stay in the film's outer rails. */}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {[0, 1, 2].map((i) => <rect key={i}
        x={110 + ((barBeat * 233 + i * 587) % 1150)}
        y={(barBeat + i) % 2 === 0 ? 80 + i * 7 : 976 + i * 7}
        width={[420, 260, 540][i]} height={[9, 16, 7][i]} fill="white"/>)}
      <g transform={`translate(960 540) scale(${pulse * (f >= YOURE ? 1 - 0.12 * (f - YOURE) / (STANDING - YOURE) : 1)})`}
        fill="white" stroke={INK} strokeWidth={12} strokeLinejoin="round">
        <path d="M-270 0 L-10 -130 L-10 130 Z"/>
        <path d="M10 0 L270 -130 L270 130 Z"/>
      </g>
    </svg>
  </AbsoluteFill>;
};
