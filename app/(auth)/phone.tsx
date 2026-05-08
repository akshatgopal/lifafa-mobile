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
            <Text style={styles.eyebrow}>Verification</Text>
            <Text style={styles.heading}>Enter your{'\n'}phone number</Text>
            <Text style={styles.sub}>
              We'll send a one-time code to verify your identity.
            </Text>
          </View>

          <GlassInput
            prefix="+91"
            placeholder="98765 43210"
            value={phone}
            onChangeText={t => setPhone(t.replace(/\D/g, '').slice(0, 10))}
            keyboardType="phone-pad"
            active={phone.length > 0}
            style={styles.input}
          />

          <PillButton
            label={loading ? '' : 'Send OTP'}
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
  input: { fontSize: 16, letterSpacing: 0.4 },
  cta: { marginTop: 4 },
});
