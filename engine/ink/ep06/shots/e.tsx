import React from 'react';
import {poses, blendPose, walkPose, ink, edge, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Pirate, threatPose} from '../cast';
import {Beach, BeachClose, Campfire, Hold, Seat} from '../island';
import {atFrame, cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const beat = (f:number, t:number, d=12) => 1.09*snap(f,t,d)-.09*ease(f,t-5,t);
const read: Pose = {...poses.proud,rightArm:[[35,-208],[63,-173],[111,-173]]};
const chin: Pose = {...poses.sit,leftArm:[[-35,-208],[-54,-155],[-9,-222]]};
const scroll = <Hold item="scroll"/>;
const crowd = [Pirate,Pirate,Pirate,Kid,Boss,Pirate,Pirate,Pirate];
const variants = [0,1,2,0,0,3,4,5];

const Dice: Shot = ({frame:f,timing}) => {
  const arrival=cue(timing,'e01','poems');
  const roll=beat(f,cue(timing,'e01','then'),20);
  const shade=ease(f,arrival-5,arrival+6);
  return <>
    <Beach frame={f} time="evening" tents/>
    {crowd.map((Actor,i)=>{
      const x=170+i*225, y=730+Math.abs(3.5-i)*68;
      const sink=beat(f,arrival+Math.abs(3-i)*1.5);
      const scale=1.19;
      return <g key={i}>
        <Seat x={x} y={y} scale={scale*(Actor===Kid?.78:1)}/>
        <Actor x={x} y={y} scale={scale} frame={f} variant={variants[i]} facing={i<4?1:-1}
          pose={blendPose({...poses.sit,rightArm:i===3?poses.present.rightArm:poses.cheer.rightArm},poses.sit,sink)}
          face={sink>.2?'tired':'joy'} gaze={[.7,1-1.7*sink]} tilt={12*sink}
          bodyOffset={[0,28*sink-7*Math.sin(f/4+i)*(1-sink)]}/>
      </g>;
    })}
    {[0,1].map(i=><g key={i} transform={`translate(${781+roll*(146+95*i)} ${685+roll*(232+42*i)-120*Math.sin(Math.PI*roll)}) rotate(${roll*390+i*36})`}>
      <rect {...edge} fill={ink.marble} x="-27" y="-27" width="54" height="54" rx="8"/>
      {[-13,0,13].map(j=><circle key={j} cx={j} cy={j} r="5" fill={ink.outline}/>)}
      {i===1&&<path d="M-13 13h1M13-13h1" stroke={ink.outline} strokeWidth="10" strokeLinecap="round"/>}
    </g>)}
    <g opacity={.55*shade} transform={`translate(800 ${1000*(1-shade)}) skewX(-16)`}>
      <Caesar frame={f} x={430} y={1320} scale={3.51} silhouette={ink.nightShade} pose={{...read,rightArm:[[35,-208],[92,-198],[112,-258]]}} rightHand={scroll}/>
    </g>
  </>;
};

const Stage = ({x,y,s}:{x:number;y:number;s:number}) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g {...edge}>
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
        <path fill={ink.wood} d="M363 0L377-493Q356-499 368-573L405-572Q416-498 389-491L377 0Z"/>
        <path fill={ink.woodShade} stroke="none" d="M387-565H401L396-511L385-503Z"/>
      </g>)}
      <path fill={ink.tent} d="M-383-491Q0-468 383-491L372-24Q0-59-369-24Z"/>
      <path fill={ink.tentShade} stroke="none" d="M-369-27L-377-480Q-306-251-347-77Q0-45 343-80L379-480L370-27Q0-62-369-27"/>
    </g>
  </g>;

const benches = [173,376,581,792,1110,1328,1545,1742];
const StageWide = ({frame,floor,shuffle,children}:{
  frame:number;floor:number;shuffle?:number;children:React.ReactNode
}) => <>
  <Beach frame={frame} time="evening" tents/>
  <Stage x={960} y={floor} s={1.12}/>
  <Seat x={960} y={floor} scale={1.4} kind="crate"/>
  {children}
  {crowd.map((Actor,i)=>{
    const x=benches[i], y=960+75*(i%2), dir=i<4?1:-1;
    const t=shuffle===undefined?1:ease(frame,shuffle+i*4,shuffle+i*4+24);
    const step=walkPose(t*1.5,32);
    return <g key={i}>
      <Seat x={x} y={y} scale={Actor===Kid?.78:1}/>
      <Actor x={x-dir*84*(1-t)} y={y} frame={frame} variant={variants[i]} fromBehind
        facing={dir} pose={blendPose(step.pose,poses.sit,ease(t,.65,1))}
        bodyOffset={[0,step.bodyOffset[1]*(1-t)+6*Math.sin(Math.PI*t)]}
        tilt={5*Math.sin(frame/17+i)}/>
    </g>;
  })}
</>;

const Curtain: Shot = ({frame:f,timing,start,end})=>{
  const jump=cue(timing,'e02','sit'), down=cue(timing,'e02','down');
  const t=ease(f,jump,down+9);
  const clap=beat(f,start+2,9)-ease(f,start+6,jump)+beat(f,jump,8)-ease(f,jump+5,down+6);
  const flourish=beat(f,cue(timing,'e02','new'));
  return <StageWide frame={f} floor={735} shuffle={down}>
    <Caesar frame={f} x={702+258*t} y={735-127.4*t-161*Math.sin(t*Math.PI)} scale={1.16}
      hideShadow={t>0&&t<1} pose={blendPose(blendPose(poses.clapOpen,poses.clapClosed,clap),poses.spread,flourish)}
      bodyOffset={[0,20*(ease(f,jump-5,jump)-ease(f,jump,jump+5)+snap(f,down+6,9)-ease(f,down+9,down+18))]}
      face="eager" gaze={[Math.sin(f/11),.5]} mouth={speechMouth(lineById(timing,'e02'),f,end)}/>
  </StageWide>;
};

const Poems: Shot = ({frame:f,timing})=>{
  const guess=cue(timing,'e03','guess');
  if(f<guess){
    const open=cue(timing,'e03','poems'), speeches=cue(timing,'e03','speeches');
    const length=834*ease(f,open,speeches)+820*ease(f,speeches-1,guess-5);
    return <>
      <Beach frame={f} time="evening" tents/>
      <Stage x={535} y={847} s={1.42}/>
      <Seat x={535} y={847} scale={2} kind="crate"/>
      <Caesar x={535} y={665} frame={f} scale={1.61} pose={read} rightHand={scroll}
        face="proud" tilt={-11*beat(f,open)} gaze={[1,ease(f,open,speeches)]}/>
      <Seat x={1410} y={995} scale={1.36}/>
      <Pirate x={1410} y={995} frame={f} variant={1} scale={1.36} fromBehind pose="sit"
        tilt={17*beat(f,speeches)}/>
      {length>0&&<g fill="none" strokeDasharray={`${length} 3000`}>
        {[ink.outline,ink.tentShade,ink.tent].map((color,i)=><path key={color} stroke={color}
          strokeWidth={[96,86,68][i]} d="M734 395Q746 586 758 669T816 885Q855 938 1124 935C1319 935 1220 474 1409 473Q1545 473 1547 789"/>)}
      </g>}
    </>;
  }
  const me=beat(f,cue(timing,'e03','who'));
  const self:Pose={...poses.sit,rightArm:[[35,-208],[99,-164],[39,-168]],pointRightHand:true};
  return <>
    <Beach frame={f} time="evening" tents/>
    {[0,5,6,7].map((i,j)=><g key={i}>
      <Seat x={358+j*438} y={670} scale={1.35}/>
      <Pirate variant={variants[i]} x={358+j*438} y={670} frame={f} scale={1.35}
        pose={chin} face="tired" tilt={6*Math.sin(f/15+i)}/>
    </g>)}
    {[1,3,2,4].map(i=>{
      const Actor=crowd[i], x=[193,542,943,1490][i-1], asleep=i===2;
      return <g key={i}>
        <Seat x={x} y={996} scale={1.6*(i===3?.78:1)}/>
        <Actor x={x} y={996} scale={1.6} frame={f} variant={variants[i]}
          pose={i===3?blendPose(chin,self,me):asleep?poses.sit:chin}
          lean={asleep?72:i===3?10:0} tilt={asleep?-39:4*Math.sin(f/8)}
          closedEye={asleep?'both':undefined} point={i===3&&me>.4}
          face={i===3&&me>.3?'question':'tired'} gaze={[i===4?-me:0,-.4]}/>
      </g>;
    })}
  </>;
};

const Recital: Shot = ({timing,frame:f,start,end})=>{
  const word=(w:string,n=0)=>cue(timing,'e04',w,n);
  const big=beat(f,word('big')), second=beat(f,word('Dear',1),9);
  const third=beat(f,word('Dear',2)), tiny=beat(f,word('boat'))*(1-third);
  const sob=beat(f,word('pirates'),18);
  const sea:Pose={...poses.present,leftArm:poses.cheer.leftArm,tilt:-14};
  const pinch:Pose={...poses.ready,leftLeg:[[-20,-91],[-67,-39],[-41,0]],rightLeg:[[22,-91],[66,-39],[39,0]],rightArm:[[35,-208],[81,-164],[93,-220]],tilt:13};
  const tragic:Pose={...poses.point,leftArm:[[-35,-208],[-77,-151],[0,-186]],
    rightArm:[[35,-208],[90,-196],[145,-168]],leftArmInFront:true,tilt:-26};
  const pose=blendPose(blendPose(blendPose(blendPose(poses.proud,sea,beat(f,start)),poses.spread,big),
    blendPose(poses.folded,pinch,tiny),second),tragic,third);
  const drop=57*tiny-9*sob+4*Math.sin(f/4)*sob;
  const tear=ease(f,word('pirates'),atFrame(lineById(timing,'e04').end)+5);
  const s=2.12*(1+.1*ease(f,start,end));
  return <>
    <BeachClose time="evening" frame={f}/>
    <Stage x={960} y={1180} s={2.2}/>
    <Seat x={960} y={1156} scale={2.6} kind="crate"/>
    <g transform={`translate(960 919) scale(${s})`}>
      <Caesar x={0} y={0} frame={f} pose={pose} point={third>.4} bodyOffset={[0,drop]}
        rightHand={tiny>.45?<path {...edge} fill="none" d="M3-3L22-8M3 2L22 6"/>:undefined}
        face={third>.3?'sad':tiny>.4?'smug':'proud'} closedEye={sob>.5?'both':undefined}
        gaze={[Math.sin(f/18),-sob]} mouth={speechMouth(lineById(timing,'e04'),f,end)}/>
      {tear>0&&<g transform={`translate(3 ${drop-286}) rotate(${pose.tilt}) translate(22 ${6+31*tear}) scale(${Math.min(1,tear*3)})`}>
        <path {...edge} strokeWidth={2} fill={ink.skyShade} d="M0-9Q-13 8 0 9Q13 8 0-9Z"/>
      </g>}
    </g>
  </>;
};

const Whisper: Shot = p=>{
  const {timing,frame:f,end}=p;
  const line=lineById(timing,'e05');
  if(f>=atFrame(line.end))return <Applause {...p}/>;
  const lean=beat(f,cue(timing,'e05','he'));
  return <>
    <BeachClose frame={f} time="evening"/>
    <Seat x={1180} y={1340} scale={3.4}/>
    <Seat x={536} y={1340} scale={3.4*.78}/>
    <Boss frame={f} scale={3.4} x={1180} y={1340} pose="sit" lean={6*lean}
      face="question" gaze={[-1,lean]} tilt={-13*lean}/>
    <Kid frame={f} scale={3.4} x={536} y={1340} pose={{...poses.sit,rightArm:poses.whisper.rightArm}}
      lean={21*lean} gaze={[1,-1]} face="question" mouth={speechMouth(line,f,end)}/>
  </>;
};

const Applause: Shot = ({frame:f,timing,end})=>{
  const word=(w:string)=>cue(timing,'e06',w);
  const why=word('Why'), toss=word('savages'), cross=word('cross');
  const mouth=speechMouth(lineById(timing,'e06'),f,end);
  if(f>=cross){
    const wide=beat(f,cross,10);
    return <>
      <BeachClose frame={f} time="evening"/>
      <Stage x={960} y={1050} s={2.09}/>
      <Caesar x={1210} y={993} scale={2.61} frame={f} pose="spread" silhouette={ink.blueGreyShade}/>
      <Seat x={716} y={1044} scale={2.08} kind="crate"/>
      <Caesar x={716} y={855} scale={1.74} frame={f} pose={blendPose(poses.windup,poses.spread,wide)}
        face="angry" mouth={mouth} tilt={-10+10*wide} gaze={[.6,.6]}/>
    </>;
  }
  const release=toss+5, fall=ease(f,release,release+15);
  const targets=['nail','every','one','you'].map(w=>word(w));
  const i=targets.filter(t=>t<=f).length-1;
  const stab=i<0?0:beat(f,targets[i],8)-ease(f,targets[i]+5,targets[i]+11);
  const aim:Pose={...poses.point,rightArm:[[35,-208],[83,-181],[144,-150+20*(i%2)]]};
  const waiting:Pose={...read,leftArm:poses.spread.leftArm};
  const fling:Pose={...waiting,rightArm:[[35,-208],[85,-171],[121,-125]]};
  const pose=blendPose(blendPose(waiting,fling,beat(f,toss)),blendPose(poses.windup,aim,stab),ease(f,release,release+10));
  const hop=ease(f,atFrame(lineById(timing,'e05').end)+10,why-7);
  return <StageWide frame={f} floor={774}>
    <Caesar frame={f} x={960} y={646.6} scale={1.53} pose={pose} facing={i===0||i===2?-1:1}
      rightHand={f<release?scroll:undefined} point={stab>.35}
      face={f<why?'proud':f<word('You')?'question':'angry'} mouth={mouth}
      closedEye={f<why?'both':f<word('clapping')?'left':undefined}
      tilt={-12+17*beat(f,why)+9*stab} gaze={[Math.sin(f/10),.9]} motion={1.5}/>
    {f>=release&&<g transform={`translate(${1140+237*fall} ${455+305*fall-58*Math.sin(Math.PI*fall)}) rotate(${48+312*fall})`}>{scroll}</g>}
    {f<why&&<g transform={`translate(${605+146*hop} ${772-94*Math.sin(Math.PI*hop)})`} fill={ink.outline}>
      <ellipse rx="24" ry="10"/><circle cx="21" cy="-8" r="10"/>
      <path {...edge} fill="none" d="M6 0L-12-22L-30 9M23-11L38-30M25-11L46-17"/>
    </g>}
  </StageWide>;
};

const Silence: Shot = ({timing,frame:f,start})=>{
  const drop=cue(timing,'e07','Real'), gulp=cue(timing,'e07','time');
  const t=ease(f,drop,drop+14), swallow=beat(f,gulp)-ease(f,gulp+6,gulp+20);
  const hold:Pose={...poses.sit,rightArm:[[35,-208],[75,-158],[118,-158]]};
  return <>
    <BeachClose frame={start} time="evening"/>
    {[330,924,1548].map((x,i)=><Seat key={x} x={x} y={988} scale={2.44*(i===1?.78:1)}/>)}
    <Pirate variant={1} x={330} y={988} frame={start} scale={2.44} pose={hold} face="shock"
      rightHand={f<drop?<Hold item="spoon"/>:undefined}/>
    <Kid x={924} y={988} frame={start} scale={2.44} pose="sit" face="scared"
      closedEye={swallow>.8?'both':undefined} bodyOffset={[0,-13*swallow]} tilt={-9*swallow}/>
    <Boss x={1548} y={988} frame={start} scale={2.44} pose="sit" face="cold" tilt={-4}/>
    {f>=drop&&<g transform={`translate(647 ${603+399*t*t-27*Math.sin(Math.PI*ease(f,drop+14,drop+23))}) rotate(${180*t}) scale(2.44)`}><Hold item="spoon"/></g>}
  </>;
};

const Laugh: Shot = ({timing,frame:f,start,end})=>{
  const slap=cue(timing,'e08','To'), funny=cue(timing,'e08','funny');
  const smile=ease(f,cue(timing,'e08','cross'),funny+9);
  return <>
    <Beach time="evening" frame={f} tents/>
    <Stage x={1399} y={747} s={1.12}/>
    <Seat x={1399} y={747} scale={1.4} kind="crate"/>
    <Caesar x={1399} y={619.6} scale={1.51} frame={f} pose={blendPose(poses.spread,poses.folded,smile)}
      face={smile<.38?'angry':smile<.68?'cold':smile<.94?'smug':'joy'} gaze={[-1,.8]} tilt={-12*smile}/>
    {[0,1,2,5,6,7,3,4].map((i,j)=>{
      const Actor=crowd[i], boss=i===4;
      const x=[162,452,745,1044,1741,1612,945,450][j],y=j<5?660:1015;
      const s=j<5?1.39:j===5?1.22:1.68;
      const laugh=beat(f,boss?start:slap+3+j*2), hit=beat(f,slap,8)-ease(f,slap+5,slap+16);
      const knee:Pose={...poses.sit,rightArm:[[35,-208],[83,-145],[43,-84]]};
      const pose=blendPose(poses.sit,blendPose({...poses.sit,rightArm:poses.cheer.rightArm},knee,boss?hit:0),laugh);
      return <g key={i}>
        <Seat x={x} y={y} scale={s*(i===3?.78:1)}/>
        <Actor variant={variants[i]} x={x} y={y} scale={s} frame={f} pose={pose}
          face={laugh>.3?'laugh':'cold'} tilt={laugh*(-12+9*Math.sin(f/4+i))}
          bodyOffset={[0,laugh*11*Math.sin(f/2.4+i)]} gaze={[.8,0]}
          mouth={boss?speechMouth(lineById(timing,'e08'),f,end):'closed'}/>
      </g>;
    })}
  </>;
};

const loaf=<Hold item="bread"/>;
const cradle:Pose={...poses.sit,leftArm:[[-35,-208],[-64,-142],[-30,-149]],
  rightArm:[[35,-208],[64,-142],[30,-149]]};
const breadInHands=<g transform="rotate(12) scale(.88)">{loaf}</g>;

const Supper: Shot = ({frame:f,timing,start})=>{
  const word=(w:string)=>cue(timing,'e09',w);
  const say=word('Say'), smile=word('smile'), pass=word('passes');
  if(f>=say){
    const cuts=[say,word('enough'),word('sound'),atFrame(lineById(timing,'e09').end)+10];
    const i=f<cuts[1]?0:f<cuts[2]?1:2;
    const phase=ease(f,cuts[i],cuts[i+1]);
    const step=walkPose(phase*2,78);
    const wave=beat(f,[word('kill'),word('times'),word('morning')][i]);
    const cup:Pose={...poses.idle,rightArm:[[35,-208],[87,-172],[125,-222]]};
    const hello:Pose={...poses.idle,rightArm:[[35,-208],[95,-224],[108+17*Math.sin(f/3),-288]]};
    const greeting=blendPose(poses.ready,i===2?cup:hello,wave);
    const [,elbow,wrist]=greeting.rightArm;
    const angle=Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])*180/Math.PI;
    return <>
      <Beach frame={f} time="day" tents ship/>
      <Caesar frame={f} x={238+312*phase*2.24} y={975} scale={2.24}
        pose={{...threatPose(phase),leftLeg:step.pose.leftLeg,rightLeg:step.pose.rightLeg}}
        bodyOffset={step.bodyOffset} face="joy" gaze={[1,0]}/>
      <Pirate x={1480} y={975} frame={f} scale={2.24} variant={[2,4,1][i]} facing={-1}
        pose={greeting} face="joy" tilt={-9*wave}
        gaze={[i===2?-1:1,i===2?.6:0]} rightHand={i===2?<g transform={`rotate(${90-angle})`}><Hold item="cup"/></g>:undefined}/>
    </>;
  }
  const walk=ease(f,start,word('with')), step=walkPose(walk*2,91);
  const offer=ease(f,pass-4,word('you')), take=ease(f,word('you'),word('bread')+9);
  const carrying:Pose={...poses.idle,rightArm:[[35,-208],[53,-138],[89,-138]]};
  const give:Pose={...read,rightArm:[[35,-208],[84,-173],[136,-173]]};
  const receive:Pose={...poses.sit,rightArm:[[35,-208],[65,-222],[91,-222]]};
  const catching=blendPose(poses.sit,blendPose(receive,cradle,take),offer);
  const [,elbow,wrist]=catching.rightArm;
  const forearm=Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0]-2.8)*180/Math.PI;
  const close=f>=word('He');
  return <g transform={close?'translate(-526 -188) scale(1.44)':undefined}>
    <Beach time="night" frame={f} tents/>
    {[183,517,851,1410,1743].map((x,i)=><g key={x}>
      <Seat x={x} y={660} scale={1.46}/>
      <Pirate x={x} y={660} scale={1.46} frame={f} variant={i} pose="sit" face="joy"
        gaze={[walk*2-1,.7]} tilt={6*Math.sin(f/10+i)}/>
    </g>)}

    <Caesar x={217+637*walk} y={960} scale={1.75} frame={f}
      pose={blendPose(blendPose({...step.pose,rightArm:carrying.rightArm},carrying,walk),blendPose(give,poses.idle,take),offer)}
      bodyOffset={step.bodyOffset} face={f>=smile?'joy':'calm'} tilt={12*beat(f,smile)} gaze={[1,.7]}
      rightHand={f<word('you')?<g transform="scale(.84)">{loaf}</g>:undefined}/>
    <Seat x={1290} y={960} scale={1.365}/>
    <Kid x={1290} y={960} frame={f} scale={1.75} facing={-1}
      pose={catching}
      face={f<pass?'hopeful':'question'} gaze={[1,-1+2*take]} tilt={8*beat(f,pass)}
      rightHand={f>=word('you')?<g transform={`rotate(${-forearm-180*take}) scale(${1-.12*take})`}>{loaf}</g>:undefined}/>
    {!close&&<Campfire frame={f} x={430} y={1020} scale={.94}/>}
  </g>;
};

const Doubt: Shot = ({frame:f,timing,end})=>{
  const look=beat(f,cue(timing,'e10','What')), doubt=beat(f,cue(timing,'e10','means'));
  return <>
    <BeachClose time="night" frame={f}/>
    <Seat x={944} y={1585} scale={4.15}/>
    <Kid frame={f} x={944} y={1585} scale={4.15/.78} pose={cradle}
      leftHand={breadInHands} face={doubt>.4?'scared':'question'} tilt={-12*look+8*doubt}
      gaze={[-look,-look+1.6*doubt]} mouth={speechMouth(lineById(timing,'e10'),f,end)}/>
  </>;
};

const Goat = ({nod}:{nod:number})=><g transform="translate(1590 777)" {...edge} fill={ink.marble}>
  <ellipse rx="103" ry="11" fill={ink.nightShade} stroke="none"/>
  <path d="M-61-78L-68 0H-53L-38-67M42-64L55 0H70L63-85" fill={ink.marbleShade}/>
  <path d="M62-100Q106-151 93-111L72-76M-80-120Q98-139 76-65Q57-23-67-52L-104-112Z"/>
  <path d="M-78-90Q-26-42 75-77Q79-26-65-55Z" fill={ink.marbleShade} stroke="none"/>
  <g transform={`rotate(${nod} -76 -105)`}>
    <path fill={ink.wood} d="M-93-140Q-79-196-42-184Q-69-169-68-134Z"/>
    <path d="M-113-148Q-91-169-69-133Q-17-144-40-119L-70-114L-92-76L-111-43L-120-80Q-169-84-138-114Z"/>
    <ellipse cx="-108" cy="-123" rx="6" ry="5" fill={ink.outline}/>
    <circle cx="-143" cy="-97" r="6" fill={ink.outline}/>
  </g>
</g>;

const Moonlight: Shot = ({frame:f,timing,end})=>{
  const line=lineById(timing,'e11'), pause=atFrame(line.end);
  const laugh=beat(f,cue(timing,'e11','army'))*(1-ease(f,pause-6,pause));
  const turn=beat(f,pause+4,14);
  return <>
    <Beach frame={Math.min(f,pause)} time="night"/>
    <Caesar frame={Math.min(f,pause)} x={1296} y={777} scale={1.05} pose={{...read,rightArm:[[35,-208],[71,-116],[107,-99]]}}
      rightHand={<g transform="rotate(-25) scale(.68)">{loaf}</g>} face={turn>.45?'cold':'hopeful'}
      gaze={[1-2*turn,.8-.7*turn]} tilt={17-31*turn}/>
    <Goat nod={f<pause?5*Math.sin((f-pause)/4):0}/>
    <Seat x={461} y={1390} scale={3.5}/>
    <Boss x={461} y={1390} scale={3.5} frame={Math.min(f,pause)} pose="sit"
      gaze={[beat(f,cue(timing,'e11','With')),0]} face={laugh>.35?'laugh':'smug'}
      tilt={-9+12*laugh} bodyOffset={[0,6*laugh*Math.sin(f/2)]} mouth={speechMouth(line,f,end)}/>
  </>;
};
export const shots:Shots={e01:Dice,e02:Curtain,e03:Poems,e04:Recital,e05:Whisper,e06:Applause,e07:Silence,e08:Laugh,e09:Supper,e10:Doubt,e11:Moonlight};
