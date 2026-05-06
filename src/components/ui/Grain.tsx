import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Filter, FeTurbulence, FeColorMatrix, Rect } from 'react-native-svg';

interface GrainProps {
  opacity?: number;
}

/**
 * SVG noise grain overlay. Approximates the prototype's tactile grain
 * via fractal turbulence + saturation desaturation.
 */
export function Grain({ opacity = 0.045 }: GrainProps) {
  return (
    <Svg
      style={[StyleSheet.absoluteFill, { opacity, zIndex: 1 }]}
      pointerEvents="none"
    >
      <Defs>
        <Filter id="grain-noise">
          <FeTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={4}
            stitchTiles="stitch"
          />
          <FeColorMatrix type="saturate" values="0" />
        </Filter>
      </Defs>
      <Rect width="100%" height="100%" filter="url(#grain-noise)" />
    </Svg>
  );
}
