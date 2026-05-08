import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

interface SectionHeaderProps {
  label: string;
  count?: number;
}

export function SectionHeader({ label, count }: SectionHeaderProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      {typeof count === 'number' ? (
        <Text style={styles.count}>{count}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingTop: 28,
    paddingBottom: 12,
    gap: 8,
  },
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 11,
    letterSpacing: 1.4,
    color: TOKENS.dim,
    textTransform: 'uppercase',
  },
  count: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.2,
    color: TOKENS.dimmer,
  },
});
