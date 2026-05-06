import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Grain } from '../../src/components/ui/Grain';
import { TOKENS, FONTS } from '../../src/constants/tokens';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export default function WelcomeScreen() {
  const router = useRouter();

  const rippleScale   = useRef(new Animated.Value(1)).current;
  const rippleOpacity = useRef(new Animated.Value(0.6)).current;
  const checkOffset   = useRef(new Animated.Value(40)).current;
  const checkOpacity  = useRef(new Animated.Value(0)).current;
  const textOpacity   = useRef(new Animated.Value(0)).current;
  const textTranslY   = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(rippleScale,   { toValue: 2.2, duration: 900, useNativeDriver: true }),
      Animated.timing(rippleOpacity, { toValue: 0,   duration: 900, useNativeDriver: true }),
    ]).start();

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
  }, [router, rippleScale, rippleOpacity, checkOffset, checkOpacity, textOpacity, textTranslY]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.05} />

      <View style={styles.center}>
        <Animated.View
          style={[
            styles.ripple,
            {
              opacity: rippleOpacity,
              transform: [{ scale: rippleScale }],
            },
          ]}
        />

        <View style={styles.circle}>
          <Svg width={36} height={36} viewBox="0 0 36 36" fill="none">
            <AnimatedPath
              d="M8 18l7 7 13-14"
              stroke="#3B2E00"
              strokeWidth={3}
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
          Welcome back!
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    zIndex: 2,
  },
  ripple: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(180,160,240,0.15)',
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(200,184,255,1)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  welcomeText: {
    fontFamily: FONTS.heading,
    fontSize: 22,
    letterSpacing: -0.44,
    color: TOKENS.white,
  },
});
