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
    <View style={[StyleSheet.absoluteFill, styles.canvas]}>
      <Grain opacity={0.02} />

      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.7}
        style={[styles.backBtn, { top: insets.top + 16 }]}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View
          style={[
            styles.content,
            { paddingTop: insets.top + 80, paddingBottom: insets.bottom + 24 },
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
            label={loading ? '' : 'Save wedding'}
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
    marginTop: -3,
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
    letterSpacing: 0.7,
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
  fieldGroup: { gap: 8 },
  label: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
    letterSpacing: 0.5,
  },
  errorHint: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.obsidian,
    marginTop: 4,
    textDecorationLine: 'underline',
  },
  cta: { marginTop: 8 },
});
