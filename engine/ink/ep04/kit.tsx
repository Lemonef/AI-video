// ep04 shared parts: voice clock, camera over a scene picture, photo print, people, the three doors (running thread).
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {INK, Marker, Pic, pop, ramp, Svg, t} from '../compositions/BuildCardProof';
import voice from './voice.json';

export type Beat = keyof typeof voice;
export const RED = '#c8372d', PAPER = '#f7efdc';
/** Frame on the episode clock where a beat's voice starts. */
export const beatAt = (b: Beat) => t(voice[b].start);
/** Frame, counted from the start of beat `from`, where second `sec` of beat `b` is heard. */
export const since = (from: Beat, b: Beat, sec: number) => t(voice[b].start + sec) - beatAt(from);

/** 'mix' = the one we ship: white main, `keep` cards stay coloured (Zen 2026-12-12: "both good in own way").
 *  'white' = all white, 'colour' = a colour on every card; both stay renderable. */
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
export const Door: React.FC<{i: number; f: number; at: number; mark?: 'good' | 'trap'; markAt?: number; glow?: boolean}> = ({i, f, at, mark, markAt = 0, glow}) => {
  if (f < at) return null;
  const y = ramp(f, at, at + 6, -980, 0, Easing.in(Easing.quad));
  const g = f - at - 6, squash = g >= 0 ? 1 - 0.09 * Math.exp(-g / 4) : 1;
  const x = doorX(i), top = DOOR_FOOT - DOOR_H;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${DOOR_FOOT}px`, transform: `translateY(${y}px) scale(${2 - squash}, ${squash})`}}>
      <Svg>
        {glow && <path d={`M${x - 230} ${DOOR_FOOT + 44} L${x - 90} -20 L${x + 90} -20 L${x + 230} ${DOOR_FOOT + 44} Z`} fill="#ffd84d" opacity={0.6}/>}
        <path d={`M${x - DOOR_W / 2 - 42} ${DOOR_FOOT} V${top - 38} H${x + DOOR_W / 2 + 42} V${DOOR_FOOT} Z`} fill="#d9cfb8" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
        <rect x={x - DOOR_W / 2} y={top} width={DOOR_W} height={DOOR_H} fill={DOOR_COLOURS[i]} stroke={INK} strokeWidth={10}/>
        <path d={`M${x} ${top} V${DOOR_FOOT}`} stroke={INK} strokeWidth={7}/>
        {[0, 1].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={x - DOOR_W / 2 + 26 + c * DOOR_W / 2} y={top + 190 + r * 150} width={DOOR_W / 2 - 52} height={118} fill="none" stroke={INK} strokeWidth={6}/>))}
        <circle cx={x + 24} cy={DOOR_FOOT - 200} r={15} fill="#ffd84d" stroke={INK} strokeWidth={6}/>
      </Svg>
      <div style={{position: 'absolute', left: x, top: top + 98, transform: 'translate(-50%, -50%)', background: PAPER, border: `8px solid ${INK}`, borderRadius: 22, padding: '2px 34px'}}><Marker size={108}>{i + 1}</Marker></div>
      {mark === 'good' && f >= markAt && <Svg><g transform={`translate(${x} ${top - 110}) scale(${pop(f, markAt)})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={TICK} stroke={INK} strokeWidth={40}/><path d={TICK} stroke="#63a84f" strokeWidth={24}/></g></Svg>}
      {mark === 'trap' && f >= markAt && <div style={{position: 'absolute', left: x, top: DOOR_FOOT - 40, transform: `translate(-50%, -50%) scale(${pop(f, markAt)})`}}><Pic n="bear_trap" h={250}/></div>}
    </div>
  );
};
