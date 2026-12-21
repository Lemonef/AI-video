import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, Marker, PAPER, RED, Svg, ramp, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const CONQUERED = t(0.24), PERSIA = t(0.72), NOW = t(3.42);
const SULKING = t(4.20), IN = t(4.64), HIS = t(4.90), TENT = t(5.10);
const folds = [t(1.60), t(2.18), t(2.76)];
const ground = 990, center = 1270;

const PaperMap = ({f}: {f: number}) => {
  const wave = Math.sin(f * 0.21) * (1 - ramp(f, 40, folds[0]));
  const hit = ramp(f, PERSIA, PERSIA + 4, 1.24, 1);
  return <div style={{position: 'absolute', left: 695, top: 240, width: 1150, height: 750,
    transformOrigin: '50% 100%', transform: `skewX(${wave}deg) scaleY(${1 + wave * 0.015})`}}>
    <svg width="1150" height="750" style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeWidth="9" strokeLinejoin="round">
      <path fill="#daba86" d="M850 600 Q931 771 1030 748 Q1112 738 1146 635 Z"/>
      <path fill={PAPER} d="M4 23 L287 0 L575 32 L862 0 L1146 23 Q1127 306 1146 635 Q1074 594 1012 642 Q975 681 1030 748 Q937 744 900 640 L575 610 L287 640 L4 615 Q22 324 4 23Z"/>
      <path fill="#dfc999" stroke="none" d="M287 6 L575 37 V605 L287 634 Z M862 6 L1141 28 Q1122 306 1141 627 Q1074 589 1012 636 L900 634Z"/>
      <path fill="none" stroke="#ad8955" strokeWidth="5" strokeDasharray="18 12" d="M287 9 V630 M575 38 V603 M862 9 L899 632 M18 324 L287 300 L575 326 L880 300 L1132 324"/>
      <path fill="none" strokeWidth="6" strokeLinecap="round" d="M49 106 L47 62 L113 56 M1042 62 L1102 68 V116 M53 515 L49 574 L117 581"/>
    </svg>
    <div style={{position: 'absolute', top: 45, width: '100%', textAlign: 'center'}}><Marker size={230}>PERSIA</Marker></div>
    {f >= PERSIA && <div style={{position: 'absolute', left: 375, top: 375, width: 400, textAlign: 'center',
      border: `12px solid ${RED}`, borderRadius: 15, outline: `4px solid ${RED}`, outlineOffset: -23,
      padding: '12px 0', transform: `rotate(-9deg) scale(${hit})`}}>
      <Marker size={128} color={RED}>MINE</Marker>
    </div>}
  </div>;
};

// Project the moving half around its crease, showing the reverse after it passes vertical.
const FoldingMap = ({f}: {f: number}) => {
  const i = f >= folds[2] ? 2 : f >= folds[1] ? 1 : 0;
  const vertical = i === 1;
  const w = i === 0 ? 1150 : 575, h = i === 2 ? 320 : 640;
  const age = f - folds[i];
  const p = ramp(age, 0, 12, 0, 1, Easing.inOut(Easing.quad));
  const turn = Math.cos(Math.PI * p);
  const snap = Math.max(0, 1 - Math.abs(age - 12) / 3);
  const x = center - (vertical ? w / 2 : w * p / 4);
  const y = ground - (vertical ? h / 2 : h) - (i === 0 ? 110 * (1 - p) : 0);
  const pw = vertical ? w : w / 2, ph = vertical ? h / 2 : h;
  return <Svg>
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <rect width={pw} height={ph} rx={7} fill={PAPER}/>
      <path d={`M14 ${ph - 17} H${pw - 16} V15`} fill="none" stroke="#bd9964" strokeWidth={6}/>
      <g transform={vertical ? `scale(1 ${-turn})` : `scale(${-turn} 1)`}>
        <rect width={pw} height={ph} rx={7} fill={turn > 0 ? '#dfc999' : PAPER}/>
        <path d={`M0 ${ph / 2} h${pw} M${pw / 2} 0 v${ph}`} stroke="#bd9964" strokeDasharray="15 11" strokeWidth={4}/>
        <path d={`M${pw - 65} 0 v65 h65 Z`} fill="#dfc999" strokeWidth={6}/>
      </g>
      {snap > 0 && <path transform={`translate(${pw + 22} 0) scale(${snap})`} d="M0 -10 l18 -54 M18 5 l59 -36 M23 26 l48 7" fill="none" strokeLinecap="round"/>}
    </g>
  </Svg>;
};

export const PersiaTent: React.FC = () => {
  const f = useCurrentFrame();
  const slide = ramp(f, SULKING, TENT, 0, 1, Easing.inOut(Easing.quad));
  const lean = 0.62 * slide;
  const tentH = ramp(f, NOW, NOW + 4, 480, 610) - ramp(f, NOW + 4, NOW + 10, 0, 50);
  const cloud = ramp(f, SULKING, IN, 0.15, 1) + 0.08 * Math.sin((f - HIS) * 0.32);
  return <AbsoluteFill style={{background: '#6a3d8f'}}>
    <Svg><path d="M65 990 Q950 988 1855 990" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none"/></Svg>
    {f < SULKING
      ? <Person n="alex_proud" x={520} foot={ground} h={760} s={1 + 0.025 * Math.sin(Math.PI * ramp(f, CONQUERED, PERSIA))}/>
      : <AbsoluteFill style={{transformOrigin: '0 990px', transform: `skewX(${Math.atan(lean)}rad)`}}>
          <Person n="alex_sulk" flip x={520 + 645 * slide} foot={ground} h={520}/>
        </AbsoluteFill>}
    {f < folds[0] ? <PaperMap f={f}/> : f < NOW ? <FoldingMap f={f}/> :
      <Sticker n="tent_shut" x={center} foot={ground} h={tentH}/>}
    {f >= SULKING && <Svg>
      <g transform={`translate(1270 264) rotate(${(f - SULKING) * 4}) scale(${cloud})`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round">
        {Array.from({length: 7}, (_, i) => <ellipse key={i} rx={111 - i * 6} ry={32 + i * 3} transform={`rotate(${i * 43}) translate(${i * 4 - 12} 0)`}/>)}
        <path d="M-122 43 Q-75 -68 61 24 T117 -63"/>
      </g>
    </Svg>}
  </AbsoluteFill>;
};
