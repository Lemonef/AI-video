import React, {useId} from 'react';
import {blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Officer, PriceTag, Roman, Sulla, Tag, Townsman} from '../cast';
import {Beach, BeachClose, BossChair, Campfire, Hold} from '../island';
import {Hall, HideRoom, NightStreet, Throne} from '../rome';
import {atFrame, cue, cueAfter, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const Camera: React.FC<React.PropsWithChildren<{
  x: number; y: number; zoom: number; screenX?: number; screenY?: number;
}>> = ({x,y,zoom,screenX=960,screenY=540,children}) =>
  <g transform={`translate(${screenX} ${screenY}) scale(${zoom}) translate(${-x} ${-y})`}>{children}</g>;

const Wipe: React.FC<React.PropsWithChildren<{progress:number}>> = ({progress,children}) => {
  const id = useId();
  return <>
    <defs><clipPath id={id}><rect width={1920*progress} height="1080"/></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </>;
};

const LongShadow: React.FC<{x:number; y:number; size?:number}> = ({x,y,size=1}) =>
  <path fill={ink.nightShade} transform={`translate(${x} ${y}) scale(${size})`}
    d="M-44-5L43-5L-113 119Q-150 128-180 113Z"/>;

const romanRow = [481, 654, 827, 1000];
const HallRow: React.FC<{frame:number; missing?:boolean; down?:boolean; row?:number[]}> = ({frame,missing,down,row=romanRow}) =>
  <>{row.map((x,i) => i===2 && missing ? null : <React.Fragment key={i}>
    <LongShadow x={x} y={758} size={.74}/>
    <Roman x={x} y={758} scale={.73} frame={frame} variant={i} senator pose="folded"
      face="calm" gaze={down ? [0,1] : [0,0]} tilt={down ? 10 : 0} hideShadow/>
  </React.Fragment>)}</>;

const throneX = 1420;
const throneY = 640;
const chairX = 1420;
const chairY = 906;
const seatScale = 1.22;
const matchCamera = {x:985,zoom:1.27};

const IslandChair: React.FC<{frame:number; push?:number}> = ({frame,push=0}) =>
  <Camera {...matchCamera} y={chairY-186} zoom={matchCamera.zoom*(1+.11*push)}>
    <rect y="1079" width="1920" height="100" fill={ink.silverShade}/>
    <Beach time="night" frame={frame} tents/>
    <Campfire x={782} y={978} frame={frame} scale={1.2}/>
    <BossChair x={chairX} y={chairY} scale={seatScale} part="back"/>
    <Caesar x={chairX} y={chairY} scale={seatScale} frame={frame} pose="sit"
      gaze={[-.44+.34*push,.04]} face="calm" hideShadow motion={.65}/>
    <BossChair x={chairX} y={chairY} scale={seatScale} part="front"/>
  </Camera>;

const f01: Shot = ({timing,frame,end}) => {
  const funny = cue(timing,'f01','Funny');
  if (frame < funny) {
    const army = cue(timing,'f01','army');
    const laugh = (delay:number) => {
      const beat = army+delay;
      return snap(frame,beat,7)-.18*ease(frame,beat-5,beat)-.42*ease(frame,beat+7,funny);
    };
    return <>
      <BeachClose time="night" frame={frame}/>
      <Boss x={523} y={1190} scale={2.87} frame={frame} face="laugh"
        tilt={6-17*laugh(0)} bodyOffset={[0,-9*laugh(0)]} pose="hipHands"/>
      <Kid x={1390} y={1160} scale={3.26} frame={frame} face="laugh" facing={-1}
        tilt={9-21*laugh(3)} bodyOffset={[0,-13*laugh(3)]} pose="ready"/>
      <Campfire x={960} y={1090} scale={1.6} frame={frame}/>
    </>;
  }
  const seven = cue(timing,'f01','Seven');
  const earlier = cueAfter(timing,'f01','earlier');
  const rome = cue(timing,'f01','Rome');
  const sulla = cue(timing,'f01','Sulla');
  const die = cue(timing,'f01','die');
  const wipe = ease(frame,seven,Math.min(seven+8,rome));
  const push = ease(frame,funny,seven);
  if (frame < rome) return <>
    <BeachClose time="night" frame={frame}/>
    <Campfire x={365} y={1100} scale={1.57} frame={frame}/>
    <Wipe progress={wipe}><rect width="1920" height="1080" fill={ink.crimsonShade}/></Wipe>
    <Caesar x={1010} y={1514-79*wipe+70*push} scale={(3.43+.26*push)*(1-.08*wipe)}
      frame={frame} detail="bust" look="young" face="smug" gaze={[0,0]} motion={.6}/>
    {frame >= seven && frame < earlier && <g transform="translate(118 878) scale(1.42)">
      <Tag x={0} y={0} text="7 YEARS EARLIER" pop={snap(frame,seven,10)*(1-ease(frame,earlier-6,earlier))}/>
    </g>}
  </>;
  const finger = snap(frame,die,9);
  const when = cue(timing,'f01','When');
  // His name gets its own closer picture; the wide row comes back for the disappearing senator.
  const named = frame>=sulla && frame<when;
  const camera = named ? {x:1345,y:450,zoom:1.68+.09*ease(frame,sulla,when)}
    : {x:matchCamera.x,y:throneY-186,zoom:matchCamera.zoom*(1+.06*(frame<sulla ? ease(frame,rome,sulla) : ease(frame,when,end)))};
  const blink = die+Math.max(2,Math.round((end-die)*.32));
  return <>
    <Camera {...camera}>
      <Hall dim/><HallRow frame={frame} missing={frame>=blink+2}/>
      <Throne x={throneX} y={throneY} scale={seatScale}/>
      <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} facing={-1} pose={{
        ...poses.sit, rightArm:[[35,-208],[69,-160],[79+finger*6,-116-finger*5]],
        pointRightHand:frame>=die,
      }} gaze={[.18+.67*ease(frame,sulla,die),.1]} hideShadow/>
    </Camera>
    {named && <g transform="translate(817 902) scale(1.19)">
      <Tag x={0} y={0} text="SULLA" pop={snap(frame,sulla,11)}/>
    </g>}
    {frame>=blink && frame<blink+2 && <rect width="1920" height="1080" fill={ink.outline}/>}
  </>;
};

const f02: Shot = ({timing,frame,start,end}) => {
  const wife = cue(timing,'f02','wife');
  const leave = cue(timing,'f02','Leave');
  const mouth = speechMouth(lineById(timing,'f02'),frame,end);
  if (frame < wife) return <Camera x={1420} y={315} zoom={3.3+.22*ease(frame,start,wife)} screenY={405}>
    <Hall dim/><Throne x={throneX} y={throneY} scale={seatScale}/>
    <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} detail="bust"
      pose="sit" gaze={[-.43,.8]} mouth={mouth}/>
  </Camera>;
  const point = snap(frame,leave,10);
  const wind = ease(frame,leave-7,leave)*(1-ease(frame,leave,leave+4));
  const gesture: Pose = {...poses.sit, rightArm:[[35,-208],[58+24*point,-155-39*point],
    [38+112*point-11*wind,-114-88*point-14*wind]], pointRightHand:frame>=leave};
  return <>
    <Camera x={890} y={800} screenX={890} screenY={800} zoom={1+.22*ease(frame,wife,end)}>
      <Hall dim/><LongShadow x={890} y={908} size={1.3}/>
      <Caesar x={890} y={908} scale={.86} frame={frame} look="young" face="calm" gaze={[.72,-.65]} hideShadow/>
    </Camera>
    <Sulla x={1852} y={1540} scale={3.7} frame={frame} facing={-1} pose={gesture} silhouette={ink.nightShade}/>
  </>;
};

const caesarFloor = {x:1200,y:928,scale:1.03};
const RefusalClose: React.FC<{frame:number; shake?:number; mouth?:React.ComponentProps<typeof Caesar>['mouth']}> =
  ({frame,shake=0,mouth}) => <Camera x={caesarFloor.x} y={634} zoom={4.05}>
    <Hall dim/>
    <Caesar {...caesarFloor} frame={frame} detail="bust" look="young" face="calm"
      gaze={[.23+shake*.05,-.25]} tilt={shake} motion={.55} mouth={mouth}/>
  </Camera>;

const f03: Shot = ({timing,frame,start}) => {
  const medium = cue(timing,'f03','power');
  const waiting = cue(timing,'f03','waiting');
  if (frame>=waiting) return <RefusalClose frame={frame}/>;
  const closer = frame>=medium;
  const floor = closer ? caesarFloor : {...caesarFloor,x:960};
  return <Camera x={closer ? 1190 : 960} y={closer ? 716 : 540}
    zoom={closer ? 1.77 : 1+.06*ease(frame,start,medium)}>
    <Hall dim/><Throne x={throneX} y={throneY} scale={seatScale}/>
    <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} pose="sit" gaze={[-.75,.42]} hideShadow/>
    <HallRow frame={frame} down row={closer ? romanRow : [446,560,674,788]}/>
    <LongShadow x={floor.x} y={floor.y}/>
    <Caesar {...floor} frame={frame} look="young" face="calm" gaze={[.23,-.25]} motion={.55} hideShadow/>
  </Camera>;
};

const f04: Shot = ({timing,frame,end}) => {
  const line = lineById(timing,'f04');
  const no = cue(timing,'f04','No');
  const after = Math.max(no+1,atFrame(line.end));
  if (frame<after) {
    const phase = ease(frame,no-1,after);
    return <RefusalClose frame={frame} shake={-6.4*Math.sin(2*Math.PI*phase)*(1-.34*phase)}
      mouth={speechMouth(line,frame,end)}/>;
  }
  const fall = ease(frame,after-3,end);
  return <Camera x={741} y={535} zoom={2.24}>
    <Hall dim/>
    {romanRow.map((x,i) => <Roman key={x} x={x} y={758} frame={frame} variant={i} senator scale={1}
      face="shock" gaze={[.47,0]} pose={i===1 ? 'present' : 'folded'}/>)}
    <g transform={`translate(${797+18*fall} ${586+174*fall*fall}) rotate(${-30+128*fall})`}>
      <Hold item="scroll"/>
    </g>
  </Camera>;
};

const wipeBrow: Pose = {...poses.idle, rightArm:[[35,-208],[97,-219],[66,-313]], rightArmOverHead:true};
const braced: Pose = {...poses.idle, lean:-15, leftArm:[[-35,-208],[-97,-179],[-121,-152]]};

const StreetDoor: React.FC<{frame:number; start:number; end:number; house:number}> = ({frame,start,end,house}) => {
  const move = ease(frame,start,start+(end-start)*.8);
  const open = ease(frame,start,start+(end-start)*.3)*(1-ease(frame,start+(end-start)*.77,end));
  const step = walkPose(move*1.65,70);
  return <Camera x={1328} y={564} zoom={2.65}>
    <NightStreet frame={frame} door={open}/>
    {house===0 && <path {...edge} fill={ink.bronzeShade} d="M1485 513h27v43h-27z"/>}
    {house===1 && <path {...edge} fill={ink.blueGrey} d="M1469 611l66-8v29l-66 7z"/>}
    {house===2 && <path {...edge} fill={ink.blueShade} d="M1483 713q-21-35 7-46h30q27 11 6 46z"/>}
    {move<.96 && <Caesar x={1183+218*move} y={770-22*move} scale={.78*(1-.26*move)} frame={frame}
      look="sick" gaze={[.8,.1]} tilt={4} pose={step.pose} bodyOffset={step.bodyOffset}/>}
  </Camera>;
};

const bed = {x:532,y:820,scale:1.22};
const officerDoor = {x:1469,y:782,scale:.89};
const f05: Shot = ({timing,frame,start,end}) => {
  const sick = cue(timing,'f05','sick');
  const fever = cue(timing,'f05','fever');
  const every = cue(timing,'f05','Every');
  const hides = cue(timing,'f05','hides');
  const different = cue(timing,'f05','different');
  const until = cue(timing,'f05','Until');
  const door = cue(timing,'f05','door');
  const opens = cue(timing,'f05','opens');
  if (frame<sick) {
    const phase = (frame-start)/9;
    const run = walkPose(phase,-63);
    return <>
      <NightStreet frame={frame}/>
      <Caesar x={1445+phase*run.groundSpeed*1.1} y={880} scale={1.1} frame={frame} look="sick"
        gaze={[-.74,.18]} lean={-16} pose={run.pose} bodyOffset={run.bodyOffset}/>
    </>;
  }
  if (frame<every) {
    const wipe = snap(frame,fever-5,10)*(1-ease(frame,fever+2,every-3));
    return <Camera x={640} y={685} zoom={1.52}>
      <NightStreet frame={frame}/>
      <Caesar x={628} y={847} scale={1.07} frame={frame} look="sick" gaze={[-.18,.72]}
        pose={{...blendPose(braced,wipeBrow,wipe),leftArm:braced.leftArm,lean:-15,rightArmOverHead:true}}
        tilt={17-12*wipe} motion={1.3}/>
    </Camera>;
  }
  if (frame<until) {
    const house = frame< hides ? 0 : frame<different ? 1 : 2;
    return <StreetDoor frame={frame} house={house} start={[every,hides,different][house]}
      end={[hides,different,until][house]}/>;
  }
  const opening = ease(frame,opens,Math.min(opens+15,end));
  const turn = snap(frame,door,9);
  return <>
    <HideRoom frame={frame} door={opening}/>
    <Caesar {...bed} frame={frame} look="sick" pose="sit" tilt={13-19*turn}
      gaze={[.12+.85*turn,.6-.76*turn]} hideShadow motion={1.2}/>
    {opening>.31 && <Officer {...officerDoor} frame={frame} silhouette={ink.outline} facing={-1}/>}
  </>;
};

const DoorCloseup: React.FC<React.PropsWithChildren> = ({children}) =>
  <Camera x={1450} y={597} zoom={2.45}>{children}</Camera>;

const leaning: Pose = {...poses.idle, lean:8, leftArm:[[-35,-208],[-82,-161],[-99,-181]]};
const f06: Shot = ({timing,frame,start,end}) => {
  const toss = cue(timing,'f06','Julius');
  const catchAt = cue(timing,'f06','You');
  const arc = ease(frame,toss,catchAt);
  const flick = snap(frame,toss,8)*(1-ease(frame,toss+5,catchAt));
  const gather = ease(frame,start,toss);
  const pose: Pose = {...leaning, rightArm:[[35,-208],[61,-152],[92,-176+13*gather-36*flick]],
    openRightHand:frame>=toss && frame<catchAt};
  return <DoorCloseup>
    <HideRoom frame={frame} door={1}/>
    <Officer {...officerDoor} frame={frame} facing={-1} pose={pose} gaze={[.73,-.75*Math.sin(Math.PI*arc)]}
      mouth={speechMouth(lineById(timing,'f06'),frame,end)}
      rightHand={(frame<toss || frame>=catchAt) && <Hold item="coin"/>}/>
    {frame>=toss && frame<catchAt && <g transform={`translate(${1373-7*arc} ${646-106*Math.sin(Math.PI*arc)}) rotate(${360*arc})`}>
      <Hold item="coin"/>
    </g>}
  </DoorCloseup>;
};

const Purse: React.FC = () => <>
  <path {...edge} fill={ink.wood} d="M-12-6L13-6L9 6Q43 25 36 51Q30 67 1 66Q-33 66-38 48Q-46 26-10 7Z"/>
  <path fill={ink.woodShade} d="M8 10Q36 25 34 46Q30 62 8 63Q26 46 8 10Z"/>
  <path {...edge} stroke={ink.hill} fill="none" d="M-11 6Q1 12 12 6L20 15M2 9L-5 18"/>
</>;

const f07: Shot = ({timing,frame,start,end}) => {
  const two = cue(timing,'f07','Two');
  const never = cue(timing,'f07','never');
  const offer = snap(frame,two,12);
  const settle = ease(frame,two,never);
  const pose: Pose = {...poses.sit, lean:16-13*offer,
    rightArm:[[35,-208],[62+21*offer,-172],[91+37*offer,-196+19*settle]]};
  const angle = Math.atan2(pose.rightArm[2][1]-pose.rightArm[1][1],pose.rightArm[2][0]-pose.rightArm[1][0])*180/Math.PI;
  return <Camera x={600} y={546} zoom={2.17+.12*ease(frame,start,end)}>
    <HideRoom frame={frame} door={1}/>
    <Caesar {...bed} frame={frame} look="sick" pose={pose} tilt={15-15*offer}
      gaze={[.79,-.18]} motion={1.3} hideShadow face={frame>=never ? 'smug' : 'tired'}
      mouth={speechMouth(lineById(timing,'f07'),frame,end)}
      rightHand={<g transform={`rotate(${-angle-(pose.lean ?? 0)+9*Math.sin(offer*Math.PI)})`}><Purse/></g>}/>
  </Camera>;
};

const f08: Shot = ({timing,frame,end}) => {
  const leaf = useId();
  const saw = cue(timing,'f08','Saw');
  const who = cue(timing,'f08','who');
  const close = ease(frame,who,end-2);
  const opening = 1-close;
  const angle = opening*Math.PI*.48;
  const width = 232*Math.cos(angle);
  const inset = 386*.065*Math.sin(angle);
  const scale = .76;
  const officerX = 1472+52*close;
  const draw = snap(frame,who,7);
  const latch = (officerX-1334-.84*width)/scale;
  const pose: Pose = {...poses.idle, leftArm:[[-35,-208],[-51+82*draw,-172-40*draw],
    [-71+(latch+71)*draw,-157-100*draw]], leftArmInFront:true,
    rightArm:[[35,-208],[66,-168],[101,-163-9*snap(frame,saw,9)]]};
  return <DoorCloseup>
    <HideRoom frame={frame} door={opening}/>
    {close<.998 && <Officer x={officerX} y={782} scale={scale} frame={frame} facing={-1} pose={pose}
      face="hopeful" gaze={frame<who ? [-.8,-.64] : [-.4,.02]} tilt={-4+7*opening}
      mouth={speechMouth(lineById(timing,'f08'),frame,end)}
      rightHand={<g transform="scale(-1 1) rotate(3)"><Purse/></g>}/>}
    <defs><clipPath id={leaf}><path d={`M1331 393l${width+6} ${inset}v${392-2*inset}l${-width-6} ${inset}Z`}/></clipPath></defs>
    <g clipPath={`url(#${leaf})`}><HideRoom frame={frame} door={opening}/></g>
  </DoorCloseup>;
};

const kneel: Pose = {...poses.clapClosed, lean:18, tilt:12,
  leftLeg:[[-20,-58],[31,-4],[-67,0]], rightLeg:[[22,-58],[71,-8],[5,0]]};

const f09: Shot = ({timing,frame,start,end}) => {
  const begs = cue(timing,'f09','begs');
  const warning = cue(timing,'f09','warning');
  const closer = cue(timing,'f09','But');
  const lift = snap(frame,warning,14);
  const appeal = snap(frame,begs,13)*(1-ease(frame,begs+6,closer));
  const gesture: Pose = {...poses.sit, rightArm:[[35,-208],[68+8*lift,-160-28*lift],
    [43+48*lift,-116-135*lift]], openRightHand:frame>=warning};
  const family = {frame, pose:{...kneel, lean:18+6*appeal}, gaze:[.8,-.42] as const,
    bodyOffset:[0,33] as const, hideShadow:true};
  return <Camera x={closer<=frame ? 1100 : 960} y={closer<=frame ? 546 : 540}
    zoom={closer<=frame ? 1.27+.08*ease(frame,closer,end) : 1+.07*ease(frame,start,closer)}>
    <Hall dim/>
    <Throne x={throneX} y={throneY} scale={seatScale}/>
    <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} pose={gesture} gaze={[-.68,.59]} hideShadow/>
    {[0,1,2,3].map(i => {
      const x = 660+i*151;
      const y = 858+(i%2)*48;
      const scale = .83+(i%2)*.07;
      return <React.Fragment key={i}>
        <LongShadow x={x} y={y} size={.91}/>
        {i===3 ? <Townsman {...family} x={x} y={y} scale={scale} variant={4} face="sad"/> :
          <Roman {...family} x={x} y={y} scale={scale} variant={i} face="sad"/>}
      </React.Fragment>;
    })}
  </Camera>;
};

const f10: Shot = ({timing,frame,start,end}) => {
  const trouble = cue(timing,'f10','trouble');
  const direct = ease(frame,trouble,trouble+6);
  return <Camera x={1422} y={298} zoom={3.48+.3*ease(frame,start,end)}>
    <Hall dim/><Throne x={throneX} y={throneY} scale={seatScale}/>
    <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} detail="bust" pose="sit"
      face="tired" gaze={[-.6*(1-direct),.51*(1-direct)]} tilt={4-4*direct}
      mouth={speechMouth(lineById(timing,'f10'),frame,end)}/>
  </Camera>;
};

const f11: Shot = ({timing,frame,start,end}) => {
  const said = cue(timing,'f11','said');
  const twenty = cue(timing,'f11','twenty');
  const looked = cue(timing,'f11','looked');
  const no = cue(timing,'f11','no');
  if (frame>=looked && frame<no) return <Camera x={1424} y={291} zoom={14.4+1*ease(frame,looked,no)}>
    <Hall dim/><Throne x={throneX} y={throneY} scale={seatScale}/>
    <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} pose="sit" hideShadow
      gaze={[-.24*ease(frame,cue(timing,'f11','Rome'),said),.06]} motion={.4}/>
  </Camera>;
  if (frame>=no && frame<twenty) return <Camera x={1520} y={345} zoom={2.18}>
    <IslandChair frame={frame} push={ease(frame,said,twenty)}/>
  </Camera>;
  const wipe = ease(frame,start,start+10);
  if (frame<twenty) return <>
    {wipe<1 && <Camera {...matchCamera} y={throneY-186}>
      <Hall dim/><Throne x={throneX} y={throneY} scale={seatScale}/>
      <Sulla x={throneX} y={throneY} scale={seatScale} frame={frame} pose="sit" hideShadow gaze={[0,0]}/>
    </Camera>}
    <Wipe progress={wipe}><IslandChair frame={frame} push={ease(frame,said,twenty)}/></Wipe>
  </>;
  const hide = ease(frame,twenty+3,end-2);
  const pose: Pose = {...poses.idle, leftArm:[[-35,-208],[-87+39*hide,-179],[-153+157*hide,-177+35*hide]]};
  const angle = Math.atan2(pose.leftArm[2][1]-pose.leftArm[1][1],pose.leftArm[2][0]-pose.leftArm[1][0])*180/Math.PI;
  return <>
    <BeachClose time="night" frame={frame}/>
    <Campfire x={325} y={1114} scale={1.36} frame={frame}/>
    <Kid x={927} y={1455} scale={4.36} frame={frame} face={hide>.55 ? 'hopeful' : 'question'}
      pose={pose} gaze={[-.63+.95*hide,.52*(1-hide)]} tilt={-7*hide} motion={.85}
      leftHand={hide<.9 && <g transform={`rotate(${-angle})`}>
        <PriceTag x={33} y={43} scale={.63} crossed={1} second={1}/>
      </g>}/>
  </>;
};

export const shots: Shots = {f01,f02,f03,f04,f05,f06,f07,f08,f09,f10,f11};
