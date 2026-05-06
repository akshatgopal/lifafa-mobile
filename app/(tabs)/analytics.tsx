import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Grain } from '../../src/components/ui/Grain';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { TOKENS } from '../../src/constants/tokens';

export default function AnalyticsScreen() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.05} />
      <EmptyState
        icon="📊"
        heading="Analytics"
        sub="Spend trends and insights — coming soon."
      />
    </View>
  );
}
