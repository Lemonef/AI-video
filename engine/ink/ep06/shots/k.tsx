import React from 'react';
import {blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Roman, Seer, Tag} from '../cast';
import {BeachClose, BossChair, Hold} from '../island';
import {Couch, DiningRoom, Forum, OldPage, SenateDoor, SenateInside} from '../rome';
import {atFrame, cue, ease, fps, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const flourish = {...poses.spread, openRightHand:true, openLeftHand:true}; // b07
const beat = (f:number, at:number) => snap(f,at,13)-.12*ease(f,at-6,at)*(1-ease(f,at,at+4));
const camera = (x:number,y:number,s:number) => `translate(960 540) scale(${s}) translate(${-x} ${-y})`;
const cardFont = 'Ink Free, Segoe Print, Comic Sans MS, cursive';
const closePresent:Pose={...poses.present,rightArm:[[35,-208],[81,-172],[133,-152]]};

const Supper: Shot = ({frame:f,timing,end}) => {
  const guess = cue(timing,'k01','guess');
  const story = cue(timing,'k01','story');
  const fifty = cue(timing,'k02','fifty');
  const poem = cue(timing,'k02','poem');
  const speaking = f>=cue(timing,'k02','and');
  const caesarClose = f>=guess && !speaking;
  const turn = beat(f,guess);
  const open = beat(f,fifty)*(1-ease(f,poem-10,poem));
  const applause = f>=poem;
  const listeners = f>=cue(timing,'k01','pirates') && f<story;
  const view = applause && f>poem+9 ? camera(1525,478,3.05) : speaking ? camera(960,535,1.08) :
    caesarClose ? camera(960,326,2.72) : listeners ? camera(440,494,2.95) :
    f>=story ? camera(960,480,1.14) : '';
  return <g transform={view}>
    <DiningRoom/>
    {[1,-1].map(side=>{
      const x=960-side*575;
      const lean=beat(f,cue(timing,'k01',side===1?'know':'this'));
      const roll=beat(f,poem+9);
      const gap=10+33*(.5+.5*Math.cos((f-poem)*.79));
      const cover=side===-1 && f>poem+6;
      const clap:Pose={...poses.sit,leftArmInFront:true,
        leftArm:[[-35,-208],[-72,-151],[-gap,-181]],
        rightArm:[[35,-208],[72,-151],[gap,-181]]};
      const hush:Pose={...clap,rightArmOverHead:true,rightArm:[[35,-208],[79,-187],[12,-265]]};
      return <g key={side}>
        <Couch x={x} y={904} scale={1.43} facing={side===1?1:-1}/>
        <Roman x={x} y={904} scale={1.43} frame={f} facing={side===1?1:-1} variant={side===1?3:2}
          pose={blendPose(poses.sit,cover?hush:clap,beat(f,cover?poem+6:poem))}
          hideShadow lean={11*lean-15*roll} tilt={3*Math.sin(f/7)-8*roll}
          gaze={cover?[.95*Math.cos(Math.PI*roll),-Math.sin(Math.PI*.75*roll)]:[.95,-.12]} face={cover?'tired':listeners?'question':'hopeful'}/>
      </g>;
    })}
    <Caesar x={960} y={875} scale={1.83} frame={f} fromBehind={f<guess+3}
      pose={speaking?blendPose(poses.proud,flourish,open):blendPose(poses.idle,caesarClose?closePresent:poses.present,beat(f,story))}
      lean={-5*Math.sin(f/17)+8*Math.sin(Math.PI*turn)} tilt={-7*turn+5*open}
      face={speaking?'proud':'joy'} gaze={[.7*Math.sin(f/18),0]}
      mouth={speechMouth(lineById(timing,'k02'),f,end)}/>
  </g>;
};

const Strike: React.FC<{t:number;x:number}> = ({t,x}) => {
  const stroke=ease(t,0,9);
  return <g transform={`translate(${x} 547)`}>
    {stroke>0 && <path d={`M-277 170l${554*stroke} ${-340*stroke}`} stroke={ink.red} strokeWidth={22} strokeLinecap="round"/>}
    {t>=-6 && t<16 && <g transform={`translate(${554*stroke-277} ${170-340*stroke-720*(1-ease(t,-6,0)+ease(t,9,16))})`}>
      <path d="M110 -138L430 -810" stroke={ink.outline} strokeWidth={35}/>
      <path {...edge} fill={ink.wood} d="M0 0L17-51L224-307L250-286L42-26Z"/>
      <circle fill={ink.outline} cx="110" cy="-138" r="48"/>
    </g>}
  </g>;
};

const Page:Shot=({timing,frame:f})=>{
  const word=(w:string)=>cue(timing,'k03',w);
  const eggs=word('eggs'), chair=word('chair'), books=word('books'), hundred=word('hundred');
  const hero=beat(f,word('cooler')), kid=beat(f,word('I'));
  const pass=3*ease(f,hundred,word('maybe'));
  const owner=Math.round(pass);
  const wrist=242*(pass-owner);
  return <OldPage>
    {f<books ? <>
      {[0,1].map(i=><g key={i} transform={`translate(${466+i*184} ${554-750*(1-snap(f,eggs+i*3,16))}) rotate(${i?15:-15})`}>
        <path {...edge} fill={ink.white} d="M0-119C83-119 145 112 0 112S-83-119 0-119Z"/>
        <path fill={ink.whiteShade} d="M-67-42Q-89 88 60 81Q-55 171-67-42"/>
      </g>)}
      <BossChair x={1340} y={768-1040*(1-snap(f,chair,16))} scale={1.75}/>
      <Strike x={550} t={f-word('mine')}/>
      <Strike x={1340} t={f-chair-11}/>
    </> : f<word('maybe') ? [3,4,1,2].map((variant,i)=>{
      const dx=Math.max(-121,Math.min(121,242*(pass-i)));
      return <Roman key={i} x={390+i*380} y={845} scale={1.57} variant={variant} frame={f}
        motion={0} hideShadow gaze={[dx/125,.55]} tilt={dx/14}
        pose={{...poses.idle,leftArmInFront:true,leftArm:[[-35,-208],[-70,-145],[Math.min(0,dx),-170]],
          rightArm:[[35,-208],[70,-145],[Math.max(0,dx),-170]]}}
        leftHand={owner===i && wrist<0?<Hold item="scroll"/>:undefined}
        rightHand={owner===i && wrist>=0?<Hold item="scroll"/>:undefined}/>;
    }) : <>
      <g transform={`translate(913 929) scale(${2+.85*hero} 2)`}>
        {hero>0 && <path transform={`scale(1 ${hero}) translate(0 ${-214/hero+214})`} {...edge} fill={ink.crimson}
          d="M-44-218Q-105-97-208-57L-145-46L-171-22Q-48-19 38-71L43-215Z"/>}
        <Caesar x={0} y={0} frame={f} hideShadow face="proud" pose={blendPose(poses.idle,poses.hipHands,hero)}/>
      </g>
      <Kid x={2150-605*kid} y={1320} scale={3.4} frame={f} face="question" gaze={[-.9,-.3]}
        tilt={-14*kid} pose={blendPose(poses.idle,poses.spread,beat(f,word('would')))}/>
    </>}
  </OldPage>;
};

// The staff pivots at the wrist and reaches the step at rest.
const staffPose:Pose={...poses.idle,rightArm:[[35,-208],[71,-147],[103,-192]]};
const staff=(angle=0, left=false)=><g transform={`rotate(${angle+Math.atan2(45,left?-32:32)*180/Math.PI})`}>
  <path {...edge} fill={ink.wood} d="M-5 192L-7-90Q-17-114 6-108L6 192Z"/>
</g>;

const Procession:Shot=({timing,frame:f,start})=>{
  const word=(w:string)=>cue(timing,'k04',w);
  const stop=word('stops'), tag=word('thirty'), reign=word('rules');
  const stride=ease(f,start,stop);
  const step=walkPose((Math.min(f,stop)-stop)/28,45);
  const block=beat(f,stop);
  const approach=ease(f,word('one'),stop);
  const close=f>=word('fortune');
  return <g transform={close?camera(1130,620,1.52):f>=reign?camera(925,515,1.18):''}>
    <Forum/>
    {(close?[1]:[1,-1]).map(side=>(close?[0]:[0,1,2,3]).map(i=>{
      const bow=beat(f,tag+i*21+(side===1?0:7));
      const distance=285+i*157+112*bow;
      return <Roman key={side+':'+i} variant={(i+(side===1?0:2))%5} facing={side===1?1:-1}
        x={960-side*distance} y={704+i*86} scale={.88+i*.13} frame={f}
        pose="folded" lean={24*bow} tilt={8*bow} gaze={[.9,.3*bow]} face="calm"/>;
    }))}
    <Caesar x={870+77*stride} y={701+247*stride} scale={.92+.89*stride} frame={f} look="old"
      pose={blendPose(step.pose,poses.idle,block)} bodyOffset={step.bodyOffset}
      gaze={[.2+.75*approach,.2*approach]} face={block>.4?'question':'proud'} lean={-7*block}/>
    {close && <Seer x={1630-290*ease(f,word('fortune'),stop)} y={965} scale={1.57} frame={f} facing={-1}
      pose={staffPose} motion={0} rightHand={staff(-90*block)} gaze={[1,-.35]}/>}
    {f>=tag && f<reign && <Tag x={734} y={132} text="30 YEARS LATER" pop={snap(f,tag,12)}/>}
  </g>;
};

const Warning:Shot=({timing,frame:f,start,end})=>{
  const cloud=cue(timing,'k05','fifteenth');
  const dark=ease(f,cloud,cloud+25);
  const nod=beat(f,cue(timing,'k05','careful'));
  return <g transform={camera(960,540,1+.1*ease(f,start,end))}>
    <Forum/>
    <Seer x={1020} y={1740} frame={f} scale={4.42} facing={-1} closedEye="left"
      pose={staffPose} rightHand={staff()} gaze={[.9,-.15]} tilt={-6+8*nod-6*dark}
      mouth={speechMouth(lineById(timing,'k05'),f,end)}/>
    <path transform={`translate(${2200-2500*dark} 0)`} fill={ink.nightShade} opacity=".37"
      d="M0 0H2400V1080H155Q-34 801 115 563Q-98 370 0 0"/>
  </g>;
};

const Echo:Shot=({timing,frame:f,end})=>{
  const pirates=cue(timing,'k06','pirates'), you=cue(timing,'k06','you'), listen=cue(timing,'k06','listen');
  const past=f>=pirates && f<pirates+fps;
  // Match a02's smile insert, including its gaze and easing chin.
  if(f>=you) return <>
    <Forum/>
    <rect width="1920" height="1080" fill={ink.nightShade} opacity=".32"/>
    <Caesar look="old" x={955} y={1770} scale={4.85} detail="bust" frame={f}
      face={f>=listen?'hopeful':'calm'} gaze={[.18,0]} tilt={-3+3*ease(f,listen,end)}/>
  </>;
  return <>
    {past?<BeachClose frame={f} time="evening"/>:<Forum/>}
    <Caesar x={586} y={1310} scale={2.95} frame={f} look={past?'young':'old'}
      face={past?'hopeful':'calm'} gaze={[1,0]} tilt={3*Math.sin(f/13)}/>
    {past?<Boss x={1350} y={1310} scale={2.95} facing={-1} frame={f} face="laugh"
      tilt={-13+6*Math.sin(f/2)} bodyOffset={[0,6*Math.sin(f/2)]}/>:
      <Seer x={1350} y={1310} scale={2.95} facing={-1} frame={f} gaze={[1,0]}
        pose={staffPose} rightHand={staff()}/>}
    {!past && <rect width="1920" height="1080" fill={ink.nightShade} opacity=".32"/>}
  </>;
};

const Watch:React.FC<{f:number;look?:number;doorTurn?:number;mouth?:React.ComponentProps<typeof Seer>['mouth']}> =
  ({f,look=0,doorTurn,mouth})=><Seer x={630} y={914} scale={1.1} frame={f} motion={0} closedEye="left"
    gaze={doorTurn===undefined?[.95-.78*look,-.45-.55*look]:[-.25+1.2*doorTurn,-.15-.3*doorTurn]}
    tilt={-5+10*(doorTurn??0)} mouth={mouth}
    pose={{...poses.idle,leftArm:[[-35,-208],[-71,-147],[-103,-192]]}}
    leftHand={staff(0,true)}/>;

const Ambush:Shot=({frame:f,timing,start,end})=>{
  const date=cue(timing,'k07','fifteenth'), wait=cue(timing,'k07','senators');
  const knives=cue(timing,'k07','knives'), outside=cue(timing,'k07','outside');
  if(f>=outside){
    const stands=cue(timing,'k07','stands');
    const push=ease(f,outside,end-1);
    const leaf=Math.max(0,Math.min(1,(f-stands)/Math.max(1,end-1-stands)));
    return <g transform={camera(960-136*push,540+64*push,1+.25*push)}>
      <SenateDoor/>
      <Watch f={f} doorTurn={beat(f,cue(timing,'k07','fortune'))}/>
      {leaf>0 && leaf<1 && <g transform={`translate(${1960-2000*leaf} ${842+33*leaf+17*Math.sin(leaf*6*Math.PI)}) rotate(${-20+28*Math.sin(leaf*8*Math.PI)})`}>
        <path {...edge} strokeWidth={2.5} fill={ink.bronze} d="M-15 1Q-3-14 16-5Q8 10-9 5L-15 1Z"/>
        <path fill={ink.woodShade} d="M-17 4L13-4Q3 4-17 5Z"/>
      </g>}
    </g>;
  }
  const draw=beat(f,knives);
  return <g transform={f<wait?camera(960,450,1.2+.09*ease(f,start,wait)):f<knives?'':camera(960,647,1.25)}>
    <SenateInside/>
    {f>=wait && [1,-1].map(side=>[[320,643,.64],[540,659,.68],[425,905,1.17],[690,940,1.24]].map(([x,y,s],i)=>{
      const glint=Math.max(0,1-Math.abs(f-knives-7-5*(side===1?i-2:6-i))/5);
      return <Roman key={side+':'+i} x={side===1?x:1920-x} y={y} scale={s} senator variant={i}
        facing={side===1?1:-1} frame={f} face="cold" gaze={[1,-.14]} tilt={5*beat(f,wait+3*i)}
        pose={{...poses.idle,rightArm:[[35,-208],[64,-164],[39+17*draw,-109]]}}
        rightHand={i>1 && f>=knives?<g transform={`rotate(${38-70*draw}) scale(${.86*draw})`}>
          <Hold item="knife"/>
          <path fill={ink.white} transform={`translate(58 -7) scale(${glint})`} d="M-29 0L-5-5L0-40L5-5L29 0L5 5L0 40L-5 5Z"/>
        </g>:undefined}/>;
    }))}
    <rect width="1920" height="1080" fill={ink.nightShade} opacity={.68-.3*ease(f,wait,wait+9)}/>
    {f>=date && f<wait && <Tag x={734} y={315} text="15 MARCH" pop={snap(f,date,12)}/>}
  </g>;
};

const Arrival:Shot=({frame:f,start,end,timing})=>{
  const here=cue(timing,'k08','here'), fine=cue(timing,'k08','fine');
  const climb=ease(f,start,here), show=beat(f,fine);
  const step=walkPose(1.5*climb,72);
  return <g transform={f<here?camera(960,636,1.24):camera(1040,580,1.56)}>
    <SenateDoor/>
    {[1240,1500].map((x,i)=><Roman key={i} variant={i+1} senator frame={f}
      x={x+95*(1-climb)} y={967-107*climb} scale={1.1} facing={-1}
      pose={blendPose(step.pose,poses.folded,climb)} gaze={[1,-.2]} face="joy" tilt={9*beat(f,here+5*i)}/>)}
    <Watch f={f}/>
    <Caesar look="old" frame={f} x={1110-166*climb} y={967-107*climb} facing={-1} scale={1.29}
      pose={blendPose(blendPose(step.pose,poses.proud,climb),flourish,show)} bodyOffset={step.bodyOffset}
      face="joy" gaze={[.96,.32]} tilt={-6+4*Math.sin(f/5)-7*show}
      mouth={speechMouth(lineById(timing,'k08'),f,end)}/>
  </g>;
};

const Scarf:React.FC<{x:number;y:number;s:number}>=({x,y,s})=>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path {...edge} fill={ink.blueShade} d="M36 0L85 16L64-3L86-13L35-14Z"/>
    <path {...edge} fill={ink.blue} d="M-53 2Q-41-51 22-33L52-4Q-4 11-53 2Z"/>
    <path fill={ink.blueShade} d="M-43 0Q-1-3 24-27L46-6Q0 6-43 0"/>
  </g>;

const Ides:Shot=({frame:f,timing,end})=>{
  const line=lineById(timing,'k09');
  const t=f-atFrame(line.end);
  if(t>=170) return <>
    <g transform="translate(0 -92) scale(1.085)">
      <BeachClose frame={f} time="evening"/>
    </g>
    <BossChair x={202} y={930} scale={1.18}/>
    <ellipse cx="466" cy="956" rx="78" ry="10" fill={ink.shadow}/>
    <Scarf x={449} y={950} s={1.22}/>
    <rect width="1920" height="1080" fill={ink.nightShade} opacity={.45}/>
    <text x="960" y="150" dominantBaseline="middle" textAnchor="middle"
      fontFamily={cardFont} fontSize="76" fill={ink.white} opacity={ease(t,170,182)}>
      Would you have believed him?
    </text>
  </>;
  if(t>=50) return <>
    <rect width="1920" height="1080" fill={ink.outline}/>
    {t>=75 && <text x="960" y="540" dominantBaseline="middle" textAnchor="middle"
      fontFamily={cardFont} fontSize="96" fill={ink.white}>
      He was stabbed 23 times.
    </text>}
  </>;
  if(t>=0){
    const enter=ease(t,0,25);
    const step=walkPose(t/25,30);
    return <>
      <SenateDoor open={1-ease(t,24,48)}/>
      {t<25 && <path fill={ink.marbleShade} opacity={1-ease(t,12,24)}
        d="M782 785L897 741H1023L1138 785Z"/>}
      {t<25 && <g opacity={1-ease(t,14,25)}>
        <Caesar x={960} y={806-59*enter} scale={1.17-.32*enter} look="old" fromBehind
          frame={f} pose={step.pose} bodyOffset={step.bodyOffset} hideShadow/>
      </g>}
      <Watch f={f} look={1}/>
    </>;
  }
  const but=cue(timing,'k09','but'), over=cue(timing,'k09','over');
  const turn=ease(f,over,atFrame(line.end));
  const pat=beat(f,cue(timing,'k09',"isn't"))*(1-turn);
  const touch:Pose={...poses.idle,rightArm:[[35,-208],[117,-154],[196,-117]],openRightHand:true};
  return <g transform={camera(793,564,2.48)}>
    <SenateDoor open={turn}/>
    <Watch f={f} look={beat(f,but)} mouth={speechMouth(line,f,end)}/>
    <Caesar x={944+12*turn} y={860} scale={1.29} frame={f} facing={-1} look="old" fromBehind={turn>.59}
      face="hopeful" gaze={[.9,.44]} tilt={-6+7*pat} pose={blendPose(poses.idle,touch,pat)}/>
  </g>;
};

export const shots:Shots={k01:Supper,k02:Supper,k03:Page,k04:Procession,k05:Warning,
  k06:Echo,k07:Ambush,k08:Arrival,k09:Ides};
