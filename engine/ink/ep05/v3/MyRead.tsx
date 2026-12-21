import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {INK, Marker, PAPER, RED, YELLOW, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const MY = t(0.44), READ = t(0.64), NOT = t(1.08), ARRIAN = t(1.24);
const scroll = {x: 500, y: 560, w: 780, h: 700};
const note = {x: 1400, y: 540, w: 700, h: 640, tilt: 4};
const SLIDE = 50, JUMP = 90, FOOT = 830, HEIGHT = 380;
const SQUASH = 0.1, SPREAD = 0.05, REBOUND = 0.03, RECOVERY = 6;
const BREATH = 4, PERIOD = t(1.2);
const DIVIDER_X = (scroll.x - SLIDE + scroll.w / 2 + note.x - note.w / 2) / 2;
const OVERHANG = 40, DIVIDER_H = scroll.h + 2 * OVERHANG, WEIGHT = 24;
const GROUND = note.h / 2 + (FOOT - note.y) / Math.cos(note.tilt * Math.PI / 180);
const RAY_GAP = 16, RAY_LENGTH = 60, RAY_ANGLES = [-30, 0, 30];

export const MyRead: React.FC = () => {
  const f = useCurrentFrame();
  const flight = Math.max(0, Math.min(1, (f - MY) / (READ - MY)));
  const lift = 4 * JUMP * flight * (1 - flight);
  const age = f - READ;
  const impact = age < 0 ? 0 : ramp(age, 0, RECOVERY / 2, 1, 0);
  const bounce = age < 0 ? 0 : Math.sin(Math.PI * Math.min(1, age / RECOVERY));
  const sy = 1 - SQUASH * impact + REBOUND * bounce;
  const sx = 1 + SPREAD * impact;
  const split = ramp(f, NOT, ARRIAN);
  const breath = BREATH * Math.sin(2 * Math.PI * Math.max(0, f - ARRIAN) / PERIOD);

  return <AbsoluteFill style={{background: '#d9d2c3'}}>
    <div style={{position: 'absolute', left: scroll.x - scroll.w / 2 - SLIDE * split,
      top: scroll.y - scroll.h / 2, width: scroll.w, height: scroll.h}}>
      <svg width={scroll.w} height={scroll.h} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" fill={PAPER}>
        <path d="M54 6 H724 C789 6 791 103 724 103 H54 Z" fill="#dab980"/>
        <path d="M54 6 H724 Q672 7 672 61 V636 H107 Q107 695 54 694 V103 C-10 103 -10 6 54 6 Z"/>
        <path d="M54 103 C100 103 103 44 65 43 Q43 43 49 67" fill="#dab980"/>
        <path d="M54 694 Q108 694 108 636 Q108 586 158 586 H724 C792 586 792 694 724 694 Z"/>
        <path d="M724 586 C658 586 658 694 724 694 C770 694 764 628 726 633 Q706 636 716 656" fill="#dab980"/>
        <g fill="none" strokeWidth={15}>
          <path d="M144 251 q71 -24 54 2 l99 -9 q-28 23 76 2 t75 5 l141 -5"/>
          <path d="M141 332 l108 -11 q-43 27 69 4 t76 6 q88 -17 104 -5 l87 -6"/>
          <path d="M145 408 q102 -23 78 2 l117 -12 q-33 25 77 4 t66 5 l103 -4"/>
          <path d="M143 487 l92 -10 q-22 23 63 4 t62 6 l97 -9"/>
        </g>
      </svg>
      <div style={{position: 'absolute', top: 76, width: '100%', textAlign: 'center'}}><Marker size={110}>ARRIAN</Marker></div>
    </div>

    <div style={{position: 'absolute', left: note.x - note.w / 2, top: note.y - note.h / 2 - lift,
      width: note.w, height: note.h, transformOrigin: `50% ${FOOT - note.y + note.h / 2}px`, transform: `scale(${sx},${sy})`}}>
      <AbsoluteFill style={{transform: `rotate(${note.tilt}deg)`}}>
        <svg width={note.w} height={note.h} stroke={INK} strokeWidth={10} strokeLinejoin="round">
          <path fill={YELLOW} d="M6 6 H694 V518 L577 634 H6 Z"/>
          <path fill="#fff1a3" d="M577 634 L584 524 L694 518 Z"/>
          <path d={`M220 ${GROUND} h260`} strokeWidth={6} strokeLinecap="round"/>
        </svg>
        <div style={{position: 'absolute', top: 42, width: '100%', textAlign: 'center'}}><Marker size={120} color={RED}>MY READ</Marker></div>
        <Person n="you_shrug" x={note.w / 2} foot={GROUND} h={HEIGHT + breath}/>
        {age >= 0 && age < RECOVERY && <svg width={note.w} height={note.h} style={{position: 'absolute', overflow: 'visible'}}>
          <g transform={`translate(${note.w / 2} ${note.h + RAY_GAP})`} opacity={1 - age / RECOVERY}>
            {RAY_ANGLES.map(angle => <line key={angle} transform={`rotate(${angle})`} y2={RAY_LENGTH} stroke={INK} strokeWidth={12} strokeLinecap="round"/>)}
          </g>
        </svg>}
      </AbsoluteFill>
    </div>
    <div style={{position: 'absolute', background: RED, left: DIVIDER_X - WEIGHT / 2,
      top: scroll.y - DIVIDER_H / 2, width: WEIGHT, height: DIVIDER_H * split}}/>
  </AbsoluteFill>;
};
