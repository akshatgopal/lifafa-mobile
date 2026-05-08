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
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { GlassInput } from '../../src/components/ui/GlassInput';
import { PillButton } from '../../src/components/ui/PillButton';
import { createWedding } from '../../src/hooks/useWeddings';
import { isValidDateString } from '../../src/utils/date';
import { TOKENS, FONTS } from '../../src/constants/tokens';

export default function NewWeddingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [loading, setLoading] = useState(false);

  const dateValid = eventDate.length === 0 || isValidDateString(eventDate);
  const isReady = eventName.trim().length > 0 && dateValid;

  const handleSave = async () => {
    if (!isReady) return;
    setLoading(true);
    try {
      await createWedding({
        event_name: eventName.trim(),
        event_date: eventDate.trim() ? eventDate.trim() : null,
      });
      router.back();
    } catch (e: any) {
      Alert.alert('Failed to create wedding', e?.message ?? 'Try again.');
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
          <View style={styles.headBlock}>
            <Text style={styles.eyebrow}>NEW EVENT</Text>
            <Text style={styles.heading}>Add a celebration{'\n'}to your ledger</Text>
            <Text style={styles.sub}>
              Give it a name and (optionally) a date. You can add gifts later.
            </Text>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Event name</Text>
            <GlassInput
              placeholder="e.g. Neha & Virat Wedding Day"
              value={eventName}
              onChangeText={setEventName}
              autoCapitalize="words"
              active={eventName.length > 0}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Event date (optional)</Text>
            <GlassInput
              placeholder="YYYY-MM-DD"
              value={eventDate}
              onChangeText={t => setEventDate(t.replace(/[^\d-]/g, '').slice(0, 10))}
              keyboardType="numbers-and-punctuation"
              autoCapitalize="none"
              autoCorrect={false}
              active={eventDate.length > 0}
            />
            {!dateValid ? (
              <Text style={styles.errorHint}>Use YYYY-MM-DD format.</Text>
            ) : null}
          </View>

          <PillButton
            label={loading ? '' : 'Save Wedding →'}
            onPress={handleSave}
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
    gap: 20,
    justifyContent: 'center',
  },
  headBlock: { gap: 8, marginBottom: 8 },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: TOKENS.dim,
    letterSpacing: 1.1,
  },
  heading: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    letterSpacing: -0.56,
    lineHeight: 36,
    color: TOKENS.white,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.dim,
    lineHeight: 22,
  },
  fieldGroup: { gap: 6 },
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 12,
    color: TOKENS.dim,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  errorHint: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: '#FFB6B6',
    marginTop: 2,
  },
  cta: { marginTop: 8 },
});
