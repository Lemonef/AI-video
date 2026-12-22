import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Puppet, type PuppetProps} from '../../puppet';
import {
  Hall, Throne, NightStreet, HideRoom, Harbour, Office, Desk, Prison,
  DiningRoom, Couch, Forum, SenateDoor, SenateInside, OldPage,
} from '../rome';

export const romePages = 16;

const Page: React.FC<{frame:number}> = ({frame}) => {
  const person = (seed:string, props:Omit<PuppetProps,'seed'|'frame'>) =>
    <Puppet key={seed} frame={frame} seed={seed} {...props}/>;
  switch (frame) {
    case 0: return <><Hall/><Throne x={1420} y={640}/>
      {person('ruler',{x:1420,y:640,pose:'sit',costume:'king',hideShadow:true})}
      {person('visitor',{x:787,y:792,pose:'proud',costume:'officer'})}
    </>;
    case 1: return <><Hall dim/><Throne x={1420} y={640}/></>;
    case 2: return <NightStreet door={.6}/>;
    case 3: return <HideRoom door={0}/>;
    case 4: return <HideRoom door={1}/>;
    case 5: return <Harbour ships={0}/>;
    case 6: return <><Harbour ships={5}/>
      {person('lookout',{x:1397,y:703,scale:.63,pose:'point',facing:-1})}
      {person('sailor',{x:1671,y:732,scale:.77,pose:'lookUp'})}
      {person('officer',{x:1203,y:861,scale:.95,costume:'officer',pose:'folded'})}
      {person('porter',{x:1478,y:942,pose:'shrug',facing:-1})}
    </>;
    case 7: return <><Office/>
      {person('governor',{x:960,y:776,costume:'officer',pose:'proud'})}
      <Desk x={960} y={800}/>
    </>;
    case 8: return <Prison/>;
    case 9: return <><DiningRoom/>
      <Couch x={388} y={815}/><Couch x={950} y={805}/><Couch x={1510} y={815} facing={-1}/>
      {person('host',{x:388,y:815,pose:'sit',costume:'officer',hideShadow:true})}
      {person('guest',{x:1510,y:815,pose:'sit',costume:'elder',facing:-1,hideShadow:true})}
    </>;
    case 10: return <><Forum/>
      {person('citizen',{x:713,y:897,scale:1.3,pose:'present',costume:'elder'})}
      {person('passing',{x:1066,y:915,scale:1.3,pose:'folded',facing:-1})}
    </>;
    case 11: return <><SenateDoor/>
      {person('left guard',{x:543,y:819,pose:'folded'})}
      {person('right guard',{x:1377,y:819,pose:'folded',facing:-1})}
    </>;
    case 12: return <SenateDoor open={.5}/>;
    case 13: return <><SenateInside open={.1}/>
      {[1,-1].flatMap(side => [[348,643,.59],[537,659,.64],[412,797,.84],[628,832,.9]]
        .map(([x,y,scale],i) => person(`senator ${side} ${i}`,{
          x:side===1 ? x : 1920-x, y, scale, facing:side===1 ? 1 : -1,
          costume:'elder', pose:i===2 ? 'ready' : 'folded',
        })))}
    </>;
    case 14: return <SenateInside open={.7}/>;
    case 15: return <OldPage/>;
    default: return null;
  }
};

export const RomeSheet: React.FC = () => {
  const frame = useCurrentFrame();
  return <svg viewBox="0 0 1920 1080" width="1920" height="1080">
    <Page frame={frame}/>
  </svg>;
};
