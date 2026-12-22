export const ink = {
  outline: '#1d1d1f', white: '#ffffff', whiteShade: '#e6e4dd',
  sky: '#bfe3f2', skyShade: '#a9d6e8', ground: '#e9c98b', groundShade: '#dbb573',
  hill: '#d3ab6b', hillShade: '#bd9458', tent: '#f6ecd6', tentShade: '#ddc9a6',
  red: '#b5352f', redShade: '#872721', green: '#6f8038', greenShade: '#505e29',
  yellow: '#f5c21b', yellowShade: '#c99414', hair: '#f2cf7d', hairShade: '#d6a85c',
  wood: '#8f6238', woodShade: '#634326', bronze: '#c08a3e', bronzeShade: '#93642e',
  river: '#86b3b1', riverShade: '#6f9d9c', bank: '#8fae5d', bankShade: '#6a8647',
  blueGrey: '#788b9c', blueGreyShade: '#566979',
  nightSky: '#293955', nightShade: '#202b43',
  stone: '#a5a39d', stoneShade: '#777874',
  sea: '#4fb3b8', seaShade: '#3a97a0', seaDeep: '#2b7486', seaNight: '#22405a',
  dusk: '#f6c48a', duskShade: '#eba56e', duskSea: '#b98a82', duskSeaShade: '#9c6f6d',
  purple: '#7b3f78', purpleShade: '#5a2c5b', crimson: '#8e2440', crimsonShade: '#671a30',
  blue: '#3d6fa8', blueShade: '#2b5182', marble: '#efe9dc', marbleShade: '#d5ccba',
  darkHair: '#5a3b2b', darkHairShade: '#3d271d', blackHair: '#35302f', blackHairShade: '#232020',
  silver: '#cfd6da', silverShade: '#9fabb3', fire: '#f08a2c',
  shadow: '#9c764a',
} as const;

export const edge = {
  stroke: ink.outline, strokeWidth: 5, strokeLinecap: 'round',
  strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke',
} as const;
