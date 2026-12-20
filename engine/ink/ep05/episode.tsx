import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {t} from '../compositions/BuildCardProof';
import {beatAt, Picture, type Shot} from './kit';
import {MINUTE1} from './minute1';
import {MINUTE2} from './minute2';
import {MINUTE3} from './minute3';
import {cards} from './cards';
import voice from './voice.json';

export const minuteFrames = beatAt('b11') + t(voice.b11.sec);
const split = t(MINUTE3[0][0]);
const end = t(185.6); // b31, first cut of minute 4
export const frames2 = split - minuteFrames;
export const frames3 = end - split;

// Hold the final pose of b11 across the inter-beat silence.
const last = MINUTE1[MINUTE1.length - 1];
const second: Shot[] = [[minuteFrames / 30, last[1], last[3] ?? last[2]], ...MINUTE2];

const Part: React.FC<{shots: Shot[]; start: number; stop: number}> = ({shots, start, stop}) => (
  <AbsoluteFill>
    {shots.map((shot, i) => {
      const from = t(shot[0]);
      const frames = (shots[i+1] ? t(shots[i+1][0]) : stop) - from;
      const Card = cards[shot[1]];
      return <Sequence key={from} from={from-start} durationInFrames={frames}>
        {Card ? <Card/> : <Picture shot={shot} frames={frames}/>}
      </Sequence>;
    })}
    {(Object.keys(voice) as (keyof typeof voice)[]).filter(b => beatAt(b) >= start && beatAt(b) < stop)
      .map(b => <Sequence key={b} from={beatAt(b)-start}><Audio src={staticFile('vo/'+b+'.wav')}/></Sequence>)}
  </AbsoluteFill>
);

export const Ep05 = () => <Part shots={MINUTE1} start={0} stop={minuteFrames}/>;
export const Ep05Min2 = () => <Part shots={second} start={minuteFrames} stop={split}/>;
export const Ep05Min3 = () => <Part shots={MINUTE3} start={split} stop={end}/>;
