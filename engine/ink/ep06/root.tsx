import React from 'react';
import {Composition, staticFile, type CalculateMetadataFunction} from 'remotion';
import {Scenes, type SceneProps} from './scenes';
import {CastSheet, castPages} from './sheets/cast';
import {IslandSheet, islandPages} from './sheets/island';
import {RomeSheet, romePages} from './sheets/rome';
import {atFrame, fps, type Take} from './timing';

const calculateMetadata: CalculateMetadataFunction<SceneProps> = async ({props, abortSignal}) => {
  const response = await fetch(staticFile(props.take+'.json'), {signal: abortSignal});
  if (!response.ok) throw new Error(`Cannot load timings for ${props.take} (${response.status})`);
  const timing: Take = await response.json();
  return {props: {...props, timing}, durationInFrames: atFrame(timing.seconds)};
};

// Contact sheets: every frame number is one page.
const sheets = [
  ['Ep06CastSheet', CastSheet, castPages],
  ['Ep06IslandSheet', IslandSheet, islandPages],
  ['Ep06RomeSheet', RomeSheet, romePages],
] as const;

export const Root: React.FC = () => <>
  <Composition id="Ep06" component={Scenes} width={1920} height={1080} fps={fps}
    defaultProps={{take: 'scratch'}} durationInFrames={1} calculateMetadata={calculateMetadata}/>
  {sheets.map(([id, component, pages]) => <Composition key={id} id={id} component={component}
    width={1920} height={1080} fps={fps} durationInFrames={pages}/>)}
</>;
