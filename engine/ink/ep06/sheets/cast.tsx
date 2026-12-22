import React from 'react';
import {useCurrentFrame} from 'remotion';
import {edge, ink, type Face, type PuppetProps} from '../../puppet';
import {Boss, Caesar, Doctor, Governor, Kid, Marine, Officer, Pirate, PriceTag, Roman, RopeWrap,
  Seer, Sulla, Tag, Townsman, boundPose, threatPose, type Actor} from '../cast';

export const castPages = 5;

const leads = [Caesar,Boss,Kid,Doctor,Sulla,Officer,Governor,Seer];
const looks = ['young','sick','old'] as const;
const expressions: Face[] = ['smug','laugh','angry','cold','calm'];
const exercises: {pose: PuppetProps['pose']; face?: Face}[] = [
  {pose: 'sitBack',face:'calm'}, {pose:'armsCrossed',face:'cold'}, {pose:'handsUp',face:'scared'},
  {pose:'whisper',face:'smug'}, {pose:'bow',face:'laugh'}, {pose:'hipHands',face:'calm'},
  {pose:'sit',face:'cold'}, {pose:'cheer',face:'laugh'},
];

const Leads: React.FC<{frame: number}> = ({frame}) => <>
  {leads.map((Lead,i) => <Lead key={i} x={162+i*228} y={760} frame={frame+20} scale={1.16}/>)}
</>;

const CaesarStudies: React.FC<{frame: number}> = ({frame}) => <>
  {looks.map((look,i) => <Caesar key={look} look={look} x={510+i*450} y={530} scale={1.27} frame={frame}/>)}
  {expressions.map((face,i) => <svg key={face} x={20+i*380} y={624} width="360" height="340" viewBox="-68 -68 136 128">
    <Caesar x={-3} y={286} tilt={0} face={face} detail="bust" frame={frame}/>
  </svg>)}
</>;

const Variants: React.FC<{frame: number}> = ({frame}) => {
  const row = (Person: Actor<{variant?: number}>, count: number, y: number) =>
    Array.from({length:count},(_,i) => <Person key={i} variant={i} x={210+i*292} y={y} scale={.61} frame={frame}/>);
  return <>
    {row(Pirate,6,248)}
    {row(Roman,5,508)}
    <Roman variant={1} senator x={1670} y={508} scale={.61} frame={frame}/>
    {row(Townsman,5,768)}
    {row(Marine,4,1028)}
  </>;
};

const Armchair: React.FC = () => <>
  <path {...edge} fill={ink.wood} d="M-84-7L-79-138L-68-138L-72-7ZM73-7L70-138L81-138L85-7Z"/>
  <path {...edge} fill={ink.wood} d="M-64-85L-62-218Q-1-242 62-218L65-85Z"/>
  <path {...edge} fill={ink.woodShade} d="M-75-96H75V-79H-75Z"/>
  <path {...edge} fill={ink.bronze} d="M-100-141H-70M69-141H101"/>
</>;

const Exercises: React.FC<{frame: number}> = ({frame}) => <>
  {[Boss,Kid,Caesar].map((Person,row) => <g key={row}>
    {exercises.map((exercise,i) => {
      const x = 138+i*235;
      const y = 347+row*341;
      const scale = .83;
      const seatScale = row === 1 ? scale*.78 : scale;
      return <g key={i}>
        {i === 0 && <g transform={`translate(${x} ${y}) scale(${seatScale})`}><Armchair/></g>}
        <Person {...exercise} x={x} y={y} scale={scale} frame={frame}/>
      </g>;
    })}
  </g>)}
</>;

const StoryPieces: React.FC<{frame: number}> = ({frame}) => <>
  {[.13,.33,.77].map((t,i) => <Caesar key={t} x={160+i*239} y={477} scale={1.08} pose={threatPose(t)} frame={frame}/>)}
  {[0,.8].map((slip,i) => <Caesar key={slip} x={880+i*235} y={477} scale={1.08} pose={boundPose}
    overlay={<RopeWrap frame={frame} slip={slip}/>} frame={frame}/>)}
  <PriceTag x={1423} y={276} scale={1.5}/>
  <PriceTag x={1720} y={276} scale={1.5} crossed={1} second={1}/>
  <Caesar x={220} y={956} fromBehind frame={frame}/>
  <Caesar x={456} y={956} fromBehind look="old" frame={frame}/>
  <Boss x={692} y={956} fromBehind frame={frame}/>
  <Kid x={928} y={956} fromBehind frame={frame}/>
  <Tag x={1190} y={666} text="JULIUS CAESAR"/>
  <Tag x={1190} y={835} text="PIRATE BOSS" pop={.88}/>
</>;

const pages = [Leads,CaesarStudies,Variants,Exercises,StoryPieces];

export const CastSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const Page = pages[frame] ?? Leads;
  return <svg viewBox="0 0 1920 1080" width="1920" height="1080">
    <rect width="1920" height="1080" fill={ink.tent}/>
    <Page frame={frame}/>
  </svg>;
};
