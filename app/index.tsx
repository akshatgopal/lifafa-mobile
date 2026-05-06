import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Grain } from '../src/components/ui/Grain';
import { useAuth } from '../src/hooks/useAuth';
import { TOKENS, FONTS } from '../src/constants/tokens';

export default function SplashScreen() {
  const router = useRouter();
  const { session, loading } = useAuth();

  const scale         = useRef(new Animated.Value(0.72)).current;
  const opacity       = useRef(new Animated.Value(0)).current;
  const textOpacity   = useRef(new Animated.Value(0)).current;
  const textTranslY   = useRef(new Animated.Value(12)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;
  const screenScale   = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (loading) return;

    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 4, tension: 80, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    const textTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(textOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(textTranslY, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]).start();
    }, 500);

    const exitTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(screenOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(screenScale, { toValue: 1.06, duration: 500, useNativeDriver: true }),
      ]).start();
    }, 1800);

    const navTimer = setTimeout(() => {
      // Future: if session, route to /(app)/weddings
      router.replace('/(auth)/login');
    }, 2400);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(exitTimer);
      clearTimeout(navTimer);
    };
  }, [loading, session, router, scale, opacity, textOpacity, textTranslY, screenOpacity, screenScale]);

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        { opacity: screenOpacity, transform: [{ scale: screenScale }] },
      ]}
    >
      <LinearGradient
        colors={TOKENS.gradDeep as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradDeepLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.055} />

      <View style={[styles.blob, styles.blobTop]} />
      <View style={[styles.blob, styles.blobBottom]} />

      <View style={styles.center}>
        <Animated.View style={{ transform: [{ scale }], opacity, alignItems: 'center', gap: 20 }}>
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
              gap: 4,
            }}
          >
            <Text style={styles.title}>lifafa.ai</Text>
            <Text style={styles.subtitle}>digital gift ledger</Text>
          </Animated.View>
        </Animated.View>
      </View>

      <Animated.View style={[styles.shimmerLine, { opacity: textOpacity }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  logoWrapper: {
    width: 96,
    height: 96,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 20,
    elevation: 10,
  },
  logo: { width: '100%', height: '100%' },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    letterSpacing: -0.56,
    color: TOKENS.white,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 1.04,
    textTransform: 'uppercase',
    color: TOKENS.dim,
  },
  blob: {
    position: 'absolute',
    borderRadius: 9999,
  },
  blobTop: {
    top: '15%',
    left: '20%',
    width: 180,
    height: 180,
    backgroundColor: 'rgba(212,168,232,0.35)',
  },
  blobBottom: {
    bottom: '20%',
    right: '15%',
    width: 140,
    height: 140,
    backgroundColor: 'rgba(180,160,240,0.2)',
  },
  shimmerLine: {
    position: 'absolute',
    bottom: '18%',
    alignSelf: 'center',
    width: 60,
    height: 1,
    backgroundColor: TOKENS.accent,
    zIndex: 2,
  },
});
