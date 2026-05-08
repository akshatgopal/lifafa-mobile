import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { TOKENS } from '../../constants/tokens';
import type { LedgerEntryType } from '../../hooks/useLedger';

interface EntryTypeIconProps {
  type: LedgerEntryType;
  size?: number;
}

const TINTS: Record<LedgerEntryType, { bg: string; border: string; stroke: string }> = {
  CASH: {
    bg: 'rgba(180,200,200,0.10)',
    border: 'rgba(180,220,200,0.28)',
    stroke: '#C7E3D2',
  },
  ENVELOPE: {
    bg: 'rgba(212,204,240,0.14)',
    border: 'rgba(212,204,240,0.32)',
    stroke: TOKENS.accent,
  },
  VOICE: {
    bg: 'rgba(232,160,176,0.12)',
    border: 'rgba(232,160,176,0.30)',
    stroke: '#F1B8C4',
  },
  MANUAL: {
    bg: 'rgba(255,255,255,0.06)',
    border: TOKENS.border,
    stroke: TOKENS.offWhite,
  },
};

export function EntryTypeIcon({ type, size = 36 }: EntryTypeIconProps) {
  const t = TINTS[type];
  const inner = Math.round(size * 0.5);

  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          backgroundColor: t.bg,
          borderColor: t.border,
        },
      ]}
    >
      {type === 'CASH' ? (
        <Svg width={inner} height={inner * 0.62} viewBox="0 0 22 14" fill="none">
          <Rect x={1} y={1} width={20} height={12} rx={2} stroke={t.stroke} strokeWidth={1.4} />
          <Circle cx={11} cy={7} r={2.4} stroke={t.stroke} strokeWidth={1.4} />
        </Svg>
      ) : type === 'ENVELOPE' ? (
        <Svg width={inner} height={inner * 0.7} viewBox="0 0 22 16" fill="none">
          <Rect x={1} y={1} width={20} height={14} rx={2} stroke={t.stroke} strokeWidth={1.4} />
          <Path
            d="M1 2 L11 9 L21 2"
            stroke={t.stroke}
            strokeWidth={1.4}
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      ) : type === 'VOICE' ? (
        <Svg width={inner * 0.55} height={inner} viewBox="0 0 12 22" fill="none">
          <Rect x={4} y={1} width={4} height={11} rx={2} stroke={t.stroke} strokeWidth={1.4} />
          <Path
            d="M2 11 a4 4 0 0 0 8 0"
            stroke={t.stroke}
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
          />
          <Path d="M6 15 V20" stroke={t.stroke} strokeWidth={1.4} strokeLinecap="round" />
        </Svg>
      ) : (
        <Svg width={inner} height={inner} viewBox="0 0 22 22" fill="none">
          <Path
            d="M4 17 L17 4 M4 17 L4 13 L8 17"
            stroke={t.stroke}
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
