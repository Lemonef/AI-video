import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {t} from '../compositions/BuildCardProof';
import {beatAt, Picture} from './kit';
import {MINUTE1} from './minute1';
import voice from './voice.json';

export const minuteFrames = beatAt('b11') + t(voice.b11.sec);
const beats = (Object.keys(voice) as (keyof typeof voice)[]).filter(b => beatAt(b) < minuteFrames);

export const Ep05: React.FC = () => (
  <AbsoluteFill>
    {MINUTE1.map((shot, i) => {
      const from = t(shot[0]);
      const frames = (i + 1 < MINUTE1.length ? t(MINUTE1[i + 1][0]) : minuteFrames) - from;
      return <Sequence key={from} from={from} durationInFrames={frames}><Picture shot={shot} frames={frames}/></Sequence>;
    })}
    {beats.map(b => <Sequence key={b} from={beatAt(b)}><Audio src={staticFile(`vo/${b}.wav`)}/></Sequence>)}
  </AbsoluteFill>
);
