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
      activeOpacity={0.82}
      style={[
        styles.base,
        isPrimary && styles.primary,
        isGhost && styles.ghost,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? TOKENS.ctaText : TOKENS.white} />
      ) : (
        <>
          {icon ? <Text style={styles.icon}>{icon}</Text> : null}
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
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primary: {
    backgroundColor: TOKENS.ctaBg,
    shadowColor: 'rgba(200,184,255,1)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  ghost: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1.5,
    borderColor: TOKENS.borderMid,
  },
  disabled: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  label: {
    fontFamily: FONTS.bodySemi,
    fontSize: 16,
  },
  labelPrimary:  { color: TOKENS.ctaText },
  labelGhost:    { color: TOKENS.offWhite },
  labelDisabled: { color: TOKENS.dimmer },
  icon: { fontSize: 18 },
});
