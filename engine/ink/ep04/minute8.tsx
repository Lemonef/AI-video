// ep04 minute 8: b72-b84. What was found, why they stayed, the bread, the question to the viewer.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, slam, soft, Svg, t} from '../compositions/BuildCardProof';
import {BayMap, Card, coloured, Door, DOOR_FOOT, doorX, PAPER, Person, Print, RED, Scene, Seated, since, Tag, VESUVIUS} from './kit';
import type {CardProps as P, CardRow, Hit, Part} from './episode';

const inOut = Easing.inOut(Easing.cubic), linear = Easing.linear;
const hash = (n: number) => { const s = Math.sin(n * 71.3 + 5.1) * 43758.5; return s - Math.floor(s); };
const GREEN = '#63a84f', EARTH = '#d9b98c', HOLLOW = '#3a3234';
const SKY = (look: P['look'], c: string) => coloured(look) ? c : '#fff';

/** Ground cut open: grass on top, then layers of ash and stone. */
const TOP = 330;
const Layers: React.FC<{top?: number}> = ({top = TOP}) => (
  <g>
    <rect x={-60} y={top} width={2040} height={1200} fill="#b9b3ab"/>
    {[[0, 70, '#8a6a45'], [70, 120, '#a39c94'], [190, 90, '#c9c3ba'], [280, 150, '#aaa39b']].map(([y, h, c]) => <path key={y} d={`M-60 ${top + Number(y)} C400 ${top + Number(y) + 22} 900 ${top + Number(y) - 18} 1980 ${top + Number(y) + 12} V${top + Number(y) + Number(h)} H-60 Z`} fill={String(c)} stroke={INK} strokeWidth={6}/>)}
    {Array.from({length: 46}, (_, i) => <ellipse key={i} cx={hash(i) * 1920} cy={top + 110 + hash(i + 50) * 640} rx={9 + hash(i + 9) * 9} ry={7 + hash(i + 19) * 6} fill="#8d867e"/>)}
    <path d={`M-60 ${top} C400 ${top + 22} 900 ${top - 18} 1980 ${top + 12}`} fill="none" stroke="#5d8a3c" strokeWidth={26}/>
    <path d={`M-60 ${top - 13} C400 ${top + 9} 900 ${top - 31} 1980 ${top - 1}`} fill="none" stroke={INK} strokeWidth={7}/>
  </g>
);
/** Outline of the real cast in p137_cast.jpg (same pose as the photo that follows), drawn round its middle; no face. */
const BODY = 'M-47 -187 C-82 -170 -120 -155 -131 -120 C-135 -75 -122 -35 -118 15 C-118 55 -130 85 -130 115 C-122 165 -105 200 -75 215 L-70 275 C-60 290 -15 292 0 280 C2 255 -15 225 -10 210 L55 215 C60 245 85 275 115 273 C136 265 130 240 105 220 L100 75 C105 35 115 -15 130 -95 C135 -130 110 -148 58 -172 C66 -190 64 -232 52 -256 C32 -294 -28 -294 -46 -256 C-58 -232 -56 -205 -47 -187 Z';
const FOLDS = 'M-92 -30 C-70 -55 -20 -50 -8 -12 L-12 130 M15 -30 C35 -55 85 -48 96 -5 M-38 -165 C-20 -195 10 -190 38 -130 M-38 -165 L-50 -70 M38 -130 L34 -62';
const Shape: React.FC<{x: number; y: number; s: number; c: string; folds?: boolean}> = ({x, y, s, c, folds}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round"><path d={BODY} fill={c} stroke={INK} strokeWidth={9}/>{folds && <path d={FOLDS} fill="none" stroke={INK} strokeWidth={6}/>}</g>
);

// b72: "And when people finally dig Pompeii up, / what they find isn't what you've been told."
const B72: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), dig = t(1.3), find = t(2.9), not = t(3.6);
  const scoops = [dig, dig + 16, dig + 32], depth = scoops.reduce((d, a) => d + ramp(f, a + 4, a + 10) * 105, 0), stab = scoops.reduce((y, a) => y + ramp(f, a, a + 5) * 60 - ramp(f, a + 6, a + 14) * 60, 0);
  return (
    <Card look={look} colour="#bfdbe4">
      <AbsoluteFill style={{transformOrigin: '50% 66%', transform: `scale(${ramp(f, find, t(5.6), 1, 1.18, inOut)})`}}>
        <Svg>
          <Layers/>
          {f >= find && <g opacity={ramp(f, find, find + 10)}><Shape x={960} y={870} s={0.6} c={HOLLOW}/></g>}
          {depth > 0 && <path d={`M780 ${TOP - 12} L${800} ${TOP + depth} Q960 ${TOP + depth + 46} 1120 ${TOP + depth} L1140 ${TOP - 12} Z`} fill={SKY(look, '#bfdbe4')} stroke={INK} strokeWidth={9} strokeLinejoin="round"/>}
          <path d={`M1180 ${TOP - 8} q70 ${-depth * 0.42} 150 ${-depth * 0.42} t150 ${depth * 0.42} Z`} fill="#a39c94" stroke={INK} strokeWidth={8}/>
        </Svg>
        {f < find + 8 && <At x={960} y={TOP - 170 + depth + stab - ramp(f, find, find + 8, 0, 700)} r={-6}><Pic n="shovel" h={430}/></At>}
      </AbsoluteFill>
      {f >= not && <At x={960} y={120} s={pop(f, not)} r={-2}><Marker size={130} color="#fff" line={22}>NOT WHAT YOU WERE TOLD</Marker></At>}
    </Card>
  );
};

// b73: "For centuries, Pompeii stays buried, and people forget exactly where it was. / Under the ash, the bodies left hollow spaces. / Much later, an archaeologist called Fiorelli / pours plaster into those holes. / Out come the shapes of people."
const B73: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), forget = t(3.4), under = t(5.95), hollow = t(7.7), later = t(9.45), name = t(11.1), pours = t(11.95), out = t(14.5);
  if (f < under) {
    const year = Math.round(ramp(f, t(0.2), t(5.4), 79, 1700, Easing.inOut(Easing.quad)) / 10) * 10, off = ramp(f, forget, forget + 20, 0, 1, Easing.in(Easing.quad));
    return (
      <Card look={look} colour="#bfdbe4">
        <Svg><Layers top={520}/></Svg>
        <At x={960} y={900} o={0.85}><Pic n="town_row" h={230}/></At>
        {[260, 1500, 1720, 620].map((x, i) => <At key={x} x={x} y={530 - 120 * soft(f, t(0.8) + i * 24)} s={0.3 + 0.7 * soft(f, t(0.8) + i * 24)} o={f >= t(0.8) + i * 24 ? 1 : 0}><Pic n="pine_tree" h={260}/></At>)}
        <At x={960} y={170} r={0}><Marker size={240} color="#fff" line={28}>{year < 100 ? '79 AD' : year}</Marker></At>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 520px', transform: `translateY(${off * 900}px) rotate(${off * 70}deg)`}}>
          <At x={1010} y={420}><div style={{background: PAPER, border: `9px solid ${INK}`, padding: '4px 30px'}}><Marker size={92}>POMPEII</Marker></div></At><Svg><path d="M1010 480 V540" stroke={INK} strokeWidth={14}/></Svg>
        </div>
        {f >= t(4.5) && <At x={1010} y={420} s={pop(f, t(4.5))}><Marker size={190} color={RED} line={24}>?</Marker></At>}
      </Card>
    );
  }
  if (f >= later && f < pours) return (
    <Card look={look} colour={EARTH}>
      <Print n="b73_fiorelli" w={600} x={560} y={545} r={-2} s={slam(f, later, 1.1)}/>
      {f >= name && <At x={1380} y={500} s={pop(f, name)} r={-2}><Marker size={230} color="#fff" line={26}>FIORELLI</Marker></At>}
      {f >= t(10.36) && <At x={1380} y={700} s={pop(f, t(10.36))} r={-2}><Hand size={96}>archaeologist</Hand></At>}
    </Card>
  );
  if (f >= out) return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/p137_cast.jpg')} style={{position: 'absolute', height: 1180, left: '50%', top: -40, transform: 'translateX(-50%)', opacity: ramp(f, out, out + 12)}}/>
      <At x={1540} y={960} o={ramp(f, out + 12, out + 22)}><Hand size={62} color="#d8d2c6">a real cast</Hand></At>
    </AbsoluteFill>
  );
  const pouring = f >= pours, fill = ramp(f, pours + 14, out - 8, 0, 1, linear);
  return (
    <AbsoluteFill style={{background: '#aaa39b', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${ramp(f, under, later, 1, 1.08, linear)})`}}>
        <Svg>
          <Layers top={-40}/>
          {pouring && <path d="M930 -20 V420" stroke={INK} strokeWidth={62}/>}
          {pouring && <path d="M930 -20 V420" stroke={HOLLOW} strokeWidth={44}/>}
          {pouring && f > pours + 6 && <path d="M930 -20 V440" stroke="#f6f1e6" strokeWidth={26}/>}
          <g opacity={ramp(f, t(7.0), t(7.5))}><Shape x={930} y={690} s={1.15} c={HOLLOW}/></g>
          <clipPath id="plaster"><rect x={0} y={1080 - 800 * fill} width={1920} height={900}/></clipPath>
          {pouring && <g clipPath="url(#plaster)"><Shape x={930} y={690} s={1.15} c="#f6f1e6" folds/></g>}
        </Svg>
        {pouring && <At x={760} y={120} r={-4}><Pic n="plaster_bucket" h={330}/></At>}
      </AbsoluteFill>
      {f >= hollow && !pouring && <At x={1450} y={540} o={ramp(f, hollow, hollow + 8)}><Marker size={190} color="#fff" line={24}>HOLLOW</Marker></At>}
      {pouring && f >= t(12.5) && <At x={1450} y={540} o={ramp(f, t(12.5), t(12.8))}><Marker size={190} color="#fff" line={24}>PLASTER</Marker></At>}
    </AbsoluteFill>
  );
};

// b74: "You've probably heard these were people frozen mid-action. / Or lovers hugging. / Mostly no. / The poses come from the heat."
const Cross: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => <><Draw d={`M${x - 250} ${y - 230} L${x + 250} ${y + 230}`} p={Math.min(1, p * 2)} w={38} c={RED}/><Draw d={`M${x + 250} ${y - 230} L${x - 250} ${y + 230}`} p={Math.max(0, p * 2 - 1)} w={38} c={RED}/></>;
const B74: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), one = t(1.9), two = t(3.7), no = t(5.48), poses = t(6.88), heat = t(7.9);
  if (f >= poses) return (
    <Card look={look} colour="#e8a06a">
      <Svg>
        <path d="M-40 960 H1960" stroke={INK} strokeWidth={9}/>
        <Shape x={960} y={655} s={1.08} c="#f1ece0" folds/>
        {[-420, -300, 380, 500].map((dx, i) => <Draw key={dx} d={`M${940 + dx} 880 q${34 * Math.sin(f / 7 + i)} -60 0 -120 q${-34 * Math.sin(f / 7 + i)} -60 0 -120 q${34 * Math.sin(f / 7 + i)} -60 0 -120`} p={ramp(f, heat + i * 2, heat + 12 + i * 2)} w={20} c={RED}/>)}
      </Svg>
      {f >= heat && <At x={960} y={190} s={pop(f, heat)} r={-2}><Marker size={250} color={RED} line={28}>THE HEAT</Marker></At>}
    </Card>
  );
  const page = (x: number, at: number, r: number, label: string, kids: React.ReactNode) => <At x={x} y={540} s={soft(f, 1 + (r > 0 ? 5 : 0)) * (1 + (f >= at ? 0.1 * Math.exp(-(f - at) / 5) : 0))} r={r}><div style={{position: 'relative', width: 740, height: 800, background: PAPER, border: `10px solid ${INK}`, boxShadow: '0 16px 0 rgba(29,26,24,.22)'}}>{f >= at ? <>{kids}<At x={370} y={705}><Hand size={84}>{label}</Hand></At></> : <At x={370} y={380}><Marker size={360} color="#d9c9a6">?</Marker></At>}</div></At>;
  return (
    <Card look={look} colour="#bcd3c2">
      {page(500, one, -2, 'frozen mid-action', <Person n="you_run" x={370} foot={610} h={540}/>)}
      {page(1420, two, 2, 'lovers hugging', <><Svg><path d="M370 150 C330 96 250 120 268 180 C280 222 340 250 370 280 C400 250 460 222 472 180 C490 120 410 96 370 150 Z" fill="#e2506a" stroke={INK} strokeWidth={9}/></Svg><Person n="you_stand" x={270} foot={610} h={330} r={7}/><Person n="roman_bowl" x={470} foot={610} h={330} r={-7}/></>)}
      <Svg><Cross x={500} y={480} p={ramp(f, no, no + 10, 0, 1, linear)}/><Cross x={1420} y={480} p={ramp(f, no + 6, no + 16, 0, 1, linear)}/></Svg>
      {f >= no && <At x={960} y={540} s={pop(f, no)} r={-4}><Marker size={200} color="#fff" line={26}>MOSTLY NO</Marker></At>}
    </Card>
  );
};

// b75: "Even the famous pair called the Two Maidens? / DNA says they probably weren't two women at all."
const B75: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), maidens = t(1.6), dna = t(3.1), women = t(4.4);
  if (f < dna) return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/b75_two_maidens.jpg')} style={{position: 'absolute', width: 1920, top: -110}}/>
      <At x={520} y={985} o={ramp(f, maidens, maidens + 8)}><Tag size={64}>the "Two Maidens"</Tag></At>
    </AbsoluteFill>
  );
  return (
    <Card look={look} colour="#b7c3cf">
      <At x={430} y={540} s={pop(f, dna)} r={Math.sin(f / 14) * 4}><Pic n="dna" h={860}/></At>
      <Svg>{[1020, 1460].map((x, i) => <g key={x} opacity={ramp(f, dna + 8 + i * 4, dna + 16 + i * 4)}><circle cx={x} cy={400} r={92} fill="#fff" stroke={INK} strokeWidth={11}/><path d={`M${x - 130} 760 C${x - 130} 560 ${x - 80} 510 ${x} 510 C${x + 80} 510 ${x + 130} 560 ${x + 130} 760 Z`} fill="#fff" stroke={INK} strokeWidth={11} strokeLinejoin="round"/></g>)}</Svg>
      {[1020, 1460].map((x) => <At key={x} x={x} y={405} o={ramp(f, women, women + 6)}><Marker size={130}>?</Marker></At>)}
      <At x={1240} y={900} s={pop(f, dna + 14)}><Marker size={150} color="#fff" line={22}>TWO WOMEN</Marker></At>
      <Svg><Draw d="M860 920 L1620 880" p={ramp(f, women, women + 9)} w={30} c={RED}/></Svg>
      {f >= t(4.9) && <At x={1240} y={170} s={pop(f, t(4.9))} r={-2}><Hand size={110}>probably not</Hand></At>}
    </Card>
  );
};

// b76: "Oh, and some people did come back. / To dig. / One wall still has a note scratched into it after the eruption: / 'house dug'. / Somebody's been here."
const B76: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), back = t(0.5), dig = t(3.1), wall = t(4.2), note = t(5.4), house = t(7.6), here = t(8.95);
  if (f < wall) {
    const p = ramp(f, dig, wall, 0, 1, linear), end = {x: 760 + 560 * p, y: 330 + 420 * p};
    return (
      <Card look={look} colour="#f0cf9b">
        <Svg><Layers/>{p > 0 && <><path d={`M700 ${TOP - 20} L${end.x} ${end.y}`} stroke={INK} strokeWidth={214} strokeLinecap="round"/><path d={`M690 ${TOP - 60} L${end.x} ${end.y}`} stroke="#5b4636" strokeWidth={194} strokeLinecap="round"/></>}</Svg>
        {f >= back - 14 && p === 0 && <Person n="roman_point" x={interpolate(f, [back - 14, dig], [-160, 560], {extrapolateRight: 'clamp'})} foot={TOP + 10 - Math.abs(Math.sin(f / 3.5)) * 10} h={290}/>}
        {p > 0 && <><Person n="roman_point" x={end.x - 60} foot={end.y + 84} h={180}/><At x={end.x + 62} y={end.y + 10 + 18 * Math.sin(f / 2.2)} r={-60}><Pic n="shovel" h={150}/></At></>}
      </Card>
    );
  }
  return (
    <AbsoluteFill style={{background: coloured(look, true) ? '#c9825a' : '#f4ede2', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${ramp(f, wall, t(10.6), 1, 1.1, linear)})`}}>
        <Svg>
          <rect x={-60} y={800} width={2040} height={400} fill="#8a3d2c" stroke={INK} strokeWidth={9}/>
          <path d="M140 -20 l40 90 l-30 60 l50 80 M1790 820 l-40 -90 l30 -50 l-44 -80" fill="none" stroke={INK} strokeWidth={8}/>
          {[[300, 210], [1500, 180], [430, 660], [1620, 560]].map(([x, y], i) => <Draw key={x} d={`M${x} ${y} l50 -30 M${x + 10} ${y + 20} l50 -30 M${x + 20} ${y + 40} l50 -30`} p={ramp(f, wall + 6 + i * 4, wall + 16 + i * 4)} w={6} c="#6d3c20"/>)}
          <Draw d="M520 620 C760 600 1080 640 1400 604" p={ramp(f, note, note + 18)} w={10} c="#4b2a18"/>
          <Draw d="M540 330 C760 350 1080 310 1380 336" p={ramp(f, note + 10, note + 28)} w={10} c="#4b2a18"/>
        </Svg>
        {f >= house && <At x={960} y={475} r={-2} o={ramp(f, house, house + 6)}><Hand size={230} color="#4b2a18">{'HOUSE DUG'.slice(0, Math.ceil(ramp(f, house, t(8.3), 0, 9, linear)))}</Hand></At>}
        <At x={1690} y={830} s={pop(f, wall + 4)}><Pic n="oil_lamp" h={200}/></At>
      </AbsoluteFill>
      {f >= here && <At x={860} y={925} s={pop(f, here)} r={-2}><Marker size={150} color="#ffd84d" line={22}>SOMEBODY'S BEEN HERE</Marker></At>}
    </AbsoluteFill>
  );
};

/** What is behind each door. */
const Inside: React.FC<{i: number; f: number; rattle?: boolean; dark?: number}> = ({i, f, rattle, dark = 0}) => i === 0
  ? <div style={{position: 'absolute', left: -120, top: 80}}><Pic n="green_hill" h={420}/></div>
  : i === 1 ? <At x={140} y={300} r={rattle ? Math.sin(f * 1.3) * 6 : 0}><Pic n="rattling_cup" h={230}/></At>
  : <div style={{position: 'absolute', inset: 0, background: '#f5b95c'}}><At x={150} y={230}><Pic n="oil_lamp" h={130}/></At><Svg><path d="M0 415 H290 V500 H0 Z" fill="#c98a4b" stroke={INK} strokeWidth={7}/></Svg><div style={{position: 'absolute', inset: 0, background: '#17151a', opacity: dark}}/></div>;
const FloorLine = <Svg><path d={`M-1900 ${DOOR_FOOT} H3900`} stroke={INK} strokeWidth={9}/></Svg>;

// b77: "So. Why didn't people in Pompeii run?"
const B77: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), why = t(0.76), run = t(2.08);
  return (
    <Card look={look} colour="#f3e2b8">
      {FloorLine}
      {[0, 1, 2].map((i) => <Door key={i} i={i} f={f} at={-100} open={ramp(f, 2 + i * 4, 12 + i * 4, 0, 1, inOut)}><Inside i={i} f={f}/></Door>)}
      {f >= why && <At x={f < run ? 960 : 960} y={f < run ? 520 : 190} s={slam(f, why)} r={-4}><Marker size={f < run ? 420 : 200} color={RED} line={34}>WHY</Marker></At>}
      {f >= run && <At x={960} y={960} s={slam(f, run)} r={-2}><Marker size={150} color="#fff" line={22}>DIDN'T THEY RUN?</Marker></At>}
    </Card>
  );
};

// b78: "A lot of them did. / Only about 1,150 bodies have been found so far, / in a town of maybe 11,000 to 20,000. / Not everyone who died has been found. / But that gap is a lot of people who got out."
// One dot = one person: 227 dots in a row, so 5 rows = 1,135, 48.5 rows = 11,000, 88 rows = 19,976.
const ROW_N = 227, CELL = 1800 / ROW_N, GX = 60, GY = 330;
const rowsOf = (n: number) => n / ROW_N;
const B78: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), only = t(2.15), found = t(2.2), town = t(5.2), eleven = t(6.12), twenty = t(6.8), notAll = t(8.4), gap = t(10.7), out = t(12.3);
  if (f < only) return <Scene n="s89-road-stones" f={f} keys={[[0, 0.36, 0.6, 1.6], [only, 0.55, 0.5, 1.1]]}/>;
  const dead = rowsOf(1150), shown = f < town ? 0 : f < twenty ? ramp(f, town, eleven + 8, dead, rowsOf(11000), inOut) : ramp(f, twenty, twenty + 18, rowsOf(11000), rowsOf(20000), inOut);
  const near = ramp(f, t(4.6), town + 12, 1, 0, inOut), go = ramp(f, out, out + 30, 0, 1, Easing.in(Easing.quad));
  const dots = (id: string, c: string) => <pattern id={id} x={GX} y={GY} width={CELL} height={CELL} patternUnits="userSpaceOnUse"><circle cx={CELL / 2} cy={CELL / 2} r={CELL * 0.45} fill={c}/></pattern>;
  return (
    <Card look={look} colour="#dfe6d2">
      <AbsoluteFill style={{transformOrigin: `${GX + 900}px ${GY + 20}px`, transform: `scale(${1 + 0.05 * near}) translateY(${near * 160}px)`}}>
        <Svg>
          <defs>{dots('gone', RED)}{dots('town', '#4f7f9a')}</defs>
          {shown > 0 && <rect x={GX} y={GY} width={ROW_N * CELL} height={Math.round(shown) * CELL} fill="url(#town)"/>}
          <rect x={GX} y={GY} width={ROW_N * CELL * ramp(f, found, found + 24, 0, 1, linear)} height={5 * CELL} fill={SKY(look, '#dfe6d2')}/>
          <rect x={GX} y={GY} width={ROW_N * CELL * ramp(f, found, found + 24, 0, 1, linear)} height={5 * CELL} fill="url(#gone)"/>
          {f >= gap && <path d={`M${GX + 8} ${GY + 12 * CELL} H${GX + 1792} V${GY + 88 * CELL} H${GX + 8} Z`} fill="none" stroke={GREEN} strokeWidth={16} strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ramp(f, gap, gap + 22)}/>}
        </Svg>
      </AbsoluteFill>
      <At x={430 + near * 530} y={170 + near * 60} s={pop(f, found)}><Marker size={120 + near * 100} color={RED} line={22}>1,150 FOUND</Marker></At>
      {f >= eleven && <At x={1330} y={170} s={pop(f, f < twenty ? eleven : twenty)}><Marker size={105} color="#8fc1d6" line={20}>{f < twenty ? 'TOWN: 11,000' : 'TOWN: 11,000-20,000'}</Marker></At>}
      {f >= notAll + 8 && f < gap && <At x={960} y={560} s={pop(f, notAll + 8)} r={-2}><Marker size={120} color="#e08a5a" line={20}>+ SOME NOT FOUND YET</Marker></At>}
      {f >= out - 6 && <At x={960 + go * 60} y={720} s={slam(f, out - 6)} r={-4}><Marker size={280} color="#8fd06a" line={32}>GOT OUT →</Marker></At>}
    </Card>
  );
};

// b79: "The ones who stayed weren't stupid. / To most of them, that green hill wasn't a volcano. It was a farm. / The ground always shook. / And hiding indoors until the stone stopped sounded like the smart move. / Until it was the one move that didn't work."
const B79: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), hill = t(3.4), volcano = t(4.84), farm = t(6.26), shook = t(7.4), hiding = t(9.1), smart = t(11.7), until = t(13.1), work = t(14.3);
  const at = (i: number) => doorX(i);
  const cx = interpolate(f, [0, hill - 4, hill + 12, shook - 6, shook + 8, hiding - 6, hiding + 8], [960, 960, at(0) + 190, at(0) + 190, at(1) + 190, at(1) + 190, at(2) - 190], {extrapolateRight: 'clamp', easing: inOut});
  const z = interpolate(f, [hill - 4, hill + 12], [1, 1.5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: inOut}), dark = ramp(f, until, work, 0, 0.75);
  const word = (x: number, y: number, w: string, from: number, to: number, c: string, size = 130) => f >= from && f < to && <At x={x} y={y} s={slam(f, from)} r={-4}><Marker size={size} color={c} line={20}>{w}</Marker></At>;
  return (
    <Card look={look} colour="#f3e2b8" keep>
      <AbsoluteFill style={{transform: `${shake(f, shook + 4, 8, 30)} ${shake(f, work, 14)}`}}>
        <div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * z}px, ${540 - (540 + 120 * (z - 1)) * z}px) scale(${z})`}}>
          {FloorLine}
          {[0, 1, 2].map((i) => <Door key={i} i={i} f={f} at={-100} open={1} mark={i === 2 ? 'trap' : undefined} markAt={work}><Inside i={i} f={f} rattle={f >= shook && f < hiding} dark={i === 2 ? dark : 0}/></Door>)}
          {word(at(0) + 400, 420, 'VOLCANO', volcano, shook, RED, 120)}
          <Svg>{f < shook && <Draw d={`M${at(0) + 200} 440 L${at(0) + 600} 400`} p={ramp(f, volcano + 8, volcano + 15)} w={22}/>}</Svg>
          {word(at(0) + 400, 620, 'A FARM', farm, shook, '#8fd06a', 150)}
        </div>
      </AbsoluteFill>
      {f >= t(1.1) && f < hill - 4 && <At x={960} y={160} s={pop(f, t(1.1))} r={-2}><Marker size={190} color="#fff" line={26}>NOT STUPID</Marker></At>}
      {word(1400, 330, 'ALWAYS', shook + 10, hiding, '#ffd84d', 190)}{word(1400, 560, 'SHAKING', shook + 22, hiding, '#ffd84d', 190)}
      {word(470, 430, 'SMART', smart, work, '#8fd06a', 220)}{word(470, 670, 'MOVE', smart + 5, work, '#8fd06a', 220)}
      {f >= work && <At x={470} y={550} s={slam(f, work)} r={-5}><Marker size={330} color={RED} line={34}>TRAP</Marker></At>}
    </Card>
  );
};

// b80: "Back at your bakery, the oven is still there. / One account says the archaeologists found 81 loaves still inside."
const SIDE = 9, GAP = 108;
const B80: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), account = t(3.5), number = t(5.4), inside = t(6.45);
  if (f < account) return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/p61_oven.jpg')} style={{position: 'absolute', width: 1940, left: -10, transformOrigin: '35% 60%', transform: `scale(${ramp(f, 0, account, 1.02, 1.22, linear)})`}}/>
      <At x={520} y={985} s={pop(f, 6)} r={-1.5}><Tag size={60}>a real bakery oven, Pompeii</Tag></At>
    </AbsoluteFill>
  );
  const at = (i: number) => account + 4 + (i / 81) * (number + 12 - account - 4), n = Array.from({length: 81}, (_, i) => i).filter((i) => f >= at(i) + 5).length;
  return (
    <Card look={look} colour="#c98a5a" keep>
      {Array.from({length: 81}, (_, i) => f >= at(i) && <At key={i} x={940 + (i % SIDE) * GAP} y={ramp(f, at(i), at(i) + 6, -80, 108 + (SIDE - 1 - Math.floor(i / SIDE)) * GAP, Easing.in(Easing.quad))} r={(hash(i) - 0.5) * 24}><Pic n="loaf" h={96}/></At>)}
      <At x={430} y={430} s={f >= number ? slam(f, number, 1.3) : 1} r={-4}><Marker size={460} color="#ffd84d" line={36}>{n}</Marker></At>
      <At x={430} y={720} r={-4}><Marker size={170} color="#fff" line={24}>LOAVES</Marker></At>
      {f >= inside && <At x={430} y={890} s={pop(f, inside)} r={-4}><Hand size={100}>still inside</Hand></At>}
    </Card>
  );
};

// b81: "You bake bread for a living. / That morning, you just didn't get to take it out."
const B81: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#c9c4bb', overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/p157_loaf.jpg')} style={{position: 'absolute', width: 1920, top: -290, transformOrigin: '43% 50%', transform: `scale(${ramp(f, 0, t(6), 1, 1.14, linear)})`}}/>
      <At x={1480} y={985} o={ramp(f, t(0.7), t(1.1))}><Tag size={60}>real bread from Pompeii</Tag></At>
    </AbsoluteFill>
  );
};

// b82: "And honestly? I'm not sure I'd have done any better."
const B82: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), me = t(2.0);
  return (
    <Card look={look} colour="#e8c7a0">
      <Svg><path d="M-40 990 H1960" stroke={INK} strokeWidth={9}/></Svg>
      <At x={960} y={760}><Pic n="stone_step" h={500}/></At>
      <Seated n="you_sit" x={735} seat={604} floor={806} h={520}/>
      <Seated n="today_sit" x={1185} seat={604} floor={806} h={520} s={pop(f, me)}/>
      {f >= me + 6 && <At x={1620} y={300} s={pop(f, me + 6)} r={5}><Hand size={120}>me too</Hand></At>}
    </Card>
  );
};

// b83: "And that mountain? Still there. Still active. / Today, hundreds of thousands of people live in its danger zone."
const HOUSES = Array.from({length: 64}, (_, i) => { const a = hash(i) * Math.PI * 2, d = 0.42 + hash(i + 33) * 0.72; return {x: VESUVIUS.x + 10 + Math.cos(a) * 400 * d, y: VESUVIUS.y - 10 + Math.sin(a) * 330 * d, c: ['#f4e3c0', '#e9b48a', '#fff', '#d8c9b0'][i % 4]}; }).filter(({x, y}) => x > 1275 && y < 890 && y > 30).sort((a, b) => a.y - b.y);
const B83: React.FC<P> = () => {
  const f = useCurrentFrame(), there = t(1.8), active = t(3.08), today = t(4.5), many = t(5.3), zone = t(6.5);
  if (f < today) return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <Img src={staticFile('ink/photos/b83_vesuvius_today.jpg')} style={{position: 'absolute', width: 1920, top: -120, transformOrigin: '50% 30%', transform: `scale(${ramp(f, 0, today, 1, 1.1, linear)})`}}/>
      <At x={420} y={985} s={pop(f, 8)} r={-1.5}><Tag size={60}>Vesuvius, today</Tag></At>
      {f >= there && f < active && <At x={960} y={170} s={slam(f, there)} r={-3}><Marker size={240} color="#fff" line={28}>STILL THERE</Marker></At>}
      {f >= active && <At x={960} y={170} s={slam(f, active)} r={-3}><Marker size={240} color="#ff6a4d" line={28}>STILL ACTIVE</Marker></At>}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{background: '#8fc1d6', overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: '84% 46%', transform: `scale(${ramp(f, today, zone, 1, 1.18, inOut)})`}}>
        <BayMap>
          <Svg>
            <ellipse cx={VESUVIUS.x + 10} cy={VESUVIUS.y - 10} rx={470 * soft(f, zone)} ry={390 * soft(f, zone)} fill={RED} fillOpacity={0.2} stroke={RED} strokeWidth={14} strokeDasharray="36 24"/>
            {HOUSES.map(({x, y, c}, i) => <g key={i} transform={`translate(${x} ${y}) scale(${pop(f, today + 6 + i * 0.8)})`}><rect x={-21} y={-22} width={42} height={34} fill={c} stroke={INK} strokeWidth={5}/><path d="M-28 -20 L0 -46 L28 -20 Z" fill="#c9573a" stroke={INK} strokeWidth={5} strokeLinejoin="round"/></g>)}
          </Svg>
        </BayMap>
      </AbsoluteFill>
      {f >= many && <At x={580} y={640} s={slam(f, many)} r={-4}><div style={{textAlign: 'center'}}><Marker size={170} color="#fff" line={24}>HUNDREDS OF</Marker><Marker size={190} color="#ffd84d" line={26}>THOUSANDS</Marker></div></At>}
    </AbsoluteFill>
  );
};

// b84: "So be honest. Black sky by afternoon, stones on the roof. / Do you grab a pillow and walk? / Or do you wait it out? / Tell me in the comments."
const B84: React.FC<P> = ({look}) => {
  const f = useCurrentFrame(), sky = t(2.9), roof = t(4.7), grab = t(5.8), or = t(7.8), tell = t(9.4);
  if (f < grab) return <Scene n="s162-pillow-door" f={f} keys={[[0, 0.3, 0.45, 1.5], [sky - 6, 0.32, 0.45, 1.42], [sky + 10, 0.7, 0.25, 1.7], [roof - 4, 0.7, 0.27, 1.75], [roof + 12, 0.5, 0.5, 1.04], [grab, 0.5, 0.5, 1.0]]}/>;
  const typed = 'walk or wait?'.slice(0, Math.floor(ramp(f, tell + 8, tell + 34, 0, 13, linear)));
  const half = (left: boolean, at: number, word_at: number, colour: string, word: string, kids: React.ReactNode) => (
    <div style={{position: 'absolute', left: left ? 0 : 960, top: 0, width: 960, height: 1080, overflow: 'hidden', background: coloured(look, true) ? colour : '#fff', transform: `translateX(${(1 - soft(f, at)) * (left ? -960 : 960)}px)`}}>
      {kids}<At x={480} y={150} s={pop(f, word_at)} r={left ? -3 : 3}><Marker size={220} color={left ? '#8fd06a' : '#ffd84d'} line={28}>{word}</Marker></At>
    </div>
  );
  return (
    <Card look={look} colour="#d7c3a5">
      {half(true, grab, grab + 6, '#a9d3cf', 'WALK', <><Svg><path d="M-40 900 H1960" stroke={INK} strokeWidth={9}/></Svg><Person n="pillow_walker" x={480} foot={906 - Math.abs(Math.sin(f / 4.5)) * 12} h={600} r={Math.sin(f / 4.5) * 3}/></>)}
      {half(false, grab + 4, or, '#e8b7a0', 'WAIT', <><Svg><path d="M-40 900 H1960" stroke={INK} strokeWidth={9}/></Svg>{f < or && <At x={480} y={520}><Marker size={420} color="#d9c9a6">?</Marker></At>}<Person n="you_sit" x={430} foot={906} h={560} s={pop(f, or)}/><At x={790} y={820} s={pop(f, or + 5)}><Pic n="oil_lamp" h={150}/></At></>)}
      {f >= grab + 12 && <Svg><path d="M960 -20 V1100" stroke={INK} strokeWidth={14}/></Svg>}
      {f >= tell && <At x={960} y={960} s={pop(f, tell)}><div style={{width: 1180, height: 150, background: '#fff', border: `11px solid ${INK}`, borderRadius: 40, display: 'flex', alignItems: 'center', paddingLeft: 50, boxSizing: 'border-box', boxShadow: '0 14px 0 rgba(29,26,24,.22)'}}><Hand size={92}>{typed || ' '}</Hand><div style={{width: 10, height: 88, marginLeft: 10, background: INK, opacity: Math.floor(f / 10) % 2}}/></div></At>}
    </Card>
  );
};

// End screen (rule: skills/pastly-explainer quality-checklist): dim plate after the last word, the CENTRE stays empty for one big YouTube Video element. The sun that never came up in b71 comes up here.
const Outro: React.FC<P> = () => {
  const f = useCurrentFrame(), up = ramp(f, 0, t(7), 0, 1, Easing.out(Easing.quad));
  return (
    <AbsoluteFill style={{background: '#2a2238', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'linear-gradient(#2f2f4f 0%, #6b4f66 45%, #c77f5c 74%, #e0a468 82%)'}}/>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at 88% 72%, rgba(255,205,130,${0.35 + 0.45 * up}), rgba(255,205,130,0) 100%)`}}/>
      <AbsoluteFill style={{background: '#000', opacity: 0.38}}/>
      <Svg>
        <circle cx={1690} cy={850 - 150 * up} r={96} fill="#e9bd78"/>
        <path d="M-40 850 C200 836 320 780 470 720 L520 676 L600 676 L650 718 C800 786 960 838 1960 818 V1120 H-40 Z" fill="#1d1826" stroke={INK} strokeWidth={9}/>
      </Svg>
      <At x={960} y={985} o={ramp(f, 8, 22)}><Marker size={92} color="#fff" line={16}>THANKS FOR WATCHING!</Marker></At>
    </AbsoluteFill>
  );
};

const cards: CardRow[] = [
  ['b72', B72, 'b73'], ['b73', B73, 'b74'], ['b74', B74, 'b75'], ['b75', B75, 'b76'], ['b76', B76, 'b77'], ['b77', B77, 'b78'], ['b78', B78, 'b79'], ['b79', B79, 'b80'], ['b80', B80, 'b81'], ['b81', B81, 'b82'], ['b82', B82, 'b83'], ['b83', B83, 'b84'], ['b84', B84, 'end'], ['end', Outro, 'fin'],
];
const hits: Hit[] = [
  ['b72', 'swish', 0.35, 1.3, 1.83, 2.37], ['b73', 'tick', 0.25, 0.8, 1.6, 2.4, 3.2], ['b73', 'whoosh', 0.3, 3.6], ['b73', 'swish', 0.3, 9.45], ['b73', 'whoosh', 0.3, 12.1],
  ['b74', 'pop', 0.35, 1.9, 3.7], ['b74', 'swish', 0.4, 5.48, 5.78], ['b74', 'pop', 0.35, 7.9], ['b75', 'pop', 0.3, 3.1], ['b75', 'swish', 0.35, 4.4],
  ['b76', 'swish', 0.3, 3.2, 3.6], ['b76', 'tick', 0.35, 5.45, 5.65, 5.85, 7.6, 7.72, 7.84, 7.96, 8.08, 8.2], ['b76', 'pop', 0.4, 8.95],
  ['b77', 'slam_thud', 0.45, 0.92, 2.24], ['b78', 'pop', 0.35, 2.2, 6.12, 6.8], ['b78', 'whoosh', 0.3, 5.2], ['b78', 'swish', 0.35, 10.7], ['b78', 'slam_thud', 0.45, 12.26],
  ['b79', 'whoosh', 0.25, 3.4, 7.3, 9.0], ['b79', 'slam_thud', 0.35, 5.0, 6.42], ['b79', 'swish', 0.35, 5.1], ['b79', 'tick', 0.35, 7.6, 7.8, 8.0, 8.2], ['b79', 'slam_thud', 0.4, 11.86], ['b79', 'slam_thud', 0.75, 14.4],
  ['b80', 'tick', 0.3, 3.8, 4.0, 4.2, 4.4, 4.6, 4.8, 5.0, 5.2, 5.4, 5.6], ['b80', 'slam_thud', 0.45, 5.56], ['b82', 'pop', 0.35, 2.0],
  ['b83', 'slam_thud', 0.4, 1.96, 3.24, 5.46], ['b83', 'pop', 0.3, 4.7, 4.9, 5.1], ['b83', 'whoosh', 0.3, 6.5],
  ['b84', 'swish', 0.4, 5.8, 7.8], ['b84', 'pop', 0.45, 9.4], ['b84', 'tick', 0.25, 9.75, 9.9, 10.05, 10.2, 10.35],
];
export const MINUTE8: Part = {cards, hits};
