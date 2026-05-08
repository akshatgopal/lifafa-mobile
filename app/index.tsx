import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { Grain } from '../src/components/ui/Grain';
import { useAuth } from '../src/hooks/useAuth';
import { TOKENS, FONTS } from '../src/constants/tokens';

export default function SplashScreen() {
  const router = useRouter();
  const { session, loading } = useAuth();

  const scale         = useRef(new Animated.Value(0.92)).current;
  const opacity       = useRef(new Animated.Value(0)).current;
  const textOpacity   = useRef(new Animated.Value(0)).current;
  const textTranslY   = useRef(new Animated.Value(8)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (loading) return;

    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    const textTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(textOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(textTranslY, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]).start();
    }, 500);

    const exitTimer = setTimeout(() => {
      Animated.timing(screenOpacity, { toValue: 0, duration: 400, useNativeDriver: true }).start();
    }, 1900);

    const navTimer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 2400);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(exitTimer);
      clearTimeout(navTimer);
    };
  }, [loading, session, router, scale, opacity, textOpacity, textTranslY, screenOpacity]);

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.canvas, { opacity: screenOpacity }]}
    >
      <Grain opacity={0.02} />

      <View style={styles.center}>
        <Animated.View style={{ transform: [{ scale }], opacity, alignItems: 'center', gap: 24 }}>
          <View style={styles.logoWrapper}>
            <Image
              source={require('../assets/images/lifafa-logo.png')}
              style={styles.logo}
              resizeMode="cover"
            />
          </View>
          <Animated.View
            style={{
              opacity: textOpacity,
              transform: [{ translateY: textTranslY }],
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Text style={styles.title}>lifafa.ai</Text>
            <Text style={styles.subtitle}>digital gift ledger</Text>
          </Animated.View>
        </Animated.View>
      </View>
    </Animated.View>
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
    zIndex: 2,
  },
  logoWrapper: {
    width: 88,
    height: 88,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    backgroundColor: TOKENS.glass,
  },
  logo: { width: '100%', height: '100%' },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 36,
    letterSpacing: -0.72,
    lineHeight: 41,
    color: TOKENS.obsidian,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 0.2,
    color: TOKENS.gravel,
  },
});
