import React, { useCallback, useEffect, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { TotalCard } from '../../../src/components/ledger/TotalCard';
import { useLedger, type LedgerEntry } from '../../../src/hooks/useLedger';
import { useWeddingContext } from '../../../src/lib/weddingContext';
import { isToday } from '../../../src/utils/relativeTime';
import { formatInr, formatCount } from '../../../src/utils/currency';
import { TOKENS, FONTS } from '../../../src/constants/tokens';

interface Stats {
  totalCompleted: number;
  giftCount: number;
  todayCount: number;
  earlierCount: number;
  pendingCount: number;
  failedCount: number;
  topAmount: number;
  averageAmount: number;
  envelopeCount: number;
  cashCount: number;
}

function computeStats(entries: LedgerEntry[]): Stats {
  let totalCompleted = 0;
  let giftCount = 0;
  let todayCount = 0;
  let earlierCount = 0;
  let pendingCount = 0;
  let failedCount = 0;
  let topAmount = 0;
  let envelopeCount = 0;
  let cashCount = 0;

  for (const e of entries) {
    if (e.status === 'PENDING' || e.status === 'PROCESSING') {
      pendingCount++;
      continue;
    }
    if (e.status === 'FAILED') {
      failedCount++;
      continue;
    }
    totalCompleted += e.amount ?? 0;
    giftCount++;
    if ((e.amount ?? 0) > topAmount) topAmount = e.amount;
    if (isToday(e.created_at)) todayCount++;
    else earlierCount++;
    if (e.entry_type === 'ENVELOPE') envelopeCount++;
    else if (e.entry_type === 'CASH') cashCount++;
  }

  const averageAmount = giftCount > 0 ? Math.round(totalCompleted / giftCount) : 0;

  return {
    totalCompleted,
    giftCount,
    todayCount,
    earlierCount,
    pendingCount,
    failedCount,
    topAmount,
    averageAmount,
    envelopeCount,
    cashCount,
  };
}

export default function AnalyticsTab() {
  const { id, topBarHeight, bottomReserved, refreshSignal } = useWeddingContext();
  const { data, loading, refetch } = useLedger(id);

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  useEffect(() => {
    if (refreshSignal > 0) refetch();
  }, [refreshSignal, refetch]);

  const entries = useMemo(() => data ?? [], [data]);
  const stats = useMemo(() => computeStats(entries), [entries]);

  const isInitialLoading = loading && !data;

  return (
    <ScrollView
      contentContainerStyle={[
        styles.scroll,
        {
          paddingTop: topBarHeight + 12,
          paddingBottom: bottomReserved + 16,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TotalCard
        total={stats.totalCompleted}
        giftsTodayCount={stats.todayCount}
        loading={isInitialLoading}
      />

      <View style={styles.tilesRow}>
        <Tile label="GIFTS LOGGED" value={formatCount(stats.giftCount)} unit="entries" />
        <Tile
          label="AVG GIFT"
          value={stats.averageAmount > 0 ? formatInr(stats.averageAmount) : '—'}
          unit="per gift"
        />
      </View>

      <View style={styles.tilesRow}>
        <Tile
          label="TOP GIFT"
          value={stats.topAmount > 0 ? formatInr(stats.topAmount) : '—'}
          unit="single largest"
        />
        <Tile
          label="ENVELOPES"
          value={formatCount(stats.envelopeCount)}
          unit={`${formatCount(stats.cashCount)} cash`}
        />
      </View>

      <View style={styles.breakdown}>
        <Text style={styles.breakdownLabel}>BREAKDOWN</Text>
        <BreakdownRow label="Today" value={`${stats.todayCount} ${stats.todayCount === 1 ? 'gift' : 'gifts'}`} />
        <BreakdownRow label="Earlier" value={`${stats.earlierCount} ${stats.earlierCount === 1 ? 'gift' : 'gifts'}`} />
        <BreakdownRow
          label="Processing"
          value={`${stats.pendingCount} ${stats.pendingCount === 1 ? 'entry' : 'entries'}`}
          dim={stats.pendingCount === 0}
        />
        <BreakdownRow
          label="Failed"
          value={`${stats.failedCount} ${stats.failedCount === 1 ? 'entry' : 'entries'}`}
          dim={stats.failedCount === 0}
          emphasized={stats.failedCount > 0}
        />
      </View>

      {stats.giftCount === 0 && !isInitialLoading ? (
        <View style={styles.emptyHint}>
          <Text style={styles.emptyHintText}>
            Once gifts are logged, you&apos;ll see live totals here.
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

function Tile({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <View style={tileStyles.tile}>
      <Text style={tileStyles.label}>{label}</Text>
      <Text style={tileStyles.value} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {value}
      </Text>
      <Text style={tileStyles.unit}>{unit}</Text>
    </View>
  );
}

function BreakdownRow({
  label,
  value,
  dim,
  emphasized,
}: {
  label: string;
  value: string;
  dim?: boolean;
  emphasized?: boolean;
}) {
  return (
    <View style={breakdownStyles.row}>
      <Text style={[breakdownStyles.label, dim && breakdownStyles.dim]}>{label}</Text>
      <Text
        style={[
          breakdownStyles.value,
          dim && breakdownStyles.dim,
          emphasized && breakdownStyles.emphasized,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 20,
    gap: 14,
  },
  tilesRow: {
    flexDirection: 'row',
    gap: 12,
  },
  breakdown: {
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 4,
    marginTop: 4,
  },
  breakdownLabel: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 0.7,
    color: TOKENS.gravel,
    marginBottom: 6,
  },
  emptyHint: {
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  emptyHintText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
    textAlign: 'center',
    lineHeight: 20,
  },
});

const tileStyles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    paddingVertical: 18,
    paddingHorizontal: 16,
    gap: 6,
    minHeight: 100,
  },
  label: {
    fontFamily: FONTS.body,
    fontSize: 13,
    letterSpacing: 0.7,
    color: TOKENS.gravel,
  },
  value: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.56,
    color: TOKENS.obsidian,
  },
  unit: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
  },
});

const breakdownStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: TOKENS.chalk,
  },
  label: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.obsidian,
    lineHeight: 20,
  },
  value: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    color: TOKENS.obsidian,
  },
  dim: {
    color: TOKENS.slate,
  },
  emphasized: {
    fontFamily: FONTS.bodySemi,
    color: TOKENS.obsidian,
  },
});
