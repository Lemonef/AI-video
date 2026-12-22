import React from 'react';
import {Audio, Easing, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Puppet, Crowd, FlipChart, Crate, Suitcase, blendPose, poses, edge, ink} from '../puppet';
import {Camp} from './camp';
import {atFrame, cue, fps, lineById, speechMouth, type Take} from './timing';

const ease = (frame: number, start: number, end: number) =>
  interpolate(frame,[start,Math.max(start+1,end)],[0,1],{
    extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic),
  });
const snap = (frame: number, start: number, durationInFrames: number) =>
  spring({frame:frame-start,fps,durationInFrames,config:{damping:11,stiffness:180,mass:.7}});

const NameTag: React.FC<{pop: number}> = ({pop}) =>
  <g transform={`translate(1190 462) scale(${pop})`}>
    <path {...edge} fill={ink.redShade} d="M-38-55H505L490 49H-53Z" transform="translate(8 9)"/>
    <path {...edge} fill={ink.tent} d="M-38-55H505L490 49H-53Z"/>
    <text x="226" y="16" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
      fontWeight="900" fontSize="42" fill={ink.outline}>ALEXANDER THE GREAT</text>
  </g>;

export type SceneProps = {take: string; timing?: Take};

export const Scenes: React.FC<SceneProps> = ({take,timing}) => {
  const frame = useCurrentFrame();
  if (!timing) throw new Error('Missing take timings');
  const a1 = lineById(timing,'a1');
  const s1 = lineById(timing,'s1');
  const aStart = atFrame(a1.start);
  const sStart = atFrame(s1.start);
  const end = atFrame(lineById(timing,'a2').start);
  const name = cue(timing,'n1','alexander');
  const lose = cue(timing,'n1','lose');
  const news = cue(timing,'a1','news');
  const everybody = cue(timing,'a1','everybody');
  const going = cue(timing,'a1','going');
  const further = cue(timing,'a1','further');
  const query = cue(timing,'s1','further');
  const breeze = Math.sin(frame/10)*9 + Math.sin(frame/19)*5;

  let picture: React.ReactNode;
  if (frame < lose) {
    picture = <>
      <Camp portrait/>
      <Puppet costume="king" x={795} y={995} scale={2.33} frame={frame} seed="king"
        pose="proud" face="proud" cloak={breeze} motion={1.3}/>
      {frame >= name && <NameTag pop={snap(frame,name,13)}/>}
    </>;
  } else if (frame < aStart) {
    picture = <>
      <Camp/>
      <Crowd x={1180} y={858} frame={frame}/>
      <Puppet x={680} y={937} scale={1.17} frame={frame} seed="front" pose="folded"/>
      <Puppet costume="king" x={370} y={927} scale={1.22} frame={frame} seed="king"
        pose="proud" face="proud" cloak={breeze} motion={.8}/>
    </>;
  } else if (frame < sStart) {
    const anticipateSpread = blendPose(poses.ready,poses.windup,ease(frame,everybody-5,everybody));
    const spread = blendPose(anticipateSpread,poses.spread,snap(frame,everybody,13));
    const preparePoint = blendPose(spread,poses.windup,ease(frame,going-6,going));
    const point = snap(frame,going,13);
    const pose = blendPose(preparePoint,poses.point,point);
    picture = <>
      <Camp/>
      <Crowd x={1555} y={803} frame={frame} columns={12} scale={.48}/>
      <Crate x={544} y={962}/>
      <FlipChart x={858} y={368} flip={ease(frame,aStart,news)}
        arrow={ease(frame,further,Math.min(further+10,sStart-1))}/>
      <Puppet x={1537} y={912} scale={1.12} frame={frame} seed="front" pose="folded"/>
      <Puppet costume="king" x={548} y={871} scale={1.55} frame={frame} seed="king"
        pose={pose} face="eager" cloak={breeze} point={point>.52}
        mouth={speechMouth(a1,frame,sStart)}
        bodyOffset={[12 * point-9*Math.sin(Math.PI*ease(frame,going-6,going)),0]}/>
    </>;
  } else {
    picture = <>
      <Camp/>
      <Crowd x={1430} y={826} frame={frame} columns={12} scale={.53}/>
      <Puppet x={902} y={1003} scale={2.13} frame={frame} seed="front" pose="folded"
        face="question" brow={snap(frame,query-2,11)} mouth={speechMouth(s1,frame,end)}/>
      <Suitcase x={1160} y={1010} scale={1.76}/>
    </>;
  }
  return <>
    <Audio src={staticFile(take+'.mp3')}/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{display:'block'}}>
      {picture}
    </svg>
  </>;
};
