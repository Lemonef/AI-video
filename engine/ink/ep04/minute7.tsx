// ep04 minute 7: b59-b71. The night, the last morning, the cloud. Quiet: few words on screen, almost no sound effects.
import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, soft, Svg, t} from '../compositions/BuildCardProof';
import {Card, Person, Scene, Seated, since, Tag} from './kit';
import {BOATHOUSE_CARDS, BOATHOUSE_HITS} from './boathouse';
import {Lamp, LAMP, lampX, OUT} from './minute6';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

const NIGHT = '#17151a', BONE = '#e9e2d4';
const inOut = Easing.inOut(Easing.cubic);

// b59: "Okay. If the roof holds to morning, we walk out at sunrise. Easy."
const B59: React.FC<P> = () => {
  const f = useCurrentFrame();
  return <Scene n="s116-lamp-sit" f={f} keys={[[0, 0.5, 0.5, 1.04], [t(4.5), 0.56, 0.6, 1.55]]}/>;
};

// b60: "If you're still in Pompeii by now, you've got a few hours left. / And you don't know it."
const B60: React.FC<P> = () => {
  const f = useCurrentFrame(), few = t(2.5);
  return (
    <AbsoluteFill>
      <Scene n="s118-night-heap" f={f} keys={[[0, 0.62, 0.4, 1.3], [t(3.6), 0.5, 0.5, 1.04], [t(5.9), 0.42, 0.52, 1.25]]}/>
      {f >= few && <At x={1240} y={170} o={ramp(f, few, few + 10)}><Marker size={150} color="#fff" line={22}>A FEW HOURS LEFT</Marker></At>}
    </AbsoluteFill>
  );
};

// b61-b63, one picture: "Early the next morning, the ground trembles again. / Same little shiver as yesterday at the oven. You barely notice. / But this time it isn't the earth."
const B61: React.FC<P> = () => {
  const f = useCurrentFrame(), tremble = t(1.8), cups = since('b61', 'b62', 0), but = since('b61', 'b63', 0.1), earth = since('b61', 'b63', 1.14), end = since('b61', 'b64', 0);
  const small = f >= cups && f < but ? `translate(${Math.sin(f * 2.2) * 2.5}px, 0px)` : '';
  return <Scene n="s119-dawn-cups" f={f} move={`${shake(f, tremble, 9, 26)} ${small}`} keys={[[0, 0.5, 0.5, 1.03], [tremble, 0.5, 0.48, 1.1], [cups + 4, 0.6, 0.3, 2.2], [but, 0.6, 0.3, 2.35], [earth + 8, 0.82, 0.27, 2.6], [end, 0.82, 0.27, 3.5]]}/>;
};

// b64: "A cloud."
const B64: React.FC<P> = () => {
  const f = useCurrentFrame(), at = t(0.8);
  return <AbsoluteFill style={{background: NIGHT}}>{f >= at && <At x={960} y={540} o={ramp(f, at, at + 4)}><Marker size={330} color="#fff">A CLOUD.</Marker></At>}</AbsoluteFill>;
};

// b65-b67, one picture: "Hot gas. And ash. / Rolling down the mountain. Faster than anyone can run. / Hot enough to kill in moments."
const PUFFS: [number, number, number][] = [[0, -60, 150], [-90, 90, 170], [-170, -190, 190], [-230, 30, 200], [-340, -330, 220], [-400, -110, 230], [-420, 130, 210], [-560, -460, 240], [-600, -240, 250], [-640, 10, 240]];
// the body behind the front: scattered puffs of different sizes, long enough that its back end never enters the picture
const rnd = (n: number) => { const v = Math.sin(n * 91.7 + 13.1) * 43758.5; return v - Math.floor(v); };
const BODY: [number, number, number][] = Array.from({length: 125}, (_, i): [number, number, number] => [-430 - 27 * i + 150 * (rnd(i) - 0.5), -130 + 1330 * ((i * 0.382 + 0.3 * rnd(i + 200)) % 1), 130 + 150 * rnd(i + 400)]).sort((a, b) => rnd(a[0]) - rnd(b[0]));
/** Billows: one ink outline around everything, then puff over puff, flat, with one dark shadow edge like the smoke in the drawn scenes. */
const Billow: React.FC<{puffs: [number, number, number][]}> = ({puffs}) => (
  <g>
    {puffs.map(([x, y, q], i) => <circle key={`o${i}`} cx={x} cy={y} r={q + 9} fill={INK}/>)}
    <rect x={Math.min(...puffs.map((c) => c[0]))} y={-100} width={Math.max(...puffs.map((c) => c[0])) - Math.min(...puffs.map((c) => c[0])) - 620} height={1300} fill="#332e36"/>
    {puffs.map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q} fill="#332e36"/><circle cx={x - q * 0.09} cy={y - q * 0.12} r={q * 0.86} fill={['#57515f', '#4f4957', '#5f5867'][i % 3]}/></g>)}
  </g>
);
const ROAD = 860;
const B65: React.FC<P> = () => {
  const f = useCurrentFrame(), faster = since('b65', 'b66', 1.3), can = since('b65', 'b66', 2.5), hot = since('b65', 'b67', 0);
  if (f < faster) return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/b66_real_hot_cloud.jpg')} style={{position: 'absolute', width: 1920, top: -100, transformOrigin: '60% 55%', transform: `scale(${ramp(f, 0, faster, 1, 1.12, Easing.linear)})`}}/>
      <At x={610} y={985} r={-1.5}><Tag size={60}>not Vesuvius: Mayon, Philippines, 1984</Tag></At>
    </AbsoluteFill>
  );
  const front = ramp(f, faster, hot + 6, -100, 2500, Easing.in(Easing.quad)), runner = ramp(f, faster, hot, 760, 1130, Easing.linear);
  const dark = ramp(f, hot, hot + 14), heat = ramp(f, hot, hot + 20) * (0.5 + 0.14 * Math.sin(f / 5));
  return (
    <AbsoluteFill style={{background: '#6a5d66', overflow: 'hidden'}}>
      <Svg><path d={`M-40 ${ROAD} H1960`} stroke={BONE} strokeWidth={9}/></Svg>
      {f < can + 14 && <Person n="you_run" x={runner} foot={ROAD + 4 - Math.abs(Math.sin(f / 2)) * 16} h={360}/>}
      <Svg>
<Billow puffs={[...BODY.map(([dx, y, q], i): [number, number, number] => [front + dx + 10 * Math.sin(f / 6 + i), y + 12 * Math.cos(f / 5 + i * 2), q]), ...PUFFS.map(([dx, dy, q], i): [number, number, number] => [front + dx, 560 + dy + 14 * Math.sin(f / 4 + i), q])]}/>
      </Svg>
      {dark > 0 && <AbsoluteFill style={{background: NIGHT, opacity: 0.8 * dark}}/>}
      {heat > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 70% at 50% 60%, rgba(255,110,40,${heat}), rgba(255,110,40,0) 100%)`}}/>}
    </AbsoluteFill>
  );
};

// b68: "And then. Silence."  One small lamp, then nothing.
const B68: React.FC<P> = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: NIGHT}}><Lamp x={960} y={560} h={170} f={f} i={0} out={ramp(f, t(0.56), t(1.1), 0, 1, Easing.linear)}/><AbsoluteFill style={{background: NIGHT, opacity: ramp(f, t(1.0), t(2.0))}}/></AbsoluteFill>;
};

// b69: "Six in ten of the dead in Pompeii were caught by these clouds. / Some were still indoors. / Some were finally running."
const B69: React.FC<P> = () => {
  const f = useCurrentFrame(), six = t(0.56), label = t(1.9), indoors = t(4.96), running = t(6.46);
  const box = (a: number, b: number, p: number, o: number) => {
    const l = lampX(a) - 84, r = lampX(b) + 84, top = LAMP.y - 110;
    return <g opacity={o}><Draw d={`M${l - 24} ${top} L${(l + r) / 2} ${top - 90} L${r + 24} ${top}`} p={p} w={16} c={BONE}/><Draw d={`M${l} ${top} V${LAMP.y + 90} H${r} V${top}`} p={p} w={16} c={BONE}/></g>;
  };
  return (
    <AbsoluteFill style={{background: NIGHT, overflow: 'hidden'}}>
      {Array.from({length: 10}, (_, i) => <Lamp key={i} i={i} f={f} x={lampX(i)} y={LAMP.y} h={LAMP.h} out={i < OUT ? 1 : ramp(f, six + 4 + (i - OUT) * 9, six + 14 + (i - OUT) * 9, 0, 1, Easing.linear)}/>)}
      <Svg>{box(0, OUT - 1, 1, 0.3)}{box(OUT, 6, ramp(f, indoors, indoors + 18), 1)}
        <Draw d={`M${lampX(7) - 70} ${LAMP.y + 100} H${lampX(9) + 90}`} p={ramp(f, running, running + 14)} w={16} c={BONE}/>
        {[0, 1, 2].map((i) => <React.Fragment key={i}>{[-26, 4, 34].map((dy) => <Draw key={dy} d={`M${lampX(7 + i) - 74} ${LAMP.y + dy} h-26`} p={ramp(f, running + 6 + i * 4, running + 14 + i * 4)} w={9} c={BONE}/>)}</React.Fragment>)}
      </Svg>
      {f >= label && <At x={(lampX(OUT) + lampX(9)) / 2} y={280} o={ramp(f, label, label + 8)}><Marker size={190} color="#ffb45c">6 IN 10</Marker></At>}
      {f >= indoors && <At x={lampX(5)} y={860} o={ramp(f, indoors, indoors + 10)}><Hand size={84} color={BONE}>indoors</Hand></At>}
      {f >= running && <At x={lampX(8)} y={860} o={ramp(f, running, running + 10)}><Hand size={84} color={BONE}>running</Hand></At>}
    </AbsoluteFill>
  );
};

// b70: "Look at the room you're in right now. / Now imagine the air in it turning hot enough to kill. / All at once."
const B70: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), room = t(0.9), turning = t(4.1), all = t(6.45), floor = 900;
  const red = 0.62 * ramp(f, turning, all, 0, 1, Easing.in(Easing.quad)) + 0.3 * ramp(f, all, all + 4);
  return (
    <Card look={look} colour="#b9c9c4">
      <AbsoluteFill style={{transform: `scale(${ramp(f, 0, t(8.3), 1, 1.12, Easing.linear)})`}}>
        <Svg>
          <Draw d={`M-60 ${floor} H1980`} p={ramp(f, 0, 14)} w={10}/>
          <Draw d="M1390 180 H1730 V480 H1390 Z M1560 180 V480 M1390 330 H1730" p={ramp(f, room + 10, room + 26)} w={10}/>
          <Draw d="M240 200 H520 V400 H240 Z M240 350 L330 280 L400 340 L450 300 L520 360" p={ramp(f, room + 16, room + 32)} w={10}/>
        </Svg>
        <At x={960} y={floor - 178} s={0.7 + 0.3 * soft(f, 6)} o={ramp(f, 4, 12)}><Pic n="sofa" h={470}/></At>
        <At x={1590} y={floor - 245} s={0.7 + 0.3 * soft(f, room)} o={ramp(f, room, room + 8)}><Pic n="floor_lamp" h={560}/></At>
        <Seated n="today_sit" x={960} seat={floor - 142} floor={floor + 36} h={480} s={0.85 + 0.15 * soft(f, room + 4)}/>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#b3201c', mixBlendMode: 'multiply', opacity: Math.min(1, red)}}/>
      {f >= all && <AbsoluteFill style={{background: '#2a0706', opacity: 0.55 * ramp(f, all, all + 20)}}/>}
      <AbsoluteFill style={{background: '#0e0d12', opacity: ramp(f, since('b70', 'b71', -0.75), since('b70', 'b71', 0), 0, 1, Easing.linear)}}/>{/* into the black of b71, no hard jump (Zen 12-13) */}
    </Card>
  );
};

// b71: "So close. That's the part that gets me. / Sunrise was the plan."  The light starts and never comes up.
const B71: React.FC<P> = () => {
  const f = useCurrentFrame(), sun = t(3.8);
  const p = ramp(f, 0, sun, 0.1, 1, Easing.inOut(Easing.quad)) * (1 - 0.75 * ramp(f, t(4.5), t(5.5), 0, 1, inOut));
  return (
    <AbsoluteFill style={{background: '#0e0d12', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 62% 46% at 60% 72%, rgba(255,166,84,${0.95 * p}), rgba(214,84,60,${0.45 * p}) 45%, rgba(14,13,18,0) 100%)`}}/>
      <Svg>
        <circle cx={1150} cy={ramp(f, 0, sun, 960, 872)} r={110} fill="#ffd98a" opacity={p}/>
        <path d="M-40 800 C200 786 320 742 470 690 L520 650 L600 650 L650 692 C800 748 960 790 1960 772 V1120 H-40 Z" fill="#0a090d"/>
        <path d="M-40 800 C200 786 320 742 470 690 L520 650 L600 650 L650 692 C800 748 960 790 1960 772" fill="none" stroke="#ffb45c" strokeWidth={8} opacity={p}/>
      </Svg>
    </AbsoluteFill>
  );
};

const cards: CardRow[] = [
  ['b59', B59, 'b60'], ['b60', B60, 'b60a'], ...BOATHOUSE_CARDS, ['b61', B61, 'b64'], ['b64', B64, 'b65'], ['b65', B65, 'b68'], ['b68', B68, 'b69'], ['b69', B69, 'b70'], ['b70', B70, 'b71'], ['b71', B71, 'b72'],
];
const hits: Hit[] = [
  ...BOATHOUSE_HITS,
  ['b61', 'tick', 0.35, 1.85, 2.05, 2.25, 2.45], ['b62', 'tick', 0.25, 0.6, 0.85, 1.1], ['b66', 'whoosh', 0.45, 1.5],
];
export const MINUTE7: Part = {cards, hits};
