import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import {ink} from '../puppet';
import {shots as a} from './shots/a';
import {shots as b} from './shots/b';
import {shots as c} from './shots/c';
import {shots as d} from './shots/d';
import {shots as e} from './shots/e';
import {shots as f} from './shots/f';
import {shots as g} from './shots/g';
import {shots as h} from './shots/h';
import {shots as i} from './shots/i';
import {shots as j} from './shots/j';
import {shots as k} from './shots/k';
import {shots as m} from './shots/m';
import {atFrame, type Take} from './timing';

const shots = {...a, ...b, ...c, ...d, ...e, ...f, ...g, ...h, ...i, ...j, ...k, ...m};
export type SceneProps = {take: string; timing?: Take};

/** One Shot per line id. A line's picture runs from its start to the next line's start. */
export const Scenes: React.FC<SceneProps> = ({take, timing}) => {
  const frame = useCurrentFrame();
  if (!timing?.lines.length) throw new Error('Missing take timings');
  const next = timing.lines.findIndex((line) => atFrame(line.start) > frame);
  const index = next < 0 ? timing.lines.length - 1 : Math.max(0, next - 1);
  const line = timing.lines[index];
  const Shot = shots[line.id];
  return <>
    <Audio src={staticFile(take+'.mp3')}/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{display: 'block'}}>
      {Shot ? <Shot timing={timing} frame={frame} start={index === 0 ? 0 : atFrame(line.start)}
        end={atFrame(timing.lines[index + 1]?.start ?? timing.seconds)}/> : <>
        <rect width="1920" height="1080" fill={ink.tentShade}/>
        <text x="48" y="90" fontSize="56" fontWeight="900" fill={ink.outline}>{line.id} {line.who}</text>
        <text x="48" y="160" fontSize="34" fill={ink.outline}>{line.text}</text>
      </>}
    </svg>
  </>;
};
