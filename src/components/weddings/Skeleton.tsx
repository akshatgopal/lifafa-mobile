import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Easing } from 'react-native';
import { TOKENS } from '../../constants/tokens';

function usePulse() {
  const v = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, {
          toValue: 0.85,
          duration: 1200,
          easing: Easing.bezier(0.22, 1, 0.36, 1),
          useNativeDriver: true,
        }),
        Animated.timing(v, {
          toValue: 0.5,
          duration: 1200,
          easing: Easing.bezier(0.22, 1, 0.36, 1),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return v;
}

function Bar({ w, h, opacityScale = 1, style }: { w: number | string; h: number; opacityScale?: number; style?: any }) {
  const pulse = usePulse();
  return (
    <Animated.View
      style={[
        {
          width: w as any,
          height: h,
          borderRadius: h >= 24 ? 12 : h / 2,
          backgroundColor: TOKENS.glass,
          opacity: pulse.interpolate({
            inputRange: [0.5, 0.85],
            outputRange: [0.5 * opacityScale, 0.85 * opacityScale],
          }),
        },
        style,
      ]}
    />
  );
}

export function HeroSkeleton() {
  return (
    <View style={heroStyles.card}>
      <View style={heroStyles.topRow}>
        <Bar w={70} h={11} />
        <Bar w={88} h={26} />
      </View>
      <Bar w={'72%'} h={26} style={{ marginTop: 14 }} />
      <Bar w={'42%'} h={14} style={{ marginTop: 10 }} />
      <View style={heroStyles.divider} />
      <View style={heroStyles.statsRow}>
        <View style={{ flex: 1, gap: 8 }}>
          <Bar w={56} h={20} />
          <Bar w={42} h={11} />
        </View>
        <View style={{ flex: 1, gap: 8, alignItems: 'flex-end' }}>
          <Bar w={96} h={20} />
          <Bar w={32} h={11} />
        </View>
      </View>
    </View>
  );
}

export function RowSkeleton() {
  return (
    <View style={rowStyles.row}>
      <View style={{ flex: 1, gap: 6 }}>
        <Bar w={'56%'} h={15} />
        <Bar w={'40%'} h={11} />
      </View>
      <Bar w={64} h={13} />
    </View>
  );
}

const heroStyles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: TOKENS.border,
    paddingVertical: 18,
    paddingHorizontal: 20,
    minHeight: 200,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(253,252,252,0.08)',
    marginTop: 22,
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
  },
});

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.border,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
    minHeight: 64,
  },
});
