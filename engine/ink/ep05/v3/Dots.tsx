import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, RED, ramp, t} from '../../compositions/BuildCardProof';

const DOESNT = t(0.54), STOP = t(0.86), CANT = t(1.70);
const REACH = t(2.92), WATER = t(3.10);
const COUNT = 26, GAP = 36, START = 1000;
const DESTINATION = (1690 - 100) / 0.9;
const SPEED = (DESTINATION - START) / WATER;
const point = (distance: number) => ({
  x: 100 + distance * 0.9,
  y: 930 - distance * 0.36 + 35 * Math.sin(distance / 160),
});
const abandoned = [15, 16, 17];
const rest = abandoned.map((i) => point(START + STOP * SPEED - i * GAP));

/** Overhead march: a constant-speed stream leaves three motionless dots behind. */
export const Dots: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = ramp(f, REACH, WATER + 18, 1, 0.84);
  const arrival = ramp(f, WATER, WATER + 5);
  const pulse = f < WATER ? 1 : 1 + 0.07 * Math.sin((f - WATER) * 0.23) * Math.exp(-(f - WATER) / 32);
  return <AbsoluteFill style={{background: '#17233f', overflow: 'hidden'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
        {/* Flat 230px drop; the crown enters its lower left shoulder. */}
        <g transform={`translate(1690 270) scale(${pulse})`}>
          <path d="M0 -115 C-22 -77 -92 -12 -92 36 C-92 81 -52 115 0 115 C52 115 92 81 92 36 C92 -12 22 -77 0 -115 Z"
            fill="#388fdf" stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
          <path d="M-48 23 Q-63 53 -36 72" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round"/>
        </g>
        {/* Arrival ripples are strokes, with no glow or gradient. */}
        {f >= WATER && [0, 1].map((i) => {
          const age = (f - WATER + i * 14) % 30;
          return <ellipse key={i} cx={1690} cy={323} rx={48 + age * 2} ry={13 + age * 0.65}
            fill="none" stroke="#78b9ef" strokeWidth={4} opacity={(1 - age / 30) * arrival}/>;
        })}
        {Array.from({length: COUNT}, (_, i) => {
          const lost = abandoned.includes(i);
          const stopped = lost && f >= STOP;
          // The rear closes three vacant places without pausing the march.
          const closure = i > 17 ? ramp(f, STOP, CANT, 0, GAP * 3) : 0;
          const distance = START + Math.min(f, stopped ? STOP : f) * SPEED - i * GAP + closure;
          const p = point(Math.min(distance, DESTINATION));
          // Smooth sideways detour: stationary dots stay on the original route.
          const obstacle = rest[1];
          const near = Math.max(0, 1 - Math.abs(p.x - obstacle.x) / 145);
          const bypass = !lost && i > 17 ? Math.sin(near * Math.PI / 2) * 77 * ramp(f, DOESNT, STOP) : 0;
          const x = p.x, y = p.y - bypass;
          const flicker = lost && f >= DOESNT && f < STOP && Math.floor((f - DOESNT + i) / 2) % 2 === 0;
          const grey = stopped || flicker;
          const entered = i !== 0 && distance >= DESTINATION;
          return <g key={i} opacity={entered ? 0 : flicker ? 0.45 : 1}>
            <circle cx={x} cy={y} r={i === 0 ? 22 : 17} fill={i === 0 ? RED : grey ? '#78818e' : '#fff9ed'}
              stroke={INK} strokeWidth={4}/>
            {i === 0 && <path d={`M${x - 13} ${y - 15} l-2 -13 10 6 5 -11 5 11 10 -6 -2 13 Z`}
              fill="#edbd4b" stroke={INK} strokeWidth={3} strokeLinejoin="round"/>}
            {stopped && f >= CANT && <g transform={`translate(${x - 15} ${y - 48 - Math.sin((f - CANT) * 0.11 + i) * 3})`}
              fill="none" stroke="#a6aebb" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
              opacity={ramp(f, CANT, CANT + 5)}>
              <path d="M0 8 h9 l-9 9 h9 M16 -2 h11 l-11 11 h11"/>
            </g>}
          </g>;
        })}
      </g>
    </svg>
  </AbsoluteFill>;
};

