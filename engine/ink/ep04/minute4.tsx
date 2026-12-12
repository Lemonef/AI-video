// ep04 minute 4: b31-b42. The eruption: how high, pine tree, how strong, who leaves, the hot popcorn stones.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, slam, soft, Svg, t} from '../compositions/BuildCardProof';
import {HowHigh, Mass, PineTree} from '../compositions/ExplainCardProof';
import {HotStoneProof} from '../compositions/HotStoneProof';
import {BayMap, Card, coloured, Person, Pin, POMPEII, RED, Scene, since, Tag, VESUVIUS} from './kit';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

const inOut = Easing.inOut(Easing.cubic);
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 1.3) * 43758.5; return s - Math.floor(s); };
const GREEN = '#63a84f';

// b31: "You run outside. Everyone's outside. / Above the mountain, a column of ash and stone... 33 km high. That's nearly four Everests, stacked."
const B31: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), above = t(2.6);
  return (
    <AbsoluteFill>
      {f < above && <Scene n="s63-street-lookup" f={f} keys={[[0, 0.3, 0.62, 1.7], [t(1.3), 0.36, 0.6, 1.5], [above, 0.55, 0.45, 1.06]]}/>}
      <Sequence from={above} layout="none"><HowHigh bg={coloured(look) ? '#cfe3ea' : '#fff'}/></Sequence>
    </AbsoluteFill>
  );
};

// b32: "Across the bay, young Pliny sees it too. / He says it looks like a pine tree: a tall trunk, / then spreading out at the top."
const REAL = t(6.5);
/** A real eruption column; it stays up through the "Huh." of b33. */
const RealColumn: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    <Img src={staticFile('ink/photos/b32_real_column.jpg')} style={{position: 'absolute', width: 1920, top: -150, transformOrigin: '50% 45%', transform: `scale(${1 + f * 0.0012})`}}/>
    <At x={600} y={985} s={pop(f, 2)} r={-1.5}><Tag size={60}>not Vesuvius: Redoubt, Alaska, 1990</Tag></At>
  </AbsoluteFill>
);
const B32: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), says = t(2.7);
  if (f < says) return <Scene n="s66-pliny-shore" f={f} keys={[[0, 0.6, 0.42, 1.04], [says, 0.5, 0.42, 1.28]]}/>;
  return f < REAL ? <PineTree bg={coloured(look) ? '#f6c667' : '#fff'}/> : <RealColumn f={f - REAL}/>;
};

const Heart: React.FC<{x: number; y: number; s: number; r: number; c: string; broken?: boolean}> = ({x, y, s, r, c, broken}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 78 C-96 6 -92 -70 -44 -72 C-18 -73 -4 -54 0 -38 C4 -54 18 -73 44 -72 C92 -70 96 6 0 78 Z" fill={c} stroke={INK} strokeWidth={11} strokeLinejoin="round"/>
    {broken ? <path d="M0 -38 L-16 -8 L14 14 L-8 44 L0 78" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round"/> : <path d="M-52 -34 Q-46 -50 -32 -50" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round"/>}
  </g>
);
const HEARTS: [number, number, number, number][] = [[760, 300, 1.5, -14], [1060, 190, 1.1, 10], [1330, 330, 1.8, 6], [1640, 220, 1.3, -8], [1800, 450, 1.1, 14], [690, 520, 0.9, 8], [180, 190, 1.2, -10]]; // x, y, size, turn
const FLOOR = 985;

// b33: "Huh. / Pretty."
const B33: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), pretty = t(0.86);
  if (f < pretty) return <RealColumn f={f + since('b32', 'b33', 0) - REAL}/>;
  return (
    <Card look={look} colour="#f3b6c4" keep>
      <Svg><path d={`M-20 ${FLOOR} H1940`} stroke={INK} strokeWidth={9}/></Svg>
      <Person n="you_adore" x={430} foot={FLOOR + 5} h={760} s={pop(f, pretty - 4)}/>
      <Svg>{HEARTS.map(([x, y, s, r], i) => <Heart key={x} x={x} y={y + Math.sin(f / 8 + i * 2) * 14} s={s * pop(f, pretty + 3 + i * 2)} r={r} c="#e2506a"/>)}</Svg>
      <At x={1240} y={720} s={slam(f, pretty)} r={-4}><Marker size={330} color="#fff" line={30}>PRETTY</Marker></At>
    </Card>
  );
};

// b34: "Wrong thought. / Very wrong thought."  The hearts drop dead.
const B34: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), very = t(0.76), wrong = t(1.28);
  return (
    <Card look={look} colour="#d9503f" keep>
      <AbsoluteFill style={{transform: `${shake(f, 5, 12)} ${shake(f, wrong + 5, 20)}`}}>
        <Svg><path d={`M-40 ${FLOOR} H1960`} stroke={INK} strokeWidth={9}/></Svg>
        <Person n="you_flinch" x={430} foot={FLOOR + 5} h={760}/>
        <Svg>{HEARTS.map(([x, y, s, r], i) => {
          const land = 6 + i, rest = FLOOR - 62 * s;
          return <Heart key={x} x={x} y={ramp(f, i, land + 6, y, rest, Easing.in(Easing.quad))} s={s} r={ramp(f, i, land + 6, r, r * 5 + (i % 2 ? 60 : -50))} c="#8d7f80" broken={f >= land + 6}/>;
        })}</Svg>
        {f < wrong && <At x={1240} y={420} s={slam(f, 0)} r={-4}><Marker size={330} color={coloured(look, true) ? '#fff' : RED} line={30}>WRONG</Marker></At>}
        {f >= very && <At x={1180} y={f < wrong ? 170 : 190} s={slam(f, very)} r={-4}><Marker size={190} color="#ffd84d" line={24}>VERY</Marker></At>}
        {f >= wrong && <At x={1260} y={520} s={slam(f, wrong)} r={-4}><Marker size={410} color={coloured(look, true) ? '#fff' : RED} line={36}>WRONG</Marker></At>}
      </AbsoluteFill>
    </Card>
  );
};

// b35: "Scientists estimate this eruption released about 100,000 times the energy of the Hiroshima and Nagasaki bombs combined."
// The picture is true to the number: at the end the screen holds a 422 x 237 grid = 100,014 dots.
const DOTS_ACROSS = 422, END_CELL = 1920 / DOTS_ACROSS, ONE_CELL = 2600;
const B35: React.FC<P> = () => {
  const f = useCurrentFrame(), number = t(1.74), one = t(3.36), bombs = t(4.36), both = t(5.5), end = t(6.7);
  if (f < one) return (
    <AbsoluteFill style={{background: '#17151a', overflow: 'hidden'}}>
      <At x={960} y={640 + 330 * (1 - soft(f, 0))} s={1 + 0.012 * Math.sin(f / 3)}><Pic n="column" h={820}/></At>
      {f >= number && <At x={960} y={540} s={slam(f, number)} r={-3}><Marker size={370} color="#ffd84d" line={34}>100,000x</Marker></At>}
    </AbsoluteFill>
  );
  // the same number of dots is added per frame in "times", so the zoom feels steady
  const cell = Math.exp(interpolate(f, [both, end], [Math.log(ONE_CELL), Math.log(END_CELL)], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)}));
  const r = cell * 0.4 * (f < both ? 0.105 * pop(f, one) : ramp(f, both, both + 14, 0.105, 1, Easing.linear));
  return (
    <AbsoluteFill style={{background: '#17151a', overflow: 'hidden'}}>
      <Svg>
        <defs><pattern id="bombs" x={960 - cell / 2} y={540 - cell / 2} width={cell} height={cell} patternUnits="userSpaceOnUse"><circle cx={cell / 2} cy={cell / 2} r={r} fill="#ff9a3c"/></pattern></defs>
        <rect width={1920} height={1080} fill="url(#bombs)"/>
      </Svg>
      {f < both + 6 && f >= bombs && <At x={960} y={860} s={pop(f, bombs)}><div style={{textAlign: 'center'}}><Hand size={96} color="#fff">1 dot = Hiroshima + Nagasaki</Hand></div></At>}
      {f >= end && <At x={960} y={540} s={slam(f, end)} r={-3}><Marker size={330} color="#ffd84d" line={40}>100,000 DOTS</Marker></At>}
    </AbsoluteFill>
  );
};

// b36: "And it's still just getting started. / Because the cloud is drifting this way."
const CLOUD: [number, number, number][] = [[-210, 30, 92], [200, 34, 88], [-120, -40, 104], [110, -46, 108], [0, -70, 112], [-110, 70, 96], [110, 74, 98], [0, 40, 124]];
const B36: React.FC<P> = () => {
  const f = useCurrentFrame(), just = t(1.02), cloud = t(2.64), way = t(3.6);
  const go = ramp(f, cloud, t(5.3), 0, 1, Easing.inOut(Easing.quad)), near = ramp(f, cloud - 6, cloud + 24, 0, 1, inOut);
  const x = VESUVIUS.x + 40 + (POMPEII.x - VESUVIUS.x) * go, y = VESUVIUS.y - 330 + (POMPEII.y - VESUVIUS.y + 190) * go, size = 0.75 + 0.5 * go;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#8fc1d6'}}>
      <AbsoluteFill style={{transformOrigin: '88% 62%', transform: `scale(${1 + 0.32 * near})`}}>
        <BayMap volcano="column">
          <Pin {...POMPEII} s={pop(f, 4)} label="YOU" dx={0} dy={88}/>
          <Svg>
            <ellipse cx={x + 10} cy={y + 330 * (1 - go) + 170} rx={300 * size} ry={80 * size} fill={INK} opacity={0.22 * go}/>
            <Mass line={8} base="#6f6a70" light="#8d888e" puffs={CLOUD.map(([dx, dy, r], i) => ({x: x + dx * size, y: y + dy * size, r: (r + 5 * Math.sin(f / 10 + i * 2)) * size, id: i}))}/>
          </Svg>
        </BayMap>
      </AbsoluteFill>
      {f >= just && f < cloud && <At x={640} y={640} s={slam(f, just)} r={-4}><div style={{textAlign: 'center'}}><Marker size={190} color="#ffd84d" line={24}>JUST GETTING</Marker><Marker size={230} color="#ffd84d" line={26}>STARTED</Marker></div></At>}
      {f >= way && <At x={560} y={700} s={slam(f, way)} r={-4}><Marker size={290} color={RED} line={28}>THIS WAY</Marker></At>}
    </AbsoluteFill>
  );
};

// b37: "Some of your neighbours don't wait for a second opinion. / They grab the kids, / a bag of coins, / a cooking pot, / and they go. Right now. / Smart."
const Tick: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-52 2 L-14 42 L58 -48" stroke={INK} strokeWidth={42}/><path d="M-52 2 L-14 42 L58 -48" stroke={GREEN} strokeWidth={25}/></g>
);
const B37: React.FC<P> = () => {
  const f = useCurrentFrame(), kids = t(2.7), coins = t(3.6), pot = t(4.5), go = t(5.1), smart = t(6.8);
  return (
    <AbsoluteFill>
      <Scene n="s75-family-leave" f={f} keys={[[0, 0.62, 0.45, 1.25], [kids - 10, 0.55, 0.47, 1.1], [kids + 2, 0.34, 0.7, 1.9], [coins - 8, 0.34, 0.7, 1.95], [coins + 3, 0.18, 0.6, 2.4], [pot - 8, 0.18, 0.6, 2.45], [pot + 4, 0.85, 0.55, 1.75], [go, 0.85, 0.55, 1.78], [go + 18, 0.5, 0.5, 1.05], [t(8), 0.5, 0.5, 1]]}>
        <Svg><Tick x={575} y={600} s={0.8 * pop(f, kids + 3)}/><Tick x={455} y={560} s={0.62 * pop(f, coins + 4)}/><Tick x={1560} y={690} s={pop(f, pot + 5)}/></Svg>
      </Scene>
      {f >= smart && <At x={760} y={250} s={slam(f, smart)} r={-5}><Marker size={270} color="#8fd06a" line={30}>SMART.</Marker></At>}
    </AbsoluteFill>
  );
};

// b38: "The oven's still full, though. / Can't waste a whole batch."
const B38: React.FC<P> = () => {
  const f = useCurrentFrame(), cant = t(0.96);
  return <Scene n="s03b-inside-out" f={f} keys={[[0, 0.12, 0.42, 2.3], [cant, 0.14, 0.42, 2.2], [cant + 22, 0.42, 0.5, 1.2], [t(3.5), 0.5, 0.5, 1.04]]}/>;
};

// b39: "This is the exact moment in every disaster movie where the audience screams at the screen. / And you're thinking about bread."
const SCREEN = {x: 519, y: 180, w: 884, h: 387};
const B39: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), audience = t(3.22), scream = t(3.76), you = t(5.5), bread = t(6.4);
  const back = ramp(f, audience, audience + 12, 0, 1, inOut), again = ramp(f, you + 3, you + 20, 0, 1, inOut);
  const zoom = ramp(f, 0, audience, 1.6, 1.92, Easing.linear) - 0.72 * back + 0.72 * again, cy = 373 + 252 * back - 252 * again;
  return (
    <Card look={look} colour="#7a6796" keep>
      <AbsoluteFill style={{transform: [0, 10, 20, 30].map((d) => shake(f, scream + d, 13, 11)).join(' ')}}>
        <div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - 961 * zoom}px, ${540 - cy * zoom}px) scale(${zoom})`}}>
          <Img src={staticFile('ink/cards/ep04-cinema-cut.png')} style={{position: 'absolute', width: 1920, height: 1080}}/>
          {f >= you && <div style={{position: 'absolute', left: SCREEN.x + 5, top: SCREEN.y + 5, width: SCREEN.w - 10, height: SCREEN.h - 10, background: '#f6dfa6', overflow: 'hidden'}}>
            <Person n="you_think" x={240} foot={430} h={400}/>
            <svg width={SCREEN.w} height={SCREEN.h} style={{position: 'absolute', inset: 0}}><g fill="#fff" stroke={INK} strokeWidth={6}>
              <circle cx={372} cy={196} r={12 * pop(f, you + 12)}/><circle cx={412} cy={176} r={19 * pop(f, you + 15)}/>
              <g transform={`translate(620 165) scale(${pop(f, you + 18)})`}><path d="M-150 60 C-200 50 -200 -20 -150 -34 C-150 -96 -70 -122 -30 -92 C0 -130 90 -124 104 -78 C170 -80 190 -6 146 26 C160 80 80 110 40 84 C0 118 -90 112 -104 78 C-124 84 -144 76 -150 60 Z"/></g>
            </g></svg>
            {f >= bread && <At x={620} y={162} s={pop(f, bread)}><Pic n="loaf" h={150}/></At>}
          </div>}
        </div>
      </AbsoluteFill>
      {f >= scream && f < you && [[215, 250, -14], [1680, 260, 12]].map(([x, y, r], i) => <At key={x} x={x} y={y} s={slam(f, scream + i * 6) * (1 + 0.05 * Math.sin(f * 1.4 + i))} r={r}><Marker size={170} color="#ffd84d" line={24}>{i ? 'RUN!' : 'AAAH!'}</Marker></At>)}
    </Card>
  );
};

// b40 + b41: the real stones, then the hot stone card (built and shown to Zen as its own sample).
const B40: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), card = t(2.3), name = t(1.6);
  if (f >= card) return <HotStoneProof white={!coloured(look, true)}/>;
  return (
    <AbsoluteFill style={{background: '#e9e9ec', overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/b40_pumice.jpg')} style={{position: 'absolute', width: 1920, top: ramp(f, 0, card, -120, -260, Easing.linear), transform: `scale(${ramp(f, 0, card, 1.02, 1.1, Easing.linear)})`}}/>
      <At x={560} y={985} s={pop(f, t(0.82))} r={-1.5}><Tag size={60}>real ones, from that very day</Tag></At>
      {f >= name && <At x={960} y={470} s={slam(f, name)} r={-4}><Marker size={360} color="#fff" line={34}>PUMICE</Marker></At>}
    </AbsoluteFill>
  );
};

// b42: "One stone, no problem. / Thousands of them landing on your roof every minute, for hours? / That's a problem made of popcorn."
const ROOF = {x: 430, w: 1060, y: 610, foot: 1010}, CORN = 104;
const sag = (x: number, bend: number) => { const u = (x - ROOF.x) / ROOF.w; return bend * 2 * u * (1 - u); };
const HEAP = [11, 10, 9, 7, 5, 3].flatMap((n, row) => Array.from({length: n}, (_, i) => ({row, x: 960 + (i - (n - 1) / 2) * 92 + (hash(row * 13 + i) - 0.5) * 30})));
const Corn: React.FC<{x: number; y: number; r: number; h?: number}> = ({x, y, r, h = CORN}) => <Img src={staticFile('ink/stickers/popcorn.png')} style={{position: 'absolute', left: x, top: y, height: h, transform: `translate(-50%, -50%) rotate(${r}deg)`}}/>;
const B42: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), many = t(1.95), hours = t(4.58), thats = t(5.72), corn = t(6.62);
  const bend = ramp(f, many + 14, hours + 20, 0, 250, Easing.in(Easing.quad)) + (f > many ? 5 * Math.sin(f * 1.1) : 0);
  const last = hours + 14, heavy = ramp(f, many, many + 12);
  const roof = `M${ROOF.x - 50} ${ROOF.y} L${ROOF.x} ${ROOF.y} Q960 ${ROOF.y + bend} ${ROOF.x + ROOF.w} ${ROOF.y} L${ROOF.x + ROOF.w + 50} ${ROOF.y}`;
  return (
    <Card look={look} colour="#a9d3cf">
      {Array.from({length: 26}, (_, i) => {
        const life = 15 + hash(i) * 9, k = f / life + hash(i + 5), turn = Math.floor(k);
        return heavy > hash(i + 30) && <Corn key={i} x={hash(i * 3 + turn * 7) * 1920} y={-80 + (k - turn) * 1200} r={f * 9 + i * 50} h={62}/>;
      })}
      <AbsoluteFill style={{transform: `${shake(f, 11, 3, 5)} ${f > many ? shake(f, f, 1 + 3 * heavy) : ''}`}}>
        <Svg>
          <path d={`M-40 ${ROOF.foot} H1960`} stroke={INK} strokeWidth={9}/>
          <path d={`M${ROOF.x + 20} ${ROOF.y} Q960 ${ROOF.y + bend} ${ROOF.x + ROOF.w - 20} ${ROOF.y} V${ROOF.foot} H${ROOF.x + 20} Z`} fill="#f7efdc" stroke={INK} strokeWidth={10}/>
          {[ROOF.x + 20, ROOF.x + ROOF.w - 80].map((x) => <rect key={x} x={x} y={ROOF.y} width={60} height={ROOF.foot - ROOF.y} fill="#b5523a" stroke={INK} strokeWidth={10}/>)}
          <Draw d="M560 1004 L600 930 L572 860 L622 790 L600 720" p={ramp(f, t(3.4), hours)} w={10}/><Draw d="M1350 1004 L1318 940 L1352 880 L1300 800 L1330 730" p={ramp(f, t(3.8), hours + 6)} w={10}/>
        </Svg>
        <Person n={f < many ? 'you_stand' : 'you_look_up'} x={960} foot={ROOF.foot + 4} h={f < many ? 350 : 350 - ramp(f, hours - 20, hours + 20, 0, 90)}/>
        <Svg><path d={roof} fill="none" stroke={INK} strokeWidth={66} strokeLinejoin="round"/><path d={roof} fill="none" stroke="#c96a3f" strokeWidth={46} strokeLinejoin="round"/></Svg>
        {HEAP.map(({row, x}, i) => {
          const at = i === 5 ? 0 : many + (i / HEAP.length) ** 0.8 * (last - many), rest = ROOF.y + sag(x, bend) - 74 - row * 62;
          if (f < at) return null;
          const y = i === 5 ? interpolate(f, [0, 9, 13, 17], [-60, rest, rest - 70, rest], {extrapolateRight: 'clamp'}) : ramp(f, at, at + 7, -80, rest, Easing.in(Easing.quad));
          return <Corn key={i} x={x} y={y} r={hash(i + 60) * 360}/>;
        })}
      </AbsoluteFill>
      {f >= t(0.8) && f < many && <At x={960} y={250} s={slam(f, t(0.8))} r={-3}><Marker size={200} color={GREEN} line={24}>NO PROBLEM</Marker></At>}
      {f >= thats && <At x={960} y={f < corn ? 520 : 440} s={slam(f, t(6.0))} r={-4} o={f >= t(6.0) ? 1 : 0}><Marker size={330} color={RED} line={34}>PROBLEM</Marker></At>}
      {f >= corn && <At x={1000} y={690} s={pop(f, corn)} r={-2}><Marker size={150} color="#ffd84d" line={24}>MADE OF POPCORN</Marker></At>}
    </Card>
  );
};

const cards: CardRow[] = [
  ['b31', B31, 'b32'], ['b32', B32, 'b33'], ['b33', B33, 'b34'], ['b34', B34, 'b35'], ['b35', B35, 'b36'], ['b36', B36, 'b37'], ['b37', B37, 'b38'], ['b38', B38, 'b39'], ['b39', B39, 'b40'], ['b40', B40, 'b42'], ['b42', B42, 'b43'],
];
const hits: Hit[] = [
  ['b31', 'whoosh', 0.4, 5.56], ['b31', 'pop', 0.4, 6.5, 7.4], ['b31', 'slam_thud', 0.4, 9.73, 10.13, 10.58, 11.08], ['b31', 'swish', 0.35, 11.36],
  ['b32', 'swish', 0.45, 3.7], ['b32', 'pop', 0.4, 4.8], ['b32', 'swish', 0.35, 5.9], ['b32', 'tick', 0.45, 6.5],
  ['b33', 'slam_thud', 0.35, 1.02], ['b33', 'pop', 0.35, 1.1, 1.23, 1.37], ['b34', 'slam_thud', 0.55, 0.16, 1.45], ['b34', 'tick', 0.4, 0.4, 0.47, 0.54], ['b34', 'pop', 0.35, 0.8],
  ['b35', 'slam_thud', 0.6, 1.9], ['b35', 'tick', 0.6, 3.36], ['b35', 'pop', 0.3, 4.36], ['b35', 'whoosh', 0.5, 5.6], ['b35', 'slam_thud', 0.6, 6.86],
  ['b36', 'slam_thud', 0.4, 1.18, 3.76], ['b36', 'whoosh', 0.35, 2.7],
  ['b37', 'swish', 0.25, 2.5, 3.5, 4.4, 5.1], ['b37', 'pop', 0.4, 2.82, 3.74, 4.68], ['b37', 'slam_thud', 0.4, 6.96],
  ['b38', 'swish', 0.25, 1.0], ['b39', 'swish', 0.35, 3.24, 5.5], ['b39', 'slam_thud', 0.5, 3.9, 4.12], ['b39', 'pop', 0.4, 6.1, 6.42],
  ['b40', 'slam_thud', 0.45, 1.76], ['b40', 'pop', 0.45, 2.42, 4.1], ['b40', 'tick', 0.3, 3.0, 3.2, 3.4, 3.6, 3.8], ['b40', 'swish', 0.35, 5.0],
  ['b41', 'slam_thud', 0.5, 1.12], ['b41', 'whoosh', 0.35, 1.2, 6.4], ['b41', 'tick', 0.5, 2.1], ['b41', 'swish', 0.4, 2.82], ['b41', 'pop', 0.45, 5.2], ['b41', 'tick', 0.35, 6.75, 6.92, 7.08, 7.25, 7.42, 7.58],
  ['b42', 'tick', 0.6, 0.3], ['b42', 'pop', 0.35, 0.8], ['b42', 'tick', 0.3, 2.2, 2.5, 2.75, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0, 4.2, 4.4, 4.6], ['b42', 'slam_thud', 0.6, 6.16], ['b42', 'pop', 0.4, 6.62],
];
export const MINUTE4: Part = {cards, hits};
