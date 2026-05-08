import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

interface SuggestedPromptsProps {
  prompts: string[];
  onPick: (text: string) => void;
  disabled?: boolean;
}

export function SuggestedPrompts({ prompts, onPick, disabled }: SuggestedPromptsProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>TRY ASKING</Text>
      <View style={styles.chipsRow}>
        {prompts.map(p => (
          <TouchableOpacity
            key={p}
            onPress={disabled ? undefined : () => onPick(p)}
            activeOpacity={disabled ? 1 : 0.85}
            style={[styles.chip, disabled && styles.chipDisabled]}
            accessibilityRole="button"
            accessibilityState={{ disabled: !!disabled }}
          >
            <Text style={[styles.chipText, disabled && styles.chipTextDisabled]}>
              {p}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 4,
    gap: 10,
  },
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 10,
    letterSpacing: 1.6,
    color: TOKENS.dim,
    marginLeft: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 9999,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(253,252,252,0.22)',
  },
  chipDisabled: {
    opacity: 0.6,
  },
  chipText: {
    fontFamily: FONTS.bodyMed,
    fontSize: 12,
    color: TOKENS.white,
    letterSpacing: 0.2,
  },
  chipTextDisabled: {
    color: TOKENS.dim,
  },
});
