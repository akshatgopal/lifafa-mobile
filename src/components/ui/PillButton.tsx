import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

type Variant = 'primary' | 'ghost' | 'disabled';

interface PillButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  icon?: string;
  style?: ViewStyle;
}

export function PillButton({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  icon,
  style,
}: PillButtonProps) {
  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';
  const isDisabled = variant === 'disabled';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled || loading}
      activeOpacity={isPrimary ? 0.82 : 0.7}
      style={[
        styles.base,
        isPrimary && styles.primary,
        isGhost && styles.ghost,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? TOKENS.eggshell : TOKENS.obsidian} />
      ) : (
        <>
          {icon ? (
            <Text
              style={[
                styles.icon,
                isPrimary ? styles.iconPrimary : styles.iconInk,
              ]}
            >
              {icon}
            </Text>
          ) : null}
          <Text
            style={[
              styles.label,
              isPrimary && styles.labelPrimary,
              isGhost && styles.labelGhost,
              isDisabled && styles.labelDisabled,
            ]}
          >
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 9999,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primary: {
    backgroundColor: TOKENS.obsidian,
    // Approximation of the ElevenLabs three-layer hairline shadow stack.
    // RN supports a single shadow per view; this tuning sits at the visual
    // midpoint of (0 0 0 1px / 0 1 2 / 0 2 4) so the pill reads as quietly
    // anchored to the eggshell rather than floating.
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  ghost: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
  },
  disabled: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
  },
  label: {
    fontFamily: FONTS.bodySemi,
    fontSize: 14,
    letterSpacing: 0.7,
  },
  labelPrimary:  { color: TOKENS.eggshell },
  labelGhost:    { color: TOKENS.obsidian },
  labelDisabled: { color: TOKENS.slate },
  icon:         { fontSize: 16 },
  iconPrimary:  { color: TOKENS.eggshell },
  iconInk:      { color: TOKENS.obsidian },
});
