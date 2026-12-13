// ep04 minute 2: b11-b20. Quiz, washing line, warning sign and wall come from BuildCardProof (Zen saw them 2026-12-12); real photos added.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, QuizShow, ramp, shake, slam, soft, Svg, t, TheWall, WarningSign, WashingLine} from '../compositions/BuildCardProof';
import {Card, PAPER, Person, Print, RED, Scene, Seated, Tag} from './kit';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

// b11: "Again? That's the third time this week."  Two old chalk marks under the shelf, the third one is drawn now.
const B11: React.FC<P> = () => {
  const f = useCurrentFrame(), third = t(1.62);
  return (
    <Scene n="s18-cups-tip" f={f} move={shake(f, 0, 12, 24)} keys={[[0, 0.82, 0.36, 1.75], [t(1.3), 0.8, 0.38, 1.85], [third, 0.7, 0.56, 2.0], [t(3.4), 0.69, 0.58, 2.2]]}>
      <Svg>
        <Draw d="M1216 640 L1208 728" p={1} w={13} c="#f3ead6"/><Draw d="M1258 636 L1254 730" p={1} w={13} c="#f3ead6"/>
        <Draw d="M1304 634 L1294 732" p={ramp(f, third, third + 8)} w={15} c="#ffd84d"/>
      </Svg>
    </Scene>
  );
};

// b12: "Nobody looks up. Nobody stops kneading. / Because here, the ground shakes so often that nobody bothers."
const B12: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), real = t(3.1), shakes = t(4.28), meh = t(5.72);
  if (f < real) return <Scene n="s21-street-work" f={f} keys={[[0, 0.5, 0.5, 1.05], [t(1.5), 0.45, 0.55, 1.15], [t(1.84), 0.2, 0.62, 1.55], [real, 0.2, 0.6, 1.65]]}/>;
  return (
    <Card look={look} colour="#b9cfa4">
      <div style={{position: 'absolute', inset: 0, transform: `${shake(f, shakes, 15, 26)} ${shake(f, t(4.94), 11, 20)}`}}>
        <Print n="b12_street" w={1180} x={760} y={500} r={-2} s={slam(f, real, 1.12)}/>
        <At x={520} y={935} s={pop(f, t(3.5))} r={-2}><Tag>real Pompeii street</Tag></At>
      </div>
      {f >= real + 6 && <Person n={f < meh ? 'you_stand' : 'you_shrug'} x={1640} foot={1010} h={f < meh ? 640 : 642} s={pop(f, real + 6)}/>}
    </Card>
  );
};

// b13: the quiz, with the real fountain and the real baths on the tiles
const B13: React.FC<P> = () => <QuizShow photos/>;

// b14: "Time's up. Eleven to twenty thousand people. Small. / But it's got more street food than my entire neighbourhood."
const B14: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), num = t(3.28), to = t(3.9), people = t(4.66), small = t(5.4), food = t(6.0), street = t(6.9), mine = t(7.64);
  if (f >= food) return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      <Img src={staticFile('ink/photos/p23_thermopolium.jpg')} style={{position: 'absolute', width: 1920, height: 1440, top: -230, transformOrigin: '35% 55%', transform: `scale(${ramp(f, food, t(9.2), 1, 1.1, Easing.linear)})`}}/>
      <At x={470} y={930} s={pop(f, street)} r={-3}><Tag size={78}>a real food counter</Tag></At>
      {f >= mine && <At x={1560} y={300} s={pop(f, mine)} r={5}><div style={{background: PAPER, border: `9px solid ${INK}`, padding: '26px 40px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}><Pic n="menu_sign" h={300}/><Hand size={64}>my street: 1</Hand></div></At>}
    </AbsoluteFill>
  );
  const shrink = soft(f, small), ring = f < t(1.9) ? Math.sin(f * 1.6) * 9 : 0;
  return (
    <Card look={look} colour="#4f9d69" keep>
      {f < t(1.96) && <At x={960} y={510} s={pop(f, t(0.3))} r={ring}><Pic n="stopwatch" h={660} die/></At>}
      {f >= t(1.96) && <>
        <Svg><path d="M-20 930 H1940" stroke={INK} strokeWidth={10}/></Svg>
        <div style={{position: 'absolute', left: 160, top: 932 - 1600 * 295 / 1555, width: 1600, transformOrigin: '50% 100%', transform: `translateY(${(1 - soft(f, t(1.96))) * 420}px) scale(${interpolate(shrink, [0, 1], [1, 0.2])})`}}><Img src={staticFile('ink/stickers/town_row.png')} style={{width: 1600, display: 'block'}}/></div>
        {f >= num && <At x={960} y={280 - 60 * shrink} s={slam(f, num)}><Marker size={250} color={PAPER} line={26}>{f < to ? '11,000' : '11,000 - 20,000'}</Marker></At>}
        {f >= people && <At x={960} y={495 - 60 * shrink} s={pop(f, people)}><Hand size={96}>people (best estimates)</Hand></At>}
        {f >= small && <At x={1500} y={790} s={slam(f, small)} r={-5}><Marker size={190} color="#ffd84d" line={24}>SMALL.</Marker></At>}
      </>}
    </Card>
  );
};

// b15: "Roman fast food. No drive-through. But honestly, close."
const B15: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), counter = 1, eat = t(0.95), sign = t(1.6), no = t(2.2), close = t(3.36);
  const roll = ramp(f, t(1.5), no + 4, -420, 1010, Easing.out(Easing.quad)), rolling = f < no + 4;
  return (
    <Card look={look} colour="#9fc6d6">
      <Svg><path d="M-20 660 H1940" stroke={INK} strokeWidth={8}/><path d="M-20 1000 H1940" stroke={INK} strokeWidth={10}/></Svg>
      <At x={470} y={500} s={pop(f, counter)}><Pic n="food_counter" h={360}/></At>
      {f >= eat && <Person n="roman_bowl" x={880} foot={664} h={430} s={pop(f, eat)}/>}
      <At x={roll} y={835 - (rolling ? Math.abs(Math.sin(f / 2.2)) * 12 : 0)}><Pic n="chariot" h={380}/></At>
      {f >= sign && <At x={1600} y={690} s={pop(f, sign)}><Pic n="menu_sign" h={640}/></At>}
      <Svg><Draw d="M1400 400 L1800 790" p={ramp(f, no, no + 4)} w={50} c={RED}/><Draw d="M1800 400 L1400 790" p={ramp(f, no + 4, no + 8)} w={50} c={RED}/></Svg>
      {f >= close && <At x={1290} y={120} s={slam(f, close)} r={-3}><Marker size={180} color="#ffd84d" line={26}>CLOSE ENOUGH</Marker></At>}
    </Card>
  );
};

// b16: the real laundry first, then the washing line takes over
const B16: React.FC<P> = () => {
  const f = useCurrentFrame(), away = t(1.36);
  return (
    <AbsoluteFill>
      <WashingLine/>
      {f < away + 12 && <At x={960} y={540 + ramp(f, away, away + 11, 0, -1250, Easing.in(Easing.quad))} s={slam(f, 0, 1.2)} r={-1.5}>
        <div style={{position: 'relative', width: 1640, height: 840}}><Print n="p29_fullonica" w={1540} x={820} y={420} r={0} s={1}/><At x={1290} y={830} s={pop(f, 8)} r={-2}><Tag>a real Roman laundry, Pompeii</Tag></At></div>
      </At>}
    </AbsoluteFill>
  );
};

// b17: the warning sign, loud; then the same line again as a slow scared whisper (cut at 2.4 s = before WarningSign flips to its second look): the sign is gone, it is only you and the jar, and it gets dark around you
const B17: React.FC<P> = () => {
  const f = useCurrentFrame(), who = t(2.4), end = t(6.8);
  if (f < who) return <WarningSign/>;
  const dark = ramp(f, who, t(5.2), 0.25, 0.9, Easing.linear);
  return (
    <AbsoluteFill>
      <Scene n="s33-jar-stare" f={f} keys={[[who, 0.62, 0.5, 1.25], [end, 0.66, 0.5, 1.75]]}/>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 62% 68% at 50% 50%, rgba(12,10,16,0) 45%, rgba(12,10,16,${dark}) 100%)`}}/>
    </AbsoluteFill>
  );
};

// b18: "dinner tonight comes with garum. A sauce made of fermented fish guts. Everybody loves it."
const JAR = {x: 960, mouth: 420};
const Drop: React.FC<{n: string; h: number; at: number; f: number; x?: number; r?: number}> = ({n, h, at, f, x = 0, r = 0}) => {
  if (f < at || f > at + 13) return null;
  const k = (f - at) / 13;
  return <At x={JAR.x + x * (1 - k)} y={-160 + k * k * (JAR.mouth + 190)} s={1 - 0.35 * k} r={r + k * 120}><Pic n={n} h={h}/></At>;
};
const Heart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 46 C-70 0 -56 -56 -22 -50 C-8 -48 0 -34 0 -28 C0 -34 8 -48 22 -50 C56 -56 70 0 0 46 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round"/>;
const B18: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), jar = 1, name = t(1.7), salt = t(2.48), ferment = t(3.2), fish = t(3.6), love = t(4.86);
  const kick = [salt + 13, fish + 13, fish + 20, fish + 27].reduce((v, at) => v + (f < at ? 0 : Math.exp(-(f - at) / 4) * 0.07), 0);
  const smell = ramp(f, ferment, ferment + 10);
  return (
    <Card look={look} colour="#c7d08b">
      <Svg>
        <path d="M-20 900 H1940 V1100 H-20 Z" fill="#b98550" stroke={INK} strokeWidth={10}/>
        {smell > 0 && [-150, 0, 150].map((dx, i) => <path key={dx} d={`M${JAR.x + dx} 380 q${36 * Math.sin(f / 7 + i)} -60 0 -120 q${-36 * Math.sin(f / 7 + i)} -60 0 -120`} fill="none" stroke="#6c8a2e" strokeWidth={17} strokeLinecap="round" opacity={smell * (f < love ? 1 : 0.5)}/>)}
      </Svg>
      <Drop n="salt" h={190} at={salt} f={f} x={-260}/>
      {[0, 7, 14].map((d, i) => <Drop key={d} n="fish" h={200} at={fish + d} f={f} x={[240, -280, 160][i]} r={[30, -60, 90][i]}/>)}
      <div style={{position: 'absolute', left: JAR.x, top: 930, transform: `translate(-50%, -100%) scale(${pop(f, jar) * (1 + kick)}, ${pop(f, jar) * (1 - kick)})`, transformOrigin: '50% 100%'}}><Pic n="jar" h={570}/></div>
      {f >= ferment && f < love && <At x={1590} y={290} s={pop(f, ferment)} r={f * 1.5}><Pic n="sun" h={330}/></At>}
      {f >= name && <At x={JAR.x} y={720} s={slam(f, name, 1.8)} r={-4}><div style={{background: PAPER, border: `9px solid ${INK}`, padding: '2px 26px'}}><Marker size={120}>GARUM</Marker></div></At>}
      {f >= ferment && f < love && <At x={380} y={330} s={pop(f, t(4.08))} r={-6}><Marker size={150} color="#6c8a2e" line={20}>FISH GUTS</Marker></At>}
      {f >= love && <>
        <Person n="roman_bowl" x={420} foot={1010} h={620} s={pop(f, love)} flip/>
        <Person n="roman_bowl" x={1500} foot={1010} h={620} s={pop(f, love + 4)}/>
        <Person n="you_adore" x={1770} foot={1030} h={660} s={pop(f, love + 8)}/>
        <Svg>{[[560, 260, 0], [960, 150, 5], [1330, 250, 9], [250, 330, 12], [1640, 190, 15]].map(([x, y, d]) => <Heart key={x} x={x} y={y - (f - love) * 0.8} s={pop(f, love + d) * 1.2}/>)}</Svg>
      </>}
    </Card>
  );
};

// b19: the scratched wall, with a real one held up before the quote starts
const B19: React.FC<P> = () => {
  const f = useCurrentFrame(), show = t(1.1), away = t(2.5);
  return (
    <AbsoluteFill>
      <TheWall/>
      {f >= show && f < away + 9 && <At x={960} y={520 + ramp(f, away, away + 9, 0, 1250, Easing.in(Easing.quad))} s={pop(f, show)} r={3}>
        <div style={{position: 'relative', width: 1080, height: 860}}><Print n="b19_real_graffiti" w={960} x={540} y={400} r={0} s={1}/><At x={720} y={815} r={-3}><Tag>a real one</Tag></At></div>
      </At>}
    </AbsoluteFill>
  );
};

// b20: "Two thousand years later, still the most relatable sentence in Latin."
const Bubble: React.FC<{x: number; y: number; s: number; tail: 1 | -1}> = ({x, y, s, tail}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`}}>
    <svg width={520} height={190} style={{position: 'absolute', overflow: 'visible'}}><path d={`M40 0 H480 Q520 0 520 40 V150 Q520 190 480 190 H${260 + 60} L${260 - tail * 70} 262 L${260 - 30} 190 H40 Q0 190 0 150 V40 Q0 0 40 0 Z`} fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round"/></svg>
    <div style={{position: 'relative', width: 520, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Hand size={100}>so boring</Hand></div>
  </div>
);
const B20: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), years = t(0.24), still = t(0.98), rel = t(1.68);
  return (
    <Card look={look} colour="#e8b7a0">
      <Svg><path d="M-20 940 H1940" stroke={INK} strokeWidth={10}/><Draw d="M560 690 H1330 M1276 636 L1332 690 L1276 744" p={ramp(f, 2, years + 10)} w={22} c={RED}/></Svg>
      <Person n="roman_point" x={330} foot={946} h={500}/>
      <div style={{position: 'absolute', left: 1430, top: 946 - 250}}><Pic n="stone_step" h={250}/></div>
      {f >= years && <Seated n="today_sit" x={1703} seat={744} floor={838} h={335} s={pop(f, years + 4)}/>}
      {f >= years && <At x={945} y={600} s={pop(f, years)}><Hand size={104}>2,000 years</Hand></At>}
      <Bubble x={420} y={290} s={pop(f, 1)} tail={1}/>
      {f >= still && <Bubble x={1560} y={290} s={pop(f, still)} tail={-1}/>}
      {f >= rel && <At x={930} y={825} s={slam(f, rel)} r={-3}><Marker size={150} color="#ffd84d" line={24}>RELATABLE.</Marker></At>}
    </Card>
  );
};

const ARRIVE = 12; // the washing line drops in over the card before it
const cards: CardRow[] = [
  ['b11', B11, 'b12'], ['b12', B12, 'b13'], ['b13', B13, 'b14'], ['b14', B14, 'b15'], ['b15', B15, 'b16', ARRIVE], ['b16', B16, 'b17', ARRIVE], ['b17', B17, 'b18'], ['b18', B18, 'b19'], ['b19', B19, 'b20'], ['b20', B20, 'b21'],
];
const hits: Hit[] = [
  ['b11', 'tick', 0.45, 0.05, 0.15, 0.25, 0.35], ['b11', 'swish', 0.45, 1.62], ['b12', 'swish', 0.35, 3.1], ['b12', 'slam_thud', 0.35, 4.28, 4.94], ['b12', 'pop', 0.35, 5.72],
  ['b13', 'slam_thud', 0.45, 0.1], ['b13', 'pop', 0.5, 0.35, 2.0, 3.14, 5.06, 6.9, 11.12, 12.06], ['b13', 'swish', 0.4, 1.6], ['b13', 'tick', 0.45, 7.1, 7.4, 7.7, 8.0, 12.6, 12.87, 13.13, 13.4], ['b13', 'whoosh', 0.4, 9.88],
  ['b14', 'pop', 0.45, 0.3, 4.66, 6.9, 7.64], ['b14', 'tick', 0.5, 0.5, 0.7, 0.9, 1.1, 1.3, 1.5], ['b14', 'whoosh', 0.3, 1.96], ['b14', 'slam_thud', 0.4, 3.45, 5.57], ['b14', 'swish', 0.35, 6.0],
  ['b15', 'pop', 0.4, 0.05, 0.95, 1.6], ['b15', 'whoosh', 0.3, 1.5], ['b15', 'swish', 0.45, 2.2, 2.34], ['b15', 'slam_thud', 0.4, 3.5],
  ['b16', 'whoosh', 0.4, 0.02, 1.4, 5.4], ['b16', 'pop', 0.45, 2.02, 2.72, 3.76, 8.46], ['b16', 'slam_thud', 0.7, 4.48], ['b16', 'swish', 0.35, 7.8],
  ['b17', 'slam_thud', 0.7, 0.14], ['b17', 'swish', 0.5, 1.24], ['b17', 'whoosh', 0.25, 2.4],
  ['b18', 'pop', 0.4, 0.05, 4.86, 5.0, 5.13], ['b18', 'slam_thud', 0.35, 1.87], ['b18', 'tick', 0.5, 2.9, 4.05, 4.28, 4.5], ['b18', 'pop', 0.35, 4.08],
  ['b19', 'pop', 0.4, 1.1], ['b19', 'swish', 0.35, 2.5], ['b19', 'slam_thud', 0.35, 5.58], ['b19', 'slam_thud', 0.8, 7.75], ['b19', 'slam_thud', 0.5, 7.9],
  ['b20', 'swish', 0.35, 0.1], ['b20', 'pop', 0.4, 0.4, 0.98], ['b20', 'slam_thud', 0.45, 1.85],
];
export const MINUTE2: Part = {cards, hits};
