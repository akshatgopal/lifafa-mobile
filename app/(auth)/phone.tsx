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

export default function PhoneScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signInWithPhone } = useAuth();

  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const isReady = phone.length >= 10;

  const handleSend = async () => {
    if (!isReady) return;
    setLoading(true);
    try {
      await signInWithPhone(`+91${phone}`);
      router.push({ pathname: '/(auth)/otp', params: { phone: `+91${phone}` } });
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Failed to send OTP. Try again.');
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
            <View style={styles.logoWrapper}>
              <Image
                source={require('../../assets/images/lifafa-logo.png')}
                style={styles.logo}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.heading}>Enter your{'\n'}phone number</Text>
            <Text style={styles.sub}>
              We'll send a one-time code to verify your identity.
            </Text>
          </View>

          <GlassInput
            prefix="🇮🇳 +91"
            placeholder="98765 43210"
            value={phone}
            onChangeText={t => setPhone(t.replace(/\D/g, '').slice(0, 10))}
            keyboardType="phone-pad"
            active={phone.length > 0}
            style={styles.input}
          />

          <PillButton
            label={loading ? '' : 'Send OTP →'}
            onPress={handleSend}
            variant={isReady ? 'primary' : 'disabled'}
            loading={loading}
            style={styles.cta}
          />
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
  input: { fontSize: 16, letterSpacing: 0.64 },
  cta: { marginTop: 4 },
});
