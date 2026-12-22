import React from 'react';
import {blendPose, edge, ink, poses, walkPose, type Pose} from '../../puppet';
import {Boss, Caesar, Kid, Marine, Pirate} from '../cast';
import {Beach, BeachClose, BossChair, Campfire, Hold, Sea, Seat, Ship, Silver} from '../island';
import {atFrame, cue, cueAfter, ease, lineById, speechMouth} from '../timing';
import type {Shot, Shots} from './types';

type Beat = Parameters<Shot>[0];
const spoken = ({timing}: Beat, id: string) => atFrame(lineById(timing, id).end);
const mouth = ({timing, frame, end}: Beat, id: string) => speechMouth(lineById(timing, id), frame, end);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const pulse = (frame: number, start: number, end: number) => Math.sin(Math.PI * ease(frame, start, end));
const gesture = (frame: number, hit: number, settle: number) =>
  ease(frame, hit - 3, hit + 3) + .13 * pulse(frame, hit + 3, settle);

const Push: React.FC<React.PropsWithChildren<{amount: number; x?: number; y?: number}>> =
({amount, x = 960, y = 540, children}) =>
  <g transform={`translate(${x} ${y}) scale(${1 + amount}) translate(${-x} ${-y})`}>{children}</g>;

const crew = [
  {x: 535, y: 733, scale: .67}, {x: 736, y: 791, scale: .74},
  {x: 961, y: 738, scale: .70}, {x: 1170, y: 808, scale: .77},
  {x: 1382, y: 732, scale: .69}, {x: 1505, y: 856, scale: .77},
];
const rockPath = 'M-85-10L-67-85L-29-102L58-95L85-73L99-12L55 1H-52Z';
const Rock: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) =>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse rx="105" ry="11" fill={ink.shadow}/>
    <path {...edge} d={rockPath} fill={ink.blueGrey}/>
    <path d="M-85-10L-67-85L-31-76L-23-18L55 1H-52Z" fill={ink.blueGreyShade}/>
  </g>;

const FirePool: React.FC<{frame: number; dim?: boolean}> = ({frame, dim}) =>
  <path d="M298 960Q510 843 876 840Q1236 831 1583 956Q1420 1030 918 1042Q524 1036 298 960Z"
    fill={ink.fire} opacity={(dim ? .11 : .24) + .023 * Math.sin(frame / 4)}/>;

const spread: Pose = {...poses.sitBack, leftArm: [[-35,-208],[-93,-200],[-160,-223]],
  rightArm: [[35,-208],[91,-202],[161,-224]], openLeftHand: true, openRightHand: true};
const gather: Pose = {...poses.sitBack, leftArm: poses.windup.leftArm, rightArm: poses.windup.rightArm};
const countPose = (lift: number): Pose => ({...poses.sit, rightArm: [[35,-208],[67,-151],[92,-115-49*lift]]});
const cupPose = (lift: number): Pose => ({...poses.sit, rightArm: [[35,-208],[71,-169],[85,-124-91*lift]]});

const Camp: React.FC<{beat: Beat; mode: 'count' | 'freeze'; action: number; zoom?: number}> =
({beat, mode, action, zoom = 0}) => {
  const {frame, start} = beat;
  const freeze = mode === 'freeze';
  const bossRise = freeze ? ease(action, .38, .78) : 0;
  const bossPose = freeze ? blendPose({...poses.sitBack, rightArm: [[35,-208],[71,-181],[111,-164]]},
    {...poses.idle, rightArm: [[35,-208],[58,-166],[74,-119]]}, bossRise) : poses.sitBack;
  return <Push amount={zoom} x={970} y={745}>
    <Beach time="night" frame={frame} ship tents/>
    <FirePool frame={frame} dim={freeze}/>
    {crew.map((place, i) => {
      const rise = freeze ? ease(action, i*.075, .35+i*.075) : 0;
      const rhythm = .5 + .5 * Math.sin((frame-start)/8-i*1.6);
      const sitting = freeze ? cupPose(.7) :
        i%2 ? cupPose(.22+.18*rhythm) : countPose(rhythm);
      const pose = blendPose(sitting, poses.idle, rise);
      return <React.Fragment key={i}>
        <Rock {...place}/>
        {!freeze && i%2 === 0 && <Silver x={place.x+84} y={place.y+8} scale={.42}/>}
        <Pirate {...place} x={place.x+39*rise} y={place.y+35*rise} variant={i} frame={frame} pose={pose}
          face={freeze ? 'scared' : 'eager'}
          rightHand={<Hold item={freeze || i%2 ? 'cup' : 'coin'}/>}
          gaze={freeze ? [.95,-.1] : [-.68,.45]} hideShadow={rise < .75}/>
      </React.Fragment>;
    })}
    <BossChair x={320} y={935} scale={1.09} part="back"/>
    {!freeze && <Silver x={507} y={936} scale={.85}/>}
    <Boss x={320+78*bossRise} y={935+12*bossRise} scale={1.09} frame={frame}
      pose={bossPose} face={freeze ? 'scared' : 'calm'} gaze={[.74,0]}
      rightHand={freeze ? <Hold item="scroll"/> : undefined} hideShadow={!freeze}/>
    <BossChair x={320} y={935} scale={1.09} part="front"/>
    <Rock x={1730} y={927} scale={.75}/>
    <Kid x={1730} y={926+(freeze ? 31*ease(action,.52,.94) : 0)} scale={.96} frame={frame} fromBehind={!freeze}
      pose={freeze ? blendPose(poses.sit, poses.idle, ease(action,.52,.94)) : 'sit'}
      gaze={[-.8,-.12]} tilt={-5-4*action} face="scared" hideShadow/>
    <Campfire x={1050} y={975} frame={frame} scale={freeze ? .76 : 1.06}/>
  </Push>;
};

const Counting: Shot = beat => {
  const {frame, start, end, timing} = beat;
  const story = cue(timing, 'i01', 'telling');
  if (frame >= story) {
    const about = ease(frame, story, end);
    return <>
      <Camp beat={beat} mode="count" action={about} zoom={.10}/>
      <path d="M0 0H1920V1080H0Z" fill={ink.fire} opacity={.025*about}/>
    </>;
  }
  const counting = cue(timing, 'i01', 'counting');
  if (frame >= counting) {
    const lift = pulse(frame, counting, story);
    return <>
      <BeachClose time="night" frame={frame}/>
      <FirePool frame={frame}/>
      <Rock x={720} y={1022} scale={1.16}/>
      <Pirate x={720} y={1022} scale={1.16} variant={0} frame={frame} pose={countPose(lift)}
        face="eager" gaze={[.38,.72]} rightHand={<Hold item="coin"/>} hideShadow/>
      <Silver x={866} y={999} scale={.91}/>
      <Rock x={1102} y={959} scale={.95}/>
      <Pirate x={1102} y={959} scale={.95} variant={1} frame={frame} pose={cupPose(.18)}
        face="eager" gaze={[-.75,.34]} hideShadow rightHand={<Hold item="cup"/>}/>
      <Campfire x={1386} y={1010} frame={frame} scale={1.27}/>
    </>;
  }
  return <Camp beat={beat} mode="count" action={ease(frame,start,counting)} zoom={.085*ease(frame,start,counting)}/>;
};

const Fifty: Shot = beat => {
  const {frame, timing, end} = beat;
  const says = cue(timing,'i02','says');
  const fifty = cue(timing,'i02','fifty');
  const action = .34*ease(frame,says,fifty-3) + .66*gesture(frame,fifty,end);
  return <>
    <BeachClose time="night" frame={frame}/>
    <FirePool frame={frame}/>
    {[0,1,3,4].map((variant,i) => {
      const x = 977+i*235;
      const y = 898+i%2*102;
      const scale = .85+i%2*.17;
      const laugh = frame >= fifty+3+i*2;
      const bounce = laugh ? -7*Math.sin((frame-fifty)/4+i)**2 : 0;
      return <React.Fragment key={variant}>
        <Rock {...{x,y,scale}}/>
        <Pirate {...{x,y,scale,variant,frame}} pose={cupPose(.54+.16*action)}
          face={laugh ? 'laugh' : 'eager'} gaze={[-.96,0]} bodyOffset={[0,bounce]}
          rightHand={<Hold item="cup"/>} hideShadow/>
      </React.Fragment>;
    })}
    <BossChair x={483} y={1010} scale={1.52} part="back"/>
    <Boss x={483} y={1010} scale={1.52} frame={frame} pose={blendPose(gather,spread,action)}
      face={frame >= spoken(beat,'i02') ? 'laugh' : 'eager'}
      mouth={mouth(beat,'i02')} gaze={[.8,.01]} hideShadow/>
    <BossChair x={483} y={1010} scale={1.52} part="front"/>
    <Campfire x={1173} y={1035} frame={frame} scale={.85}/>
  </>;
};

const KidFront: React.FC<{beat: Beat; id: 'i03' | 'i05'}> = ({beat, id}) => {
  const {frame, start, end} = beat;
  const near = id === 'i05';
  const turn = ease(frame,start,spoken(beat,id));
  return <>
    <Beach time="night" frame={frame} tents/>
    <FirePool frame={frame}/>
    <BossChair x={425} y={771} scale={.67} part="back"/>
    <Boss x={425} y={771} scale={.67} frame={frame} pose={spread} face="laugh" hideShadow/>
    <BossChair x={425} y={771} scale={.67} part="front"/>
    {crew.slice(0,3).map((_,i) => <React.Fragment key={i}>
      <Rock x={590+i*123} y={791+i%2*27} scale={.46}/>
      <Pirate x={590+i*123} y={791+i%2*27} scale={.46} frame={frame} variant={i}
        pose={cupPose(.49)} face="laugh" gaze={[-.9,0]} rightHand={<Hold item="cup"/>} hideShadow/>
    </React.Fragment>)}
    <Campfire x={697} y={895} frame={frame} scale={.74}/>
    <Push amount={.045*ease(frame,start,end)} x={1240} y={550}>
      <Kid x={near ? 1150 : 1290} y={near ? 1790 : 1585} scale={near ? 5.6 : 4.65}
        frame={frame} detail="bust" face={near ? 'shock' : 'scared'}
        tilt={mix(-5,2,turn)} gaze={[mix(.94,-.35,turn),-.25]}
        mouth={mouth(beat,id)} bodyOffset={[0, near ? -10*turn : 0]} />
    </Push>
  </>;
};

const FirstLook: Shot = beat => <KidFront beat={beat} id="i03"/>;

const dismiss: Pose = {...poses.sitBack, leftArm: [[-35,-208],[-90,-192],[-147,-181]],
  rightArm: [[35,-208],[83,-184],[113,-237]], openLeftHand: true, openRightHand: true};

const BossMedium: React.FC<React.PropsWithChildren<{frame: number}>> = ({frame, children}) => <>
  <BeachClose time="night" frame={frame}/>
  <FirePool frame={frame} dim/>
  <Silver x={491} y={960} scale={.77}/>
  <BossChair x={861} y={1018} scale={1.75} part="back"/>
  {children}
  <BossChair x={861} y={1018} scale={1.75} part="front"/>
  <Campfire x={1397} y={1004} frame={frame}/>
</>;

const NotNow: Shot = beat => {
  const {frame, timing, end, start} = beat;
  const now = cue(timing,'i04','now');
  const so = cue(timing,'i04','So');
  const wave = gesture(frame,now,so)*(1-.75*ease(frame,so,end));
  return <BossMedium frame={frame}>
    <Boss x={861} y={1018} scale={1.75} frame={frame} hideShadow
      pose={blendPose(gather,dismiss,wave)} face={frame >= spoken(beat,'i04') ? 'laugh' : 'eager'}
      gaze={[-.9,.06]} tilt={-4*pulse(frame,start,so)} mouth={mouth(beat,'i04')}/>
  </BossMedium>;
};

const Fleet: React.FC<{frame: number; timing: Beat['timing']; end?: number}> = ({frame, timing, end}) => {
  const horizon = 504;
  const first = cue(timing,'i07','another');
  const second = cue(timing,'i07','another',1);
  const after = atFrame(lineById(timing,'i07').end);
  const reveal = end === undefined ? 0 : ease(frame,after,end-1);
  const additional = [510,1440,335,1615,174,1766,68,1856,698,1325];
  return <>
    <Sea time="night" frame={frame} horizon={horizon}/>
    {[[958,1200,792],additional].flat().map((x,i) => {
      const light = i === 0 || (i === 1 && frame >= first) || (i === 2 && frame >= second) ||
        (i >= 3 && reveal >= (i-2)/11);
      if (!light) return null;
      const hull = ease(reveal,.14+i*.035,.46+i*.035);
      return <g key={x}>
        {hull > 0 && <g opacity={hull*.91} style={{filter:'url(#fleet-night)'}}>
          <Ship x={x} y={horizon+40-7*hull+i%3*9} scale={(i < 3 ? .42 : .28)*(.75+.25*hull)}
            kind="war" time="night" facing={i%2 ? 1 : -1} frame={frame}/>
        </g>}
        <ellipse cx={x} cy={horizon+17+i%3*6} rx={i < 3 ? 4 : 3} ry={3.6} fill={ink.yellow}/>
        <path d={`M${x-4} ${horizon+27+i%3*6}h8`} stroke={ink.yellowShade} strokeWidth="2"/>
      </g>;
    })}
    <defs><filter id="fleet-night"><feFlood floodColor={ink.nightShade}/><feComposite in2="SourceAlpha" operator="in"/></filter></defs>
  </>;
};

const AShip: Shot = beat => beat.frame >= cue(beat.timing,'i05','ship') ?
  <Fleet frame={beat.frame} timing={beat.timing}/> : <KidFront beat={beat} id="i05"/>;

const shadeEyes: Pose = {...poses.sitBack, rightArm: [[35,-208],[106,-234],[46,-306]],
  rightArmOverHead: true, openRightHand: true};
const handHeart: Pose = {...poses.sitBack, rightArm: [[35,-208],[71,-173],[-11,-203]],
  openRightHand: true};
const reachScroll: Pose = {...handHeart, leftArm: [[-35,-208],[-82,-150],[-134,-108]]};
const holdScroll: Pose = {...handHeart, leftArm: [[-35,-208],[-79,-172],[-89,-184]]};

const Him: Shot = beat => {
  const {frame, timing, start, end} = beat;
  const aw = cue(timing,'i06','Aw');
  const forget = cue(timing,'i06','forget');
  const pickup = cueAfter(timing,'i06','forget');
  const shade = gesture(frame, cue(timing,'i06','him'), aw);
  const soft = ease(frame,aw,cueAfter(timing,'i06','Aw'));
  const search = ease(frame,forget,pickup);
  const lift = gesture(frame,pickup,end);
  const pose = blendPose(blendPose(blendPose(poses.sitBack,shadeEyes,shade),handHeart,soft),
    blendPose(reachScroll,holdScroll,lift),search);
  return <Push amount={.095*ease(frame,start,end)} x={982} y={500}>
    <BossMedium frame={frame}>
      <Seat x={624} y={889} scale={.66} kind="crate"/>
      {frame < pickup && <g transform="translate(627 829) scale(1.48) rotate(-8)"><Hold item="scroll"/></g>}
      <Boss x={861} y={1018} scale={1.75} frame={frame} pose={pose} hideShadow
        face={soft > .47 ? 'hopeful' : 'question'} tilt={-5*shade+10*search-8*lift}
        gaze={[mix(.92,-.88,search),.65*search-.42*shade]}
        leftHand={frame >= pickup ? <g transform="rotate(180)"><Hold item="scroll"/></g> : undefined}
        mouth={mouth(beat,'i06')}/>
    </BossMedium>
  </Push>;
};

const Another: Shot = ({frame,timing,end}) => <Fleet {...{frame,timing,end}}/>;

const Nobody: Shot = beat => {
  const {frame, timing, start, end} = beat;
  const nobody = cue(timing,'i08','nobody');
  const drop = ease(frame,nobody+2,end-7);
  if (frame < nobody) return <Camp beat={beat} mode="freeze" action={ease(frame,start,nobody)}/>;
  return <>
    <BeachClose time="night" frame={frame}/>
    <rect width="1920" height="1080" fill={ink.nightShade} opacity=".17"/>
    <g className="i08-faces">
      <style>{`.i08-faces path[fill="${ink.whiteShade}"] { fill: ${ink.white}; }`}</style>
      <Boss x={202} y={1275} scale={2.78} frame={frame} face="scared" gaze={[.94,-.16]} detail="bust"
        pose={{...poses.idle, rightArm: [[35,-208],[69,-180],[60,-155]], openRightHand:true}}/>
      {[0,2,5].map((variant,i) => <Pirate key={variant} x={582+i*370} y={1105+i%2*12} scale={2.20}
        variant={variant} frame={frame} detail="bust" face="scared"
        gaze={[.87,-.15]} tilt={-2+i%3}/>)}
      <Kid x={1722} y={1245} scale={3.40} frame={frame} face="scared" detail="bust" gaze={[.94,-.18]}/>
    </g>
    <path d="M0 854Q890 891 1920 838V1080H0Z" fill={ink.fire} opacity={.071+.025*Math.sin(frame/4)}/>
    <g transform={`translate(${370+69*drop} ${845+178*drop*drop}) rotate(${-9+47*drop}) scale(1.07)`}>
      <Hold item="scroll"/>
    </g>
  </>;
};

const behind: Pose = {...poses.idle,
  leftArm: [[-35,-208],[-50,-171],[-21,-145]],
  rightArm: [[35,-208],[50,-170],[20,-146]]};

const Evening: Shot = beat => {
  const {frame, start, end, timing} = beat;
  const good = cue(timing,'i09','Good');
  const evening = cueAfter(timing,'i09','Good');
  const everybody = cue(timing,'i09','everybody');
  const approach = ease(frame,good,everybody);
  const walking = walkPose(approach*1.9,36);
  const gait = pulse(frame,good,everybody);
  const guards = ease(frame,evening,spoken(beat,'i09'));
  return <>
    <Push amount={.10*ease(frame,start,end)} x={770} y={704}>
      <Beach time="night" frame={frame} tents/>
      <rect width="1920" height="1080" fill={ink.nightShade} opacity=".27"/>
      <FirePool frame={frame} dim/>
      {[[490,811,-1],[1008,827,1],[350,741,-1],[1179,748,1]].map(([x,y,direction],i) => {
        const step = ease(guards,i*.12,.67+i*.1);
        return <g key={i} opacity={.66+.34*step}>
          <Marine variant={i} x={x-direction*67*(1-step)} y={y-37*(1-step)}
            scale={i < 2 ? .95 : .73} frame={frame} pose="ready" face="cold"
            gaze={[-direction*.67,.02]} silhouette={step < .82 ? ink.nightShade : undefined}/>
        </g>;
      })}
      <Caesar x={mix(685,749,approach)} y={mix(646,921,approach)} scale={mix(.48,1.24,approach)}
        frame={frame} pose={{...behind,
          leftLeg: blendPose(behind,walking.pose,gait).leftLeg,
          rightLeg: blendPose(behind,walking.pose,gait).rightLeg}}
        face="hopeful" gaze={[.33,.05]} bodyOffset={walking.bodyOffset} mouth={mouth(beat,'i09')}
        silhouette={approach < .17 ? ink.nightShade : undefined}/>
      <Campfire x={1272} y={1009} frame={frame} scale={.74}/>
      <Kid x={1585} y={1048} frame={frame} scale={1.23} fromBehind tilt={-8} gaze={[-.8,0]}/>
    </Push>
  </>;
};

const palms: Pose = {...poses.shrug, tilt: 1, lean: 10, openLeftHand: true};
const Joking: Shot = beat => {
  const {frame, timing, start, end} = beat;
  const joke = cue(timing,'i10','joking');
  const again = cue(timing,'i10','always');
  const hands = .65*gesture(frame,joke,again)+.35*gesture(frame,again,end);
  const check = pulse(frame,joke,again);
  const silence = cue(timing,'i10','You',1);
  const firstJokeEnd = mix(joke,silence,.63);
  const forcedLaugh = frame >= firstJokeEnd && frame < mix(firstJokeEnd,silence,.57);
  return <>
    <Beach time="night" frame={frame} tents/>
    <rect width="1920" height="1080" fill={ink.nightShade} opacity=".34"/>
    <FirePool frame={frame} dim/>
    <BossChair x={698} y={924} scale={1.20}/>
    <Boss x={1052} y={957} scale={1.10} frame={frame}
      face={forcedLaugh ? 'laugh' : frame < joke ? 'hopeful' : 'scared'}
      pose={blendPose(poses.headDown,palms,hands)} gaze={[.66-1.6*check,-.18]}
      bodyOffset={[0,-4*pulse(frame,start,joke)-6*pulse(frame,firstJokeEnd,silence)]} mouth={mouth(beat,'i10')}/>
    <Pirate variant={2} x={1308} y={847} scale={.82} frame={frame} face="scared" gaze={[.91,-.22]}
      rightHand={<Hold item="cup"/>}/>
    <Pirate variant={4} x={1478} y={880} scale={.87} frame={frame} face="scared" gaze={[.94,-.23]}/>
    <Campfire x={451} y={965} frame={frame} scale={.56}/>
  </>;
};

const PromiseKept: Shot = beat => {
  const {frame, start, end} = beat;
  const wordsEnd = spoken(beat,'i11');
  const kidCut = Math.round(mix(wordsEnd,end,.21));
  const lastFlame = Math.round(mix(wordsEnd,end,.83));
  if (frame >= lastFlame) return <rect width="1920" height="1080" fill={ink.nightShade}/>;
  if (frame >= kidCut) {
    const sink = ease(frame,mix(kidCut,lastFlame,.19),lastFlame);
    const bread: Pose = {...poses.idle, rightArm: [[35,-208],[85,-184],[77-19*sink,-252+76*sink]],
      levelWrists:true};
    return <>
      <BeachClose time="night" frame={frame}/>
      <rect width="1920" height="1080" fill={ink.nightShade} opacity={.34+.52*sink}/>
      <Kid x={883} y={1639} scale={5.05} frame={frame} face="scared" gaze={[-.86,-.11]}
        pose={bread} mouth={sink === 0 && frame%7 < 3 ? 'small' : 'closed'}
        rightHand={<g transform="translate(10 12) scale(.75)"><Hold item="bread"/></g>}/>
      <Campfire x={302} y={1044} frame={frame} scale={.64-.21*sink}/>
      <rect width="1920" height="1080" fill={ink.nightShade} opacity={.11+.49*sink}/>
    </>;
  }
  const glance = ease(frame,wordsEnd,kidCut);
  return <>
    <BeachClose time="night" frame={frame}/>
    <rect width="1920" height="1080" fill={ink.nightShade} opacity=".42"/>
    <Push amount={.105*ease(frame,start,kidCut)} x={900} y={497}>
      <Caesar x={910} y={1795} scale={4.55} frame={frame} detail="bust" face="sad"
        gaze={[mix(-.31,.93,glance),mix(.025,.27,glance)]} tilt={-1+4*glance}
        mouth={mouth(beat,'i11')}/>
    </Push>
  </>;
};

export const shots: Shots = {
  i01: Counting, i02: Fifty, i03: FirstLook, i04: NotNow, i05: AShip,
  i06: Him, i07: Another, i08: Nobody, i09: Evening, i10: Joking, i11: PromiseKept,
};
