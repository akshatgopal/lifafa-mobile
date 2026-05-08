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
    // No shadow vocabulary on Android RN: `elevation` paints a square halo
    // that doesn't follow `borderRadius: 9999`. 20.5:1 ink-on-eggshell
    // contrast carries hierarchy without depth.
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
