import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import { formatInr } from '../../utils/currency';

interface TotalCardProps {
  total: number;
  giftsTodayCount: number;
  loading?: boolean;
}

export function TotalCard({ total, giftsTodayCount, loading }: TotalCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>TOTAL RECEIVED</Text>
      <Text
        style={styles.amount}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.6}
      >
        {loading ? '—' : formatInr(total)}
      </Text>
      {giftsTodayCount > 0 ? (
        <View style={styles.chip}>
          <View style={styles.chipDot} />
          <Text style={styles.chipText}>
            +{giftsTodayCount} {giftsTodayCount === 1 ? 'gift' : 'gifts'} today
          </Text>
        </View>
      ) : (
        <Text style={styles.chipMutedText}>No gifts logged today yet</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    paddingVertical: 24,
    paddingHorizontal: 22,
    minHeight: 168,
    gap: 12,
    justifyContent: 'center',
  },
  eyebrow: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 0.7,
    color: TOKENS.gravel,
  },
  amount: {
    fontFamily: FONTS.heading,
    fontSize: 48,
    lineHeight: 52,
    letterSpacing: -0.96,
    color: TOKENS.obsidian,
  },
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: TOKENS.obsidian,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  chipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: TOKENS.eggshell,
  },
  chipText: {
    fontFamily: FONTS.bodySemi,
    fontSize: 13,
    color: TOKENS.eggshell,
    letterSpacing: 0.5,
  },
  chipMutedText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
  },
});
