import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { TOKENS } from '../../constants/tokens';

interface MunshiAvatarProps {
  size?: number;
}

export function MunshiAvatar({ size = 150 }: MunshiAvatarProps) {
  // const inner = Math.round(size * 0.5);
  // const sparkleSize = Math.round(size * 0.22);

  return (
    <View
    // style={[
    //   styles.wrap,
    //   {
    //     width: size,
    //     height: size,
    //     borderRadius: size / 2,
    //   },
    // ]}
    >
      <Image
        source={require('../../../assets/images/chat-bot-logo.png')}
        style={{ width: size, height: size }}
        resizeMode="cover"
      />
      {/* <View style={styles.innerGlow} pointerEvents="none" />
      <Svg width={inner} height={inner * 0.7} viewBox="0 0 22 16" fill="none">
        <Rect x={1} y={1} width={20} height={14} rx={2.5} stroke={TOKENS.accent} strokeWidth={1.5} />
        <Path
          d="M1 2 L11 9 L21 2"
          stroke={TOKENS.accent}
          strokeWidth={1.5}
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>

      <View style={[styles.sparkle, { width: sparkleSize, height: sparkleSize }]}>
        <Svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
          <Path
            d="M6 1 L7 5 L11 6 L7 7 L6 11 L5 7 L1 6 L5 5 Z"
            fill={TOKENS.accentLight}
          />
        </Svg>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: 'rgba(212,204,240,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(212,204,240,0.40)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  innerGlow: {
    position: 'absolute',
    width: '120%',
    height: '120%',
    borderRadius: 9999,
    backgroundColor: 'rgba(212,204,240,0.10)',
    top: '-20%',
    left: '-10%',
  },
  sparkle: {
    position: 'absolute',
    top: '14%',
    right: '14%',
  },
});
