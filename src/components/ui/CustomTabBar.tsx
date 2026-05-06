import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TOKENS, FONTS } from '../../constants/tokens';

const ICONS: Record<string, string> = {
  index: '💌',
  munshi: '👤',
  analytics: '📊',
  more: '⋯',
};

const LABELS: Record<string, string> = {
  index: 'Weddings',
  munshi: 'Munshi',
  analytics: 'Analytics',
  more: 'More',
};

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const visibleRoutes = state.routes.filter(r => {
    const opts = descriptors[r.key]?.options as { tabBarStyle?: { display?: string } };
    if (opts?.tabBarStyle?.display === 'none') return false;
    return ICONS[r.name] !== undefined;
  });

  if (visibleRoutes.length === 0) return null;

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.bar}>
        {visibleRoutes.map(route => {
          const focused = state.routes[state.index].key === route.key;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name as never);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              onPress={onPress}
              style={styles.item}
              activeOpacity={0.7}
            >
              <Text style={[styles.icon, focused && styles.iconActive]}>
                {ICONS[route.name]}
              </Text>
              <Text
                style={[
                  styles.label,
                  focused ? styles.labelActive : styles.labelDim,
                ]}
              >
                {LABELS[route.name] ?? route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(20,16,40,0.85)',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: TOKENS.border,
    paddingVertical: 10,
    paddingHorizontal: 8,
    overflow: 'hidden',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 4,
  },
  icon: {
    fontSize: 20,
    opacity: 0.55,
  },
  iconActive: {
    opacity: 1,
  },
  label: {
    fontFamily: FONTS.bodyMed,
    fontSize: 10,
    letterSpacing: 0.2,
  },
  labelActive: {
    color: TOKENS.white,
  },
  labelDim: {
    color: TOKENS.dim,
  },
});
