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
    const fire = cue(timing, 'i01', 'fire');
    const release = mix(counting, fire, .66);
    const land = cueAfter(timing, 'i01', 'fire');
    const lift = gesture(frame, counting + 3, release);
    const fall = ease(frame, release, land);
    const reach = lift * (1 - ease(frame, release, fire));
    const wristY = -143 - 65 * reach;
    const coinY = frame < release ? 1180 + 2.90 * wristY : mix(577, 756, fall * fall);
    const look = mix(.20, .92, ease(coinY, 575, 770));
    return <>
      <BeachClose time="night" frame={frame}/>
      <FirePool frame={frame}/>
      <Pirate x={1240} y={1172} scale={3.12} variant={1} frame={frame} detail="bust"
        face="eager" gaze={[-.94,look]} tilt={-4 + 7*fall}/>
      <Pirate x={618} y={1180} scale={2.90} variant={0} frame={frame} motion={0}
        pose={{...poses.idle, rightArm: [[35,-208],[76,-153],[109,wristY]], openRightHand: frame >= release}}
        face="eager" gaze={[.95,look]} tilt={5 - 8*reach} hideShadow
        rightHand={frame < release ? <Hold item="coin"/> : undefined}/>
      <Silver x={920} y={962} scale={3.65}/>
      <Silver x={405} y={1098} scale={3.80}/>
      <Silver x={1500} y={1090} scale={3.85}/>
      <Silver x={960} y={1134} scale={3.68}/>
      {frame >= release && frame < land && <g transform={`translate(${952 + 21*fall} ${coinY}) rotate(${-58+230*fall}) scale(2.90)`}>
        <Hold item="coin"/>
      </g>}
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

const horizon = 504;
const bows = [
  {x: 750, y: 527, scale: .68, facing: -1},
  {x: 1170, y: 520, scale: .59, facing: -1},
  {x: 350, y: 517, scale: .57, facing: -1},
  {x: 550, y: 503, scale: .51, facing: 1},
  {x: 1430, y: 505, scale: .54, facing: 1},
  {x: 1660, y: 514, scale: .58, facing: -1},
  {x: 120, y: 509, scale: .55, facing: 1},
  {x: 1860, y: 519, scale: .52, facing: 1},
] as const;

const Lamp: React.FC<{x: number; y: number; frame: number; hit: number; settle: number}> =
({x,y,frame,hit,settle}) => {
  const flare = 1 + .50 * (1 - ease(frame, hit, settle));
  return <>
    <g stroke={ink.duskShade} strokeLinecap="round">
      {[13,19,26,34,43,52].map((width,i) => {
        const drift = (3+i) * Math.sin(frame / 13 + i*1.65 + x / 310);
        return <path key={width} d={`M${x+drift-width/2} ${y+20+i*12}h${width}`}
          strokeWidth={4-i*.46} opacity={.68-i*.103}/>;
      })}
    </g>
    <g transform={`translate(${x} ${y}) scale(${flare})`}>
      <circle r="35" fill={ink.duskShade} opacity=".23"/>
      <circle r="13" fill={ink.yellow}/>
      <circle r="6" fill={ink.tent}/>
    </g>
  </>;
};

const Fleet: React.FC<{beat: Beat; single?: boolean}> = ({beat, single}) => {
  const {frame, timing, end} = beat;
  const ship = cue(timing,'i05','ship');
  const first = cue(timing,'i07','another');
  const second = cue(timing,'i07','another',1);
  const last = cue(timing,'i07','one',1);
  const wordEnd = spoken(beat,'i07');
  const rise = single ? 0 : ease(frame,last,wordEnd);
  const hits = single ? [ship] : [ship,first,second,...bows.slice(3).map((_,i) => mix(last,wordEnd,i*.13))];
  return <Push amount={single ? .12*ease(frame,ship,end) : 0} x={750} y={527}>
    <g className="i-fleet-sea">
      <style>{`.i-fleet-sea > g > path[stroke="${ink.silverShade}"],
        .i-fleet-sea > g > path[stroke="${ink.blueGrey}"] { visibility: hidden; }`}</style>
      <Sea time="night" frame={frame} horizon={horizon}/>
    </g>
    <path d="M1430 225Q1468 194 1506 196Q1530 166 1577 172Q1618 167 1652 199Q1690 199 1724 224Q1680 249 1651 248Q1624 283 1566 282Q1527 284 1501 259Q1465 254 1430 225Z"
      fill={ink.nightShade}/>
    {rise > 0 && <>
      <path d="M0 339Q314 314 621 336T1254 334T1920 323V504H0Z"
        fill={ink.blueGreyShade} opacity={.52*rise}/>
      <g className="i-warships">
        <style>{`.i-warships path[fill="${ink.crimsonShade}"] { fill: ${ink.nightSky}; }
          .i-warships path[fill="${ink.blueGreyShade}"] { fill: ${ink.nightShade}; }
          .i-warships path[fill="${ink.blueGrey}"] { fill: ${ink.nightSky}; }
          .i-warships path[fill="${ink.silver}"] { fill: ${ink.blueGreyShade}; }`}</style>
        {bows.map(({x,y,scale,facing},i) => {
          const stagger = i < 3 ? i*.07 : .13 + (i-3)*.065;
          const lift = ease(rise,stagger,stagger+.53);
          return <g key={x} opacity={lift}>
            <Ship x={x-facing*390*scale} y={y+75*scale+82*(1-lift)}
              scale={scale} kind="war" time="night" facing={facing}/>
          </g>;
        }).reverse()}
      </g>
    </>}
    {hits.map((hit,i) => {
      const {x,y} = bows[i];
      const settle = single ? spoken(beat,'i05') : i === 1 ? cue(timing,'i07','one') : i === 2 ? last : wordEnd;
      return frame >= hit && <Lamp key={x} x={x} y={y} frame={frame} hit={hit} settle={settle}/>;
    })}
  </Push>;
};

const AShip: Shot = beat => beat.frame >= cue(beat.timing,'i05','ship') ?
  <Fleet beat={beat} single/> : <KidFront beat={beat} id="i05"/>;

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

const Another: Shot = beat => <Fleet beat={beat}/>;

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
  leftArm: [[-35,-208],[-51,-162],[-21,-126]],
  rightArm: [[35,-208],[52,-160],[21,-126]]};

const Evening: Shot = beat => {
  const {frame, start, end, timing} = beat;
  const good = cue(timing,'i09','Good');
  const evening = cueAfter(timing,'i09','Good');
  const everybody = cue(timing,'i09','everybody');
  const approach = gesture(frame,good+3,everybody);
  const arrive = ease(frame,good,everybody);
  const walking = walkPose(arrive*1.25,36);
  const gait = pulse(frame,good,everybody);
  const guardEnd = spoken(beat,'i09');
  const caesarLight = ease(frame,good+2,evening);
  const stride = blendPose(behind,walking.pose,gait);
  const caesar: React.ComponentProps<typeof Caesar> = {
    x: mix(872,960,approach), y: mix(898,1005,arrive), scale: mix(2.05,2.30,arrive),
    frame, pose: {...behind, leftLeg: stride.leftLeg, rightLeg: stride.rightLeg},
    face: 'hopeful', gaze: [0,.06], bodyOffset: [0,walking.bodyOffset[1]*gait], mouth: mouth(beat,'i09'),
  };
  return <Push amount={.10*ease(frame,start,end)} x={960} y={600}>
    <Beach time="night" frame={frame} tents/>
    <rect width="1920" height="1080" fill={ink.nightShade} opacity=".34"/>
    <FirePool frame={frame} dim/>
    {[[300,775,1.83],[1635,780,1.83],[615,838,1.94],[1300,838,1.94]].map(([x,y,scale],i) => {
      const side = i%2 ? 1 : -1;
      const stepStart = mix(everybody,guardEnd,i*.045);
      const step = ease(frame,stepStart,guardEnd);
      const walking = walkPose(step,22);
      const guard: React.ComponentProps<typeof Marine> = {
        variant: i, x: x+side*46*(1-step), y: y-54*(1-step), scale,
        frame, pose: blendPose(poses.ready,walking.pose,pulse(frame,stepStart,guardEnd)),
        face: 'cold', gaze: [-side*.26,.11],
      };
      return <g key={i}>
        {step > 0 && <Marine {...guard}/>}
        {step < 1 && <g opacity={1-step}><Marine {...guard} silhouette={ink.nightShade}/></g>}
      </g>;
    })}
    <g className="i-caesar-hands">
      <style>{`.i-caesar-hands [data-part="wrist"] { visibility: hidden; }`}</style>
      {caesarLight > 0 && <Caesar {...caesar}/>}
      {caesarLight < 1 && <g opacity={1-caesarLight}><Caesar {...caesar} silhouette={ink.nightShade}/></g>}
    </g>
    <Kid x={1860} y={1160} scale={1.62} frame={frame} fromBehind tilt={-10+5*gait} hideShadow/>
  </Push>;
};

const palms: Pose = {...poses.shrug, tilt: 1, lean: 10, openLeftHand: true};
const Joking: Shot = beat => {
  const {frame, timing, start, end} = beat;
  const joke = cue(timing,'i10','joking');
  const retry = cue(timing,'i10','You',1);
  const always = cue(timing,'i10','always');
  const hands = gesture(frame,joke,retry) * (1-.36*ease(frame,retry,always));
  const check = pulse(frame,joke,retry);
  const close = frame >= always;
  const recoil = pulse(frame,always,cue(timing,'i10','joking',1));
  return <>
    {close ? <BeachClose time="night" frame={frame}/> : <Beach time="night" frame={frame} tents/>}
    <rect width="1920" height="1080" fill={ink.nightShade} opacity=".34"/>
    {!close && <>
      <FirePool frame={frame} dim/>
      <BossChair x={68} y={993} scale={2.13}/>
      <Pirate variant={4} x={1540} y={914} scale={1.68} frame={frame} face="scared"
        gaze={[-.52-.35*check,-.21]} tilt={3*check}/>
      <Pirate variant={2} x={1290} y={877} scale={1.61} frame={frame} face="scared"
        gaze={[-.44-.50*check,-.12]} rightHand={<Hold item="cup"/>}/>
    </>}
    <Push amount={close ? .065*ease(frame,always,end) : 0} x={960} y={465}>
      <Boss x={955} y={close ? 1550 : 1035} scale={close ? 3.76 : 2.19} frame={frame}
        detail={close ? 'bust' : 'full'} face={close ? 'scared' : 'hopeful'}
        pose={close ? 'idle' : blendPose(poses.idle,palms,hands)}
        gaze={close ? [.16,.03+.48*ease(frame,spoken(beat,'i10'),end)] : [.22-.95*check,-.14]}
        tilt={close ? -5*recoil : -2+4*check}
        bodyOffset={close ? [4*recoil, -9*recoil] : [0,-4*pulse(frame,start,joke)]}
        mouth={mouth(beat,'i10')}/>
    </Push>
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
