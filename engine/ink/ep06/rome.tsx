import React from 'react';
import {edge, ink} from '../puppet';

export {Throne, Desk, Couch} from './rome-props';
export {Harbour, Forum} from './rome-city';

const fine = {...edge, strokeWidth: 3};
const openness = (value: number) => Math.max(0, Math.min(1, value));

const Floor: React.FC<{y:number; fill:string; seams:string}> = ({y,fill,seams}) => <>
  <rect y={y} width="1920" height={1080-y} fill={fill}/>
  <path fill="none" stroke={seams} strokeWidth="4" d={`M0 ${y}H1920M0 ${y+63}H1920M0 ${y+157}H1920M0 ${y+284}H1920M210 1080L538 ${y}M735 1080L824 ${y}M1265 1080L1149 ${y}M1780 1080L1468 ${y}`}/>
</>;

const Column: React.FC<{x:number; dim:boolean}> = ({x,dim}) =>
  <g transform={`translate(${x} 0)`}>
    <path {...edge} fill={dim ? ink.blueGrey : ink.marble} d="M-51 153H51L64 651H-64Z"/>
    <path fill={dim ? ink.blueGreyShade : ink.marbleShade} d="M27 155H50L62 649H26Z"/>
    <path fill="none" stroke={dim ? ink.blueGreyShade : ink.marbleShade} strokeWidth="5" d="M-30 184L-38 623M-8 184L-10 623"/>
    <path {...edge} fill={dim ? ink.blueGrey : ink.marble} d="M-80 121H80V144H61L53 164H-53L-61 144H-80ZM-69 635H69V653H82V681H-82V653H-69Z"/>
  </g>;

const Brazier: React.FC<{x:number; y:number; dim:boolean}> = ({x,y,dim}) =>
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy="3" rx="60" ry="12" fill={dim ? ink.blueGreyShade : ink.shadow}/>
    <path {...edge} fill={ink.bronzeShade} d="M-18-81H18L13-23L43-10V0H-43V-10L-13-23Z"/>
    <path {...edge} fill={ink.bronze} d="M-61-113H61Q47-73 0-70Q-47-73-61-113Z"/>
    <path {...fine} fill={ink.fire} d="M-44-114Q-51-143-28-158Q-31-134-14-135Q-23-160 6-185Q-1-155 24-146Q33-148 34-161Q53-143 45-114Z"/>
    <path fill={ink.yellow} d="M-21-116Q-26-129-8-147Q-9-132 4-131Q15-133 16-141Q26-128 22-116Z"/>
    <path {...edge} fill={ink.bronzeShade} d="M-62-113H62V-105H-62Z"/>
  </g>;

/** Sulla's hall. Floor y = 700. Anchor the throne on the dais at (1420, 640). */
export const Hall: React.FC<{dim?:boolean}> = ({dim=false}) => <>
  <rect width="1920" height="1080" fill={dim ? ink.crimsonShade : ink.redShade}/>
  <path fill={dim ? ink.nightShade : ink.red} d="M0 0H1920V105H0Z"/>
  <path fill={dim ? ink.nightSky : ink.crimsonShade} d="M0 196H1920V280H0ZM0 610H1920V700H0Z"/>
  <path fill="none" stroke={ink.bronzeShade} strokeWidth="5" d="M0 203H1920M0 266H1920M0 620H1920"/>
  <path fill="none" stroke={ink.bronze} strokeWidth="4" d="M0 251h46v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48v-29h48v29h48"/>
  <Floor y={700} fill={dim ? ink.blueGrey : ink.ground} seams={dim ? ink.blueGreyShade : ink.groundShade}/>
  <path fill={dim ? ink.nightSky : ink.redShade} d="M1267 704H1514L1602 1080H1147Z"/>
  {[134,453,1054,1814].map(x => <Column key={x} x={x} dim={dim}/>)}
  <path {...edge} fill={dim ? ink.blueGrey : ink.marble} d="M1190 640L1240 599H1588L1650 640V663H1681V690H1713V722H1123V690H1156V663H1190Z"/>
  <path fill={dim ? ink.blueGreyShade : ink.marbleShade} d="M1193 641H1647V662H1193ZM1159 667H1678V688H1159ZM1127 694H1709V719H1127Z"/>
  <g transform="translate(1699 0)">
    <path {...edge} fill={ink.bronzeShade} d="M-6 590V271H6V590ZM-25 590H25V605H-25Z"/>
    <path {...edge} fill={ink.bronze} d="M-10 255Q-34 243-52 222L-73 196Q-46 204-23 207L-4 218L9 198Q20 185 33 199L47 207L29 211L19 220Q53 213 76 196Q63 232 23 248L27 264H-26Z"/>
    <path fill={ink.bronzeShade} d="M-53 215L-14 231L-8 248Q-38 240-53 215ZM22 234L58 217Q44 240 22 245Z"/>
  </g>
  <Brazier x={307} y={718} dim={dim}/><Brazier x={1736} y={738} dim={dim}/>
  {dim && <path fill={ink.tent} opacity=".22" d="M222 0H440L1177 732L694 854Z"/>}
</>;

// The visible width shrinks as the leaf turns, while its top and bottom recede
// into the opening. Mirror the coordinate system for the opposite hinge.
const DoorLeaf: React.FC<{
  x:number; top:number; width:number; height:number; open:number;
  facing:1|-1; bronze?:boolean; reverse?:boolean;
}> = ({x,top,width,height,open,facing,bronze=false,reverse=false}) => {
  const theta = openness(open) * Math.PI * .48;
  const projected = width * Math.cos(theta);
  const depth = Math.sin(theta) * (reverse ? -1 : 1);
  const inset = height * .065 * depth;
  const thickness = depth * 13;
  const fill = bronze ? ink.bronze : ink.wood;
  const shade = bronze ? ink.bronzeShade : ink.woodShade;
  return <g transform={`translate(${x} ${top}) scale(${facing} 1)`}>
    <path {...edge} fill={fill} d={`M0 0L${projected} ${inset}V${height-inset}L0 ${height}Z`}/>
    {thickness !== 0 && <path {...fine} fill={shade} d={`M${projected} ${inset}l${thickness} -3V${height-inset+3}l${-thickness} -3Z`}/>}
    {bronze ? [.11,.58].map(v => <path key={v} {...fine} fill={shade}
      d={`M${projected*.16} ${height*v}L${projected*.8} ${height*v+inset*.55}V${height*(v+.29)-inset*.4}L${projected*.16} ${height*(v+.29)}Z`}/>) :
      <path fill="none" stroke={shade} strokeWidth="4" d={[.25,.5,.75].map(v =>
        `M${projected*v} ${inset*v}V${height-inset*v}`).join(' ')}/>}
    {!bronze && <path {...fine} fill={shade} d={`M0 ${height*.21}L${projected} ${height*.21+inset*.55}v14L0 ${height*.21+14}ZM0 ${height*.78}L${projected} ${height*.78-inset*.55}v14L0 ${height*.78+14}Z`}/>}
    <ellipse {...fine} cx={projected*.84} cy={height*.48} rx={Math.max(2,12*Math.cos(theta))} ry="14"
      fill="none" stroke={bronze ? ink.outline : ink.marbleShade}/>
  </g>;
};

/** Narrow Roman street. Floor y = 740. The door around x = 1350 opens inward. */
export const NightStreet: React.FC<{frame?:number; door?:number}> = ({door=0}) => <>
  <rect width="1920" height="1080" fill={ink.nightSky}/>
  <path fill={ink.marble} d="M1023 63Q977 146 1061 177Q1012 189 983 147Q953 96 1023 63Z"/>
  <path fill={ink.blueGreyShade} d="M624 742V514H690V440L756 404L825 443V524H873V476H948V420L999 391L1062 425V492H1176V742Z"/>
  <path fill={ink.nightSky} d="M740 535h22v40h-22ZM982 494h26v41h-26Z"/>
  <path {...edge} fill={ink.blueShade} d="M0 0H679L585 721L0 861Z"/>
  <path fill={ink.nightSky} d="M0 0H116L178 822L0 862Z"/>
  <path {...edge} fill={ink.blueGreyShade} d="M1920 0H1191L1236 724L1920 849Z"/>
  <path fill={ink.nightSky} d="M1789 0H1920V850L1759 817Z"/>
  <path {...fine} fill={ink.nightSky} d="M313 204L470 237L457 414L310 396Z"/>
  <path {...fine} fill={ink.blueGrey} d="M323 218L391 232L384 397L323 387ZM400 234L457 245L446 405L393 398Z"/>
  <path fill="none" stroke={ink.nightSky} strokeWidth="4" d="M326 263l62 13m-63 39 61 10m16-45 52 12m-55 35 51 9"/>
  <path {...fine} fill="none" d="M470 217Q880 311 1295 197"/>
  <path {...fine} fill={ink.whiteShade} d="M657 251Q712 261 767 263L755 336L662 327Z"/>
  <path {...fine} fill={ink.blueGrey} d="M795 264H834L835 344L806 343Z"/>
  <path {...fine} fill={ink.marbleShade} d="M863 264L891 262L909 274L902 288L890 283L895 329L859 331L861 285L846 295L839 281Z"/>
  <Floor y={740} fill={ink.blueGreyShade} seams={ink.blueGrey}/>
  <path {...edge} fill={ink.blueGrey} d="M0 650L309 624L532 665V701L0 758Z"/>
  <path {...edge} fill={ink.blueShade} d="M0 678L311 650L532 667V775L0 890Z"/>
  <path fill={ink.outline} d="M121 643Q125 629 142 628Q144 612 156 606L155 590L170 598L186 589L185 608Q202 621 189 639L198 647H128Z"/>
  <path {...edge} fill="none" d="M139 637Q104 650 91 628Q82 611 101 605"/>
  <path {...edge} fill={ink.stoneShade} d="M1284 747V413L1450 420V747Z"/>
  <path fill={ink.outline} d="M1297 745V430L1439 435V745Z"/>
  <DoorLeaf x={1297} top={432} width={142} height={313} open={door} facing={1}/>
  <path {...fine} fill={ink.stone} d="M1280 745H1456L1473 761H1265Z"/>
  <path fill="none" stroke={ink.blueGrey} strokeWidth="4" d="M1558 508h74v25h49m-53 81h84m-179 62h81"/>
  <path {...fine} fill={ink.blueShade} d="M1539 212L1743 194V224L1539 240Z"/>
  <path {...fine} fill={ink.nightSky} d="M1577 138L1698 125V198L1577 210Z"/>
  <path fill="none" stroke={ink.blueGrey} strokeWidth="4" d="M1591 151L1683 141M1591 173L1683 163M1591 194L1683 185"/>
</>;

/** Small bedroom. Bed centered at x = 500, mattress top at y = 700. Door centered at x = 1450. */
export const HideRoom: React.FC<{frame?:number; door?:number}> = ({door=0}) => {
  const light = openness(door);
  return <>
    <rect width="1920" height="1080" fill={ink.nightSky}/>
    <path fill={ink.nightShade} d="M0 0H1920V138H0ZM0 0H57V1080H0ZM1851 0H1920V1080H1851Z"/>
    <path fill={ink.blueGreyShade} d="M0 137H1848L1800 158H74ZM70 445L173 427L218 456L277 454L258 481L327 489L276 499L237 484L246 468L209 471L169 448Z"/>
    <Floor y={782} fill={ink.blueGreyShade} seams={ink.blueGrey}/>
    <circle cx="395" cy="444" r="157" fill={ink.blueGreyShade}/>
    <circle cx="395" cy="444" r="99" fill={ink.blueGrey}/>
    <path {...fine} fill={ink.wood} d="M318 483H476V499H444L429 525H418V499H342L328 525H318Z"/>
    <path {...edge} fill={ink.bronze} d="M365 468Q380 448 400 455L427 448L421 464Q415 483 389 482Q367 481 365 468Z"/>
    <path {...fine} fill={ink.fire} d="M405 450Q393 439 412 419Q407 432 420 438Q425 449 413 452Z"/>
    <ellipse cx="499" cy="827" rx="271" ry="25" fill={ink.nightSky}/>
    <path {...edge} fill={ink.woodShade} d="M254 652H272V775H729V827H709V792H278V827H257Z"/>
    <path {...edge} fill={ink.tentShade} d="M267 717L314 690H680L730 717V750H267Z"/>
    <path {...fine} fill={ink.whiteShade} d="M293 716Q315 693 383 701L415 718Q358 730 293 716Z"/>
    <path {...edge} fill={ink.blueGrey} d="M429 695H677L730 718V791L663 784L636 795L584 786L515 798L424 785V723Z"/>
    <path fill={ink.blueGreyShade} d="M428 725H728V788L664 781L635 790L584 783L515 793L428 781Z"/>
    <path {...edge} fill={ink.woodShade} d="M1317 784V377H1583V784Z"/>
    <path fill={ink.outline} d="M1334 782V396H1566V782Z"/>
    {light>0 && <path fill={ink.dusk} d={`M1566 419h${-217*light}V782L${1566-630*light} 1080H${1566+93*light}L1566 782Z`}/>}
    <DoorLeaf x={1334} top={396} width={232} height={386} open={light} facing={1}/>
    <path {...fine} fill="none" stroke={ink.blueGreyShade} d="M1647 343l-37 47 20 26-43 20m80 97h52v42h39"/>
  </>;
};

/** Governor's office. Floor y = 760. Anchor the desk at (960, 800). */
export const Office: React.FC<{frame?:number}> = () => <>
  <rect width="1920" height="1080" fill={ink.wood}/>
  <path fill={ink.woodShade} d="M0 0H1920V103H0ZM0 682H1920V760H0Z"/>
  <path {...fine} fill={ink.green} d="M617 167H1304V674H617Z"/>
  <path fill={ink.greenShade} d="M623 173H1298V198H649V666H623Z"/>
  <path fill="none" stroke={ink.bronzeShade} strokeWidth="4" d="M661 215H1257V630H661Z"/>
  <Floor y={760} fill={ink.ground} seams={ink.groundShade}/>
  <path {...edge} fill={ink.woodShade} d="M132 211H535V609H132Z"/>
  <path {...fine} fill={ink.wood} d="M113 199H554V225H113ZM128 368H540V386H128ZM128 513H540V532H128ZM111 604H555V627H111Z"/>
  {[[160,368,-12],[211,368,5],[264,368,-5],[366,368,11],[422,368,4],
    [168,513,6],[219,513,11],[312,513,-13],[383,513,-5],[447,513,10]].map(([x,y,r],i) =>
    <g key={x*1000+y} transform={`translate(${x} ${y}) rotate(${r})`}>
      <path {...fine} fill={i%3===0 ? ink.tentShade : ink.tent} d="M-15-6V-92Q-4-103 15-94V-5Q0 3-15-6Z"/>
      <ellipse {...fine} cx="0" cy="-94" rx="15" ry="6" fill={ink.marbleShade}/>
      <path stroke={ink.redShade} strokeWidth="5" d="M-14-45H14"/>
    </g>)}
  <path {...edge} fill={ink.bronze} d="M1421 135H1920V150H1421Z"/>
  <path {...edge} fill={ink.green} d="M1450 145H1920V732Q1799 702 1647 740Q1599 652 1693 404Q1544 330 1450 145Z"/>
  <path fill={ink.greenShade} d="M1505 148H1549Q1617 308 1725 394Q1674 521 1667 721L1649 734Q1600 644 1692 404Q1551 330 1505 148ZM1796 148H1840Q1788 370 1799 710L1766 712Q1753 452 1796 148Z"/>
  <path {...fine} fill={ink.bronze} d="M1684 390Q1813 427 1920 385V403Q1788 448 1680 408Z"/>
  <g transform="translate(1514 761)">
    <ellipse rx="93" ry="14" fill={ink.shadow}/>
    <path {...edge} fill={ink.marbleShade} d="M-65 0V-17H-48V-142H-64V-165H64V-142H48V-17H65V0Z"/>
    <path fill={ink.marble} d="M-45-140H22V-20H-45Z"/>
    <path {...edge} fill={ink.marble} d="M-53-165Q-46-197-17-204L-17-220Q-43-242-36-281Q-31-314 0-313Q35-315 38-284L45-262L33-255Q32-224 14-218L17-204Q49-198 57-165Z"/>
    <path fill={ink.marbleShade} d="M20-299Q47-286 33-255Q32-224 14-218L17-204Q49-198 57-165H35Q27-190 4-197L1-220Q22-229 20-299Z"/>
    <path {...fine} fill="none" d="M-24-276q7-9 16-5m14 0q9-5 16 4"/>
    <circle cx="-16" cy="-265" r="4" fill={ink.outline}/><circle cx="14" cy="-265" r="4" fill={ink.outline}/>
    <ellipse cy="-240" rx="9" ry="12" fill={ink.stoneShade}/>
  </g>
</>;

/** Evening prison entrance, centred barred doorway, floor y = 780. */
export const Prison: React.FC<{frame?:number}> = () => <>
  <rect width="1920" height="1080" fill={ink.dusk}/>
  <path fill={ink.duskShade} d="M0 132Q134 61 252 117Q358 91 518 147H0ZM1310 75Q1553 12 1723 90H1310Z"/>
  <path {...edge} fill={ink.stone} d="M0 156H637V136H807V150H1113V126H1264V153H1920V784H0Z"/>
  <path fill={ink.stoneShade} d="M0 156H637V136H807V150H1113V126H1264V153H1920V181H0Z"/>
  <path fill="none" stroke={ink.stoneShade} strokeWidth="5"
    d="M0 300H1920M0 453H1920M0 608H1920M282 180V300M584 180V300M1080 155V300M1465 180V300M1721 180V300M179 300V453M488 300V453M1297 300V453M1591 300V453M317 453V608M617 453V608M1437 453V608M1782 453V608M173 608V783M514 608V783M1285 608V783M1591 608V783"/>
  <Floor y={780} fill={ink.stone} seams={ink.stoneShade}/>
  <path {...edge} fill={ink.marbleShade} d="M722 780V435Q722 247 960 247Q1198 247 1198 435V780Z"/>
  <path {...edge} fill={ink.nightShade} d="M764 780V442Q764 291 960 291Q1156 291 1156 442V780Z"/>
  <path fill={ink.nightSky} d="M782 779V459Q782 347 879 315V779Z"/>
  <path {...fine} fill="none" stroke={ink.stoneShade} d="M724 446h39m-19-96 46 23m25-88 28 41m117-78v42m145-5-29 41m99 19-47 30m30 71h39M724 616h39m395 0h39"/>
  <path {...edge} fill={ink.stoneShade} d="M808 779V363L824 348V779ZM878 779V312L895 306V779ZM950 779V296H969V779ZM1024 779V305L1042 312V779ZM1095 779V347L1113 363V779ZM768 432H1152V449H768ZM767 647H1153V664H767Z"/>
  <ellipse {...fine} cx="1005" cy="656" rx="16" ry="12" fill={ink.bronzeShade}/>
  <path {...edge} fill={ink.woodShade} d="M532 493L552 487L532 566H515Z"/>
  <path {...fine} fill={ink.fire} d="M531 493Q510 481 531 455Q538 446 533 433Q558 443 561 464Q575 458 573 448Q583 482 552 493Z"/>
  <path fill={ink.yellow} d="M538 487Q532 476 546 460Q548 471 558 473L553 488Z"/>
  <circle {...edge} cx="1391" cy="591" r="16" fill={ink.stoneShade}/>
  {[0,1,2,3,4,5,6].map(i => <ellipse key={i} {...fine} fill="none" cx={1391+i*9} cy={609+i*15}
    rx={i%2 ? 5 : 9} ry="13" transform={`rotate(${-15+i*8} ${1391+i*9} ${609+i*15})`}/>)}
</>;

/** Roman dining room. Floor y = 740. Couch anchors at (388, 815), (950, 805), and (1510, 815). */
export const DiningRoom: React.FC<{frame?:number}> = () => <>
  <rect width="1920" height="1080" fill={ink.crimson}/>
  <path fill={ink.crimsonShade} d="M0 0H1920V104H0ZM0 622H1920V740H0Z"/>
  <path fill="none" stroke={ink.bronze} strokeWidth="7" d="M0 106H1920M0 619H1920M0 677H1920"/>
  {[108,1812].map(x => <g key={x} transform={`translate(${x} 0)`}>
    <path {...edge} fill={ink.bronzeShade} d="M-37 139H37V715H-37Z"/>
    <path fill={ink.bronze} d="M-19 147H8V708H-19Z"/>
    <path {...edge} fill={ink.bronze} d="M-52 120H52V149H-52ZM-50 706H50V734H-50Z"/>
  </g>)}
  <path {...edge} fill={ink.bronze} d="M663 217H1257V482H663Z"/>
  <rect {...fine} x="683" y="236" width="554" height="227" fill={ink.skyShade}/>
  <path fill={ink.marble} d="M683 337L768 265L889 337L950 307L1007 337Z"/>
  <path fill={ink.sea} d="M683 336H1237V463H683Z"/>
  <path fill={ink.seaShade} d="M683 421Q799 391 922 426T1237 408V463H683Z"/>
  <g transform="translate(1101 377)">
    <path {...fine} fill={ink.woodShade} d="M-57-15Q0-4 59-19L40 9H-42Z"/>
    <path {...fine} fill="none" d="M-3-12V-78"/>
    <path {...fine} fill={ink.tent} d="M-33-62H29Q19-43 27-26H-32Q-22-44-33-62Z"/>
    <path fill={ink.outline} d="M-2-78h34l-9 8H-2Z"/>
  </g>
  <path fill="none" stroke={ink.greenShade} strokeWidth="10" d="M144 138Q335 282 533 138Q743 257 958 136Q1173 257 1387 138Q1586 282 1775 138"/>
  {[144,533,958,1387,1775].map(x => <g key={x} transform={`translate(${x} 139)`}>
    <path {...fine} fill={ink.green} d="M0 5Q-44 9-55-16Q-17-25 0 5Q18-25 55-16Q44 9 0 5Z"/>
    <path {...fine} fill={ink.bronze} d="M-8 3H8L14 39L0 32L-14 39Z"/>
  </g>)}
  <Floor y={740} fill={ink.ground} seams={ink.groundShade}/>
  <path fill={ink.crimsonShade} d="M705 853H1210L1324 1040H593Z"/>
  <path fill={ink.crimson} d="M721 868H1196L1290 1020H625Z"/>
  <g transform="translate(956 979)">
    <ellipse rx="236" ry="23" fill={ink.crimsonShade}/>
    <path {...edge} fill={ink.woodShade} d="M-164-63H-143L-154-4H-174ZM143-63H164L174-4H154Z"/>
    <path {...edge} fill={ink.wood} d="M-216-68Q0-103 215-68V-53Q0-31-216-53Z"/>
    <path {...fine} fill={ink.bronze} d="M-69-84Q0-70 68-84L42-62H-42Z"/>
    <circle {...fine} cx="-30" cy="-88" r="15" fill={ink.red}/>
    <circle {...fine} cx="4" cy="-98" r="16" fill={ink.yellowShade}/>
    <circle {...fine} cx="31" cy="-89" r="15" fill={ink.green}/>
  </g>
</>;

const SenateWings: React.FC<{top:number; bottom:number; open:number; inside?:boolean}> = ({top,bottom,open,inside}) => <>
  <rect x="750" y={top} width="420" height={bottom-top} fill={inside && open>0 ? ink.dusk : ink.outline}/>
  <DoorLeaf x={750} top={top} width={210} height={bottom-top} open={open} facing={1} bronze reverse={inside}/>
  <DoorLeaf x={1170} top={top} width={210} height={bottom-top} open={open} facing={-1} bronze reverse={inside}/>
</>;

/** Senate exterior. The bronze double door spans x = 750 to 1170. */
export const SenateDoor: React.FC<{open?:number; frame?:number}> = ({open=0}) => <>
  <rect width="1920" height="1080" fill={ink.marble}/>
  <path {...edge} fill={ink.marbleShade} d="M166 54H1754L1759 89H161V54ZM213 106H1707V130H213Z"/>
  <path {...edge} fill={ink.purpleShade} d="M270 133H1650V791H270Z"/>
  <path fill={ink.purple} d="M284 354H1636V785H284Z"/>
  <path fill={ink.purpleShade} d="M285 734H1636V790H285Z"/>
  <path {...edge} fill={ink.marbleShade} d="M699 790V141H1221V790H1170V171H750V790Z"/>
  <SenateWings top={144} bottom={784} open={openness(open)}/>
  <path {...edge} fill={ink.marble} d="M255 784H1665L1738 828V852H1806V895H1876V943H1924V1085H-4V943H44V895H114V852H182V828Z"/>
  <path fill={ink.marbleShade} d="M184 829H1736V850H184ZM116 872H1804V894H116ZM47 917H1873V942H47ZM0 977H1920V1003H0Z"/>
  {[207,1713].map(x => <g key={x} transform={`translate(${x} 0)`}>
    <path {...edge} fill={ink.marble} d="M-50 146H50L61 765H-61Z"/>
    <path fill={ink.marbleShade} d="M24 147H49L59 762H24Z"/>
    <path {...edge} fill={ink.marble} d="M-72 129H72V157H-72ZM-67 755H67V775H79V800H-79V775H-67Z"/>
  </g>)}
</>;

/** Senate interior. Floor y = 780. Side staging spans x = 300–700 and 1220–1620. */
export const SenateInside: React.FC<{open?:number; frame?:number}> = ({open=0}) => {
  const spread = 210 * (1-Math.cos(openness(open)*Math.PI*.48));
  return <>
    <rect width="1920" height="1080" fill={ink.nightShade}/>
    <path fill={ink.blueGreyShade} d="M98 233H723V781H48ZM1197 233H1822L1872 781H1197Z"/>
    <path fill={ink.nightSky} d="M90 276H723V780H49ZM1197 276H1830L1872 780H1197Z"/>
    <path fill={ink.blueGreyShade} d="M0 780H1920V1080H0Z"/>
    {spread>0 && <path fill={ink.dusk} d={`M${960-spread} 779H${960+spread}L${960+spread*2.3} 1080H${960-spread*2.3}Z`}/>}
    <path {...edge} fill={ink.blueGreyShade} d="M721 780V122H1199V780H1171V146H749V780Z"/>
    <SenateWings top={140} bottom={780} open={openness(open)} inside/>
    {[1,-1].map(side => <g key={side} transform={side===1 ? undefined : 'translate(1920 0) scale(-1 1)'}>
      <path {...fine} stroke={ink.blueGreyShade} fill={ink.nightSky} d="M0 648L642 590V630L0 709ZM0 726L673 654V698L0 796ZM0 814L706 719V765L0 913Z"/>
      <path fill={ink.blueGreyShade} d="M0 648L642 590V600L0 663ZM0 726L673 654V664L0 742ZM0 814L706 719V728L0 831Z"/>
      <path fill={ink.nightShade} d="M0 0H92L57 776H0Z"/>
    </g>)}
  </>;
};

/** Worn parchment with a clear central drawing area. Children overlay the page. */
export const OldPage: React.FC<{children?: React.ReactNode}> = ({children}) => <>
  <rect width="1920" height="1080" fill={ink.woodShade}/>
  <path fill={ink.darkHairShade} d="M0 153H1920V167H0ZM0 942H1920V957H0Z"/>
  <path fill={ink.darkHairShade} d="M124 153L326 86L1104 79L1723 117L1842 271L1817 923L1651 1008L891 1026L161 982Z"/>
  <path {...edge} fill={ink.groundShade} d="M117 148L248 123L271 140L289 115L559 82L913 93L1130 68L1311 94L1650 91L1797 151L1780 193L1823 222L1810 444L1839 659L1812 677L1831 701L1794 899L1748 930L1743 959L1518 993L1343 979L1314 1007L1012 996L758 1014L426 985L154 967L161 934L117 920L101 725L125 702L104 667L120 462L91 251L125 218Z"/>
  <path fill={ink.tent} d="M142 165L250 142L273 161L299 138L562 109L918 119L1131 91L1308 119L1644 113L1770 164L1756 203L1795 233L1786 447L1811 644L1782 674L1805 709L1770 885L1725 911L1718 939L1510 970L1335 955L1304 982L1010 969L759 987L427 960L178 944L186 923L144 901L129 740L153 707L129 662L148 460L119 257L154 225Z"/>
  <path fill="none" stroke={ink.red} strokeWidth="4" d="M365 144L375 949"/>
  <path fill="none" stroke={ink.stone} strokeWidth="5" strokeLinecap="round" d="M185 233h38m17 0h54m-104 38h77m14 0h39m-127 38h38m15 0h48m-98 38h75m-67 443h29m19 0h42m-88 39h72m10 0h23m-109 41h59m24 0h30M1584 241h39m15 0h65m-119 38h88m12 0h30m-132 37h40m12 0h42m-86 441h79m14 0h45m-136 38h30m15 0h73m-117 40h57m18 0h42m-116 38h81"/>
  {children}
</>;
