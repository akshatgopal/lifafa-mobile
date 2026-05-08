import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import { CountdownChip } from './CountdownChip';
import { countdownFor } from '../../utils/countdown';
import { formatEventDate } from '../../utils/date';
import { formatInr, formatCount } from '../../utils/currency';
import type { WeddingStats } from '../../lib/mockStats';

interface WeddingHeroCardProps {
  name: string;
  date: string | null;
  stats: WeddingStats;
  eyebrow: 'UP NEXT' | 'MOST RECENT' | 'TODAY';
  onPress?: () => void;
}

export function WeddingHeroCard({ name, date, stats, eyebrow, onPress }: WeddingHeroCardProps) {
  const cd = countdownFor(date);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Open ledger for ${name}`}
    >
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        {cd ? <CountdownChip label={cd.label} tone={cd.tone} /> : null}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {name || 'Untitled wedding'}
      </Text>

      {date ? (
        <Text style={styles.date}>{formatEventDate(date)}</Text>
      ) : (
        <Text style={styles.date}>Date to be set</Text>
      )}

      <View style={styles.divider} />

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{formatCount(stats.lifafa_count)}</Text>
          <Text style={styles.statLabel}>lifafas</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{formatInr(stats.total_inr)}</Text>
          <Text style={styles.statLabel}>total</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    paddingVertical: 20,
    paddingHorizontal: 22,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  eyebrow: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 0.7,
    color: TOKENS.gravel,
  },
  name: {
    fontFamily: FONTS.heading,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.48,
    color: TOKENS.obsidian,
  },
  date: {
    marginTop: 6,
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: TOKENS.chalk,
    marginTop: 20,
    marginBottom: 16,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  stat: {
    flex: 1,
    gap: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: TOKENS.chalk,
    marginHorizontal: 16,
  },
  statValue: {
    fontFamily: FONTS.mono,
    fontSize: 22,
    lineHeight: 28,
    color: TOKENS.obsidian,
    letterSpacing: -0.4,
  },
  statLabel: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
  },
});
