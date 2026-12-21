import React from 'react';
import {AbsoluteFill, Easing, getStaticFiles, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {At, Hand, INK, Marker, Pic, pop, RED, slam, t, YELLOW} from '../compositions/BuildCardProof';
import voice from './voice.json';

// Keep pushes and pulls subtle between cuts.
export const MAX_PUSH = 1.3;
// Preserve detail during movement while allowing tight stills.
export const MAX_ZOOM = 2.2;
// Photos are shown whole; only a gentle push is allowed (Zen 2026-12-21: "can't even see").
export const MAX_PHOTO_ZOOM = 1.12;
// Preserve the opening pair, spokes, flood and water glint accents.
export const EXEMPT = [0, 1.66, 295.3, 369.8, 439.8] as const;

export const beatAt = (beat: keyof typeof voice) => t(voice[beat].start);
// A photo from another place than the story says so on screen; places from assets/ink/photos/CREDITS.md.
const PHOTO_PLACE: Record<string, string> = {
  'beas-bank': 'BEAS RIVER, INDIA',
  'indus-downstream': 'INDUS RIVER, SKARDU',
  'dune-slope': 'MARANJAB DESERT, IRAN',
  'dune-sea': 'MARANJAB DESERT, IRAN',
  'nushki-wind': 'NUSHKI DESERT, PAKISTAN',
};
type View = [x: number, y: number, zoom: number];
export type Shot = [seconds: number, file: string, start: View, end?: View];
const paper = '#f7efdc';
const dark = '#17151a';

export const Picture: React.FC<{shot: Shot; frames: number}> = ({shot, frames}) => {
  const f = useCurrentFrame();
  const [, name, start, end = start] = shot;
  if (name === 'arrian-card') return (
    <AbsoluteFill style={{background: paper}}>
      <At x={392} y={526} s={pop(f, 0)}>
        <Pic n="kid_stick" h={820}/>
        <At x={194} y={540} r={-4}><Pic n="scroll" h={336}/></At>
      </At>
      <At x={1240} y={306} s={slam(f, 0, 1.12)} r={-3}>
        <Marker size={240} color={RED}>ARRIAN</Marker>
      </At>
      {['wrote it ~450 years later', 'from men who were there'].map((label, i) => (
        <At key={label} x={1240} y={568 + i * 198} r={i ? -1 : 1}
          s={pop(f, t(i ? .38 : .16))}>
          <div style={{background: i ? 'white' : YELLOW, padding: '14px 32px',
            border: `6px solid ${INK}`, boxShadow: `0 9px 0 ${INK}`}}>
            <Hand size={80}>{label}</Hand>
          </div>
        </At>
      ))}
    </AbsoluteFill>
  );
  if (['WHY?', 'NO', 'WE ARE NOT GOING'].includes(name)) return (
    <AbsoluteFill style={{background: dark}}>
      <At x={960} y={540} s={slam(f, 0, name.length > 4 ? 1.12 : 1.45)} r={-2}><Marker size={name.length > 4 ? 184 : 410} color={paper}>{name}</Marker></At>
    </AbsoluteFill>
  );

  const scene = /^s\d+-/.test(name);
  const path = scene ? `ink/scenes/${name}.png` : `ink/photos/${name}.jpg`;
  if (!scene && !getStaticFiles().some(file => file.name === path)) {
    return <AbsoluteFill style={{background: dark}}/>;
  }
  const [x, y, rawZoom] = start.map((v, i) => interpolate(f, [0, frames - 1], [v, end[i]], {
    easing: Easing.inOut(Easing.quad), extrapolateRight: 'clamp',
  }));
  const z = scene ? rawZoom : Math.min(rawZoom, MAX_PHOTO_ZOOM);
  const edge = 0.5 / z;
  const clamp = (v: number) => Math.min(1 - edge, Math.max(edge, v));
  const transform = `translate(${960 - clamp(x)*1920*z}px, ${540 - clamp(y)*1080*z}px) scale(${z})`;
  return (
    <AbsoluteFill style={{background: paper, overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: '0 0', transform}}>
        {scene ? <Img src={staticFile(path)} style={{width: 1920, height: 1080,
          filter: name === 's27-divide' ? 'sepia(.48) saturate(.78)' : undefined}}/> :
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <Img src={staticFile(path)} style={{maxWidth: 1740, maxHeight: 960, padding: 22, background: 'white',
              border: `7px solid ${INK}`, boxShadow: '0 16px 0 rgba(29,26,24,.22)', transform: 'rotate(-1deg)'}}/>
          </AbsoluteFill>}
      </AbsoluteFill>
      {!scene && PHOTO_PLACE[name] && <At x={960} y={985}>
        <div style={{background: 'white', padding: '6px 26px', border: `5px solid ${INK}`, whiteSpace: 'nowrap'}}>
          <Hand size={52}>{PHOTO_PLACE[name]}</Hand>
        </div>
      </At>}
    </AbsoluteFill>
  );
};
