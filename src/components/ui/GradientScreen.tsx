import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Grain } from './Grain';

interface GradientScreenProps {
  colors: readonly string[];
  locations?: readonly number[];
  children: React.ReactNode;
  grainOpacity?: number;
  style?: ViewStyle;
  safeArea?: boolean;
}

/**
 * Full-bleed gradient screen with grain overlay.
 * Wraps children in SafeAreaView by default.
 */
export function GradientScreen({
  colors,
  locations,
  children,
  grainOpacity = 0.045,
  style,
  safeArea = true,
}: GradientScreenProps) {
  const Wrapper = safeArea ? SafeAreaView : View;

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={colors as unknown as [string, string, ...string[]]}
        locations={locations as unknown as [number, number, ...number[]] | undefined}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={grainOpacity} />
      <Wrapper style={[styles.container, style]}>{children}</Wrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 2,
  },
});
