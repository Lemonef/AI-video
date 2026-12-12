// ep04 minute 6: b50-b58. The stones do not stop, the roofs give way. Calm: no jokes, no joke sounds from here to b71.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, Svg, t} from '../compositions/BuildCardProof';
import {Pebble, Pile, PILE_GROUND} from '../compositions/HotStoneProof';
import {Card, Person, RED, Scene, since} from './kit';
import {Falling} from './minute5';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

const inOut = Easing.inOut(Easing.cubic);
const hash = (n: number) => { const s = Math.sin(n * 53.9 + 4.4) * 43758.5; return s - Math.floor(s); };
const GREY = '#a9a7a8', NIGHT = '#17151a';

// b50: "It doesn't stop."
const B50: React.FC<P> = () => {
  const f = useCurrentFrame();
  const words: [string, number, number][] = [['IT', 0.1, 240], ["DOESN'T", 0.28, 782], ['STOP.', 0.72, 1502]];
  return (
    <AbsoluteFill style={{background: NIGHT, overflow: 'hidden'}}>
      <Svg><Falling f={f + 60} n={46} foot={1140} r={17}/></Svg>
      {words.map(([w, at, x]) => f >= t(at) && <At key={w} x={x} y={540}><Marker size={240} color="#fff" line={30}>{w}</Marker></At>)}
    </AbsoluteFill>
  );
};

// b51 + b52, one picture: "The stones turn grey and keep falling. For about 18 hours. / Outside, the pile reaches almost 3 m. Taller than your front door. / Picture a basketball hoop. The stone outside is almost that high."
// Door, pile, ruler and hoop share one scale.
const PX_PER_M = 215, DOOR_M = 2.1, PILE_M = 2.8, RIM_M = 3.05;
const mY = (m: number) => PILE_GROUND - m * PX_PER_M;
const HOOP_H = 422, HOOP_RIM = 136; // the sticker: its height, and how far the rim is from the top
const B51: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), hours = t(2.7), outside = t(4.6), three = t(6.7), taller = t(7.86);
  const picture = since('b51', 'b52', 0.4), that = since('b51', 'b52', 2.94);
  if (f < outside) return (
    <AbsoluteFill>
      <Scene n="s103-window-stones" f={f} keys={[[0, 0.52, 0.42, 1.9], [outside, 0.5, 0.5, 1.12]]}/>
      {f >= hours && <At x={960} y={210} s={pop(f, hours)}><Marker size={250} color="#fff" line={30}>ABOUT 18 HOURS</Marker></At>}
    </AbsoluteFill>
  );
  const height = ramp(f, outside, t(7.3), 20, PILE_M * PX_PER_M, Easing.inOut(Easing.quad));
  const stickerH = (RIM_M * PX_PER_M * HOOP_H) / (HOOP_H - HOOP_RIM);
  const doorTop = mY(DOOR_M), buried = ramp(f, t(6.7), t(7.4));
  return (
    <Card look={look} colour="#cdd3d6">
      {f < picture && <Svg><Falling f={f} n={40} foot={PILE_GROUND}/></Svg>}
      <Svg>
        <path d={`M-40 ${PILE_GROUND} H1960`} stroke={INK} strokeWidth={9}/>
        <rect x={790} y={doorTop - 40} width={360} height={DOOR_M * PX_PER_M + 40} fill="#d9cfb8" stroke={INK} strokeWidth={10}/>
        <rect x={830} y={doorTop} width={280} height={DOOR_M * PX_PER_M} fill="#a5532f" stroke={INK} strokeWidth={10}/>
        <circle cx={1070} cy={PILE_GROUND - 210} r={16} fill="#ffd84d" stroke={INK} strokeWidth={6}/>
        <Pile height={height} stone={GREY}/>
        {buried > 0 && <path d={`M830 ${PILE_GROUND} V${doorTop} H1110 V${PILE_GROUND}`} fill="none" stroke="#fff" strokeWidth={12} strokeDasharray="30 22" opacity={buried}/>}
        {/* ruler in metres */}
        <path d={`M230 ${PILE_GROUND + 60} V${mY(3.2)}`} stroke={RED} strokeWidth={12} strokeLinecap="round"/>
        {[1, 2, 3].map((m) => <path key={m} d={`M190 ${mY(m)} H270`} stroke={RED} strokeWidth={12} strokeLinecap="round"/>)}
      </Svg>
      {[1, 2, 3].map((m) => <At key={m} x={110} y={mY(m)}><Marker size={90} color="#fff" line={18}>{m} m</Marker></At>)}
      {buried > 0.5 && <At x={970} y={doorTop + 210} s={pop(f, taller)}><Marker size={84} color="#fff" line={16}>YOUR DOOR</Marker></At>}
      {f >= three && f < picture && <At x={970} y={150} s={pop(f, three)}><Marker size={170} color="#fff" line={24}>ALMOST 3 METRES</Marker></At>}
      {f >= picture && <div style={{position: 'absolute', left: 1330, top: PILE_GROUND - stickerH + ramp(f, picture, picture + 12, -1100, 0)}}><Pic n="basketball_hoop" h={stickerH}/></div>}
      {f >= that && <Svg><Draw d={`M1180 ${mY(RIM_M)} H1340`} p={ramp(f, that, that + 10)} w={13} c={RED}/><Draw d={`M1180 ${mY(PILE_M) - 4} H1340`} p={ramp(f, that + 4, that + 14)} w={13} c={RED}/></Svg>}
      {f >= that && <At x={960} y={mY(RIM_M) - 10} s={pop(f, that + 4)}><Hand size={100}>almost</Hand></At>}
    </Card>
  );
};

// b53: "Your door is now a window. / And your window is now a wall."  Seen from inside.
const B53: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), window = t(1.18), wall = t(2.96);
  const fillDoor = ramp(f, t(0.3), window, 0.1, 0.72, inOut), fillWindow = ramp(f, t(1.8), t(2.8), 0, 1.15, inOut);
  const door = {x: 300, y: 330, w: 400, h: 620}, win = {x: 1210, y: 400, w: 460, h: 330};
  const hole = (id: string, b: typeof door, fill: number) => (
    <g>
      <clipPath id={id}><rect x={b.x} y={b.y} width={b.w} height={b.h}/></clipPath>
      <rect x={b.x - 36} y={b.y - 36} width={b.w + 72} height={b.h + (b === door ? 36 : 72)} fill="#b98a58" stroke={INK} strokeWidth={10}/>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#8c97a3"/>
      <g clipPath={`url(#${id})`}><Falling f={f} n={30} foot={b.y + b.h} r={12}/><g transform={`translate(0 ${b.y + b.h - PILE_GROUND})`}><Pile height={fill * b.h} stone={GREY}/></g></g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={INK} strokeWidth={10}/>
    </g>
  );
  const label = (x: number, y: number, was: string, now: string, at: number) => f < at ? <At x={x} y={y}><Marker size={130} color="#fff" line={20}>{was}</Marker></At> : <At x={x} y={y} s={pop(f, at)}><Marker size={150} color="#ffd84d" line={22}>{now}</Marker></At>;
  return (
    <Card look={look} colour="#d9c2b0" keep>
      <Svg>{hole('door', door, fillDoor)}{hole('win', win, fillWindow)}<path d="M-40 950 H1960" stroke={INK} strokeWidth={9}/></Svg>
      <Person n="you_behind" x={960} foot={1010} h={600}/>
      {label(500, 180, 'DOOR', 'WINDOW', window)}
      {label(1440, 250, 'WINDOW', 'WALL', wall)}
    </Card>
  );
};

// b54: "Then you hear the roof."   b55: "That creak is fine. / That creak is totally fine."
const B54: React.FC<P> = () => {
  const f = useCurrentFrame(), roof = t(1.5);
  return <Scene n="s108-beam-look" f={f} keys={[[0, 0.34, 0.45, 1.5], [t(1.1), 0.35, 0.42, 1.55], [roof + 6, 0.48, 0.2, 2.0], [t(2.8), 0.48, 0.18, 2.1]]} move={shake(f, roof, 7, 14)}/>;
};
const B55: React.FC<P> = () => {
  const f = useCurrentFrame(), again = t(1.2), fine = t(1.78);
  return <Scene n="s109-beam-crack" f={f} keys={[[0, 0.5, 0.45, 1.06], [again, 0.5, 0.42, 1.2], [fine + 8, 0.52, 0.34, 1.9], [t(3.3), 0.52, 0.33, 2.15]]} move={`${shake(f, 3, 5, 12)} ${shake(f, fine, 12, 18)}`}/>;
};

// b56: "All that rock is heavy. / Roofs give way. / Then an earthquake shakes more walls down."
const HOUSE = {l: 520, r: 1400, top: 470, foot: 960};
const LOAD = [13, 12, 10, 7].flatMap((n, row) => Array.from({length: n}, (_, i) => ({row, u: 0.5 + (i - (n - 1) / 2) / 14 + (hash(row * 17 + i) - 0.5) * 0.02})));
const B56: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), give = t(1.6), quake = t(3.4), walls = t(4.62);
  const W = HOUSE.r - HOUSE.l, strain = ramp(f, 0, give, 0, 46, Easing.in(Easing.quad));
  const drop = ramp(f, give, give + 13, 0, 1, Easing.in(Easing.quad));
  const tilt = drop * 50, lean = ramp(f, walls, walls + 16, 0, 88, Easing.in(Easing.cubic));
  const rumble = f >= quake ? `translate(${Math.sin(f * 2.3) * 8}px, ${Math.cos(f * 2.9) * 6}px)` : '';
  return (
    <Card look={look} colour="#c9bfb4">
      <AbsoluteFill style={{transform: `${shake(f, give + 12, 16, 14)} ${rumble}`}}>
        <Svg>
          <path d={f < quake ? `M-60 ${HOUSE.foot} H1980` : `M-60 ${HOUSE.foot} H300 l30 -20 l34 44 l30 -24 H900 l28 -26 l36 50 l26 -24 H1560 l30 -22 l34 46 l28 -24 H1980`} fill="none" stroke={INK} strokeWidth={10}/>
          {f < give && <rect x={HOUSE.l + 30} y={HOUSE.top} width={W - 60} height={HOUSE.foot - HOUSE.top} fill="#f7efdc"/>}
          {[-1, 1].map((d) => {
            const x = d < 0 ? HOUSE.l : HOUSE.r;
            return <g key={d} transform={`rotate(${d * lean} ${x + d * 35} ${HOUSE.foot})`}>
              <rect x={x - 35} y={HOUSE.top} width={70} height={HOUSE.foot - HOUSE.top} fill="#b5523a" stroke={INK} strokeWidth={10}/>
              <path d={`M${x - 30} ${HOUSE.top + 160} l26 34 l-16 40 l30 50`} fill="none" stroke={INK} strokeWidth={7} opacity={f >= quake ? 1 : 0}/>
            </g>;
          })}
          {/* roof: bends, then breaks in the middle; after that it lies on the floor with the stones */}
          {f < give
            ? <><path d={`M${HOUSE.l - 70} ${HOUSE.top} Q960 ${HOUSE.top + strain * 2} ${HOUSE.r + 70} ${HOUSE.top}`} fill="none" stroke={INK} strokeWidth={62}/><path d={`M${HOUSE.l - 70} ${HOUSE.top} Q960 ${HOUSE.top + strain * 2} ${HOUSE.r + 70} ${HOUSE.top}`} fill="none" stroke="#c96a3f" strokeWidth={42}/></>
            : [-1, 1].map((d) => { const x = d < 0 ? HOUSE.l + 60 : HOUSE.r - 60; return <g key={d} transform={`translate(0 ${drop * 60}) rotate(${-d * tilt} ${x} ${HOUSE.top})`}><rect x={d < 0 ? x : x - W / 2 + 80} y={HOUSE.top - 24} width={W / 2 - 80} height={48} fill="#c96a3f" stroke={INK} strokeWidth={10}/></g>; })}
          {LOAD.map(({row, u}, i) => {
            const x = HOUSE.l + u * W, rest = HOUSE.top + strain * 4 * u * (1 - u) - 60 - row * 50;
            const floor = HOUSE.foot - 34 - row * 48 - hash(i) * 14, p = ramp(f, give + hash(i + 8) * 3, give + 13 + hash(i + 3) * 5, 0, 1, Easing.in(Easing.quad));
            return <Pebble key={i} x={x + (960 - x) * 0.28 * p} y={rest + (floor - rest) * p} r={36} turn={i * 47 + p * 120} stone={GREY}/>;
          })}
        </Svg>
        {f < give && f >= t(0.6) && [700, 960, 1220].map((x, i) => <Svg key={x}><g transform={`translate(${x} ${120 + 16 * Math.sin(f / 3)}) scale(${pop(f, t(0.6) + i * 3)})`}><path d="M-26 -70 H26 V10 H62 L0 76 L-62 10 H-26 Z" fill={RED} stroke={INK} strokeWidth={10} strokeLinejoin="round"/></g></Svg>)}
      </AbsoluteFill>
    </Card>
  );
};

// b57: "Of the roughly 1,150 people found in Pompeii, / about four in ten died in this part. / Indoors. Under the falling stone."  Ten lamps, four go out.
export const LAMP = {gap: 178, h: 118, y: 660};
export const OUT = 4;
export const lampX = (i: number) => 960 + (i - 4.5) * LAMP.gap;
export const Lamp: React.FC<{x: number; y: number; h: number; out: number; f: number; i: number}> = ({x, y, h, out, f, i}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)'}}>
    {out < 1 && <div style={{position: 'absolute', left: -h * 0.75, top: -h * 0.95, width: h * 2, height: h * 2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,190,90,.5), rgba(255,190,90,0) 68%)', opacity: (1 - out) * (0.9 + 0.1 * Math.sin(f / 3 + i * 2))}}/>}
    <Img src={staticFile('ink/stickers/oil_lamp.png')} style={{height: h, display: 'block', position: 'relative', filter: `grayscale(${out}) brightness(${1 - 0.6 * out})`, clipPath: out >= 0.5 ? 'polygon(25% 0, 100% 0, 100% 100%, 0 100%, 0 42%, 25% 42%)' : undefined}}/>
  </div>
);
const B57: React.FC<P> = () => {
  const f = useCurrentFrame(), people = t(0.9), four = t(4.0), indoors = t(6.6), under = t(7.6);
  const l = lampX(0) - 100, r = lampX(OUT - 1) + 100;
  return (
    <AbsoluteFill style={{background: NIGHT, overflow: 'hidden'}}>
      {Array.from({length: 10}, (_, i) => f >= 3 + i * 3 && <Lamp key={i} i={i} f={f} x={lampX(i)} y={LAMP.y} h={LAMP.h} out={i < OUT ? ramp(f, four + i * 9, four + i * 9 + 8, 0, 1, Easing.linear) : 0}/>)}
      {f >= people && <At x={960} y={180} o={ramp(f, people, people + 8)}><Marker size={190} color="#fff">1,150 PEOPLE</Marker></At>}
      {f >= t(2.6) && <At x={960} y={330} o={ramp(f, t(2.6), t(2.6) + 8)}><Hand size={80} color="#cfc8bd">found so far (about)</Hand></At>}
      {f >= t(4.6) && <At x={(l + r) / 2} y={860} o={ramp(f, t(4.6), t(4.9))}><Marker size={130} color="#ffb45c">4 IN 10</Marker></At>}
      <Svg>
        <Draw d={`M${l - 30} ${LAMP.y - 110} L${(l + r) / 2} ${LAMP.y - 210} L${r + 30} ${LAMP.y - 110}`} p={ramp(f, indoors, indoors + 14)} w={16} c="#e9e2d4"/>
        <Draw d={`M${l} ${LAMP.y - 110} V${LAMP.y + 90} H${r} V${LAMP.y - 110}`} p={ramp(f, indoors + 4, indoors + 24)} w={16} c="#e9e2d4"/>
        {Array.from({length: 15}, (_, i) => {
          const u = (i + 0.5) / 15, x = l - 10 + u * (r - l + 20), at = under + hash(i) * 18, rest = LAMP.y - 110 - 100 * (1 - Math.abs(2 * u - 1)) - 32;
          return f >= at && <Pebble key={i} x={x} y={ramp(f, at, at + 12, 380, rest, Easing.in(Easing.quad))} r={25} turn={i * 50} stone={GREY}/>;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// b58: "Staying inside during a storm is usually great advice. / Usually."  Rain, then the rain is stones.
const B58: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), great = t(2.2), again = t(3.6), stone = ramp(f, again, again + 10);
  return (
    <Card look={look} colour="#9db6cc" keep>
      <Svg>
        {Array.from({length: 70}, (_, i) => {
          const k = f / (10 + hash(i) * 5) + hash(i + 9), turn = Math.floor(k), x = hash(i * 5 + turn) * 2200 - 60, y = -60 + (k - turn) * 1160;
          return hash(i + 70) >= stone && <path key={i} d={`M${x} ${y} l-22 64`} stroke="#4d6f8f" strokeWidth={7} strokeLinecap="round"/>;
        })}
        {stone > 0 && <Falling f={f} n={Math.round(60 * stone)} foot={1120} r={18}/>}
        <path d="M-40 1000 H1960" stroke={INK} strokeWidth={9}/>
      </Svg>
      <Img src={staticFile('ink/cards/ep04-house-cut.png')} style={{position: 'absolute', left: 960, top: 1004 - 700, height: 700, transformOrigin: '50% 100%', transform: `translateX(-50%) ${shake(f, again + 4, 5, 60)} scale(${interpolate(f, [0, t(5.5)], [1, 1.06])})`}}/>
      {f >= great && f < again && <At x={960} y={160} s={pop(f, great)}><Hand size={130}>usually great advice</Hand></At>}
      {f >= again && <At x={960} y={160} s={pop(f, again)}><Hand size={150}>usually.</Hand></At>}
    </Card>
  );
};

const cards: CardRow[] = [
  ['b50', B50, 'b51'], ['b51', B51, 'b53'], ['b53', B53, 'b54'], ['b54', B54, 'b55'], ['b55', B55, 'b56'], ['b56', B56, 'b57'], ['b57', B57, 'b58'], ['b58', B58, 'b59'],
];
const hits: Hit[] = [
  ['b50', 'slam_thud', 0.4, 0.72], ['b51', 'slam_thud', 0.3, 2.7], ['b51', 'tick', 0.25, 4.7, 4.95, 5.2, 5.45, 5.7, 5.95, 6.2, 6.45], ['b51', 'slam_thud', 0.3, 6.7], ['b52', 'whoosh', 0.3, 0.4], ['b52', 'swish', 0.25, 2.94],
  ['b53', 'slam_thud', 0.3, 1.18, 2.96], ['b54', 'slam_thud', 0.35, 1.5], ['b55', 'tick', 0.45, 0.1, 1.3], ['b55', 'slam_thud', 0.45, 1.78],
  ['b56', 'slam_thud', 0.7, 2.0], ['b56', 'whoosh', 0.35, 1.6], ['b56', 'slam_thud', 0.4, 3.4, 3.85, 4.3], ['b56', 'slam_thud', 0.6, 5.1],
  ['b58', 'tick', 0.3, 3.7, 3.85, 4.0, 4.1, 4.25, 4.4, 4.55, 4.7, 4.85, 5.0],
];
export const MINUTE6: Part = {cards, hits};
