import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import {ink} from '../puppet';
import {Camp} from './camp';
import {shots as opening} from './shots/opening';
import {shots as river} from './shots/river';
import {shots as mutiny} from './shots/mutiny';
import {shots as dread} from './shots/dread';
import {shots as tent} from './shots/tent';
import {shots as ending} from './shots/ending';
import {atFrame, type Take} from './timing';

const shots = {...opening, ...river, ...mutiny, ...dread, ...tent, ...ending};
export type SceneProps = {take: string; timing?: Take};

export const Scenes: React.FC<SceneProps> = ({take, timing}) => {
  const frame = useCurrentFrame();
  if (!timing?.lines.length) throw new Error('Missing take timings');
  const nextIndex = timing.lines.findIndex((line) => atFrame(line.start) > frame);
  const index = nextIndex < 0 ? timing.lines.length - 1 : Math.max(0, nextIndex - 1);
  const line = timing.lines[index];
  const start = index === 0 ? 0 : atFrame(line.start);
  const end = atFrame(timing.lines[index + 1]?.start ?? timing.seconds);
  const Shot = shots[line.id];

  return <>
    <Audio src={staticFile(take+'.mp3')}/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{display:'block'}}>
      {Shot ? <Shot timing={timing} frame={frame} start={start} end={end}/> : <>
        <Camp/>
        <text x="48" y="64" fontSize="28" fontWeight="900" fill={ink.outline}
          fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive">{line.id}</text>
      </>}
    </svg>
  </>;
};
