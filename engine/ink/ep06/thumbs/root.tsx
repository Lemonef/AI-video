import React from 'react';
import {Composition} from 'remotion';
import {Thumbs} from './thumbs';

export const Root = () => <Composition id="Ep06Thumbs" component={Thumbs}
  width={960} height={540} fps={30} durationInFrames={5}/>;
