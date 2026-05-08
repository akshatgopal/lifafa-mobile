import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

interface EnvelopeMarkProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  opacity?: number;
}

export function EnvelopeMark({
  size = 32,
  color = '#000000',
  strokeWidth = 1.5,
  opacity = 1,
}: EnvelopeMarkProps) {
  const w = size;
  const h = (size * 22) / 32;
  return (
    <Svg width={w} height={h} viewBox="0 0 32 22" fill="none" opacity={opacity}>
      <Rect
        x={1}
        y={1}
        width={30}
        height={20}
        rx={2.5}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M1 2 L16 13 L31 2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}
