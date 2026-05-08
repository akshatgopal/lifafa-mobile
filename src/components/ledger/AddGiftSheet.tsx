import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';
import { TOKENS, FONTS } from '../../constants/tokens';
import { GlassInput } from '../ui/GlassInput';
import { PillButton } from '../ui/PillButton';
import { addManualGift, addSnapGift } from '../../hooks/useLedger';
import { formatCount } from '../../utils/currency';

type Mode = 'manual' | 'snap';
type ManualType = 'CASH' | 'ENVELOPE';

interface AddGiftSheetProps {
  visible: boolean;
  weddingId: string;
  weddingName?: string;
  onClose: () => void;
  onAdded: () => void;
}

export function AddGiftSheet({
  visible,
  weddingId,
  weddingName,
  onClose,
  onAdded,
}: AddGiftSheetProps) {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>('manual');

  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<ManualType>('CASH');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const amountRef = useRef<TextInput>(null);

  const amountNum = parseInt(amount.replace(/[^\d]/g, ''), 10);
  const amountValid = !Number.isNaN(amountNum) && amountNum > 0;

  const ready =
    mode === 'manual'
      ? amountValid && name.trim().length > 0
      : amountValid && !!imageUri;

  useEffect(() => {
    if (!visible) {
      // reset on close
      setMode('manual');
      setAmount('');
      setName('');
      setType('CASH');
      setImageUri(null);
      setSubmitting(false);
    } else {
      // autofocus amount when sheet opens (manual mode default)
      const t = setTimeout(() => amountRef.current?.focus(), 240);
      return () => clearTimeout(t);
    }
  }, [visible]);

  const close = () => {
    onClose();
  };

  const submit = async () => {
    if (!ready || submitting) return;
    setSubmitting(true);
    try {
      if (mode === 'manual') {
        await addManualGift({
          wedding_id: weddingId,
          amount: amountNum,
          extracted_name: name.trim(),
          entry_type: type,
        });
      } else {
        if (!imageUri) return;
        await addSnapGift({
          wedding_id: weddingId,
          amount: amountNum,
          imageUri,
        });
      }
      onAdded();
      onClose();
    } catch (e: any) {
      Alert.alert('Could not add gift', e?.message ?? 'Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const pickFromCamera = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Camera unavailable', 'Allow camera access to capture envelopes.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  const pickFromLibrary = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Photos unavailable', 'Allow photo access to pick envelopes.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  const submitLabel =
    mode === 'manual'
      ? amountValid
        ? `Add ₹${formatCount(amountNum)}`
        : 'Add gift'
      : amountValid
        ? `Upload envelope · ₹${formatCount(amountNum)}`
        : 'Upload envelope';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={close}
    >
      <View style={styles.root}>
        <TouchableWithoutFeedback onPress={close}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.kav}
          pointerEvents="box-none"
        >
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, 16) + 12 },
            ]}
          >
            <View style={styles.handle} />

            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>Add a gift</Text>
                {weddingName ? (
                  <Text style={styles.subtitle} numberOfLines={1}>
                    {weddingName}
                  </Text>
                ) : null}
              </View>
              <TouchableOpacity
                onPress={close}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                accessibilityRole="button"
                accessibilityLabel="Close"
                style={styles.closeBtn}
                activeOpacity={0.7}
              >
                <CloseGlyph />
              </TouchableOpacity>
            </View>

            <SegmentedSwitch mode={mode} onChange={setMode} />

            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
            >
              <AmountInput
                inputRef={amountRef}
                value={amount}
                onChangeText={setAmount}
              />

              {mode === 'manual' ? (
                <>
                  <Field label="Guest name">
                    <GlassInput
                      placeholder="e.g. Sharma Ji"
                      value={name}
                      onChangeText={setName}
                      autoCapitalize="words"
                      returnKeyType="done"
                      active={name.length > 0}
                    />
                  </Field>

                  <Field label="Type">
                    <View style={fieldStyles.toggleRow}>
                      <ToggleChip
                        label="Cash"
                        icon={<CashGlyph active={type === 'CASH'} />}
                        active={type === 'CASH'}
                        onPress={() => setType('CASH')}
                      />
                      <ToggleChip
                        label="Envelope"
                        icon={<EnvelopeGlyph active={type === 'ENVELOPE'} />}
                        active={type === 'ENVELOPE'}
                        onPress={() => setType('ENVELOPE')}
                      />
                    </View>
                  </Field>
                </>
              ) : (
                <SnapBody
                  imageUri={imageUri}
                  onCamera={pickFromCamera}
                  onLibrary={pickFromLibrary}
                  onClear={() => setImageUri(null)}
                />
              )}
            </ScrollView>

            <View style={styles.dock}>
              <PillButton
                label={submitting ? '' : submitLabel}
                onPress={submit}
                variant={ready && !submitting ? 'primary' : 'disabled'}
                loading={submitting}
              />
              {mode === 'snap' ? (
                <Text style={styles.hint}>
                  Backend extracts guest details. Entry shows as “processing” for a moment.
                </Text>
              ) : null}
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

// ============== Segmented switch ==============

function SegmentedSwitch({
  mode,
  onChange,
}: {
  mode: Mode;
  onChange: (m: Mode) => void;
}) {
  return (
    <View style={segStyles.track}>
      <Segment
        label="Manual"
        active={mode === 'manual'}
        onPress={() => onChange('manual')}
      />
      <Segment
        label="Snap"
        active={mode === 'snap'}
        onPress={() => onChange('snap')}
      />
      <Segment label="Voice" disabled badge="Soon" />
    </View>
  );
}

function Segment({
  label,
  active,
  onPress,
  disabled,
  badge,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  badge?: string;
}) {
  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={disabled ? 1 : 0.85}
      style={[
        segStyles.seg,
        active && segStyles.segActive,
        disabled && segStyles.segDisabled,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active, disabled: !!disabled }}
    >
      <Text
        style={[
          segStyles.label,
          active && segStyles.labelActive,
          disabled && segStyles.labelDisabled,
        ]}
      >
        {label}
      </Text>
      {badge ? (
        <View style={segStyles.badge}>
          <Text style={segStyles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

// ============== Amount input (hero) ==============

function AmountInput({
  inputRef,
  value,
  onChangeText,
}: {
  inputRef: React.RefObject<TextInput | null>;
  value: string;
  onChangeText: (t: string) => void;
}) {
  const focusAnim = useRef(new Animated.Value(0)).current;
  const onFocus = () =>
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 220,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      useNativeDriver: false,
    }).start();
  const onBlur = () =>
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 220,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      useNativeDriver: false,
    }).start();

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [TOKENS.border, 'rgba(212,204,240,0.55)'],
  });
  const bg = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.05)', 'rgba(212,204,240,0.10)'],
  });

  const display = value
    ? formatCount(parseInt(value.replace(/[^\d]/g, ''), 10) || 0)
    : '';

  return (
    <Animated.View
      style={[
        amountStyles.wrap,
        { borderColor, backgroundColor: bg },
      ]}
    >
      <Text style={amountStyles.label}>AMOUNT</Text>
      <View style={amountStyles.row}>
        <Text style={amountStyles.currency}>₹</Text>
        <TextInput
          ref={inputRef}
          value={display}
          onChangeText={t => onChangeText(t.replace(/[^\d]/g, '').slice(0, 9))}
          placeholder="0"
          placeholderTextColor={TOKENS.dimmer}
          keyboardType="number-pad"
          onFocus={onFocus}
          onBlur={onBlur}
          style={amountStyles.input}
          selectionColor={TOKENS.accent}
          maxLength={11}
        />
      </View>
    </Animated.View>
  );
}

// ============== Field wrap ==============

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={fieldStyles.group}>
      <Text style={fieldStyles.label}>{label}</Text>
      {children}
    </View>
  );
}

function ToggleChip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[fieldStyles.toggle, active && fieldStyles.toggleActive]}
      accessibilityRole="radio"
      accessibilityState={{ selected: active }}
    >
      <View style={fieldStyles.toggleIcon}>{icon}</View>
      <Text
        style={[
          fieldStyles.toggleLabel,
          active && fieldStyles.toggleLabelActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// ============== Snap body ==============

function SnapBody({
  imageUri,
  onCamera,
  onLibrary,
  onClear,
}: {
  imageUri: string | null;
  onCamera: () => void;
  onLibrary: () => void;
  onClear: () => void;
}) {
  if (imageUri) {
    return (
      <View style={snapStyles.previewWrap}>
        <Image source={{ uri: imageUri }} style={snapStyles.preview} />
        <TouchableOpacity
          onPress={onClear}
          style={snapStyles.replaceBtn}
          activeOpacity={0.8}
        >
          <Text style={snapStyles.replaceText}>Replace</Text>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <View>
      <Text style={fieldStyles.label}>Envelope photo</Text>
      <View style={snapStyles.btnRow}>
        <SnapBtn
          icon={<CameraGlyph />}
          label="Camera"
          desc="Take a photo"
          onPress={onCamera}
        />
        <SnapBtn
          icon={<PhotosGlyph />}
          label="Photos"
          desc="Pick from library"
          onPress={onLibrary}
        />
      </View>
    </View>
  );
}

function SnapBtn({
  icon,
  label,
  desc,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  desc: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={snapStyles.btn}
    >
      <View style={snapStyles.btnIcon}>{icon}</View>
      <Text style={snapStyles.btnLabel}>{label}</Text>
      <Text style={snapStyles.btnDesc}>{desc}</Text>
    </TouchableOpacity>
  );
}

// ============== Glyphs ==============

function CloseGlyph() {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
      <Path
        d="M2 2 L12 12 M12 2 L2 12"
        stroke={TOKENS.offWhite}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function CashGlyph({ active }: { active: boolean }) {
  const color = active ? TOKENS.white : TOKENS.dim;
  return (
    <Svg width={20} height={14} viewBox="0 0 22 14" fill="none">
      <Rect x={1} y={1} width={20} height={12} rx={2} stroke={color} strokeWidth={1.4} />
      <Path
        d="M11 4.6 a2.4 2.4 0 1 0 0 4.8 a2.4 2.4 0 1 0 0 -4.8 z"
        stroke={color}
        strokeWidth={1.4}
        fill="none"
      />
    </Svg>
  );
}

function EnvelopeGlyph({ active }: { active: boolean }) {
  const color = active ? TOKENS.white : TOKENS.dim;
  return (
    <Svg width={20} height={14} viewBox="0 0 22 16" fill="none">
      <Rect x={1} y={1} width={20} height={14} rx={2} stroke={color} strokeWidth={1.4} />
      <Path
        d="M1 2 L11 9 L21 2"
        stroke={color}
        strokeWidth={1.4}
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

function CameraGlyph() {
  return (
    <Svg width={26} height={20} viewBox="0 0 26 20" fill="none">
      <Rect x={1} y={4} width={24} height={15} rx={2.5} stroke={TOKENS.white} strokeWidth={1.5} />
      <Path d="M8 4 L9.5 1.5 L16.5 1.5 L18 4" stroke={TOKENS.white} strokeWidth={1.5} strokeLinejoin="round" fill="none" />
      <Path
        d="M13 8 a4 4 0 1 0 0 8 a4 4 0 1 0 0 -8 z"
        stroke={TOKENS.white}
        strokeWidth={1.5}
        fill="none"
      />
    </Svg>
  );
}

function PhotosGlyph() {
  return (
    <Svg width={24} height={22} viewBox="0 0 24 22" fill="none">
      <Rect x={1} y={4} width={18} height={14} rx={2.5} stroke={TOKENS.white} strokeWidth={1.5} />
      <Rect x={5} y={1} width={18} height={14} rx={2.5} stroke={TOKENS.white} strokeWidth={1.5} fill="none" />
      <Path
        d="M5 12 L9 8 L13 12 L17 9 L23 14"
        stroke={TOKENS.white}
        strokeWidth={1.5}
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

// ============== Styles ==============

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(8,6,18,0.78)',
  },
  kav: {
    width: '100%',
  },
  sheet: {
    backgroundColor: 'rgba(20,16,38,0.985)',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: TOKENS.borderMid,
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: TOKENS.borderMid,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 14,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 22,
    color: TOKENS.white,
    letterSpacing: -0.44,
    lineHeight: 26,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: TOKENS.dim,
    marginTop: 2,
    letterSpacing: 0.2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: TOKENS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    maxHeight: 420,
  },
  scrollContent: {
    paddingTop: 18,
    paddingBottom: 8,
    gap: 18,
  },
  dock: {
    paddingTop: 14,
    gap: 8,
  },
  hint: {
    fontFamily: FONTS.body,
    fontSize: 11,
    lineHeight: 16,
    color: TOKENS.dim,
    textAlign: 'center',
  },
});

const segStyles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: TOKENS.border,
    padding: 4,
    gap: 4,
  },
  seg: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 6,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  segActive: {
    backgroundColor: TOKENS.ctaBg,
  },
  segDisabled: {},
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 13,
    letterSpacing: 0.2,
    color: TOKENS.offWhite,
  },
  labelActive: {
    color: TOKENS.ctaText,
    fontFamily: FONTS.bodySemi,
  },
  labelDisabled: {
    color: TOKENS.dimmer,
  },
  badge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 9999,
    backgroundColor: 'rgba(212,204,240,0.18)',
  },
  badgeText: {
    fontFamily: FONTS.bodyMed,
    fontSize: 9,
    letterSpacing: 0.8,
    color: TOKENS.accentLight,
  },
});

const amountStyles = StyleSheet.create({
  wrap: {
    borderRadius: 22,
    borderWidth: 1.5,
    paddingTop: 14,
    paddingBottom: 18,
    paddingHorizontal: 20,
  },
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 10,
    letterSpacing: 1.6,
    color: TOKENS.dim,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currency: {
    fontFamily: FONTS.heading,
    fontSize: 30,
    color: TOKENS.dim,
    marginRight: 6,
    lineHeight: 36,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.mono,
    fontSize: 40,
    lineHeight: 46,
    color: TOKENS.white,
    letterSpacing: -1.2,
    padding: 0,
    margin: 0,
  },
});

const fieldStyles = StyleSheet.create({
  group: {
    gap: 8,
  },
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 10,
    letterSpacing: 1.6,
    color: TOKENS.dim,
    textTransform: 'uppercase',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  toggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: TOKENS.border,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  toggleActive: {
    borderColor: 'rgba(212,204,240,0.55)',
    backgroundColor: 'rgba(212,204,240,0.16)',
  },
  toggleIcon: {
    width: 22,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleLabel: {
    fontFamily: FONTS.bodyMed,
    fontSize: 13,
    color: TOKENS.offWhite,
    letterSpacing: 0.2,
  },
  toggleLabelActive: {
    color: TOKENS.white,
    fontFamily: FONTS.bodySemi,
  },
});

const snapStyles = StyleSheet.create({
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  btn: {
    flex: 1,
    minHeight: 112,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: TOKENS.border,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 16,
    paddingHorizontal: 14,
    gap: 8,
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  btnIcon: {
    width: 30,
    height: 24,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: 4,
  },
  btnLabel: {
    fontFamily: FONTS.bodySemi,
    fontSize: 14,
    color: TOKENS.white,
    letterSpacing: 0.2,
  },
  btnDesc: {
    fontFamily: FONTS.body,
    fontSize: 11,
    lineHeight: 15,
    color: TOKENS.dim,
  },
  previewWrap: {
    width: '100%',
    aspectRatio: 5 / 3,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: TOKENS.border,
    backgroundColor: TOKENS.glass,
    position: 'relative',
  },
  preview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  replaceBtn: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: 'rgba(8,6,18,0.7)',
    borderWidth: 1,
    borderColor: TOKENS.borderMid,
  },
  replaceText: {
    fontFamily: FONTS.bodyMed,
    fontSize: 12,
    color: TOKENS.white,
    letterSpacing: 0.2,
  },
});
