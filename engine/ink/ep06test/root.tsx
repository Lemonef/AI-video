import React from 'react';
import {Composition, staticFile, type CalculateMetadataFunction} from 'remotion';
import {Scenes, type SceneProps} from './scenes';
import {atFrame, fps, lineById, type Take} from './timing';

const calculateMetadata: CalculateMetadataFunction<SceneProps> = async ({props, abortSignal}) => {
  const response = await fetch(staticFile(props.take+'.json'),{signal:abortSignal});
  if (!response.ok) throw new Error(`Cannot load timings for ${props.take} (${response.status})`);
  const timing: Take = await response.json();
  return {
    props: {...props,timing},
    durationInFrames: atFrame(lineById(timing,'a2').start),
  };
};

export const Root: React.FC = () =>
  <Composition id="Ep06Test" component={Scenes} width={1920} height={1080} fps={fps}
    defaultProps={{take:'v1_puck'}} durationInFrames={1} calculateMetadata={calculateMetadata}/>;
