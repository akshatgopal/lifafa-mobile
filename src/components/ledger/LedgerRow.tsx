import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import { formatInr } from '../../utils/currency';
import { relativeTime } from '../../utils/relativeTime';
import { EntryTypeIcon } from './EntryTypeIcon';
import type { LedgerEntry } from '../../hooks/useLedger';

interface LedgerRowProps {
  entry: LedgerEntry;
}

const STATUS_LABEL: Record<LedgerEntry['status'], string | null> = {
  COMPLETED: null,
  PENDING: 'processing…',
  PROCESSING: 'processing…',
  FAILED: 'failed — try again',
};

export function LedgerRow({ entry }: LedgerRowProps) {
  const statusSub = STATUS_LABEL[entry.status];
  const isPending = entry.status === 'PENDING' || entry.status === 'PROCESSING';
  const isFailed = entry.status === 'FAILED';
  const isMissingName = !entry.extracted_name;
  const showAmount = entry.amount > 0;

  const sub = statusSub
    ? statusSub
    : `${entryTypeLabel(entry.entry_type)} · ${relativeTime(entry.created_at)}`;

  return (
    <View style={styles.row}>
      <EntryTypeIcon type={entry.entry_type} />
      <View style={styles.center}>
        <Text style={styles.name} numberOfLines={1}>
          {entry.extracted_name ?? (entry.entry_type === 'ENVELOPE' ? 'Envelope' : 'Unknown')}
        </Text>
        <View style={styles.subRow}>
          {isFailed ? <View style={styles.statusDotFilled} /> : null}
          {isPending ? <View style={styles.statusDotHollow} /> : null}
          <Text
            style={[
              styles.sub,
              isFailed && styles.subFailed,
              isPending && styles.subPending,
              isMissingName && entry.status === 'COMPLETED' && styles.subMuted,
            ]}
            numberOfLines={1}
          >
            {sub}
          </Text>
        </View>
      </View>
      <Text
        style={[
          styles.amount,
          isPending && styles.amountPending,
          isFailed && styles.amountFailed,
        ]}
        numberOfLines={1}
      >
        {showAmount ? formatInr(entry.amount) : '—'}
      </Text>
    </View>
  );
}

function entryTypeLabel(t: LedgerEntry['entry_type']): string {
  switch (t) {
    case 'CASH': return 'Cash';
    case 'ENVELOPE': return 'Envelope';
    case 'VOICE': return 'Voice';
    case 'MANUAL': return 'Manual';
  }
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
    paddingHorizontal: 14,
    gap: 12,
    minHeight: 64,
  },
  center: {
    flex: 1,
    gap: 4,
    minWidth: 0,
  },
  name: {
    fontFamily: FONTS.bodySemi,
    fontSize: 16,
    letterSpacing: -0.2,
    color: TOKENS.obsidian,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDotFilled: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: TOKENS.obsidian,
  },
  statusDotHollow: {
    width: 6,
    height: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: TOKENS.obsidian,
    backgroundColor: 'transparent',
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.gravel,
    flexShrink: 1,
  },
  subPending: {
    color: TOKENS.gravel,
  },
  subFailed: {
    color: TOKENS.obsidian,
    fontFamily: FONTS.bodySemi,
  },
  subMuted: {
    color: TOKENS.slate,
  },
  amount: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    color: TOKENS.obsidian,
    textAlign: 'right',
  },
  amountPending: {
    color: TOKENS.slate,
  },
  amountFailed: {
    color: TOKENS.slate,
  },
});
