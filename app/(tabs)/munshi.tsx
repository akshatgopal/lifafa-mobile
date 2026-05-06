import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Grain } from '../../src/components/ui/Grain';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { TOKENS } from '../../src/constants/tokens';

export default function MunshiScreen() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.05} />
      <EmptyState
        icon="👤"
        heading="Munshi"
        sub="Guest book and ledger assistant — coming soon."
      />
    </View>
  );
}
