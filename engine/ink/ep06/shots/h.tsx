import React from 'react';
import {edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Caesar, Kid, Marine, Officer, Tag, Townsman} from '../cast';
import {BeachClose, BossChair, Deck, Hold, Sea, Ship} from '../island';
import {Harbour, HideRoom} from '../rome';
import {cue, ease, lineById, snap, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

const progress = (f:number,a:number,b:number) => Math.max(0,Math.min(1,(f-a)/Math.max(1,b-a)));
const beat = (f:number,a:number,d=12) => snap(f,a,d)-.1*(ease(f,a-4,a)-ease(f,a,a+3));
const stride = (distance:number,scale:number,step=64) => {
  const {pose,bodyOffset} = walkPose(distance/(2*step*scale),step);
  return {pose,bodyOffset,scale};
};
const Quay = () => <g transform="translate(-4770 -1730) scale(4)"><Harbour/></g>;

const Arrival: Shot = ({frame:f,timing,start,end}) => {
  const at = (w:string) => cue(timing,'h01',w);
  const army = at('army'), job = at('job'), orders = at('orders');
  if(f<at('He')){
    const x = f<at('off') ? 485+555*progress(f,start,at('off')) : 1040+355*progress(f,at('off'),at('He'));
    const y = 804-Math.max(0,1040-x)*.28;
    return <>
      <Harbour/>
      <Ship time="day" kind="merchant" x={263} y={755} scale={1.24} frame={f}/>
      <g {...edge}>
        <path fill={ink.woodShade} d="M393 644L1090 837V853L393 660Z"/>
        <path fill={ink.wood} d="M393 644L439 589L1137 782L1090 837Z"/>
        <path stroke={ink.woodShade} d="M515 677l46-54m80 89 46-54m80 89 46-54m80 89 46-54"/>
      </g>
      {[0,1,2].map(i=>{
        const d=(f-start)*(i===2?1.4:2.1);
        return <Townsman key={i} frame={f} variant={i} x={i===2?1850-d:1270+i*211+d}
          facing={i===2?-1:1} y={i===2?990:625} {...stride(d,i===2?1.02:.72)}/>;
      })}
      <Caesar frame={f} face="cold" x={x} y={y} gaze={[1,0]} {...stride(x-485,1.46)}/>
      <Tag x={1180} y={127} text="MILETUS" pop={snap(f,at('city'),14)}/>
    </>;
  }
  const wide=f>=job;
  const d=wide?410*progress(f,job,end):1100*progress(f,at('He'),job);
  return <>
    <Quay/>
    {!wide ? [0,1].map(i=><Marine key={i} variant={i} frame={f} x={1010+i*290} y={800}
      scale={1.12} facing={i?1:-1} gaze={[1,0]} fromBehind/>) :
      [0,1,2,3].map(i=>{
        const dir=i%2?1:-1;
        const travel=(f-job)*(4+i)+200*progress(f,orders-9,end);
        return <Townsman key={i} frame={f} variant={i} facing={dir}
          x={(dir===1?100:1850)+dir*(travel+Math.floor(i/2)*300)}
          y={819+145*(i%2)-52*ease(f,orders-12,orders+4)} {...stride(travel,.92)}/>;
      })}
    <Caesar frame={f} face="cold" x={(wide?650:354)+d} y={995} {...stride(d,wide?2.36:2.54)}
      gaze={[1-2*ease(f,army,army+6)+2*ease(f,army+11,army+16),0]}/>
  </>;
};

const Command: Shot = ({frame:f,start,end,timing}) => {
  const at=(w:string)=>cue(timing,'h02',w);
  const now=at('Now'), close=f>=now;
  const mouth=speechMouth(lineById(timing,'h02'),f,end);
  const plant=ease(f,start,at('ships'));
  return <>
    <Quay/>
    {!close && [100,279,463,640,1280,1464,1645,1820].map((x,i)=>{
      const dir=i<4?1:-1;
      const turn=i===3||i===4?at('ships'):i===7?now:at('men');
      const t=beat(f,turn);
      const distance=1.2*Math.max(0,turn-f);
      const walk=stride(-distance,1.18);
      return <Townsman key={i} variant={i} frame={f} x={x+dir*distance} y={790+70*(i%2)}
        {...walk} pose={f<turn?walk.pose:'idle'}
        facing={f<turn?(dir===1?-1:1):dir} fromBehind={f<turn} face="scared" gaze={[1,-.6]} tilt={8*t-5}
        lean={9*Math.sin(t*Math.PI)+3*t*(1-ease(f,now-3,now))}/>;
    })}
    <Caesar frame={f} x={close?945:886+74*plant} y={close?1900:1300}
      scale={close?5.15:3.44} face="cold" mouth={mouth} pose="hipHands"
      tilt={close?6*beat(f,now)-3:4-6*beat(f,at('men'))} lean={close?0:4*(1-plant)}
      gaze={[close?0:1-2*ease(f,at('And'),at('men')),0]}/>
  </>;
};

const Eggs=()=> <g {...edge}>
  {[-15,15].map(x=><g key={x} transform={`translate(${x} 0)`}>
    <path fill={ink.white} d="M-14-12C-14-39 13-47 14-12C14 5-14 5-14-12Z"/>
    <path stroke="none" fill={ink.whiteShade} d="M-11-9Q4-3 7-29Q20 4-6-3Z"/>
  </g>)}
</g>;

const BreakfastTray = () => <g transform="translate(-5 -21)">
  <Hold item="tray"/>
  <g transform="translate(-10 -4) scale(.76)"><Eggs/></g>
  <g transform="translate(25 -14) scale(.61)"><Hold item="bread"/></g>
</g>;

const Muster: Shot = ({frame:f,timing,start,end}) => {
  const at=(w:string,n=0)=>cue(timing,'h03',w,n);
  const go=at('do'), voice=at('voice'), look=at('look');
  if(f<voice){
    const t=progress(f,go,at('it')+6);
    const lift=1-ease(f,go+3,go+13);
    return <>
      <Harbour/>
      <Ship time="day" kind="war" x={475} y={656} scale={1.06} frame={f} sail={.06+.94*ease(f,go,go+10)}/>
      {[0,1].map(i=><g key={i} transform={`translate(740 ${571+i*48}) rotate(${-66*lift+14})`} {...edge}>
        <path fill={ink.woodShade} d="M0 0H500V16H0Z"/>
        <path fill={ink.wood} d="M0 0L23-34H523L500 0Z"/>
      </g>)}
      {t>0 && <g fill="none" {...edge} stroke={ink.woodShade} strokeWidth={13}>
        <path d={`M650 578Q${650+260*t} ${565-550*t} ${650+406*t} ${578+158*t-1100*t*(1-t)}`}/>
        <ellipse cx={650+406*t} cy={578+158*t-1100*t*(1-t)} rx="45" ry="18"/>
      </g>}
      {[0,1,2,3].map(i=>{
        const d=285*progress(f,go+i,voice);
        const Actor=i<2?Marine:Townsman;
        return <Actor key={i} variant={i} frame={f} facing={-1} x={1210+i*162-d}
          y={819+i*53} face="scared" gaze={[1,0]}
          {...(d?stride(d,1.12,82):{scale:1.12})} lean={13*beat(f,go+i)}/>;
      })}
      <Caesar frame={f} x={453} y={1450} scale={2.55} fromBehind pose="hipHands"
        tilt={-6*ease(f,start,go)}/>
    </>;
  }
  if(f<at('The',1)){
    const island=f>=at('Same',1);
    const seat={x:945,y:1920,scale:5.2};
    return <>
      {island?<><BeachClose frame={f}/><BossChair {...seat} part="back"/></>:<Quay/>}
      <Caesar {...seat} frame={f} pose={island?'sit':'hipHands'} hideShadow face="cold"
        tilt={(island?-4:0)+3*beat(f,island?look:voice)} gaze={[.45,.14]}/>
      {island&&<BossChair {...seat} part="front"/>}
    </>;
  }
  const split=f>=at('This');
  return <>{[0,1].map(i=>{
    const Actor=i?Officer:Kid;
    const bow=beat(f,i?at('ships'):at('breakfast'),17);
    const lean=17*bow;
    const pose:Pose={...poses.idle,rightArm:[[35,-208],[66,-157],[115,-157]],lean,tilt:7*bow};
    if(i&&!split)return null;
    return <svg key={i} x={split?960*i:0} width={split?960:1920} height={1080} viewBox={split?"0 0 960 1080":"-480 0 1920 1080"}>
      {i?<Quay/>:<g transform={split?undefined:"translate(-480 0)"}><BeachClose frame={f}/></g>}
      <Actor x={271} y={1000} frame={f} scale={2.33/(i?1:.78)}
        pose={pose} gaze={[1,.6*bow]} face="calm"
        rightHand={<g transform={`rotate(${-lean})`}>{i?<Hold item="scroll"/>:<BreakfastTray/>}</g>}/>
    </svg>;
  })}</>;
};

const Sign = () => <g transform="translate(740 888)">
  <ellipse fill={ink.shadow} rx="113" ry="17"/>
  <g {...edge}>
    <path fill={ink.woodShade} d="M-23 0V-735H23V0Z"/>
    <path fill={ink.tent} d="M40-697H-371L-490-601L-371-505H40Z"/>
    <path fill={ink.blue} d="M-40-485H286L373-407L286-329H-40Z"/>
    <path fill={ink.marble} d="M-252-614V-535H-133V-614Z"/>
    <path fill={ink.red} d="M-280-605L-194-676L-105-605Z"/>
    <path fill={ink.wood} d="M-207-535V-581H-178V-535Z"/>
    <path fill={ink.tent} d="M66-393H229L195-356H96ZM145-464V-405H211Z"/>
  </g>
</g>;

const Reversal: Shot = ({frame:f,timing,start,end}) => {
  const at=(w:string,n=0)=>cue(timing,'h04',w,n);
  const bed=at('He',1), poem=at('He',2), deck=at('He',3), turn=at('turns'), sea=at('around');
  if(f<bed){
    const d=1030*progress(f,start,bed);
    return <>
      <Quay/><Sign/>
      <Caesar frame={f} face="cold" x={527+d} y={1000} {...stride(d,2.1)}
        gaze={[-1+2*ease(f,at('go'),at('home')),0]} tilt={-5+6*beat(f,at('home'))}/>
    </>;
  }
  if(f<poem){
    const d=686*progress(f,bed,poem);
    return <>
      <g transform="translate(-315 -602) scale(1.8)"><HideRoom door={1}/></g>
      <Caesar frame={f} face="cold" gaze={[1,0]} x={985+d} y={1010} {...stride(d,2.32)}/>
    </>;
  }
  if(f<deck){
    const fall=progress(f,poem,at('write'));
    const bounce=Math.sin(Math.PI*progress(f,at('write'),at('poem')));
    return <>
      <g transform="translate(-4240 -1780) scale(3.6)"><Harbour/></g>
      <ellipse cx={963} cy={876} rx={158*fall} ry={21} fill={ink.shadow}/>
      <g transform={`translate(${540+351*fall} ${100+691*fall*fall-65*bounce}) rotate(${-83+86*fall+13*bounce}) scale(3.1)`}>
        <Hold item="scroll"/>
      </g>
      {[0,1,2].map(i=>{
        const d=2580*progress(f,poem,deck);
        return <Marine key={i} variant={i} frame={f} x={-270+d-i*725} y={916+i*47}
          {...stride(d,4.82,84)}/>;
      })}
    </>;
  }
  if(f<sea){
    const t=beat(f,turn,Math.min(9,sea-turn));
    const wind=31*Math.sin((f-deck)/3);
    return <>
      <Deck ship="war" time="evening" frame={f}/>
      {[0,1,2,3,4,5].map(i=><Marine key={i} variant={i%4} frame={f}
        x={i<3?106+i*328:257+(i-3)*328} y={i<3?786:979}
        scale={i<3?1.18:1.62} facing={-1} gaze={[1,0]} face="cold"/>)}
      <g transform="translate(1390 1025) scale(2.62)">
        <path {...edge} fill={ink.whiteShade} d={`M15-225Q74-188 171 ${-213+wind}L144 ${-150+wind}Q78-125 21-175Z`}/>
        <path fill="none" stroke={ink.purple} strokeWidth="12" d={`M26-201Q91-161 154 ${-190+wind}`}/>
      </g>
      <Caesar x={1390} y={1025} scale={2.62} pose="hipHands" face="cold" frame={f}
        gaze={[1-2*t,0]} bodyOffset={[9-20*t,0]} tilt={8-17*t}/>
    </>;
  }
  return <>
    <Sea frame={f} time="evening" horizon={485}/>
    <Ship kind="war" time="evening" frame={f} facing={-1} sail={1}
      x={1100-281*progress(f,sea,end)} y={791} scale={1.70}/>
  </>;
};

export const shots: Shots = {h01:Arrival,h02:Command,h03:Muster,h04:Reversal};
