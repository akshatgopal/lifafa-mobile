import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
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
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Open ledger for ${name}`}
    >
      <ImageBackground
        source={require('../../../assets/images/card-background.png')}
        style={styles.image}
        imageStyle={styles.imageInner}
        resizeMode="cover"
      >
        <View style={styles.dim} pointerEvents="none" />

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
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(253,252,252,0.18)',
  },
  image: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  imageInner: {
    borderRadius: 30,
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.234)',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  eyebrow: {
    fontFamily: FONTS.bodyMed,
    fontSize: 11,
    letterSpacing: 1.6,
    color: TOKENS.offWhite,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(8,6,18,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  name: {
    fontFamily: FONTS.bodySemi,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
    color: TOKENS.white,
    textShadowColor: 'rgba(8,6,18,0.65)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  date: {
    marginTop: 4,
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.offWhite,
    textShadowColor: 'rgba(8,6,18,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(253,252,252,0.22)',
    marginTop: 18,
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
    backgroundColor: 'rgba(253,252,252,0.22)',
    marginHorizontal: 16,
  },
  statValue: {
    fontFamily: FONTS.mono,
    fontSize: 20,
    letterSpacing: 0.2,
    color: TOKENS.white,
    textShadowColor: 'rgba(8,6,18,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 5,
  },
  statLabel: {
    fontFamily: FONTS.body,
    fontSize: 11,
    letterSpacing: 0.4,
    color: TOKENS.offWhite,
    textShadowColor: 'rgba(8,6,18,0.50)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
