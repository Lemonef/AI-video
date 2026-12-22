import React from 'react';
import {Composition, staticFile, useCurrentFrame, type CalculateMetadataFunction} from 'remotion';
import {Scenes, type SceneProps} from './scenes';
import {ink, Puppet, Suitcase, type PuppetProps} from '../puppet';
import {atFrame, fps, type Take} from './timing';

const calculateMetadata: CalculateMetadataFunction<SceneProps> = async ({props, abortSignal}) => {
  const response = await fetch(staticFile(props.take+'.json'),{signal:abortSignal});
  if (!response.ok) throw new Error(`Cannot load timings for ${props.take} (${response.status})`);
  const timing: Take = await response.json();
  return {
    props: {...props,timing},
    durationInFrames: atFrame(timing.seconds),
  };
};

const cast: Partial<PuppetProps>[] = [
  {costume:'elder', pose:'present', face:'smug'},
  {costume:'officer', pose:'stomp', face:'angry'},
  {costume:'priest', pose:'lookUp', face:'hopeful', gaze:[0,-1]},
  {pose:'clapOpen', face:'joy'},
  {pose:'clapClosed', face:'joy'},
  {pose:'headDown', face:'sad', tears:1, gaze:[-.35,.7]},
  {pose:'shrug', face:'shock'},
  {pose:'cheer', face:'joy'},
  {pose:'reach', face:'hopeful', gaze:[1,0]},
  {pose:'sit', face:'sad', hideShadow:true},
];
const Cast: React.FC = () => {
  const frame = useCurrentFrame();
  return <svg width={1200} height={580} viewBox="0 0 1200 580" style={{display:'block'}}>
    <rect width={1200} height={580} fill={ink.tentShade}/>
    <path d="M0 255H1200V290H0ZM0 545H1200V580H0Z" fill={ink.groundShade}/>
    {cast.map((member,index) => {
      const x = 120 + (index % 5) * 240;
      const y = index < 5 ? 270 : 560;
      const scale = .64;
      return <g key={index}>
        {member.pose === 'sit' && <Suitcase x={x} y={y} scale={scale*91/126} handleLift={0}/>}
        <Puppet x={x} y={y} scale={scale} frame={frame} seed={`cast:${index}`} {...member}/>
      </g>;
    })}
  </svg>;
};

export const Root: React.FC = () => <>
  <Composition id="Ep06Test" component={Scenes} width={1920} height={1080} fps={fps}
    defaultProps={{take:'v4_story'}} durationInFrames={1} calculateMetadata={calculateMetadata}/>
  <Composition id="Ep06Cast" component={Cast} width={1200} height={580} fps={fps}
    durationInFrames={1}/>
</>;
