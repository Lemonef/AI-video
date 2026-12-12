// ep04 EXPLAIN sample (Zen 2026-12-12): b31 + b32. Calm, teaches one fact per card, every piece lands on its spoken word.
// Card 1 (white): how high is 33 km. Plume and Everests share ONE scale (PX_PER_KM). Card 2 (colour): why Pliny said "pine tree".
// Word times come from Whisper on vo/b31 and b32. Public dir = the slim .build/buildcard/public folder.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, interpolateColors, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, soft, Svg, t} from './BuildCardProof';

const RED = '#c8372d';
const VO_SKIP = 2.6;                       // the card starts at "Above the mountain"; the words before it are a story scene
const C2 = t(12.35 - VO_SKIP);             // b32 starts here
const W = 1920;
const PUSH = 14;                           // frames card 2 needs to push card 1 away
export const EXPLAIN_CARD_PROOF_FRAMES = C2 + t(7.52) + 20;
const w31 = (sec: number) => t(sec - VO_SKIP);

// ---------- scale: plume and Everests are measured with the same ruler ----------
const GROUND = 1010, PX_PER_KM = 26.4;
const PLUME_KM = 33, EVEREST_KM = 8.85;
const kmY = (km: number) => GROUND - km * PX_PER_KM;

// ---------- plume: puffs that keep rolling upward ----------
const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
const CROWN: [number, number, number][] = [ // x, y from the top line, radius
  [-285, 92, 48], [285, 96, 46], [-225, 62, 62], [228, 66, 60], [-150, 92, 66], [152, 96, 64], [-140, 48, 50], [140, 50, 50], [-70, 66, 68], [74, 64, 66], [0, 100, 74], [0, 50, 52],
];
const TRUNK_N = 15;
type Puff = {x: number; y: number; r: number; id: number};
/** Puffs of a column standing on (x, base); p = height reached 0..1, spread = how far the top has opened. */
const plumePuffs = (f: number, x: number, base: number, top: number, p: number, spread: number, trunk = 1): Puff[] => {
  const h = base - top, tip = base - h * p;
  const roll = f / 16, shift = roll - Math.floor(roll);
  const out: Puff[] = [];
  for (let i = -1; i < TRUNK_N; i++) {
    const u = (i + shift) / TRUNK_N, id = i - Math.floor(roll);
    const y = base - u * (h - 90);
    const grow = Math.min(1, Math.max(0, (y - tip) / 60)) * Math.min(1, Math.max(0, (u * TRUNK_N + 1) / 1.4)) * trunk;
    if (grow <= 0) continue;
    out.push({x: x + (hash(id) - 0.5) * (30 + u * 34) * grow, y: Math.min(base + 8, y + (1 - grow) * 60), r: (34 + u * 30 + hash(id + 9) * 12) * grow, id});
  }
  if (spread > 0) CROWN.forEach(([cx, cy, r], i) => out.push({x: x + cx * spread, y: top + 100 + (cy - 100) * spread, r: r * (0.35 + 0.65 * spread) + Math.sin(f / 11 + i * 2) * 3, id: i + 50}));
  return out;
};
/** One cartoon mass: one outline around all puffs, then a light side on each puff. */
const Mass: React.FC<{puffs: Puff[]; base: string; light: string; line: number}> = ({puffs, base, light, line}) => (
  <g>
    {puffs.map((q, i) => <circle key={`o${i}`} cx={q.x} cy={q.y} r={q.r + line} fill={INK}/>)}
    {puffs.map((q, i) => <circle key={`b${i}`} cx={q.x} cy={q.y} r={q.r} fill={base}/>)}
    {puffs.map((q, i) => <circle key={`l${i}`} cx={q.x - q.r * 0.2} cy={q.y - q.r * 0.24} r={q.r * 0.6} fill={light}/>)}
    {puffs.map((q, i) => i % 2 ? null : <path key={`c${i}`} d={`M${q.x - q.r * 0.1} ${q.y + q.r * 0.62} A${q.r * 0.7} ${q.r * 0.7} 0 0 0 ${q.x + q.r * 0.66} ${q.y + q.r * 0.08}`} fill="none" stroke={INK} strokeWidth={line * 0.55} strokeLinecap="round"/>)}
  </g>
);
const Hill: React.FC<{x: number; y: number; line: number}> = ({x, y, line}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-128 0 C-84 -10 -58 -40 -30 -62 L-16 -58 L2 -63 L18 -58 L31 -62 C58 -40 84 -10 128 0 Z" fill="#8fae4b" stroke={INK} strokeWidth={line} strokeLinejoin="round"/>
    <path d="M-26 -46 L-44 -24 M-4 -48 L-8 -26 M20 -44 L36 -24 M50 -22 L64 -12 M-62 -18 L-74 -10" stroke="#5d7a2c" strokeWidth={line * 0.6} strokeLinecap="round"/>
    {[-104, -92, 86, 100].map((cx, i) => <ellipse key={cx} cx={cx} cy={-9 - i % 2 * 3} rx={4.2} ry={12 + i % 2 * 3} fill="#466a34" stroke={INK} strokeWidth={line * 0.6}/>)}
  </g>
);
/** Somebody close to the camera, seen from behind, cut off by the frame. */
const FromBehind: React.FC<{x: number; y: number; s: number; tilt: number; who: 'baker' | 'pliny'}> = ({x, y, s, tilt, who}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-150 330 C-150 190 -110 130 0 126 C110 130 150 190 150 330 Z" fill={who === 'baker' ? '#f3e7cf' : '#fbf7ee'}/>
    {who === 'baker'
      ? <path d="M-62 138 L-40 330 M62 138 L40 330" stroke="#8a4f2b" strokeWidth={30} strokeLinecap="butt"/>
      : <path d="M-86 148 C-20 200 60 250 132 250 M-60 138 C10 190 80 215 144 216" stroke="#b03a48" strokeWidth={17} fill="none"/>}
    <g transform={`rotate(${tilt} 0 110)`}>
      <circle cx={0} cy={20} r={108} fill="#fff"/>
      {who === 'baker'
        ? <path d="M-92 -28 C-150 -60 -120 -150 -54 -138 C-30 -186 46 -186 62 -138 C126 -146 146 -62 92 -28 C40 -8 -40 -8 -92 -28 Z" fill="#f6ecd8"/>
        : <path d="M-108 34 C-122 -40 -70 -104 4 -100 C78 -100 124 -36 108 34 C96 62 80 54 70 78 C52 62 40 88 22 92 C6 74 -14 96 -30 88 C-44 70 -58 82 -72 72 C-82 52 -96 58 -108 34 Z" fill="#6b4126"/>}
    </g>
  </g>
);

// ---------- card 1: how high is 33 km ----------
const PX = 800, EX = 1500, EH = EVEREST_KM * PX_PER_KM, EW = EH * 445 / 363;
const DROPS = [9.6, 10.0, 10.45, 10.95];   // four Everests land on "nearly four Everests"
const HowHigh: React.FC = () => {
  const f = useCurrentFrame();
  const fast = w31(5.56), top = w31(7.4);
  const cam = interpolate(f, [0, fast - 4, fast + 34], [6.2, 5.6, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const line = 7 / cam ** 0.85;
  const km = f < fast ? ramp(f, w31(3.64), fast, 0, 5.2, Easing.linear) : ramp(f, fast, top, 5.2, PLUME_KM, Easing.inOut(Easing.quad));
  const spread = ramp(f, top - 8, top + 22);
  const count = f < w31(6.5) ? 0 : Math.round(km);
  const puffs = plumePuffs(f, PX, GROUND - 56, kmY(PLUME_KM), Math.max(0, (km * PX_PER_KM - 56) / (PLUME_KM * PX_PER_KM - 56)), spread, f < w31(3.6) ? 0 : 1);
  // the camera looks at the hill first, then shows the whole height
  const look = (cam - 1) / 5.2;
  const tx = interpolate(look, [0, 1], [0, 960 - PX * 6.2]), ty = interpolate(look, [0, 1], [0, 900 - GROUND * 6.2]);
  const done = w31(11.36);
  return (
    <AbsoluteFill style={{background: '#fff', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: DROPS.map((d) => shake(f, w31(d) + 5, 5, 7)).join(' ')}}>
        <Svg>
          <g transform={`translate(${tx} ${ty}) scale(${cam})`}>
            <path d="M-3000 1010 L5000 1010" stroke={INK} strokeWidth={line}/>
            <Mass puffs={puffs} base="#6f6a70" light="#8d888e" line={line}/>
            <Hill x={PX} y={GROUND + line / 2} line={line}/>
          </g>
        </Svg>
        {/* ruler: grows with the plume */}
        {f >= fast + 30 && <Svg>
          <path d={`M1205 ${GROUND} L1205 ${kmY(km)}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={ramp(f, fast + 30, fast + 38)}/>
          {[0, 10, 20, 30, 33].map((k) => km >= k - 0.1 && <path key={k} d={`M${k === 33 ? 1165 : 1185} ${kmY(k)} L${k === 33 ? 1245 : 1225} ${kmY(k)}`} stroke={RED} strokeWidth={9} strokeLinecap="round"/>)}
        </Svg>}
        {DROPS.map((d, i) => {
          const at = w31(d), g = f - at;
          if (g < 0) return null;
          const squash = 1 - 0.1 * Math.exp(-Math.max(0, g - 5) / 4) * (g >= 5 ? 1 : 0);
          return <React.Fragment key={d}>
            <div style={{position: 'absolute', left: EX - EW / 2, top: GROUND - EH * (i + 1), transformOrigin: '50% 100%', transform: `translateY(${ramp(f, at, at + 5, -700, 0, Easing.in(Easing.quad))}px) scale(${2 - squash}, ${squash})`, zIndex: 10 - i}}><Pic n="everest" h={EH}/></div>
            {g >= 5 && <At x={1735} y={GROUND - EH * (i + 0.45)} s={pop(f, at + 5)}><Marker size={120} color={RED}>{i + 1}</Marker></At>}
          </React.Fragment>;
        })}
        <Svg><Draw d={`M1245 ${kmY(PLUME_KM)} L1640 ${kmY(PLUME_KM)}`} p={ramp(f, done, done + 9)} w={9} c={RED}/></Svg>
      </AbsoluteFill>
      {f >= w31(6.5) && <At x={262} y={235} s={pop(f, w31(6.5))} r={-4}><Marker size={250} color={RED}>{count}</Marker></At>}
      {f >= w31(7.4) && <At x={268} y={415} s={pop(f, w31(7.4))} r={-4}><Hand size={74}>km high</Hand></At>}
      <Svg><FromBehind x={interpolate(soft(f, fast), [0, 1], [-260, 235])} y={830} s={1.12} tilt={-6 + ramp(f, fast + 6, top) * 14} who="baker"/></Svg>
    </AbsoluteFill>
  );
};

// ---------- card 2: why a pine tree ----------
const TX = 1210, TBASE = 930, TTOP = 110;
const PineTree: React.FC = () => {
  const f = useCurrentFrame();
  const pine = t(3.7), trunk = t(4.8), out = t(5.9), half = t(6.62);
  const turn = ramp(f, pine, pine + 12);
  const puffs = plumePuffs(f, TX, TBASE - 78, TTOP, 1, 1);
  const crown = puffs.filter((q) => q.id >= 50).map((q) => ({...q, y: q.y + Math.sin(turn * Math.PI) * -22}));
  const smoke = puffs.filter((q) => q.id < 50);
  const grey = {base: '#6f6a70', light: '#8d888e'};
  const split = ramp(f, half, half + 9);
  const splitY = split * 940;
  const smokeHalf = [...puffs.filter((q) => q.id < 50), ...puffs.filter((q) => q.id >= 50)];
  return (
    <AbsoluteFill style={{background: '#f6c667', overflow: 'hidden'}}>
      <Svg>
        <circle cx={520} cy={330} r={120} fill="#fbe3a1"/>
        <path d="M-20 850 L1940 850 L1940 1100 L-20 1100 Z" fill="#4f9aa8" stroke={INK} strokeWidth={8}/>
        {[[690, 985], [960, 1000], [1620, 1000], [1790, 975], [800, 1050], [1420, 1045]].map(([x, y], i) => <path key={x} d={`M${x + Math.sin(f / 18 + i) * 12} ${y} q28 -16 56 0 q28 16 56 0`} fill="none" stroke="#d6eef0" strokeWidth={7} strokeLinecap="round"/>)}
        <path d="M-20 872 C200 846 420 868 640 858 C860 850 1040 874 1210 874 C1400 874 1600 846 1940 862 L1940 916 C1700 930 1500 922 1300 932 C1000 944 760 914 500 926 C300 932 100 920 -20 924 Z" fill="#8fae4b" stroke={INK} strokeWidth={8} strokeLinejoin="round"/>
        <clipPath id="treeSide"><path d={`M0 0 L${TX} 0 L${TX} ${splitY} L${W} ${splitY} L${W} 1080 L0 1080 Z`}/></clipPath>
        <g clipPath="url(#treeSide)">
        {turn > 0 && <path d={`M${TX - 40} 900 C${TX - 22} 700 ${TX - 26} 500 ${TX - 24} 320 L${TX - 130} 215 L${TX - 104} 200 L${TX - 8} 282 L${TX + 2} 190 L${TX + 24} 190 L${TX + 24} 282 L${TX + 112} 196 L${TX + 136} 212 L${TX + 32} 325 C${TX + 28} 500 ${TX + 24} 700 ${TX + 46} 900 Z`} fill="#a8643a" stroke={INK} strokeWidth={8} strokeLinejoin="round"/>}
        {turn > 0 && <path d={`M${TX - 4} 820 L${TX - 8} 700 M${TX + 10} 640 L${TX + 8} 520 M${TX - 8} 470 L${TX - 6} 390`} stroke="#6d3c20" strokeWidth={7} strokeLinecap="round"/>}
        {turn < 1 && <g opacity={1 - turn}><Mass puffs={smoke} {...grey} line={7}/></g>}
        <Mass puffs={crown} base={interpolateColors(turn, [0, 1], [grey.base, '#4f8040'])} light={interpolateColors(turn, [0, 1], [grey.light, '#75a552'])} line={7}/>
        </g>
        {turn < 1 && <g opacity={1 - turn}><Hill x={TX} y={TBASE - 24} line={7}/></g>}
        {/* the right half turns back into the cloud: same shape */}
        {split > 0 && <g><clipPath id="rightHalf"><rect x={TX} y={0} width={900} height={splitY}/></clipPath>
          <g clipPath="url(#rightHalf)"><Mass puffs={smokeHalf} {...grey} line={7}/><Hill x={TX} y={TBASE - 24} line={7}/></g>
          <path d={`M${TX} 60 L${TX} ${60 + 830 * split}`} stroke="#fff" strokeWidth={9} strokeDasharray="26 20" strokeLinecap="round"/></g>}
        <Draw d="M1120 320 L1080 320 L1080 872 L1120 872" p={ramp(f, trunk, trunk + 12)} w={13} c={RED}/>
        <Draw d="M1130 62 L850 62 M884 34 L850 62 L884 90" p={ramp(f, out, out + 10)} w={13} c={RED}/>
        <Draw d="M1290 62 L1570 62 M1536 34 L1570 62 L1536 90" p={ramp(f, out, out + 10)} w={13} c={RED}/>
      </Svg>
      {f >= trunk && <At x={880} y={600} s={pop(f, trunk)} r={-3}><Hand size={84}>tall trunk</Hand></At>}
      {f >= out + 3 && <At x={1700} y={250} s={pop(f, out + 3)} r={4}><div style={{textAlign: 'center'}}><Hand size={84}>wide</Hand><Hand size={84}>top</Hand></div></At>}
      <Svg>
        <path d="M-20 1100 L-20 900 C160 850 420 880 600 1100 Z" fill="#c98a4b" stroke={INK} strokeWidth={9}/>
        <FromBehind x={interpolate(soft(f, t(1.0)), [0, 1], [-300, 290])} y={735} s={1.25} tilt={6 + Math.sin(f / 26) * 1.5} who="pliny"/>
      </Svg>
      {f >= t(1.5) && <At x={300} y={505} s={pop(f, t(1.5))} r={-4}><Marker size={92} color="#fff" line={16}>PLINY</Marker></At>}
    </AbsoluteFill>
  );
};

const HITS: [number, string, number][] = [ // [frame, file, volume]
  [w31(5.56), 'whoosh', 0.4], [w31(6.5), 'pop', 0.4], [w31(7.4), 'pop', 0.4], ...DROPS.map((d): [number, string, number] => [w31(d) + 4, 'slam_thud', 0.4]), [w31(11.36), 'swish', 0.35],
  [C2 - 4, 'whoosh', 0.35], [C2 + t(1.5), 'pop', 0.4], [C2 + t(3.7), 'swish', 0.45], [C2 + t(4.8), 'pop', 0.45], [C2 + t(5.9), 'swish', 0.4], [C2 + t(6.62), 'tick', 0.5],
];
export const ExplainCardProof: React.FC = () => {
  const f = useCurrentFrame();
  const push = ramp(f, C2 - 4, C2 - 4 + PUSH, 0, 1920, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill style={{background: INK}}>
      {f < C2 + PUSH && <AbsoluteFill style={{transform: `translateX(${push}px)`}}><HowHigh/></AbsoluteFill>}
      <Sequence from={C2 - 4}><AbsoluteFill style={{transform: `translateX(${push - 1920}px)`}}><Sequence from={4} layout="none"><PineTree/></Sequence></AbsoluteFill></Sequence>
      <Sequence from={0} durationInFrames={C2}><Audio src={staticFile('vo/b31.wav')} startFrom={t(VO_SKIP)}/></Sequence>
      <Sequence from={C2}><Audio src={staticFile('vo/b32.wav')}/></Sequence>
      {HITS.map(([at, n, v], i) => <Sequence key={i} from={at} durationInFrames={45}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v}/></Sequence>)}
    </AbsoluteFill>
  );
};
