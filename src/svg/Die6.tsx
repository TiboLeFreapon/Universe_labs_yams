import React from 'react';
import Svg, { Circle, Rect } from 'react-native-svg';

export interface DieFaceProps {
  size?: number;
  fill?: string;
  pipColor?: string;
}

export default function Die6({ size = 32, fill = '#fff', pipColor = '#333' }: DieFaceProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x="2" y="2" width="20" height="20" rx="3" ry="3" fill={fill} stroke={pipColor} strokeWidth="1" />
      <Circle cx="7" cy="7" r="2.5" fill={pipColor} />
      <Circle cx="7" cy="12" r="2.5" fill={pipColor} />
      <Circle cx="7" cy="17" r="2.5" fill={pipColor} />
      <Circle cx="17" cy="7" r="2.5" fill={pipColor} />
      <Circle cx="17" cy="12" r="2.5" fill={pipColor} />
      <Circle cx="17" cy="17" r="2.5" fill={pipColor} />
    </Svg>
  );
}
