// ep04 (Pompeii): all parts on one voice clock. `part` = one part alone (for a quick render), null = everything built so far.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {t} from '../compositions/BuildCardProof';
import {Beat, beatAt, Look} from './kit';
import {MINUTE1} from './minute1';
import {MINUTE2} from './minute2';
import {MINUTE3} from './minute3';
import {MINUTE4} from './minute4';
import {MINUTE5} from './minute5';
import {MINUTE6} from './minute6';
import {MINUTE7} from './minute7';
import {MINUTE8} from './minute8';
import voice from './voice.json';

export type CardProps = {look: Look};
/** [first beat, picture, beat that ends it, frames it stays under the next card] */
export type CardRow = [Beat, React.FC<CardProps>, Beat, number?];
/** [beat, sfx file, volume, seconds inside the beat...] */
export type Hit = [Beat, string, number, ...number[]];
export type Part = {cards: CardRow[]; hits: Hit[]};

export const EP04_PARTS: Part[] = [MINUTE1, MINUTE2, MINUTE3, MINUTE4, MINUTE5, MINUTE6, MINUTE7, MINUTE8];
const BEATS = Object.keys(voice) as Beat[];
const SFX_TAIL = 45;
const HIT_LEVEL = 0.65; // all hits together, so they stay under the voice

const span = (part: number | null) => {
  const parts = part === null ? EP04_PARTS : [EP04_PARTS[part]];
  const cards = parts.flatMap((p) => p.cards);
  return {cards, hits: parts.flatMap((p) => p.hits), from: cards[0][0], to: cards[cards.length - 1][2]};
};
export const partFrames = (part: number | null) => { const s = span(part); return beatAt(s.to) - beatAt(s.from); };

export const Ep04: React.FC<CardProps & {part: number | null}> = ({look, part}) => {
  const {cards, hits, from, to} = span(part), zero = beatAt(from);
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      {cards.map(([b, C, end, under = 0]) => <Sequence key={b} from={beatAt(b) - zero} durationInFrames={beatAt(end) - beatAt(b) + under}><C look={look}/></Sequence>)}
      {BEATS.slice(BEATS.indexOf(from), BEATS.indexOf(to)).filter((b) => voice[b].sec > 0).map((b) => <Sequence key={b} from={beatAt(b) - zero - t(voice[b].lead)}><Audio src={staticFile(`vo/${b}.wav`)}/></Sequence>)}
      {hits.flatMap(([b, n, v, ...secs]) => secs.map((s) => <Sequence key={`${b}-${n}-${s}`} from={beatAt(b) - zero + t(s)} durationInFrames={SFX_TAIL}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v * HIT_LEVEL}/></Sequence>))}
    </AbsoluteFill>
  );
};
