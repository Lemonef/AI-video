import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, INK, Marker, Svg, t} from '../../compositions/BuildCardProof';
import {Person, Sticker} from './people';

const floor = 960;
const word = {
  going: t(0.40), on: t(0.62), anyway: t(0.84),
  wont: t(1.72), force: t(1.92), anyone: t(2.26), come: t(2.72),
  rest: t(3.52), can: t(3.76), go: t(3.92), home: t(4.10),
  and: t(4.42), they: t(5.66), left: t(5.84),
};

// Board interiors in the 320 x 374 source. Paint over the central bolts
// with a strip of wood colour so they don't punctuate the lettering.
const Sign = () => {
  const x = 960, h = 620, w = 440;
  const dx = w / 320, dy = h / 374;
  return <>
    <Sticker n="signpost" x={x} foot={floor} h={h} w={w}/>
    {[
      {label: 'HOME', cx: 165, cy: 86, width: 166, size: 42},
      {label: 'MORE WAR', cx: 143, cy: 201, width: 184, size: 34},
    ].map(b => <At key={b.label} x={x + (b.cx - 160) * dx} y={floor - h + b.cy * dy} r={-1}>
      <div style={{background: '#d39150', width: b.width * dx, height: 51 * dy, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{transform: 'scaleX(0.83)'}}><Marker size={b.size * dy}>{b.label}</Marker></div>
      </div>
    </At>)}
  </>;
};

const departures = [word.rest, word.rest + 4, word.can, word.can + 3, word.go,
  word.home, word.home + 3, word.and, word.and + 2];
const men = departures.map((start, i) => ({
  i, start, x: 124 + 67 * i, back: i % 2 === 0,
  foot: i % 2 === 0 ? 730 : floor, h: i % 2 === 0 ? 380 : 440,
}));

const Soldier = ({f, man}: {f: number; man: typeof men[number]}) => {
  const {i, start, x, foot, h} = man;
  const age = Math.max(0, f - start);
  // Each successive pair has a quicker stride. Earlier walkers keep
  // accelerating so the following head never catches up.
  const px = x - age * (12 + i) - 0.21 * age * age;
  if (px < -110) return null;
  const walking = f >= start;
  const glance = i === 3 && f >= word.wont && f < word.come;
  const shrug = (i === 2 && f >= word.force) || (i === 7 && f >= word.anyone);
  const pose = walking ? 'you_walk' : glance ? 'you_side_eye' : shrug ? 'you_shrug' : 'you_stand';
  const step = Math.abs(Math.sin(Math.PI * age / (9 - i * 0.4)));
  return <div style={{position: 'absolute', left: px, top: 0}}>
    <Person n={pose} x={0} foot={foot - 10 * step} h={h} flip={walking}
      r={walking ? -2 * step : glance || shrug ? 0 : 2}/>
  </div>;
};

const Shield = ({f, owner, tilt}: {f: number; owner: typeof men[number]; tilt: number}) => {
  const age = f - owner.start;
  if (age < 0) return null;
  const fall = Math.min(1, age / 9);
  const bounce = Math.max(0, 1 - Math.abs(age - 11) / 2);
  const x = owner.x + 34 + 32 * fall;
  const y = floor - 46 - 118 * (1 - fall * fall) - 12 * bounce;
  return <g transform={`translate(${x} ${y}) rotate(${tilt * fall}) scale(1 ${1 - 0.46 * fall})`}
    stroke={INK} strokeWidth={8}>
    <circle r={73} fill="#e6ad52"/>
    <circle r={56} fill="#a84932"/>
    <circle r={23} fill="#e6ad52"/>
  </g>;
};

export const Fork: React.FC = () => {
  const f = useCurrentFrame();
  const marching = f >= word.going && f < word.they;
  const progress = Math.max(0, Math.min(1, (f - word.going) / (word.anyway - word.going)));
  const stride = f < word.on ? (f - word.going) / (word.on - word.going)
    : (f - word.on) / (word.anyway - word.on);
  const beat = marching ? Math.abs(Math.sin(Math.PI * stride)) : 0;
  const alone = Math.max(0, Math.min(1, (f - word.they) / (word.left - word.they)));
  return <AbsoluteFill style={{background: '#f6e2ae', overflow: 'hidden'}}>
    <Svg>
      <path d={`M0 ${floor} Q960 958 1920 ${floor}`} stroke={INK} strokeWidth={5} fill="none"/>
      {men.filter(m => m.back).map(m => {
        const width = 58 * Math.min(1, Math.max(0, (m.start + 4 - f) / 4));
        return <path key={m.i} d={`M${m.x - width} ${m.foot} h${2 * width}`} stroke={INK} strokeWidth={4}/>;
      })}
    </Svg>
    <Sign/>
    {[true, false].map(back => men.filter(m => m.back === back).map(m =>
      <Soldier key={m.i} f={f} man={m}/>))}
    <Svg>
      <Shield f={f} owner={men[3]} tilt={-9}/>
      <Shield f={f} owner={men[7]} tilt={12}/>
    </Svg>
    <Person n={marching ? 'alex_walk' : f >= word.they ? 'alex_sulk' : 'alex_point'}
      x={1340 + 310 * progress - 10 * alone} foot={floor - 23 * beat}
      h={600 - 180 * alone} r={marching ? 3 * Math.sin(Math.PI * stride) : 0}/>
  </AbsoluteFill>;
};

