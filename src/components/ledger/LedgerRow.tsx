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

const STATUS_COLORS: Record<LedgerEntry['status'], string | null> = {
  COMPLETED: null,
  PENDING: '#F1C68C',
  PROCESSING: '#F1C68C',
  FAILED: '#E8A0B0',
};

const STATUS_LABEL: Record<LedgerEntry['status'], string | null> = {
  COMPLETED: null,
  PENDING: 'processing…',
  PROCESSING: 'processing…',
  FAILED: 'failed — try again',
};

export function LedgerRow({ entry }: LedgerRowProps) {
  const dot = STATUS_COLORS[entry.status];
  const statusSub = STATUS_LABEL[entry.status];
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
          {dot ? <View style={[styles.statusDot, { backgroundColor: dot }]} /> : null}
          <Text
            style={[
              styles.sub,
              entry.status === 'FAILED' && styles.subFailed,
              (entry.status === 'PENDING' || entry.status === 'PROCESSING') && styles.subPending,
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
          (entry.status === 'PENDING' || entry.status === 'PROCESSING') && styles.amountPending,
          entry.status === 'FAILED' && styles.amountFailed,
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
    borderColor: TOKENS.border,
    paddingVertical: 12,
    paddingHorizontal: 12,
    gap: 12,
    minHeight: 64,
  },
  center: {
    flex: 1,
    gap: 3,
    minWidth: 0,
  },
  name: {
    fontFamily: FONTS.bodySemi,
    fontSize: 15,
    letterSpacing: -0.2,
    color: TOKENS.white,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sub: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: TOKENS.dim,
    flexShrink: 1,
  },
  subPending: {
    color: '#F1C68C',
  },
  subFailed: {
    color: '#E8A0B0',
  },
  subMuted: {
    color: TOKENS.dimmer,
  },
  amount: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    letterSpacing: 0.2,
    color: TOKENS.white,
    textAlign: 'right',
  },
  amountPending: {
    color: TOKENS.dim,
  },
  amountFailed: {
    color: TOKENS.dim,
  },
});
