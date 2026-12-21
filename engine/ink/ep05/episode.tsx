import React from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {t} from '../compositions/BuildCardProof';
import {beatAt, Picture, type Shot} from './kit';
import {MINUTE1} from './minute1';
import {MINUTE2} from './minute2';
import {MINUTE3} from './minute3';
import {cards} from './cards';
import {MINUTE4} from './minute4';
import {MINUTE5} from './minute5';
import {journey} from './journey';
import {desert} from './desert';
import {MINUTE6} from './minute6';
import {MINUTE7} from './minute7';
import {MINUTE8} from './minute8';
import {MINUTE9} from './minute9';
import {crossing} from './crossing';
import {interrupts} from './interrupts';
import {v3cards} from './v3';
import {cardFrame} from './warp';
import voice from './voice.json';

export const minuteFrames = beatAt('b11') + t(voice.b11.sec);
const split = t(MINUTE3[0][0]);
const end = t(MINUTE4[0][0]);
const fifth = t(MINUTE5[0][0]);
const stop5 = t(MINUTE6[0][0]);
export const frames4 = fifth - end;
export const frames5 = stop5 - fifth;
export const frames2 = split - minuteFrames;
export const frames3 = end - split;

// Hold the final pose of b11 across the inter-beat silence.
const last = MINUTE1[MINUTE1.length - 1];
const second: Shot[] = [[minuteFrames / 30, last[1], last[3] ?? last[2]], ...MINUTE2];

// Runs a card on its own clock, so its moments land on the same words in the new voice.
const OnWords: React.FC<{name: string; children: React.ReactNode}> = ({name, children}) =>
  <Freeze frame={cardFrame(name, useCurrentFrame())}>{children}</Freeze>;

const Part: React.FC<{shots: Shot[]; start: number; stop: number}> = ({shots, start, stop}) => (
  <AbsoluteFill>
    {shots.map((shot, i) => {
      const from = t(shot[0]);
      const frames = (shots[i+1] ? t(shots[i+1][0]) : stop) - from;
      const Card = v3cards[shot[1]] ?? cards[shot[1]] ?? journey[shot[1]] ?? desert[shot[1]] ?? crossing[shot[1]] ?? interrupts[shot[1]];
      return <Sequence key={from} from={from-start} durationInFrames={frames}>
        {Card ? <OnWords name={shot[1]}><Card/></OnWords> : <Picture shot={shot} frames={frames}/>}
      </Sequence>;
    })}
    {(Object.keys(voice) as (keyof typeof voice)[]).filter(b => voice[b].sec > 0 && beatAt(b) + t(voice[b].sec) > start && beatAt(b) < stop)
      .map(b => <Sequence key={b} from={beatAt(b)-start} durationInFrames={Math.ceil(voice[b].sec*30)}><Audio src={staticFile('vo/'+b+'.wav')}/></Sequence>)}
  </AbsoluteFill>
);

export const Ep05 = () => <Part shots={MINUTE1} start={0} stop={minuteFrames}/>;
export const Ep05Min2 = () => <Part shots={second} start={minuteFrames} stop={split}/>;
export const Ep05Min3 = () => <Part shots={MINUTE3} start={split} stop={end}/>;
export const Ep05Min4 = () => <Part shots={MINUTE4} start={end} stop={fifth}/>;
export const Ep05Min5 = () => <Part shots={MINUTE5} start={fifth} stop={stop5}/>;
const stop6 = t(MINUTE7[0][0]);
export const frames6 = stop6 - stop5;
export const Ep05Min6 = () => <Part shots={MINUTE6} start={stop5} stop={stop6}/>;
const stop7 = t(MINUTE8[0][0]);
export const frames7 = stop7 - stop6;
export const Ep05Min7 = () => <Part shots={MINUTE7} start={stop6} stop={stop7}/>;
const stop8 = t(MINUTE9[0][0]);
export const frames8 = stop8 - stop7;
export const Ep05Min8 = () => <Part shots={MINUTE8} start={stop7} stop={stop8}/>;
const stop9 = beatAt('fin');
export const frames9 = stop9 - stop8;
export const Ep05Min9 = () => <Part shots={MINUTE9} start={stop8} stop={stop9}/>;

// A continuous audio timeline keeps beats that cross a minute boundary intact.
const full: Shot[] = [...MINUTE1, ...second, ...MINUTE3, ...MINUTE4, ...MINUTE5,
  ...MINUTE6, ...MINUTE7, ...MINUTE8, ...MINUTE9];
export const framesFull = stop9;
export const Ep05Full = () => <Part shots={full} start={0} stop={stop9}/>;
