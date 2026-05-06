import React from 'react';
import { View, Text, Image, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { PillButton } from '../../src/components/ui/PillButton';
import { CyclingWord } from '../../src/components/auth/CyclingWord';
import { TOKENS, FONTS } from '../../src/constants/tokens';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradWarm as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradWarmLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.05} />

      <View style={styles.glowTopRight} />
      <View style={styles.glowMidLeft} />

      {/* Hero image — upper 58% */}
      <View style={styles.heroContainer}>
        <Image
          source={require('../../assets/images/lifafa.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(107,111,230,0.5)', '#9B6FE0']}
          locations={[0, 0.6, 1]}
          style={styles.heroOverlay}
          pointerEvents="none"
        />
        <View style={[styles.logoStrip, { top: insets.top + 16 }]}>
          <View style={styles.logoMini}>
            <Image
              source={require('../../assets/images/lifafa-logo.png')}
              style={styles.logoMiniImg}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.logoText}>lifafa.ai</Text>
        </View>
      </View>

      {/* Bottom card */}
      <LinearGradient
        colors={TOKENS.gradLogin as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradLoginLoc as unknown as [number, number, ...number[]]}
        style={styles.bottomCard}
      >
        <Grain opacity={0.05} />
        <View style={styles.accentLine} />

        <View style={styles.bottomContent}>
          <Text style={styles.eyebrow}>Every gift. Remembered.</Text>

          <View style={styles.headlineBlock}>
            <Text style={styles.headline}>Log every</Text>
            <View style={styles.cyclingRow}>
              <CyclingWord />
              <Text style={styles.headline}> lifafa</Text>
            </View>
            <Text style={styles.headline}>in seconds.</Text>
          </View>

          <Text style={styles.sub}>
            High-speed digital ledger for{'\n'}Indian weddings — secure &amp; private.
          </Text>
        </View>

        <View style={[styles.ctas, { paddingBottom: insets.bottom + 16 }]}>
          <PillButton
            label="Continue with Phone"
            icon="📱"
            onPress={() => router.push('/(auth)/phone')}
          />
          <PillButton
            label="Sign in with Google"
            variant="ghost"
            onPress={() => Alert.alert('Coming Soon', 'Google sign-in coming soon.')}
            style={styles.googleBtn}
          />
          <Text style={styles.terms}>
            By continuing, you agree to our Terms &amp; Privacy Policy
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    height: '58%',
    overflow: 'hidden',
    zIndex: 2,
    position: 'relative',
  },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  logoStrip: {
    position: 'absolute',
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    zIndex: 20,
  },
  logoMini: {
    width: 32,
    height: 32,
    borderRadius: 9,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  logoMiniImg: { width: '100%', height: '100%' },
  logoText: {
    fontFamily: FONTS.heading,
    fontSize: 16,
    color: '#fff',
    letterSpacing: -0.32,
  },
  bottomCard: {
    flex: 1,
    zIndex: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  accentLine: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: 60,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
  },
  bottomContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 12,
    zIndex: 2,
  },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: TOKENS.dim,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  headlineBlock: { gap: 0 },
  cyclingRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  headline: {
    fontFamily: FONTS.heading,
    fontSize: 26,
    letterSpacing: -0.52,
    lineHeight: 32,
    color: TOKENS.white,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.dim,
    lineHeight: 22,
    marginTop: 4,
  },
  ctas: {
    paddingHorizontal: 24,
    gap: 10,
    zIndex: 2,
  },
  googleBtn: { height: 50 },
  terms: {
    textAlign: 'center',
    fontFamily: FONTS.body,
    fontSize: 11,
    color: TOKENS.dimmer,
    marginTop: 2,
  },
  glowTopRight: {
    position: 'absolute',
    top: '-8%',
    right: '-10%',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(212,168,232,0.4)',
    zIndex: 1,
  },
  glowMidLeft: {
    position: 'absolute',
    top: '30%',
    left: '-15%',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(90,80,220,0.3)',
    zIndex: 1,
  },
});
