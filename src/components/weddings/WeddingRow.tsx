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

  const sub = isPast
    ? `${formatCount(stats.lifafa_count)} lifafas · ${formatEventDate(date)}`
    : `${formatCount(stats.lifafa_count)} lifafas · ${formatEventDate(date)}`;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.row, isPast && styles.rowPast]}
      accessibilityRole="button"
      accessibilityLabel={`Open ledger for ${name}`}
    >
      <View style={styles.left}>
        <Text
          style={[styles.name, isPast && styles.namePast]}
          numberOfLines={1}
        >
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
    borderColor: TOKENS.border,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
    minHeight: 64,
  },
  rowPast: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderColor: 'rgba(253,252,252,0.08)',
  },
  left: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontFamily: FONTS.bodySemi,
    fontSize: 15,
    letterSpacing: -0.2,
    color: TOKENS.white,
  },
  namePast: {
    color: TOKENS.offWhite,
    fontFamily: FONTS.bodyMed,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: TOKENS.dim,
  },
  subPast: {
    color: TOKENS.dimmer,
  },
  trailing: {
    fontFamily: FONTS.mono,
    fontSize: 13,
    letterSpacing: 0.2,
    color: TOKENS.offWhite,
  },
  trailingPast: {
    color: TOKENS.dim,
  },
});
