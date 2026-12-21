import React from 'react';
import {Img, staticFile} from 'remotion';
import {INK} from '../../compositions/BuildCardProof';

// Same foot-anchored cutout contract as the ep04 kit.
export const Person: React.FC<{n: string; x: number; foot: number; h: number; s?: number; r?: number; flip?: boolean}> = ({n, x, foot, h, s = 1, r = 0, flip}) => (
  <Img src={staticFile(`ink/cast_card/${n}.png`)} style={{position: 'absolute', left: x, top: foot - h, height: h, transformOrigin: '50% 100%', transform: `translateX(-50%) rotate(${r}deg) scale(${flip ? -s : s}, ${s})`}}/>
);

export const Sticker: React.FC<{n: string; x: number; foot: number; h: number; w?: number; r?: number}> = ({n, x, foot, h, w, r = 0}) => (
  <Img src={staticFile(`ink/stickers/${n}.png`)} style={{position: 'absolute', left: x, top: foot - h, height: h, width: w, transform: `translateX(-50%) rotate(${r}deg)`, transformOrigin: '50% 100%'}}/>
);

// Dots follow the supplied artwork's silhouette; no replacement figure is drawn.
export const Ghost: React.FC<{id: string; n: string; person?: boolean; x: number; foot: number; w: number; h: number; r?: number}> = ({id, n, person, x, foot, w, h, r = 0}) => (
  <svg width={w + 20} height={h + 20} style={{position: 'absolute', left: x - w / 2 - 10, top: foot - h - 10, overflow: 'visible', transform: `rotate(${r}deg)`, transformOrigin: '50% 100%'}}>
    <defs>
      <filter id={`${id}-edge`} x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="outer"/><feComposite in="outer" in2="SourceAlpha" operator="out"/></filter>
      <pattern id={`${id}-dots`} width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.3" fill={INK}/></pattern>
      <mask id={`${id}-mask`}><image href={staticFile(`ink/${person ? 'cast_card' : 'stickers'}/${n}.png`)} x="10" y="10" width={w} height={h} preserveAspectRatio="none" filter={`url(#${id}-edge)`}/></mask>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id}-dots)`} mask={`url(#${id}-mask)`}/>
  </svg>
);
