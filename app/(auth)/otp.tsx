import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { OtpInput } from '../../src/components/auth/OtpInput';
import { useAuth } from '../../src/hooks/useAuth';
import { TOKENS, FONTS } from '../../src/constants/tokens';

export default function OtpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { verifyOtp } = useAuth();

  const [verifying, setVerifying] = useState(false);

  const formattedPhone =
    phone?.replace(/(\+91)(\d{5})(\d{5})/, '$1 $2 $3') ?? '';

  const handleComplete = async (code: string) => {
    if (!phone) return;
    setVerifying(true);
    try {
      await verifyOtp(phone, code);
      router.replace('/(auth)/welcome');
    } catch (e: any) {
      Alert.alert(
        'Invalid Code',
        e?.message ?? 'The code you entered is incorrect. Try again.'
      );
      setVerifying(false);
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

      <View
        style={[
          styles.content,
          { paddingTop: insets.top + 80, paddingBottom: insets.bottom + 24 },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Verification Code</Text>
          <Text style={styles.heading}>Enter the 6-digit{'\n'}code we sent to</Text>
          <Text style={styles.phoneDisplay}>{formattedPhone}</Text>
        </View>

        <OtpInput onComplete={handleComplete} />

        {verifying ? (
          <ActivityIndicator
            color={TOKENS.obsidian}
            size="small"
            style={styles.spinner}
          />
        ) : null}

        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't receive it? </Text>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.resendLink}>Resend OTP</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hint}>
          <Text style={styles.hintText}>Demo: enter any 6 digits to continue</Text>
        </View>
      </View>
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
    gap: 28,
    justifyContent: 'center',
  },
  header: { gap: 8 },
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
  phoneDisplay: {
    fontFamily: FONTS.mono,
    fontSize: 16,
    color: TOKENS.obsidian,
    marginTop: 6,
    letterSpacing: 0.4,
  },
  spinner: { alignSelf: 'center' },
  resendRow: { flexDirection: 'row', justifyContent: 'center' },
  resendText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    lineHeight: 20,
  },
  resendLink: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.obsidian,
    lineHeight: 20,
    textDecorationLine: 'underline',
  },
  hint: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    padding: 12,
    alignItems: 'center',
  },
  hintText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
  },
});
