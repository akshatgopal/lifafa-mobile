import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { PillButton } from '../../src/components/ui/PillButton';
import { CyclingWord } from '../../src/components/auth/CyclingWord';
import { TOKENS, FONTS } from '../../src/constants/tokens';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[StyleSheet.absoluteFill, styles.canvas]}>
      <Grain opacity={0.02} />

      {/* Hero image — upper register */}
      <View style={styles.heroContainer}>
        <Image
          source={require('../../assets/images/lifafa.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={[styles.logoStrip, { top: insets.top + 16 }]}>
          <Text style={styles.logoText}>lifafa.ai</Text>
        </View>
      </View>

      {/* Bottom content — eggshell ground, scrollable so small screens never clip */}
      <View style={styles.bottom}>
        <ScrollView
          contentContainerStyle={styles.bottomScroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.eyebrow}>Every gift. Remembered.</Text>

          <View style={styles.headlineBlock}>
            <Text style={styles.headline}>Log every</Text>
            <CyclingWord />
            <Text style={styles.headline}>lifafa in seconds.</Text>
          </View>

          <Text style={styles.sub}>
            High-speed digital ledger for Indian weddings — secure & private.
          </Text>
        </ScrollView>

        <View style={[styles.ctas, { paddingBottom: insets.bottom + 16 }]}>
          <PillButton
            label="Continue with Phone"
            onPress={() => router.push('/(auth)/phone')}
          />
          <PillButton
            label="Sign In"
            variant="ghost"
            onPress={() => router.push('/(auth)/credentials')}
          />
          <Text style={styles.terms}>
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    backgroundColor: TOKENS.eggshell,
  },
  heroContainer: {
    flex: 1,
    // minHeight: 280,
    overflow: 'hidden',
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: TOKENS.chalk,
  },
  heroImage: { width: '100%', height: '100%' },
  logoStrip: {
    position: 'absolute',
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 20,
  },
  logoText: {
    fontFamily: FONTS.heading,
    fontSize: 18,
    color: TOKENS.eggshell,
    letterSpacing: -0.36,
  },
  bottom: {
    flex: 1,
    backgroundColor: TOKENS.eggshell,
  },
  bottomScroll: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 12,
  },
  eyebrow: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
    letterSpacing: 0.2,
  },
  headlineBlock: { gap: 0 },
  headline: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    letterSpacing: -0.56,
    lineHeight: 34,
    color: TOKENS.obsidian,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    lineHeight: 20,
    marginTop: 2,
  },
  ctas: {
    paddingHorizontal: 24,
    paddingTop: 8,
    gap: 10,
    backgroundColor: TOKENS.eggshell,
  },
  terms: {
    textAlign: 'center',
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.slate,
    marginTop: 4,
    lineHeight: 20,
  },
});
