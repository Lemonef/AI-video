// ep04 minute 5: b43-b49. Last chance to leave, pillow helmets, the admiral, and you stay in (door 3).
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, slam, soft, Svg, t} from '../compositions/BuildCardProof';
import {Pebble} from '../compositions/HotStoneProof';
import {BayMap, Card, coloured, Door, DOOR_FOOT, doorX, MISENUM, Person, Pin, Print, RED, Scene, STABIAE, Tag} from './kit';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

const inOut = Easing.inOut(Easing.cubic);
const hash = (n: number) => { const s = Math.sin(n * 91.7 + 2.1) * 43758.5; return s - Math.floor(s); };
const GREEN = '#63a84f';
const Ground: React.FC<{y: number}> = ({y}) => <Svg><path d={`M-900 ${y} H2900`} stroke={INK} strokeWidth={9}/></Svg>;
/** Stones falling behind the action, down to `foot`. */
export const Falling: React.FC<{f: number; n: number; foot: number; r?: number}> = ({f, n, foot, r = 14}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const life = 17 + hash(i) * 12, k = f / life + hash(i + 7), turn = Math.floor(k);
    return <Pebble key={i} x={hash(i * 3 + turn * 11) * 1920} y={-40 + (k - turn) * (foot + 40)} r={r * (0.7 + hash(i + 20) * 0.6)} turn={f * 9 + i * 40}/>;
  })}</g>
);

// b43: "Here's the thing nobody can tell you yet: / this is your last good chance to leave."
const EXIT = {x: 1370, w: 400, top: 330, foot: 960};
const B43: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), chance = t(3.22), leave = t(4.86);
  const flicker = f >= leave ? 0 : f > chance && hash(Math.floor(f / 2)) < 0.15 + 0.5 * ramp(f, chance, leave, 0, 1, Easing.linear) ? 0 : 1;
  const shut = ramp(f, leave, leave + 4, 0.14, 1, Easing.in(Easing.quad)), L = EXIT.x - EXIT.w / 2;
  return (
    <Card look={look} colour="#f6cf5a" keep>
      <AbsoluteFill style={{transformOrigin: '62% 60%', transform: `${shake(f, leave + 4, 12)} scale(${ramp(f, 0, leave, 1, 1.1, Easing.linear)})`}}>
        <Ground y={EXIT.foot}/>
        <Svg>
          <rect x={L - 34} y={EXIT.top - 34} width={EXIT.w + 68} height={EXIT.foot - EXIT.top + 34} fill="#d9cfb8" stroke={INK} strokeWidth={10}/>
          <rect x={L} y={EXIT.top} width={EXIT.w} height={EXIT.foot - EXIT.top} fill="#bfe0ea" stroke={INK} strokeWidth={10}/>
          <path d={`M${L + 5} 700 Q${EXIT.x} 650 ${L + EXIT.w - 5} 700 V${EXIT.foot - 5} H${L + 5} Z`} fill="#9cba5e" stroke={INK} strokeWidth={8}/>
          <path d={`M${EXIT.x + 10} 682 C${EXIT.x + 60} 760 ${EXIT.x - 130} 820 ${EXIT.x - 110} ${EXIT.foot - 5} H${EXIT.x + 130} C${EXIT.x + 70} 820 ${EXIT.x + 110} 760 ${EXIT.x + 34} 682 Z`} fill="#ecdcae" stroke={INK} strokeWidth={8}/>
          <g transform={`translate(${L} 0) scale(${shut} 1)`}><rect x={0} y={EXIT.top} width={EXIT.w} height={EXIT.foot - EXIT.top} fill="#a5532f" stroke={INK} strokeWidth={10}/><rect x={60} y={EXIT.top + 60} width={EXIT.w - 120} height={200} fill="none" stroke={INK} strokeWidth={8}/><rect x={60} y={EXIT.top + 320} width={EXIT.w - 120} height={240} fill="none" stroke={INK} strokeWidth={8}/></g>
          {flicker > 0 && <ellipse cx={EXIT.x} cy={190} rx={330} ry={170} fill="#8fe07a" opacity={0.4}/>}
          <rect x={EXIT.x - 190} y={100} width={380} height={176} rx={20} fill={flicker ? '#3fa34a' : '#4d5450'} stroke={INK} strokeWidth={12}/>
        </Svg>
        <At x={EXIT.x} y={190}><Marker size={140} color={flicker ? '#fff' : '#8a908c'}>EXIT</Marker></At>
        <Person n={f < leave ? 'you_loaf' : 'you_think'} x={360} foot={EXIT.foot + 4} h={690} s={pop(f, 1)}/>
        {f >= chance && <At x={780} y={f < leave ? 330 : 330} s={slam(f, chance)} r={-5}><div style={{textAlign: 'center'}}><Marker size={190} color={RED} line={26}>LAST</Marker><Marker size={190} color={RED} line={26}>CHANCE</Marker></div></At>}
      </AbsoluteFill>
      {f >= leave && <AbsoluteFill style={{background: INK, opacity: 0.35 * ramp(f, leave, leave + 3)}}/>}
    </Card>
  );
};

// b44: "And many people do leave. / Walking out through the stones, / holding cloths over their mouths, / carrying whatever fits in their arms."
const B44: React.FC<P> = () => {
  const f = useCurrentFrame(), walking = t(1.78), cloths = t(3.1), carrying = t(4.84);
  return (
    <AbsoluteFill>
      <Scene n="s89-road-stones" f={f} keys={[[0, 0.5, 0.5, 1.02], [walking, 0.45, 0.52, 1.2], [cloths - 4, 0.36, 0.64, 1.75], [cloths + 14, 0.25, 0.76, 2.35], [carrying - 4, 0.26, 0.76, 2.4], [carrying + 14, 0.36, 0.72, 2.3], [t(7), 0.5, 0.56, 1.5]]}/>
      <Svg><g opacity={0.9}><Falling f={f} n={26} foot={1120} r={11}/></g></Svg>
    </AbsoluteFill>
  );
};

// b45: "And down the coast, in a town called Stabiae, / they tie pillows to their heads / and walk out under the falling stones."
const WALKER = {h: 560, foot: 975, pillow: 0.92}; // pillow = height of the pillow top, share of h
const Walker: React.FC<{f: number; x: number; h?: number; i?: number}> = ({f, x, h = WALKER.h, i = 0}) => (
  <Person n="pillow_walker" x={x} foot={WALKER.foot + 6 - Math.abs(Math.sin(f / 4.5 + i)) * 14} h={h} r={Math.sin(f / 4.5 + i) * 3}/>
);
/** A stone that drops on a pillow at (x, y) and bounces off; `dir` = side it leaves to. */
const Bounce: React.FC<{f: number; at: number; x: number; y: number; dir: number; r?: number}> = ({f, at, x, y, dir, r = 24}) => {
  const g = f - at, fall = 9;
  if (g < -fall || g > 26) return null;
  return g < 0 ? <Pebble x={x} y={interpolate(g, [-fall, 0], [-60, y])} r={r} turn={g * 20}/> : <Pebble x={x + dir * g * 13} y={y - 17 * g + 1.25 * g * g} r={r} turn={g * 24}/>;
};
const B45: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), town = t(1.5), tie = t(2.28), walk = t(3.7);
  if (f < tie) return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/p91_stabiae.jpg')} style={{position: 'absolute', width: 2060, left: ramp(f, 0, tie, -130, -20, Easing.linear), top: -170}}/>
      {f >= town && <At x={960} y={520} s={slam(f, town)} r={-4}><Marker size={330} color="#ffd84d" line={32}>STABIAE</Marker></At>}
      <At x={480} y={985} s={pop(f, 4)} r={-1.5}><Tag size={58}>a real villa there, today</Tag></At>
    </AbsoluteFill>
  );
  if (f < walk) return (
    <Card look={look} colour="#bfd9b2">
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 30%', transform: `translateY(${(1 - soft(f, tie)) * 700}px)`}}><Person n="pillow_walker" x={960} foot={1560} h={1480} r={Math.sin(f / 9) * 1.5}/></div>
      <Svg>{[0, 13, 25, 34].map((d, i) => <Bounce key={d} f={f} at={tie + 12 + d} x={870 + i * 70} y={120} dir={i % 2 ? 1 : -1} r={46}/>)}</Svg>
      {f >= t(2.62) && <At x={1590} y={520} s={slam(f, t(2.62))} r={5}><Marker size={190} color="#ffd84d" line={26}>PILLOW</Marker></At>}
    </Card>
  );
  const go = f - walk;
  return (
    <Card look={look} colour="#bfd9b2">
      <Svg><Falling f={f} n={30} foot={WALKER.foot}/></Svg>
      <Ground y={WALKER.foot}/>
      {[0, 1, 2, 3].map((i) => <Walker key={i} f={f} x={1420 - i * 420 + go * 5.2 - 160} i={i * 1.3}/>)}
      <Svg>{Array.from({length: 14}, (_, i) => {
        const at = walk + 4 + i * 5, who = (i * 3) % 4;
        return <Bounce key={i} f={f} at={at} x={1420 - who * 420 + (at - walk) * 5.2 - 170} y={WALKER.foot - WALKER.h * WALKER.pillow - 12} dir={i % 2 ? 1 : -1}/>;
      })}</Svg>
    </Card>
  );
};

// b46: "It sounds ridiculous. / It's genius. / A pillow is a helmet you already own."  TV shop.
const B46: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), genius = t(1.7), pillow = t(2.76), helmet = t(3.44), own = t(4.0);
  const spin = f * 0.5, on = f >= genius;
  const rays = Array.from({length: 16}, (_, i) => { const a = (i * 22.5 * Math.PI) / 180, b = ((i * 22.5 + 11) * Math.PI) / 180; return `M960 560 L${960 + 1500 * Math.cos(a)} ${560 + 1500 * Math.sin(a)} L${960 + 1500 * Math.cos(b)} ${560 + 1500 * Math.sin(b)} Z`; }).join(' ');
  return (
    <Card look={look} colour="#f2a9b8" keep>
      {on && <Svg><g transform={`rotate(${spin} 960 560)`}><path d={rays} fill={coloured(look, true) ? '#f8cbd4' : '#f3efe6'}/></g></Svg>}
      <At x={960} y={590} s={(on ? 1 : 0.8) * (f < genius ? pop(f, 0) : 1 + 0.18 * Math.exp(-(f - genius) / 5))} r={Math.sin(f / 10) * 6}><Pic n="pillow" h={560}/></At>
      {f >= t(0.6) && !on && <At x={960} y={170} s={pop(f, t(0.6))} r={-2}><Hand size={130}>ridiculous?</Hand></At>}
      {on && <At x={960} y={170} s={slam(f, genius)} r={-3}><Marker size={240} color="#ffd84d" line={28}>GENIUS.</Marker></At>}
      {f >= pillow && <At x={310} y={560} s={pop(f, pillow)} r={-8}><Marker size={140} color="#fff" line={20}>PILLOW</Marker></At>}
      {f >= helmet && <At x={1610} y={560} s={slam(f, helmet)} r={7}><Marker size={140} color="#fff" line={22}>= HELMET</Marker></At>}
      {f >= own && <At x={960} y={955} s={slam(f, own, 1.5)} r={-2}><div style={{background: RED, border: `10px solid ${INK}`, borderRadius: 24, padding: '6px 50px'}}><Marker size={110} color="#fff">YOU ALREADY OWN IT!</Marker></div></At>}
    </Card>
  );
};

// b47: "Meanwhile, Pliny's uncle, Pliny the Elder, is an admiral. / Everyone else is running away from the mountain. / He sails toward it, to rescue a friend. / His words: Fortune favours the brave."
const BOATS: [number, number, number][] = [[1130, 545, 0], [1235, 690, 5], [1010, 660, 9], [1290, 850, 12], [1080, 850, 16]]; // start x, y, frames late
const Waves: React.FC<{f: number; y: number; c: string; dy: number}> = ({f, y, c, dy}) => (
  <path d={`M-200 ${y} ${Array.from({length: 15}, () => 'q40 -44 80 0 t80 0').join(' ')} V1120 H-200 Z`} transform={`translate(${((f * dy) % 160)} ${Math.sin(f / 12 + dy) * 8})`} fill={c} stroke={INK} strokeWidth={9}/>
);
const B47: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), elder = t(1.82), admiral = t(3.0), away = t(3.74), sails = t(5.42), toward = t(6.36), friend = t(7.1), words = t(8.2);
  if (f < away) return (
    <Card look={look} colour="#c9b48f">
      <Print n="b47_pliny_elder" w={610} x={520} y={545} r={-3} s={slam(f, 0, 1.15)}/>
      {f >= t(1.1) && <At x={1370} y={250} s={pop(f, t(1.1))} r={-2}><Hand size={110}>Pliny's uncle</Hand></At>}
      {f >= elder && <At x={1370} y={460} s={slam(f, elder)} r={-3}><Marker size={140} color="#fff" line={22}>PLINY THE ELDER</Marker></At>}
      {f >= admiral && <At x={1370} y={740} s={slam(f, admiral)} r={-3}><Marker size={250} color="#ffd84d" line={28}>ADMIRAL</Marker></At>}
    </Card>
  );
  if (f < words) {
    const p = ramp(f, sails, t(8.1), 0, 1, Easing.inOut(Easing.quad));
    const ship = {x: MISENUM.x + 90 + (STABIAE.x - 130 - MISENUM.x - 90) * p, y: MISENUM.y + 110 + (STABIAE.y - 40 - MISENUM.y - 110) * p};
    return (
      <BayMap volcano="column">
        <Svg>{f >= toward && <path d={`M${MISENUM.x + 90} ${MISENUM.y + 130} L${ship.x} ${ship.y + 30}`} stroke={RED} strokeWidth={14} strokeDasharray="34 24"/>}</Svg>
        {BOATS.map(([x, y, late]) => <At key={x} x={x - Math.max(0, f - away - late) * 5.4} y={y + Math.sin(f / 7 + x) * 7} s={pop(f, away + late / 3)} sx={-1} r={Math.sin(f / 9 + y) * 4}><Pic n="small_boat" h={130}/></At>)}
        {f < sails && <At x={740} y={250} s={slam(f, t(4.58))} r={-3} o={f >= t(4.58) ? 1 : 0}><Marker size={130} color="#fff" line={22}>← EVERYONE ELSE</Marker></At>}
        {f >= friend && <Pin {...STABIAE} s={pop(f, friend)} label="FRIEND" dx={250} dy={-20}/>}
        {f >= sails - 8 && <At x={ship.x} y={ship.y + Math.sin(f / 8) * 8} s={pop(f, sails - 8)} r={Math.sin(f / 11) * 3}><Pic n="ship" h={280}/></At>}
        {f >= sails && <At x={790} y={250} s={slam(f, sails)} r={-3}><Marker size={220} color="#ffd84d" line={26}>HIM →</Marker></At>}
      </BayMap>
    );
  }
  const lines: [string, number, number, string][] = [['FORTUNE', 8.96, 190, '#fff'], ['FAVOURS', 9.42, 390, '#fff'], ['THE BRAVE', 10.02, 590, '#ffd84d']];
  return (
    <Card look={look} colour="#8fc1d6">
      <At x={1420} y={500 + Math.sin(f / 9) * 14} s={0.9 + 0.1 * soft(f, words)} r={Math.sin(f / 12) * 4}><Pic n="ship" h={760}/></At>
      <Svg><Waves f={f} y={830} c="#4f9aa8" dy={4}/><Waves f={f} y={930} c="#3c7f8e" dy={7}/></Svg>
      {lines.map(([w, at, y, c]) => f >= t(at) && <At key={w} x={590} y={y} s={slam(f, t(at))} r={-4}><Marker size={215} color={c} line={28}>{w}</Marker></At>)}
      {f < t(8.96) && <At x={590} y={390} s={pop(f, words + 4)} r={-4}><Hand size={120}>his words:</Hand></At>}
    </Card>
  );
};

// b48: "He reaches the beach at Stabiae. He never leaves it. / And no, probably not poison gas. Most likely his heart or his breathing gave out. / His friends survived."  Calm.
const B48: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), never = t(1.4), gas = t(3.5), not = t(4.1), heart = t(5.2), breath = t(5.9), friends = t(7.08);
  const z = ramp(f, 0, never + 30, 1.12, 1, Easing.inOut(Easing.quad));
  return (
    <Card look={look} colour="#c3c5c8" keep>
      <AbsoluteFill style={{transformOrigin: '50% 80%', transform: `scale(${z})`}}>
        <Svg><path d="M-140 560 H2060 V720 H-140 Z" fill="#8fb4c4" stroke={INK} strokeWidth={8}/><path d="M-40 660 C400 640 900 672 1960 640 V1120 H-40 Z" fill="#ead9ae"/><path d="M-40 660 C400 640 900 672 1960 640" fill="none" stroke={INK} strokeWidth={8}/></Svg>
        <Img src={staticFile('ink/cards/ep04-beach-cut.png')} style={{position: 'absolute', width: 1920, height: 1080}}/>
      </AbsoluteFill>
      {f >= gas && f < heart && <At x={800} y={430} s={pop(f, gas)} r={-2}><Marker size={190} color="#8fae4b" line={24}>POISON GAS</Marker></At>}
      {f < heart && <Svg><Draw d="M330 455 L1270 405" p={ramp(f, not, not + 7)} w={30} c={RED}/></Svg>}
      {f >= heart && <At x={660} y={400} s={pop(f, heart)} r={-2}><Hand size={130}>his heart</Hand></At>}
      {f >= breath && <At x={800} y={545} s={pop(f, breath)} r={-2}><Hand size={130}>or his breathing</Hand></At>}
      {f >= friends && <At x={1590} y={390} s={pop(f, friends)} r={2}><Tag size={64}>his friends lived</Tag></At>}
    </Card>
  );
};

// b49: "And you? You make the choice that sounds smartest. / Reason number three: / stay indoors / until it stops."
const B49: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), choice = t(1.5), three = t(4.36), indoors = t(5.5), stops = t(6.5);
  const near = ramp(f, t(3.5), three + 4, 0, 1, inOut), x = interpolate(f, [t(0.1), t(1.4), t(2.4), indoors], [-150, 560, 560, doorX(2) - 70], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const walking = f < t(1.4) || (f > t(2.4) && f < indoors);
  const open = ramp(f, three, three + 12, 0, 1, inOut) - ramp(f, stops, stops + 5, 0, 1, Easing.in(Easing.quad));
  const inside = f >= indoors;
  return (
    <Card look={look} colour="#f3e2b8">
      <AbsoluteFill style={{transformOrigin: `${doorX(2)}px ${DOOR_FOOT - 190}px`, transform: `${shake(f, stops + 5, 9)} scale(${1 + 0.42 * near}) translateX(${-260 * near}px)`}}>
        <Ground y={DOOR_FOOT}/>
        <Svg><Falling f={f} n={Math.round(22 * ramp(f, t(2.4), three))} foot={DOOR_FOOT}/></Svg>
        {[0, 1, 2].map((i) => <Door key={i} i={i} f={f} at={-100} open={i === 2 ? open : 1} glow={i === 2 && f >= choice && f < three}>
          {i === 0 && <div style={{position: 'absolute', left: -120, top: 80}}><Pic n="green_hill" h={420}/></div>}
          {i === 1 && <At x={140} y={300}><Pic n="rattling_cup" h={230}/></At>}
          {i === 2 && <div style={{position: 'absolute', inset: 0, background: '#f5b95c'}}><At x={215} y={130}><Pic n="oil_lamp" h={90}/></At><Svg><path d="M0 415 H290 V500 H0 Z" fill="#c98a4b" stroke={INK} strokeWidth={7}/></Svg>{inside && <Person n="you_stand" x={130} foot={470} h={370}/>}</div>}
        </Door>)}
        {!inside && <Person n={walking ? 'you_walk' : 'you_think'} x={x} foot={DOOR_FOOT + 62 - Math.abs(walking ? Math.sin(f / 3.5) * 12 : 0)} h={430}/>}
      </AbsoluteFill>
      {f >= t(2.88) && f < three && <At x={960} y={170} s={slam(f, t(2.88))} r={-3}><Marker size={190} color={GREEN} line={26}>SMARTEST</Marker></At>}
    </Card>
  );
};

const cards: CardRow[] = [
  ['b43', B43, 'b44'], ['b44', B44, 'b45'], ['b45', B45, 'b46'], ['b46', B46, 'b47'], ['b47', B47, 'b48'], ['b48', B48, 'b49'], ['b49', B49, 'b50'],
];
const hits: Hit[] = [
  ['b43', 'slam_thud', 0.45, 3.38], ['b43', 'tick', 0.35, 3.7, 4.0, 4.25, 4.5], ['b43', 'slam_thud', 0.65, 4.98],
  ['b45', 'pop', 0.35, 0.13], ['b45', 'slam_thud', 0.4, 1.66, 2.78], ['b45', 'swish', 0.35, 2.28], ['b45', 'pop', 0.35, 2.68, 3.11, 3.51], ['b45', 'tick', 0.35, 3.83, 4.0, 4.17, 4.33, 4.5, 4.67, 4.83, 5.0, 5.17, 5.33],
  ['b46', 'pop', 0.4, 0.05, 0.6, 2.76], ['b46', 'slam_thud', 0.45, 1.86, 3.6, 4.16],
  ['b47', 'slam_thud', 0.35, 0.1, 1.98, 3.16], ['b47', 'pop', 0.4, 1.1, 3.74, 3.85, 7.1], ['b47', 'slam_thud', 0.4, 4.74, 5.58], ['b47', 'whoosh', 0.3, 8.1], ['b47', 'slam_thud', 0.45, 9.12, 9.58, 10.18],
  ['b48', 'pop', 0.25, 3.5, 5.2, 5.9, 7.08], ['b48', 'swish', 0.3, 4.1],
  ['b49', 'slam_thud', 0.4, 3.04], ['b49', 'swish', 0.4, 4.36], ['b49', 'slam_thud', 0.6, 6.66],
];
export const MINUTE5: Part = {cards, hits};
