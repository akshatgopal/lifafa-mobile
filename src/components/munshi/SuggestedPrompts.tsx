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
    gap: 12,
  },
  label: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 0.7,
    color: TOKENS.gravel,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
  },
  chipDisabled: {
    opacity: 0.5,
  },
  chipText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.obsidian,
    letterSpacing: 0,
  },
  chipTextDisabled: {
    color: TOKENS.slate,
  },
});
