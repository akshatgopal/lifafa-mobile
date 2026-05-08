import React, { useCallback, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { SectionHeader } from '../../../src/components/weddings/SectionHeader';
import { TotalCard } from '../../../src/components/ledger/TotalCard';
import { LedgerRow } from '../../../src/components/ledger/LedgerRow';
import { PillButton } from '../../../src/components/ui/PillButton';
import { useLedger, type LedgerEntry } from '../../../src/hooks/useLedger';
import { useWeddingContext } from '../../../src/lib/weddingContext';
import { isToday } from '../../../src/utils/relativeTime';
import { TOKENS, FONTS } from '../../../src/constants/tokens';

interface Grouped {
  pending: LedgerEntry[];
  today: LedgerEntry[];
  earlier: LedgerEntry[];
  failed: LedgerEntry[];
}

function groupEntries(entries: LedgerEntry[]): Grouped {
  const pending: LedgerEntry[] = [];
  const today: LedgerEntry[] = [];
  const earlier: LedgerEntry[] = [];
  const failed: LedgerEntry[] = [];

  for (const e of entries) {
    if (e.status === 'PENDING' || e.status === 'PROCESSING') {
      pending.push(e);
      continue;
    }
    if (e.status === 'FAILED') {
      failed.push(e);
      continue;
    }
    if (isToday(e.created_at)) today.push(e);
    else earlier.push(e);
  }

  const byCreatedDesc = (a: LedgerEntry, b: LedgerEntry) =>
    +new Date(b.created_at) - +new Date(a.created_at);

  return {
    pending: pending.sort(byCreatedDesc),
    today: today.sort(byCreatedDesc),
    earlier: earlier.sort(byCreatedDesc),
    failed: failed.sort(byCreatedDesc),
  };
}

export default function GiftsTab() {
  const { id, topBarHeight, bottomReserved, refreshSignal } = useWeddingContext();
  const { data, loading, error, refetch } = useLedger(id);

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  useEffect(() => {
    if (refreshSignal > 0) {
      refetch();
    }
  }, [refreshSignal, refetch]);

  const entries = useMemo(() => data ?? [], [data]);
  const grouped = useMemo(() => groupEntries(entries), [entries]);

  const total = useMemo(
    () =>
      entries
        .filter(e => e.status === 'COMPLETED')
        .reduce((sum, e) => sum + (e.amount ?? 0), 0),
    [entries]
  );

  const giftsToday = grouped.today.length;

  const sections = useMemo(() => {
    const out: { title: string; data: LedgerEntry[] }[] = [];
    if (grouped.pending.length > 0) out.push({ title: 'PENDING', data: grouped.pending });
    if (grouped.today.length > 0) out.push({ title: 'TODAY', data: grouped.today });
    if (grouped.earlier.length > 0) out.push({ title: 'EARLIER', data: grouped.earlier });
    if (grouped.failed.length > 0) out.push({ title: 'FAILED', data: grouped.failed });
    return out;
  }, [grouped]);

  const isInitialLoading = loading && !data;
  const hasAnyEntries = entries.length > 0;

  const renderListHeader = () => (
    <View>
      <View style={styles.totalWrap}>
        <TotalCard
          total={total}
          giftsTodayCount={giftsToday}
          loading={isInitialLoading}
        />
      </View>

      {error && hasAnyEntries ? (
        <View style={styles.errorStrip}>
          <View style={{ flex: 1 }}>
            <Text style={styles.errorTitle}>Couldn&apos;t refresh</Text>
            <Text style={styles.errorMsg} numberOfLines={1}>
              {error.message}
            </Text>
          </View>
          <TouchableOpacity onPress={refetch} activeOpacity={0.7} style={styles.retryBtn}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );

  const renderEmpty = () => {
    if (isInitialLoading) {
      return (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyHint}>Loading gifts…</Text>
        </View>
      );
    }
    if (error && !hasAnyEntries) {
      return (
        <View style={styles.errorEmpty}>
          <Text style={styles.errorEmptyHeading}>Couldn&apos;t load gifts</Text>
          <Text style={styles.errorEmptySub} numberOfLines={3}>
            {error.message}
          </Text>
          <View style={{ marginTop: 18, width: '70%' }}>
            <PillButton label="Retry" onPress={refetch} variant="ghost" />
          </View>
        </View>
      );
    }
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyHeading}>No gifts logged yet</Text>
        <Text style={styles.emptySub}>
          Tap{' '}
          <Text style={styles.emptyEmph}>Add gift</Text>
          {' '}below to record the first one.
        </Text>
      </View>
    );
  };

  return (
    <SectionList
      sections={sections}
      keyExtractor={e => e.id}
      renderItem={({ item }) => (
        <View style={styles.rowWrap}>
          <LedgerRow entry={item} />
        </View>
      )}
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeaderWrap}>
          <SectionHeader label={section.title} count={section.data.length} />
        </View>
      )}
      ListHeaderComponent={renderListHeader}
      ListEmptyComponent={renderEmpty}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      contentContainerStyle={[
        styles.listContent,
        {
          paddingTop: topBarHeight + 12,
          paddingBottom: bottomReserved + 8,
          flexGrow: 1,
        },
      ]}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={loading && hasAnyEntries}
          onRefresh={refetch}
          tintColor={TOKENS.obsidian}
          progressViewOffset={topBarHeight}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
  },
  totalWrap: {
    marginBottom: 4,
  },
  rowWrap: {
    paddingHorizontal: 0,
  },
  sectionHeaderWrap: {
    paddingHorizontal: 0,
  },

  errorStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 14,
  },
  errorTitle: {
    fontFamily: FONTS.bodySemi,
    fontSize: 14,
    color: TOKENS.obsidian,
  },
  errorMsg: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
    marginTop: 2,
  },
  retryBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
  },
  retryText: {
    fontFamily: FONTS.bodySemi,
    fontSize: 13,
    color: TOKENS.obsidian,
    letterSpacing: 0.5,
  },

  errorEmpty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
    gap: 8,
  },
  errorEmptyHeading: {
    fontFamily: FONTS.heading,
    fontSize: 20,
    color: TOKENS.obsidian,
    letterSpacing: -0.4,
    lineHeight: 28,
    textAlign: 'center',
  },
  errorEmptySub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    textAlign: 'center',
    lineHeight: 20,
  },

  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
    paddingHorizontal: 24,
    gap: 8,
  },
  emptyHeading: {
    fontFamily: FONTS.heading,
    fontSize: 20,
    color: TOKENS.obsidian,
    letterSpacing: -0.4,
    lineHeight: 28,
    textAlign: 'center',
  },
  emptySub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyEmph: {
    fontFamily: FONTS.bodySemi,
    color: TOKENS.obsidian,
  },
  emptyHint: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
  },
});
