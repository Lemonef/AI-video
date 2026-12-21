import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INK, Svg, ramp, shake, slam, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const THEN = t(.08), HE = t(.24), MAKES = t(.40), SACRIFICE = t(.74);
const FOR = t(1.14), CROSSING = t(1.54), SIGNS = t(2.54);
const COME = t(2.94), OUT = t(3.18), BAD = t(3.34);
const smoke = '#504b50';

// Matching quadratic segments keep the same curls as the head spreads out.
const plume = [
  0,0, -66,-12,-52,-68, -111,-102,-70,-152, -131,-208,-79,-249,
  -135,-286,-94,-337, -99,-411,0,-406, 88,-425,91,-346,
  150,-300,90,-251, 123,-184,65,-162, 94,-106,49,-81, 69,-25,0,0,
];
const arrow = [
  0,0, -74,-4,-63,-80, -94,-118,-68,-166, -88,-211,-69,-254,
  -132,-242,-187,-254, -111,-365,0,-466, 97,-366,187,-254,
  131,-245,69,-254, 87,-208,68,-163, 87,-121,60,-78, 73,-10,0,0,
];

const RisingSmoke = ({f}: {f: number}) => {
  const rise = ramp(f, SACRIFICE, FOR, .24, 1);
  const form = ramp(f, FOR, CROSSING, 0, 1, Easing.inOut(Easing.quad));
  const bend = ramp(f, SIGNS, COME, 0, 1, Easing.inOut(Easing.quad));
  const split = ramp(f, COME, OUT) + .3 * ramp(f, OUT, BAD);
  const lean = form * (.52 + .045 * Math.sin(f * .35));
  const points = plume.map((v, i) => v + (arrow[i] - v) * form);
  const coords: number[] = [];
  for (let i = 0; i < points.length; i += 2) {
    const x = points[i], y = points[i + 1], u = -y / 466;
    const curl = bend * Math.sin(u * Math.PI * 1.6);
    coords.push(x - lean * y + 141 * curl + 10 * u * Math.sin(f * .31 + 6 * u),
      y + bend * (105 * u * u - .47 * x * u));
  }
  const d = 'M0 0 Q' + coords.slice(2).join(' ') + ' Z';
  return <g transform={`translate(960 578) scale(${Math.sqrt(rise)} ${rise})`} fill={smoke} stroke={INK} strokeWidth={9} strokeLinejoin="round">
    {split === 0 ? <path d={d}/> : <>
      {[-1, 1].map(side => <g key={side} transform={`translate(${-side * split * 48} ${side * split * 38}) rotate(${-side * split * 14} 275 -210)`}>
        <clipPath id={`omen-${side}`}><path d={`M-500 -209 H242 L274 -185 L299 -222 L335 -197 H700 V${side * 700} H-500Z`}/></clipPath>
        <path d={d} clipPath={`url(#omen-${side})`}/>
      </g>)}
      {[0,1,2].map(i => <circle key={i} cx={266 + i * 32 + (i - 1) * split * 41} cy={-211 + 19 * Math.sin(i * 4 + split)} r={13 + i * 3} strokeWidth={6}/>)}
    </>}
  </g>;
};

const Verdict = ({f}: {f: number}) => {
  const scale = slam(f, BAD, 1.095) * (1 + .018 * Math.sin(Math.max(0, f - BAD - 5) * .19));
  return <g style={{transform: shake(f, BAD, 12)}}>
    <g transform={`translate(960 330) scale(${scale})`}>
      {/* Paint the rims first so the two banks of smoke share one silhouette. */}
      {[INK, smoke].map(color => <g key={color} fill={color}>
        {[-1, 1].map(side => <g key={side} transform={`rotate(${45 * side})`}>
          {Array.from({length: 11}, (_, i) => <circle key={i} cx={(i - 5) * 58} cy={5 * Math.sin(i * 4 + side)}
            r={68 + 4 * Math.sin(i * 2 + side + (f - BAD) * .19) + (color === INK ? 9 : 0)}/>)}
        </g>)}
      </g>)}
    </g>
  </g>;
};

export const Omen: React.FC = () => {
  const f = useCurrentFrame();
  const point = ramp(f, THEN, HE, 0, -4) + ramp(f, HE, MAKES, 0, 11) - ramp(f, MAKES, SACRIFICE, 0, 7);
  const flare = ramp(f, MAKES, SACRIFICE) - ramp(f, SACRIFICE, FOR);
  return <AbsoluteFill style={{background: '#e7a07a'}}>
    <Svg>
      <rect y={880} width={1920} height={200} fill="#f3cf91"/>
      <rect y={760} width={1920} height={120} fill="#72adca"/>
      <g stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none">
        <path d="M0 760H1920 M0 880H1920"/>
        {[100, 1270, 1620].map((x,i) => <path key={x} transform={`translate(${x + 12 * Math.sin(f * .1 + i)} ${800 + i % 2 * 40})`} d="M0 0 q34 24 68 0 q34 24 68 0"/>)}
      </g>
      {f >= SACRIFICE && f < BAD && <RisingSmoke f={f}/>}
    </Svg>
    {/* Row 134 of the 316px sticker meets the stone lip. */}
    <AbsoluteFill style={{clipPath: 'inset(745px 0 0)'}}>
      <Sticker n="altar" x={960} foot={1010} h={460}/>
    </AbsoluteFill>
    <AbsoluteFill style={{clipPath: 'inset(0 0 335px)', transformOrigin: '960px 745px',
      transform: `skewX(${4 * Math.sin(f * .62)}deg) scaleY(${1 + .05 * Math.sin(f * .88) + .24 * flare})`}}>
      <Sticker n="altar" x={960} foot={1010} h={460}/>
    </AbsoluteFill>
    <Person n={f < BAD ? 'alex_point' : 'alex_sulk'} x={430} foot={1010} h={520} r={point}/>
    {f >= BAD && <Svg><Verdict f={f}/></Svg>}
  </AbsoluteFill>;
};
