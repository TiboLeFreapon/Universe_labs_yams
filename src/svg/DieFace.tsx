import React from 'react';
import Die1 from './Die1';
import Die2 from './Die2';
import Die3 from './Die3';
import Die4 from './Die4';
import Die5 from './Die5';
import Die6 from './Die6';

export interface DieFaceProps {
  face: 1 | 2 | 3 | 4 | 5 | 6;
  size?: number;
  fill?: string;
  pipColor?: string;
}

const DICE = [Die1, Die2, Die3, Die4, Die5, Die6] as const;

export default function DieFace({ face, size = 32, fill = '#fff', pipColor = '#333' }: DieFaceProps) {
  const Component = DICE[face - 1];
  return <Component size={size} fill={fill} pipColor={pipColor} />;
}

export { Die1, Die2, Die3, Die4, Die5, Die6 };
