import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import { countdownFor } from '../../utils/countdown';
import { formatInr, formatCount } from '../../utils/currency';
import { formatEventDate } from '../../utils/date';
import type { WeddingStats } from '../../lib/mockStats';

interface WeddingRowProps {
  name: string;
  date: string | null;
  stats: WeddingStats;
  variant: 'upcoming' | 'past';
  onPress?: () => void;
}

export function WeddingRow({ name, date, stats, variant, onPress }: WeddingRowProps) {
  const cd = countdownFor(date);
  const isPast = variant === 'past';

  const trailing = isPast
    ? formatInr(stats.total_inr)
    : cd?.label ?? formatEventDate(date);

  const sub = `${formatCount(stats.lifafa_count)} lifafas · ${formatEventDate(date)}`;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.row, isPast && styles.rowPast]}
      accessibilityRole="button"
      accessibilityLabel={`Open ledger for ${name}`}
    >
      <View style={styles.left}>
        <Text style={styles.name} numberOfLines={1}>
          {name || 'Untitled wedding'}
        </Text>
        <Text
          style={[styles.sub, isPast && styles.subPast]}
          numberOfLines={1}
        >
          {sub}
        </Text>
      </View>
      <Text
        style={[styles.trailing, isPast && styles.trailingPast]}
        numberOfLines={1}
      >
        {trailing}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 12,
    minHeight: 64,
  },
  rowPast: {
    backgroundColor: 'transparent',
    borderColor: TOKENS.chalk,
  },
  left: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: FONTS.bodySemi,
    fontSize: 16,
    letterSpacing: -0.2,
    color: TOKENS.obsidian,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
  },
  subPast: {
    color: TOKENS.slate,
  },
  trailing: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    color: TOKENS.obsidian,
  },
  trailingPast: {
    color: TOKENS.gravel,
  },
});
