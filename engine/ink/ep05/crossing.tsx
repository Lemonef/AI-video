import React from 'react';
import {useCurrentFrame} from 'remotion';
import {At, Draw, INK, PAPER, Pic, RED, Svg, YELLOW, pop, t} from '../compositions/BuildCardProof';
import {Board, Label, list, move, pen, sand, sea, wood} from './journey';
import {Shield} from './cards';

const navy='#12213c', blue='#1593ce';
const Silence=()=> <Board bg="black">{null}</Board>;

// All cues below are relative to the printed cut, from vo/words.json.
const March=()=>{
  const f=useCurrentFrame();
  return <Board bg={navy}><Svg>
    {list(15).map(i=><g key={i} transform={`translate(${i*115-720+f*4} ${670+Math.sin(i*.33)*115}) rotate(-12)`}>
      <path stroke="white" strokeWidth="46" strokeLinecap="round" d="M-19 0H19"/>
    </g>)}
    <circle cx="1650" cy="420" r={88+35*move(f,3.1,3.4)} fill={sea}/>
    <circle cx="1650" cy="420" r={160+move(f,3,4)*90} stroke={sea} strokeWidth="10" fill="none" opacity={move(f,3,3.2)}/>
  </Svg><Label x={678} y={263} size={176} text="DOESN’T STOP" color="white" s={pop(f,17)}/></Board>;
};

const Tracks=()=>{
  const f=useCurrentFrame();
  return <Board bg={sand}><Svg>
    {list(3).map(j=><g key={j} opacity={j===2?1-move(f,1.6,2.6):1}>
      {list(j===0?17:8).map(i=><g key={i} opacity={j===1?move(f,i*.09,i*.09+.15):1}
        transform={`translate(${65+i*112} ${235+(i%2)*64+(j===1?500-58*i:j===2?520+i*29:0)}) rotate(${j===1?-31:j===2?13:0})`}>
        <ellipse rx="30" ry="21" fill={INK}/><circle cx="-52" r="14" fill={INK}/>
      </g>)}
    </g>)}
  </Svg><Label x={1390} y={603} text="MOST" size={175} s={pop(f,48)}/>
    <Label x={1390} y={830} text="NEVER DO" size={155} color={RED} s={pop(f,60)}/></Board>;
};

const Cup=({level}:{level:number})=><g {...pen} strokeWidth="24">
  <path fill={sea} d={`M${-260-106*level} ${292-584*level}H${260+106*level}L260 292H-260Z`} stroke="none"/>
  <path d="M-370 -310L-260 300H260L370 -310M-407 -310H407"/>
</g>;
const Brim=()=>{
  const f=useCurrentFrame();
  return <Board><Svg><g transform="translate(540 552) scale(1.11)"><Cup level={.12+.88*move(f,0,.78)}/></g></Svg>
    <Label x={1430} y={343} text="SO FAST" size={167}/>
    <Label x={1430} y={674} text="KILLS" size={220} color={RED} s={pop(f,27)}/></Board>;
};
const Tent=()=> <g {...pen}><path d="M-360 180L-90 -200H88L360 180Z" fill={sand}/>
  <path d="M-360 180L-90 -200L138 180Z" fill={YELLOW}/><path d="M-192 180L-90 -97L10 180Z" fill={navy}/></g>;
const Camp=()=>{
  const f=useCurrentFrame();
  return <Board bg={PAPER}><Svg>
    <ellipse cx="1940" cy="620" rx="435" ry="394" fill={sea} stroke={INK} strokeWidth="16"/>
    <g transform={`translate(${-80+549*move(f,0,1.08)} 618)`}><Tent/></g>
    <path d="M900 620H1420M900 560V680M1420 560V680" {...pen} stroke={RED} opacity={move(f,1.1,1.3)}/>
  </Svg><Label x={1060} y={250} size={149} text="WELL SHORT" s={pop(f,25)}/></Board>;
};
const Drop=()=>{
  const f=useCurrentFrame();
  return <Board><Svg>
    <g transform="translate(531 756) scale(.79)"><Cup level={0}/></g>
    <path {...pen} fill={blue} transform={`translate(0 ${move(f,2.15,3.4)*74})`} d="M531 34Q276 359 531 365Q786 359 531 34Z"/>
  </Svg><Label x={1380} y={365} size={218} text="WATER" color={blue} s={.85+.15*move(f,2.12,2.32)}/>
    <Label x={1380} y={693} size={158} text="CAN KILL" color={RED} s={pop(f,101)}/></Board>;
};
const Moon=()=>{
  const f=useCurrentFrame();
  return <Board bg={navy}><Svg>
    <circle cx="621" cy="460" r="385" fill={PAPER}/>
    <circle cx="783" cy="358" r="330" fill={navy}/>
    <path d="M0 714Q525 1030 1170 826T1920 888V1080H0Z" fill={INK}/>
    <g transform="translate(1450 700) scale(.46)"><Tent/></g>
  </Svg><Label x={1350} y={298} text="NIGHT" color={PAPER} size={207} s={pop(f,45)}/></Board>;
};
const River=()=>{
  const f=useCurrentFrame();
  return <Board bg={navy}><Svg>
    {list(7).map(i=><path key={i} d={`M-100 ${90+157*i}q420 -125 906 0t1200 -22`} fill="none" stroke="#354662" strokeWidth="13"/>)}
    <path d="M-200 727C660 770 1169 217 2120 381" fill="none" stroke={sea} strokeWidth={76+815*move(f,.57,1.27)}/>
  </Svg><Label x={960} y={532} size={244} text="RIVER" s={pop(f,30)}/></Board>;
};
const Tether=()=>{
  const f=useCurrentFrame();
  return <Board bg={PAPER}><Svg>
    <path d="M-80 505q330 325 656 0t656 0t656 0l110 -47" {...pen} stroke={wood} strokeWidth="26"/>
    {list(3).map(i=><g key={i} transform={`translate(${330+640*i} 660)`} opacity={1-move(f,.85+i*.22,1.45+i*.22)} {...pen}>
      <path d="M-185 -62L-211 133M-108 0L-46 151M84 -10L53 148M141 -44L185 129M-186 -80Q-255 -114 -265 23" strokeWidth="32"/>
      <path fill={wood} d="M-160 -158H62L117 -278L93 -395Q148 -388 162 -307L188 -395Q235 -380 206 -289L281 -174Q286 -107 175 -150L136 -28Q104 38 -161 6Q-241 -63 -160 -158Z"/>
      <circle cx="180" cy="-244" r="9" fill={INK}/>
      <rect x="-157" y="-223" width="202" height="180" rx="32" fill={sand}/><path d="M-58 -220V-45"/>
    </g>)}
  </Svg><Label x={960} y={129} size={146} text="PACK ANIMALS"/></Board>;
};
const Lost=()=>{
  const f=useCurrentFrame();
  return <Board bg={sand}><Svg>
    <path d="M-100 945Q603 845 765 555T1590 417" {...pen} strokeDasharray="21 63" strokeWidth="49" opacity={1-move(f,.43,1.42)}/>
    {[1330,1640].map(x=><g key={x} transform={`translate(${x} 323)`} {...pen}>
      <path fill={RED} d="M0 209Q-260 -92 0 -120Q260 -92 0 209Z"/><circle r="54" fill="white"/>
    </g>)}
  </Svg><Label x={652} y={310} size={190} text="GUIDES"/>
    <Label x={1140} y={745} size={330} text="LOST" color={RED} s={pop(f,41)}/></Board>;
};
const Left=()=>{
  const f=useCurrentFrame();
  return <Board><Svg>
    {list(4).map(i=><g key={i} transform={`translate(1540 ${178+i*239}) scale(.7)`}><Shield/></g>)}
    <path transform={`translate(856 540) scale(.89) rotate(${90*(1-move(f,1.05,1.91))})`} fill={RED} {...{stroke:INK,strokeWidth:18}}
      d="M-526 0L-46 -372V-143H456V143H-46V372Z"/>
  </Svg></Board>;
};
const Tack=()=>{
  const f=useCurrentFrame();
  return <Board bg={sand}><Svg>
    <Draw d="M1980 906Q1090 825 120 458" p={move(f,.29,2.92)} w={23}/>
    {list(3).map(i=><g key={i} transform={`translate(${1480-536*i} ${765-i*136}) rotate(${-20+i*28}) scale(${pop(f,t(3.07+i*.28))})`} {...pen}>
      <path d="M-137 -130C-260 278 260 278 137 -130H42C129 136 -129 136 -42 -130Z" fill={PAPER}/>
      {[-1,1].map(j=><circle key={j} cx={96*j} cy="-48" r="13" fill={INK}/>)}
    </g>)}
  </Svg><Label x={480} y={173} size={247} text="LEFT" color={RED} s={pop(f,8)}/>
    <Label x={1372} y={284} size={147} text="GIVE OUT" s={pop(f,102)}/></Board>;
};
const ReturnTrack=()=>{
  const f=useCurrentFrame();
  return <Board><Svg>
    {list(3).map(i=><g key={i} transform={`translate(297 ${216+320*i})`}><Shield/></g>)}
    <path d="M526 324H1450" {...pen} strokeDasharray="24 52" strokeWidth="28"/>
    <Draw d="M1450 324C1890 324 1890 758 1450 758H564" p={move(f,.54,1.58)} w={46} c={RED}/>
    <path d="M744 624L547 758L744 892" {...pen} stroke={RED} strokeWidth="46" opacity={move(f,1.5,1.63)}/>
  </Svg><Label x={1010} y={523} text="BACK" size={190} s={pop(f,24)}/></Board>;
};
const Total=()=>{
  const f=useCurrentFrame();
  return <Board bg={PAPER}><Svg>
    {list(20).map(i=><g key={i} opacity={1-move(f,.08+i*.065,.6+i*.065)} transform={`translate(${186+i%5*206} ${195+Math.floor(i/5)*228}) scale(.61)`}><Shield/></g>)}
  </Svg><Label x={1377} y={505} text="?" size={680} color={RED}/>
    <Label x={654} y={547} text="TOTAL" size={275} s={pop(f,59)}/></Board>;
};

const Scribe=({x,y,h}:{x:number;y:number;h:number})=><At x={x} y={y}>
  <Pic n="kid_stick" h={h}/><At x={h*.237} y={h*.66} r={-6}><Pic n="scroll" h={h*.41}/></At>
</At>;
const Source=()=>{
  const f=useCurrentFrame();
  return <Board bg={PAPER}><Scribe x={1480} y={548} h={836}/>
    <Label x={671} y={303} text="ARRIAN" size={247} color={RED} s={pop(f,29)}/>
    <Label x={671} y={587} text="PICKS" size={159} s={pop(f,42)}/>
    <Label x={671} y={821} text="HELMET" size={156} s={pop(f,71)}/>
  </Board>;
};
const Verdict=()=>{
  const f=useCurrentFrame();
  return <Board><Scribe x={385} y={560} h={758}/>
    <Label x={1215} y={205} text="ARRIAN’S" size={194} s={pop(f,11)}/>
    <Label x={1215} y={448} text="VERDICT" size={197} color={RED} s={pop(f,33)}/>
    <Svg>{list(3).map(i=><g key={i} transform={`translate(${871+i*342} 788) scale(${pop(f,50+i*3)})`}>
      <circle fill={YELLOW} r="133" {...{stroke:INK,strokeWidth:15}}/>
      {list(i+1).map(j=><path key={j} transform={`translate(${(j-i/2)*53} 0)`} d="M-9 59L9 -59" {...pen} strokeWidth="26"/>)}
    </g>)}</Svg>
  </Board>;
};
const EndScreen=()=> <Board bg={navy}>
  <Svg><g transform="translate(485 369) scale(1.58)"><Shield/></g></Svg>
  <Label x={485} y={795} text="Pastly Life" color={PAPER} size={132}/>
</Board>;

export const crossing:Record<string,React.FC>={March,Tracks,Brim,Camp,Drop,Silence,Moon,River,
  Tether,Lost,Left,Tack,ReturnTrack,Total,Source,Verdict,EndScreen};

