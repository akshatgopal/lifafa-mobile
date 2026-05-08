import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { GlassInput } from '../../src/components/ui/GlassInput';
import { PillButton } from '../../src/components/ui/PillButton';
import { useAuth } from '../../src/hooks/useAuth';
import { TOKENS, FONTS } from '../../src/constants/tokens';

export default function CredentialsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signInWithPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const isReady = email.includes('@') && password.length >= 6;

  const handleSignIn = async () => {
    if (!isReady) return;
    setLoading(true);
    try {
      await signInWithPassword(email.trim(), password);
      router.replace('/(auth)/welcome');
    } catch (e: any) {
      Alert.alert('Sign in failed', e?.message ?? 'Check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[StyleSheet.absoluteFill, styles.canvas]}>
      <Grain opacity={0.02} />

      <TouchableOpacity
        onPress={() => router.back()}
        style={[styles.backBtn, { top: insets.top + 16 }]}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View
          style={[
            styles.content,
            { paddingTop: insets.top + 80, paddingBottom: insets.bottom + 24 },
          ]}
        >
          <View style={styles.headBlock}>
            <Text style={styles.eyebrow}>Sign in</Text>
            <Text style={styles.heading}>Sign in to{'\n'}your account</Text>
            <Text style={styles.sub}>
              Enter your email and password to continue.
            </Text>
          </View>

          <View style={styles.fieldStack}>
            <GlassInput
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              active={email.length > 0}
            />

            <GlassInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              textContentType="password"
              active={password.length > 0}
            />
          </View>

          <PillButton
            label={loading ? '' : 'Sign In'}
            onPress={handleSignIn}
            variant={isReady ? 'primary' : 'disabled'}
            loading={loading}
            style={styles.cta}
          />

          <TouchableOpacity onPress={() => router.back()} style={styles.altLink}>
            <Text style={styles.altLinkText}>Use phone instead</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    backgroundColor: TOKENS.eggshell,
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  backIcon: {
    color: TOKENS.obsidian,
    fontSize: 22,
    lineHeight: 28,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 24,
    justifyContent: 'center',
  },
  headBlock: { gap: 10 },
  eyebrow: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
    letterSpacing: 0.2,
  },
  heading: {
    fontFamily: FONTS.heading,
    fontSize: 32,
    letterSpacing: -0.64,
    lineHeight: 38,
    color: TOKENS.obsidian,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    lineHeight: 20,
  },
  fieldStack: { gap: 10 },
  cta: { marginTop: 4 },
  altLink: {
    alignSelf: 'center',
    paddingVertical: 8,
  },
  altLinkText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    textDecorationLine: 'underline',
  },
});
