import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ink, poses, Puppet, type Pose} from '../../puppet';
import {Beach, BeachClose, BossChair, Campfire, Chest, Deck, Hold, RowBoat, Sea, Seat, Ship, Silver, type Time} from '../island';

export const islandPages = 15;
const times: Time[] = ['day', 'evening', 'night'];
const kinds = ['merchant', 'pirate', 'war'] as const;
const seats = ['log', 'crate', 'barrel'] as const;
const items = ['cup', 'knife', 'scroll', 'bread', 'fish', 'coin', 'spoon', 'tray', 'lantern', 'drumstick'] as const;
const displayPose: Pose = {...poses.idle, rightArm: [[32,-214],[65,-162],[110,-170]], openRightHand: false};

export const IslandSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const time = times[frame%3];
  return <svg viewBox="0 0 1920 1080" width="1920" height="1080">
    {frame < 3 && <>
      <Beach time={time} frame={frame} ship tents/>
      <Puppet x={891} y={700} scale={.7} frame={frame} seed="far"/>
      <Puppet x={1140} y={820} scale={.9} frame={frame} seed="middle" facing={-1}/>
      <Puppet x={655} y={1000} scale={1.2} frame={frame} seed="near"/>
      <Campfire x={1348} y={957} frame={frame}/>
    </>}
    {frame >= 3 && frame <= 5 && <>
      <BeachClose time={time} frame={frame}/>
      <Puppet x={990} y={1315} scale={2.6} frame={frame} seed="bust" detail="bust"/>
    </>}
    {frame >= 6 && frame <= 8 && <>
      <Deck time={time} frame={frame} ship={kinds[frame-6]}/>
      <Puppet x={994} y={985} scale={1.44} frame={frame} seed="deck"/>
    </>}
    {frame === 9 && <>
      <Sea frame={frame}/>
      <Ship x={357} y={578} kind="merchant" scale={.68} frame={frame}/>
      <Ship x={1000} y={654} kind="pirate" scale={.68} frame={frame}/>
      <Ship x={1569} y={513} kind="war" scale={.67} facing={-1} frame={frame}/>
      <RowBoat x={1260} y={917} scale={1.27} frame={frame}>
        <Puppet x={-56} y={-10} scale={.53} frame={frame} seed="row-left" pose="sit" hideShadow/>
        <Puppet x={46} y={-12} scale={.53} frame={frame} seed="row-right" pose="sit" hideShadow facing={-1}/>
      </RowBoat>
    </>}
    {frame === 10 && <>
      <Sea time="night" frame={frame} horizon={452}/>
      <Ship x={540} y={786} kind="war" scale={.98} frame={frame} time="night" lit/>
      <Ship x={1400} y={613} kind="war" scale={.73} frame={frame} time="night" lit facing={-1}/>
    </>}
    {frame === 11 && <>
      <rect width="1920" height="1080" fill={ink.tent}/>
      <rect y="773" width="1920" height="307" fill={ink.ground}/>
      <BossChair x={318} y={854} scale={1.65} part="back"/>
      <Puppet x={318} y={854} scale={1.65} pose="sit" frame={frame} seed="boss" hideShadow/>
      <BossChair x={318} y={854} scale={1.65} part="front"/>
      {seats.map((kind,i) => <React.Fragment key={kind}>
        <Seat x={787+i*379} y={854} scale={1.43} kind={kind}/>
        <Puppet x={787+i*379} y={854} scale={1.43} pose="sit" frame={frame} seed={kind} hideShadow/>
      </React.Fragment>)}
    </>}
    {frame === 12 && <>
      <rect width="1920" height="1080" fill={ink.tent}/>
      <rect y="655" width="1920" height="425" fill={ink.ground}/>
      <Campfire x={239} y={760} scale={1.82} frame={frame}/>
      <Chest x={650} y={760} scale={1.67}/>
      <Chest x={1054} y={760} scale={1.67} open={1}/>
      <Silver x={1573} y={760} scale={1.64}/>
    </>}
    {frame >= 13 && <>
      <rect width="1920" height="1080" fill={ink.tent}/>
      <rect y="816" width="1920" height="264" fill={ink.ground}/>
      {items.slice((frame-13)*5,(frame-12)*5).map((item,i) =>
        <Puppet key={item} x={93+i*380} y={858} scale={1.38} frame={frame} seed={item}
          pose={displayPose} rightHand={<Hold item={item}/>}/>)}
    </>}
  </svg>;
};
