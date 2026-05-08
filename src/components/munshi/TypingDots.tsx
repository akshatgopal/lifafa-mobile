import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet, Easing } from 'react-native';
import { TOKENS } from '../../constants/tokens';

function useDotPulse(delay: number) {
  const v = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(v, {
          toValue: 1,
          duration: 380,
          easing: Easing.bezier(0.22, 1, 0.36, 1),
          useNativeDriver: true,
        }),
        Animated.timing(v, {
          toValue: 0.3,
          duration: 380,
          easing: Easing.bezier(0.22, 1, 0.36, 1),
          useNativeDriver: true,
        }),
        Animated.delay(220),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [delay, v]);
  return v;
}

export function TypingDots() {
  const a = useDotPulse(0);
  const b = useDotPulse(140);
  const c = useDotPulse(280);

  return (
    <View style={styles.row}>
      <View style={styles.bubble}>
        <Animated.View style={[styles.dot, { opacity: a }]} />
        <Animated.View style={[styles.dot, { opacity: b }]} />
        <Animated.View style={[styles.dot, { opacity: c }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(253,252,252,0.20)',
    borderRadius: 18,
    borderTopLeftRadius: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: TOKENS.accent,
  },
});
