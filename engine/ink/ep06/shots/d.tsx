import React from 'react';
import {blendPose, edge, ink, poses, Shadow, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Pirate} from '../cast';
import {Beach, BeachClose, BossChair, Hold, RowBoat, Seat} from '../island';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const wave = Math.sin;
const crew = [Pirate,Pirate,Kid,Boss,Pirate,Pirate,Pirate,Pirate];
const drill = (run:boolean):Shot => ({frame:f,start,timing:t,end}) => {
  const id=run?'d02':'d01';
  const stop=cue(t,id,run?'statues':'training');
  const watch=cue(t,id,run?'seen':'bored');
  const go=cue(t,id,run?'run':'joins');
  const freeze=run?snap(f,stop-3,9)*(1-ease(f,go,go+7)):0;
  const lead=run?1:ease(f,go-5,stop);
  const travel=run?ease(f,start,stop):ease(f,start,watch);
  const step=walkPose(run?travel*.5:travel*1.5+lead,80);
  const clap=wave((f-start)*.57);
  const arms:Pose={...step.pose,leftArmInFront:true,
    leftArm:[[-35,-208],[-62,-157],[-19+18*clap,-175]],
    rightArm:[[35,-208],[62,-157],[19-18*clap,-175]]};
  const statue:Pose={...poses.proud,rightArm:[[35,-208],[93,-246],[106,-325]],pointRightHand:true};
  const pose=run?blendPose(arms,statue,freeze):blendPose(blendPose(step.pose,poses.folded,
    ease(f,watch-6,watch)*(1-lead)),poses.ready,snap(f,stop-8,12));
  return <>
    <Beach frame={f} tents/>
    {crew.map((Person,i)=>{
      const beat=wave((f-start)*.44);
      const lift=Math.max(0,beat), other=Math.max(0,-beat);
      const stretch=(1+wave((f-start)*.12-i*.34))*(i===3?.48:.23);
      const jog:Pose={...poses.ready,
        leftLeg:[[-20,-91],[-34-42*lift,-44-66*lift],[-37,-75*lift]],
        rightLeg:[[22,-91],[34+42*other,-46-66*other],[42,-75*other]],
        leftArm:[[-35,-208],[-65,-152],[-79,-165-45*other]],
        rightArm:[[35,-208],[65,-152],[79,-165-45*lift]]};
      return <Person key={i} variant={i<2?i:i-2} x={135+i*191+(i>=4?312:0)}
        y={run?825:755+(i===3?115:0)} scale={run?1.23:1.12} frame={f}
        pose={run?jog:blendPose(poses.idle,poses.handsUp,stretch)}
        bodyOffset={[0,run?-10*Math.abs(beat):5*stretch]} tilt={run?beat*4:10*stretch}
        gaze={[i<4?1:-1,0]} face={run?(freeze>.4?'question':'scared'):(i===3?'proud':'tired')}/>;
    })}
    <Caesar x={run?890+93*travel:932+118*travel-96*lead} y={run?1010:750+253*lead}
      scale={run?1.75:1.1+.62*lead} frame={f} pose={pose}
      bodyOffset={[0,step.bodyOffset[1]*(1-freeze)]}
      tilt={run?-10*freeze:12*wave((f-watch)*.55)*travel*(1-lead)}
      gaze={[run?1-2*travel:-1,0]} face={freeze>.5?'cold':'angry'}
      mouth={speechMouth(lineById(t,id),f,end)}
      overlay={!run&&lead>.7?<g {...edge} fill={ink.whiteShade}>
        <path d="M-67-186l23 13-6 10-23-13Z M46-192l22-12 7 11-22 12Z"/>
      </g>:undefined}/>
  </>;
};

const portrait = (hurt:boolean):Shot => ({frame:f,timing:t,end})=>{
  const id=hurt?'d06':'d03';
  const hit=cue(t,id,hurt?'chair':'boss');
  const recoil=snap(f,hit,12);
  const tilt=(hurt?-13:9)*recoil+2*wave(f/5);
  const y=1570+40*recoil+10*wave(f/3);
  return <>
    <BeachClose frame={f}/>
    <g className="winded">
      {!hurt&&<style>{`.winded [data-part="head"] path[fill="${ink.red}"],.winded [data-part="head"] path[fill="${ink.redShade}"] {transform:rotate(-13deg)}`}</style>}
      <Boss frame={f} x={960} y={y} detail="bust" scale={4.15} face={hurt?'sad':'angry'}
        pose="idle" tilt={tilt} gaze={[1,hurt?.5:-.4]} mouth={speechMouth(lineById(t,id),f,end)}/>
      {!hurt&&<g transform={`translate(972 ${y-1187}) scale(4.15) rotate(${tilt})`}>
        {[-44,38,51].map((x,i)=><path key={x} {...edge} fill={ink.skyShade}
          transform={`translate(${x} ${-12+i*6+11*wave(f/7+i)})`} d="M0 0Q-11 18 0 18Q11 18 0 0Z"/>)}
      </g>}
    </g>
  </>;
};

const ten:Shot=({frame:f,timing:t,end,start})=>{
  const order=cue(t,'d04','ten'), pat=cue(t,'d04','you');
  const down=ease(f,order-2,order+7);
  const press=wave((f-order)*.43);
  const tap=snap(f,pat-4,9)*(1-ease(f,pat+4,pat+10));
  const move=ease(f,start,order);
  const x=692+130*move;
  const step=walkPose(move*.5,70);
  const reach:Pose={...step.pose,leftArm:[[-35,-208],[-109,-234],[(472-x)/1.96,-287+29*tap]]};
  return <>
    <Beach frame={f}/>
    {[Pirate,Pirate,Pirate,Pirate,Boss,Kid,Pirate,Pirate].map((Person,index)=>{
      const rear=index<4, i=index%4;
      const variant=rear ? i+2 : i-2;
      const cx=rear ? [150,1025,1335,1645][i] : [472,1010,1350,1635][i];
      const s=rear ? .76 : i===0?1.52:i===1?.91:1.08;
      const flat=rear && i===2;
      const h=flat ? 65 : 91+10*(rear ? wave((f-order)*.43+i) : press);
      const extra=35*([.45,-.08,0,.34][i]); const push:Pose={...poses.idle,tilt:flat?-12:-55,leftArm:[[-35,-208],[2,-234],[h+extra,-223]],
        rightArm:[[35,-208],[61,-171],[h-extra,-175]],
        leftLeg:[[-20,-91],[22,-45],[h,0]],rightLeg:[[22,-91],[49,-48],[h,0]]};
      return <g key={index} transform={`translate(${cx-140*down*s} ${rear?682:940}) scale(${s})`}>
        <Shadow x={145*down} rx={70+100*down} ry={11}/>
        <g transform={`translate(0 ${-down*h}) rotate(${90*down})`}>
          <Person variant={Person===Pirate ? variant : undefined} x={0} y={0} frame={f} hideShadow scale={Person===Kid?1/.78:1} closedEye={flat && down ? "both":undefined}
            pose={blendPose(poses.ready,push,down)} face={down?'tired':'shock'} tilt={tap*10}
            bodyOffset={[0,9*tap]}/>
        </g>
      </g>;
    })}
    <Caesar frame={f} x={x} y={927} scale={1.96} pose={blendPose(reach,poses.proud,ease(f,pat+10,order))}
      gaze={[-1,down]} face="smug" mouth={speechMouth(lineById(t,'d04'),f,end)}/>
  </>;
};


const Goat=({f}:{f:number})=><g transform="translate(1360 930) scale(2.1)">
  <Shadow rx={108} ry={10}/>
  <g {...edge} fill={ink.tent}>
    <path d="M-64-85L-59 0M-35-76L-29 0M41-78L36 0M66-70L73 0M70-96l37-27-9 33Z"/>
    <path d="M-86-149L-44-113Q97-138 86-78Q84-25-69-57L-103-137Z"/>
    <path fill={ink.tentShade} stroke="none" d="M-74-80Q58-47 85-91Q91-29-67-59Z"/>
    <path fill={ink.bronze} d="M-99-167Q-107-201-80-221L-82-167M-65-165Q-49-208-26-207L-49-158"/>
    <path d="M-110-151Q-101-197-51-169L-19-165Q-23-142-52-149L-62-109-89-80-95-106-129-117Z"/>
    <circle cx="-88" cy="-147" r="5" fill={ink.outline}/>
    <g transform={`rotate(${8*wave(f*.65)} -99 -113)`}>
      <path fill={ink.green} d="M-105-110Q-143-88-166-107L-111-117Z"/>
      <ellipse cx="-112" cy="-116" rx="21" ry="12" fill={ink.tentShade}/>
    </g>
  </g>
</g>;

const games:Shot=({timing:t,frame:f,start})=>{
  const word=(w:string,i=0)=>cue(t,'d05',w,i);
  const catchAt=word('games'), shout=word('shouts'), ref=word('referee'), goat=word('referee',1);
  const morning=word('morning'), land=word('you',1), halt=word('fishing');
  if(f<shout){
    const flight=ease(f,start,catchAt);
    const jump=wave(Math.PI*ease(f,catchAt-12,catchAt+12));
    const pull=snap(f,catchAt,14);
    const wrist= -291+100*pull;
    return <>
      <Beach frame={f} tents/>
      <Kid x={330} y={943} scale={2.1} frame={f} pose="handsUp" face="joy" gaze={[1,-1]}/>
      <Shadow x={1340} y={958} rx={150-40*jump} ry={20}/>
      <Caesar x={1340} y={958-130*jump} scale={2} facing={-1} frame={f} hideShadow face="eager"
        gaze={[1,-.4]} pose={{...poses.ready,rightArm:[[35,-208],[95,-222+61*pull],[134,wrist]]}}
        rightHand={f>=catchAt?<Ball/>:undefined}/>
      {f<catchAt&&<g transform={`translate(${490+590*flight} ${489-243*flight-181*wave(Math.PI*flight)}) scale(2) rotate(${flight*315})`}><Ball/></g>}
    </>;
  }
  if(f<morning){
    const flare=snap(f,ref-5,12);
    const disbelief=snap(f,word('even'),12);
    return <>
      <Beach frame={f}/>
      <Caesar x={566} y={975} scale={2.46} frame={f} gaze={[1,f>=goat?.85:.36]}
        face={f>=goat?'question':'angry'} tilt={10*flare-15*disbelief+3*wave(f/4)}
        mouth={f<word('you')?(wave(f)>.1?'wide':'round'):'closed'}
        pose={blendPose(poses.ready,poses.spread,flare-.2*disbelief)}/>
      {f>=goat&&<Goat f={f}/>}
    </>;
  }
  const ashore=f>=land;
  const advance=ease(f,morning,land);
  const walk=ease(f,land,halt);
  const shock=snap(f,halt-2,10);
  const drop=ease(f,halt,halt+10);
  return <>
    <Beach frame={f}/>
    <circle cx="1315" cy={285-38*advance} r="97" fill={ink.yellow}/>
    <RowBoat x={660+80*advance} y={519+15*advance} scale={2.04} frame={f}>
      {!ashore&&[Boss,Kid].map((Person,i)=><Person key={i} x={-55+i*112} y={-10}
        frame={f} scale={.6} pose="sit" hideShadow face="joy" gaze={[1,0]}/>)}
    </RowBoat>
    {ashore&&[Boss,Kid].map((Person,i)=>{
      const s=i?1.57:1.95;
      const step=walkPose(walk,82);
      const pose=blendPose(step.pose,poses.idle,ease(f,halt-5,halt));
      const wrist=i?107.2:125.75;
      return <g key={i} transform={`translate(${495+i*641+164*s*walk} 946) scale(${s})`}>
        <Person x={0} y={0} scale={i?1/.78:1} frame={f} gaze={[1,-.25]}
          face={f>=halt?'shock':'joy'} tilt={-13*shock}
          pose={{...pose,rightArm:[[35,-208],[58,-156],[110,-156]],openRightHand:f>=halt}}/>
        <g transform={`translate(${wrist} ${-156+137*drop}) rotate(${18*wave(drop*Math.PI)})`}><Hold item="fish"/></g>
      </g>;
    })}
  </>;
};

const Ball=()=> <g {...edge}>
  <circle r="31" fill={ink.tent}/>
  <path d="M-26 16Q0-14 26-16Q42 4 21 23Q-6 42-26 16Z" fill={ink.tentShade}/>
  <path d="M-16-26Q13-15 14 27" fill="none"/>
</g>;

const throne=(id:'d06'|'d07'|'d08'):Shot=>props=>{
  const {frame:f,start,end,timing:t}=props;
  if(id==='d06'&&f>=cue(t,id,'chair'))return React.createElement(Hurt,props);
  const service=id==='d08';
  const stroke=id==='d07'?ease(f,start,cue(t,id,'lovely')+6):0;
  const sign=service?cue(t,id,'prisoner'):end+50;
  const slide=ease(f,sign-3,sign+6);
  const fix=snap(f,sign+10,10), release=ease(f,sign+16,sign+25);
  const rest=poses.sitBack;
  const rub:Pose={...rest,rightArm:[rest.rightArm[0],rest.rightArm[1],
    [rest.rightArm[2][0]+20*wave(stroke*2*Math.PI),rest.rightArm[2][1]]]};
  const adjust:Pose={...rest,rightArm:[[35,-208],[87,-153],[68,-144]]};
  const scale=service?1.84-.29*ease(f,start,end):2.32;
  const fan=wave(f*.21);
  const fold=service?snap(f,cue(t,id,'detail'),17):0;
  const step=walkPose((f-start)/38,14);
  return <>
    <Beach frame={f}/>
    <g transform={`translate(965 954) scale(${scale})`}>
      <BossChair x={0} y={0} part="back"/>
      <Pirate variant={2} x={-273} y={-23} frame={f} gaze={[1,0]} tilt={fan*6}
        pose={{...poses.idle,rightArm:[[35,-208],[70,-169],[118,-169]]}}
        rightHand={<g {...edge} transform={`rotate(${2+fan*10})`}>
          <path d="M0 9V-74" stroke={ink.wood}/>
          <path fill={ink.bank} d="M0-23Q-83-92 0-155Q81-82 0-23Z"/>
          <path fill={ink.bankShade} stroke="none" d="M0-27V-151Q75-87 0-27Z"/>
        </g>}/>
      {service&&<>
        <Pirate variant={1} frame={f} x={-418+step.groundSpeed*(f-start)/38*.54} y={-105} scale={.54}
          pose={{...step.pose,leftArm:[[-35,-208],[-68,-147],[-97,-147]]}} bodyOffset={step.bodyOffset}
          leftHand={<g {...edge}><path fill="none" d="M-33-32Q0 32 33-32"/>
            <path fill={ink.wood} d="M-49-35H49L37-105H-37Z"/><ellipse cy="-35" rx="49" ry="10" fill={ink.sea}/></g>}/>
        <Pirate variant={3} frame={f} x={212} y={-10} gaze={[-1,0]} motion={1}
          pose={{...poses.idle,leftArm:[[-35,-208],[-67,-152],[-85,-152]]}}
          leftHand={<g transform="rotate(180)" {...edge}>
            <path d="M0 15V-369" fill="none"/>
            <path fill={ink.red} d="M-320-292Q-4-454 181-292Z"/>
            <path fill={ink.tent} d="M-191-292Q-40-454 80-292Z"/>
          </g>}/>
        <Pirate variant={4} frame={f} x={439} y={-24} scale={.95} gaze={[0,1]} tilt={10*fold}
          pose={{...poses.idle,leftArmInFront:true,leftArm:[[-35,-208],[-91,-158],[-66+24*fold,-151]],
            rightArm:[[35,-208],[91,-158],[66-24*fold,-151]]}}
          overlay={<g {...edge} transform={`translate(0 -151) scale(${1-.34*fold} ${1-.48*fold})`}>
            <path fill={ink.white} d="M-73 0Q0 14 73 0V115L-72 107Z"/>
            <path fill={ink.purple} d="M-72 73L72 82V99L-72 90Z"/>
          </g>}/>
      </>}

      <Caesar x={0} y={0} frame={f} hideShadow face={slide&&!release?'question':'smug'}
        mouth={id==='d07'?speechMouth(lineById(t,id),f,end):'closed'}
        gaze={[.6*stroke,slide-release]} tilt={10*(slide-release)}
        pose={blendPose(rub,adjust,fix*(1-release))}
        overlay={slide>0?<g transform={`translate(0 ${-222+64*slide}) rotate(${-12+24*fix}) scale(1.12 1)`}>
          <path {...edge} fill="none" d="M-37-12L-19-67M37-12L19-67"/>
          <rect {...edge} x="-64" y="-21" width="128" height="42" fill={ink.tent}/>
          <text y="7" textAnchor="middle" fontFamily="Ink Free, Segoe Print, Comic Sans MS, cursive"
            fontSize="21" fontWeight="900" fill={ink.outline}>PRISONER</text>
        </g>:undefined}/>
      <BossChair x={0} y={0} part="front"/>
    </g>
  </>;
};
const Hurt=portrait(true);


const Eggs=()=> <g {...edge}>
  {[-15,15].map(x=><g key={x} transform={`translate(${x} 0)`}>
    <path fill={ink.white} d="M-14-12C-14-39 13-47 14-12C14 5-14 5-14-12Z"/>
    <path stroke="none" fill={ink.whiteShade} d="M-11-9Q4-3 7-29Q20 4-6-3Z"/>
  </g>)}
</g>;

const breakfast=(serve:boolean):Shot=>({timing:t,frame:f,end,start})=>{
  const id=serve?'d10':'d09';
  const mouth=speechMouth(lineById(t,id),f,end);
  const soft=serve?cue(t,id,'soft'):end+50;
  const ask=serve?1:snap(f,cue(t,id,'bring'),13);
  const sink=serve?snap(f,cue(t,id,'likes')-5,17):0;
  const sigh=serve?wave(Math.PI*ease(f,start,soft)):0;
  const likes=serve?cue(t,id,'likes'):end+50;
  const eggs=serve?cue(t,id,'eggs'):end+60;
  const reveal=ease(f,likes,eggs-5);
  const place=ease(f,eggs-5,eggs);
  const withdraw=ease(f,eggs,soft+3);
  const look=snap(f,soft,11);
  const bossX=1030, floor=953, size=2.12;
  const childX=1520, childSize=1.68;
  // Mirror the tray centre along with Kid, including Puppet's shoulder adjustment.
  const hand=109, height=-135-25*ask;
  const trayX=childX-childSize*(hand+35*(.92-1)+17);
  const trayY=floor+childSize*(height-23-5);
  const target=(trayX-bossX)/size;
  const level=(trayY-floor)/size;
  const reach=(target-26)*reveal+4*place-65*withdraw;
  const shift=serve?-32*(1-sink)-5*sigh:0;
  const lift=-143-36*reveal+(level+179-shift)*place+34*withdraw;
  // Invert Boss's width adjustment. His far arm starts behind the shirt.
  const wrist=reach<35*1.45?reach/1.45:reach-35*.45;
  const pose:Pose={...blendPose(poses.idle,poses.sit,sink),leftArmInFront:reach>65,
    leftArm:[[-35,-208],[-48-.22*wrist,lift],[-wrist,lift]]};
  return <g transform={serve?'':'translate(-1030 -242) scale(1.54)'}>
    <Beach frame={f}/>
    {serve&&<>
      <BossChair x={447} y={floor} scale={size} part="back"/>
      <Caesar x={447} y={floor} frame={f} pose="sitBack" face="smug" scale={size}
        gaze={[1,.4]} tilt={3*wave(f/9)} hideShadow/>
      <BossChair x={447} y={floor} scale={size} part="front"/>
    </>}
    <Seat kind="crate" x={bossX} y={floor} scale={size}/>
    <Kid x={childX} y={floor} scale={childSize/.78} facing={-1} frame={f}
      pose={{...poses.ready,rightArm:[[35,-208],[58,height],[hand,height]]}}
      rightHand={<g transform="translate(0 -23)"><Hold item="tray"/></g>} face="eager"
      gaze={[1,1.45*look-.55]} tilt={-9*ask+4*wave(f/6)+17*look}
      mouth={serve?'closed':mouth}/>
    <Boss x={bossX} y={floor} scale={size} facing={-1} frame={f}
      pose={pose} face={serve?'tired':'sad'} mouth={serve?mouth:'closed'}
      gaze={[-1+1.5*sigh,.5+look*.45]} tilt={-13*sigh+6*wave(f/10)-13*look}
      bodyOffset={[0,shift]}
      leftHand={serve&&place<1?<g transform={`rotate(${wrist>48+.22*wrist?180:0}) translate(${-22*reveal} 0)`}><Eggs/></g>:undefined}/>
    {place===1&&<g transform={`translate(${trayX} ${trayY}) scale(${size})`}><Eggs/></g>}
  </g>;
};

export const shots:Shots={
  d01:drill(false),d02:drill(true),d03:portrait(false),d04:ten,d05:games,
  d06:throne('d06'),d07:throne('d07'),d08:throne('d08'),
  d09:breakfast(false),d10:breakfast(true),
};
