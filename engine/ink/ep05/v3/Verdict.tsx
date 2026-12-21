import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, Marker, PAPER, RED, Svg, YELLOW, ramp, t} from '../../compositions/BuildCardProof';
import {Person} from './people';

const VERDICT = t(1.04), THREE = t(1.64), ENDURANCE = t(2.74);
const CONTROL = t(3.98), SKILL = t(4.96), MANAGING = t(5.60), ARMY = t(6.24);
const SALUTE = ARMY + 13;

const Weight = ({x, y, heavy = false}: {x: number; y: number; heavy?: boolean}) => {
  const half = heavy ? 390 : 350;
  const radius = heavy ? 47 : 43;
  return <Svg>
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <rect x={3-half} y={-10} width={2*half-6} height={20} rx={5} fill={PAPER}/>
      {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
        <rect x={215} y={-16} width={34} height={32} rx={5} fill={RED}/>
        {[0, 1, ...(heavy ? [2] : [])].map(i => <g key={i}>
          <rect x={245+40*i} y={3-radius} width={40} height={2*radius-6} rx={8} fill="#383032"/>
          <path d={`M${256+40*i} ${15-radius} v19`} stroke="#89756a" strokeWidth={5} strokeLinecap="round"/>
        </g>)}
      </g>)}
    </g>
  </Svg>;
};

const Board = ({x, y, w, label, color, size, hookX, hookY}: {
  x: number; y: number; w: number; label: string; color: string; size: number; hookX: number; hookY: number;
}) => <>
  <Svg>
    <g fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round">
      {label === 'ENDURANCE'
        ? <path d={`M${hookX} ${hookY} V${y-18} H${x+w-25} V${y+12} M${x+25} ${y-18} v30`}/>
        : <path d={`M${x+25} ${y+12} L${hookX} ${hookY} L${x+w-25} ${y+12}`}/>}
      <circle cx={hookX} cy={hookY} r={8} fill={PAPER}/>
      <rect x={x} y={y} width={w} height={112} rx={10} fill={color}/>
    </g>
    {[x+18, x+w-18].map(cx => <circle key={cx} cx={cx} cy={y+18} r={5} fill={INK}/>)}
  </Svg>
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 112, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Marker size={size}>{label}</Marker>
  </div>
</>;

export const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const lifted = f >= ENDURANCE;
  const lift = ramp(f, ENDURANCE-16, ENDURANCE, 0, 1, Easing.inOut(Easing.cubic));
  const compression = ramp(f, CONTROL, CONTROL+3, 0, 64) - ramp(f, CONTROL+3, CONTROL+12, 0, 18)
    + ramp(f, ARMY, ARMY+3, 0, 16) - ramp(f, ARMY+3, ARMY+11, 0, 16);
  const sway = 23*Math.sin((f-ARMY)*0.21)*ramp(f, ARMY, ARMY+4);
  const x = 960+sway, h = 560-compression;
  const bar = 360+compression, upper = bar-90;
  const drop = ramp(f, CONTROL-12, CONTROL, 0, 1, Easing.in(Easing.quad));
  const flight = ramp(f, SKILL, MANAGING, 0, 1, Easing.inOut(Easing.quad));
  const land = ramp(f, MANAGING, ARMY, 0, 1, Easing.in(Easing.quad));
  const scale = 0.26+0.74*flight;
  const stageX = x+755*(1-flight)+27*(flight-land);
  const deck = 40+200*scale+land*(upper-47-24-240);
  const flick = ramp(f, VERDICT-4, VERDICT) - ramp(f, VERDICT, VERDICT+9);
  const raise = ramp(f, SALUTE, SALUTE+7);
  const ready = ramp(f, THREE, THREE+5)-ramp(f, THREE+5, THREE+12);

  return <AbsoluteFill style={{background: '#f0a04b', overflow: 'hidden'}}>
    <Svg>
      <path d="M0 900H1920V1080H0Z" fill="#c67039"/>
      <path d="M0 900H1920" stroke={INK} strokeWidth={6}/>
      <ellipse cx={250} cy={942} rx={143} ry={14} fill="#a85331"/>
      <ellipse cx={960} cy={942} rx={152} ry={14} fill="#a85331"/>
    </Svg>
    <Person n="arrian_point" x={250} foot={940} h={520}/>
    <Svg>
      <g transform={`translate(383 511) rotate(${27+39*flick-17*ready-24*raise}) scale(0.9)`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
        <path d="M0 10V-112"/>
        <path d="M0-108 Q36-121 89-104 L70-81 90-53 Q38-69 0-55Z" fill={RED}/>
        <path d="M16-94L38-96" stroke={PAPER}/>
      </g>
    </Svg>

    <Weight x={1535-575*lift+sway} y={897-537*lift+compression-26*ready} />
    {f >= CONTROL-12 && <Weight x={x} y={60+(upper-60)*drop} heavy/>}
    {/* The yoke carries the shaft down around the hair to the shoulders. */}
    {lifted && <Svg>
      <g transform={`translate(${x} ${bar}) scale(1 ${h/560})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
        {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
          <path d="M140 0H162V225L72 259V233L140 208Z" fill={YELLOW}/>
          <rect x={131} y={-17} width={40} height={34} rx={6} fill={RED}/>
        </g>)}
        <path d="M-151 215V316L-56 365" strokeWidth={20} fill="none"/>
        <path d="M-151 215V316L-56 365" stroke={PAPER} strokeWidth={7} fill="none"/>
      </g>
    </Svg>}
    <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 940px', transform: `skewX(${-Math.atan(sway/h)}rad)`}}>
      <Person n={lifted ? 'alex_proud' : 'alex_stand'} x={960} foot={940} h={h} r={-4*ready}/>
    </div>

    {lifted && <Board x={x+394} y={bar+96} w={520} label="ENDURANCE" color={PAPER} size={96} hookX={x+338} hookY={bar}/>}
    {f >= CONTROL && <Board x={x+394} y={upper+50} w={520} label="SELF-CONTROL" color={YELLOW} size={80} hookX={x+378} hookY={upper}/>}
    {f >= SKILL && <div style={{position: 'absolute', left: stageX, top: deck, transformOrigin: '0 0', transform: `scale(${scale})`}}>
      <Svg>
        <rect x={-559} y={3} width={1118} height={18} rx={4} stroke={INK} strokeWidth={6} fill="#ab582b"/>
        <path d="M-544 9H544" stroke="#ffce79" strokeWidth={5}/>
      </Svg>
      {Array.from({length: 9}, (_, i) => <Person key={i} n="you_stand" x={(i-4)*122} foot={0} h={200}/>)}
    </div>}
    {f >= ARMY && <Board x={x-720} y={deck+32} w={315} label="AN ARMY" color={PAPER} size={72} hookX={x-511} hookY={deck+14}/>}
  </AbsoluteFill>;
};

