import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, ViewStyle, Easing } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import type { CountdownTone } from '../../utils/countdown';

interface CountdownChipProps {
  label: string;
  tone: CountdownTone;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const TONE_STYLES: Record<CountdownTone, { bg: string; border: string; text: string; pulse: boolean }> = {
  today: {
    bg: 'rgba(212,204,240,0.22)',
    border: 'rgba(212,204,240,0.55)',
    text: TOKENS.accent,
    pulse: true,
  },
  soon: {
    bg: 'rgba(212,204,240,0.12)',
    border: 'rgba(212,204,240,0.35)',
    text: TOKENS.accentLight,
    pulse: false,
  },
  upcoming: {
    bg: 'rgba(255,255,255,0.06)',
    border: TOKENS.border,
    text: TOKENS.offWhite,
    pulse: false,
  },
  past: {
    bg: 'rgba(255,255,255,0.04)',
    border: 'rgba(253,252,252,0.10)',
    text: TOKENS.dim,
    pulse: false,
  },
};

export function CountdownChip({ label, tone, size = 'md', style }: CountdownChipProps) {
  const t = TONE_STYLES[tone];
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!t.pulse) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.62,
          duration: 1100,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1100,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [t.pulse, opacity]);

  return (
    <Animated.View
      style={[
        styles.base,
        size === 'sm' ? styles.sizeSm : styles.sizeMd,
        { backgroundColor: t.bg, borderColor: t.border, opacity },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          size === 'sm' ? styles.labelSm : styles.labelMd,
          { color: t.text },
        ]}
      >
        {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 9999,
    borderWidth: 1,
  },
  sizeMd: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  sizeSm: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  label: {
    fontFamily: FONTS.bodyMed,
  },
  labelMd: {
    fontSize: 12,
    letterSpacing: 0.2,
  },
  labelSm: {
    fontSize: 11,
    letterSpacing: 0.2,
  },
});
