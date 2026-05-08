import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

interface EmptyStateProps {
  icon?: string;
  heading: string;
  sub?: string;
}

export function EmptyState({ icon = '💌', heading, sub }: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.heading}>{heading}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 8,
  },
  icon: { fontSize: 44, marginBottom: 4 },
  heading: {
    fontFamily: FONTS.heading,
    fontSize: 20,
    color: TOKENS.obsidian,
    letterSpacing: -0.4,
    lineHeight: 28,
    textAlign: 'center',
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    textAlign: 'center',
    lineHeight: 20,
  },
});
