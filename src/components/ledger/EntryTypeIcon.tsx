import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { TOKENS } from '../../constants/tokens';
import type { LedgerEntryType } from '../../hooks/useLedger';

interface EntryTypeIconProps {
  type: LedgerEntryType;
  size?: number;
}

// Achromatic tile. All types render as obsidian stroke on a white-on-eggshell
// chip with a chalk hairline. The icon glyph carries the type signal.
export function EntryTypeIcon({ type, size = 40 }: EntryTypeIconProps) {
  const inner = Math.round(size * 0.5);
  const stroke = TOKENS.obsidian;

  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
        },
      ]}
    >
      {type === 'CASH' ? (
        <Svg width={inner} height={inner * 0.62} viewBox="0 0 22 14" fill="none">
          <Rect x={1} y={1} width={20} height={12} rx={1} stroke={stroke} strokeWidth={1.4} />
          <Circle cx={11} cy={7} r={2.4} stroke={stroke} strokeWidth={1.4} />
        </Svg>
      ) : type === 'ENVELOPE' ? (
        <Svg width={inner} height={inner * 0.7} viewBox="0 0 22 16" fill="none">
          <Rect x={1} y={1} width={20} height={14} rx={1} stroke={stroke} strokeWidth={1.4} />
          <Path
            d="M1 2 L11 9 L21 2"
            stroke={stroke}
            strokeWidth={1.4}
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      ) : type === 'VOICE' ? (
        <Svg width={inner * 0.55} height={inner} viewBox="0 0 12 22" fill="none">
          <Rect x={4} y={1} width={4} height={11} rx={2} stroke={stroke} strokeWidth={1.4} />
          <Path
            d="M2 11 a4 4 0 0 0 8 0"
            stroke={stroke}
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
          />
          <Path d="M6 15 V20" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" />
        </Svg>
      ) : (
        <Svg width={inner} height={inner} viewBox="0 0 22 22" fill="none">
          <Path
            d="M4 17 L17 4 M4 17 L4 13 L8 17"
            stroke={stroke}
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
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
