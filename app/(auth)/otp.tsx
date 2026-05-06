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
import { LinearGradient } from 'expo-linear-gradient';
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

      <View
        style={[
          styles.content,
          { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 },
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
            color={TOKENS.accentLight}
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
  glow: {
    position: 'absolute',
    bottom: '25%',
    left: '-10%',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(180,160,240,0.18)',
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
    gap: 28,
    justifyContent: 'center',
  },
  header: { gap: 6 },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: TOKENS.dim,
  },
  heading: {
    fontFamily: FONTS.heading,
    fontSize: 26,
    letterSpacing: -0.52,
    lineHeight: 32,
    color: TOKENS.white,
  },
  phoneDisplay: {
    fontFamily: FONTS.mono,
    fontSize: 15,
    color: TOKENS.accentLight,
    marginTop: 4,
  },
  spinner: { alignSelf: 'center' },
  resendRow: { flexDirection: 'row', justifyContent: 'center' },
  resendText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.dim,
  },
  resendLink: {
    fontFamily: FONTS.bodyMed,
    fontSize: 13,
    color: TOKENS.white,
  },
  hint: {
    backgroundColor: TOKENS.glass,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: TOKENS.border,
    padding: 12,
    alignItems: 'center',
  },
  hintText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: TOKENS.dim,
  },
});
