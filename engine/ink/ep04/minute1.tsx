// ep04 minute 1: b1-b10. Plan = docs/briefs/ink-ep04-shots.plan.md, word times = assets/vo/words.json (seconds inside the beat).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, slam, soft, Svg, t} from '../compositions/BuildCardProof';
import {Beat, beatAt, Card, Door, DOOR_FOOT, doorX, Look, PAPER, Person, Print, RED, Scene, since} from './kit';

type P = {look: Look};
const wob = (f: number, px: number) => Math.sin(f / 16) * px;

// b1: "In eighteen hours, everyone still in Pompeii will be dead."  Black in both versions: the line is grim.
const B1: React.FC<P> = () => {
  const f = useCurrentFrame(), num = t(0.24), town = t(1.9), dead = t(3.74);
  const out = ramp(f, dead, dead + 3);
  return (
    <AbsoluteFill style={{background: '#17151a', overflow: 'hidden', transform: shake(f, dead, 16)}}>
      <At x={790} y={330} s={slam(f, num)} o={f < num ? 0 : 1} r={-2}><Marker size={400} color={out > 0.5 ? '#e2402f' : PAPER}>18 HOURS</Marker></At>
      <At x={1690} y={350} s={pop(f, t(0.72))} r={wob(f, 4)}><Pic n="hourglass" h={430} die/></At>
      <Img src={staticFile('ink/stickers/town_row.png')} style={{position: 'absolute', left: 60, width: 1800, top: 740 + (1 - soft(f, town)) * 420, filter: `brightness(${1 - out * 0.82}) saturate(${1 - out})`}}/>
    </AbsoluteFill>
  );
};

// b2: "And you're still in Pompeii."
const B2: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), you = t(0.34), here = t(1.22);
  const tipX = 1010 + wob(f, 7) + (1 - soft(f, you)) * 1300;
  return (
    <Card look={look} colour="#d9503f">
      <Svg><path d="M-20 965 H1940" stroke={INK} strokeWidth={9}/></Svg>
      <Person n={f < here ? 'you_stand' : 'you_flinch'} x={760} foot={970} h={f < here ? 560 : 538}/>
      <Svg><g transform={`translate(${tipX} 520) rotate(-7)`} stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
        <path d="M560 -150 H1200 V170 H560 Z" fill="#8b2f2a"/>
        <path d="M48 -48 H330 C350 -118 420 -140 520 -134 H600 V160 H420 C340 160 318 120 322 56 L48 52 C-16 50 -16 -46 48 -48 Z" fill="#fff"/>
        <path d="M322 56 C372 62 402 42 404 4 M340 110 C390 114 418 92 420 60" fill="none"/>
      </g></Svg>
      {f >= you && <At x={430} y={240} s={slam(f, you)} r={-5}><Marker size={300} color={look === 'white' ? RED : '#fff'} line={26}>YOU</Marker></At>}
    </Card>
  );
};

// b3: "The mountain is exploding. / The road out is wide open. / And you stay."  Three looks at one place.
const B3: React.FC<P> = () => {
  const f = useCurrentFrame(), road = t(2.14), stay = t(3.6);
  return <Scene n="s03-door-eruption" f={f} move={shake(f, t(1.1), 12, 20)} keys={[[0, 0.74, 0.28, 1.45], [road - 1, 0.75, 0.25, 1.62], [road, 0.78, 0.82, 1.7], [stay - 1, 0.78, 0.66, 1.9], [stay, 0.36, 0.56, 1.5], [t(5.5), 0.35, 0.5, 1.72]]}/>;
};

// b4 + b5: "Not because you're stupid. Three reasons that sound smart. The third one is a trap. / ...which one would have caught you."
const B4: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), stupid = t(1.12), cross = t(1.5), doors = [t(2.48), t(2.82), t(3.26)], smart = t(4.0), third = t(5.1), trap = t(6.2);
  const b5 = since('b4', 'b5', 0), which = since('b4', 'b5', 1.6);
  const gone = ramp(f, doors[0] - 8, doors[0], 0, 1, Easing.in(Easing.quad));
  const near = ramp(f, third, third + 12, 0, 1, Easing.inOut(Easing.cubic)) - ramp(f, b5 - 4, b5 + 10, 0, 1, Easing.inOut(Easing.cubic));
  const scan = f < b5 + 8 ? -1 : Math.floor((f - b5 - 8) / 7) % 3;
  const walk = ramp(f, b5, which, -160, 690, Easing.linear), walking = f < which;
  return (
    <Card look={look} colour="#f3e2b8">
      {f >= stupid && gone < 1 && <At x={960} y={540 - gone * 900} s={slam(f, stupid)} r={-3}>
        <Marker size={370}>STUPID</Marker>
        <svg width={1200} height={300} style={{position: 'absolute', left: -40, top: 90, overflow: 'visible'}}><Draw d="M0 170 L1130 70" p={ramp(f, cross, cross + 6)} w={44} c={RED}/></svg>
      </At>}
      <AbsoluteFill style={{transformOrigin: `${doorX(2)}px ${DOOR_FOOT - 160}px`, transform: `${doors.map((d) => shake(f, d + 6, 8, 8)).join(' ')} ${shake(f, trap + 2, 18)} scale(${1 + 0.55 * near})`}}>
        {f >= doors[0] - 2 && <Svg><path d={`M-400 ${DOOR_FOOT} H2400`} stroke={INK} strokeWidth={9}/></Svg>}
        {doors.map((at, i) => {
          const caught = i === 2 && f >= trap;
          return <Door key={i} i={i} f={f} at={at} mark={caught ? 'trap' : 'good'} markAt={caught ? trap : smart + i * 3} glow={scan === i}/>;
        })}
        {f >= b5 && <Person n={walking ? 'you_walk' : 'you_think'} x={walk} foot={DOOR_FOOT + 170} h={430} r={walking ? Math.sin(f / 2.6) * 2 : 0}/>}
        {!walking && <At x={walk + 190} y={DOOR_FOOT - 210} s={pop(f, which + 2)} r={8}><Marker size={230} color={RED} line={22}>?</Marker></At>}
      </AbsoluteFill>
    </Card>
  );
};

// b6: "Rewind one day. Pompeii, 79 AD. Probably autumn, not the August date in your school book. / ...most likely a copying mistake."
const Leaf: React.FC<{i: number; f: number}> = ({i, f}) => {
  const k = (f + i * 23) / 95, p = k - Math.floor(k), x = 90 + (i * 331) % 1750;
  return (
    <g transform={`translate(${x + Math.sin(f / 13 + i) * 46} ${-70 + p * 1230}) rotate(${Math.sin(f / 11 + i * 2) * 60}) scale(${1 + (i % 3) * 0.22})`} stroke={INK}>
      <path d="M0 -24 V70" strokeWidth={5}/><path d="M0 -44 C34 -20 34 22 0 46 C-34 22 -34 -20 0 -44 Z" fill={['#d9772b', '#e0a52e', '#b84a2a'][i % 3]} strokeWidth={6}/>
    </g>
  );
};
const PAGE = {x: 620, top: 250, w: 800, h: 640};
const Page: React.FC<{children?: React.ReactNode; flip?: number}> = ({children, flip = 0}) => (
  <div style={{position: 'absolute', left: PAGE.x - PAGE.w / 2, top: PAGE.top, width: PAGE.w, height: PAGE.h, boxSizing: 'border-box', background: PAPER, border: `10px solid ${INK}`, transformOrigin: '50% 0', transform: `perspective(1800px) rotateX(${flip * 100}deg)`, backfaceVisibility: 'hidden'}}>{children}</div>
);
const RINGS = [-230, 230].map((d) => `M${PAGE.x + d - 34} ${PAGE.top - 40} V${PAGE.top - 130} a34 34 0 0 1 68 0 V${PAGE.top - 40}`);
const BLOT = 'M0 -96 C22 -70 40 -92 62 -74 C82 -56 60 -36 88 -22 C118 -6 100 26 72 28 C84 62 52 84 26 62 C10 100 -34 96 -36 60 C-70 78 -100 46 -76 20 C-112 8 -102 -34 -66 -32 C-70 -70 -30 -86 0 -96 Z';

const Monk: React.FC<{f: number; from: number; lensAt: number; blot: number}> = ({f, from, lensAt, blot}) => {
  const lens = pop(f, lensAt);
  return (
    <AbsoluteFill style={{background: '#fff', overflow: 'hidden', transform: shake(f, blot, 9)}}>
      <Img src={staticFile('ink/cards/ep04-copy-mistake.png')} style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '50% 60%', transform: `translateX(${-270 * lens}px) scale(${ramp(f, from, from + 70, 1.02, 1.08, Easing.linear)})`}}/>
      {lens > 0 && <>
        <Svg>
          <path d="M762 640 L1345 345 M762 690 L1345 845" stroke={INK} strokeWidth={7}/>
          <g transform={`translate(1555 590) scale(${lens})`}>
            <circle r={330} fill={PAPER} stroke={INK} strokeWidth={15}/>
            {[-170, 130, 200].map((y, i) => <path key={y} d={`M${-210 + i * 14} ${y} q35 -24 70 0 t70 0 t70 0 t70 0 t70 0`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round"/>)}
          </g>
        </Svg>
        <At x={1555} y={560} s={lens}><Hand size={150}>August</Hand></At>
        <Svg><g transform={`translate(1655 590) scale(${pop(f, blot) * 1.15})`} fill={INK}><path d={BLOT}/><circle cx={132} cy={-62} r={18}/><circle cx={-128} cy={70} r={14}/><circle cx={96} cy={96} r={11}/></g></Svg>
      </>}
    </AbsoluteFill>
  );
};

const B6: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), rew = t(0.42), flip = t(0.95), town = t(1.84), year = t(2.64), autumn = t(4.4), aug = t(5.9), strike = t(6.9), monk = t(7.6);
  if (f >= monk) return <Monk f={f} from={monk} lensAt={t(8.55)} blot={t(9.02)}/>;
  const bookIn = soft(f, aug);
  return (
    <Card look={look} colour="#f6c667">
      {f >= autumn - 4 && <Svg><g opacity={ramp(f, autumn - 4, autumn + 4)}>{Array.from({length: 15}, (_, i) => <Leaf key={i} i={i} f={f}/>)}</g></Svg>}
      <AbsoluteFill style={{transform: `rotate(${wob(f, 0.3)}deg)`}}>
        <Page>
          {f >= town && <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', transform: `scale(${pop(f, town)})`}}><Hand size={96}>Pompeii</Hand></div>}
          {f >= year && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 90, transform: `scale(${slam(f, year, 1.7)})`}}><Marker size={330} color={RED}>79 AD</Marker></div>}
        </Page>
        {f < flip + 11 && <Page flip={ramp(f, flip, flip + 11, 0, 1, Easing.in(Easing.quad))}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Pic n="column" h={540}/></div>
        </Page>}
        <Svg>
          <rect x={PAGE.x - PAGE.w / 2 - 26} y={PAGE.top - 100} width={PAGE.w + 52} height={124} rx={18} fill="#9a5a32" stroke={INK} strokeWidth={11}/>
          {RINGS.map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={26}/><path d={d} stroke="#b9bcc0" strokeWidth={11}/></g>)}
        </Svg>
      </AbsoluteFill>
      {f < town && <At x={1570} y={560} s={pop(f, rew)} r={-ramp(f, rew, flip + 14, 0, 720, Easing.inOut(Easing.cubic))}><Pic n="rewind_arrow" h={360}/></At>}
      {f >= autumn && f < aug && <At x={1500} y={520} s={pop(f, autumn)} r={-5}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Hand size={78}>probably</Hand><Marker size={210} color="#d9772b" line={18}>AUTUMN</Marker></div></At>}
      {f >= aug && <div style={{position: 'absolute', left: 1120 + (1 - bookIn) * 900, top: 330, width: 700, height: 500, transform: 'rotate(4deg)'}}>
        <svg width={700} height={500} style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeLinejoin="round">
          <path d="M-16 30 H716 V500 H-16 Z" fill="#3f6f8f" strokeWidth={11}/>
          <path d="M350 26 C250 -20 110 -16 10 6 V462 C110 440 250 436 350 482 C450 436 590 440 690 462 V6 C590 -16 450 -20 350 26 Z" fill="#fff" strokeWidth={10}/>
          <path d="M350 26 V482" strokeWidth={8}/>
          {[110, 170, 230, 290, 350].map((y) => <path key={y} d={`M58 ${y} q32 -12 64 0 t64 0 t64 0 t50 0`} fill="none" stroke="#9c968c" strokeWidth={8} strokeLinecap="round"/>)}
        </svg>
        <div style={{position: 'absolute', left: 440, top: 60}}><Pic n="sun" h={150}/></div>
        <div style={{position: 'absolute', left: 372, top: 236}}><Marker size={94}>AUGUST</Marker></div>
        <svg width={700} height={500} style={{position: 'absolute', overflow: 'visible'}}><Draw d="M362 318 L684 254" p={ramp(f, strike, strike + 6)} w={26} c={RED}/></svg>
      </div>}
    </Card>
  );
};

// b7: "two things. Why so many people don't run. / And why grown adults are tying pillows to their heads."
const Frame: React.FC<{x: number; s: number; children?: React.ReactNode}> = ({x, s, children}) => (
  <div style={{position: 'absolute', left: x - 420, top: 170, width: 840, height: 760, transform: `scale(${s})`}}>
    <svg width={840} height={760} style={{position: 'absolute', overflow: 'visible'}}><path d="M420 -120 L180 4 M420 -120 L660 4" stroke={INK} strokeWidth={7}/><circle cx={420} cy={-122} r={14} fill={INK}/></svg>
    <div style={{position: 'absolute', inset: 0, background: '#b0703c', border: `10px solid ${INK}`, borderRadius: 14}}/>
    <div style={{position: 'absolute', inset: 46, background: '#fffaf0', border: `8px solid ${INK}`, overflow: 'hidden'}}>{children}</div>
  </div>
);
const FLOOR = {position: 'absolute', left: -20, right: -20, height: 300, background: '#d8c79c', borderTop: `8px solid ${INK}`} as const;
/** A small stone that drops on a pillow at height `lid` and bounces off. */
const bounceY = (f: number, i: number, lid: number) => {
  const k = f / 13 + i * 0.37, p = k - Math.floor(k), hit = 0.6;
  return p < hit ? -40 + (p / hit) ** 2 * (lid + 40) : lid - Math.sin((p - hit) / (1 - hit) * Math.PI * 0.8) * 70;
};
const B7: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), two = t(1.32), one = t(2.54), run = t(4.1), second = t(5.14), adults = t(6.98), pill = t(9.22), heads = t(10.0);
  const a = soft(f, one) * (1 - ramp(f, second, second + 10)), b = soft(f, second);
  return (
    <Card look={look} colour="#b9cfa4">
      <Frame x={490} s={1 + 0.05 * a - 0.04 * b}>
        {f < one ? <At x={366} y={326} s={pop(f, two - 4)}><Marker size={360} color="#b0703c">1</Marker></At> : <>
          <div style={{position: 'absolute', left: 150, top: 10 + (1 - soft(f, one)) * 600}}><Pic n="column" h={440}/></div>
          <div style={{...FLOOR, top: 520}}/>
          {['roman_bowl', 'you_stand', 'roman_point'].map((n, i) => <Person key={n} n={n} x={140 + i * 230} foot={640} h={i === 1 ? 350 : 330} s={pop(f, t(2.98) + i * 4)}/>)}
          {f >= run && <At x={620} y={140} s={pop(f, run)} r={8}><Marker size={280} color={RED} line={22}>?</Marker></At>}
        </>}
      </Frame>
      <Frame x={1430} s={1 + 0.05 * b}>
        {f < second ? <At x={366} y={326} s={pop(f, two + 2)}><Marker size={360} color="#b0703c">2</Marker></At> : <>
          <div style={{...FLOOR, top: 560}}/>
          {f < adults && <At x={366} y={270} s={pop(f, t(5.82))} r={-4}><Hand size={150}>tomorrow</Hand></At>}
          {['roman_bowl', 'roman_point'].map((n, i) => {
            const x = 190 + i * 350, at = pill + i * 5;
            return <React.Fragment key={n}>
              <Person n={n} x={x} foot={655} h={450} s={pop(f, adults + i * 5)} flip={i === 0}/>
              {f >= at && <At x={x - 35} y={ramp(f, at, at + 6, -160, 170, Easing.in(Easing.quad))}><Pic n="pillow" h={165}/></At>}
            </React.Fragment>;
          })}
          {f >= heads && [80, 155, 230, 430, 505, 580].map((x, i) => <At key={x} x={x} y={bounceY(f - heads, i, 80)} r={f * 9 + i * 50}><Pic n="pumice" h={46}/></At>)}
        </>}
      </Frame>
    </Card>
  );
};

// b8: "before sunrise, already at work. Two donkeys walk in circles / turning the millstones, grinding flour, all day, every day."
const B8: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), donkeys = t(2.94), real = t(4.9), label = t(5.8);
  if (f < real) return <Scene n="s13-bakery-dark" f={f} keys={[[0, 0.36, 0.55, 1.12], [donkeys - 6, 0.33, 0.55, 1.3], [donkeys + 14, 0.63, 0.42, 1.55], [real, 0.66, 0.42, 1.62]]}/>;
  return (
    <Card look={look} colour="#8c5a3a">
      <Print n="p14_millstones" w={1480} x={960} y={500} r={-1.6} s={ramp(f, real, real + 130, 1, 1.05, Easing.linear) * slam(f, real, 1.12)}/>
      {f >= label && <At x={1480} y={950} s={pop(f, label)} r={-3}><div style={{background: PAPER, border: `8px solid ${INK}`, padding: '8px 34px'}}><Hand size={66}>the real ones, Pompeii</Hand></div></At>}
    </Card>
  );
};

// b9: "Their whole job is walking in a circle. / Honestly? Same as my morning commute."
const RX = 640, RY = 235, CX = 960, CY = 690;
const Car: React.FC<{a: number; c: string; me?: boolean}> = ({a, c, me}) => {
  const near = (Math.sin(a) + 1) / 2, s = 0.72 + 0.4 * near, dir = Math.sin(a) > 0 ? 1 : -1;  // runs clockwise: left along the front
  return (
    <div style={{position: 'absolute', left: CX + RX * Math.cos(a), top: CY + RY * Math.sin(a), transform: `translate(-50%, -88%) scale(${s * dir}, ${s})`}}>
      {me && <div style={{position: 'absolute', left: 92, top: -86, width: 130, height: 128, overflow: 'hidden'}}><Img src={staticFile('ink/cast_card/today_sit.png')} style={{height: 250}}/></div>}
      <svg width={320} height={170} style={{overflow: 'visible', display: 'block', position: 'relative'}} stroke={INK} strokeLinejoin="round">
        <path d="M14 122 V82 C14 66 30 60 60 56 H250 C292 60 306 76 306 98 V122 Z" fill={c} strokeWidth={9}/>
        {!me && <path d="M76 56 L100 12 H204 L234 56 Z" fill="#dcebf0" strokeWidth={9}/>}
        <circle cx={26} cy={88} r={11} fill="#ffd84d" strokeWidth={5}/>
        {[82, 238].map((wx) => <g key={wx}><circle cx={wx} cy={124} r={32} fill="#4a4648" strokeWidth={8}/><circle cx={wx} cy={124} r={10} fill="#d9d5ca" stroke="none"/></g>)}
      </svg>
    </div>
  );
};
const B9: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), ring = t(1.32), same = t(3.6), commute = t(3.92);
  if (f < same - 6) return (
    <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: '50% 62%', transform: `scale(${ramp(f, 0, same, 1.06, 1.16, Easing.linear)}) translateY(${-Math.abs(Math.sin(f / 4)) * 5}px)`}}>
        <Img src={staticFile('ink/cards/ep04-donkey-mill.png')} style={{width: 1920, height: 1080}}/>
        <Svg><Draw d="M700 872 C1000 920 1560 860 1546 680 C1540 590 1380 520 1180 496 M1216 466 L1176 496 L1214 532" p={ramp(f, ring, t(2.5), 0, 1, Easing.inOut(Easing.quad))} w={17} c={RED}/></Svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
  const turn = (f - same) * 0.055;
  const cars = [{a: turn + 0.9, c: '#e0653f', me: true}, {a: turn + 2.9, c: '#5f8fa3'}, {a: turn + 4.9, c: '#e0a52e'}].sort((p, q) => Math.sin(p.a) - Math.sin(q.a));
  return (
    <Card look={look} colour="#f6c667">
      <Svg>
        <ellipse cx={CX} cy={CY} rx={RX + 150} ry={RY + 88} fill="#8b878a" stroke={INK} strokeWidth={10}/>
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="46 34"/>
        <ellipse cx={CX} cy={CY - 6} rx={RX - 170} ry={RY - 82} fill="#8fae4b" stroke={INK} strokeWidth={10}/>
      </Svg>
      {cars.filter((c) => Math.sin(c.a) <= 0).map((c) => <Car key={c.c} {...c}/>)}
      <At x={CX} y={CY - 110}><Pic n="pine_tree" h={300}/></At>
      {cars.filter((c) => Math.sin(c.a) > 0).map((c) => <Car key={c.c} {...c}/>)}
      {f >= same && <At x={530} y={180} s={slam(f, same)} r={-4}><Marker size={270} color={RED} line={24}>SAME.</Marker></At>}
      {f >= commute && <At x={1370} y={190} s={pop(f, commute)} r={2}><Hand size={92}>my morning commute</Hand></At>}
    </Card>
  );
};

// b10: "The floor shivers under your feet. Just a little. / The cups on the shelf rattle."
const B10: React.FC<P> = () => {
  const f = useCurrentFrame(), hit = t(0.72), cups = t(2.9), rattle = t(3.76);
  return <Scene n="s17-cups-shelf" f={f} move={`${shake(f, hit, 13, 34)} ${shake(f, rattle, 9, 30)}`} keys={[[0, 0.4, 0.6, 1.2], [cups - 1, 0.36, 0.62, 1.34], [cups, 0.88, 0.3, 1.9], [t(4.6), 0.9, 0.28, 2.15]]}/>;
};

const CARDS: [Beat, React.FC<P>, Beat][] = [ // [first beat, picture, beat that ends it]
  ['b1', B1, 'b2'], ['b2', B2, 'b3'], ['b3', B3, 'b4'], ['b4', B4, 'b6'], ['b6', B6, 'b7'], ['b7', B7, 'b8'], ['b8', B8, 'b9'], ['b9', B9, 'b10'], ['b10', B10, 'b11'],
];
const VOICES: Beat[] = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10'];
export const MINUTE1_FRAMES = beatAt('b11');

type Hit = [Beat, string, number, ...number[]]; // [beat, file, volume, seconds inside the beat...]
const HITS: Hit[] = [
  ['b1', 'slam_thud', 0.55, 0.35, 3.74], ['b1', 'pop', 0.35, 0.72], ['b1', 'whoosh', 0.3, 1.9],
  ['b2', 'whoosh', 0.4, 0.34], ['b2', 'slam_thud', 0.4, 0.48], ['b3', 'slam_thud', 0.5, 1.1],
  ['b4', 'slam_thud', 0.4, 1.2, 2.66, 3.0, 3.44], ['b4', 'swish', 0.45, 1.5], ['b4', 'pop', 0.35, 4.0, 4.1, 4.2], ['b4', 'whoosh', 0.3, 5.1], ['b4', 'slam_thud', 0.6, 6.2],
  ['b5', 'tick', 0.35, 0.27, 0.5, 0.73, 0.97, 1.2, 1.43], ['b5', 'pop', 0.4, 1.7],
  ['b6', 'whoosh', 0.4, 0.42], ['b6', 'swish', 0.45, 1.0, 5.9, 6.9], ['b6', 'pop', 0.35, 1.84, 4.4, 8.55], ['b6', 'slam_thud', 0.4, 2.74, 9.02],
  ['b7', 'pop', 0.35, 1.2, 1.35, 4.1, 6.98], ['b7', 'swish', 0.35, 2.54, 5.14], ['b7', 'slam_thud', 0.3, 9.42, 9.58], ['b7', 'tick', 0.4, 10.2, 10.4, 10.6],
  ['b8', 'swish', 0.4, 4.9], ['b8', 'pop', 0.3, 5.8], ['b9', 'swish', 0.3, 1.32], ['b9', 'slam_thud', 0.45, 3.7], ['b9', 'pop', 0.35, 3.92],
  ['b10', 'tick', 0.45, 3.76, 3.86, 3.96, 4.06, 4.16],
];
const SFX_TAIL = 45;

export const Minute1: React.FC<P> = ({look}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    {CARDS.map(([b, C, end]) => <Sequence key={b} from={beatAt(b)} durationInFrames={beatAt(end) - beatAt(b)}><C look={look}/></Sequence>)}
    {VOICES.map((b) => <Sequence key={b} from={beatAt(b)}><Audio src={staticFile(`vo/${b}.wav`)}/></Sequence>)}
    {HITS.flatMap(([b, n, v, ...secs]) => secs.map((s) => <Sequence key={`${b}-${n}-${s}`} from={beatAt(b) + t(s)} durationInFrames={SFX_TAIL}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v}/></Sequence>))}
  </AbsoluteFill>
);
