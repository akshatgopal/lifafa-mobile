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

// Achromatic chip system. State carried by fill (filled=today/active),
// border-only (upcoming/soon), ghost (past) — never by hue.
const TONE_STYLES: Record<CountdownTone, { bg: string; border: string; text: string; pulse: boolean }> = {
  today: {
    bg: TOKENS.obsidian,
    border: TOKENS.obsidian,
    text: TOKENS.eggshell,
    pulse: true,
  },
  soon: {
    bg: TOKENS.glass,
    border: TOKENS.obsidian,
    text: TOKENS.obsidian,
    pulse: false,
  },
  upcoming: {
    bg: TOKENS.glass,
    border: TOKENS.chalk,
    text: TOKENS.obsidian,
    pulse: false,
  },
  past: {
    bg: 'transparent',
    border: TOKENS.chalk,
    text: TOKENS.gravel,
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
    fontFamily: FONTS.bodySemi,
  },
  labelMd: {
    fontSize: 13,
    letterSpacing: 0.5,
  },
  labelSm: {
    fontSize: 12,
    letterSpacing: 0.5,
  },
});
