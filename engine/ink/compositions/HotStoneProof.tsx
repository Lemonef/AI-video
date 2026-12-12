// ep04 EXPLAIN card: b40 + b41 (pumice: light as popcorn, but hotter than boiling water). Somebody DOES something and it goes
// wrong, with a close-up circle on the point (why Zen likes the monk plate, 2026-12-12). Word times: Whisper on vo/b40, b41.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {At, Draw, Hand, INK, Marker, Pic, pop, ramp, shake, soft, Svg, t} from './BuildCardProof';

const RED = '#c8372d', STONE = '#d9d5ca', HOLE = '#8d877b';
const W = 1920, H = 1080, GROUND = 965;
const B41 = t(6.68 + 0.3);                        // b41 starts after b40 + the episode's 0.3 s gap (voice.json)
export const HOT_STONE_PROOF_FRAMES = B41 + t(8.1) + 12;
const h = (sec: number) => B41 + t(sec);          // a b41 word time on the card clock

const hash = (n: number) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5; return s - Math.floor(s); };

// ---------- stones ----------
export const Pebble: React.FC<{x: number; y: number; r: number; turn?: number; stone?: string}> = ({x, y, r, turn = 0, stone = STONE}) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <ellipse rx={r} ry={r * 0.74} fill={stone} stroke={INK} strokeWidth={Math.max(4, r * 0.16)}/>
    <circle cx={-r * 0.35} cy={-r * 0.1} r={r * 0.12} fill={HOLE}/><circle cx={r * 0.2} cy={-r * 0.3} r={r * 0.1} fill={HOLE}/><circle cx={r * 0.3} cy={r * 0.25} r={r * 0.13} fill={HOLE}/>
  </g>
);
const RAIN_N = 70;
const Rain: React.FC<{f: number; density: number}> = ({f, density}) => (
  <g>{Array.from({length: RAIN_N}, (_, i) => {
    if (hash(i + 40) > density) return null;
    const life = 20 + hash(i) * 14, k = (f + hash(i + 7) * 60) / life, turn = Math.floor(k);
    return <Pebble key={i} x={hash(i * 3 + turn * 11) * W} y={-40 + (k - turn) * (GROUND + 60)} r={11 + hash(i + 90) * 13} turn={f * 9 + i * 40}/>;
  })}</g>
);
const ROW = 33, COL = 50;
export const PILE_GROUND = GROUND;
/** Heap of stones whose top edge climbs; every stone stays where it fell. */
export const Pile: React.FC<{height: number; stone?: string}> = ({height, stone}) => height <= 2 ? null : (
  <g>{Array.from({length: Math.ceil((height + 60 + H - GROUND) / ROW)}, (_, up) => {
    const row = Math.ceil((height + 60 + H - GROUND) / ROW) - 1 - up;   // top rows first, so lower stones overlap them
    return Array.from({length: Math.ceil(W / COL) + 2}, (_, c) => {
      const id = row * 97 + c, x = c * COL + (row % 2) * COL / 2 + hash(id) * 16 - 30, y = H + 10 - row * ROW + hash(id + 5) * 10;
      const edge = GROUND - height - 12 * Math.sin(x / 260) - 8 * Math.sin(x / 90);
      return y < edge ? null : <Pebble key={id} x={x} y={y} r={30 + hash(id + 2) * 8} turn={hash(id + 8) * 60 - 30} stone={stone}/>;
    });
  })}</g>
);
const HOLES: [number, number, number][] = [[-120, -70, 30], [-40, -118, 22], [50, -90, 34], [135, -50, 24], [-170, 10, 22], [-75, 5, 38], [20, -10, 20], [95, 25, 36], [175, 30, 18], [-130, 85, 26], [-30, 90, 32], [55, 105, 22], [125, 95, 20], [-5, -65, 14], [-100, -20, 12], [60, 60, 13]];
const BigStone: React.FC<{f: number; from: number}> = ({f, from}) => (
  <g>
    <path d="M-225 20 C-235 -70 -160 -150 -60 -165 C40 -185 170 -150 215 -60 C250 20 215 120 120 150 C20 180 -120 175 -185 120 C-212 95 -222 60 -225 20 Z" fill={STONE} stroke={INK} strokeWidth={13}/>
    {HOLES.map(([x, y, r], i) => { const s = pop(f, from + i * 2); return s <= 0 ? null : <ellipse key={i} cx={x} cy={y} rx={r * s} ry={r * 0.82 * s} fill={HOLE} stroke={INK} strokeWidth={6}/>; })}
  </g>
);
const Heat: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-34, 0, 34].map((dx, i) => <path key={dx} d={`M${dx} 0 q${10 * Math.sin(f / 4 + i)} -14 0 -28 q${-10 * Math.sin(f / 4 + i)} -14 0 -28`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round"/>)}</g>
);

// ---------- people ----------
const MAN_X = 130, MAN_H = 664, MAN_TOP = GROUND + 8 - MAN_H;
const Man: React.FC<{n: string; x: number; top: number; s?: number; r?: number}> = ({n, x, top, s = 1, r = 0}) => (
  <Img src={staticFile(`ink/cast_card/${n}.png`)} style={{position: 'absolute', left: x, top, transform: `rotate(${r}deg) scale(${s})`, transformOrigin: '50% 100%'}}/>
);
const HAND = {x: MAN_X + 327, y: MAN_TOP + 262};  // the stone in you_hold_stone.png

// ---------- thermometer: one scale for everything on it ----------
const TH = {x: 1150, zero: 800, perDeg: 4.6};
const TILE_REST = 46;                             // the stone sits ON the top curve of the tile picture
const degY = (c: number) => TH.zero - c * TH.perDeg;

/** white = white paper: the orange heat only flashes instead of staying. */
export const HotStoneProof: React.FC<{white?: boolean}> = ({white}) => {
  const f = useCurrentFrame();
  const man = t(1.45), lens = t(2.42), flip = t(4.0), rain = t(5.0);
  const hot = h(1.12), tile = h(1.96), rise = h(2.82), top = h(3.75), boil = h(5.2), grow = h(6.4);
  const lensS = f < rain ? pop(f, lens) : 1 - ramp(f, rain, rain + 6);
  const turn = ramp(f, flip, flip + 10, 0, Math.PI, Easing.inOut(Easing.quad));
  const isCorn = turn > Math.PI / 2;
  const density = f < man ? 0.12 : f < rain ? 0.1 : f < h(0.1) ? ramp(f, rain, rain + 12, 0.1, 0.9) : f < grow ? 0.22 : ramp(f, grow, grow + 10, 0.22, 1);
  const deg = f < tile ? 22 : ramp(f, rise, top, 22, 120, Easing.inOut(Easing.quad));
  const away = ramp(f, grow - 4, grow + 9, 0, 1300, Easing.in(Easing.cubic));
  const height = ramp(f, rain, h(0), 0, 34) + ramp(f, grow, h(7.9), 0, 335, Easing.inOut(Easing.quad));
  const flash = ramp(f, hot, hot + 10, 0, 2300, Easing.out(Easing.quad));
  const manIn = soft(f, man);
  // the burning stone flies off the hand and lands on the roof tile
  const fly = ramp(f, hot, tile + 6, 0, 1, Easing.linear);
  const land = {x: 1500, y: degY(deg) - 70 + TILE_REST};
  const stone = {x: HAND.x + (land.x - HAND.x) * fly, y: HAND.y + (land.y - HAND.y) * fly - Math.sin(fly * Math.PI) * 420};
  return (
    <AbsoluteFill style={{background: white ? '#fff' : '#a8c4d1', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: shake(f, hot, 12)}}>
        <Svg>
          <circle cx={HAND.x} cy={HAND.y} r={flash} fill="#f3a95c" opacity={white ? 1 - ramp(f, hot + 6, hot + 18) : 1}/>
          <Rain f={f} density={density}/>
          <rect x={-40} y={GROUND} width={W + 80} height={200} fill={f >= hot ? '#c9793a' : '#86a3b1'}/>
          <path d={`M-40 ${GROUND} L${W + 40} ${GROUND}`} stroke={INK} strokeWidth={9}/>
        </Svg>

        {/* the first stone lands alone */}
        {f < man + 12 && <Svg><Pebble x={960 + ramp(f, 12, 30, 0, 60, Easing.linear)} y={interpolate(f, [0, 12, 18, 24, 28, 32], [-60, GROUND - 24, GROUND - 130, GROUND - 24, GROUND - 60, GROUND - 24], {extrapolateRight: 'clamp'})} r={34} turn={Math.min(f, 32) * 8}/></Svg>}

        {/* he catches one, looks at it, gets burnt */}
        {f < man && <Img src={staticFile('ink/cast_card/you_look_up.png')} style={{position: 'absolute', left: MAN_X, top: GROUND + 8 - MAN_H, height: MAN_H}}/>}
        {f >= man && f < hot && <Man n="you_hold_stone" x={MAN_X} top={MAN_TOP + 26 * Math.sin(Math.min(1, manIn) * Math.PI)} r={f > h(0.2) ? Math.sin(f / 3) * 1.2 : 0}/>}
        {f >= hot && f < grow && <Man n="you_burnt" x={MAN_X + Math.sin(f * 1.7) * 7 * Math.exp(-(f - hot) / 16)} top={MAN_TOP + 8 - ramp(f, hot, hot + 4, 0, 70) + ramp(f, hot + 4, hot + 9, 0, 70, Easing.in(Easing.quad))}/>}

        {/* close-up circle on the stone in his hand */}
        {lensS > 0 && <Svg>
          <path d={`M${HAND.x + 30} ${HAND.y - 26} L1180 220 M${HAND.x + 30} ${HAND.y + 22} L1180 776`} stroke={INK} strokeWidth={7} opacity={lensS >= 0.9 ? 1 : 0}/>
          <g transform={`translate(1330 490) scale(${lensS})`}>
            <circle r={335} fill="#fff" stroke={INK} strokeWidth={15}/>
            <g transform={`translate(0 ${Math.sin(f / 9) * 9}) scale(${Math.max(0.02, Math.abs(Math.cos(turn)))} 1)`}>{!isCorn && <BigStone f={f} from={t(3.0)}/>}</g>
          </g>
        </Svg>}
        {isCorn && lensS > 0 && <At x={1330} y={490 + Math.sin(f / 9) * 9} s={lensS} sx={Math.abs(Math.cos(turn))}><Pic n="popcorn" h={372}/></At>}

        {/* thermometer, roof tile, kettle */}
        {f >= tile - 8 && f < grow + 10 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${away + (1 - soft(f, tile - 8)) * 900}px)`}}>
          <Svg>
            <rect x={TH.x - 46} y={130} width={92} height={720} rx={46} fill="#fff" stroke={INK} strokeWidth={13}/>
            <circle cx={TH.x} cy={872} r={84} fill={RED} stroke={INK} strokeWidth={13}/>
            <rect x={TH.x - 21} y={degY(deg)} width={42} height={880 - degY(deg)} rx={18} fill={RED}/>
            {[0, 20, 40, 60, 80, 100, 120, 140].map((c) => <path key={c} d={`M${TH.x + 18} ${degY(c)} L${TH.x + 40} ${degY(c)}`} stroke={INK} strokeWidth={6}/>)}
            <path d={`M${TH.x + 50} ${degY(deg)} L1370 ${degY(deg)}`} stroke={RED} strokeWidth={9} strokeDasharray="22 16"/>
            <Draw d={`M${TH.x - 56} ${degY(100)} L960 ${degY(100)}`} p={ramp(f, boil, boil + 7)} w={9}/>
          </Svg>
          <At x={1530} y={degY(deg) + 30}><Pic n="roof_tile" h={300}/></At>
          {f >= rise && <At x={1530} y={degY(deg) + 290} s={1 + 0.16 * Math.exp(-Math.abs(f - h(5.0)) / 5)}><Marker size={210} color={RED} line={22}>{`${Math.round(deg)}°`}</Marker></At>}
          {f >= boil && <At x={830} y={degY(100) - 10} s={pop(f, boil)}><Pic n="kettle" h={250}/></At>}
          {f >= boil + 5 && <At x={830} y={degY(100) + 215} s={pop(f, boil + 5)} r={-3}><div style={{textAlign: 'center'}}><Marker size={110} color="#fff" line={16}>100°</Marker><Hand size={56}>boiling</Hand></div></At>}
        </div>}
        {f >= hot && f < grow && <Svg><Pebble {...stone} r={42} turn={fly * 700}/><Heat x={stone.x} y={stone.y - 52} s={1} f={f}/></Svg>}

        {/* the pile keeps growing */}
        {f >= grow && <Man n="you_tray" x={interpolate(soft(f, grow), [0, 1], [MAN_X, 760])} top={GROUND + 8 - 671 - ramp(f, grow + 12, h(7.9), 0, 70)}/>}
        {f >= grow + 8 && <Svg>{Array.from({length: 14}, (_, i) => {
          const at = grow + 8 + i * 2.6, row = i < 7 ? 0 : i < 12 ? 1 : 2, c = i < 7 ? i - 3 : i < 12 ? i - 9 : i - 12.5;
          const y = GROUND + 8 - 671 - ramp(f, grow + 12, h(7.9), 0, 70) + 8 - row * 34;
          return f < at ? null : <Pebble key={i} x={938 + c * 44} y={ramp(f, at, at + 6, -60, y, Easing.in(Easing.quad))} r={27} turn={i * 37}/>;
        })}</Svg>}
        <Svg><Pile height={height}/></Svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const HITS: [number, string, number][] = [ // [frame, file, volume]
  [11, 'tick', 0.7], [23, 'tick', 0.45], [t(1.45), 'swish', 0.35], [t(2.42), 'pop', 0.5], ...[0, 6, 12, 18, 24].map((d): [number, string, number] => [t(3.0) + d, 'tick', 0.3]), [t(4.1), 'pop', 0.55], [t(5.0), 'swish', 0.35],
  [h(1.12), 'slam_thud', 0.5], [h(1.2), 'whoosh', 0.35], [h(2.1), 'tick', 0.6], [h(2.82), 'swish', 0.4], [h(5.2), 'pop', 0.5], [h(6.4), 'whoosh', 0.4], ...[0, 5, 10, 15, 20, 25].map((d): [number, string, number] => [h(6.75) + d, 'tick', 0.35]),
];
export const HotStone: React.FC = () => (
  <AbsoluteFill>
    <HotStoneProof/>
    <Audio src={staticFile('vo/b40.wav')}/>
    <Sequence from={B41}><Audio src={staticFile('vo/b41.wav')}/></Sequence>
    {HITS.map(([at, n, v], i) => <Sequence key={i} from={Math.round(at)} durationInFrames={45}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);
