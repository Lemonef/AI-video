import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const STEPPING = t(0.50), MUD = t(1.12), FRESH = t(1.72), SNOW = t(2.00);
const PUSH = SNOW + 3, HOLD = PUSH + 15;
const SURFACE = 640, HEIGHT = 640, FOOT = 810;
const materials = [
  {ground: '#6e4a2f', sky: '#dcc8ac', rim: '#96704b'},
  {ground: '#dcebf5', sky: '#f5fafc', rim: '#aac8da'},
  {ground: '#e8bf62', sky: '#fff0bb', rim: '#c69a43'},
];

export const MudSnow: React.FC = () => {
  const f = useCurrentFrame();
  const push = ramp(f, PUSH, HOLD);
  // Both dividers recoil before settling; the outer frame stays pinned.
  const recoil = f >= PUSH && f < HOLD ? Math.sin((f - PUSH) * 1.9) * 9 * (1 - push) : 0;
  const edges = [0, 640 - 160 * push + recoil, 1280 - 320 * push - recoil, 1920];
  const rise = ramp(f, FRESH, FRESH + 4, 0, -40);
  const sink = ramp(f, FRESH + 4, SNOW + 5, 0, 110);
  const pull = f < FRESH ? -Math.pow(Math.max(0, Math.sin(f * 0.72 + 0.6)), 5) * 11 : 0;
  const stepTug = f >= STEPPING && f < STEPPING + 7 ? -Math.sin((f - STEPPING) / 7 * Math.PI) * 12 : 0;
  const splash = ramp(f, SNOW, SNOW + 9);

  return <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    {materials.map((material, i) => {
      const left = edges[i], width = edges[i + 1] - left, cx = width / 2;
      const bump = i === 0 && f >= MUD && f < MUD + 10
        ? Math.sin((f - MUD) * 1.5) * 14 * (1 - (f - MUD) / 10) : 0;
      const foot = FOOT + rise + sink + pull + stepTug + bump;
      return <div key={material.ground} style={{position: 'absolute', left, top: 0, width, height: 1080, overflow: 'hidden', background: material.sky}}>
        <svg width={width} height={1080} style={{position: 'absolute', inset: 0}}>
          <path d={`M0 ${SURFACE} H${width} V1080 H0 Z`} fill={material.ground}/>
          <ellipse cx={cx} cy={SURFACE + 10} rx={123} ry={23} fill={INK} opacity={0.25}/>
        </svg>
        <Person n="you_thirsty" x={cx} foot={foot} h={HEIGHT}
          r={f < FRESH ? Math.sin(f * 0.72) * 0.65 : 0}/>
        {/* Foreground occludes the shins; the shallow notch and raised lips seat the legs. */}
        <svg width={width} height={1080} style={{position: 'absolute', inset: 0}}>
          <path d={`M0 640 H${cx - 106} Q${cx - 72} 624 ${cx - 51} 646 Q${cx} 673 ${cx + 52} 646 Q${cx + 77} 625 ${cx + 108} 640 H${width} V1080 H0 Z`}
            fill={material.ground} stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
          <path d={`M${cx - 111} 650 Q${cx - 72} 681 ${cx - 36} 670 M${cx + 38} 670 Q${cx + 80} 680 ${cx + 113} 651`}
            fill="none" stroke={material.rim} strokeWidth={12} strokeLinecap="round"/>
          {f >= SNOW && f < SNOW + 12 && <g opacity={1 - ramp(f, SNOW + 7, SNOW + 12)} fill={material.ground} stroke={INK} strokeWidth={5}>
            <ellipse cx={cx} cy={664} rx={105 + splash * 75} ry={15 + splash * 14} fill="none"/>
            {Array.from({length: 8}, (_, n) => {
              const angle = n * Math.PI / 4;
              const dx = Math.cos(angle) * (100 + splash * 95);
              const dy = Math.sin(angle) * 22 - Math.sin(splash * Math.PI) * (32 + n % 3 * 14);
              return <ellipse key={n} cx={cx + dx} cy={646 + dy} rx={12 + n % 3 * 3} ry={8 + n % 2 * 5}
                transform={`rotate(${n * 29} ${cx + dx} ${646 + dy})`}/>;
            })}
          </g>}
          <rect x={5} y={5} width={width - 10} height={1070} fill="none" stroke={INK} strokeWidth={10}/>
        </svg>
      </div>;
    })}
  </AbsoluteFill>;
};
