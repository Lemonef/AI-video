// ep04 shared parts: voice clock, camera over a scene picture, photo print, people, the three doors (running thread).
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {At, Hand, INK, Marker, Pic, pop, ramp, Svg, t} from '../compositions/BuildCardProof';
import voice from './voice.json';

export type Beat = keyof typeof voice;
export const RED = '#c8372d', PAPER = '#f7efdc';
/** Frame on the episode clock where a beat's voice starts. */
export const beatAt = (b: Beat) => t(voice[b].start);
/** Frame, counted from the start of beat `from`, where second `sec` of beat `b` is heard. */
export const since = (from: Beat, b: Beat, sec: number) => t(voice[b].start + sec) - beatAt(from);

/** 'mix' is the ep04 release look (Zen 2026-12-13: all white = "too white", all colour = "spammed on every cards", "meet in the middle").
 *  White is normal; `keep` = this card gets its colour because it is a big moment, heat or mood, or a real place. 'white' and 'colour' still render the two extremes. */
export type Look = 'mix' | 'white' | 'colour';
export const coloured = (look: Look, keep?: boolean) => look === 'colour' || (look === 'mix' && !!keep);
export const Card: React.FC<{look: Look; colour: string; keep?: boolean; children: React.ReactNode}> = ({look, colour, keep, children}) => (
  <AbsoluteFill style={{background: coloured(look, keep) ? colour : '#fff', overflow: 'hidden'}}>{children}</AbsoluteFill>
);

/** [frame, centre x 0..1, centre y 0..1, zoom]; two keys one frame apart = a cut. */
export type CamKey = [number, number, number, number];
/** children = drawn on the picture itself, in 1920x1080 picture coordinates. */
export const Scene: React.FC<{n: string; f: number; keys: CamKey[]; move?: string; children?: React.ReactNode}> = ({n, f, keys, move, children}) => {
  const v = (i: 1 | 2 | 3) => interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[i]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const z = v(3), edge = 0.5 / z; // keep the picture covering the frame
  const cx = Math.min(1 - edge, Math.max(edge, v(1))), cy = Math.min(1 - edge, Math.max(edge, v(2)));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      <AbsoluteFill style={{transform: move}}>
        <div style={{position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * 1920 * z}px, ${540 - cy * 1080 * z}px) scale(${z})`}}>
          <Img src={staticFile(`ink/scenes_v2/${n}.png`)} style={{position: 'absolute', width: 1920, height: 1080}}/>{children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Person: React.FC<{n: string; x: number; foot: number; h: number; s?: number; r?: number; flip?: boolean}> = ({n, x, foot, h, s = 1, r = 0, flip}) => (
  <Img src={staticFile(`ink/cast_card/${n}.png`)} style={{position: 'absolute', left: x, top: foot - h, height: h, transformOrigin: '50% 100%', transform: `translateX(-50%) rotate(${r}deg) scale(${flip ? -s : s}, ${s})`}}/>
);

/** Somebody ON a seat (sofa, step). The *_sit drawings sit on the ground, so on furniture the body hangs in front of it (Zen 2026-12-13).
 *  Here only the upper body is used: its hem rests at `seat`, the legs are drawn new, knees at the seat edge, feet on `floor`. h = size of the whole drawing. */
const SIT = {today_sit: {w: 171, h: 317, hem: 280}, you_sit: {w: 162, h: 318, hem: 284}};
export const Seated: React.FC<{n: keyof typeof SIT; x: number; seat: number; floor: number; h: number; s?: number}> = ({n, x, seat, floor, h, s = 1}) => {
  const {w, h: H, hem} = SIT[n], k = h / H, m = w / 2, foot = hem + (floor - seat) / k;
  return (
    <div style={{position: 'absolute', left: x - m * k, top: seat - hem * k, width: w * k, height: foot * k, transformOrigin: '50% 100%', transform: `scale(${s})`}}>
      <svg width={w * k} height={foot * k} viewBox={`0 0 ${w} ${foot}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {[-1, 1].map((d) => <path key={d} d={`M${m + d * 17} ${hem - 6} Q${m + d * 40} ${hem - 4} ${m + d * 41} ${hem + 14} L${m + d * 37} ${foot - 5} l${d * 23} 4`} fill="none" stroke={INK} strokeWidth={6.6} strokeLinecap="round" strokeLinejoin="round"/>)}
      </svg>
      <Img src={staticFile(`ink/cast_card/${n}.png`)} style={{position: 'absolute', left: 0, top: 0, width: w * k, height: H * k, clipPath: `polygon(${[[0, 0], [w, 0], [w, 227], [m + 60, 229], [m + 55, 238], [m + 35, hem], [m - 35, hem], [m - 55, 238], [m - 60, 229], [0, 227]].map(([a, b]) => `${a * k}px ${b * k}px`).join(',')})`}}/>
    </div>
  );
};

/** Real photo as a print lying on the card. */
export const Print: React.FC<{n: string; w: number; x: number; y: number; r: number; s: number}> = ({n, w, x, y, r, s}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`, background: '#fff', border: `7px solid ${INK}`, padding: 22, boxShadow: '0 16px 0 rgba(29,26,24,.22)'}}>
    <Img src={staticFile(`ink/photos/${n}.jpg`)} style={{width: w, display: 'block'}}/>
  </div>
);

// ---------- the three doors: reasons 1, 2, 3 (b4 b5 b21 b24 b28 b49 b77 b79) ----------
export const DOOR_FOOT = 850;
const DOOR_W = 290, DOOR_H = 500;
export const doorX = (i: number) => 420 + i * 540;
const DOOR_COLOURS = ['#7d9a5a', '#5f8fa3', '#a5532f'];
const TICK = 'M-52 2 L-14 42 L58 -48';
export const Door: React.FC<{i: number; f: number; at: number; mark?: 'good' | 'trap'; markAt?: number; glow?: boolean; open?: number; children?: React.ReactNode}> = ({i, f, at, mark, markAt = 0, glow, open = 0, children}) => {
  if (f < at) return null;
  const y = ramp(f, at, at + 6, -980, 0, Easing.in(Easing.quad));
  const g = f - at - 6, squash = g >= 0 ? 1 - 0.09 * Math.exp(-g / 4) : 1;
  const x = doorX(i), top = DOOR_FOOT - DOOR_H;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${DOOR_FOOT}px`, transform: `translateY(${y}px) scale(${2 - squash}, ${squash})`}}>
      <Svg>
        {glow && <path d={`M${x - 230} ${DOOR_FOOT + 44} L${x - 90} -20 L${x + 90} -20 L${x + 230} ${DOOR_FOOT + 44} Z`} fill="#ffd84d" opacity={0.6}/>}
        <path d={`M${x - DOOR_W / 2 - 42} ${DOOR_FOOT} V${top - 38} H${x + DOOR_W / 2 + 42} V${DOOR_FOOT} Z`} fill="#d9cfb8" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
        <rect x={x - DOOR_W / 2} y={top} width={DOOR_W} height={DOOR_H} fill="#fff6dd" stroke={INK} strokeWidth={10}/>
      </Svg>
      {open > 0 && <div style={{position: 'absolute', left: x - DOOR_W / 2 + 5, top: top + 5, width: DOOR_W - 10, height: DOOR_H - 10, overflow: 'hidden'}}>{children}</div>}
      <Svg>
        {[-1, 1].map((side) => <g key={side} transform={`translate(${x + side * DOOR_W / 2} 0) scale(${side * (1 - 0.84 * open)} 1)`}>
          <rect x={-DOOR_W / 2} y={top} width={DOOR_W / 2} height={DOOR_H} fill={DOOR_COLOURS[i]} stroke={INK} strokeWidth={9}/>
          {[0, 1].map((r) => <rect key={r} x={-DOOR_W / 2 + 26} y={top + 190 + r * 150} width={DOOR_W / 2 - 52} height={118} fill="none" stroke={INK} strokeWidth={6}/>)}
          {side === 1 && <circle cx={-DOOR_W / 2 + 24} cy={DOOR_FOOT - 200} r={15} fill="#ffd84d" stroke={INK} strokeWidth={6}/>}
        </g>)}
      </Svg>
      <div style={{position: 'absolute', left: x, top: top + 98 - 136 * open, transform: `translate(-50%, -50%) scale(${1 - 0.25 * open})`, background: PAPER, border: `8px solid ${INK}`, borderRadius: 22, padding: '2px 34px'}}><Marker size={108}>{i + 1}</Marker></div>
      {mark === 'good' && f >= markAt && <Svg><g transform={`translate(${x} ${top - 110 - 60 * open}) scale(${pop(f, markAt)})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={TICK} stroke={INK} strokeWidth={40}/><path d={TICK} stroke="#63a84f" strokeWidth={24}/></g></Svg>}
      {mark === 'trap' && f >= markAt && <div style={{position: 'absolute', left: x, top: DOOR_FOOT - 40, transform: `translate(-50%, -50%) scale(${pop(f, markAt)})`}}><Pic n="bear_trap" h={250}/></div>}
    </div>
  );
};

export const Tag: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 66}) => (
  <div style={{background: PAPER, border: `8px solid ${INK}`, padding: '8px 34px'}}><Hand size={size}>{children}</Hand></div>
);

// ---------- bay map (b25 b36 b47 b83): not to scale in detail, the order of the places is right ----------
export const MISENUM = {x: 330, y: 452}, POMPEII = {x: 1500, y: 760}, STABIAE = {x: 1385, y: 905}, VESUVIUS = {x: 1490, y: 520};
export const BayMap: React.FC<{sea?: string; volcano?: string; children?: React.ReactNode}> = ({sea = '#8fc1d6', volcano = 'green_hill', children}) => (
  <AbsoluteFill style={{background: sea, overflow: 'hidden'}}>
    <Svg>
      {[[180, 640], [520, 760], [820, 560], [330, 900], [980, 800], [640, 480]].map(([x, y]) => <path key={x} d={`M${x} ${y} q26 -20 52 0 t52 0 t52 0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75}/>)}
      <path d="M-20 -20 H1940 V1100 H560 C600 1030 700 1010 830 1012 C1010 1014 1150 985 1290 930 C1370 890 1420 830 1412 770 C1404 700 1330 640 1260 560 C1180 460 1060 390 930 360 C780 326 640 330 540 372 C470 402 440 440 400 486 C360 530 290 520 282 466 C276 420 330 400 320 356 C300 290 120 270 -20 262 Z" fill="#ecdcae" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
    </Svg>
    <At x={VESUVIUS.x + 40} y={VESUVIUS.y - 80}><Pic n={volcano} h={volcano === 'column' ? 400 : 250}/></At>
    {children}
  </AbsoluteFill>
);
export const Pin: React.FC<{x: number; y: number; s: number; label: string; dx?: number; dy?: number}> = ({x, y, s, label, dx = 0, dy = 78}) => (
  <>
    <Svg><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 C-40 -56 -52 -78 -52 -104 A52 52 0 0 1 52 -104 C52 -78 40 -56 0 0 Z" fill={RED} stroke={INK} strokeWidth={9}/><circle cy={-104} r={19} fill="#fff" stroke={INK} strokeWidth={7}/></g></Svg>
    <At x={x + dx} y={y + dy - 30} s={s}><Marker size={72} color="#fff" line={18}>{label}</Marker></At>
  </>
);
