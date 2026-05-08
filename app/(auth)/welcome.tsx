import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { Grain } from '../../src/components/ui/Grain';
import { TOKENS, FONTS } from '../../src/constants/tokens';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export default function WelcomeScreen() {
  const router = useRouter();

  const checkOffset   = useRef(new Animated.Value(40)).current;
  const checkOpacity  = useRef(new Animated.Value(0)).current;
  const textOpacity   = useRef(new Animated.Value(0)).current;
  const textTranslY   = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    const t1 = setTimeout(() => {
      Animated.parallel([
        Animated.timing(checkOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(checkOffset,  { toValue: 0, duration: 500, useNativeDriver: true }),
      ]).start();
    }, 200);

    const t2 = setTimeout(() => {
      Animated.parallel([
        Animated.timing(textOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(textTranslY, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]).start();
    }, 400);

    const t3 = setTimeout(() => {
      router.replace('/(tabs)' as never);
    }, 1400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [router, checkOffset, checkOpacity, textOpacity, textTranslY]);

  return (
    <View style={[StyleSheet.absoluteFill, styles.canvas]}>
      <Grain opacity={0.02} />

      <View style={styles.center}>
        <View style={styles.circle}>
          <Svg width={32} height={32} viewBox="0 0 36 36" fill="none">
            <AnimatedPath
              d="M8 18l7 7 13-14"
              stroke={TOKENS.eggshell}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="40"
              strokeDashoffset={checkOffset as unknown as number}
              opacity={checkOpacity as unknown as number}
            />
          </Svg>
        </View>

        <Animated.Text
          style={[
            styles.welcomeText,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslY }],
            },
          ]}
        >
          Welcome back.
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    backgroundColor: TOKENS.eggshell,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    zIndex: 2,
  },
  circle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: TOKENS.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    fontFamily: FONTS.heading,
    fontSize: 32,
    letterSpacing: -0.64,
    lineHeight: 38,
    color: TOKENS.obsidian,
  },
});
