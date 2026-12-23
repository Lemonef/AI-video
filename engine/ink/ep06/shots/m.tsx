import React from 'react';
import {blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Marine, Pirate, type ActorProps} from '../cast';
import {Beach, BeachClose, BossChair, Deck, Hold, RowBoat, Sea, Ship} from '../island';
import {atFrame, cue, ease, lineById, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

type Clock = React.ComponentProps<Shot>;
const part = (f:number,a:number,b:number) => Math.max(0,Math.min(1,(f-a)/(b-a)));
const arc = (t:number) => 4*t*(1-t);
const act = (t:number) => -.08*ease(t*100,0,17)+1.16*ease(t*100,17,68)-.08*ease(t*100,68,100);
function beat({timing,frame,end}:Clock,id:string) {
  const line=lineById(timing,id);
  const stop=atFrame(line.end);
  return {stop,tail:(frame-stop)/(end-stop),mouth:speechMouth(line,frame,end),
    word:(w:string,n=0)=>cue(timing,id,w,n)};
}
// A hand goes towards its target, but an arm never gets longer than a stretched arm.
const reachTo = ([sx,sy]:[number,number],[x,y]:[number,number]):[number,number] => {
  const k=Math.min(1,138/Math.hypot(x-sx,y-sy));
  return [sx+(x-sx)*k,sy+(y-sy)*k];
};
const run = (f:number,i=0) => {
  const step=walkPose(f/10+i*.31,112);
  return {...step,pose:{...step.pose,lean:17}};
};
const Dust = ({x,y,f,s=1}:{x:number;y:number;f:number;s?:number}) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0,1,2].map(i=>{
      const t=(f/12+i/3)%1;
      return <ellipse key={i} cx={-40-195*t} cy={-7-44*t} rx={34*arc(t)} ry={18*arc(t)} fill={ink.tentShade}/>;
    })}
  </g>;
const Tracks = ({f}:{f:number}) => <>{Array.from({length:12},(_,i)=>
  <path key={i} fill={ink.blueGrey} transform={`translate(${2100-(f*57+i*199)%2300} ${860+i%4*64})`} d="M0 0l98-7 46 9-109 6Z"/>)}</>;

const Post = ({x,y}:{x:number;y:number}) => <g transform={`translate(${x} ${y})`}>
  <ellipse cy="106" rx="132" ry="18" fill={ink.blueGrey}/>
  <g {...edge}>
    <path fill={ink.wood} d="M-26-38L24-42L20 108H-20Z"/>
    <path fill={ink.woodShade} d="M5-40H24L20 108H5Z" stroke="none"/>
    <path fill={ink.blueGreyShade} d="M-235 116l15-37 51-8 29 45ZM76 137l20-25 32 7 10 18Z"/>
    <path stroke={ink.tentShade} strokeWidth="10" d="M-28 0H27M-28 14H27"/>
    {[0,1,2].map(i=><ellipse key={i} cx="-46" cy={110-i*10} rx="67" ry="12" fill="none" stroke={ink.tentShade} strokeWidth="8"/>)}
  </g>
</g>;

const Fleet:Shot = c=>{
  const {frame:f,start}=c;
  const {tail,stop,mouth}=beat(c,'m01');
  if(tail<.45){
    const t=part(f,start,stop+.45*(c.end-stop));
    return <>
      <Sea time="night" frame={f}/>
      {[320,750,1170,1630,130,953,1780].map((x,i)=>{
        const near=i>=4;
        return <Ship key={x} x={x+(x-960)*t*.09} y={near?605+t*204:445+t*34}
          scale={near?.73+t*.84:.51+t*.47} kind="war" time="night" facing={-1} lit sail={1}/>;
      })}
      <path fill={ink.nightShade} d="M0 967Q480 898 960 934T1920 920V1080H0Z"/>
      <Kid x={900} y={1065} scale={1.05} frame={f} mouth={mouth} tilt={-8*act(part(f,start,stop))} fromBehind hideShadow/>
    </>;
  }
  const hit=part(tail,.55,.7), slide=part(tail,.45,.55);
  const jump=part(tail,.7,1);
  const landing=(behind:boolean)=>[2,1,0].map(pair=>{
    const t=part(jump,pair*.22,pair*.22+.56);
    if(!t||behind!==(t<.26))return null;
    const rise=act(part(t,0,.19)), air=part(t,.19,.57);
    const dash=Math.max(0,jump-pair*.22-.57*.56);
    return [0,1].map(i=>{
      const x=690+i*143+355*air+1740*dash;
      const y=785-144*rise-i*22+(240+i*148)*air*air-138*arc(air);
      return <React.Fragment key={pair*2+i}>
        {dash>0&&<Dust x={x} y={y} f={f}/>}
        <Marine variant={(2*pair+i)%4} frame={f} x={x} y={y} scale={.83}
          pose={blendPose(poses.idle,run(f,i).pose,rise)} hideShadow={!dash} gaze={[1,0]} face="cold"/>
      </React.Fragment>;
    });
  });
  return <>
    <Sea time="night" frame={f}/>
    {landing(true)}
    <g transform={`rotate(${-7*act(hit)} 910 706)`}>
      <Ship x={-565+924*slide+36*arc(part(hit,0,.42))} y={704} scale={1.55} kind="war" facing={1} time="night" sail={1} lit/>
    </g>
    <path fill={ink.silverShade} d="M0 774Q650 790 909 690Q1210 621 1920 633V1080H0Z"/>
    <Post x={1430} y={625}/>
    {Array.from({length:12},(_,i)=><ellipse key={i} fill={i%2?ink.tentShade:ink.blueGrey} cx={898+(i-4)*62*hit+59*Math.sin(i*8)} cy={718-(80+i%4*58+61*Math.cos(i*5))*arc(hit)} rx={(22+i%5*10)*arc(hit)} ry={(12+i%3*11)*arc(hit)}/>)}
    {landing(false)}
    <Pirate variant={1} x={1680+620*jump} y={1000} scale={1.16} frame={f} face="scared" mouth="wide" gaze={[-1,0]}
      pose={jump?run(f).pose:blendPose(poses.idle,poses.handsUp,act(part(hit,0,.66)))}/>
  </>;
};

// Grip points are in chair space. Invert the puppet's torso rotation for each wrist.
const Chair=({x,y,a}:{x:number;y:number;a:number})=>
  <g className="liftedFish" transform={`translate(${x} ${y}) rotate(${a})`}>
    <style>{'.liftedFish ellipse{display:none}'}</style>
    <BossChair x={0} y={0}/>
  </g>;
const holdPose=(pose:Pose,x:number,y:number,a:number,width=1.45):Pose=>{
  const wrist=(side:number):[number,number]=>{
    const r=a*Math.PI/180,l=(pose.lean??0)*Math.PI/180;
    const dx=x+side*100*Math.cos(r)+129*Math.sin(r);
    const dy=y+91+side*100*Math.sin(r)-129*Math.cos(r);
    return [dx*Math.cos(l)+dy*Math.sin(l)-side*35*(width-1),dy*Math.cos(l)-dx*Math.sin(l)-91];
  };
  return {...pose,leftArmInFront:true,leftArm:[[-35,-208],[-89,-159],wrist(-1)],rightArm:[[35,-208],[82,-158],wrist(1)]};
};
const Carry=({x,y,s,f,lift=1}:{x:number;y:number;s:number;f:number;lift?:number})=>{
  const {pose,bodyOffset}=run(f);
  const cx=-165+269*lift,cy=-129*lift,a=-90*lift;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Chair x={cx} y={cy+bodyOffset[1]} a={a}/>
    <Boss x={0} y={0} frame={f} pose={holdPose(pose,cx,cy,a)} bodyOffset={bodyOffset} face="scared" gaze={[1,0]} mouth={f%10<5?'round':'wide'}/>
  </g>;
};
const Reach=({x,y,s,f}:{x:number;y:number;s:number;f:number})=>
  <Marine x={x} y={y} scale={s} frame={f} face="cold" gaze={[1,0]}
    pose={{...run(f).pose,rightArm:[[35,-208],[112,-249],[202,-343]],openRightHand:true}}/>;

const Race:Shot=c=>{
  const {frame:f,start}=c;
  const {word,tail,stop,mouth}=beat(c,'m02');
  if(tail<.32){
    const out=part(f,word('get'),stop),back=part(tail,0,.115),lift=act(part(tail,.115,.192)),dash=part(tail,.192,.32);
    const x=992+1270*(out-back+dash);
    return <>
      <BeachClose time="night" frame={f}/>
      <Marine x={-265+223*out+157*part(tail,0,.32)} y={1050} scale={1.75+.31*out} frame={f} face="cold" gaze={[1,.4]}
        pose={{...run(f).pose,rightArm:[[35,-208],[99,-205],[162,-221]],openRightHand:true}}/>
      {(out>0||back>0)&&<Dust x={x} y={1010} s={2.35} f={f}/>}
      {back===1?<Carry x={x} y={1010} s={2.35} f={f} lift={lift}/>:<>
        <BossChair x={604} y={1010} scale={2.35}/>
        <Boss x={x} y={1010} scale={2.35} frame={f} face="scared" mouth={mouth} gaze={[1,0]} facing={back?-1:1}
          pose={out?{...run(f).pose,lean:17}:blendPose(poses.idle,poses.point,act(part(f,start,word('ship')+3)))}/>
      </>}
    </>;
  }
  if(tail>=.6&&tail<.8)return <>
    <BeachClose time="night" frame={f}/><Tracks f={f}/>
    {[0,1].map(i=><Marine key={i} variant={i} x={75+i*343+180*part(tail,.6,.8)} y={995} scale={2.1} frame={f} {...run(f,i)} face="cold" gaze={[1,0]}/>)}
    <Dust x={1280} y={1030} f={f} s={2.5}/><Carry x={1280} y={1030} s={2.55} f={f}/>
  </>;
  const t=part(tail,.32,1),b=1080+92*t, close=part(tail,.65,1);
  return <g transform={pivot(1920,1080,1.3)}>
    <Beach time="night" ship tents frame={f}/><Tracks f={f}/>
    {[0,1,2,3,4,5].map(i=>{
      const front=i===5;
      const x=b-393+36*close-(2-i%3)*96-(i<3?41:0),y=i<3?790:993;
      const step=run(f);
      return <React.Fragment key={i}><Dust x={x} y={y} f={f} s={.72}/>
        <Marine x={x} y={y} frame={f} variant={i%4} scale={.68} {...step}
          pose={front?{...step.pose,rightArm:[[35,-208],[91,-218],[151,-219]],openRightHand:true}:step.pose}
          face="cold" gaze={[1,0]}/>
      </React.Fragment>;
    })}
    {[1,3,5,0,2,4,6].map(i=>{
      const v=[3,4,5,0,1,2,6][i];
      const x=b+[128,211,333,425,552,607,652][i],y=[927,754,984,791,968,754,982][i];
      const step=run(f,i+1),trip=v===5?arc(part(tail,.36,.59)):0;
      const pose:Pose=v===3||v===1?{...step.pose,leftArm:poses.handsUp.leftArm,rightArm:poses.handsUp.rightArm}:
        blendPose(step.pose,{...step.pose,lean:49,rightArm:[[35,-208],[118,-170],[189,-119]]},trip);
      const props:ActorProps={x,y,frame:f,scale:.71,...step,pose,tilt:v===0?-26:0,face:'scared',gaze:[v===0?-1:1,0]};
      return <React.Fragment key={v}>{y>900&&<Dust x={x} y={y} f={f} s={.65}/>}
        {v===6?<Kid {...props} rightHand={<Hold item="bread"/>}/>:<Pirate {...props} variant={v}/>}
      </React.Fragment>;
    })}
    <Dust x={b} y={1020} f={f}/><Carry x={b} y={1020} f={f} s={.96}/>
  </g>;
};

const boat=(x:number,y:number,s:number)=><g transform={`translate(${x} ${y}) scale(${s})`}>
  <path {...edge} d="M373-67Q411 36 350 61" fill="none" stroke={ink.tentShade} strokeWidth={3}/>
  <RowBoat x={323} y={76} scale={.48}/>
</g>;
const Shore=({f}:{f:number})=><>
  <Sea time="night" frame={f}/>
  <path fill={ink.blueGrey} d="M0 743L521 719Q662 765 752 1080H0Z"/>
  <path fill={ink.silverShade} d="M0 761L509 739Q643 780 730 1080H0Z"/>
  <Post x={331} y={682}/>
</>;
const stern=<Ship x={3240} y={1050} scale={5.3} kind="pirate" facing={1} sail={1} time="night" lit/>;
const ladder=(x:number,y:number,s:number)=><g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={ink.tentShade} strokeWidth="7">
  <path d="M0 0L-20 242M55 0L35 242"/>
  {[0,1,2,3,4,5].map(i=><path key={i} d={`M${-4*i} ${20+i*40}h55`}/>)}
</g>;
const Boarding:Shot=c=>{
  const {frame:f}=c;
  const {word,tail,stop}=beat(c,'m03');
  const look=act(part(f,word('You',1),word('back',1)));
  if(f<word('back',1)){
    const step=run(f);
    return <>
      <BeachClose time="night" frame={f}/><Tracks f={f}/>
      <Kid x={842+look*120} y={1440} scale={4.85} frame={f} {...step}
        pose={{...step.pose,rightArm:[[35,-208],[78,-140],[122,-166+12*Math.sin(f*.6)]]}}
        tilt={-14-32*look} gaze={[1-2*look,-.1]} face={look>.32?'shock':'scared'}
        mouth={look>.32?'wide':'round'} rightHand={<Hold item="bread"/>}/>
    </>;
  }
  if(tail<.12){
    const t=part(f,word('back',1),stop+(c.end-stop)*.12);
    return <>
      <BeachClose time="night" frame={f}/>
      {[0,1,2,3,4,5,6,7,8].map(i=>{
        const near=i>=5;
        const s=(near?2.56:1.88)+.52*t;
        return <Marine key={i} variant={i%4} x={near?245+(i-5)*475:165+397*i} y={(near?1385:812)+t*149}
          scale={s} frame={f} {...run(f,i)} lean={0} tilt={Math.sin(f*.61+i)*5} face="cold" gaze={[0,0]}/>;
      })}
    </>;
  }
  if(tail<.4){
    const t=part(tail,.12,.4);
    const climb=part(t,.52,1);
    const kid=<Kid x={574+106*t} y={943-360*t-93*arc(t)} scale={.83} frame={f}
      pose={{...run(f).pose,leftArm:poses.handsUp.leftArm}} rightHand={<Hold item="bread"/>} face="scared" gaze={[-1,0]} hideShadow/>;
    return <>
      <Sea time="night" frame={f}/>
      <path fill={ink.silverShade} d="M0 746L540 715Q600 742 640 1080H0Z"/><Post x={240} y={667}/>
      {[3,4].map((v,i)=><Pirate key={v} variant={v} x={1580+i*112} y={646} frame={f} scale={.62} hideShadow face="scared" gaze={[-1,0]} tilt={6*Math.sin(t*6+i)}/>)}
      {t>.78&&kid}
      <Ship x={1200} y={758} scale={1.6} kind="pirate" facing={1} time="night" lit sail={1}/>
      {boat(1200,758,1.6)}{ladder(554,563,1.62)}
      {t<=.78&&kid}
      {[0,2,5,1].map((v,i)=>{
        const up=v===1?climb:0;
        return <Pirate key={v} variant={v} frame={f} scale={.64}
          x={[227,349,209,468][i]+41*t+67*up} y={[805,802,966,991][i]-306*up}
          face="scared" gaze={[1,-.5]} hideShadow={up>0}
          pose={{...run(f,i).pose,rightArm:[[35,-208],[84,-224],[135,-228-73*up]]}}/>;
      })}
      <Carry x={320+70*t} y={1043} s={.77} f={f}/>
      {[0,1].map(i=>{
        const x=20+61*i+64*t,y=823+199*i;
        return <React.Fragment key={i}><Dust x={x} y={y} f={f}/><Marine variant={i} x={x} y={y} frame={f} scale={.68} {...run(f)} face="cold" gaze={[1,0]}/></React.Fragment>;
      })}
    </>;
  }
  const t=part(tail,.4,1), toss=part(t,.09,.41),away=part(t,.42,.71),haul=part(t,.67,1);
  const bx=523+614*haul,by=1007-359*haul-142*arc(haul);
  const px=1445+907*away;
  const cx=bx*(1-toss)+px*toss+130,cy=by*(1-toss)+623*toss-157-395*arc(toss)+34*arc(part(t,0,.13));
  const helper=1081+363*haul+922*(1-act(part(t,.39,.57)));
  const hx=(helper+bx)/2,hy=(by+633)/2-218-115*arc(haul);
  const boss=<Boss x={bx} y={by} scale={1.33} frame={f} face="scared" gaze={[1,-.5]} hideShadow={haul>0}
    pose={t<.14?holdPose({...poses.idle,lean:9},(cx-bx)/1.33,(cy-by)/1.33,-90):
      blendPose(poses.handsUp,{...poses.handsUp,rightArm:[[35,-208],[99,-253],reachTo([35,-208],[(hx-bx)/1.33-16,(hy-by)/1.33])],leftLeg:run(f).pose.leftLeg},act(part(t,.45,.65)))}/>;
  const chair=<Chair x={0} y={0} a={-90}/>;
  const fish=<g transform={`translate(${cx} ${cy}) scale(1.33)`}>{chair}</g>;
  return <>
    <Shore f={f}/>
    {t>.36&&fish}
    <Pirate x={px} y={623} variant={1} frame={f} scale={1.33} face="scared" gaze={[-1,0]} hideShadow
      pose={t<.37?poses.handsUp:holdPose(away?run(f).pose:poses.idle,(cx-px)/1.33,(cy-623)/1.33,-90,1)}/>
    {t>.39&&<Pirate x={helper} y={633} variant={0} frame={f} scale={1.37} face="scared" gaze={[-1,.5]} hideShadow
      pose={blendPose(run(f).pose,{...poses.idle,leftArm:[[-35,-208],[-91,-152],reachTo([-35,-208],[(hx-helper)/1.37,(hy-633)/1.37])]},act(part(t,.53,.65)))}/>}
    {haul>.59&&boss}
    {stern}{ladder(1022,558,2.23)}
    {t<=.36&&fish}
    {haul<=.59&&boss}
    <Reach x={-384+796*part(t,.3,1)} y={1040} s={1.36} f={f}/>
  </>;
};

const Escape:Shot=c=>{
  const {frame:f,start}=c;
  const {word,tail,mouth}=beat(c,'m04');
  if(tail<.4){
    const snap=part(tail,.3,.4),cut=word('cut');
    const saw=f<cut?0:Math.sin((f-cut)*.91);
    const point=act(part(f,start,word('rope')+4));
    const d=tail>=.3?1.29:1;
    // The forearm and knife share a stroke axis through the cut at (874,586).
    const stroke=16*saw-42*snap;
    const cutter=<Pirate x={1180} y={666} scale={1.49} frame={f} variant={2} face="scared" gaze={[-1,1]} hideShadow
      pose={{...poses.idle,lean:-22,leftArm:[[-35,-208],[-120,-207],[-166-.79*stroke,-171+.615*stroke]],leftArmInFront:true}}
      leftHand={<g><Hold item="knife"/><ellipse cx={3} rx={11} ry={10} fill={ink.outline}/></g>}/>;
    return <g transform={pivot(1490,330,d)}>
      <Shore f={f}/>
      {cutter}
      <Boss x={1630} y={686} scale={1.67} frame={f} face="scared" mouth={mouth} facing={-1} gaze={[1,1]} hideShadow
        pose={{...poses.idle,lean:13*point,rightArm:[[35,-208],[91,-164],[66+133*point,-170+6*point]],pointRightHand:true}}/>
      {stern}
      <g {...edge} fill="none" stroke={ink.tentShade} strokeWidth="12">
        <path d={`M331 682Q590 ${636+146*snap} ${874-340*snap} ${586+213*snap}`}/>
        <path d={`M1026 559Q951 ${572-152*snap} ${874+202*snap} ${586-184*snap}`}/>
      </g>
      <clipPath id="sawArm"><path d="M1082 348L1093 408L952 588L920 690H754V431Z"/></clipPath>
      <g clipPath="url(#sawArm)">{cutter}</g>
      <Reach x={49+534*part(tail,0,.3)} y={1077} s={1.24} f={f}/>
    </g>;
  }
  const t=part(tail,.4,1),x=1400+1060*t*t,y=510+5*Math.sin(f/29+x/530);
  return <g transform={pivot(1387,613,1.6)}>
    <Beach time="night" frame={f} tents/>
    {[-345,-269,262,325].map((offset,i)=><Pirate key={i} variant={i} x={x+offset*.7} y={y-46} scale={i<2?.35:.26}
      frame={f} hideShadow face="scared" mouth="wide" gaze={[-1,0]} tilt={5*Math.sin(f*.4+i)}/>)}
    <Ship x={x} y={510} frame={f} scale={.7} kind="pirate" time="night" lit facing={1} sail={1}/>
    {boat(x,y,.7)}
    {[5,4,3,2,1,0].map(i=>{
      const u=part(t,0,.24+i*.032),sx=1060-100*i-411*(1-u),sy=628+25*i;
      return <React.Fragment key={i}>
        {u<1&&<Dust x={sx} y={sy} f={f} s={.6}/>}
        <Marine variant={i%4} frame={f} x={sx} y={sy} scale={.68} face="cold" gaze={[1,-.15]}
          pose={u<1?run(f,i).pose:i===0?blendPose(poses.idle,poses.armsCrossed,act(part(t,.45,.75))):poses.idle}/>
      </React.Fragment>;
    })}
  </g>;
};

const pivot=(x:number,y:number,s:number)=>`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`;
const cloth=<g {...edge} transform="translate(1072 848)">
  <ellipse cx="244" cy="-3" rx="262" ry="21" fill={ink.blueGrey} stroke="none"/>
  {[0,1,2,3].map(i=><g key={i} transform={`translate(${i*11} ${-i*40})`}>
    <path fill={ink.tentShade} d="M0-6Q-22-44 28-52L207-46Q310-65 431-51Q490-48 461-1Q322 10 202-3Q83 11 0-6Z"/>
    <path fill={ink.silverShade} stroke="none" d="M4-18Q109-6 209-24Q361-8 465-29L458-4Q322 7 202-6Q83 6 4-8Z"/>
    <path fill="none" stroke={ink.blueGreyShade} strokeWidth="3" d="M30-14Q4-33 52-34L151-28M443-13Q466-38 392-31"/>
  </g>)}
</g>;
const throne=(x:number,y:number,s:number,p:Omit<ActorProps,'x'|'y'>)=><>
  <BossChair x={x} y={y} scale={s} part="back"/>
  <Caesar x={x} y={y} scale={s} hideShadow pose="sitBack" {...p}/>
  <BossChair x={x} y={y} scale={s} part="front"/>
</>;

const crew=(f:number,t:number,shrink:number,mouth:ActorProps['mouth'],ambush=false,solo=false)=>
  (ambush?[3,0,2,1,4,7,5,6]:[3,2,1,5,0,7,4,6]).map((v,i)=>{
    const boss=v===7,kid=v===6;
    if(solo&&!kid)return null;
    const delay=boss?.565:kid?.055:.351+(5-v)*.03;
    const turn=part(t,delay,delay+(kid?.22:.082));
    const recoil=shrink*(.77+i*.032);
    const s=ambush?(boss?1.13:kid?.86:.69)-recoil*.056:boss?1.09:kid?1.03:.78;
    const raised:Pose={...poses.handsUp,leftArm:[[-35,-208],[-74,-241],[-86,-315]],
      rightArm:[[35,-208],[74,-241],[86,-315]]};
    const props:ActorProps={
      x:ambush?570+[0,133,274,412,13,170,325,447][i]*(1-.075*shrink):[88,335,653,898,209,495,775,1034][i],
      y:ambush?(i<4?724:1018):[833,833,833,833,970,1000,970,970][i]-Math.abs(Math.sin(f*.23+i))*31*(1-turn),
      frame:f,scale:s,tilt:turn*9-13*recoil,lean:-6*recoil,
      pose:blendPose(raised,poses.idle,act(turn)),
      face:recoil?'scared':turn>.4?(boss?'smug':'shock'):'joy',
      mouth:boss?mouth:turn>.4?'closed':'wide',gaze:[part(turn,0,.36),0],
    };
    if(boss)return <Boss key={v} {...props}/>;
    if(kid)return <Kid key={v} {...props}/>;
    return <Pirate key={v} variant={v} {...props}/>;
  });

const Victory:Shot=c=>{
  const {frame:f}=c;
  const {tail,mouth}=beat(c,'m05');
  const solo=tail>=0&&tail<.35;
  if(tail<.65)return <g transform={solo?`translate(960 476) scale(5.5) translate(-1034 -720)`:pivot(0,1060,1.61)}>
    <Deck time="night" ship="pirate" frame={f}/>{cloth}
    {crew(f,tail,0,mouth,false,solo)}
  </g>;
  return <>
    <g transform={pivot(1920,866,2.5)}>
      <Deck time="night" ship="pirate" frame={0}/>{cloth}
    </g>
    <rect width={1920} height={1080} fill={ink.nightShade} opacity={.25}/>
    {throne(1420,953,1.52,{frame:0,silhouette:ink.nightShade})}
    <Pirate variant={0} x={122} y={1220} scale={1.94} frame={0} fromBehind hideShadow/>
    <Boss x={482} y={1234} scale={2.23} frame={0} fromBehind hideShadow/>
    <Kid x={841} y={1180} scale={2.26} frame={0} fromBehind hideShadow/>
  </>;
};
const Host:Shot=c=>{
  const {frame:f}=c;
  const {word,stop,tail,mouth}=beat(c,'m06');
  if(tail<0){
    const wave=act(part(f,word('everybody'),stop));
    return <>
      <Deck time="night" ship="pirate" frame={f}/>
      {throne(960,1228,2.79,{frame:f,face:'smug',mouth:mouth==='closed'?mouth:'small',tilt:-4,gaze:[0,0],
        pose:{...poses.sitBack,rightArm:[[35,-208],[91,-157],[85+48*wave,-122-104*wave]],openRightHand:true}})}
    </>;
  }
  const t=part(tail,0,2/3),still=Math.min(f,Math.floor(stop+(c.end-stop)*2/3));
  return <g transform={pivot(1920,1080,1.35)}>
    <Deck time="night" ship="pirate" frame={still}/>
    <clipPath id="underCanvas"><rect x={1073} width={465} height={758}/></clipPath>
    <g clipPath="url(#underCanvas)">
      {[0,1,2].map(i=>{
        const u=act(part(t,i*.28,.42+i*.28));
        return <Marine key={i} variant={i} x={1163+i*146} y={1130-323*u} scale={.93} frame={still} hideShadow face="cold" gaze={[-1,0]} pose="armsCrossed"/>;
      })}
    </g>
    {cloth}{crew(still,1,act(part(t,.12,1)),'closed',true)}
    {throne(1720,901,1.22,{frame:still,face:'smug',gaze:[-1,0],tilt:-3*t})}
  </g>;
};

const Plea:Shot=c=>{
  const {frame:f,start}=c;
  const {word,tail,mouth}=beat(c,'m07');
  const laugh=part(f,word('joking'),word('you',1));
  const beg=act(part(f,word('always'),word('joking',1)+4));
  const gulp=arc(part(tail,.12,.72));
  const plead:Pose={...poses.idle,leftArmInFront:true,leftArm:[[-35,-208],[-46,-149],[-16,-192]],
    rightArm:[[35,-208],[46,-149],[16,-192]],openLeftHand:true,openRightHand:true};
  return <g transform={pivot(907,560,1+.04*part(f,start,c.end))}>
    <Deck time="night" ship="pirate" frame={f}/>
    {[353,1578].map((x,i)=><Marine key={x} x={x} y={843} scale={1.98} frame={f} variant={i} gaze={[i?-1:1,.4]} pose="armsCrossed" face="cold"/>)}
    {[2,0,4].map((v,i)=><Pirate key={v} x={[185,1412,1740][i]} y={1028} scale={1.63} frame={f} variant={v} face="scared" gaze={[.9,-.1]} tilt={5*Math.sin(i+f/17)}/>)}
    <Boss x={846} y={1534} scale={3.94} frame={f} face={laugh>0&&laugh<.58?'laugh':'scared'}
      tilt={-6*arc(laugh)+6*beg-6*gulp} bodyOffset={[0,-10*arc(laugh)+7*gulp]}
      mouth={mouth} gaze={[.8,-.15]} pose={blendPose(poses.idle,plead,beg)}/>
  </g>;
};
const Answer:Shot=c=>{
  const {frame:f,start}=c;
  const {tail,word,stop,mouth}=beat(c,'m08');
  if(tail>=.5)return <rect width={1920} height={1080} fill={ink.nightShade}/>;
  return <g transform={pivot(960,510,1+.09*part(f,start,stop))}>
    <Deck time="night" ship="pirate" frame={0}/>
    <rect width={1920} height={1080} fill={ink.nightShade} opacity={.43}/>
    <Caesar x={960} y={1792} scale={4.58} frame={0} detail="bust" face="sad" gaze={[0,0]}
      closedEye={part(f,word('so'),word('many'))>.08&&part(f,word('so'),word('many'))<.51?'both':undefined} mouth={mouth}/>
  </g>;
};
export const shots:Shots={m01:Fleet,m02:Race,m03:Boarding,m04:Escape,m05:Victory,m06:Host,m07:Plea,m08:Answer};
