import React from 'react';
import {Puppet, type PuppetProps} from '../puppet';

/** The people of the episode. Each is a Puppet in its own outfit; every other Puppet prop works as usual. */
export type ActorProps = Omit<PuppetProps, 'costume' | 'seed' | 'extras'> & {seed?: string};
export type Actor<Extra = object> = React.FC<ActorProps & Extra>;

/** young: 25, white toga with one purple stripe. sick: 18, fever, dark hooded travel cloak. old: 55, crimson toga, laurel. */
export const Caesar: Actor<{look?: 'young' | 'sick' | 'old'}> = ({look = 'young', ...p}) => <Puppet seed={`caesar:${look}`} {...p}/>;
export const Boss: Actor = (p) => <Puppet seed="boss" {...p}/>;
/** The youngest pirate: the viewer. */
export const Kid: Actor = (p) => <Puppet seed="kid" {...p}/>;
export const Doctor: Actor = (p) => <Puppet seed="doctor" {...p}/>;
export const Sulla: Actor = (p) => <Puppet seed="sulla" {...p}/>;
export const Officer: Actor = (p) => <Puppet seed="officer" {...p}/>;
export const Governor: Actor = (p) => <Puppet seed="governor" {...p}/>;
export const Seer: Actor = (p) => <Puppet seed="seer" {...p}/>;
/** Crew members, six clearly different ones. */
export const Pirate: Actor<{variant?: number}> = ({variant = 0, ...p}) => <Puppet seed={`pirate:${variant}`} {...p}/>;
/** Roman men in togas, five different ones; senator adds the broad purple stripe. */
export const Roman: Actor<{variant?: number; senator?: boolean}> = ({variant = 0, senator, ...p}) => <Puppet seed={`roman:${variant}:${senator}`} {...p}/>;
/** Townspeople of the harbour city and servants, five different ones. */
export const Townsman: Actor<{variant?: number}> = ({variant = 0, ...p}) => <Puppet seed={`town:${variant}`} {...p}/>;
export const Marine: Actor<{variant?: number}> = ({variant = 0, ...p}) => <Puppet costume="soldier" seed={`marine:${variant}`} {...p}/>;
