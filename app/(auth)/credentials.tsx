import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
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
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.05} />
      <View style={styles.glow} />

      <TouchableOpacity
        onPress={() => router.back()}
        style={[styles.backBtn, { top: insets.top + 16 }]}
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
            { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 },
          ]}
        >
          <View style={styles.logoBlock}>
            {/* <View style={styles.logoWrapper}>
              <Image
                source={require('../../assets/images/lifafa-logo.png')}
                style={styles.logo}
                resizeMode="cover"
              />
            </View> */}
            <Text style={styles.heading}>Sign in to{'\n'}your account</Text>
            <Text style={styles.sub}>
              Enter your email and password to continue.
            </Text>
          </View>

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

          <PillButton
            label={loading ? '' : 'Sign In →'}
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
  glow: {
    position: 'absolute',
    top: '20%',
    right: '-20%',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(212,168,232,0.3)',
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: TOKENS.border,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  backIcon: { color: '#fff', fontSize: 22, lineHeight: 28 },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    gap: 16,
    justifyContent: 'center',
  },
  logoBlock: { gap: 8, marginBottom: 16 },
  logoWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  logo: { width: '100%', height: '100%' },
  heading: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    letterSpacing: -0.56,
    lineHeight: 36,
    color: TOKENS.white,
    marginTop: 8,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.dim,
    lineHeight: 22,
  },
  cta: { marginTop: 4 },
  altLink: {
    alignSelf: 'center',
    paddingVertical: 8,
  },
  altLinkText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.dim,
    textDecorationLine: 'underline',
  },
});
