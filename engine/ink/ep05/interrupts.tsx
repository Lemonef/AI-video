import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {At, Draw, INK, Marker, PAPER, RED, Svg, YELLOW, ramp} from '../compositions/BuildCardProof';
import {Board, Elephant, Label, list, pen, sand, sea, wood} from './journey';
import {Shield} from './cards';

// Local landing frames, independently checked against the two rounded clocks in ep05_timing_check.py.
const cues = {
  Treasure: {treasure:50},
  Heat: {dying:75, of:84, heat:93},
  Chart: {heat:30, peak:86},
  Far: {far:45, apart:52, stop:80},
  Same: {same:19},
  Balance: {asks:63, his:73, army:79, give:118, he:160},
  Sandals: {walked:35, all:42, way:52, more:55, last:57, india:58},
  Overflow: {bank:0, anyone:6, alexander:42},
  Clock: {tick:30},
  Quiz: {question:6, nobody:93},
  Unchecked: {nobody:12, can:21, check:28, it:35},
  Receipt: {line:10, dots:27, ate:36},
  Freeze: {first:11, second:24, shrug:37, rest:47, decide:64},
  Footnote: {some:58},
  Rewind: {back:18, standing:44},
  Watching: {told:106},
  Aside: {note:10, my:55, read:61},
  Verdict: {endurance:83, self:120, skill:150, push:227},
  Halter: {mules:55},
  Cost: {cost:35, drink:53},
};
const arrive=(f:number,end:number,duration=6)=>ramp(f,end-duration,end);
const navy='#162332', blue='#248fd3', brass='#e6ac49';
const Helmet=()=> <g {...pen}>
  <path fill={RED} d="M-145 -162Q-155 -410 177 -346Q324 -315 344 -114Q202 -239 35 -163Z"/>
  <path fill={brass} d="M-260 67Q-262 -241 -18 -240Q236 -242 246 34L302 101H153L84 239L-10 196L-34 61L-160 42L-206 156L-246 145Z"/>
  <path fill={YELLOW} d="M-261 -18Q-40 -60 244 -10L255 45Q-43 2 -260 40Z"/>
  <circle cx="75" cy="96" r="23" fill={wood}/>
  <path d="M-167 -103Q-130 -158 -85 -161" stroke={PAPER} strokeWidth="25"/>
</g>;
const Mule=()=> <g fill={INK}>
  <path d="M-232 -62Q-270 -78 -300 -42Q-314 -26 -310 -4L-296 -2Q-298 -24 -284 -38Q-262 -58 -238 -42Z"/>
  <path d="M-308 -12Q-328 6 -320 32Q-314 52 -298 60Q-304 38 -294 22Q-288 6 -298 -12Z"/>
  <path d="M-236 -22Q-252 -52 -228 -78Q-196 -104 -132 -98L-14 -102Q26 -100 62 -84L92 -70Q104 -30 92 14Q78 48 36 56Q-16 66 -70 58Q-130 66 -182 54Q-224 44 -236 8Z"/>
  <path d="M28 -98Q52 -140 86 -186L150 -202L152 -150L126 -112L126 -58Q96 -40 62 -52Z"/>
  <path d="M94 -212L58 -236L72 -202L38 -218L52 -184L16 -196L30 -160L-4 -170L10 -136L-22 -140L-6 -104L-20 -88L34 -92Q64 -134 94 -184Z"/>
  <path d="M92 -196Q108 -238 164 -232Q200 -226 224 -196Q244 -172 274 -160Q304 -150 302 -112Q298 -70 258 -56Q226 -46 194 -58L142 -64Q104 -76 88 -112L82 -158Z"/>
  <path d="M110 -176Q160 -192 190 -150Q200 -112 166 -82Q130 -72 104 -100Z"/>
  <path d="M112 -198Q106 -258 130 -310Q140 -324 152 -306Q168 -256 162 -210Z"/>
  <path d="M170 -212Q168 -256 184 -300Q196 -316 208 -296Q226 -250 214 -204Z"/>
  <path d="M78 30L110 26L174 118Q186 134 162 134L138 134Q130 130 124 116Z"/>
  <path d="M28 38L62 36L102 116Q110 134 86 134L64 134Q56 130 52 116Z"/>
  <path d="M-150 36L-112 40L-100 116Q-98 134 -120 134L-142 134Q-152 130 -152 116Z"/>
  <path d="M-214 24L-180 32L-162 112Q-158 134 -182 134L-206 134Q-218 130 -220 114Z"/>
</g>;
const Sole=({broken=false}:{broken?:boolean})=> <g {...pen}>
  <path fill={wood} d="M-231 0Q-231 -34 -198 -40Q-162 -45 -144 -28Q-110 -16 -76 -22Q-26 -34 28 -64Q92 -88 154 -83Q208 -80 231 -38Q245 0 231 38Q210 78 156 82Q90 88 38 64Q-12 46 -58 32Q-102 22 -146 30Q-188 42 -220 28Q-238 12 -231 0Z"/>
  <g strokeWidth="15">
    <path d="M186 -78Q202 2 180 80"/>
    <path d="M38 -68Q95 -2 168 78"/>
    {broken?<><path d="M160 -82Q132 -48 112 -28"/><path d="M60 56Q88 84 68 98Q50 106 42 86"/></>:<path d="M160 -82Q105 0 36 62"/>}
    <path d="M-150 -30Q-118 -4 -76 22"/>
  </g>
</g>;

// The small figures share the same pose coordinates, including the isolated head.
const King=({plain=false,look=0,shrug=0,raise=0,point=false,head=false})=><g {...pen}>
  {!plain&&<path fill={RED} d="M-69 -18Q-101 95 -171 193L62 173L49 -27Z"/>}
  {!head&&<path d={`M0 -22V161L-71 278M0 161L66 278M0 23L-95 ${101-59*shrug}L-148 ${125-141*shrug}M0 23`+
    (point?'L207 -92':`L100 ${104-62*shrug-85*raise}L148 ${125-141*shrug-204*raise}`)}/>}
  {raise>0&&<path d={`M148 ${125-204*raise}v${-44*raise}`} strokeWidth="9"/>}
  <circle cy="-123" r="119" fill="white"/>
  <g transform={`translate(${look*43} -122)`}>
    <path d="M-32 48H26" strokeWidth="8"/>
    {[-39,39].map(x=><circle key={x} cx={x} r="7" fill={INK}/>)}
  </g>
  {!plain&&<circle cx="-36" cy="8" r="19" fill={YELLOW}/>}
</g>;

const Treasure=()=>{
  const f=useCurrentFrame(), c=cues.Treasure;
  return <Board bg={navy}><Svg>
    <path fill="#545044" d="M806 0H1114L1530 824H390Z"/>
    <ellipse cx="960" cy="824" rx="570" ry="91" fill="#fff1b1"/>
    <path {...pen} fill={PAPER} d="M605 718H1315V1090H605Z"/>
    <path {...pen} fill="white" d="M547 685H1373V758H547Z"/>
    <g transform="translate(960 451)"><Helmet/></g>
    <rect x="719" y="822" width="482" height="157" rx="7" {...pen} strokeWidth="7" fill={brass}/>
  </Svg>{f>=c.treasure&&<Label x={960} y={899} text="TREASURE" size={99}/>}</Board>;
};
const Heat=()=>{
  const f=useCurrentFrame(), c=cues.Heat, down=arrive(f,c.dying,17);
  return <Board bg={sand}><Svg>
    <g fill={INK} transform={`translate(960 ${716+110*down}) scale(1.65 ${1.4-.61*down})`}><Mule/>
      <path opacity={down} d="M-235 42Q-212 92 -66 102L-33 135H-246ZM24 41L228 108L244 135H51Z"/>
    </g>
    <path {...pen} d="M420 938Q925 929 1490 941"/>
    {[-1,1].map(side=><g key={side} transform={`translate(${960+side*554} 246) scale(${-side*arrive(f,c.heat,c.heat-c.of)} ${arrive(f,c.heat,c.heat-c.of)})`}>
      <path {...pen} strokeWidth="56" d="M-157 -127Q-214 -18 -132 -19Q-49 -19 -110 121M-6 -138Q-60 -31 19 -32Q105 -32 44 110"/>
    </g>)}
  </Svg>{f>=c.heat&&<Label text="HEAT" x={960} y={280} size={332} color={RED}/>}</Board>;
};
const Chart=()=>{
  const f=useCurrentFrame(), c=cues.Chart, top=715-447*ramp(f,c.heat,c.peak);
  return <Board><Svg><g {...pen}>
    <path fill={RED} d={`M339 747L349 ${top}l344 -5L700 747Z`}/>
    <path d="M231 165L223 747Q935 752 1732 743M985 731H1230M1412 732H1651"/>
    <g transform="translate(536 932) scale(.57)" fill={INK}><Mule/></g>
    <g transform="translate(1106 901) scale(.77)"><Shield/></g>
    <g transform="translate(1530 924) scale(.68)"><Sole/></g>
  </g></Svg>{f>=c.heat&&<Label text="HEAT" x={960} y={131} size={176}/>}</Board>;
};
const Far=()=>{
  const f=useCurrentFrame(), c=cues.Far;
  return <Board><Svg><g transform={`translate(${90-180*ramp(f,0,c.stop)} 0)`}>
    {[177,1743].map(x=><path key={x} transform={`translate(${x} 540)`} fill={blue} d="M0 -162C-307 254 307 254 0 -162Z"/>)}
  </g></Svg>{f>=c.far&&<Label x={785} y={200} size={126} text="FAR"/>}
    {f>=c.apart&&<Label x={1085} y={200} size={126} text="APART"/>}</Board>;
};
const Same=()=>{
  const f=useCurrentFrame();
  return <Board><Svg>{[471,1449].map((x,i)=><g key={x} transform={`translate(${x} 300)`} {...pen}>
    <g transform="scale(.89)"><King plain={!i}/></g>
    <path d="M-187 396Q-24 146 187 396" strokeWidth="9"/>
    <path fill={wood} d="M-190 383L-241 307L-184 282L-141 358Q17 433 207 367L241 488Q44 607 -217 479Z"/>
    <path d="M-124 416L40 466L158 429M-212 351L-157 321M-168 453Q0 553 201 455" strokeWidth="8"/>
  </g>)}</Svg>{f>=cues.Same.same&&<Label x={960} y={480} text="SAME" color={RED} size={156}/>}</Board>;
};

const Balance=()=>{
  const f=useCurrentFrame(), c=cues.Balance, tilt=159*arrive(f,c.give,5);
  return <Board bg={PAPER}><Svg><g {...pen}>
    <path fill={wood} d="M733 942L854 300L965 942Z"/>
    <path strokeWidth="32" d={`M324 ${323+tilt}L1384 ${323-tilt}`}/>
    <circle cx="854" cy="323" r="37" fill={YELLOW}/>
    {[324,1384].map((x,i)=><g key={x} transform={`translate(${x} ${323+(i?-tilt:tilt)})`}>
      <path d="M-247 339L0 0L247 339"/>
      {i?[-1,0,1].map(j=><g key={j} transform={`translate(${j*112} ${j?276:206}) scale(.42)`}><Shield/></g>):
        [c.asks,c.his,c.army].map((at,j)=><path key={at} opacity={arrive(f,at)} transform={`translate(${(j-1)*117} ${316-362*(1-arrive(f,at))})`} fill={RED} d="M-22 -163H22V-73H51L0 0L-51 -73H-22Z"/>)}
      <path fill={brass} d="M-264 339H264L192 409H-192Z"/>
    </g>)}
    <g transform={`translate(1720 741) scale(${.78*arrive(f,c.he)})`}><King look={-1}/></g>
  </g></Svg>
    {f>=c.asks&&<Label x={324} y={819+tilt} text="ASKS" size={105} color={RED}/>}
    {f>=c.army&&<Label x={1384} y={819-tilt} text="ARMY" size={105}/>}
  </Board>;
};
const Sandals=()=>{
  const f=useCurrentFrame(), c=cues.Sandals;
  return <Board bg={PAPER}><Svg>
    {[c.walked,c.all,c.way,c.more,c.last].map((at,i)=><g key={at}
      transform={`translate(${960+(i%2?49:-49)} ${936-139*i-1160*(1-arrive(f,at,i>2?3:6))}) scale(${i%2?1.46:-1.46} 1.17) rotate(${i%2?3:-3})`}><Sole broken={i===1||i===3}/></g>)}
  </Svg>{f>=c.india&&<Label text="INDIA" x={960} y={149} size={210} color={RED}/>}</Board>;
};
const Overflow=()=>{
  const f=useCurrentFrame(), c=cues.Overflow;
  return <Board bg={sand}><Svg>
    <path {...pen} fill={sea} d="M-18 487Q979 598 1940 492V770Q1188 886 -18 748Z"/>
    {list(14).map(i=><g key={i} transform={`translate(${91+i%7*311+(i<7?-1:1)*175*ramp(f,c.bank,c.anyone)} ${i<7?157:398}) scale(.89)`}><Elephant/></g>)}
    <g transform={`translate(754 868) scale(${.71*arrive(f,c.alexander)})`}><King point look={1}/></g>
  </Svg></Board>;
};
const Clock=()=>{
  const f=useCurrentFrame();
  return <Board bg="#09090b"><Svg><g transform="translate(960 540)" {...pen} stroke={PAPER} strokeWidth="6">
    <circle r="104"/><path d="M-42 -22L0 0L55 11"/>
    <path stroke={RED} transform={`rotate(${f>=cues.Clock.tick?6:0})`} d="M0 12V-90"/>
  </g></Svg></Board>;
};
const Quiz=()=>{
  const f=useCurrentFrame(), c=cues.Quiz;
  return <Board bg={YELLOW}>
    <Label text="WHO CRACKS?" x={960} y={241} size={211} s={arrive(f,c.question)}/>
    <Svg><g {...pen}>
      {[252,1076].map(x=><rect key={x} x={x} y="608" width="175" height="175" rx="10" fill="white"/>)}
      <path d="M512 855L706 508L919 855Z" fill={PAPER}/><path d="M706 508V855M649 855L706 714L771 855" fill={INK}/>
      {[1374,1515,1656].map((x,i)=><g key={x} transform={`translate(${x} ${i===1?753:648}) scale(.71)`}><Shield/></g>)}
    </g><Draw d="M287 345L1650 134" p={arrive(f,c.nobody)} w={47} c={RED}/></Svg>
  </Board>;
};
const Unchecked=()=>{
  const f=useCurrentFrame();
  return <Board bg="black"><At x={960} y={540}><div style={{font:'190px/1.05 monospace',whiteSpace:'pre',color:'white',textAlign:'center'}}>
    {Object.entries(cues.Unchecked).map(([word,at],i)=><React.Fragment key={word}>
      {i===2?'\n':i?' ':''}<span style={{opacity:+(f>=at)}}>{word.toUpperCase()}</span>
    </React.Fragment>)}
  </div></At></Board>;
};
const Receipt=()=>{
  const f=useCurrentFrame(), c=cues.Receipt;
  return <Board bg="#9fc4bc"><Svg>
    <rect x="366" y="81" width="1188" height="105" fill={INK} rx="44"/>
    <path fill="white" d={`M442 133H1478V${800*arrive(f,c.dots,27)+133}${list(14).map(()=>'l-37 -28l-37 28').join('')}Z`}/>
  </Svg>
    <At x={960} y={272}><div style={{font:'bold 89px monospace',whiteSpace:'pre',clipPath:`inset(0 ${100*(1-arrive(f,c.line,10))}% 0 0)`}}>MULE ... EATEN</div></At>
    {list(3).map(i=><Label key={i} x={960} y={374+i*68} size={65} text="· · ·" s={arrive(f,c.dots-8+i*4,4)}/>)}
    <At x={960} y={718} r={-9} s={arrive(f,c.ate,4)}><div style={{border:`16px double ${RED}`,padding:'0 62px'}}><Marker color={RED} size={149}>ATE</Marker></div></At>
  </Board>;
};
const Freeze=()=>{
  const f=useCurrentFrame(), c=cues.Freeze;
  return <Board><Svg><g transform="translate(960 531) scale(1.23)">
    <King look={-arrive(f,c.first)+2*arrive(f,c.second)-arrive(f,c.shrug)}
      shrug={arrive(f,c.shrug)-arrive(f,c.rest)} raise={arrive(f,c.decide,9)}/>
  </g></Svg></Board>;
};
const Footnote=()=>{
  const f=useCurrentFrame();
  return <Board bg="#79766f"><Svg>
    <rect x="199" width="1522" height="1080" fill="#b6b1a3"/>
  </Svg><At x={960} y={1260-493*arrive(f,cues.Footnote.some,13)}>
    <div style={{background:PAPER,padding:'43px 100px',border:`9px solid ${INK}`}}><Marker size={146}>* SOME WRITERS</Marker></div>
  </At></Board>;
};
const Rewind=()=>{
  const f=useCurrentFrame(), c=cues.Rewind;
  if(f>=c.standing)return <Board bg={sand}><Svg><g transform="translate(960 540) scale(2.36)"><Shield/></g></Svg></Board>;
  return <Board bg={navy}><Svg><path d="M206 717H1714" stroke={PAPER} strokeWidth="19"/>
    <circle cx={1714-1508*ramp(f,c.back,c.standing-1)} cy="717" r="52" fill={RED}/>
    <path d="M688 397L945 237V557ZM953 397L1210 237V557Z" fill={PAPER}/>
  </Svg></Board>;
};
const Watching=()=>{
  const f=useCurrentFrame(), c=cues.Watching, p=arrive(f,c.told,5);
  return <Board><Svg>{list(5).map(i=><g key={i} transform={`translate(${232+i*364} 689) scale(1.16)`}>
    <Shield/><circle r="92" fill={PAPER}/>
    <circle cx="-35" r="13"/><circle cx="35" r="13"/>
  </g>)}
    <path transform={`translate(960 274) scale(${p})`} {...pen} fill={INK} d="M-184 -136H184Q229 -136 229 -86V72Q229 112 181 112H64L-16 191V112H-184Q-229 112 -229 65V-85Q-229 -136 -184 -136Z"/>
  </Svg><Label text="NO" x={960} y={257} size={170} s={p} color={PAPER}/></Board>;
};
const Aside=()=>{
  const f=useCurrentFrame(), c=cues.Aside, p=arrive(f,c.note,7);
  return <Board bg={navy}><At x={960} y={540} r={-7} s={1.5-.5*p} o={p}>
    <div style={{width:810,height:787,background:YELLOW,boxShadow:'18px 24px #090e15',borderTop:'105px solid #efbc34'}}>
      {f>=c.my&&<Label x={405} y={200} size={234} text="MY"/>}
      {f>=c.read&&<Label x={405} y={469} size={232} text="READ"/>}
    </div>
  </At></Board>;
};
const Verdict=()=>{
  const f=useCurrentFrame(), c=cues.Verdict;
  return <Board bg={PAPER}><AbsoluteFill style={{transform:`scale(${1+.06*Math.max(0,(f-c.skill)/(c.push-c.skill))})`}}>
    {[c.endurance,c.self,c.skill].map((at,i)=><At key={at} x={960} y={244+296*i}>
      <div style={{width:1270,height:245,borderBottom:'9px solid #bda988',textAlign:'center'}}>
        {f>=at&&<Marker size={190} color={i===2?RED:INK}>{['ENDURANCE','SELF-CONTROL','SKILL'][i]}</Marker>}
      </div>
    </At>)}
  </AbsoluteFill></Board>;
};
const Halter=()=>{
  const f=useCurrentFrame();
  return <Board><Svg><g transform="translate(733 529)" {...pen}>
    <path opacity={1-arrive(f,cues.Halter.mules,10)} stroke="#83796d" d="M-274 574L-311 -143L-447 -427Q-292 -411 -183 -237L-122 -469Q-37 -416 -33 -228Q116 -216 139 -69L419 216Q503 381 334 408L-32 283L-89 568M57 -47h16"/>
    <path fill={wood} d="M-152 -426H136Q160 -426 160 -408Q160 -390 136 -390H-152Z"/>
    {[
      'M-214 -96C-242 -210 -148 -322 -52 -414Q0 -452 52 -414C148 -322 242 -210 214 -96',
      'M-218 -70Q-282 60 -240 178',
      'M218 -70Q282 60 240 178',
      'M0 62C150 62 250 120 250 215C250 310 150 368 0 368C-150 368 -250 310 -250 215C-250 120 -150 62 0 62Z',
    ].map(d=><g key={d}>
      <path d={d} strokeWidth="63"/><path d={d} strokeWidth="38" stroke={wood}/>
    </g>)}
    <path d="M0 400C18 444 -18 482 4 520" strokeWidth="34"/><path d="M0 400C18 444 -18 482 4 520" strokeWidth="17" stroke={wood}/>
    <circle cx="-214" cy="-96" r="54" fill={brass}/><circle cx="-214" cy="-96" r="22" fill="white"/>
    <circle cx="214" cy="-96" r="54" fill={brass}/><circle cx="214" cy="-96" r="22" fill="white"/>
    <circle cx="-240" cy="178" r="30" fill={brass}/><circle cx="-240" cy="178" r="8" fill="white"/>
    <circle cx="240" cy="178" r="30" fill={brass}/><circle cx="240" cy="178" r="8" fill="white"/>
    <circle cx="0" cy="368" r="40" fill={brass}/><circle cx="0" cy="368" r="14" fill="white"/>
    <rect x="-196" y="-26" width="64" height="70" transform="rotate(-24 -164 9)" fill={brass}/>
  </g><g transform="translate(1734 1006) scale(1.42)"><King head look={-1}/></g></Svg></Board>;
};
const Cost=()=>{
  const f=useCurrentFrame(), c=cues.Cost;
  return <Board><Svg><g transform="translate(573 634) scale(1.48)"><Helmet/></g></Svg>
    <AbsoluteFill style={{transformOrigin:'685px 776px',transform:`rotate(${-124*(1-arrive(f,c.cost,24))-6}deg)`}}>
      <Svg><g {...pen}><path d="M685 776Q810 892 1102 694"/>
        <path fill={YELLOW} d="M1040 694L1226 446H1835V942H1226Z"/>
        <circle cx="1166" cy="694" r="31" fill="white"/>
      </g></Svg>
      {f>=c.cost&&<Label x={1520} y={579} text="COST" size={163}/>}
      {f>=c.drink&&<Label x={1520} y={789} text="A DRINK" color={RED} size={158}/>}
    </AbsoluteFill>
  </Board>;
};

export const interrupts:Record<string,React.FC>={Treasure,Heat,Chart,Far,Same,Balance,Sandals,Overflow,
  Clock,Quiz,Unchecked,Receipt,Freeze,Footnote,Rewind,Watching,Aside,Verdict,Halter,Cost};
